const Donation = require('../models/donation');
const VolunteerTask = require('../models/volunteerTask');

// Action-based volunteer flow: any authenticated user can volunteer.
const createVolunteerTask = async (req, res) => {
  try {
    const { donationId } = req.body;

    if (!donationId) {
      return res.status(400).json({ message: 'donationId is required' });
    }

    const donation = await Donation.getDonationById(Number(donationId));
    if (!donation || !['claimed', 'in_delivery'].includes(donation.status)) {
      return res.status(409).json({ message: 'Donation is not ready for volunteering' });
    }

    const existingTask = await VolunteerTask.getByDonationId(Number(donationId));
    if (existingTask) {
      return res.status(409).json({ message: 'Volunteer task already accepted' });
    }

    const task = await VolunteerTask.createVolunteerTask({ userId: req.user.id, donationId: Number(donationId) });
    await Donation.updateDonationStatus(Number(donationId), 'in_delivery');

    return res.status(201).json({ message: 'Volunteer task accepted', taskId: task.id });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to accept volunteer task', error: error.message });
  }
};

const updateVolunteerTask = async (req, res) => {
  try {
    const taskId = Number(req.params.id);
    const { status } = req.body;

    if (!['accepted', 'picked_up', 'delivered'].includes(status)) {
      return res.status(400).json({ message: 'status must be accepted, picked_up, or delivered' });
    }

    const updated = await VolunteerTask.updateTaskStatus(taskId, req.user.id, status);
    if (!updated) {
      return res.status(404).json({ message: 'Volunteer task not found for user' });
    }

    const tasks = await VolunteerTask.getMyTasks(req.user.id);
    const task = tasks.find((item) => item.id === taskId);

    if (task) {
      const donationStatus = status === 'delivered' ? 'delivered' : 'in_delivery';
      const extras = status === 'delivered' ? { delivered_at: new Date() } : {};
      await Donation.updateDonationStatus(task.donation_id, donationStatus, extras);
    }

    return res.json({ message: 'Volunteer task updated' });
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update volunteer task', error: error.message });
  }
};

const getMyVolunteerTasks = async (req, res) => {
  try {
    const tasks = await VolunteerTask.getMyTasks(req.user.id);
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load volunteer tasks', error: error.message });
  }
};

const getOpenVolunteerTasks = async (_req, res) => {
  try {
    const tasks = await Donation.getOpenVolunteerDonations();
    return res.json(tasks);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to load open volunteer tasks', error: error.message });
  }
};

module.exports = {
  getOpenVolunteerTasks,
  createVolunteerTask,
  updateVolunteerTask,
  getMyVolunteerTasks
};
