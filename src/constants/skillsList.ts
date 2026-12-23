
import type { IconType } from "react-icons";
import { AiFillGithub } from "react-icons/ai";
import {
  SiC,
  SiCss3,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOpenjdk,
  SiPostman,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";

export interface Skill {
  id: string;
  icon: IconType;
  name: string;
}

export interface SkillGroup {
  title: string;
  items: Skill[];
}

export const SKILLS_LIST: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: [
      { id: "pl-1", icon: SiJavascript, name: "JavaScript" },
      { id: "pl-2", icon: SiOpenjdk, name: "Java" },
      { id: "pl-3", icon: SiPython, name: "Python" },
      { id: "pl-4", icon: SiC, name: "C" },
    ],
  },
  {
    title: "Frontend Development",
    items: [
      { id: "fe-1", icon: SiReact, name: "React.js" },
      { id: "fe-2", icon: SiTailwindcss, name: "Tailwind CSS" },
      { id: "fe-3", icon: SiHtml5, name: "HTML5" },
      { id: "fe-4", icon: SiCss3, name: "CSS3" },
      { id: "fe-5", icon: SiVite, name: "Vite" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { id: "be-1", icon: SiNodedotjs, name: "Node.js" },
      { id: "be-2", icon: SiExpress, name: "Express.js" },
      { id: "be-3", icon: SiFastapi, name: "FastAPI" },
      { id: "be-4", icon: SiPostman, name: "REST APIs" },
    ],
  },
  {
    title: "Databases & Authentication",
    items: [
      { id: "db-1", icon: SiMongodb, name: "MongoDB" },
      { id: "db-2", icon: SiFirebase, name: "Firebase Authentication" },
      { id: "db-3", icon: SiMysql, name: "MySQL" },
    ],
  },
  {
    title: "Developer Tools",
    items: [
      { id: "t-1", icon: VscCode, name: "VS Code" },
      { id: "t-2", icon: SiGit, name: "Git" },
      { id: "t-3", icon: AiFillGithub, name: "GitHub" },
      { id: "t-4", icon: SiPostman, name: "Postman" },
    ],
  },
];
