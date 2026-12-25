import { HospitalPhone, HospitalImage, DepartmentScope } from "@/components/HospitalDetails";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuCheck } from "react-icons/lu";
import { LocalizedContent } from "@/components/Language";
import { departments, type DepartmentSlug } from "@/lib/departments";
import { DepartmentActivity } from "@/components/CustomerInformation";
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
  return <LocalizedContent><DepartmentScope><main id="main-content">
    <section className="dept-hero"><div className="dept-hero-inner">
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/departments">Departments</Link><span aria-hidden="true">/</span><span aria-current="page">{department.name}</span></nav>
      <div className="dept-hero-grid"><div className="dept-hero-copy">
        <div className="eyebrow eyebrow-start"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="eyebrow-text">Department</span><span className="sprite sprite-line" aria-hidden="true" /></div>
        <h1>{department.name} Department</h1><p>{department.tagline}</p>
        <div className="hero-actions"><HospitalPhone className="btn btn-primary btn-lg"><span className="btn-icon"><img src="/assets/phone.svg" alt="" width="18" height="18" /></span>Book an appointment</HospitalPhone><a className="btn btn-outline btn-lg" href="#doctors">Doctor availability</a></div>
      </div><div className="dept-hero-media"><HospitalImage /><span className="dept-hero-badge"><img src={department.icon} alt="" width="28" height="28" /></span></div></div>
    </div><div className="rangoli dept-hero-rangoli" aria-hidden="true" /></section>
    <section className="dept-about"><div className="dept-about-copy"><h2>About the department</h2><div data-slot="about">{department.about.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div></div><div className="dept-services"><h3>Services &amp; treatments</h3><ul>{department.services.map(service => <li key={service}><span className="check"><LuCheck aria-hidden="true" /></span>{service}</li>)}</ul></div></section>
    <DepartmentActivity slug={slug} />
    <section className="dept-doctors" id="doctors">
      <div className="pattern-band pattern-band-soft" aria-hidden="true"><img src="/assets/pattern-band.webp" alt="" /></div>
      <div className="section-head"><div className="eyebrow"><span className="sprite sprite-diamond" aria-hidden="true" /><span className="sprite sprite-line flip" aria-hidden="true" /><span className="eyebrow-text">Our Specialists</span><span className="sprite sprite-line" aria-hidden="true" /><span className="sprite sprite-diamond" aria-hidden="true" /></div><h2>Doctor availability</h2><p>{`Contact the ${department.name} department through hospital reception.`}</p></div>
      <div className="contact-card"><h3>Consultation and doctor availability</h3><p>Contact reception for the current doctor roster, qualifications and OPD timings for this department.</p><HospitalPhone className="btn btn-primary" showNumber>Call reception: </HospitalPhone></div>
    </section>
    <section className="dept-others"><h2>Explore other departments</h2><div className="dept-chips">{Object.entries(departments).filter(([key]) => key !== slug).map(([key, item]) => <Link className="dept-chip" href={`/departments/${key}`} key={key}><span className="dept-chip-icon"><img src={item.icon} alt="" width="22" height="22" /></span>{item.name}</Link>)}</div></section>
    
  </main></DepartmentScope></LocalizedContent>;
}
