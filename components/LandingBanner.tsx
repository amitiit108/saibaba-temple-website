"use client";

import { useEffect, useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { hospitals, type Hospital } from "@/lib/hospitals";
import { useLanguage } from "./Language";

const hospitalSlides = {
  sainath: [
    { image: "/images/hospitals/hero-bg.webp", label: "Shri Sainath Hospital campus", width: 1600, height: 1069 },
    { image: hospitals.sainath.image, label: hospitals.sainath.name, width: 1600, height: 1069 },
    { image: "/images/hospitals/sainath-icu.webp", label: "Intensive care facilities at Shri Sainath Hospital", width: 1600, height: 1069 },
  ],
  saibaba: [
    { image: hospitals.saibaba.image, label: hospitals.saibaba.name, width: 1600, height: 1069 },
    { image: "/images/news/news-1.webp", label: "₹49 lakh neurosurgery equipment donated", width: 1600, height: 1068 },
  ],
};

const trustSlides = [
  { image: "/images/sai-baba-hero.jpg", label: "Shree Sai Baba", width: 1000, height: 1028 },
  hospitalSlides.saibaba[0],
  hospitalSlides.sainath[1],
];

export default function LandingBanner({ hospital }: { hospital?: Hospital }) {
  const slides = hospital ? hospitalSlides[hospital] : trustSlides;
  const slideCount = slides.length;
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!playing || hovering) return;
    const timer = window.setInterval(() => {
      setActive(current => (current + 1) % slideCount);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [playing, hovering, slideCount]);

  function move(step: number) {
    setPlaying(false);
    setActive(current => (current + step + slideCount) % slideCount);
  }

  return (
    <section
      className="landing-banner"
      aria-label={t(hospital ? "Hospital campus photos" : "Trust and hospital photos")}
      onFocus={() => setPlaying(false)}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="landing-banner-photo" aria-live={playing ? "off" : "polite"}>
        {slides.map(({ image, label, width, height }, index) => (
          <img key={image} src={image} alt={t(label)} width={width} height={height} hidden={index !== active} />
        ))}
      </div>
      <div className="landing-banner-controls">
        <button type="button" aria-label={t("Previous banner slide")} onClick={() => move(-1)}>
          <LuChevronLeft aria-hidden="true" />
        </button>
        {hospital ? <span aria-hidden="true">{active + 1} / {slideCount}</span> : (
          <span className="landing-banner-progress" aria-hidden="true">
            {slides.map(({ image }, index) => <span key={image} className={index === active ? "is-active" : undefined} />)}
          </span>
        )}
        <button type="button" aria-label={t("Next banner slide")} onClick={() => move(1)}>
          <LuChevronRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
