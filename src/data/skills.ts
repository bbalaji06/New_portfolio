export type SkillIconKey =
  | "react"
  | "nextjs"
  | "javascript"
  | "html5"
  | "css"
  | "tailwind"
  | "nodejs"
  | "express"
  | "python"
  | "fastapi"
  | "rest"
  | "mongodb"
  | "postgresql"
  | "supabase"
  | "git"
  | "github"
  | "postman"
  | "scikitlearn"
  | "pandas"
  | "gemini"
  | "llm";

export type SkillItem = {
  name: string;
  icon: SkillIconKey;
};

export type CategoryIconKey = "frontend" | "backend" | "database" | "ai";

export type SkillGroup = {
  category: string;
  icon: CategoryIconKey;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend Development",
    icon: "frontend",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "JavaScript", icon: "javascript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    category: "Backend Development",
    icon: "backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "REST APIs", icon: "rest" },
    ],
  },
  {
    category: "Database & Tools",
    icon: "database",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Postman", icon: "postman" },
    ],
  },
  {
    category: "AI & Machine Learning",
    icon: "ai",
    items: [
      { name: "Python", icon: "python" },
      { name: "Scikit-learn", icon: "scikitlearn" },
      { name: "Pandas", icon: "pandas" },
      { name: "Gemini API", icon: "gemini" },
      { name: "LLM Integration", icon: "llm" },
    ],
  },
];

export type WorkflowStep = {
  label: string;
  key: "plan" | "develop" | "test" | "deploy";
};

export const developmentWorkflow: WorkflowStep[] = [
  { label: "Plan", key: "plan" },
  { label: "Develop", key: "develop" },
  { label: "Test", key: "test" },
  { label: "Deploy", key: "deploy" },
];
