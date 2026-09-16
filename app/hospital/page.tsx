import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServicesCarousel from "@/components/ServicesCarousel";

export const metadata: Metadata = {
  title: "Hospital Home",
  description: "Explore affordable healthcare, hospital departments, patient services and emergency contact information at Shree Sainath Hospital, Shirdi."
};

const camps = [
  { category: "Ophthalmology", title: "Free Eye Check-up & Cataract Surgery Camp", date: "March 15–17, 2024", location: "Main Hospital Campus" },
  { category: "Wellness", title: "Mother & Child Wellness Camp", date: "April 20–24, 2024", location: "Shirdi Community Center" },
  { category: "Cardiology", title: "Cardiac Health Screening Camp", date: "May 10, 2024", location: "Rural Outreach Clinic" }
];

function ImpactIcon({ type }: { type: "hearing" | "treatment" | "ayurveda" }) {
  if (type === "hearing") return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M12.5 12.2a6.2 6.2 0 1 1 12.2 1.7c0 5.8-5.2 6.5-5.2 11.1a3.8 3.8 0 0 1-7.4 1.2"/><path d="M16.1 14.2a2.6 2.6 0 1 1 4.9 1.2c-.8 1.5-2.8 2.1-3.2 4.4"/><path d="M8.5 9.2a9.7 9.7 0 0 1 3-3"/></svg>;
  if (type === "treatment") return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 19.5h5l3.1-3.4 3.2 2.1h4.2c2.4 0 3.8 1.4 3.8 3.2H14"/><path d="M5 18v9h18.5l3.5-7.2"/><path d="M18.7 13.6c-1.5-1.7-3-3.2-3-5.2a3.1 3.1 0 0 1 6.2 0c0 2-1.6 3.6-3.2 5.2Z"/><path d="M24.8 14.5v3M23.3 16h3"/></svg>;
  return <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 27C8.7 24.5 6.1 18.5 7.1 11c5.7.4 9 3.2 9.5 8.5C18 13 21.2 9.3 26.7 7c.8 8.7-2 16.1-10.7 20Z"/><path d="M16 27V13.5M16.3 21.3l6.5-6.2M15.5 19l-5-4.5"/></svg>;
}

function HistoryIcon() {
  return <svg className="history-icon" viewBox="0 0 32 32" aria-hidden="true"><path d="M5 8v7h7"/><path d="M7.2 13A10.5 10.5 0 1 1 6 20"/><path d="M16 10v7l4.5 2.5"/></svg>;
}

function CalendarIcon({ className = "" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9h17"/><path d="M7 12.5h2M11 12.5h2M15 12.5h2M7 16h2M11 16h2"/></svg>;
}

function PinIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></svg>;
}

const impacts = [
  { type: "hearing" as const, count: "510", metric: "DISTRIBUTED", label: "Free Hearing Aid Distribution Camp", copy: "Provided essential hearing support to rural communities, restoring communication for hundreds of elderly residents.", organizer: "Palghar District, Maharashtra", report: "98% Patient Satisfaction", date: "25–27 Jun 2023", tone: "blue" },
  { type: "treatment" as const, count: "1,286", metric: "EXAMINED", label: "Skin Disease Check-up & Treatment Camp", copy: "Expert dermatological care for over 1,200 villagers, treating chronic conditions and providing preventive education.", organizer: "Nashik Rural Region", report: "150+ Successful Referrals", date: "11–14 May 2023", tone: "green" },
  { type: "ayurveda" as const, count: "800", metric: "TREATED", label: "Ayurvedic Camp", copy: "Holistic wellness and traditional healing sessions focused on chronic pain management and lifestyle disorders.", organizer: "Shirdi Outreach Center", report: "85% Pain Relief Reported", date: "21–22 Mar 2023", tone: "orange" }
];

