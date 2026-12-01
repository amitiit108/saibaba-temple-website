// Information pages use supplied hospital copy, not invented procedures or schedules.
export const information = {
  "patient-information": {
    title: "Patient information", eyebrow: "Patient support",
    intro: "Contact reception to confirm OPD timings, doctor availability, admission requirements and PMJAY eligibility before your visit.",
    cards: [
      { title: "Registration & patient forms", text: "Register for a case paper at the hospital. Downloadable patient application forms are currently unavailable.", label: "Registration guidance", href: "/patient-information#registration", icon: "icon-hospital.svg" },
      { title: "Appointments & Admission", text: "For appointments, department enquiries and emergency assistance.", label: "Call reception", href: "tel:+912423258555", icon: "phone-call.svg" },
      { title: "Departments & Services", text: "Medical, surgical, diagnostic and community health services available at the hospital.", label: "Explore other departments", href: "/departments", icon: "dept-icon-stethoscope.svg" },
      { title: "Government Schemes", text: "Cashless treatment for eligible patients under Pradhan Mantri Jan Arogya Yojana.", label: "Learn about PMJAY", href: "/hospital#pmjay", icon: "about-icon-hand-heart.svg" },
    ],
  },
  "blood-centre": {
    title: "Blood Centre", eyebrow: "Patient support",
    intro: "Blood at government-prescribed rates — free for patients under Government Schemes.",
    cards: [
      { title: "Blood bank", text: "Contact reception for blood availability and requirements.", label: "Call reception", href: "tel:+912423258555", icon: "about-icon-droplet.svg" },
      { title: "Laboratory", text: "Accurate, timely diagnostic tests that support every department of the hospital.", label: "View the department", href: "/departments/laboratory", icon: "dept-icon-flask.svg" },
      { title: "Patient information", text: "Contact reception to confirm OPD timings, doctor availability, admission requirements and PMJAY eligibility before your visit.", label: "Patient Information", href: "/patient-information", icon: "icon-hospital.svg" },
    ],
  },
  donation: {
    title: "Support compassionate care", eyebrow: "Make a Donation",
    intro: "For donations, contact the hospital for the official Shree Saibaba Sansthan Trust donation process. No payment is collected on this website.",
    cards: [
      { title: "Email us", text: "For non-urgent enquiries. Please avoid sending confidential medical records by email.", label: "Enquire about donations", href: "mailto:sainath.hospital@sai.org.in?subject=Donation%20enquiry", icon: "about-icon-hand-heart.svg" },
      { title: "Call reception", text: "For appointments, department enquiries and emergency assistance.", label: "Call the hospital →", href: "tel:+912423258555", icon: "phone-call.svg" },
      { title: "About the Hospital", text: "Shree Sainath Hospital is managed by the Shree Saibaba Sansthan Trust, Shirdi.", label: "About us", href: "/about", icon: "icon-hospital.svg" },
    ],
  },
  "tele-medicine": {
    title: "Tele-medicine", eyebrow: "Patient support",
    intro: "Contact reception to confirm remote consultation availability and arrangements. This website does not provide video consultations.",
    cards: [
      { title: "Tele-medicine enquiry", text: "For appointments, department enquiries and emergency assistance.", label: "Call reception", href: "tel:+912423258555", icon: "phone-call.svg" },
      { title: "Departments & Services", text: "Medical, surgical, diagnostic and community health services available at the hospital.", label: "View all departments", href: "/departments", icon: "dept-icon-stethoscope.svg" },
      { title: "Emergency Contacts", text: "24×7 direct hospital reception lines for immediate care", label: "Emergency Contacts", href: "#footer-emergency-title", icon: "icon-hospital.svg" },
    ],
  },
  resources: {
    title: "Resources", eyebrow: "Hospital information",
    intro: "Hospital information, patient support and community outreach in one place.",
    cards: [
      { title: "News & Events", text: "Contact reception for confirmed camp dates, registration and availability.", label: "View health camps", href: "/camps", icon: "about-icon-activity.svg" },
      { title: "Blood Centre", text: "Blood at government-prescribed rates — free for patients under Government Schemes.", label: "Blood Centre", href: "/blood-centre", icon: "about-icon-droplet.svg" },
      { title: "Patient Information", text: "Contact reception to confirm OPD timings, doctor availability, admission requirements and PMJAY eligibility before your visit.", label: "Patient Information", href: "/patient-information", icon: "icon-hospital.svg" },
      { title: "Make a Donation", text: "For donations, contact the hospital for the official Shree Saibaba Sansthan Trust donation process. No payment is collected on this website.", label: "Enquire about donations", href: "/donation", icon: "about-icon-hand-heart.svg" },
      { title: "Tele-medicine", text: "Contact reception to confirm remote consultation availability and arrangements. This website does not provide video consultations.", label: "Tele-medicine enquiry", href: "/tele-medicine", icon: "phone-call.svg" },
      { title: "Facilities", text: "Medical, surgical, diagnostic and community health services available at the hospital.", label: "Facilities", href: "/about#facilities", icon: "about-icon-bed-double.svg" },
    ],
  },
  camps: {
    title: "Health camps", eyebrow: "Community Outreach",
    intro: "Contact reception for confirmed camp dates, registration and availability.",
    cards: [
      { title: "Free Eye Check-up & Cataract Surgery Camp", text: "We regularly run free eye check-up and cataract camps for rural communities, bringing eye care closer to the people who need it.", label: "Call reception", href: "tel:+912423258555", icon: "dept-icon-eye.svg" },
      { title: "Ophthalmology", text: "Eye examinations, vision care and cataract surgery to protect your sight.", label: "View the department", href: "/departments/ophthalmology", icon: "dept-icon-eye.svg" },
      { title: "Past Achievement & Impact", text: "Reflecting our ongoing humanitarian commitment — delivering accessible care to thousands of rural families.", label: "View hospital impact", href: "/camps#camp-gallery", icon: "about-icon-hand-heart.svg" },
    ],
  },
};
export type InformationSlug = keyof typeof information;
