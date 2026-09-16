import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Choose a Hospital",
  description: "Choose a Shri Saibaba Sansthan Trust hospital in Shirdi and continue to hospital services."
};

const hospitals = [
  {
    title: "Shri Saibaba Super Speciality Hospital",
    image: "/images/saibaba-super-speciality-hospital.webp",
    imageAlt: "Shri Saibaba Hospital main entrance",
    imageWidth: 1672,
    imageHeight: 941,
    tags: ["Super Speciality", "24/7 Emergency"],
    copy: "A state-of-the-art facility providing advanced medical care including Cardiology, Neurosurgery, and Orthopaedics. Equipped with modern ICUs, Cath Labs, and comprehensive diagnostic services to ensure premium patient care."
  },
  {
    title: "Sainath Hospital",
    image: "/images/sainath-hospital-modern.webp",
    imageAlt: "Modern Sainath Hospital building",
    imageWidth: 1672,
    imageHeight: 941,
    tags: ["General Care", "OPD Services"],
    copy: "Dedicated to providing comprehensive primary and secondary healthcare services. Featuring specialized OPDs, general surgery wards, maternity care, and round-the-clock diagnostic support for the community."
  }
];

function TrustSeal() {
  return (
    <Image
      className="trust-seal"
      src="/images/shree-saibaba-trust-logo.png"
      alt="Shree Saibaba Sansthan Trust emblem"
      width={492}
      height={492}
      priority
    />
  );
}

function PurposeIcon({ type }: { type: "aim" | "mission" | "motto" }) {
  if (type === "aim") return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="2"/></svg>;
  if (type === "mission") return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 12v14M9 14v10h6c5 0 7-4 12-6M10 19l6 3 3-2-7-5M21 12c-4-3-5-8 0-8 2 0 3 2 3 2s1-2 3-2c5 0 4 5 0 8l-3 2-3-2Z"/></svg>;
  return <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="11" r="4"/><circle cx="8" cy="13" r="3"/><circle cx="24" cy="13" r="3"/><path d="M9 27v-3c0-4 3-7 7-7s7 3 7 7v3M3 26v-2c0-3 2-6 5-6M29 26v-2c0-3-2-6-5-6"/></svg>;
}

export default function SelectionPage() {
  return (
    <main className="selection-page">
      <header className="selection-header">
        <div className="selection-header-inner">
          <Link className="selection-brand" href="/" aria-label="Shree Saibaba Sansthan Trust, Shirdi home"><TrustSeal /><span>Shree Saibaba Sansthan Trust, Shirdi</span></Link>
        </div>
      </header>

      <section className="selection-hero">
        <div className="selection-shell">
          <div className="selection-heading">
            <p>Welcome to</p>
            <h1>Shree Saibaba Sansthan Trust, Shirdi</h1>
            <span>Choose a hospital to explore its specialized services, highly-equipped departments, and<br className="desktop-break" /> world-class healthcare facilities designed for patient-centered care.</span>
          </div>

          <div className="hospital-grid">
            {hospitals.map((hospital, index) => (
              <article id={index === 0 ? "super-speciality" : "sainath-hospital"} key={hospital.title} className="hospital-card">
                <div className="hospital-card-image">
                  <Image src={hospital.image} alt={hospital.imageAlt} width={hospital.imageWidth} height={hospital.imageHeight} priority />
                  <div className="hospital-overlay">
                    <div className="hospital-tags">{hospital.tags.map((tag, tagIndex) => <span className={tagIndex === 1 ? "accent" : ""} key={tag}>{tag}</span>)}</div>
                    <h2>{hospital.title}</h2>
                  </div>
                </div>
                <div className="hospital-card-body">
                  <p>{hospital.copy}</p>
                  <Link className="visit-button" href="/hospital" aria-label={`Visit ${hospital.title}`}>Visit Hospital <b aria-hidden="true">→</b></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="purpose" className="purpose-section">
        <div className="purpose-shell">
          <div className="purpose-heading"><h2>Our Purpose</h2><i /></div>
          <div className="purpose-grid">
            <article className="purpose-card aim-card"><div className="purpose-icon"><PurposeIcon type="aim" /></div><h3>AIM</h3><p>To provide all medical facilities at minimal rates and to provide free medical facilities to patients belonging to Below Poverty Line (BPL) and minimal rates for people from deprived classes of society.</p></article>
            <article className="purpose-card mission-purpose-card"><div className="purpose-icon"><PurposeIcon type="mission" /></div><h3>MISSION</h3><p>To provide Hope, Care and Cure. To provide compassionate, accessible, <u>high quality, cost effective</u> healthcare to every one especially the under privileged section of society.</p></article>
            <article className="purpose-card motto-card"><div className="purpose-icon"><PurposeIcon type="motto" /></div><h3>MOTTO</h3><strong>“रुग्णसेवा हीच ईश्वर सेवा”</strong><i /><p>Patient Service is God's Service</p></article>
          </div>
        </div>
      </section>

      <footer className="selection-footer"><div><i /><p>© 2026 Shri Saibaba Sansthan Trust — Shree Sainath Hospital, Shirdi. All rights reserved.</p></div></footer>
    </main>
  );
}
