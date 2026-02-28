const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = require('../config/db');

const ensureDatabaseExists = async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
  await connection.end();
};

const run = async () => {
  try {
    await ensureDatabaseExists();

    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    for (const statement of schemaSql.split(';')) {
      const sql = statement.trim();
      if (sql) {
        await pool.query(sql);
      }
    }

    await pool.query('DELETE FROM volunteer_tasks');
    await pool.query('DELETE FROM claims');
    await pool.query('DELETE FROM donations');

    const passwordHash = await bcrypt.hash('password123', 10);

    await pool.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES
       ('Mina Action', 'action@lumora.app', ?),
       ('Noah Network', 'noah@lumora.app', ?),
       ('Ava Community', 'ava@lumora.app', ?)
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      [passwordHash, passwordHash, passwordHash]
    );

    const [actionUsers] = await pool.query("SELECT id FROM users WHERE email = 'action@lumora.app' LIMIT 1");
    const [noahUsers] = await pool.query("SELECT id FROM users WHERE email = 'noah@lumora.app' LIMIT 1");
    const [avaUsers] = await pool.query("SELECT id FROM users WHERE email = 'ava@lumora.app' LIMIT 1");

    const actionId = actionUsers[0].id;
    const noahId = noahUsers[0].id;
    const avaId = avaUsers[0].id;

    await pool.query(
      `INSERT INTO donations
        (user_id, title, description, quantity, expiry_date, location_name, latitude, longitude, status, delivered_at)
       VALUES
        (?, 'Fresh Bread', 'Unsold artisan bread loaves', 8, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'Downtown Bakery', 40.7128, -74.0060, 'available', NULL),
        (?, 'Vegetable Mix', 'Mixed vegetables from local market', 12, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'Green Market', 40.7150, -74.0110, 'claimed', NULL),
        (?, 'Cooked Rice Meals', 'Packaged meals for dinner', 15, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 'Community Kitchen', 40.7182, -74.0150, 'delivered', NOW())`,
      [noahId, noahId, avaId]
    );

    const [claimedDonation] = await pool.query(
      "SELECT id FROM donations WHERE title = 'Vegetable Mix' ORDER BY id DESC LIMIT 1"
    );
    const [deliveredDonation] = await pool.query(
      "SELECT id FROM donations WHERE title = 'Cooked Rice Meals' ORDER BY id DESC LIMIT 1"
    );

    const claimedDonationId = claimedDonation[0].id;
    const deliveredDonationId = deliveredDonation[0].id;

    await pool.query(
      `INSERT INTO claims (user_id, donation_id)
       VALUES
       (?, ?),
       (?, ?)`,
      [actionId, claimedDonationId, actionId, deliveredDonationId]
    );

    await pool.query(
      `INSERT INTO volunteer_tasks (user_id, donation_id, status)
       VALUES
       (?, ?, 'accepted'),
       (?, ?, 'delivered')`,
      [avaId, claimedDonationId, actionId, deliveredDonationId]
    );

    console.log('Seed complete. Demo password for all users: password123');
    console.log('Action users: action@lumora.app, noah@lumora.app, ava@lumora.app');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

run();
