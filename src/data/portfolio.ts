/**
 * ============================================================================
 * EDUCATIONAL TOUR & TECH PORTFOLIO — SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Edit this file to update your profile, reflections, photos, and certificates:
 *   - /public/jairosoft/     -> "/jairosoft/photo-1.jpg"
 *   - /public/pldt/          -> "/pldt/photo-1.jpg"
 *   - /public/certificates/  -> "/certificates/educational-tour-certificate.jpg"
 */

export interface TourPhoto {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  /** Use "contain" for vertical/portrait photos so nothing gets cropped */
  fit?: "cover" | "contain";
  /** Optional CSS object-position value (e.g., "center 35%") */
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
  // Replace with your deployed Vercel URL once live
  siteUrl: "https://your-portfolio.vercel.app",

  personal: {
    brandMark: "TOONG",
    edition: "2026",
    fullName: "Alfonz Viene R. Toong",
    role: "BSIT Student & Aspiring Developer",
    eyebrow: "BSIT STUDENT · ASPIRING DEVELOPER · DAVAO EDUCATIONAL TOUR",
    headline: "Alfonz Viene R. Toong",
    subheadline:
      "BSIT student at Holy Cross of Davao College and aspiring developer. Here you can view my background, tech stack, and reflections from our educational tour.",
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
      { label: "Languages / Dialects", value: "Bisaya, Tagalog, English" },
    ],
  },

  about: {
    heading: "Aspiring developer grounded in curiosity, discipline, and continuous learning.",
    paragraphs: [
      "I am Alfonz Viene R. Toong, a Bachelor of Science in Information Technology student at Holy Cross of Davao College based in Davao City, aspiring to become a developer.",
    ],
  },

  techStack: [
    { name: "HTML", category: "Web Structure" },
    { name: "CSS", category: "Styling & Layout" },
    { name: "JavaScript", category: "Web Programming" },
    { name: "C++", category: "Core Programming" },
    { name: "GitHub", category: "Version Control" },
  ] as TechStackItem[],

  experience: [
    {
      role: "School Librarian",
      summary:
        "Assisted students and faculty in locating academic materials, maintained orderly resource cataloging, and upheld an organized, dependable study environment.",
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
      index: "03",
      title: "Jairosoft Inc.",
      subtitle: "Research & Development, Low-Code/No-Code, and AI Integration",
      category: "Company Visit 01",
      date: "November 25, 2026",
      location: "Buhangin, Davao City, Davao del Sur",
      meta: [
        { label: "Company", value: "Jairosoft Inc." },
        { label: "Founded", value: "2017" },
      ],
      focusTags: [
        "Research & Development (R&D)",
        "Software Solutions",
        "Low-Code / No-Code",
        "AI Integration",
      ],
      overview:
        "Our session with Jairosoft Inc. began with an inspirational speech that set an encouraging and forward-thinking tone for the entire visit. Founded in 2017, Jairosoft operates as a research and development (R&D) company that actively explores modern, efficient ways to build software. Learning directly from their team gave me a clearer picture of how the tech industry is evolving—especially when it comes to no-code platforms, artificial intelligence, and the core skills developers need to thrive.",
      learnings: [
        {
          number: "01",
          title: "Full-Stack Web Development with Bubble",
          summary:
            "One of the standout technical highlights was seeing how Jairosoft leverages Bubble, a visual, drag-and-drop development platform:",
          points: [
            {
              label: "Versatility",
              detail:
                "Bubble is capable of building virtually any type of web application.",
            },
            {
              label: "Full-Stack Capabilities",
              detail:
                "Despite being a drag-and-drop tool, it still encompasses full-stack development principles, making it a powerful platform for end-to-end product creation.",
            },
            {
              label: "Cost-Effectiveness",
              detail:
                "Using no-code/low-code tools like Bubble significantly reduces development time and costs without sacrificing functionality.",
            },
          ],
        },
        {
          number: "02",
          title: "AI as a Productivity Assistant, Not a Replacement",
          summary:
            "A major takeaway from the visit was Jairosoft’s grounded, practical perspective on Artificial Intelligence:",
          points: [
            {
              label: "Augmentation Over Replacement",
              detail:
                "The team emphasized that AI is not here to replace developers, but to help them. It is a tool for boosting productivity, not replacing human problem-solving.",
            },
            {
              label: "Real-World AI Workflow",
              detail:
                "Jairosoft integrates Claude as an AI assistant in their development process. Rather than blindly generating code, they design structured flowcharts first and have the AI read and interpret them. This showed me that clear architectural thinking and logic remain firmly in the developer's hands.",
            },
          ],
        },
        {
          number: "03",
          title: "Mindset and Soft Skills Matter",
          summary:
            "Beyond tools and frameworks, the session reinforced the human side of being a software developer:",
          points: [
            {
              label: "Persistence & Continuous Learning",
              detail:
                "One line that stuck with me was \"Train your brain and be persistent.\" Technology changes rapidly, and staying sharp requires consistent effort and resilience.",
            },
            {
              label: "Communication is Crucial",
              detail:
                "Technical skills alone are not enough. Strong communication is essential for collaborating with teams, understanding requirements, and translating ideas into working systems.",
            },
          ],
        },
      ],
      reflection: [
        "My visit to Jairosoft Inc. reshaped how I view modern software engineering. Seeing an R&D-driven company combine visual full-stack platforms like Bubble with AI models like Claude showed me that the future of development is about working smarter—focusing on system design, clear logic, and effective workflows rather than doing everything manually from scratch.",
        "Moving forward in my own journey as a developer, I want to embrace AI as a collaborative assistant, stay open to cost-effective tools like no-code platforms, and invest just as much effort into my communication skills and persistence as I do into writing code.",
      ],
      photos: [
        {
          src: "/jairosoft/photo-2.jpg",
          alt: "Students gathered outside the Jairosoft / Jairo Institute of Technology building",
          caption: "Company visit outside the Jairosoft / Jairo Institute of Technology building.",
          tag: "JAIROSOFT",
          objectPosition: "center 40%",
        },
        {
          src: "/jairosoft/photo-3.jpg",
          alt: "Group photo in front of the Jairosoft JIT facility entrance",
          caption: "Educational tour group photo at the Jairosoft (JIT) entrance.",
          tag: "GROUP VISIT",
          objectPosition: "center 45%",
        },
        {
          src: "/jairosoft/photo-1.jpg",
          alt: "Students during arrival at the Jairosoft educational tour stop",
          caption: "Arrival and group snapshot by the tour buses during the Jairosoft visit.",
          tag: "TOUR STOP",
          objectPosition: "center 35%",
        },
      ],
    },
    {
      id: "pldt",
      index: "04",
      title: "PLDT VITRO Inc.",
      subtitle: "Data Center Infrastructure, Power Management, Cooling, Fire Suppression & Physical Security",
      category: "Company Visit 02",
      date: "November 25, 2026",
      location: "Poblacion District, Davao City, Davao del Sur",
      meta: [
        { label: "Company", value: "PLDT (Data Center Facility · VITRO Davao)" },
        { label: "Facility Role", value: "Enterprise Colocation & Carrier Infrastructure" },
      ],
      focusTags: [
        "Data Center Infrastructure",
        "Power Management",
        "Cooling & Airflow",
        "Fire Suppression",
        "Physical Security",
      ],
      overview:
        "Visiting the PLDT Data Center gave me a rare, behind-the-scenes look at the physical infrastructure that keeps modern networks and enterprise systems running reliably. One interesting detail right off the bat was learning that even Smart operates simply as a tenant within the facility. Throughout the tour, the staff walked us through the strict engineering standards required to maintain uptime, protect sensitive hardware, and ensure security at every level.",
      learnings: [
        {
          number: "01",
          title: "Cable Management & Electromagnetic Interference",
          summary:
            "A major technical takeaway was the strict physical separation between power and data cabling:",
          points: [
            {
              label: "Under-Floor Power vs. Overhead Data",
              detail:
                "Power supply lines are routed beneath a 45 cm raised floor, while data cables are positioned overhead.",
            },
            {
              label: "Preventing Signal Disruption",
              detail:
                "Power and data lines cannot be placed together because electrical power generates electromagnetic interference (EMI), which can disrupt and degrade data transmission.",
            },
          ],
        },
        {
          number: "02",
          title: "Power Redundancy & UPS Systems",
          summary:
            "Continuous, clean power is critical for data center operations:",
          points: [
            {
              label: "Primary and Secondary Redundancy",
              detail:
                "The facility utilizes both primary and secondary Uninterruptible Power Supply (UPS) systems to ensure zero downtime during power transitions.",
            },
            {
              label: "Power Conditioning",
              detail:
                "Each UPS includes a rectifier and an inverter, which work together to filter fluctuating electricity and deliver a stable, clean power output to the servers.",
            },
            {
              label: "Battery Lifecycles",
              detail:
                "We learned about the maintenance differences between battery technologies—lead-acid batteries typically need to be replaced every 5 to 7 years, whereas lithium-ion batteries last around 10 years.",
            },
          ],
        },
        {
          number: "03",
          title: "Cooling & Airflow Management",
          summary:
            "Keeping thousands of servers at optimal operating temperatures requires precision:",
          points: [
            {
              label: "Controlled Airflow",
              detail:
                "The staff explained how airflow is carefully directed throughout the server rooms to maximize cooling efficiency and prevent hot spots.",
            },
            {
              label: "DX-Type Air Conditioning",
              detail:
                "The facility uses Direct Expansion (DX) air conditioning units to maintain consistent temperature and humidity levels.",
            },
          ],
        },
        {
          number: "04",
          title: "Fire Suppression & Physical Security",
          summary:
            "Protecting the facility from both environmental hazards and unauthorized access is a top priority:",
          points: [
            {
              label: "Gas-Based Fire Suppression",
              detail:
                "Unlike standard buildings, the data center does not use water sprinklers, as water would destroy the electronic equipment. Instead, it uses a gas fire suppressant.",
            },
            {
              label: "Cross-Zone Detection & Triggering",
              detail:
                "Smoke and fire sensors operate on a cross-zone connection to prevent false alarms. Once triggered, the system provides a 15-second countdown before releasing the gas suppressant.",
            },
            {
              label: "7 Layers of Security",
              detail:
                "Physical access to the servers is tightly controlled through 7 distinct layers of security, ensuring that only authorized personnel can reach critical infrastructure.",
            },
          ],
        },
      ],
      reflection: [
        "Seeing the PLDT Data Center in person gave me a much deeper appreciation for the hardware and infrastructure side of IT. As students and developers, it is easy to take cloud services and stable internet connections for granted, forgetting the massive amount of engineering—from 45 cm raised floors and electromagnetic shielding to redundant UPS units and gas-based fire suppression—that goes into keeping systems online 24/7.",
        "This visit broadened my perspective beyond just software and code, reminding me that reliable technology depends on well-designed physical infrastructure, redundancy, and strict security protocols.",
      ],
      photos: [
        {
          src: "/pldt/photo-1.jpg",
          alt: "Group photo at VITRO Davao ePLDT Data Center",
          caption: "Group photo inside VITRO Davao — ePLDT.",
          tag: "VITRO ePLDT",
          objectPosition: "center 40%",
        },
        {
          src: "/pldt/photo-3.jpg",
          alt: "Students attending the educational tour session at PLDT Innolab",
          caption: "Technical briefing and learning session at PLDT Innolab.",
          tag: "PLDT INNOLAB",
          objectPosition: "center 35%",
        },
        {
          src: "/pldt/photo-2.jpg",
          alt: "Students standing outside the PLDT Smart Davao building",
          caption: "Outside the PLDT / Smart facility during the educational tour.",
          tag: "PLDT SMART",
          fit: "contain",
        },
      ],
    },
  ] as TourJournalEntry[],

  tourCertificates: [
    {
      id: "davao-educational-tour-2026",
      title: "Certificate of Completion — Educational Tour in Davao",
      recipient: "Alfonz Viene R. Toong",
      issuer: "World of Adventures Travel and Tours",
      date: "November 25, 2026",
      location: "Davao City, Philippines",
      category: "Verified Credential",
      companies: ["Jairosoft Inc.", "PLDT VITRO Inc."],
      description:
        "Awarded for active participation, sincere effort, and meaningful attendance upon completing the Educational Tour in Davao City, covering industry visits to PLDT VITRO Inc. and Jairosoft Inc.",
      image: "/certificates/educational-tour-certificate.jpg",
    },
  ] as TourCertificateItem[],

  tourDocuments: [
    {
      id: "hcdc-learning-journal-cover",
      title: "HCDC Learning Journal — Cover",
      category: "Learning Journal",
      tag: "JOURNAL COVER",
      subtitle: "Holy Cross of Davao College, Inc.",
      description:
        "Official HCDC Educational Tour Learning Journal booklet cover bearing Alfonz Viene R. Toong's name and contact details.",
      image: "/documents/hcdc-learning-journal-cover.jpg",
      orientation: "portrait",
    },
    {
      id: "jairosoft-journal-notes",
      title: "Jairosoft Inc. — Handwritten Notes",
      category: "Learning Journal",
      tag: "JAIROSOFT NOTES",
      subtitle: "Original Learning Journal Page",
      description:
        "Handwritten company visit notes covering Bubble full-stack development, AI as a productivity assistant with Claude flowcharts, persistence, communication, and Jairosoft's R&D focus.",
      image: "/documents/jairosoft-journal-notes.jpg",
      orientation: "portrait",
    },
    {
      id: "pldt-journal-notes",
      title: "PLDT Data Center — Handwritten Notes",
      category: "Learning Journal",
      tag: "PLDT NOTES",
      subtitle: "Original Learning Journal Page",
      description:
        "Handwritten company visit notes documenting Smart tenancy & NFV, 45 cm raised-floor power vs. overhead data cabling, EMI, DX cooling, gas fire suppression, redundant UPS, and 7 layers of security.",
      image: "/documents/pldt-journal-notes.jpg",
      orientation: "portrait",
    },
    {
      id: "tour-evaluation-survey",
      title: "Educational Tour / Trip Evaluation Survey",
      category: "Survey & Permit",
      tag: "SURVEY PROOF",
      subtitle: "HCDC Google Forms · Response Recorded",
      description:
        "Submission confirmation screenshot verifying completion of the Holy Cross of Davao College Educational Tour/Trip Evaluation Survey.",
      image: "/documents/tour-evaluation-survey.png",
      orientation: "landscape",
    },
    {
      id: "final-exam-permit",
      title: "Validated Final Examination Permit",
      category: "Survey & Permit",
      tag: "VALIDATED PERMIT",
      subtitle: "HCDC · BSIT 3 · 1st Sem 2026–2027",
      description:
        "Official Holy Cross of Davao College Final Examination Permit Slip for Alfonz Viene Racsa Toong (BSIT/3), stamped VALIDATED.",
      image: "/documents/final-exam-permit.jpg",
      orientation: "portrait",
    },
  ] as TourDocumentItem[],
};

export type PortfolioData = typeof portfolioData;
