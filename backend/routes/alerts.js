const express = require('express');
const router = express.Router();
const Alert = require('../models/Alert');

router.get('/:userId', async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.params.userId }).sort({ timestamp: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/mark-read', async (req, res) => {
  try {
    await Alert.updateMany({ userId: req.body.userId, isRead: false }, { isRead: true });
    res.json({ message: "Alerts marked as read" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
