"use client";
import { usePathname } from "next/navigation";
import { useHospital } from "./HospitalContext";
import { LocalizedContent } from "./Language";
// Markup imported from the supplied design package.
export default function Footer() { const hospital = useHospital(); const landing = usePathname() === "/"; return (<LocalizedContent><footer className="site-footer" id="contact">
      <div className="footer-rangoli" aria-hidden="true"><img src="/assets/rangoli-strip.webp" alt="" /></div>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <a className="footer-logo" href="/">
              <img src="/assets/trust-logo.webp" alt="" width="48" height="48" />
              <span>{landing ? "Shree Saibaba Sansthan Trust, Shirdi" : hospital === "saibaba" ? "Shri Saibaba Super Speciality Hospital" : "Shree Sainath Hospital"}</span>
            </a>
            <address>
              {hospital === "saibaba" && !landing ? "Manmad–Ahmednagar Main Road" : "200 Rooms, Near Dwarawati Bhakti Niwas"}<br />
              Po. Shirdi, Tal. Rahata<br />
              Dist. Ahilyanagar, MS – 423109
            </address>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">
              <li>
                <a href={hospital === "saibaba" && !landing ? "tel:+912423258666" : "tel:+912423258555"}>
                  <img src="/assets/footer-phone.svg" alt="" width="24" height="24" />
                  <span><span className="footer-label">Phone</span>{hospital === "saibaba" && !landing ? "02423-258666" : "02423-258555"}</span>
                </a>
              </li>
              <li>
                <a href={hospital === "saibaba" && !landing ? "mailto:saibaba.hospital@sai.org.in" : "mailto:sainath.hospital@sai.org.in"}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <span><span className="footer-label">Email</span>{hospital === "saibaba" && !landing ? "saibaba.hospital@sai.org.in" : "sainath.hospital@sai.org.in"}</span>
                </a>
              </li>
            </ul>
          </div>

          <nav className="footer-col" aria-label="Quick links">
            <h2 className="footer-heading">Quick Links</h2>
            <ul className="footer-list">
              <li><a href="/departments">Departments &amp; Services</a></li>
              <li><a href="/patient-information">Patient Information</a></li>
              <li><a href="/hospital#pmjay">Government Schemes</a></li>
              <li><a href="/blood-centre">Blood Centre</a></li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Resources">
            <h2 className="footer-heading">Resources</h2>
            <ul className="footer-list">
              <li><a href="/camps">News &amp; Events</a></li>
              <li><a href="/about">About the Hospital</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/donation">Make a Donation</a></li>
            </ul>
          </nav>
        </div>

        <section className="footer-emergency" aria-labelledby="footer-emergency-title">
          <h2 id="footer-emergency-title" className="footer-heading">Emergency Contacts</h2>
          {(landing || hospital === "saibaba") && <a href="tel:+912423258666">Shri Saibaba Super Speciality Hospital: 02423 258666</a>}
          {(landing || hospital === "sainath") && <a href="tel:+912423258555">Shri Sainath Hospital — emergency &amp; ambulance: 02423 258555</a>}
        </section>
        <div className="footer-divider" aria-hidden="true">
          <span className="footer-rule"></span>
          <span className="sprite sprite-diamond"></span>
          <span className="footer-rule"></span>
        </div>

        <p className="footer-copy">
          © 2026 Shri Saibaba Sansthan Trust — Shree Sainath Hospital, Shirdi. All rights reserved.
        </p>
      </div>
    </footer></LocalizedContent>); }
