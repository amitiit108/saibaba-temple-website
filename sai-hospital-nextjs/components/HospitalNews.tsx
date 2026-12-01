import { LocalizedContent } from "./Language";
import { hospitalNews } from "@/lib/news";
export default function HospitalNews() {
  return <LocalizedContent><section className="contact-section hospital-news" id="news" aria-labelledby="news-title">
    <div className="section-head"><span className="eyebrow-text">From our hospitals</span><h2 id="news-title">News &amp; Updates</h2><p>Announcements and developments at the Trust’s hospitals.</p></div>
    <div className="hospital-choice-grid">{hospitalNews.map(news => <article className="hospital-choice" key={news.slug}>
      <a href={`/news/${news.slug}`}><img src={`/images/news/news-${news.photos[0]}.webp`} alt={news.title} width="800" height="450" loading="lazy" /></a>
      <div><p className="news-date"><time dateTime={news.date}>{news.dateLabel}</time> · {news.hospital}</p><h3><a href={`/news/${news.slug}`}>{news.title}</a></h3><p>{news.summary}</p><a className="contact-link" href={`/news/${news.slug}`}>Read announcement →</a></div>
    </article>)}</div>
  </section></LocalizedContent>;
}
