import type { Metadata } from "next";
import { hospitals } from "./hospitals";
export async function hospitalMetadata(searchParams: Promise<Record<string, string | string[] | undefined>>, page?: string): Promise<Metadata> {
 const query = await searchParams;
 const hospital = query.hospital === "saibaba" ? "saibaba" : query.hospital === "sainath" ? "sainath" : null;
 const name = hospital ? hospitals[hospital].name : "SSST Hospitals, Shirdi";
 return { title: { absolute: page ? `${page} | ${name}` : name }, description: hospital ? `Hospital information, services and contact details for ${name}, Shirdi.` : "Explore the hospitals of Shree Saibaba Sansthan Trust, Shirdi." };
}
