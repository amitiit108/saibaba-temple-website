"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Doctor {
  name: string;
  specialty: string;
  image: string;
}

interface Department {
  id: string;
  navTitle: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  treatments: string[];
  doctors: Doctor[];
}

const departments: Department[] = [
  {
    id: "medicine",
    navTitle: "Medicine",
    title: "Medicine Department",
    description:
      "Our Medicine Department specializes in the diagnosis, treatment, management, and prevention of a wide range of adult health conditions and diseases. Our experienced medical team provides comprehensive care for conditions affecting the heart, lungs, digestive system, kidneys, and other vital organs. We focus on accurate diagnosis, personalized treatment plans, preventive healthcare, and ongoing management to help patients maintain better health and quality of life.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Medicine Department advanced clinical setup and equipment",
    treatments: ["Internal Medicine", "Chronic Disease Care", "Cardio-Diabetic Care", "Preventive Health"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Internal Medicine",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Consultant Physician & Diabetology",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "orthopaedics",
    navTitle: "Orthopaedics",
    title: "Orthopaedics Department",
    description:
      "Our Orthopaedics department specializes in the diagnosis, treatment, rehabilitation, and prevention of injuries and diseases of your body's musculoskeletal system. This complex system includes your bones, joints, ligaments, tendons, muscles, and nerves that allow you to move, work, and be active. We offer advanced minimally invasive procedures and comprehensive rehabilitation programs.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Equipped orthopaedic operating theatre",
    treatments: ["Joint Replacement", "Sports Medicine", "Spine Surgery", "Trauma Care"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Joint Replacement",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Sports Medicine",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "gynaecology",
    navTitle: "Gynaecology",
    title: "Gynaecology Department",
    description:
      "Our Gynaecology Department specializes in the comprehensive care of women's health at every stage of life. We provide expert diagnosis, treatment, and preventive care for a wide range of gynaecological conditions, including menstrual disorders, reproductive health concerns, pregnancy-related care, hormonal issues, and menopause. Our experienced team offers personalized treatment, advanced medical procedures, and compassionate care to support the health and well-being of every woman.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Gynaecology Department surgical and patient care setup",
    treatments: ["Maternity & Fetal Care", "Laparoscopic Gynaecology", "Infertility Management", "Women's Wellness"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in High-Risk Obstetrics",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Laparoscopic Gynaecology",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "general-surgery",
    navTitle: "General Surgery",
    title: "General Surgery Department",
    description:
      "Our General Surgery Department provides comprehensive surgical care for a wide spectrum of acute, elective, and emergency surgical conditions. Equipped with state-of-the-art modular operating theatres and advanced laparoscopic technology, our skilled surgical team performs minimally invasive procedures, abdominal and gastrointestinal surgeries, hernia repairs, and trauma care with maximum clinical safety and faster recovery.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Modern General Surgery operating theatre",
    treatments: ["Laparoscopic Surgery", "Trauma & Emergency Care", "Hernia & Appendectomy", "Gastrointestinal Surgery"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Laparoscopic & GI Surgery",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Trauma & Emergency Care",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "ent",
    navTitle: "ENT",
    title: "ENT Department",
    description:
      "Our ENT (Otorhinolaryngology) Department is dedicated to the diagnosis, medical management, and surgical treatment of disorders affecting the ear, nose, throat, head, and neck. From hearing assessments and endoscopic sinus surgeries to micro-laryngeal procedures and tonsillectomies, our specialists utilize state-of-the-art diagnostic technology to deliver compassionate, effective care for patients of all ages.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "ENT diagnostic and procedural surgical room",
    treatments: ["Endoscopic Sinus Surgery", "Hearing Assessment", "Micro-Ear Surgery", "Throat & Voice Care"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Head & Neck Microsurgery",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Endoscopic Sinus Care",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "dental",
    navTitle: "Dental",
    title: "Dental Department",
    description:
      "Our Dental Department delivers full-spectrum oral healthcare, preventive dentistry, and advanced restorative treatments. Using modern dental operatories, digital radiography, and sterile sterilization protocols, our dental surgeons handle everything from painless root canals and tooth extractions to cosmetic restorations, periodontics, and emergency dental trauma in a gentle, reassuring environment.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Dental care suite and modern operatory equipment",
    treatments: ["Root Canal Therapy", "Oral & Maxillofacial Care", "Cosmetic Dentistry", "Periodontal Care"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Oral & Maxillofacial Surgery",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Advanced Endodontics",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "ophthalmology",
    navTitle: "Ophthalmology",
    title: "Ophthalmology Department",
    description:
      "Our Ophthalmology Department provides comprehensive eye care, vision diagnostics, and advanced micro-surgical treatments. Specializing in sutureless cataract surgery (phacoemulsification), glaucoma evaluation, diabetic retinopathy management, pediatric eye disorders, and refractive corrections, our dedicated ophthalmologists are committed to preserving and enhancing vision for every patient.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Ophthalmology diagnostics and eye micro-surgery theatre",
    treatments: ["Phaco Cataract Surgery", "Glaucoma Management", "Retina Evaluation", "Refractive Vision Care"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Cataract & Refractive Surgery",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Glaucoma & Retina Care",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "ayurvedic",
    navTitle: "Ayurvedic",
    title: "Ayurvedic Department",
    description:
      "Our Ayurvedic Department integrates time-honored Ayurvedic principles with modern clinical care to promote holistic healing and well-being. Offering personalized consultations, authentic Panchakarma therapies, herbal medicine management, lifestyle advice, and natural treatment regimens, our qualified practitioners provide therapeutic relief for chronic joint conditions, lifestyle disorders, and digestive ailments.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Ayurvedic wellness and therapeutic treatment center",
    treatments: ["Panchakarma Therapies", "Chronic Pain Relief", "Holistic Wellness", "Herbal Formulations"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Panchakarma & Chronic Disorders",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Ayurvedic Medicine & Kayachikitsa",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  },
  {
    id: "laboratory",
    navTitle: "Laboratory",
    title: "Laboratory Department",
    description:
      "Our Laboratory Department operates 24/7, delivering accurate, reliable, and timely diagnostic investigations across clinical biochemistry, hematology, clinical pathology, microbiology, and serology. Equipped with fully automated high-throughput analyzers, barcode-assisted sample tracking, and stringent quality assurance protocols, our diagnostic team supports prompt and effective clinical decision-making.",
    image: "/images/orthopaedics-theatre-hd.webp",
    imageAlt: "Fully automated medical laboratory and diagnostic testing center",
    treatments: ["Clinical Biochemistry", "Hematology & Pathology", "Microbiology & Serology", "24/7 Emergency Lab"],
    doctors: [
      {
        name: "Dr. John Smith",
        specialty: "Specialist in Clinical Pathology & Hematology",
        image: "/images/doctor-john-smith-hd.png"
      },
      {
        name: "Dr. Sarah Johnson",
        specialty: "Specialist in Biochemistry & Quality Assurance",
        image: "/images/doctor-sarah-johnson-hd.png"
      }
    ]
  }
];

export default function DepartmentsClient() {
  const [activeId, setActiveId] = useState("medicine");
  const navRef = useRef<HTMLElement>(null);
  const activeLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    // Check if initial URL hash corresponds to a department
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (hash) {
      const match = departments.find(
        (dept) => dept.id === hash || dept.id.replace("-", "") === hash.replace("-", "")
      );
      if (match) {
        setActiveId(match.id);
      }
    }

    const onHashChange = () => {
      const currentHash = window.location.hash.replace("#", "").toLowerCase();
      const match = departments.find(
        (dept) => dept.id === currentHash || dept.id.replace("-", "") === currentHash.replace("-", "")
      );
      if (match) {
        setActiveId(match.id);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Ensure active tab chip is scrolled into view on mobile
  useEffect(() => {
    if (activeLinkRef.current && window.innerWidth <= 920) {
      activeLinkRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  }, [activeId]);

  const currentDept = departments.find((dept) => dept.id === activeId) ?? departments[0];

  const handleSelect = (deptId: string) => {
    setActiveId(deptId);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${deptId}`);
    }
  };

  return (
    <section className="departments-content">
      <div className="departments-shell">
        {/* Mobile Quick Dropdown Selector */}
        <aside ref={navRef} className="department-nav" aria-label="Hospital departments">
          {departments.map((department) => {
            const isActive = department.id === currentDept.id;
            return (
              <a
                key={department.id}
                ref={isActive ? activeLinkRef : null}
                className={isActive ? "active" : ""}
                href={`#${department.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(department.id);
                }}
                role="button"
                tabIndex={0}
                aria-current={isActive ? "true" : undefined}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(department.id);
                  }
                }}
              >
                <span>{department.navTitle}</span>
                {isActive ? (
                  <span className="department-nav-arrow" aria-hidden="true">
                    ›
                  </span>
                ) : null}
              </a>
            );
          })}
        </aside>

        <div className="department-main" key={currentDept.id}>
          <article id={currentDept.id} className="department-card">
            <h2>{currentDept.title}</h2>
            <p>{currentDept.description}</p>
            <div className="department-image">
              <Image
                src={currentDept.image}
                alt={currentDept.imageAlt}
                width={1672}
                height={941}
                priority
              />
            </div>
            <div className="treatment-tags" aria-label={`${currentDept.navTitle} services`}>
              {currentDept.treatments.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>

          <section className="specialists-section" aria-labelledby="specialists-title">
            <h2 id="specialists-title">
              <span aria-hidden="true">★</span> Meet Our Specialist Doctors
            </h2>
            <div className="specialists-grid">
              {currentDept.doctors.map((doctor) => (
                <article className="doctor-card" key={doctor.name}>
                  <Image src={doctor.image} alt={doctor.name} width={160} height={160} />
                  <div>
                    <h3>{doctor.name}</h3>
                    <p>{doctor.specialty}</p>
                    <Link href="/contact">View Profile</Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
