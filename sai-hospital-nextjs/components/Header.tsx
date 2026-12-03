"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LuMenu, LuX, LuArrowLeft } from "react-icons/lu";
import { LanguageSwitch, useLanguage } from "@/components/Language";
import { useHospital } from "./HospitalContext";
const menus = {
  Others: [{ href: "/resources", label: "All resources" }, { href: "/camps", label: "News & Events" }, { href: "/about#facilities", label: "Facilities" }, { href: "/blood-centre", label: "Blood Centre" }, { href: "/hospital#pmjay", label: "Government Schemes" }],
  "Patient Info": [{ href: "/patient-information#registration", label: "Patient registration" }, { href: "/patient-information", label: "Appointments & Admission" }, { href: "/patient-information", label: "OPD & IPD Information" }, { href: "/hospital#pmjay", label: "PMJAY & Patient Support" }, { href: "#footer-emergency-title", label: "Emergency Contacts" }],
};
export default function Header() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const hospital = useHospital();
  const selectedHref = (href: string) => href.startsWith("/") && href !== "/" && !href.includes("hospital=") ? href.split("#")[0] + `?hospital=${hospital}` + (href.includes("#") ? "#" + href.split("#")[1] : "") : href;
  const hospitalName = hospital === "saibaba" ? "Shri Saibaba Super Speciality Hospital" : "Shree Sainath Hospital";
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) { setOpen(null); setMobile(false); } };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  useEffect(() => { document.body.classList.toggle("menu-open", mobile); return () => document.body.classList.remove("menu-open"); }, [mobile]);
  const close = () => { setOpen(null); setMobile(false); };
  if (pathname === "/") return <header className="site-header trust-header"><Link className="brand" href="/"><img src="/assets/trust-logo.webp" alt={t("Shree Saibaba Sansthan Trust")} width="40" height="40" /><span>{t("Shree Saibaba Sansthan Trust, Shirdi")}</span></Link><LanguageSwitch /></header>;
  return <><header ref={header} className="site-header" onKeyDown={event => { if (event.key === "Escape") { header.current?.querySelector<HTMLButtonElement>(mobile ? ".menu-toggle" : "[aria-expanded=true]")?.focus(); close(); } }}>
    <Link className="brand" href={`/hospital?hospital=${hospital}`} onClick={close} aria-label={t(hospitalName)}><img src="/assets/trust-logo.webp" alt={t("Shree Saibaba Sansthan Trust")} width="40" height="40" /><span>{t(hospitalName)}</span></Link>
    <nav id="primary-navigation" className={mobile ? "main-nav mobile-open" : "main-nav"} aria-label={t("Primary navigation")}>
      {[{ href: `/hospital?hospital=${hospital}`, label: "Home" }, { href: "/about", label: "About us" }, { href: "/departments", label: "Departments" }].map(item => <Link key={item.href} className="nav-link" href={selectedHref(item.href)} aria-current={pathname === item.href.split("?")[0] || (item.href === "/departments" && pathname.startsWith("/departments/")) ? "page" : undefined} onClick={close}>{t(item.label)}</Link>)}
      {Object.entries(menus).map(([label, items]) => <div className="nav-menu" key={label}>
        <button className="nav-link nav-dropdown" type="button" aria-expanded={open === label} aria-controls={open === label ? `menu-${label.replaceAll(" ", "-")}` : undefined} onClick={() => setOpen(current => current === label ? null : label)}>{t(label)}<span className="caret"><img src="/assets/caret-down.svg" alt="" width="24" height="24" /></span></button>
        {open === label && <ul className="nav-menu-panel" id={`menu-${label.replaceAll(" ", "-")}`}>{items.map(item => <li key={item.label}><Link href={selectedHref(item.href)} onClick={close}>{t(item.label)}</Link></li>)}</ul>}
      </div>)}
      <Link className="nav-link" href={selectedHref("/contact")} aria-current={pathname === "/contact" ? "page" : undefined} onClick={close}>{t("Contact")}</Link>
      <div className="mobile-actions"><Link className="btn btn-outline btn-sm" href={selectedHref("/tele-medicine")} onClick={close}>{t("Tele-medicine enquiry")}</Link><Link className="btn btn-primary btn-sm" href={selectedHref("/donation")} onClick={close}>{t("Donate")}</Link></div>
    </nav>
    <div className="header-actions"><Link className="btn btn-outline btn-sm" href={selectedHref("/tele-medicine")}><span className="btn-icon"><img src="/assets/phone-call.svg" alt="" width="24" height="24" /></span>{t("Tele-medicine")}</Link><Link className="btn btn-primary btn-sm" href={selectedHref("/donation")}><span className="btn-icon"><img src="/assets/coins.svg" alt="" width="18" height="18" /></span>{t("Donate")}</Link></div>
    <LanguageSwitch />
    <button className="menu-toggle" aria-label={t(mobile ? "Close navigation" : "Open navigation")} aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => { setMobile(!mobile); setOpen(null); }}>{mobile ? <LuX /> : <LuMenu />}</button>
  </header><div className="hospital-return-bar"><Link href="/" className="hospital-return-button" onClick={close}><LuArrowLeft aria-hidden="true" />{t("Our Hospitals")}</Link></div></>;
}
