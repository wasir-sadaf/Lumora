const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const pool = require('../config/db');

const signToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const publicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email
});

const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, and password are required' });
    }

    const existing = await User.findByEmail(email);
    if (existing) {
      return res.status(409).json({ message: 'Email already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.createUser({ name, email, passwordHash });
    const token = signToken(user);

    return res.status(201).json({ token, user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: 'Signup failed', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'email and password are required' });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken(user);

    return res.json({ token, user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.json({ user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load profile', error: error.message });
  }
};

const getImpactSummary = async (req, res) => {
  try {
    const [donationRows] = await pool.query(
      `SELECT
        COUNT(*) AS total_donations,
        COALESCE(SUM(quantity), 0) AS food_saved_kg
       FROM donations
       WHERE user_id = ?`,
      [req.user.id]
    );

    const [claimRows] = await pool.query(
      `SELECT
        COUNT(*) AS total_claims,
        COALESCE(SUM(d.quantity), 0) AS claimed_food_kg
       FROM claims c
       JOIN donations d ON d.id = c.donation_id
       WHERE c.user_id = ?`,
      [req.user.id]
    );

    const [taskRows] = await pool.query(
      `SELECT
        COUNT(*) AS total_tasks,
        COALESCE(SUM(d.quantity), 0) AS delivered_food_kg
       FROM volunteer_tasks vt
       JOIN donations d ON d.id = vt.donation_id
       WHERE vt.user_id = ? AND vt.status = 'delivered'`,
      [req.user.id]
    );

    const donated = Number(donationRows[0].food_saved_kg || 0);
    const claimed = Number(claimRows[0].claimed_food_kg || 0);
    const delivered = Number(taskRows[0].delivered_food_kg || 0);
    const combinedFood = donated + claimed + delivered;

    return res.json({
      actions: {
        donations: Number(donationRows[0].total_donations || 0),
        claims: Number(claimRows[0].total_claims || 0),
        volunteerDeliveries: Number(taskRows[0].total_tasks || 0)
      },
      totals: {
        foodSavedKg: Number(combinedFood.toFixed(2)),
        co2SavedKg: Number((combinedFood * 2.5).toFixed(2)),
        waterSavedLiters: Number((combinedFood * 1000).toFixed(2))
      }
    });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load impact summary', error: error.message });
  }
};

module.exports = {
  signup,
  login,
  getMe,
  getImpactSummary
};