export default function HospitalHomePage() {
  return (
    <main className="hospital-page">
      <Header />

      <section className="hero-section">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="eyebrow-pill">60+ Years of Compassionate Care</span>
            <h1>Free &amp; Affordable Care<br />for Every Family</h1>
            <p>
              Since 1964, Shree Sainath Hospital has served the community with Allopathy, Ayurveda,
              surgery and diagnostic care — including cashless treatment under PMJAY.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Contact Us for Appointment</a>
              <a className="button button-outline" href="/about">Learn About PMJAY</a>
            </div>
          </div>

          <div className="hero-visual">
            <Image
              src="/images/shree-saibaba-hospital-official.png"
              alt="Shree Saibaba Hospital entrance"
              width={506}
              height={278}
              priority
            />
          </div>
        </div>
      </section>

      <section className="stats-wrap shell" aria-label="Hospital statistics">
        <div className="stat-card"><strong>3,43,710</strong><span>Total OPD Patients (2024–25)</span></div>
        <div className="stat-card"><strong>12,923</strong><span>Total IPD Patients (2024–25)</span></div>
        <div className="stat-card"><strong>300</strong><span>Total Beds</span></div>
      </section>

      <section id="donation" className="pmjay-strip">
        <div className="shell pmjay-inner">
          <div>
            <strong>Pradhan Mantri Jan Arogya Yojana (PMJAY) Now Available</strong>
            <span>Eligible patients receive cashless, free medical treatment.</span>
          </div>
          <a href="/about">Learn More</a>
        </div>
      </section>

      <section id="departments" className="services-section">
        <div className="shell">
          <div className="section-heading centered">
            <span className="mini-label"><i /> OUR SERVICES</span>
            <h2>Departments &amp; Services</h2>
            <p>Explore our specialized medical departments, where experienced doctors and modern technology come together to provide exceptional patient care.</p>
          </div>

          <ServicesCarousel />
        </div>
      </section>

      <section id="news" className="news-section">
        <div className="shell">
          <div className="section-heading centered">
            <span className="mini-label"><i /> COMMUNITY OUTREACH</span>
            <h2>Upcoming Camps</h2>
            <p>Join our free health screening camps and specialized clinical drives organized regularly for rural communities.</p>
          </div>
          <div className="news-grid">
            {camps.map((camp) => (
              <article key={camp.title} className="news-card">
                <span className="camp-category">{camp.category}</span>
                <strong>{camp.title}</strong>
                <p className="camp-detail"><CalendarIcon /> {camp.date}</p>
                <p className="camp-detail"><PinIcon /> {camp.location}</p>
                <Link href="/contact" className="camp-link">Read More →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="shell">
          <div className="section-heading centered">
            <span className="mini-label"><i /> HISTORICAL IMPACT</span>
            <h2>Past Achievement &amp; Impact</h2>
            <p>Reflecting our ongoing humanitarian commitment — delivering accessible care to thousands of rural families.</p>
          </div>
          <div className="impact-photo">
            <Image
              src="/images/community-medical-camp.png"
              alt="Doctors providing healthcare at a rural community medical camp"
              fill
              sizes="(max-width: 1040px) 100vw, 1040px"
              priority
            />
          </div>
          <div className="impact-grid">
            {impacts.map((impact) => (
              <article className={`impact-card ${impact.tone}`} key={impact.label}>
                <div className="impact-top">
                  <span className="impact-icon"><ImpactIcon type={impact.type} /></span>
                  <div>
                    <strong>{impact.count}</strong>
                    <small>{impact.metric}</small>
                  </div>
                </div>
                <h3>{impact.label}</h3>
                <p>{impact.copy}</p>
                <div className="impact-meta">
                  <span>◉ {impact.organizer}</span>
                  <b>● {impact.report}</b>
                  <span>{impact.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="location-section">
        <div className="shell">
          <div className="section-heading centered location-heading">
            <h2>Find Us Easily</h2>
            <p>Visit our hospital with ease using the map below. We’re conveniently located to provide quality healthcare whenever you need it.</p>
          </div>
          <div className="map-frame">
            <iframe
              title="Map showing Shree Sainath Hospital in Shirdi"
              src="https://www.google.com/maps?q=Shree+Sainath+Hospital,+Shirdi,+Maharashtra&output=embed"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
