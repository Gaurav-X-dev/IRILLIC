import { isSafePublicUrl } from "./safe-url";

export const aboutHeroVideoHint =
  "Paste a YouTube video link or choose an MP4 from the Media Library.";

export function aboutHeroVideoSource(value: string) {
  const source = value.trim();
  if (!isSafePublicUrl(source)) return null;

  if (source.startsWith("/")) {
    const pathname = new URL(source, "https://irillic.example").pathname;
    return /\.(mp4|webm|ogv)$/i.test(pathname)
      ? { kind: "file" as const, src: source }
      : null;
  }

  const url = new URL(source);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port
  )
    return null;

  const [, segment, pathId, extra] = url.pathname.replace(/\/$/, "").split("/");
  let id: string | null | undefined;
  switch (url.hostname) {
    case "youtu.be":
      if (pathId === undefined) id = segment;
      break;
    case "www.youtube-nocookie.com":
    case "youtube-nocookie.com":
      if (segment === "embed" && extra === undefined) id = pathId;
      break;
    case "www.youtube.com":
    case "youtube.com":
    case "m.youtube.com":
      if (segment === "watch" && pathId === undefined)
        id = url.searchParams.get("v");
      if (["embed", "shorts", "live"].includes(segment) && extra === undefined)
        id = pathId;
      break;
  }
  return id && /^[\w-]{11}$/.test(id)
    ? {
        kind: "youtube" as const,
        src: `https://www.youtube-nocookie.com/embed/${id}`,
      }
    : null;
}
