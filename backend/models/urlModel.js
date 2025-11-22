const pool = require("../config/db");

// Create new link
async function createLink(code, url) {
  const result = await pool.query(
    `INSERT INTO urls (short_id, original_url)
     VALUES ($1, $2)
     RETURNING *`,
    [code, url]
  );
  return result.rows[0];
}

// Check if code exists
async function findByCode(code) {
  const result = await pool.query(
    `SELECT * FROM urls WHERE short_id = $1`,
    [code]
  );
  return result.rows[0];
}

// Redirect: increment clicks + update last_clicked
async function incrementClicks(code) {
  await pool.query(
    `UPDATE urls 
     SET clicks = clicks + 1,
         last_clicked = CURRENT_TIMESTAMP
     WHERE short_id = $1`,
    [code]
  );
}

// Delete link
async function deleteLink(code) {
  return pool.query(`DELETE FROM urls WHERE short_id = $1`, [code]);
}

// List all links
async function getAllLinks() {
  const result = await pool.query(
    `SELECT * FROM urls ORDER BY id DESC`
  );
  return result.rows;
}

module.exports = {
  createLink,
  findByCode,
  incrementClicks,
  deleteLink,
  getAllLinks,
};
