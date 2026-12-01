import { HospitalPhone, HospitalImage, HospitalText } from "@/components/HospitalDetails";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { information, type InformationSlug } from "@/lib/information";
import { LocalizedContent } from "@/components/Language";
import DonationOptions from "@/components/DonationOptions";
import HospitalNews from "@/components/HospitalNews";
import CampGallery from "@/components/CampGallery";
import { PatientSupport, DonorContributions } from "@/components/CustomerInformation";
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(information).map(info => ({ info })); }
type Props = { params: Promise<{ info: string }> };
function getPage(info: string) { return Object.hasOwn(information, info) ? information[info as InformationSlug] : undefined; }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const page = getPage((await params).info); return { title: page?.title ?? "Page not found", description: page?.intro }; }
export default async function InformationPage({ params }: Props) {
  const info = (await params).info;
  const page = getPage(info);
  if (!page) notFound();
  return <LocalizedContent><main id="main-content">
    <section className="dept-hero"><div className="dept-hero-inner">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{page.title}</span></nav>
      <div className="dept-hero-grid"><div className="dept-hero-copy">
        <div className="eyebrow eyebrow-start"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="eyebrow-text">{page.eyebrow}</span><span className="sprite sprite-line" aria-hidden="true" /></div>
        <h1>{page.title}</h1><p><HospitalText>{page.intro}</HospitalText></p><HospitalPhone className="btn btn-primary btn-lg"><span className="btn-icon"><img src="/assets/phone.svg" alt="" width="18" height="18" /></span>Call reception</HospitalPhone>
      </div><div className="dept-hero-media"><HospitalImage /></div></div>
    </div><div className="rangoli dept-hero-rangoli" aria-hidden="true" /></section>
    {info === "donation" ? <DonationOptions enabled={Boolean(process.env.RESEND_API_KEY && process.env.DONATIONS_FROM_EMAIL && process.env.DONATIONS_TO_EMAIL)} /> : <section className="contact-section"><div className="contact-grid">{page.cards.map(card => <article className="contact-card" key={card.title}><span className="facility-icon"><img src={`/assets/${card.icon}`} alt="" width="28" height="28" /></span><h2>{card.title}</h2><p><HospitalText>{card.text}</HospitalText></p>{card.href.startsWith("tel:") ? <HospitalPhone className="contact-link">{card.label}</HospitalPhone> : <a className="contact-link" href={card.href}>{card.label}</a>}</article>)}</div></section>}
    {info === "patient-information" && <PatientSupport />}
    {info === "donation" && <DonorContributions />}
    {info === "camps" && <section className="customer-section"><div className="contact-card"><h2>Camp registration</h2><p>Register by phone or directly on the spot at the camp. Please call reception to confirm the date, venue and availability before travelling.</p><HospitalPhone className="contact-link" showNumber>Call </HospitalPhone></div></section>}
    {info === "camps" && <><HospitalNews /><CampGallery /></>}
  </main></LocalizedContent>;
}
