export interface SolutionItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: "Komersial" | "Residensial" | "Industrial" | "Publik";
  description: string;
  image: string;
  specsUrl: string;
  highlights?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "residential" | "commercial" | "industrial";
  categoryLabel: string;
  tag?: string;
  location: string;
  image: string;
  description?: string;
}

export interface LifecycleService {
  number: string;
  title: string;
  description: string;
}

export interface TechnicalAdvantage {
  number: string;
  title: string;
  description: string;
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

export interface TechnicalSpecification {
  parameter: string;
  details: string;
  customOptions?: string;
}
