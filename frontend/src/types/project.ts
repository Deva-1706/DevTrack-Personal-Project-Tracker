export type ProjectStatus = 'active' | 'completed' | 'upcoming';

export type PageKey =
  | 'dashboard'
  | 'active'
  | 'completed'
  | 'upcoming'
  | 'ideas';

export interface ProjectDocument {
  id: string;
  name: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  documents: ProjectDocument[];
  status: ProjectStatus;
  createdAt: string;
}

export interface ProjectFormData {
  name: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  documents: ProjectDocument[];
  status: ProjectStatus;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  createdAt: string;
}
