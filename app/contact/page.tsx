import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact & Appointments | Shree Sainath Hospital, Shirdi",
  description:
    "Contact Shree Sainath Hospital in Shirdi for OPD appointments, 24/7 emergency casualty assistance, department directory extensions, visiting hours, and campus directions."
};

export default function ContactPage() {
  return (
    <main className="content-page contact-page">
      <Header />

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We are here to assist you with any inquiries, support requests, or
          <br className="desktop-break" /> appointment bookings. Reach out to our dedicated team for prompt
          <br className="desktop-break" /> assistance.
        </p>
      </section>

      <ContactClient />

      <Footer />
    </main>
  );
}
