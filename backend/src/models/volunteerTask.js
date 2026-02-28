const pool = require('../config/db');

const createVolunteerTask = async ({ userId, donationId }) => {
  const [result] = await pool.query(
    `INSERT INTO volunteer_tasks (user_id, donation_id, status)
     VALUES (?, ?, 'accepted')`,
    [userId, donationId]
  );

  return { id: result.insertId };
};

const getByDonationId = async (donationId) => {
  const [rows] = await pool.query('SELECT * FROM volunteer_tasks WHERE donation_id = ? LIMIT 1', [donationId]);
  return rows[0] || null;
};

const updateTaskStatus = async (taskId, userId, status) => {
  const [result] = await pool.query(
    `UPDATE volunteer_tasks
     SET status = ?, updated_at = NOW()
     WHERE id = ? AND user_id = ?`,
    [status, taskId, userId]
  );

  return result.affectedRows > 0;
};

const getMyTasks = async (userId) => {
  const [rows] = await pool.query(
    `SELECT vt.*, d.title, d.description, d.quantity, d.location_name, d.status AS donation_status
     FROM volunteer_tasks vt
     JOIN donations d ON d.id = vt.donation_id
     WHERE vt.user_id = ?
     ORDER BY vt.created_at DESC`,
    [userId]
  );

  return rows;
};

module.exports = {
  createVolunteerTask,
  getByDonationId,
  updateTaskStatus,
  getMyTasks
};
