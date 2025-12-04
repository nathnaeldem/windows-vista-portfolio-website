import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    title: "Crypto Lottery Platform",
    description: "A transparent and decentralized lottery website built on blockchain technology ensuring fair play and instant payouts.",
    tech: ["Solidity", "React", "Web3.js", "Smart Contracts"],
    year: "2024"
  },
  {
    title: "Self-Custody Wallet",
    description: "Secure non-custodial crypto wallet application allowing users full control over their private keys and digital assets.",
    tech: ["React Native", "TypeScript", "Ethers.js", "Blockchain"],
    year: "2024"
  },
  {
    title: "AI Agreement Generator",
    description: "Intelligent legal tech tool that uses AI to generate customized legal agreements and contracts automatically.",
    tech: ["Python", "OpenAI API", "React", "FastAPI"],
    year: "2023"
  },
  {
    title: "Sales Tracking App",
    description: "Comprehensive mobile application for real-time sales monitoring, inventory tracking, and performance analytics.",
    tech: ["Flutter", "Firebase", "Dart", "Analytics"],
    year: "2023"
  },
  {
    title: "AI Content Generator",
    description: "Social media tool that leverages AI to create informative and engaging content strategies and posts.",
    tech: ["Next.js", "Gemini API", "Node.js", "Tailwind"],
    year: "2024"
  },
  {
    title: "Telegram Mini Game",
    description: "Interactive casual game built as a Telegram Mini App, integrated directly into the messaging platform.",
    tech: ["JavaScript", "HTML5", "Telegram API", "Node.js"],
    year: "2024"
  }
];

export const SKILLS: Skill[] = [
  {
    category: "Frontend",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Redux", "D3.js"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Python", "Solidity", "PostgreSQL", "MongoDB", "GraphQL"]
  },
  {
    category: "Mobile & Tools",
    items: ["React Native", "Flutter", "Docker", "AWS", "Git", "Linux"]
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com/nathnaeldem",
  linkedin: "https://www.linkedin.com/in/nathnael-demeke-88042b393/",
  email: "mailto:nathnael@example.com",
  twitter: "https://twitter.com/nathnael"
};