
import {
  Brain,
  Braces,
  Code2,
  Database,
  Globe,
  Laptop,
  Mail,
  MapPin,
  PhoneCall,
  Sparkles,
  Workflow,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa6";

import {
  SiDjango,
  SiExpress,
  SiFastapi,
  SiGit,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiMongodb,
} from "react-icons/si";

import type {
  AchievementItem,
  ContactItem,
  ProjectItem,
  SectionId,
  SkillCategory,
  TimelineItem,
} from "@/types/portfolio";

// Navigation sections
export const sectionIds: SectionId[] = [
  "home",
  "about",
  "skills",
  "projects",
  "ongoing-projects",
  "experience",
  "achievements",
  "education",
  "contact",
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "ongoing-projects", label: "Ongoing Projects" },
  { id: "experience", label: "Training" },
  { id: "achievements", label: "Certificates" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

// Hero roles
export const heroRoles = [
  "AI/ML Engineer",
  "Web & App Developer",
  "Explorer | Developer | Tech Enthusiast",
] as const;

// Verified profile highlights
export const aboutStats = [
  { label: "B.Tech Year", value: 3, suffix: "rd" },
  { label: "Expected Graduation", value: 2028, suffix: "" },
] as const;

// Skills
export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Programming languages used in academic and practical projects.",
    accent: "from-sky-100 via-indigo-50 to-violet-50",
    icon: Braces,
    skills: [
      { name: "Java", icon: Braces },
      { name: "JavaScript", icon: Code2 },
      { name: "Python", icon: SiPython },
    ],
  },
  {
    title: "Frontend Development",
    description: "Technologies for building web interfaces and responsive applications.",
    accent: "from-cyan-100 via-sky-50 to-blue-50",
    icon: Code2,
    skills: [
      { name: "HTML5", icon: Braces },
      { name: "CSS3", icon: Globe },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "React.js", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    title: "Backend Development",
    description: "Server-side development, APIs, and application integration.",
    accent: "from-emerald-100 via-teal-50 to-cyan-50",
    icon: Laptop,
    skills: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Django", icon: SiDjango },
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Machine learning concepts, data analysis, and AI-powered applications.",
    accent: "from-violet-100 via-purple-50 to-indigo-50",
    icon: Brain,
    skills: [
      { name: "Machine Learning", icon: Brain },
      { name: "Generative AI", icon: Sparkles },
      { name: "Scikit-learn", icon: Brain },
      { name: "Random Forest", icon: Workflow },
      { name: "Linear Regression", icon: Workflow },
      { name: "Decision Trees", icon: Workflow },
      { name: "Data Preprocessing", icon: Database },
      { name: "Exploratory Data Analysis", icon: Database },
      { name: "Model Evaluation", icon: Brain },
    ],
  },
  {
    title: "Databases",
    description: "Relational and document-oriented database technologies.",
    accent: "from-amber-100 via-orange-50 to-rose-50",
    icon: Database,
    skills: [
      { name: "SQL", icon: Database },
      { name: "MySQL", icon: SiMysql },
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: Database },
      { name: "Firebase", icon: Database },
    ],
  },
  {
    title: "Tools & Libraries",
    description: "Development tools, data libraries, and project technologies.",
    accent: "from-blue-100 via-indigo-50 to-purple-50",
    icon: Laptop,
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: Code2 },
      { name: "Jupyter Notebook", icon: Laptop },
      { name: "Streamlit", icon: Globe },
      { name: "NumPy", icon: Database },
      { name: "Pandas", icon: Database },
      { name: "Matplotlib", icon: Globe },
      { name: "Seaborn", icon: Globe },
      { name: "Stability AI API", icon: Sparkles },
    ],
  },
];

// Project filters
export const projectFilters = [
  "all",
  "ai",
  "web",
  "full stack",
  "mobile",
  "others",
] as const;

