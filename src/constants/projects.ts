
import type { IconType } from "react-icons";
import {
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiNodedotjs,
  SiOpenjdk,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";

export interface TechIcon {
  id: string;
  icon: IconType;
  name: string;
}

export interface Project {
  id: string;
  title: string;
  github: string;
  link?: string;
  image?: string;
  content: string;
  stack: TechIcon[];
}

export const PROJECTS: Project[] = [
  {
    id: "project-1",
    title: "Agenis AI - Multi AI Agent System",
    github: "#",
    link: "#",
    content:
      "A multi-agent AI platform that uses specialized agents for chat, web search, coding, PDF processing, and vision tasks. Built with an agent-based architecture to handle different user requests through an intelligent routing system.",
    stack: [
      { id: "icon-1", icon: SiReact, name: "React 19" },
      { id: "icon-2", icon: SiVite, name: "Vite" },
      { id: "icon-3", icon: SiFastapi, name: "FastAPI" },
      { id: "icon-4", icon: SiNodedotjs, name: "Node.js" },
      { id: "icon-5", icon: SiMongodb, name: "MongoDB" },
      { id: "icon-6", icon: SiTailwindcss, name: "Tailwind CSS" },
    ],
  },
  {
    id: "project-2",
    title: "Network Intrusion Detection System",
    github: "#",
    link: "#",
    content:
      "A machine learning and deep learning based Network Intrusion Detection System designed to classify network traffic as normal or malicious. Includes data preprocessing, feature selection, model training, and performance evaluation.",
    stack: [
      { id: "icon-1", icon: SiPython, name: "Python" },
    ],
  },
  {
    id: "project-3",
    title: "CT Scan Kidney Classification",
    github: "#",
    link: "#",
    content:
      "A deep learning project for classifying kidney CT scan images into four categories: Normal, Cyst, Tumor, and Stone. Explores Custom CNN and Vision Transformer architectures for medical image classification.",
    stack: [
      { id: "icon-1", icon: SiPython, name: "Python" },
    ],
  },
  {
    id: "project-5",
    title: "Stock Market Prediction Using Reinforcement Learning",
    github: "#",
    link: "#",
    content:
      "An experimental reinforcement learning project using historical Nifty 50 stock market data. Explores trading decisions such as Buy, Hold, and Sell using reinforcement learning algorithms and a custom trading environment.",
    stack: [
      { id: "icon-1", icon: SiPython, name: "Python" },
    ],
  },
];
