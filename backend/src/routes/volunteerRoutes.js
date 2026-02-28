const express = require('express');
const volunteerController = require('../controllers/volunteerController');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/open', volunteerController.getOpenVolunteerTasks);
router.post('/', volunteerController.createVolunteerTask);
router.patch('/:id', volunteerController.updateVolunteerTask);
router.get('/me', volunteerController.getMyVolunteerTasks);

module.exports = router;
