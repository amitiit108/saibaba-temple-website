"use client";
import { usePathname } from "next/navigation";
import { LocalizedContent } from "./Language";
import { useHospital } from "./HospitalContext";
import { hospitals } from "@/lib/hospitals";
export default function FloatingActions() { const data = hospitals[useHospital()]; const landing = usePathname() === "/"; return <LocalizedContent><div className="mobile-action-dock"><a className="fab fab-maps" href={landing ? "https://www.google.com/maps/search/?api=1&query=Shree+Saibaba+Sansthan+Trust+Hospitals+Shirdi" : data.maps} target="_blank" rel="noopener noreferrer" aria-label={landing ? "Find our hospitals on Google Maps" : "Find the hospital on Google Maps"}><img src="/assets/maps.webp" alt="" /></a><a className="fab fab-whatsapp" href="/contact#whatsapp" aria-label="WhatsApp contact information"><img src="/assets/whatsapp.webp" alt="" /></a></div></LocalizedContent>; }