// Completed and ongoing projects
export const projectItems: ProjectItem[] = [
  {
    name: "GetMedGo",
    category: "mobile",
    status: "completed",
    description:
      "An AI-powered healthcare mobile application that helps users scan prescriptions, extract medicine details, explore medicine information, and interact with an AI assistant. It also provides scan history and prescription report features.",
    techStack: [
      "React Native",
      "Expo SDK 57",
      "Expo Router",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Google Gemini API",
      "OpenAI API",
      "REST API",
      "Expo Image Picker",
      "Expo FileSystem",
      "Expo EAS",
    ],
    features: [
      "Capture prescriptions using a camera or select images from the gallery.",
      "Use AI to extract medicine names, dosage, frequency, duration, and instructions.",
      "Ask medicine-related questions through an AI assistant.",
      "Explore medicine information.",
      "Access previous prescription scans through scan history.",
      "Generate prescription reports.",
      "Use a separate backend for API handling and AI integration.",
    ],
    image: "/projects/getmedgo/cover.jpeg",
    gallery: [
      "/projects/getmedgo/cover.jpeg",
      "/projects/getmedgo/prescription.jpeg",
      "/projects/getmedgo/prescription1.jpeg",
      "/projects/getmedgo/prescription2.jpeg",
      "/projects/getmedgo/prescription3.jpeg",
      "/projects/getmedgo/chatbot.jpeg",
      "/projects/getmedgo/history.jpeg",
      "/projects/getmedgo/pdf.jpeg",
      "/projects/getmedgo/pdf1.jpeg",
      "/projects/getmedgo/about.jpeg",
      "/projects/getmedgo/website.png",
      "/projects/getmedgo/website1.png",
      "/projects/getmedgo/website2.png",
    ],
    github: "https://github.com/gpshubham2805/GetMedGo",
    live: "https://getmedgo-official.netlify.app/",
  },
  {
    name: "AI Image Generator",
    category: "ai",
    status: "completed",
    description:
      "An AI-powered web application that transforms text prompts into images using Stable Diffusion models through the Stability AI API.",
    techStack: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Stability AI API",
      "Google Fonts",
    ],
    features: [
      "Enter text prompts to generate AI images.",
      "Select an available image-generation model.",
      "Display generated images in the application.",
      "Show loading feedback during image generation.",
      "Handle input validation and API errors.",
      "Provide a responsive interface with dark mode.",
    ],
    image: "/projects/ai-image-generator/ai-cover.png",
    gallery: [
      "/projects/ai-image-generator/ai-cover.png",
      "/projects/ai-image-generator/ai-cover2.png",
      "/projects/ai-image-generator/ai-search.png",
      "/projects/ai-image-generator/ai-search-2.png",
      "/projects/ai-image-generator/ai-search3.png",
      "/projects/ai-image-generator/ai-search-4.png",
    ],
    github: "https://github.com/gpshubham2805/text-to-image-generator-by-shubham",
    live: "https://text-to-image-generator-by-shubham.vercel.app/",
  },
  {
    name: "House Price Prediction System",
    category: "ai",
    status: "completed",
    description:
      "A machine learning project using the Ames Housing Dataset to explore housing data, compare regression models, and predict residential property prices through an interactive Streamlit application.",
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Streamlit",
    ],
    features: [
      "Clean and preprocess housing data.",
      "Perform exploratory data analysis.",
      "Analyze features and outliers.",
      "Compare Linear Regression, Decision Tree, and Random Forest models.",
      "Enter property details through an interactive dashboard.",
      "Generate predicted property prices.",
      "Display property summaries and analytics.",
    ],
    image: "/projects/house-price-prediction/house-cover.png",
    gallery: [
      "/projects/house-price-prediction/house-cover.png",
      "/projects/house-price-prediction/house1.png",
      "/projects/house-price-prediction/house2.png",
      "/projects/house-price-prediction/house3.png",
      "/projects/house-price-prediction/house4.png",
    ],
    github: "https://github.com/gpshubham2805/HouseIQ-AI-Powered-House-Price-Prediction",
    live: "https://houseiq-ai-powered-house-price-prediction.streamlit.app/",
  },
  {
    name: "AAROGYA-HUB",
    category: "full stack",
    status: "completed",
    description:
      "A telemedicine kiosk and consultation platform designed to support patient workflows, specialist consultations, and digital healthcare services.",
    techStack: [],
    features: [
      "Patient registration and kiosk queue workflows.",
      "Patient vitals and consultation progress views.",
      "Specialist console and doctor profile interfaces.",
      "Consultation room and live consultation interface.",
      "Digital prescription workflow.",
      "Administrative portal and analytics views.",
    ],
    image: "/projects/aarogya-hub/ah-cover.png",
    gallery: [
      "/projects/aarogya-hub/ah-cover.png",
      "/projects/aarogya-hub/ah2.png",
      "/projects/aarogya-hub/ah3.png",
      "/projects/aarogya-hub/ah4.png",
      "/projects/aarogya-hub/ah5.png",
      "/projects/aarogya-hub/ah6.png",
      "/projects/aarogya-hub/ah7.png",
      "/projects/aarogya-hub/ah8.png",
      "/projects/aarogya-hub/ah9.png",
    ],
    github: "https://github.com/gpshubham2805/AAROGYA-HUB",
    live: "https://aarogya-hub.vercel.app/",
  },
  {
    name: "Let's Share",
    category: "full stack",
    status: "ongoing",
    description:
      "A cross-platform file-sharing platform in development, intended to help users transfer files between mobile devices and computers without relying on cables or cloud uploads for nearby transfers.",
    techStack: [],
    features: [
      "Cross-platform file sharing through a browser-based experience.",
      "Nearby device discovery and QR-code-based connection.",
      "Local network file-transfer workflow.",
      "Support for multiple files and formats.",
      "Transfer progress, speed, and estimated time display.",
      "Pause, resume, retry, and receiver approval workflows.",
      "Transfer history.",
    ],
    // Let's Share
    image: "/projects/letsshare/lets-share-logo.png",
  },
  {
    name: "MiloDuur",
    category: "full stack",
    status: "ongoing",
    description:
      "A global travel and discovery platform in development, combining interactive world exploration, destination discovery, travel information, and AI-powered experiences.",
    techStack: [
      "React 19",
      "TypeScript",
      "TanStack Start",
      "Tailwind CSS 4",
      "Three.js",
      "React Three Fiber",
      "MapLibre GL",
      "Neon PostgreSQL",
      "Better Auth",
      "Drizzle ORM",
      "Resend",
      "Vite",
    ],
    features: [
      "Interactive 3D globe.",
      "World map and exploration experience.",
      "Destination discovery.",
      "World Now global information section.",
      "AI World experiences.",
      "Weather information.",
      "Journey features.",
      "User registration, login, and password recovery.",
      "Profile management.",
    ],
    // MiloDuur
    image: "/projects/miloduur/miloduur-logo.png",
  },
];

