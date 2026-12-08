// All site content lives here. Edit this file to update the text on every page.

export const profile = {
  name: "Rhys Earl",
  role: "Research Fellow",
  institution: "National University of Singapore",
  previously: "Imperial College London",
  location: "Singapore",
  statement:
    "I build mathematical models of infectious disease: how antibody levels wane, when dengue will surge, and how influenza moves through a population.",
};

// Emails shown on the contact page and in the closing section of the home page.
// TODO: check the second address: Imperial addresses usually end in @imperial.ac.uk, not @imperial.ic.ac.uk.
export const emails = ["rhys.earl@nus.edu.sg", "r.earl22@imperial.ic.ac.uk"];

export const links = {
  github: "https://github.com/rhys-earl",
  linkedin: "https://linkedin.com/in/rhys-earl-625692174/",
  scholar: "https://scholar.google.com/citations?user=aWCxe7kAAAAJ&hl=en&oi=ao",
  orcid: "https://orcid.org/0009-0009-7362-9161",
};

// TODO: Add your real feed (Substack: https://[name].substack.com/feed).
// While this is empty, the Writing section is hidden on the home page.
export const rssUrl = "";

export type ResearchArea = {
  id: "antibody" | "dengue" | "influenza";
  title: string;
  summary: string;
};

export const researchAreas: ResearchArea[] = [
  {
    id: "antibody",
    title: "Antibody decay",
    summary:
      "Modelling how quickly antibody levels fall after infection or vaccination, and what that means for protection over time.",
  },
  {
    id: "dengue",
    title: "Dengue forecasting",
    summary:
      "Forecasting dengue case counts weeks ahead, so that vector control and hospitals can prepare before a surge arrives.",
  },
  {
    id: "influenza",
    title: "Influenza",
    summary:
      "Studying how influenza spreads through a population season by season, and how immunity shapes each new wave.",
  },
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  abstract: string;
  tags: string[];
  doi?: string;
  url?: string;
  featured?: boolean;
};

// TODO: Replace with real publications. These are still the template placeholders.
export const publications: Publication[] = [
  {
    title: "Understanding [Phenomenon Placeholder] Through [Method Placeholder]",
    authors: "Rhys Earl, A. Collaborator, B. Coauthor",
    venue: "Journal of [Field] Research",
    year: 2024,
    abstract:
      "This paper investigates [topic] using [method]. We find that [finding placeholder] with significant implications for [field]. Our results suggest that [conclusion placeholder] which opens new directions for future work.",
    tags: ["Peer-reviewed"],
    doi: "10.xxxx/placeholder",
    featured: true,
  },
  {
    title: "[Preprint Title Placeholder]",
    authors: "Rhys Earl",
    venue: "arXiv preprint",
    year: 2024,
    abstract:
      "This preprint presents early findings on [topic placeholder]. We introduce a novel framework for [problem placeholder] and demonstrate its efficacy through [experiment placeholder].",
    tags: ["Preprint"],
  },
  {
    title: "A Comparative Study of [Topic A] and [Topic B]",
    authors: "C. Coauthor, Rhys Earl",
    venue: "Proceedings of [Conference Placeholder]",
    year: 2023,
    abstract:
      "We present a comparative analysis of [topic], drawing on data from [source placeholder]. Our framework reveals [insight placeholder] and proposes [contribution placeholder] that advances understanding in the field.",
    tags: ["Conference"],
    featured: true,
  },
];

export type Experience = {
  title: string;
  org: string;
  dateRange: string;
  bullets: string[];
  tags: string[];
};

// TODO: Fill in the placeholder bullets for the PhD and the internship.
export const experiences: Experience[] = [
  {
    title: "Research Fellow",
    org: "National University of Singapore",
    dateRange: "2026 – Present",
    bullets: ["Research on antibody decay modelling, dengue forecasting and influenza."],
    tags: ["Research"],
  },
  {
    title: "PhD Candidate",
    org: "Imperial College London",
    dateRange: "2022 – 2025",
    bullets: [
      'Thesis: "[Thesis title placeholder]"',
      "Awarded [Fellowship placeholder]",
      "Presented at [Conference placeholder]",
    ],
    tags: ["Research", "Teaching"],
  },
  {
    title: "Research Intern",
    org: "[Organisation Name]",
    dateRange: "Summer 2017",
    bullets: ["Worked on [project placeholder]", "Collaborated with a team of [N] researchers"],
    tags: ["Industry", "Research"],
  },
];
