import { hospitalMetadata } from "@/lib/hospital-metadata";
import type { Metadata } from "next";
import DepartmentGrid from "@/components/DepartmentGrid";
import { LocalizedContent } from "@/components/Language";
export default function DepartmentsPage() { return <LocalizedContent><main id="main-content"><DepartmentGrid /></main></LocalizedContent>; }
export function generateMetadata({searchParams}: { searchParams: Promise<Record<string,string | string[] | undefined>> }) { return hospitalMetadata(searchParams, "Departments & Services"); }
