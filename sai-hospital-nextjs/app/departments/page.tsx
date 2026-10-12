import type { Metadata } from "next";
import DepartmentGrid from "@/components/DepartmentGrid";
import Emergency from "@/components/Emergency";
import { LocalizedContent } from "@/components/Language";
export const metadata: Metadata = { title: "Departments & Services", description: "Explore all ten medical, surgical and diagnostic departments at Shree Sainath Hospital, Shirdi." };
export default function DepartmentsPage() { return <LocalizedContent><main id="main-content"><DepartmentGrid /><Emergency /></main></LocalizedContent>; }
