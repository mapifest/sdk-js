var MediaKind;
((MediaKind) => {
  MediaKind["AUDIO"] = "AUDIO";
  MediaKind["DOCUMENT"] = "DOCUMENT";
  MediaKind["IMAGE"] = "IMAGE";
  MediaKind["MODEL"] = "MODEL";
  MediaKind["VIDEO"] = "VIDEO";
})(MediaKind ||= {});
var OfflineLevel;
((OfflineLevel) => {
  OfflineLevel["SOFT"] = "soft";
  OfflineLevel["HARD"] = "hard";
})(OfflineLevel ||= {});
var TimeTableEntryKind;
((TimeTableEntryKind) => {
  TimeTableEntryKind["DATED"] = "DATED";
  TimeTableEntryKind["RECURRING"] = "RECURRING";
})(TimeTableEntryKind ||= {});
var PlaceKind;
((PlaceKind) => {
  PlaceKind["POINT"] = "POINT";
  PlaceKind["AREA"] = "AREA";
})(PlaceKind ||= {});
var PlaceShapeKind;
((PlaceShapeKind) => {
  PlaceShapeKind["RECTANGLE"] = "RECTANGLE";
  PlaceShapeKind["POLYGON"] = "POLYGON";
  PlaceShapeKind["CIRCLE"] = "CIRCLE";
})(PlaceShapeKind ||= {});
var RoutePointKind;
((RoutePointKind) => {
  RoutePointKind["PLACE"] = "PLACE";
  RoutePointKind["WAYPOINT"] = "WAYPOINT";
})(RoutePointKind ||= {});
var StrokeStyle;
((StrokeStyle) => {
  StrokeStyle["SOLID"] = "SOLID";
  StrokeStyle["DASHED"] = "DASHED";
  StrokeStyle["DOTTED"] = "DOTTED";
})(StrokeStyle ||= {});
var MigrationOutcome;
((MigrationOutcome) => {
  MigrationOutcome["MIGRATED"] = "MIGRATED";
  MigrationOutcome["CURRENT"] = "CURRENT";
  MigrationOutcome["REFUSED"] = "REFUSED";
})(MigrationOutcome ||= {});
var Weekday;
((Weekday) => {
  Weekday["MONDAY"] = "MONDAY";
  Weekday["TUESDAY"] = "TUESDAY";
  Weekday["WEDNESDAY"] = "WEDNESDAY";
  Weekday["THURSDAY"] = "THURSDAY";
  Weekday["FRIDAY"] = "FRIDAY";
  Weekday["SATURDAY"] = "SATURDAY";
  Weekday["SUNDAY"] = "SUNDAY";
})(Weekday ||= {});
var RoutingMode;
((RoutingMode) => {
  RoutingMode["PEDESTRIAN"] = "PEDESTRIAN";
  RoutingMode["BICYCLE"] = "BICYCLE";
  RoutingMode["AUTO"] = "AUTO";
  RoutingMode["OTHER"] = "OTHER";
})(RoutingMode ||= {});
var RoutingProvider;
((RoutingProvider) => {
  RoutingProvider["VALHALLA"] = "VALHALLA";
})(RoutingProvider ||= {});
var MapifestMessageKind;
((MapifestMessageKind) => {
  MapifestMessageKind["MESSAGE"] = "MESSAGE";
  MapifestMessageKind["NOTIFICATION"] = "NOTIFICATION";
})(MapifestMessageKind ||= {});
var ReceiverKind;
((ReceiverKind) => {
  ReceiverKind["USER"] = "USER";
  ReceiverKind["GROUP"] = "GROUP";
})(ReceiverKind ||= {});
var ApiTokenScope;
((ApiTokenScope) => {
  ApiTokenScope["READ"] = "READ";
  ApiTokenScope["WRITE"] = "WRITE";
  ApiTokenScope["PUBLISH"] = "PUBLISH";
  ApiTokenScope["ADMIN_UI"] = "ADMIN_UI";
  ApiTokenScope["ADMIN"] = "ADMIN";
})(ApiTokenScope ||= {});
var AnalyticsEventApplication;
((AnalyticsEventApplication) => {
  AnalyticsEventApplication["MAP_ZOOM_IN"] = "map-zoom-in";
  AnalyticsEventApplication["MAP_ZOOM_OUT"] = "map-zoom-out";
  AnalyticsEventApplication["MAP_RECENTER"] = "map-recenter";
  AnalyticsEventApplication["MAP_SAVED_VIEW"] = "map-saved-view";
  AnalyticsEventApplication["MAP_CLUSTER_CLICK"] = "map-cluster-click";
  AnalyticsEventApplication["MAP_PLACE_CLICK"] = "map-place-click";
  AnalyticsEventApplication["LOCATION_FIND"] = "location-find";
  AnalyticsEventApplication["LOCATION_FOUND"] = "location-found";
  AnalyticsEventApplication["SEARCH_OPEN"] = "search-open";
  AnalyticsEventApplication["SEARCH_RESULT_CLICK"] = "search-result-click";
  AnalyticsEventApplication["THEME_TOGGLE"] = "theme-toggle";
  AnalyticsEventApplication["INSTALL_PROMPT"] = "install-prompt";
  AnalyticsEventApplication["INSTALL_ANSWER"] = "install-answer";
  AnalyticsEventApplication["NAV_FAVORITES_OPEN"] = "nav-favorites-open";
  AnalyticsEventApplication["NAV_PLACE_CLICK"] = "nav-place-click";
  AnalyticsEventApplication["FAVORITE_TOGGLE"] = "favorite-toggle";
  AnalyticsEventApplication["FAVORITES_DRAWER_CLOSE"] = "favorites-drawer-close";
  AnalyticsEventApplication["FAVORITES_PLACE_NAVIGATE"] = "favorites-place-navigate";
  AnalyticsEventApplication["SHARE_FACEBOOK"] = "share-facebook";
  AnalyticsEventApplication["SHARE_X"] = "share-x";
  AnalyticsEventApplication["SHARE_COPY_LINK"] = "share-copy-link";
  AnalyticsEventApplication["SHARE_NATIVE"] = "share-native";
  AnalyticsEventApplication["SHARE_QR"] = "share-qr";
  AnalyticsEventApplication["TIMETABLE_TOGGLE"] = "timetable-toggle";
  AnalyticsEventApplication["ABOUT_OPEN"] = "about-open";
  AnalyticsEventApplication["PAGE_LOAD"] = "page-load";
})(AnalyticsEventApplication ||= {});
var InstallAnswer;
((InstallAnswer) => {
  InstallAnswer["YES"] = "yes";
  InstallAnswer["NO"] = "no";
  InstallAnswer["NEVER"] = "never";
})(InstallAnswer ||= {});
var StyleCategory;
((StyleCategory) => {
  StyleCategory["BASEMAPKIT"] = "basemapkit";
  StyleCategory["MAPIFEST"] = "mapifest";
  StyleCategory["PROTOMAPS"] = "protomaps";
  StyleCategory["RASTER"] = "raster";
})(StyleCategory ||= {});
var newUrl = (path, base) => {
  if (path.startsWith("/")) {
    throw new TypeError(`newUrl: path must be relative to the base, but got ${JSON.stringify(path)}. A leading slash ` + `resolves from the origin and discards the base's path — drop it, or use \`new URL\` if that is meant.`);
  }
  return new URL(path, base);
};
function baseUrl(urlLike, stripSearchAndHash = true) {
  const url = new URL(urlLike);
  if (!url.pathname.startsWith("/")) {
    throw new TypeError(`baseUrl: ${url.protocol} has an opaque path and cannot have one composed onto it (got ` + `${JSON.stringify(String(urlLike))}). A fetch base needs a hierarchical url — http(s), or file.`);
  }
  if (!/\/$/.test(url.pathname))
    url.pathname = `${url.pathname}/`;
  if (!stripSearchAndHash)
    return url;
  url.search = "";
  url.hash = "";
  return url.toString();
}

