export type NavLink = { label: string; href: string };

export type ClientLogo = { name: string; src: string; w: number; h: number };

export type StatItem = {
  number: string;
  unit: string;
  label: string;
};

export type ServiceProgram = {
  badge: string;
  badgeNumber: string;
  badgeLabel: string;
  title: string;
  highlight: string;
  description: string;
  features: { title: string; subtitle: string }[];
  steps: string[];
  cta: string;
  variant: "light" | "dark";
};

export type FlowStep = {
  number: string;
  title: string;
  subtitle: string;
  description: string[];
};

export type CurriculumCategory = {
  star: string;
  level: string;
  category: string;
  audience: string;
  detail: string;
  tags: string[];
  variant: "orange" | "orangeDark" | "black";
};

export type CurriculumGroup = {
  number: string;
  title: string;
  variant: "orange" | "orangeDark" | "black";
  modules: { title: string; bullets: string[] }[];
};

export type UseCase = {
  number: string;
  title: string;
  description: string;
  reduction: string;
  before: string;
  after: string;
  unit: string;
  variant: "orange" | "black" | "orangeLight";
};

export type Lecture = {
  badge?: string;
  title: string;
  subtitle: string;
  meta: string;
  image?: string;
};

export type NoteArticle = {
  title: string;
  href: string;
  thumb: string;
};

export type YoutubeVideo = {
  id: string;
  duration: string;
  title: string;
};

export type Voice = {
  quote: string;
  highlight: string;
  industry: string;
  role: string;
};

export type SupportStep = {
  step: number;
  title: string;
  description: string;
};

export type BlogPost = {
  tags: string[];
  title: string;
  date: string;
  thumb: string;
};

export type FaqItem = { q: string; a: string };
