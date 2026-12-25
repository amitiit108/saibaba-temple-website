import ContactContent from "@/components/ContactContent";
import { hospitalMetadata } from "@/lib/hospital-metadata";
export function generateMetadata({searchParams}: { searchParams: Promise<Record<string,string | string[] | undefined>> }) { return hospitalMetadata(searchParams, "Contact & Appointments"); }
export default function ContactPage() { return <ContactContent />; }
