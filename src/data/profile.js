export const profile = {
  name: "Hengki Agung Prayoga",
  title: "Software Engineer — Fullstack, Backend & Mobile Developer",
  location: "Balikpapan, Indonesia",
  phone: "+62 851-5709-7707",
  email: "hengkiagng@gmail.com",
  linkedin: "https://linkedin.com/in/hengki-agung",
  linkedinLabel: "linkedin.com/in/hengki-agung",
  github: "https://github.com/HengkiAgung",
  githubLabel: "github.com/HengkiAgung",
  about:
    "Dynamic Programmer with 3+ years of experience streamlining operational workflows through innovative ERP developments in the mining sector. Specializing in Flutter, Kotlin, Laravel, and Golang, with expertise in backend architecture and mobile application design, achieving robust systems managing over 5,000 simultaneous users. Developed retail applications driving monthly transactions exceeding IDR 300 million. With a strong foundation in Informatics and a distinction in Mobile Development, poised to bring technical expertise and efficient solutions to help organizations thrive.",
};

export const roles = [
  "Software Engineer",
  "Fullstack Developer",
  "Backend Developer",
  "Mobile App Developer",
  "ERP Systems Builder",
];

export const heroStats = [
  { value: "3+", label: "Years of Experience" },
  { value: "5,000+", label: "Users Managed" },
  { value: "IDR 300M+", label: "Monthly Transactions" },
];

export const experience = [
  {
    company: "PT Karunia Armada Indonesia",
    location: "Balikpapan, Indonesia",
    role: "Programmer",
    period: "May 2025 – Present",
    points: [
      "Conducted analysis of mining business processes and developed a complete digital ecosystem to support operations at PT Karunia Armada Indonesia.",
      "Developed ERP modules covering operations, HR, HSE, engineering, SCM, asset management, and healthcare to streamline mining business workflows.",
      "Implemented scalable backend architecture to maintain stable traffic and performance for more than 5,000 active users accessing simultaneously.",
      "Designed a mobile application that is lightweight, multi-device friendly, accessible for older users, and capable of running offline to support field operations.",
    ],
  },
  {
    company: "PT Comtelindo",
    location: "Balikpapan, Indonesia",
    role: "Software Engineer",
    period: "August 2023 – May 2025",
    points: [
      "Gathering requirements, analyzing the technology stack, and designing the system based on the provided user story and company business process.",
      "Developing a retail application that handles 1,000 transactions with a total value over IDR 300 million every month.",
      "Enhanced company efficiency by developing an ERP system that automates human resource management, inventory management, and project management.",
    ],
  },
  {
    company: "PT Yoi Seafood (Bidfish.id)",
    location: "Balikpapan, Indonesia",
    role: "Website Developer (Part-time)",
    period: "August 2022 – September 2023",
    points: [
      "Developed the fish auction website using Laravel, ensuring a robust and user-friendly platform for auction-based fish sales.",
      "Provided mentorship and training to team members, helping them understand project requirements and best practices in web development.",
    ],
  },
];

export const education = [
  {
    school: "Kalimantan Institute of Technology",
    period: "2021 – 2025",
    detail: "S1 Informatics — GPA 3.72",
  },
  {
    school: "Bangkit Program, a Google-led program with GoTo and Traveloka",
    period: "Aug – Dec 2023",
    detail: "Mobile Development (Android) — Distinction Graduate, Score 94.1/100",
  },
];

export const skills = [
  "Flutter Framework",
  "Kotlin",
  "Laravel",
  "Golang",
  "MySQL",
  "PostgreSQL",
  "System Analytics",
  "System Design",
];

