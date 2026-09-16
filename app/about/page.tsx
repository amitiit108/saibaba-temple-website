import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Shree Sainath Hospital",
  description: "Learn about Shree Sainath Hospital's history, mission, community-care approach, and management by Shri Saibaba Sansthan Trust."
};

export default function AboutPage() {
  return (
    <main className="content-page about-page">
      <Header />
      <section className="page-title-band">
        <div className="shell">
          <h1>About Us</h1>
          <p>History <span aria-hidden="true">•</span> Management</p>
        </div>
      </section>

      <section className="about-content shell">
        <div className="about-hero-image">
          <Image src="/images/hospital-main-entrance.png" alt="Hospital main entrance" width={583} height={166} priority />
        </div>
        <article id="patient-information" className="history-block text-block">
          <h2>Our History</h2>
          <p>With the objective of providing medical services to people from all sections of society, especially the poor and needy, Shree Sainath Hospital was established in 1964, following the teachings of Shree Sai Baba.</p>
          <p>The hospital offers treatment across Allopathy and Ayurveda, along with laboratory testing, X-ray, ECG and paramedical facilities. In collaboration with the District Hospital, Ahilyanagar, it also operates a DOT centre for TB patients and provides AIDS counselling and free HIV testing.</p>
          <p>Three well-equipped surgical complexes handle General Surgery, Orthopaedics, and Gynaecology/Obstetrics, with separate operating theatres for ENT and Ophthalmology. Two ICUs (10 and 8 beds) treat critically ill patients, and the hospital&apos;s blood bank supplies blood at government-prescribed rates — free for patients under Government Schemes. PMJAY has recently launched at the hospital.</p>
        </article>

        <article id="management" className="management-block">
          <div className="management-image">
            <Image
              src="/images/about-management-imaging-room.png"
              alt="Modern diagnostic imaging room with a CT scanner"
              fill
              sizes="(max-width: 680px) 100vw, 1312px"
            />
          </div>
          <div className="management-copy text-block">
            <h2>Management (Shree Saibaba Sansthan Trust)</h2>
            <p>With the objective of providing medical services to people from all sections of society, especially the poor and needy, Shree Sainath Hospital was established in 1964, following the teachings of Shree Sai Baba.</p>
            <p>The hospital offers treatment across Allopathy and Ayurveda, along with laboratory testing, X-ray, ECG and paramedical facilities. In collaboration with the District Hospital, Ahilyanagar, it also operates a DOT centre for TB patients and provides AIDS counselling and free HIV testing.</p>
            <p>Three well-equipped surgical complexes handle General Surgery, Orthopaedics, and Gynaecology/Obstetrics, with separate operating theatres for ENT and Ophthalmology. Two ICUs (10 and 8 beds) treat critically ill patients, and the hospital&apos;s blood bank supplies blood at government-prescribed rates — free for patients under Government Schemes. PMJAY has recently launched at the hospital.</p>
          </div>
        </article>
      </section>
      <Footer />
    </main>
  );
}
