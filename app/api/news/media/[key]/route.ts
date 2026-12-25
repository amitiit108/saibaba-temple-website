import { getPublishedNews } from "@/lib/news-store";
import { readNewsImage } from "@/lib/news-media";

export async function GET(_request: Request, { params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const published = await getPublishedNews();
  if (!published.some(item => item.coverImage === key)) return new Response(null, { status: 404 });
  const image = await readNewsImage(key);
  if (!image) return new Response(null, { status: 404 });
  return new Response(new Uint8Array(image.bytes), {
    headers: {
      "Content-Type": image.contentType,
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
