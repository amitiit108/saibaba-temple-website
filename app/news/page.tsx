import { getPublishedNews } from "@/lib/news-store";
import type { Metadata } from "next";
import HospitalNews from "@/components/HospitalNews";

export const metadata: Metadata = { title: "News & Events" };

export const dynamic = "force-dynamic";

export default async function NewsArchivePage() {
  return (
    <main id="main-content">
      <HospitalNews display="archive" newsItems={await getPublishedNews()} />
    </main>
  );
}
