import { pool } from '../config/db.js';

export interface IdeaRecord {
  id: number;
  title: string;
  description: string;
  tags: string[];
  createdAt: Date;
}

interface IdeaRow {
  id: number;
  title: string;
  description: string;
  tags: string[];
  created_at: Date;
}

function mapRow(row: IdeaRow): IdeaRecord {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    tags: Array.isArray(row.tags) ? row.tags : [],
    createdAt: row.created_at,
  };
}

export const IdeaModel = {
  async findAll(): Promise<IdeaRecord[]> {
    const result = await pool.query<IdeaRow>(
      'SELECT * FROM ideas ORDER BY created_at DESC'
    );
    return result.rows.map(mapRow);
  },

  async create(
    title: string,
    description: string,
    tags: string[]
  ): Promise<IdeaRecord> {
    const result = await pool.query<IdeaRow>(
      `INSERT INTO ideas (title, description, tags)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title, description, tags]
    );
    return mapRow(result.rows[0]);
  },

  async remove(id: number): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM ideas WHERE id = $1 RETURNING id',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  },
};
