# EDP-2026 customer clarifications

Source: `/Users/amitkumar/Downloads/EDP-2026.pdf`, two pages, reviewed visually and by text extraction; no PDF annotations. The supplied copy matches the PDF in SSST.zip.

## Incorporated

1. Management on home and About: CEO Shri Goraksh Gadilkar (I.A.S.), Medical Director Dr. Pritam Wadgave, Medical Superintendent Dr. Maithilee Y. Pitambare (Sainath). Spellings and roles follow this customer document, superseding the earlier announcement copy.
2. Medicine, Dental and Ayurvedic annual figures for 2021–22 through 2025–26 on their department pages. The PDF does not define OPD/IPD/unique-patient metric, so these are labelled hospital-reported annual counts rather than an inferred metric.
3. Four-stage admission process on Patient Information.
4. Free tea, milk and food twice daily on Patient Information.
5. Removed the previously created printable registration form and replaced it with in-person case-paper registration guidance: the customer confirms no downloadable patient forms are available.
6–7. The prior update incorporated real camp photos, news announcements and representative news videos from the supplied archive; retained.
8. Sainath emergency and ambulance number 02423-258555 identified on the home emergency card and footer.
9. Five donor contributions, amounts, equipment and valid commencement dates on Donation.
11. Previously imported real hospital and department/facility photographs retained.
13. Camp registration by phone or directly on the spot, with reception contact and confirmation of dates/venue.

## Details still requiring customer information

- Item 9: first commencement date is `08/0/2024` in the PDF. Displayed as “To be confirmed”; no date was invented.
- Items 10 and 12: no named doctor-to-photo roster, qualifications or role-specific admin/patient/doctor account requirements are supplied. Reception guidance remains; no fictitious profiles or account access implemented.
- Statistics are supplied for Shree Sainath Hospital; they are not attributed to the other hospital.

## Hospital assistant

Added a floating visitor-information assistant inspired by the reference portal’s launcher, chat panel, reset and language selection. English, Hindi and Marathi, topic buttons and typed keyword matching; locally defined answers using confirmed hospital guidance. No external AI calls, message persistence, live agent, patient-record access, registration or booking transactions. Clinical/emergency prompts route to reception/emergency assistance rather than medical advice. Unrecognised questions explicitly fall back to reception.

Browser verified at desktop and 390px: admission answer, Hindi welfare response, Marathi response, emergency fallback, reset and language switching. Page width equals viewport width at 390px. Production build and TypeScript pass.

The earlier donation-email configuration requirement remains: real sending needs approved recipient/from details and RESEND_API_KEY. This update does not deploy or push code.
