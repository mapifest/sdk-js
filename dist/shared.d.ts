import { z } from "zod";
export declare enum MediaKind {
  AUDIO = "AUDIO",
  DOCUMENT = "DOCUMENT",
  IMAGE = "IMAGE",
  MODEL = "MODEL",
  VIDEO = "VIDEO"
}
export declare enum OfflineLevel {
  SOFT = "soft",
  HARD = "hard"
}
export declare enum TimeTableEntryKind {
  DATED = "DATED",
  RECURRING = "RECURRING"
}
export declare enum PlaceKind {
  POINT = "POINT",
  AREA = "AREA"
}
export declare enum PlaceShapeKind {
  RECTANGLE = "RECTANGLE",
  POLYGON = "POLYGON",
  CIRCLE = "CIRCLE"
}
export declare enum RoutePointKind {
  PLACE = "PLACE",
  WAYPOINT = "WAYPOINT"
}
export declare enum StrokeStyle {
  SOLID = "SOLID",
  DASHED = "DASHED",
  DOTTED = "DOTTED"
}
export declare enum MigrationOutcome {
  MIGRATED = "MIGRATED",
  CURRENT = "CURRENT",
  REFUSED = "REFUSED"
}
export declare enum Weekday {
  MONDAY = "MONDAY",
  TUESDAY = "TUESDAY",
  WEDNESDAY = "WEDNESDAY",
  THURSDAY = "THURSDAY",
  FRIDAY = "FRIDAY",
  SATURDAY = "SATURDAY",
  SUNDAY = "SUNDAY"
}
export declare enum RoutingMode {
  PEDESTRIAN = "PEDESTRIAN",
  BICYCLE = "BICYCLE",
  AUTO = "AUTO",
  OTHER = "OTHER"
}
export declare enum RoutingProvider {
  VALHALLA = "VALHALLA",
  NATIVE = "NATIVE"
}
export declare enum MapifestMessageKind {
  MESSAGE = "MESSAGE",
  NOTIFICATION = "NOTIFICATION"
}
export declare enum ReceiverKind {
  USER = "USER",
  GROUP = "GROUP"
}
export declare enum ApiTokenScope {
  READ = "READ",
  WRITE = "WRITE",
  PUBLISH = "PUBLISH",
  ADMIN_UI = "ADMIN_UI",
  ADMIN = "ADMIN"
}
export declare enum AnalyticsEventApplication {
  MAP_ZOOM_IN = "map-zoom-in",
  MAP_ZOOM_OUT = "map-zoom-out",
  MAP_RECENTER = "map-recenter",
  MAP_SAVED_VIEW = "map-saved-view",
  MAP_CLUSTER_CLICK = "map-cluster-click",
  MAP_PLACE_CLICK = "map-place-click",
  LOCATION_FIND = "location-find",
  LOCATION_FOUND = "location-found",
  SEARCH_OPEN = "search-open",
  SEARCH_RESULT_CLICK = "search-result-click",
  THEME_TOGGLE = "theme-toggle",
  INSTALL_PROMPT = "install-prompt",
  INSTALL_ANSWER = "install-answer",
  NAV_FAVORITES_OPEN = "nav-favorites-open",
  NAV_PLACE_CLICK = "nav-place-click",
  FAVORITE_TOGGLE = "favorite-toggle",
  FAVORITES_DRAWER_CLOSE = "favorites-drawer-close",
  FAVORITES_PLACE_NAVIGATE = "favorites-place-navigate",
  SHARE_FACEBOOK = "share-facebook",
  SHARE_X = "share-x",
  SHARE_COPY_LINK = "share-copy-link",
  SHARE_NATIVE = "share-native",
  SHARE_QR = "share-qr",
  TIMETABLE_TOGGLE = "timetable-toggle",
  ABOUT_OPEN = "about-open",
  PAGE_LOAD = "page-load"
}
export declare enum InstallAnswer {
  YES = "yes",
  NO = "no",
  NEVER = "never"
}
export declare enum StyleCategory {
  BASEMAPKIT = "basemapkit",
  MAPIFEST = "mapifest",
  PROTOMAPS = "protomaps",
  RASTER = "raster"
}
export type AnalyticsEventApplicationData = {
  [AnalyticsEventApplication.LOCATION_FOUND]: {
    longitude: number;
    latitude: number;
  };
  [AnalyticsEventApplication.INSTALL_ANSWER]: {
    answer: InstallAnswer;
  };
};
export type AnalyticsEventApplicationWithData = keyof AnalyticsEventApplicationData;
export type AnalyticsEventApplicationWithoutData = Exclude<AnalyticsEventApplication, AnalyticsEventApplicationWithData>;
declare namespace schemas_d_exports {
  export { MAPPLICATION_SCHEMA_VERSION, areaPlace, authoredRoute, buildMeta, buildPlan, mapifestMessage, mapplication, mapplicationForBuild, mapplicationMap, mapplicationMeta, mapplicationMigration, mapplicationPwa, mapplicationWithMeta, newAppSettings, place, placeShape, pointPlace, publishedMapplication, publishedMeta, routeCard, routeLeg, routePoint, semver, sendNotificationInput, withheldEvents };
}
declare const placeShape: z.ZodDiscriminatedUnion<[z.ZodObject<{
  kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
  bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
}, z.core.$strip>, z.ZodObject<{
  kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
  coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strip>, z.ZodObject<{
  kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
  center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  radius: z.ZodNumber;
}, z.core.$strip>], "kind">;
declare const pointPlace: z.ZodObject<{
  id: z.ZodString;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  listInNavigation: z.ZodOptional<z.ZodBoolean>;
  kind: z.ZodLiteral<PlaceKind.POINT>;
  coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  icon: z.ZodObject<{
    url: z.ZodString;
    size: z.ZodNumber;
  }, z.core.$strip>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
}, z.core.$strip>;
declare const areaPlace: z.ZodObject<{
  id: z.ZodString;
  stroke: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  strokeWidth: z.ZodOptional<z.ZodNumber>;
  strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
  strokeOpacity: z.ZodOptional<z.ZodNumber>;
  fill: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  fillOpacity: z.ZodOptional<z.ZodNumber>;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  listInNavigation: z.ZodOptional<z.ZodBoolean>;
  kind: z.ZodLiteral<PlaceKind.AREA>;
  shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
    bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
  }, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
    coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
  }, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    radius: z.ZodNumber;
  }, z.core.$strip>], "kind">;
}, z.core.$strip>;
declare const place: z.ZodDiscriminatedUnion<[z.ZodObject<{
  id: z.ZodString;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  listInNavigation: z.ZodOptional<z.ZodBoolean>;
  kind: z.ZodLiteral<PlaceKind.POINT>;
  coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  icon: z.ZodObject<{
    url: z.ZodString;
    size: z.ZodNumber;
  }, z.core.$strip>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
}, z.core.$strip>, z.ZodObject<{
  id: z.ZodString;
  stroke: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  strokeWidth: z.ZodOptional<z.ZodNumber>;
  strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
  strokeOpacity: z.ZodOptional<z.ZodNumber>;
  fill: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  fillOpacity: z.ZodOptional<z.ZodNumber>;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  listInNavigation: z.ZodOptional<z.ZodBoolean>;
  kind: z.ZodLiteral<PlaceKind.AREA>;
  shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
    bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
  }, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
    coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
  }, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    radius: z.ZodNumber;
  }, z.core.$strip>], "kind">;
}, z.core.$strip>], "kind">;
declare const routePoint: z.ZodDiscriminatedUnion<[z.ZodObject<{
  kind: z.ZodLiteral<RoutePointKind.PLACE>;
  id: z.ZodUUID;
  placeId: z.ZodString;
  coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
}, z.core.$strip>, z.ZodObject<{
  kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
  id: z.ZodUUID;
  coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
}, z.core.$strip>], "kind">;
declare const routeLeg: z.ZodObject<{
  id: z.ZodUUID;
  mode: z.ZodEnum<typeof RoutingMode>;
  path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strip>;
declare const routeCard: z.ZodObject<{
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
}, z.core.$strip>;
declare const authoredRoute: z.ZodObject<{
  id: z.ZodString;
  stroke: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  strokeWidth: z.ZodOptional<z.ZodNumber>;
  strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
  strokeOpacity: z.ZodOptional<z.ZodNumber>;
  title: z.ZodString;
  points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<RoutePointKind.PLACE>;
    id: z.ZodUUID;
    placeId: z.ZodString;
    coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  }, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
    id: z.ZodUUID;
    coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  }, z.core.$strip>], "kind">>;
  legs: z.ZodArray<z.ZodObject<{
    id: z.ZodUUID;
    mode: z.ZodEnum<typeof RoutingMode>;
    path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
  }, z.core.$strip>>;
  card: z.ZodOptional<z.ZodObject<{
    description: z.ZodOptional<z.ZodString>;
    media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.AUDIO>;
      bitrate: z.ZodOptional<z.ZodInt>;
      channelLayout: z.ZodOptional<z.ZodString>;
      channels: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      sampleRate: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.VIDEO>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      loop: z.ZodOptional<z.ZodBoolean>;
      autoplay: z.ZodOptional<z.ZodBoolean>;
      muted: z.ZodOptional<z.ZodBoolean>;
      fit: z.ZodOptional<z.ZodEnum<{
        contain: "contain";
        cover: "cover";
      }>>;
      bitrate: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      frameRate: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.DOCUMENT>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.MODEL>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      heading: z.ZodOptional<z.ZodNumber>;
      scale: z.ZodOptional<z.ZodNumber>;
      altitude: z.ZodOptional<z.ZodNumber>;
      hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
      bytes: z.ZodInt;
      triangles: z.ZodInt;
      size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
      animations: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        seconds: z.ZodNumber;
      }, z.core.$strip>>;
      credit: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">>;
    timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodUUID;
      startTime: z.ZodISODateTime;
      endTime: z.ZodISODateTime;
      kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodUUID;
      kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
      title: z.ZodOptional<z.ZodString>;
      description: z.ZodOptional<z.ZodString>;
      days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
      opens: z.ZodString;
      closes: z.ZodString;
      validFrom: z.ZodOptional<z.ZodISODate>;
      validThrough: z.ZodOptional<z.ZodISODate>;
    }, z.core.$strip>], "kind">>;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const mapplicationMap: z.ZodObject<{
  center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  initialZoom: z.ZodInt;
  places: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodUUID;
      startTime: z.ZodISODateTime;
      endTime: z.ZodISODateTime;
      kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodUUID;
      kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
      title: z.ZodOptional<z.ZodString>;
      description: z.ZodOptional<z.ZodString>;
      days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
      opens: z.ZodString;
      closes: z.ZodString;
      validFrom: z.ZodOptional<z.ZodISODate>;
      validThrough: z.ZodOptional<z.ZodISODate>;
    }, z.core.$strip>], "kind">>;
    preloadMapImage: z.ZodOptional<z.ZodObject<{
      center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      zoom: z.ZodNumber;
      bearing: z.ZodNumber;
      pitch: z.ZodNumber;
      width: z.ZodInt;
      height: z.ZodInt;
      ratio: z.ZodInt;
      blur: z.ZodNumber;
      quality: z.ZodInt;
      styles: z.ZodObject<{
        main: z.ZodObject<{
          category: z.ZodEnum<typeof StyleCategory>;
          key: z.ZodString;
        }, z.core.$strip>;
        dark: z.ZodOptional<z.ZodObject<{
          category: z.ZodEnum<typeof StyleCategory>;
          key: z.ZodString;
        }, z.core.$strip>>;
      }, z.core.$strip>;
      display: z.ZodPrefault<z.ZodObject<{
        globe: z.ZodDefault<z.ZodBoolean>;
        labels: z.ZodDefault<z.ZodBoolean>;
        staticPois: z.ZodDefault<z.ZodBoolean>;
        buildings3d: z.ZodDefault<z.ZodBoolean>;
        terrain3d: z.ZodDefault<z.ZodBoolean>;
      }, z.core.$strip>>;
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    listInNavigation: z.ZodOptional<z.ZodBoolean>;
    kind: z.ZodLiteral<PlaceKind.POINT>;
    coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    icon: z.ZodObject<{
      url: z.ZodString;
      size: z.ZodNumber;
    }, z.core.$strip>;
    media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.AUDIO>;
      bitrate: z.ZodOptional<z.ZodInt>;
      channelLayout: z.ZodOptional<z.ZodString>;
      channels: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      sampleRate: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.VIDEO>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      loop: z.ZodOptional<z.ZodBoolean>;
      autoplay: z.ZodOptional<z.ZodBoolean>;
      muted: z.ZodOptional<z.ZodBoolean>;
      fit: z.ZodOptional<z.ZodEnum<{
        contain: "contain";
        cover: "cover";
      }>>;
      bitrate: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      frameRate: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.DOCUMENT>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.MODEL>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      heading: z.ZodOptional<z.ZodNumber>;
      scale: z.ZodOptional<z.ZodNumber>;
      altitude: z.ZodOptional<z.ZodNumber>;
      hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
      bytes: z.ZodInt;
      triangles: z.ZodInt;
      size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
      animations: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        seconds: z.ZodNumber;
      }, z.core.$strip>>;
      credit: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    stroke: z.ZodOptional<z.ZodObject<{
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodString>>>;
    strokeWidth: z.ZodOptional<z.ZodNumber>;
    strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
    strokeOpacity: z.ZodOptional<z.ZodNumber>;
    fill: z.ZodOptional<z.ZodObject<{
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodString>>>;
    fillOpacity: z.ZodOptional<z.ZodNumber>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.AUDIO>;
      bitrate: z.ZodOptional<z.ZodInt>;
      channelLayout: z.ZodOptional<z.ZodString>;
      channels: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      sampleRate: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.VIDEO>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      loop: z.ZodOptional<z.ZodBoolean>;
      autoplay: z.ZodOptional<z.ZodBoolean>;
      muted: z.ZodOptional<z.ZodBoolean>;
      fit: z.ZodOptional<z.ZodEnum<{
        contain: "contain";
        cover: "cover";
      }>>;
      bitrate: z.ZodOptional<z.ZodInt>;
      codec: z.ZodOptional<z.ZodString>;
      duration: z.ZodOptional<z.ZodNumber>;
      frameRate: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.DOCUMENT>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.MODEL>;
      poster: z.ZodOptional<z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      heading: z.ZodOptional<z.ZodNumber>;
      scale: z.ZodOptional<z.ZodNumber>;
      altitude: z.ZodOptional<z.ZodNumber>;
      hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
      bytes: z.ZodInt;
      triangles: z.ZodInt;
      size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
      animations: z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        seconds: z.ZodNumber;
      }, z.core.$strip>>;
      credit: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "kind">>;
    timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodUUID;
      startTime: z.ZodISODateTime;
      endTime: z.ZodISODateTime;
      kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodUUID;
      kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
      title: z.ZodOptional<z.ZodString>;
      description: z.ZodOptional<z.ZodString>;
      days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
      opens: z.ZodString;
      closes: z.ZodString;
      validFrom: z.ZodOptional<z.ZodISODate>;
      validThrough: z.ZodOptional<z.ZodISODate>;
    }, z.core.$strip>], "kind">>;
    preloadMapImage: z.ZodOptional<z.ZodObject<{
      center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      zoom: z.ZodNumber;
      bearing: z.ZodNumber;
      pitch: z.ZodNumber;
      width: z.ZodInt;
      height: z.ZodInt;
      ratio: z.ZodInt;
      blur: z.ZodNumber;
      quality: z.ZodInt;
      styles: z.ZodObject<{
        main: z.ZodObject<{
          category: z.ZodEnum<typeof StyleCategory>;
          key: z.ZodString;
        }, z.core.$strip>;
        dark: z.ZodOptional<z.ZodObject<{
          category: z.ZodEnum<typeof StyleCategory>;
          key: z.ZodString;
        }, z.core.$strip>>;
      }, z.core.$strip>;
      display: z.ZodPrefault<z.ZodObject<{
        globe: z.ZodDefault<z.ZodBoolean>;
        labels: z.ZodDefault<z.ZodBoolean>;
        staticPois: z.ZodDefault<z.ZodBoolean>;
        buildings3d: z.ZodDefault<z.ZodBoolean>;
        terrain3d: z.ZodDefault<z.ZodBoolean>;
      }, z.core.$strip>>;
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    listInNavigation: z.ZodOptional<z.ZodBoolean>;
    kind: z.ZodLiteral<PlaceKind.AREA>;
    shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
      kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
      bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
    }, z.core.$strip>, z.ZodObject<{
      kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
      coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strip>, z.ZodObject<{
      kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
      center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      radius: z.ZodNumber;
    }, z.core.$strip>], "kind">;
  }, z.core.$strip>], "kind">>;
  pois: z.ZodOptional<z.ZodNever>;
  routes: z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    stroke: z.ZodOptional<z.ZodObject<{
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodString>>>;
    strokeWidth: z.ZodOptional<z.ZodNumber>;
    strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
    strokeOpacity: z.ZodOptional<z.ZodNumber>;
    title: z.ZodString;
    points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      kind: z.ZodLiteral<RoutePointKind.PLACE>;
      id: z.ZodUUID;
      placeId: z.ZodString;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    }, z.core.$strip>, z.ZodObject<{
      kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
      id: z.ZodUUID;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    }, z.core.$strip>], "kind">>;
    legs: z.ZodArray<z.ZodObject<{
      id: z.ZodUUID;
      mode: z.ZodEnum<typeof RoutingMode>;
      path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    }, z.core.$strip>>;
    card: z.ZodOptional<z.ZodObject<{
      description: z.ZodOptional<z.ZodString>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
    }, z.core.$strip>>;
  }, z.core.$strip>>;
  styles: z.ZodObject<{
    main: z.ZodObject<{
      category: z.ZodEnum<typeof StyleCategory>;
      key: z.ZodString;
    }, z.core.$strip>;
    dark: z.ZodOptional<z.ZodObject<{
      category: z.ZodEnum<typeof StyleCategory>;
      key: z.ZodString;
    }, z.core.$strip>>;
  }, z.core.$strip>;
  userIcon: z.ZodObject<{
    url: z.ZodString;
    size: z.ZodNumber;
  }, z.core.$strip>;
  bounds: z.ZodOptional<z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
  initialBearing: z.ZodOptional<z.ZodNumber>;
  initialPitch: z.ZodOptional<z.ZodNumber>;
  terrainExaggeration: z.ZodOptional<z.ZodNumber>;
  clustering: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
    radius: z.ZodOptional<z.ZodInt>;
    maxZoom: z.ZodOptional<z.ZodInt>;
    minPoints: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>]>>;
  tiles: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>>>;
  restrictToBounds: z.ZodOptional<z.ZodBoolean>;
  showBounds: z.ZodOptional<z.ZodBoolean>;
  boundsStyle: z.ZodOptional<z.ZodObject<{
    stroke: z.ZodOptional<z.ZodObject<{
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodString>>>;
    strokeWidth: z.ZodOptional<z.ZodNumber>;
    strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
    strokeOpacity: z.ZodOptional<z.ZodNumber>;
    fill: z.ZodOptional<z.ZodObject<{
      light: z.ZodString;
      dark: z.ZodOptional<z.ZodString>;
    }, z.core.$catchall<z.ZodString>>>;
    fillOpacity: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>>;
  display: z.ZodPrefault<z.ZodObject<{
    globe: z.ZodDefault<z.ZodBoolean>;
    labels: z.ZodDefault<z.ZodBoolean>;
    staticPois: z.ZodDefault<z.ZodBoolean>;
    buildings3d: z.ZodDefault<z.ZodBoolean>;
    terrain3d: z.ZodDefault<z.ZodBoolean>;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const mapplicationPwa: z.ZodObject<{
  icon: z.ZodString;
  themeColor: z.ZodDefault<z.ZodString>;
  backgroundColor: z.ZodDefault<z.ZodString>;
  display: z.ZodDefault<z.ZodEnum<{
    browser: "browser";
    fullscreen: "fullscreen";
    "minimal-ui": "minimal-ui";
    standalone: "standalone";
  }>>;
  orientation: z.ZodDefault<z.ZodEnum<{
    any: "any";
    landscape: "landscape";
    "landscape-primary": "landscape-primary";
    "landscape-secondary": "landscape-secondary";
    natural: "natural";
    portrait: "portrait";
    "portrait-primary": "portrait-primary";
    "portrait-secondary": "portrait-secondary";
  }>>;
  dir: z.ZodDefault<z.ZodEnum<{
    auto: "auto";
    ltr: "ltr";
    rtl: "rtl";
  }>>;
  scope: z.ZodDefault<z.ZodString>;
  startUrl: z.ZodDefault<z.ZodString>;
  handleLinks: z.ZodDefault<z.ZodEnum<{
    auto: "auto";
    "not-preferred": "not-preferred";
    preferred: "preferred";
  }>>;
  preferRelatedApplications: z.ZodDefault<z.ZodBoolean>;
  categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
  screenshots: z.ZodOptional<z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    formFactor: z.ZodOptional<z.ZodEnum<{
      narrow: "narrow";
      wide: "wide";
    }>>;
    label: z.ZodOptional<z.ZodString>;
    platform: z.ZodOptional<z.ZodEnum<{
      android: "android";
      chrome_web_store: "chrome_web_store";
      chromeos: "chromeos";
      ios: "ios";
      ipados: "ipados";
      itunes: "itunes";
      kaios: "kaios";
      macos: "macos";
      "microsoft-inbox": "microsoft-inbox";
      "microsoft-store": "microsoft-store";
      play: "play";
      windows: "windows";
      xbox: "xbox";
    }>>;
    sizes: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>>;
  displayOverride: z.ZodOptional<z.ZodArray<z.ZodEnum<{
    browser: "browser";
    fullscreen: "fullscreen";
    "minimal-ui": "minimal-ui";
    standalone: "standalone";
    "window-controls-overlay": "window-controls-overlay";
  }>>>;
  launchHandler: z.ZodOptional<z.ZodObject<{
    clientMode: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      "focus-existing": "focus-existing";
      "navigate-existing": "navigate-existing";
      "navigate-new": "navigate-new";
    }>>;
  }, z.core.$strip>>;
  iarcRatingId: z.ZodOptional<z.ZodString>;
  relatedApplications: z.ZodOptional<z.ZodArray<z.ZodObject<{
    platform: z.ZodString;
    url: z.ZodOptional<z.ZodString>;
    id: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>>;
}, z.core.$strip>;
declare const withheldEvents: z.ZodObject<{
  host: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
  analytics: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
}, z.core.$strip>;
declare const MAPPLICATION_SCHEMA_VERSION = "2.1.0";
declare const semver: z.ZodString;
declare const mapplication: z.ZodObject<{
  id: z.ZodUUID;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  name: z.ZodString;
  locales: z.ZodArray<z.ZodString>;
  timezone: z.ZodString;
  startTime: z.ZodOptional<z.ZodISODateTime>;
  endTime: z.ZodOptional<z.ZodISODateTime>;
  routing: z.ZodArray<z.ZodEnum<typeof RoutingProvider>>;
  withheldEvents: z.ZodObject<{
    host: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
    analytics: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
  }, z.core.$strip>;
  showDescriptionOnStart: z.ZodDefault<z.ZodBoolean>;
  showMediaAttribution: z.ZodOptional<z.ZodBoolean>;
  offlinePolicy: z.ZodOptional<z.ZodObject<{
    image: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    audio: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    video: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesWithinArea: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesOutsideArea: z.ZodOptional<z.ZodLiteral<OfflineLevel.SOFT>>;
  }, z.core.$strip>>;
  map: z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    initialZoom: z.ZodInt;
    places: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodString;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.POINT>;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      icon: z.ZodObject<{
        url: z.ZodString;
        size: z.ZodNumber;
      }, z.core.$strip>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.AREA>;
      shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
        bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
        coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        radius: z.ZodNumber;
      }, z.core.$strip>], "kind">;
    }, z.core.$strip>], "kind">>;
    pois: z.ZodOptional<z.ZodNever>;
    routes: z.ZodArray<z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.PLACE>;
        id: z.ZodUUID;
        placeId: z.ZodString;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
        id: z.ZodUUID;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>], "kind">>;
      legs: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        mode: z.ZodEnum<typeof RoutingMode>;
        path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>>;
      card: z.ZodOptional<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.AUDIO>;
          bitrate: z.ZodOptional<z.ZodInt>;
          channelLayout: z.ZodOptional<z.ZodString>;
          channels: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          sampleRate: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.VIDEO>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          loop: z.ZodOptional<z.ZodBoolean>;
          autoplay: z.ZodOptional<z.ZodBoolean>;
          muted: z.ZodOptional<z.ZodBoolean>;
          fit: z.ZodOptional<z.ZodEnum<{
            contain: "contain";
            cover: "cover";
          }>>;
          bitrate: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          frameRate: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.DOCUMENT>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.MODEL>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          heading: z.ZodOptional<z.ZodNumber>;
          scale: z.ZodOptional<z.ZodNumber>;
          altitude: z.ZodOptional<z.ZodNumber>;
          hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
          bytes: z.ZodInt;
          triangles: z.ZodInt;
          size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
          animations: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            seconds: z.ZodNumber;
          }, z.core.$strip>>;
          credit: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>], "kind">>;
        timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          id: z.ZodUUID;
          startTime: z.ZodISODateTime;
          endTime: z.ZodISODateTime;
          kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
          title: z.ZodString;
          description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          id: z.ZodUUID;
          kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
          title: z.ZodOptional<z.ZodString>;
          description: z.ZodOptional<z.ZodString>;
          days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
          opens: z.ZodString;
          closes: z.ZodString;
          validFrom: z.ZodOptional<z.ZodISODate>;
          validThrough: z.ZodOptional<z.ZodISODate>;
        }, z.core.$strip>], "kind">>;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    userIcon: z.ZodObject<{
      url: z.ZodString;
      size: z.ZodNumber;
    }, z.core.$strip>;
    bounds: z.ZodOptional<z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    initialBearing: z.ZodOptional<z.ZodNumber>;
    initialPitch: z.ZodOptional<z.ZodNumber>;
    terrainExaggeration: z.ZodOptional<z.ZodNumber>;
    clustering: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
      radius: z.ZodOptional<z.ZodInt>;
      maxZoom: z.ZodOptional<z.ZodInt>;
      minPoints: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>]>>;
    tiles: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>>>;
    restrictToBounds: z.ZodOptional<z.ZodBoolean>;
    showBounds: z.ZodOptional<z.ZodBoolean>;
    boundsStyle: z.ZodOptional<z.ZodObject<{
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
  }, z.core.$strip>;
  pwa: z.ZodObject<{
    icon: z.ZodString;
    themeColor: z.ZodDefault<z.ZodString>;
    backgroundColor: z.ZodDefault<z.ZodString>;
    display: z.ZodDefault<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
    }>>;
    orientation: z.ZodDefault<z.ZodEnum<{
      any: "any";
      landscape: "landscape";
      "landscape-primary": "landscape-primary";
      "landscape-secondary": "landscape-secondary";
      natural: "natural";
      portrait: "portrait";
      "portrait-primary": "portrait-primary";
      "portrait-secondary": "portrait-secondary";
    }>>;
    dir: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      ltr: "ltr";
      rtl: "rtl";
    }>>;
    scope: z.ZodDefault<z.ZodString>;
    startUrl: z.ZodDefault<z.ZodString>;
    handleLinks: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      "not-preferred": "not-preferred";
      preferred: "preferred";
    }>>;
    preferRelatedApplications: z.ZodDefault<z.ZodBoolean>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
    screenshots: z.ZodOptional<z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      formFactor: z.ZodOptional<z.ZodEnum<{
        narrow: "narrow";
        wide: "wide";
      }>>;
      label: z.ZodOptional<z.ZodString>;
      platform: z.ZodOptional<z.ZodEnum<{
        android: "android";
        chrome_web_store: "chrome_web_store";
        chromeos: "chromeos";
        ios: "ios";
        ipados: "ipados";
        itunes: "itunes";
        kaios: "kaios";
        macos: "macos";
        "microsoft-inbox": "microsoft-inbox";
        "microsoft-store": "microsoft-store";
        play: "play";
        windows: "windows";
        xbox: "xbox";
      }>>;
      sizes: z.ZodOptional<z.ZodString>;
      type: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    displayOverride: z.ZodOptional<z.ZodArray<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
      "window-controls-overlay": "window-controls-overlay";
    }>>>;
    launchHandler: z.ZodOptional<z.ZodObject<{
      clientMode: z.ZodDefault<z.ZodEnum<{
        auto: "auto";
        "focus-existing": "focus-existing";
        "navigate-existing": "navigate-existing";
        "navigate-new": "navigate-new";
      }>>;
    }, z.core.$strip>>;
    iarcRatingId: z.ZodOptional<z.ZodString>;
    relatedApplications: z.ZodOptional<z.ZodArray<z.ZodObject<{
      platform: z.ZodString;
      url: z.ZodOptional<z.ZodString>;
      id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
  }, z.core.$strip>;
  schemaVersion: z.ZodDefault<z.ZodString>;
}, z.core.$strip>;
declare const mapplicationMeta: z.ZodObject<{
  created: z.ZodISODateTime;
  updated: z.ZodISODateTime;
  version: z.ZodNumber;
}, z.core.$strip>;
declare const mapplicationWithMeta: z.ZodObject<{
  id: z.ZodUUID;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  name: z.ZodString;
  locales: z.ZodArray<z.ZodString>;
  timezone: z.ZodString;
  startTime: z.ZodOptional<z.ZodISODateTime>;
  endTime: z.ZodOptional<z.ZodISODateTime>;
  routing: z.ZodArray<z.ZodEnum<typeof RoutingProvider>>;
  withheldEvents: z.ZodObject<{
    host: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
    analytics: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
  }, z.core.$strip>;
  showDescriptionOnStart: z.ZodDefault<z.ZodBoolean>;
  showMediaAttribution: z.ZodOptional<z.ZodBoolean>;
  offlinePolicy: z.ZodOptional<z.ZodObject<{
    image: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    audio: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    video: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesWithinArea: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesOutsideArea: z.ZodOptional<z.ZodLiteral<OfflineLevel.SOFT>>;
  }, z.core.$strip>>;
  map: z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    initialZoom: z.ZodInt;
    places: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodString;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.POINT>;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      icon: z.ZodObject<{
        url: z.ZodString;
        size: z.ZodNumber;
      }, z.core.$strip>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.AREA>;
      shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
        bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
        coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        radius: z.ZodNumber;
      }, z.core.$strip>], "kind">;
    }, z.core.$strip>], "kind">>;
    pois: z.ZodOptional<z.ZodNever>;
    routes: z.ZodArray<z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.PLACE>;
        id: z.ZodUUID;
        placeId: z.ZodString;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
        id: z.ZodUUID;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>], "kind">>;
      legs: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        mode: z.ZodEnum<typeof RoutingMode>;
        path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>>;
      card: z.ZodOptional<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.AUDIO>;
          bitrate: z.ZodOptional<z.ZodInt>;
          channelLayout: z.ZodOptional<z.ZodString>;
          channels: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          sampleRate: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.VIDEO>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          loop: z.ZodOptional<z.ZodBoolean>;
          autoplay: z.ZodOptional<z.ZodBoolean>;
          muted: z.ZodOptional<z.ZodBoolean>;
          fit: z.ZodOptional<z.ZodEnum<{
            contain: "contain";
            cover: "cover";
          }>>;
          bitrate: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          frameRate: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.DOCUMENT>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.MODEL>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          heading: z.ZodOptional<z.ZodNumber>;
          scale: z.ZodOptional<z.ZodNumber>;
          altitude: z.ZodOptional<z.ZodNumber>;
          hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
          bytes: z.ZodInt;
          triangles: z.ZodInt;
          size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
          animations: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            seconds: z.ZodNumber;
          }, z.core.$strip>>;
          credit: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>], "kind">>;
        timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          id: z.ZodUUID;
          startTime: z.ZodISODateTime;
          endTime: z.ZodISODateTime;
          kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
          title: z.ZodString;
          description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          id: z.ZodUUID;
          kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
          title: z.ZodOptional<z.ZodString>;
          description: z.ZodOptional<z.ZodString>;
          days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
          opens: z.ZodString;
          closes: z.ZodString;
          validFrom: z.ZodOptional<z.ZodISODate>;
          validThrough: z.ZodOptional<z.ZodISODate>;
        }, z.core.$strip>], "kind">>;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    userIcon: z.ZodObject<{
      url: z.ZodString;
      size: z.ZodNumber;
    }, z.core.$strip>;
    bounds: z.ZodOptional<z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    initialBearing: z.ZodOptional<z.ZodNumber>;
    initialPitch: z.ZodOptional<z.ZodNumber>;
    terrainExaggeration: z.ZodOptional<z.ZodNumber>;
    clustering: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
      radius: z.ZodOptional<z.ZodInt>;
      maxZoom: z.ZodOptional<z.ZodInt>;
      minPoints: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>]>>;
    tiles: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>>>;
    restrictToBounds: z.ZodOptional<z.ZodBoolean>;
    showBounds: z.ZodOptional<z.ZodBoolean>;
    boundsStyle: z.ZodOptional<z.ZodObject<{
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
  }, z.core.$strip>;
  pwa: z.ZodObject<{
    icon: z.ZodString;
    themeColor: z.ZodDefault<z.ZodString>;
    backgroundColor: z.ZodDefault<z.ZodString>;
    display: z.ZodDefault<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
    }>>;
    orientation: z.ZodDefault<z.ZodEnum<{
      any: "any";
      landscape: "landscape";
      "landscape-primary": "landscape-primary";
      "landscape-secondary": "landscape-secondary";
      natural: "natural";
      portrait: "portrait";
      "portrait-primary": "portrait-primary";
      "portrait-secondary": "portrait-secondary";
    }>>;
    dir: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      ltr: "ltr";
      rtl: "rtl";
    }>>;
    scope: z.ZodDefault<z.ZodString>;
    startUrl: z.ZodDefault<z.ZodString>;
    handleLinks: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      "not-preferred": "not-preferred";
      preferred: "preferred";
    }>>;
    preferRelatedApplications: z.ZodDefault<z.ZodBoolean>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
    screenshots: z.ZodOptional<z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      formFactor: z.ZodOptional<z.ZodEnum<{
        narrow: "narrow";
        wide: "wide";
      }>>;
      label: z.ZodOptional<z.ZodString>;
      platform: z.ZodOptional<z.ZodEnum<{
        android: "android";
        chrome_web_store: "chrome_web_store";
        chromeos: "chromeos";
        ios: "ios";
        ipados: "ipados";
        itunes: "itunes";
        kaios: "kaios";
        macos: "macos";
        "microsoft-inbox": "microsoft-inbox";
        "microsoft-store": "microsoft-store";
        play: "play";
        windows: "windows";
        xbox: "xbox";
      }>>;
      sizes: z.ZodOptional<z.ZodString>;
      type: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    displayOverride: z.ZodOptional<z.ZodArray<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
      "window-controls-overlay": "window-controls-overlay";
    }>>>;
    launchHandler: z.ZodOptional<z.ZodObject<{
      clientMode: z.ZodDefault<z.ZodEnum<{
        auto: "auto";
        "focus-existing": "focus-existing";
        "navigate-existing": "navigate-existing";
        "navigate-new": "navigate-new";
      }>>;
    }, z.core.$strip>>;
    iarcRatingId: z.ZodOptional<z.ZodString>;
    relatedApplications: z.ZodOptional<z.ZodArray<z.ZodObject<{
      platform: z.ZodString;
      url: z.ZodOptional<z.ZodString>;
      id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
  }, z.core.$strip>;
  schemaVersion: z.ZodDefault<z.ZodString>;
  meta: z.ZodObject<{
    created: z.ZodISODateTime;
    updated: z.ZodISODateTime;
    version: z.ZodNumber;
  }, z.core.$strip>;
}, z.core.$strip>;
declare const buildPlan: z.ZodObject<{
  isWhiteLabel: z.ZodBoolean;
  offlineCopyTiles: z.ZodNumber;
  hasHostBridge: z.ZodBoolean;
}, z.core.$strip>;
declare const buildMeta: z.ZodObject<{
  created: z.ZodISODateTime;
  updated: z.ZodISODateTime;
  version: z.ZodNumber;
  lastmod: z.ZodRecord<z.ZodString, z.ZodISODateTime>;
  plan: z.ZodObject<{
    isWhiteLabel: z.ZodBoolean;
    offlineCopyTiles: z.ZodNumber;
    hasHostBridge: z.ZodBoolean;
  }, z.core.$strip>;
}, z.core.$strip>;
declare const mapplicationForBuild: z.ZodObject<{
  id: z.ZodUUID;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  name: z.ZodString;
  locales: z.ZodArray<z.ZodString>;
  timezone: z.ZodString;
  startTime: z.ZodOptional<z.ZodISODateTime>;
  endTime: z.ZodOptional<z.ZodISODateTime>;
  routing: z.ZodArray<z.ZodEnum<typeof RoutingProvider>>;
  withheldEvents: z.ZodObject<{
    host: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
    analytics: z.ZodArray<z.ZodEnum<typeof AnalyticsEventApplication>>;
  }, z.core.$strip>;
  showDescriptionOnStart: z.ZodDefault<z.ZodBoolean>;
  showMediaAttribution: z.ZodOptional<z.ZodBoolean>;
  offlinePolicy: z.ZodOptional<z.ZodObject<{
    image: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    audio: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    video: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesWithinArea: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesOutsideArea: z.ZodOptional<z.ZodLiteral<OfflineLevel.SOFT>>;
  }, z.core.$strip>>;
  map: z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    initialZoom: z.ZodInt;
    places: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodString;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.POINT>;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      icon: z.ZodObject<{
        url: z.ZodString;
        size: z.ZodNumber;
      }, z.core.$strip>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodObject<{
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        zoom: z.ZodNumber;
        bearing: z.ZodNumber;
        pitch: z.ZodNumber;
        width: z.ZodInt;
        height: z.ZodInt;
        ratio: z.ZodInt;
        blur: z.ZodNumber;
        quality: z.ZodInt;
        styles: z.ZodObject<{
          main: z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>;
          dark: z.ZodOptional<z.ZodObject<{
            category: z.ZodEnum<typeof StyleCategory>;
            key: z.ZodString;
          }, z.core.$strip>>;
        }, z.core.$strip>;
        display: z.ZodPrefault<z.ZodObject<{
          globe: z.ZodDefault<z.ZodBoolean>;
          labels: z.ZodDefault<z.ZodBoolean>;
          staticPois: z.ZodDefault<z.ZodBoolean>;
          buildings3d: z.ZodDefault<z.ZodBoolean>;
          terrain3d: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.AREA>;
      shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
        bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
        coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        radius: z.ZodNumber;
      }, z.core.$strip>], "kind">;
    }, z.core.$strip>], "kind">>;
    pois: z.ZodOptional<z.ZodNever>;
    routes: z.ZodArray<z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.PLACE>;
        id: z.ZodUUID;
        placeId: z.ZodString;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
        id: z.ZodUUID;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>], "kind">>;
      legs: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        mode: z.ZodEnum<typeof RoutingMode>;
        path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>>;
      card: z.ZodOptional<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.AUDIO>;
          bitrate: z.ZodOptional<z.ZodInt>;
          channelLayout: z.ZodOptional<z.ZodString>;
          channels: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          sampleRate: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.VIDEO>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          loop: z.ZodOptional<z.ZodBoolean>;
          autoplay: z.ZodOptional<z.ZodBoolean>;
          muted: z.ZodOptional<z.ZodBoolean>;
          fit: z.ZodOptional<z.ZodEnum<{
            contain: "contain";
            cover: "cover";
          }>>;
          bitrate: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          frameRate: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.DOCUMENT>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.MODEL>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          heading: z.ZodOptional<z.ZodNumber>;
          scale: z.ZodOptional<z.ZodNumber>;
          altitude: z.ZodOptional<z.ZodNumber>;
          hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
          bytes: z.ZodInt;
          triangles: z.ZodInt;
          size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
          animations: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            seconds: z.ZodNumber;
          }, z.core.$strip>>;
          credit: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>], "kind">>;
        timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          id: z.ZodUUID;
          startTime: z.ZodISODateTime;
          endTime: z.ZodISODateTime;
          kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
          title: z.ZodString;
          description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          id: z.ZodUUID;
          kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
          title: z.ZodOptional<z.ZodString>;
          description: z.ZodOptional<z.ZodString>;
          days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
          opens: z.ZodString;
          closes: z.ZodString;
          validFrom: z.ZodOptional<z.ZodISODate>;
          validThrough: z.ZodOptional<z.ZodISODate>;
        }, z.core.$strip>], "kind">>;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    userIcon: z.ZodObject<{
      url: z.ZodString;
      size: z.ZodNumber;
    }, z.core.$strip>;
    bounds: z.ZodOptional<z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    initialBearing: z.ZodOptional<z.ZodNumber>;
    initialPitch: z.ZodOptional<z.ZodNumber>;
    terrainExaggeration: z.ZodOptional<z.ZodNumber>;
    clustering: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
      radius: z.ZodOptional<z.ZodInt>;
      maxZoom: z.ZodOptional<z.ZodInt>;
      minPoints: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>]>>;
    tiles: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>>>;
    restrictToBounds: z.ZodOptional<z.ZodBoolean>;
    showBounds: z.ZodOptional<z.ZodBoolean>;
    boundsStyle: z.ZodOptional<z.ZodObject<{
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
  }, z.core.$strip>;
  pwa: z.ZodObject<{
    icon: z.ZodString;
    themeColor: z.ZodDefault<z.ZodString>;
    backgroundColor: z.ZodDefault<z.ZodString>;
    display: z.ZodDefault<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
    }>>;
    orientation: z.ZodDefault<z.ZodEnum<{
      any: "any";
      landscape: "landscape";
      "landscape-primary": "landscape-primary";
      "landscape-secondary": "landscape-secondary";
      natural: "natural";
      portrait: "portrait";
      "portrait-primary": "portrait-primary";
      "portrait-secondary": "portrait-secondary";
    }>>;
    dir: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      ltr: "ltr";
      rtl: "rtl";
    }>>;
    scope: z.ZodDefault<z.ZodString>;
    startUrl: z.ZodDefault<z.ZodString>;
    handleLinks: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      "not-preferred": "not-preferred";
      preferred: "preferred";
    }>>;
    preferRelatedApplications: z.ZodDefault<z.ZodBoolean>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
    screenshots: z.ZodOptional<z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      formFactor: z.ZodOptional<z.ZodEnum<{
        narrow: "narrow";
        wide: "wide";
      }>>;
      label: z.ZodOptional<z.ZodString>;
      platform: z.ZodOptional<z.ZodEnum<{
        android: "android";
        chrome_web_store: "chrome_web_store";
        chromeos: "chromeos";
        ios: "ios";
        ipados: "ipados";
        itunes: "itunes";
        kaios: "kaios";
        macos: "macos";
        "microsoft-inbox": "microsoft-inbox";
        "microsoft-store": "microsoft-store";
        play: "play";
        windows: "windows";
        xbox: "xbox";
      }>>;
      sizes: z.ZodOptional<z.ZodString>;
      type: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    displayOverride: z.ZodOptional<z.ZodArray<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
      "window-controls-overlay": "window-controls-overlay";
    }>>>;
    launchHandler: z.ZodOptional<z.ZodObject<{
      clientMode: z.ZodDefault<z.ZodEnum<{
        auto: "auto";
        "focus-existing": "focus-existing";
        "navigate-existing": "navigate-existing";
        "navigate-new": "navigate-new";
      }>>;
    }, z.core.$strip>>;
    iarcRatingId: z.ZodOptional<z.ZodString>;
    relatedApplications: z.ZodOptional<z.ZodArray<z.ZodObject<{
      platform: z.ZodString;
      url: z.ZodOptional<z.ZodString>;
      id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
  }, z.core.$strip>;
  schemaVersion: z.ZodDefault<z.ZodString>;
  meta: z.ZodObject<{
    created: z.ZodISODateTime;
    updated: z.ZodISODateTime;
    version: z.ZodNumber;
    lastmod: z.ZodRecord<z.ZodString, z.ZodISODateTime>;
    plan: z.ZodObject<{
      isWhiteLabel: z.ZodBoolean;
      offlineCopyTiles: z.ZodNumber;
      hasHostBridge: z.ZodBoolean;
    }, z.core.$strip>;
  }, z.core.$strip>;
}, z.core.$strip>;
declare const publishedMeta: z.ZodObject<{
  updated: z.ZodISODateTime;
  version: z.ZodNumber;
  lastmod: z.ZodRecord<z.ZodString, z.ZodISODateTime>;
  created: z.ZodOptional<z.ZodNever>;
  plan: z.ZodOptional<z.ZodNever>;
  builder: z.ZodString;
}, z.core.$strip>;
declare const publishedMapplication: z.ZodObject<{
  id: z.ZodUUID;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  name: z.ZodString;
  locales: z.ZodArray<z.ZodString>;
  timezone: z.ZodString;
  startTime: z.ZodOptional<z.ZodISODateTime>;
  endTime: z.ZodOptional<z.ZodISODateTime>;
  routing: z.ZodArray<z.ZodEnum<typeof RoutingProvider>>;
  showDescriptionOnStart: z.ZodDefault<z.ZodBoolean>;
  showMediaAttribution: z.ZodOptional<z.ZodBoolean>;
  offlinePolicy: z.ZodOptional<z.ZodObject<{
    image: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    audio: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    video: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesWithinArea: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    tilesOutsideArea: z.ZodOptional<z.ZodLiteral<OfflineLevel.SOFT>>;
  }, z.core.$strip>>;
  pwa: z.ZodObject<{
    icon: z.ZodString;
    themeColor: z.ZodDefault<z.ZodString>;
    backgroundColor: z.ZodDefault<z.ZodString>;
    display: z.ZodDefault<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
    }>>;
    orientation: z.ZodDefault<z.ZodEnum<{
      any: "any";
      landscape: "landscape";
      "landscape-primary": "landscape-primary";
      "landscape-secondary": "landscape-secondary";
      natural: "natural";
      portrait: "portrait";
      "portrait-primary": "portrait-primary";
      "portrait-secondary": "portrait-secondary";
    }>>;
    dir: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      ltr: "ltr";
      rtl: "rtl";
    }>>;
    scope: z.ZodDefault<z.ZodString>;
    startUrl: z.ZodDefault<z.ZodString>;
    handleLinks: z.ZodDefault<z.ZodEnum<{
      auto: "auto";
      "not-preferred": "not-preferred";
      preferred: "preferred";
    }>>;
    preferRelatedApplications: z.ZodDefault<z.ZodBoolean>;
    categories: z.ZodOptional<z.ZodArray<z.ZodString>>;
    screenshots: z.ZodOptional<z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      formFactor: z.ZodOptional<z.ZodEnum<{
        narrow: "narrow";
        wide: "wide";
      }>>;
      label: z.ZodOptional<z.ZodString>;
      platform: z.ZodOptional<z.ZodEnum<{
        android: "android";
        chrome_web_store: "chrome_web_store";
        chromeos: "chromeos";
        ios: "ios";
        ipados: "ipados";
        itunes: "itunes";
        kaios: "kaios";
        macos: "macos";
        "microsoft-inbox": "microsoft-inbox";
        "microsoft-store": "microsoft-store";
        play: "play";
        windows: "windows";
        xbox: "xbox";
      }>>;
      sizes: z.ZodOptional<z.ZodString>;
      type: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    displayOverride: z.ZodOptional<z.ZodArray<z.ZodEnum<{
      browser: "browser";
      fullscreen: "fullscreen";
      "minimal-ui": "minimal-ui";
      standalone: "standalone";
      "window-controls-overlay": "window-controls-overlay";
    }>>>;
    launchHandler: z.ZodOptional<z.ZodObject<{
      clientMode: z.ZodDefault<z.ZodEnum<{
        auto: "auto";
        "focus-existing": "focus-existing";
        "navigate-existing": "navigate-existing";
        "navigate-new": "navigate-new";
      }>>;
    }, z.core.$strip>>;
    iarcRatingId: z.ZodOptional<z.ZodString>;
    relatedApplications: z.ZodOptional<z.ZodArray<z.ZodObject<{
      platform: z.ZodString;
      url: z.ZodOptional<z.ZodString>;
      id: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
  }, z.core.$strip>;
  schemaVersion: z.ZodDefault<z.ZodString>;
  withheldEvents: z.ZodOptional<z.ZodNever>;
  preloadMapImage: z.ZodOptional<z.ZodNever>;
  map: z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    initialZoom: z.ZodInt;
    pois: z.ZodOptional<z.ZodNever>;
    routes: z.ZodArray<z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      points: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.PLACE>;
        id: z.ZodUUID;
        placeId: z.ZodString;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<RoutePointKind.WAYPOINT>;
        id: z.ZodUUID;
        coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      }, z.core.$strip>], "kind">>;
      legs: z.ZodArray<z.ZodObject<{
        id: z.ZodUUID;
        mode: z.ZodEnum<typeof RoutingMode>;
        path: z.ZodArray<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>>;
      card: z.ZodOptional<z.ZodObject<{
        description: z.ZodOptional<z.ZodString>;
        media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.AUDIO>;
          bitrate: z.ZodOptional<z.ZodInt>;
          channelLayout: z.ZodOptional<z.ZodString>;
          channels: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          sampleRate: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.VIDEO>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          loop: z.ZodOptional<z.ZodBoolean>;
          autoplay: z.ZodOptional<z.ZodBoolean>;
          muted: z.ZodOptional<z.ZodBoolean>;
          fit: z.ZodOptional<z.ZodEnum<{
            contain: "contain";
            cover: "cover";
          }>>;
          bitrate: z.ZodOptional<z.ZodInt>;
          codec: z.ZodOptional<z.ZodString>;
          duration: z.ZodOptional<z.ZodNumber>;
          frameRate: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.DOCUMENT>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.MODEL>;
          poster: z.ZodOptional<z.ZodObject<{
            sources: z.ZodArray<z.ZodObject<{
              url: z.ZodString;
              mimeType: z.ZodOptional<z.ZodString>;
              width: z.ZodOptional<z.ZodInt>;
              height: z.ZodOptional<z.ZodInt>;
            }, z.core.$strip>>;
            title: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
            attribution: z.ZodOptional<z.ZodObject<{
              title: z.ZodString;
              url: z.ZodOptional<z.ZodURL>;
            }, z.core.$strip>>;
            loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
            sourceHash: z.ZodOptional<z.ZodString>;
            kind: z.ZodLiteral<MediaKind.IMAGE>;
            placeholder: z.ZodOptional<z.ZodString>;
          }, z.core.$strip>>;
          heading: z.ZodOptional<z.ZodNumber>;
          scale: z.ZodOptional<z.ZodNumber>;
          altitude: z.ZodOptional<z.ZodNumber>;
          hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
          bytes: z.ZodInt;
          triangles: z.ZodInt;
          size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
          animations: z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            seconds: z.ZodNumber;
          }, z.core.$strip>>;
          credit: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>], "kind">>;
        timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
          id: z.ZodUUID;
          startTime: z.ZodISODateTime;
          endTime: z.ZodISODateTime;
          kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
          title: z.ZodString;
          description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
          id: z.ZodUUID;
          kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
          title: z.ZodOptional<z.ZodString>;
          description: z.ZodOptional<z.ZodString>;
          days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
          opens: z.ZodString;
          closes: z.ZodString;
          validFrom: z.ZodOptional<z.ZodISODate>;
          validThrough: z.ZodOptional<z.ZodISODate>;
        }, z.core.$strip>], "kind">>;
      }, z.core.$strip>>;
    }, z.core.$strip>>;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    userIcon: z.ZodObject<{
      url: z.ZodString;
      size: z.ZodNumber;
    }, z.core.$strip>;
    bounds: z.ZodOptional<z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>>;
    initialBearing: z.ZodOptional<z.ZodNumber>;
    initialPitch: z.ZodOptional<z.ZodNumber>;
    terrainExaggeration: z.ZodOptional<z.ZodNumber>;
    clustering: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<false>, z.ZodObject<{
      radius: z.ZodOptional<z.ZodInt>;
      maxZoom: z.ZodOptional<z.ZodInt>;
      minPoints: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>]>>;
    tiles: z.ZodOptional<z.ZodArray<z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>>>;
    restrictToBounds: z.ZodOptional<z.ZodBoolean>;
    showBounds: z.ZodOptional<z.ZodBoolean>;
    boundsStyle: z.ZodOptional<z.ZodObject<{
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    places: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
      id: z.ZodString;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.POINT>;
      coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
      icon: z.ZodObject<{
        url: z.ZodString;
        size: z.ZodNumber;
      }, z.core.$strip>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      preloadMapImage: z.ZodOptional<z.ZodNever>;
    }, z.core.$strip>, z.ZodObject<{
      id: z.ZodString;
      stroke: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      strokeWidth: z.ZodOptional<z.ZodNumber>;
      strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
      strokeOpacity: z.ZodOptional<z.ZodNumber>;
      fill: z.ZodOptional<z.ZodObject<{
        light: z.ZodString;
        dark: z.ZodOptional<z.ZodString>;
      }, z.core.$catchall<z.ZodString>>>;
      fillOpacity: z.ZodOptional<z.ZodNumber>;
      title: z.ZodString;
      description: z.ZodOptional<z.ZodString>;
      media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.IMAGE>;
        placeholder: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.AUDIO>;
        bitrate: z.ZodOptional<z.ZodInt>;
        channelLayout: z.ZodOptional<z.ZodString>;
        channels: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        sampleRate: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.VIDEO>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        loop: z.ZodOptional<z.ZodBoolean>;
        autoplay: z.ZodOptional<z.ZodBoolean>;
        muted: z.ZodOptional<z.ZodBoolean>;
        fit: z.ZodOptional<z.ZodEnum<{
          contain: "contain";
          cover: "cover";
        }>>;
        bitrate: z.ZodOptional<z.ZodInt>;
        codec: z.ZodOptional<z.ZodString>;
        duration: z.ZodOptional<z.ZodNumber>;
        frameRate: z.ZodOptional<z.ZodNumber>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.DOCUMENT>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
      }, z.core.$strip>, z.ZodObject<{
        sources: z.ZodArray<z.ZodObject<{
          url: z.ZodString;
          mimeType: z.ZodOptional<z.ZodString>;
          width: z.ZodOptional<z.ZodInt>;
          height: z.ZodOptional<z.ZodInt>;
        }, z.core.$strip>>;
        title: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
        attribution: z.ZodOptional<z.ZodObject<{
          title: z.ZodString;
          url: z.ZodOptional<z.ZodURL>;
        }, z.core.$strip>>;
        loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
        sourceHash: z.ZodOptional<z.ZodString>;
        kind: z.ZodLiteral<MediaKind.MODEL>;
        poster: z.ZodOptional<z.ZodObject<{
          sources: z.ZodArray<z.ZodObject<{
            url: z.ZodString;
            mimeType: z.ZodOptional<z.ZodString>;
            width: z.ZodOptional<z.ZodInt>;
            height: z.ZodOptional<z.ZodInt>;
          }, z.core.$strip>>;
          title: z.ZodOptional<z.ZodString>;
          alt: z.ZodOptional<z.ZodString>;
          attribution: z.ZodOptional<z.ZodObject<{
            title: z.ZodString;
            url: z.ZodOptional<z.ZodURL>;
          }, z.core.$strip>>;
          loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
          sourceHash: z.ZodOptional<z.ZodString>;
          kind: z.ZodLiteral<MediaKind.IMAGE>;
          placeholder: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        heading: z.ZodOptional<z.ZodNumber>;
        scale: z.ZodOptional<z.ZodNumber>;
        altitude: z.ZodOptional<z.ZodNumber>;
        hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
        bytes: z.ZodInt;
        triangles: z.ZodInt;
        size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
        animations: z.ZodArray<z.ZodObject<{
          name: z.ZodString;
          seconds: z.ZodNumber;
        }, z.core.$strip>>;
        credit: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>], "kind">>;
      timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodUUID;
        startTime: z.ZodISODateTime;
        endTime: z.ZodISODateTime;
        kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
      }, z.core.$strip>, z.ZodObject<{
        id: z.ZodUUID;
        kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
        opens: z.ZodString;
        closes: z.ZodString;
        validFrom: z.ZodOptional<z.ZodISODate>;
        validThrough: z.ZodOptional<z.ZodISODate>;
      }, z.core.$strip>], "kind">>;
      listInNavigation: z.ZodOptional<z.ZodBoolean>;
      kind: z.ZodLiteral<PlaceKind.AREA>;
      shape: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.RECTANGLE>;
        bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.POLYGON>;
        coordinates: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
      }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<PlaceShapeKind.CIRCLE>;
        center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
        radius: z.ZodNumber;
      }, z.core.$strip>], "kind">;
      preloadMapImage: z.ZodOptional<z.ZodNever>;
    }, z.core.$strip>], "kind">>;
  }, z.core.$strip>;
  meta: z.ZodObject<{
    updated: z.ZodISODateTime;
    version: z.ZodNumber;
    lastmod: z.ZodRecord<z.ZodString, z.ZodISODateTime>;
    created: z.ZodOptional<z.ZodNever>;
    plan: z.ZodOptional<z.ZodNever>;
    builder: z.ZodString;
  }, z.core.$strip>;
}, z.core.$strip>;
declare const mapplicationMigration: z.ZodDiscriminatedUnion<[z.ZodObject<{
  kind: z.ZodLiteral<MigrationOutcome.MIGRATED>;
  from: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
  kind: z.ZodLiteral<MigrationOutcome.REFUSED>;
  reason: z.ZodString;
}, z.core.$strip>], "kind">;
declare const newAppSettings: z.ZodObject<{
  locales: z.ZodOptional<z.ZodArray<z.ZodString>>;
  routing: z.ZodOptional<z.ZodArray<z.ZodEnum<typeof RoutingProvider>>>;
  listed: z.ZodOptional<z.ZodBoolean>;
  analyticsEnabled: z.ZodOptional<z.ZodBoolean>;
  map: z.ZodOptional<z.ZodObject<{
    center: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    initialZoom: z.ZodOptional<z.ZodInt>;
    initialBearing: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    initialPitch: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
    display: z.ZodOptional<z.ZodObject<{
      globe: z.ZodOptional<z.ZodBoolean>;
      labels: z.ZodOptional<z.ZodBoolean>;
      staticPois: z.ZodOptional<z.ZodBoolean>;
      buildings3d: z.ZodOptional<z.ZodBoolean>;
      terrain3d: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const mapifestMessage: z.ZodObject<{
  messageId: z.ZodString;
  senderId: z.ZodOptional<z.ZodString>;
  receiverId: z.ZodString;
  receiverKind: z.ZodEnum<typeof ReceiverKind>;
  sentTimestamp: z.ZodISODateTime;
  kind: z.ZodEnum<typeof MapifestMessageKind>;
  read: z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodEnum<typeof ReceiverKind>;
    timestamp: z.ZodNumber;
  }, z.core.$strip>>;
  body: z.ZodString;
  title: z.ZodOptional<z.ZodString>;
  path: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const sendNotificationInput: z.ZodObject<{
  mapplicationId: z.ZodString;
  body: z.ZodString;
  title: z.ZodOptional<z.ZodString>;
  path: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare namespace utility_schemas_d_exports {
  export { PWA_DISPLAY_MODES, audioMedia, bcp47, bounds, cardId, cardMedia, color, coordinates, datedTimeTableEntry, deliveryStats, documentMedia, httpUrl, ianaTimezone, imageMedia, laxId, lineStyle, linearRing, lngLatBounds, mapDisplay, mapIcon, mapStyle, mapStyles, media, mediaArray, mediaSource, modelMedia, objectWithCard, objectWithCardId, objectWithId, offlineLevel, offlinePolicy, pointPlaceMedia, preloadMapImage, pwaDisplayMode, pwaDisplayOverrideMode, readReceipt, recurringTimeTableEntry, richTextDescription, schemeColor, screenshot, shapeStyle, siteRelativePath, strictId, tile, tileRange, timeOfDay, timeSpan, timeTable, timeTableEntry, trueUrl, videoMedia };
}
declare const trueUrl: z.ZodString;
declare const httpUrl: z.ZodURL;
declare const siteRelativePath: z.ZodString;
declare const mapStyle: z.ZodObject<{
  category: z.ZodEnum<typeof StyleCategory>;
  key: z.ZodString;
}, z.core.$strip>;
declare const mapStyles: z.ZodObject<{
  main: z.ZodObject<{
    category: z.ZodEnum<typeof StyleCategory>;
    key: z.ZodString;
  }, z.core.$strip>;
  dark: z.ZodOptional<z.ZodObject<{
    category: z.ZodEnum<typeof StyleCategory>;
    key: z.ZodString;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const strictId: z.ZodUUID;
declare const laxId: z.ZodString;
declare const cardId: z.ZodString;
declare const richTextDescription: z.ZodString;
declare const bcp47: z.ZodString;
declare const ianaTimezone: z.ZodString;
declare const coordinates: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
declare const bounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
declare const lngLatBounds: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], null>;
declare const linearRing: z.ZodTuple<[z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>, z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>], z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
declare const tile: z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt], null>;
declare const tileRange: z.ZodTuple<[z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt, z.ZodInt], null>;
declare const objectWithId: z.ZodObject<{
  id: z.ZodUUID;
}, z.core.$strip>;
declare const objectWithCardId: z.ZodObject<{
  id: z.ZodString;
}, z.core.$strip>;
declare const mediaSource: z.ZodObject<{
  url: z.ZodString;
  mimeType: z.ZodOptional<z.ZodString>;
  width: z.ZodOptional<z.ZodInt>;
  height: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
declare const offlineLevel: z.ZodEnum<typeof OfflineLevel>;
declare const imageMedia: z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.IMAGE>;
  placeholder: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const audioMedia: z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.AUDIO>;
  bitrate: z.ZodOptional<z.ZodInt>;
  channelLayout: z.ZodOptional<z.ZodString>;
  channels: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  sampleRate: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
declare const videoMedia: z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.VIDEO>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  loop: z.ZodOptional<z.ZodBoolean>;
  autoplay: z.ZodOptional<z.ZodBoolean>;
  muted: z.ZodOptional<z.ZodBoolean>;
  fit: z.ZodOptional<z.ZodEnum<{
    contain: "contain";
    cover: "cover";
  }>>;
  bitrate: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  frameRate: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const documentMedia: z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.DOCUMENT>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const modelMedia: z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.MODEL>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  heading: z.ZodOptional<z.ZodNumber>;
  scale: z.ZodOptional<z.ZodNumber>;
  altitude: z.ZodOptional<z.ZodNumber>;
  hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
  bytes: z.ZodInt;
  triangles: z.ZodInt;
  size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
  animations: z.ZodArray<z.ZodObject<{
    name: z.ZodString;
    seconds: z.ZodNumber;
  }, z.core.$strip>>;
  credit: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const media: z.ZodDiscriminatedUnion<[z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.IMAGE>;
  placeholder: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.AUDIO>;
  bitrate: z.ZodOptional<z.ZodInt>;
  channelLayout: z.ZodOptional<z.ZodString>;
  channels: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  sampleRate: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.VIDEO>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  loop: z.ZodOptional<z.ZodBoolean>;
  autoplay: z.ZodOptional<z.ZodBoolean>;
  muted: z.ZodOptional<z.ZodBoolean>;
  fit: z.ZodOptional<z.ZodEnum<{
    contain: "contain";
    cover: "cover";
  }>>;
  bitrate: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  frameRate: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.DOCUMENT>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.MODEL>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  heading: z.ZodOptional<z.ZodNumber>;
  scale: z.ZodOptional<z.ZodNumber>;
  altitude: z.ZodOptional<z.ZodNumber>;
  hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
  bytes: z.ZodInt;
  triangles: z.ZodInt;
  size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
  animations: z.ZodArray<z.ZodObject<{
    name: z.ZodString;
    seconds: z.ZodNumber;
  }, z.core.$strip>>;
  credit: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">;
declare const mediaArray: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.IMAGE>;
  placeholder: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.AUDIO>;
  bitrate: z.ZodOptional<z.ZodInt>;
  channelLayout: z.ZodOptional<z.ZodString>;
  channels: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  sampleRate: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.VIDEO>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  loop: z.ZodOptional<z.ZodBoolean>;
  autoplay: z.ZodOptional<z.ZodBoolean>;
  muted: z.ZodOptional<z.ZodBoolean>;
  fit: z.ZodOptional<z.ZodEnum<{
    contain: "contain";
    cover: "cover";
  }>>;
  bitrate: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  frameRate: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.DOCUMENT>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.MODEL>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  heading: z.ZodOptional<z.ZodNumber>;
  scale: z.ZodOptional<z.ZodNumber>;
  altitude: z.ZodOptional<z.ZodNumber>;
  hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
  bytes: z.ZodInt;
  triangles: z.ZodInt;
  size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
  animations: z.ZodArray<z.ZodObject<{
    name: z.ZodString;
    seconds: z.ZodNumber;
  }, z.core.$strip>>;
  credit: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">>;
declare const cardMedia: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.IMAGE>;
  placeholder: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.AUDIO>;
  bitrate: z.ZodOptional<z.ZodInt>;
  channelLayout: z.ZodOptional<z.ZodString>;
  channels: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  sampleRate: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.VIDEO>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  loop: z.ZodOptional<z.ZodBoolean>;
  autoplay: z.ZodOptional<z.ZodBoolean>;
  muted: z.ZodOptional<z.ZodBoolean>;
  fit: z.ZodOptional<z.ZodEnum<{
    contain: "contain";
    cover: "cover";
  }>>;
  bitrate: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  frameRate: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.DOCUMENT>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.MODEL>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  heading: z.ZodOptional<z.ZodNumber>;
  scale: z.ZodOptional<z.ZodNumber>;
  altitude: z.ZodOptional<z.ZodNumber>;
  hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
  bytes: z.ZodInt;
  triangles: z.ZodInt;
  size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
  animations: z.ZodArray<z.ZodObject<{
    name: z.ZodString;
    seconds: z.ZodNumber;
  }, z.core.$strip>>;
  credit: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">>;
declare const pointPlaceMedia: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.IMAGE>;
  placeholder: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.AUDIO>;
  bitrate: z.ZodOptional<z.ZodInt>;
  channelLayout: z.ZodOptional<z.ZodString>;
  channels: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  sampleRate: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.VIDEO>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  loop: z.ZodOptional<z.ZodBoolean>;
  autoplay: z.ZodOptional<z.ZodBoolean>;
  muted: z.ZodOptional<z.ZodBoolean>;
  fit: z.ZodOptional<z.ZodEnum<{
    contain: "contain";
    cover: "cover";
  }>>;
  bitrate: z.ZodOptional<z.ZodInt>;
  codec: z.ZodOptional<z.ZodString>;
  duration: z.ZodOptional<z.ZodNumber>;
  frameRate: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.DOCUMENT>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
  sources: z.ZodArray<z.ZodObject<{
    url: z.ZodString;
    mimeType: z.ZodOptional<z.ZodString>;
    width: z.ZodOptional<z.ZodInt>;
    height: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>>;
  title: z.ZodOptional<z.ZodString>;
  alt: z.ZodOptional<z.ZodString>;
  attribution: z.ZodOptional<z.ZodObject<{
    title: z.ZodString;
    url: z.ZodOptional<z.ZodURL>;
  }, z.core.$strip>>;
  loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  sourceHash: z.ZodOptional<z.ZodString>;
  kind: z.ZodLiteral<MediaKind.MODEL>;
  poster: z.ZodOptional<z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
  heading: z.ZodOptional<z.ZodNumber>;
  scale: z.ZodOptional<z.ZodNumber>;
  altitude: z.ZodOptional<z.ZodNumber>;
  hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
  bytes: z.ZodInt;
  triangles: z.ZodInt;
  size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
  animations: z.ZodArray<z.ZodObject<{
    name: z.ZodString;
    seconds: z.ZodNumber;
  }, z.core.$strip>>;
  credit: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "kind">>;
declare const offlinePolicy: z.ZodObject<{
  image: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  audio: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  video: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  tilesWithinArea: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
  tilesOutsideArea: z.ZodOptional<z.ZodLiteral<OfflineLevel.SOFT>>;
}, z.core.$strip>;
declare const mapDisplay: z.ZodPrefault<z.ZodObject<{
  globe: z.ZodDefault<z.ZodBoolean>;
  labels: z.ZodDefault<z.ZodBoolean>;
  staticPois: z.ZodDefault<z.ZodBoolean>;
  buildings3d: z.ZodDefault<z.ZodBoolean>;
  terrain3d: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>>;
declare const preloadMapImage: z.ZodObject<{
  center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
  zoom: z.ZodNumber;
  bearing: z.ZodNumber;
  pitch: z.ZodNumber;
  width: z.ZodInt;
  height: z.ZodInt;
  ratio: z.ZodInt;
  blur: z.ZodNumber;
  quality: z.ZodInt;
  styles: z.ZodObject<{
    main: z.ZodObject<{
      category: z.ZodEnum<typeof StyleCategory>;
      key: z.ZodString;
    }, z.core.$strip>;
    dark: z.ZodOptional<z.ZodObject<{
      category: z.ZodEnum<typeof StyleCategory>;
      key: z.ZodString;
    }, z.core.$strip>>;
  }, z.core.$strip>;
  display: z.ZodPrefault<z.ZodObject<{
    globe: z.ZodDefault<z.ZodBoolean>;
    labels: z.ZodDefault<z.ZodBoolean>;
    staticPois: z.ZodDefault<z.ZodBoolean>;
    buildings3d: z.ZodDefault<z.ZodBoolean>;
    terrain3d: z.ZodDefault<z.ZodBoolean>;
  }, z.core.$strip>>;
  light: z.ZodString;
  dark: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const color: z.ZodString;
declare const schemeColor: z.ZodObject<{
  light: z.ZodString;
  dark: z.ZodOptional<z.ZodString>;
}, z.core.$catchall<z.ZodString>>;
declare const lineStyle: z.ZodObject<{
  stroke: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  strokeWidth: z.ZodOptional<z.ZodNumber>;
  strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
  strokeOpacity: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const shapeStyle: z.ZodObject<{
  stroke: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  strokeWidth: z.ZodOptional<z.ZodNumber>;
  strokeStyle: z.ZodOptional<z.ZodEnum<typeof StrokeStyle>>;
  strokeOpacity: z.ZodOptional<z.ZodNumber>;
  fill: z.ZodOptional<z.ZodObject<{
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$catchall<z.ZodString>>>;
  fillOpacity: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const mapIcon: z.ZodObject<{
  url: z.ZodString;
  size: z.ZodNumber;
}, z.core.$strip>;
declare const timeSpan: z.ZodObject<{
  startTime: z.ZodISODateTime;
  endTime: z.ZodISODateTime;
}, z.core.$strip>;
declare const timeOfDay: z.ZodString;
declare const datedTimeTableEntry: z.ZodObject<{
  id: z.ZodUUID;
  startTime: z.ZodISODateTime;
  endTime: z.ZodISODateTime;
  kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const recurringTimeTableEntry: z.ZodObject<{
  id: z.ZodUUID;
  kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
  title: z.ZodOptional<z.ZodString>;
  description: z.ZodOptional<z.ZodString>;
  days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
  opens: z.ZodString;
  closes: z.ZodString;
  validFrom: z.ZodOptional<z.ZodISODate>;
  validThrough: z.ZodOptional<z.ZodISODate>;
}, z.core.$strip>;
declare const timeTableEntry: z.ZodDiscriminatedUnion<[z.ZodObject<{
  id: z.ZodUUID;
  startTime: z.ZodISODateTime;
  endTime: z.ZodISODateTime;
  kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  id: z.ZodUUID;
  kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
  title: z.ZodOptional<z.ZodString>;
  description: z.ZodOptional<z.ZodString>;
  days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
  opens: z.ZodString;
  closes: z.ZodString;
  validFrom: z.ZodOptional<z.ZodISODate>;
  validThrough: z.ZodOptional<z.ZodISODate>;
}, z.core.$strip>], "kind">;
declare const timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
  id: z.ZodUUID;
  startTime: z.ZodISODateTime;
  endTime: z.ZodISODateTime;
  kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
  id: z.ZodUUID;
  kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
  title: z.ZodOptional<z.ZodString>;
  description: z.ZodOptional<z.ZodString>;
  days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
  opens: z.ZodString;
  closes: z.ZodString;
  validFrom: z.ZodOptional<z.ZodISODate>;
  validThrough: z.ZodOptional<z.ZodISODate>;
}, z.core.$strip>], "kind">>;
declare const objectWithCard: z.ZodObject<{
  title: z.ZodString;
  description: z.ZodOptional<z.ZodString>;
  media: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.IMAGE>;
    placeholder: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.AUDIO>;
    bitrate: z.ZodOptional<z.ZodInt>;
    channelLayout: z.ZodOptional<z.ZodString>;
    channels: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    sampleRate: z.ZodOptional<z.ZodInt>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.VIDEO>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    loop: z.ZodOptional<z.ZodBoolean>;
    autoplay: z.ZodOptional<z.ZodBoolean>;
    muted: z.ZodOptional<z.ZodBoolean>;
    fit: z.ZodOptional<z.ZodEnum<{
      contain: "contain";
      cover: "cover";
    }>>;
    bitrate: z.ZodOptional<z.ZodInt>;
    codec: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    frameRate: z.ZodOptional<z.ZodNumber>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.DOCUMENT>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
  }, z.core.$strip>, z.ZodObject<{
    sources: z.ZodArray<z.ZodObject<{
      url: z.ZodString;
      mimeType: z.ZodOptional<z.ZodString>;
      width: z.ZodOptional<z.ZodInt>;
      height: z.ZodOptional<z.ZodInt>;
    }, z.core.$strip>>;
    title: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    attribution: z.ZodOptional<z.ZodObject<{
      title: z.ZodString;
      url: z.ZodOptional<z.ZodURL>;
    }, z.core.$strip>>;
    loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
    sourceHash: z.ZodOptional<z.ZodString>;
    kind: z.ZodLiteral<MediaKind.MODEL>;
    poster: z.ZodOptional<z.ZodObject<{
      sources: z.ZodArray<z.ZodObject<{
        url: z.ZodString;
        mimeType: z.ZodOptional<z.ZodString>;
        width: z.ZodOptional<z.ZodInt>;
        height: z.ZodOptional<z.ZodInt>;
      }, z.core.$strip>>;
      title: z.ZodOptional<z.ZodString>;
      alt: z.ZodOptional<z.ZodString>;
      attribution: z.ZodOptional<z.ZodObject<{
        title: z.ZodString;
        url: z.ZodOptional<z.ZodURL>;
      }, z.core.$strip>>;
      loadOffline: z.ZodOptional<z.ZodEnum<typeof OfflineLevel>>;
      sourceHash: z.ZodOptional<z.ZodString>;
      kind: z.ZodLiteral<MediaKind.IMAGE>;
      placeholder: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    heading: z.ZodOptional<z.ZodNumber>;
    scale: z.ZodOptional<z.ZodNumber>;
    altitude: z.ZodOptional<z.ZodNumber>;
    hiddenBuildings: z.ZodOptional<z.ZodArray<z.ZodInt>>;
    bytes: z.ZodInt;
    triangles: z.ZodInt;
    size: z.ZodTuple<[z.ZodNumber, z.ZodNumber, z.ZodNumber], null>;
    animations: z.ZodArray<z.ZodObject<{
      name: z.ZodString;
      seconds: z.ZodNumber;
    }, z.core.$strip>>;
    credit: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>], "kind">>;
  timeTable: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodUUID;
    startTime: z.ZodISODateTime;
    endTime: z.ZodISODateTime;
    kind: z.ZodLiteral<TimeTableEntryKind.DATED>;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>, z.ZodObject<{
    id: z.ZodUUID;
    kind: z.ZodLiteral<TimeTableEntryKind.RECURRING>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    days: z.ZodArray<z.ZodEnum<typeof Weekday>>;
    opens: z.ZodString;
    closes: z.ZodString;
    validFrom: z.ZodOptional<z.ZodISODate>;
    validThrough: z.ZodOptional<z.ZodISODate>;
  }, z.core.$strip>], "kind">>;
  preloadMapImage: z.ZodOptional<z.ZodObject<{
    center: z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>;
    zoom: z.ZodNumber;
    bearing: z.ZodNumber;
    pitch: z.ZodNumber;
    width: z.ZodInt;
    height: z.ZodInt;
    ratio: z.ZodInt;
    blur: z.ZodNumber;
    quality: z.ZodInt;
    styles: z.ZodObject<{
      main: z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>;
      dark: z.ZodOptional<z.ZodObject<{
        category: z.ZodEnum<typeof StyleCategory>;
        key: z.ZodString;
      }, z.core.$strip>>;
    }, z.core.$strip>;
    display: z.ZodPrefault<z.ZodObject<{
      globe: z.ZodDefault<z.ZodBoolean>;
      labels: z.ZodDefault<z.ZodBoolean>;
      staticPois: z.ZodDefault<z.ZodBoolean>;
      buildings3d: z.ZodDefault<z.ZodBoolean>;
      terrain3d: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    light: z.ZodString;
    dark: z.ZodOptional<z.ZodString>;
  }, z.core.$strip>>;
}, z.core.$strip>;
declare const readReceipt: z.ZodObject<{
  id: z.ZodString;
  kind: z.ZodEnum<typeof ReceiverKind>;
  timestamp: z.ZodNumber;
}, z.core.$strip>;
declare const deliveryStats: z.ZodObject<{
  expected: z.ZodNumber;
  sent: z.ZodNumber;
  gone: z.ZodNumber;
  failed: z.ZodNumber;
  acked: z.ZodNumber;
}, z.core.$strip>;
declare const PWA_DISPLAY_MODES: readonly ['standalone', 'fullscreen', 'minimal-ui', 'browser'];
declare const pwaDisplayMode: z.ZodEnum<{
  browser: "browser";
  fullscreen: "fullscreen";
  "minimal-ui": "minimal-ui";
  standalone: "standalone";
}>;
declare const pwaDisplayOverrideMode: z.ZodEnum<{
  browser: "browser";
  fullscreen: "fullscreen";
  "minimal-ui": "minimal-ui";
  standalone: "standalone";
  "window-controls-overlay": "window-controls-overlay";
}>;
declare const screenshot: z.ZodObject<{
  url: z.ZodString;
  formFactor: z.ZodOptional<z.ZodEnum<{
    narrow: "narrow";
    wide: "wide";
  }>>;
  label: z.ZodOptional<z.ZodString>;
  platform: z.ZodOptional<z.ZodEnum<{
    android: "android";
    chrome_web_store: "chrome_web_store";
    chromeos: "chromeos";
    ios: "ios";
    ipados: "ipados";
    itunes: "itunes";
    kaios: "kaios";
    macos: "macos";
    "microsoft-inbox": "microsoft-inbox";
    "microsoft-store": "microsoft-store";
    play: "play";
    windows: "windows";
    xbox: "xbox";
  }>>;
  sizes: z.ZodOptional<z.ZodString>;
  type: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
type SchemaModule<T> = { [K in keyof T as T[K] extends z.ZodType ? K : never]: T[K]; };
type TypeOfSchemas = SchemaModule<typeof schemas_d_exports>;
type TypeOfUtilitySchemas = SchemaModule<typeof utility_schemas_d_exports>;
export type SchemaTypes = { [K in keyof TypeOfSchemas as Capitalize<K & string>]: z.infer<TypeOfSchemas[K]>; };
export type Mapplication = SchemaTypes['Mapplication'];
export type MapplicationWithMeta = SchemaTypes['MapplicationWithMeta'];
export type NewAppSettings = SchemaTypes['NewAppSettings'];
export type MapifestMessage = SchemaTypes['MapifestMessage'];
export type MapplicationInput = z.input<typeof mapplication>;
export type UtilitySchemaTypes = { [K in keyof TypeOfUtilitySchemas as Capitalize<K & string>]: z.infer<TypeOfUtilitySchemas[K]>; };
export {};