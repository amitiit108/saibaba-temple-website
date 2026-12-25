"use client";

import { useHospital } from "./HospitalContext";
import { LocalizedContent, useLanguage } from "./Language";
import type { HospitalNewsItem } from "@/lib/news";

type Props = { newsItems: HospitalNewsItem[]; display?: "preview" | "archive" };

export default function HospitalNews({ display, newsItems }: Props) {
  const hospital = useHospital();
  const { locale } = useLanguage();
  const sortedNews = newsItems.filter(news => news.hospitalId === hospital).sort((first, second) => second.date.localeCompare(first.date));
  const articles = display === "preview" ? sortedNews.slice(0, 3) : sortedNews;
  const Heading = display === "archive" ? "h1" : "h2";
  const ArticleHeading = display === "archive" ? "h2" : "h3";

  return (
    <LocalizedContent>
      <section className="contact-section hospital-news" id="news" aria-labelledby="news-title">
        <div className="section-head">
          <span className="eyebrow-text">From our hospitals</span>
          <Heading id="news-title">{display === "archive" ? "News & Events" : "News & Updates"}</Heading>
          <p>Announcements and developments at this hospital.</p>
        </div>
        {articles.length === 0 && <p>No announcements have been published for this hospital.</p>}
        <div className="hospital-choice-grid">
          {articles.map(news => {
            const translation = locale === "en" ? undefined : news.translations?.[locale];
            const title = translation?.title ?? news.title;
            return (
            <article className="hospital-choice" key={news.slug}>
              {(news.coverImage || news.photos.length > 0) && <a href={`/news/${news.slug}?hospital=${hospital}`}>
                <img src={news.coverImage ? `/api/news/media/${news.coverImage}` : `/images/news/news-${news.photos[0]}.webp`} alt={title} width="800" height="450" loading="lazy" />
              </a>}
              <div>
                <p className="news-date"><time dateTime={news.date}>{news.dateLabel}</time> · {news.hospital}</p>
                <ArticleHeading className="news-card-title"><a href={`/news/${news.slug}?hospital=${hospital}`}>{title}</a></ArticleHeading>
                <p>{translation?.summary ?? news.summary}</p>
                <a className="contact-link" href={`/news/${news.slug}?hospital=${hospital}`}>Read announcement →</a>
              </div>
            </article>
            );
          })}
        </div>
        {display === "preview" && (
          <div className="news-archive-link"><a className="btn btn-primary" href={`/news?hospital=${hospital}`}>View all news &amp; updates</a></div>
        )}
      </section>
    </LocalizedContent>
  );
}
