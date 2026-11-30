import { NextFunction, Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler.js';
import {
  PROJECT_STATUSES,
  ProjectDocumentItem,
  ProjectModel,
  ProjectStatus,
  ProjectUpdateInput,
} from '../models/Project.js';

function parseId(rawId: string | string[]): number {
  const value = Array.isArray(rawId) ? rawId[0] : rawId;
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid project ID.', 400);
  }
  return id;
}

function isValidUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function validateProjectBody(body: Record<string, unknown>, isUpdate = false) {
  const { name, status, githubUrl, liveUrl, technologies, documents } = body;

  if (!isUpdate || name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      throw new AppError('Project name is required.', 400);
    }
  }

  if (
    status !== undefined &&
    !PROJECT_STATUSES.includes(status as ProjectStatus)
  ) {
    throw new AppError(
      'Status must be one of: active, completed, upcoming.',
      400
    );
  }

  if (githubUrl !== undefined) {
    if (typeof githubUrl !== 'string' || !isValidUrl(githubUrl.trim())) {
      throw new AppError('GitHub URL must be a valid http/https URL.', 400);
    }
  }

  if (liveUrl !== undefined) {
    if (typeof liveUrl !== 'string' || !isValidUrl(liveUrl.trim())) {
      throw new AppError('Live URL must be a valid http/https URL.', 400);
    }
  }

  if (technologies !== undefined && !Array.isArray(technologies)) {
    throw new AppError('Technologies must be an array of strings.', 400);
  }

  if (documents !== undefined) {
    if (!Array.isArray(documents)) {
      throw new AppError('Documents must be an array.', 400);
    }
    for (const doc of documents) {
      if (
        !doc ||
        typeof doc !== 'object' ||
        typeof (doc as { name?: unknown }).name !== 'string' ||
        !(doc as { name: string }).name.trim()
      ) {
        throw new AppError('Each document must have a valid name.', 400);
      }
      const docUrl = (doc as { url?: unknown }).url;
      if (
        docUrl !== undefined &&
        (typeof docUrl !== 'string' || !isValidUrl(docUrl.trim()))
      ) {
        throw new AppError(
          'Each document URL must be a valid http/https URL.',
          400
        );
      }
    }
  }
}

function normalizeDocuments(docs: unknown): ProjectDocumentItem[] {
  if (!Array.isArray(docs)) return [];
  return docs.map((doc) => ({
    name: String((doc as { name: string }).name).trim(),
    url:
      typeof (doc as { url?: unknown }).url === 'string'
        ? (doc as { url: string }).url.trim()
        : '',
  }));
}

export async function getAllProjects(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { status } = req.query;
    let statusFilter: ProjectStatus | undefined;

    if (typeof status === 'string' && status.trim()) {
      if (!PROJECT_STATUSES.includes(status as ProjectStatus)) {
        throw new AppError(
          'Invalid status filter. Use active, completed, or upcoming.',
          400
        );
      }
      statusFilter = status as ProjectStatus;
    }

    const projects = await ProjectModel.findAll(statusFilter);
    res.json(projects);
  } catch (err) {
    next(err);
  }
}

export async function getProjectById(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const project = await ProjectModel.findById(id);
    if (!project) {
      throw new AppError('Project not found.', 404);
    }
    res.json(project);
  } catch (err) {
    next(err);
  }
}

export async function createProject(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    validateProjectBody(req.body);

    const {
      name,
      description,
      technologies,
      status,
      githubUrl,
      liveUrl,
      documents,
    } = req.body;

    const project = await ProjectModel.create({
      name: String(name).trim(),
      description: typeof description === 'string' ? description.trim() : '',
      technologies: Array.isArray(technologies)
        ? technologies.map((t: unknown) => String(t).trim()).filter(Boolean)
        : [],
      status: (status as ProjectStatus) ?? 'active',
      githubUrl: typeof githubUrl === 'string' ? githubUrl.trim() : '',
      liveUrl: typeof liveUrl === 'string' ? liveUrl.trim() : '',
      documents: normalizeDocuments(documents),
    });

    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
}

export async function updateProject(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    validateProjectBody(req.body, true);

    const updates: ProjectUpdateInput = {};
    if (req.body.name !== undefined) {
      updates.name = String(req.body.name).trim();
    }
    if (req.body.description !== undefined) {
      updates.description = String(req.body.description).trim();
    }
    if (req.body.technologies !== undefined) {
      updates.technologies = req.body.technologies
        .map((t: unknown) => String(t).trim())
        .filter(Boolean);
    }
    if (req.body.status !== undefined) {
      updates.status = req.body.status as ProjectStatus;
    }
    if (req.body.githubUrl !== undefined) {
      updates.githubUrl = String(req.body.githubUrl).trim();
    }
    if (req.body.liveUrl !== undefined) {
      updates.liveUrl = String(req.body.liveUrl).trim();
    }
    if (req.body.documents !== undefined) {
      updates.documents = normalizeDocuments(req.body.documents);
    }

    const project = await ProjectModel.update(id, updates);
    if (!project) {
      throw new AppError('Project not found.', 404);
    }

    res.json(project);
  } catch (err) {
    next(err);
  }
}

export async function deleteProject(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const deleted = await ProjectModel.remove(id);
    if (!deleted) {
      throw new AppError('Project not found.', 404);
    }
    res.json({ message: 'Project deleted successfully.', id });
  } catch (err) {
    next(err);
  }
}

export async function updateProjectStatus(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const { status } = req.body;

    if (!PROJECT_STATUSES.includes(status as ProjectStatus)) {
      throw new AppError(
        'Status must be one of: active, completed, upcoming.',
        400
      );
    }

    const project = await ProjectModel.updateStatus(
      id,
      status as ProjectStatus
    );
    if (!project) {
      throw new AppError('Project not found.', 404);
    }

    res.json(project);
  } catch (err) {
    next(err);
  }
}
