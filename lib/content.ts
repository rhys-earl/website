// All site content lives here. Edit this file to update the text on every page.
//
// Anything still containing a [square-bracket placeholder] is hidden on the live
// site until you replace it with real text.

export const isPlaceholder = (text: string) => /\[[^\]]*\]/.test(text);

export const profile = {
  name: "Rhys Earl",
  role: "Research Fellow",
  institution: "National University of Singapore",
  institutionUrl: "https://www.nus.edu.sg",
  previously: "Imperial College London",
  location: "Singapore",
  // Path to a photo in /public (for example "/rhys.jpg"). Empty shows initials.
  photo: "/profile.jpg",
};

// TODO: check the second address: Imperial addresses usually end in @imperial.ac.uk, not @imperial.ic.ac.uk.
export const emails = ["rhys.earl@nus.edu.sg", "r.earl22@imperial.ic.ac.uk"];

export const links = {
  github: "https://github.com/rhys-earl",
  linkedin: "https://linkedin.com/in/rhys-earl-625692174/",
  scholar: "https://scholar.google.com/citations?user=aWCxe7kAAAAJ&hl=en&oi=ao",
  orcid: "https://orcid.org/0009-0009-7362-9161",
};

// TODO: Add your real feed (Substack: https://[name].substack.com/feed).
// While this is empty, the Writing list is hidden.
export const rssUrl = "";

export type ResearchArea = { title: string; summary: string };

export const researchAreas: ResearchArea[] = [
  {
    title: "Antibody decay",
    summary:
      "How quickly antibody levels fall after infection or vaccination, and what that means for protection over time.",
  },
  {
    title: "Dengue forecasting",
    summary:
      "Forecasting dengue case counts weeks ahead, so that vector control and hospitals can prepare before a surge arrives.",
  },
  {
    title: "Influenza",
    summary:
      "How influenza spreads through a population season by season, and how immunity shapes each new wave.",
  },
];

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi?: string;
  url?: string;
};

// TODO: Replace with real publications. Placeholder entries are hidden on the site.
export const publications: Publication[] = [
  {
    title: "Understanding [Phenomenon Placeholder] Through [Method Placeholder]",
    authors: "Rhys Earl, A. Collaborator, B. Coauthor",
    venue: "Journal of [Field] Research",
    year: 2024,
    doi: "10.xxxx/placeholder",
  },
  {
    title: "[Preprint Title Placeholder]",
    authors: "Rhys Earl",
    venue: "arXiv preprint",
    year: 2024,
  },
];

export type Experience = {
  title: string;
  org: string;
  short: string; // shown in the square badge
  dateRange: string;
  description: string;
};

// TODO: Fill in the PhD description and the internship. Placeholder entries are hidden.
export const experiences: Experience[] = [
  {
    title: "Research Fellow",
    org: "National University of Singapore",
    short: "NUS",
    dateRange: "2026 – Present",
    description: "Research on antibody decay modelling, dengue forecasting and influenza.",
  },
  {
    title: "PhD Candidate",
    org: "Imperial College London",
    short: "IC",
    dateRange: "2022 – 2025",
    description: 'Thesis: "[Thesis title placeholder]"',
  },
  {
    title: "Research Intern",
    org: "[Organisation Name]",
    short: "—",
    dateRange: "Summer 2017",
    description: "Worked on [project placeholder].",
  },
];

// Extra lists for the Lists page. Each list only appears once it has items.
export type ListItem = { title: string; note?: string; href?: string };

// Books or papers you'd recommend, e.g. { title: "Spillover", note: "David Quammen" }
export const reading: ListItem[] = [];

// Software you use, e.g. { title: "R", note: "Statistics and modelling", href: "https://www.r-project.org" }
export const tools: ListItem[] = [];
