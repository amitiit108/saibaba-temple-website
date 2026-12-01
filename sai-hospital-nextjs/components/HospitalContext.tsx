"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type Hospital = "sainath" | "saibaba";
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
  return <HospitalContext.Provider value={hospital}>{children}</HospitalContext.Provider>;
}
export function useHospital() { return useContext(HospitalContext); }
