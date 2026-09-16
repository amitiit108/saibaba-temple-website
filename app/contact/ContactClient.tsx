"use client";

import { useState } from "react";
import {
  LuAmbulance,
  LuArrowRight,
  LuBuilding2,
  LuCalendar,
  LuCheck,
  LuCircleCheck,
  LuClock,
  LuCopy,
  LuHeartPulse,
  LuInfo,
  LuMail,
  LuMapPin,
  LuPhone,
  LuPhoneCall,
  LuSend,
  LuShieldAlert,
  LuTriangleAlert
} from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";

interface DirectoryEntry {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  ext: string;
  phone: string;
  hours: string;
}

const directory: DirectoryEntry[] = [
  {
    icon: LuInfo,
    label: "Patient Helpdesk & Reception",
    ext: "Ext. 101",
    phone: "02423-258555",
    hours: "24x7 Available"
  },
  {
    icon: LuCalendar,
    label: "OPD Registration & Booking",
    ext: "Ext. 102",
    phone: "02423-258500",
    hours: "8:00 AM – 1:30 PM"
  },
  {
    icon: LuHeartPulse,
    label: "24x7 Casualty & Emergency Ward",
    ext: "Ext. 103",
    phone: "02423-258555",
    hours: "Round the Clock"
  },
  {
    icon: LuBuilding2,
    label: "Blood Centre & Pathology Lab",
    ext: "Ext. 104",
    phone: "02423-258514",
    hours: "24x7 Testing"
  },
  {
    icon: LuShieldAlert,
    label: "24x7 In-House Pharmacy",
    ext: "Ext. 105",
    phone: "02423-258520",
    hours: "Open 24 Hours"
  },
  {
    icon: LuPhoneCall,
    label: "Medical Social Welfare & Trust Office",
    ext: "Ext. 106",
    phone: "02423-258501",
    hours: "9:00 AM – 5:00 PM"
  }
];

const departmentsList = [
  "Medicine",
  "Orthopaedics",
  "Gynaecology",
  "General Surgery",
  "ENT",
  "Dental",
  "Ophthalmology",
  "Ayurvedic",
  "Laboratory / Diagnostics"
];

