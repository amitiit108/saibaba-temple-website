"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LuSearch, LuCalendar, LuCheck, LuZap, LuEye } from "react-icons/lu";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import styles from "../figma-pages.module.css";

const programsData = [
  {
    id: 1,
    tag: "EYE CARE",
    category: "Eye Care",
    date: "Jan 15, 2024",
    title: "Free Eye Check-up Camp",
    description: "Comprehensive vision screening and free spectacles distribution for seniors.",
    image: "/images/eye-checkup-camp.jpg",
    screened: "500+ Screened"
  },
  {
    id: 2,
    tag: "CANCER",
    category: "Cancer",
    date: "Feb 10, 2024",
    title: "Cancer Screening Initiative",
    description: "Early detection screening programs focused on breast and cervical cancer.",
    image: "/images/doctor-sarah-johnson-hd.png",
    screened: "350+ Screened"
  },
  {
    id: 3,
    tag: "PROSTHETICS",
    category: "Prosthetics",
    date: "Mar 22, 2024",
    title: "Jaipur Foot Fitment Camp",
    description: "Providing custom-fitted artificial limbs to amputees, restoring mobility and dignity.",
    image: "/images/prosthetic-camp-mobility.jpg",
    screened: "150 Limbs"
  }
];

export default function NewsEventsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [yearFilter, setYearFilter] = useState<string>("2024");

  const categories = ["All", "Eye Care", "Cancer", "Prosthetics"];

  const filteredPrograms = programsData.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main className={styles.newsPage}>
      <Header />

      {/* Hero Section */}
      <section className={styles.newsHero}>
        <div className={`${styles.newsHeroInner} ${styles.wideShell}`}>
          <div>
            <span className={styles.breadcrumb}>Home &gt; News &amp; Events</span>
            <h1>
              News, Events &amp;
              <b>Medical Camps</b>
            </h1>
            <p>
              Bringing quality healthcare closer to the community through free medical camps, awareness programs and life-changing healthcare initiatives.
            </p>

            <div className={styles.newsHeroPills}>
              <span className={styles.mintPill}>
                <LuCheck /> 10+ Free Medical Camps
              </span>
              <span className={styles.orangePill}>
                <LuZap /> 7,000+ Lives Impacted
              </span>
            </div>
          </div>

          <div className={styles.campHeroImage}>
            <Image
              fill
              sizes="(max-width: 960px) 100vw, 440px"
              src="/images/community-medical-camp.png"
              alt="Community medical camp in progress"
              priority
            />
          </div>
        </div>
      </section>

      {/* Stats Counter Banner */}
      <section className={styles.programStatsBanner}>
        <div className={`${styles.programStatsGrid} ${styles.wideShell}`}>
          <div className={styles.programStatCard}>
            <strong>10+</strong>
            <span>MEDICAL CAMPS</span>
          </div>
          <div className={styles.programStatCard}>
            <strong>7k+</strong>
            <span>PATIENTS SERVED</span>
          </div>
          <div className={styles.programStatCard}>
            <strong>7</strong>
            <span>TYPES OF SERVICES</span>
          </div>
          <div className={styles.programStatCard}>
            <strong>3yr</strong>
            <span>2022–2025 INITIATIVE</span>
          </div>
        </div>
      </section>

      {/* Upcoming & Recent Programs */}
      <section className={`${styles.programsSection} ${styles.wideShell}`}>
        <header className={styles.programsHeader}>
          <div>
            <h2>Upcoming &amp; Recent Programs</h2>
            <p>Explore our community outreach and medical camps.</p>
          </div>

          <div className={styles.filtersBar}>
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                className={`${styles.filterTag} ${activeCategory === cat ? styles.filterTagActive : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}

            <div className={styles.searchBox}>
              <LuSearch className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search events"
              />
            </div>

            <select
              className={styles.yearSelect}
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter by year"
            >
              <option value="2024">2024</option>
              <option value="2023">2023</option>
            </select>
          </div>
        </header>

        {/* 3 Program Cards */}
        <div className={styles.programsGrid}>
          {filteredPrograms.map((item) => (
            <article key={item.id} className={styles.programCard}>
              <div className={styles.programPhoto}>
                <Image fill sizes="33vw" src={item.image} alt={item.title} />
                <span className={styles.programCategoryPill}>{item.tag}</span>
              </div>

              <div className={styles.programCardContent}>
                <span className={styles.programDate}>
                  <LuCalendar style={{ display: "inline", marginRight: "4px" }} />
                  {item.date}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <footer className={styles.programCardFooter}>
                  <span className={styles.screenedCount}>
                    <LuEye /> {item.screened}
                  </span>
                  <Link href="/contact" className={styles.detailsLink}>
                    View Details →
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>

        <button type="button" className={styles.loadMoreBtn}>
          Load More Programs
        </button>
      </section>

      {/* Featured Impact Story - Mobility Section (Dark Navy) */}
      <section className={styles.mobilitySection}>
        <div className={`${styles.mobilityInner} ${styles.wideShell}`}>
          <div className={styles.mobilityPhoto}>
            <Image
              fill
              sizes="(max-width: 960px) 100vw, 550px"
              src="/images/prosthetic-camp-mobility.jpg"
              alt="Elderly patient standing with new Jaipur foot prosthetic limb"
            />
          </div>

          <div className={styles.mobilityContent}>
            <span className={styles.mobilityStoryTag}>
              ✦ FEATURED IMPACT STORY
            </span>
            <h2>
              Restoring Mobility.
              <b>Transforming Lives.</b>
            </h2>
            <p>
              Our recent Prosthetic Camp was more than just a medical event. It was a festival of renewed hope. Witnessing individuals take their first steps after years of immobility is a testament to the power of accessible healthcare.
            </p>

            <div className={styles.mobilityStatBox}>
              <div className={styles.mobilityStatNum}>769</div>
              <div className={styles.mobilityStatLabel}>
                ARTIFICIAL LIMBS
                <br />
                PROVIDED
              </div>
            </div>

            <Link href="/contact" className={styles.mobilityStoryBtn}>
              Explore Camp Story →
            </Link>
          </div>
        </div>
      </section>

      {/* Together We Can Bring Healthcare CTA Band */}
      <section className={styles.ctaBand}>
        <h2>
          Together, We Can Bring
          <br />
          Healthcare to More Lives
        </h2>
        <p>
          Your support enables us to conduct more free camps and reach deeper into communities that need it most.
        </p>

        <div className={styles.ctaActions}>
          <Link href="/hospital#donation" className={styles.ctaBtnPrimary}>
            Support Our Mission
          </Link>
          <Link href="/contact" className={styles.ctaBtnOutline}>
            Contact Us
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
