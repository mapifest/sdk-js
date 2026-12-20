var EmbedMessageKind;
((EmbedMessageKind) => {
  EmbedMessageKind["CONNECT"] = "mapifest:connect";
  EmbedMessageKind["READY"] = "mapifest:ready";
  EmbedMessageKind["EVENT"] = "mapifest:event";
})(EmbedMessageKind ||= {});
var EMBED_PROTOCOL_VERSION = 1;
var FIRST_RETRY_MS = 250;
var MAX_RETRY_MS = 2000;
var OPAQUE_ORIGIN = "null";
var isRecord = (value) => typeof value === "object" && value !== null;
var frameOrigin = (iframe) => {
  if (!iframe.src)
    return;
  try {
    const { origin } = new URL(iframe.src, iframe.ownerDocument.baseURI);
    return origin === OPAQUE_ORIGIN ? undefined : origin;
  } catch {
    return;
  }
};
var toMapplicationEvent = (data) => {
  const { name, at } = data;
  if (typeof name !== "string" || typeof at !== "number")
    return;
  return isRecord(data.data) ? { name, data: data.data, at } : { name, at };
};
var connectMapplication = (iframe, { onEvent }) => {
  const host = iframe.ownerDocument.defaultView;
  if (!host)
    return () => {};
  let ready = false;
  let retryMs = FIRST_RETRY_MS;
  let timer;
  const sendConnect = () => {
    if (!iframe.isConnected)
      return;
    const origin = frameOrigin(iframe);
    if (origin)
      iframe.contentWindow?.postMessage({ kind: "mapifest:connect" /* CONNECT */, version: EMBED_PROTOCOL_VERSION }, origin);
    timer = setTimeout(sendConnect, retryMs);
    retryMs = Math.min(retryMs * 2, MAX_RETRY_MS);
  };
  const startConnecting = () => {
    clearTimeout(timer);
    ready = false;
    retryMs = FIRST_RETRY_MS;
    sendConnect();
  };
  const onMessage = (message) => {
    if (message.source !== iframe.contentWindow || message.origin !== frameOrigin(iframe))
      return;
    const { data } = message;
    if (!isRecord(data) || data.version !== EMBED_PROTOCOL_VERSION)
      return;
    if (data.kind === "mapifest:ready" /* READY */) {
      ready = true;
      clearTimeout(timer);
      return;
    }
    if (data.kind !== "mapifest:event" /* EVENT */ || !ready)
      return;
    const event = toMapplicationEvent(data);
    if (event)
      onEvent(event);
  };
  host.addEventListener("message", onMessage);
  iframe.addEventListener("load", startConnecting);
  startConnecting();
  return () => {
    clearTimeout(timer);
    host.removeEventListener("message", onMessage);
    iframe.removeEventListener("load", startConnecting);
  };
};
export {
  EMBED_PROTOCOL_VERSION,
  EmbedMessageKind,
  connectMapplication
};
