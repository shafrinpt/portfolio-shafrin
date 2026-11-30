export type ProjectKind = 'company' | 'personal';

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  headline: string;
  description: string;
  animatedRoles: string[];
  availability: string;
  location: string;
  photoUrl: string;
  photoAlt: string;
  resumeUrl: string;
  resumeFilename: string;
  socials: SocialLinks;
  aboutParagraphs: string[];
  coreCapabilities: {
    title: string;
    detail: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: string;
  periodLabel: string;
  startYearMonth: string; // YYYY-MM
  endYearMonth: string | 'present';
  current?: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
  context: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: 'violet' | 'cyan';
  spanClass?: string;
  skills: SkillItem[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  isIllustrativePreview?: boolean;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
}

export interface ProjectItem {
  slug: string;
  orderLabel: string;
  name: string;
  industry: string;
  kind: ProjectKind;
  ownershipLabel: string;
  badgeText?: string;
  role: string;
  shortDescription: string;
  overview: string;
  businessProblem: string;
  technicalImplementation: string;
  contributions: string[];
  features: string[];
  techStack: string[];
  challenges: ChallengeSolution[];
  lessonsLearned: string[];
  liveUrl?: string;
  githubUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  screenshots: ProjectScreenshot[];
  statusNote?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconKey: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  type: 'education' | 'certification';
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export interface ContactSubmissionResult {
  ok: boolean;
  message: string;
  deliveryMode?: 'server' | 'fallback';
}
