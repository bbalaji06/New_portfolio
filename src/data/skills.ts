export type SkillGroup = {
  category: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "JavaScript (ES6+)", "TypeScript", "C++"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Zustand"],
  },
  {
    category: "Backend & AI",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Pydantic",
      "Prisma ORM",
      "JWT",
      "Redis",
      "Google Gemini API",
      "LLM Integration",
    ],
  },
  {
    category: "Databases & Tools",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Supabase",
      "Git",
      "GitHub",
      "Vercel",
      "Render",
      "npm",
      "MongoDB Compass",
    ],
  },
];
