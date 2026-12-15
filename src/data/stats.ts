export type Stat = {
  label: string;
  value: number;
  suffix?: string;
};

export const stats: Stat[] = [
  { label: "legacy workflows migrated to PostgreSQL", value: 3, suffix: "+" },
  { label: "months full-stack internship", value: 7 },
  { label: "technologies across full-stack & AI", value: 24, suffix: "+" },
];
