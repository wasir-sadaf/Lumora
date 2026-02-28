const pool = require('../config/db');

const createDonation = async ({
  userId,
  title,
  description,
  quantity,
  expiryDate,
  locationName,
  latitude,
  longitude
}) => {
  const [result] = await pool.query(
    `INSERT INTO donations
      (user_id, title, description, quantity, expiry_date, location_name, latitude, longitude, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'available')`,
    [userId, title, description, quantity, expiryDate, locationName, latitude, longitude]
  );

  return { id: result.insertId };
};

const getAvailableDonations = async () => {
  const [rows] = await pool.query(
    `SELECT d.*, u.name AS donor_name
     FROM donations d
     JOIN users u ON u.id = d.user_id
     WHERE d.status = 'available'
     ORDER BY d.created_at DESC`
  );

  return rows;
};

const getDonationById = async (id) => {
  const [rows] = await pool.query('SELECT * FROM donations WHERE id = ? LIMIT 1', [id]);
  return rows[0] || null;
};

const updateDonationStatus = async (id, status, extraSet = {}) => {
  const fields = ['status = ?'];
  const values = [status];

  Object.entries(extraSet).forEach(([key, value]) => {
    fields.push(`${key} = ?`);
    values.push(value);
  });

  values.push(id);

  const [result] = await pool.query(
    `UPDATE donations
     SET ${fields.join(', ')}, updated_at = NOW()
     WHERE id = ?`,
    values
  );

  return result.affectedRows > 0;
};

const getMyDonations = async (userId) => {
  const [rows] = await pool.query(
    `SELECT * FROM donations
     WHERE user_id = ?
     ORDER BY created_at DESC`,
    [userId]
  );

  return rows;
};

const getOpenVolunteerDonations = async () => {
  const [rows] = await pool.query(
    `SELECT d.*, u.name AS donor_name
     FROM donations d
     JOIN users u ON u.id = d.user_id
     LEFT JOIN volunteer_tasks vt ON vt.donation_id = d.id
     WHERE d.status = 'claimed' AND vt.id IS NULL
     ORDER BY d.updated_at DESC`
  );

  return rows;
};

module.exports = {
  createDonation,
  getAvailableDonations,
  getDonationById,
  updateDonationStatus,
  getMyDonations,
  getOpenVolunteerDonations
};
