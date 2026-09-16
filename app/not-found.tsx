import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return <main className="content-page"><Header /><section className="not-found"><span>404</span><h1>Page not found</h1><p>The page you requested may have moved or is no longer available.</p><Link href="/hospital">Return to hospital home</Link></section><Footer /></main>;
}
