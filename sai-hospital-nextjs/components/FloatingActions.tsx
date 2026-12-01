"use client";
import { LocalizedContent } from "./Language";
import { useHospital } from "./HospitalContext";
import { hospitals } from "@/lib/hospitals";
export default function FloatingActions() { const data = hospitals[useHospital()]; return <><a className="fab fab-maps" href={data.maps} target="_blank" rel="noopener noreferrer" aria-label={`Find ${data.name} on Google Maps`}><img src="/assets/maps.webp" alt="" /></a><a className="fab fab-whatsapp" href="/contact#whatsapp" aria-label="WhatsApp contact information"><img src="/assets/whatsapp.webp" alt="" /></a></>; }
