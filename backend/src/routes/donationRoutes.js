const express = require('express');
const donationController = require('../controllers/donationController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', donationController.createDonation);
router.get('/', donationController.getAvailableDonations);
router.get('/me', donationController.getMyDonations);

module.exports = router;
