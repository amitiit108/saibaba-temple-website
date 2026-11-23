import { activityYears, admissionSteps, departmentActivity, donorContributions } from "@/lib/customer-clarifications";

export function PatientSupport() {
  return <section className="customer-section" id="admission" aria-labelledby="admission-title">
    <div className="section-head"><h2 id="admission-title">Admission &amp; patient support</h2><p>Patient guidance confirmed by Shree Sainath Hospital.</p></div>
    <ol className="admission-steps">{admissionSteps.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span><h3>{step}</h3></li>)}</ol>
    <div className="hospital-choice-grid">
      <article className="contact-card"><h3>Patient welfare</h3><p>Free tea, milk and food are provided twice a day.</p></article>
      <article className="contact-card" id="registration"><h3>Registration &amp; forms</h3><p>Register for a case paper at the hospital. Downloadable patient application forms are currently unavailable.</p><a className="contact-link" href="tel:+912423258555">Contact reception: 02423-258555</a></article>
    </div>
  </section>;
}

export function DepartmentActivity({ slug }: { slug: string }) {
  const counts = departmentActivity[slug];
  if (!counts) return null;
  return <section className="customer-section" aria-labelledby="activity-title"><div className="section-head"><h2 id="activity-title">Department activity</h2><p>Annual figures supplied by Shree Sainath Hospital. Financial years run from April to March.</p></div><div className="customer-table-scroll" tabIndex={0} role="region" aria-label="Annual department activity"><table className="customer-table"><caption>Hospital-reported annual counts</caption><thead><tr>{activityYears.map(year => <th scope="col" key={year}>{year}</th>)}</tr></thead><tbody><tr>{counts.map((count, index) => <td key={activityYears[index]}>{count.toLocaleString("en-IN")}</td>)}</tr></tbody></table></div></section>;
}

export function DonorContributions() {
  return <section className="customer-section" aria-labelledby="contributions-title"><div className="section-head"><h2 id="contributions-title">Donor contributions</h2><p>Supporting facilities and equipment at Shree Sainath Hospital.</p></div><div className="customer-table-scroll" tabIndex={0} role="region" aria-label="Donor contributions"><table className="customer-table"><caption>Contributions reported by the hospital</caption><thead><tr><th scope="col">Donor</th><th scope="col">Department</th><th scope="col">Commencement</th><th scope="col">Amount (₹)</th><th scope="col">Facility / equipment</th></tr></thead><tbody>{donorContributions.map(item => <tr key={item.donor}><th scope="row">{item.donor}</th><td>{item.department}</td><td>{item.date}</td><td className="amount">{item.amount}</td><td>{item.work}</td></tr>)}</tbody></table></div></section>;
}
