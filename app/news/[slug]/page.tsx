import { notFound } from "next/navigation";
import { getPublishedNews } from "@/lib/news-store";
import NewsArticle from "@/components/NewsArticle";
export const dynamic = "force-dynamic";
type Props = {params: Promise<{slug: string}>};
export async function generateMetadata({params}: Props) { const slug = (await params).slug; return {title: (await getPublishedNews()).find(n => n.slug === slug)?.title ?? "Hospital news"}; }
export default async function NewsPage({params}: Props) {
  const {slug} = await params; const news = (await getPublishedNews()).find(n => n.slug === slug); if (!news) notFound();
  return <NewsArticle news={news} />;
}
