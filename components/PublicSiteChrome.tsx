"use client";

import { usePathname } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import FloatingActions from "./FloatingActions";
import HospitalAssistant from "./HospitalAssistant";
import StatAnimation from "./StatAnimation";

function useAdminPath() {
  const pathname = usePathname();
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

export function PublicHeader() {
  return useAdminPath() ? null : <Header />;
}

export function PublicFooter() {
  return useAdminPath() ? null : <><Footer /><FloatingActions /><HospitalAssistant /><StatAnimation /></>;
}
