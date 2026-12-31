var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/data/operations.js
var operations_default = { "AdvancedTitleSearchQuery": "query AdvancedTitleSearchQuery($limit: Int!, $includeReleaseDates: Boolean!, $after: String, $sort: AdvancedTitleSearchSort, $award: AwardSearchConstraint, $certificate: CertificateSearchConstraint, $creditedCompanies: CreditedCompanySearchConstraint, $creditedNames: CreditedNameConstraint, $genre: GenreSearchConstraint, $interest: InterestSearchConstraint, $keyword: KeywordSearchConstraint, $language: LanguageSearchConstraint, $list: ListSearchConstraint, $myRating: MyRatingSearchConstraint, $originCountry: OriginCountrySearchConstraint, $releaseDate: ReleaseDateSearchConstraint, $runtime: RuntimeSearchConstraint, $titleMeter: TitleMeterSearchConstraint, $titleText: TitleTextSearchConstraint, $titleType: TitleTypeSearchConstraint, $userRatings: UserRatingsSearchConstraint, $watchOptions: WatchOptionsSearchConstraint, $inTheaters: InTheatersSearchConstraint) { advancedTitleSearch(first: $limit, after: $after, sort: $sort, constraints: { awardConstraint: $award certificateConstraint: $certificate creditedCompanyConstraint: $creditedCompanies creditedNameConstraint: $creditedNames genreConstraint: $genre interestConstraint: $interest keywordConstraint: $keyword languageConstraint: $language listConstraint: $list myRatingConstraint: $myRating originCountryConstraint: $originCountry releaseDateConstraint: $releaseDate runtimeConstraint: $runtime titleMeterConstraint: $titleMeter titleTextConstraint: $titleText titleTypeConstraint: $titleType userRatingsConstraint: $userRatings watchOptionsConstraint: $watchOptions inTheatersConstraint: $inTheaters } ) { edges { node { title { __typename id ...LocalizedWideReleaseDateMinimalFragment @include(if: $includeReleaseDates) } } } total pageInfo { __typename ...PageInfo } } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "BornTodayQuery": "query BornTodayQuery($today: MonthDay!, $limit: Int!) { bornToday(today: $today, first: $limit) { edges { node { id } } } }", "ComingSoonQuery": "query ComingSoonQuery($limit: Int!, $after: ID, $afterDate: Date!, $beforeDate: Date!, $comingSoonType: ComingSoonType!) { comingSoon(first: $limit, after: $after, releasingOnOrAfter: $afterDate, releasingOnOrBefore: $beforeDate, comingSoonType: $comingSoonType, sort: [{ sortBy: RELEASE_DATE sortOrder: ASC } ]) { edges { node { id } } pageInfo { __typename ...PageInfo } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "EpisodeRatingsSpotlightEpisodesQuery": "query EpisodeRatingsSpotlightEpisodesQuery($tConst: ID!, $season: String!, $first: Int!) { title(id: $tConst) { id episodes { episodes(first: $first, sort: { by: EPISODE_THEN_RELEASE order: ASC } , filter: { includeSeasons: [$season] } ) { total edges { node { id titleText { text } ratingsSummary { aggregateRating voteCount } canRate { isRatable } series { displayableEpisodeNumber { episodeNumber { episodeNumber } } } primaryImage { url width height } releaseDate { day month year } runtime { seconds } certificate { rating } plot { plotText { plainText } } } } } } } }", "EpisodeRatingsSpotlightSeasonsQuery": 'query EpisodeRatingsSpotlightSeasonsQuery($tConst: ID!, $first: Int!, $nowDay: Int!, $nowMonth: Int!, $nowYear: Int!) { title(id: $tConst) { id ratingsSummary { voteCount } episodes { totalEpisodes: episodes(first: 0) { total } displayableSeasons(first: $first) { total edges { node { season text } } } latestReleasedEpisodes: episodes(first: 50, sort: { by: RELEASE_DATE order: DESC } , filter: { releasedOnOrBefore: { day: $nowDay month: $nowMonth year: $nowYear }  excludeSeasons: ["unknown"] } ) { edges { node { series { displayableEpisodeNumber { displayableSeason { season } } } } } } } } }', "EpisodesByNameForSeasonViaTitleQuery": "query EpisodesByNameForSeasonViaTitleQuery($tConst: ID!, $nConst: ID!, $first: Int!, $after: ID, $titleEpisodeCreditsFilter: TitleEpisodeCreditsFilter!) { title(id: $tConst) { episodeCredits(first: $first, after: $after, nameId: $nConst, filter: $titleEpisodeCreditsFilter) { __typename ...EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment on EpisodeCreditConnection { pageInfo { __typename ...PageInfo } edges { node { title { __typename ...TitleBase series { __typename ...DisplayableEpisodeNumberFragment } } } } }", "EpisodesByNameOverviewViaTitleQuery": "query EpisodesByNameOverviewViaTitleQuery($nConst: ID!, $tConst: ID!, $titleCreditsV2Filter: TitleCreditsV2Filter!, $titleEpisodeCreditsFilter: TitleEpisodeCreditsFilter!) { title(id: $tConst) { __typename ...TitleBase } name(id: $nConst) { __typename ...NameBase } credits: title(id: $tConst) { creditsV2(first: 1, filter: $titleCreditsV2Filter) { __typename ...EpisodesByNameOverviewCreditsV2Fragment } episodeCredits(first: 0, nameId: $nConst, filter: $titleEpisodeCreditsFilter) { __typename ...EpisodesByNameOverviewEpisodeCreditsFragment } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment EpisodesByNameOverviewCreditsV2Fragment on CreditV2Connection { edges { node { creditedRoles(first: 1) { edges { node { characters(first: 1) { total edges { node { name } } } } } } } } }  fragment EpisodesByNameOverviewEpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }", "EventLiveResultsQuery": "query EventLiveResultsQuery($limit: Int, $override: EventLiveResultsOverrideInput) { eventLiveResults(override: $override) { displayDescription { value } displayTitle { value } eventPageUrl noWinnersBlurb { value } eventEditionAward { id awardName winners(limit: $limit) { __typename ...AwardNominationFragment } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment AwardName on AwardName { __typename name { __typename ...NameBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardCompany on AwardCompany { __typename company { companyText { text } } note { plainText } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment AwardTitle on AwardTitle { __typename title { __typename ...TitleBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardNominationFragment on AwardNomination { id isWinner winningRank category { text } notes { plainText } award { id eventEdition { id year instanceWithinYear event { id text } } awardName: text } awardedEntities { __typename ... on AwardedNames { awardNames { __typename ...AwardName } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardTitles { __typename ...AwardTitle } } ... on AwardedTitles { awardTitles { __typename ...AwardTitle } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardNames { __typename ...AwardName } } } forEpisodes { __typename ...TitleBase } forSongTitles }", "FanFavoritesQuery": "query FanFavoritesQuery($first: Int!) { fanPicksTitles(first: $first) { edges { node { id } } } }", "FullCastAndCrewQuery": "query FullCastAndCrewQuery($id: ID!, $limit: Int!, $after: ID, $labelLimit: Int = 5 ) { title(id: $id) { credits(first: $limit, after: $after) { pageInfo { __typename ...PageInfo } total edges { node { __typename category { id text } name { __typename ...NameBase } title { __typename ...TitleBase } ... on Cast { attributes { id text } characters(limit: $labelLimit) { name } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } ... on Crew { attributes { id text } jobs { id text } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }", "InterestQuery": "query InterestQuery($id: ID!) { interest(id: $id) { __typename ...Interest } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }", "MainSearchQuery": 'query MainSearchQuery($first: Int!, $after: String, $options: MainSearchOptions!, $knownForLimit: Int!, $creditedRoleLimit: Int! = 3 ) { mainSearch(first: $first, after: $after, options: $options) { edges { node { entity { __typename ... on Title { __typename ...TitleBase episodes { episodes(first: 0) { total } } series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 3) { name { __typename ...NameBase } } } } ... on Name { __typename ...NameBase ...NameKnownForV2Fragment } ... on Interest { __typename ...Interest } ... on Company { __typename ...CompanyBase } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment ContactDetails on ContactDetails { emailAddress faxNumber { value } phoneNumbers { value } website { label url } }  fragment CompanyContactDetails on CompanyContactDetails { __typename ...ContactDetails physicalAddress { text } }  fragment CompanyBranch on CompanyBranch { id name { value } directContact { __typename ...CompanyContactDetails } }  fragment CompanyBase on Company { id companyText { text } companyTypes { id text } branches(first: 1) { edges { node { __typename ...CompanyBranch } } } primaryImage { __typename ...ImageBase } }', "NameAwardsQuery": "query NameAwardsQuery($nConst: ID!, $limit: Int!, $after: ID!) { name(id: $nConst) { id awardNominations(first: $limit, after: $after) { total edges { node { __typename ...AwardNominationFragment } } pageInfo { __typename ...PageInfo } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment AwardName on AwardName { __typename name { __typename ...NameBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardCompany on AwardCompany { __typename company { companyText { text } } note { plainText } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment AwardTitle on AwardTitle { __typename title { __typename ...TitleBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardNominationFragment on AwardNomination { id isWinner winningRank category { text } notes { plainText } award { id eventEdition { id year instanceWithinYear event { id text } } awardName: text } awardedEntities { __typename ... on AwardedNames { awardNames { __typename ...AwardName } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardTitles { __typename ...AwardTitle } } ... on AwardedTitles { awardTitles { __typename ...AwardTitle } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardNames { __typename ...AwardName } } } forEpisodes { __typename ...TitleBase } forSongTitles }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameAwardsSummaryQuery": "query NameAwardsSummaryQuery($nconst: ID!) { name(id: $nconst) { prestigiousAwardSummary { __typename ...PrestigiousAwardSummaryFragment } totalWins: awardNominations(first: 1, filter: { wins: WINS_ONLY } ) { total } totalNominations: awardNominations(first: 1, filter: { wins: EXCLUDE_WINS } ) { total } } }  fragment PrestigiousAwardSummaryFragment on PrestigiousAwardSummary { awardNomination { award { eventEdition { event { id } } text } } wins nominations }", "NameImagesQuery": "query NameImagesQuery($id: ID!, $limit: Int!, $after: ID, $filter: NameImagesFilter) { name(id: $id) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "NameOtherWorksQuery": "query NameOtherWorksQuery($id: ID!, $first: Int!, $after: ID) { name(id: $id) { otherWorks(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { text { expandedMarkdown } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameOverviewQuery": 'query NameOverviewQuery($nConst: ID!, $limit: Int!, $professionsLimit: Int! = 3 , $knownForLimit: Int! = 1 , $creditedRoleLimit: Int! = 3 , $isRedux: Boolean! = false ) { name(id: $nConst) { __typename ...NameBase ...NameKnownForV1V2Fragment professions(limit: $professionsLimit) { __typename ...NameProfessionFragment } primaryProfessions @include(if: $isRedux) { __typename ...Profession } height { measurement { value unit } displayableProperty { value { plainText } } } bio { id text { plainText } } akas(first: 1) { total edges { node { text } } } birthDate { __typename ...DisplayableDate } birthLocation { __typename ...DisplayableLocation } birthName { text } children: relations(first: 1, filter: { relationshipTypes: [CHILDREN] } ) { edges { node { __typename ...NameRelationFragment } } } deathStatus deathDate { __typename ...DisplayableDate } deathLocation { __typename ...DisplayableLocation } deathCause { __typename text ...HasDisplayablePropertyPlainText } spouses { __typename ...Spouse } officialLinks: externalLinks(first: $limit, filter: { categories: ["official"] } ) { edges { node { __typename ...OfficialLinkFragment } } } parents: relations(first: 1, filter: { relationshipTypes: [PARENTS] } ) { edges { node { __typename ...NameRelationFragment } } } relatives: relations(first: 1, filter: { relationshipTypes: [OTHERS] } ) { edges { node { __typename ...NameRelationFragment } } } otherWorks(first: 1) { edges { node { text { plainText } } } } publicityListings(first: 0) { total } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCharacterFragment on Character { name }  fragment NameKnownForFragment on NameKnownForConnection { edges { node { title { __typename ...TitleBase ratingsSummary { aggregateRating } } credit { __typename category { id text } ... on Cast { characters { __typename ...TitleCharacterFragment } } } } } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment NameKnownForV1V2Fragment on Name { __typename knownFor(first: $knownForLimit) @include(if: $isRedux) { __typename ...NameKnownForFragment } ...NameKnownForV2Fragment }  fragment NameProfessionFragment on NameProfession { id profession { id text } }  fragment Profession on PrimaryProfession { category { id text } profession { id text } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment DisplayableDate on DisplayableDate { __typename date dateComponents { year partialYear month day isBCE isApproximate } ...HasDisplayablePropertyPlainText }  fragment DisplayableLocation on DisplayableLocation { __typename text ...HasDisplayablePropertyPlainText }  fragment NameRelationFragment on NameRelation { relationName { nameText name { __typename ...NameBase } } relationshipType { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment DisplayableDateMinimal on DisplayableDate { displayableProperty { __typename ...DisplayablePlainText } }  fragment Spouse on NameSpouse { spouse { asMarkdown { plainText } name { __typename ...NameBase } } attributes { __typename ...LocalizedDisplayableConcept } current timeRange { fromDate { __typename ...DisplayableDateMinimal } toDate { __typename ...DisplayableDateMinimal } displayableProperty { __typename ...DisplayablePlainText } } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment OfficialLinkFragment on ExternalLink { url label externalLinkRegion { __typename ...DisplayableCountry } }', "NameQuotesQuery": "query NameQuotesQuery($nconst: ID!, $limit: Int!, $after: ID!) { name(id: $nconst) { id quotes(first: $limit, after: $after) { edges { node { id text { plainText } } } total pageInfo { __typename ...PageInfo } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameRelationsQuery": "query NameRelationsQuery($id: ID!, $first: Int!, $relationshipTypes: RelationshipTypeFilter!, $after: ID) { name(id: $id) { __typename ...NameBase relations(first: $first, after: $after, filter: { relationshipTypes: [$relationshipTypes] } ) { pageInfo { __typename ...PageInfo } edges { node { __typename ...NameRelationFragment } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment NameRelationFragment on NameRelation { relationName { nameText name { __typename ...NameBase } } relationshipType { id text } }", "NameSalariesQuery": "query NameSalariesQuery($nconst: ID!, $first: Int!, $after: ID) { name(id: $nconst) { titleSalaries(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { __typename ...NameTitleSalaryFragment } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment NameTitleSalaryFragment on Salary { displayableProperty { key { expandedMarkdown } value { plainText } } }", "NameTriviaQuery": "query NameTriviaQuery($id: ID!, $limit: Int!, $after: ID!) { name(id: $id) { id trivia(first: $limit, after: $after) { __typename pageInfo { __typename ...PageInfo } ...NameTriviaFragment total } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment NameTriviaFragment on NameTriviaConnection { edges { node { id text { plainText expandedMarkdown } interestScore { __typename ...InterestScore } } position } }", "NameVideosQuery": 'query NameVideosQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { name(id: $id) { id videos(first: $first, after: $after, sort: $sort) { __typename ...VideoConnectionFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment VideoConnectionFragment on VideoConnection { edges { node { __typename ...VideoBaseFragment } } total pageInfo { __typename ...PageInfo } }', "NamesMetadataQuery": "query NamesMetadataQuery($ids: [ID!]!, $knownForLimit: Int!, $creditedRoleLimit: Int! = 3 ) { names(ids: $ids) { __typename ...NameBase birthDate { __typename ...DisplayableDate } deathStatus deathDate { __typename ...DisplayableDate } ...NameKnownForV2Fragment meterRank { __typename ...MeterRankingFragment } height { measurement { value unit } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment DisplayableDate on DisplayableDate { __typename date dateComponents { year partialYear month day isBCE isApproximate } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "NearbyTheatersQuery": "query NearbyTheatersQuery($filter: NearbyCinemasFilter!, $location: ShowtimesLocation!, $limit: Int!) { nearbyCinemas(first: $limit, filter: $filter) { edges { node { __typename ...ShowtimesCinema } } } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }", "NewsArticleQuery": "query NewsArticleQuery($niconst: ID!) { newsArticle(id: $niconst) { __typename ...NewsFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }", "NewsByCategoryQuery": "query NewsByCategoryQuery($category: NewsCategory!, $first: Int!, $after: String) { news(category: $category, first: $first, after: $after) { __typename ...NewsConnectionFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }  fragment NewsPageInfo on NewsPageInfo { hasNextPage endCursor }  fragment NewsConnectionFragment on NewsConnection { edges { node { __typename ...NewsFragment similarNewsItems { __typename ...NewsFragment } } } pageInfo { __typename ...NewsPageInfo } }", "ShowtimesByTheaterQuery": "query ShowtimesByTheaterQuery($cinemaId: ID!, $startTime: DateTime!, $endTime: DateTime!, $location: ShowtimesLocation!, $first: Int!, $fetchCinema: Boolean!, $isLoggedIn: Boolean!) { cinema(id: $cinemaId) @include(if: $fetchCinema) { __typename ...ShowtimesCinema } advancedTitleSearch(first: $first, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { inTheatersConstraint: { dateTimeRange: { start: $startTime end: $endTime }  anyCinemaIds: [$cinemaId] }  } ) { total edges { node { title { __typename ...ShowtimesTitle cinemaShowtimesByScreeningType(first: $first, filter: { dateRange: { startTime: $startTime endTime: $endTime }  anyCinemaIds: [$cinemaId] } ) { edges { node { showtimesByScreeningType { __typename ...ShowtimesByScreeningType } } } } } } } } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment ShowtimesTitle on Title { __typename id ...TitleTextDataFragment runtime { displayableProperty { value { plainText } } } metacritic { metascore { score } } primaryImage { url } ratingsSummary { aggregateRating } certificate { rating } releaseYear { year } userWatchedStatus @include(if: $isLoggedIn) { __typename ...SeenStatusFields } }  fragment ShowtimesByScreeningType on ShowtimesByScreeningType { screeningType { text } showtimes { screeningStart { dateTime text } primaryTicketing { link } } }", "ShowtimesByTitleQuery": "query ShowtimesByTitleQuery($titleId: ID!, $startTime: DateTime!, $endTime: DateTime!, $location: ShowtimesLocation!, $first: Int!, $fetchTitle: Boolean!, $isLoggedIn: Boolean!) { title(id: $titleId) { __typename cinemaShowtimesByScreeningType(first: $first, fallback: NEXT_AVAILABLE_DATE, filter: { dateRange: { startTime: $startTime endTime: $endTime }  location: $location } ) { fallback { fallbackDate } edges { node { id cinema { __typename ...ShowtimesCinema } showtimesByScreeningType { __typename ...ShowtimesByScreeningType } } } } ...ShowtimesTitle @include(if: $fetchTitle) } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }  fragment ShowtimesByScreeningType on ShowtimesByScreeningType { screeningType { text } showtimes { screeningStart { dateTime text } primaryTicketing { link } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment ShowtimesTitle on Title { __typename id ...TitleTextDataFragment runtime { displayableProperty { value { plainText } } } metacritic { metascore { score } } primaryImage { url } ratingsSummary { aggregateRating } certificate { rating } releaseYear { year } userWatchedStatus @include(if: $isLoggedIn) { __typename ...SeenStatusFields } }", "StreamingPicksQuery": "query StreamingPicksQuery($limit: Int!, $providerIds: [ID!], $after: ID) { streamingTitles(filter: { providers: $providerIds } ) { titles(first: $limit, after: $after) { edges { node { title { id } } } } } }", "TitleAkasQuery": "query TitleAkasQuery($id: ID!, $limit: Int!, $filter: AkaFilter, $after: ID) { title(id: $id) { __typename ...TitleTextDataFragment akas(first: $limit, filter: $filter, after: $after) { __typename ...TitleAkas } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment DisplayableLanguage on DisplayableLanguage { id text }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAkas on AkaConnection { edges { node { attributes { id text } country { __typename ...DisplayableCountry } language { __typename ...DisplayableLanguage } displayableProperty { __typename ...DisplayablePlainText } } } pageInfo { __typename ...PageInfo } total }", "TitleAlternateVersionsQuery": "query TitleAlternateVersionsQuery($id: ID!, $number: Int!) { title(id: $id) { alternateVersions(first: $number) { __typename ...TitleAlternateVersions } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAlternateVersions on AlternateVersionConnection { edges { node { text { plainText } } } total pageInfo { __typename ...PageInfo } }", "TitleChartRankingsQuery": "query TitleChartRankingsQuery($first: Int!, $input: TitleChartRankingsInput!, $includeUserRating: Boolean = false , $after: ID) { titleChartRankings(first: $first, input: $input, after: $after) { edges { node { item { __typename ...TitleBase ...TitleRatingsFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }", "TitleConnectionsQuery": "query TitleConnectionsQuery($id: ID!, $first: Int!, $after: ID, $filter: ConnectionsFilter) { title(id: $id) { connections(first: $first, after: $after, filter: $filter) { edges { node { associatedTitle { __typename id ...TitleTextDataFragment } } } pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleCrazyCreditsQuery": "query TitleCrazyCreditsQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase crazyCredits(first: $limit, after: $after) { edges { node { __typename ...TitleCrazyCredit } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleCrazyCredit on CrazyCredit { id interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleFaqQuery": "query TitleFaqQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase faqs(first: $limit, after: $after, filter: { hasAnswer: true } ) { edges { position node { __typename ...TitleFaq } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleFaq on Faq { id isSpoiler question { plainText expandedMarkdown } answer { expandedMarkdown } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleFilmingLocationsQuery": "query TitleFilmingLocationsQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase filmingLocations(first: $limit, after: $after) { __typename ...TitleFilmingLocations } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleFilmingLocations on FilmingLocationConnection { pageInfo { __typename ...PageInfo } total edges { node { id displayableProperty { __typename ...DisplayablePlainText } attributes { text } interestScore { __typename ...InterestScore } } } }", "TitleImagesQuery": "query TitleImagesQuery($tConst: ID!, $limit: Int!, $after: ID, $filter: ImagesFilter) { title(id: $tConst) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } isAdult productionStatus { __typename ...TitleProductionStatus } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }", "TitlePlotSynopsisQuery": "query TitlePlotSynopsisQuery($tconst: ID!, $first: Int!, $after: ID!, $contributionContext: ContributionContext!) { title(id: $tconst) { __typename id ...TitleTextDataFragment releaseYear { year } plots(first: $first, after: $after, filter: { type: [SYNOPSIS] } ) { edges { __typename ... on PlotEdge { node { __typename ...TitlePlot } } } pageInfo { __typename ...PageInfo } total } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment LinkFragment on ContributionLink { url }  fragment TitlePlot on Plot { id author plotText { plainText } plotType correctionLink: correctionLink(contributionContext: $contributionContext) { __typename ...LinkFragment } reportingLink(contributionContext: $contributionContext) { __typename ...LinkFragment } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleReleaseDatesQuery": "query TitleReleaseDatesQuery($tconst: ID!, $first: Int!, $after: ID!) { title(id: $tconst) { __typename id ...TitleTextDataFragment releaseDates(first: $first, after: $after) { edges { __typename ... on ReleaseDateEdge { node { __typename ...TitleReleaseDate } } } pageInfo { __typename ...PageInfo } total } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleTaglinesQuery": "query TitleTaglinesQuery($id: ID!, $number: Int!) { title(id: $id) { __typename ...TitleBase taglines(first: $number) { __typename ... on TaglineConnection { edges { node { text } } total pageInfo { __typename ...PageInfo } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleVideosQuery": 'query TitleVideosQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { title(id: $id) { id videoStrip(first: $first, after: $after, sort: $sort) { __typename ...VideoConnectionFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment VideoConnectionFragment on VideoConnection { edges { node { __typename ...VideoBaseFragment } } total pageInfo { __typename ...PageInfo } }', "TitleWatchOptionsByCategoryQuery": "query TitleWatchOptionsByCategoryQuery($tconst: ID!, $platformLinkFormatId: PlatformLinkFormatId!, $platformId: PlatformId!, $watchLocation: WatchOptionsLocation) { title(id: $tconst) { __typename ...TitleBase ...WatchOptionsByCategoryFragment } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment WatchOptionFragment on WatchOption { provider { __typename ...WatchProviderFragment } title { value } link(platform: $platformLinkFormatId) description { value } shortDescription { value } }  fragment WatchOptionsByCategoryFragment on Title { watchOptionsByCategory(location: $watchLocation) { categorizedWatchOptionsList { categoryName { value } watchOptions { __typename ...WatchOptionFragment } } } }", "TitlesPersistedMetadataQuery": "query TitlesPersistedMetadataQuery($tconsts: [ID!]!, $platformLinkFormatId: PlatformLinkFormatId!, $filter: TitleReleaseDatesFilter, $watchLocation: WatchOptionsLocation, $includeWatchOptions: Boolean!, $platformId: PlatformId!, $numReleaseDates: Int!) { titles(ids: $tconsts) { __typename ...TitleBase ...WatchOptionsByCategoryFragment @include(if: $includeWatchOptions) series { __typename ...TitleSeriesFragment } episodes { episodes(first: 0) { total } } titleGenres { __typename ...TitleGenres } certificate { __typename ...TitleCertificate } metacritic { metascore { score } } meterRank { __typename ...MeterRankingFragment } runtime { seconds } releaseDates(first: $numReleaseDates, filter: $filter) { edges { node { __typename ...TitleReleaseDate } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment WatchOptionFragment on WatchOption { provider { __typename ...WatchProviderFragment } title { value } link(platform: $platformLinkFormatId) description { value } shortDescription { value } }  fragment WatchOptionsByCategoryFragment on Title { watchOptionsByCategory(location: $watchLocation) { categorizedWatchOptionsList { categoryName { value } watchOptions { __typename ...WatchOptionFragment } } } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopGrossingReleasesQuery": 'query TopGrossingReleasesQuery($first: Int!) { topGrossingReleases(first: $first, filter: { topGrossingReleasesArea: { country: "US" }  timeWindow: { timeWindowPeriod: LATEST_WEEKEND }  } ) { timeWindowStartDate timeWindowEndDate edges { node { gross { total { amount currency } } release { weeksRunning titles { __typename ...BoxOfficeTitleFragment } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment BoxOfficeTitleFragment on Title { __typename ...TitleBase lifetimeGross(boxOfficeArea: DOMESTIC) { total { amount currency } } }', "TopMeterNamesQuery": "query TopMeterNamesQuery($first: Int!) { topMeterNames(first: $first) { edges { node { __typename id ...NameBase meterRank { __typename ...MeterRankingFragment } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopMeterTitlesQuery": "query TopMeterTitlesQuery($first: Int!, $filter: TopMeterTitlesFilter!) { topMeterTitles(first: $first, filter: $filter) { edges { node { __typename id ...TitleBase meterRank { __typename ...MeterRankingFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopTrendingVideoTrailersQuery": 'query TopTrendingVideoTrailersQuery($first: Int!, $after: ID) { topTrendingTitles(first: $first, after: $after, input: { dataWindow: HOURS trafficSource: XWW } ) { edges { node { item { latestTrailer { __typename ...TrailerVideoBaseFragment } } } } pageInfo { __typename ...PageInfo } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment TrailerVideoBaseFragment on Video { __typename ...VideoBaseFragment primaryTitle { titleGenres { genres { genre { genreId } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "VideoPlaybackQuery": 'query VideoPlaybackQuery($id: ID!, $videoAdParametersApp: VideoAdParametersApp!, $showPreRoll: Boolean!, $includeCaptions: Boolean!, $includeRelatedNames: Boolean = false ) { video(id: $id) { __typename ...VideoPlaybackFragment } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment VideoRelatedNamesFragment on Video { relatedNames(first: 4) @include(if: $includeRelatedNames) { edges { node { __typename ...NameBase } } } }  fragment VideoPlaybackFragment on Video { __typename ...VideoBaseFragment ...VideoRelatedNamesFragment appVideoAdRequest(adParameters: $videoAdParametersApp) @include(if: $showPreRoll) { requestBody requestUrl } timedTextTracks @include(if: $includeCaptions) { url language displayName { __typename ...LocalizedStringFragment } refTagFragment } }' };

// src/data/examples.js
var examples_default = { "AdvancedTitleSearchQuery": { "limit": 3, "includeReleaseDates": false, "sort": { "sortBy": "RELEASE_DATE", "sortOrder": "DESC" }, "award": { "allEventNominations": [{ "eventId": "ev0000003", "searchAwardCategoryId": "bestPicture", "winnerFilter": "WINNER_ONLY" }] } }, "BornTodayQuery": { "today": "--12-15", "limit": 5 }, "ComingSoonQuery": { "limit": 5, "afterDate": "{hoy}", "beforeDate": "{hoy}", "comingSoonType": "MOVIE" }, "EpisodeRatingsSpotlightEpisodesQuery": { "tConst": "tt0133093", "season": "1", "first": 5 }, "EpisodeRatingsSpotlightSeasonsQuery": { "tConst": "tt1160419", "first": 100, "nowDay": 15, "nowMonth": 12, "nowYear": 2026 }, "EpisodesByNameForSeasonViaTitleQuery": { "tConst": "tt0133093", "nConst": "nm0000206", "first": 5, "titleEpisodeCreditsFilter": {} }, "EpisodesByNameOverviewViaTitleQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "titleCreditsV2Filter": {}, "titleEpisodeCreditsFilter": {} }, "EventLiveResultsQuery": { "limit": 3 }, "FanFavoritesQuery": { "first": 50 }, "FullCastAndCrewQuery": { "id": "tt0133093", "limit": 5 }, "InterestQuery": { "id": "in0000015" }, "MainSearchQuery": { "first": 5, "options": { "searchTerm": "matrix" }, "knownForLimit": 5 }, "NameAwardsQuery": { "nConst": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameAwardsSummaryQuery": { "nconst": "nm0000206" }, "NameImagesQuery": { "id": "nm0000206", "limit": 5 }, "NameOtherWorksQuery": { "id": "nm0000206", "first": 5 }, "NameOverviewQuery": { "nConst": "nm0000206", "limit": 5 }, "NameQuotesQuery": { "nconst": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameRelationsQuery": { "id": "nm0000206", "first": 5, "relationshipTypes": "CHILDREN" }, "NameSalariesQuery": { "nconst": "nm0000206", "first": 5 }, "NameTriviaQuery": { "id": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameVideosQuery": { "id": "nm0000206", "first": 5 }, "NamesMetadataQuery": { "ids": ["nm0788218", "nm2654829", "nm2569832", "nm0000644", "nm0870204", "nm0443373", "nm6076229", "nm0697062", "nm0836176", "nm0497631", "nm0176792", "nm0322441", "nm2113191", "nm0736990", "nm7585878", "nm0003826", "nm0007182", "nm2425105", "nm0001996", "nm10897331"], "knownForLimit": 1 }, "NearbyTheatersQuery": { "filter": { "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 } }, "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "limit": 3 }, "NewsArticleQuery": { "niconst": "ni66154343" }, "NewsByCategoryQuery": { "category": "TOP", "first": 1, "after": "" }, "ShowtimesByTheaterQuery": { "cinemaId": "ci0011588", "startTime": "{hoy}T00:00:00Z", "endTime": "{hoy+1}T00:00:00Z", "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "first": 3, "fetchCinema": true, "isLoggedIn": false }, "ShowtimesByTitleQuery": { "titleId": "tt21357150", "startTime": "{hoy}T00:00:00Z", "endTime": "{hoy+7}T00:00:00Z", "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "first": 3, "fetchTitle": true, "isLoggedIn": false }, "StreamingPicksQuery": { "limit": 25, "providerIds": ["amzn1.imdb.w2w.provider.prime_video.PRIME"] }, "TitleAkasQuery": { "id": "tt0133093", "limit": 5 }, "TitleAlternateVersionsQuery": { "id": "tt0133093", "number": 5 }, "TitleChartRankingsQuery": { "first": 5, "input": { "rankingsChartType": "BOTTOM_100" } }, "TitleConnectionsQuery": { "id": "tt0133093", "first": 5 }, "TitleCrazyCreditsQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleFaqQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleFilmingLocationsQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleImagesQuery": { "tConst": "tt1160419", "limit": 25 }, "TitlePlotSynopsisQuery": { "tconst": "tt0133093", "first": 5, "after": "tt0133093", "contributionContext": { "returnUrl": "" } }, "TitleReleaseDatesQuery": { "tconst": "tt0133093", "first": 5, "after": "tt0133093" }, "TitleTaglinesQuery": { "id": "tt0133093", "number": 5 }, "TitleVideosQuery": { "id": "tt0133093", "first": 5 }, "TitleWatchOptionsByCategoryQuery": { "tconst": "tt0133093", "platformLinkFormatId": "ANDROID", "platformId": "ANDROID" }, "TitlesPersistedMetadataQuery": { "tconsts": ["tt34491649", "tt32558705", "tt34966140", "tt38077943", "tt38773219", "tt32432428", "tt33764258", "tt12042730", "tt11995650", "tt40564737"], "platformLinkFormatId": "ANDROID", "filter": { "countries": ["US"], "wideRelease": "WIDE_RELEASE_ONLY" }, "watchLocation": { "latLong": { "lat": "34.10", "long": "-118.33" } }, "includeWatchOptions": true, "platformId": "ANDROID", "numReleaseDates": 5 }, "TopGrossingReleasesQuery": { "first": 10 }, "TopMeterNamesQuery": { "first": 50 }, "TopMeterTitlesQuery": { "first": 100, "filter": { "topMeterTitlesType": "MOVIE" } }, "TopTrendingVideoTrailersQuery": { "first": 25 }, "VideoPlaybackQuery": { "id": "vi2555431705", "videoAdParametersApp": { "adParameters": {}, "deviceParameters": { "deviceInfo": { "make": "", "model": "", "os": "" } } }, "showPreRoll": false, "includeCaptions": false } };

// src/net.js
var GRAPHQL = "https://caching.graphql.imdb.com/";
var APP_VERSION = "9.3.8.109380300";
var UNAVAILABLE = "IMDb no respondi\xF3. Prueba de nuevo en un momento.";
var unavailable = (detail) => kino.error("unavailable", detail, { userMessage: UNAVAILABLE });
var digits = (n) => String(Math.floor(Math.random() * 9 * 10 ** (n - 1)) + 10 ** (n - 1));
function sessionId() {
  let id = kino.storage.get("imdb.sessionId");
  if (!id) {
    id = `${digits(3)}-${digits(7)}-${digits(7)}`;
    kino.storage.set("imdb.sessionId", id);
  }
  return id;
}
function dataLang(asked = kino.lang) {
  const l = kino.config.get("language");
  if (l === "es" || l === "en") return l;
  return String(asked || "es").toLowerCase().startsWith("en") ? "en" : "es";
}
function headers(country, language) {
  return {
    "x-imdb-client-name": "imdb-app-android",
    "x-imdb-client-version": APP_VERSION,
    "x-imdb-user-language": language || (dataLang() === "en" ? "en-US" : "es-ES"),
    "x-imdb-user-country": country || kino.config.get("country") || "US",
    "content-type": "application/json",
    "x-amzn-sessionid": sessionId()
  };
}
async function getJson(url, init) {
  let res;
  try {
    res = await kino.fetch(url, { timeoutMs: 15e3, ...init });
  } catch (e) {
    throw unavailable(`fetch failed: ${e && e.message}`);
  }
  let json = null;
  try {
    json = res.json();
  } catch (_) {
  }
  if (!res.ok && !(json && json.data)) throw unavailable(`HTTP ${res.status}`);
  return json;
}
async function gql(query, variables = {}, { timeoutMs, country, language } = {}) {
  const json = await getJson(GRAPHQL, { method: "POST", headers: headers(country, language), body: { json: { query, variables } }, ...timeoutMs ? { timeoutMs } : {} });
  if (json && json.errors) kino.log("imdb graphql errors", JSON.stringify(json.errors).slice(0, 500));
  if (!json || !json.data) throw unavailable("no data");
  return json.data;
}
async function op(name, variables = {}, opts) {
  if (!Object.prototype.hasOwnProperty.call(operations_default, name)) {
    throw kino.error("not_found", `unknown operation ${name}`, { userMessage: "Esa consulta no existe." });
  }
  return gql(operations_default[name], variables, opts);
}
async function suggest(q, opts = {}) {
  const url = `https://v3.sg.media-imdb.com/suggestion/a/${encodeURIComponent(String(q).trim())}.json?showOriginalTitles=0`;
  const json = await getJson(url, { headers: headers(), ...opts.timeoutMs ? { timeoutMs: opts.timeoutMs } : {} });
  return (json && json.d || []).map((d) => ({
    id: d.id,
    title: d.l,
    year: d.y,
    kind: d.qid,
    image: d.i && d.i.imageUrl,
    stars: d.s
  }));
}
async function cached(key, ttlMs, fn, country) {
  key = `${key}|${dataLang()}|${country || kino.config.get("country") || "US"}`;
  const hit = stored(key);
  if (hit !== void 0) return hit;
  const value = await fn();
  if (value !== void 0) store(key, value, ttlMs);
  return value;
}
function stored(key) {
  const hit = kino.storage.get(key);
  if (hit != null) {
    try {
      return JSON.parse(hit);
    } catch (_) {
    }
  }
}
function store(key, value, ttlMs) {
  try {
    kino.storage.set(key, JSON.stringify(value), { ttlMs });
  } catch (e) {
    kino.log("imdb cache write failed", key, String(e && e.message));
  }
}

// src/parse.js
var edges = (conn) => (conn?.edges || []).map((e) => e && e.node).filter(Boolean);
var clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== void 0 && v !== null && v !== ""));
function imageUrl(url, width) {
  if (typeof url !== "string" || !/^https?:\/\/m\.media-amazon\.com\/images\/M\//.test(url)) return url;
  return url.replace(/\._V1_.*?(\.\w+)$/, `._V1_QL75_UX${width}_$1`);
}
var trim1 = (n) => String(Math.round(n * 10) / 10);
function fmtRuntime(seconds) {
  const m = Math.round(seconds / 60);
  if (!(m > 0)) return "";
  const h = Math.floor(m / 60);
  if (!h) return `${m}m`;
  return m % 60 ? `${h}h ${m % 60}m` : `${h}h`;
}
function fmtVotes(n) {
  if (typeof n !== "number" || !Number.isFinite(n)) return "";
  if (n >= 1e6 || n >= 1e3 && trim1(n / 1e3) === "1000") return `${trim1(n / 1e6)}M`;
  if (n >= 1e3) return `${trim1(n / 1e3)}K`;
  return String(n);
}
var SYMBOLS = { USD: "$", EUR: "\u20AC", GBP: "\xA3" };
function fmtMoney({ amount, currency } = {}) {
  const v = fmtVotes(amount);
  if (!v) return "";
  return `${SYMBOLS[currency] ?? `${currency || ""} `}${v}`;
}
var MONTHS = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};
function fmtDate(iso2, lang3) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso2 || "");
  if (!m) return String(iso2 || "");
  const es = lang3 !== "en";
  const mon = MONTHS[es ? "es" : "en"][Number(m[2]) - 1];
  return es ? `${Number(m[3])} ${mon} ${m[1]}` : `${mon} ${Number(m[3])}, ${m[1]}`;
}
function titleItem(node) {
  const id = node && node.id;
  const title = (node?.ignoreUseGetUserPreferredTitleTxt || node?.titleText)?.text;
  if (!id || !title) return null;
  const t2 = node.titleType || {};
  const rs = node.ratingsSummary || {};
  const genres = (node.titleGenres?.genres || node.genres?.genres || []).map((g) => g?.genre?.text || g?.text).filter(Boolean).map((g) => g.slice(0, 30)).slice(0, 5);
  const poster = node.primaryImage?.url && imageUrl(node.primaryImage.url, 300);
  return clean({
    id,
    ref: `title:${id}`,
    title,
    kind: t2.canHaveEpisodes || t2.id === "tvSeries" || t2.id === "tvMiniSeries" ? "series" : "movie",
    year: node.releaseYear?.startYear,
    poster: poster && poster.length <= 2048 ? poster : void 0,
    overview: node.plot?.plotText?.plainText,
    rating: rs.aggregateRating,
    genres: genres.length ? genres : void 0,
    runtimeMinutes: node.runtime?.seconds ? Math.round(node.runtime.seconds / 60) : void 0,
    ids: { imdb: id }
  });
}
function personItem(node) {
  if (!node || !node.id) return null;
  const url = node.primaryImage?.url;
  const subtitle = (node.primaryProfessions || []).map((p) => p?.category?.text).filter(Boolean).slice(0, 3).join(", ");
  return clean({ id: node.id, name: node.nameText?.text, image: url && imageUrl(url, 300), subtitle });
}

// src/i18n.js
var t = (es, en) => String(kino.lang || "es").toLowerCase().startsWith("en") ? en : es;

// src/catalog.js
var TTL = 30 * 60 * 1e3;
var PAGE = 50;
var STEP = { timeoutMs: 9e3 };
var withOpen = (it) => ({ ...it, open: { screen: { args: { route: "title", params: { id: it.id } } } } });
var items = (nodes) => nodes.map(titleItem).filter(Boolean);
var hash = (s3) => {
  let h = 5381;
  for (let i = 0; i < s3.length; i++) h = (h * 33 ^ s3.charCodeAt(i)) >>> 0;
  return h.toString(36) + s3.length;
};
var dayIso = (plus = 0) => new Date(Date.now() + plus * 864e5).toISOString().slice(0, 10);
var paged = (key, load5) => async (cursor) => {
  const all = await cached(`imdb.list.${key}`, TTL, load5);
  const from = Number(cursor) || 0;
  const next = from + PAGE < all.length ? String(from + PAGE) : void 0;
  return { items: all.slice(from, from + PAGE), next };
};
async function hydrate(ids) {
  if (!ids.length) return [];
  const ex = examples_default.TitlesPersistedMetadataQuery;
  const d = await op("TitlesPersistedMetadataQuery", { ...ex, tconsts: ids.slice(0, PAGE), includeWatchOptions: false }, STEP);
  const byId = new Map((d.titles || []).filter(Boolean).map((n) => [n.id, n]));
  return items(ids.map((id) => byId.get(id)).filter(Boolean));
}
var meter = (type) => paged(`meter.${type}`, async () => items(edges((await op("TopMeterTitlesQuery", { first: 100, filter: { topMeterTitlesType: type } })).topMeterTitles)));
var chart = (type) => paged(`chart.${type}`, async () => items(edges((await op("TitleChartRankingsQuery", { first: 250, input: { rankingsChartType: type } })).titleChartRankings).map((n) => n.item)));
var nextOf = (conn) => conn?.pageInfo?.hasNextPage ? { next: conn.pageInfo.endCursor } : {};
var ROWS = {
  popular: { title: ["Populares", "Popular"], load: meter("ALL") },
  popularmovies: { title: ["Pel\xEDculas populares", "Popular movies"], load: meter("MOVIE") },
  populartv: { title: ["Series populares", "Popular series"], load: meter("TV") },
  boxoffice: {
    title: ["Taquilla", "Box office"],
    load: paged("boxoffice", async () => {
      const d = await op("TopGrossingReleasesQuery", { first: 10 });
      return items(edges(d.topGrossingReleases).flatMap((n) => (n.release?.titles || []).slice(0, 1)));
    })
  },
  trailers: {
    title: ["Tr\xE1ilers", "Trailers"],
    async load(cursor) {
      const conn = (await op("TopTrendingVideoTrailersQuery", { first: 25, after: cursor || null })).topTrendingTitles;
      return { items: items(edges(conn).map((n) => n.item?.latestTrailer?.primaryTitle)), ...nextOf(conn) };
    }
  },
  comingsoon: {
    title: ["Pr\xF3ximamente", "Coming soon"],
    async load(cursor) {
      const conn = (await op("ComingSoonQuery", {
        limit: 25,
        after: cursor || null,
        afterDate: dayIso(),
        beforeDate: dayIso(120),
        comingSoonType: "MOVIE"
      }, STEP)).comingSoon;
      return { items: await hydrate(edges(conn).map((n) => n.id)), ...nextOf(conn) };
    }
  },
  fanfavorites: {
    title: ["Favoritas de los fans", "Fan favorites"],
    load: paged("fanfavorites", async () => hydrate(edges((await op("FanFavoritesQuery", { first: PAGE }, STEP)).fanPicksTitles).map((n) => n.id)))
  },
  top250movies: { title: ["Top 250 pel\xEDculas", "Top 250 movies"], load: chart("TOP_250") },
  top250tv: { title: ["Top 250 series", "Top 250 series"], load: chart("TOP_250_TV") }
};
var GENRES = {
  Action: ["Acci\xF3n", "Action"],
  Adventure: ["Aventura", "Adventure"],
  Animation: ["Animaci\xF3n", "Animation"],
  Biography: ["Biograf\xEDa", "Biography"],
  Comedy: ["Comedia", "Comedy"],
  Crime: ["Crimen", "Crime"],
  Documentary: ["Documental", "Documentary"],
  Drama: ["Drama", "Drama"],
  Family: ["Familiar", "Family"],
  Fantasy: ["Fantas\xEDa", "Fantasy"],
  History: ["Historia", "History"],
  Horror: ["Terror", "Horror"],
  Music: ["M\xFAsica", "Music"],
  Mystery: ["Misterio", "Mystery"],
  Romance: ["Romance", "Romance"],
  "Sci-Fi": ["Ciencia ficci\xF3n", "Sci-Fi"],
  Sport: ["Deporte", "Sport"],
  Thriller: ["Suspense", "Thriller"],
  War: ["B\xE9lica", "War"],
  Western: ["W\xE9stern", "Western"]
};
function dynamicRow(rowId) {
  const [kind, ...rest] = rowId.split(":");
  const arg = rest.join(":");
  if (kind === "genre" && GENRES[arg]) {
    return {
      title: GENRES[arg],
      async load(cursor) {
        const conn = (await op("AdvancedTitleSearchQuery", {
          limit: PAGE,
          includeReleaseDates: false,
          after: cursor || null,
          sort: { sortBy: "POPULARITY", sortOrder: "ASC" },
          genre: { allGenreIds: [arg] },
          titleType: { anyTitleTypeIds: ["movie", "tvSeries"] }
        }, STEP)).advancedTitleSearch;
        return { items: await hydrate(edges(conn).map((n) => n.title?.id).filter(Boolean)), ...nextOf(conn) };
      }
    };
  }
  if (kind === "streaming" && arg) {
    return {
      title: ["En streaming", "Streaming"],
      load: paged(`streaming.${arg}`, async () => {
        const d = await op("StreamingPicksQuery", { limit: PAGE, providerIds: [arg] }, STEP);
        return hydrate(edges(d.streamingTitles?.[0]?.titles).map((n) => n.title?.id).filter(Boolean));
      })
    };
  }
  return null;
}
async function fetchRow(rowId, cursor) {
  const row = ROWS[rowId] || dynamicRow(String(rowId));
  if (!row) throw kino.error("not_found", `unknown row ${rowId}`, { userMessage: "Esa lista no existe." });
  const page = await cached(`imdb.row.${rowId}.${cursor ? hash(String(cursor)) : ""}`, TTL, async () => {
    const r = await row.load(cursor);
    return { items: r.items.map(withOpen), ...r.next ? { next: r.next } : {} };
  });
  return { title: row.title, ...page };
}
async function home() {
  const ids = ["popular", "boxoffice", "trailers", "comingsoon"];
  const res = await Promise.allSettled(ids.map(async (id) => {
    const r = await fetchRow(id);
    return { id, title: t(...r.title), ref: `row:${id}`, items: r.items.slice(0, 20) };
  }));
  res.forEach((x, i) => {
    if (x.status === "rejected") kino.log("imdb home row failed", ids[i], String(x.reason && x.reason.message));
  });
  return res.filter((x) => x.status === "fulfilled" && x.value.items.length).map((x) => x.value);
}
async function browse(ref, cursor) {
  const m = /^row:(.+)$/.exec(String(ref || ""));
  if (!m) throw kino.error("not_found", `bad ref ${ref}`, { userMessage: "Esa lista no existe." });
  const { items: its, next } = await fetchRow(m[1], cursor);
  return { items: its, ...next ? { next } : {} };
}
async function categories() {
  return Object.entries(GENRES).map(([g, [es, en]]) => ({ id: `genre-${g}`, title: t(es, en), ref: `row:genre:${g}` }));
}
async function widget() {
  const { items: its } = await fetchRow("popular");
  return {
    title: "KIMDb",
    items: its.slice(0, 6).map((i) => ({
      title: i.title,
      subtitle: i.year ? String(i.year) : void 0,
      image: i.poster,
      ref: i.ref,
      kind: i.kind,
      id: i.id
    }))
  };
}
var notFound = () => kino.error("not_found", "no episodes", { userMessage: "Esta serie no tiene episodios." });
async function seasonsOf(tt) {
  const now = /* @__PURE__ */ new Date();
  const d = await op("EpisodeRatingsSpotlightSeasonsQuery", {
    tConst: tt,
    first: 100,
    nowDay: now.getUTCDate(),
    nowMonth: now.getUTCMonth() + 1,
    nowYear: now.getUTCFullYear()
  }, STEP);
  const eps = d.title?.episodes;
  return eps ? edges(eps.displayableSeasons).map((n) => n.season).filter((x) => x != null && x !== "").map(String).slice(0, 50) : [];
}
async function seasonEpisodes(tt, season) {
  const d = await op("EpisodeRatingsSpotlightEpisodesQuery", { tConst: tt, season: String(season), first: 250 }, STEP);
  const sn = Number(season);
  return edges(d.title?.episodes?.episodes).flatMap((n) => {
    const number = Number(n.series?.displayableEpisodeNumber?.episodeNumber?.episodeNumber);
    if (!(number >= 1)) return [];
    const r = n.releaseDate;
    const airDate = r?.year && r.month && r.day ? `${r.year}-${String(r.month).padStart(2, "0")}-${String(r.day).padStart(2, "0")}` : void 0;
    const e = {
      season: sn >= 1 ? sn : void 0,
      number,
      ref: `episode:${n.id}`,
      title: n.titleText?.text,
      still: imageUrl(n.primaryImage?.url, 400),
      overview: n.plot?.plotText?.plainText,
      airDate,
      runtimeMinutes: n.runtime?.seconds ? Math.round(n.runtime.seconds / 60) : void 0,
      rating: n.ratingsSummary?.aggregateRating
    };
    return [Object.fromEntries(Object.entries(e).filter(([, v]) => v != null && v !== ""))];
  });
}
async function episodes(ref) {
  const m = /^title:(tt\d+)(?::s(\w+))?$/.exec(String(ref || ""));
  if (!m) throw notFound();
  const tt = m[1];
  const seasons = await seasonsOf(tt);
  if (!seasons.length) throw notFound();
  const current = m[2] && seasons.includes(m[2]) ? m[2] : seasons[0];
  const list2 = await seasonEpisodes(tt, current);
  if (!list2.length) throw notFound();
  return {
    series: { ids: { imdb: tt } },
    seasons: seasons.map((s3) => ({
      id: `${tt}-s${s3}`,
      ref: `title:${tt}:s${s3}`,
      title: t(`Temporada ${s3}`, `Season ${s3}`),
      ...Number(s3) >= 1 ? { number: Number(s3) } : {},
      ...s3 === current ? { current: true } : {}
    })),
    episodes: list2
  };
}

// src/meta.js
var FIELDS = `id titleText { text } releaseYear { year }
  primaryImage { url width } plot { language { id } plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  posters: images(first: $posters, filter: { types: ["poster"] }) { edges { node { url width languages { id } } } }
  stills: images(first: $stills, filter: { types: ["still_frame"] }) { edges { node { url width height } } }`;
var ONE = `query KinoMeta($id: ID!, $posters: Int!, $stills: Int!) { title(id: $id) { ${FIELDS}
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;
var MANY = `query KinoMetaMany($ids: [ID!]!, $posters: Int!, $stills: Int!) { titles(ids: $ids) { ${FIELDS} } }`;
var HALF_DAY = 12 * 3600 * 1e3;
var MAX_TITLES = 25;
var MIN_POSTER = 500;
var imdbId = (query) => /^tt\d+$/.test(query?.ids?.imdb || "") ? query.ids.imdb : null;
function localeOf(lang3) {
  const english = dataLang(lang3) === "en";
  const chosen = kino.config.get("country");
  const country = chosen && chosen !== "US" ? chosen : english ? "US" : "MX";
  return { country, language: english ? "en-US" : country === "ES" ? "es-ES" : "es-MX" };
}
function posterOf(t2, lang3) {
  const others = edges(t2.posters).filter((p) => (p.languages || []).some((l) => l.id === lang3));
  return [t2.primaryImage, ...others].find((p) => p && p.width >= MIN_POSTER)?.url;
}
function backdropOf(t2) {
  const ratio = (s3) => s3.width / s3.height;
  const wide = edges(t2.stills).filter((s3) => s3.width >= 1280 && ratio(s3) >= 1.5 && ratio(s3) <= 2.4);
  return (wide.find((s3) => Math.abs(ratio(s3) - 16 / 9) <= 0.1) || wide[0])?.url;
}
var castOf = (t2) => (t2.principalCreditsV2?.[0]?.credits || []).slice(0, 20).map((c) => {
  const name = c.name && c.name.nameText && c.name.nameText.text;
  if (!name) return null;
  const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
  const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
  return { name, ...character && { character }, ...photo && { photo } };
}).filter(Boolean);
function build(t2, { language }, widths) {
  if (!t2?.titleText?.text) return null;
  const lang3 = language.slice(0, 2);
  const ratings = [];
  const imdb = t2.ratingsSummary && t2.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t2.metacritic && t2.metacritic.metascore && t2.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const secs = t2.runtime && t2.runtime.seconds;
  const out = {
    title: t2.titleText.text,
    // With none in that language IMDb gives the English one: Kino's next source may have it.
    overview: t2.plot?.language?.id?.slice(0, 2) === lang3 ? t2.plot.plotText?.plainText : void 0,
    poster: imageUrl(posterOf(t2, lang3), widths.poster),
    backdrop: imageUrl(backdropOf(t2), widths.backdrop),
    year: t2.releaseYear && t2.releaseYear.year != null ? String(t2.releaseYear.year) : void 0,
    genres: (t2.titleGenres && t2.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    ratings
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
}
async function meta(query) {
  const id = imdbId(query);
  if (!id) return null;
  const locale = localeOf(query.lang);
  return cached(`imdb.meta3.${locale.language}.${id}`, HALF_DAY, async () => {
    const { title } = await gql(ONE, { id, posters: 50, stills: 25 }, { timeoutMs: 5e3, ...locale });
    const out = build(title, locale, { poster: 600, backdrop: 1280 });
    return out && { ...out, cast: castOf(title) };
  }, locale.country);
}
async function metaMany({ titles, lang: lang3 } = {}) {
  const locale = localeOf(lang3);
  const ids = (titles || []).map((t2, i) => i < MAX_TITLES ? imdbId(t2) : null);
  const key = (id) => `imdb.many2.${locale.language}.${locale.country}.${id}`;
  const known = /* @__PURE__ */ new Map();
  for (const id of ids) if (id && !known.has(id)) known.set(id, stored(key(id)));
  const missing = [...known.keys()].filter((id) => known.get(id) === void 0);
  if (missing.length) {
    const found = await gql(MANY, { ids: missing, posters: 10, stills: 6 }, { timeoutMs: 8e3, ...locale });
    const byId = new Map((found.titles || []).map((t2) => [t2?.id, t2]));
    for (const id of missing) {
      known.set(id, build(byId.get(id), locale, { poster: "{width}", backdrop: "{width}" }));
      if (byId.has(id)) store(key(id), known.get(id), HALF_DAY);
    }
  }
  return ids.map((id) => id ? known.get(id) : null);
}

// src/video.js
var HLS = "application/x-mpegURL";
var isHls = (p) => /m3u8|mpegurl/i.test(p.videoMimeType || p.mimeType || p.url || "");
var isMp4 = (p) => /mp4/i.test(p.videoMimeType || p.mimeType || "");
var height = (p) => Number((/(\d+)p/.exec(p.videoDefinition || "") || [])[1]) || 0;
var trailerRef = (videoId) => "video:" + videoId;
function pickStream(playbackUrls) {
  const mp4s = (playbackUrls || []).filter((p) => isMp4(p) && height(p) <= 1080).sort((a, b) => height(b) - height(a));
  if (mp4s[0]) return { url: mp4s[0].url, mime: "video/mp4" };
  const h = (playbackUrls || []).find(isHls);
  return h ? { url: h.url, mime: HLS } : void 0;
}
function allSources(playbackUrls) {
  const list2 = playbackUrls || [];
  const mp4s = list2.filter((p) => isMp4(p) && height(p) > 0).sort((a, b) => height(b) - height(a)).map((p) => ({ url: p.url, mime: "video/mp4", height: height(p) }));
  const h = list2.find(isHls);
  return (h ? [...mp4s, { url: h.url, mime: HLS }] : mp4s).slice(0, 8);
}
function expiresIn(url, nowMs = Date.now()) {
  const m = /[?&]Expires=(\d+)/.exec(url || "");
  return m ? Math.floor(Number(m[1]) - nowMs / 1e3 - 60) : void 0;
}
var notFound2 = () => kino.error("not_found", "ref is not a video", { userMessage: "IMDb no tiene la pel\xEDcula: solo informaci\xF3n y tr\xE1ileres." });
async function resolve(ref, opts) {
  const m = /^video:(vi\d+)$/.exec(String(ref));
  if (!m) throw notFound2();
  const { video } = await op("VideoPlaybackQuery", { ...examples_default.VideoPlaybackQuery, id: m[1], includeCaptions: true }, opts?.timeoutMs ? { timeoutMs: opts.timeoutMs } : void 0);
  const picked = video && pickStream(video.playbackURLs);
  if (!picked) throw notFound2();
  const out = { ...picked, sources: allSources(video.playbackURLs) };
  const exp = expiresIn(picked.url);
  if (exp > 0) out.expiresInSeconds = exp;
  if (video.runtime?.value > 0) out.durationMs = video.runtime.value * 1e3;
  const subtitles = (video.timedTextTracks || []).map((t2) => ({ lang: t2.language, url: t2.url, format: /\.vtt(\?|$)/i.test(t2.url) ? "vtt" : /\.srt(\?|$)/i.test(t2.url) ? "srt" : void 0 })).filter((s3) => s3.lang && s3.url && s3.format);
  if (subtitles.length) out.subtitles = subtitles;
  return out;
}

// src/screen/home.js
var home_exports = {};
__export(home_exports, {
  events: () => events,
  fat: () => fat,
  fatPerson: () => fatPerson,
  routes: () => routes,
  slim: () => slim,
  slimPerson: () => slimPerson,
  tabs: () => tabs
});

// src/screen/state.js
var STATE_LIMIT = 48 * 1024;
var firstTab = "";
var setFirstTab = (id) => {
  firstTab = id || "";
};
var sortKeys = (v) => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sortKeys(v[k])])) : v;
var vmKey = (route, params) => route + ":" + JSON.stringify(sortKeys(params || {}));
var tabKey = (id) => vmKey("main:" + id, {});
function pruneState(state, keepKeys = []) {
  const vm = {};
  for (const [k, v] of Object.entries(state.vm || {})) if (v != null) vm[k] = v;
  const order = (state.order || []).filter((k) => vm[k] != null);
  for (const k of Object.keys(vm)) if (!order.includes(k)) order.unshift(k);
  const removed = [];
  while (JSON.stringify({ ...state, vm, order }).length > STATE_LIMIT) {
    const i = order.findIndex((k2) => !keepKeys.includes(k2));
    if (i < 0) break;
    const [k] = order.splice(i, 1);
    delete vm[k];
    removed.push(k);
  }
  for (const k of removed) vm[k] = null;
  return { vm, order };
}
function saveVm(state, key, model, keepKeys = []) {
  state = state || {};
  const vm = { ...state.vm || {}, [key]: model };
  const order = (state.order || []).filter((k) => k !== key).concat(key);
  const tk = state.tab || firstTab ? tabKey(state.tab || firstTab) : "";
  return pruneState({ ...state, vm, order }, [key, tk, ...keepKeys]);
}
var MAX_PAGED = 200;
function appendUnique(items2, page, cap = MAX_PAGED) {
  const seen = new Set(items2.map((i) => i.id));
  const all = items2.concat(page.filter((i) => !seen.has(i.id) && seen.add(i.id)));
  return { items: all.slice(0, cap), capped: all.length >= cap };
}

// src/screen/ui.js
var MAX_ROW = 60;
var MAX_LIST = 500;
var KINO_ITEM = ["id", "ref", "title", "kind", "poster", "backdrop", "year", "rating", "badges", "progress", "adult"];
var str = (v) => v == null ? "" : String(v);
var loc = (field2, v) => {
  if (Array.isArray(v)) return { [field2]: str(v[0]), [field2 + "En"]: str(v[1] ?? v[0]) };
  return { [field2]: str(v) };
};
var lbl = (es, en) => ({ labelText: es, labelTextEn: en });
var isTv = (ctx) => ctx?.device === "tv";
var text = (label, extra) => ({ type: "Text", ...loc("text", label), ...extra });
var tap = (event, arg) => arg === void 0 ? { event } : { event, arg: JSON.stringify(arg) };
var navTap = (route, params) => tap("nav", { route, params: params || {} });
var kinoItem = (it) => {
  const o = {};
  for (const k of KINO_ITEM) if (it[k] != null) o[k] = it[k];
  if (!o.ref) o.ref = "title:" + o.id;
  if (!o.kind) o.kind = "movie";
  return o;
};
var slug = (title) => str(Array.isArray(title) ? title[1] ?? title[0] : title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "row";
var card = (it, size, prefix) => {
  const item = kinoItem(it);
  const fd = { title: str(item.title), ref: item.ref, kind: item.kind, id: str(item.id) };
  const bg = str(item.backdrop || item.poster);
  if (bg.startsWith("https://")) fd.backdrop = bg;
  if (item.year != null) fd.subtitle = str(item.year);
  return { type: "titleCard", key: prefix + "-c" + str(item.id), item, size, onTap: navTap("title", { id: str(item.id) }), focusData: fd };
};
var cards = (items2, max, size, prefix) => (items2 || []).filter((it) => it && it.id != null).slice(0, max).map((it) => card(it, size, prefix));
function button(label, onPressed, { primary = false } = {}) {
  return primary ? { type: "ElevatedButton", ...loc("labelText", label), onPressed } : { type: "Button", variant: "secondary", ...loc("labelText", label), onPressed };
}
var watchButton = (imdbId2, kind) => button(["D\xF3nde verlo", "Where to watch"], { go: { titleByIds: { imdb: imdbId2, kind: kind === "series" ? "series" : "movie" } } }, { primary: true });
var header = (title, more) => ({
  type: "Row",
  gap: 8,
  children: [
    { ...text(title, { style: "h3" }), flex: 1 },
    ...more ? [{ type: "TextButton", ...lbl("Ver m\xE1s", "More"), onPressed: more }] : []
  ]
});
var hscroll = (children) => ({ type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 12, children }] });
function titleRow(title, items2, { more, key } = {}) {
  return { type: "Column", gap: 8, children: [header(title, more), hscroll(cards(items2, MAX_ROW, "small", key ?? slug(title)))] };
}
function titleGridView(items2, { onEndReached, done, loadingMore, key = "grid", padded = true } = {}) {
  return {
    type: "ListView",
    key,
    gap: { compact: 12, expanded: 16 },
    ...padded ? { padding: { compact: 16, expanded: 24 } } : {},
    columns: { compact: 3, medium: 4, expanded: 6 },
    items: cards(items2, MAX_LIST, "small", key),
    ...onEndReached ? { onEndReached } : {},
    ...done ? { done: true } : {},
    ...loadingMore ? { loadingMore: true } : {},
    empty: empty(["Sin resultados", "No results"])
  };
}
function personRow(title, people, { key } = {}) {
  const prefix = key ?? slug(title);
  const tiles = (people || []).filter((p) => p && p.id != null).slice(0, MAX_ROW).map((p) => ({
    type: "Column",
    key: prefix + "-" + str(p.id),
    gap: 8,
    width: 96,
    crossAxisAlignment: "center",
    onTap: navTap("person", { id: str(p.id) }),
    children: [
      { type: "CircleAvatar", radius: 40, ...p.image ? { image: p.image } : {}, text: str(p.name).slice(0, 2).toUpperCase(), labelText: str(p.name) },
      { type: "Text", text: str(p.name), style: "caption", maxLines: 2 },
      ...p.subtitle ? [{ type: "Text", text: str(p.subtitle), style: "caption", maxLines: 2 }] : []
    ]
  }));
  return { type: "Column", gap: 8, children: [header(title), hscroll(tiles)] };
}
var EDGE = "hero-edge";
var edgeOk = (ctx) => !isTv(ctx) && !!ctx?.caps?.includes("immersive");
var VIDEO = (ref) => ({ type: "video", key: "hero-video", source: { ref }, aspect: "16:9" });
var info = ({ title, subtitle, text: body, chips, buttons }) => [
  { type: "Text", text: str(title), style: "h2", maxLines: 2 },
  ...subtitle ? [{ type: "Text", text: str(subtitle), style: "caption", color: "muted", maxLines: 2 }] : [],
  ...chips && chips.length ? [{ type: "Row", gap: 8, children: chips.map((c) => ({ type: "Badge", text: str(c) })) }] : [],
  ...body ? [{ type: "Text", text: str(body), maxLines: 3 }] : [],
  ...buttons.length ? [{ type: "Row", gap: 8, children: buttons }] : []
];
var playBtn = (play) => ({ type: "Column", key: "hero-play", background: "primary", borderRadius: "full", padding: 12, children: [
  { type: "IconButton", icon: "play", ...lbl("Ver tr\xE1iler", "Watch trailer"), onPressed: play }
] });
var stopBtn = (stop) => ({ type: "IconButton", icon: "close", ...lbl("Cerrar video", "Close video"), onPressed: stop });
function edgeHero({ image, play, stop, video, ...o }) {
  const media = video ? VIDEO(video) : {
    type: "Stack",
    key: "hero-media",
    children: [
      { type: "Image", url: image, aspect: "16:9", fit: "cover", alt: str(o.title) },
      ...play ? [{ type: "Column", crossAxisAlignment: "center", mainAxisAlignment: "center", positioned: { left: 0, right: 0, top: 0, bottom: 0 }, children: [playBtn(play)] }] : []
    ]
  };
  return { type: "Column", key: EDGE, gap: 0, children: [
    ...video ? [{ type: "Row", key: "hero-bar", gap: 8, children: [stopBtn(stop)] }] : [],
    media,
    { type: "Column", gap: 8, padding: 16, children: info(o) }
  ] };
}
function hero(ctx, { image, title, subtitle, text: body, chips, buttons, play, stop, video } = {}) {
  const btns = (buttons || []).slice(0, 2);
  if (edgeOk(ctx) && str(image).startsWith("https://")) return edgeHero({ image, title, subtitle, text: body, chips, buttons: btns, play, stop, video });
  const tog = video ? button(["Cerrar video", "Close video"], stop) : play ? button(["\u25B6 Ver tr\xE1iler", "\u25B6 Watch trailer"], play, { primary: true }) : null;
  const all = [...tog ? [tog] : [], ...btns].slice(0, isTv(ctx) ? 3 : 2);
  if (!isTv(ctx)) {
    const card2 = { type: "heroCard", title: str(title), ...image ? { image } : {}, ...body || subtitle ? { text: str(body || subtitle) } : {}, ...all.length ? { buttons: all } : {} };
    return video ? { type: "Column", gap: 8, children: [card2, VIDEO(video)] } : card2;
  }
  const slots = ctx.caps?.includes("focusDetails");
  const s3 = (name) => slots ? { focusSlot: name } : {};
  const fd = { title: str(title), ...subtitle ? { subtitle: str(subtitle) } : {}, ...str(image).startsWith("https://") ? { backdrop: image } : {} };
  return {
    type: "Column",
    gap: 12,
    children: [
      ...video ? [VIDEO(video)] : image ? [{ type: "Image", url: image, fit: "cover", h: 240, ...s3("backdrop") }] : [],
      { type: "Text", text: str(title), style: "h1", ...s3("title") },
      ...subtitle ? [{ type: "Text", text: str(subtitle), style: "caption", ...s3("subtitle") }] : [],
      ...chips && chips.length ? [{ type: "Row", gap: 8, children: chips.map((c) => ({ type: "Badge", text: str(c) })) }] : [],
      ...body ? [{ type: "Text", text: str(body), maxLines: 4 }] : [],
      ...all.length ? [{ type: "Row", gap: 8, children: slots ? all.map((b, i) => i === 0 ? { ...b, focusData: fd } : b) : all }] : []
    ]
  };
}
function chipsBar(options, value, event, { key } = {}) {
  return {
    type: "Chips",
    key: key ?? "chips-" + event,
    value,
    onChanged: event,
    options: (options || []).map((o) => ({ value: str(o.id), ...loc("label", o.label) }))
  };
}
function entryList(entries, { key } = {}) {
  return {
    type: "Column",
    children: (entries || []).slice(0, MAX_LIST).map((e, i) => ({
      type: "ListTile",
      key: `${key ?? "list"}-${i}`,
      ...loc("title", e.title),
      ...e.subtitle ? loc("subtitle", e.subtitle) : {},
      onTap: e.onTap
    }))
  };
}
function linkGrid(entries, { key } = {}) {
  return {
    type: "Row",
    wrap: true,
    gap: 8,
    children: (entries || []).slice(0, 32).map((e, i) => ({
      type: "Button",
      variant: "secondary",
      key: `${key ?? "links"}-${i}`,
      ...loc("labelText", e.title),
      onPressed: e.onTap,
      fill: true,
      borderRadius: "full",
      span: { compact: 6, expanded: 3 }
    }))
  };
}
var textBlock = (title, body) => ({
  type: "Column",
  gap: 8,
  children: [...title ? [text(title, { style: "h4" })] : [], { type: "Text", text: str(body) }]
});
var skeleton = () => ({
  type: "Column",
  gap: 12,
  padding: 16,
  children: [
    { type: "Skeleton", shape: "block", height: 160 },
    { type: "Skeleton", shape: "line", lines: 3 },
    { type: "Row", gap: 12, children: [1, 2, 3].map(() => ({ type: "Skeleton", shape: "card", width: 120 })) }
  ]
});
var empty = (msg) => ({ type: "emptyState", ...loc("title", msg) });
var errorView = (msg) => ({
  type: "Column",
  gap: 12,
  crossAxisAlignment: "center",
  children: [
    { type: "errorState", ...loc("title", msg) },
    button(["Reintentar", "Retry"], "retry", { primary: true })
  ]
});
var TAB_ICONS = ["home", "star", "search", "list", "tv"];
var scrollKey = (k) => {
  const c = str(k).replace(/[^A-Za-z0-9._~-]/g, "_");
  if (c.length <= 128) return c || "body";
  let h = 5381;
  for (let i = 0; i < c.length; i++) h = (h * 33 ^ c.charCodeAt(i)) >>> 0;
  return c.slice(0, 118) + "~" + h.toString(36).slice(0, 9);
};
var scroll = (body, pad2, sk) => body.type === "ListView" || body.type === "SingleChildScrollView" ? { ...body, flex: 1, ...sk ? { key: scrollKey(sk) } : {} } : { type: "SingleChildScrollView", flex: 1, ...sk ? { key: scrollKey(sk) } : {}, children: [{ type: "Column", padding: pad2, gap: 16, children: [body] }] };
var barTabs = (ts, currentTab) => {
  const cur = ts.find((tb) => tb.id === currentTab);
  return cur && !ts.slice(0, 5).includes(cur) ? [...ts.slice(0, 4), cur] : ts.slice(0, 5);
};
var navBar = (nav, currentTab) => ({
  type: "NavigationBar",
  value: nav.some((tb) => tb.id === currentTab) ? currentTab : nav[0].id,
  onChanged: "tab",
  items: nav.map((tb, i) => ({ key: tb.id, icon: tb.icon || TAB_ICONS[i % TAB_ICONS.length], ...loc("label", tb.label) }))
});
function scaffold(ctx, { title, body, tabs: tabs13, currentTab, back, scrollId, search: search2 = true } = {}) {
  const ts = tabs13 || [];
  const searchBtn = { type: "IconButton", icon: "search", ...lbl("Buscar", "Search"), onPressed: navTap("search") };
  const name = title || "KIMDb";
  if (isTv(ctx) && ctx.caps?.includes("immersive")) {
    const nav = barTabs(ts, currentTab);
    return {
      type: "Scaffold",
      immersive: true,
      body: { type: "Column", padding: 24, gap: 8, children: [search2 ? { type: "Row", gap: 8, crossAxisAlignment: "center", children: [searchBtn, { ...text(name, { style: "h2" }), flex: 1 }] } : { ...text(name, { style: "h2" }) }, scroll(body, 0, scrollId)] },
      ...nav.length >= 2 ? {
        bottomNavigationBar: navBar(nav, currentTab)
      } : {}
    };
  }
  const tv = isTv(ctx);
  const home2 = ts[0]?.id;
  const away = !tv && !back && ts.length >= 2 && currentTab && currentTab !== home2;
  const cur = away ? ts.find((x) => x.id === currentTab) : null;
  const toHome = { event: "tab", arg: String(home2) };
  const first = body.type === "Column" && body.children?.[0];
  const edge = edgeOk(ctx) && first?.key === EDGE;
  const main = edge ? { type: "SingleChildScrollView", flex: 1, ...scrollId ? { key: scrollKey(scrollId) } : {}, children: [{ type: "Column", gap: 16, children: [first, { type: "Column", padding: 16, gap: 16, children: body.children.slice(1) }] }] } : scroll(body, 16, scrollId);
  return {
    type: "Scaffold",
    appBar: {
      // No hairline, and the page below painted in the bar's own colour (surface, like the bottom bar): one seamless screen.
      type: "AppBar",
      mergeWithKinoBar: true,
      dense: true,
      divider: false,
      ...loc("title", cur ? cur.label : name),
      leading: back ? { type: "IconButton", icon: "arrow_back", ...lbl("Atr\xE1s", "Back"), onPressed: "back" } : cur ? { type: "IconButton", icon: "arrow_back", ...lbl("Atr\xE1s", "Back"), onPressed: toHome } : { type: "IconButton", icon: "close", ...lbl("Cerrar", "Close"), onPressed: { close: true } },
      ...search2 ? { actions: [searchBtn] } : {},
      // The TV keeps the TabBar here; phones navigate with the bottom NavigationBar.
      ...ts.length >= 2 && !back && tv ? { bottom: { type: "TabBar", key: "tabs", value: currentTab || ts[0].id, onChanged: "tab", tabs: ts.map((tb) => ({ value: tb.id, ...loc("label", tb.label) })) } } : {}
    },
    // A ListView draws no box of its own: its fill goes on a Column round it.
    body: main.type === "ListView" ? { type: "Column", flex: 1, background: "surface", children: [main] } : { ...main, background: "surface" },
    // System Back on a tab other than Inicio goes to Inicio; on Inicio it closes as usual.
    ...cur ? { onBack: toHome } : {},
    ...!back && !tv && ts.slice(0, 5).length >= 2 ? { bottomNavigationBar: navBar(barTabs(ts, currentTab), currentTab) } : {}
  };
}

// src/screen/home.js
var PER_ROW = 8;
var PRIME = "streaming:amzn1.imdb.w2w.provider.prime_video.PRIME";
var ROW_IDS = ["popular", "boxoffice", "comingsoon", "fanfavorites", "trailers", PRIME];
var AMAZON = "https://m.media-amazon.com/images/M/";
var slim = (it) => ({
  id: it.id,
  title: it.title,
  kind: it.kind,
  ...it.year ? { year: it.year } : {},
  ...it.poster ? { poster: it.poster.startsWith(AMAZON) ? it.poster.slice(AMAZON.length) : it.poster } : {}
});
var fat = (it) => ({ ...it, ...it.poster && !it.poster.startsWith("https://") ? { poster: AMAZON + it.poster } : {} });
var slimPerson = (p) => ({
  id: p.id,
  name: p.name,
  ...p.subtitle ? { subtitle: p.subtitle } : {},
  ...p.image ? { image: p.image.startsWith(AMAZON) ? p.image.slice(AMAZON.length) : p.image } : {}
});
var fatPerson = (p) => ({ ...p, ...p.image && !p.image.startsWith("https://") ? { image: AMAZON + p.image } : {} });
async function heroTrailer() {
  const conn = (await op("TopTrendingVideoTrailersQuery", { first: 3 })).topTrendingTitles;
  for (const n of edges(conn)) {
    const v = n.item?.latestTrailer;
    const it = titleItem(v?.primaryTitle);
    if (v?.id && it) {
      return { vid: v.id, id: it.id, title: it.title, year: it.year, image: v.thumbnail?.url || it.poster, text: (v.description?.value || "").slice(0, 600) };
    }
  }
  return null;
}
async function bornToday() {
  const d0 = new Date(Date.now());
  const today = "--" + String(d0.getMonth() + 1).padStart(2, "0") + "-" + String(d0.getDate()).padStart(2, "0");
  const ids = edges((await op("BornTodayQuery", { today, limit: 12 })).bornToday).map((n) => n.id);
  if (!ids.length) return [];
  const d = await op("NamesMetadataQuery", { ...examples_default.NamesMetadataQuery, ids, knownForLimit: 1 });
  const byId = new Map((d.names || []).filter(Boolean).map((n) => [n.id, n]));
  return ids.map((id) => personItem(byId.get(id))).filter(Boolean).map(slimPerson);
}
async function latestNews() {
  const conn = (await op("NewsByCategoryQuery", { category: "TOP", first: 3, after: null })).news;
  return edges(conn).map((n) => ({
    id: n.id,
    title: n.articleTitle?.plainText,
    date: String(n.date || "").slice(0, 10),
    src: n.source?.homepage?.label
  })).filter((n) => n.id && n.title);
}
function dedupe(rows2) {
  const seen = /* @__PURE__ */ new Set();
  return rows2.map((r) => ({ ...r, items: r.items.filter((i) => !seen.has(i.id) && seen.add(i.id)) })).filter((r) => r.items.length);
}
async function load() {
  const [h, born, news2, ...rows2] = await Promise.allSettled([
    heroTrailer(),
    bornToday(),
    latestNews(),
    ...ROW_IDS.map(async (id) => {
      const r = await fetchRow(id);
      return { id, title: id === PRIME ? ["Prime Video", "Prime Video"] : r.title, items: r.items.slice(0, PER_ROW + 4).map(slim) };
    })
  ]);
  const vm = {
    hero: h.status === "fulfilled" ? h.value : null,
    rows: dedupe(rows2.filter((r) => r.status === "fulfilled").map((r) => r.value)).map((r) => ({ ...r, items: r.items.slice(0, PER_ROW) })),
    born: born.status === "fulfilled" ? born.value : [],
    news: news2.status === "fulfilled" ? news2.value : []
  };
  if (!vm.hero && !vm.rows.length) throw kino.error("unavailable", "home empty", { userMessage: "IMDb no respondi\xF3. Prueba de nuevo en un momento." });
  return vm;
}
function view(vm, ctx) {
  const lang3 = ctx?.lang === "en" ? "en" : "es";
  const out = [];
  if (vm.hero) {
    out.push(hero(ctx, {
      image: vm.hero.image,
      title: vm.hero.title,
      subtitle: vm.hero.year ? String(vm.hero.year) : void 0,
      text: vm.hero.text,
      buttons: [button(["Ver tr\xE1iler", "Watch trailer"], navTap("trailer", { videoId: vm.hero.vid }), { primary: true }), button(["Ficha", "Details"], navTap("title", { id: vm.hero.id }))]
    }));
  }
  for (const r of vm.rows) out.push(titleRow(r.title, r.items.map(fat), { more: navTap("grid", { rowId: r.id }) }));
  if (vm.born?.length) out.push(personRow(["Nacidos hoy", "Born today"], vm.born.map(fatPerson)));
  if (vm.news?.length) {
    out.push({
      type: "Column",
      gap: 8,
      children: [
        { type: "Text", text: "\xDAltimas noticias", textEn: "Latest news", style: "h3" },
        entryList(vm.news.map((n) => ({ title: n.title, subtitle: [n.src, fmtDate(n.date, lang3)].filter(Boolean).join(" \xB7 "), onTap: navTap("article", { id: n.id }) })))
      ]
    });
  }
  return { type: "Column", gap: 16, children: out };
}
var tabs = [{ id: "home", label: ["Inicio", "Home"], order: 1, icon: "home", load, view }];
var routes = {
  grid: {
    async load({ rowId }) {
      const r = await fetchRow(rowId);
      return { rowId, title: r.title, items: r.items.map(slim), ...r.next ? { next: r.next } : {} };
    },
    // The row's name is the screen heading (a root ListView has no header slot; a heading item would take a grid cell).
    title: (vm) => vm.title,
    view(vm) {
      if (!vm.items.length) return empty(["Sin resultados", "No results"]);
      return titleGridView(vm.items.map(fat), { onEndReached: vm.next ? tap("more", { route: "grid", params: { rowId: vm.rowId } }) : void 0, done: !vm.next });
    },
    async more(vm, { rowId }) {
      if (!vm.next) return vm;
      const r = await fetchRow(rowId, vm.next);
      const { next, ...rest } = vm;
      const { items: items2, capped } = appendUnique(rest.items, r.items.map(slim));
      return { ...rest, items: items2, ...r.next && !capped ? { next: r.next } : {} };
    }
  }
};
var events = {};

// src/screen/rankings.js
var rankings_exports = {};
__export(rankings_exports, {
  events: () => events2,
  routes: () => routes2,
  tabs: () => tabs2
});
var CHIPS = [
  { id: "top250movies", label: ["Top 250 pel\xEDculas", "Top 250 movies"] },
  { id: "top250tv", label: ["Top 250 series", "Top 250 series"] },
  { id: "popularmovies", label: ["Pel\xEDculas populares", "Popular movies"] },
  { id: "populartv", label: ["Series populares", "Popular series"] },
  { id: "boxoffice", label: ["Taquilla", "Box office"] },
  { id: "people", label: ["Personas populares", "Popular people"] }
];
var MAX = 50;
async function loadSel(sel) {
  if (sel === "people") {
    const people = await cached("imdb.list.meter.names", 30 * 60 * 1e3, async () => edges((await op("TopMeterNamesQuery", { first: 50 })).topMeterNames).map((n) => {
      const p = personItem(n);
      return p && { ...p, subtitle: n.meterRank?.currentRank ? "#" + n.meterRank.currentRank : void 0 };
    }).filter(Boolean).map(slimPerson));
    return { sel, people };
  }
  const r = await fetchRow(sel);
  return { sel, items: r.items.slice(0, MAX).map(slim) };
}
var load2 = () => loadSel("top250movies");
function view2(vm) {
  const chips = chipsBar(CHIPS, vm.sel, "rankingsPick");
  const label = CHIPS.find((c) => c.id === vm.sel)?.label || ["", ""];
  const list2 = vm.people ? personRow(label, vm.people.map(fatPerson)) : { type: "Column", gap: 8, children: [titleRow(label, vm.items.map(fat)), button(["Ver m\xE1s", "More"], navTap("grid", { rowId: vm.sel }))] };
  return { type: "Column", gap: 16, children: [chips, list2] };
}
var tabs2 = [{ id: "rankings", label: ["Rankings", "Rankings"], order: 2, icon: "star", load: load2, view: view2 }];
var routes2 = {};
var events2 = {
  async rankingsPick(ev) {
    const sel = String(ev.value ?? ev.arg ?? "");
    if (!CHIPS.some((c) => c.id === sel)) return null;
    return { state: saveVm(ev.state, tabKey("rankings"), await loadSel(sel)) };
  }
};

// src/screen/explore.js
var explore_exports = {};
__export(explore_exports, {
  EVENTS: () => EVENTS,
  events: () => events3,
  routes: () => routes3,
  tabs: () => tabs3
});
var T = 9e3;
var HOUR = 60 * 60 * 1e3;
var PAGE2 = 30;
var CAP = 120;
var VCAP = 48;
var PER_CAT = 8;
var CHIPS2 = [
  { id: "interests", label: ["Subg\xE9neros", "Sub-genres"] },
  { id: "awards", label: ["Premios", "Awards"] },
  { id: "videos", label: ["Videos", "Videos"] }
];
var EVENTS = [
  { id: "ev0000003", label: ["Premios \xD3scar", "Academy Awards"], cat: "bestPicture" },
  { id: "ev0000292", label: ["Globos de Oro", "Golden Globes"] },
  { id: "ev0000123", label: ["BAFTA", "BAFTA"] },
  { id: "ev0000223", label: ["Premios Emmy", "Primetime Emmys"] },
  { id: "ev0000147", label: ["Festival de Cannes", "Cannes Film Festival"] },
  { id: "ev0000598", label: ["Premios del Sindicato de Actores", "Actor Awards (SAG)"] },
  { id: "ev0000133", label: ["Critics' Choice", "Critics' Choice"] },
  { id: "ev0000299", label: ["Premios Goya", "Goya Awards"] },
  { id: "ev0000001", label: ["Premios Ariel", "Ariel Awards"] }
];
var eventOf = (id) => EVENTS.find((e) => e.id === id);
var lang = (ctx) => ctx?.lang === "en" ? 1 : 0;
var TITLE_FIELDS = "id titleText { text } titleType { id canHaveEpisodes } startYear: releaseYear { year } primaryImage { url } ratingsSummary { aggregateRating }";
var toItems = (conn) => edges(conn).map((n) => titleItem(n.title && { ...n.title, releaseYear: { startYear: n.title.startYear?.year } })).filter(Boolean).map(slim);
var pageOf = (d) => ({ items: toItems(d.advancedTitleSearch), next: d.advancedTitleSearch?.pageInfo?.hasNextPage ? d.advancedTitleSearch.pageInfo.endCursor : null, total: d.advancedTitleSearch?.total || 0 });
var interestTitles = (id, after) => gql(
  `query($i: InterestSearchConstraint, $n: Int!, $after: String) { advancedTitleSearch(first: $n, after: $after, constraints: { interestConstraint: $i }, sort: { sortBy: POPULARITY, sortOrder: ASC }) { total pageInfo { hasNextPage endCursor } edges { node { title { ${TITLE_FIELDS} } } } } }`,
  { i: { allInterestIds: [id] }, n: PAGE2, ...after ? { after } : {} },
  { timeoutMs: T }
).then(pageOf);
var awardTitles = (eventId, winners, cat, after) => gql(
  `query($a: AwardSearchConstraint, $n: Int!, $after: String) { advancedTitleSearch(first: $n, after: $after, constraints: { awardConstraint: $a }, sort: { sortBy: RELEASE_DATE, sortOrder: DESC }) { total pageInfo { hasNextPage endCursor } edges { node { title { ${TITLE_FIELDS} } } } } }`,
  { a: { allEventNominations: [{ eventId, ...winners ? { winnerFilter: "WINNER_ONLY" } : {}, ...cat ? { searchAwardCategoryId: cat } : {} }] }, n: PAGE2, ...after ? { after } : {} },
  { timeoutMs: T }
).then(pageOf);
var loadCategories = () => cached("imdb.explore.cats", 6 * HOUR, async () => {
  const d = await gql(`{ interestCategories(first: 30) { edges { node { text interests(first: ${PER_CAT}) { edges { node { id primaryText { text } } } } } } } }`, {}, { timeoutMs: T });
  return edges(d.interestCategories).map((c) => ({ t: c.text, i: edges(c.interests).map((n) => [n.id, n.primaryText?.text]).filter((p) => p[0] && p[1]) })).filter((c) => c.t && c.i.length);
});
var VIDEO2 = "id name { value } thumbnail { url } runtime { value } primaryTitle { id titleText { text } }";
var mapVideo = (n) => n?.id ? {
  id: n.id,
  t: n.name?.value || n.primaryTitle?.titleText?.text || "",
  s: [n.primaryTitle?.titleText?.text, fmtRuntime(n.runtime?.value)].filter(Boolean).join(" \xB7 "),
  th: n.thumbnail?.url ? imageUrl(n.thumbnail.url, 240) : ""
} : null;
var videoPage = (kind, n, after) => cached(`imdb.explore.vid.${kind}.${n}.${after || ""}`, 30 * 60 * 1e3, async () => {
  if (kind === "trending") return { items: edges({ edges: (await gql(`query($n: Int!) { trendingTitles(limit: $n) { titles { latestTrailer { ${VIDEO2} } } } }`, { n }, { timeoutMs: T })).trendingTitles?.titles?.map((t2) => ({ node: t2.latestTrailer })) }).map(mapVideo).filter(Boolean), next: null };
  if (kind === "recent") return { items: ((await gql(`query($n: Int!) { recentVideos(limit: $n) { videos { ${VIDEO2} } } }`, { n }, { timeoutMs: T })).recentVideos?.videos || []).map(mapVideo).filter(Boolean), next: null };
  const c = (await gql(`query($n: Int!, $after: ID) { videoRecommendations(first: $n, after: $after, context: { displayType: PORTRAIT_ORIENTATION supportedAdTypes: [DISPLAY_AD] }) { edges { node { __typename ... on VideoRecommendationsVideoItem { video { ${VIDEO2} } } } } pageInfo { hasNextPage endCursor } } }`, { n, ...after ? { after } : {} }, { timeoutMs: T })).videoRecommendations;
  return { items: edges(c).map((x) => mapVideo(x.video)).filter(Boolean), next: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null };
});
var KINDS = [
  { id: "trending", label: ["Tr\xE1ileres en tendencia", "Trending trailers"] },
  { id: "recent", label: ["Recientes", "Recent"] },
  { id: "clips", label: ["Clips", "Clips"] }
];
var awardName = (w) => {
  const e = w?.awardedEntities;
  return e?.awardNames?.[0]?.name?.nameText?.text || e?.awardTitles?.[0]?.title?.ignoreUseGetUserPreferredTitleTxt?.text || "";
};
var liveResults = () => op("EventLiveResultsQuery", { limit: 3 }, { timeoutMs: 6e3 }).then((d) => {
  const r = d?.eventLiveResults;
  if (!r) return null;
  const ws = r.eventEditionAward?.winners;
  const list2 = (Array.isArray(ws) ? ws : edges(ws)).map((w) => [w.category?.text, awardName(w)].filter(Boolean).join(": ")).filter(Boolean).slice(0, 3);
  const t2 = r.displayTitle?.value || r.eventEditionAward?.awardName || "";
  return t2 ? { t: t2, d: r.displayDescription?.value || "", w: list2 } : null;
}).catch(() => null);
async function loadSel2(sel) {
  if (sel === "awards") return { sel, live: await liveResults() };
  if (sel === "videos") {
    const rs = await Promise.allSettled(KINDS.map((k) => videoPage(k.id, 8)));
    if (rs.every((r) => r.status === "rejected")) throw rs[0].reason;
    return { sel, rows: KINDS.map((k, i) => ({ id: k.id, items: rs[i].status === "fulfilled" ? rs[i].value.items : [] })).filter((r) => r.items.length) };
  }
  return { sel: "interests", cats: await loadCategories() };
}
var sectionHead = (label, more) => ({
  type: "Row",
  gap: 8,
  children: [
    { type: "Text", text: label[0], textEn: label[1], style: "h3", flex: 1 },
    ...more ? [{ type: "TextButton", labelText: "Ver todo", labelTextEn: "See all", onPressed: more }] : []
  ]
});
var videoCard = (v, key) => ({
  type: "Column",
  key,
  gap: 4,
  width: 160,
  onTap: navTap("trailer", { videoId: v.id }),
  children: [
    ...v.th ? [{ type: "Image", url: v.th, w: 160, h: 96, fit: "cover" }] : [],
    { type: "Text", text: v.t, style: "caption", maxLines: 2 },
    ...v.s ? [{ type: "Text", text: v.s, style: "caption", color: "muted", maxLines: 1 }] : []
  ]
});
var banner = (live) => ({
  type: "Card",
  key: "live",
  children: [{
    type: "Column",
    gap: 4,
    padding: 12,
    children: [
      { type: "Text", text: live.t, style: "h4", maxLines: 2 },
      ...live.d ? [{ type: "Text", text: live.d, style: "caption", maxLines: 2 }] : [],
      ...live.w.map((w, i) => ({ type: "Text", key: "live-w" + i, text: w, maxLines: 2 }))
    ]
  }]
});
function view3(vm) {
  const chips = chipsBar(CHIPS2, vm.sel, "explorePick");
  let body;
  if (vm.sel === "awards") {
    body = {
      type: "Column",
      gap: 12,
      children: [
        ...vm.live ? [banner(vm.live)] : [],
        entryList(EVENTS.map((e) => ({ title: e.label, onTap: navTap("awardEvent", { eventId: e.id }) })), { key: "event" })
      ]
    };
  } else if (vm.sel === "videos") {
    body = {
      type: "Column",
      gap: 16,
      children: vm.rows.map((r) => ({
        type: "Column",
        key: "vrow-" + r.id,
        gap: 8,
        children: [
          sectionHead(KINDS.find((k) => k.id === r.id).label, navTap("videoList", { kind: r.id })),
          { type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 12, children: r.items.map((v) => videoCard(v, `v-${r.id}-${v.id}`)) }] }
        ]
      }))
    };
  } else {
    body = {
      type: "Column",
      gap: 16,
      children: vm.cats.map((c, ci) => ({
        type: "Column",
        key: "cat-" + ci,
        gap: 8,
        children: [
          { type: "Text", text: c.t, style: "h3" },
          { type: "Row", wrap: true, gap: 8, children: c.i.map(([id, name]) => ({ ...button(name, navTap("interest", { id })), key: `in-${ci}-${id}`, borderRadius: "full" })) }
        ]
      }))
    };
  }
  return { type: "Column", gap: 16, children: [chips, body] };
}
var grid = (vm, route, params) => {
  const more = tap("more", { route, params });
  return [
    titleGridView(vm.items.map(fat), { key: route + "-grid", padded: false, onEndReached: vm.next ? more : void 0, done: !vm.next }),
    ...vm.next ? [button(["M\xE1s", "More"], more)] : []
  ];
};
var interestRoute = {
  async load({ id }) {
    if (!/^in\d+$/.test(String(id))) throw kino.error("not_found", "invalid interest id", { userMessage: "Subg\xE9nero no disponible." });
    const [info2, page] = await Promise.all([
      cached("imdb.explore.interest." + id, 6 * HOUR, async () => {
        const i = (await op("InterestQuery", { id }, { timeoutMs: T })).interest;
        return { name: i?.primaryText?.text || "", kind: i?.secondaryText?.text || "", desc: i?.description?.value?.plainText || "", img: i?.primaryImage?.url ? imageUrl(i.primaryImage.url, 600) : "" };
      }),
      interestTitles(id)
    ]);
    if (!info2.name) throw kino.error("not_found", "interest not found", { userMessage: "Subg\xE9nero no disponible." });
    return { id, ...info2, ...page };
  },
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const page = await interestTitles(id, vm.next);
    const { items: items2, capped } = appendUnique(vm.items, page.items, CAP);
    return { ...vm, items: items2, next: page.next && !capped ? page.next : null };
  },
  title: (vm) => vm.name,
  view: (vm, ctx) => ({
    type: "Column",
    gap: 12,
    children: [
      ...vm.img ? [{ type: "Image", url: vm.img, aspect: "16:9", fit: "cover" }] : [],
      ...vm.kind ? [{ type: "Text", text: vm.kind, style: "caption", color: "muted" }] : [],
      ...vm.desc ? [{ type: "Text", text: vm.desc, maxLines: 6 }] : [],
      ...vm.items.length ? grid(vm, "interest", ctx?.route?.params || { id: vm.id }) : [empty(["Sin resultados", "No results"])]
    ]
  })
};
var loadAward = async (eventId, winners, cat) => ({ eventId, winners, cat, ...await awardTitles(eventId, winners, cat) });
var awardRoute = {
  async load({ eventId, winners }) {
    const ev = eventOf(eventId);
    if (!ev) throw kino.error("not_found", "unknown event", { userMessage: "Premio no disponible." });
    return loadAward(eventId, winners !== false, ev.cat || "");
  },
  async more(vm) {
    if (!vm.next) return vm;
    const page = await awardTitles(vm.eventId, vm.winners, vm.cat, vm.next);
    const { items: items2, capped } = appendUnique(vm.items, page.items, CAP);
    return { ...vm, items: items2, next: page.next && !capped ? page.next : null };
  },
  title: (vm, ctx) => eventOf(vm.eventId)?.label[lang(ctx)] || "",
  view(vm, ctx) {
    const ev = eventOf(vm.eventId);
    const picks = [
      chipsBar([{ id: "winners", label: ["Ganadores", "Winners"] }, { id: "nominees", label: ["Nominados", "Nominees"] }], vm.winners ? "winners" : "nominees", "awardPick", { key: "chips-awardPick" }),
      ...ev?.cat ? [chipsBar([{ id: ev.cat, label: ["Mejor pel\xEDcula", "Best picture"] }, { id: "all", label: ["Todas las categor\xEDas", "All categories"] }], vm.cat || "all", "awardCat", { key: "chips-awardCat" })] : []
    ];
    return {
      type: "Column",
      gap: 12,
      children: [
        ...picks,
        ...vm.items.length ? grid(vm, "awardEvent", ctx?.route?.params || { eventId: vm.eventId }) : [empty(["Sin resultados", "No results"])]
      ]
    };
  }
};
var videoListRoute = {
  async load({ kind }) {
    const k = KINDS.find((x) => x.id === kind);
    if (!k) throw kino.error("not_found", "unknown video list", { userMessage: "Lista no disponible." });
    return { kind, ...await videoPage(kind, 24) };
  },
  async more(vm) {
    if (!vm.next) return vm;
    const page = await videoPage(vm.kind, 24, vm.next);
    const { items: items2, capped } = appendUnique(vm.items, page.items, VCAP);
    return { ...vm, items: items2, next: page.next && !capped ? page.next : null };
  },
  title: (vm, ctx) => KINDS.find((k) => k.id === vm.kind)?.label[lang(ctx)] || "",
  view: (vm, ctx) => !vm.items.length ? empty(["Sin videos", "No videos"]) : {
    type: "Column",
    children: [
      ...vm.items.map((v) => ({
        type: "ListTile",
        key: "vl-" + v.id,
        title: v.t,
        ...v.s ? { subtitle: v.s } : {},
        ...v.th ? { leading: { type: "Image", url: v.th, w: 96, h: 64, fit: "cover" } } : {},
        onTap: navTap("trailer", { videoId: v.id })
      })),
      ...vm.next ? [button(["M\xE1s", "More"], tap("more", { route: "videoList", params: ctx?.route?.params || { kind: vm.kind } }))] : []
    ]
  }
};
var routes3 = { interest: interestRoute, awardEvent: awardRoute, videoList: videoListRoute };
var pickAward = (change) => async (ev) => {
  const r = ev.route;
  const key = vmKey(r?.name, r?.params);
  const vm = ev.state?.vm?.[key];
  if (r?.name !== "awardEvent" || !vm) return null;
  const next = change(vm, String(ev.value ?? ev.arg ?? ""));
  if (!next) return null;
  return { state: saveVm(ev.state, key, await loadAward(vm.eventId, next.winners, next.cat), [key]) };
};
var events3 = {
  async explorePick(ev) {
    const sel = String(ev.value ?? ev.arg ?? "");
    if (!CHIPS2.some((c) => c.id === sel)) return null;
    return { state: saveVm(ev.state, tabKey("explore"), await loadSel2(sel)) };
  },
  awardPick: pickAward((vm, v) => v === "winners" || v === "nominees" ? { winners: v === "winners", cat: vm.cat } : null),
  awardCat: pickAward((vm, v) => {
    const ev = eventOf(vm.eventId);
    return ev?.cat && (v === ev.cat || v === "all") ? { winners: vm.winners, cat: v === "all" ? "" : v } : null;
  })
};
var tabs3 = [{ id: "explore", label: ["Explorar", "Explore"], order: 3, icon: "movie", load: () => loadSel2("interests"), view: view3 }];

// src/screen/search.js
var search_exports = {};
__export(search_exports, {
  events: () => events4,
  routes: () => routes4,
  splitSuggest: () => splitSuggest,
  tabs: () => tabs4
});
function splitSuggest(list2) {
  const titles = [];
  const people = [];
  for (const s3 of list2 || []) {
    if (!s3 || !s3.title) continue;
    if (/^tt\d+$/.test(s3.id)) {
      titles.push({ id: s3.id, title: s3.title, kind: /series|episode|tv/i.test(s3.kind || "") ? "series" : "movie", ...s3.year ? { year: s3.year } : {}, ...s3.image ? { poster: imageUrl(s3.image, 300) } : {} });
    } else if (/^nm\d+$/.test(s3.id)) {
      people.push({ id: s3.id, name: s3.title, ...s3.image ? { image: imageUrl(s3.image, 300) } : {} });
    }
  }
  return { titles, people };
}
var uniq = (xs) => {
  const seen = /* @__PURE__ */ new Set();
  return xs.filter((x) => !seen.has(x.id) && seen.add(x.id));
};
async function run(q) {
  const [sg, ms] = await Promise.allSettled([suggest(q), op("MainSearchQuery", { first: 20, options: { searchTerm: q }, knownForLimit: 1 })]);
  if (sg.status === "rejected" && ms.status === "rejected") throw ms.reason;
  const ents = ms.status === "fulfilled" ? edges(ms.value.mainSearch).map((n) => n.entity).filter(Boolean) : [];
  const s3 = sg.status === "fulfilled" ? splitSuggest(sg.value) : { titles: [], people: [] };
  const titles = ents.filter((e) => e.__typename === "Title").map(titleItem).filter(Boolean);
  const people = ents.filter((e) => e.__typename === "Name").map(personItem).filter(Boolean);
  return { q, titles: uniq([...titles, ...s3.titles]).slice(0, 40).map(slim), people: uniq([...people, ...s3.people]).slice(0, 20).map(slimPerson) };
}
var field = { type: "TextField", key: "q", labelText: "Buscar pel\xEDculas, series o personas", labelTextEn: "Search movies, series or people", onSubmitted: "searchSubmit" };
function view4(vm, ctx) {
  const f = ctx?.route?.name === "search" ? { ...field, autofocus: true } : field;
  const out = [vm.q ? { ...f, value: vm.q } : f];
  if (vm.q && !vm.titles.length && !vm.people.length) out.push(empty(["Sin resultados", "No results"]));
  if (vm.people.length) out.push(personRow(["Personas", "People"], vm.people.map(fatPerson)));
  if (vm.titles.length) out.push(titleGridView(vm.titles.map(fat), { padded: false }));
  return { type: "Column", gap: 16, children: out };
}
var tabs4 = [{ id: "search", label: ["Buscar", "Search"], order: 6, icon: "search", load: async () => ({ q: "", titles: [], people: [] }), view: view4 }];
var routes4 = { search: { load: async () => ({ q: "", titles: [], people: [] }), view: view4 } };
var events4 = {
  async searchSubmit(ev) {
    const q = String(ev.value ?? ev.state?.inputs?.q ?? "").trim();
    if (q.length < 2) return null;
    const r = ev.route;
    const key = r?.name === "search" ? vmKey("search", {}) : tabKey("search");
    return { state: saveVm(ev.state, key, await run(q), [key]) };
  }
};

// src/screen/news.js
var news_exports = {};
__export(news_exports, {
  events: () => events5,
  routes: () => routes5,
  tabs: () => tabs5
});
var PAGE3 = 20;
var MAX_ITEMS = 100;
var MAX_TEXT = 12e3;
var CATS = [["TOP", "Destacadas", "Top"], ["MOVIE", "Cine", "Movies"], ["TV", "TV", "TV"], ["CELEBRITY", "Celebridades", "Celebrities"], ["INDIE", "Indie", "Indie"]].map(([id, es, en]) => ({ id, label: [es, en] }));
var s = (v) => v == null ? "" : String(v);
var https = (u) => /^https:\/\//.test(s(u)) ? s(u) : "";
function newsItem(n) {
  const title = n?.articleTitle?.plainText;
  if (!n?.id || !title) return null;
  return {
    id: n.id,
    title: title.slice(0, 200),
    source: s(n.source?.homepage?.label).slice(0, 60),
    date: s(n.date).slice(0, 10)
  };
}
async function fetchPage(cat, after) {
  const d = await op("NewsByCategoryQuery", { category: cat, first: PAGE3, after: after || null });
  const conn = d?.news;
  const items2 = (conn?.edges || []).map((e) => newsItem(e?.node)).filter(Boolean);
  const pi = conn?.pageInfo || {};
  return { items: items2, after: pi.hasNextPage ? s(pi.endCursor) : "" };
}
var load3 = async (cat) => {
  const p = await fetchPage(cat);
  return { cat, items: p.items, after: p.after, done: !p.after };
};
function view5(vm, ctx) {
  const lang3 = ctx?.lang;
  const entries = vm.items.map((it) => ({
    title: it.title,
    subtitle: [it.source, fmtDate(it.date, lang3)].filter(Boolean).join(" \xB7 "),
    onTap: navTap("article", { id: it.id })
  }));
  return {
    type: "Column",
    gap: 12,
    children: [
      chipsBar(CATS, vm.cat, "newsCategory"),
      entries.length ? entryList(entries) : empty(["Sin noticias", "No news"]),
      ...vm.done ? [] : [button(["Ver m\xE1s", "More"], tap("more", { tab: "news" }))]
    ]
  };
}
var tabs5 = [{
  id: "news",
  label: ["Noticias", "News"],
  order: 4,
  icon: "list",
  load: () => load3("TOP"),
  view: view5,
  more: async (vm) => {
    if (vm.done) return vm;
    const p = await fetchPage(vm.cat, vm.after);
    const { items: items2, capped } = appendUnique(vm.items, p.items, MAX_ITEMS);
    return { ...vm, items: items2, after: capped ? "" : p.after, done: !p.after || capped };
  }
}];
function blocks(text2) {
  const out = [];
  let cur = "";
  for (const para of s(text2).slice(0, MAX_TEXT).split(/\n+/)) {
    for (let p = para; p; p = p.slice(2e3)) {
      const piece = p.slice(0, 2e3);
      if (cur && cur.length + piece.length + 2 > 2e3) {
        out.push(cur);
        cur = "";
      }
      cur = cur ? cur + "\n\n" + piece : piece;
    }
  }
  if (cur) out.push(cur);
  return out;
}
var routes5 = {
  article: {
    load: async (params) => {
      const d = await op("NewsArticleQuery", { niconst: s(params.id) });
      const n = d?.newsArticle;
      const item = newsItem(n);
      if (!item) throw kino.error("not_found", "article " + params.id, { userMessage: "No se encontr\xF3 la noticia." });
      const img = n.image?.url && imageUrl(n.image.url, 720);
      return {
        ...item,
        image: https(img),
        blocks: blocks(n.text?.plainText),
        href: https(n.externalUrl) || https(n.source?.homepage?.url)
      };
    },
    view: (vm, ctx) => ({
      type: "Column",
      gap: 12,
      children: [
        ...vm.image ? [{ type: "Image", url: vm.image, fit: "cover", h: 200 }] : [],
        { type: "Text", text: vm.title, style: "h2" },
        { type: "Text", text: [vm.source, fmtDate(vm.date, ctx?.lang)].filter(Boolean).join(" \xB7 "), style: "caption" },
        ...vm.blocks.map((b) => ({ type: "Text", text: b })),
        ...vm.href ? [button(["Ver noticia", "Read the story"], { go: { url: { href: vm.href, title: vm.title.slice(0, 60) } } }, { primary: true })] : []
      ]
    })
  }
};
var events5 = {
  newsCategory: async (ev) => {
    const cat = CATS.some((c) => c.id === (ev.arg ?? ev.value)) ? ev.arg ?? ev.value : "TOP";
    return { state: saveVm(ev.state, tabKey("news"), await load3(cat)) };
  }
};

// src/screen/cinemas.js
var cinemas_exports = {};
__export(cinemas_exports, {
  events: () => events6,
  routes: () => routes6,
  tabs: () => tabs6
});
var RADIUS = 2e4;
var DAY = 864e5;
var s2 = (v) => v == null ? "" : String(v);
var place = () => {
  const postalCode = s2(kino.config.get("postalCode")).trim();
  return { postalCode, country: s2(kino.config.get("country")) || "US" };
};
var location = (p) => ({ postalCode: { postalCode: p.postalCode, country: p.country }, radiusInMeters: RADIUS });
var iso = (ms) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}T00:00:00Z`;
};
var range = (days) => {
  const t2 = Date.now();
  return { startTime: iso(t2), endTime: iso(t2 + days * DAY) };
};
var clock = (iso2) => {
  const m = /T(\d{2}):(\d{2})/.exec(s2(iso2));
  if (!m) return "";
  const h = Number(m[1]);
  return (h % 12 || 12) + ":" + m[2] + (h < 12 ? " AM" : " PM");
};
var km = (m) => m ? (m / 1e3).toFixed(1) + " km" : "";
async function loadTheaters() {
  const p = place();
  if (!p.postalCode) return { need: true, theaters: [] };
  const loc3 = location(p);
  const theaters = await cached(`imdb.cin.${p.country}.${p.postalCode}`, 36e5, async () => {
    const d = await op("NearbyTheatersQuery", { filter: { location: loc3 }, location: loc3, limit: 20 });
    return edges(d?.nearbyCinemas).filter((c) => c.id).map((c) => ({
      id: c.id,
      name: s2(c.name?.text).slice(0, 100),
      addr: s2(c.location?.text).slice(0, 120),
      dist: km(c.distanceToCinema?.distanceInMeters)
    }));
  });
  return { need: false, theaters };
}
var WEEKDAYS = { es: ["dom", "lun", "mar", "mi\xE9", "jue", "vie", "s\xE1b"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
function dayLabel(day, lang3) {
  const en = lang3 === "en";
  const now = Date.now();
  if (day === iso(now).slice(0, 10)) return en ? "Today" : "Hoy";
  if (day === iso(now + DAY).slice(0, 10)) return en ? "Tomorrow" : "Ma\xF1ana";
  const [y, m, d] = day.split("-").map(Number);
  return `${WEEKDAYS[en ? "en" : "es"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${d}`;
}
function shows(byType, lang3) {
  const days = /* @__PURE__ */ new Map();
  for (const g of byType || []) {
    const label = s2(g?.screeningType?.text);
    for (const t2 of g?.showtimes || []) {
      const time = s2(t2?.screeningStart?.text) || clock(t2?.screeningStart?.dateTime);
      if (!time) continue;
      const day = /^(\d{4}-\d{2}-\d{2})T/.exec(s2(t2?.screeningStart?.dateTime))?.[1] || "";
      const types = days.get(day) || days.set(day, /* @__PURE__ */ new Map()).get(day);
      (types.get(label) || types.set(label, []).get(label)).push(time);
    }
  }
  return [...days.keys()].sort().map((day) => {
    const types = [...days.get(day)].map(([label, times]) => (label ? label + ": " : "") + times.join(", ")).join(" \xB7 ");
    return day ? `${dayLabel(day, lang3)} \u2014 ${types}` : types;
  }).join(" | ").slice(0, 500);
}
var view6 = (vm) => {
  if (vm.need) {
    return {
      type: "Column",
      gap: 12,
      children: [
        textBlock(["Cines cercanos", "Nearby cinemas"], ["Escribe tu c\xF3digo postal para ver las salas cercanas y sus horarios.", "Enter your postal code to see nearby cinemas and showtimes."]),
        { type: "settings", keys: ["postalCode", "country"], onSaved: "cinemasSaved" }
      ]
    };
  }
  if (!vm.theaters.length) return empty(["No hay salas cerca de ese c\xF3digo postal", "No cinemas near that postal code"]);
  return entryList(vm.theaters.map((c) => ({
    title: c.name,
    subtitle: [c.addr, c.dist].filter(Boolean).join(" \xB7 "),
    onTap: navTap("theater", { id: c.id })
  })));
};
var tabs6 = [{ id: "cinemas", label: ["Cines", "Cinemas"], order: 5, icon: "tv", load: loadTheaters, view: view6 }];
var routes6 = {
  theater: {
    load: async (params, ctx) => {
      const p = place();
      if (!p.postalCode) return { need: true, movies: [] };
      const d = await op("ShowtimesByTheaterQuery", {
        cinemaId: s2(params.id),
        ...range(1),
        location: location(p),
        first: 20,
        fetchCinema: true,
        isLoggedIn: false
      });
      const c = d?.cinema || {};
      const lang3 = ctx?.lang || dataLang();
      const movies = edges(d?.advancedTitleSearch).map((n) => {
        const t2 = n.title || {};
        const title = (t2.ignoreUseGetUserPreferredTitleTxt || t2.ignoreUseGetUserPreferredTitleOrig)?.text;
        const times = shows(edges(t2.cinemaShowtimesByScreeningType).flatMap((e) => e.showtimesByScreeningType || []), lang3);
        return t2.id && title && times ? { id: t2.id, title: title.slice(0, 120), year: t2.releaseYear?.year, times } : null;
      }).filter(Boolean);
      return { name: s2(c.name?.text), addr: s2(c.location?.text), phone: s2(c.contactDetails?.phoneNumber), movies };
    },
    view: (vm) => vm.need ? view6(vm) : {
      type: "Column",
      gap: 12,
      children: [
        { type: "Text", text: vm.name || "Cine", ...vm.name ? {} : { textEn: "Cinema" }, style: "h2" },
        ...vm.addr || vm.phone ? [{ type: "Text", text: [vm.addr, vm.phone].filter(Boolean).join(" \xB7 "), style: "caption" }] : [],
        vm.movies.length ? entryList(vm.movies.map((m) => ({ title: m.title + (m.year ? ` (${m.year})` : ""), subtitle: m.times, onTap: navTap("title", { id: m.id }) }))) : empty(["Sin funciones hoy", "No showtimes today"])
      ]
    }
  },
  showtimes: {
    load: async (params, ctx) => {
      const p = place();
      if (!p.postalCode) return { need: true, title: "", cinemas: [] };
      const d = await op("ShowtimesByTitleQuery", {
        titleId: s2(params.titleId),
        ...range(7),
        location: location(p),
        first: 20,
        fetchTitle: true,
        isLoggedIn: false
      });
      const t2 = d?.title || {};
      const cinemas = edges(t2.cinemaShowtimesByScreeningType).map((n) => {
        const times = shows(n.showtimesByScreeningType, ctx?.lang || dataLang());
        return n.cinema?.id && times ? { id: n.cinema.id, name: s2(n.cinema.name?.text).slice(0, 100), dist: km(n.cinema.distanceToCinema?.distanceInMeters), times } : null;
      }).filter(Boolean);
      return { title: s2((t2.ignoreUseGetUserPreferredTitleTxt || t2.ignoreUseGetUserPreferredTitleOrig)?.text), cinemas };
    },
    view: (vm) => vm.need ? view6({ need: true }) : {
      type: "Column",
      gap: 12,
      children: [
        ...vm.title ? [{ type: "Text", text: vm.title, style: "h2" }] : [],
        vm.cinemas.length ? entryList(vm.cinemas.map((c) => ({ title: c.name + (c.dist ? ` \xB7 ${c.dist}` : ""), subtitle: c.times, onTap: navTap("theater", { id: c.id }) }))) : empty(["Sin funciones cerca", "No showtimes nearby"])
      ]
    }
  }
};
var events6 = {
  // Settings may be saved from the tab or from a theater/showtimes route showing the form: refresh both.
  cinemasSaved: async (ev) => {
    let patch = saveVm(ev.state, tabKey("cinemas"), await loadTheaters());
    const r = ev.route;
    if (r && routes6[r.name]) {
      const key = vmKey(r.name, r.params);
      patch = saveVm({ ...ev.state, ...patch }, key, await routes6[r.name].load(r.params || {}, ev), [key]);
    }
    return { state: patch };
  }
};

// src/screen/title.js
var title_exports = {};
__export(title_exports, {
  events: () => events7,
  routes: () => routes7,
  tabs: () => tabs7
});

// src/sources.js
var WAIT_MS = 2500;
var ARTICLES = /* @__PURE__ */ new Set(["the", "el", "la", "los", "las"]);
var norm = (s3) => String(s3 ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, " ").split(" ").filter((w) => w && !ARTICLES.has(w)).join(" ");
var yearOf = (v) => {
  const n = parseInt(v, 10);
  return n > 1800 ? n : 0;
};
var isSeries = (k) => k === "series" || k === "tv" || k === "anime";
var kindOk = (want, got) => !want || !got || want === "series" === isSeries(got);
function matches(it, { title, originalTitle, year, kind }) {
  if (!it || typeof it !== "object") return false;
  const t2 = norm(it.title);
  if (!t2 || t2 !== norm(title) && t2 !== norm(originalTitle)) return false;
  const a = yearOf(it.year), b = yearOf(year);
  if (a && b && Math.abs(a - b) > 1) return false;
  return kindOk(kind, it.kind);
}
async function search(q, kind) {
  const all = await kino.plugins.callAll("mine", "search", { q, ...kind ? { type: kind } : {} });
  return Array.isArray(all) ? all.filter((r) => r && r.ok && Array.isArray(r.value)) : [];
}
var pick = (rows2, want) => rows2.map((r) => {
  const it = r.value.find((x) => matches(x, want));
  return it && r.repo && it.ref != null ? { repo: String(r.repo), id: String(it.id ?? it.ref), name: String(r.name || r.repo.split("/")[1] || r.repo).slice(0, 40), item: {
    id: String(it.id ?? it.ref),
    ref: String(it.ref),
    title: String(it.title).slice(0, 120),
    kind: isSeries(it.kind) ? "series" : "movie",
    ...it.year ? { year: it.year } : {}
  } } : null;
}).filter(Boolean);
async function run2(want, t0) {
  const q = want.originalTitle || want.title;
  let rows2 = await search(q, want.kind);
  if (Date.now() - t0 < WAIT_MS && !rows2.some((r) => r.value.length) && want.originalTitle && want.title && norm(want.title) !== norm(want.originalTitle)) rows2 = await search(want.title, want.kind);
  return pick(rows2, want);
}
async function findInMyPlugins(want) {
  try {
    if (typeof kino === "undefined" || typeof kino.plugins !== "object" || typeof kino.plugins?.callAll !== "function" || !(want.originalTitle || want.title)) return [];
    const out = await Promise.race([run2(want, Date.now()), kino.sleep(WAIT_MS).then(() => [])]);
    return out.slice(0, 32);
  } catch {
    return [];
  }
}

// src/watch.js
var clean2 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));
async function watchOptions(tt, { country, timeoutMs } = {}) {
  return cached(`imdb.watch.${tt}`, 6 * 3600 * 1e3, async () => {
    const d = await op("TitleWatchOptionsByCategoryQuery", { tconst: tt, platformLinkFormatId: "ANDROID", platformId: "ANDROID" }, { timeoutMs, country });
    const lists2 = d?.title?.watchOptionsByCategory?.categorizedWatchOptionsList || [];
    return lists2.flatMap((l) => (l.watchOptions || []).map((w) => {
      const provider = w.provider?.name?.value;
      const category = l.categoryName?.value;
      if (!provider || !category) return null;
      return clean2({ provider, category, url: w.link, logo: imageUrl(w.provider.logos?.icon?.url, 96), price: w.shortDescription?.value });
    }).filter(Boolean));
  }, country);
}

// src/screen/blocks.js
var AMAZON2 = "https://m.media-amazon.com/images/M/";
var str2 = (v) => v == null ? "" : String(v);
var cut = (s3, n) => str2(s3).length > n ? str2(s3).slice(0, n - 1) + "\u2026" : str2(s3);
var loc2 = (field2, v) => Array.isArray(v) ? { [field2]: str2(v[0]), [field2 + "En"]: str2(v[1] ?? v[0]) } : { [field2]: str2(v) };
var T2 = (label, extra) => ({ type: "Text", ...loc2("text", label), ...extra });
var lg = (lang3) => lang3 === "en" ? "en" : "es";
var shortImg = (u) => str2(u).startsWith(AMAZON2) ? str2(u).slice(AMAZON2.length) : u;
var fullImg = (u) => u && !str2(u).startsWith("https://") ? AMAZON2 + u : u;
function paragraphs(s3, max = 1500) {
  const out = [];
  for (const p of str2(s3).split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)) {
    let rest = p;
    while (rest.length > max) {
      const at = Math.max(rest.lastIndexOf(". ", max), rest.lastIndexOf(" ", max));
      const i = at > max / 2 ? at + 1 : max;
      out.push(rest.slice(0, i).trim());
      rest = rest.slice(i).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}
var sectionTitle = (label, extra) => T2(label, { style: "h3", ...extra });
function dataTable(rows2, { head: head2, key, flex = [2, 3] } = {}) {
  const row = (cells, i) => ({ type: "TableRow", children: cells.map((c) => ({ type: "TableCell", ...loc2("text", c) })), key: `${key || "t"}-r${i}` });
  const all = head2 ? [head2, ...rows2] : rows2;
  return { type: "DataTable", ...key ? { key } : {}, ...head2 ? { header: true } : {}, zebra: true, wrap: true, columns: flex.map((f) => ({ flex: f })), children: all.map(row) };
}
var kvRows = (facts, opts) => dataTable((facts || []).filter((f) => f && str2(f.v)).map((f) => [f.k, cut(f.v, 300)]), opts);
var factCard = (text2, key) => ({ type: "Card", variant: "outlined", key, children: [{ type: "Text", text: cut(text2, 1900) }] });
var quoteCard = (lines, key) => ({
  type: "Card",
  variant: "outlined",
  key,
  gap: 8,
  children: (lines || []).slice(0, 6).flatMap((l) => [
    ...l.c ? [{ type: "Text", text: cut(l.c, 80), style: "label", color: "primary" }] : [],
    { type: "Text", text: cut(l.t, 500) }
  ])
});
var fmt = (d, lang3) => d ? fmtDate(String(d).slice(0, 10), lg(lang3)) : "";
function awardGroups(items2, { key = "aw" } = {}) {
  const groups = [];
  for (const a of items2 || []) {
    let g = groups.find((x) => x.ev === a.ev);
    if (!g) groups.push(g = { ev: a.ev, rows: [], wins: 0 });
    g.rows.push(a);
    if (a.win) g.wins++;
  }
  groups.sort((x, y) => y.wins - x.wins || y.rows.length - x.rows.length);
  return {
    type: "Column",
    gap: 16,
    children: groups.map((g, gi) => ({
      type: "Column",
      gap: 8,
      key: `${key}-g${gi}`,
      children: [
        sectionTitle(g.ev || ["Premios", "Awards"], { maxLines: 2 }),
        ...g.rows.map((a, i) => ({
          type: "Card",
          variant: "outlined",
          key: `${key}-g${gi}-${i}`,
          gap: 4,
          ...a.tid ? { onTap: navTap("title", { id: a.tid }) } : {},
          children: [
            { type: "Row", gap: 8, children: [
              a.win ? { type: "Badge", text: "Gan\xF3", textEn: "Won", color: "primary" } : { type: "Badge", text: "Nominada", textEn: "Nominated", color: "muted" },
              ...a.y ? [{ type: "Text", text: String(a.y), style: "caption" }] : []
            ] },
            ...a.cat ? [{ type: "Text", text: cut(a.cat, 120), style: "h5", maxLines: 2 }] : [],
            ...a.t ? [{ type: "Text", text: cut(a.t, 100), style: "caption", color: "muted", maxLines: 1 }] : []
          ]
        }))
      ]
    }))
  };
}
var reviewCard = (r, lang3, key) => ({
  type: "Card",
  variant: "outlined",
  key,
  gap: 8,
  children: [
    { type: "Row", gap: 8, children: [
      ...r.rating != null ? [{ type: "Badge", text: `\u2605 ${r.rating}`, color: "primary" }] : [],
      ...r.head ? [{ ...T2(cut(r.head, 120), { style: "h5", maxLines: 2 }), flex: 1 }] : []
    ] },
    ...r.body ? [{ type: "Text", text: cut(r.body, 700), maxLines: 8 }] : [],
    { type: "Text", text: [r.by, fmt(r.date, lang3)].filter(Boolean).join(" \xB7 "), style: "caption", color: "muted" }
  ]
});
var newsCard = (n, lang3, key) => ({
  type: "Card",
  variant: "outlined",
  flush: true,
  key,
  onTap: navTap("article", { id: n.id }),
  children: [
    ...n.img ? [{ type: "Image", url: fullImg(n.img), aspect: "16:9", fit: "cover", alt: cut(n.t, 80) }] : [],
    { type: "Column", padding: 12, gap: 4, children: [
      { type: "Text", text: cut(n.t, 160), style: "h5", maxLines: 3 },
      { type: "Text", text: [n.s, fmt(n.d, lang3)].filter(Boolean).join(" \xB7 "), style: "caption", color: "muted", maxLines: 1 }
    ] }
  ]
});
var SEV = { noneVotes: [0.05, "Ninguna", "None", "muted"], mildVotes: [0.33, "Leve", "Mild", "secondary"], moderateVotes: [0.66, "Moderada", "Moderate", "warning"], severeVotes: [1, "Alta", "Severe", "error"] };
var SEVERITIES = Object.keys(SEV);
function severityRow(c, key) {
  const [level, es, en, color] = SEV[c.sev] || [0, c.st || "\u2014", c.st || "\u2014", "muted"];
  return {
    type: "Column",
    gap: 8,
    key,
    children: [
      { type: "Row", gap: 8, children: [{ ...T2(c.cat, { style: "h4" }), flex: 1 }, { type: "Badge", text: SEV[c.sev] ? es : c.st || "\u2014", textEn: SEV[c.sev] ? en : c.st || "\u2014", color }] },
      { type: "LinearProgressIndicator", value: level, ...c.n ? { labelText: `${c.n} votos`, labelTextEn: `${c.n} votes` } : {} },
      ...c.items?.length ? [{
        type: "ExpansionTile",
        key: key + "-x",
        items: [{
          key: "d",
          title: `Detalles (${c.items.length})`,
          titleEn: `Details (${c.items.length})`,
          children: c.items.map((t2) => ({ type: "Text", text: cut(t2, 400) }))
        }]
      }] : []
    ]
  };
}
function ratingBars(counts, { key = "bars" } = {}) {
  const max = Math.max(1, ...counts);
  return {
    type: "Column",
    gap: 4,
    key,
    children: counts.map((n, i) => ({
      type: "LinearProgressIndicator",
      key: `${key}-${10 - i}`,
      value: n / max,
      labelText: `${10 - i} \u2605 \xB7 ${fmtVotes(n)}`
    }))
  };
}
var moreNote = (shown, total) => total > shown ? { type: "Text", text: `${shown} de ${total}`, textEn: `${shown} of ${total}`, style: "caption", color: "muted" } : null;

// src/screen/title.js
var txt = (text2, style, extra) => ({ type: "Text", text: String(text2), ...style ? { style } : {}, ...extra });
var hscroll2 = (children) => ({ type: "SingleChildScrollView", direction: "horizontal", children: [{ type: "Row", gap: 8, children }] });
var badge = (es, en) => ({ type: "Badge", text: es, textEn: en });
var langOf = (ctx) => ctx?.lang === "en" ? "en" : "es";
var CORE = `query($id: ID!) { title(id: $id) {
 id ignoreUseGetUserPreferredTitleTxt: titleText{text} originalTitleText{text} releaseYear{startYear: year endYear}
 titleType{id canHaveEpisodes} primaryImage{url} runtime{seconds} certificate{rating}
 genres{genres{text}} plot{plotText{plainText}}
 ratingsSummary{aggregateRating voteCount topRanking{rank}} metacritic{metascore{score}}
 prestigiousAwardSummary{nominations wins award{text}} latestTrailer{id}
 images(first:4){edges{node{url width height}}}
}}`;
var PEOPLE = `query($id: ID!) { title(id: $id) {
 cast: principalCreditsV2(filter:{mode:"TOP_CAST"}){credits(limit:15){name{id nameText{text} primaryImage{url}}}}
 groups: principalCreditsV2{credits(limit:3){name{id nameText{text}}}}
 moreLikeThisTitles(first:12){edges{node{id titleText{text} releaseYear{startYear: year} primaryImage{url} ratingsSummary{aggregateRating} titleType{id canHaveEpisodes}}}}
}}`;
var slimTitle = (it) => ({ ...slim(it), ...it.rating != null ? { rating: it.rating } : {} });
async function loadTitle({ id }) {
  const peopleP = gql(PEOPLE, { id }).catch(() => ({}));
  const watchP = Promise.race([watchOptions(id, { timeoutMs: 9e3 }), kino.sleep(WATCH_WAIT_MS).then(() => null)]).catch(() => null);
  const core = await gql(CORE, { id });
  const n = core.title;
  if (!n) throw kino.error("not_found", "title not found", { userMessage: "No encontramos ese t\xEDtulo en IMDb." });
  const base = titleItem(n) || { id, title: id, kind: "movie" };
  const [people, mine, watch] = await Promise.all([peopleP, findInMyPlugins({ title: base.title, originalTitle: n.originalTitleText?.text, year: base.year, kind: base.kind }), watchP]);
  const p = people.title || {};
  const cast = (p.cast?.[0]?.credits || []).map((c) => personItem(c.name)).filter(Boolean).map(({ id: i, name, image }) => ({ id: i, name, image }));
  const castIds = new Set(cast.map((c) => c.id));
  const crew = (p.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name.id)) || [];
  const wide = edges(n.images).find((i) => i.width > i.height);
  const wg = watchGroups(watch);
  const rank = n.ratingsSummary?.topRanking?.rank;
  const aw = n.prestigiousAwardSummary;
  return {
    id,
    title: base.title,
    orig: n.originalTitleText?.text !== base.title ? n.originalTitleText?.text : void 0,
    kind: base.kind,
    year: base.year,
    endYear: n.releaseYear?.endYear || void 0,
    runtime: n.runtime?.seconds ? fmtRuntime(n.runtime.seconds) : void 0,
    cert: n.certificate?.rating,
    genres: base.genres,
    image: imageUrl((wide || n.primaryImage || {}).url, 780),
    rating: base.rating,
    votes: fmtVotes(n.ratingsSummary?.voteCount),
    rank: rank <= 250 ? rank : void 0,
    meta: n.metacritic?.metascore?.score,
    award: aw && (aw.wins || aw.nominations) ? { wins: aw.wins, nom: aw.nominations, name: aw.award?.text } : void 0,
    plot: base.overview,
    trailer: n.latestTrailer?.id,
    directors: crew.map((c) => c.name.nameText?.text).filter(Boolean),
    cast,
    similar: edges(p.moreLikeThisTitles).map(titleItem).filter(Boolean).map(slimTitle),
    ...mine.length ? { mine } : {},
    ...wg.length ? { watch: wg } : {}
  };
}
var WATCH_CATS = { STREAMING: ["Streaming", "Streaming"], "RENT/BUY": ["Alquilar o comprar", "Rent or buy"], RENT: ["Alquilar", "Rent"], BUY: ["Comprar", "Buy"], FREE: ["Gratis", "Free"], "IN THEATERS": ["En cines", "In theaters"] };
var WATCH_WAIT_MS = 2500;
var WATCH_MAX = 18;
function watchGroups(list2) {
  const groups = [];
  for (const o of (list2 || []).slice(0, WATCH_MAX)) {
    let g = groups.find((x) => x.cat === o.category);
    if (!g) groups.push(g = { cat: o.category, opts: [] });
    g.opts.push({ p: o.provider, .../^https:\/\//.test(o.url || "") && o.url.length <= 2048 ? { u: o.url } : {}, ...o.logo ? { l: shortImg(o.logo) } : {}, ...o.price ? { $: o.price } : {} });
  }
  return groups;
}
var watchSection = (groups) => ({
  type: "Column",
  gap: 8,
  children: [
    { type: "Text", text: "D\xF3nde verlo", textEn: "Where to watch", style: "h3" },
    ...groups.flatMap((g, gi) => {
      const label = WATCH_CATS[g.cat] || [g.cat, g.cat];
      return [
        { type: "Text", text: label[0], textEn: label[1], style: "label", color: "muted", key: "wl" + gi },
        { type: "Row", wrap: true, gap: 8, key: "wg" + gi, children: g.opts.map((o, i) => ({
          type: "Card",
          variant: "outlined",
          key: `wo${gi}-${i}`,
          gap: 4,
          ...o.u ? { onTap: { go: { url: { href: o.u, title: o.p } } } } : {},
          children: [
            ...o.l ? [{ type: "CircleAvatar", radius: 16, image: fullImg(o.l), text: o.p.slice(0, 2).toUpperCase(), labelText: o.p }] : [],
            { type: "Text", text: o.p, style: "h5", maxLines: 1 },
            ...o.$ ? [{ type: "Text", text: o.$, style: "caption", color: "muted", maxLines: 1 }] : []
          ]
        })) }
      ];
    })
  ]
});
var iconUrl = (repo) => `https://raw.githubusercontent.com/${repo}/HEAD/icon.png`;
var mineSection = (mine) => ({
  type: "Column",
  gap: 8,
  children: [
    { type: "Text", text: "Disponible en tus plugins", textEn: "Available in your plugins", style: "h3" },
    hscroll2(mine.map((m, i) => ({
      type: "Column",
      gap: 4,
      key: "mine" + i,
      children: [
        { type: "titleCard", size: "small", item: { ...m.item, poster: iconUrl(m.repo), origin: m.repo } },
        { type: "Text", text: m.name, style: "caption", maxLines: 1 }
      ]
    })))
  ]
});
function viewTitle(vm, ctx) {
  const id = vm.id;
  const sub2 = [vm.orig, vm.year && (vm.endYear ? `${vm.year}\u2013${vm.endYear}` : vm.year), vm.cert, vm.runtime, (vm.genres || []).join(", ")].filter(Boolean).join(" \xB7 ");
  const buttons = [
    watchButton(id, vm.kind)
  ];
  const rate = vm.rating != null && `\u2605 ${vm.rating}${vm.votes ? ` (${vm.votes})` : ""}`;
  const aw = vm.award;
  const chips = [
    rate && badge(rate, rate),
    vm.rank && badge(`Top 250 #${vm.rank}`, `Top 250 #${vm.rank}`),
    vm.meta != null && badge(`Metascore ${vm.meta}`, `Metascore ${vm.meta}`),
    aw && badge(
      `${aw.wins ? `${aw.wins} victorias` : `${aw.nom} nominaciones`}${aw.name ? ` \xB7 ${aw.name}` : ""}`,
      `${aw.wins ? `${aw.wins} wins` : `${aw.nom} nominations`}${aw.name ? ` \xB7 ${aw.name}` : ""}`
    )
  ].filter(Boolean);
  const to = (route) => navTap(route, { id });
  const entries = [
    vm.kind === "series" && { title: ["Episodios", "Episodes"], onTap: navTap("titleEpisodes", { id }) },
    { title: ["Rese\xF1as", "Reviews"], onTap: to("titleReviews") },
    { title: ["Premios", "Awards"], onTap: to("titleAwards") },
    { title: ["Curiosidades", "Trivia"], onTap: to("titleTrivia") },
    { title: ["Gu\xEDa para padres", "Parents guide"], onTap: to("titleParents") },
    { title: ["Taquilla y ficha t\xE9cnica", "Box office and tech specs"], onTap: to("titleSpecs") },
    { title: ["Noticias", "News"], onTap: to("titleNews") },
    { title: ["Listas", "Lists"], onTap: to("titleLists") },
    { title: ["Frases", "Quotes"], onTap: to("titleQuotes") },
    { title: ["Errores", "Goofs"], onTap: to("titleGoofs") },
    { title: ["Banda sonora", "Soundtrack"], onTap: to("titleSoundtracks") },
    { title: ["Reparto y equipo", "Full cast and crew"], onTap: to("titleCast") },
    { title: ["Estrenos por pa\xEDs", "Release dates"], onTap: to("titleReleases") },
    { title: ["T\xEDtulos en otros pa\xEDses", "Also known as"], onTap: to("titleAkas") },
    { title: ["Locaciones", "Filming locations"], onTap: to("titleLocations") },
    { title: ["Lemas", "Taglines"], onTap: to("titleTaglines") },
    { title: ["Sinopsis completa", "Full synopsis"], onTap: to("titleSynopsis") },
    { title: ["Conexiones", "Connections"], onTap: to("titleConnections") },
    { title: ["Versiones alternativas", "Alternate versions"], onTap: to("titleVersions") },
    { title: ["Cr\xE9ditos curiosos", "Crazy credits"], onTap: to("titleCrazyCredits") },
    { title: ["Preguntas frecuentes", "FAQ"], onTap: to("titleFaq") }
  ].filter(Boolean);
  const actions = [
    { ...button(["Ver en mis plugins", "Find in my plugins"], { go: { titleByIds: { imdb: id, kind: vm.kind === "series" ? "series" : "movie", title: vm.title, ...vm.year ? { year: vm.year } : {} } } }), icon: "search" },
    button(["Videos", "Videos"], navTap("videos", { kind: "title", id })),
    button(["Galer\xEDa", "Gallery"], navTap("gallery", { kind: "title", id })),
    ...vm.kind === "series" ? [] : [button(["Horarios en cines", "Showtimes"], navTap("showtimes", { titleId: id }))]
  ];
  return {
    type: "Column",
    gap: 16,
    children: [
      hero(ctx, {
        image: vm.image,
        title: vm.title,
        subtitle: sub2,
        buttons,
        ...vm.trailer ? vm.playing ? { video: trailerRef(vm.trailer), stop: tap("titleStop", { id }) } : { play: tap("titlePlay", { id }) } : {}
      }),
      vm.mine?.length ? mineSection(vm.mine) : null,
      vm.watch?.length ? watchSection(vm.watch) : null,
      hscroll2(chips),
      hscroll2(actions),
      vm.plot && textBlock(["Sinopsis", "Plot"], vm.plot),
      vm.directors?.length ? textBlock(vm.kind === "series" ? ["Creaci\xF3n", "Created by"] : ["Direcci\xF3n", "Directed by"], vm.directors.join(", ")) : null,
      vm.cast?.length ? personRow(["Reparto", "Cast"], vm.cast.slice(0, 15)) : null,
      linkGrid(entries),
      vm.similar?.length ? titleRow(["M\xE1s como esta", "More like this"], vm.similar.map(fat)) : null
    ].filter(Boolean)
  };
}
var head = (extra = "") => `query($id: ID!) { title(id: $id) { ignoreUseGetUserPreferredTitleTxt: titleText{text} ${extra} } }`;
var nameOf = (n) => n?.ignoreUseGetUserPreferredTitleTxt?.text || "";
var titled = (es, en, vm, children) => ({
  type: "Column",
  gap: 12,
  children: [{ type: "Text", text: `${es} \xB7 ${vm.name}`, textEn: `${en} \xB7 ${vm.name}`, style: "h2" }, ...children.filter(Boolean)]
});
var wrapRow = (children, span = { compact: 12, expanded: 4 }) => ({ type: "Row", wrap: true, gap: 12, children: children.map((c) => ({ ...c, span })) });
var trivia = {
  async load({ id }) {
    const { title: n } = await gql(head(`trivia(first:40, after:""){total edges{node{isSpoiler text{plainText}}}}`), { id });
    return { name: nameOf(n), total: n.trivia?.total || 0, items: edges(n.trivia).filter((t2) => !t2.isSpoiler).map((t2) => cut(t2.text?.plainText, 400)).slice(0, 18) };
  },
  view: (vm) => titled("Curiosidades", "Trivia", vm, vm.items.length ? [...vm.items.map((t2, i) => factCard(t2, "tt" + i)), moreNote(vm.items.length, vm.total)] : [empty(["Sin curiosidades", "No trivia"])])
};
var awards = {
  async load({ id }) {
    const { title: n } = await gql(head(`awardNominations(first:60){total edges{node{isWinner award{text event{text} category{text} year}}}}`), { id });
    const items2 = edges(n.awardNominations).map((a) => ({ ev: cut(a.award?.event?.text || a.award?.text, 60), y: a.award?.year || 0, cat: cut(a.award?.category?.text, 100), win: !!a.isWinner })).sort((a, b) => b.win - a.win || b.y - a.y).slice(0, 40);
    return { name: nameOf(n), total: n.awardNominations?.total || items2.length, items: items2 };
  },
  view: (vm) => titled("Premios", "Awards", vm, vm.items.length ? [awardGroups(vm.items, { key: "ta" }), moreNote(vm.items.length, vm.total)] : [empty(["Sin premios", "No awards"])])
};
var REVIEWS = `ratingsSummary{aggregateRating voteCount} aggregateRatingsBreakdown{histogram{histogramValues{rating voteCount}}}
 reviews(first:8, sort:{by:HELPFULNESS_SCORE, order:DESC}, after:""){total edges{node{author{username{text}} authorRating summary{originalText} text{originalText{plainText}} submissionDate spoiler}}}`;
var CRITICS = `metacritic{metascore{score reviewCount} reviews(first:4){edges{node{quote{value} reviewer site score}}}}`;
var reviews = {
  async load({ id }) {
    const { title: n } = await gql(head(REVIEWS + CRITICS), { id });
    const hist = Object.fromEntries((n.aggregateRatingsBreakdown?.histogram?.histogramValues || []).map((h) => [h.rating, h.voteCount || 0]));
    const bars = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((r) => hist[r] || 0);
    return {
      name: nameOf(n),
      total: n.reviews?.total || 0,
      rating: n.ratingsSummary?.aggregateRating,
      votes: fmtVotes(n.ratingsSummary?.voteCount),
      ...bars.some(Boolean) ? { bars } : {},
      meta: n.metacritic?.metascore?.score,
      metaCount: n.metacritic?.metascore?.reviewCount,
      users: edges(n.reviews).filter((r) => !r.spoiler).slice(0, 6).map((r) => ({
        by: r.author?.username?.text,
        rating: r.authorRating,
        head: cut(r.summary?.originalText, 100),
        body: cut(r.text?.originalText?.plainText, 380),
        date: r.submissionDate
      })),
      critics: edges(n.metacritic?.reviews).map((r) => ({ site: r.site || r.reviewer, score: r.score, quote: cut(r.quote?.value, 200) })).filter((c) => c.quote)
    };
  },
  view: (vm, ctx) => titled("Rese\xF1as", "Reviews", vm, [
    vm.rating != null ? { type: "Row", gap: 12, crossAxisAlignment: "center", children: [
      txt(`\u2605 ${vm.rating}`, "h1"),
      ...vm.votes ? [txt(`${vm.votes}`, "caption", { textEn: `${vm.votes} votes`, text: `${vm.votes} votos` })] : [],
      ...vm.meta != null ? [{ type: "Badge", text: `Metascore ${vm.meta}${vm.metaCount ? ` \xB7 ${vm.metaCount}` : ""}`, color: "secondary" }] : []
    ] } : null,
    vm.bars ? ratingBars(vm.bars, { key: "rb" }) : null,
    vm.critics.length ? sectionTitle(["Cr\xEDtica", "Critics"]) : null,
    ...vm.critics.map((c, i) => ({ type: "Card", variant: "outlined", key: "cr" + i, gap: 8, children: [
      { type: "Row", gap: 8, children: [...c.score != null ? [{ type: "Badge", text: String(c.score), color: "secondary" }] : [], txt(c.site || "", "h5", { flex: 1 })] },
      txt(c.quote)
    ] })),
    vm.users.length ? sectionTitle(["Rese\xF1as de usuarios", "User reviews"]) : null,
    ...vm.users.map((u, i) => reviewCard(u, langOf(ctx), "ur" + i)),
    moreNote(vm.users.length, vm.total)
  ])
};
var PARENTS = `certificate{rating ratingReason}
 parentsGuide{categories{category{id text} severity{id text} totalSeverityVotes} guideItems(first:80){edges{node{isSpoiler category{id} text{plainText}}}}}`;
var parents = {
  async load({ id }) {
    var _a;
    const { title: n } = await gql(head(PARENTS), { id });
    const pg = n.parentsGuide || {};
    const items2 = {};
    for (const g of edges(pg.guideItems)) {
      if (g.isSpoiler || !g.text?.plainText) continue;
      (items2[_a = g.category?.id] || (items2[_a] = [])).length < 3 && items2[g.category?.id].push(cut(g.text.plainText, 220));
    }
    return {
      name: nameOf(n),
      cert: n.certificate?.rating,
      reason: n.certificate?.ratingReason,
      cats: (pg.categories || []).filter((c) => c.category?.text).map((c) => ({ cat: c.category.text, sev: c.severity?.id, st: c.severity?.text, n: c.totalSeverityVotes || 0, items: items2[c.category.id] || [] }))
    };
  },
  view: (vm) => titled("Gu\xEDa para padres", "Parents guide", vm, [
    vm.cert ? { type: "Row", gap: 8, crossAxisAlignment: "center", children: [{ type: "Badge", text: vm.cert, color: "primary" }, ...vm.reason ? [txt(cut(vm.reason, 200), void 0, { flex: 1 })] : []] } : null,
    ...vm.cats.length ? vm.cats.map((c, i) => severityRow(c, "pg" + i)) : [empty(["Sin gu\xEDa para padres", "No parents guide"])]
  ])
};
var SPECS = `budget: productionBudget{budget{amount currency}}
 domesticGross: lifetimeGross(boxOfficeArea: DOMESTIC){total{amount currency}}
 worldwideGross: lifetimeGross(boxOfficeArea: WORLDWIDE){total{amount currency}}
 openingWeekendGrosses(first:1, filter:{boxOfficeAreaCodes:["XDOM"]}){edges{node{gross{total{amount currency}}}}}
 technicalSpecifications(filter:{versions:ALL_VERSIONS}){aspectRatios{items{displayableProperty{value{plainText}}}} soundMixes{items{displayableProperty{value{plainText}}}} colorations{items{displayableProperty{value{plainText}}}} cameras{items{displayableProperty{value{plainText}}}}}
 spokenLanguages{spokenLanguages{text}} countriesOfOrigin{countries{text}}
 keywords(first:12){edges{node{keyword{text{text}}}}}`;
var specs = {
  async load({ id }) {
    const { title: n } = await gql(head(SPECS), { id });
    const ts = n.technicalSpecifications || {};
    const list2 = (k) => (ts[k]?.items || []).map((i) => i.displayableProperty?.value?.plainText).filter(Boolean).slice(0, 4).join(", ");
    const row = ([es, en, v]) => v && { k: [es, en], v: cut(v, 120) };
    const box = [
      ["Presupuesto", "Budget", fmtMoney(n.budget?.budget || {})],
      ["Fin de semana de estreno (EE. UU.)", "Opening weekend (US)", fmtMoney(edges(n.openingWeekendGrosses)[0]?.gross?.total || {})],
      ["Recaudaci\xF3n en EE. UU.", "Domestic gross", fmtMoney(n.domesticGross?.total || {})],
      ["Recaudaci\xF3n mundial", "Worldwide gross", fmtMoney(n.worldwideGross?.total || {})]
    ].map(row).filter(Boolean);
    const tech = [
      ["Relaci\xF3n de aspecto", "Aspect ratio", list2("aspectRatios")],
      ["Sonido", "Sound mix", list2("soundMixes")],
      ["Color", "Color", list2("colorations")],
      ["C\xE1maras", "Cameras", list2("cameras")],
      ["Idiomas", "Languages", (n.spokenLanguages?.spokenLanguages || []).map((l) => l.text).join(", ")],
      ["Pa\xEDs de origen", "Country of origin", (n.countriesOfOrigin?.countries || []).map((l) => l.text).join(", ")]
    ].map(row).filter(Boolean);
    return { name: nameOf(n), box, tech, kw: edges(n.keywords).map((k) => k.keyword?.text?.text).filter(Boolean).slice(0, 12) };
  },
  view: (vm) => titled("Ficha t\xE9cnica", "Specs", vm, [
    vm.box.length ? sectionTitle(["Taquilla", "Box office"]) : null,
    vm.box.length ? kvRows(vm.box, { key: "box" }) : null,
    vm.tech.length ? sectionTitle(["Ficha t\xE9cnica", "Technical specs"]) : null,
    vm.tech.length ? kvRows(vm.tech, { key: "tech" }) : null,
    !vm.box.length && !vm.tech.length ? empty(["Sin datos", "No data"]) : null,
    vm.kw.length ? sectionTitle(["Palabras clave", "Keywords"]) : null,
    vm.kw.length ? hscroll2(vm.kw.map((k) => ({ type: "Badge", text: k }))) : null
  ])
};
var news = {
  async load({ id }) {
    const { title: n } = await gql(head(`news(first:12, after:""){edges{node{id articleTitle{plainText} date source{homepage{label}} image{url}}}}`), { id });
    return { name: nameOf(n), items: edges(n.news).map((a) => ({ id: a.id, t: cut(a.articleTitle?.plainText, 140), s: a.source?.homepage?.label, d: a.date?.slice(0, 10), ...a.image?.url ? { img: shortImg(imageUrl(a.image.url, 480)) } : {} })).filter((a) => a.id && a.t) };
  },
  view: (vm, ctx) => titled("Noticias", "News", vm, vm.items.length ? [wrapRow(vm.items.map((a, i) => newsCard(a, langOf(ctx), "tn" + i)))] : [empty(["Sin noticias", "No news"])])
};
var lists = {
  async load({ id }) {
    const [{ title: n }, d] = await Promise.all([
      gql(head(), { id }),
      gql(`query($id: String!) { topListsForItem(itemId: $id, first: 12, topListType: ALL) { edges { node { id listType{id} name{originalText} author{username{text}} items(first:3){total edges{node{listItem{__typename ... on Title{primaryImage{url}}}}}}} } } }`, { id })
    ]);
    return {
      name: nameOf(n),
      items: edges(d.topListsForItem).filter((l) => l.listType?.id === "TITLES" && l.name?.originalText).map((l) => ({ id: l.id, name: cut(l.name.originalText, 100), by: l.author?.username?.text, total: l.items?.total, imgs: edges(l.items).map((e) => e.listItem?.primaryImage?.url).filter(Boolean).map((u) => shortImg(imageUrl(u, 300))).slice(0, 3) }))
    };
  },
  view: (vm) => titled("Listas", "Lists", vm, vm.items.length ? [wrapRow(vm.items.map((l, i) => ({
    type: "Card",
    variant: "outlined",
    key: "tl" + i,
    gap: 8,
    onTap: navTap("list", { id: l.id }),
    children: [
      ...l.imgs?.length ? [{ type: "Row", gap: 4, children: l.imgs.map((u) => ({ type: "Image", url: fullImg(u), aspect: "2:3", fit: "cover", flex: 1, alt: l.name })) }] : [],
      txt(l.name, "h5", { maxLines: 2 }),
      txt([l.by, l.total != null && `${l.total}`].filter(Boolean).join(" \xB7 "), "caption", { color: "muted" })
    ]
  })))] : [empty(["Sin listas", "No lists"])])
};
var quotes = {
  async load({ id }) {
    const { title: n } = await gql(head(`quotes(first:16){total edges{node{isSpoiler lines{characters{character} text}}}}`), { id });
    return { name: nameOf(n), total: n.quotes?.total || 0, items: edges(n.quotes).filter((q) => !q.isSpoiler).slice(0, 8).map((q) => (q.lines || []).slice(0, 4).map((l) => ({ c: cut(l.characters?.[0]?.character, 40), t: cut(l.text, 280) })).filter((l) => l.t)).filter((q) => q.length) };
  },
  view: (vm) => titled("Frases", "Quotes", vm, vm.items.length ? [...vm.items.map((q, i) => quoteCard(q, "tq" + i)), moreNote(vm.items.length, vm.total)] : [empty(["Sin frases", "No quotes"])])
};
var goofs = {
  async load({ id }) {
    const { title: n } = await gql(head(`goofs(first:20){total edges{node{isSpoiler category{text} text{plainText}}}}`), { id });
    return { name: nameOf(n), total: n.goofs?.total || 0, items: edges(n.goofs).filter((g) => !g.isSpoiler && g.text?.plainText).slice(0, 12).map((g) => ({ cat: cut(g.category?.text, 60), t: cut(g.text.plainText, 320) })) };
  },
  view: (vm) => titled("Errores", "Goofs", vm, vm.items.length ? vm.items.map((g, i) => ({
    type: "Card",
    variant: "outlined",
    key: "tg" + i,
    gap: 8,
    children: [...g.cat ? [{ type: "Badge", text: g.cat }] : [], { type: "Text", text: g.t }]
  })).concat(moreNote(vm.items.length, vm.total) || []) : [empty(["Sin errores", "No goofs"])])
};
var soundtracks = {
  async load({ id }) {
    const { title: n } = await gql(head(`soundtrack(first:24){edges{node{text comments{plainText}}}}`), { id });
    return { name: nameOf(n), items: edges(n.soundtrack).filter((s3) => s3.text).slice(0, 20).map((s3) => ({ t: cut(s3.text, 100), by: cut((s3.comments || []).map((c) => c.plainText).filter(Boolean).join(" \xB7 "), 220) })) };
  },
  view: (vm) => titled("Banda sonora", "Soundtrack", vm, vm.items.length ? vm.items.map((s3, i) => ({
    type: "Card",
    variant: "outlined",
    key: "ts" + i,
    gap: 4,
    children: [{ type: "Text", text: s3.t, style: "h5", maxLines: 2 }, ...s3.by ? [{ type: "Text", text: s3.by, style: "caption", color: "muted" }] : []]
  })) : [empty(["Sin banda sonora", "No soundtrack"])])
};
var EP_MAX = 26;
var slimEp = (e) => ({ n: e.number, title: cut(e.title, 70), rating: e.rating, air: e.airDate, min: e.runtimeMinutes, plot: cut(e.overview, 100), still: e.still && shortImg(e.still) });
async function loadEpisodes({ id, season }) {
  const seasons = await seasonsOf(id);
  const cur = season && seasons.includes(String(season)) ? String(season) : seasons[0];
  const eps = cur ? await seasonEpisodes(id, cur) : [];
  return { id, seasons, season: cur, total: eps.length, eps: eps.slice(0, EP_MAX).map(slimEp) };
}
var episodes2 = {
  load: loadEpisodes,
  view: (vm, ctx) => ({
    type: "Column",
    gap: 12,
    children: [
      vm.seasons.length > 1 ? chipsBar(vm.seasons.map((s3) => ({ id: s3, label: [`T${s3}`, `S${s3}`] })), vm.season, "titleSeason") : null,
      vm.eps.length ? wrapRow(vm.eps.map((e) => ({
        type: "Card",
        variant: "outlined",
        flush: true,
        key: "ep" + e.n,
        children: [
          ...e.still ? [{ type: "Image", url: fullImg(e.still), aspect: "16:9", fit: "cover", alt: e.title || `${e.n}` }] : [],
          { type: "Column", padding: 12, gap: 4, children: [
            { type: "Row", gap: 8, crossAxisAlignment: "center", children: [
              txt(`${e.n}. ${e.title || ""}`, "h5", { flex: 1, maxLines: 2 }),
              ...e.rating != null ? [{ type: "Badge", text: `\u2605 ${e.rating}`, color: "primary" }] : []
            ] },
            ...e.air || e.min ? [txt([e.air && fmtDate(e.air, langOf(ctx)), e.min && `${e.min}m`].filter(Boolean).join(" \xB7 "), "caption", { color: "muted" })] : [],
            ...e.plot ? [txt(e.plot, void 0, { maxLines: 3 })] : []
          ] }
        ]
      })), { compact: 12, medium: 6, expanded: 4 }) : empty(["Sin episodios", "No episodes"]),
      ...vm.total > vm.eps.length ? [txt(`${vm.eps.length} de ${vm.total}`, "caption", { textEn: `${vm.eps.length} of ${vm.total}`, color: "muted" })] : []
    ].filter(Boolean)
  })
};
var LIST = `query($id: ID!, $after: ID) { list(id: $id) { name{originalText} author{username{text}} items(first:50, after:$after) { total pageInfo{hasNextPage endCursor} edges{node{listItem{__typename ... on Title{id ignoreUseGetUserPreferredTitleTxt: titleText{text} releaseYear{startYear: year} primaryImage{url} ratingsSummary{aggregateRating} titleType{id canHaveEpisodes}}}}} } } }`;
async function listPage(id, after) {
  const { list: l } = await gql(LIST, { id, after: after || null });
  if (!l) throw kino.error("not_found", "list not found", { userMessage: "No encontramos esa lista." });
  const it = l.items || {};
  return {
    name: l.name?.originalText,
    by: l.author?.username?.text,
    total: it.total,
    items: edges(it).map((e) => e.listItem).filter((x) => x?.__typename === "Title").map(titleItem).filter(Boolean).map(slimTitle),
    next: it.pageInfo?.hasNextPage ? it.pageInfo.endCursor : void 0
  };
}
var list = {
  load: async ({ id }) => ({ id, ...await listPage(id) }),
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const p = await listPage(id, vm.next);
    const { items: items2, capped } = appendUnique(vm.items, p.items);
    const { next, ...rest } = vm;
    return { ...rest, items: items2, ...p.next && !capped ? { next: p.next } : {} };
  },
  // shortcut: list name/author live in the vm but are not drawn (a root ListView has no header slot).
  view: (vm) => vm.items.length ? titleGridView(vm.items.map(fat), { onEndReached: vm.next ? tap("more", { route: "list", params: { id: vm.id } }) : void 0, done: !vm.next }) : empty(["Lista vac\xEDa", "Empty list"])
};
var tabs7 = [];
var routes7 = {
  title: { load: loadTitle, view: viewTitle },
  titleTrivia: trivia,
  titleAwards: awards,
  titleReviews: reviews,
  titleParents: parents,
  titleSpecs: specs,
  titleEpisodes: episodes2,
  titleNews: news,
  titleLists: lists,
  titleQuotes: quotes,
  titleGoofs: goofs,
  titleSoundtracks: soundtracks,
  list
};
var setPlaying = (ev, playing) => {
  const key = vmKey(ev.route.name, ev.route.params);
  const vm = ev.state?.vm?.[key];
  return vm ? { state: saveVm(ev.state, key, { ...vm, playing }, [key]) } : null;
};
var events7 = {
  // Inline trailer: flag the current route's vm; view() swaps the picture for the video (or back).
  titlePlay: (ev) => setPlaying(ev, true),
  titleStop: (ev) => setPlaying(ev, false),
  // Season chip: reload the chosen season into the current route's own vm.
  titleSeason: async (ev) => {
    const r = ev.route;
    const key = vmKey(r.name, r.params);
    const vm = await loadEpisodes({ id: r.params.id, season: String(ev.arg ?? ev.value) });
    return { state: saveVm(ev.state, key, vm, [key]) };
  }
};

// src/screen/titlemore.js
var titlemore_exports = {};
__export(titlemore_exports, {
  events: () => events8,
  routes: () => routes8,
  tabs: () => tabs8
});

// src/credits.js
var clean3 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));
async function fullCastPage(tt, after, { first = 50, timeoutMs } = {}) {
  const d = await op("FullCastAndCrewQuery", { id: tt, limit: first, ...after ? { after } : {} }, { timeoutMs });
  const c = d?.title?.credits;
  if (!c) return null;
  const people = (c.edges || []).map((e) => {
    const n = e && e.node;
    const id = n?.name?.id, name = n?.name?.nameText?.text, job = n?.category?.text;
    if (!id || !name || !job) return null;
    return clean3({ id, name, image: imageUrl(n.name.primaryImage?.url, 200), job, character: n.characters?.[0]?.name, episodes: n.episodeCredits?.total });
  }).filter(Boolean);
  const next = c.pageInfo?.hasNextPage && c.pageInfo.endCursor;
  return { people, ...next ? { next } : {} };
}

// src/screen/titlemore.js
var T3 = 9e3;
var MAX_VM = 11e3;
var langOf2 = (ctx) => ctx?.lang === "en" ? "en" : "es";
var txt2 = (text2, style, extra) => ({ type: "Text", text: String(text2), ...style ? { style } : {}, ...extra });
var nameOf2 = (n) => n?.ignoreUseGetUserPreferredTitleTxt?.text || "";
var titled2 = (es, en, vm, children) => ({
  type: "Column",
  gap: 12,
  children: [{ type: "Text", text: vm.name ? `${es} \xB7 ${vm.name}` : es, textEn: vm.name ? `${en} \xB7 ${vm.name}` : en, style: "h2" }, ...children.filter(Boolean)]
});
var notFound3 = () => kino.error("not_found", "title not found", { userMessage: "No encontramos ese t\xEDtulo en IMDb." });
var NAME_Q = `query($id: ID!) { title(id: $id) { ignoreUseGetUserPreferredTitleTxt: titleText{text} } }`;
var nameReq = (id) => gql(NAME_Q, { id }, { timeoutMs: T3 }).then((d) => nameOf2(d?.title), () => "");
function fit(vm, heavy) {
  while (vm.items.length > 1 && (vm.items.length > MAX_PAGED || JSON.stringify(vm).length > MAX_VM || heavy?.(vm))) {
    vm = { ...vm, items: vm.items.slice(0, -1) };
    delete vm.next;
  }
  return vm;
}
var moreBtn = (route, vm) => vm.next ? button(["M\xE1s", "More"], tap("more", { route, params: { id: vm.id } })) : null;
function paged2(route, run3, { conn, item, vars, es, en, none, body, size = 30, cursor = true }) {
  const page = async (id, after) => {
    const d = await run3(vars(id, after || "", size), { timeoutMs: T3 });
    const t2 = d?.title;
    if (!t2) throw notFound3();
    const c = conn(t2) || {};
    const next = cursor && c.pageInfo?.hasNextPage ? c.pageInfo.endCursor : void 0;
    return { t: t2, items: edges(c).map(item).filter(Boolean), total: c.total, next };
  };
  return {
    async load({ id }) {
      const [p, name] = await Promise.all([page(id), nameReq(id)]);
      return fit({ id, name: nameOf2(p.t) || name, total: p.total, items: p.items, ...p.next ? { next: p.next } : {} });
    },
    async more(vm, { id }) {
      if (!vm.next) return vm;
      const p = await page(id || vm.id, vm.next);
      const { next, ...rest } = vm;
      return fit({ ...rest, items: vm.items.concat(p.items), ...p.next ? { next: p.next } : {} });
    },
    view: (vm, ctx) => titled2(es, en, vm, vm.items.length ? [body(vm, ctx), moreBtn(route, vm)] : [empty(none)])
  };
}
var pad = (n) => String(n).padStart(2, "0");
var dateOf = (r, lang3) => r.m && r.d ? fmtDate(`${r.y}-${pad(r.m)}-${pad(r.d)}`, lang3) : String(r.y || "");
var rows = (key, make) => (vm, ctx) => dataTable(vm.items.map((x) => make(x, langOf2(ctx))), { key });
var cards2 = (key, make) => (vm) => ({ type: "Column", gap: 8, children: vm.items.map((x, i) => make(x, key + i)) });
var titleReleases = paged2("titleReleases", (v, o) => op("TitleReleaseDatesQuery", v, o), {
  es: "Estrenos por pa\xEDs",
  en: "Release dates",
  none: ["Sin estrenos", "No release dates"],
  vars: (id, after, first) => ({ tconst: id, first, after }),
  conn: (t2) => t2.releaseDates,
  item: (n) => n.country?.text && n.year && { c: n.country.text, y: n.year, m: n.month || 0, d: n.day || 0, a: cut((n.attributes || []).map((a) => a.text).filter(Boolean).join(", "), 60) },
  body: rows("rel", (x, lang3) => [x.c, [dateOf(x, lang3), x.a].filter(Boolean).join(" \xB7 ")])
});
var titleAkas = paged2("titleAkas", (v, o) => op("TitleAkasQuery", v, o), {
  es: "T\xEDtulos en otros pa\xEDses",
  en: "Also known as",
  none: ["Sin otros t\xEDtulos", "No other titles"],
  vars: (id, after, limit) => ({ id, limit, ...after ? { after } : {} }),
  conn: (t2) => t2.akas,
  item: (n) => n.displayableProperty?.value?.plainText && { c: [n.country?.text, n.language?.text].filter(Boolean).join(" \xB7 "), t: cut(n.displayableProperty.value.plainText, 120) },
  body: rows("aka", (x) => [x.c || "\u2014", x.t])
});
var titleLocations = paged2("titleLocations", (v, o) => op("TitleFilmingLocationsQuery", v, o), {
  es: "Locaciones",
  en: "Filming locations",
  none: ["Sin locaciones", "No filming locations"],
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t2) => t2.filmingLocations,
  item: (n) => n.displayableProperty?.value?.plainText && { t: cut(n.displayableProperty.value.plainText, 120), a: cut(n.attributes?.[0]?.text, 160) },
  body: cards2("tl", (x, key) => ({ type: "Card", variant: "outlined", key, gap: 4, children: [txt2(x.t, "h5"), ...x.a ? [txt2(x.a, "caption", { color: "muted" })] : []] }))
});
var titleTaglines = paged2("titleTaglines", (v, o) => op("TitleTaglinesQuery", v, o), {
  es: "Lemas",
  en: "Taglines",
  none: ["Sin lemas", "No taglines"],
  cursor: false,
  size: 25,
  vars: (id, _after, number) => ({ id, number }),
  conn: (t2) => t2.taglines,
  item: (n) => n.text && { t: cut(n.text, 200) },
  body: cards2("tt", (x, key) => factCard(x.t, key))
});
var titleVersions = paged2("titleVersions", (v, o) => op("TitleAlternateVersionsQuery", v, o), {
  es: "Versiones alternativas",
  en: "Alternate versions",
  none: ["Sin versiones alternativas", "No alternate versions"],
  cursor: false,
  size: 12,
  vars: (id, _after, number) => ({ id, number }),
  conn: (t2) => t2.alternateVersions,
  item: (n) => n.text?.plainText && { t: cut(n.text.plainText, 700) },
  body: cards2("tv", (x, key) => factCard(x.t, key))
});
var titleCrazyCredits = paged2("titleCrazyCredits", (v, o) => op("TitleCrazyCreditsQuery", v, o), {
  es: "Cr\xE9ditos curiosos",
  en: "Crazy credits",
  none: ["Sin cr\xE9ditos curiosos", "No crazy credits"],
  size: 12,
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t2) => t2.crazyCredits,
  item: (n) => n.text?.plainText && { t: cut(n.text.plainText, 600) },
  body: cards2("tz", (x, key) => factCard(x.t, key))
});
var titleFaq = paged2("titleFaq", (v, o) => op("TitleFaqQuery", v, o), {
  es: "Preguntas frecuentes",
  en: "FAQ",
  none: ["Sin preguntas frecuentes", "No FAQ"],
  size: 8,
  vars: (id, after, limit) => ({ tconst: id, limit, after }),
  conn: (t2) => t2.faqs,
  item: (n) => n.question?.plainText && n.answer?.expandedMarkdown && { q: cut(n.question.plainText, 220), a: cut(n.answer.expandedMarkdown, 700), s: !!n.isSpoiler },
  // A spoiler answer stays folded until tapped.
  body: cards2("tf", (x, key) => ({
    type: "Card",
    variant: "outlined",
    key,
    gap: 8,
    children: [
      txt2(x.q, "h5"),
      ...x.s ? [{ type: "Badge", text: "Spoiler", color: "warning" }, { type: "ExpansionTile", key: key + "-x", items: [{ key: "a", title: "Mostrar respuesta", titleEn: "Show answer", children: [txt2(x.a)] }] }] : [txt2(x.a)]
    ]
  }))
});
var titleConnections = paged2("titleConnections", (v, o) => op("TitleConnectionsQuery", v, o), {
  es: "Conexiones",
  en: "Connections",
  none: ["Sin conexiones", "No connections"],
  vars: (id, after, first) => ({ id, first, ...after ? { after } : {} }),
  conn: (t2) => t2.connections,
  item: (n) => n.associatedTitle?.id && nameOf2(n.associatedTitle) && { id: n.associatedTitle.id, t: cut(nameOf2(n.associatedTitle), 100) },
  body: (vm) => entryList(vm.items.map((x) => ({ title: x.t, onTap: navTap("title", { id: x.id }) })), { key: "tc" })
});
var PART = 9e3;
var parts = (text2) => {
  const out = [];
  for (let o = 0; o < text2.length; ) {
    let end = Math.min(text2.length, o + PART);
    if (end < text2.length) {
      const nl = text2.lastIndexOf("\n", end);
      if (nl > o + PART / 2) end = nl;
    }
    out.push(text2.slice(o, end).trim());
    o = end;
  }
  return out;
};
var synopsis = async (id, p) => {
  const [d, name] = await Promise.all([op("TitlePlotSynopsisQuery", { tconst: id, first: 1, after: "", contributionContext: { returnUrl: "" } }, { timeoutMs: T3 }), nameReq(id)]);
  if (!d?.title) throw notFound3();
  const ps = parts(edges(d.title.plots)[0]?.plotText?.plainText || "");
  const i = Math.min(p, Math.max(ps.length - 1, 0));
  return { id, name: nameOf2(d.title) || name, text: ps[i] || "", p: i, parts: ps.length };
};
var titleSynopsis = {
  load: ({ id }) => synopsis(id, 0),
  async more(vm, { id }) {
    return vm.p + 1 < vm.parts ? synopsis(id || vm.id, vm.p + 1) : vm;
  },
  view: (vm) => titled2("Sinopsis completa", "Full synopsis", vm, vm.text ? [
    { type: "Card", variant: "outlined", key: "spoil", children: [txt2("Esta sinopsis cuenta toda la trama, con spoilers.", "label", { textEn: "This synopsis tells the whole plot, spoilers included.", color: "warning" })] },
    ...vm.parts > 1 ? [txt2(`Parte ${vm.p + 1} de ${vm.parts}`, "caption", { textEn: `Part ${vm.p + 1} of ${vm.parts}`, color: "muted" })] : [],
    ...vm.text.split(/\n\s*\n/).map((p, i) => ({ ...txt2(p), key: "sy" + i })),
    vm.p + 1 < vm.parts ? button(["Continuar", "Continue"], tap("more", { route: "titleSynopsis", params: { id: vm.id } })) : null
  ] : [empty(["Sin sinopsis completa", "No full synopsis"])])
};
var mapCast = (p) => ({ p: p.id, n: p.name, ...p.image ? { i: shortImg(p.image) } : {}, j: p.job, ...p.character ? { c: cut(p.character, 60) } : {}, ...p.episodes > 0 ? { e: p.episodes } : {} });
var castRow = (x, id, key) => {
  const who = [
    { type: "CircleAvatar", radius: 24, ...x.i ? { image: fullImg(x.i) } : {}, text: x.n.slice(0, 2).toUpperCase(), labelText: x.n },
    { type: "Column", flex: 1, gap: 4, children: [txt2(x.n, "h5", { maxLines: 1 }), ...x.c ? [txt2(x.c, "caption", { color: "muted", maxLines: 1 })] : []] }
  ];
  const open = navTap("person", { id: x.p });
  if (!x.e) return { type: "Row", key, gap: 12, crossAxisAlignment: "center", onTap: open, children: who };
  return {
    type: "Row",
    key,
    gap: 12,
    crossAxisAlignment: "center",
    children: [
      { type: "Row", flex: 1, gap: 12, crossAxisAlignment: "center", onTap: open, children: who },
      button([`Episodios (${x.e})`, `Episodes (${x.e})`], navTap("titlePersonEpisodes", { id, nm: x.p }))
    ]
  };
};
var castNodes = (vm) => vm.items.reduce((n, x, i) => n + 7 + (x.e ? 3 : 0) + (x.j !== vm.items[i - 1]?.j ? 3 : 0), 0);
var castHeavy = (vm) => castNodes(vm) > 540;
var titleCast = {
  async load({ id }) {
    const [p, name] = await Promise.all([fullCastPage(id, void 0, { first: 40, timeoutMs: T3 }), gql(NAME_Q, { id }, { timeoutMs: T3 }).catch(() => ({}))]);
    if (!p) throw notFound3();
    return fit({ id, name: nameOf2(name.title), items: p.people.map(mapCast), ...p.next ? { next: p.next } : {} }, castHeavy);
  },
  async more(vm, { id }) {
    if (!vm.next) return vm;
    const p = await fullCastPage(id || vm.id, vm.next, { first: 40, timeoutMs: T3 });
    const { next, ...rest } = vm;
    return fit({ ...rest, items: vm.items.concat((p?.people || []).map(mapCast)), ...p?.next ? { next: p.next } : {} }, castHeavy);
  },
  view: (vm) => {
    const out = [];
    let job = null;
    vm.items.forEach((x, i) => {
      if (x.j !== job) {
        job = x.j;
        out.push(sectionTitle(job, { key: "tcj" + i }));
      }
      out.push(castRow(x, vm.id, "tc" + i));
    });
    return titled2("Reparto y equipo", "Full cast and crew", vm, vm.items.length ? [{ type: "Column", gap: 12, children: out }, moreBtn("titleCast", vm)] : [empty(["Sin reparto", "No cast"])]);
  }
};
var epItem = (n) => n.title?.id && { id: n.title.id, t: cut(nameOf2(n.title), 100), s: [n.title.series?.displayableEpisodeNumber?.displayableSeason?.text && `T${n.title.series.displayableEpisodeNumber.displayableSeason.text}`, n.title.series?.displayableEpisodeNumber?.episodeNumber?.text && `E${n.title.series.displayableEpisodeNumber.episodeNumber.text}`].filter(Boolean).join(" "), y: n.title.releaseYear?.startYear || 0 };
var epPage = async (id, nm, after) => {
  const d = await op("EpisodesByNameForSeasonViaTitleQuery", { tConst: id, nConst: nm, first: 40, ...after ? { after } : {}, titleEpisodeCreditsFilter: {} }, { timeoutMs: T3 });
  const c = d?.title?.episodeCredits;
  return { items: edges(c).map((e) => e.title && epItem(e)).filter(Boolean), next: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : void 0 };
};
var titlePersonEpisodes = {
  async load({ id, nm }) {
    const [d, p] = await Promise.all([
      op("EpisodesByNameOverviewViaTitleQuery", { nConst: nm, tConst: id, titleCreditsV2Filter: {}, titleEpisodeCreditsFilter: {} }, { timeoutMs: T3 }),
      epPage(id, nm)
    ]);
    if (!d?.title) throw notFound3();
    return fit({ id, nm, name: nameOf2(d.title), who: d.name?.nameText?.text || "", total: d.credits?.episodeCredits?.total, items: p.items, ...p.next ? { next: p.next } : {} });
  },
  async more(vm, { id, nm }) {
    if (!vm.next) return vm;
    const p = await epPage(id || vm.id, nm || vm.nm, vm.next);
    const { next, ...rest } = vm;
    return fit({ ...rest, items: vm.items.concat(p.items), ...p.next ? { next: p.next } : {} });
  },
  view: (vm) => ({
    type: "Column",
    gap: 12,
    children: [
      { type: "Text", text: `Episodios de ${vm.who || "esta persona"}`, textEn: `Episodes of ${vm.who || "this person"}`, style: "h2" },
      vm.name ? txt2(vm.name, "caption", { color: "muted" }) : null,
      vm.items.length ? entryList(vm.items.map((x) => ({ title: x.t, subtitle: [x.s, x.y || ""].filter(Boolean).join(" \xB7 "), onTap: navTap("title", { id: x.id }) })), { key: "pe" }) : empty(["Sin episodios", "No episodes"]),
      vm.next ? button(["M\xE1s", "More"], tap("more", { route: "titlePersonEpisodes", params: { id: vm.id, nm: vm.nm } })) : null
    ].filter(Boolean)
  })
};
var tabs8 = [];
var routes8 = { titleCast, titleReleases, titleAkas, titleLocations, titleTaglines, titleSynopsis, titleConnections, titleVersions, titleCrazyCredits, titleFaq, titlePersonEpisodes };
var events8 = {};

// src/screen/person.js
var person_exports = {};
__export(person_exports, {
  creditItems: () => creditItems,
  events: () => events9,
  routes: () => routes9,
  tabs: () => tabs9
});
var tabs9 = [];
var events9 = {};
var lang2 = (ctx) => ctx?.lang === "en" ? "en" : "es";
var col = (children) => ({ type: "Column", gap: 16, children });
async function load4(id) {
  const [ov, aw] = await Promise.all([
    op("NameOverviewQuery", { nConst: id, limit: 3, professionsLimit: 5, knownForLimit: 8, isRedux: true }),
    op("NameAwardsSummaryQuery", { nconst: id }).catch(() => null)
  ]);
  const n = ov?.name;
  if (!n) throw kino.error("not_found", "name " + id, { userMessage: "No se encontr\xF3 a esta persona." });
  const img = n.primaryImage?.url;
  const known = edges(n.knownFor).map((e) => titleItem(e.title)).filter(Boolean);
  return {
    id,
    name: n.nameText?.text,
    image: img && imageUrl(img, 600),
    profs: (n.professions || []).map((p) => p?.profession?.text).filter(Boolean),
    born: n.birthDate?.date ? { date: n.birthDate.date, place: n.birthLocation?.text || "" } : null,
    died: n.deathDate?.date ? { date: n.deathDate.date, place: n.deathLocation?.text || "" } : null,
    wins: aw?.name?.totalWins?.total || 0,
    noms: aw?.name?.totalNominations?.total || 0,
    known
  };
}
var sub = (es, en, route, id) => ({ title: [es, en], onTap: navTap(route, { id }) });
function view7(vm, ctx) {
  const l = lang2(ctx);
  const facts = [];
  if (vm.born) facts.push((l === "en" ? "Born " : "Naci\xF3 ") + fmtDate(vm.born.date, l) + (vm.born.place ? " \xB7 " + vm.born.place : ""));
  if (vm.died) facts.push((l === "en" ? "Died " : "Muri\xF3 ") + fmtDate(vm.died.date, l) + (vm.died.place ? " \xB7 " + vm.died.place : ""));
  if (vm.wins || vm.noms) facts.push(l === "en" ? `${vm.wins} wins \xB7 ${vm.noms} nominations` : `${vm.wins} premios \xB7 ${vm.noms} nominaciones`);
  const gallery = button(["Galer\xEDa", "Gallery"], navTap("gallery", { kind: "name", id: vm.id }), { primary: true });
  const videos = button(["Videos", "Videos"], navTap("videos", { kind: "name", id: vm.id }));
  return col([
    hero(ctx, { image: vm.image, title: vm.name, subtitle: vm.profs.join(", "), text: facts.join("\n"), chips: vm.profs.slice(0, 3), buttons: [gallery, videos] }),
    ...vm.known.length ? [titleRow(["Conocido por", "Known for"], vm.known)] : [],
    linkGrid([
      sub("Biograf\xEDa", "Biography", "personBio", vm.id),
      sub("Filmograf\xEDa", "Filmography", "personFilmography", vm.id),
      sub("Premios", "Awards", "personAwards", vm.id),
      sub("Curiosidades", "Trivia", "personTrivia", vm.id),
      sub("Noticias", "News", "personNews", vm.id),
      sub("Frases", "Quotes", "personQuotes", vm.id),
      sub("Salarios", "Salaries", "personSalaries", vm.id),
      sub("Familia", "Family", "personFamily", vm.id),
      sub("Otros trabajos", "Other works", "personOtherWorks", vm.id)
    ])
  ]);
}
var GROUPS = `query($id:ID!){name(id:$id){creditGroupings(first:12){edges{node{grouping{groupingId text}}}}}}`;
var CREDITS_BY = `query($id:ID!,$g:ID!,$n:Int!){name(id:$id){creditsV2(first:$n, filter:{creditLevelFilter:{groupings:[$g]}}){total edges{node{
  title{id ignoreUseGetUserPreferredTitleTxt:titleText{text} releaseYear{startYear: year} releaseDate{year month day} primaryImage{url} titleType{id canHaveEpisodes}}
  creditedRoles(first:1){edges{node{characters(first:1){edges{node{name}}}}}} }}}}}`;
var PER_ROLE = 45;
function creditItems(nodes, today) {
  const y = Math.floor(today / 1e4);
  const seen = /* @__PURE__ */ new Set();
  const items2 = [];
  for (const e of nodes) {
    const it = titleItem(e.title);
    if (!it || seen.has(it.id)) continue;
    seen.add(it.id);
    const r = e.title.releaseDate;
    const yr = r?.year || it.year || 0;
    const when = r?.year ? r.year * 1e4 + (r.month || 12) * 100 + (r.day || 31) : yr ? yr * 1e4 + 1231 : 0;
    const up = r?.year && r.month && r.day ? when > today : r?.year && r.month ? r.year * 100 + r.month > Math.floor(today / 100) : yr > y;
    const ch = edges(edges(e.creditedRoles)[0]?.characters)[0]?.name;
    items2.push({ w: when, ...slim(it), ...ch ? { c: cut(ch, 40) } : {}, ...up ? { up: 1 } : {} });
  }
  return items2.sort((a, b) => b.w - a.w).map(({ w, ...i }) => i);
}
async function roleCredits(id, g) {
  const d = await gql(CREDITS_BY, { id, g, n: PER_ROLE });
  const c = d?.name?.creditsV2;
  const now = /* @__PURE__ */ new Date();
  const items2 = creditItems(edges(c), now.getUTCFullYear() * 1e4 + (now.getUTCMonth() + 1) * 100 + now.getUTCDate());
  return { total: c?.total || items2.length, items: items2 };
}
async function loadFilmography({ id }) {
  const d = await gql(GROUPS, { id });
  const groups = edges(d?.name?.creditGroupings).map((n) => ({ id: n.grouping?.groupingId, text: n.grouping?.text })).filter((g) => g.id && g.text);
  const sel = groups[0]?.id;
  return { id, groups, sel, ...sel ? await roleCredits(id, sel) : { total: 0, items: [] } };
}
function viewFilmography(vm, ctx) {
  if (!vm.groups.length) return empty(["Sin cr\xE9ditos", "No credits"]);
  const cell = (it) => ({
    type: "Column",
    key: "fc-" + it.id,
    gap: 4,
    span: { compact: 4, medium: 3, expanded: 2 },
    children: [
      card(fat(it), "small", "fl"),
      ...it.up ? [{ type: "Badge", text: "Pr\xF3ximo", textEn: "Upcoming", color: "warning" }] : [],
      ...it.c ? [{ type: "Text", text: it.c, style: "caption", color: "muted", maxLines: 2 }] : []
    ]
  });
  return col([
    chipsBar(vm.groups.map((g) => ({ id: g.id, label: g.text })), vm.sel, "personRole"),
    vm.items.length ? { type: "Row", wrap: true, gap: 12, children: vm.items.map(cell) } : empty(["Sin cr\xE9ditos", "No credits"]),
    ...vm.total > vm.items.length ? [{ type: "Text", text: `${vm.items.length} de ${vm.total}`, textEn: `${vm.items.length} of ${vm.total}`, style: "caption", color: "muted" }] : []
  ]);
}
var BIO = `query($id:ID!){name(id:$id){nameText{text} primaryImage{url} bio{text{plainText}} birthName{text} height{displayableProperty{value{plainText}}} nickNames{text}
  birthDate{date} birthLocation{text} deathDate{date} deathLocation{text}
  spouses{spouse{asMarkdown{plainText}} current timeRange{displayableProperty{value{plainText}}}}
  children: relations(first:8, filter:{relationshipTypes:[CHILDREN]}){edges{node{relationName{name{nameText{text}}}}}}
  trademarks(first:6){edges{node{text{plainText}}}} quotes(first:4){edges{node{text{plainText}}}}}}`;
async function loadBio({ id }) {
  const n = (await gql(BIO, { id }))?.name;
  if (!n) throw kino.error("not_found", "name " + id, { userMessage: "No se encontr\xF3 a esta persona." });
  return {
    id,
    name: n.nameText?.text,
    image: n.primaryImage?.url ? shortImg(imageUrl(n.primaryImage.url, 300)) : void 0,
    bio: cut(n.bio?.text?.plainText, 4e3),
    birthName: n.birthName?.text || "",
    height: n.height?.displayableProperty?.value?.plainText || "",
    akas: (n.nickNames || []).map((a) => a?.text).filter(Boolean).slice(0, 5),
    born: n.birthDate?.date ? { d: n.birthDate.date, p: n.birthLocation?.text || "" } : void 0,
    died: n.deathDate?.date ? { d: n.deathDate.date, p: n.deathLocation?.text || "" } : void 0,
    spouses: (n.spouses || []).filter((s3) => s3.spouse?.asMarkdown?.plainText).map((s3) => {
      const y = s3.timeRange?.displayableProperty?.value?.plainText;
      const nm = s3.spouse?.asMarkdown?.plainText;
      return y ? `${nm} (${y})` : nm;
    }).filter(Boolean).slice(0, 5),
    kids: edges(n.children).map((e) => e.relationName?.name?.nameText?.text).filter(Boolean).slice(0, 8),
    marks: edges(n.trademarks).map((t2) => cut(t2.text?.plainText, 200)).filter(Boolean),
    quotes: edges(n.quotes).map((t2) => cut(t2.text?.plainText, 450)).filter(Boolean)
  };
}
function viewBio(vm, ctx) {
  const l = lang2(ctx);
  const place2 = (x) => fmtDate(x.d, l) + (x.p ? " \xB7 " + x.p : "");
  const facts = [
    vm.born && { k: ["Nacimiento", "Born"], v: place2(vm.born) },
    vm.died && { k: ["Fallecimiento", "Died"], v: place2(vm.died) },
    { k: ["Nombre de nacimiento", "Birth name"], v: vm.birthName },
    { k: ["Estatura", "Height"], v: vm.height },
    { k: ["Apodos", "Nicknames"], v: vm.akas.join(", ") },
    { k: ["Pareja", "Spouses"], v: vm.spouses.join("\n") },
    { k: ["Hijos", "Children"], v: vm.kids.join(", ") }
  ].filter((f) => f && f.v);
  const paras = paragraphs(vm.bio);
  if (!facts.length && !paras.length && !vm.marks.length && !vm.quotes.length) return empty(["Sin biograf\xEDa", "No biography"]);
  return col([
    { type: "Row", gap: 16, crossAxisAlignment: "center", children: [
      { type: "CircleAvatar", radius: 40, ...vm.image ? { image: fullImg(vm.image) } : {}, text: str2(vm.name).slice(0, 2).toUpperCase(), labelText: str2(vm.name) },
      { type: "Text", text: str2(vm.name), style: "h2", flex: 1 }
    ] },
    ...facts.length ? [kvRows(facts, { key: "bio-facts" })] : [],
    ...paras.length ? [sectionTitle(["Biograf\xEDa", "Biography"]), ...paras.map((p) => ({ type: "Text", text: p }))] : [],
    ...vm.marks.length ? [sectionTitle(["Rasgos distintivos", "Trademarks"]), ...vm.marks.map((m, i) => factCard(m, "bio-m" + i))] : [],
    ...vm.quotes.length ? [sectionTitle(["Frases", "Quotes"]), ...vm.quotes.map((q, i) => factCard(q, "bio-q" + i))] : []
  ]);
}
async function loadAwards({ id }) {
  const d = await op("NameAwardsQuery", { nConst: id, limit: 60, after: "" });
  const items2 = edges(d?.name?.awardNominations).map((n) => {
    const ent = n.awardedEntities || {};
    const t2 = (ent.awardTitles || ent.secondaryAwardTitles || [])[0]?.title;
    return {
      ev: cut(n.award?.eventEdition?.event?.text || n.award?.awardName, 60),
      y: n.award?.eventEdition?.year || 0,
      cat: cut(n.category?.text, 100),
      win: !!n.isWinner,
      tid: t2?.id,
      t: cut(t2?.ignoreUseGetUserPreferredTitleTxt?.text, 80)
    };
  }).sort((a, b) => b.win - a.win || b.y - a.y).slice(0, 40);
  return { id, total: d?.name?.awardNominations?.total || items2.length, items: items2 };
}
var viewAwards = (vm, ctx) => !vm.items.length ? empty(["Sin premios", "No awards"]) : col([awardGroups(vm.items, { key: "pa" }), moreNote(vm.items.length, vm.total)].filter(Boolean));
async function loadTrivia({ id }) {
  const d = await op("NameTriviaQuery", { id, limit: 30, after: "" });
  return { id, total: d?.name?.trivia?.total || 0, items: edges(d?.name?.trivia).map((n) => cut(n.text?.plainText, 450)).filter(Boolean).slice(0, 20) };
}
var viewTrivia = (vm) => vm.items.length ? col([...vm.items.map((t2, i) => factCard(t2, "pt" + i)), moreNote(vm.items.length, vm.total)].filter(Boolean)) : empty(["Sin curiosidades", "No trivia"]);
var NEWS = `query($id:ID!){name(id:$id){news(first:12){edges{node{id articleTitle{plainText} date byline source{homepage{label}} image{url}}}}}}`;
async function loadNews({ id }) {
  const d = await gql(NEWS, { id });
  return { id, items: edges(d?.name?.news).map((n) => ({ id: n.id, t: cut(n.articleTitle?.plainText, 160), s: n.source?.homepage?.label || n.byline || "", d: str2(n.date).slice(0, 10), ...n.image?.url ? { img: shortImg(imageUrl(n.image.url, 480)) } : {} })).filter((n) => n.id && n.t) };
}
var viewNews = (vm, ctx) => !vm.items.length ? empty(["Sin noticias", "No news"]) : { type: "Row", wrap: true, gap: 12, children: vm.items.map((n, i) => ({ ...newsCard(n, lang2(ctx), "pn" + i), span: { compact: 12, expanded: 4 } })) };
var routes9 = {
  person: { load: ({ id }) => load4(id), view: view7 },
  personBio: { load: loadBio, view: viewBio },
  personFilmography: { load: loadFilmography, view: viewFilmography },
  personAwards: { load: loadAwards, view: viewAwards },
  personTrivia: { load: loadTrivia, view: viewTrivia },
  personNews: { load: loadNews, view: viewNews }
};
Object.assign(events9, {
  // Role chip: load that role's credits into the current route's own vm.
  async personRole(ev) {
    const r = ev.route;
    const key = vmKey(r.name, r.params);
    const vm = ev.state?.vm?.[key];
    const g = String(ev.arg ?? ev.value ?? "");
    if (!vm || !vm.groups.some((x) => x.id === g)) return null;
    return { state: saveVm(ev.state, key, { ...vm, sel: g, ...await roleCredits(r.params.id, g) }, [key]) };
  }
});

// src/screen/media.js
var media_exports = {};
__export(media_exports, {
  events: () => events10,
  pageImages: () => pageImages,
  routes: () => routes10,
  tabs: () => tabs10
});
var tabs10 = [];
var PAGE4 = 24;
var isName = (p) => p.kind === "name";
var SORT = { by: "DATE", order: "DESC" };
var TTL2 = 30 * 60 * 1e3;
var ownerName = (p) => cached("imdb:media:name:" + p.id, TTL2, async () => {
  const d = isName(p) ? (await gql("query($id: ID!) { name(id: $id) { nameText { text } } }", { id: p.id })).name?.nameText : (await gql("query($id: ID!) { title(id: $id) { titleText { text } } }", { id: p.id })).title?.titleText;
  return d?.text || "";
}).catch(() => "");
var heading = (n) => n ? [{ type: "Text", text: n, style: "h3" }] : [];
var pageImages = (p, after, opts = {}) => cached(`imdb:media:img:${p.kind}:${p.id}:${after || ""}`, TTL2, async () => {
  const d = isName(p) ? (await op("NameImagesQuery", { id: p.id, limit: PAGE4, ...after ? { after } : {} }, opts)).name : (await op("TitleImagesQuery", { ...examples_default.TitleImagesQuery, tConst: p.id, limit: PAGE4, ...after ? { after } : {} }, opts)).title;
  const c = d?.images;
  return {
    images: edges(c).filter((n) => n.url).map((n) => ({ u: imageUrl(n.url, 800), c: n.caption?.plainText || "" })),
    after: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null
  };
});
var galleryRoute = {
  load: async (p) => ({ ...await pageImages(p), name: await ownerName(p) }),
  // Next batch replaces the current one (PageView is capped at 24 pages).
  more: async (vm, p) => vm.after ? { ...vm, ...await pageImages(p, vm.after), n: (vm.n || 0) + 1 } : vm,
  view: (vm, ctx) => {
    if (!vm.images.length) return empty(["Sin im\xE1genes", "No images"]);
    const pages = vm.images.map((im, i) => ({
      type: "Column",
      key: "g" + i,
      gap: 8,
      children: [
        { type: "Image", url: im.u, aspect: "16:9", fit: "contain" },
        ...im.c ? [{ type: "Text", text: im.c, style: "caption", maxLines: 3 }] : []
      ]
    }));
    return {
      type: "Column",
      gap: 12,
      children: [
        ...heading(vm.name),
        { type: "PageView", key: "gallery", children: pages },
        ...vm.after ? [button(["M\xE1s im\xE1genes", "More images"], tap("more", { route: "gallery", params: ctx.route?.params }))] : []
      ]
    };
  }
};
var mapVideo2 = (n) => ({
  id: n.id,
  t: n.name?.value || n.primaryTitle?.titleText?.text || "",
  s: [n.primaryTitle?.ignoreUseGetUserPreferredTitleTxt?.text || n.primaryTitle?.titleText?.text, fmtRuntime(n.runtime?.value)].filter(Boolean).join(" \xB7 "),
  th: n.thumbnail?.url ? imageUrl(n.thumbnail.url, 240) : ""
});
var videosRoute = {
  load: async (p) => ({
    name: await ownerName(p),
    items: await cached(`imdb:media:vid:${p.kind}:${p.id}`, TTL2, async () => {
      const d = isName(p) ? (await op("NameVideosQuery", { id: p.id, first: PAGE4, sort: SORT })).name?.videos : (await op("TitleVideosQuery", { id: p.id, first: PAGE4, sort: SORT })).title?.videoStrip;
      return edges(d).map(mapVideo2).filter((v) => v.id);
    })
  }),
  view: (vm) => {
    if (!vm.items.length) return empty(["Sin videos", "No videos"]);
    return {
      type: "Column",
      children: [...heading(vm.name), ...vm.items.map((v) => ({
        type: "ListTile",
        key: v.id,
        title: v.t,
        ...v.s ? { subtitle: v.s } : {},
        ...v.th ? { leading: { type: "Image", url: v.th, w: 96, h: 64, fit: "cover" } } : {},
        onTap: navTap("trailer", { videoId: v.id })
      }))]
    };
  }
};
var trailerRoute = {
  load: ({ videoId }) => {
    if (!/^vi\d+$/.test(String(videoId))) throw kino.error("not_found", "invalid video id", { userMessage: "Video no disponible." });
    return cached("imdb:media:trailer:" + videoId, TTL2, async () => {
      const { video } = await op("VideoPlaybackQuery", { ...examples_default.VideoPlaybackQuery, id: videoId, includeCaptions: false });
      const t2 = video?.primaryTitle;
      return {
        videoId,
        t: video?.name?.value || "",
        d: fmtRuntime(video?.runtime?.value),
        titleId: t2?.id || "",
        titleName: t2?.ignoreUseGetUserPreferredTitleTxt?.text || ""
      };
    });
  },
  view: (vm) => ({
    type: "Column",
    gap: 12,
    children: [
      { type: "video", key: "trailer", source: { ref: trailerRef(vm.videoId) }, aspect: "16:9" },
      ...vm.t ? [textBlock(null, vm.t)] : [],
      ...vm.d ? [{ type: "Text", text: vm.d, style: "caption" }] : [],
      ...vm.titleId ? [button(vm.titleName || ["Ver ficha", "View title"], navTap("title", { id: vm.titleId }))] : []
    ]
  })
};
var routes10 = { gallery: galleryRoute, videos: videosRoute, trailer: trailerRoute };
var events10 = {};

// src/screen/personmore.js
var personmore_exports = {};
__export(personmore_exports, {
  events: () => events11,
  routes: () => routes11,
  tabs: () => tabs11
});
var tabs11 = [];
var events11 = {};
var PAGE5 = 20;
var OPTS = { timeoutMs: 9e3 };
var col2 = (children) => ({ type: "Column", gap: 16, children });
var plain = (md) => str2(md).replace(/\[link=\w+\](.*?)\[\/link\]/g, "$1");
function paged3({ fetch, map, cap, none, row, wrap }) {
  const page = async (id, after) => {
    const c = await fetch(id, after);
    return { items: edges(c).map(map).filter(Boolean), after: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null, total: c?.total };
  };
  const route = (name) => ({
    load: async ({ id }) => {
      const p = await page(id);
      return { id, ...p, ...p.items.length >= cap ? { after: null } : {} };
    },
    more: async (vm, { id }) => {
      if (!vm.after) return vm;
      const p = await page(id, vm.after);
      const r = appendUnique(vm.items, p.items, cap);
      return { ...vm, items: r.items, after: r.capped ? null : p.after };
    },
    view: (vm, ctx) => {
      if (!vm.items.length) return empty(none);
      const body = wrap(vm.items.map(row));
      return col2([body, ...vm.after ? [button(["M\xE1s", "More"], tap("more", { route: name, params: { id: vm.id } }))] : []]);
    }
  });
  return route;
}
var quotes2 = paged3({
  fetch: async (id, after) => (await op("NameQuotesQuery", { nconst: id, limit: PAGE5, after: after || "" }, OPTS))?.name?.quotes,
  map: (n) => {
    const t2 = cut(n.text?.plainText, 220);
    return n.id && t2 ? { id: n.id, t: t2 } : null;
  },
  cap: 40,
  none: ["Sin frases", "No quotes"],
  row: (q) => factCard(q.t, "q-" + q.id),
  wrap: (c) => col2(c)
});
var LINK = /\[link=(tt\d+)\](.*?)\[\/link\]/;
var salaries = paged3({
  fetch: async (id, after) => (await op("NameSalariesQuery", { nconst: id, first: PAGE5, ...after ? { after } : {} }, OPTS))?.name?.titleSalaries,
  map: (n) => {
    const p = n.displayableProperty;
    const m = LINK.exec(str2(p?.key?.expandedMarkdown));
    const amount = cut(p?.value?.plainText, 90);
    const t2 = cut(m ? m[2] : plain(p?.key?.expandedMarkdown), 80);
    return t2 && amount ? { id: (m ? m[1] : t2) + ":" + amount, t: t2, a: amount, ...m ? { tid: m[1] } : {} } : null;
  },
  cap: 60,
  none: ["Sin salarios", "No salaries"],
  row: (s3, i) => ({ type: "ListTile", key: "sal-" + i, title: s3.a, subtitle: s3.t, ...s3.tid ? { onTap: navTap("title", { id: s3.tid }) } : {} }),
  wrap: (c) => ({ type: "Column", children: c })
});
var works = paged3({
  fetch: async (id, after) => (await op("NameOtherWorksQuery", { id, first: PAGE5, ...after ? { after } : {} }, OPTS))?.name?.otherWorks,
  map: (n) => {
    const t2 = cut(plain(n.text?.expandedMarkdown), 220);
    return t2 ? { id: t2, t: t2 } : null;
  },
  cap: 40,
  none: ["Sin otros trabajos", "No other works"],
  row: (w, i) => factCard(w.t, "ow-" + i),
  wrap: (c) => col2(c)
});
var GROUPS2 = [
  { type: "PARENTS", label: ["Padres", "Parents"] },
  { type: "CHILDREN", label: ["Hijos", "Children"] },
  { type: "OTHERS", label: ["Otros familiares", "Other relatives"] }
];
var REL = { sibling_is: ["Hermano/a", "Sibling"], half_sibling_is: ["Medio hermano/a", "Half sibling"], parent_is: ["Padre/madre", "Parent"], child_is: ["Hijo/a", "Child"] };
async function loadFamily({ id }) {
  const res = await Promise.all(GROUPS2.map((g) => op("NameRelationsQuery", { id, first: PAGE5, relationshipTypes: g.type }, OPTS).catch(() => null)));
  const seen = /* @__PURE__ */ new Set();
  const groups = res.map((d, gi) => ({
    k: gi,
    items: edges(d?.name?.relations).map((n) => {
      const nm = n.relationName?.name;
      const name = cut(nm?.nameText?.text || n.relationName?.nameText, 80);
      const rid = n.relationshipType?.id;
      if (!name || /^has_no_/.test(rid || "")) return null;
      return { n: name, .../^nm\d+$/.test(nm?.id || "") ? { id: nm.id } : {}, r: rid, rt: cut(n.relationshipType?.text, 40) };
    }).filter((x) => x && !seen.has(x.id || x.n) && seen.add(x.id || x.n))
  })).filter((g) => g.items.length);
  return { id, groups };
}
var family = {
  load: loadFamily,
  view: (vm, ctx) => {
    if (!vm.groups.length) return empty(["Sin datos de familia", "No family data"]);
    const en = ctx?.lang === "en";
    return col2(vm.groups.flatMap((g) => [
      sectionTitle(GROUPS2[g.k].label),
      { type: "Column", children: g.items.map((p, i) => ({
        type: "ListTile",
        key: `fam-${g.k}-${i}`,
        title: p.n,
        subtitle: REL[p.r] ? REL[p.r][en ? 1 : 0] : p.rt,
        ...p.id ? { onTap: navTap("person", { id: p.id }) } : {}
      })) }
    ]));
  }
};
var routes11 = {
  personQuotes: quotes2("personQuotes"),
  personSalaries: salaries("personSalaries"),
  personFamily: family,
  personOtherWorks: works("personOtherWorks")
};

// src/screen/index.js
var MODS = [home_exports, rankings_exports, explore_exports, search_exports, news_exports, cinemas_exports, title_exports, titlemore_exports, person_exports, personmore_exports, media_exports];
var tabs12 = [];
var routes12 = {};
var events12 = {};
function collect(mods) {
  tabs12 = mods.flatMap((m) => m.tabs || []).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  routes12 = Object.assign({}, ...mods.map((m) => m.routes || {}));
  events12 = Object.assign({}, ...mods.map((m) => m.events || {}));
  setFirstTab(tabs12[0]?.id);
}
collect(MODS);
var rootRoute = { name: "main", params: {} };
var keyOfRoute = (route, state) => {
  if (!route || route.name === "main") return tabKey(state.tab || tabs12[0]?.id);
  return vmKey(route.name, route.params);
};
var put = saveVm;
var ctxOf = (ev, route) => ({
  device: ev.device,
  size: ev.size,
  lang: ev.lang,
  caps: ev.caps,
  insets: ev.insets,
  state: ev.state || {},
  route: route || ev.route || rootRoute
});
var failToast = (e) => typeof e?.userMessage === "string" && e.userMessage ? { toast: e.userMessage } : { toast: "No se pudo cargar. Int\xE9ntalo de nuevo.", toastEn: "Could not load. Try again." };
var defaultTab = () => tabs12[0];
var tabById = (id) => tabs12.find((x) => x.id === id) || defaultTab();
async function loadTab(ev, id, started) {
  const tb = tabById(id);
  if (!tb) return null;
  const state = ev.state || {};
  const model = await (started || tb.load(ctxOf(ev, rootRoute)));
  return { tab: tb.id, loaded: true, ...put(state, tabKey(tb.id), model, [keyOfRoute(ev.route, state)]) };
}
async function openRoute(ev, name, params, { push = true, force = false, started } = {}) {
  const r = routes12[name];
  if (!r) return { toast: "Pantalla no disponible", toastEn: "Screen not available" };
  const state = ev.state || {};
  const key = vmKey(name, params);
  let patch;
  if (!force && state.vm && state.vm[key] != null) {
    const cached2 = state.vm[key];
    patch = put(state, key, cached2.playing ? { ...cached2, playing: false } : cached2, [keyOfRoute(ev.route, state)]);
  } else patch = put(state, key, await (started || r.load(params || {}, ctxOf(ev, { name, params: params || {} }))), [keyOfRoute(ev.route, state)]);
  return { state: { ...patch, err: null }, ...push ? { route: { push: name, params: params || {} } } : {} };
}
async function screen(ctx) {
  const state = ctx.state || {};
  const route = ctx.route || rootRoute;
  if (route.name !== "main") {
    const r = routes12[route.name];
    const vm2 = state.vm?.[vmKey(route.name, route.params)];
    const body2 = !r ? empty(["Pantalla no disponible", "Screen not available"]) : vm2 == null ? errorView(["Toca para recargar", "Tap to reload"]) : r.view(vm2, ctx);
    return scaffold(ctx, { title: vm2 != null && r?.title ? r.title(vm2, ctx) : void 0, body: body2, back: true, scrollId: vmKey(route.name, route.params), search: route.name !== "search" });
  }
  const tb = tabById(state.tab);
  const tabList = tabs12.map((x) => ({ id: x.id, label: x.label, icon: x.icon }));
  const vm = tb ? state.vm?.[tabKey(tb.id)] : null;
  const body = !tb ? empty(["Sin contenido", "No content"]) : vm != null ? tb.view(vm, ctx) : state.err || state.loaded ? errorView(["No se pudo cargar", "Could not load"]) : skeleton();
  return scaffold(ctx, { body, tabs: tabList, currentTab: tb?.id, scrollId: tb ? tabKey(tb.id) : "main", search: tb?.id !== "search" });
}
var parseArg = (a) => {
  if (typeof a === "string" && /^[{[]/.test(a)) {
    try {
      return JSON.parse(a);
    } catch {
      return a;
    }
  }
  return a;
};
async function screenEvent(ev) {
  ev = { ...ev, arg: parseArg(ev.arg) };
  const state = ev.state || {};
  try {
    switch (ev.name) {
      case "open": {
        const args = ev.route?.args;
        const name = args?.route || (ev.route?.name !== "main" && routes12[ev.route?.name] ? ev.route.name : null);
        if (name) {
          const params = args?.route ? args.params : args?.params ?? ev.route.params ?? {};
          const tb = tabById(state.tab);
          const tabP = tb ? (async () => tb.load(ctxOf(ev, rootRoute)))() : void 0;
          const r = routes12[name];
          const routeP = r && !(state.vm?.[vmKey(name, params)] != null) ? (async () => r.load(params || {}, ctxOf(ev, { name, params: params || {} })))() : void 0;
          tabP?.catch(() => {
          });
          routeP?.catch(() => {
          });
          const tabAns = await loadTab(ev, state.tab, tabP).catch(() => null);
          const ans = await openRoute({ ...ev, state: { ...state, ...tabAns } }, name, params, { push: !!args?.route, started: routeP });
          if (!ans.state) return tabAns ? { ...ans, state: { ...tabAns, err: null } } : ans;
          return tabAns ? { ...ans, state: { ...ans.state, tab: tabAns.tab, loaded: true } } : ans;
        }
        const a = await loadTab(ev, state.tab);
        return a ? { state: { ...a, err: null } } : null;
      }
      case "tab": {
        const id = ev.arg ?? ev.value;
        const tb = tabById(id);
        if (!tb) return null;
        if (state.vm?.[tabKey(tb.id)] != null) return { state: { tab: tb.id, ...put(state, tabKey(tb.id), state.vm[tabKey(tb.id)]), err: null } };
        return { state: { ...await loadTab(ev, tb.id), err: null } };
      }
      case "nav":
        return await openRoute(ev, ev.arg?.route, ev.arg?.params);
      case "back":
        return { route: { pop: true } };
      case "more": {
        const a = ev.arg || {};
        if (a.tab) {
          const tb = tabById(a.tab);
          const key2 = tabKey(tb.id);
          if (!tb.more || state.vm?.[key2] == null) return null;
          return { state: put(state, key2, await tb.more(state.vm[key2], ctxOf(ev, rootRoute)), [key2]) };
        }
        const r = routes12[a.route];
        const key = vmKey(a.route, a.params);
        if (!r?.more || state.vm?.[key] == null) return null;
        return { state: put(state, key, await r.more(state.vm[key], a.params || {}, ctxOf(ev, { name: a.route, params: a.params || {} })), [key]) };
      }
      case "retry": {
        if (!ev.route || ev.route.name === "main") {
          const a = await loadTab(ev, state.tab);
          return a ? { state: { ...a, err: null } } : null;
        }
        return await openRoute(ev, ev.route.name, ev.route.params, { push: false, force: true });
      }
      default: {
        const h = events12[ev.name];
        return h ? await h(ev, ctxOf(ev)) : null;
      }
    }
  } catch (e) {
    return { ...failToast(e), ...ev.name === "open" || ev.name === "retry" || ev.name === "tab" ? { state: { err: true } } : {} };
  }
}

// src/door.js
var HALF_DAY2 = 12 * 3600 * 1e3;
var TIMEOUT = 4500;
var TITLE = `query KinoDoorTitle($id: ID!) { title(id: $id) {
  id titleText { text } originalTitleText { text } releaseYear { year }
  titleType { id canHaveEpisodes } primaryImage { url } plot { plotText { plainText } }
  runtime { seconds } titleGenres { genres(limit: 5) { genre { text } } }
  ratingsSummary { aggregateRating } metacritic { metascore { score } }
  latestTrailer { id name { value } thumbnail { url } }
  cast: principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { id nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
  groups: principalCreditsV2 { credits(limit: 3) { name { id nameText { text } } } }
} }`;
var clean4 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)));
var isSeries2 = (typeId, canHaveEpisodes) => !!canHaveEpisodes || typeId === "tvSeries" || typeId === "tvMiniSeries";
function assertId(id, re) {
  if (typeof id !== "string" || !re.test(id)) throw kino.error("not_found", `bad id ${id}`, { userMessage: "Ese identificador de IMDb no es v\xE1lido." });
}
async function titleData(id) {
  assertId(id, /^tt\d+$/);
  return cached(`imdb.door.title2.${id}`, HALF_DAY2, async () => {
    const data = await gql(TITLE, { id }, { timeoutMs: TIMEOUT });
    const n = data && data.title;
    if (!n) return null;
    const t2 = n.latestTrailer;
    return {
      title: buildTitle(n),
      cast: buildCast(n),
      trailer: t2 && t2.id ? clean4({ id: t2.id, name: t2.name?.value, thumbnail: t2.thumbnail?.url && imageUrl(t2.thumbnail.url, 480) }) : null
    };
  });
}
function buildTitle(n) {
  const title = n.titleText && n.titleText.text;
  if (!n.id || !title) return null;
  const secs = n.runtime && n.runtime.seconds;
  const castIds = new Set((n.cast && n.cast[0] && n.cast[0].credits || []).map((c) => c.name && c.name.id));
  const crew = (n.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name?.id)) || [];
  const img = n.primaryImage && n.primaryImage.url;
  return clean4({
    id: n.id,
    title,
    kind: isSeries2(n.titleType && n.titleType.id, n.titleType && n.titleType.canHaveEpisodes) ? "series" : "movie",
    year: n.releaseYear && n.releaseYear.year,
    overview: n.plot && n.plot.plotText && n.plot.plotText.plainText,
    poster: imageUrl(img, 600),
    backdrop: imageUrl(img, 1280),
    genres: (n.titleGenres && n.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    rating: n.ratingsSummary && n.ratingsSummary.aggregateRating,
    metascore: n.metacritic && n.metacritic.metascore && n.metacritic.metascore.score,
    directors: crew.map((c) => c.name.nameText && c.name.nameText.text).filter(Boolean),
    trailerId: n.latestTrailer && n.latestTrailer.id
  });
}
function buildCast(n) {
  const credits = n.cast && n.cast[0] && n.cast[0].credits || [];
  return credits.slice(0, 20).map((c) => {
    const name = c.name && c.name.nameText && c.name.nameText.text;
    if (!name || !c.name.id) return null;
    const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
    return clean4({ id: c.name.id, name, image: imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200), character });
  }).filter(Boolean);
}
async function proto_imdb_trailer({ id }) {
  const t2 = (await titleData(id))?.trailer;
  if (!t2) return null;
  let stream = {};
  try {
    stream = await resolve(trailerRef(t2.id), { timeoutMs: TIMEOUT });
  } catch (e) {
    kino.log("imdb trailer playback failed", String(e && e.message));
  }
  return clean4({
    videoId: t2.id,
    ref: trailerRef(t2.id),
    origin: "kinotvapp/kino-plugin-imdb",
    name: t2.name,
    thumbnail: t2.thumbnail,
    url: stream.url,
    mime: stream.mime,
    expiresInSeconds: stream.expiresInSeconds,
    sources: stream.sources,
    subtitles: stream.subtitles
  });
}
var DAY30 = 30 * 24 * 3600 * 1e3;

// src/trailer.js
async function trailer(title) {
  const id = typeof title === "string" ? (/^title:(tt\d+)(?::|$)/.exec(title) || [])[1] : title?.ids?.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  const t2 = await proto_imdb_trailer({ id });
  const sources = t2?.sources || t2?.url && [{ url: t2.url, mime: t2.mime }];
  if (!sources) return null;
  return { sources, subtitles: t2.subtitles, thumbnail: t2.thumbnail, expiresInSeconds: t2.expiresInSeconds, title: t2.name, from: "IMDb" };
}

// src/plugin.js
async function apiKimdbIsOn() {
  if (!(kino.apiVersion >= 44)) return false;
  try {
    await kino.plugins.setupStatus("kinotvapp/kino-plugin-imdb-api");
  } catch (e) {
    return !!e && e.code === "no_setup";
  }
  return true;
}
var meta2 = async (query) => await apiKimdbIsOn() ? null : meta(query);
var metaMany2 = async (query) => await apiKimdbIsOn() ? query.titles.map(() => null) : metaMany(query);
var trailer2 = async (title) => typeof title !== "string" && await apiKimdbIsOn() ? null : trailer(title);
export {
  browse,
  categories,
  episodes,
  home,
  meta2 as meta,
  metaMany2 as metaMany,
  resolve,
  screen,
  screenEvent,
  trailer2 as trailer,
  widget
};
