export interface Project {
  id: string;
  order: number;
  name: string;
  live: string;
  description?: string;
  stack?: string[];
  repo?: string;
  accent: string;
  planetScale: number;
}

export const projects: Project[] = [
  {
    id: "kisansetu-ai",
    order: 1,
    name: "KisanSetu AI",
    live: "https://kisansetu-ai-gamma.vercel.app/dashboard",
    description:
      "AI agritech platform with role-based dashboards for 6 roles (Farmer, Buyer, Transport, Scientist, Government, Admin). 12 AI modules incl. KisanGPT voice assistant, leaf disease scanner, price forecaster, sell-vs-hold advisor, smart irrigation, bill OCR. Mandi prices, weather, crop insights, marketplace, community, crop tracking, ledger.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "AI APIs",
      "Vercel",
    ],
    accent: "#6C4CF1",
    planetScale: 1.45,
  },
  {
    id: "plagiasense",
    order: 2,
    name: "PlagiaSense",
    live: "https://plagia-sense.vercel.app/",
    description:
      "AI plagiarism detector. Analyses text for AI-generated content and plagiarism in real time, with input validation and error handling.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "AI APIs",
      "Vercel",
    ],
    accent: "#22D3EE",
    planetScale: 1.15,
  },
  {
    id: "ai-task-manager",
    order: 3,
    name: "AI Task Manager",
    live: "https://ai-task-manager-seven-gamma.vercel.app/",
    description: "Web task manager with AI-assisted features.",
    stack: undefined, // TBD
    accent: "#FF8A4C",
    planetScale: 0.92,
  },
  {
    id: "pu-tip-website",
    order: 4,
    name: "PU-TIP Website",
    live: "https://pu-tip-website.vercel.app/",
    description:
      "Website for PU-TIP (Parul University Technical & Industry Pipeline), a talent development and career readiness initiative bridging classroom learning with industry.",
    stack: undefined, // TBD
    accent: "#6C4CF1",
    planetScale: 0.76,
  },
];
