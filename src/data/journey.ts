export interface JourneyEntry {
  id: string;
  period: string;
  title: string;
  detail: string;
  kind: "education" | "milestone" | "certification";
}

export const journeyEntries: JourneyEntry[] = [
  {
    id: "btech-parul",
    period: "2023-2027",
    title: "B.Tech CSE, Parul University",
    detail: "Final-year B.Tech CSE student targeting SDE roles.",
    kind: "education",
  },
  {
    id: "sih-2025",
    period: "2025",
    title: "Smart India Hackathon 2025",
    detail: "Team leader, Code Expert Hackathon Team, top 44 of 1200+ teams.",
    kind: "milestone",
  },
  {
    id: "tech-expo-2026",
    period: "2026",
    title: "Tech Expo 2026",
    detail: "Project lead, InsightForge Team, rated 9.1/10 by 709 reviewers.",
    kind: "milestone",
  },
];

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date?: string;
}

export const certifications: Certification[] = [
  {
    id: "cisco-ai-dl-gan",
    title: "AI Fundamentals with Deep Learning & GANs",
    issuer: "Cisco",
    date: "Sep 2025",
  },
  {
    id: "ibm-ai-fundamentals",
    title: "AI Fundamentals",
    issuer: "IBM SkillsBuild",
  },
  {
    id: "aws-cloud-foundations",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
  },
];
