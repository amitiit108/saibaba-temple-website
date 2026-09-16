import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="footer-inner shell">
        <div className="footer-columns">
          <section>
            <h3><Link href="/hospital">Shree Sainath Hospital</Link></h3>
            <a className="footer-address" href="https://www.google.com/maps/search/?api=1&query=Shree+Sainath+Hospital+Shirdi" target="_blank" rel="noreferrer">
              <span>200 Rooms, Near Dwarawati Bhakti Niwas</span>
              <span>Po. Shirdi, Tal. Rahata</span>
              <span>Dist. Ahilyanagar, MS – 423109</span>
            </a>
          </section>

          <section>
            <h3>Contact</h3>
            <p><a href="tel:+912423258555">Phone: 02423-258555</a></p>
            <p><a href="mailto:sainath.hospital@sai.org.in">Email: sainath.hospital@sai.org.in</a></p>
          </section>

          <section>
            <h3>Quick Links</h3>
            <p><Link href="/departments">Departments &amp; Services</Link></p>
            <p><Link href="/about#patient-information">Patient Information</Link></p>
            <p><Link href="/hospital#donation">Government Schemes</Link></p>
            <p><Link href="/blood-centre">Blood Centre</Link></p>
          </section>

          <section>
            <h3>Resources</h3>
            <p><Link href="/news-events">News &amp; Events</Link></p>
            <p><Link href="/about">About the Hospital</Link></p>
            <p><Link href="/contact">Contact Us</Link></p>
            <p><Link href="/hospital#donation">Make a Donation</Link></p>
          </section>
        </div>

        <div className="footer-rule" />
        <p className="copyright">© 2026 Shri Saibaba Sansthan Trust — Shree Sainath Hospital, Shirdi. All rights reserved.</p>
      </div>
    </footer>
  );
}
