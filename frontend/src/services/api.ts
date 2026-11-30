import {
  Idea,
  Project,
  ProjectDocument,
  ProjectFormData,
  ProjectStatus,
} from '../types/project';

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
).replace(/\/+$/, '');

interface ApiProjectDocument {
  _id?: string;
  id?: string;
  name: string;
  url: string;
}

interface ApiProject {
  _id?: string | number;
  id?: string | number;
  name: string;
  description?: string;
  technologies?: string[];
  githubUrl?: string;
  liveUrl?: string;
  documents?: ApiProjectDocument[];
  status: ProjectStatus;
  createdAt?: string;
}

interface ApiIdea {
  _id?: string | number;
  id?: string | number;
  title: string;
  description?: string;
  tags?: string[];
  createdAt?: string;
}

function formatDate(value?: string): string {
  if (!value) return '';
  return value.slice(0, 10);
}

function mapDocument(doc: ApiProjectDocument, index: number): ProjectDocument {
  return {
    id: doc._id || doc.id || `doc-${index}`,
    name: doc.name,
    url: doc.url || '',
  };
}

function mapProject(item: ApiProject): Project {
  return {
    id: String(item.id ?? item._id ?? ''),
    name: item.name,
    description: item.description || '',
    technologies: Array.isArray(item.technologies) ? item.technologies : [],
    githubUrl: item.githubUrl || '',
    liveUrl: item.liveUrl || '',
    documents: Array.isArray(item.documents)
      ? item.documents.map(mapDocument)
      : [],
    status: item.status,
    createdAt: formatDate(item.createdAt),
  };
}

function mapIdea(item: ApiIdea): Idea {
  return {
    id: String(item.id ?? item._id ?? ''),
    title: item.title,
    description: item.description || '',
    tags: Array.isArray(item.tags) ? item.tags : [],
    createdAt: formatDate(item.createdAt),
  };
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const errorBody = (await response.json()) as { message?: string };
      if (errorBody.message) {
        message = errorBody.message;
      }
    } catch {
      // Keep default status message when response body is not JSON.
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function fetchProjects(): Promise<Project[]> {
  const data = await request<ApiProject[]>('/projects');
  return data.map(mapProject);
}

export async function createProject(data: ProjectFormData): Promise<Project> {
  const payload = {
    ...data,
    documents: data.documents.map(({ name, url }) => ({ name, url })),
  };
  const created = await request<ApiProject>('/projects', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  return mapProject(created);
}

export async function updateProject(
  id: string,
  data: ProjectFormData
): Promise<Project> {
  const payload = {
    ...data,
    documents: data.documents.map(({ name, url }) => ({ name, url })),
  };
  const updated = await request<ApiProject>(`/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
  return mapProject(updated);
}

export async function deleteProject(id: string): Promise<void> {
  await request<{ message: string }>(`/projects/${id}`, {
    method: 'DELETE',
  });
}

export async function updateProjectStatus(
  id: string,
  status: ProjectStatus
): Promise<Project> {
  const updated = await request<ApiProject>(`/projects/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
  return mapProject(updated);
}

export async function fetchIdeas(): Promise<Idea[]> {
  const data = await request<ApiIdea[]>('/ideas');
  return data.map(mapIdea);
}

export async function createIdea(
  title: string,
  description: string,
  tags: string[]
): Promise<Idea> {
  const created = await request<ApiIdea>('/ideas', {
    method: 'POST',
    body: JSON.stringify({ title, description, tags }),
  });
  return mapIdea(created);
}

export async function deleteIdea(id: string): Promise<void> {
  await request<{ message: string }>(`/ideas/${id}`, {
    method: 'DELETE',
  });
}
