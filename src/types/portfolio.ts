export type Locale = 'en' | 'fa';

export type ProjectCategory = 'featured' | 'additional' | 'prototype';

export type ProjectIconKey =
  | 'headset'
  | 'database'
  | 'mic'
  | 'brain'
  | 'mail'
  | 'map'
  | 'building'
  | 'heart-pulse'
  | 'book-open';

export type ArchitectureDiagramType = 'omnichannel' | 'text-to-sql' | 'local-mcp';

export interface ProjectScreenshot {
  url: string;
  alt: string;
  caption?: string;
}

export interface ProjectMedia {
  imageUrl?: string;
  screenshots?: ProjectScreenshot[];
  videoUrl?: string;
  videoDemoUrl?: string;
  architectureDiagramUrl?: string;
  alt?: string;
  caption?: string;
}

export interface ProjectLinks {
  githubUrl?: string;
  liveDemoUrl?: string;
  caseStudySlug?: string;
}

export interface ProjectCaseStudy {
  overview: string;
  architectureSteps: string[];
  technicalHighlights: string[];
  implementationStatus: string;
  diagramType: ArchitectureDiagramType;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  statusBadge: string;
  isPreLaunch?: boolean;
  icon: ProjectIconKey;
  description: string;
  tags: string[];
  media?: ProjectMedia;
  links?: ProjectLinks;
  caseStudy?: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  group: 'professional' | 'earlier';
  logoUrl?: string;
  logoAlt?: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: 'In Progress' | 'Completed';
  logoUrl?: string;
  logoAlt?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  details: string;
  year: string;
  status: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  logoUrl?: string;
  logoAlt?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface ProfileData {
  identity: {
    firstName: string;
    lastName: string;
    fullName: string;
    headline: string;
    pillars: string[];
    heroStatement: string;
    location: string;
    resumeUrl: string;
    resumeFileName: string;
    contact: {
      email: string;
      github: string;
      linkedin: string;
    };
  };
  about: {
    summary: string;
    engineeringFocus: string[];
  };
  technicalFocus: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  research: ResearchItem[];
  training: TrainingItem[];
  languages: LanguageItem[];
  suggestedQuestions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isFallback?: boolean;
}

export interface ChatApiPayload {
  messages: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface ChatFallbackResponse {
  fallback: true;
  reason?: string;
  reply: string;
  error?: string;
}
