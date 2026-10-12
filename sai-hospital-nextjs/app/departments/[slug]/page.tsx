import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuCheck, LuClock, LuUserRound } from "react-icons/lu";
import Emergency from "@/components/Emergency";
import { LocalizedContent } from "@/components/Language";
import { departments, type DepartmentSlug } from "@/lib/departments";
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(departments).map(slug => ({ slug })); }
type Props = { params: Promise<{ slug: string }> };
function getDepartment(slug: string) { return Object.hasOwn(departments, slug) ? departments[slug as DepartmentSlug] : undefined; }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const department = getDepartment((await params).slug);
  return { title: department?.name ?? "Department not found", description: department?.tagline };
}
export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params;
  const department = getDepartment(slug);
  if (!department) notFound();
  return <LocalizedContent><main id="main-content">
    <section className="dept-hero"><div className="dept-hero-inner">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/departments">Departments</Link><span aria-hidden="true">/</span><span aria-current="page">{department.name}</span></nav>
      <div className="dept-hero-grid"><div className="dept-hero-copy">
        <div className="eyebrow eyebrow-start"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="eyebrow-text">Department</span><span className="sprite sprite-line" aria-hidden="true" /></div>
        <h1>{department.name} Department</h1><p>{department.tagline}</p>
        <div className="hero-actions"><a className="btn btn-primary btn-lg" href="tel:+912423258555"><span className="btn-icon"><img src="/assets/phone.svg" alt="" width="18" height="18" /></span>Book an appointment</a><a className="btn btn-outline btn-lg" href="#doctors">Meet our doctors</a></div>
      </div><div className="dept-hero-media"><img src={department.image} alt={`${department.name} department`} /><span className="dept-hero-badge"><img src={department.icon} alt="" width="28" height="28" /></span></div></div>
    </div><div className="rangoli dept-hero-rangoli" aria-hidden="true" /></section>
    <section className="dept-about"><div className="dept-about-copy"><h2>About the department</h2><div data-slot="about">{department.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div><div className="dept-services"><h3>Services &amp; treatments</h3><ul>{department.services.map(service => <li key={service}><span className="check"><LuCheck aria-hidden="true" /></span>{service}</li>)}</ul></div></section>
    <section className="dept-doctors" id="doctors">
      <div className="pattern-band pattern-band-soft" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
      <div className="section-head"><div className="eyebrow"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="sprite sprite-line flip" aria-hidden="true" /><span className="eyebrow-text">Our Specialists</span><span className="sprite sprite-line" aria-hidden="true" /><span className="sprite sprite-diamond" aria-hidden="true" /></div><h2>Meet our doctors</h2><p>{`Experienced ${department.name} doctors dedicated to the care of every patient.`}</p></div>
      <div className="doctor-grid">{department.doctors.map((doctor, index) => <article className="doctor-card" key={index}><div className="doctor-photo"><span className="doctor-avatar"><LuUserRound size={40} strokeWidth={1.5} aria-hidden="true" /></span></div><div className="doctor-body"><h3>{doctor.name}</h3><p className="doctor-role">{doctor.role}</p><p className="doctor-qual">{doctor.qualification}</p><p className="doctor-opd"><LuClock size={16} aria-hidden="true" />{doctor.opd}</p><a className="doctor-book" href="tel:+912423258555">Book appointment</a></div></article>)}</div>
    </section>
    <section className="dept-others"><h2>Explore other departments</h2><div className="dept-chips">{Object.entries(departments).filter(([key]) => key !== slug).map(([key, item]) => <Link className="dept-chip" href={`/departments/${key}`} key={key}><span className="dept-chip-icon"><img src={item.icon} alt="" width="22" height="22" /></span>{item.name}</Link>)}</div></section>
    <Emergency />
  </main></LocalizedContent>;
}
