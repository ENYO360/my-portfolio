// src/data/portfolioData.js
import Me2sellLogo from "../assets/me2sell-logo.png";
import RecipePlannerLogo from "../assets/recipe-icon.png";

export const SKILLS = [
  { name: "React.js", level: 95, cat: "Frontend" },
  { name: "React Native", level: 92, cat: "Frontend" },
  { name: "Tailwind CSS", level: 90, cat: "Frontend" },
  { name: "JavaScript (ES6+)", level: 88, cat: "Frontend" },
  { name: "Framer Motion", level: 78, cat: "Frontend" },
  { name: "Responsive Design", level: 94, cat: "Frontend" },
  { name: "Firebase / Firestore", level: 93, cat: "Backend" },
  { name: "Firebase Auth", level: 85, cat: "Backend" },
  { name: "Cloud Functions", level: 87, cat: "Backend" },
  { name: "Firebase Storage", level: 97, cat: "Backend" },
  { name: "REST APIs", level: 89, cat: "Backend" },
  { name: "Git & GitHub", level: 88, cat: "Tools" },
  { name: "VS Code", level: 95, cat: "Tools" },
];

export const PROJECTS = [
  {
    title: "Me2Sell Web App",
    desc: "Full-featured inventory & sales management SaaS with real-time product tracking, staff management, marketplace sync via Cloud Functions, and location-based seller discovery.",
    tags: ["React", "Firebase", "Tailwind", "Cloud Functions", "Geolocation", "Algolia Search"],
    github: "https://github.com/ENYO360/me2sell-app",
    live: "https://me2sell.online",
    icon: Me2sellLogo,
  },
  {
    title: "Me2sell Mobile App",
    desc: "Cross-platform mobile app for Me2Sell with real-time inventory sync, and geolocation-based seller discovery.",
    tags: ["React Native", "Firestore", "Tailwind", "Cloud Functions", "Geolocation", "Algolia Search"],
    github: "https://github.com/ENYO360/me2sell-mobile",
    live: "https://expo.dev/accounts/enyotronics/projects/Me2sell/builds/f999a650-7814-4509-b08e-4cf57e1fe4e5",
    icon: Me2sellLogo,
  },
  {
    title: "Recipe Planner App",
    desc: "A cross-platform mobile app that allows users to plan meals, generate shopping lists, and discover new recipes. It features a list of popular recipes from the app's database, the ability to add new recipes, and a responsive design.",
    tags: ["React Native", "Firestore Rules", "Context API"],
    github: "https://github.com/ENYO360/Recipe-planner-app",
    live: "https://expo.dev/accounts/enyotronics/projects/recipe-planner/builds/749894b2-4364-4c7d-a993-94a4d99b04e3",
    icon: RecipePlannerLogo,
  },
];

export const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Enyotronics",
    period: "2023 — Present",
    desc: "Building production-grade SaaS products using React, Firebase, and Tailwind CSS. Led development of Me2Sell, a full inventory and marketplace platform serving SMBs.",
  },
  {
    role: "Frontend Developer",
    company: "Freelance",
    period: "2022 — 2023",
    desc: "Delivered custom web apps and dashboards for clients. Specialized in React component architecture, responsive design, and Firebase integration.",
  },
  {
    role: "Self-Taught Developer",
    company: "Independent Study",
    period: "2021 — 2022",
    desc: "Deep-dived into React, Firebase, and modern JavaScript. Built multiple projects from scratch to master the full frontend and backend stack.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIALS = {
  github: "https://github.com/ENYO360",
  linkedin: "https://www.linkedin.com/in/moses-shaibu-430973264/",
  twitter: "https://x.com/MosesEnyo",
  email: "enyotronics@gmail.com",
};