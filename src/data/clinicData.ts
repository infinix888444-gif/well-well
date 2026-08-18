export interface ServiceItem {
  id: string;
  title: string;
  category: 'General' | 'Chronic Care' | 'Preventive' | 'Family Care' | 'Diagnostics';
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  duration: string;
  feeEstimate: string;
  features: string[];
  preparationTips?: string[];
  popular?: boolean;
}

export interface DoctorProfile {
  name: string;
  title: string;
  qualifications: string;
  specialization: string;
  experienceYears: number;
  registrationNumber: string;
  council: string;
  languages: string[];
  about: string;
  philosophy: string;
  education: { degree: string; institution: string; year: string }[];
  affiliations: string[];
  avatarUrl: string;
  stats: { label: string; value: string; subtext: string }[];
}

export interface ClinicTiming {
  day: string;
  dayIndex: number; // 0 for Sunday, 1 for Monday...
  morning: string;
  evening: string;
  isOpen: boolean;
  notes?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  treatment: string;
  comment: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Facility' | 'Consultation' | 'Diagnostics' | 'Waiting Area';
  imageUrl: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Appointments' | 'Consultations' | 'Payments & Insurance' | 'General';
}

export interface AppointmentRecord {
  id: string;
  bookingCode: string;
  patientName: string;
  phone: string;
  email?: string;
  age: string;
  gender: string;
  serviceId: string;
  serviceName: string;
  appointmentDate: string;
  timeSlot: string;
  healthConcern?: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export const CLINIC_DATA = {
  name: "Well Well Clinic",
  tagline: "Your Health, Our Priority",
  subheading: "Providing trusted, professional, and compassionate healthcare for you and your family with state-of-the-art diagnostic support and dedicated patient-first care.",
  emergencyPhone: "+1 (555) 911-WELL",
  primaryPhone: "+1 (555) 835-9355",
  whatsappNumber: "+15558359355",
  email: "care@wellwellclinic.com",
  address: {
    street: "Suite 402, Well Well Healthcare Pavilion, 742 Evergreen Medical Blvd",
    city: "Metro City",
    state: "CA",
    zip: "90210",
    landmark: "Opposite City Central Park & Metro Station Gate 3",
    fullAddress: "Suite 402, Well Well Healthcare Pavilion, 742 Evergreen Medical Blvd, Metro City, CA 90210",
    mapsUrl: "https://maps.google.com/?q=Well+Well+Medical+Clinic",
  },
  establishedYear: 2011,
  
  doctor: {
    name: "Dr. Arvind R. Wellson",
    title: "Senior Consultant Physician & Family Medicine Specialist",
    qualifications: "MBBS, MD (Internal Medicine), PGD (Diabetology), FACP",
    specialization: "General Medicine, Diabetology & Preventive Cardiology",
    experienceYears: 16,
    registrationNumber: "MED-REG-849201-CA",
    council: "Medical Council & Board of Family Physicians",
    languages: ["English", "Spanish", "Hindi"],
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
    about: "Dr. Arvind R. Wellson is a board-certified physician with over 16 years of clinical excellence in internal medicine, lifestyle disorder management, and comprehensive family care. He believes in evidence-based medicine delivered with genuine warmth and unhurried consultations.",
    philosophy: "We treat the patient, not merely the laboratory report. A comprehensive understanding of your lifestyle, history, and wellness goals is the cornerstone of lasting health.",
    education: [
      { degree: "MD - General & Internal Medicine", institution: "Johns Hopkins University School of Medicine", year: "2010" },
      { degree: "MBBS - Bachelor of Medicine & Surgery", institution: "University of California Medical College", year: "2006" },
      { degree: "Post Graduate Fellowship in Diabetology", institution: "Royal College of Physicians (Distinction)", year: "2013" }
    ],
    affiliations: [
      "Fellow of American College of Physicians (FACP)",
      "Member of American Diabetes Association (ADA)",
      "Executive Member, Society of Family Physicians"
    ],
    stats: [
      { label: "Years Experience", value: "16+", subtext: "Dedicated clinical practice" },
      { label: "Happy Patients", value: "24,000+", subtext: "Treated with care" },
      { label: "Patient Satisfaction", value: "99.2%", subtext: "Based on 1,800+ reviews" },
      { label: "Diagnostic Accuracy", value: "100%", subtext: "Standardized protocols" }
    ]
  } as DoctorProfile,

  timings: [
    { day: "Monday", dayIndex: 1, morning: "09:00 AM – 01:30 PM", evening: "04:30 PM – 08:30 PM", isOpen: true },
    { day: "Tuesday", dayIndex: 2, morning: "09:00 AM – 01:30 PM", evening: "04:30 PM – 08:30 PM", isOpen: true },
    { day: "Wednesday", dayIndex: 3, morning: "09:00 AM – 01:30 PM", evening: "04:30 PM – 08:30 PM", isOpen: true },
    { day: "Thursday", dayIndex: 4, morning: "09:00 AM – 01:30 PM", evening: "04:30 PM – 08:30 PM", isOpen: true },
    { day: "Friday", dayIndex: 5, morning: "09:00 AM – 01:30 PM", evening: "04:30 PM – 08:30 PM", isOpen: true },
    { day: "Saturday", dayIndex: 6, morning: "09:30 AM – 02:00 PM", evening: "05:00 PM – 07:30 PM", isOpen: true },
    { day: "Sunday", dayIndex: 0, morning: "10:00 AM – 01:00 PM", evening: "Closed (Emergency On-call)", isOpen: true, notes: "Morning Session Only" }
  ] as ClinicTiming[],

  services: [
    {
      id: "general-consultation",
      title: "General Medical Consultation",
      category: "General",
      shortDescription: "Comprehensive clinical evaluation for acute and chronic conditions with unhurried diagnosis.",
      fullDescription: "Detailed physical examination, medical history review, vital sign assessment, and personalized treatment plan for general ailments, fatigue, pain, and common illnesses.",
      iconName: "Stethoscope",
      duration: "25-30 mins",
      feeEstimate: "$50 / Consultation",
      popular: true,
      features: [
        "In-depth patient examination & history taking",
        "Digital prescription with dosage instructions",
        "Routine vitals (SpO2, Pulse, BP, Weight, BMI)",
        "Complimentary follow-up review within 5 days"
      ],
      preparationTips: [
        "Bring past medical records and current prescription medications",
        "Note down all symptoms and when they started"
      ]
    },
    {
      id: "diabetes-management",
      title: "Diabetes & Metabolic Care",
      category: "Chronic Care",
      shortDescription: "Personalized glycemic control, HbA1c monitoring, diet counseling, and complication screening.",
      fullDescription: "Specialized care for Type 1, Type 2, and Gestational Diabetes. Comprehensive management including continuous glucose monitoring guidance, kidney/foot protection, and medication titration.",
      iconName: "Activity",
      duration: "30-40 mins",
      feeEstimate: "$65 / Consultation",
      popular: true,
      features: [
        "Instant on-site Blood Sugar & HbA1c analysis",
        "Personalized low-glycemic dietary planning",
        "Diabetic neuropathy & peripheral pulse check",
        "Insulin technique & lifestyle modification guide"
      ],
      preparationTips: [
        "Bring your blood sugar log book or glucose meter",
        "Fasting of 8-10 hours if fasting blood tests are requested"
      ]
    },
    {
      id: "blood-pressure-cardiac",
      title: "Blood Pressure & Heart Health",
      category: "Chronic Care",
      shortDescription: "Hypertension screening, cardiovascular risk assessment, ECG interpretation, and monitoring.",
      fullDescription: "Expert hypertension management to safeguard cardiovascular, cerebrovascular, and renal health through evidence-based medication protocols and lifestyle guidance.",
      iconName: "HeartPulse",
      duration: "25-30 mins",
      feeEstimate: "$60 / Consultation",
      popular: false,
      features: [
        "High-precision multi-reading BP profiling",
        "12-Lead Electrocardiogram (ECG) screening",
        "Lipid profile analysis & Framingham score calculation",
        "Sodium and electrolyte lifestyle guidelines"
      ],
      preparationTips: [
        "Avoid caffeine, tobacco, and strenuous exercise 30 minutes before visit",
        "Relax in the waiting area for 10 minutes prior to blood pressure checks"
      ]
    },
    {
      id: "fever-infection",
      title: "Fever & Viral Infection Care",
      category: "General",
      shortDescription: "Rapid diagnostic evaluation for viral fevers, flu, dengue, typhoid, respiratory infections, and seasonal bugs.",
      fullDescription: "Prompt assessment and therapeutic care for sudden onset fevers, respiratory infections, gastrointestinal infections, and seasonal viral outbreaks with rapid antigen and lab screening.",
      iconName: "Thermometer",
      duration: "20 mins",
      feeEstimate: "$45 / Consultation",
      popular: true,
      features: [
        "Rapid diagnostic test kits for flu, dengue, malaria",
        "Hydration status evaluation and electrolyte balance",
        "Antiviral & symptom relief medication protocols",
        "Daily remote temperature follow-up support"
      ]
    },
    {
      id: "preventive-health-checkup",
      title: "Comprehensive Health Check-up",
      category: "Preventive",
      shortDescription: "Full-body wellness evaluation to catch silent health anomalies before symptoms appear.",
      fullDescription: "Annual or biannual health screening encompassing liver function, kidney health, blood counts, thyroid profile, cholesterol, chest evaluation, and physician consultation.",
      iconName: "ShieldCheck",
      duration: "45 mins",
      feeEstimate: "$110 / Executive Package",
      popular: true,
      features: [
        "60+ Vital biomarker screening package",
        "ECG, Pulmonary peak flow & Body composition",
        "Comprehensive physician consultation & lifestyle roadmap",
        "Digital health report with lifetime cloud archive"
      ],
      preparationTips: [
        "Fasting for 10-12 hours required (water allowed)",
        "Avoid alcohol and heavy meals the night before"
      ]
    },
    {
      id: "child-healthcare",
      title: "Pediatric & Child Wellness",
      category: "Family Care",
      shortDescription: "Gentle healthcare for infants, toddlers, and children including growth monitoring and common illness care.",
      fullDescription: "Friendly, compassionate medical care for children from infancy through adolescence. Growth milestone assessments, childhood allergies, seasonal infections, and nutritional guidance.",
      iconName: "Baby",
      duration: "25 mins",
      feeEstimate: "$50 / Consultation",
      features: [
        "Growth percentile & developmental milestone tracking",
        "Gentle, stress-free clinical environment for kids",
        "Pediatric nutritional & immunity counseling",
        "Pediatric immunization schedule review"
      ]
    },
    {
      id: "women-healthcare",
      title: "Women's Wellness & Primary Care",
      category: "Family Care",
      shortDescription: "Preventive screenings, hormonal balance, anemia management, thyroid care, and wellness guidance.",
      fullDescription: "Confidential primary healthcare tailored for women at all stages of life. Managing PCOD/PCOS symptoms, iron deficiency, bone density concerns, and routine reproductive health consultations.",
      iconName: "UserCheck",
      duration: "30 mins",
      feeEstimate: "$55 / Consultation",
      features: [
        "Hormonal profile & thyroid evaluation",
        "Complete anemia & bone health (Vit D/Calcium) checks",
        "PCOS & metabolic lifestyle intervention",
        "Pre-conception medical guidance and check-up"
      ]
    },
    {
      id: "elderly-geriatric-care",
      title: "Elderly & Geriatric Healthcare",
      category: "Family Care",
      shortDescription: "Empathetic, multi-condition care for senior citizens focusing on mobility, memory, and medication safety.",
      fullDescription: "Dedicated management for our senior patients addressing polypharmacy (reducing unnecessary pills), joint aches, osteopenia, cognitive wellness, and fall risk prevention.",
      iconName: "Users",
      duration: "35 mins",
      feeEstimate: "$60 / Consultation",
      features: [
        "Comprehensive medication safety & interaction audit",
        "Joint mobility & fall risk evaluation",
        "Cognitive assessment & sleep quality optimization",
        "Priority senior seating & wheelchair accessibility"
      ]
    },
    {
      id: "basic-diagnostics",
      title: "On-Site Diagnostic Tests & ECG",
      category: "Diagnostics",
      shortDescription: "Instant point-of-care laboratory tests, resting ECG, pulse oximetry, and blood draw center.",
      fullDescription: "Fast, certified on-site diagnostic sample collection with rapid turnaround times for blood tests, urinalysis, rapid pathogen screening, and cardiac rhythm tracings.",
      iconName: "Microscope",
      duration: "15-20 mins",
      feeEstimate: "Varies by test",
      features: [
        "NABL / CLIA accredited lab partner tie-ups",
        "Pain-free vacuum blood collection",
        "Instant digital report sent via WhatsApp/Email",
        "Physician interpretation included with results"
      ]
    },
    {
      id: "minor-procedures",
      title: "Minor Surgical & Wound Care",
      category: "General",
      shortDescription: "Sterile wound dressing, suture removal, nebulization, abscess drainage, and minor trauma care.",
      fullDescription: "Immediate, sterile outpatient clinical procedures for minor injuries, burns, diabetic foot ulcers, inhalational nebulization for asthma attacks, and sterile dressing changes.",
      iconName: "Bandage",
      duration: "20-30 mins",
      feeEstimate: "$35 - $75",
      features: [
        "100% Autoclaved surgical instruments",
        "Ultrasonic nebulization for acute wheezing/asthma",
        "Sterile dressing & minor laceration closure",
        "Tetanus toxoid booster administration"
      ]
    }
  ] as ServiceItem[],

  whyChooseUs: [
    {
      title: "16+ Years Medical Expertise",
      description: "Dr. Wellson brings over a decade and a half of verified clinical experience, accurate diagnostics, and compassionate patient care.",
      iconName: "Award"
    },
    {
      title: "Zero-Wait Smart Appointments",
      description: "We respect your valuable time with scheduled time-slot management and prompt consultation handling.",
      iconName: "Clock"
    },
    {
      title: "100% Sterile & Clean Facility",
      description: "Our clinic strictly adheres to ISO/CDC hygiene standards with regular sanitization and air filtration systems.",
      iconName: "Sparkles"
    },
    {
      title: "Unhurried, Personalized Care",
      description: "We dedicate 20-40 minutes per patient to listen closely, examine thoroughly, and answer every health question.",
      iconName: "HeartHandshake"
    },
    {
      title: "Transparent & Affordable Pricing",
      description: "Fair, transparent consultation fees with no hidden charges, unnecessary tests, or commercial pressure.",
      iconName: "BadgePercent"
    },
    {
      title: "Digital Prescriptions & Records",
      description: "Receive legible digital prescriptions and lab records on your phone for easy pharmacy dispensing and future records.",
      iconName: "FileCheck"
    },
    {
      title: "On-Site Lab & Fast ECG",
      description: "Save trips with point-of-care diagnostics, instant blood sugar tests, and digital ECG right inside the clinic.",
      iconName: "Cpu"
    },
    {
      title: "Direct WhatsApp Doctor Support",
      description: "Patients receive follow-up guidance and prescription assistance directly through our dedicated clinic helpline.",
      iconName: "MessageCircle"
    }
  ],

  testimonials: [
    {
      id: "rev-1",
      name: "Marcus Vance",
      location: "Metro City",
      rating: 5,
      date: "August 2026",
      treatment: "Diabetes Management",
      comment: "Dr. Wellson is exceptionally knowledgeable and patient. My HbA1c dropped from 8.9 to 6.4 in just four months with his structured diet and medication adjustments. The clinic staff is courteous, and the booking was seamless!",
      verified: true
    },
    {
      id: "rev-2",
      name: "Elena Rostova",
      location: "Highland Park",
      rating: 5,
      date: "July 2026",
      treatment: "General Medical Consultation",
      comment: "One of the best clinic experiences in the city. Dr. Wellson took 30 minutes to explain my condition in simple terms without rushing. The clinic is spotless, peaceful, and runs exactly on time.",
      verified: true
    },
    {
      id: "rev-3",
      name: "David & Clara Miller",
      location: "Westwood",
      rating: 5,
      date: "August 2026",
      treatment: "Family & Senior Healthcare",
      comment: "We bring my 78-year-old mother here for her regular check-ups. Dr. Wellson carefully reviewed all her medicines and eliminated two duplicate prescriptions that were causing dizziness. Highly recommended for elderly care!",
      verified: true
    },
    {
      id: "rev-4",
      name: "Sophia Martinez",
      location: "Downtown",
      rating: 5,
      date: "June 2026",
      treatment: "Preventive Health Check-up",
      comment: "Comprehensive health package was worth every penny. Got blood test results the same evening on WhatsApp with a clear doctor summary. Well Well Clinic is our family's trusted health partner.",
      verified: true
    },
    {
      id: "rev-5",
      name: "Rahul Nair",
      location: "Greenwood Suburbs",
      rating: 5,
      date: "July 2026",
      treatment: "Hypertension & Fever Care",
      comment: "I visited with acute viral fever and very high blood pressure. The doctor prescribed accurate medications and called the next day to check on my temperature. Truly compassionate medical care.",
      verified: true
    }
  ] as Testimonial[],

  gallery: [
    {
      id: "gal-1",
      title: "Clinic Exterior & Modern Entrance",
      category: "Facility",
      imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop",
      description: "Spacious, accessible ground-level medical pavilion with dedicated patient parking and ramp access."
    },
    {
      id: "gal-2",
      title: "Physician Consultation Chamber",
      category: "Consultation",
      imageUrl: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop",
      description: "Private, sound-insulated consultation suite equipped with modern diagnostic tools and ergonomic patient seating."
    },
    {
      id: "gal-3",
      title: "Reception & Welcoming Lounge",
      category: "Waiting Area",
      imageUrl: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?q=80&w=1000&auto=format&fit=crop",
      description: "Calm, clean waiting lounge with complimentary drinking water, sanitized seating, and token display."
    },
    {
      id: "gal-4",
      title: "Sterile Examination & Procedure Room",
      category: "Consultation",
      imageUrl: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop",
      description: "Hygienic examination bed with automated vital monitors, nebulizer station, and sterile dressing trays."
    },
    {
      id: "gal-5",
      title: "On-Site Diagnostic & ECG Station",
      category: "Diagnostics",
      imageUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1000&auto=format&fit=crop",
      description: "Certified point-of-care laboratory analyzer, digital 12-lead ECG, and vacuum phlebotomy station."
    },
    {
      id: "gal-6",
      title: "Pharmacy & Safe Medicine Storage",
      category: "Facility",
      imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1000&auto=format&fit=crop",
      description: "Temperature-controlled medicine storage with authenticated first-line pharmaceuticals."
    }
  ] as GalleryItem[],

  faqs: [
    {
      id: "faq-1",
      category: "Appointments",
      question: "How do I book an appointment at Well Well Clinic?",
      answer: "You can book your appointment instantly through our website by filling out the online booking form with your preferred date and time slot. Alternatively, you can call our reception at +1 (555) 835-9355 or message us on WhatsApp. You will receive an instant booking confirmation slip."
    },
    {
      id: "faq-2",
      category: "Appointments",
      question: "Do you accept walk-in patients without prior appointment?",
      answer: "Yes, we gladly welcome walk-in patients. However, to minimize your waiting time, we strongly recommend booking a slot in advance. Priority is always given to scheduled appointments and emergency cases."
    },
    {
      id: "faq-3",
      category: "Consultations",
      question: "What should I bring for my first consultation with Dr. Wellson?",
      answer: "Please bring any past medical history records, recent laboratory or scan reports, a list of current prescription medicines and supplements, and your valid photo ID or insurance card if applicable."
    },
    {
      id: "faq-4",
      category: "Payments & Insurance",
      question: "What payment methods and insurance options are accepted?",
      answer: "We accept all major credit/debit cards (Visa, Mastercard, Amex), UPI, Apple Pay, Google Pay, and Cash. We also provide itemized medical receipts that you can submit for health insurance reimbursement (TPA)."
    },
    {
      id: "faq-5",
      category: "General",
      question: "What are your clinic hours on weekends?",
      answer: "On Saturdays, we operate from 09:30 AM to 02:00 PM (Morning) and 05:00 PM to 07:30 PM (Evening). On Sundays, we have morning hours from 10:00 AM to 01:00 PM. Emergency on-call support is available 24/7."
    },
    {
      id: "faq-6",
      category: "Consultations",
      question: "Is online or video consultation available?",
      answer: "Yes, for follow-up patients and routine prescription refills, we offer secure tele-consultations. Select 'Tele-Consultation' when booking your slot online or request it via WhatsApp."
    },
    {
      id: "faq-7",
      category: "Diagnostics",
      question: "How quickly do I get my diagnostic blood and ECG test reports?",
      answer: "ECG and point-of-care blood sugar tests are provided instantly during your consultation. Routine blood panel reports are delivered digitally to your WhatsApp and email within 6 to 12 hours."
    }
  ] as FAQItem[],

  timeSlots: {
    morning: [
      "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM"
    ],
    evening: [
      "04:30 PM", "05:00 PM", "05:30 PM", "06:00 PM", "06:30 PM", "07:00 PM", "07:30 PM", "08:00 PM"
    ]
  },

  socialLinks: {
    facebook: "https://facebook.com/wellwellclinic",
    instagram: "https://instagram.com/wellwellclinic",
    youtube: "https://youtube.com/wellwellclinic",
    twitter: "https://twitter.com/wellwellclinic",
    linkedin: "https://linkedin.com/company/wellwellclinic"
  }
};
