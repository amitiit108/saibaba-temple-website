import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { information, type InformationSlug } from "@/lib/information";
import { LocalizedContent } from "@/components/Language";
import Emergency from "@/components/Emergency";
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(information).map(info => ({ info })); }
type Props = { params: Promise<{ info: string }> };
function getPage(info: string) { return Object.hasOwn(information, info) ? information[info as InformationSlug] : undefined; }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = getPage((await params).info); return { title: page?.title ?? "Page not found", description: page?.intro }; }
export default async function InformationPage({ params }: Props) {
  const page = getPage((await params).info);
  if (!page) notFound();
  return <LocalizedContent><main id="main-content">
    <section className="dept-hero"><div className="dept-hero-inner">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <div className="dept-hero-grid"><div className="dept-hero-copy">
        <div className="eyebrow eyebrow-start"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="eyebrow-text">{page.eyebrow}</span><span className="sprite sprite-line" aria-hidden="true" /></div>
        <h1>{page.title}</h1><p>{page.intro}</p><a className="btn btn-primary btn-lg" href="tel:+912423258555"><span className="btn-icon"><img src="/assets/phone.svg" alt="" width="18" height="18" /></span>Call reception</a>
      </div><div className="dept-hero-media"><img src="/assets/about-entrance.webp" alt="Shree Sainath Hospital entrance in Shirdi" /></div></div>
    </div><div className="rangoli dept-hero-rangoli" aria-hidden="true" /></section>
    <section className="contact-section"><div className="contact-grid">{page.cards.map(card => <article className="contact-card" key={card.title}><span className="facility-icon"><img src={`/assets/${card.icon}`} alt="" width="28" height="28" /></span><h2>{card.title}</h2><p>{card.text}</p><a className="contact-link" href={card.href}>{card.label}</a></article>)}</div></section>
    <Emergency />
  </main></LocalizedContent>;
}
