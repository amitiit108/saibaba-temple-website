import { hospitalMetadata } from "@/lib/hospital-metadata";
import HomeContent from "@/components/HomeContent";
import { LocalizedContent } from "@/components/Language";
export default function HospitalPage() { return <LocalizedContent><HomeContent /></LocalizedContent>; }

export function generateMetadata({searchParams}: { searchParams: Promise<Record<string,string | string[] | undefined>> }) { return hospitalMetadata(searchParams); }
