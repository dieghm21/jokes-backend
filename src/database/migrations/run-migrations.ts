import { createJokesTable } from './001_create_jokes_table';
import pool from '../connection';

async function runMigrations() {
  try {
    console.log('Running migrations...');
    await createJokesTable();
    console.log('Migrations successfully completed');
    process.exit(0);
  } catch (error) {
    console.error('Error running migrations:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigrations();