// Training and practical experience
export const experienceItems: TimelineItem[] = [
  {
    company: "IBM Career Education Program (PBEL)",
    role: "Generative AI – IBM Summer Training",
    duration: "Summer 2025",
    description:
      "Completed a summer training program focused on Generative AI and web development. Built an AI text-to-image generator website using diffusion-based image generation through the Stability AI API.",
    technologies: [
      "HTML5",
      "Tailwind CSS",
      "JavaScript",
      "Stability AI API",
      "Google Fonts",
      "Web Development",
    ],
    highlights: [
      "Developed an AI text-to-image generator website.",
      "Worked with text prompts and AI-powered image generation.",
      "Explored web development fundamentals and practical AI integration.",
      "Project guide: Mr. Harendra Singh.",
    ],
  },
  {
    company: "IIHMF, Motilal Nehru National Institute of Technology (MNNIT), Prayagraj",
    role: "AIML Summer Training 2026",
    duration: "5 June 2026 – 6 July 2026",
    description:
      "Completed practical training in Artificial Intelligence and Machine Learning, covering Python, data analysis, supervised learning, regression models, and model evaluation. Worked on a residential property price prediction project.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Streamlit",
      "Machine Learning",
    ],
    highlights: [
      "Studied data preprocessing and exploratory data analysis.",
      "Worked with Linear Regression, Decision Tree, and Random Forest models.",
      "Contributed to a House Price Prediction System using the Ames Housing Dataset.",
      "Project guide: Mr. Subhas Chaganti.",
    ],
  },
];

