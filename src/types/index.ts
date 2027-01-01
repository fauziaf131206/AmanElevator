export interface SolutionSpec {
  parameter: string;
  details: string;
}

export interface SolutionOverviewItem {
  label: string;
  value: string;
  tag: string;
}

export interface SolutionFeature {
  num: string;
  title: string;
  desc: string;
}

export interface SolutionItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  overviewText: string;
  image: string;
  specsUrl: string;
  highlights: string[];
  overviewItems: SolutionOverviewItem[];
  specs: SolutionSpec[];
  features: SolutionFeature[];
}

export type ProjectProductType =
  | "passenger"
  | "bed"
  | "cargo"
  | "dumbwaiter";

export interface ProjectItem {
  id: string;
  name: string;
  location: string;
  productType: ProjectProductType;
  productLabel: string;
  floors: number;
  qty: number;
  image: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}
