
import pool from '../config/db.js';

// READ: Retrieve all saved destinations for a user
export async function getDestinations(userId, db = pool) {
    const result = await db.query(
        `SELECT * FROM destinations
         WHERE user_id = $1
         ORDER BY created_at DESC, id DESC`,
        [userId]
    );

    return result.rows;
}

// CREATE: Save a new destination
export async function createDestination(userId, destination, db = pool) {
    const {
        country_code,
        country_name,
        flag_url = null,
        status = 'want_to_visit',
        notes = ''
    } = destination;

    const result = await db.query(
        `INSERT INTO destinations
         (user_id, country_code, country_name, flag_url, status, notes)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [userId, country_code, country_name, flag_url, status, notes]
    );

    return result.rows[0];
}

// UPDATE: Modify travel status and notes
export async function updateDestination(id, userId, status, notes, db = pool) {
    const result = await db.query(
        `UPDATE destinations
         SET status = $1, notes = $2
         WHERE id = $3 AND user_id = $4
         RETURNING *`,
        [status, notes, id, userId]
    );

    return result.rows[0] || null;
}

// DELETE: Remove a saved destination
export async function deleteDestination(id, userId, db = pool) {
    const result = await db.query(
        `DELETE FROM destinations
         WHERE id = $1 AND user_id = $2
         RETURNING id`,
        [id, userId]
    );

    return result.rows[0] || null;
}
