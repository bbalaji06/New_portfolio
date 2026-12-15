export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  live?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Text2SQL",
    subtitle: "Natural Language to PostgreSQL",
    description:
      "A full-stack application that converts natural-language questions into PostgreSQL queries with plain-English explanations.",
    highlights: [
      "Built a FastAPI backend with separate routes, services, and utility layers and an /api/convert endpoint.",
      "Used Pydantic for request validation and returned generated SQL alongside plain-English explanations.",
      "Built reusable React components for schema input, question input, and SQL output, tested against timeouts and invalid schemas.",
    ],
    stack: ["Python", "FastAPI", "React.js", "PostgreSQL", "Google Gemini", "Pydantic"],
    repo: "https://github.com/", // TODO: replace with Text2SQL repository URL
  },
  {
    title: "Lynq",
    subtitle: "Real-Time Video Conferencing",
    description:
      "A full-stack video conferencing application supporting instant and scheduled meetings, screen sharing, and recording.",
    highlights: [
      "Built and deployed with Next.js 14, TypeScript, Tailwind CSS, and Next.js Server Actions.",
      "Integrated Clerk authentication with protected routes and UUID-based meeting rooms.",
      "Used the GetStream Video SDK for real-time video, audio, screen sharing, and meeting recording.",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Clerk", "GetStream"],
    repo: "https://github.com/", // TODO: replace with Lynq repository URL
  },
  {
    title: "Hospital Management System",
    subtitle: "Botivate Services LLP · Internship",
    description:
      "Refactored full-stack architecture, centralized legacy spreadsheet workflows into PostgreSQL, and integrated real-time WhatsApp notifications.",
    highlights: [
      "Designed normalized PostgreSQL schemas using Supabase and migrated 3+ legacy Google Sheets workflows.",
      "Integrated Meta WhatsApp Business API with Supabase scripts and webhooks for real-time synchronization.",
      "Delivered responsive desktop and mobile interfaces with dev/staging validation before production releases.",
    ],
    stack: ["React.js", "TypeScript", "PostgreSQL", "Supabase", "WhatsApp API"],
  },
];
