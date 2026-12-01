import type { Metadata } from "next";
import "./globals.css";
import "./design-enhancements.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import { LanguageProvider, LocalizedContent } from "@/components/Language";
import StatAnimation from "@/components/StatAnimation";
import HospitalAssistant from "@/components/HospitalAssistant";
import { HospitalProvider } from "@/components/HospitalContext";

export const metadata: Metadata = {
  title: { default: "Shree Sainath Hospital, Shirdi", template: "%s | Shree Sainath Hospital" },
  description: "Since 1964, Shree Sainath Hospital has provided free and affordable medical care to every family, including cashless treatment under PMJAY.",
  applicationName: "Shree Sainath Hospital",
  keywords: ["Shree Sainath Hospital", "Shirdi hospital", "Shree Saibaba Hospital", "healthcare", "PMJAY"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Shree Sainath Hospital, Shirdi",
    description: "Accessible, compassionate healthcare from Shree Saibaba Sansthan Trust."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><LanguageProvider><HospitalProvider><LocalizedContent><a className="skip-link" href="#main-content">Skip to content</a></LocalizedContent><Header /><LocalizedContent>{children}<Footer /><FloatingActions /></LocalizedContent><HospitalAssistant /><StatAnimation /></HospitalProvider></LanguageProvider></body>
    </html>
  );
}
