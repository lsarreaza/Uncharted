
import pool from '../config/db.js';

// Create or update a GitHub user
export async function saveGitHubUser(githubId, username, avatarUrl) {
    const result = await pool.query(
        `INSERT INTO users (github_id, username, avatar_url)
         VALUES ($1, $2, $3)
         ON CONFLICT (github_id)
         DO UPDATE SET
            username = EXCLUDED.username,
            avatar_url = EXCLUDED.avatar_url
         RETURNING *`,
        [githubId, username, avatarUrl]
    );

    return result.rows[0];
}

// Retrieve a user by their Uncharted ID
export async function getUserById(id) {
    const result = await pool.query(
        'SELECT * FROM users WHERE id = $1',
        [id]
    );

    return result.rows[0];
}
