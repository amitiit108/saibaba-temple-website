"use client";

import type { HospitalNewsItem } from "@/lib/news";
import { LocalizedContent, useLanguage } from "./Language";

export default function NewsArticle({ news }: { news: HospitalNewsItem }) {
  const { locale } = useLanguage();
  const translation = locale === "en" ? undefined : news.translations?.[locale];
  const { title, paragraphs } = translation ?? news;
  return <LocalizedContent><main id="main-content"><article className="contact-section news-article">
    <nav className="breadcrumb" aria-label="Breadcrumb"><a href={`/hospital?hospital=${news.hospitalId}`}>Home</a><span>/</span><a href={`/news?hospital=${news.hospitalId}`}>News</a></nav>
    <p className="eyebrow-text"><time dateTime={news.date}>{news.dateLabel}</time> · {news.hospital}</p><h1>{title}</h1>
    {(news.coverImage || news.photos.length > 0) && <img className="news-feature" src={news.coverImage ? `/api/news/media/${news.coverImage}` : `/images/news/news-${news.photos[0]}.webp`} alt={title} width="1600" height="1067" />}
    <div className="news-copy">{paragraphs.map((p, index) => <p key={index}>{p}</p>)}{news.original && <details><summary>मूळ मराठी बातमी</summary><p lang="mr">{news.original}</p></details>}</div>
    {news.download && <a className="contact-link" href={news.download} download>Download complete Marathi announcement</a>}
    {(news.video || (news.uploadedVideos && news.uploadedVideos.length > 0)) && <>
      <h2>{(news.uploadedVideos?.length ?? 0) + (news.video ? 1 : 0) > 1 ? "Event videos" : "Event video"}</h2>
      {news.video && <video className="news-video" controls preload="none" playsInline poster={news.photos.length > 0 ? `/images/news/news-${news.photos[0]}.webp` : undefined} aria-label={`${title} event video`}><source src={news.video} type="video/mp4" />Your browser does not support video playback.</video>}
      {news.uploadedVideos?.map((key, i) => <video key={key} className="news-video" controls preload="metadata" playsInline aria-label={`${title} — uploaded event video ${i + 1}`}><source src={`/api/news/media/${key}`} type={key.endsWith(".webm") ? "video/webm" : "video/mp4"} />Your browser does not support video playback.</video>)}
    </>}
    {(news.photos.length > 1 || (news.uploadedPhotos && news.uploadedPhotos.length > 0)) && <>
      <h2>Event photographs</h2>
      <div className="news-gallery">
        {news.photos.slice(1).map((id, i) => <a key={id} href={`/images/news/news-${id}.webp`} target="_blank" rel="noopener noreferrer"><img loading="lazy" src={`/images/news/news-${id}.webp`} alt={`${title} — event photograph ${i + 2}`} width="800" height="533" /></a>)}
        {news.uploadedPhotos?.map((key, i) => <a key={key} href={`/api/news/media/${key}`} target="_blank" rel="noopener noreferrer"><img loading="lazy" src={`/api/news/media/${key}`} alt={`${title} — uploaded event photograph ${i + 1}`} width="800" height="533" /></a>)}
      </div>
    </>}
  </article></main></LocalizedContent>;
}
