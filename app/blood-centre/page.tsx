import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LuPhoneCall } from "react-icons/lu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../figma-pages.module.css";

export const metadata: Metadata = {
  title: "Blood Centre | Shree Sainath Hospital",
  description: "Blood transfusion, component separation & free aid for Thalassemia and Haemophilia patients at Shree Sainath Hospital."
};

const bloodServices = [
  {
    image: "/images/facilities-hospital-lobby.png",
    tag: "✦ COMPONENT & APHERESIS",
    title: "Component Separation & Transfusion",
    description: "High-speed refrigerated centrifugation and apheresis technology isolating Whole Blood into PRBC, platelets, cryoprecipitate, and fresh frozen plasma."
  },
  {
    image: "/images/doctor-sarah-johnson-hd.png",
    tag: "✦ HUMANITARIAN AID",
    title: "Free Care for Thalassemia & Haemophilia",
    description: "100% processing waiver and dedicated reservation blood components for genetically diagnosed pediatric and adult registrants across western rural regions."
  },
  {
    image: "/images/community-medical-camp.png",
    tag: "✦ VOLUNTARY DONOR WING",
    title: "Donation Camp at Shri Saibaba Temple",
    description: "Continuous 365-day voluntary donation camp stationed within the sacred temple premises under the revered motto: \"Rakt Daan heech Shreshtha Daan\"."
  }
];

