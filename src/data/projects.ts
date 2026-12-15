export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  live?: string;
  repo?: string;
  image?: string; // TODO: add screenshot path under /public/projects/
};

export const projects: Project[] = [
  {
    title: "AI Trip Planner",
    subtitle: "Featured Project",
    description:
      "TODO: Add your AI Trip Planner project description.",
    highlights: [
      "TODO: Add key features or architecture highlights for AI Trip Planner.",
    ],
    stack: ["React", "TypeScript", "AI"], // TODO: update with actual tech stack
    repo: "https://github.com/bbalaji06/Trip-Planner",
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
    repo: "https://github.com/bbalaji06/Lynq",
  },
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
    repo: "https://github.com/bbalaji06/Text2SQL",
  },
];
