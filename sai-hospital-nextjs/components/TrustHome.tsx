import { LuTarget, LuHeartHandshake, LuBuilding2, LuStethoscope, LuHospital } from "react-icons/lu";
import HospitalNews from "@/components/HospitalNews";
import Emergency from "@/components/Emergency";
export default function TrustHome() {
  return <main id="main-content" className="trust-home">
    <section className="trust-welcome" aria-labelledby="trust-title">
      <div className="baba-hero-photo"><img src="/images/sai-baba-samadhi-mandir.jpg" alt="Shree Sai Baba" width="342" height="512" /></div>
      <p className="eyebrow-text">Compassionate care in Shirdi</p>
      <h1 id="trust-title">Shree Saibaba Sansthan Trust, Shirdi</h1>
      <p>Two hospitals. One shared commitment to accessible, compassionate healthcare.</p>
    </section>
    <section className="contact-section" aria-labelledby="hospitals-title">
      <div className="section-head"><h2 id="hospitals-title">Our Hospitals</h2><p>Choose a hospital to explore our healthcare services.</p></div>
      <div className="hospital-choice-grid">
        <a className="hospital-choice" href="/hospital?hospital=saibaba"><img src="/images/hospitals/saibaba-hospital.webp" alt="Shri Saibaba Super Speciality Hospital" width="800" height="450" /><div><h3>Shri Saibaba Super Speciality Hospital</h3><p>Specialist medical and surgical care.</p><span>Visit Hospital →</span></div></a>
        <a className="hospital-choice" href="/hospital?hospital=sainath"><img src="/images/hospitals/about-campus.webp" alt="Shri Sainath Hospital campus" width="800" height="450" /><div><h3>Shri Sainath Hospital</h3><p>General and charitable healthcare for the community.</p><span>Visit Hospital →</span></div></a>
      </div>
    </section>
    <section className="contact-section purpose-section" aria-label="Aim and Motto">
      <div className="purpose-grid">
        <article className="purpose-card"><span className="purpose-icon" aria-hidden="true"><LuTarget /></span><div><h2>Aim</h2><p>Affordable medical facilities, with free care for patients below the poverty line and reduced charges for disadvantaged communities.</p></div></article>
        <article className="purpose-card purpose-motto"><span className="purpose-icon" aria-hidden="true"><LuHeartHandshake /></span><div><h2>Motto</h2><p className="motto-quote" lang="mr">रुग्णसेवा हीच ईश्वरसेवा</p><p>Serving patients is serving God.</p></div></article>
      </div>
    </section>
    <section className="contact-section management-section" aria-labelledby="leadership-title">
      <div className="management-heading"><h2 id="leadership-title">Hospital management</h2><span aria-hidden="true" /></div>
      <div className="management-grid">
        <article className="management-card"><span className="management-icon" aria-hidden="true"><LuBuilding2 /></span><p className="management-role">Chief Executive Officer</p><h3>Shri Goraksh Gadilkar <span>(I.A.S.)</span></h3><p className="management-organisation">Shree Saibaba Sansthan Trust, Shirdi</p></article>
        <article className="management-card"><span className="management-icon" aria-hidden="true"><LuStethoscope /></span><p className="management-role">Medical Director</p><h3>Dr. Pritam Wadgave</h3><p className="management-organisation">Shree Saibaba Sansthan Trust hospitals</p></article>
        <article className="management-card"><span className="management-icon" aria-hidden="true"><LuHospital /></span><p className="management-role">Medical Superintendent</p><h3>Dr. Maithilee Y. Pitambare</h3><p className="management-organisation">Shree Sainath Hospital</p></article>
      </div>
    </section>
    <HospitalNews />
    <Emergency />
  </main>;
}