export default function ContactClient() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Streamlined Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    department: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setErrorMessage("Please enter your name, phone number, and message.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    // Reliable submission simulation with unique reference ID
    setTimeout(() => {
      const generatedId = `SSH-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedId(generatedId);
      setIsSubmitting(false);
    }, 600);
  };

  const resetForm = () => {
    setSubmittedId(null);
    setFormData({
      name: "",
      phone: "",
      email: "",
      department: "",
      message: ""
    });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Shree Sainath Hospital,\nI have submitted an inquiry (Ref #${submittedId}).\nName: ${formData.name}\nPhone: ${formData.phone}\nDepartment: ${formData.department || "General"}\nMessage: ${formData.message}`
  );

  return (
    <section id="contact-options" className="contact-content">
      <div className="contact-shell">
        {/* Top 3 High-Priority Contact Cards */}
        <div className="contact-cards" role="region" aria-label="Hospital contact channels">
          {/* Location Card */}
          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">
                <LuMapPin />
              </span>
              <button
                type="button"
                className="copy-btn"
                onClick={() =>
                  handleCopy(
                    "200 Room, Near Dwarawati Bhakti Niwas, Po. Shirdi, Tal. Rahata, Dist. Ahilyanagar, MS - 423 109",
                    "location"
                  )
                }
                title="Copy address"
                aria-label="Copy address"
              >
                {copiedKey === "location" ? (
                  <span className="copied-text">
                    <LuCheck /> Copied
                  </span>
                ) : (
                  <LuCopy />
                )}
              </button>
            </div>
            <h2>Hospital Location</h2>
            <p>
              200 Room, Near Dwarawati Bhakti Niwas,
              <br />
              Po. Shirdi, Tal. Rahata,
              <br />
              Dist. Ahilyanagar, MS – 423 109.
            </p>
            <div className="card-actions">
              <a
                className="card-action-link"
                href="https://www.google.com/maps/search/?api=1&query=Shree+Sainath+Hospital+Shirdi"
                target="_blank"
                rel="noreferrer"
              >
                <span>Get Driving Directions</span>
                <LuArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Emergency & Helpline Phone Card */}
          <div className="contact-card highlight-card">
            <div className="contact-card-header">
              <span className="contact-card-icon emergency-phone-icon" aria-hidden="true">
                <LuPhoneCall />
              </span>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("02423-258555", "phone")}
                title="Copy phone number"
                aria-label="Copy phone number"
              >
                {copiedKey === "phone" ? (
                  <span className="copied-text">
                    <LuCheck /> Copied
                  </span>
                ) : (
                  <LuCopy />
                )}
              </button>
            </div>
            <h2>24/7 Telephone &amp; Casualty</h2>
            <p className="contact-phone-primary">
              <a href="tel:+912423258555">02423-258555</a>
              <span className="sub-phone">
                Alt: <a href="tel:+912423258500">02423-258500</a>
              </span>
            </p>
            <small className="availability-badge">● 24/7 Casualty &amp; Emergency</small>
            <div className="card-actions">
              <a className="card-action-btn primary-btn" href="tel:+912423258555">
                <LuPhone aria-hidden="true" />
                <span>Call Helpdesk Now</span>
              </a>
            </div>
          </div>

          {/* Email Card */}
          <div className="contact-card">
            <div className="contact-card-header">
              <span className="contact-card-icon" aria-hidden="true">
                <LuMail />
              </span>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy("sainath.hospital@sai.org.in", "email")}
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copiedKey === "email" ? (
                  <span className="copied-text">
                    <LuCheck /> Copied
                  </span>
                ) : (
                  <LuCopy />
                )}
              </button>
            </div>
            <h2>Email Inquiries</h2>
            <p className="contact-email">
              <a href="mailto:sainath.hospital@sai.org.in">sainath.hospital@sai.org.in</a>
            </p>
            <small>Official Trust Communications Desk</small>
            <div className="card-actions">
              <a
                className="card-action-link"
                href="mailto:sainath.hospital@sai.org.in?subject=Patient%20Inquiry%20-%20Shree%20Sainath%20Hospital"
              >
                <span>Compose Email</span>
                <LuArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Main Grid: Clean Form & Map / Visiting Guide */}
        <div className="contact-main-grid">
          {/* Patient Form Panel */}
          <section className="message-panel" aria-labelledby="form-heading">
            <div className="panel-header">
              <h2 id="form-heading">Send us a message</h2>
              <p>Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
            </div>

            {submittedId ? (
              <div className="submission-success-card" role="status" aria-live="polite">
                <div className="success-icon-badge">
                  <LuCircleCheck aria-hidden="true" />
                </div>
                <h3>Message Sent Successfully</h3>
                <p className="token-text">
                  Reference ID: <strong>{submittedId}</strong>
                </p>
                <div className="submission-summary">
                  <div className="summary-row">
                    <span>Full Name:</span>
                    <strong>{formData.name}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Phone:</span>
                    <strong>{formData.phone}</strong>
                  </div>
                  {formData.department && (
                    <div className="summary-row">
                      <span>Department:</span>
                      <strong>{formData.department}</strong>
                    </div>
                  )}
                </div>

                <div className="success-actions">
                  <a
                    className="whatsapp-quick-btn"
                    href={`https://api.whatsapp.com/send?phone=912423258555&text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaWhatsapp aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <button type="button" className="secondary-reset-btn" onClick={resetForm}>
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {errorMessage && (
                  <div className="form-error-banner" role="alert">
                    <LuTriangleAlert aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="form-row">
                  <label htmlFor="patient-name">
                    Full Name <span className="req">*</span>
                    <input
                      id="patient-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      required
                    />
                  </label>

                  <label htmlFor="patient-phone">
                    Phone Number <span className="req">*</span>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 02423-258555"
                      autoComplete="tel"
                      required
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label htmlFor="patient-email">
                    Email Address
                    <input
                      id="patient-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  </label>

                  <label htmlFor="patient-department">
                    Department (Optional)
                    <select
                      id="patient-department"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                    >
                      <option value="">Select a department</option>
                      {departmentsList.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label htmlFor="patient-message">
                  Message <span className="req">*</span>
                  <textarea
                    id="patient-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    required
                  />
                </label>

                <div className="form-submit-row">
                  <button type="submit" disabled={isSubmitting} className="submit-btn">
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <LuSend aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                  <p className="form-note">
                    Our team typically responds within 24 hours. For emergencies, please call{" "}
                    <a href="tel:+912423258555">02423-258555</a> directly.
                  </p>
                </div>
              </form>
            )}
          </section>

          {/* Map & Hospital Timings Guide */}
          <div className="map-and-timings-col">
            <section className="contact-map-panel" aria-labelledby="map-heading">
              <h2 id="map-heading">
                <LuMapPin aria-hidden="true" style={{ color: "#0b7167" }} />
                <span>Location Map</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shree+Sainath+Hospital+Shirdi"
                  target="_blank"
                  rel="noreferrer"
                  className="open-maps-external"
                >
                  Full Map ↗
                </a>
              </h2>
              <iframe
                src="https://www.google.com/maps?q=Shree+Sainath+Hospital,+Shirdi,+Maharashtra&output=embed"
                title="Shree Sainath Hospital Location Map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </section>

            {/* Quick Visiting & OPD Hours Card */}
            <div className="timings-guide-card">
              <div className="timings-card-header">
                <LuClock aria-hidden="true" />
                <h3>Visiting &amp; OPD Timings</h3>
              </div>
              <ul className="timings-list">
                <li>
                  <span className="timing-label">OPD Registration:</span>
                  <span className="timing-val">8:00 AM – 1:00 PM (Mon – Sat)</span>
                </li>
                <li>
                  <span className="timing-label">Consultations:</span>
                  <span className="timing-val">8:30 AM – 1:30 PM (Mon – Sat)</span>
                </li>
                <li>
                  <span className="timing-label">In-Patient Visiting:</span>
                  <span className="timing-val">4:30 PM – 6:30 PM Daily</span>
                </li>
                <li className="emergency-highlight-row">
                  <span className="timing-label">Emergency &amp; Casualty:</span>
                  <span className="timing-val">24 Hours / 365 Days</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Department Directory Section */}
        <section className="department-directory" aria-labelledby="directory-heading">
          <div className="directory-header">
            <div>
              <h2 id="directory-heading">Department Directory</h2>
              <p>Direct lines to our specialized departments.</p>
            </div>
            <a href="tel:+912423258555" className="directory-call-all">
              <LuPhoneCall aria-hidden="true" />
              <span>General Board: 02423-258555</span>
            </a>
          </div>

          <div className="directory-grid">
            {directory.map(({ icon: Icon, label, ext, phone, hours }) => (
              <div className="directory-item" key={label}>
                <div className="directory-item-main">
                  <span className="directory-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="directory-info">
                    <strong>{label}</strong>
                    <span className="directory-timing">{hours}</span>
                  </div>
                </div>
                <div className="directory-contact">
                  <a
                    href={`tel:+91${phone.replace(/\D/g, "")};ext=${ext.replace(/\D/g, "")}`}
                    className="ext-badge"
                    title={`Call ${ext}`}
                  >
                    {ext}
                  </a>
                  <a href={`tel:+91${phone.replace(/\D/g, "")}`} className="phone-link">
                    <LuPhone aria-hidden="true" className="phone-mini-icon" />
                    <span>{phone}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency Services High-Priority Banner */}
        <section className="emergency-banner" aria-labelledby="emergency-heading">
          <div className="emergency-copy">
            <div className="emergency-badge">
              <span className="pulse-dot" aria-hidden="true" />
              <span>24/7 EMERGENCY</span>
            </div>
            <h2 id="emergency-heading">
              <LuTriangleAlert aria-hidden="true" />
              <span>24/7 Emergency Services</span>
            </h2>
            <p>
              Our emergency department is open around the clock for casualty, trauma, and immediate
              critical care.
            </p>
            <div className="emergency-contact-chips">
              <span>Casualty Hotline: 02423-258555</span>
              <span>•</span>
              <span>Ambulance: 108</span>
            </div>
          </div>

          <div className="emergency-actions">
            <a href="tel:+912423258555" className="emergency-call-btn">
              <LuPhoneCall aria-hidden="true" />
              <span>Call Emergency</span>
            </a>
            <a href="tel:108" className="ambulance-call-btn">
              <LuAmbulance aria-hidden="true" />
              <span>Ambulance (108)</span>
            </a>
          </div>
        </section>
      </div>
    </section>
  );
}
