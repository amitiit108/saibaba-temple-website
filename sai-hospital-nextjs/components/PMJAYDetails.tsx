"use client";
import { useHospital } from "./HospitalContext";
import { LocalizedContent } from "./Language";
export default function PMJAYDetails() { const hospital = useHospital();
  return <LocalizedContent><section className="contact-section" id="pmjay-details" aria-labelledby="pmjay-details-title">
    <div className="section-head"><h2 id="pmjay-details-title">PMJAY: cashless hospital care</h2><p>Information for patients and families</p></div>
    <div className="hospital-choice-grid">
      {hospital === "saibaba" && <article className="contact-card"><h3>PMJAY at Shri Saibaba Hospital</h3><p>The Trust’s hospital information records PMJAY implementation from 19 September 2019 and free treatment for patients with an Ayushman card. Confirm current eligibility and treatment approval with the hospital.</p><a className="contact-link" href="https://sai.org.in/en/content/shri-saibaba-hospital" target="_blank" rel="noopener noreferrer">Hospital scheme details ↗</a></article>}
      <article className="contact-card"><h3>Coverage</h3><p>AB PM-JAY provides eligible families with up to ₹5 lakh per year for covered secondary and tertiary hospitalisation at empanelled hospitals.</p></article>
      <article className="contact-card"><h3>Cashless treatment</h3><p>Approved treatment packages include related medicines, diagnostic tests, doctor fees, room charges, surgery and ICU charges. Benefits depend on eligibility and the approved package.</p></article>
      <article className="contact-card"><h3>Before admission</h3><p>Ask hospital reception to confirm eligibility, required documents and whether your treatment is covered before admission. Bring your available Ayushman card, identity documents and medical records for verification.</p></article>
      <article className="contact-card"><h3>Check eligibility</h3><p>Use the National Health Authority beneficiary portal to check your beneficiary details. Hospital staff can guide you through verification and treatment authorisation.</p><a className="contact-link" href="https://beneficiary.nha.gov.in/" target="_blank" rel="noopener noreferrer">NHA beneficiary portal ↗</a></article>
    </div>
    <p><a className="contact-link" href="https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=160081&lang=15&reg=24" target="_blank" rel="noopener noreferrer">Official PMJAY scheme information ↗</a></p>
  </section></LocalizedContent>;
}
