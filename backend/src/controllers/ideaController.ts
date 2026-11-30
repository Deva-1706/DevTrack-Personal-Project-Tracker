import { NextFunction, Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler.js';
import { IdeaModel } from '../models/Idea.js';

function parseId(rawId: string | string[]): number {
  const value = Array.isArray(rawId) ? rawId[0] : rawId;
  const id = Number(value);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError('Invalid idea ID.', 400);
  }
  return id;
}

export async function getAllIdeas(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const ideas = await IdeaModel.findAll();
    res.json(ideas);
  } catch (err) {
    next(err);
  }
}

export async function createIdea(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { title, description, tags } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
      throw new AppError('Idea title is required.', 400);
    }

    if (tags !== undefined && !Array.isArray(tags)) {
      throw new AppError('Tags must be an array of strings.', 400);
    }

    const cleanTags = Array.isArray(tags)
      ? tags.map((tag: unknown) => String(tag).trim()).filter(Boolean)
      : [];

    const idea = await IdeaModel.create(
      title.trim(),
      typeof description === 'string' ? description.trim() : '',
      cleanTags
    );

    res.status(201).json(idea);
  } catch (err) {
    next(err);
  }
}

export async function deleteIdea(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const id = parseId(req.params.id);
    const deleted = await IdeaModel.remove(id);
    if (!deleted) {
      throw new AppError('Idea not found.', 404);
    }
    res.json({ message: 'Idea deleted successfully.', id });
  } catch (err) {
    next(err);
  }
}
