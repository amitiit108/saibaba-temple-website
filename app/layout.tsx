import type { Metadata } from "next";
import "./globals.css";
import "./design-enhancements.css";
import { LanguageProvider, LocalizedContent } from "@/components/Language";
import { PublicHeader, PublicFooter } from "@/components/PublicSiteChrome";
import { HospitalProvider } from "@/components/HospitalContext";

export const metadata: Metadata = {
  title: { default: "Shree Saibaba Sansthan Trust Hospitals, Shirdi", template: "%s | SSST Hospitals, Shirdi" },
  description: "Explore Shri Saibaba Super Speciality Hospital and Shree Sainath Hospital, Shirdi.",
  applicationName: "SSST Hospitals",
  keywords: ["Shree Sainath Hospital", "Shirdi hospital", "Shree Saibaba Hospital", "healthcare", "PMJAY"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Shree Saibaba Sansthan Trust Hospitals, Shirdi",
    description: "Accessible, compassionate healthcare from Shree Saibaba Sansthan Trust."
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body><LanguageProvider><HospitalProvider><LocalizedContent><a className="skip-link" href="#main-content">Skip to content</a></LocalizedContent><PublicHeader /><LocalizedContent>{children}</LocalizedContent><PublicFooter /></HospitalProvider></LanguageProvider></body>
    </html>
  );
}
