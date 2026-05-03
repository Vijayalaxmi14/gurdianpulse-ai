const express = require('express');
const router = express.Router();
const Parent = require('../models/Parent');
const Child = require('../models/Child');
const DailyData = require('../models/DailyData');
const Alert = require('../models/Alert');

// List all linked children for a parent
router.get('/list/:parentId', async (req, res) => {
  try {
    const parent = await Parent.findById(req.params.parentId).populate('linkedChildIds');
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    
    // For each linked child, fetch their latest status from DailyData
    const childrenWithStatus = await Promise.all(parent.linkedChildIds.map(async (child) => {
      const latestData = await DailyData.findOne({ userId: child._id }).sort({ date: -1 });
      const unreadAlerts = await Alert.countDocuments({ userId: child._id, isRead: false, severity: 'CRITICAL' });
      
      return {
        childId: child._id,
        name: child.name,
        age: 12, // Default or from child profile if added
        currentScore: latestData ? latestData.immuneScore : null,
        currentRisk: latestData ? latestData.burnoutRisk : 'LOW',
        hasCriticalAlert: unreadAlerts > 0
      };
    }));
    
    res.json(childrenWithStatus);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific child's dashboard data (using child's user ID)
router.get('/dashboard/:parentId/:childId', async (req, res) => {
  try {
    const data = await DailyData.find({ 
      userId: req.params.childId 
    }).sort({ date: -1 }).limit(7);
    
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get specific child's alerts
router.get('/alerts/:parentId/:childId', async (req, res) => {
  try {
    const alerts = await Alert.find({ 
      userId: req.params.childId 
    }).sort({ date: -1 });
    
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get child's parent info (for chat)
router.get('/parent/:childId', async (req, res) => {
  try {
    const parent = await Parent.findOne({ linkedChildId: req.params.childId });
    if (!parent) {
      // Try searching in linkedChildIds array if it's a newer schema
      const parentAlt = await Parent.findOne({ linkedChildIds: req.params.childId });
      if (!parentAlt) return res.status(404).json({ message: "No parent linked to this child" });
      return res.json(parentAlt);
    }
    res.json(parent);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
