/**
 * ============================================================================
 * PORTFOLIO & ADV103 EDUCATIONAL TOUR — DATA CONFIGURATION
 * ============================================================================
 */

export interface TourPhoto {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  fit?: "cover" | "contain";
  objectPosition?: string;
}

export interface LearningPoint {
  label: string;
  detail: string;
}

export interface LearningTopic {
  number: string;
  title: string;
  summary: string;
  points: LearningPoint[];
}

export interface CompanyMeta {
  label: string;
  value: string;
}

export interface TechStackItem {
  name: string;
  category: string;
}

export interface ExperienceItem {
  role: string;
  summary: string;
}

export interface EducationEntry {
  level: string;
  school: string;
  address: string;
  program?: string;
  period: string;
}

export interface TourJournalEntry {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  location: string;
  meta: CompanyMeta[];
  focusTags: string[];
  overview: string;
  learnings: LearningTopic[];
  reflection: string[];
  photos: TourPhoto[];
}

export interface TourLunchStop {
  id: string;
  badge: string;
  title: string;
  venue: string;
  location: string;
  date: string;
  description: string;
  photo: TourPhoto;
}

export interface TourCertificateItem {
  id: string;
  title: string;
  recipient: string;
  issuer: string;
  date: string;
  location: string;
  category: string;
  companies: string[];
  description: string;
  image?: string;
  pdfUrl?: string;
  credentialId?: string;
}

export type DocumentCategory = "Learning Journal" | "Survey & Permit";

export interface TourDocumentItem {
  id: string;
  title: string;
  category: DocumentCategory;
  tag: string;
  subtitle: string;
  description: string;
  image: string;
  orientation: "portrait" | "landscape";
}

