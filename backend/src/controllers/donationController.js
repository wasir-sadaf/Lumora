const Donation = require('../models/donation');

// Action-based donation flow: any authenticated user can donate.
const createDonation = async (req, res) => {
  try {
    const { title, description, quantity, expiryDate, locationName, latitude, longitude } = req.body;

    if (!title || !quantity || !locationName) {
      return res.status(400).json({ message: 'title, quantity, and locationName are required' });
    }

    const created = await Donation.createDonation({
      userId: req.user.id,
      title,
      description: description || null,
      quantity: Number(quantity),
      expiryDate: expiryDate || null,
      locationName,
      latitude: latitude ?? null,
      longitude: longitude ?? null
    });

    return res.status(201).json({ message: 'Donation created', donationId: created.id });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create donation', error: error.message });
  }
};

const getAvailableDonations = async (_req, res) => {
  try {
    const donations = await Donation.getAvailableDonations();
    return res.json(donations);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load donations', error: error.message });
  }
};

const getMyDonations = async (req, res) => {
  try {
    const donations = await Donation.getMyDonations(req.user.id);
    return res.json(donations);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load user donations', error: error.message });
  }
};

module.exports = {
  createDonation,
  getAvailableDonations,
  getMyDonations
};
