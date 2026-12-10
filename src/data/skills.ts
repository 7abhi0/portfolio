export interface SkillGroup {
  id: string;
  label: string;
  accent: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    accent: "#22D3EE",
    items: ["Java", "JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    label: "Frontend",
    accent: "#6C4CF1",
    items: ["React.js", "responsive design", "component-based architecture"],
  },
  {
    id: "backend",
    label: "Backend",
    accent: "#FF8A4C",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "MVC"],
  },
  {
    id: "databases",
    label: "Databases",
    accent: "#22D3EE",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: "tools",
    label: "Tools",
    accent: "#6C4CF1",
    items: ["Git", "GitHub", "Postman", "npm", "Vercel", "VS Code"],
  },
  {
    id: "core",
    label: "Core",
    accent: "#FF8A4C",
    items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];
