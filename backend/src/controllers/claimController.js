const Claim = require('../models/claim');
const Donation = require('../models/donation');

// Action-based claim flow: any authenticated user can claim available food.
const createClaim = async (req, res) => {
  try {
    const { donationId } = req.body;

    if (!donationId) {
      return res.status(400).json({ message: 'donationId is required' });
    }

    const donation = await Donation.getDonationById(Number(donationId));
    if (!donation || donation.status !== 'available') {
      return res.status(409).json({ message: 'Donation is not available' });
    }

    const existing = await Claim.getByDonationId(Number(donationId));
    if (existing) {
      return res.status(409).json({ message: 'Donation already claimed' });
    }

    await Claim.createClaim({ userId: req.user.id, donationId: Number(donationId) });
    await Donation.updateDonationStatus(Number(donationId), 'claimed');

    return res.status(201).json({ message: 'Donation claimed' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to claim donation', error: error.message });
  }
};

const getMyClaims = async (req, res) => {
  try {
    const claims = await Claim.getMyClaims(req.user.id);
    return res.json(claims);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load claims', error: error.message });
  }
};

module.exports = {
  createClaim,
  getMyClaims
};
