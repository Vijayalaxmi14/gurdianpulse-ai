const express = require('express');
const router = express.Router();
const HabitStreak = require('../models/HabitStreak');

router.get('/:userId', async (req, res) => {
  try {
    const streaks = await HabitStreak.find({ userId: req.params.userId });
    res.json(streaks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
