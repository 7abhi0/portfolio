export interface Profile {
  name: string;
  headline: string;
  education: string;
  targetRole: string;
  pitch: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  resumeUrl: string;
  siteUrl: string;
}

export const profile: Profile = {
  name: "Abhishek Rajpurohit",
  headline: "Full-stack developer",
  education: "Final-year B.Tech CSE, Parul University (2023-2027)",
  targetRole: "Targeting SDE roles",
  pitch:
    "Full-stack developer building AI-powered web apps with React, Node.js and MongoDB.",
  email: "rajabhijeetsingh00@gmail.com",
  phone: "+91 7357490359",
  linkedin: "https://www.linkedin.com/in/abhishek-00rajpurohit/",
  github: "https://github.com/7abhi0",
  resumeUrl: "/resume.pdf",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://abhishek-rajpurohit.vercel.app"
  ).replace(/\/+$/, ""),
};
