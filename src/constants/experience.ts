
// import OpenSource from "@/assets/Experience/openSource.png";
// import Internship from "@/assets/Experience/Internship.png";
import type { IconType } from "react-icons";

import {
  SiGithub,
  SiGit,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,

  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import App from "@/App";
import OpenSource from "@/components/OpenSource";

export interface TechItem {
  id: string;
  icon: IconType;
  name: string;
}

export interface Position {
  title: string;
  duration: string;
  content?: {
    text: string;
    link?: string;
    tech?: TechItem[];
  }[];
}

export interface Experience {
  organisation: string;
  logo: string;
  link: string;
  positions: Position[];
}

export const EXPERIENCES: Experience[] = [
  {
    organisation: "Open Source Connect India",
    logo: "OpenSource",
    link: "https://github.com/",
    positions: [
      {
        title: "Open Source Contributor",
        duration: "September 2026 — October 2026",
        content: [
          {
            text: "Contributed to community-driven open-source projects, gaining hands-on experience in collaborative development and real-world software engineering workflows.",
            tech: [
              { id: "osc-1", icon: SiGithub, name: "GitHub" },
              { id: "osc-2", icon: SiGit, name: "Git" },
              { id: "osc-3", icon: SiJavascript, name: "JavaScript" },
              { id: "osc-4", icon: SiReact, name: "React.js" },
            ],
          },
          {
            text: "Worked with Git-based collaboration workflows, explored repository management, and strengthened communication and networking within the open-source developer community.",
          },
        ],
      },
    ],
  },
  {
    organisation: "AppSquadz",
    logo: "",
    link: "",
    positions: [
      // Keep your existing positions here
    ],
  },
];
