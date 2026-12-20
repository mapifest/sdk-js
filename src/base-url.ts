export type UrlLike = string | URL

export type BaseUrl = `${string}/`

export type RelativePath<S extends string> = S extends `/${string}` ? never : S

export const newUrl = <S extends string>(path: RelativePath<S>, base: BaseUrl): URL => {
  if (path.startsWith('/')) {
    throw new TypeError(
      `newUrl: path must be relative to the base, but got ${JSON.stringify(path)}. A leading slash ` +
        `resolves from the origin and discards the base's path — drop it, or use \`new URL\` if that is meant.`
    )
  }
  return new URL(path, base)
}

export function baseUrl(urlLike: UrlLike, stripSearchAndHash?: true): BaseUrl
export function baseUrl(urlLike: UrlLike, stripSearchAndHash: false): URL
export function baseUrl(urlLike: UrlLike, stripSearchAndHash = true): BaseUrl | URL {
  const url = new URL(urlLike)
  if (!url.pathname.startsWith('/')) {
    throw new TypeError(
      `baseUrl: ${url.protocol} has an opaque path and cannot have one composed onto it (got ` +
        `${JSON.stringify(String(urlLike))}). A fetch base needs a hierarchical url — http(s), or file.`
    )
  }
  if (!/\/$/.test(url.pathname)) url.pathname = `${url.pathname}/`
  if (!stripSearchAndHash) return url
  url.search = ''
  url.hash = ''
  return url.toString() as BaseUrl
}
