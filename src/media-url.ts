export type SourceLike = {
  url: string
  mimeType?: string | undefined
  width?: number | undefined
  height?: number | undefined
  size?: number | undefined
}

export type SourcesLike = { sources?: readonly SourceLike[] | undefined } | undefined

export const mediaUrl = (item: SourcesLike) => item?.sources?.[0]?.url
