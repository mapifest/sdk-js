export enum MediaKind {
  AUDIO = 'AUDIO',
  DOCUMENT = 'DOCUMENT',
  IMAGE = 'IMAGE',
  MODEL = 'MODEL',
  VIDEO = 'VIDEO',
}

export enum OfflineLevel {
  SOFT = 'soft',
  HARD = 'hard',
}

export enum TimeTableEntryKind {
  DATED = 'DATED',
  RECURRING = 'RECURRING',
}

export enum PlaceKind {
  POINT = 'POINT',
  AREA = 'AREA',
}

export enum PlaceShapeKind {
  RECTANGLE = 'RECTANGLE',
  POLYGON = 'POLYGON',
  CIRCLE = 'CIRCLE',
}

export enum RoutePointKind {
  PLACE = 'PLACE',
  WAYPOINT = 'WAYPOINT',
}

export enum StrokeStyle {
  SOLID = 'SOLID',
  DASHED = 'DASHED',
  DOTTED = 'DOTTED',
}

export enum MigrationOutcome {
  MIGRATED = 'MIGRATED',
  CURRENT = 'CURRENT',
  REFUSED = 'REFUSED',
}

export enum Weekday {
  MONDAY = 'MONDAY',
  TUESDAY = 'TUESDAY',
  WEDNESDAY = 'WEDNESDAY',
  THURSDAY = 'THURSDAY',
  FRIDAY = 'FRIDAY',
  SATURDAY = 'SATURDAY',
  SUNDAY = 'SUNDAY',
}

export enum RoutingMode {
  PEDESTRIAN = 'PEDESTRIAN',
  BICYCLE = 'BICYCLE',
  AUTO = 'AUTO',
  OTHER = 'OTHER',
}

export enum RoutingProvider {
  VALHALLA = 'VALHALLA',
  NATIVE = 'NATIVE',
}

export enum MapifestMessageKind {
  MESSAGE = 'MESSAGE',
  NOTIFICATION = 'NOTIFICATION',
}

export enum ReceiverKind {
  USER = 'USER',
  GROUP = 'GROUP',
}

export enum ApiTokenScope {
  READ = 'READ',
  WRITE = 'WRITE',
  PUBLISH = 'PUBLISH',
  ADMIN_UI = 'ADMIN_UI',
  ADMIN = 'ADMIN',
}

export enum AnalyticsEventApplication {
  MAP_ZOOM_IN = 'map-zoom-in',
  MAP_ZOOM_OUT = 'map-zoom-out',
  MAP_RECENTER = 'map-recenter',
  MAP_SAVED_VIEW = 'map-saved-view',
  MAP_CLUSTER_CLICK = 'map-cluster-click',
  MAP_PLACE_CLICK = 'map-place-click',

  LOCATION_FIND = 'location-find',
  LOCATION_FOUND = 'location-found',

  SEARCH_OPEN = 'search-open',
  SEARCH_RESULT_CLICK = 'search-result-click',

  THEME_TOGGLE = 'theme-toggle',

  INSTALL_PROMPT = 'install-prompt',
  INSTALL_ANSWER = 'install-answer',

  NAV_FAVORITES_OPEN = 'nav-favorites-open',
  NAV_PLACE_CLICK = 'nav-place-click',

  FAVORITE_TOGGLE = 'favorite-toggle',
  FAVORITES_DRAWER_CLOSE = 'favorites-drawer-close',
  FAVORITES_PLACE_NAVIGATE = 'favorites-place-navigate',

  SHARE_FACEBOOK = 'share-facebook',
  SHARE_X = 'share-x',
  SHARE_COPY_LINK = 'share-copy-link',
  SHARE_NATIVE = 'share-native',
  SHARE_QR = 'share-qr',

  TIMETABLE_TOGGLE = 'timetable-toggle',

  ABOUT_OPEN = 'about-open',

  PAGE_LOAD = 'page-load',
}

export enum InstallAnswer {
  YES = 'yes',
  NO = 'no',
  NEVER = 'never',
}
