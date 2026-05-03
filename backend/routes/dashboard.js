const express = require('express');
const router = express.Router();
const DailyData = require('../models/DailyData');
const Parent = require('../models/Parent');
const Child = require('../models/Child');

// Get child dashboard data
router.get('/child/:userId', async (req, res) => {
  try {
    const data = await DailyData.find({ userId: req.params.userId }).sort({ date: -1 }).limit(20);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get parent dashboard data (linked child's data)
router.get('/parent/:parentId', async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.parentId);
    if (!parent || !parent.linkedChildId) {
      return res.status(404).json({ message: "No linked child found" });
    }
    const data = await DailyData.find({ userId: parent.linkedChildId }).sort({ date: -1 }).limit(20);
    const child = await Child.findById(parent.linkedChildId).select('name');
    res.json({ childName: child.name, childId: parent.linkedChildId, history: data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
