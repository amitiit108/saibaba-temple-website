import { hindiContent } from "./i18n-hi-content";
import { sharedTranslations } from "./i18n-shared";
export const hindi: Record<string, string> = {
  "Shree Sainath Hospital": "श्री साईनाथ अस्पताल",
  "Shree Sainath Hospital home": "श्री साईनाथ अस्पताल का मुख्यपृष्ठ",
  "Shree Saibaba Sansthan Trust": "श्री साईबाबा संस्थान न्यास",
  "Home": "मुख्यपृष्ठ", "About us": "हमारे बारे में", "Departments": "विभाग", "Others": "अन्य",
  "Patient Info": "रोगी जानकारी", "Contact": "संपर्क", "Donate": "दान करें", "Tele-medicine": "टेलीमेडिसिन",
  "Open navigation": "मेनू खोलें", "Close navigation": "मेनू बंद करें", "Choose language": "भाषा चुनें",
  "Primary navigation": "मुख्य नेविगेशन", "All resources": "सभी संसाधन", "News & Events": "समाचार और कार्यक्रम",
  "Facilities": "सुविधाएँ", "Blood Centre": "रक्त केंद्र", "Government Schemes": "सरकारी योजनाएँ",
  "Appointments & Admission": "परामर्श और भर्ती", "OPD & IPD Information": "ओपीडी और आईपीडी जानकारी",
  "PMJAY & Patient Support": "पीएमजेएवाई और रोगी सहायता", "Emergency Contacts": "आपातकालीन संपर्क",
  "Tele-medicine enquiry": "टेलीमेडिसिन की जानकारी", "Our Hospitals": "हमारे अस्पताल",
  "Shri Saibaba Super Speciality Hospital": "श्री साईबाबा सुपर स्पेशलिटी अस्पताल",
  "Shri Sainath Hospital": "श्री साईनाथ अस्पताल", "Explore hospital services": "अस्पताल की सेवाएँ देखें",
  "Our Shared Purpose": "हमारा साझा उद्देश्य", "Aim": "उद्देश्य", "Motto": "आदर्श वाक्य",
  "Trust & Medical Leadership": "न्यास और चिकित्सा नेतृत्व", "Chief Executive Officer": "मुख्य कार्यकारी अधिकारी",
  "In-charge Medical Director": "प्रभारी चिकित्सा निदेशक", "Emergency Contact Numbers": "आपातकालीन संपर्क नंबर",
  "Quick Links": "महत्वपूर्ण लिंक", "Resources": "संसाधन", "Contact Us": "संपर्क करें",
  "Patient Information": "रोगी जानकारी", "Make a Donation": "दान करें", "Skip to content": "मुख्य सामग्री पर जाएँ",
  "Free & Affordable Care for Every Family": "हर परिवार के लिए निःशुल्क और किफायती चिकित्सा",
  "Contact us for appointment": "परामर्श के लिए संपर्क करें", "Learn about PMJAY": "पीएमजेएवाई के बारे में जानें",
  "Serving patients is serving God.": "रोगियों की सेवा ही ईश्वर की सेवा है।",
};
Object.assign(hindi, hindiContent, Object.fromEntries(sharedTranslations.map(([source, hi]) => [source, hi])));
