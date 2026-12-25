"use client";
import { LocalizedContent } from "./Language";
import { useHospital } from "./HospitalContext";
import { HospitalPhone } from "./HospitalDetails";
import { activityYears, admissionSteps, departmentActivity } from "@/lib/customer-clarifications";

export function PatientSupport() {
 if (useHospital() === "saibaba") return <LocalizedContent><section className="customer-section" id="admission"><div className="contact-card" id="registration"><h2>Admission &amp; patient support</h2><p>Contact reception to confirm OPD timings, doctor availability, admission requirements and PMJAY eligibility before your visit.</p><HospitalPhone className="contact-link" showNumber>Contact reception: </HospitalPhone></div></section></LocalizedContent>;
  return <LocalizedContent><section className="customer-section" id="admission" aria-labelledby="admission-title">
    <div className="section-head"><h2 id="admission-title">Admission &amp; patient support</h2><p>Patient guidance confirmed by Shree Sainath Hospital.</p></div>
    <ol className="admission-steps">{admissionSteps.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span><h3>{step}</h3></li>)}</ol>
    <div className="hospital-choice-grid">
      <article className="contact-card"><h3>Patient welfare</h3><p>Free tea, milk and food are provided twice a day.</p></article>
      <article className="contact-card" id="registration"><h3>Registration &amp; forms</h3><p>Register for a case paper at the hospital. Downloadable patient application forms are currently unavailable.</p><HospitalPhone className="contact-link" showNumber>Contact reception: </HospitalPhone></article>
    </div>
  </section></LocalizedContent>;
}

export function DepartmentActivity({ slug }: { slug: string }) {
  const hospital = useHospital();
  const counts = departmentActivity[slug];
  if (hospital === "saibaba") return null;
  if (!counts) return null;
  return <LocalizedContent><section className="customer-section" aria-labelledby="activity-title"><div className="section-head"><h2 id="activity-title">Department activity</h2><p>Annual figures supplied by Shree Sainath Hospital. Financial years run from April to March.</p></div><div className="customer-table-scroll" tabIndex={0} role="region" aria-label="Annual department activity"><table className="customer-table"><caption>Hospital-reported annual counts</caption><thead><tr>{activityYears.map(year => <th scope="col" key={year}>{year}</th>)}</tr></thead><tbody><tr>{counts.map((count, index) => <td key={activityYears[index]}>{count.toLocaleString("en-IN")}</td>)}</tr></tbody></table></div></section></LocalizedContent>;
}
