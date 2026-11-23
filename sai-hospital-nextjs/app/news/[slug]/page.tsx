import { notFound } from "next/navigation";
import { hospitalNews } from "@/lib/news";
import { LocalizedContent } from "@/components/Language";
export const dynamicParams = false;
export function generateStaticParams() { return hospitalNews.map(({slug}) => ({slug})); }
type Props = {params: Promise<{slug: string}>};
export async function generateMetadata({params}: Props) { const slug = (await params).slug; return {title: hospitalNews.find(n => n.slug === slug)?.title ?? "Hospital news"}; }
export default async function NewsPage({params}: Props) {
  const {slug} = await params; const news = hospitalNews.find(n => n.slug === slug); if (!news) notFound();
  return <LocalizedContent><main id="main-content"><article className="contact-section news-article">
    <nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/#news">News</a></nav>
    <p className="eyebrow-text"><time dateTime={news.date}>{news.dateLabel}</time> · {news.hospital}</p><h1>{news.title}</h1>
    <img className="news-feature" src={`/images/news/news-${news.photos[0]}.webp`} alt={news.title} width="1600" height="1067" />
    <div className="news-copy">{news.paragraphs.map(p => <p key={p}>{p}</p>)}<details><summary>मूळ मराठी बातमी</summary><p lang="mr">{news.original}</p></details></div>
    <a className="contact-link" href={slug === "medical-records-building" ? "/documents/medical-records-building-marathi.txt" : "/documents/neurosurgery-equipment-marathi.txt"} download>Download complete Marathi announcement</a>
    <h2>Event video</h2><video className="news-video" controls preload="none" playsInline poster={`/images/news/news-${news.photos[0]}.webp`} aria-label={`${news.title} event video`}><source src={slug === "medical-records-building" ? "/images/news/building-event.mp4" : "/images/news/equipment-event.mp4"} type="video/mp4" />Your browser does not support video playback.</video>
    <h2>Event photographs</h2><div className="news-gallery">{news.photos.slice(1).map((id, i) => <a key={id} href={`/images/news/news-${id}.webp`} target="_blank" rel="noopener noreferrer"><img loading="lazy" src={`/images/news/news-${id}.webp`} alt={`${news.title} — event photograph ${i + 2}`} width="800" height="533" /></a>)}</div>
  </article></main></LocalizedContent>;
}
