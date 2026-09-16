"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LuBone, LuEar, LuFlaskConical, LuScanLine, LuSmile, LuSyringe } from "react-icons/lu";
import { EyeIcon, FemaleIcon, LeafIcon, StethoscopeIcon } from "@/components/ServiceIcons";

const services = [
  { title: "Medicine", href: "/departments#medicine", copy: "Comprehensive diagnosis, treatment and preventive medical care by experienced physicians.", icon: <StethoscopeIcon /> },
  { title: "Gynaecology & Obstetrics", href: "/departments#gynaecology", copy: "Complete women’s healthcare, pregnancy, maternity and gynaecological services.", icon: <FemaleIcon /> },
  { title: "Orthopaedics", href: "/departments#orthopaedics", copy: "Advanced bone, joint, trauma, spine and rehabilitation care for every age.", icon: <LuBone /> },
  { title: "General Surgery", href: "/departments#general-surgery", copy: "Safe surgical care supported by modern operation theatres and critical care.", icon: <LuSyringe /> },
  { title: "ENT", href: "/departments#ent", copy: "Specialist diagnosis and treatment for ear, nose and throat conditions.", icon: <LuEar /> },
  { title: "Dental", href: "/departments#dental", copy: "Preventive, restorative and surgical dental care for healthy smiles.", icon: <LuSmile /> },
  { title: "Ophthalmology", href: "/departments#ophthalmology", copy: "Advanced eye care, vision testing, cataract surgery, and retinal treatment.", icon: <EyeIcon /> },
  { title: "Ayurvedic", href: "/departments#ayurvedic", copy: "Traditional Ayurvedic therapies focused on natural healing and holistic wellness.", icon: <LeafIcon /> },
  { title: "Laboratory", href: "/departments#laboratory", copy: "Accurate blood and urine investigations for timely diagnosis and treatment.", icon: <LuFlaskConical /> },
  { title: "Radiology", href: "/departments#laboratory", copy: "Modern diagnostic imaging services supporting accurate clinical decisions.", icon: <LuScanLine /> }
];

export default function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [paused, setPaused] = useState(false);

  const goToPosition = (position: number) => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: maxScroll * (position / 3), behavior: "smooth" });
    setActiveDot(position);
  };

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track) return;
      setActiveDot((current) => {
        const next = (current + 1) % 4;
        const maxScroll = track.scrollWidth - track.clientWidth;
        track.scrollTo({ left: maxScroll * (next / 3), behavior: "smooth" });
        return next;
      });
    }, 3000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <>
      <div
        ref={trackRef}
        className="service-grid"
        aria-label="Departments and services carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => window.setTimeout(() => setPaused(false), 1200)}
      >
        {services.map((service) => (
          <Link key={service.title} className="service-card" href={service.href}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.copy}</p>
          </Link>
        ))}
      </div>
      <div className="slider-dots" aria-label={`Carousel position ${activeDot + 1} of 4`}>
        {[0, 1, 2, 3].map((dot) => (
          <button
            key={dot}
            type="button"
            className={activeDot === dot ? "active" : ""}
            aria-label={`Show department group ${dot + 1}`}
            aria-current={activeDot === dot ? "true" : undefined}
            onClick={() => goToPosition(dot)}
          />
        ))}
      </div>
    </>
  );
}
