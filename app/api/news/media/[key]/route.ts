import { getPublishedNews, readNews } from "@/lib/news-store";
import { getCmsUser } from "@/lib/news-admin-session";
import { readNewsMedia } from "@/lib/news-media";

function referencesKey(item: { coverImage?: string; uploadedPhotos?: string[]; uploadedVideos?: string[] }, key: string) {
  return item.coverImage === key
    || Boolean(item.uploadedPhotos?.includes(key))
    || Boolean(item.uploadedVideos?.includes(key));
}

export async function GET(request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const published = await getPublishedNews();
  let allowed = published.some(item => referencesKey(item, key));
  if (!allowed && await getCmsUser().catch(() => null)) {
    const { items } = await readNews();
    allowed = items.some(item => referencesKey(item, key));
  }
  if (!allowed) return new Response(null, { status: 404 });

  const media = await readNewsMedia(key);
  if (!media) return new Response(null, { status: 404 });

  const total = media.bytes.length;
  const headers: Record<string, string> = {
    "Content-Type": media.contentType,
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };

  const rangeHeader = request.headers.get("range");
  if (rangeHeader && media.contentType.startsWith("video/")) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), total - 1) : total - 1;
    if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
    }
    const chunk = media.bytes.subarray(start, end + 1);
    return new Response(new Uint8Array(chunk), {
      status: 206,
      headers: {
        ...headers,
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Content-Length": String(chunk.length),
      },
    });
  }

  return new Response(new Uint8Array(media.bytes), {
    headers: {
      ...headers,
      "Content-Length": String(total),
    },
  });
}
