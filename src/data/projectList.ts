export type ProjectLink = {
  label?: string;
  href: string;
};

export type Project = {
  label: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  img: string;
};

export const projectList: Project[] = [
  {
    label: "Tree Equity Score",
    description:
      "Interactive map showcasing the impact of shade on urban heat islands.",
    stack: ["Python", "ArcGIS"],
    links: [
      {
        href: "https://www.treeequityscore.org/map/",
      },
    ],
    img: "/img/tree-equity-score.jpg",
  },
  {
    label: "Tree Equity Score Analyzers",
    description:
      "Interactive map showcasing the impact of shade on urban heat islands.",
    stack: ["Python", "ArcGIS", "PostgreSQL"],
    links: [
      {
        href: "https://www.treeequityscore.org/analyzer/",
      },
    ],
    img: "/img/tree-equity-score-analyzers.jpg",
  },
  {
    label: "150 Years of Impact Map",
    description: "On the americanforests.org homepage since summer 2025.",
    stack: ["React", "MapLibre"],
    links: [
      {
        href: "https://maps.americanforests.org/map150/index.html",
      },
    ],
    img: "/img/150-years-of-impact-map.jpg",
  },
  {
    label: "Shade stories: Austin, Phoenix, Detroit",
    description:
      "Interactive map showcasing the impact of shade on urban heat islands.",
    stack: ["React", "Scrollama", "Python"],
    links: [
      {
        label: "Austin",
        href: "https://www.treeequityscore.org/stories/austin-shade",
      },
      {
        label: "Phoenix",
        href: "https://www.treeequityscore.org/stories/phoenix-shade",
      },
      {
        label: "Detroit",
        href: "https://www.treeequityscore.org/stories/detroit-shade",
      },
    ],
    img: "/img/shade-stories.jpg",
  },
  {
    label: "Boston green jobs tool",
    description: "Interactive map showcasing green jobs in Boston.",
    stack: ["React", "TanStack Query"],
    links: [
      {
        href: "https://maps.americanforests.org/green-jobs/index.html",
      },
    ],
    img: "/img/boston-green-jobs.jpg",
  },
];
