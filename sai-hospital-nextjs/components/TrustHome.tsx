import HospitalNews from "@/components/HospitalNews";
import Emergency from "@/components/Emergency";
export default function TrustHome() {
  return <main id="main-content" className="trust-home">
    <section className="trust-welcome" aria-labelledby="trust-title">
      <p className="eyebrow-text">Compassionate care in Shirdi</p>
      <h1 id="trust-title">Shree Saibaba Sansthan Trust, Shirdi</h1>
      <p>Two hospitals. One shared commitment to accessible, compassionate healthcare.</p>
    </section>
    <section className="contact-section" aria-labelledby="hospitals-title">
      <div className="section-head"><h2 id="hospitals-title">Our Hospitals</h2><p>Choose a hospital to explore our healthcare services.</p></div>
      <div className="hospital-choice-grid">
        <a className="hospital-choice" href="/hospital"><img src="/images/hospitals/saibaba-hospital.webp" alt="Shri Saibaba Super Speciality Hospital" width="800" height="450" /><div><h3>Shri Saibaba Super Speciality Hospital</h3><p>Specialist medical and surgical care.</p><span>Visit Hospital →</span></div></a>
        <a className="hospital-choice" href="/hospital"><img src="/images/hospitals/about-campus.webp" alt="Shri Sainath Hospital campus" width="800" height="450" /><div><h3>Shri Sainath Hospital</h3><p>General and charitable healthcare for the community.</p><span>Visit Hospital →</span></div></a>
      </div>
    </section>
    <section className="contact-section" aria-labelledby="purpose-title">
      <div className="section-head"><h2 id="purpose-title">Our Shared Purpose</h2></div>
      <div className="hospital-choice-grid">
        <article className="contact-card"><h2>Aim</h2><p>Affordable medical facilities, with free care for patients below the poverty line and reduced charges for disadvantaged communities.</p><a className="contact-link" href="https://www.sai.org.in/en/content/shri-saibaba-hospital" target="_blank" rel="noopener noreferrer">Official hospital information ↗</a></article>
        <article className="contact-card"><h2>Motto</h2><p lang="mr">रुग्णसेवा हीच ईश्वरसेवा</p><p>Serving patients is serving God.</p><a className="contact-link" href="https://sai.org.in/en/news-detail/shri-saibaba-hospital-receives-advanced-2d-echo-epiq-cvx-ultrasound-machine-worth-%E2%82%B9104-crore" target="_blank" rel="noopener noreferrer">Official Trust statement ↗</a></article>
      </div>
    </section>
    <section className="contact-section" aria-labelledby="leadership-title">
      <div className="section-head"><h2 id="leadership-title">Trust &amp; Medical Leadership</h2><p>Leadership details supplied by the hospital.</p></div>
      <div className="hospital-choice-grid">
        <article className="contact-card"><h2>Shri Goraksh Gadilkar (I.A.S.)</h2><p>Chief Executive Officer</p><p>Shree Saibaba Sansthan Trust, Shirdi</p></article>
        <article className="contact-card"><h2>Dr. Pritam Wadgave</h2><p>Medical Director</p><p>Shree Saibaba Sansthan Trust hospitals</p></article>
        <article className="contact-card"><h2>Dr. Maithilee Y. Pitambare</h2><p>Medical Superintendent</p><p>Shree Sainath Hospital</p></article>
      </div>
      <a className="contact-link" href="https://www.sai.org.in/en/inauguration-and-dedication-case-paper-and-medical-records-building-shri-sainath-hospital" target="_blank" rel="noopener noreferrer">Official leadership announcement ↗</a>
    </section>
    <HospitalNews />
    <Emergency />
  </main>;
}
