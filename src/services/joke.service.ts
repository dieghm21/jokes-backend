import pool from '../database/connection';
import { Joke } from '../models/joke.model';

export class JokeService {
  async getAllJokes(): Promise<Joke[]> {
    const result = await pool.query('SELECT * FROM jokes ORDER BY id');
    return result.rows;
  }

  async getJokeById(id: number): Promise<Joke | null> {
    const result = await pool.query('SELECT * FROM jokes WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async createJoke(text: string, source?: string): Promise<Joke> {
    const result = await pool.query(
      'INSERT INTO jokes (text, source) VALUES ($1, $2) RETURNING *',
      [text, source]
    );
    return result.rows[0];
  }

  async updateJoke(id: number, text: string): Promise<Joke | null> {
    const result = await pool.query(
      'UPDATE jokes SET text = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
      [text, id]
    );
    return result.rows[0] || null;
  }

  async deleteJoke(id: number): Promise<boolean> {
    const result = await pool.query('DELETE FROM jokes WHERE id = $1', [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  async getRandomJoke(): Promise<Joke | null> {
    const result = await pool.query('SELECT * FROM jokes ORDER BY RANDOM() LIMIT 1');
    return result.rows[0] || null;
  }
}
