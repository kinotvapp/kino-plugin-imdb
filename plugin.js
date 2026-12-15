var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/data/operations.js
var operations_default = { "AdvancedTitleSearchQuery": "query AdvancedTitleSearchQuery($limit: Int!, $includeReleaseDates: Boolean!, $after: String, $sort: AdvancedTitleSearchSort, $award: AwardSearchConstraint, $certificate: CertificateSearchConstraint, $creditedCompanies: CreditedCompanySearchConstraint, $creditedNames: CreditedNameConstraint, $genre: GenreSearchConstraint, $interest: InterestSearchConstraint, $keyword: KeywordSearchConstraint, $language: LanguageSearchConstraint, $list: ListSearchConstraint, $myRating: MyRatingSearchConstraint, $originCountry: OriginCountrySearchConstraint, $releaseDate: ReleaseDateSearchConstraint, $runtime: RuntimeSearchConstraint, $titleMeter: TitleMeterSearchConstraint, $titleText: TitleTextSearchConstraint, $titleType: TitleTypeSearchConstraint, $userRatings: UserRatingsSearchConstraint, $watchOptions: WatchOptionsSearchConstraint, $inTheaters: InTheatersSearchConstraint) { advancedTitleSearch(first: $limit, after: $after, sort: $sort, constraints: { awardConstraint: $award certificateConstraint: $certificate creditedCompanyConstraint: $creditedCompanies creditedNameConstraint: $creditedNames genreConstraint: $genre interestConstraint: $interest keywordConstraint: $keyword languageConstraint: $language listConstraint: $list myRatingConstraint: $myRating originCountryConstraint: $originCountry releaseDateConstraint: $releaseDate runtimeConstraint: $runtime titleMeterConstraint: $titleMeter titleTextConstraint: $titleText titleTypeConstraint: $titleType userRatingsConstraint: $userRatings watchOptionsConstraint: $watchOptions inTheatersConstraint: $inTheaters } ) { edges { node { title { __typename id ...LocalizedWideReleaseDateMinimalFragment @include(if: $includeReleaseDates) } } } total pageInfo { __typename ...PageInfo } } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "AlexaEligibilityQuery": "query AlexaEligibilityQuery { featureAccess { isRegionEligibleForAlexaPlus } }", "AppAdsInfoQuery": "query AppAdsInfoQuery { appAdsInfo { __typename ...AppAdsInfoFragment } }  fragment ApsSlotFragment on ApsSlot { apsSlotName apsSlotId }  fragment ApsConfigurationFragment on ApsConfiguration { apsSlot { __typename ...ApsSlotFragment } apsSlotAdRefresh { __typename ...ApsSlotFragment } }  fragment AdSlotConfigurationFragment on AdSlotConfiguration { name size { width height } apsConfig { __typename ...ApsConfigurationFragment } }  fragment AppAdsInfoFragment on AppAdsInfoOutput { adLayoutSlotConfig { adLayoutType adSlotConfigs { __typename ...AdSlotConfigurationFragment } } }", "AwardsAndEventsQuery": "query AwardsAndEventsQuery($lsConst: ID!, $limit: Int!) { list(id: $lsConst) { items(first: $limit) { edges { node { description { originalText { plainText } } listItem { __typename ... on Image { __typename ...ImageBase } } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }", "BornTodayQuery": "query BornTodayQuery($today: MonthDay!, $limit: Int!) { bornToday(today: $today, first: $limit) { edges { node { id } } } }", "ComingSoonQuery": "query ComingSoonQuery($limit: Int!, $after: ID, $afterDate: Date!, $beforeDate: Date!, $comingSoonType: ComingSoonType!) { comingSoon(first: $limit, after: $after, releasingOnOrAfter: $afterDate, releasingOnOrBefore: $beforeDate, comingSoonType: $comingSoonType, sort: [{ sortBy: RELEASE_DATE sortOrder: ASC } ]) { edges { node { id } } pageInfo { __typename ...PageInfo } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "ContentSymphonyQuery": "query ContentSymphonyQuery($cached: Boolean, $containerId: String!, $containerType: String!, $slotNames: [String!]!) { symphonyPlacements(cached: $cached, input: { containerId: $containerId containerType: $containerType slotNames: $slotNames } ) { componentName componentArguments { name value } slot } }", "DiscussionCommentQuery": "query DiscussionCommentQuery($commentId: ID!, $subReplies: Int!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false ) { discussionReplies(ids: [$commentId]) { __typename id ...DiscussionReplyFragment replies(first: $subReplies) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment } } } } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionReplyFragment on DiscussionReply { __typename ...DiscussionBaseFragment body { expandedMarkdown markdown } }", "DiscussionCommunityStatusQuery": "query DiscussionCommunityStatusQuery($communityId: ID!) { discussionCommunity(id: $communityId) { id communityStatusInfo { status statusMessage { value } } } featureAccess { canSeeDiscussions } }", "DiscussionFeedQuery": "query DiscussionFeedQuery($communityId: ID!, $first: Int!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false , $after: ID) { discussionCommunity(id: $communityId) { id communityStatusInfo { status statusMessage { value } } discussionThreads(first: $first, after: $after) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionPostFragment } } } } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionPostFragment on DiscussionThread { __typename ...DiscussionBaseFragment title { plainText } body { expandedMarkdown markdown } latestReplyTime isFeatured isSponsored interest { id } }", "DiscussionModerationPermissionsQuery": "query DiscussionModerationPermissionsQuery($communityId: ID!) { discussionCommunity(id: $communityId) { id viewerModerationPermissions } }", "DiscussionModerationReasonsQuery": "query DiscussionModerationReasonsQuery { discussionDeletionReasons { id text { value } } discussionThreadAvailabilityStatusReasons { id text { value } } discussionCommunityStatusReasons { id text { value } } }", "DiscussionRepliesByIdsQuery": "query DiscussionRepliesByIdsQuery($ids: [ID!]!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false ) { discussionReplies(ids: $ids) { __typename ...DiscussionReplyFragment } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionReplyFragment on DiscussionReply { __typename ...DiscussionBaseFragment body { expandedMarkdown markdown } }", "DiscussionRepliesQuery": "query DiscussionRepliesQuery($replyId: ID!, $first: Int!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false , $after: ID) { discussionReplies(ids: [$replyId]) { id replies(first: $first, after: $after) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment } } } } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionReplyFragment on DiscussionReply { __typename ...DiscussionBaseFragment body { expandedMarkdown markdown } }", "DiscussionThreadCommentsQuery": "query DiscussionThreadCommentsQuery($discussionId: ID!, $comments: Int!, $subReplies: Int!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false , $after: ID) { discussionThreads(ids: [$discussionId]) { id replies(first: $comments, after: $after) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment replies(first: $subReplies) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment } } } } } } } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionReplyFragment on DiscussionReply { __typename ...DiscussionBaseFragment body { expandedMarkdown markdown } }", "DiscussionThreadQuery": "query DiscussionThreadQuery($discussionId: ID!, $comments: Int!, $subReplies: Int!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false ) { discussionThreads(ids: [$discussionId]) { __typename ...DiscussionPostFragment availabilityStatusInfo { status statusMessage { value } } replies(first: $comments) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment replies(first: $subReplies) { total pageInfo { endCursor hasNextPage } edges { node { __typename ...DiscussionReplyFragment } } } } } } } featureAccess { canSeeDiscussions } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionPostFragment on DiscussionThread { __typename ...DiscussionBaseFragment title { plainText } body { expandedMarkdown markdown } latestReplyTime isFeatured isSponsored interest { id } }  fragment DiscussionReplyFragment on DiscussionReply { __typename ...DiscussionBaseFragment body { expandedMarkdown markdown } }", "DiscussionThreadsByIdsQuery": "query DiscussionThreadsByIdsQuery($ids: [ID!]!, $entityMentions: Int!, $includeRelationTypes: Boolean! = false ) { discussionThreads(ids: $ids) { __typename ...DiscussionPostFragment } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment DiscussionBaseFragment on DiscussionCommon { id shortId author { profile { userId profileId relationTypes @include(if: $includeRelationTypes) username { __typename ...UserProfileUsernameFragment } primaryImage { __typename ...UserProfileImageFragment } } deletedText { value } } createdTime lastUpdated isEdited replyCount containsSpoilers status entityMentions(first: $entityMentions) { total edges { node { __typename ... on Title { id titleText { text } primaryImage { url } ratingsSummary { aggregateRating } releaseYear { year } } ... on Name { id nameText { text } primaryImage { url } professions { profession { text } } knownForV2(limit: 1) { credits { title { titleText { text } releaseYear { year } } } } } } } } }  fragment DiscussionPostFragment on DiscussionThread { __typename ...DiscussionBaseFragment title { plainText } body { expandedMarkdown markdown } latestReplyTime isFeatured isSponsored interest { id } }", "DisplayAdsForAppV1Query": "query DisplayAdsForAppV1Query($parameters: AdParametersApp!, $targeting: DisplayAdTargetingParameters!, $contentUrl: URL) { displayAdsForApp(input: { adParametersApp: $parameters displayAdTargetingParameters: $targeting contentUrl: $contentUrl } ) { __typename ...DisplayAdsForAppFragment } }  fragment DisplayAdsForAppFragment on AdSlot { adFeedbackUrl creativeInfo { isEligibleFor3pAd isPremium hasAutoplay shouldFitToWidth size { height width } slotMarkup } name }", "EditorialListQuery": 'query EditorialListQuery($listId: ID!, $limit: Int!) { list(id: $listId) { __typename ...ListInfoFragment items(first: $limit) { edges { node { description { originalText { expandedMarkdown } } listItem { __typename ... on Title { id } ... on Name { id } ... on Video { __typename ...VideoBaseFragment } } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ListInfoFragment on List { id visibility { id } listType { id } name { originalText } description { originalText { expandedMarkdown } } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "EditorialMetadataQuery": "query EditorialMetadataQuery($imageIds: [ID!]!, $videoIds: [ID!]!, $includeTitleInfo: Boolean!) { images(ids: $imageIds) { __typename ...ImageBase } videos(ids: $videoIds) { id runtime { unit value } thumbnail { __typename ...ThumbnailBase } primaryTitle @include(if: $includeTitleInfo) { __typename ...TitleBase series { series { __typename ...TitleBase } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }", "EntityReactionsQuery": "query EntityReactionsQuery($entityIds: [ID!]!) { reactionsForEntities(entityIds: $entityIds) { entityId reactionsSummary { __typename ...ReactionsSummaryFragment } userReactions { __typename ...UserReactionFragment } } }  fragment ReactionsSummaryFragment on ReactionsSummary { reactionSummaryGroups { aggregateCount groupId selectionType reactionSummaries { count reaction { reactionId text } } } }  fragment UserReactionFragment on UserReaction { lastUpdated reaction { reactionId } }", "EpisodeRatingsSpotlightEpisodesQuery": "query EpisodeRatingsSpotlightEpisodesQuery($tConst: ID!, $season: String!, $first: Int!) { title(id: $tConst) { id episodes { episodes(first: $first, sort: { by: EPISODE_THEN_RELEASE order: ASC } , filter: { includeSeasons: [$season] } ) { total edges { node { id titleText { text } ratingsSummary { aggregateRating voteCount } canRate { isRatable } series { displayableEpisodeNumber { episodeNumber { episodeNumber } } } primaryImage { url width height } releaseDate { day month year } runtime { seconds } certificate { rating } plot { plotText { plainText } } } } } } } }", "EpisodeRatingsSpotlightSeasonsQuery": 'query EpisodeRatingsSpotlightSeasonsQuery($tConst: ID!, $first: Int!, $nowDay: Int!, $nowMonth: Int!, $nowYear: Int!) { title(id: $tConst) { id ratingsSummary { voteCount } episodes { totalEpisodes: episodes(first: 0) { total } displayableSeasons(first: $first) { total edges { node { season text } } } latestReleasedEpisodes: episodes(first: 50, sort: { by: RELEASE_DATE order: DESC } , filter: { releasedOnOrBefore: { day: $nowDay month: $nowMonth year: $nowYear }  excludeSeasons: ["unknown"] } ) { edges { node { series { displayableEpisodeNumber { displayableSeason { season } } } } } } } } }', "EpisodesByNameAppearancesViaNameQuery": "query EpisodesByNameAppearancesViaNameQuery($nConst: ID!, $tConst: ID!, $nameEpisodeCreditsFilter: NameEpisodeCreditsFilter!) { name(id: $nConst) { episodeCredits(first: 1, seriesId: $tConst, filter: $nameEpisodeCreditsFilter) { __typename ...EpisodesByNameEpisodeCreditConnectionForAppearancesFragment } } }  fragment EpisodesByNameEpisodeCreditConnectionForAppearancesFragment on EpisodeCreditConnection { total displayableSeasons(first: 250) { total edges { node { season } } } displayableYears(first: 250) { total edges { node { text } } } }", "EpisodesByNameAppearancesViaTitleQuery": "query EpisodesByNameAppearancesViaTitleQuery($nConst: ID!, $tConst: ID!, $titleEpisodeCreditsFilter: TitleEpisodeCreditsFilter!) { title(id: $tConst) { episodeCredits(first: 1, nameId: $nConst, filter: $titleEpisodeCreditsFilter) { __typename ...EpisodesByNameEpisodeCreditConnectionForAppearancesFragment } } }  fragment EpisodesByNameEpisodeCreditConnectionForAppearancesFragment on EpisodeCreditConnection { total displayableSeasons(first: 250) { total edges { node { season } } } displayableYears(first: 250) { total edges { node { text } } } }", "EpisodesByNameForSeasonViaNameQuery": "query EpisodesByNameForSeasonViaNameQuery($nConst: ID!, $tConst: ID!, $first: Int!, $after: ID, $nameEpisodeCreditsFilter: NameEpisodeCreditsFilter!) { name(id: $nConst) { episodeCredits(first: $first, after: $after, seriesId: $tConst, filter: $nameEpisodeCreditsFilter) { __typename ...EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment on EpisodeCreditConnection { pageInfo { __typename ...PageInfo } edges { node { title { __typename ...TitleBase series { __typename ...DisplayableEpisodeNumberFragment } } } } }", "EpisodesByNameForSeasonViaTitleQuery": "query EpisodesByNameForSeasonViaTitleQuery($tConst: ID!, $nConst: ID!, $first: Int!, $after: ID, $titleEpisodeCreditsFilter: TitleEpisodeCreditsFilter!) { title(id: $tConst) { episodeCredits(first: $first, after: $after, nameId: $nConst, filter: $titleEpisodeCreditsFilter) { __typename ...EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment EpisodesByNameEpisodeCreditConnectionForNameEpisodesFragment on EpisodeCreditConnection { pageInfo { __typename ...PageInfo } edges { node { title { __typename ...TitleBase series { __typename ...DisplayableEpisodeNumberFragment } } } } }", "EpisodesByNameOverviewViaNameQuery": "query EpisodesByNameOverviewViaNameQuery($nConst: ID!, $tConst: ID!, $nameCreditsV2Filter: NameCreditsV2Filter!, $nameEpisodeCreditsFilter: NameEpisodeCreditsFilter!) { title(id: $tConst) { __typename ...TitleBase } name(id: $nConst) { __typename ...NameBase } credits: name(id: $nConst) { creditsV2(first: 1, filter: $nameCreditsV2Filter) { __typename ...EpisodesByNameOverviewCreditsV2Fragment } episodeCredits(first: 0, seriesId: $tConst, filter: $nameEpisodeCreditsFilter) { __typename ...EpisodesByNameOverviewEpisodeCreditsFragment } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment EpisodesByNameOverviewCreditsV2Fragment on CreditV2Connection { edges { node { creditedRoles(first: 1) { edges { node { characters(first: 1) { total edges { node { name } } } } } } } } }  fragment EpisodesByNameOverviewEpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }", "EpisodesByNameOverviewViaTitleQuery": "query EpisodesByNameOverviewViaTitleQuery($nConst: ID!, $tConst: ID!, $titleCreditsV2Filter: TitleCreditsV2Filter!, $titleEpisodeCreditsFilter: TitleEpisodeCreditsFilter!) { title(id: $tConst) { __typename ...TitleBase } name(id: $nConst) { __typename ...NameBase } credits: title(id: $tConst) { creditsV2(first: 1, filter: $titleCreditsV2Filter) { __typename ...EpisodesByNameOverviewCreditsV2Fragment } episodeCredits(first: 0, nameId: $nConst, filter: $titleEpisodeCreditsFilter) { __typename ...EpisodesByNameOverviewEpisodeCreditsFragment } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment EpisodesByNameOverviewCreditsV2Fragment on CreditV2Connection { edges { node { creditedRoles(first: 1) { edges { node { characters(first: 1) { total edges { node { name } } } } } } } } }  fragment EpisodesByNameOverviewEpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }", "EventLiveResultsQuery": "query EventLiveResultsQuery($limit: Int, $override: EventLiveResultsOverrideInput) { eventLiveResults(override: $override) { displayDescription { value } displayTitle { value } eventPageUrl noWinnersBlurb { value } eventEditionAward { id awardName winners(limit: $limit) { __typename ...AwardNominationFragment } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment AwardName on AwardName { __typename name { __typename ...NameBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardCompany on AwardCompany { __typename company { companyText { text } } note { plainText } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment AwardTitle on AwardTitle { __typename title { __typename ...TitleBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardNominationFragment on AwardNomination { id isWinner winningRank category { text } notes { plainText } award { id eventEdition { id year instanceWithinYear event { id text } } awardName: text } awardedEntities { __typename ... on AwardedNames { awardNames { __typename ...AwardName } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardTitles { __typename ...AwardTitle } } ... on AwardedTitles { awardTitles { __typename ...AwardTitle } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardNames { __typename ...AwardName } } } forEpisodes { __typename ...TitleBase } forSongTitles }", "FanFavoritesQuery": "query FanFavoritesQuery($first: Int!) { fanPicksTitles(first: $first) { edges { node { id } } } }", "FullCastAndCrewQuery": "query FullCastAndCrewQuery($id: ID!, $limit: Int!, $after: ID, $labelLimit: Int = 5 ) { title(id: $id) { credits(first: $limit, after: $after) { pageInfo { __typename ...PageInfo } total edges { node { __typename category { id text } name { __typename ...NameBase } title { __typename ...TitleBase } ... on Cast { attributes { id text } characters(limit: $labelLimit) { name } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } ... on Crew { attributes { id text } jobs { id text } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }", "ImdbTitleMetadataQuery": "query ImdbTitleMetadataQuery($category: TitleTypeCategoryValue) { titleMetadata { titleTypes(category: $category) { __typename ...TitleTypeFragment } titleTypeCategories { category { id text value } titleTypes { id } } goofCategories { id text } } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }", "InterestAboutCommunityQuery": "query InterestAboutCommunityQuery($id: ID!) { interest(id: $id) { id primaryText { __typename ...LocalizedDisplayableConcept } engagementStatistics { followerStatistics { totalCount } } } discussionCommunity(id: $id) { id discussionThreads(first: 1) { total } } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }", "InterestBehindTheScenesQuery": 'query InterestBehindTheScenesQuery($limit: Int!, $interest: InterestSearchConstraint, $releaseDate: ReleaseDateSearchConstraint, $titleType: TitleTypeSearchConstraint, $titleMeter: TitleMeterSearchConstraint) { advancedTitleSearch(first: $limit, constraints: { interestConstraint: $interest releaseDateConstraint: $releaseDate titleTypeConstraint: $titleType titleMeterConstraint: $titleMeter } ) { edges { node { title { __typename id ...LocalizedWideReleaseDateMinimalFragment videoStrip(first: 1, filter: { types: [INTERVIEW,OTHER,FEATURETTE] } , sort: { by: DATE order: DESC } ) { edges { node { __typename ...VideoBaseFragment } } } } } } } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "InterestCategoriesQuery": "query InterestCategoriesQuery($first: Int!, $after: ID) { interestCategories(after: $after, first: $first) { total edges { node { id text interests(first: 250) { total edges { node { __typename ...Interest } } } } } pageInfo { __typename ...PageInfo } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "InterestComingSoonQuery": "query InterestComingSoonQuery($limit: Int!, $interest: InterestSearchConstraint, $titleType: TitleTypeSearchConstraint, $releaseDate: ReleaseDateSearchConstraint, $releaseDatesFilter: TitleReleaseDatesFilter, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $limit, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { interestConstraint: $interest titleTypeConstraint: $titleType releaseDateConstraint: $releaseDate } ) { edges { node { title { __typename id ...LocalizedWideReleaseDateMinimalFragment ...TitlePosterShoveler releaseDates(first: 2, filter: $releaseDatesFilter) { edges { node { __typename ...TitleReleaseDate } } } } } } } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "InterestDiscussionSummaryQuery": "query InterestDiscussionSummaryQuery($interestId: ID!) { interest(id: $interestId) { __typename ...Interest engagementStatistics { followerStatistics { totalCount } } } discussionCommunity(id: $interestId) { id communityStatusInfo { status } discussionThreads(first: 1) { total } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }", "InterestFavoritePeopleQuery": 'query InterestFavoritePeopleQuery($limit: Int!, $castSearchLimit: Int!, $interestConstraint: InterestSearchConstraint, $creditedNames: CreditedNameConstraint, $myRatingConstraint: MyRatingSearchConstraint, $titleTypeConstraint: TitleTypeSearchConstraint, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $limit, constraints: { interestConstraint: $interestConstraint myRatingConstraint: $myRatingConstraint creditedNameConstraint: $creditedNames titleTypeConstraint: $titleTypeConstraint } ) { edges { node { title { __typename id ...TitlePosterShoveler principalCreditsV2(filter: { mode: "DEFAULT" } ) { credits(limit: $castSearchLimit) { name { __typename ...NameBase } } } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "InterestFeaturedReviewsQuery": "query InterestFeaturedReviewsQuery($interestId: ID!, $titleType: TitleTypeSearchConstraint, $maxResponseCount: Int!, $reviewCount: Int!) { advancedTitleSearch(first: $maxResponseCount, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { interestConstraint: { allInterestIds: [$interestId] }  titleTypeConstraint: $titleType } ) { edges { node { title { id featuredReviews(first: $reviewCount) { edges { node { __typename ...ReviewFragment } } } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ReviewHelpfulness on ReviewHelpfulness { upVotes downVotes score }  fragment ReviewFragment on Review { id title { __typename id ...TitleTextDataFragment } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } authorRating helpfulness { __typename ...ReviewHelpfulness } summary { originalText } text { originalText { expandedMarkdown plainText } } language submissionDate spoiler }", "InterestFeaturedVideoShovelerQuery": 'query InterestFeaturedVideoShovelerQuery($interestId: ID!, $titleType: TitleTypeSearchConstraint, $maxResponseCount: Int!, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $maxResponseCount, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { interestConstraint: { allInterestIds: [$interestId] }  titleTypeConstraint: $titleType } ) { edges { node { title { __typename id ...TitlePosterShoveler ...LocalizedWideReleaseDateMinimalFragment primaryVideos(first: 1) { edges { node { __typename ...VideoBaseFragment } } } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "InterestFromYourWatchlistQuery": "query InterestFromYourWatchlistQuery($limit: Int!, $interest: InterestSearchConstraint, $titleType: TitleTypeSearchConstraint, $list: ListSearchConstraint, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $limit, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { interestConstraint: $interest titleTypeConstraint: $titleType listConstraint: $list } ) { edges { node { title { __typename id ...TitlePosterShoveler } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "InterestMostPopularTitlesQuery": "query InterestMostPopularTitlesQuery($limit: Int!, $interest: InterestSearchConstraint, $titleType: TitleTypeSearchConstraint, $userRatings: UserRatingsSearchConstraint, $sort: AdvancedTitleSearchSort!, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $limit, sort: $sort, constraints: { interestConstraint: $interest titleTypeConstraint: $titleType userRatingsConstraint: $userRatings } ) { edges { node { title { __typename id titleType { id text } ...TitlePosterShoveler } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "InterestNewsQuery": "query InterestNewsQuery($inconst: ID!, $newsFirst: Int!, $newsTitleTypes: [String!]!) { advancedTitleSearch(first: $newsFirst, constraints: { interestConstraint: { allInterestIds: [$inconst] }  titleTypeConstraint: { anyTitleTypeIds: $newsTitleTypes }  } , sort: { sortBy: POPULARITY sortOrder: ASC } ) { edges { node { title { id titleText { text } news(first: 3) { edges { __typename ...NewsItem } } } } } } }  fragment NewsItem on NewsEdge { node { id articleTitle { plainText } date image { caption { plainText } url height width } source { homepage { label } trustedSource } text { plainText } } }", "InterestQuery": "query InterestQuery($id: ID!) { interest(id: $id) { __typename ...Interest } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }", "InterestSpotlightByVideoIdsQuery": 'query InterestSpotlightByVideoIdsQuery($videoIds: [ID!]!, $includeUserRating: Boolean = true ) { videos(ids: $videoIds) { __typename id ...VideoBaseFragment primaryTitle { __typename id ...TitlePosterShoveler ...LocalizedWideReleaseDateMinimalFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }', "InterestSpotlightReviewsByVideoIdsQuery": "query InterestSpotlightReviewsByVideoIdsQuery($videoIds: [ID!]!, $reviewCount: Int!) { videos(ids: $videoIds) { primaryTitle { id featuredReviews(first: $reviewCount) { edges { node { __typename ...ReviewFragment } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ReviewHelpfulness on ReviewHelpfulness { upVotes downVotes score }  fragment ReviewFragment on Review { id title { __typename id ...TitleTextDataFragment } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } authorRating helpfulness { __typename ...ReviewHelpfulness } summary { originalText } text { originalText { expandedMarkdown plainText } } language submissionDate spoiler }", "InterestTitleFromFavoritePeopleQuery": 'query InterestTitleFromFavoritePeopleQuery($limit: Int!, $castSearchLimit: Int!, $interestConstraint: InterestSearchConstraint, $creditedNames: CreditedNameConstraint, $myRatingConstraint: MyRatingSearchConstraint, $titleTypeConstrant: TitleTypeSearchConstraint) { advancedTitleSearch(first: $limit, constraints: { interestConstraint: $interestConstraint myRatingConstraint: $myRatingConstraint creditedNameConstraint: $creditedNames titleTypeConstraint: $titleTypeConstrant } ) { edges { node { title { id principalCreditsV2(filter: { mode: "DEFAULT" } ) { credits(limit: $castSearchLimit) { name { __typename ...NameBase } } } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "InterestTitlesQuery": "query InterestTitlesQuery($limit: Int!, $after: String, $sort: AdvancedTitleSearchSort, $titleType: TitleTypeSearchConstraint, $interest: InterestSearchConstraint) { advancedTitleSearch(first: $limit, after: $after, sort: $sort, constraints: { titleTypeConstraint: $titleType interestConstraint: $interest } ) { edges { node { title { id } } } total pageInfo { __typename ...PageInfo } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "InterestTrendingTrailersQuery": 'query InterestTrendingTrailersQuery($limit: Int!, $interest: InterestSearchConstraint, $releaseDate: ReleaseDateSearchConstraint, $titleType: TitleTypeSearchConstraint) { advancedTitleSearch(first: $limit, constraints: { interestConstraint: $interest releaseDateConstraint: $releaseDate titleTypeConstraint: $titleType } ) { edges { node { title { __typename id ...LocalizedWideReleaseDateMinimalFragment latestTrailer { __typename ...VideoBaseFragment } } } } } }  fragment LocalizedWideReleaseDateMinimalFragment on Title { releaseDate { month day year } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "ListFieldAttributeMetadataQuery": "query ListFieldAttributeMetadataQuery { listFieldAttributeMetadata { listDescription { maxCharacters } listItemDescription { maxCharacters } listName { maxCharacters } } }", "ListTypeQuery": "query ListTypeQuery($listId: ID!) { list(id: $listId) { listType { id } } }", "MainSearchQuery": 'query MainSearchQuery($first: Int!, $after: String, $options: MainSearchOptions!, $knownForLimit: Int!, $creditedRoleLimit: Int! = 3 ) { mainSearch(first: $first, after: $after, options: $options) { edges { node { entity { __typename ... on Title { __typename ...TitleBase episodes { episodes(first: 0) { total } } series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 3) { name { __typename ...NameBase } } } } ... on Name { __typename ...NameBase ...NameKnownForV2Fragment } ... on Interest { __typename ...Interest } ... on Company { __typename ...CompanyBase } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment ContactDetails on ContactDetails { emailAddress faxNumber { value } phoneNumbers { value } website { label url } }  fragment CompanyContactDetails on CompanyContactDetails { __typename ...ContactDetails physicalAddress { text } }  fragment CompanyBranch on CompanyBranch { id name { value } directContact { __typename ...CompanyContactDetails } }  fragment CompanyBase on Company { id companyText { text } companyTypes { id text } branches(first: 1) { edges { node { __typename ...CompanyBranch } } } primaryImage { __typename ...ImageBase } }', "MoviesAndTvShowsCountQuery": "query MoviesAndTvShowsCountQuery($after: String, $interest: InterestSearchConstraint, $movieTypes: TitleTypeSearchConstraint, $tvShowTypes: TitleTypeSearchConstraint) { moviesCount: advancedTitleSearch(first: 0, after: $after, constraints: { interestConstraint: $interest titleTypeConstraint: $movieTypes } ) { total } tvShowsCount: advancedTitleSearch(first: 0, after: $after, constraints: { interestConstraint: $interest titleTypeConstraint: $tvShowTypes } ) { total } }", "NameAkasQuery": "query NameAkasQuery($nconst: ID!, $limit: Int!, $after: ID!) { name(id: $nconst) { id akas(first: $limit, after: $after) { edges { node { text } } total pageInfo { __typename ...PageInfo } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameAutoStartHeroVideoIdsQuery": 'query NameAutoStartHeroVideoIdsQuery($nconst: ID!, $firstPrimary: Int!, $firstSecondary: Int!) { name(id: $nconst) { id primaryVideos(first: $firstPrimary) { __typename ...VideoIdEdge } videos(first: $firstSecondary) { __typename ...VideoIdEdge } } trendingTitles(limit: $firstSecondary, paginationToken: "") { __typename ...TrendingTitleTrailerId } }  fragment VideoIdEdge on VideoConnection { edges { node { id } } }  fragment TrendingTitleTrailerId on PaginatedTitles { titles { latestTrailer { id } } }', "NameAwardsQuery": "query NameAwardsQuery($nConst: ID!, $limit: Int!, $after: ID!) { name(id: $nConst) { id awardNominations(first: $limit, after: $after) { total edges { node { __typename ...AwardNominationFragment } } pageInfo { __typename ...PageInfo } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment AwardName on AwardName { __typename name { __typename ...NameBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardCompany on AwardCompany { __typename company { companyText { text } } note { plainText } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment AwardTitle on AwardTitle { __typename title { __typename ...TitleBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardNominationFragment on AwardNomination { id isWinner winningRank category { text } notes { plainText } award { id eventEdition { id year instanceWithinYear event { id text } } awardName: text } awardedEntities { __typename ... on AwardedNames { awardNames { __typename ...AwardName } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardTitles { __typename ...AwardTitle } } ... on AwardedTitles { awardTitles { __typename ...AwardTitle } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardNames { __typename ...AwardName } } } forEpisodes { __typename ...TitleBase } forSongTitles }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameAwardsSummaryQuery": "query NameAwardsSummaryQuery($nconst: ID!) { name(id: $nconst) { prestigiousAwardSummary { __typename ...PrestigiousAwardSummaryFragment } totalWins: awardNominations(first: 1, filter: { wins: WINS_ONLY } ) { total } totalNominations: awardNominations(first: 1, filter: { wins: EXCLUDE_WINS } ) { total } } }  fragment PrestigiousAwardSummaryFragment on PrestigiousAwardSummary { awardNomination { award { eventEdition { event { id } } text } } wins nominations }", "NameBaseQuery": "query NameBaseQuery($nconst: ID!) { name(id: $nconst) { __typename ...NameBase } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }", "NameBioQuery": "query NameBioQuery($id: ID!, $showOriginalTitleText: Boolean!) { name(id: $id) { __typename ...NameBase bio { id text { plainText(showOriginalTitleText: $showOriginalTitleText) } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }", "NameChartRankingsQuery": "query NameChartRankingsQuery($limit: Int!, $input: NameChartRankingsInput!) { nameChartRankings(first: $limit, input: $input) { edges { node { rank item { id } } } } }", "NameDidYouKnowSummaryQuery": "query NameDidYouKnowSummaryQuery($nconst: ID!) { name(id: $nconst) { id nameText { text } trivia(first: 1) { __typename ...NameTriviaFragment } quotes(first: 1) { edges { node { id text { plainText } } } } trademarks(first: 1) { edges { node { text { plainText } } } } nickNames { text } titleSalaries(first: 0) { total } } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment NameTriviaFragment on NameTriviaConnection { edges { node { id text { plainText expandedMarkdown } interestScore { __typename ...InterestScore } } position } }", "NameFilmographyAllGroupingListQuery": "query NameFilmographyAllGroupingListQuery($nconst: ID!, $first: Int!, $after: String) { name(id: $nconst) { creditGroupings(first: $first, after: $after) { edges { node { grouping { __typename ...CreditGroupingFragment } } } pageInfo { __typename ...PageInfo } total } } }  fragment CreditGroupingFragment on CreditGrouping { id groupingId text }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameFilmographyCreditForGroupingQuery": "query NameFilmographyCreditForGroupingQuery($nConst: ID!, $grouping: ID!, $creditedRoleLimit: Int!, $first: Int!, $titleFilters: TitleLevelCreditsFilterSet, $after: ID) { name(id: $nConst) { __typename creditsV2(first: $first, after: $after, filter: { creditLevelFilter: { groupings: [$grouping] }  titleLevelFilter: $titleFilters } ) { total pageInfo { __typename ...PageInfo } edges { node { __typename ...NameCreditV2Fragment } } } ...NameBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }", "NameFilmographyFromGroupingQuery": "query NameFilmographyFromGroupingQuery($id: ID!, $creditGroupingLimit: Int!, $creditLimit: Int!, $creditedRoleLimit: Int!, $creditFilters: NameCreditsV2Filter) { name(id: $id) { creditGroupings(first: $creditGroupingLimit, filter: $creditFilters) { total edges { node { grouping { __typename ...CreditGroupingFragment } credits(first: $creditLimit) { total edges { node { __typename ...NameCreditV2Fragment } } } } } } } }  fragment CreditGroupingFragment on CreditGrouping { id groupingId text }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }", "NameHeroVideosAndImagesQuery": 'query NameHeroVideosAndImagesQuery($nConst: ID!) { name(id: $nConst) { __typename ...NameBase primaryVideos(first: 2) { edges { node { __typename ...VideoBaseFragment } } } images(first: 10) { edges { node { __typename ...ImageBase } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "NameImagesJumpToQuery": "query NameImagesJumpToQuery($id: ID!, $first: Int, $after: ID, $last: Int, $before: ID, $jumpTo: ID) { name(id: $id) { id images(first: $first, after: $after, last: $last, before: $before, jumpTo: $jumpTo) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "NameImagesQuery": "query NameImagesQuery($id: ID!, $limit: Int!, $after: ID, $filter: NameImagesFilter) { name(id: $id) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "NameKnownForQuery": "query NameKnownForQuery($nConst: ID!, $knownForLimit: Int!, $creditedRoleLimit: Int! = 3 , $isRedux: Boolean! = false ) { name(id: $nConst) { __typename ...NameKnownForV1V2Fragment } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCharacterFragment on Character { name }  fragment NameKnownForFragment on NameKnownForConnection { edges { node { title { __typename ...TitleBase ratingsSummary { aggregateRating } } credit { __typename category { id text } ... on Cast { characters { __typename ...TitleCharacterFragment } } } } } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment NameKnownForV1V2Fragment on Name { __typename knownFor(first: $knownForLimit) @include(if: $isRedux) { __typename ...NameKnownForFragment } ...NameKnownForV2Fragment }", "NameNicknamesQuery": "query NameNicknamesQuery($nconst: ID!) { name(id: $nconst) { nickNames { text } } }", "NameOtherWorksQuery": "query NameOtherWorksQuery($id: ID!, $first: Int!, $after: ID) { name(id: $id) { otherWorks(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { text { expandedMarkdown } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameOverviewQuery": 'query NameOverviewQuery($nConst: ID!, $limit: Int!, $professionsLimit: Int! = 3 , $knownForLimit: Int! = 1 , $creditedRoleLimit: Int! = 3 , $isRedux: Boolean! = false ) { name(id: $nConst) { __typename ...NameBase ...NameKnownForV1V2Fragment professions(limit: $professionsLimit) { __typename ...NameProfessionFragment } primaryProfessions @include(if: $isRedux) { __typename ...Profession } height { measurement { value unit } displayableProperty { value { plainText } } } bio { id text { plainText } } akas(first: 1) { total edges { node { text } } } birthDate { __typename ...DisplayableDate } birthLocation { __typename ...DisplayableLocation } birthName { text } children: relations(first: 1, filter: { relationshipTypes: [CHILDREN] } ) { edges { node { __typename ...NameRelationFragment } } } deathStatus deathDate { __typename ...DisplayableDate } deathLocation { __typename ...DisplayableLocation } deathCause { __typename text ...HasDisplayablePropertyPlainText } spouses { __typename ...Spouse } officialLinks: externalLinks(first: $limit, filter: { categories: ["official"] } ) { edges { node { __typename ...OfficialLinkFragment } } } parents: relations(first: 1, filter: { relationshipTypes: [PARENTS] } ) { edges { node { __typename ...NameRelationFragment } } } relatives: relations(first: 1, filter: { relationshipTypes: [OTHERS] } ) { edges { node { __typename ...NameRelationFragment } } } otherWorks(first: 1) { edges { node { text { plainText } } } } publicityListings(first: 0) { total } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCharacterFragment on Character { name }  fragment NameKnownForFragment on NameKnownForConnection { edges { node { title { __typename ...TitleBase ratingsSummary { aggregateRating } } credit { __typename category { id text } ... on Cast { characters { __typename ...TitleCharacterFragment } } } } } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment NameKnownForV1V2Fragment on Name { __typename knownFor(first: $knownForLimit) @include(if: $isRedux) { __typename ...NameKnownForFragment } ...NameKnownForV2Fragment }  fragment NameProfessionFragment on NameProfession { id profession { id text } }  fragment Profession on PrimaryProfession { category { id text } profession { id text } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment DisplayableDate on DisplayableDate { __typename date dateComponents { year partialYear month day isBCE isApproximate } ...HasDisplayablePropertyPlainText }  fragment DisplayableLocation on DisplayableLocation { __typename text ...HasDisplayablePropertyPlainText }  fragment NameRelationFragment on NameRelation { relationName { nameText name { __typename ...NameBase } } relationshipType { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment DisplayableDateMinimal on DisplayableDate { displayableProperty { __typename ...DisplayablePlainText } }  fragment Spouse on NameSpouse { spouse { asMarkdown { plainText } name { __typename ...NameBase } } attributes { __typename ...LocalizedDisplayableConcept } current timeRange { fromDate { __typename ...DisplayableDateMinimal } toDate { __typename ...DisplayableDateMinimal } displayableProperty { __typename ...DisplayablePlainText } } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment OfficialLinkFragment on ExternalLink { url label externalLinkRegion { __typename ...DisplayableCountry } }', "NamePrimaryProfessionQuery": "query NamePrimaryProfessionQuery($nConst: ID!) { name(id: $nConst) { primaryProfessions { __typename ...Profession } } }  fragment Profession on PrimaryProfession { category { id text } profession { id text } }", "NamePublicityListingsQuery": "query NamePublicityListingsQuery($id: ID!, $first: Int!, $after: ID) { name(id: $id) { publicityListings(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { __typename category { id } ... on NamePrintBiography { title { text } displayableProperty { value { expandedMarkdown } } } ... on NameFilmBiography { displayableProperty { value { expandedMarkdown } } } ... on NamePortrayal { displayableProperty { value { expandedMarkdown } } } ... on PublicityInterview { publication region { id } reference displayableProperty { value { expandedMarkdown } } } ... on PublicityArticle { publication region { id } reference displayableProperty { value { expandedMarkdown } } } ... on PublicityPictorial { publication region { id } reference displayableProperty { value { expandedMarkdown } } } ... on PublicityMagazineCover { publication region { id } reference displayableProperty { value { expandedMarkdown } } } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameQuickLinksQuery": 'query NameQuickLinksQuery($id: ID!) { name(id: $id) { id nameText { text } trivia(first: 0) { total } spouses { current } totalWins: awardNominations(first: 0, filter: { wins: WINS_ONLY } ) { total } videos(first: 0) { total } images(first: 0) { total } quotes(first: 0) { total } filmographyPACE: creditsV2(first: 0, aggregateBy: { aggregationType: "TITLE_AND_GROUPING" } ) { total } news(first: 0) { total } } }', "NameQuotesQuery": "query NameQuotesQuery($nconst: ID!, $limit: Int!, $after: ID!) { name(id: $nconst) { id quotes(first: $limit, after: $after) { edges { node { id text { plainText } } } total pageInfo { __typename ...PageInfo } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameRecommendedFilmographyQuery": 'query NameRecommendedFilmographyQuery($nConst: ID!, $creditsLimit: Int!, $knownForLimit: Int!) { name(id: $nConst) { __typename ...NameBase knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { credits { title { id } } } credits(first: $creditsLimit, filter: { excludeCategories: ["self","thanks"] } ) { edges { node { title { id } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "NameRelatedNewsQuery": "query NameRelatedNewsQuery($nconst: ID!, $limit: Int!, $after: String!) { name(id: $nconst) { id nameText { text } news(first: $limit, after: $after) { __typename ...NewsConnectionFragment } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }  fragment NewsPageInfo on NewsPageInfo { hasNextPage endCursor }  fragment NewsConnectionFragment on NewsConnection { edges { node { __typename ...NewsFragment similarNewsItems { __typename ...NewsFragment } } } pageInfo { __typename ...NewsPageInfo } }", "NameRelationsQuery": "query NameRelationsQuery($id: ID!, $first: Int!, $relationshipTypes: RelationshipTypeFilter!, $after: ID) { name(id: $id) { __typename ...NameBase relations(first: $first, after: $after, filter: { relationshipTypes: [$relationshipTypes] } ) { pageInfo { __typename ...PageInfo } edges { node { __typename ...NameRelationFragment } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment NameRelationFragment on NameRelation { relationName { nameText name { __typename ...NameBase } } relationshipType { id text } }", "NameSalariesQuery": "query NameSalariesQuery($nconst: ID!, $first: Int!, $after: ID) { name(id: $nconst) { titleSalaries(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { __typename ...NameTitleSalaryFragment } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment NameTitleSalaryFragment on Salary { displayableProperty { key { expandedMarkdown } value { plainText } } }", "NameSelfVerifiedQuery": "query NameSelfVerifiedQuery($nConst: ID!) { name(id: $nConst) { id demographicData(filter: { selfVerified: true } ) { type { text value } value { text } selfVerified { isSelfVerified } } } }", "NameSpousesQuery": "query NameSpousesQuery($id: ID!) { name(id: $id) { __typename ...NameBase spouses { __typename ...Spouse } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment DisplayableDateMinimal on DisplayableDate { displayableProperty { __typename ...DisplayablePlainText } }  fragment Spouse on NameSpouse { spouse { asMarkdown { plainText } name { __typename ...NameBase } } attributes { __typename ...LocalizedDisplayableConcept } current timeRange { fromDate { __typename ...DisplayableDateMinimal } toDate { __typename ...DisplayableDateMinimal } displayableProperty { __typename ...DisplayablePlainText } } }", "NameTrademarksQuery": "query NameTrademarksQuery($id: ID!, $first: Int!, $after: ID) { name(id: $id) { trademarks(first: $first, after: $after) { pageInfo { __typename ...PageInfo } edges { node { text { expandedMarkdown } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "NameTriviaQuery": "query NameTriviaQuery($id: ID!, $limit: Int!, $after: ID!) { name(id: $id) { id trivia(first: $limit, after: $after) { __typename pageInfo { __typename ...PageInfo } ...NameTriviaFragment total } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment NameTriviaFragment on NameTriviaConnection { edges { node { id text { plainText expandedMarkdown } interestScore { __typename ...InterestScore } } position } }", "NameVerifiedAffiliationsQuery": 'query NameVerifiedAffiliationsQuery($id: ID!) { name(id: $id) { selfVerifiedData { guildAffiliations(first: 5, filter: { includeDataVerificationTypes: [THIRD_PARTY_VERIFIED] } ) { edges { node { company { images(first: 1, filter: { types: ["logo"] } ) { edges { node { __typename ...ImageBase } } } } } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }', "NameVideoPlaylistQuery": 'query NameVideoPlaylistQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { name(id: $id) { id videos(first: $first, after: $after, sort: $sort) { edges { node { __typename ...VideoBaseFragment } } pageInfo { __typename ...PageInfo } } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "NameVideosQuery": 'query NameVideosQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { name(id: $id) { id videos(first: $first, after: $after, sort: $sort) { __typename ...VideoConnectionFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment VideoConnectionFragment on VideoConnection { edges { node { __typename ...VideoBaseFragment } } total pageInfo { __typename ...PageInfo } }', "NamesMetadataQuery": "query NamesMetadataQuery($ids: [ID!]!, $knownForLimit: Int!, $creditedRoleLimit: Int! = 3 ) { names(ids: $ids) { __typename ...NameBase birthDate { __typename ...DisplayableDate } deathStatus deathDate { __typename ...DisplayableDate } ...NameKnownForV2Fragment meterRank { __typename ...MeterRankingFragment } height { measurement { value unit } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment DisplayableDate on DisplayableDate { __typename date dateComponents { year partialYear month day isBCE isApproximate } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "NearbyTheatersQuery": "query NearbyTheatersQuery($filter: NearbyCinemasFilter!, $location: ShowtimesLocation!, $limit: Int!) { nearbyCinemas(first: $limit, filter: $filter) { edges { node { __typename ...ShowtimesCinema } } } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }", "NewsArticleQuery": "query NewsArticleQuery($niconst: ID!) { newsArticle(id: $niconst) { __typename ...NewsFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }", "NewsByCategoryQuery": "query NewsByCategoryQuery($category: NewsCategory!, $first: Int!, $after: String) { news(category: $category, first: $first, after: $after) { __typename ...NewsConnectionFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }  fragment NewsPageInfo on NewsPageInfo { hasNextPage endCursor }  fragment NewsConnectionFragment on NewsConnection { edges { node { __typename ...NewsFragment similarNewsItems { __typename ...NewsFragment } } } pageInfo { __typename ...NewsPageInfo } }", "OtherProfileAllLinksTotalCountsQuery": "query OtherProfileAllLinksTotalCountsQuery($urConst: ID!) { userRatings(userId: $urConst, first: 1) { total } watchlist: predefinedList(classType: WATCH_LIST, userId: $urConst) { id visibility { id } titleListItemSearch(first: 0) { total } } watchHistory: advancedTitleSearch(first: 0, constraints: { singleUserWatchedConstraint: { filterType: INCLUDE userId: $urConst }  } ) { total } lists: userListSearch(filter: { anyClassTypes: [LIST] } , listOwnerUserId: $urConst, first: 0) { total } userReviews(input: { userId: $urConst } , first: 0) { total } userBadges(input: { userId: $urConst } , first: 0) { total } favoritePeople: predefinedList(classType: FAVORITE_ACTORS, userId: $urConst) { id visibility { id } nameListItemSearch(first: 0) { total } } checkins: predefinedList(classType: CHECK_INS, userId: $urConst) { id visibility { id } titleListItemSearch(first: 0) { total } } userVotedPolls(first: 0, userId: $urConst) { total } }", "OtherProfileCheckinsQuery": "query OtherProfileCheckinsQuery($urConst: ID!, $first: Int!, $after: String, $titleTypeIds: [String!], $genreIds: [String!], $titleText: String) { predefinedList(classType: CHECK_INS, userId: $urConst) { visibility { id } titleListItemSearch(first: $first, after: $after, sort: { by: DATE_ADDED order: DESC } , filter: { titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  titleTextConstraint: { searchTerm: $titleText useFuzzySearch: true includeAkas: true }  } ) { total pageInfo { __typename ...PageInfo } edges { node { itemId absolutePosition createdDate description { originalText { expandedMarkdown } } } title { id } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileFavoritePeopleQuery": "query OtherProfileFavoritePeopleQuery($urConst: ID!, $limit: Int!, $knownForLimit: Int! = 1 , $creditedRoleLimit: Int! = 3 ) { predefinedList(classType: FAVORITE_ACTORS, userId: $urConst) { nameListItemSearch(first: $limit, sort: { by: DATE_ADDED order: DESC } ) { total edges { name { __typename ...NameBase ...NameKnownForV2Fragment } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }", "OtherProfileFavoritePeopleSearchQuery": "query OtherProfileFavoritePeopleSearchQuery($urConst: ID!, $first: Int!, $after: String, $filter: AdvancedNameSearchConstraints, $sortBy: NameListSearchSortBy!, $sortOrder: SortOrder!) { predefinedList(classType: FAVORITE_ACTORS, userId: $urConst) { nameListItemSearch(first: $first, after: $after, sort: { by: $sortBy order: $sortOrder } , filter: $filter) { total pageInfo { __typename ...PageInfo } edges { name { id } node { absolutePosition createdDate } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileRatedTitlesQuery": "query OtherProfileRatedTitlesQuery($urConst: ID!, $first: Int!, $after: String, $titleTypeIds: [String!], $genreIds: [String!], $interestIds: [ID!], $ratingMin: Int, $ratingMax: Int, $releaseStart: Date, $releaseEnd: Date, $titleText: String) { advancedTitleSearch(first: $first, after: $after, sort: { sortBy: SINGLE_USER_RATING_DATE sortOrder: DESC } , constraints: { singleUserRatingConstraint: { filterType: INCLUDE userId: $urConst ratingRange: { min: $ratingMin max: $ratingMax }  }  interestConstraint: { anyInterestIds: $interestIds }  releaseDateConstraint: { releaseDateRange: { start: $releaseStart end: $releaseEnd }  }  titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  titleTextConstraint: { searchTerm: $titleText useFuzzySearch: true includeAkas: true }  } ) { total pageInfo { __typename ...PageInfo } edges { node { title { id userRating(userId: $urConst) { value } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileRatingsQuery": "query OtherProfileRatingsQuery($urConst: ID!, $first: Int!, $after: String, $ratingMin: Int, $ratingMax: Int, $titleTypeIds: [String!], $genreIds: [String!], $titleText: String, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $first, after: $after, sort: { sortBy: SINGLE_USER_RATING_DATE sortOrder: DESC } , constraints: { singleUserRatingConstraint: { filterType: INCLUDE userId: $urConst ratingRange: { min: $ratingMin max: $ratingMax }  }  titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  titleTextConstraint: { searchTerm: $titleText useFuzzySearch: true includeAkas: true }  } ) { total pageInfo { __typename ...PageInfo } edges { node { title { __typename id ownerRating: userRating(userId: $urConst) { value } ...TitlePosterShoveler } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "OtherProfileUserIdQuery": "query OtherProfileUserIdQuery($pConst: ID!) { userProfile(input: { profileId: $pConst } ) { userId profileId } }", "OtherProfileUserListsIndexQuery": "query OtherProfileUserListsIndexQuery($uConst: ID!, $first: Int!, $after: ID) { userListSearch(filter: { anyClassTypes: [LIST] } , listOwnerUserId: $uConst, first: $first, after: $after) { total edges { node { __typename ...UserListBaseFragment primaryImage { image { __typename ...ImageBase } } } } pageInfo { __typename ...PageInfo } } }  fragment UserListBaseFragment on List { id description { originalText { expandedMarkdown } } name { originalText } total: items(first: 0) { total } visibility { id } listType { id } lastModifiedDate }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileUserListsQuery": "query OtherProfileUserListsQuery($urConst: ID!, $first: Int!) { userListSearch(filter: { anyClassTypes: [LIST] } , listOwnerUserId: $urConst, first: $first) { total edges { node { __typename ...UserListBaseFragment ...ListPreviewCardFragment } } } }  fragment UserListBaseFragment on List { id description { originalText { expandedMarkdown } } name { originalText } total: items(first: 0) { total } visibility { id } listType { id } lastModifiedDate }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment ListPreviewCardFragment on List { items(first: 3) { total edges { node { listItem { __typename ... on Title { primaryImage { __typename ...ImageBase } } ... on Name { primaryImage { __typename ...ImageBase } } ... on Image { __typename ...ImageBase } ... on Video { thumbnail { __typename ...ThumbnailBase } } } } } } }", "OtherProfileUserNameListQuery": "query OtherProfileUserNameListQuery($listId: ID!, $first: Int!, $after: String, $filter: AdvancedNameSearchConstraints, $sortBy: NameListSearchSortBy!, $sortOrder: SortOrder!) { list(id: $listId) { __typename ...ListInfoFragment nameListItemSearch(first: $first, after: $after, sort: { by: $sortBy order: $sortOrder } , filter: $filter) { total pageInfo { __typename ...PageInfo } edges { name { id } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ListInfoFragment on List { id visibility { id } listType { id } name { originalText } description { originalText { expandedMarkdown } } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileUserTitleListQuery": "query OtherProfileUserTitleListQuery($listId: ID!, $first: Int!, $after: String, $sortBy: TitleListSearchSortBy!, $sortOrder: SortOrder!, $titleTypeIds: [String!], $genreIds: [String!], $titleText: String) { list(id: $listId) { __typename ...ListInfoFragment titleListItemSearch(first: $first, after: $after, sort: { by: $sortBy order: $sortOrder } , filter: { titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  titleTextConstraint: { searchTerm: $titleText useFuzzySearch: true includeAkas: true }  } ) { total pageInfo { __typename ...PageInfo } edges { node { description { originalText { expandedMarkdown } } } title { id } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ListInfoFragment on List { id visibility { id } listType { id } name { originalText } description { originalText { expandedMarkdown } } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "OtherProfileWatchedTitlesQuery": "query OtherProfileWatchedTitlesQuery($urConst: ID!, $first: Int!, $after: String, $titleTypeIds: [String!], $genreIds: [String!], $titleText: String, $includeUserRating: Boolean = false ) { advancedTitleSearch(first: $first, after: $after, sort: { sortBy: SINGLE_USER_WATCHED_DATE sortOrder: DESC } , constraints: { singleUserWatchedConstraint: { filterType: INCLUDE userId: $urConst }  titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  titleTextConstraint: { searchTerm: $titleText useFuzzySearch: true includeAkas: true }  } ) { total pageInfo { __typename ...PageInfo } edges { node { title { __typename id ...TitlePosterShoveler } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "OtherProfileWatchlistSearchQuery": "query OtherProfileWatchlistSearchQuery($urConst: ID!, $first: Int!, $after: String, $titleTypeIds: [String!], $genreIds: [String!], $sortBy: TitleListSearchSortBy!, $sortOrder: SortOrder!, $includeUserRating: Boolean = false ) { predefinedList(classType: WATCH_LIST, userId: $urConst) { titleListItemSearch(first: $first, after: $after, sort: { by: $sortBy order: $sortOrder } , filter: { titleTypeConstraint: { anyTitleTypeIds: $titleTypeIds }  genreConstraint: { allGenreIds: $genreIds }  } ) { total pageInfo { __typename ...PageInfo } edges { title { __typename id ...TitlePosterShoveler } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "PopularInterestsQuery": "query PopularInterestsQuery($after: String, $first: Int!) { popularInterests(after: $after, first: $first) { edges { node { __typename ...Interest } } pageInfo { __typename ...PageInfo } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "PopularTitlesQuery": 'query PopularTitlesQuery($first: Int!, $movieCursor: String = "" , $tvCursor: String = "" ) { movies: topMeterTitles(first: $first, filter: { topMeterTitlesType: MOVIE } , after: $movieCursor) { __typename ...PopularTitle pageInfo { __typename ...PageInfo } } tv: topMeterTitles(first: $first, filter: { topMeterTitlesType: TV } , after: $tvCursor) { __typename ...PopularTitle pageInfo { __typename ...PageInfo } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment PopularTitleSupportFields on Title { id metacritic { metascore { score } } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits { name { __typename ...NameBase } } } certificate { id ratingsBody { id text } ratingReason rating } plot { id plotText { plainText } } titleGenres { __typename ...TitleGenres } ratingsSummary { aggregateRating } canRate { isRatable } }  fragment PopularTitle on TitleSearchConnection { edges { node { __typename ...TitleBase ...PopularTitleSupportFields } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "PopularTitlesSupportInfoQuery": 'query PopularTitlesSupportInfoQuery($ids: [ID!]!) { titles(ids: $ids) { __typename ...PopularTitleSupportFields } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment PopularTitleSupportFields on Title { id metacritic { metascore { score } } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits { name { __typename ...NameBase } } } certificate { id ratingsBody { id text } ratingReason rating } plot { id plotText { plainText } } titleGenres { __typename ...TitleGenres } ratingsSummary { aggregateRating } canRate { isRatable } }', "PrivacyDirectivesQuery": "query PrivacyDirectivesQuery { privacyDirectives { directives { __typename ...PrivacyDirectives } } }  fragment PrivacyDirectives on PrivacyDirectives { directivesCookie expirationDate vendors { id allow } avlTcfString crossUseString gvlTcfString purposes { id allow } ageSignal }", "PrivacyPromptQuery": "query PrivacyPromptQuery { privacyPrompt(input: { type: CONSENT_PRIMARY } ) { expirationDate privacyPrompt { id customizeUrl promptMarkdown { value { expandedMarkdown } } acceptButtonLabel { text } rejectButtonLabel { text } customizeButtonLabel { text } showPromptOnPageLoad } } privacyDirectives { directives { __typename ...PrivacyDirectives } } }  fragment PrivacyDirectives on PrivacyDirectives { directivesCookie expirationDate vendors { id allow } avlTcfString crossUseString gvlTcfString purposes { id allow } ageSignal }", "PromotedVideoAdQuery": 'query PromotedVideoAdQuery($creativeId: String, $adParametersApp: AdParametersApp!) { promotedVideoAd(input: { adOverrideCreativeId: $creativeId adParametersApp: $adParametersApp } ) { __typename ...PromotedVideoAdFragment } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PromotedVideoAdFragment on PromotedVideoAd { id adFeedbackUrl thirdPartyTrackers { impressionTrackers titlePosterClickTrackers videoStartTrackers videoFirstQuartileTrackers videoMidpointTrackers videoThirdQuartileTrackers videoCompleteTrackers } video { __typename ...VideoBaseFragment } }', "RatingsInsightsQuery": "query RatingsInsightsQuery($inputs: [UserRatingsAggregateInput!]!, $profileId: ID, $userId: ID, $requireCheckIfRatingsIsAvailable: Boolean! = false ) { userProfile(input: { profileId: $profileId } ) { ratingsAggregation(inputs: $inputs) { __typename ...RatingInsightsBucket } } userRatings(userId: $userId, first: 1) @include(if: $requireCheckIfRatingsIsAvailable) { total } }  fragment RatingInsightsBucket on UserRatingsAggregation { bucketCount buckets { text { text } destinationLink { url metadata { id } } count averageRating } }", "RecentVideosQuery": 'query RecentVideosQuery($first: Int!, $queryFilter: RecentVideosQueryFilter) { recentVideos(limit: $first, queryFilter: $queryFilter) { videos { __typename ...TrailerVideoBaseFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment TrailerVideoBaseFragment on Video { __typename ...VideoBaseFragment primaryTitle { titleGenres { genres { genre { genreId } } } } }', "RelatedUserListsQuery": "query RelatedUserListsQuery($itemId: String!, $first: Int!) { topListsForItem(itemId: $itemId, first: $first, topListType: ALL) { edges { node { __typename ...ListInfoFragment ...ListPreviewCardFragment } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ListInfoFragment on List { id visibility { id } listType { id } name { originalText } description { originalText { expandedMarkdown } } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment ListPreviewCardFragment on List { items(first: 3) { total edges { node { listItem { __typename ... on Title { primaryImage { __typename ...ImageBase } } ... on Name { primaryImage { __typename ...ImageBase } } ... on Image { __typename ...ImageBase } ... on Video { thumbnail { __typename ...ThumbnailBase } } } } } } }", "RunwayGalleryImagesJumpToQuery": "query RunwayGalleryImagesJumpToQuery($id: ID!, $first: Int, $after: ID, $last: Int, $before: ID, $jumpTo: ID) { imageGallery(id: $id) { galleryText images(first: $first, after: $after, last: $last, before: $before, jumpTo: $jumpTo) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "RunwayGalleryImagesQuery": "query RunwayGalleryImagesQuery($id: ID!, $limit: Int!, $after: ID, $filter: ImagesFilter) { imageGallery(id: $id) { galleryText images(first: $limit, after: $after, filter: $filter) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "ShowtimesByTheaterQuery": "query ShowtimesByTheaterQuery($cinemaId: ID!, $startTime: DateTime!, $endTime: DateTime!, $location: ShowtimesLocation!, $first: Int!, $fetchCinema: Boolean!, $isLoggedIn: Boolean!) { cinema(id: $cinemaId) @include(if: $fetchCinema) { __typename ...ShowtimesCinema } advancedTitleSearch(first: $first, sort: { sortBy: POPULARITY sortOrder: ASC } , constraints: { inTheatersConstraint: { dateTimeRange: { start: $startTime end: $endTime }  anyCinemaIds: [$cinemaId] }  } ) { total edges { node { title { __typename ...ShowtimesTitle cinemaShowtimesByScreeningType(first: $first, filter: { dateRange: { startTime: $startTime endTime: $endTime }  anyCinemaIds: [$cinemaId] } ) { edges { node { showtimesByScreeningType { __typename ...ShowtimesByScreeningType } } } } } } } } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment ShowtimesTitle on Title { __typename id ...TitleTextDataFragment runtime { displayableProperty { value { plainText } } } metacritic { metascore { score } } primaryImage { url } ratingsSummary { aggregateRating } certificate { rating } releaseYear { year } userWatchedStatus @include(if: $isLoggedIn) { __typename ...SeenStatusFields } }  fragment ShowtimesByScreeningType on ShowtimesByScreeningType { screeningType { text } showtimes { screeningStart { dateTime text } primaryTicketing { link } } }", "ShowtimesByTitleQuery": "query ShowtimesByTitleQuery($titleId: ID!, $startTime: DateTime!, $endTime: DateTime!, $location: ShowtimesLocation!, $first: Int!, $fetchTitle: Boolean!, $isLoggedIn: Boolean!) { title(id: $titleId) { __typename cinemaShowtimesByScreeningType(first: $first, fallback: NEXT_AVAILABLE_DATE, filter: { dateRange: { startTime: $startTime endTime: $endTime }  location: $location } ) { fallback { fallbackDate } edges { node { id cinema { __typename ...ShowtimesCinema } showtimesByScreeningType { __typename ...ShowtimesByScreeningType } } } } ...ShowtimesTitle @include(if: $fetchTitle) } }  fragment ShowtimesCinema on Cinema { distanceToCinema(location: $location) { distanceInMeters } id name { text } accessibility { audioAccessibility { hasHearingDevices } wheelchairAccessibility { hasWheelchairAccess } } contactDetails { phoneNumber } location { text } }  fragment ShowtimesByScreeningType on ShowtimesByScreeningType { screeningType { text } showtimes { screeningStart { dateTime text } primaryTicketing { link } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment ShowtimesTitle on Title { __typename id ...TitleTextDataFragment runtime { displayableProperty { value { plainText } } } metacritic { metascore { score } } primaryImage { url } ratingsSummary { aggregateRating } certificate { rating } releaseYear { year } userWatchedStatus @include(if: $isLoggedIn) { __typename ...SeenStatusFields } }", "SimilarInterestsQuery": "query SimilarInterestsQuery($id: ID!, $first: Int!, $after: ID) { interest(id: $id) { similarInterests(first: $first, after: $after) { total edges { node { __typename ...Interest } } pageInfo { __typename ...PageInfo } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "SingleImageQuery": "query SingleImageQuery($imageId: ID!) { image(id: $imageId) { __typename ...ImageBase } }  fragment ImageBase on Image { id url height width createdOn { date } }", "StreamingPicksQuery": "query StreamingPicksQuery($limit: Int!, $providerIds: [ID!], $after: ID) { streamingTitles(filter: { providers: $providerIds } ) { titles(first: $limit, after: $after) { edges { node { title { id } } } } } }", "StreamingTitlesProvidersQuery": "query StreamingTitlesProvidersQuery($platformId: PlatformId!) { streamingTitles { provider { __typename ...WatchProviderFragment } } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }", "ThirdPartyAdsEligibilityQuery": "query ThirdPartyAdsEligibilityQuery { appAdsInfo { thirdPartyAdsEligibility } }", "TitleAkasQuery": "query TitleAkasQuery($id: ID!, $limit: Int!, $filter: AkaFilter, $after: ID) { title(id: $id) { __typename ...TitleTextDataFragment akas(first: $limit, filter: $filter, after: $after) { __typename ...TitleAkas } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment DisplayableLanguage on DisplayableLanguage { id text }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAkas on AkaConnection { edges { node { attributes { id text } country { __typename ...DisplayableCountry } language { __typename ...DisplayableLanguage } displayableProperty { __typename ...DisplayablePlainText } } } pageInfo { __typename ...PageInfo } total }", "TitleAlternateVersionsQuery": "query TitleAlternateVersionsQuery($id: ID!, $number: Int!) { title(id: $id) { alternateVersions(first: $number) { __typename ...TitleAlternateVersions } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAlternateVersions on AlternateVersionConnection { edges { node { text { plainText } } } total pageInfo { __typename ...PageInfo } }", "TitleAutoStartHeroVideoIdsQuery": 'query TitleAutoStartHeroVideoIdsQuery($tconst: ID!, $firstPrimary: Int!, $firstSecondary: Int!) { title(id: $tconst) { id primaryVideos(first: $firstPrimary) { __typename ...VideoIdEdge } videoStrip(first: $firstSecondary) { __typename ...VideoIdEdge } } trendingTitles(limit: $firstSecondary, paginationToken: "") { __typename ...TrendingTitleTrailerId } }  fragment VideoIdEdge on VideoConnection { edges { node { id } } }  fragment TrendingTitleTrailerId on PaginatedTitles { titles { latestTrailer { id } } }', "TitleAwardsQuery": "query TitleAwardsQuery($tConst: ID!, $limit: Int!, $after: ID!) { title(id: $tConst) { id awardNominations(first: $limit, after: $after) { total pageInfo { __typename ...PageInfo } edges { node { __typename ...AwardNominationFragment } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment AwardName on AwardName { __typename name { __typename ...NameBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardCompany on AwardCompany { __typename company { companyText { text } } note { plainText } ...HasDisplayablePropertyPlainText }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment AwardTitle on AwardTitle { __typename title { __typename ...TitleBase } note { plainText } ...HasDisplayablePropertyPlainText }  fragment AwardNominationFragment on AwardNomination { id isWinner winningRank category { text } notes { plainText } award { id eventEdition { id year instanceWithinYear event { id text } } awardName: text } awardedEntities { __typename ... on AwardedNames { awardNames { __typename ...AwardName } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardTitles { __typename ...AwardTitle } } ... on AwardedTitles { awardTitles { __typename ...AwardTitle } secondaryAwardCompanies { __typename ...AwardCompany } secondaryAwardNames { __typename ...AwardName } } } forEpisodes { __typename ...TitleBase } forSongTitles }", "TitleAwardsSummaryQuery": "query TitleAwardsSummaryQuery($tconst: ID!) { title(id: $tconst) { titleType { categories { value } } prestigiousAwardSummary { __typename ...PrestigiousAwardSummaryFragment } totalWins: awardNominations(first: 0, filter: { wins: WINS_ONLY } ) { total } totalNominations: awardNominations(first: 0, filter: { wins: EXCLUDE_WINS } ) { total } ratingsSummary { topRanking { rank text { value } } } } }  fragment PrestigiousAwardSummaryFragment on PrestigiousAwardSummary { awardNomination { award { eventEdition { event { id } } text } } wins nominations }", "TitleBaseQuery": "query TitleBaseQuery($id: ID!) { title(id: $id) { __typename ...TitleBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }", "TitleBoxOfficeSummaryQuery": 'query TitleBoxOfficeSummaryQuery($id: ID!) { title(id: $id) { __typename id ...TitleTextDataFragment releaseYear { year } budget: productionBudget { totalBudget: budget { __typename ...boxOfficeGross } } openingWeekendGrosses(first: 10, filter: { boxOfficeAreaCodes: ["XDOM"] } ) { total edges { node { gross { __typename ...totalGross } weekendStartDate } } } domesticGross: lifetimeGross(boxOfficeArea: DOMESTIC) { __typename ...totalGross } worldwideGross: lifetimeGross(boxOfficeArea: WORLDWIDE) { __typename ...totalGross } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment boxOfficeGross on Money { amount currency }  fragment totalGross on BoxOfficeGross { total { __typename ...boxOfficeGross } }', "TitleCastListQuery": "query TitleCastListQuery($tConst: ID!, $limit: Int!, $after: ID) { title(id: $tConst) { creditsV2(first: $limit, after: $after, filter: { creditLevelFilter: { includeTraits: [CAST_TRAIT,SELF_TRAIT] }  } ) { total pageInfo { __typename ...PageInfo } edges { node { __typename ...TitleCreditV2NodeFragment } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment TitleCreditV2NodeFragment on CreditV2 { name { __typename ...NameBase } title { __typename ...TitleBase } episodeCredits(first: 0) { total yearRange { __typename ...YearRangeFragment } } creditedRoles(first: 10) { total edges { node { __typename id attributes(limit: 100) { id text } ...CreditCategoryFragment charactersOrJob: text } } } }", "TitleChartGenreTeaserPostersQuery": "query TitleChartGenreTeaserPostersQuery($titleType: TopMeterTitlesType!, $genre1: String!, $genre2: String!, $genre3: String!) { genre1: topMeterTitles(first: 1, filter: { topMeterTitlesType: $titleType genreId: $genre1 } ) { __typename ...TitleChartGenreTeaserPosterFragment } genre2: topMeterTitles(first: 1, filter: { topMeterTitlesType: $titleType genreId: $genre2 } ) { __typename ...TitleChartGenreTeaserPosterFragment } genre3: topMeterTitles(first: 1, filter: { topMeterTitlesType: $titleType genreId: $genre3 } ) { __typename ...TitleChartGenreTeaserPosterFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleChartGenreTeaserPosterFragment on TitleSearchConnection { edges { node { id primaryImage { __typename ...ImageBase } } } }", "TitleChartRankingsQuery": "query TitleChartRankingsQuery($first: Int!, $input: TitleChartRankingsInput!, $includeUserRating: Boolean = false , $after: ID) { titleChartRankings(first: $first, input: $input, after: $after) { edges { node { item { __typename ...TitleBase ...TitleRatingsFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }", "TitleConnectionCategoriesQuery": "query TitleConnectionCategoriesQuery($id: ID!) { title(id: $id) { id connectionCategories { category { id text } } } }", "TitleConnectionsQuery": "query TitleConnectionsQuery($id: ID!, $first: Int!, $after: ID, $filter: ConnectionsFilter) { title(id: $id) { connections(first: $first, after: $after, filter: $filter) { edges { node { associatedTitle { __typename id ...TitleTextDataFragment } } } pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleCountriesOfOriginQuery": "query TitleCountriesOfOriginQuery($id: ID!, $limit: Int!) { title(id: $id) { countriesOfOrigin { countries(limit: $limit) { __typename ...DisplayableCountryOfOriginPropertyFragment } } } }  fragment DisplayableCountryOfOriginPropertyFragment on CountryOfOrigin { id text }", "TitleCrazyCreditsQuery": "query TitleCrazyCreditsQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase crazyCredits(first: $limit, after: $after) { edges { node { __typename ...TitleCrazyCredit } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleCrazyCredit on CrazyCredit { id interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleCriticReviewsQuery": 'query TitleCriticReviewsQuery($id: ID!, $first: Int!, $after: ID) { title(id: $id) { id externalLinks(first: $first, after: $after, filter: { categories: ["review"] } ) { __typename ...TitleExternalReviewsFragment } } }  fragment DisplayableLanguage on DisplayableLanguage { id text }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleExternalReviewsFragment on ExternalLinkConnection { total edges { node { label url externalLinkLanguages { __typename ...DisplayableLanguage } } } pageInfo { __typename ...PageInfo } }', "TitleCriticsReviewSummaryQuery": 'query TitleCriticsReviewSummaryQuery($id: ID!, $limit: Int) { title(id: $id) { id metacritic { __typename ...TitleMetacriticFragment } externalLinks(first: 4, filter: { categories: ["review"] } ) { __typename ...TitleExternalReviewsFragment } } }  fragment TitleMetacriticFragment on Metacritic { metascore { reviewCount score } url reviews(first: $limit) { edges { node { quote { language value } reviewer site score url } } } }  fragment DisplayableLanguage on DisplayableLanguage { id text }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleExternalReviewsFragment on ExternalLinkConnection { total edges { node { label url externalLinkLanguages { __typename ...DisplayableLanguage } } } pageInfo { __typename ...PageInfo } }', "TitleDetailsQuery": 'query TitleDetailsQuery($id: ID!) { title(id: $id) { __typename ...TitleBase runtime { seconds } akas(first: 1, filter: EXCLUDE_IF_SAME_AS_PRIMARY) { __typename ...TitleAkas } countriesOfOrigin { countries(limit: 5) { __typename ...DisplayableCountryOfOriginPropertyFragment } } filmingLocations(first: 1) { __typename ...TitleFilmingLocations } officialLinks: externalLinks(first: 25, filter: { categories: ["official"] } ) { edges { node { __typename ...OfficialLinkFragment } } } spokenLanguages { spokenLanguages { __typename ...TitleSpokenLanguage } } companyCredits(first: 50, filter: { categories: ["production"] } ) { edges { node { __typename ...TitleCompanyCreditFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment DisplayableLanguage on DisplayableLanguage { id text }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAkas on AkaConnection { edges { node { attributes { id text } country { __typename ...DisplayableCountry } language { __typename ...DisplayableLanguage } displayableProperty { __typename ...DisplayablePlainText } } } pageInfo { __typename ...PageInfo } total }  fragment DisplayableCountryOfOriginPropertyFragment on CountryOfOrigin { id text }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleFilmingLocations on FilmingLocationConnection { pageInfo { __typename ...PageInfo } total edges { node { id displayableProperty { __typename ...DisplayablePlainText } attributes { text } interestScore { __typename ...InterestScore } } } }  fragment OfficialLinkFragment on ExternalLink { url label externalLinkRegion { __typename ...DisplayableCountry } }  fragment TitleSpokenLanguage on SpokenLanguage { id text displayableProperty { __typename ...DisplayablePlainText } }  fragment TitleCompanyCreditFragment on CompanyCredit { company { id companyText { text } } }', "TitleDidYouKnowQuery": "query TitleDidYouKnowQuery($id: ID!) { title(id: $id) { __typename ...TitleTextDataFragment trivia(first: 1, filter: { spoilers: EXCLUDE_SPOILERS } ) { total edges { node { __typename ...TitleTrivia } } } quotes(first: 1, filter: { spoilers: EXCLUDE_SPOILERS } ) { total edges { node { __typename ...TitleQuote } } } faqs(first: 1, filter: { spoilers: EXCLUDE_SPOILERS hasAnswer: true } ) { total edges { node { __typename ...TitleFaq } } } goofs(first: 1, filter: { spoilers: EXCLUDE_SPOILERS } ) { total edges { node { __typename ...TitleGoof } } } crazyCredits(first: 1) { edges { node { __typename ...TitleCrazyCredit } } } connections(first: 0) { total } alternateVersions(first: 1) { __typename ...TitleAlternateVersions } soundtrack(first: 1) { edges { node { __typename ...TitleSoundtrack } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleTrivia on TitleTrivia { id isSpoiler interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } category { id } relatedNames { id nameText { text } } trademark { plainText } }  fragment TitleQuote on TitleQuote { id isSpoiler interestScore { __typename ...InterestScore } lines { characters { character name { id } } text stageDirection } }  fragment TitleFaq on Faq { id isSpoiler question { plainText expandedMarkdown } answer { expandedMarkdown } }  fragment TitleGoof on Goof { id isSpoiler interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } category { id text } }  fragment TitleCrazyCredit on CrazyCredit { id interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleAlternateVersions on AlternateVersionConnection { edges { node { text { plainText } } } total pageInfo { __typename ...PageInfo } }  fragment TitleSoundtrack on Track { id text comments { plainText } }", "TitleDirectorsQuery": 'query TitleDirectorsQuery($tconst: ID!) { title(id: $tconst) { directors: credits(first: 5, filter: { categories: ["director"] } ) { edges { node { name { __typename ...NameBase } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "TitleEpisodesBySeasonQuery": "query TitleEpisodesBySeasonQuery($tconst: ID!, $season: String!, $first: Int!, $after: ID) { title(id: $tconst) { id episodes { episodes(first: $first, after: $after, filter: { includeSeasons: [$season] } ) { edges { node { id series { displayableEpisodeNumber { episodeNumber { episodeNumber } } } plot { id plotText { plainText } } } position } pageInfo { __typename ...PageInfo } total } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleEpisodesRolesQuery": "query TitleEpisodesRolesQuery($tConst: ID!, $nConst: ID!, $titleCreditsV2Filter: TitleCreditsV2Filter!, $nameCreditsV2Filter: NameCreditsV2Filter!, $nameEpisodeCreditsFilter: NameEpisodeCreditsFilter!) { title(id: $tConst) { __typename ...TitleBase creditsV2(first: 1, filter: $titleCreditsV2Filter) { edges { node { creditedRoles(first: 1) { __typename ...CreditedRolesFragment } } } } } name(id: $nConst) { __typename ...NameBase episodeCredits(first: 0, seriesId: $tConst, filter: $nameEpisodeCreditsFilter) { __typename ...EpisodeCreditsFragment } creditsV2(first: 1, filter: $nameCreditsV2Filter) { edges { node { creditedRoles(first: 1) { __typename ...CreditedRolesFragment } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment CharacterNamesFragment on CreditedRole { characterNames: characters(first: 2500) { total edges { node { name } } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditedRolesFragment on CreditedRoleConnection { edges { node { __typename ...CharacterNamesFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } } } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }", "TitleExtendedDetailsQuery": 'query TitleExtendedDetailsQuery($id: ID!, $topCastLimit: Int! = 25 , $isRedux: Boolean! = false ) { title(id: $id) { __typename ...TitleBase isAdult series { __typename ...TitleSeriesFragment } credits(first: $topCastLimit, filter: { categories: ["writer","director"] } ) @include(if: $isRedux) { edges { node { category { id text } name { __typename ...NameBase } } } } principalCreditsV2(filter: { mode: "DEFAULT" includeAppearances: false } ) { __typename grouping { __typename ...CreditGroupingFragment } ...TitleCastPrincipalCreditV2Fragment } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment CreditGroupingFragment on CreditGrouping { id groupingId text }  fragment TitleCharacterFragment on Character { name }  fragment TitleCastPrincipalCreditV2Fragment on PrincipalCreditsForGrouping { credits(limit: $topCastLimit) { creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { __typename ...TitleCharacterFragment } } } } } } name { __typename ...NameBase } } }', "TitleFaqQuery": "query TitleFaqQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase faqs(first: $limit, after: $after, filter: { hasAnswer: true } ) { edges { position node { __typename ...TitleFaq } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleFaq on Faq { id isSpoiler question { plainText expandedMarkdown } answer { expandedMarkdown } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleFilmingLocationsQuery": "query TitleFilmingLocationsQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase filmingLocations(first: $limit, after: $after) { __typename ...TitleFilmingLocations } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleFilmingLocations on FilmingLocationConnection { pageInfo { __typename ...PageInfo } total edges { node { id displayableProperty { __typename ...DisplayablePlainText } attributes { text } interestScore { __typename ...InterestScore } } } }", "TitleGenresQuery": "query TitleGenresQuery($id: ID!) { title(id: $id) { id titleGenres { __typename ...TitleGenres } titleType { __typename ...TitleTypeFragment } } }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }", "TitleGoofsQuery": "query TitleGoofsQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase goofs(first: $limit, after: $after) { edges { node { __typename ...TitleGoof } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleGoof on Goof { id isSpoiler interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } category { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleHeroVideosAndImagesQuery": 'query TitleHeroVideosAndImagesQuery($tConst: ID!) { title(id: $tConst) { __typename ...TitleBase primaryVideos(first: 2) { edges { node { __typename ...VideoBaseFragment } } } images(first: 10) { edges { node { __typename ...ImageBase } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "TitleImageUploadEligibilityQuery": "query TitleImageUploadEligibilityQuery($tconst: ID!) { title(id: $tconst) { id isAdult productionStatus { currentProductionStage { id } } } }", "TitleImagesJumpToQuery": "query TitleImagesJumpToQuery($tConst: ID!, $first: Int, $after: ID, $last: Int, $before: ID, $jumpTo: ID) { title(id: $tConst) { id images(first: $first, after: $after, last: $last, before: $before, jumpTo: $jumpTo) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "TitleImagesQuery": "query TitleImagesQuery($tConst: ID!, $limit: Int!, $after: ID, $filter: ImagesFilter) { title(id: $tConst) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } isAdult productionStatus { __typename ...TitleProductionStatus } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }", "TitleInterestsQuery": "query TitleInterestsQuery($tconst: ID!, $first: Int!, $after: ID) { title(id: $tconst) { interests(first: $first, after: $after) { total edges { node { __typename ...Interest } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }", "TitleJobCategoriesQuery": "query TitleJobCategoriesQuery($id: ID!, $limit: Int!, $after: String) { title(id: $id) { creditGroupings(first: $limit, after: $after) { total pageInfo { __typename ...PageInfo } edges { node { grouping { __typename ...CreditGroupingFragment } credits(first: 0) { total } hierarchy { __typename ...CreditHierarchyFragment } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment CreditGroupingFragment on CreditGrouping { id groupingId text }  fragment CreditHierarchyFragment on CreditHierarchy { hierarchyFilter levels levelDetails { filterKey childCount text { plainText } levelsKey } }", "TitleJobCategoryQuery": "query TitleJobCategoryQuery($tConst: ID!, $limit: Int!, $after: ID, $titleCreditsV2Filter: TitleCreditsV2Filter!) { title(id: $tConst) { creditsV2(first: $limit, after: $after, filter: $titleCreditsV2Filter) { total pageInfo { __typename ...PageInfo } edges { node { __typename ...TitleCreditV2NodeFragment } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment TitleCreditV2NodeFragment on CreditV2 { name { __typename ...NameBase } title { __typename ...TitleBase } episodeCredits(first: 0) { total yearRange { __typename ...YearRangeFragment } } creditedRoles(first: 10) { total edges { node { __typename id attributes(limit: 100) { id text } ...CreditCategoryFragment charactersOrJob: text } } } }", "TitleKeywordsQuery": "query TitleKeywordsQuery($id: ID!, $limit: Int!, $filter: [String!]) { title(id: $id) { id titleType { id } keywordItemCategories(filter: { itemCategories: $filter } ) { itemCategory { id itemCategoryId text } keywords(first: $limit) { __typename total ...TitleKeywordConnectionFragment } } } }  fragment TitleKeywordConnectionFragment on TitleKeywordConnection { edges { node { keyword { id text { text } category { id } } } } }", "TitleMetacriticQuery": "query TitleMetacriticQuery($tconst: ID!, $limit: Int) { title(id: $tconst) { metacritic { __typename ...TitleMetacriticFragment } } }  fragment TitleMetacriticFragment on Metacritic { metascore { reviewCount score } url reviews(first: $limit) { edges { node { quote { language value } reviewer site score url } } } }", "TitleMoreLikeThisQuery": 'query TitleMoreLikeThisQuery($id: ID!) { title(id: $id) { connections(first: 50, filter: { categories: ["followed_by","follows","remake_of","remade_as"] } ) { edges { node { category { id text } associatedTitle { id } } } } moreLikeThisTitles(first: 15) { edges { node { id } } } } }', "TitleParentsGuideFullQuery": "query TitleParentsGuideFullQuery($id: ID!, $contributionContext: ContributionContext!) { title(id: $id) { productionStatus { currentProductionStage { id } } certificate { __typename ...TitleCertificate } parentsGuide { guideItems(first: 100) { total pageInfo { __typename ...PageInfo } edges { cursor node { id text { plainText } isSpoiler category { __typename ...ParentsGuideCategory } correctionLink(contributionContext: $contributionContext) { __typename ...LinkFragment } reportingLink(contributionContext: $contributionContext) { __typename ...LinkFragment } } position } } categories { __typename ...ParentsGuideCategorySummary } } } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ParentsGuideCategory on ParentsGuideCategory { id text language { id } }  fragment LinkFragment on ContributionLink { url }  fragment ParentsGuideCategorySummary on ParentsGuideCategorySummary { category { __typename ...ParentsGuideCategory } severity { id votedFor text language { id } } severityBreakdown { id votedFor text } totalSeverityVotes }", "TitleParentsGuideSummaryQuery": "query TitleParentsGuideSummaryQuery($id: ID!) { title(id: $id) { __typename ...TitleBase certificate { __typename ...TitleCertificate } parentsGuide { guideItems(first: 0) { total } categories { __typename ...ParentsGuideCategorySummary } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment ParentsGuideCategory on ParentsGuideCategory { id text language { id } }  fragment ParentsGuideCategorySummary on ParentsGuideCategorySummary { category { __typename ...ParentsGuideCategory } severity { id votedFor text language { id } } severityBreakdown { id votedFor text } totalSeverityVotes }", "TitlePlotQuery": "query TitlePlotQuery($id: ID!) { title(id: $id) { id plot: plot { id plotText { plainText } } type: titleType { __typename ...TitleTypeFragment } } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }", "TitlePlotSynopsisQuery": "query TitlePlotSynopsisQuery($tconst: ID!, $first: Int!, $after: ID!, $contributionContext: ContributionContext!) { title(id: $tconst) { __typename id ...TitleTextDataFragment releaseYear { year } plots(first: $first, after: $after, filter: { type: [SYNOPSIS] } ) { edges { __typename ... on PlotEdge { node { __typename ...TitlePlot } } } pageInfo { __typename ...PageInfo } total } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment LinkFragment on ContributionLink { url }  fragment TitlePlot on Plot { id author plotText { plainText } plotType correctionLink: correctionLink(contributionContext: $contributionContext) { __typename ...LinkFragment } reportingLink(contributionContext: $contributionContext) { __typename ...LinkFragment } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitlePlotsQuery": "query TitlePlotsQuery($tconst: ID!, $first: Int!, $after: ID!, $contributionContext: ContributionContext!) { title(id: $tconst) { __typename id ...TitleTextDataFragment releaseYear { year } plot { __typename ...TitlePlot } plots(first: $first, after: $after, filter: { type: [SUMMARY] } ) { edges { __typename ... on PlotEdge { node { __typename ...TitlePlot } } } pageInfo { __typename ...PageInfo } total } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment LinkFragment on ContributionLink { url }  fragment TitlePlot on Plot { id author plotText { plainText } plotType correctionLink: correctionLink(contributionContext: $contributionContext) { __typename ...LinkFragment } reportingLink(contributionContext: $contributionContext) { __typename ...LinkFragment } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitlePrincipalCreditsQuery": 'query TitlePrincipalCreditsQuery($tconst: ID!, $limit: Int = 4 ) { title(id: $tconst) { id principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: $limit) { name { __typename ...NameBase } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "TitleQuickLinksQuery": 'query TitleQuickLinksQuery($id: ID!) { title(id: $id) { id titleText { text } canRate { isRatable } ratingsSummary { aggregateRating } primaryImage { url } castV2: creditsV2(first: 0, filter: { creditLevelFilter: { includeTraits: [CAST_TRAIT,SELF_TRAIT] }  } ) { total } allCastAndCrewV2: creditsV2(first: 0) { total } videoStrip(first: 0) { total } images(first: 0) { total } awards: awardNominations(first: 0) { total } userReviews: reviews(first: 0) { total } criticReviews: externalLinks(first: 0, filter: { categories: ["review"] } ) { total } parentsGuide: parentsGuide { guideItems(first: 0) { total } } trivia(first: 0) { total } goofs(first: 0) { total } quotes(first: 0) { total } plotSynopsis: plots(first: 0, filter: { type: [SYNOPSIS] } ) { total } keywords(first: 0) { total } technicalSpecifications { aspectRatios { total } cameras { total } colorations { total } filmLengths { total } laboratories { total } negativeFormats { total } printedFormats { total } processes { total } soundMixes { total } } news(first: 0) { total } } }', "TitleQuotesQuery": "query TitleQuotesQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase quotes(first: $limit, after: $after) { edges { node { __typename ...TitleQuote } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleQuote on TitleQuote { id isSpoiler interestScore { __typename ...InterestScore } lines { characters { character name { id } } text stageDirection } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleRatingsBatchQuery": "query TitleRatingsBatchQuery($tconsts: [ID!]!, $includeUserRating: Boolean = false ) { titles(ids: $tconsts) { __typename id ...TitleRatingsFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }", "TitleRatingsQuery": "query TitleRatingsQuery($tconst: ID!, $includeTitleBase: Boolean!, $includeUserRating: Boolean!) { title(id: $tconst) { __typename id ...TitleBase @include(if: $includeTitleBase) ...TitleRatingsFragment } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }", "TitleReduxOverviewQuery": 'query TitleReduxOverviewQuery($id: ID!) { title(id: $id) { __typename ...TitleBase meta { id: canonicalId restrictions { restrictionReason } } productionStatus { __typename ...TitleProductionStatus } canRate { isRatable } ratingsSummary { aggregateRating voteCount } interests(first: 10) { edges { node { __typename ...Interest } } } reviews(first: 0) { total } images(first: 0) { total } metacritic { url metascore { score reviewCount } } externalLinks(first: 0, filter: { categories: ["review"] } ) { total } series { __typename ...TitleSeriesFragment } plot { plotText { plainText } } certificate { __typename ...TitleCertificate } ...LocalizedWideReleaseDateFragment runtime { __typename ...TitleRuntimeFragment } episodes { episodes(first: 0) { total } isOngoing } engagementStatistics { watchlistStatistics { displayableCount { text } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment TitleRuntimeFragment on Runtime { seconds displayableProperty { value { plainText } qualifiersInMarkdownList { plainText } } }', "TitleRelatedInterestsQuery": "query TitleRelatedInterestsQuery($tconst: ID!, $first: Int!, $after: ID) { title(id: $tconst) { id relatedInterests(first: $first, after: $after) { edges { node { __typename ...Interest } } pageInfo { __typename ...PageInfo } total } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment InterestCategory on InterestCategory { id text }  fragment Interest on Interest { id primaryImage { __typename ...ImageFull } description { value { plainText } } primaryText { __typename ...LocalizedDisplayableConcept } secondaryText { __typename ...LocalizedDisplayableConcept } category { __typename ...InterestCategory } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleRelatedNewsQuery": "query TitleRelatedNewsQuery($tconst: ID!, $limit: Int!, $after: String!) { title(id: $tconst) { __typename id ...TitleTextDataFragment news(first: $limit, after: $after) { __typename ...NewsConnectionFragment } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NewsFragment on News { id byline date externalUrl articleTitle { plainText } image { __typename ...ImageBase } text { plainText expandedMarkdown } source { homepage { url label } description icon { url height width } } }  fragment NewsPageInfo on NewsPageInfo { hasNextPage endCursor }  fragment NewsConnectionFragment on NewsConnection { edges { node { __typename ...NewsFragment similarNewsItems { __typename ...NewsFragment } } } pageInfo { __typename ...NewsPageInfo } }", "TitleReleaseDatesQuery": "query TitleReleaseDatesQuery($tconst: ID!, $first: Int!, $after: ID!) { title(id: $tconst) { __typename id ...TitleTextDataFragment releaseDates(first: $first, after: $after) { edges { __typename ... on ReleaseDateEdge { node { __typename ...TitleReleaseDate } } } pageInfo { __typename ...PageInfo } total } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleReleaseExpectationQuery": "query TitleReleaseExpectationQuery($id: ID!, $first: Int, $day: Int!, $month: Int!, $year: Int!) { title(id: $id) { __typename ...TitleBase productionStatus { __typename ...TitleProductionStatus } episodes { __typename ...TitleNextEpisodeDetailsFragment } wideReleaseDates: releaseDates(first: $first, filter: { wideRelease: WIDE_RELEASE_ONLY } ) { edges { node { __typename ...TitleReleaseDate } } } excludeWideReleaseDates: releaseDates(first: $first, filter: { wideRelease: EXCLUDE_WIDE_RELEASE } ) { edges { node { __typename ...TitleReleaseDate } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleNextEpisodeDetailsFragment on Episodes { episodes(first: 1, filter: { releasedOnOrAfter: { day: $day month: $month year: $year }  } ) { edges { node { __typename id ...TitleBase series { __typename ...TitleSeriesFragment } ...LocalizedWideReleaseDateFragment } } } }", "TitleSeasonsQuery": "query TitleSeasonsQuery($tconst: ID!, $first: Int!, $after: ID) { title(id: $tconst) { episodes { displayableSeasons(first: $first, after: $after) { edges { node { id season text } } pageInfo { __typename ...PageInfo } total } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleSoundtracksQuery": "query TitleSoundtracksQuery($tconst: ID!, $first: Int!) { title(id: $tconst) { soundtrack(first: $first) { edges { node { id text comments { plainText relatedEntities(limit: 100) { __typename ... on Name { id nameText { text } } } } } } } } }", "TitleSpokenLanguagesQuery": "query TitleSpokenLanguagesQuery($id: ID!, $limit: Int) { title(id: $id) { id spokenLanguages { spokenLanguages(limit: $limit) { __typename ...TitleSpokenLanguage } } } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment TitleSpokenLanguage on SpokenLanguage { id text displayableProperty { __typename ...DisplayablePlainText } }", "TitleStorylineQuery": "query TitleStorylineQuery($id: ID!, $contributionContext: ContributionContext!) { title(id: $id) { id plot { plotText { plainText } } taglines(first: 2) { __typename ... on TaglineConnection { edges { node { text } } pageInfo { __typename ...PageInfo } } } titleGenres { __typename ...TitleGenres } plots(first: 100, filter: { type: [SYNOPSIS] } ) { edges { __typename ... on PlotEdge { node { __typename ...TitlePlot } } } total } type: titleType { __typename ...TitleTypeFragment } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment LinkFragment on ContributionLink { url }  fragment TitlePlot on Plot { id author plotText { plainText } plotType correctionLink: correctionLink(contributionContext: $contributionContext) { __typename ...LinkFragment } reportingLink(contributionContext: $contributionContext) { __typename ...LinkFragment } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }", "TitleTaglinesQuery": "query TitleTaglinesQuery($id: ID!, $number: Int!) { title(id: $id) { __typename ...TitleBase taglines(first: $number) { __typename ... on TaglineConnection { edges { node { text } } total pageInfo { __typename ...PageInfo } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleTechnicalSpecificationsQuery": "query TitleTechnicalSpecificationsQuery($tconst: ID!) { title(id: $tconst) { id runtime { seconds } runtimes(first: 10) { edges { node { __typename ...TitleRuntimeFragment } } } technicalSpecifications(filter: { versions: ALL_VERSIONS } ) { aspectRatios { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } soundMixes { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } colorations { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } cameras { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } filmLengths { items { displayableProperty { __typename ...DisplayableLocalizedPropertyFragment } } } laboratories { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } negativeFormats { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } printedFormats { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } processes { items { displayableProperty { __typename ...DisplayablePropertyFragment } } } } } }  fragment TitleRuntimeFragment on Runtime { seconds displayableProperty { value { plainText } qualifiersInMarkdownList { plainText } } }  fragment DisplayablePropertyFragment on DisplayableTechnicalSpecificationProperty { value { plainText } qualifiersInMarkdownList { plainText } }  fragment DisplayableLocalizedPropertyFragment on DisplayableTechnicalSpecificationLocalizedProperty { value { plainText } qualifiersInMarkdownList { plainText } }", "TitleTopCastAndCrewQuery": 'query TitleTopCastAndCrewQuery($id: ID!, $topCastLimit: Int!, $isRedux: Boolean! = false ) { title(id: $id) { principalCredits @include(if: $isRedux) { __typename ...TitleCastPrincipalCreditV1Fragment } credits(first: 15, filter: { excludePrincipal: true } ) @include(if: $isRedux) { total edges { node { __typename ... on Cast { characters { __typename ...TitleCharacterFragment } name { __typename ...NameBase } } } } } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { __typename ...TitleCastPrincipalCreditV2Fragment } totalCreditsV2: creditsV2(first: 0) { total } } }  fragment TitleCharacterFragment on Character { name }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleCastPrincipalCreditV1Fragment on PrincipalCreditsForCategory { credits { __typename ... on Cast { characters { __typename ...TitleCharacterFragment } name { __typename ...NameBase } } } }  fragment TitleCastPrincipalCreditV2Fragment on PrincipalCreditsForGrouping { credits(limit: $topCastLimit) { creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { __typename ...TitleCharacterFragment } } } } } } name { __typename ...NameBase } } }', "TitleTrailersForPlotSummaryPageQuery": "query TitleTrailersForPlotSummaryPageQuery($tconst: ID!) { title(id: $tconst) { id primaryVideos(first: 20) { edges { __typename ... on VideoEdge { position node { id contentType { id } isMature } } } } } }", "TitleTriviaQuery": "query TitleTriviaQuery($tconst: ID!, $limit: Int!, $after: ID!) { title(id: $tconst) { __typename ...TitleBase trivia(first: $limit, after: $after) { edges { node { __typename ...TitleTrivia } } total pageInfo { __typename ...PageInfo } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment InterestScore on InterestScore { usersInterested usersVoted }  fragment TitleTrivia on TitleTrivia { id isSpoiler interestScore { __typename ...InterestScore } text { plainText expandedMarkdown } category { id } relatedNames { id nameText { text } } trademark { plainText } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "TitleUserReviewsQuery": "query TitleUserReviewsQuery($tConst: ID!, $sort: ReviewsSort!, $after: ID!, $filter: ReviewsFilter) { title(id: $tConst) { __typename id ...TitleBase reviews(sort: $sort, after: $after, filter: $filter, first: 25) { pageInfo { __typename ...PageInfo } total edges { node { __typename ...ReviewFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ReviewHelpfulness on ReviewHelpfulness { upVotes downVotes score }  fragment ReviewFragment on Review { id title { __typename id ...TitleTextDataFragment } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } authorRating helpfulness { __typename ...ReviewHelpfulness } summary { originalText } text { originalText { expandedMarkdown plainText } } language submissionDate spoiler }", "TitleUserReviewsSummaryQuery": "query TitleUserReviewsSummaryQuery($id: ID!, $themeLimit: Int!, $featuredReviewsLimit: Int!) { title(id: $id) { id reviews(first: 0) { total } canRate { isRatable } ratingsSummary { aggregateRating voteCount notificationText { value { plainText } } } featuredReviews(first: $featuredReviewsLimit) { edges { node { __typename ...ReviewFragment } } } aggregateRatingsBreakdown { isCollapsed histogram { histogramValues { rating voteCount } } } reviewSummary { overall { medium { value { plainText } } } themes(limit: $themeLimit) { themeId sentiment label { value } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ReviewHelpfulness on ReviewHelpfulness { upVotes downVotes score }  fragment ReviewFragment on Review { id title { __typename id ...TitleTextDataFragment } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } authorRating helpfulness { __typename ...ReviewHelpfulness } summary { originalText } text { originalText { expandedMarkdown plainText } } language submissionDate spoiler }", "TitleVideoPlaylistQuery": 'query TitleVideoPlaylistQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { title(id: $id) { id videoStrip(first: $first, after: $after, sort: $sort) { edges { node { __typename ...VideoBaseFragment } } pageInfo { __typename ...PageInfo } } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "TitleVideosQuery": 'query TitleVideosQuery($id: ID!, $first: Int!, $after: ID, $sort: VideoSort) { title(id: $id) { id videoStrip(first: $first, after: $after, sort: $sort) { __typename ...VideoConnectionFragment } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment VideoConnectionFragment on VideoConnection { edges { node { __typename ...VideoBaseFragment } } total pageInfo { __typename ...PageInfo } }', "TitleWatchOptionsByCategoryQuery": "query TitleWatchOptionsByCategoryQuery($tconst: ID!, $platformLinkFormatId: PlatformLinkFormatId!, $platformId: PlatformId!, $watchLocation: WatchOptionsLocation) { title(id: $tconst) { __typename ...TitleBase ...WatchOptionsByCategoryFragment } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment WatchOptionFragment on WatchOption { provider { __typename ...WatchProviderFragment } title { value } link(platform: $platformLinkFormatId) description { value } shortDescription { value } }  fragment WatchOptionsByCategoryFragment on Title { watchOptionsByCategory(location: $watchLocation) { categorizedWatchOptionsList { categoryName { value } watchOptions { __typename ...WatchOptionFragment } } } }", "TitlesNonPersistedMetadataQuery": "query TitlesNonPersistedMetadataQuery($tconsts: [ID!]!, $includeUserRating: Boolean = false ) { titles(ids: $tconsts) { __typename id ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }", "TitlesPersistedMetadataQuery": "query TitlesPersistedMetadataQuery($tconsts: [ID!]!, $platformLinkFormatId: PlatformLinkFormatId!, $filter: TitleReleaseDatesFilter, $watchLocation: WatchOptionsLocation, $includeWatchOptions: Boolean!, $platformId: PlatformId!, $numReleaseDates: Int!) { titles(ids: $tconsts) { __typename ...TitleBase ...WatchOptionsByCategoryFragment @include(if: $includeWatchOptions) series { __typename ...TitleSeriesFragment } episodes { episodes(first: 0) { total } } titleGenres { __typename ...TitleGenres } certificate { __typename ...TitleCertificate } metacritic { metascore { score } } meterRank { __typename ...MeterRankingFragment } runtime { seconds } releaseDates(first: $numReleaseDates, filter: $filter) { edges { node { __typename ...TitleReleaseDate } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment WatchOptionFragment on WatchOption { provider { __typename ...WatchProviderFragment } title { value } link(platform: $platformLinkFormatId) description { value } shortDescription { value } }  fragment WatchOptionsByCategoryFragment on Title { watchOptionsByCategory(location: $watchLocation) { categorizedWatchOptionsList { categoryName { value } watchOptions { __typename ...WatchOptionFragment } } } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleGenres on TitleGenres { genres { genre { genreId text } } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TitlesQuery": "query TitlesQuery($tconsts: [ID!]!) { titles(ids: $tconsts) { __typename ...TitleBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }", "Top10TitleATSQuery": "query Top10TitleATSQuery { advancedTitleSearch(first: 10, constraints: { titleMeterConstraint: { titleMeterType: TITLE_METER rankRange: { max: 10 }  }  } ) { edges { node { title { __typename ...TitleBase meterRank { __typename ...MeterRankingFragment } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopGrossingReleasesQuery": 'query TopGrossingReleasesQuery($first: Int!) { topGrossingReleases(first: $first, filter: { topGrossingReleasesArea: { country: "US" }  timeWindow: { timeWindowPeriod: LATEST_WEEKEND }  } ) { timeWindowStartDate timeWindowEndDate edges { node { gross { total { amount currency } } release { weeksRunning titles { __typename ...BoxOfficeTitleFragment } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment BoxOfficeTitleFragment on Title { __typename ...TitleBase lifetimeGross(boxOfficeArea: DOMESTIC) { total { amount currency } } }', "TopMeterNamesQuery": "query TopMeterNamesQuery($first: Int!) { topMeterNames(first: $first) { edges { node { __typename id ...NameBase meterRank { __typename ...MeterRankingFragment } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopMeterTitlesQuery": "query TopMeterTitlesQuery($first: Int!, $filter: TopMeterTitlesFilter!) { topMeterTitles(first: $first, filter: $filter) { edges { node { __typename id ...TitleBase meterRank { __typename ...MeterRankingFragment } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MeterRankingFragment on MeterRanking { currentRank rankChange { changeDirection difference } }", "TopPicksQuery": "query TopPicksQuery($first: Int!) { titleRecommendations(first: $first) { edges { node { __typename ...TitleRecommendationFragment } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleRecommendationFragment on TitleRecommendation { title { __typename ...TitleBase ratingsSummary { aggregateRating voteCount } runtime { seconds } } explanations { title { __typename ...TitleBase } } }", "TopTrendingVideoTrailersQuery": 'query TopTrendingVideoTrailersQuery($first: Int!, $after: ID) { topTrendingTitles(first: $first, after: $after, input: { dataWindow: HOURS trafficSource: XWW } ) { edges { node { item { latestTrailer { __typename ...TrailerVideoBaseFragment } } } } pageInfo { __typename ...PageInfo } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment TrailerVideoBaseFragment on Video { __typename ...VideoBaseFragment primaryTitle { titleGenres { genres { genre { genreId } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "TrendingTrailersQuery": 'query TrendingTrailersQuery($first: Int!) { trendingTitles(limit: $first) { titles { latestTrailer { __typename ...VideoBaseFragment } } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }', "UserConsentQuery": "query UserConsentQuery($idfa: String) { userConsent(input: { consentType: THIRD_PARTY_DATA_SHARING idfa: $idfa } ) { consentOperation consentType } }", "UserListImagesQuery": "query UserListImagesQuery($listId: ID!, $first: Int!, $after: ID) { list(id: $listId) { name { originalText } author { username { text } } items(first: $first, after: $after) { total pageInfo { hasNextPage endCursor } edges { node { listItem { __typename ... on Image { __typename ...ImageFull } } } } } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }", "UserListQuery": 'query UserListQuery($id: ID!, $first: Int!, $after: ID) { list(id: $id) { __typename ...UserListBaseFragment items(first: $first, after: $after) { edges { node { itemId description { originalText { expandedMarkdown } } createdDate absolutePosition listItem { __typename ... on Title { id } ... on Name { id } ... on Video { __typename ...VideoBaseFragment } } } } pageInfo { __typename ...PageInfo } } } }  fragment UserListBaseFragment on List { id description { originalText { expandedMarkdown } } name { originalText } total: items(first: 0) { total } visibility { id } listType { id } lastModifiedDate }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "UserProfileBadgesQuery": "query UserProfileBadgesQuery($first: Int!, $userId: ID!, $after: ID) { userBadges(first: $first, input: { userId: $userId } , after: $after) { pageInfo { __typename ...PageInfo } total edges { node { __typename ...UserProfileBadgeFragment } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment UserProfileBadgeFragment on Badge { id image(fileType: PNG) { url height width } title { text } subtitle { text } description { value { plainText markdown } } }", "UserProfileBasicInfoQuery": 'query UserProfileBasicInfoQuery($pConst: ID) { userProfile(input: { profileId: $pConst } ) { profileId username { __typename ...UserProfileUsernameFragment } bio { __typename ...UserProfileBioFragment } creationDate primaryImage { __typename ...UserProfileImageFragment } attributes(names: ["is-ugc-owning-editorial-account"]) { attributes { __typename ... on AttributeBooleanValue { name isSet value } } } } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileUsernameStatusFragment on UserProfileUsernameUpdateStatus { lastUpdated modifiedItem updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileUsernameFragment on UserProfileUsername { text status { __typename ...UserProfileUsernameStatusFragment } }  fragment UserProfileBioStatusFragment on UserProfileBioUpdateStatus { lastUpdated modifiedItem { plainText } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileBioFragment on UserProfileBio { text { expandedMarkdown } status { __typename ...UserProfileBioStatusFragment } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }', "UserRatedTitlesQuery": "query UserRatedTitlesQuery($first: Int!, $sort: RatingsSort, $userId: ID, $includeOwnerRating: Boolean = false , $includeUserRating: Boolean = true ) { userRatings(first: $first, sort: $sort, userId: $userId) { total edges { node { userRating @include(if: $includeOwnerRating) { value } title { __typename ...TitlePosterShoveler } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment DisplayableEpisodeNumberFragment on Series { displayableEpisodeNumber { displayableSeason { text } episodeNumber { text } } }  fragment TitleSeriesFragment on Series { __typename series { __typename ...TitleBase } ...DisplayableEpisodeNumberFragment nextEpisode { id } previousEpisode { id } }  fragment TitleSeriesBaseFragment on Title { series { __typename ...TitleSeriesFragment } }  fragment TitleRatingsFragment on Title { canRate { isRatable } ratingsSummary { voteCount aggregateRating topRanking { rank } } userRating @include(if: $includeUserRating) { date value } }  fragment SeenStatusFields on WatchedStatus { firstWatched isWatched remainingWatchedSourceTypes }  fragment TitlePosterShoveler on Title { __typename ...TitleBase ...TitleSeriesBaseFragment ...TitleRatingsFragment userWatchedStatus @include(if: $includeUserRating) { __typename ...SeenStatusFields } episodes { episodes(first: 0) { total } } runtime { seconds } certificate { rating } }", "UserReviewsQuery": "query UserReviewsQuery($first: Int!, $after: String, $input: UserReviewsInput) { userReviews(first: $first, after: $after, input: $input) { edges { node { __typename ...ReviewFragment title { __typename ...TitleDetails } } } total pageInfo { __typename ...PageInfo } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment ValidateFeedbackFragment on ValidationFeedback { status title { value { plainText } } message { value { plainText expandedMarkdown } } }  fragment UserProfileImageStatusFragment on UserProfileImageUpdateStatus { lastUpdated modifiedItem { __typename ...ImageBase } updateStatus updateFeedback { validationFeedback { __typename ...ValidateFeedbackFragment } } }  fragment UserProfileImageFragment on UserProfileImage { image { __typename ...ImageBase } status { __typename ...UserProfileImageStatusFragment } }  fragment ReviewHelpfulness on ReviewHelpfulness { upVotes downVotes score }  fragment ReviewFragment on Review { id title { __typename id ...TitleTextDataFragment } author { id: userId profileId username { text } primaryImage { __typename ...UserProfileImageFragment } } authorRating helpfulness { __typename ...ReviewHelpfulness } summary { originalText } text { originalText { expandedMarkdown plainText } } language submissionDate spoiler }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment TitleRuntimeFragment on Runtime { seconds displayableProperty { value { plainText } qualifiersInMarkdownList { plainText } } }  fragment TitleDetails on Title { __typename ...TitleBase ratingsSummary { aggregateRating } certificate { __typename ...TitleCertificate } runtime { __typename ...TitleRuntimeFragment } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }", "VerticalVideoFeedQuery": 'query VerticalVideoFeedQuery($first: Int!, $after: ID, $includeRelatedNames: Boolean = true ) { videoRecommendations(first: $first, after: $after, context: { displayType: PORTRAIT_ORIENTATION supportedAdTypes: [DISPLAY_AD] } ) { edges { node { __typename ... on VideoRecommendationsVideoItem { video { __typename ...VideoPlaybackSimpleFragment } } ... on VideoRecommendationsAdItem { adType transitionDelay } } } pageInfo { __typename ...PageInfo } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment VideoRelatedNamesFragment on Video { relatedNames(first: 4) @include(if: $includeRelatedNames) { edges { node { __typename ...NameBase } } } }  fragment VideoPlaybackSimpleFragment on Video { __typename ...VideoBaseFragment ...VideoRelatedNamesFragment }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "VideoAdFeedbackUrlQuery": "query VideoAdFeedbackUrlQuery($videoAdXml: String!) { videoAdFeedbackUrl(input: { videoAdXml: $videoAdXml } ) }", "VideoPlaybackBatchQuery": 'query VideoPlaybackBatchQuery($viConsts: [ID!]!, $videoAdParametersApp: VideoAdParametersApp!, $showPreRoll: Boolean!, $includeCaptions: Boolean!, $includeRelatedNames: Boolean = false ) { videos(ids: $viConsts) { __typename ...VideoPlaybackFragment } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment VideoRelatedNamesFragment on Video { relatedNames(first: 4) @include(if: $includeRelatedNames) { edges { node { __typename ...NameBase } } } }  fragment VideoPlaybackFragment on Video { __typename ...VideoBaseFragment ...VideoRelatedNamesFragment appVideoAdRequest(adParameters: $videoAdParametersApp) @include(if: $showPreRoll) { requestBody requestUrl } timedTextTracks @include(if: $includeCaptions) { url language displayName { __typename ...LocalizedStringFragment } refTagFragment } }', "VideoPlaybackQuery": 'query VideoPlaybackQuery($id: ID!, $videoAdParametersApp: VideoAdParametersApp!, $showPreRoll: Boolean!, $includeCaptions: Boolean!, $includeRelatedNames: Boolean = false ) { video(id: $id) { __typename ...VideoPlaybackFragment } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment VideoRelatedNamesFragment on Video { relatedNames(first: 4) @include(if: $includeRelatedNames) { edges { node { __typename ...NameBase } } } }  fragment VideoPlaybackFragment on Video { __typename ...VideoBaseFragment ...VideoRelatedNamesFragment appVideoAdRequest(adParameters: $videoAdParametersApp) @include(if: $showPreRoll) { requestBody requestUrl } timedTextTracks @include(if: $includeCaptions) { url language displayName { __typename ...LocalizedStringFragment } refTagFragment } }', "VideoReactionsSummaryQuery": "query VideoReactionsSummaryQuery($ids: [ID!]!) { videos(ids: $ids) { id reactionsSummary { __typename ...ReactionsSummaryFragment } } }  fragment ReactionsSummaryFragment on ReactionsSummary { reactionSummaryGroups { aggregateCount groupId selectionType reactionSummaries { count reaction { reactionId text } } } }", "VideoTitleInformationWidgetQuery": 'query VideoTitleInformationWidgetQuery($id: ID!) { title(id: $id) { __typename id ...TitleBase ratingsSummary { aggregateRating } userRating { value } certificate { __typename ...TitleCertificate } episodes { episodes(first: 0) { total } } credits(first: 5, filter: { categories: ["cast"] } ) { edges { node { name { __typename ...NameBase } } } } } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }', "VideosFromListQuery": 'query VideosFromListQuery($lsConst: ID!, $limit: Int!, $after: ID) { list(id: $lsConst) { items(first: $limit, after: $after) { edges { node { listItem { __typename ... on Video { __typename ...VideoBaseFragment } } } } pageInfo { __typename ...PageInfo } total } } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }', "WatchProvidersQuery": "query WatchProvidersQuery($first: Int!, $after: ID, $platformId: PlatformId!) { watchProviders(first: $first, after: $after) { edges { node { __typename ...WatchProviderFragment } } pageInfo { __typename ...PageInfo } } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }" };

// src/data/examples.js
var examples_default = { "AdvancedTitleSearchQuery": { "limit": 3, "includeReleaseDates": false, "sort": { "sortBy": "RELEASE_DATE", "sortOrder": "DESC" }, "award": { "allEventNominations": [{ "eventId": "ev0000003", "searchAwardCategoryId": "bestPicture", "winnerFilter": "WINNER_ONLY" }] } }, "AlexaEligibilityQuery": {}, "AppAdsInfoQuery": {}, "AwardsAndEventsQuery": { "lsConst": "ls055592025", "limit": 5 }, "BornTodayQuery": { "today": "--12-15", "limit": 5 }, "ComingSoonQuery": { "limit": 5, "afterDate": "{hoy}", "beforeDate": "{hoy}", "comingSoonType": "MOVIE" }, "ContentSymphonyQuery": { "cached": false, "containerId": "home", "containerType": "imdb-home", "slotNames": ["pill-1", "pill-2", "pill-3", "pill-4"] }, "DiscussionCommentQuery": { "commentId": "amzn1.imdb.concept.discussion_reply_post.01a18767-6e88-7a35-9cf6-5d95abe39038", "subReplies": 2, "entityMentions": 2 }, "DiscussionCommunityStatusQuery": { "communityId": "in0000297" }, "DiscussionFeedQuery": { "communityId": "in0000297", "first": 3, "entityMentions": 2 }, "DiscussionModerationPermissionsQuery": { "communityId": "in0000297" }, "DiscussionModerationReasonsQuery": {}, "DiscussionRepliesByIdsQuery": { "ids": ["amzn1.imdb.concept.discussion_reply_post.01a18767-6e88-7a35-9cf6-5d95abe39038"], "entityMentions": 2 }, "DiscussionRepliesQuery": { "replyId": "amzn1.imdb.concept.discussion_reply_post.01a18767-6e88-7a35-9cf6-5d95abe39038", "first": 3, "entityMentions": 2 }, "DiscussionThreadCommentsQuery": { "discussionId": "amzn1.imdb.concept.discussion_original_post.01a183cf-7d02-747b-b1e1-cabd5baf47c9", "comments": 3, "subReplies": 2, "entityMentions": 2 }, "DiscussionThreadQuery": { "discussionId": "amzn1.imdb.concept.discussion_original_post.01a183cf-7d02-747b-b1e1-cabd5baf47c9", "comments": 3, "subReplies": 2, "entityMentions": 2 }, "DiscussionThreadsByIdsQuery": { "ids": ["amzn1.imdb.concept.discussion_original_post.01a183cf-7d02-747b-b1e1-cabd5baf47c9"], "entityMentions": 2 }, "DisplayAdsForAppV1Query": { "parameters": { "deviceId": "A7jTJi66vkzzqr3KMycQm14", "deviceInfo": { "carrier": "Claro", "make": "Xiaomi", "model": "Redmi Note 9 Pro", "os": "Android", "osVersion": "12", "scalingFactor": "2.75" }, "idfa": "3f27e3ad-108b-4fba-83c5-9180b99f3c65", "pageType": "title", "subPageType": "main", "userAgent": "Mozilla/5.0 (Linux; Android 12; Redmi Note 9 Pro Build/SKQ1.211019.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/158.0.8127.92 Mobile Safari/537.36 IMDb/9.3.8.109380300 (Redmi|Redmi Note 9 Pro; Android 31; Redmi) IMDb-flg/9.3.8 (1080,2400,397,395) IMDb-var/app-andr-ph", "viewportSize": { "height": 2400, "width": 1080 } }, "targeting": { "adLayout": "app_title_md", "pageConst": "tt1160419", "refreshableSlots": ["inline20", "inline40"] } }, "EditorialListQuery": { "listId": "ls055592025", "limit": 5 }, "EditorialMetadataQuery": { "imageIds": [], "videoIds": ["vi1220659737", "vi1254738457", "vi1305070105", "vi1556204057", "vi1810811417", "vi197773849", "vi281201177", "vi382323225", "vi3972450841", "vi600361497", "vi701024793", "vi784910873", "vi818465305", "vi885574169"], "includeTitleInfo": true }, "EntityReactionsQuery": { "entityIds": ["amzn1.imdb.concept.discussion_original_post.01a183cf-7d02-747b-b1e1-cabd5baf47c9"] }, "EpisodeRatingsSpotlightEpisodesQuery": { "tConst": "tt0133093", "season": "1", "first": 5 }, "EpisodeRatingsSpotlightSeasonsQuery": { "tConst": "tt1160419", "first": 100, "nowDay": 15, "nowMonth": 12, "nowYear": 2026 }, "EpisodesByNameAppearancesViaNameQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "nameEpisodeCreditsFilter": {} }, "EpisodesByNameAppearancesViaTitleQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "titleEpisodeCreditsFilter": {} }, "EpisodesByNameForSeasonViaNameQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "first": 5, "nameEpisodeCreditsFilter": {} }, "EpisodesByNameForSeasonViaTitleQuery": { "tConst": "tt0133093", "nConst": "nm0000206", "first": 5, "titleEpisodeCreditsFilter": {} }, "EpisodesByNameOverviewViaNameQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "nameCreditsV2Filter": {}, "nameEpisodeCreditsFilter": {} }, "EpisodesByNameOverviewViaTitleQuery": { "nConst": "nm0000206", "tConst": "tt0133093", "titleCreditsV2Filter": {}, "titleEpisodeCreditsFilter": {} }, "EventLiveResultsQuery": { "limit": 3 }, "FanFavoritesQuery": { "first": 50 }, "FullCastAndCrewQuery": { "id": "tt0133093", "limit": 5 }, "ImdbTitleMetadataQuery": {}, "InterestAboutCommunityQuery": { "id": "in0000015" }, "InterestBehindTheScenesQuery": { "limit": 5 }, "InterestCategoriesQuery": { "first": 5 }, "InterestComingSoonQuery": { "limit": 5 }, "InterestDiscussionSummaryQuery": { "interestId": "in0000303" }, "InterestFavoritePeopleQuery": { "limit": 5, "castSearchLimit": 5 }, "InterestFeaturedReviewsQuery": { "interestId": "in0000015", "maxResponseCount": 5, "reviewCount": 5 }, "InterestFeaturedVideoShovelerQuery": { "interestId": "in0000015", "maxResponseCount": 5 }, "InterestFromYourWatchlistQuery": { "limit": 5 }, "InterestMostPopularTitlesQuery": { "limit": 5, "sort": { "sortBy": "BOX_OFFICE_GROSS_DOMESTIC", "sortOrder": "ASC" } }, "InterestNewsQuery": { "inconst": "in0000015", "newsFirst": 5, "newsTitleTypes": [""] }, "InterestQuery": { "id": "in0000015" }, "InterestSpotlightByVideoIdsQuery": { "videoIds": ["vi2555431705"], "includeUserRating": false }, "InterestSpotlightReviewsByVideoIdsQuery": { "videoIds": ["vi2555431705"], "reviewCount": 5 }, "InterestTitleFromFavoritePeopleQuery": { "limit": 5, "castSearchLimit": 5 }, "InterestTitlesQuery": { "limit": 5 }, "InterestTrendingTrailersQuery": { "limit": 5 }, "ListFieldAttributeMetadataQuery": {}, "ListTypeQuery": { "listId": "ls055592025" }, "MainSearchQuery": { "first": 5, "options": { "searchTerm": "matrix" }, "knownForLimit": 5 }, "MoviesAndTvShowsCountQuery": { "interest": { "anyInterestIds": ["in0000015"] }, "movieTypes": { "anyTitleTypeIds": ["movie", "video", "tvMovie", "tvSpecial"] }, "tvShowTypes": { "anyTitleTypeIds": ["tvSeries", "tvMiniSeries"] } }, "NameAkasQuery": { "nconst": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameAutoStartHeroVideoIdsQuery": { "nconst": "nm0000206", "firstPrimary": 5, "firstSecondary": 5 }, "NameAwardsQuery": { "nConst": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameAwardsSummaryQuery": { "nconst": "nm0000206" }, "NameBaseQuery": { "nconst": "nm0000206" }, "NameBioQuery": { "id": "nm0000206", "showOriginalTitleText": false }, "NameChartRankingsQuery": { "limit": 5, "input": { "rankingsChartType": "INDIA_STAR_METER" } }, "NameDidYouKnowSummaryQuery": { "nconst": "nm0000206" }, "NameFilmographyAllGroupingListQuery": { "nconst": "nm0000206", "first": 5 }, "NameFilmographyCreditForGroupingQuery": { "nConst": "nm0000206", "grouping": "nm0000206", "creditedRoleLimit": 5, "first": 5 }, "NameFilmographyFromGroupingQuery": { "id": "nm0000206", "creditGroupingLimit": 5, "creditLimit": 5, "creditedRoleLimit": 5 }, "NameHeroVideosAndImagesQuery": { "nConst": "nm3154303" }, "NameImagesJumpToQuery": { "id": "nm0000206", "first": 5 }, "NameImagesQuery": { "id": "nm0000206", "limit": 5 }, "NameKnownForQuery": { "nConst": "nm0000206", "knownForLimit": 5 }, "NameNicknamesQuery": { "nconst": "nm0000206" }, "NameOtherWorksQuery": { "id": "nm0000206", "first": 5 }, "NameOverviewQuery": { "nConst": "nm0000206", "limit": 5 }, "NamePrimaryProfessionQuery": { "nConst": "nm3154303" }, "NamePublicityListingsQuery": { "id": "nm0000206", "first": 5 }, "NameQuickLinksQuery": { "id": "nm0000206" }, "NameQuotesQuery": { "nconst": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameRecommendedFilmographyQuery": { "nConst": "nm0000206", "creditsLimit": 5, "knownForLimit": 5 }, "NameRelatedNewsQuery": { "nconst": "nm3154303", "limit": 2, "after": "" }, "NameRelationsQuery": { "id": "nm0000206", "first": 5, "relationshipTypes": "CHILDREN" }, "NameSalariesQuery": { "nconst": "nm0000206", "first": 5 }, "NameSelfVerifiedQuery": { "nConst": "nm0000206" }, "NameSpousesQuery": { "id": "nm0000206" }, "NameTrademarksQuery": { "id": "nm0000206", "first": 5 }, "NameTriviaQuery": { "id": "nm0000206", "limit": 5, "after": "nm0000206" }, "NameVerifiedAffiliationsQuery": { "id": "nm0000206" }, "NameVideoPlaylistQuery": { "id": "nm0000206", "first": 5 }, "NameVideosQuery": { "id": "nm0000206", "first": 5 }, "NamesMetadataQuery": { "ids": ["nm0788218", "nm2654829", "nm2569832", "nm0000644", "nm0870204", "nm0443373", "nm6076229", "nm0697062", "nm0836176", "nm0497631", "nm0176792", "nm0322441", "nm2113191", "nm0736990", "nm7585878", "nm0003826", "nm0007182", "nm2425105", "nm0001996", "nm10897331"], "knownForLimit": 1 }, "NearbyTheatersQuery": { "filter": { "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 } }, "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "limit": 3 }, "NewsArticleQuery": { "niconst": "ni66154343" }, "NewsByCategoryQuery": { "category": "TOP", "first": 1, "after": "" }, "OtherProfileAllLinksTotalCountsQuery": { "urConst": "ur168759032" }, "OtherProfileCheckinsQuery": { "urConst": "ur136929923", "first": 3 }, "OtherProfileFavoritePeopleQuery": { "urConst": "ur65459716", "limit": 3 }, "OtherProfileFavoritePeopleSearchQuery": { "urConst": "ur65459716", "first": 3, "sortBy": "BIRTH_DATE", "sortOrder": "ASC" }, "OtherProfileRatedTitlesQuery": { "urConst": "ur168759032", "first": 3 }, "OtherProfileRatingsQuery": { "urConst": "ur35965350", "first": 5 }, "OtherProfileUserIdQuery": { "pConst": "p.gaiuy3yakwcinlyeks5n5pipmi" }, "OtherProfileUserListsIndexQuery": { "uConst": "ur35965350", "first": 5 }, "OtherProfileUserListsQuery": { "urConst": "ur35965350", "first": 5 }, "OtherProfileUserNameListQuery": { "listId": "ls000024319", "first": 3, "sortBy": "BIRTH_DATE", "sortOrder": "ASC" }, "OtherProfileUserTitleListQuery": { "listId": "ls055592025", "first": 5, "sortBy": "BOX_OFFICE_GROSS_DOMESTIC", "sortOrder": "ASC" }, "OtherProfileWatchedTitlesQuery": { "urConst": "ur168759032", "first": 3 }, "OtherProfileWatchlistSearchQuery": { "urConst": "ur168759032", "first": 3, "sortBy": "BOX_OFFICE_GROSS_DOMESTIC", "sortOrder": "ASC" }, "PopularInterestsQuery": { "first": 50 }, "PopularTitlesQuery": { "first": 5 }, "PopularTitlesSupportInfoQuery": { "ids": ["tt0133093"] }, "PrivacyDirectivesQuery": {}, "PrivacyPromptQuery": {}, "PromotedVideoAdQuery": { "adParametersApp": { "deviceId": "A7jTJi66vkzzqr3KMycQm14", "deviceInfo": { "make": "Redmi", "model": "Redmi Note 9 Pro", "os": "android" }, "idfa": "3f27e3ad-108b-4fba-83c5-9180b99f3c65", "pageType": "video", "subPageType": "video", "userAgent": "Mozilla/5.0 (Linux; Android 12; Redmi Note 9 Pro Build/SKQ1.211019.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/158.0.8127.92 Mobile Safari/537.36 IMDb/9.3.8.109380300 (Redmi|Redmi Note 9 Pro; Android 31; Redmi) IMDb-flg/9.3.8 (1080,2400,397,395) IMDb-var/app-andr-ph", "viewportSize": { "height": 2168, "width": 1080 } } }, "RatingsInsightsQuery": { "inputs": [{ "first": 5, "type": "INTERESTS" }], "profileId": "p.gaiuy3yakwcinlyeks5n5pipmi" }, "RecentVideosQuery": { "first": 5 }, "RelatedUserListsQuery": { "itemId": "nm3154303", "first": 20 }, "RunwayGalleryImagesJumpToQuery": { "id": "rg1859820288", "first": 5 }, "RunwayGalleryImagesQuery": { "id": "rg1859820288", "limit": 5 }, "ShowtimesByTheaterQuery": { "cinemaId": "ci0011588", "startTime": "{hoy}T00:00:00Z", "endTime": "{hoy+1}T00:00:00Z", "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "first": 3, "fetchCinema": true, "isLoggedIn": false }, "ShowtimesByTitleQuery": { "titleId": "tt21357150", "startTime": "{hoy}T00:00:00Z", "endTime": "{hoy+7}T00:00:00Z", "location": { "postalCode": { "postalCode": "10001", "country": "US" }, "radiusInMeters": 1e4 }, "first": 3, "fetchTitle": true, "isLoggedIn": false }, "SimilarInterestsQuery": { "id": "in0000015", "first": 5 }, "SingleImageQuery": { "imageId": "rm1236463362" }, "StreamingPicksQuery": { "limit": 25, "providerIds": ["amzn1.imdb.w2w.provider.prime_video.PRIME"] }, "StreamingTitlesProvidersQuery": { "platformId": "ANDROID" }, "ThirdPartyAdsEligibilityQuery": {}, "TitleAkasQuery": { "id": "tt0133093", "limit": 5 }, "TitleAlternateVersionsQuery": { "id": "tt0133093", "number": 5 }, "TitleAutoStartHeroVideoIdsQuery": { "tconst": "tt1160419", "firstPrimary": 2, "firstSecondary": 25 }, "TitleAwardsQuery": { "tConst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleAwardsSummaryQuery": { "tconst": "tt0133093" }, "TitleBaseQuery": { "id": "tt0133093" }, "TitleBoxOfficeSummaryQuery": { "id": "tt1160419" }, "TitleCastListQuery": { "tConst": "tt0133093", "limit": 5 }, "TitleChartGenreTeaserPostersQuery": { "titleType": "ALL", "genre1": "", "genre2": "", "genre3": "" }, "TitleChartRankingsQuery": { "first": 5, "input": { "rankingsChartType": "BOTTOM_100" } }, "TitleConnectionCategoriesQuery": { "id": "tt0133093" }, "TitleConnectionsQuery": { "id": "tt0133093", "first": 5 }, "TitleCountriesOfOriginQuery": { "id": "tt0133093", "limit": 5 }, "TitleCrazyCreditsQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleCriticReviewsQuery": { "id": "tt0133093", "first": 5 }, "TitleCriticsReviewSummaryQuery": { "id": "tt0133093" }, "TitleDetailsQuery": { "id": "tt1160419" }, "TitleDidYouKnowQuery": { "id": "tt0133093" }, "TitleDirectorsQuery": { "tconst": "tt0944947" }, "TitleEpisodesBySeasonQuery": { "tconst": "tt0133093", "season": "1", "first": 5 }, "TitleEpisodesRolesQuery": { "tConst": "tt0133093", "nConst": "nm0000206", "titleCreditsV2Filter": {}, "nameCreditsV2Filter": {}, "nameEpisodeCreditsFilter": {} }, "TitleExtendedDetailsQuery": { "id": "tt0944947", "isRedux": false }, "TitleFaqQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleFilmingLocationsQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleGenresQuery": { "id": "tt0133093" }, "TitleGoofsQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleHeroVideosAndImagesQuery": { "tConst": "tt1160419" }, "TitleImageUploadEligibilityQuery": { "tconst": "tt0133093" }, "TitleImagesJumpToQuery": { "tConst": "tt0133093", "first": 5 }, "TitleImagesQuery": { "tConst": "tt1160419", "limit": 25 }, "TitleInterestsQuery": { "tconst": "tt0133093", "first": 5 }, "TitleJobCategoriesQuery": { "id": "tt0133093", "limit": 5 }, "TitleJobCategoryQuery": { "tConst": "tt0133093", "limit": 5, "titleCreditsV2Filter": {} }, "TitleKeywordsQuery": { "id": "tt1160419", "limit": 5, "filter": ["plot-timeframe", "plot-detail", "mood", "subgenre"] }, "TitleMetacriticQuery": { "tconst": "tt0133093" }, "TitleMoreLikeThisQuery": { "id": "tt0133093" }, "TitleParentsGuideFullQuery": { "id": "tt0133093", "contributionContext": { "returnUrl": "" } }, "TitleParentsGuideSummaryQuery": { "id": "tt0133093" }, "TitlePlotQuery": { "id": "tt0133093" }, "TitlePlotSynopsisQuery": { "tconst": "tt0133093", "first": 5, "after": "tt0133093", "contributionContext": { "returnUrl": "" } }, "TitlePlotsQuery": { "tconst": "tt0133093", "first": 5, "after": "tt0133093", "contributionContext": { "returnUrl": "" } }, "TitlePrincipalCreditsQuery": { "tconst": "tt0133093" }, "TitleQuickLinksQuery": { "id": "tt1160419" }, "TitleQuotesQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleRatingsBatchQuery": { "tconsts": ["tt0133093"] }, "TitleRatingsQuery": { "tconst": "tt0133093", "includeTitleBase": false, "includeUserRating": false }, "TitleReduxOverviewQuery": { "id": "tt1160419" }, "TitleRelatedInterestsQuery": { "tconst": "tt1160419", "first": 100 }, "TitleRelatedNewsQuery": { "tconst": "tt0944947", "limit": 2, "after": "" }, "TitleReleaseDatesQuery": { "tconst": "tt0133093", "first": 5, "after": "tt0133093" }, "TitleReleaseExpectationQuery": { "id": "tt0133093", "first": 5, "day": 15, "month": 12, "year": 2026 }, "TitleSeasonsQuery": { "tconst": "tt0133093", "first": 5 }, "TitleSoundtracksQuery": { "tconst": "tt0133093", "first": 5 }, "TitleSpokenLanguagesQuery": { "id": "tt0944947", "limit": 1 }, "TitleStorylineQuery": { "id": "tt0944947", "contributionContext": { "returnUrl": "imdb://close_webview" } }, "TitleTaglinesQuery": { "id": "tt0133093", "number": 5 }, "TitleTechnicalSpecificationsQuery": { "tconst": "tt0133093" }, "TitleTopCastAndCrewQuery": { "id": "tt0133093", "topCastLimit": 5 }, "TitleTrailersForPlotSummaryPageQuery": { "tconst": "tt0133093" }, "TitleTriviaQuery": { "tconst": "tt0133093", "limit": 5, "after": "tt0133093" }, "TitleUserReviewsQuery": { "tConst": "tt0133093", "sort": { "by": "HELPFULNESS_SCORE", "order": "DESC" }, "after": "" }, "TitleUserReviewsSummaryQuery": { "id": "tt1160419", "themeLimit": 10, "featuredReviewsLimit": 5 }, "TitleVideoPlaylistQuery": { "id": "tt0133093", "first": 5 }, "TitleVideosQuery": { "id": "tt0133093", "first": 5 }, "TitleWatchOptionsByCategoryQuery": { "tconst": "tt0133093", "platformLinkFormatId": "ANDROID", "platformId": "ANDROID" }, "TitlesNonPersistedMetadataQuery": { "tconsts": ["tt34491649", "tt32558705", "tt34966140", "tt38077943", "tt38773219", "tt32432428", "tt33764258", "tt12042730", "tt11995650", "tt40564737"], "includeUserRating": false }, "TitlesPersistedMetadataQuery": { "tconsts": ["tt34491649", "tt32558705", "tt34966140", "tt38077943", "tt38773219", "tt32432428", "tt33764258", "tt12042730", "tt11995650", "tt40564737"], "platformLinkFormatId": "ANDROID", "filter": { "countries": ["US"], "wideRelease": "WIDE_RELEASE_ONLY" }, "watchLocation": { "latLong": { "lat": "34.10", "long": "-118.33" } }, "includeWatchOptions": true, "platformId": "ANDROID", "numReleaseDates": 5 }, "TitlesQuery": { "tconsts": ["tt0133093"] }, "Top10TitleATSQuery": {}, "TopGrossingReleasesQuery": { "first": 10 }, "TopMeterNamesQuery": { "first": 50 }, "TopMeterTitlesQuery": { "first": 100, "filter": { "topMeterTitlesType": "MOVIE" } }, "TopPicksQuery": { "first": 50 }, "TopTrendingVideoTrailersQuery": { "first": 25 }, "TrendingTrailersQuery": { "first": 5 }, "UserConsentQuery": {}, "UserListImagesQuery": { "listId": "ls055592025", "first": 5 }, "UserListQuery": { "id": "ls000024319", "first": 3 }, "UserProfileBadgesQuery": { "first": 5, "userId": "ur35965350" }, "UserProfileBasicInfoQuery": { "pConst": "p.gaiuy3yakwcinlyeks5n5pipmi" }, "UserRatedTitlesQuery": { "first": 3, "userId": "ur168759032", "includeUserRating": false }, "UserReviewsQuery": { "first": 3, "input": { "userId": "ur35965350" } }, "VerticalVideoFeedQuery": { "first": 5 }, "VideoAdFeedbackUrlQuery": { "videoAdXml": "vi2555431705" }, "VideoPlaybackBatchQuery": { "viConsts": ["vi667470361", "vi1120389913", "vi1383778585", "vi652921113", "vi3148138777", "vi3065759257", "vi2746336793", "vi3011168025", "vi856213273", "vi2122827033", "vi716685849", "vi462209817", "vi3980640281", "vi2730344473", "vi685162265", "vi1133492761", "vi4271880729", "vi4255103513", "vi1867691289", "vi2442115097", "vi3134966297", "vi4244621849", "vi2188299033", "vi2613627673", "vi2729888537"], "videoAdParametersApp": { "adParameters": { "pageType": "video", "subPageType": "inline", "userAgent": "Mozilla/5.0 (Linux; Android 12; Redmi Note 9 Pro Build/SKQ1.211019.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/158.0.8127.92 Mobile Safari/537.36 IMDb/9.3.8.109380300 (Redmi|Redmi Note 9 Pro; Android 31; Redmi) IMDb-flg/9.3.8 (1080,2400,397,395) IMDb-var/app-andr-ph", "viewportSize": { "height": 2168, "width": 1080 } }, "deviceParameters": { "deviceId": "A7jTJi66vkzzqr3KMycQm14", "deviceInfo": { "make": "Redmi", "model": "Redmi Note 9 Pro", "os": "android" }, "idfa": "3f27e3ad-108b-4fba-83c5-9180b99f3c65" } }, "showPreRoll": true, "includeCaptions": true }, "VideoPlaybackQuery": { "id": "vi2555431705", "videoAdParametersApp": { "adParameters": {}, "deviceParameters": { "deviceInfo": { "make": "", "model": "", "os": "" } } }, "showPreRoll": false, "includeCaptions": false }, "VideoReactionsSummaryQuery": { "ids": ["vi1220659737", "vi1254738457", "vi1305070105", "vi1355336217", "vi1556204057", "vi1810811417", "vi281201177", "vi382323225", "vi3972450841", "vi650693145", "vi701024793", "vi784910873", "vi818465305", "vi885574169"] }, "VideoTitleInformationWidgetQuery": { "id": "tt0133093" }, "VideosFromListQuery": { "lsConst": "ls055592025", "limit": 5 }, "WatchProvidersQuery": { "first": 5, "platformId": "ANDROID" } };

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
function dataLang() {
  const l = kino.config.get("language");
  if (l === "es" || l === "en") return l;
  return String(kino.lang || "es").toLowerCase().startsWith("en") ? "en" : "es";
}
function headers() {
  return {
    "x-imdb-client-name": "imdb-app-android",
    "x-imdb-client-version": APP_VERSION,
    "x-imdb-user-language": dataLang() === "en" ? "en-US" : "es-ES",
    "x-imdb-user-country": kino.config.get("country") || "US",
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
async function gql(query, variables = {}, { timeoutMs } = {}) {
  const json = await getJson(GRAPHQL, { method: "POST", headers: headers(), body: { json: { query, variables } }, ...timeoutMs ? { timeoutMs } : {} });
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
async function cached(key, ttlMs, fn) {
  key = `${key}|${dataLang()}|${kino.config.get("country") || "US"}`;
  const hit = kino.storage.get(key);
  if (hit != null) {
    try {
      return JSON.parse(hit);
    } catch (_) {
    }
  }
  const value = await fn();
  if (value !== void 0) {
    try {
      kino.storage.set(key, JSON.stringify(value), { ttlMs });
    } catch (e) {
      kino.log("imdb cache write failed", key, String(e && e.message));
    }
  }
  return value;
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
function fmtDate(iso2, lang2) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso2 || "");
  if (!m) return String(iso2 || "");
  const es = lang2 !== "en";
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
var QUERY = `query KinoMeta($id: ID!) { title(id: $id) {
  titleText { text } releaseYear { year }
  primaryImage { url } plot { plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;
var HALF_DAY = 12 * 3600 * 1e3;
var build = (t2) => {
  const ratings = [];
  const imdb = t2.ratingsSummary && t2.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t2.metacritic && t2.metacritic.metascore && t2.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const cast = (t2.principalCreditsV2 && t2.principalCreditsV2[0] && t2.principalCreditsV2[0].credits || []).slice(0, 20).map((c) => {
    const name = c.name && c.name.nameText && c.name.nameText.text;
    if (!name) return null;
    const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
    const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
    return { name, ...character && { character }, ...photo && { photo } };
  }).filter(Boolean);
  const secs = t2.runtime && t2.runtime.seconds;
  const poster = imageUrl(t2.primaryImage && t2.primaryImage.url, 600);
  const genres = (t2.titleGenres && t2.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean);
  const out = {
    title: t2.titleText && t2.titleText.text,
    overview: t2.plot && t2.plot.plotText && t2.plot.plotText.plainText,
    poster,
    backdrop: imageUrl(t2.primaryImage && t2.primaryImage.url, 1280),
    year: t2.releaseYear && t2.releaseYear.year != null ? String(t2.releaseYear.year) : void 0,
    genres,
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    ratings,
    cast
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
};
var meta = async (query) => {
  const id = query && query.ids && query.ids.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  return cached(`imdb.meta.${id}`, HALF_DAY, async () => {
    const data = await gql(QUERY, { id }, { timeoutMs: 5e3 });
    return data && data.title ? build(data.title) : null;
  });
};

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
  const out = { ...picked };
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
var watchButton = (imdbId, kind) => button(["D\xF3nde verlo", "Where to watch"], { go: { titleByIds: { imdb: imdbId, kind: kind === "series" ? "series" : "movie" } } }, { primary: true });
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
    children: (entries || []).slice(0, 16).map((e, i) => ({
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
var scroll = (body, pad, sk) => body.type === "ListView" || body.type === "SingleChildScrollView" ? { ...body, flex: 1, ...sk ? { key: scrollKey(sk) } : {} } : { type: "SingleChildScrollView", flex: 1, ...sk ? { key: scrollKey(sk) } : {}, children: [{ type: "Column", padding: pad, gap: 16, children: [body] }] };
var navBar = (nav, currentTab) => ({
  type: "NavigationBar",
  value: currentTab || nav[0].id,
  onChanged: "tab",
  items: nav.map((tb, i) => ({ key: tb.id, icon: tb.icon || TAB_ICONS[i % TAB_ICONS.length], ...loc("label", tb.label) }))
});
function scaffold(ctx, { title, body, tabs: tabs10, currentTab, back, scrollId, search: search2 = true } = {}) {
  const ts = tabs10 || [];
  const searchBtn = { type: "IconButton", icon: "search", ...lbl("Buscar", "Search"), onPressed: navTap("search") };
  const name = title || "KIMDb";
  if (isTv(ctx) && ctx.caps?.includes("immersive")) {
    const nav = ts.slice(0, 5);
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
    ...!back && !tv && ts.slice(0, 5).length >= 2 ? { bottomNavigationBar: navBar(ts.slice(0, 5), currentTab) } : {}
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
function dedupe(rows) {
  const seen = /* @__PURE__ */ new Set();
  return rows.map((r) => ({ ...r, items: r.items.filter((i) => !seen.has(i.id) && seen.add(i.id)) })).filter((r) => r.items.length);
}
async function load() {
  const [h, born, news2, ...rows] = await Promise.allSettled([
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
    rows: dedupe(rows.filter((r) => r.status === "fulfilled").map((r) => r.value)).map((r) => ({ ...r, items: r.items.slice(0, PER_ROW) })),
    born: born.status === "fulfilled" ? born.value : [],
    news: news2.status === "fulfilled" ? news2.value : []
  };
  if (!vm.hero && !vm.rows.length) throw kino.error("unavailable", "home empty", { userMessage: "IMDb no respondi\xF3. Prueba de nuevo en un momento." });
  return vm;
}
function view(vm, ctx) {
  const lang2 = ctx?.lang === "en" ? "en" : "es";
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
        entryList(vm.news.map((n) => ({ title: n.title, subtitle: [n.src, fmtDate(n.date, lang2)].filter(Boolean).join(" \xB7 "), onTap: navTap("article", { id: n.id }) })))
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

// src/screen/search.js
var search_exports = {};
__export(search_exports, {
  events: () => events3,
  routes: () => routes3,
  splitSuggest: () => splitSuggest,
  tabs: () => tabs3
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
function view3(vm, ctx) {
  const f = ctx?.route?.name === "search" ? { ...field, autofocus: true } : field;
  const out = [vm.q ? { ...f, value: vm.q } : f];
  if (vm.q && !vm.titles.length && !vm.people.length) out.push(empty(["Sin resultados", "No results"]));
  if (vm.people.length) out.push(personRow(["Personas", "People"], vm.people.map(fatPerson)));
  if (vm.titles.length) out.push(titleGridView(vm.titles.map(fat), { padded: false }));
  return { type: "Column", gap: 16, children: out };
}
var tabs3 = [{ id: "search", label: ["Buscar", "Search"], order: 5, icon: "search", load: async () => ({ q: "", titles: [], people: [] }), view: view3 }];
var routes3 = { search: { load: async () => ({ q: "", titles: [], people: [] }), view: view3 } };
var events3 = {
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
  events: () => events4,
  routes: () => routes4,
  tabs: () => tabs4
});
var PAGE2 = 20;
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
  const d = await op("NewsByCategoryQuery", { category: cat, first: PAGE2, after: after || null });
  const conn = d?.news;
  const items2 = (conn?.edges || []).map((e) => newsItem(e?.node)).filter(Boolean);
  const pi = conn?.pageInfo || {};
  return { items: items2, after: pi.hasNextPage ? s(pi.endCursor) : "" };
}
var load3 = async (cat) => {
  const p = await fetchPage(cat);
  return { cat, items: p.items, after: p.after, done: !p.after };
};
function view4(vm, ctx) {
  const lang2 = ctx?.lang;
  const entries = vm.items.map((it) => ({
    title: it.title,
    subtitle: [it.source, fmtDate(it.date, lang2)].filter(Boolean).join(" \xB7 "),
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
var tabs4 = [{
  id: "news",
  label: ["Noticias", "News"],
  order: 3,
  icon: "list",
  load: () => load3("TOP"),
  view: view4,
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
var routes4 = {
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
var events4 = {
  newsCategory: async (ev) => {
    const cat = CATS.some((c) => c.id === (ev.arg ?? ev.value)) ? ev.arg ?? ev.value : "TOP";
    return { state: saveVm(ev.state, tabKey("news"), await load3(cat)) };
  }
};

// src/screen/cinemas.js
var cinemas_exports = {};
__export(cinemas_exports, {
  events: () => events5,
  routes: () => routes5,
  tabs: () => tabs5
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
function dayLabel(day, lang2) {
  const en = lang2 === "en";
  const now = Date.now();
  if (day === iso(now).slice(0, 10)) return en ? "Today" : "Hoy";
  if (day === iso(now + DAY).slice(0, 10)) return en ? "Tomorrow" : "Ma\xF1ana";
  const [y, m, d] = day.split("-").map(Number);
  return `${WEEKDAYS[en ? "en" : "es"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${d}`;
}
function shows(byType, lang2) {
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
    return day ? `${dayLabel(day, lang2)} \u2014 ${types}` : types;
  }).join(" | ").slice(0, 500);
}
var view5 = (vm) => {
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
var tabs5 = [{ id: "cinemas", label: ["Cines", "Cinemas"], order: 4, icon: "tv", load: loadTheaters, view: view5 }];
var routes5 = {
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
      const lang2 = ctx?.lang || dataLang();
      const movies = edges(d?.advancedTitleSearch).map((n) => {
        const t2 = n.title || {};
        const title = (t2.ignoreUseGetUserPreferredTitleTxt || t2.ignoreUseGetUserPreferredTitleOrig)?.text;
        const times = shows(edges(t2.cinemaShowtimesByScreeningType).flatMap((e) => e.showtimesByScreeningType || []), lang2);
        return t2.id && title && times ? { id: t2.id, title: title.slice(0, 120), year: t2.releaseYear?.year, times } : null;
      }).filter(Boolean);
      return { name: s2(c.name?.text), addr: s2(c.location?.text), phone: s2(c.contactDetails?.phoneNumber), movies };
    },
    view: (vm) => vm.need ? view5(vm) : {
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
    view: (vm) => vm.need ? view5({ need: true }) : {
      type: "Column",
      gap: 12,
      children: [
        ...vm.title ? [{ type: "Text", text: vm.title, style: "h2" }] : [],
        vm.cinemas.length ? entryList(vm.cinemas.map((c) => ({ title: c.name + (c.dist ? ` \xB7 ${c.dist}` : ""), subtitle: c.times, onTap: navTap("theater", { id: c.id }) }))) : empty(["Sin funciones cerca", "No showtimes nearby"])
      ]
    }
  }
};
var events5 = {
  // Settings may be saved from the tab or from a theater/showtimes route showing the form: refresh both.
  cinemasSaved: async (ev) => {
    let patch = saveVm(ev.state, tabKey("cinemas"), await loadTheaters());
    const r = ev.route;
    if (r && routes5[r.name]) {
      const key = vmKey(r.name, r.params);
      patch = saveVm({ ...ev.state, ...patch }, key, await routes5[r.name].load(r.params || {}, ev), [key]);
    }
    return { state: patch };
  }
};

// src/screen/title.js
var title_exports = {};
__export(title_exports, {
  events: () => events6,
  routes: () => routes6,
  tabs: () => tabs6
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
var pick = (rows, want) => rows.map((r) => {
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
  let rows = await search(q, want.kind);
  if (Date.now() - t0 < WAIT_MS && !rows.some((r) => r.value.length) && want.originalTitle && want.title && norm(want.title) !== norm(want.originalTitle)) rows = await search(want.title, want.kind);
  return pick(rows, want);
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

// src/screen/blocks.js
var AMAZON2 = "https://m.media-amazon.com/images/M/";
var str2 = (v) => v == null ? "" : String(v);
var cut = (s3, n) => str2(s3).length > n ? str2(s3).slice(0, n - 1) + "\u2026" : str2(s3);
var loc2 = (field2, v) => Array.isArray(v) ? { [field2]: str2(v[0]), [field2 + "En"]: str2(v[1] ?? v[0]) } : { [field2]: str2(v) };
var T = (label, extra) => ({ type: "Text", ...loc2("text", label), ...extra });
var lg = (lang2) => lang2 === "en" ? "en" : "es";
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
var sectionTitle = (label, extra) => T(label, { style: "h3", ...extra });
function dataTable(rows, { head: head2, key, flex = [2, 3] } = {}) {
  const row = (cells, i) => ({ type: "TableRow", children: cells.map((c) => ({ type: "TableCell", ...loc2("text", c) })), key: `${key || "t"}-r${i}` });
  const all = head2 ? [head2, ...rows] : rows;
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
var fmt = (d, lang2) => d ? fmtDate(String(d).slice(0, 10), lg(lang2)) : "";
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
var reviewCard = (r, lang2, key) => ({
  type: "Card",
  variant: "outlined",
  key,
  gap: 8,
  children: [
    { type: "Row", gap: 8, children: [
      ...r.rating != null ? [{ type: "Badge", text: `\u2605 ${r.rating}`, color: "primary" }] : [],
      ...r.head ? [{ ...T(cut(r.head, 120), { style: "h5", maxLines: 2 }), flex: 1 }] : []
    ] },
    ...r.body ? [{ type: "Text", text: cut(r.body, 700), maxLines: 8 }] : [],
    { type: "Text", text: [r.by, fmt(r.date, lang2)].filter(Boolean).join(" \xB7 "), style: "caption", color: "muted" }
  ]
});
var newsCard = (n, lang2, key) => ({
  type: "Card",
  variant: "outlined",
  flush: true,
  key,
  onTap: navTap("article", { id: n.id }),
  children: [
    ...n.img ? [{ type: "Image", url: fullImg(n.img), aspect: "16:9", fit: "cover", alt: cut(n.t, 80) }] : [],
    { type: "Column", padding: 12, gap: 4, children: [
      { type: "Text", text: cut(n.t, 160), style: "h5", maxLines: 3 },
      { type: "Text", text: [n.s, fmt(n.d, lang2)].filter(Boolean).join(" \xB7 "), style: "caption", color: "muted", maxLines: 1 }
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
      { type: "Row", gap: 8, children: [{ ...T(c.cat, { style: "h4" }), flex: 1 }, { type: "Badge", text: SEV[c.sev] ? es : c.st || "\u2014", textEn: SEV[c.sev] ? en : c.st || "\u2014", color }] },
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
  const core = await gql(CORE, { id });
  const n = core.title;
  if (!n) throw kino.error("not_found", "title not found", { userMessage: "No encontramos ese t\xEDtulo en IMDb." });
  const base = titleItem(n) || { id, title: id, kind: "movie" };
  const [people, mine] = await Promise.all([peopleP, findInMyPlugins({ title: base.title, originalTitle: n.originalTitleText?.text, year: base.year, kind: base.kind })]);
  const p = people.title || {};
  const cast = (p.cast?.[0]?.credits || []).map((c) => personItem(c.name)).filter(Boolean).map(({ id: i, name, image }) => ({ id: i, name, image }));
  const castIds = new Set(cast.map((c) => c.id));
  const crew = (p.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name.id)) || [];
  const wide = edges(n.images).find((i) => i.width > i.height);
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
    ...mine.length ? { mine } : {}
  };
}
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
    { title: ["Banda sonora", "Soundtrack"], onTap: to("titleSoundtracks") }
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
var tabs6 = [];
var routes6 = {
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
var events6 = {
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

// src/screen/person.js
var person_exports = {};
__export(person_exports, {
  creditItems: () => creditItems,
  events: () => events7,
  routes: () => routes7,
  tabs: () => tabs7
});
var tabs7 = [];
var events7 = {};
var lang = (ctx) => ctx?.lang === "en" ? "en" : "es";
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
function view6(vm, ctx) {
  const l = lang(ctx);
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
      sub("Noticias", "News", "personNews", vm.id)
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
  const l = lang(ctx);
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
var viewNews = (vm, ctx) => !vm.items.length ? empty(["Sin noticias", "No news"]) : { type: "Row", wrap: true, gap: 12, children: vm.items.map((n, i) => ({ ...newsCard(n, lang(ctx), "pn" + i), span: { compact: 12, expanded: 4 } })) };
var routes7 = {
  person: { load: ({ id }) => load4(id), view: view6 },
  personBio: { load: loadBio, view: viewBio },
  personFilmography: { load: loadFilmography, view: viewFilmography },
  personAwards: { load: loadAwards, view: viewAwards },
  personTrivia: { load: loadTrivia, view: viewTrivia },
  personNews: { load: loadNews, view: viewNews }
};
Object.assign(events7, {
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
  events: () => events8,
  pageImages: () => pageImages,
  routes: () => routes8,
  tabs: () => tabs8
});
var tabs8 = [];
var PAGE3 = 24;
var isName = (p) => p.kind === "name";
var SORT = { by: "DATE", order: "DESC" };
var TTL2 = 30 * 60 * 1e3;
var ownerName = (p) => cached("imdb:media:name:" + p.id, TTL2, async () => {
  const d = isName(p) ? (await gql("query($id: ID!) { name(id: $id) { nameText { text } } }", { id: p.id })).name?.nameText : (await gql("query($id: ID!) { title(id: $id) { titleText { text } } }", { id: p.id })).title?.titleText;
  return d?.text || "";
}).catch(() => "");
var heading = (n) => n ? [{ type: "Text", text: n, style: "h3" }] : [];
var pageImages = (p, after, opts = {}) => cached(`imdb:media:img:${p.kind}:${p.id}:${after || ""}`, TTL2, async () => {
  const d = isName(p) ? (await op("NameImagesQuery", { id: p.id, limit: PAGE3, ...after ? { after } : {} }, opts)).name : (await op("TitleImagesQuery", { ...examples_default.TitleImagesQuery, tConst: p.id, limit: PAGE3, ...after ? { after } : {} }, opts)).title;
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
var mapVideo = (n) => ({
  id: n.id,
  t: n.name?.value || n.primaryTitle?.titleText?.text || "",
  s: [n.primaryTitle?.ignoreUseGetUserPreferredTitleTxt?.text || n.primaryTitle?.titleText?.text, fmtRuntime(n.runtime?.value)].filter(Boolean).join(" \xB7 "),
  th: n.thumbnail?.url ? imageUrl(n.thumbnail.url, 240) : ""
});
var videosRoute = {
  load: async (p) => ({
    name: await ownerName(p),
    items: await cached(`imdb:media:vid:${p.kind}:${p.id}`, TTL2, async () => {
      const d = isName(p) ? (await op("NameVideosQuery", { id: p.id, first: PAGE3, sort: SORT })).name?.videos : (await op("TitleVideosQuery", { id: p.id, first: PAGE3, sort: SORT })).title?.videoStrip;
      return edges(d).map(mapVideo).filter((v) => v.id);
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
var routes8 = { gallery: galleryRoute, videos: videosRoute, trailer: trailerRoute };
var events8 = {};

// src/screen/index.js
var MODS = [home_exports, rankings_exports, search_exports, news_exports, cinemas_exports, title_exports, person_exports, media_exports];
var tabs9 = [];
var routes9 = {};
var events9 = {};
function collect(mods) {
  tabs9 = mods.flatMap((m) => m.tabs || []).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  routes9 = Object.assign({}, ...mods.map((m) => m.routes || {}));
  events9 = Object.assign({}, ...mods.map((m) => m.events || {}));
  setFirstTab(tabs9[0]?.id);
}
collect(MODS);
var rootRoute = { name: "main", params: {} };
var keyOfRoute = (route, state) => {
  if (!route || route.name === "main") return tabKey(state.tab || tabs9[0]?.id);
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
var defaultTab = () => tabs9[0];
var tabById = (id) => tabs9.find((x) => x.id === id) || defaultTab();
async function loadTab(ev, id, started) {
  const tb = tabById(id);
  if (!tb) return null;
  const state = ev.state || {};
  const model = await (started || tb.load(ctxOf(ev, rootRoute)));
  return { tab: tb.id, loaded: true, ...put(state, tabKey(tb.id), model, [keyOfRoute(ev.route, state)]) };
}
async function openRoute(ev, name, params, { push = true, force = false, started } = {}) {
  const r = routes9[name];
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
    const r = routes9[route.name];
    const vm2 = state.vm?.[vmKey(route.name, route.params)];
    const body2 = !r ? empty(["Pantalla no disponible", "Screen not available"]) : vm2 == null ? errorView(["Toca para recargar", "Tap to reload"]) : r.view(vm2, ctx);
    return scaffold(ctx, { title: vm2 != null && r?.title ? r.title(vm2, ctx) : void 0, body: body2, back: true, scrollId: vmKey(route.name, route.params), search: route.name !== "search" });
  }
  const tb = tabById(state.tab);
  const tabList = tabs9.map((x) => ({ id: x.id, label: x.label, icon: x.icon }));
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
        const name = args?.route || (ev.route?.name !== "main" && routes9[ev.route?.name] ? ev.route.name : null);
        if (name) {
          const params = args?.route ? args.params : args?.params ?? ev.route.params ?? {};
          const tb = tabById(state.tab);
          const tabP = tb ? (async () => tb.load(ctxOf(ev, rootRoute)))() : void 0;
          const r = routes9[name];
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
        const r = routes9[a.route];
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
        const h = events9[ev.name];
        return h ? await h(ev, ctxOf(ev)) : null;
      }
    }
  } catch (e) {
    return { ...failToast(e), ...ev.name === "open" || ev.name === "retry" || ev.name === "tab" ? { state: { err: true } } : {} };
  }
}
export {
  browse,
  categories,
  episodes,
  home,
  meta,
  resolve,
  screen,
  screenEvent,
  widget
};
