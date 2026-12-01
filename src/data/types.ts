export type Domain = 'signal' | 'software' | 'llm';

export interface Project {
  slug: string;
  title: string;
  context: string; // client / setting
  period: string;
  domain: Domain;
  summary: string;
  details?: string[];
  stack: string[];
}

export interface Job {
  company: string;
  role: string;
  place: string;
  period: string;
  text: string;
}

export interface Content {
  lang: 'en' | 'fr';
  meta: { title: string; description: string };
  nav: { work: string; experience: string; skills: string; contact: string; other: string };
  hero: {
    greeting: string;
    role: string;
    intro: string;
    hint: string;
    cv: string;
    contact: string;
  };
  components: Record<Domain, { name: string; since: string; text: string }>;
  now: { title: string; body: string };
  work: { title: string; intro: string; earlierTitle: string; stackLabel: string };
  projects: Project[];
  earlier: { title: string; text: string }[];
  experience: { title: string; jobs: Job[]; educationTitle: string; education: { school: string; degree: string; year: string }[] };
  skills: { title: string; groups: { name: string; items: string[] }[]; languagesTitle: string; languages: string[] };
  contact: { title: string; body: string; email: string; location: string };
  footer: string;
  themeLabel: string;
}