export const portfolio = [
  {
    name: "ERP PT Karunia Armada Indonesia",
    short: "ERP Karunia",
    url: "http://erp.karuniagroup.co.id/",
    period: "May 2025 – Present",
    stack: "Laravel, PostgreSQL, Flutter",
    tag: "Operation, HR, HSE, Engineering, SCM, Asset Management, General Affair, Catering",
    points: [
      "Conducted system analysis and developed an integrated ERP ecosystem (website, backend API, and mobile) to support mining business processes.",
      "Built the website and backend API using Laravel with PostgreSQL, implementing a 3-server architecture with PostgreSQL replication to optimize data access and performance.",
      "Designed and deployed a mobile application using Flutter, featuring offline mode with reliable synchronization, published on Google Play Store and Apple App Store.",
      "Ensured stable system performance for 5,000 registered employees, optimized for peak usage periods such as attendance and operational reporting.",
    ],
  },
  {
    name: "ERP Comtelindo",
    short: "ERP Comtelindo",
    url: "https://erp.comtelindo.com",
    period: "Aug 2023 – May 2025",
    stack: "Flutter & Laravel",
    tag: "Human Capital, Operation, Commercial, Finance, Project Management",
    points: [
      "Developed a comprehensive ERP system with modules for Human Capital, Operations, Commercial, Finance, and Project Management.",
      "Implemented employee management, attendance tracking, and request handling within the Human Capital module.",
      "Integrated inventory management, procurement, invoicing, and paycheck functionalities in the Finance module.",
    ],
  },
  {
    name: "Intynet Retail",
    short: "Intynet Retail",
    url: "https://app.intynet.id",
    period: "Jan 2024 – Jul 2024",
    stack: "Flutter & Laravel",
    tag: "Retail FTTH Management System",
    points: [
      "Provides a single interface for managing network resources and payment systems.",
      "Automates network connectivity for improved reliability and performance.",
    ],
  },
  {
    name: "ChickMed",
    short: "ChickMed",
    url: "https://github.com/HengkiAgung/chickmed-mobile.git",
    stack: "Kotlin",
    tag: "Disease Detection for Chicken",
    points: [
      "Integrated computer vision to recognize diseases from chicken poop photos.",
      "Responsible for recognizing diseases and providing solutions for farmers.",
    ],
  },
  {
    name: "SISUKMA",
    short: "SISUKMA",
    url: "https://sisukma.itk.ac.id/",
    period: "May 2023 – Jul 2023",
    stack: "Flutter & Firebase",
    tag: "Mail Management Information System",
    points: [
      "Automates the workflow for incoming and outgoing correspondence, reducing the risk of manual errors.",
      "Enables real-time tracking of mail status with notifications and reminders to prevent missed or delayed correspondence.",
    ],
  },
  {
    name: "ATG (Automatic Tank Gauging)",
    short: "ATG Monitoring",
    url: "",
    stack: "Flutter, Laravel, IoT",
    tag: "System Monitoring Statistics for Oil Tanks",
    points: [
      "Provided comprehensive data visualization, including statistics, summaries, and historical trends for each oil tank.",
      "Ensured data accuracy and reliability by integrating with ATG systems.",
    ],
  },
];

export const sideProjects = [
  {
    name: "Martplus",
    url: "https://github.com/balikpapan-dev/martplus-fe",
    stack: "Next.js, TypeScript, Go",
    description:
      "Multi-store point-of-sale and inventory system — barcode-based product entry on a Next.js/TypeScript frontend, backed by a Go REST API with Firebase auth.",
  },
  {
    name: "AI Chat API",
    url: "",
    stack: "Go, Fiber, GORM, MySQL",
    description:
      "REST API that proxies chat requests to a self-hosted Ollama LLM, streaming replies over SSE and persisting conversation history behind a clean handler → service → repository architecture.",
  },
  {
    name: "Video Conference App",
    url: "",
    stack: "Next.js, NestJS, LiveKit",
    status: "In Progress",
    description:
      "Self-hosted Zoom/Meet-style video conferencing app on LiveKit (WebRTC), with meeting scheduling, host controls, waiting room, and cloud recording.",
  },
  {
    name: "CV Tailor",
    url: "https://github.com/HengkiAgung/cv-tailor",
    stack: "Next.js",
    description: "Personal tool that tailors a CV/resume to a specific job description.",
  },
  {
    name: "Teladan Face Recognition",
    url: "https://github.com/HengkiAgung/teladan-face-recog",
    stack: "Flutter / Dart",
    description: "On-device face recognition app built with Flutter (2★).",
  },
  {
    name: "Yodi",
    url: "https://github.com/HengkiAgung/yodi",
    stack: "Flutter / Dart",
    description: "Fashion marketplace concept app, \"Your Design\" (1★).",
  },
];
