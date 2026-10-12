import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";
import { LocalizedContent } from "@/components/Language";
export const metadata: Metadata = { title: "About us", description: "Serving every family since 1964. Explore the history, facilities and campus of Shree Sainath Hospital, Shirdi." };
export default function AboutPage() { return <LocalizedContent><AboutContent /></LocalizedContent>; }
