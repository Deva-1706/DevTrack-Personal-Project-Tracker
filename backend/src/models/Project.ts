import { pool } from '../config/db.js';

export type ProjectStatus = 'active' | 'completed' | 'upcoming';

export const PROJECT_STATUSES: ProjectStatus[] = [
  'active',
  'completed',
  'upcoming',
];

export interface ProjectDocumentItem {
  id?: string;
  name: string;
  url: string;
}

export interface ProjectRecord {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  githubUrl: string;
  liveUrl: string;
  documents: ProjectDocumentItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectCreateInput {
  name: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  githubUrl: string;
  liveUrl: string;
  documents: ProjectDocumentItem[];
}

export type ProjectUpdateInput = Partial<ProjectCreateInput>;

interface ProjectRow {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  status: ProjectStatus;
  github_url: string;
  live_url: string;
  documents: ProjectDocumentItem[];
  created_at: Date;
  updated_at: Date;
}

function mapRow(row: ProjectRow): ProjectRecord {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    technologies: Array.isArray(row.technologies) ? row.technologies : [],
    status: row.status,
    githubUrl: row.github_url,
    liveUrl: row.live_url,
    documents: Array.isArray(row.documents) ? row.documents : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const ProjectModel = {
  async findAll(status?: ProjectStatus): Promise<ProjectRecord[]> {
    const query = status
      ? 'SELECT * FROM projects WHERE status = $1 ORDER BY created_at DESC'
      : 'SELECT * FROM projects ORDER BY created_at DESC';
    const params = status ? [status] : [];
    const result = await pool.query<ProjectRow>(query, params);
    return result.rows.map(mapRow);
  },

  async findById(id: number): Promise<ProjectRecord | null> {
    const result = await pool.query<ProjectRow>(
      'SELECT * FROM projects WHERE id = $1',
      [id]
    );
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  },

  async create(data: ProjectCreateInput): Promise<ProjectRecord> {
    const result = await pool.query<ProjectRow>(
      `INSERT INTO projects (
        name, description, technologies, status, github_url, live_url, documents
      ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb)
      RETURNING *`,
      [
        data.name,
        data.description,
        data.technologies,
        data.status,
        data.githubUrl,
        data.liveUrl,
        JSON.stringify(data.documents),
      ]
    );
    return mapRow(result.rows[0]);
  },

  async update(
    id: number,
    data: ProjectUpdateInput
  ): Promise<ProjectRecord | null> {
    const existing = await this.findById(id);
    if (!existing) return null;

    const merged: ProjectCreateInput = {
      name: data.name !== undefined ? data.name : existing.name,
      description:
        data.description !== undefined ? data.description : existing.description,
      technologies:
        data.technologies !== undefined
          ? data.technologies
          : existing.technologies,
      status: data.status !== undefined ? data.status : existing.status,
      githubUrl:
        data.githubUrl !== undefined ? data.githubUrl : existing.githubUrl,
      liveUrl: data.liveUrl !== undefined ? data.liveUrl : existing.liveUrl,
      documents:
        data.documents !== undefined ? data.documents : existing.documents,
    };

    const result = await pool.query<ProjectRow>(
      `UPDATE projects
       SET name = $1,
           description = $2,
           technologies = $3,
           status = $4,
           github_url = $5,
           live_url = $6,
           documents = $7::jsonb,
           updated_at = NOW()
       WHERE id = $8
       RETURNING *`,
      [
        merged.name,
        merged.description,
        merged.technologies,
        merged.status,
        merged.githubUrl,
        merged.liveUrl,
        JSON.stringify(merged.documents),
        id,
      ]
    );
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  },

  async updateStatus(
    id: number,
    status: ProjectStatus
  ): Promise<ProjectRecord | null> {
    const result = await pool.query<ProjectRow>(
      `UPDATE projects
       SET status = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [status, id]
    );
    return result.rows[0] ? mapRow(result.rows[0]) : null;
  },

  async remove(id: number): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM projects WHERE id = $1 RETURNING id',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  },
};
