export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  score: string;
  coursework: string[];
};

export const profile = {
  handle: "balaji",
  name: "Bhupati Balaji Naidu",
  role: "Full Stack Developer",
  tagline: "Full Stack Developer | React.js · Next.js · Node.js · FastAPI",
  bio: [
    "I'm a Computer Science and Engineering graduate with hands-on experience building full-stack applications, integrating APIs, designing databases, and developing responsive web interfaces. I enjoy working across frontend and backend systems and turning ideas into practical applications.",
    "During my internship at Botivate Services LLP, I worked on hospital management workflows, PostgreSQL database migrations via Supabase, and Meta WhatsApp Business API integrations—while setting up dev and staging environments for reliable production releases.",
  ],
  highlights: [
    "Full Stack Developer Intern at Botivate Services LLP",
    "Experienced with React.js, Next.js, TypeScript, Python, FastAPI, and PostgreSQL",
    "Worked on hospital management workflows, database migration, and WhatsApp Business API integrations",
    "Interested in building scalable web applications and exploring AI-powered tools",
  ],
  experience: {
    role: "Full Stack Developer Intern",
    company: "Botivate Services LLP",
    period: "January 2026 – July 2026",
    location: "Raipur, India",
    highlights: [
      "Designed normalized PostgreSQL schemas using Supabase and migrated 3+ legacy Google Sheets workflows into a centralized database.",
      "Integrated the Meta WhatsApp Business API and developed Supabase scripts and webhooks for real-time notifications and data synchronization.",
      "Refactored the frontend and backend architecture of a Hospital Management System and delivered responsive desktop and mobile interfaces.",
      "Set up separate development and staging environments and performed end-to-end API and UI validation before production releases.",
    ],
  } satisfies ExperienceItem,
  education: {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Shri Shankaracharya Institute of Professional Management and Technology",
    period: "2022 – 2026",
    score: "CGPA: 7.61",
    coursework: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management Systems",
      "Object-Oriented Programming",
      "Computer Networks",
    ],
  } satisfies EducationItem,
  certifications: ["IIT Bombay — Cloud Computing (AWS) Workshop"],
  contactNote:
    "I'm interested in opportunities where I can contribute to building useful software, learn from experienced developers, and grow as a full-stack engineer.",
  email: "bhupatibalajinaidu@gmail.com",
  links: {
    github: "https://github.com/", // TODO: replace with your GitHub profile URL
    linkedin: "https://www.linkedin.com/", // TODO: replace with your LinkedIn profile URL
  },
};
