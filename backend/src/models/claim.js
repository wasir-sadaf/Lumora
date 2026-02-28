const pool = require('../config/db');

const createClaim = async ({ userId, donationId }) => {
  const [result] = await pool.query(
    `INSERT INTO claims (user_id, donation_id)
     VALUES (?, ?)`,
    [userId, donationId]
  );

  return { id: result.insertId };
};

const getByDonationId = async (donationId) => {
  const [rows] = await pool.query('SELECT * FROM claims WHERE donation_id = ? LIMIT 1', [donationId]);
  return rows[0] || null;
};

const getMyClaims = async (userId) => {
  const [rows] = await pool.query(
    `SELECT c.*, d.title, d.description, d.quantity, d.location_name, d.status, d.expiry_date
     FROM claims c
     JOIN donations d ON d.id = c.donation_id
     WHERE c.user_id = ?
     ORDER BY c.created_at DESC`,
    [userId]
  );

  return rows;
};

module.exports = {
  createClaim,
  getByDonationId,
  getMyClaims
};
