import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0b7167"
};

export const metadata: Metadata = {
  title: { default: "Shree Saibaba Sansthan Trust, Shirdi", template: "%s | Shree Sainath Hospital" },
  description: "Choose a Shree Saibaba Sansthan Trust hospital in Shirdi and explore accessible healthcare services.",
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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
