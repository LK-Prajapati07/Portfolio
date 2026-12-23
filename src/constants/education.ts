
import sua from "@/assets/images/Education/sua.png";

export interface Education {
  id: string;
  icon: string;
  title: string;
  degree: string;
  duration: string;
  content1: string;
  content2?: string;
}

export const EDUCATION_LIST: Education[] = [
  {
    id: "education-1",
    icon: sua,
    title: "Sharda University Agra",
    degree: "Bachelor of Technology (B.Tech)",
    duration: "July 2024 — July 2028",
    content1: "Major: Computer Science & Engineering (AI & ML)",
    content2: "Specialization: Artificial Intelligence and Machine Learning",
  },
];
