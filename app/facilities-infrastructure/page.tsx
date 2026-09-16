import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  LuBedDouble,
  LuDroplets,
  LuEye,
  LuHeartPulse,
  LuMicroscope,
  LuShieldCheck,
  LuSparkles,
  LuSyringe
} from "react-icons/lu";

export const metadata: Metadata = {
  title: "Facilities & Infrastructure",
  description: "Explore the wards, critical care units, operation theatres and specialized healthcare facilities at Shree Saibaba Hospital."
};

const wards = [
  ["01", "Surgery–I", "52"],
  ["02", "Surgery–II", "52"],
  ["03", "Orthopaedic", "24"],
  ["04", "Surgical ICU", "8"],
  ["05", "Gynaecology", "32"],
  ["06", "Male Medical", "23"],
  ["07", "Female Medical", "23"],
  ["08", "Medical ICU", "10"],
  ["09", "SPR/Children", "26"],
  ["10", "Ophthalmology", "30"],
  ["11", "ENT", "18"]
];

const specializedFacilities = [
  { name: "Blood Bank", detail: "Free support for Thalassemia–Haemophilia", icon: LuDroplets },
  { name: "Eye Bank", detail: "Corneal transplant", icon: LuEye },
  { name: "ICTC Centre", detail: "Free HIV testing", icon: LuShieldCheck },
  { name: "DOTS Centre", detail: "Tuberculosis care", icon: LuSparkles },
  { name: "Dialysis", detail: "Advanced renal care", icon: LuMicroscope }
];

export default function FacilitiesInfrastructurePage() {
  return (
    <main className="facilities-page">
      <Header />

      <section className="facilities-hero">
        <div className="facilities-shell facilities-hero-grid">
          <div className="facilities-hero-copy">
            <h1>World-Class<br />Infrastructure,<br /><span>Compassionate Care</span></h1>
            <p>Modern medical infrastructure and essential healthcare facilities designed to provide comprehensive care and support for our patients.</p>
            <div className="facility-facts" aria-label="Hospital capacity highlights">
              <span><LuBedDouble /> 300 Beds</span>
              <span><LuHeartPulse /> 3 Operation Theatres</span>
              <span><LuShieldCheck /> 18+ Healthcare Services</span>
            </div>
          </div>
          <div className="facilities-hero-photo">
            <Image src="/images/facilities-hospital-lobby.png" alt="Bright modern hospital reception and patient corridor" fill sizes="(max-width: 760px) 100vw, 52vw" preload />
          </div>
        </div>
      </section>

      <section className="critical-section">
        <div className="facilities-shell">
          <h2>Critical Care &amp; Surgery</h2>
          <div className="critical-grid">
            <div className="icu-stack">
              <article className="icu-card"><span><LuHeartPulse /></span><div><h3>Medical ICU</h3><p>10 beds dedicated to intensive medical care</p></div></article>
              <article className="icu-card"><span><LuSyringe /></span><div><h3>Surgical ICU</h3><p>8 beds for post-operative intensive care</p></div></article>
            </div>
            <article className="theatre-card">
              <div className="theatre-copy">
                <h3>Operation Theatres</h3>
                <span><LuHeartPulse /> General Surgery &amp; Gynaecology</span>
                <span><LuEye /> ENT &amp; Ophthalmology</span>
                <span><LuShieldCheck /> Orthopaedics</span>
              </div>
              <div className="theatre-photo"><Image src="/images/orthopaedics-theatre-hd.webp" alt="Modern orthopaedic operation theatre" fill sizes="(max-width: 760px) 100vw, 28vw" /></div>
            </article>
          </div>
        </div>
      </section>

      <section className="wards-section">
        <div className="facilities-shell narrow">
          <div className="facilities-heading"><h2>Wards &amp; Bed Strength</h2><p>Detailed breakdown of our facility capacities.</p></div>
          <div className="wards-table-wrap">
            <table className="wards-table">
              <thead><tr><th>Sr. No.</th><th>Ward Name</th><th>Beds</th></tr></thead>
              <tbody>{wards.map(([number, name, beds]) => <tr key={number}><td>{number}</td><td>{name}</td><td>{beds}</td></tr>)}</tbody>
              <tfoot><tr><td colSpan={2}>Total Capacity</td><td>300 Beds</td></tr></tfoot>
            </table>
          </div>
        </div>
      </section>

      <section className="specialized-section">
        <div className="facilities-shell">
          <h2>Specialized Healthcare Facilities</h2>
          <div className="specialized-grid">
            {specializedFacilities.map(({ name, detail, icon: Icon }) => (
              <article className="specialized-card" key={name}><span><Icon /></span><h3>{name}</h3><p>{detail}</p></article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
