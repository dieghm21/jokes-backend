import pool from '../connection';

export async function createJokesTable() {
    const query = `
        CREATE TABLE IF NOT EXISTS jokes (
            id SERIAL PRIMARY KEY,
            text TEXT NOT NULL,
            source VARCHAR(50),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `;

    try {
        await pool.query(query);
        console.log('Table "jokes" created successfully');
    } catch (error) {
        console.error('Error creating table:', error);
        throw error;
    }
}