// Certificates and achievements
export const achievementItems: AchievementItem[] = [
  {
    title: "PBEL Equivalent to Virtual Internship – Generative AI",
    description:
      "Completed the PBEL Generative AI program through the IBM Developer Skills Network and IBM Career Education Program.",
    date: "3 August 2025",
    organization: "IBM Developer Skills Network / IBMmooc",
    certificateImage: "/projects/certificates/ibm-certificate.jpeg",
    category: "certification",
  },
  {
    title: "Smart India Hackathon – Internal Round Selection",
    description:
      "Selected in the internal round of the Smart India Hackathon for AAROGYA-HUB, a proposed offline-first telemedicine kiosk system designed to improve healthcare accessibility in rural areas through digital consultations, patient management, and reliable offline functionality.",
    date: "2026",
    organization: "Smart India Hackathon",
    certificateImage: "/projects/certificates/sih-certificate.jpeg",
    category: "other",
  },
  {
    title:
      "Summer Internship Programme on Artificial Intelligence and Machine Learning",
    description:
      "Certificate issued for completion of the Artificial Intelligence and Machine Learning summer programme.",
    date: "5 June 2026 – 6 July 2026",
    organization:
      "Innovation & Incubation Hub MNNIT Foundation (IIHMF), MNNIT Allahabad",
    certificateImage: "/projects/certificates/mnnit-certificate.jpeg",
    category: "training",
  },
  
{
  title: "Python – Certificate of Completion",
  description:
    "Completed the Python course offered through GUVI.",
  date: "24 July 2025",
  organization: "GUVI (GUVI HCL)",
  certificateImage: "/projects/certificates/guvi-certificate.png",
  category: "certification",
},

  {
    title: "Introduction to Generative AI Studio",
    description:
      "Completed a Generative AI Studio course on Simplilearn SkillUp, powered by Google Cloud.",
    date: "8 December 2026",
    organization: "Simplilearn SkillUp",
    certificateImage:
      "/projects/certificates/generative-ai-studio-certificate.png",
    category: "certification",
  },
  {
    title: "Communication Skills Course",
    description:
      "Completed a communication skills course.",
    date: "8 December 2026",
    organization: "Simplilearn SkillUp",
    certificateImage:
      "/projects/certificates/communication-skill-certificate.png",
    category: "other",
  },
];

// Education
export const educationItems = [
  {
    degree: "Bachelor of Technology (B.Tech)",
    specialization:
      "Computer Science and Engineering – Artificial Intelligence and Machine Learning (AIML)",
    institution: "United College of Engineering & Research, Naini, Prayagraj",
    university:
      "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
    status: "Currently Pursuing",
    duration: "Academic Session: 2024–2028",
    expectedGraduation: "2028",
  },
  {
    degree: "Intermediate (Class XII)",
    specialization: "Physics, Chemistry and Mathematics (PCM)",
    institution: "Maharishi Vidya Mandir",
    university: "Central Board of Secondary Education (CBSE)",
    status: "Completed",
    duration: "2024",
  },
  {
    degree: "High School (Class X)",
    institution: "Maharishi Vidya Mandir",
    university: "Central Board of Secondary Education (CBSE)",
    status: "Completed",
    duration: "2022",
  },
] as const;

// Contact details
export const contactItems: ContactItem[] = [
  {
    label: "GitHub",
    value: "github.com/gpshubham2805",
    href: "https://github.com/gpshubham2805",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/shubham-shukla-65714231b",
    href: "https://www.linkedin.com/in/shubham-shukla-65714231b",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    value: "gpshubham69@gmail.com",
    href: "mailto:gpshubham69@gmail.com",
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91 91619 82344",
    href: "tel:+919161982344",
    icon: PhoneCall,
  },
  {
    label: "Location",
    value: "Prayagraj, Uttar Pradesh, India",
    href: "https://maps.google.com/?q=Prayagraj,Uttar+Pradesh,India",
    icon: MapPin,
  },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/gpshubham2805",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shubham-shukla-65714231b",
    icon: FaLinkedin,
  },
  {
    label: "Email",
    href: "mailto:gpshubham69@gmail.com",
    icon: Mail,
  },
] as const;
