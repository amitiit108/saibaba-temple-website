import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DepartmentsClient from "./DepartmentsClient";

export const metadata: Metadata = {
  title: "Departments & Services",
  description:
    "Explore Medicine, Orthopaedics, Gynaecology, General Surgery, ENT, Dental, Ophthalmology, Ayurvedic, and Laboratory services at Shree Sainath Hospital, Shirdi."
};

export default function DepartmentsPage() {
  return (
    <main className="content-page departments-page">
      <Header />
      <section className="departments-hero">
        <h1>Departments &amp; Services</h1>
        <p>
          Comprehensive healthcare across multiple specialties, delivering clinical
          <br className="desktop-break" /> precision with compassionate care.
        </p>
      </section>
      <DepartmentsClient />
      <Footer />
    </main>
  );
}
