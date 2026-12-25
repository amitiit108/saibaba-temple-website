export type Hospital = "sainath" | "saibaba";
export const hospitals = {
  sainath: { name: "Shree Sainath Hospital", phone: "02423-258555", tel: "tel:+912423258555", email: "sainath.hospital@sai.org.in", address: "200 Rooms, Near Dwarawati Bhakti Niwas", image: "/images/hospitals/about-campus.webp", maps: "https://www.google.com/maps/search/?api=1&query=Shree+Sainath+Hospital+Shirdi" },
  saibaba: { name: "Shri Saibaba Super Speciality Hospital", phone: "02423-258666", tel: "tel:+912423258666", email: "saibaba.hospital@sai.org.in", address: "Manmad–Ahmednagar Main Road", image: "/images/hospitals/saibaba-hospital.webp", maps: "https://www.google.com/maps/search/?api=1&query=Shri+Saibaba+Super+Speciality+Hospital+Shirdi" },
} as const;
export const saibabaDepartments = ["Anaesthesiology", "Cardiology", "Cardiac Surgery", "Critical Care", "Dentistry", "Emergency", "General Medicine", "Neurosurgery", "General Surgery", "Maxillofacial Surgery", "Neurology", "Pathology", "Nephrology", "Ophthalmology", "Urology", "Physiotherapy", "Radiology", "Orthopaedics & Joint Replacement"];
