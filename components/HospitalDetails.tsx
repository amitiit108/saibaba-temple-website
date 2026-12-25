"use client";
import type { ReactNode } from "react";
import { useLanguage } from "./Language";
import { useHospital } from "./HospitalContext";
import { SaibabaServices } from "./SaibabaContent";
import { hospitals } from "@/lib/hospitals";
export function HospitalPhone({ children, className, showNumber = false }: { children?: ReactNode; className?: string; showNumber?: boolean }) {
  const data = hospitals[useHospital()];
  return <><span className="desktop-reception">{children}{showNumber ? data.phone : ` — ${data.phone}`}</span><a className={[className, "mobile-reception-call"].filter(Boolean).join(" ")} href={data.tel}>{children}{showNumber && data.phone}</a></>;
}
export function HospitalImage() { const data = hospitals[useHospital()]; const {t} = useLanguage(); return <img src={data.image} alt={t(data.name)} />; }
export function SainathOnly({children}: {children: ReactNode}) { return useHospital() === "sainath" ? children : null; }

export function DepartmentScope({children}: {children: ReactNode}) { return useHospital() === "saibaba" ? <main id="main-content"><SaibabaServices standalone /></main> : children; }

export function HospitalText({text}: {text: string}) {
 const hospital = useHospital(); const {t} = useLanguage();
 const specific: Record<string,string> = {
  "Blood at government-prescribed rates — free for patients under Government Schemes.": "Contact reception for blood availability, charges and scheme eligibility.",
  "Register for a case paper at the hospital. Downloadable patient application forms are currently unavailable.": "Contact reception for registration and admission requirements.",
  "We regularly run free eye check-up and cataract camps for rural communities, bringing eye care closer to the people who need it.": "Contact reception for confirmed camp dates, registration and availability.",
 };
 return <>{t(hospital === "saibaba" ? specific[text] ?? text : text)}</>;
}
