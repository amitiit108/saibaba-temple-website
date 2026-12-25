"use client";
import { useState, type FormEvent } from "react";
import { LocalizedContent } from "./Language";
export default function DonationOptions({ enabled }: { enabled: boolean }) {
  const [showForm, setShowForm] = useState(false);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !enabled) return;
    const form = event.currentTarget;
    setPending(true); setMessage("");
    try {
      const response = await fetch("/api/donations", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!response.ok) throw new Error();
      setMessage("Your donation-in-kind enquiry has been submitted to SSST. Please await confirmation before arranging delivery.");
      form.reset();
    } catch { setMessage("Your enquiry could not be sent. Please try again later or contact the Trust through its official donation page. Your details remain in this form."); }
    finally { setPending(false); }
  }
  return <LocalizedContent><section className="contact-section" aria-label="Donation options">
    <div className="hospital-choice-grid">
      <article className="contact-card"><h2>Donation in kind</h2><p>Offer goods or materials to support the Trust. Submit your proposal for review before sending any items.</p><button className="btn btn-primary btn-lg" aria-expanded={showForm} aria-controls="in-kind-form" onClick={() => setShowForm(!showForm)}>Donate in kind</button></article>
      <article className="contact-card"><h2>Donate online</h2><p>Continue to the official SSST donation page for the available funds, payment options and instructions. No payment is collected here.</p><a className="btn btn-outline btn-lg" href="https://sai.org.in/en/content/donation" target="_blank" rel="noopener noreferrer">Continue to sai.org.in ↗</a></article>
    </div>
    {showForm && <form id="in-kind-form" className="donation-form contact-information" onSubmit={submit}>
      <h2>Donation-in-kind enquiry</h2>
      <p>Required fields are marked *. Your name, address, phone number and donation proposal will be emailed to SSST. Do not include medical records, payment details or identity documents.</p>
      <label>Full name *<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Address *<textarea name="address" autoComplete="street-address" required maxLength={1000} rows={3} /></label>
      <label>Phone number *<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() -]{7,25}" maxLength={25} /></label>
      <label>Type of donation *<select name="type" required defaultValue=""><option value="" disabled>Select donation type</option>{["General Donation Fund", "Building Fund", "Medical Fund", "Education Fund", "Annadan Fund", "Abhishek Fund", "Naivedyam offering Fund", "Festival Fund", "Kothi (Dhup Deep) Fund", "Shree Sai Satyavrata Puja Fund (Satya Narayana)", "Prasadalaya Fund"].map(type => <option key={type} value={type}>{type}</option>)}</select></label>
      <label>Description *<textarea name="description" required maxLength={3000} rows={5} placeholder="Items, quantities, condition and any delivery details" /></label>
      <label className="donation-consent"><input type="checkbox" name="consent" value="yes" required /> I agree to share these details with SSST for this donation enquiry.</label>
      {!enabled && <p>Online donation-in-kind enquiries are currently unavailable. Please contact the Trust through its official donation page.</p>}
      <button className="btn btn-primary btn-lg" type="submit" disabled={pending || !enabled}>{pending ? "Submitting…" : "Submit enquiry"}</button>
      <p role="status" aria-live="polite">{message}</p>
    </form>}
  </section></LocalizedContent>;
}
