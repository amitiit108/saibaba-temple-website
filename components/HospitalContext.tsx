"use client";
import { createContext, useContext, useEffect, useState, Suspense, type ReactNode } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { hospitals, type Hospital } from "@/lib/hospitals";
function HospitalQuery({ select }: { select: (hospital: Hospital) => void }) {
 const search = useSearchParams();
 useEffect(() => { const value = search.get("hospital"); if(value === "saibaba" || value === "sainath") { select(value); try { sessionStorage.setItem("selected-hospital", value); } catch {} } }, [search, select]);
 return null;
}
const HospitalContext = createContext<Hospital>("sainath");
export function HospitalProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [hospital, setHospital] = useState<Hospital>("sainath");
  useEffect(() => {
    const query = new URLSearchParams(location.search).get("hospital");
    let stored: string | null = null;
    try { stored = sessionStorage.getItem("selected-hospital"); } catch {}
    const selected = query === "saibaba" || query === "sainath" ? query : stored === "saibaba" ? "saibaba" : "sainath";
    setHospital(selected);
    try { sessionStorage.setItem("selected-hospital", selected); } catch {}
  }, [pathname]);
  useEffect(() => {
    if (pathname === "/admin" || pathname.startsWith("/admin/")) return;
    const name = pathname === "/" ? "Shree Saibaba Sansthan Trust Hospitals, Shirdi" : hospitals[hospital].name;
    const page = pathname === "/hospital" || pathname === "/" ? "" : pathname === "/about" ? "About us" : pathname === "/contact" ? "Contact & Appointments" : pathname === "/departments" ? "Departments & Services" : pathname.split("/").filter(Boolean).at(-1)?.replaceAll("-", " ");
    document.title = page ? `${page} | ${name}` : name;
  }, [pathname, hospital]);
  return <HospitalContext.Provider value={hospital}><Suspense fallback={null}><HospitalQuery select={setHospital} /></Suspense>{children}</HospitalContext.Provider>;
}
export function useHospital() { return useContext(HospitalContext); }
