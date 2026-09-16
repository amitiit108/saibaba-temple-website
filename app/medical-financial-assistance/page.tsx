import type { Metadata } from "next";
import Link from "next/link";
import {
  LuBadgePercent,
  LuBadgeIndianRupee,
  LuShieldCheck,
  LuStethoscope,
  LuSyringe,
  LuActivity,
  LuEar,
  LuHeartHandshake,
  LuHeartPulse,
  LuBrain,
  LuBone,
  LuPhoneCall,
  LuClock,
  LuFileDown
} from "react-icons/lu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../figma-pages.module.css";

export const metadata: Metadata = {
  title: "Medical Financial Assistance | Shree Sainath Hospital",
  description: "Financial support and medical aid for patients receiving critical care and surgery at Shree Sainath Hospital."
};

const treatments = [
  {
    icon: LuStethoscope,
    title: "Cancer Treatment, Surgery & Post-Op Care",
    description: "Comprehensive surgical oncology, chemotherapy support, radiation logistics and post-op care monitoring.",
    dept: "ONCOLOGY WING"
  },
  {
    icon: LuSyringe,
    title: "Blood Disorders (Haemophilia)",
    description: "Factor VIII & IX replacement support, regular transfusion assistance, and paediatric blood disorder management.",
    dept: "HAEMATOLOGY"
  },
  {
    icon: LuActivity,
    title: "Guillain-Barré Syndrome (GBS)",
    description: "Emergency intensive neurological ICU care, immunoglobulin therapy (IVIG) sponsorship, and rehabilitation support.",
    dept: "NEURO-INTENSIVE"
  },
  {
    icon: LuEar,
    title: "Cochlear Implant",
    description: "Surgical cochlear implant procedures, high-precision prosthetic devices, and speech therapy habilitation subsidies.",
    dept: "ENT & AUDITORY"
  },
  {
    icon: LuHeartHandshake,
    title: "Organ Transplant, Surgery & Post-Op Care",
    description: "Renal and hepatic transplant surgical procedures, pre-transplant workup, and essential immunosuppressant monitoring.",
    dept: "TRANSPLANT UNIT"
  },
  {
    icon: LuHeartPulse,
    title: "Heart Surgery & Post-Op Care",
    description: "CABG (bypass) surgeries, valve replacements, pediatric congenital corrections, and cath lab interventions.",
    dept: "CARDIAC SCIENCES"
  },
  {
    icon: LuBrain,
    title: "Brain Surgery & Care",
    description: "Intracranial microsurgery, craniotomy for tumor resections, and intensive neurotrauma post-op care management.",
    dept: "NEUROSURGERY"
  },
  {
    icon: LuBone,
    title: "Spine Surgery & Care",
    description: "Complex vertebral stabilization, microdiscectomy, surgical deformity correction, and post-trauma rehab management.",
    dept: "SPINE DIVISION"
  }
];

export default function MedicalFinancialAssistancePage() {
  return (
    <main className={styles.page}>
      <Header />

      {/* Hero Section */}
      <section className={styles.assistanceHero}>
        <span className={styles.kicker}>✦ SUPPORT &amp; ASSISTANCE</span>
        <h1>Medical Financial Assistance</h1>
        <p>
          Financial support for patients undergoing treatment at eligible government and public hospitals.
        </p>
        <div className={styles.eligibilityRule}>
          WHO CAN APPLY? FAMILY INCOME BELOW ₹50,000
        </div>
      </section>

      <div className={styles.narrowShell}>
        {/* Card 1: Recognized Institutions Scope */}
        <section className={styles.schemeCard}>
          <div className={styles.roundIcon}>
            <LuShieldCheck />
          </div>
          <div>
            <div className={styles.schemeScopeHeader}>
              <span className={styles.overline}>RECOGNIZED INSTITUTIONAL SCOPE</span>
              <span className={styles.schemeBadge}>✓ Official Trust Scheme</span>
            </div>
            <h2>Recognized Public &amp; Government Institutions</h2>
            <p>
              Assistance is provided only to hospitals run by Government of India, State Government, Zilla Parishad, Municipal Corporation, Public Limited Companies, Cooperating Societies, or Government Medical Colleges. Treatments at unrecognised private clinics remain ineligible.
            </p>
          </div>
          <div className={styles.verifiedBadge}>
            Complies with Govt. of Maharashtra Guidelines
          </div>
        </section>

        {/* Card 2: Primary Merit Criteria */}
        <section className={styles.incomeCard}>
          <span className={styles.overline}>✦ PRIMARY MERIT CRITERIA</span>
          <h2>
            Assistance is sanctioned when treatment cost exceeds <b>25%</b> of annual family income or <b>₹50,000</b> — whichever is lower.
          </h2>

          <div className={styles.incomeGrid}>
            <div className={styles.incomeGridItem}>
              <div className={styles.incomeIconCircle}>
                <LuBadgePercent />
              </div>
              <div>
                <strong>Annual Income Threshold</strong>
                <p>
                  Hospital cost exceeds 25% of the applicant&apos;s reported gross family annual income, validating significant medical burden.
                </p>
              </div>
            </div>

            <div className={styles.incomeGridItem}>
              <div className={styles.incomeIconCircle}>
                <LuBadgeIndianRupee />
              </div>
              <div>
                <strong>Minimum Expense Cap</strong>
                <p>
                  Treatment bills equal or exceeding ₹50,000 qualify immediately for application under the emergency sanctioned humanitarian tier.
                </p>
              </div>
            </div>
          </div>

          <div className={styles.incomeMandatory}>
            ● Mandatory: Rates as per rules prescribed by the Government of Maharashtra. Assistance is provided for maximum illness/comprehensive application.
          </div>
        </section>

        {/* Card 3: Approved Clinical Scope */}
        <section className={styles.coveredSection}>
          <div className={styles.coveredSectionHeader}>
            <div>
              <span className={styles.overline}>APPROVED CLINICAL SCOPE</span>
              <h2>Covered Critical Conditions &amp; Surgeries</h2>
            </div>
            <small>8 PRIORITY CLINICAL CATEGORIES</small>
          </div>

          <div className={styles.treatmentGrid}>
            {treatments.map(({ icon: Icon, title, description, dept }) => (
              <article key={title} className={styles.treatmentCard}>
                <div className={styles.treatmentIcon}>
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className={styles.treatmentLink} href="#apply">
                  {dept} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Card 4: Begin Application & Aid Cell Support */}
        <section id="apply" className={styles.applyCard}>
          <h2>Begin Your Application or Inquire for Family Support</h2>
          <p>
            Our dedicated Medical Aid Cell officers assist families step-by-step with document verification, doctor certificates, and Sansthan Trust sanction procedures.
          </p>

          <div className={styles.applyCardActions}>
            <Link className={styles.goldButton} href="/contact">
              Check Eligibility &amp; Apply →
            </Link>
            <a className={styles.lightButton} href="/hospital#donation">
              <LuFileDown /> Download Application Guidelines (PDF)
            </a>
          </div>

          <div className={styles.aidContactStrip}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <LuPhoneCall style={{ color: "#c57e14" }} />
              <b>SAINATH HOSPITAL AID CELL:</b> 02423 - 258451 / 02423 - 258464
            </span>
            <span>|</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <LuClock style={{ color: "#c57e14" }} />
              WALK-IN: 09:00 AM - 05:00 PM DAILY
            </span>
          </div>

          <small className={styles.applyDisclaimer}>
            ⓘ Zero-processing fee on formal application. Apply directly to Shri Saibaba Sansthan Trust.
          </small>
        </section>
      </div>

      <Footer />
    </main>
  );
}
