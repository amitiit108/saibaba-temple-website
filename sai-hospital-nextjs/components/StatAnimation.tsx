"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function StatAnimation() {
  const pathname = usePathname();
  useEffect(() => {
    const reels = document.querySelectorAll<HTMLElement>(".reel");
    if (!reels.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("js");
    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js");
      return;
    }
    const observer = new IntersectionObserver(entries => { for (const entry of entries) if (entry.isIntersecting) { entry.target.querySelector(".reel")?.classList.add("is-counting"); observer.unobserve(entry.target); } }, { threshold: .6 });
    reels.forEach(reel => observer.observe(reel.parentElement!));
    return () => { observer.disconnect(); document.documentElement.classList.remove("js"); };
  }, [pathname]);
  return null;
}