export const portfolioData = {
  siteUrl: "https://toongadv103.vercel.app",

  personal: {
    brandMark: "TOONG",
    edition: "2026",
    fullName: "Alfonz Viene R. Toong",
    role: "BSIT Student · Aspiring Developer",
    headline: "Alfonz Viene R. Toong",
    subheadline:
      "BSIT student at Holy Cross of Davao College and aspiring developer. View my profile, tech stack, and Davao Educational Tour portfolio.",
    location: "Davao City, Philippines",
    shortLocation: "Davao City, Philippines",
    tourDate: "November 25, 2026",
    organizer: "World of Adventures Travel and Tours",
    timezone: "Asia/Manila",
    timezoneLabel: "UTC+8",
    phone: "09762548163",
    email: "alvienetoong@gmail.com",
    schoolEmail: "alfonzviene.toong@hcdc.edu.ph",
    languages: "Bisaya, Tagalog, English",
    socials: {
      github: "",
      linkedin: "",
      x: "",
    },
    cvDetails: [
      { label: "Birth Date", value: "September 8, 2005" },
      { label: "Birthplace", value: "Davao City" },
      { label: "Citizenship", value: "Filipino" },
      { label: "Civil Status", value: "Single" },
      { label: "Religion", value: "Roman Catholic" },
      { label: "Height", value: "5'6" },
      { label: "Weight", value: "60 kg" },
      { label: "Blood Type", value: "B+" },
      { label: "Languages", value: "Bisaya, Tagalog, English" },
    ],
  },

  about: {
    heading: "About Me",
    paragraphs: [
      "I am Alfonz Viene R. Toong, a BSIT student at Holy Cross of Davao College based in Davao City, aspiring to become a developer.",
    ],
  },

  techStack: [
    { name: "HTML", category: "Markup" },
    { name: "CSS", category: "Styling" },
    { name: "JavaScript", category: "Scripting" },
    { name: "C++", category: "Programming" },
    { name: "GitHub", category: "Version Control" },
  ] as TechStackItem[],

  experience: [
    {
      role: "School Librarian",
      summary:
        "Assisted students and faculty with academic resources and maintained organized library records.",
    },
    {
      role: "Clerk",
      summary:
        "Handled filing, documentation, data entry, and day-to-day administrative support tasks.",
    },
  ] as ExperienceItem[],

  education: [
    {
      level: "Tertiary",
      school: "Holy Cross of Davao College, Inc.",
      program: "Bachelor of Science in Information Technology",
      address: "Sta. Ana Ave., 8000 Davao City",
      period: "2024 – 2026",
    },
    {
      level: "Senior High",
      school: "Assumption College of Davao",
      address: "J.P. Cabaguio Ave., Agdao, Davao City",
      period: "2022 – 2024",
    },
    {
      level: "Junior High",
      school: "Special National High School",
      address: "Km. 7 Bangkal, Talomo, Davao City, Davao del Sur",
      period: "2018 – 2022",
    },
    {
      level: "Elementary",
      school: "Holy Cross of Davao College",
      address: "SOS Drive, Matina, Bajada, Davao City, 8000, Davao del Sur",
      period: "2017 – 2018",
    },
    {
      level: "Elementary",
      school: "Holy Child College of Davao",
      address: "Km. 16 Buhangin-Cabantian-Indangan Rd, Buhangin, Davao City, 8000 Davao del Sur",
      period: "2010 – 2017",
    },
  ] as EducationEntry[],

  tourJournals: [
    {
      id: "jairosoft",
      index: "02",
      title: "Jairosoft Inc.",
      subtitle: "R&D, Low-Code/No-Code, and AI Integration",
      category: "Company Visit 01",
      date: "November 25, 2026",
      location: "Buhangin, Davao City",
      meta: [
        { label: "Company", value: "Jairosoft Inc." },
        { label: "Founded", value: "2017" },
      ],
      focusTags: ["Software Solutions", "Bubble", "AI Integration"],
      overview:
        "Founded in 2017, Jairosoft Inc. is an R&D company focused on modern software delivery. The session opened with an encouraging talk and explored how no-code platforms, AI workflows, and soft skills shape today's developers.",
      learnings: [
        {
          number: "01",
          title: "Full-Stack with Bubble",
          summary: "Visual drag-and-drop development for production web apps:",
          points: [
            {
              label: "Versatility",
              detail: "Capable of building virtually any type of web application.",
            },
            {
              label: "Full-Stack",
              detail: "Applies full-stack principles for end-to-end product creation.",
            },
            {
              label: "Cost-Effective",
              detail: "Cuts build time and cost without sacrificing functionality.",
            },
          ],
        },
        {
          number: "02",
          title: "AI as an Assistant",
          summary: "Practical perspective on Artificial Intelligence in engineering:",
          points: [
            {
              label: "Productivity Tool",
              detail: "AI assists developers rather than replacing human problem-solving.",
            },
            {
              label: "Flowchart + Claude",
              detail:
                "The team designs structured flowcharts first, then has Claude interpret them—keeping logic and architecture in developer hands.",
            },
          ],
        },
        {
          number: "03",
          title: "Mindset & Soft Skills",
          summary: "Core habits emphasized beyond frameworks:",
          points: [
            {
              label: "Persistence",
              detail: "\"Train your brain and be persistent\" to keep up with rapid tech shifts.",
            },
            {
              label: "Communication",
              detail: "Essential for teamwork, gathering requirements, and shipping systems.",
            },
          ],
        },
      ],
      reflection: [
        "Visiting Jairosoft Inc. reshaped how I view modern development—combining Bubble and Claude showed that working smarter through clear logic and system design matters more than doing everything manually.",
        "Moving forward, I plan to use AI collaboratively, stay open to cost-effective tools, and build my communication and persistence alongside coding.",
      ],
      photos: [
        {
          src: "/jairosoft/photo-2.jpg",
          alt: "Group photo outside Jairosoft Inc.",
          caption: "Outside the Jairosoft / JIT building.",
          tag: "JAIROSOFT",
          objectPosition: "center 40%",
        },
        {
          src: "/jairosoft/photo-3.jpg",
          alt: "Students at the Jairosoft entrance",
          caption: "Tour delegation at the Jairosoft entrance.",
          tag: "GROUP VISIT",
          objectPosition: "center 45%",
        },
        {
          src: "/jairosoft/photo-1.jpg",
          alt: "Arrival at Jairosoft tour stop",
          caption: "Arrival by the tour buses.",
          tag: "TOUR STOP",
          objectPosition: "center 35%",
        },
      ],
    },
    {
      id: "pldt",
      index: "03",
      title: "PLDT VITRO Inc.",
      subtitle: "",
      category: "Company Visit 02",
      date: "November 25, 2026",
      location: "Ponciano, Davao City",
      meta: [
        { label: "Facility", value: "PLDT VITRO Data Center" },
        { label: "Notable Fact", value: "Smart operates as a tenant" },
      ],
      focusTags: ["Infrastructure", "Redundant UPS", "DX Cooling", "Gas Suppression", "7-Layer Security"],
      overview:
        "Touring the PLDT Data Center offered a behind-the-scenes view of enterprise uptime engineering—including learning that even Smart operates as a tenant inside the facility.",
      learnings: [
        {
          number: "01",
          title: "Cabling & EMI Prevention",
          summary: "Strict separation between power and data lines:",
          points: [
            {
              label: "45 cm Raised Floor",
              detail: "Power runs beneath a 45 cm raised floor while data cables run overhead.",
            },
            {
              label: "EMI Protection",
              detail: "Separating cables prevents electromagnetic interference from disrupting data.",
            },
          ],
        },
        {
          number: "02",
          title: "Power Redundancy & UPS",
          summary: "Keeping server power continuous and stable:",
          points: [
            {
              label: "Dual UPS",
              detail: "Primary and secondary UPS systems prevent downtime during switches.",
            },
            {
              label: "Power Conditioning",
              detail: "Rectifiers and inverters filter fluctuating power into clean output.",
            },
            {
              label: "Battery Lifecycle",
              detail: "Lead-acid batteries last 5–7 years; lithium-ion lasts about 10 years.",
            },
          ],
        },
        {
          number: "03",
          title: "Cooling & Airflow",
          summary: "Maintaining stable server room temperatures:",
          points: [
            {
              label: "Controlled Airflow",
              detail: "Directed circulation prevents hot spots across server racks.",
            },
            {
              label: "DX Air Conditioning",
              detail: "Direct Expansion (DX) units regulate temperature and humidity.",
            },
          ],
        },
        {
          number: "04",
          title: "Fire Safety & Security",
          summary: "Protecting hardware from hazards and unauthorized entry:",
          points: [
            {
              label: "Gas Suppression",
              detail: "Uses gas suppressant instead of water sprinklers to protect electronics.",
            },
            {
              label: "Cross-Zone Trigger",
              detail: "Dual-zone smoke sensors prevent false alarms with a 15-second release timer.",
            },
            {
              label: "7 Security Layers",
              detail: "Seven physical access layers restrict entry to authorized staff.",
            },
          ],
        },
      ],
      reflection: [
        "Seeing the PLDT Data Center deepened my respect for IT infrastructure—from 45 cm raised floors and redundant UPS power to gas fire suppression keeping cloud systems online 24/7.",
        "It reminded me that reliable technology depends equally on physical infrastructure, redundancy, and strict security.",
      ],
      photos: [
        {
          src: "/pldt/photo-1.jpg",
          alt: "Group photo inside VITRO Davao ePLDT",
          caption: "Inside VITRO Davao — ePLDT.",
          tag: "VITRO ePLDT",
          objectPosition: "center 40%",
        },
        {
          src: "/pldt/photo-3.jpg",
          alt: "Technical briefing at PLDT Innolab",
          caption: "Briefing session at PLDT Innolab.",
          tag: "PLDT INNOLAB",
          objectPosition: "center 35%",
        },
        {
          src: "/pldt/photo-2.jpg",
          alt: "Outside PLDT Smart Davao building",
          caption: "Outside the PLDT / Smart facility.",
          tag: "PLDT SMART",
          fit: "contain",
        },
      ],
    },
  ] as TourJournalEntry[],

  tourLunchStop: {
    id: "buffet101",
    badge: "Lunch Break",
    title: "Lunch at Buffet 101",
    venue: "Buffet 101",
    location: "SM Lanang, Davao City",
    date: "November 25, 2026",
    description:
      "Educational tour lunch break with classmates at Buffet 101, SM Lanang.",
    photo: {
      src: "/tour/buffet101-sm-lanang.jpg",
      alt: "Lunch at Buffet 101, SM Lanang during the Davao Educational Tour",
      caption: "Lunch with classmates at Buffet 101, SM Lanang.",
      tag: "BUFFET 101 · SM LANANG",
    },
  } as TourLunchStop,

  tourCertificates: [
    {
      id: "davao-educational-tour-2026",
      title: "Certificate of Completion — Educational Tour in Davao",
      recipient: "Alfonz Viene R. Toong",
      issuer: "World of Adventures Travel and Tours",
      date: "November 25, 2026",
      location: "Davao City, Philippines",
      category: "Verified Certificate",
      companies: ["Jairosoft Inc.", "PLDT VITRO Inc."],
      description: "",
      image: "/certificates/educational-tour-certificate.jpg",
    },
  ] as TourCertificateItem[],

  tourDocuments: [
    {
      id: "hcdc-learning-journal-cover",
      title: "HCDC Learning Journal — Cover",
      category: "Learning Journal",
      tag: "COVER",
      subtitle: "Holy Cross of Davao College",
      description: "Official HCDC Learning Journal booklet cover.",
      image: "/documents/hcdc-learning-journal-cover.jpg",
      orientation: "portrait",
    },
    {
      id: "jairosoft-journal-notes",
      title: "Jairosoft — Handwritten Notes",
      category: "Learning Journal",
      tag: "JAIROSOFT",
      subtitle: "Learning Journal Page",
      description: "Handwritten notes from the Jairosoft Inc. session.",
      image: "/documents/jairosoft-journal-notes.jpg",
      orientation: "portrait",
    },
    {
      id: "pldt-journal-notes",
      title: "PLDT — Handwritten Notes",
      category: "Learning Journal",
      tag: "PLDT",
      subtitle: "Learning Journal Page",
      description: "Handwritten notes from the PLDT Data Center tour.",
      image: "/documents/pldt-journal-notes.jpg",
      orientation: "portrait",
    },
    {
      id: "tour-evaluation-survey",
      title: "Tour Evaluation Survey",
      category: "Survey & Permit",
      tag: "EVALUATION",
      subtitle: "HCDC Google Forms · Recorded",
      description: "Confirmation of completed Educational Tour Evaluation Survey.",
      image: "/documents/tour-evaluation-survey.png",
      orientation: "landscape",
    },
    {
      id: "final-exam-permit",
      title: "Final Examination Permit",
      category: "Survey & Permit",
      tag: "PERMIT",
      subtitle: "HCDC · BSIT 3 · 1st Sem",
      description: "Final Examination Permit Slip.",
      image: "/documents/final-exam-permit.jpg",
      orientation: "portrait",
    },
  ] as TourDocumentItem[],
};

export type PortfolioData = typeof portfolioData;
