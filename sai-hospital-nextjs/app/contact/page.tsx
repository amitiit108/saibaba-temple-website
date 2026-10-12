import type { Metadata } from "next";
import { LuMapPin, LuMail, LuPhone, LuHeartHandshake, LuClipboardList } from "react-icons/lu";
import Emergency from "@/components/Emergency";
import { LocalizedContent } from "@/components/Language";
export const metadata: Metadata = { title: "Contact & Appointments", description: "Contact Shree Sainath Hospital in Shirdi for appointments, patient information and emergency assistance." };
export default function ContactPage() {
  return <LocalizedContent><main id="main-content">
    <section className="dept-hero"><div className="dept-hero-inner"><nav className="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Contact</span></nav><div className="about-hero-copy"><div className="eyebrow"><span className="sprite sprite-line flip" aria-hidden="true" /><span className="eyebrow-text">Here to help</span><span className="sprite sprite-line" aria-hidden="true" /></div><h1>Contact &amp; appointments</h1><p>Reach our hospital team for appointments, patient information and support. For immediate medical assistance, call the reception directly.</p></div></div><div className="rangoli dept-hero-rangoli" aria-hidden="true" /></section>
    <section className="contact-section" id="contact-options">
      <div className="contact-grid">
        <a className="contact-card" href="https://www.google.com/maps/search/?api=1&query=Shree+Sainath+Hospital+Shirdi" target="_blank" rel="noopener noreferrer"><span className="facility-icon"><LuMapPin aria-hidden="true" /></span><h2>Visit the hospital</h2><p>200 Rooms, Near Dwarawati Bhakti Niwas<br />Po. Shirdi, Tal. Rahata<br />Dist. Ahilyanagar, MS – 423109</p><span className="contact-link">Get directions →</span></a>
        <a className="contact-card" href="tel:+912423258555"><span className="facility-icon"><LuPhone aria-hidden="true" /></span><h2>Call reception</h2><p className="contact-phone">02423 258555</p><p>For appointments, department enquiries and emergency assistance.</p><span className="contact-link">Call the hospital →</span></a>
        <a className="contact-card" href="mailto:sainath.hospital@sai.org.in"><span className="facility-icon"><LuMail aria-hidden="true" /></span><h2>Email us</h2><p>sainath.hospital@sai.org.in</p><p>For non-urgent enquiries. Please avoid sending confidential medical records by email.</p><span className="contact-link">Open email →</span></a>
      </div>
      <section className="contact-information" id="patient-information"><span className="facility-icon"><LuClipboardList aria-hidden="true" /></span><h2>Patient information</h2><p>Contact reception to confirm OPD timings, doctor availability, admission requirements and PMJAY eligibility before your visit.</p><a className="btn btn-primary btn-lg" href="tel:+912423258555">Ask about your visit</a></section>
      <section className="contact-information" id="donation"><span className="facility-icon"><LuHeartHandshake aria-hidden="true" /></span><h2>Support compassionate care</h2><p>For donations, contact the hospital for the official Shree Saibaba Sansthan Trust donation process. No payment is collected on this website.</p><a className="btn btn-outline btn-lg" href="mailto:sainath.hospital@sai.org.in?subject=Donation%20enquiry">Enquire about donations</a></section>
      <section className="contact-information" id="whatsapp"><span className="facility-icon"><img src="/assets/whatsapp.webp" alt="" width="28" height="28" /></span><h2>WhatsApp enquiries</h2><p>A verified hospital WhatsApp number has not yet been supplied. Please call reception or email the hospital for assistance.</p><a className="btn btn-outline btn-lg" href="tel:+912423258555">Call reception instead</a></section>
    </section>
    <Emergency />
  </main></LocalizedContent>;
}