var mediaUrl = (item) => item?.sources?.[0]?.url;

var sleep = (ms, signal) => new Promise((resolve) => {
  if (signal?.aborted)
    return resolve();
  const done = () => {
    clearTimeout(timer);
    signal?.removeEventListener("abort", done);
    resolve();
  };
  const timer = setTimeout(done, ms);
  signal?.addEventListener("abort", done, { once: true });
});

var isPlainObject = (value) => typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype;
var isFlatValidationErrors = (value) => isPlainObject(value) && Object.values(value).every((messages) => Array.isArray(messages) && messages.every((m) => typeof m === "string"));
var POLL_DEADLINE_MS = 960000;
var pollInterval = (elapsedMs) => elapsedMs < 15000 ? 1000 : elapsedMs < 60000 ? 2000 : 5000;
var MAX_CONSECUTIVE_POLL_FAILURES = 5;
var errorText = (error, fallback) => error || fallback;
var failed = (error, statusText = "Upload failed") => ({
  ok: false,
  status: 0,
  statusText,
  url: "",
  error: errorText(error, statusText)
});
var aborted = (error = "Upload cancelled") => failed(error, "Aborted");
var pollForVerdict = async (read, verdictOn, { signal, cancelled, timedOut }) => {
  const startedAt = Date.now();
  let consecutiveFailures = 0;
  for (;; ) {
    if (signal?.aborted)
      return cancelled;
    const answer = await read();
    if (signal?.aborted)
      return cancelled;
    if (!answer.ok) {
      consecutiveFailures += 1;
      if (consecutiveFailures >= MAX_CONSECUTIVE_POLL_FAILURES)
        return answer;
      await sleep(pollInterval(Date.now() - startedAt), signal);
      continue;
    }
    consecutiveFailures = 0;
    const verdict = verdictOn(answer);
    if (verdict)
      return verdict;
    const elapsed = Date.now() - startedAt;
    if (elapsed > POLL_DEADLINE_MS)
      return timedOut;
    await sleep(pollInterval(elapsed), signal);
  }
};
var describeBase = (baseUrl) => {
  try {
    return JSON.stringify(String(baseUrl));
  } catch {
    return `a ${typeof baseUrl} whose toString() threw`;
  }
};
var refuseBase = (baseUrl, why, cause) => {
  const error = new TypeError(`@mapifest/sdk: \`baseUrl\` ${why} — received ${describeBase(baseUrl)}. It must be an ABSOLUTE ` + 'http(s) url including the version segment, e.g. "https://api.mapifest.com/v0/".');
  if (cause !== undefined)
    error.cause = cause;
  return error;
};
var resolveBase = (baseUrl2) => {
  let base;
  try {
    base = baseUrl(baseUrl2);
  } catch (cause) {
    let parses = true;
    try {
      new URL(baseUrl2);
    } catch {
      parses = false;
    }
    throw refuseBase(baseUrl2, parses ? "has an opaque path, so a request path cannot be composed onto it" : "could not be parsed as a url; a path on its own has no origin to resolve against, so " + "in a browser compose one from location.origin", cause);
  }
  const { protocol } = new URL(base);
  if (protocol !== "http:" && protocol !== "https:") {
    throw refuseBase(baseUrl2, `is ${protocol} — this client speaks http and https`);
  }
  return base;
};
var InstallableServerConfig;
((InstallableServerConfig) => {
  InstallableServerConfig["APACHE"] = "apache";
  InstallableServerConfig["CLOUDFLARE"] = "cloudflare";
  InstallableServerConfig["NETLIFY"] = "netlify";
})(InstallableServerConfig ||= {});
var BuildKind;
((BuildKind) => {
  BuildKind["PUBLISH"] = "publish";
  BuildKind["EXPORT"] = "export";
})(BuildKind ||= {});
var buildInProgressOf = ({ body }) => {
  const named = isPlainObject(body) ? body.buildInProgress : undefined;
  return Object.values(BuildKind).includes(named) ? named : undefined;
};
var MediaUploadKind;
((MediaUploadKind) => {
  MediaUploadKind["IMAGE"] = "image";
  MediaUploadKind["AUDIO"] = "audio";
})(MediaUploadKind ||= {});
var MediaUploadPhase;
((MediaUploadPhase) => {
  MediaUploadPhase["UPLOADING"] = "uploading";
  MediaUploadPhase["PROCESSING"] = "processing";
})(MediaUploadPhase ||= {});
var UNSENDABLE_SEGMENTS = new Set(["", ".", ".."]);
var encodeSegment = (segment) => {
  if (UNSENDABLE_SEGMENTS.has(segment))
    return;
  try {
    return encodeURIComponent(segment);
  } catch {
    return;
  }
};
var route = (literals, ...segments) => {
  const encoded = [];
  for (const segment of segments) {
    const one = encodeSegment(segment);
    if (one === undefined) {
      return {
        refusal: `@mapifest/sdk: ${JSON.stringify(segment)} cannot be an id or a file name in a request's path, so ` + 'nothing was sent. "", "." and ".." would send the request to another route, and a string that is ' + "not well-formed cannot be encoded."
      };
    }
    encoded.push(one);
  }
  return { path: String.raw(literals, ...encoded) };
};
var refusedAt = ({ refusal }) => failed(refusal, "Invalid path segment");
var urlUnder = (base, path) => {
  if (path.startsWith("/"))
    return;
  try {
    const url = newUrl(path, base);
    return url.href.startsWith(base) ? url : undefined;
  } catch {
    return;
  }
};
var refusedPath = (path, base) => failed(`@mapifest/sdk: request() takes a path relative to baseUrl (${base}) that stays under it, such as ` + `"mapplication", and ${JSON.stringify(path)} is not one, so nothing was sent: a leading slash, an ` + 'address elsewhere and ".." that climbs out of baseUrl are refused.', "Invalid path");
var sendVia = (request) => async (target, init, query) => {
  if ("refusal" in target)
    return refusedAt(target);
  const search = query?.toString();
  return request(search ? `${target.path}?${search}` : target.path, init);
};
var uploadStatusRoute = (mapplicationId, uploadId) => route`media/${mapplicationId}/status/${uploadId}`;
var imageQuery = ({ size, resizeWidth, resizeHeight, noConvert }) => {
  const searchParams = new URLSearchParams;
  if (size !== undefined)
    searchParams.set("size", size.toString());
  if (resizeWidth)
    searchParams.set("resizeWidth", resizeWidth.toString());
  if (resizeHeight)
    searchParams.set("resizeHeight", resizeHeight.toString());
  if (noConvert)
    searchParams.set("noConvert", "true");
  return searchParams;
};
var audioQuery = ({ size, bitrate, noConvert }) => {
  const searchParams = new URLSearchParams;
  if (size !== undefined)
    searchParams.set("size", size.toString());
  if (bitrate)
    searchParams.set("bitrate", bitrate.toString());
  if (noConvert)
    searchParams.set("noConvert", "true");
  return searchParams;
};
var sendFileVia = (put) => async (presign, file, { onPhase, signal }) => {
  if (signal?.aborted)
    return aborted();
  const presigned = await presign();
  if (!presigned.ok)
    return presigned;
  if (signal?.aborted)
    return aborted();
  onPhase?.("uploading" /* UPLOADING */);
  if (!await put(presigned.data.presignedUrl, file, signal)) {
    return signal?.aborted ? aborted() : failed("Failed to upload file");
  }
  if (signal?.aborted)
    return aborted();
  return { ...presigned, data: { uploadId: presigned.data.uploadId } };
};
var awaitUploadVia = (request) => {
  const send = sendVia(request);
  return async (mapplicationId, uploadId, { onPhase, signal }) => {
    if (signal?.aborted)
      return aborted();
    const statusRoute = uploadStatusRoute(mapplicationId, uploadId);
    if ("refusal" in statusRoute)
      return refusedAt(statusRoute);
    onPhase?.("processing" /* PROCESSING */);
    return pollForVerdict(() => send(statusRoute, { method: "GET" }), (answer) => {
      const { data } = answer;
      if (data.status === "error")
        return failed(data.message);
      return data.status === "complete" ? { ...answer, data } : undefined;
    }, { signal, cancelled: aborted(), timedOut: failed("Processing timed out") });
  };
};
var BUILD_STATE = {
  ["publish" /* PUBLISH */]: { flag: "publishInProgress", failure: "publishError", name: "Publish" },
  ["export" /* EXPORT */]: { flag: "exportInProgress", failure: "exportError", name: "Export" }
};
var createClient = (options) => {
  const base = resolveBase(options.baseUrl);
  const doFetch = options.fetch ?? ((input, init) => fetch(input, init));
  let token = options.token;
  const sentWith = (init) => {
    const serialize = isPlainObject(init.body);
    const body = serialize ? JSON.stringify(init.body) : init.body;
    const headers = new Headers(init.headers);
    if (serialize && !headers.has("Content-Type"))
      headers.set("Content-Type", "application/json");
    if (token) {
      try {
        headers.set("Authorization", `Bearer ${token}`);
      } catch {
        throw new TypeError("The session holds a character no request can carry");
      }
    }
    if (options.requestId)
      headers.set("x-request-id", options.requestId);
    return {
      ...init,
      body,
      ...!token ? { credentials: "include" } : undefined,
      headers
    };
  };
  const request = async (path, init) => {
    const url = urlUnder(base, path);
    if (!url)
      return refusedPath(path, base);
    let response;
    try {
      response = await doFetch(url, sentWith(init));
    } catch (e) {
      return failed(e instanceof Error ? e.message : String(e), "Network error");
    }
    const { ok, status, statusText, url: responseUrl } = response;
    if (!ok) {
      let body;
      try {
        body = await response.json();
      } catch {
        return { ok, status, statusText, url: responseUrl, error: `Request failed with status ${status}` };
      }
      const parsed = isPlainObject(body) ? body : undefined;
      const error = typeof parsed?.error === "string" ? parsed.error : "";
      const validationErrors = isFlatValidationErrors(parsed?.validationErrors) ? parsed.validationErrors : undefined;
      return {
        ok,
        status,
        statusText,
        url: responseUrl,
        error: errorText(error, `Request failed with status ${status}`),
        ...validationErrors ? { validationErrors } : {},
        body
      };
    }
    if (status === 204)
      return { ok, status, statusText, url: responseUrl, data: undefined };
    try {
      return { ok, status, statusText, url: responseUrl, data: await response.json() };
    } catch (e) {
      return {
        ok: false,
        status,
        statusText,
        url: responseUrl,
        error: `Expected JSON from ${responseUrl}: ${e instanceof Error ? e.message : String(e)}`
      };
    }
  };
  const send = sendVia(request);
  const exchangeApiToken = async (apiToken) => {
    const result = await request("auth/exchange", {
      method: "POST",
      body: { token: apiToken }
    });
    if (result.ok && result.data?.token)
      token = result.data.token;
    return result;
  };
  const readMapplication = (target) => send(target, { method: "GET" });
  const openForEditing = (id) => send(route`mapplication-draft/${id}`, { method: "POST" });
  const newMapplicationId = () => request("mapplication-draft/new", { method: "POST" });
  const saveMapplication = (mapplication, isNew, { expectedUpdated } = {}) => request("mapplication-draft", {
    method: isNew ? "POST" : "PUT",
    body: { mapplication, expectedUpdated }
  });
  const createMapplication = async (mapplication) => {
    const issued = await newMapplicationId();
    if (!issued.ok)
      return issued;
    return saveMapplication({ ...mapplication, id: issued.data.id }, true);
  };
  const updateMapplication = async (id, change) => {
    const opened = await openForEditing(id);
    if (!opened.ok)
      return opened;
    const { mapplication, migration, updated } = opened.data;
    if (migration?.kind === "REFUSED" /* REFUSED */) {
      return failed(`This mapplication cannot be brought up to date, so it was not changed: it ${migration.reason}.`, "Update refused");
    }
    return saveMapplication(await change(mapplication), false, { expectedUpdated: updated });
  };
  const awaitBuild = async (id, kind, { signal }) => {
    const target = route`mapplication/${id}`;
    if ("refusal" in target)
      return refusedAt(target);
    const { flag, failure, name } = BUILD_STATE[kind];
    return pollForVerdict(() => readMapplication(target), (answer) => {
      if (answer.data[flag])
        return;
      const error = answer.data[failure];
      return error ? failed(error, `${name} failed`) : answer;
    }, { signal, cancelled: aborted("Wait cancelled"), timedOut: failed(`${name} timed out`, `${name} failed`) });
  };
  const awaitPublish = async (id, { signal } = {}) => {
    const ended = await awaitBuild(id, "publish" /* PUBLISH */, { signal });
    if (!ended.ok)
      return ended;
    const { published, slug } = ended.data;
    if (!published || !slug)
      return failed("This mapplication is not published", "Publish failed");
    return { ...ended, data: { ...ended.data, published, slug } };
  };
  const awaitExport = async (id, { signal } = {}) => {
    const ended = await awaitBuild(id, "export" /* EXPORT */, { signal });
    if (!ended.ok)
      return ended;
    const { lastExport } = ended.data;
    if (!lastExport)
      return failed("This mapplication has not been exported", "Export failed");
    return { ...ended, data: { ...ended.data, lastExport } };
  };
  const sendUpload = (target, file, searchParams) => send(target, { method: "POST", headers: { "Content-Type": file.type || "application/octet-stream" }, body: file }, searchParams);
  const uploadImage = async (mapplicationId, file, imageOptions = {}, fileName) => {
    const target = fileName ? route`mapplication-draft/${mapplicationId}/upload/image/${fileName}` : route`mapplication-draft/${mapplicationId}/upload/image`;
    return sendUpload(target, file, imageQuery(imageOptions));
  };
  const uploadAudio = async (mapplicationId, file, audioOptions = {}, fileName) => {
    const target = fileName ? route`mapplication-draft/${mapplicationId}/upload/audio/${fileName}` : route`mapplication-draft/${mapplicationId}/upload/audio`;
    return sendUpload(target, file, audioQuery(audioOptions));
  };
  const uploadAppIcon = async (mapplicationId, file) => {
    const result = await uploadImage(mapplicationId, file, { resizeWidth: 512, resizeHeight: 512 });
    if (!result.ok)
      return result;
    const iconUrl = mediaUrl(result.data);
    if (iconUrl)
      return { ...result, data: iconUrl };
    const { status, statusText, url } = result;
    return { ok: false, status, statusText, url, error: `Expected an image address from ${url}` };
  };
  const getAudioPresignedUrl = async (mapplicationId, audioOptions, fileName) => {
    const target = fileName ? route`media/${mapplicationId}/audio/${fileName}` : route`media/${mapplicationId}/audio`;
    return send(target, { method: "POST" }, audioQuery(audioOptions));
  };
  const getImagePresignedUrl = async (mapplicationId, imageOptions) => {
    const { fileName } = imageOptions;
    const target = fileName ? route`media/${mapplicationId}/image/${fileName}` : route`media/${mapplicationId}/image`;
    return send(target, { method: "POST" }, imageQuery(imageOptions));
  };
  const uploadToPresignedUrl = async (presignedUrl, file, signal) => {
    try {
      const response = await doFetch(presignedUrl, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type || "application/octet-stream" },
        ...signal ? { signal } : {}
      });
      return response.ok;
    } catch {
      return false;
    }
  };
  const getUploadStatus = (mapplicationId, uploadId) => send(uploadStatusRoute(mapplicationId, uploadId), { method: "GET" });
  const sendFile = sendFileVia(uploadToPresignedUrl);
  const awaitUpload = awaitUploadVia(request);
  const startMediaUpload = async (mapplicationId, kind, file, uploadOptions = {}) => {
    const { fileName, resizeWidth, resizeHeight, bitrate, noConvert } = uploadOptions;
    const { size } = file;
    const presign = () => kind === "image" /* IMAGE */ ? getImagePresignedUrl(mapplicationId, { size, resizeWidth, resizeHeight, noConvert, fileName }) : getAudioPresignedUrl(mapplicationId, { size, bitrate, noConvert }, fileName);
    return sendFile(presign, file, uploadOptions);
  };
  const awaitMediaUpload = async (mapplicationId, kind, uploadId, waitOptions = {}) => {
    const completed = await awaitUpload(mapplicationId, uploadId, waitOptions);
    if (!completed.ok)
      return completed;
    const { sources, sourceHash, placeholder, meta } = completed.data;
    const common = { sources, ...sourceHash ? { sourceHash } : {} };
    if (kind === "image" /* IMAGE */) {
      return { ...completed, data: { ...common, kind: "IMAGE" /* IMAGE */, ...placeholder ? { placeholder } : {} } };
    }
    const recording = {
      ...meta,
      ...meta?.bitrate != null && { bitrate: Math.round(meta.bitrate) },
      ...meta?.sampleRate != null && { sampleRate: Math.round(meta.sampleRate) }
    };
    return { ...completed, data: { ...common, ...recording, kind: "AUDIO" /* AUDIO */ } };
  };
  const uploadMedia = async (mapplicationId, kind, file, uploadOptions = {}) => {
    const started = await startMediaUpload(mapplicationId, kind, file, uploadOptions);
    if (!started.ok)
      return started;
    return awaitMediaUpload(mapplicationId, kind, started.data.uploadId, uploadOptions);
  };
  const generateSpeech = (mapplicationId, body, { signal } = {}) => send(route`media/${mapplicationId}/speech`, {
    method: "POST",
    body,
    ...signal ? { signal } : {}
  });
  return {
    request,
    getProfile: () => request("auth/me", { method: "GET" }),
    exchangeApiToken,
    getToken: () => token,
    setToken: (next) => {
      token = next;
    },
    listMapplications: () => request("mapplication", { method: "GET" }),
    listSharedMapplications: () => request("mapifest-user/shared-mapplications", { method: "GET" }),
    getMapplication: (id) => readMapplication(route`mapplication/${id}`),
    deleteMapplication: (id) => send(route`mapplication/${id}`, { method: "DELETE" }),
    publishMapplication: (id, { force } = {}) => send(route`mapplication/${id}/publish`, { method: "POST" }, force ? new URLSearchParams({ force: "true" }) : undefined),
    awaitPublish,
    unpublishMapplication: (id) => send(route`mapplication/${id}/unpublish`, { method: "POST" }),
    exportMapplication: (id, { force, webServerConfig } = {}) => {
      const searchParams = new URLSearchParams;
      if (webServerConfig?.length)
        searchParams.set("web-server-config", webServerConfig.join(","));
      if (force)
        searchParams.set("force", "true");
      return send(route`mapplication/${id}/export`, { method: "POST" }, searchParams);
    },
    awaitExport,
    getStorageStats: (id) => send(route`mapplication/${id}/storage-stats`, { method: "GET" }),
    getBuildQuota: () => request("mapifest-user/build-quota", { method: "GET" }),
    cloneMapplication: (id, options = {}) => send(route`mapplication/${id}/clone`, {
      method: "POST",
      body: options.name === undefined ? {} : { name: options.name }
    }),
    createMapplication,
    updateMapplication,
    openForEditing,
    getDefaultMapplication: () => request("mapplication-draft/validate", { method: "GET" }),
    newMapplicationId,
    validateMapplication: (mapplication, flat = true) => request(flat ? "mapplication-draft/validate" : "mapplication-draft/validate?flat=false", { method: "POST", body: { mapplication } }),
    saveMapplication,
    uploadImage,
    uploadAudio,
    uploadAppIcon,
    getAudioPresignedUrl,
    getImagePresignedUrl,
    uploadToPresignedUrl,
    getUploadStatus,
    startMediaUpload,
    awaitMediaUpload,
    uploadMedia,
    generateSpeech,
    listMessages: () => request("messages", { method: "GET" }),
    getMessage: (id) => send(route`messages/${id}`, { method: "GET" }),
    markMessageRead: (id) => send(route`messages/${id}`, { method: "PATCH", body: { read: true } }),
    markMessageUnread: (id) => send(route`messages/${id}`, { method: "PATCH", body: { read: false } }),
    deleteMessage: (id) => send(route`messages/${id}`, { method: "DELETE" })
  };
};
var createPublicClient = (options) => createClient(options);
var WITHOUT_RESPONSE = { getToken: true, setToken: true, uploadToPresignedUrl: true };
var answeringData = (client, handleError) => {
  const handOver = handleError;
  const dataOf = (method) => async (...args) => {
    const response = await method(...args);
    if (response.ok)
      return response.data;
    await handOver(response.error, response);
    throw new Error(response.error);
  };
  return Object.fromEntries(Object.entries(client).map(([name, method]) => [name, name in WITHOUT_RESPONSE ? method : dataOf(method)]));
};
function createMapifestApi(options) {
  const client = createPublicClient(options);
  return options.handleError ? answeringData(client, options.handleError) : client;
}
export {
  AnalyticsEventApplication,
  ApiTokenScope,
  BuildKind,
  InstallAnswer,
  InstallableServerConfig,
  MapifestMessageKind,
  MediaKind,
  MediaUploadKind,
  MediaUploadPhase,
  MigrationOutcome,
  OfflineLevel,
  PlaceKind,
  PlaceShapeKind,
  ReceiverKind,
  RoutePointKind,
  RoutingMode,
  RoutingProvider,
  StrokeStyle,
  StyleCategory,
  TimeTableEntryKind,
  Weekday,
  buildInProgressOf,
  createMapifestApi,
  createMapifestApi as default
};
