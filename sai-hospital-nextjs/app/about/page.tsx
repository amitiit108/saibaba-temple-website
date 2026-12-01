import { hospitalMetadata } from "@/lib/hospital-metadata";
import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";
import { LocalizedContent } from "@/components/Language";
export default function AboutPage() { return <LocalizedContent><AboutContent /></LocalizedContent>; }
export function generateMetadata({searchParams}: { searchParams: Promise<Record<string,string | string[] | undefined>> }) { return hospitalMetadata(searchParams, "About us"); }
