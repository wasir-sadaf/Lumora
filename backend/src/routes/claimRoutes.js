const express = require('express');
const claimController = require('../controllers/claimController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/', claimController.createClaim);
router.get('/me', claimController.getMyClaims);

module.exports = router;
