import pg from 'pg'

const pool = new pg.Pool({
    host: process.env.PG_HOST           ?? 'localhost',
    port: parseInt(process.env.PG_PORT  ?? '5432'),
    user: process.env.PG_USER           ?? 'postgres',
    password: process.env.PG_PASSWORD   ?? 'password',
    database: process.env.PG_DATABASE   ?? 'favlinks',
});

async function initializeDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS links (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            url VARCHAR(255) NOT NULL
        )
    `);
}

async function getLinks(): Promise<Link[]> {
    const result = await pool.query('SELECT * FROM links ORDER BY id ASC');
    return result.rows;
}

async function getLinkById(id: number): Promise<Link | undefined> {
    const result = await pool.query('SELECT * FROM links WHERE id = $1', [id]);
    return result.rows[0];
}

async function createLink(name: string, url: string): Promise<Link> {
    const result = await pool.query('INSERT INTO links (name, url) VALUES ($1, $2) RETURNING *', [name, url]);
    return result.rows[0];
}

async function updateLink(id: number, name: string, url: string): Promise<void> {
    await pool.query('UPDATE links SET name = $1, url = $2 WHERE id = $3', [name, url, id]);
}

async function deleteLink(id: number): Promise<void> {
    await pool.query('DELETE FROM links WHERE id = $1', [id]);
}

export default {
    initializeDatabase,
    getLinks,
    getLinkById,
    createLink,
    updateLink,
    deleteLink
};
