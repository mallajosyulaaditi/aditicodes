/**
 * TECH STACK — edit names, groups and levels.
 *
 * Levels describe honest familiarity, not mastery:
 *   "working"   — used in real projects
 *   "familiar"  — used or studied, comfortable with the basics
 *   "exploring" — currently learning
 * Change any level as you grow.
 */

export type Level = "working" | "familiar" | "exploring";

export type SkillGroup = {
  id: string;
  name: string;
  blurb: string;
  skills: { name: string; level: Level }[];
};

export const levelLabel: Record<Level, string> = {
  working: "Used in projects",
  familiar: "Familiar",
  exploring: "Exploring",
};

export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    name: "AI & Computer Vision",
    blurb: "Teaching models to see, and checking what they actually learned.",
    skills: [
      { name: "Deep Learning", level: "working" },
      { name: "Computer Vision", level: "working" },
      { name: "CNNs", level: "working" },
      { name: "Vision Transformers", level: "working" },
      { name: "Transfer Learning", level: "working" },
      { name: "Multi-task Learning", level: "working" },
      { name: "Machine Learning", level: "familiar" },
      { name: "TensorFlow", level: "familiar" },
    ],
  },
  {
    id: "data",
    name: "Data Science",
    blurb: "Shaping, inspecting and plotting data.",
    skills: [
      { name: "NumPy", level: "familiar" },
      { name: "Pandas", level: "familiar" },
      { name: "Matplotlib", level: "familiar" },
    ],
  },
  {
    id: "languages",
    name: "Programming Languages",
    blurb: "The everyday tools.",
    skills: [
      { name: "Python", level: "working" },
      { name: "JavaScript", level: "working" },
      { name: "Java", level: "working" },
      { name: "C", level: "familiar" },
    ],
  },
  {
    id: "frontend",
    name: "Frontend Development",
    blurb: "Interfaces people actually use.",
    skills: [
      { name: "React", level: "working" },
      { name: "HTML", level: "working" },
      { name: "CSS", level: "working" },
      { name: "Bootstrap", level: "familiar" },
    ],
  },
  {
    id: "backend",
    name: "Backend & Databases",
    blurb: "APIs, auth and persistence.",
    skills: [
      { name: "Node.js", level: "working" },
      { name: "Express.js", level: "working" },
      { name: "MongoDB", level: "working" },
      { name: "Redis", level: "working" },
      { name: "JWT", level: "working" },
      { name: "REST APIs", level: "working" },
      { name: "Elasticsearch", level: "familiar" },
      { name: "RabbitMQ", level: "familiar" },
    ],
  },
  {
    id: "tools",
    name: "Tools & Infrastructure",
    blurb: "Shipping and collaborating.",
    skills: [
      { name: "Git", level: "working" },
      { name: "GitHub", level: "working" },
      { name: "Docker", level: "exploring" },
      { name: "Jenkins", level: "exploring" },
      { name: "Kubernetes", level: "exploring" },
      { name: "AWS", level: "exploring" },
    ],
  },
];
