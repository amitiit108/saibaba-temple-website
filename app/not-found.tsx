import Link from "next/link";
import { LocalizedContent } from "@/components/Language";
export default function NotFound() { return <LocalizedContent><main id="main-content" className="dept-missing"><p>404</p><h1>Page not found</h1><p>The page you requested may have moved or is no longer available.</p><Link className="btn btn-primary btn-lg" href="/">Return to hospital home</Link></main></LocalizedContent>; }
