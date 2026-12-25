// Department content for department.html?d=<slug>.
// Edit text here; the page renders whatever is in this file.
// Doctor entries are placeholders — replace with the hospital's real doctor details before going live.

const placeholderDoctors = (role: string) => [
  { name: 'Doctor name', role: `Senior Consultant, ${role}`, qualification: 'Qualifications', opd: 'OPD days & timings' },
  { name: 'Doctor name', role: `Consultant, ${role}`, qualification: 'Qualifications', opd: 'OPD days & timings' },
  { name: 'Doctor name', role: `Consultant, ${role}`, qualification: 'Qualifications', opd: 'OPD days & timings' }
]

export const departments = {
  'general-medicine': {
    name: 'General Medicine',
    icon: '/assets/dept-icon-stethoscope.svg',
    image: '/images/hospitals/dept-general-medicine.webp',
    tagline: 'Diagnosis and treatment of everyday and long-term illnesses for adults of every age.',
    about: [
      'The General Medicine department is the first point of care for most patients. Our physicians diagnose and manage a wide range of acute and chronic conditions, and coordinate with specialists when further care is needed.',
      'We focus on early detection, careful follow-up and clear guidance, so that patients and families understand each step of their treatment.'
    ],
    services: [
      'Fever, infections and seasonal illnesses',
      'Diabetes and thyroid care',
      'Blood pressure and heart health',
      'Asthma and respiratory conditions',
      'Preventive health check-ups',
      'In-patient care and follow-up'
    ],
    doctors: placeholderDoctors('General Medicine')
  },
  orthopaedics: {
    name: 'Orthopaedics',
    icon: '/assets/dept-icon-bone.svg',
    image: '/images/hospitals/dept-orthopaedics.webp',
    tagline: 'Care for bones, joints, muscles and injuries — from fractures to long-term joint pain.',
    about: [
      'The Orthopaedics department treats conditions of the bones, joints, ligaments and spine. We care for patients after accidents and falls, as well as those living with long-term joint and back pain.',
      'Treatment plans combine medical management, procedures where needed and rehabilitation, to help patients return to daily activity.'
    ],
    services: [
      'Fracture and trauma care',
      'Joint pain and arthritis management',
      'Back and neck pain',
      'Sports and ligament injuries',
      'Plaster and splint application',
      'Post-operative rehabilitation guidance'
    ],
    doctors: placeholderDoctors('Orthopaedics')
  },
  gynaecology: {
    name: 'Gynaecology',
    icon: '/assets/dept-icon-baby.svg',
    image: '/images/hospitals/dept-gynaecology.webp',
    tagline: "Women's health and maternity care through every stage of life.",
    about: [
      "The Gynaecology department provides care for women's health, pregnancy and childbirth. Our team supports mothers from the first antenatal visit through delivery and post-natal recovery.",
      'We also treat menstrual, hormonal and other gynaecological conditions with privacy, respect and compassion.'
    ],
    services: [
      'Antenatal and post-natal care',
      'Normal and assisted deliveries',
      'Pregnancy ultrasound and monitoring',
      'Menstrual and hormonal disorders',
      'Family planning counselling',
      "Women's health check-ups"
    ],
    doctors: placeholderDoctors('Gynaecology')
  },
  'general-surgery': {
    name: 'General Surgery',
    icon: '/assets/dept-icon-syringe.svg',
    image: '/images/hospitals/dept-general-surgery.webp',
    tagline: 'Planned and emergency surgical care with attentive pre- and post-operative support.',
    about: [
      'The General Surgery department performs planned and emergency procedures for conditions of the abdomen, skin and soft tissues. Each patient is assessed carefully before surgery, and the options are explained clearly.',
      'Our surgical team works with nursing and anaesthesia staff to keep patients safe and comfortable through recovery.'
    ],
    services: [
      'Hernia and appendix surgery',
      'Gall bladder procedures',
      'Wound care and minor procedures',
      'Abscess and cyst treatment',
      'Emergency surgical care',
      'Post-operative follow-up'
    ],
    doctors: placeholderDoctors('General Surgery')
  },
  ent: {
    name: 'ENT',
    icon: '/assets/ear.svg',
    image: '/images/hospitals/dept-ent.webp',
    tagline: 'Expert care for ear, nose and throat conditions using advanced diagnostic tools.',
    about: [
      'The ENT department diagnoses and treats conditions of the ear, nose, throat, head and neck in children and adults.',
      'From recurring infections to hearing difficulties, we offer examination, treatment and, where needed, surgical care.'
    ],
    services: [
      'Ear infections and wax removal',
      'Hearing assessment',
      'Sinus and nasal problems',
      'Tonsil and throat conditions',
      'Voice and swallowing difficulties',
      'ENT surgical procedures'
    ],
    doctors: placeholderDoctors('ENT')
  },
  dental: {
    name: 'Dental',
    icon: '/assets/dept-icon-tooth.svg',
    image: '/images/hospitals/dept-dental.webp',
    tagline: 'Complete dental care for healthy teeth and gums, for the whole family.',
    about: [
      'The Dental department provides preventive, restorative and surgical dental care for children and adults.',
      'We encourage regular check-ups and early treatment, which keep dental problems small and treatment simple.'
    ],
    services: [
      'Dental check-ups and cleaning',
      'Fillings and root canal treatment',
      'Tooth extraction',
      'Gum care',
      'Dentures and crowns',
      "Children's dental care"
    ],
    doctors: placeholderDoctors('Dental')
  },
  ophthalmology: {
    name: 'Ophthalmology',
    icon: '/assets/dept-icon-eye.svg',
    image: '/images/hospitals/dept-ophthalmology.webp',
    tagline: 'Eye examinations, vision care and cataract surgery to protect your sight.',
    about: [
      'The Ophthalmology department cares for eye health and vision, from routine eye tests to cataract surgery.',
      'We regularly run free eye check-up and cataract camps for rural communities, bringing eye care closer to the people who need it.'
    ],
    services: [
      'Comprehensive eye examination',
      'Vision testing and spectacle prescription',
      'Cataract surgery',
      'Glaucoma screening',
      'Diabetic eye check-ups',
      'Eye infection and injury care'
    ],
    doctors: placeholderDoctors('Ophthalmology')
  },
  ayurvedic: {
    name: 'Ayurvedic',
    icon: '/assets/dept-icon-leaf.svg',
    image: '/images/hospitals/dept-ayurvedic.webp',
    tagline: 'Traditional Ayurvedic care that supports overall health and long-term wellbeing.',
    about: [
      'The Ayurvedic department offers traditional Ayurvedic consultation and treatment alongside the hospital’s modern medical services.',
      'Our practitioners take a whole-person approach, with guidance on diet, daily routine and natural therapies.'
    ],
    services: [
      'Ayurvedic consultation',
      'Panchakarma therapies',
      'Joint and muscle pain care',
      'Digestive health',
      'Lifestyle and diet guidance',
      'Stress and sleep support'
    ],
    doctors: placeholderDoctors('Ayurveda')
  },
  laboratory: {
    name: 'Laboratory',
    icon: '/assets/dept-icon-flask.svg',
    image: '/images/hospitals/dept-laboratory.webp',
    tagline: 'Accurate, timely diagnostic tests that support every department of the hospital.',
    about: [
      'The Laboratory provides the diagnostic tests that doctors rely on to understand a patient’s condition and plan treatment.',
      'Samples are handled by trained technicians following careful quality checks, so results are accurate and reported on time.'
    ],
    services: [
      'Blood tests and complete blood count',
      'Blood sugar and diabetes profile',
      'Liver, kidney and thyroid tests',
      'Urine and stool examination',
      'Infection and fever panels',
      'Pre-operative investigations'
    ],
    doctors: placeholderDoctors('Pathology')
  },
  radiology: {
    name: 'Radiology',
    icon: '/assets/dept-icon-scan.svg',
    image: '/images/hospitals/dept-radiology.webp',
    tagline: 'Imaging and scans that help doctors see clearly and diagnose with confidence.',
    about: [
      'The Radiology department provides imaging services that help doctors diagnose injuries and illnesses quickly and accurately.',
      'Our team follows safety guidelines for every scan, and reports are shared promptly with the treating doctor.'
    ],
    services: [
      'Digital X-ray',
      'Ultrasound and sonography',
      'Pregnancy scans',
      'Imaging for injuries and fractures',
      'Abdominal and pelvic scans',
      'Reports shared with your doctor'
    ],
    doctors: placeholderDoctors('Radiology')
  }
}

export type DepartmentSlug = keyof typeof departments;
