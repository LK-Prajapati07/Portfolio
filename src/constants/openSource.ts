
import type { IconType } from "react-icons";


export interface Contribution {
  id: string;
  organisation: string;
  logo: string;
  repo: string;
  type: string;
  status: string;
  title: string;
  link: string;
  number: string;
  date: string;
  linesAdded: string;
  linesDeleted: string;
  technology: IconType;
}

export interface OrgSummary {
  name: string;
  logo: string;
  repos: string[];
  prCount: number;
  technologies: string[];
  link: string;
}

// Add verified PRs here as you make contributions.
// No fabricated PR links or contribution statistics.
export const OPEN_SOURCE_CONTRIBUTIONS: Contribution[] = [];

export function getOrgSummaries(): OrgSummary[] {
  const orgMap = new Map<
    string,
    {
      repos: Set<string>;
      count: number;
    }
  >();

  for (const contribution of OPEN_SOURCE_CONTRIBUTIONS) {
    const existing = orgMap.get(contribution.organisation) ?? {
      repos: new Set<string>(),
      count: 0,
    };

    existing.repos.add(contribution.repo);
    existing.count++;

    orgMap.set(contribution.organisation, existing);
  }

  const techMap: Record<string, string[]> = {
    "Open Source Connect India": [
      "Java",
      "JavaScript",
      "React",
      "Node.js",
      "MongoDB",
      "Python",
      "Git",
      "GitHub",
    ],
  };

  const linkMap: Record<string, string> = {
    "Open Source Connect India":
      "https://github.com/",
  };

  return Array.from(orgMap.entries()).map(([name, data]) => ({
    name,
    logo: "",
    repos: Array.from(data.repos),
    prCount: data.count,
    technologies: techMap[name] ?? [],
    link: linkMap[name] ?? `https://github.com/${name}`,
  }));
}
