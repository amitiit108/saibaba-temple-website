"use client";
import { usePathname } from "next/navigation";
import { hospitals } from "@/lib/hospitals";
import { useHospital } from "./HospitalContext";
import { LocalizedContent } from "./Language";
// Markup imported from the supplied design package.
export default function Footer() { const hospital = useHospital(); const landing = usePathname() === "/"; const data = hospitals[hospital]; return (<LocalizedContent><footer className="site-footer" id="contact">
      <div className="footer-rangoli" aria-hidden="true"><img src="/assets/rangoli-strip.webp" alt="" /></div>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <a className="footer-logo" href="/">
              <img src="/assets/trust-logo.webp" alt="" width="48" height="48" />
              <span>{landing ? "Shree Saibaba Sansthan Trust, Shirdi" : hospital === "saibaba" ? "Shri Saibaba Super Speciality Hospital" : "Shree Sainath Hospital"}</span>
            </a>
            <address>
              {landing ? "Shirdi" : data.address}<br />
              Po. Shirdi, Tal. Rahata<br />
              Dist. Ahilyanagar, MS – 423109
            </address>
          </div>

          <div className="footer-col">
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">{(landing ? [hospitals.saibaba, hospitals.sainath] : [data]).map(item => <li key={item.email}><div><span className="footer-label">{item.name}</span><a href={item.tel}>{item.phone}</a><a href={`mailto:${item.email}`}>{item.email}</a></div></li>)}</ul>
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
              {!landing && <li><a href={`/news?hospital=${hospital}`}>News &amp; Events</a></li>}
              <li><a href="/about">About the Hospital</a></li>
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/donation">Make a Donation</a></li>
            </ul>
          </nav>
        </div>

        {!landing && <section className="footer-emergency" aria-labelledby="footer-emergency-title">
          <h2 id="footer-emergency-title" className="footer-heading">Emergency Contacts</h2>
          {hospital === "saibaba" && <a href="tel:+912423258666">Shri Saibaba Super Speciality Hospital: 02423 258666</a>}
          {hospital === "sainath" && <a href="tel:+912423258555">Shri Sainath Hospital — emergency &amp; ambulance: 02423 258555</a>}
        </section>}
        <div className="footer-divider" aria-hidden="true">
          <span className="footer-rule"></span>
          <span className="sprite sprite-diamond"></span>
          <span className="footer-rule"></span>
        </div>

        <p className="footer-copy">
          © 2026 Shri Saibaba Sansthan Trust, Shirdi. All rights reserved.
        </p>
      </div>
    </footer></LocalizedContent>); }