export default function BloodCentrePage() {
  return (
    <main className={styles.page}>
      <Header />

      {/* Hero Section */}
      <section className={`${styles.bloodHero} ${styles.wideShell}`}>
        <div>
          <span className={styles.redKicker}>✦ OUR SERVICES</span>
          <h1>
            Shree Sainath
            <b>Blood Centre</b>
          </h1>
          <p>
            Blood transfusion, component separation &amp; free aid for Thalassemia and Haemophilia patients — serving Ahilyanagar district and beyond with clinical precision and quiet humanitarian grace.
          </p>

          <div className={styles.bloodHeroActions}>
            <a className={styles.redButton} href="#donate">
              BECOME A DONOR
            </a>
            <a className={styles.phoneButton} href="tel:+912423258555">
              <LuPhoneCall style={{ color: "#9b1834" }} /> 24×7 Desk: 02423-258555
            </a>
          </div>
        </div>

        <div className={styles.archPhotoWrapper}>
          <div className={styles.archPhoto}>
            <Image
              fill
              sizes="(max-width: 800px) 100vw, 380px"
              src="/images/blood-donation-hero.jpg"
              alt="Medical team assisting donor at blood centre"
              priority
            />
          </div>
          <div className={styles.archBadge}>
            NABH Accredited Blood Centre | 24×7 Emergency Service Desk
          </div>
        </div>
      </section>

      {/* EKG Pulse Rhythm Line */}
      <div className={`${styles.heartbeatContainer} ${styles.wideShell}`}>
        <div className={styles.heartbeatLine} />
        <div className={styles.heartbeatPulse}>⌁</div>
      </div>

      {/* 3 Service Cards */}
      <section className={`${styles.bloodServicesGrid} ${styles.wideShell}`}>
        {bloodServices.map(({ image, tag, title, description }) => (
          <article key={title} className={styles.bloodServiceCard}>
            <div className={styles.bloodServiceImage}>
              <Image fill sizes="33vw" src={image} alt={title} />
            </div>
            <span className={styles.bloodServiceTag}>{tag}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </section>

      {/* 4 Stats Counters */}
      <section className={`${styles.bloodStatsStrip} ${styles.wideShell}`}>
        <div className={styles.bloodStatItem}>
          <div className={styles.bloodStatValue}>
            <span className={styles.bloodStatDiamond}>♦</span> 13,760
          </div>
          <span className={styles.bloodStatLabel}>
            UNITS COLLECTED
            <br />
            FY 2022 - 2025 ANNUAL RUN
          </span>
        </div>

        <div className={styles.bloodStatItem}>
          <div className={styles.bloodStatValue}>
            <span className={styles.bloodStatDiamond}>♦</span> 9,343
          </div>
          <span className={styles.bloodStatLabel}>
            BLOOD ISSUED
            <br />
            PATIENTS BENEFITED
          </span>
        </div>

        <div className={styles.bloodStatItem}>
          <div className={`${styles.bloodStatValue} ${styles.bloodStatValueCrimson}`}>
            <span className={styles.bloodStatDiamond}>♦</span> ₹1.00 Cr+
          </div>
          <span className={styles.bloodStatLabel}>
            FREE / CONCESSION VALUE
            <br />
            PROVIDED TO PATIENTS
          </span>
        </div>

        <div className={styles.bloodStatItem}>
          <div className={styles.bloodStatValue}>
            <span className={styles.bloodStatDiamond}>♦</span> 2022–2025
          </div>
          <span className={styles.bloodStatLabel}>
            YEARS OF ACTIVE
            <br />
            CONTINUOUS RUNNING REGIME
          </span>
        </div>
      </section>

      {/* Annual Trajectory Line Chart Card */}
      <section className={`${styles.chartCard} ${styles.wideShell}`}>
        <header className={styles.chartCardHeader}>
          <div>
            <span className={styles.redKicker} style={{ marginBottom: "6px" }}>
              ANNUAL TRAJECTORY
            </span>
            <h2>Collection, Issuance &amp; Humanitarian Aid (2022–2025)</h2>
            <p>Reflecting 4-year audited progression — highlighting the 2025 all-humanitarian expansion.</p>
          </div>

          <div className={styles.chartLegend}>
            <span className={styles.legendItem}>
              <span className={styles.legendLineBlack} /> Collected Units
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendLineGray} /> Issued Units
            </span>
            <span className={styles.legendItem}>
              <span className={styles.legendLineCrimson} />
              <strong style={{ color: "#9b1834" }}>Free Aid Granted</strong>
            </span>
          </div>
        </header>

        {/* Realistic Interactive SVG Chart */}
        <div className={styles.chartContainer}>
          <svg className={styles.chartSvg} viewBox="0 0 900 230" preserveAspectRatio="none">
            {/* Gridlines */}
            <line x1="60" y1="20" x2="880" y2="20" stroke="#f0f3f6" strokeDasharray="3 3" />
            <line x1="60" y1="70" x2="880" y2="70" stroke="#f0f3f6" strokeDasharray="3 3" />
            <line x1="60" y1="120" x2="880" y2="120" stroke="#f0f3f6" strokeDasharray="3 3" />
            <line x1="60" y1="170" x2="880" y2="170" stroke="#f0f3f6" strokeDasharray="3 3" />
            <line x1="60" y1="200" x2="880" y2="200" stroke="#e2e8f0" strokeWidth="1" />

            {/* Y Axis Labels */}
            <text x="50" y="24" textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="inherit">15,000</text>
            <text x="50" y="74" textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="inherit">10,000</text>
            <text x="50" y="124" textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="inherit">5,000</text>
            <text x="50" y="174" textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="inherit">2,500</text>
            <text x="50" y="204" textAnchor="end" fontSize="10" fill="#94a3b8" fontFamily="inherit">0</text>

            {/* Collected Units Line (Black) */}
            <path
              d="M 120 72 L 350 64 L 600 52 L 820 40"
              fill="none"
              stroke="#1e293b"
              strokeWidth="2.5"
            />
            <circle cx="120" cy="72" r="3.5" fill="#1e293b" />
            <circle cx="350" cy="64" r="3.5" fill="#1e293b" />
            <circle cx="600" cy="52" r="3.5" fill="#1e293b" />
            <circle cx="820" cy="40" r="4.5" fill="#1e293b" />

            {/* Issued Units Line (Gray) */}
            <path
              d="M 120 125 L 350 118 L 600 110 L 820 102"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
            />
            <circle cx="120" cy="125" r="3" fill="#94a3b8" />
            <circle cx="350" cy="118" r="3" fill="#94a3b8" />
            <circle cx="600" cy="110" r="3" fill="#94a3b8" />
            <circle cx="820" cy="102" r="3.5" fill="#94a3b8" />

            {/* Free Aid Line (Crimson - Rising steeply) */}
            <path
              d="M 120 180 L 350 162 L 600 128 L 820 42"
              fill="none"
              stroke="#9b1834"
              strokeWidth="3"
            />
            <circle cx="120" cy="180" r="4" fill="#9b1834" stroke="#ffffff" strokeWidth="2" />
            <circle cx="350" cy="162" r="4" fill="#9b1834" stroke="#ffffff" strokeWidth="2" />
            <circle cx="600" cy="128" r="4" fill="#9b1834" stroke="#ffffff" strokeWidth="2" />
            <circle cx="820" cy="42" r="6" fill="#9b1834" stroke="#ffffff" strokeWidth="2.5" />

            {/* Highlight Callout Badge on 2025 Peak */}
            <g transform="translate(730, 8)">
              <rect x="0" y="0" width="130" height="24" rx="12" fill="#9b1834" />
              <text x="65" y="16" fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="inherit">
                ₹1.00 Crore Free Aid
              </text>
            </g>

            {/* X Axis Labels */}
            <text x="120" y="222" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">2022</text>
            <text x="350" y="222" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">2023</text>
            <text x="600" y="222" textAnchor="middle" fontSize="11" fill="#64748b" fontWeight="600">2024</text>
            <text x="820" y="222" textAnchor="middle" fontSize="11" fill="#0f172a" fontWeight="700">2025 (Latest)</text>
          </svg>
        </div>

        <div className={styles.chartFooter}>
          <div className={styles.chartFootLeft}>
            <span className={styles.chartSquare} />
            FY 2022–25 audited medical aid records | Free blood issues to registered patients strictly free of cross-matching fees
          </div>
          <div>NABH Accredited | SBTC Govt. Certified</div>
        </div>
      </section>

      {/* Button Below Chart */}
      <div className={styles.reportLinkWrapper}>
        <button type="button" className={styles.reportButton}>
          VIEW DETAILED REPORT ⌄
        </button>
      </div>

      {/* Direct Donation CTA Strip */}
      <section id="donate" className={`${styles.donateStrip} ${styles.wideShell}`}>
        <div>
          <span className={styles.redKicker} style={{ marginBottom: "4px" }}>
            ✦ DIRECT DONATION LINK
          </span>
          <h2>Need blood matching or want to organize a donation drive?</h2>
          <p>24×7 desk direct interaction with coordination team stationed at Shirdi temple &amp; hospital wings.</p>
        </div>

        <a className={styles.donatePhonePill} href="tel:+912423258555">
          <LuPhoneCall style={{ display: "inline-block", verticalAlign: "middle", marginRight: "6px" }} />
          02423-258555
        </a>

        <Link className={styles.donateActionBtn} href="/contact">
          Organize People Camp →
        </Link>
      </section>

      <Footer />
    </main>
  );
}
