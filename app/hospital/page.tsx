import { hospitalMetadata } from "@/lib/hospital-metadata";
import HomeContent from "@/components/HomeContent";
import { LocalizedContent } from "@/components/Language";
import { getPublishedNews } from "@/lib/news-store";

export const dynamic = "force-dynamic";
export default async function HospitalPage() {
  return <LocalizedContent><HomeContent newsItems={await getPublishedNews()} /></LocalizedContent>;
}

export function generateMetadata({searchParams}: { searchParams: Promise<Record<string,string | string[] | undefined>> }) { return hospitalMetadata(searchParams); }
