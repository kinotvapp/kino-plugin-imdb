"""Ejecuta las consultas sin cuenta con variables reales o generadas y clasifica la respuesta.
Uso: python -I pasada.py <dir imdb_client> <overrides.json>"""
import collections, concurrent.futures as cf, json, pathlib, re, sys, urllib.error, zipfile
from urllib.parse import parse_qs, urlparse

ROOT = pathlib.Path(sys.argv[1]); SC = pathlib.Path(__file__).parent
sys.path.insert(0, str(ROOT))
import imdb_client as c

# enums: clases selladas type/Enum$VALOR ; inputs: campos de type/Input (Optional = no obligatorio)
st = json.load(open(SC / 'schema_types.json'))
INPUTS = {k: v for k, v in st['inputs'].items() if '/' not in k}
ENUMS = collections.defaultdict(list)
z = zipfile.ZipFile(SC / 'apk/base.apk')
for n in z.namelist():
    if re.fullmatch(r'classes\d*\.dex', n):
        for e, v in re.findall(rb'Ltype/(\w+)\$([A-Z][A-Z0-9_]*);', z.read(n)):
            e, v = e.decode(), v.decode()
            if v not in ('UNKNOWN__',) and v not in ENUMS[e]: ENUMS[e].append(v)

# variables reales capturadas en red
CAPTURED = {}
for f in list((ROOT / 'capture/raw').glob('*.json')) + list((ROOT / 'capture/raw30').glob('*.json')):
    d = json.loads(f.read_text(encoding='utf-8'))
    path = next((h['value'] for h in d.get('request', {}).get('headers', []) if h['name'] == ':path'), d.get('url', ''))
    try:
        if d['method'] == 'GET':
            qs = parse_qs(urlparse(path).query); CAPTURED[qs['operationName'][0]] = json.loads(qs['variables'][0])
        else:
            b = json.loads(d['request']['body'])
            for x in (b if isinstance(b, list) else [b]): CAPTURED[x['operationName']] = x.get('variables') or {}
    except Exception:
        pass

IDS = [('urconst', 'ur35965350'), ('uconst', 'ur35965350'), ('userid', 'ur35965350'), ('owner', 'ur35965350'),
       ('lsconst', 'ls055592025'), ('listid', 'ls055592025'), ('niconst', 'ni66154343'), ('news', 'ni66154343'),
       ('inconst', 'in0000015'), ('interest', 'in0000015'), ('image', 'rm1236463362'), ('video', 'vi2555431705'),
       ('nconst', 'nm0000206'), ('nameid', 'nm0000206'), ('tconst', 'tt0133093'), ('titleid', 'tt0133093'),
       ('event', 'ev0000003'), ('gallery', 'rg1859820288'), ('review', 'rw8585108'), ('episode', 'tt1480055')]
OPIDS = [('Name', 'nm0000206'), ('Video', 'vi2555431705'), ('Interest', 'in0000015'), ('List', 'ls055592025'),
         ('News', 'ni66154343'), ('Image', 'rm1236463362'), ('Event', 'ev0000003'), ('Runway', 'rg1859820288'),
         ('Award', 'ev0000003')]


def gid(var, op):
    v = var.lower()
    for k, x in IDS:
        if k in v: return x
    for k, x in OPIDS:
        if op.startswith(k): return x
    return 'tt0133093'


def scalar(base, var, op):
    v = var.lower()
    if base == 'ID': return gid(var, op)
    if base == 'Int':
        return 2026 if 'year' in v else 12 if 'month' in v else 15 if 'day' in v else 5
    if base == 'Float': return 5.0
    if base == 'Boolean': return False
    if base == 'Date': return '2026-12-15'
    if base == 'DateTime': return '2026-12-15T00:00:00Z'
    if base == 'String':
        if any(k in v for k in ('const', 'id')): return gid(var, op)
        if 'season' in v: return '1'
        if v in ('after', 'before', 'paginationtoken'): return ''
        if 'term' in v or 'query' in v or 'search' in v or 'text' in v: return 'matrix'
        return 'US' if 'country' in v else ''
    return None


def value(t, var, op, depth=0):
    lst = t.startswith('['); base = t.strip('[]!')
    s = scalar(base, var, op)
    if s is None and base in ENUMS: s = ENUMS[base][0]
    if s is None and base in INPUTS and depth < 4:
        s = {}
        for f, kt in INPUTS[base].items():
            if 'Optional' in kt: continue
            if kt.startswith('Ltype/'): s[f] = value(kt[6:-1] + '!', f, op, depth + 1)
            elif kt == 'Ljava/util/List;': s[f] = [scalar('String', f, op)]
            elif kt in ('I', 'Ljava/lang/Integer;'): s[f] = scalar('Int', f, op)
            elif kt in ('Z', 'Ljava/lang/Boolean;'): s[f] = False
            elif kt in ('D', 'Ljava/lang/Double;'): s[f] = 5.0
            else: s[f] = scalar('String', f, op)
    if s is None: s = {}
    return [s] if lst else s


def make_vars(op):
    out = {}
    for name, t, default in re.findall(r'\$(\w+)\s*:\s*([\[\]\w!]+)\s*(=)?', c.op_vars(op)):
        if (t.endswith('!') and not default) or name in ('first',) and t.strip('!') == 'Int':
            out[name] = value(t, name, op)
    return out


def run(op, overrides):
    src, v = ('override', overrides[op]) if op in overrides else \
             ('capturada', CAPTURED[op]) if op in CAPTURED else ('generada', make_vars(op))
    try: d = c.op(op, v)
    except urllib.error.HTTPError as e:
        try: d = json.loads(e.read())
        except Exception: return op, 'HTTP', src, v, str(e.code)
    except Exception as e: return op, 'EXC', src, v, repr(e)[:200]
    errs = ' | '.join(x.get('message', '') for x in d.get('errors') or [])
    data = d.get('data') or {}
    has = any(x not in (None, [], {}) for x in data.values())
    st = ('OK' if has else 'VACIO') if not errs else ('PARCIAL' if has else 'ERR')
    return op, st, src, v, errs[:300] if errs else json.dumps(data, ensure_ascii=False)[:160]


if __name__ == '__main__':
    ov = json.load(open(sys.argv[2], encoding='utf-8')) if len(sys.argv) > 2 else {}
    only = sys.argv[3].split(',') if len(sys.argv) > 3 else sorted(c.OPERATIONS)
    with cf.ThreadPoolExecutor(8) as ex: res = list(ex.map(lambda o: run(o, ov), only))
    json.dump(res, open(SC / 'pasada_res.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(collections.Counter(r[1] for r in res))
    for op, s, src, v, msg in res:
        if s != 'OK': print(f'{s:8} {src:9} {op:42} {json.dumps(v, ensure_ascii=False)[:110]}\n         -> {msg[:230]}')
