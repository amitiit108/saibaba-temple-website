import { campArchive } from "@/lib/camps";
export default function CampGallery() {
  return <section className="contact-section" id="camp-gallery"><div className="section-head"><h2>Camp &amp; Community Programme Archive</h2><p>Photographs from past hospital camps and related community health programmes. These are past events; call reception for upcoming camp dates.</p></div>
    <div className="camp-archive-grid">{campArchive.map(camp => <article className="hospital-choice" key={camp.image}><a href={camp.image} target="_blank" rel="noopener noreferrer"><img src={camp.image} alt={camp.title} width="1000" height="667" loading="lazy" /></a><div><h3>{camp.title}</h3>{camp.date && <p>{camp.date}</p>}</div></article>)}</div>
  </section>;
}
