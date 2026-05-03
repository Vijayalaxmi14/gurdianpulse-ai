const express = require('express');
const router = express.Router();
const axios = require('axios');
const DailyData = require('../models/DailyData');
const HabitStreak = require('../models/HabitStreak');
const { calculateScore, generateSuggestions } = require('../controllers/scoreController');
const { checkAndTriggerAlerts } = require('../controllers/alertController');

// Helper function to update streaks
const updateStreaks = async (userId) => {
  try {
    const habitTypes = [
      { type: 'sleep', name: 'Sleep Tracker' },
      { type: 'screen', name: 'Screen Time Control' },
      { type: 'mood', name: 'Mood Check-in' },
      { type: 'activity', name: 'Activity Log' }
    ];

    for (const habit of habitTypes) {
      let streak = await HabitStreak.findOne({ userId, habitType: habit.type });
      if (!streak) {
        streak = new HabitStreak({
          userId,
          habitType: habit.type,
          habitName: habit.name,
          icon: '🔥',
          count: 1,
          lastUpdated: new Date()
        });
      } else {
        // Check if last update was today
        const lastUpdate = new Date(streak.lastUpdated);
        const today = new Date();
        
        // Reset time to midnight for accurate day comparison
        const lastUpdateDate = new Date(lastUpdate.getFullYear(), lastUpdate.getMonth(), lastUpdate.getDate());
        const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        const diffTime = todayDate.getTime() - lastUpdateDate.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          // Exactly one day since last update - increment streak
          streak.count += 1;
          streak.lastUpdated = new Date();
        } else if (diffDays > 1) {
          // More than one day - reset streak
          streak.count = 1;
          streak.lastUpdated = new Date();
        }
        // If diffDays is 0 (today), we don't increment, but we could update lastUpdated if we wanted
        // but it's better to keep the first timestamp of the day for streak logic.
      }
      await streak.save();
    }
  } catch (e) {
    console.error('Streak Update Error:', e.message);
  }
};

// Submit daily data
router.post('/submit', async (req, res) => {
  try {
    const { 
      userId, sleepHours, screenTime, mood, activityLevel, journalText,
      studyHours, sleepQuality, stressLevel, physicalActivity, caffeineIntake, academicPressure, deviceBeforeSleep, age, gender
    } = req.body;
    
    const { immuneScore, anxietyRisk } = calculateScore(sleepHours, screenTime, mood, activityLevel, { stressLevel, academicPressure });
    const suggestions = generateSuggestions(sleepHours, screenTime, mood, activityLevel, immuneScore);
    
    // 1. Call ML Stress Prediction
    let burnoutRisk = "LOW";
    try {
      const mlRes = await axios.post('http://127.0.0.1:5000/predict_stress', {
        studyHours, screenTime, sleepDuration: sleepHours, sleepQuality,
        stressLevel, physicalActivity, caffeineIntake, academicPressure,
        gender, deviceBeforeSleep
      });
      burnoutRisk = mlRes.data.risk || "LOW";
    } catch (e) {
      console.error("Stress Prediction Error:", e.message);
    }

    // 2. Call ML Journal Analysis
    let journalSentiment = 0;
    if (journalText) {
      try {
        const sentimentRes = await axios.post('http://127.0.0.1:5000/analyze_journal', { text: journalText });
        journalSentiment = sentimentRes.data.sentimentScore || 0;
      } catch (e) {
        console.error("Journal Analysis Error:", e.message);
      }
    }

    const newData = new DailyData({
      userId,
      date: new Date(),
      sleepHours,
      screenTime,
      studyHours,
      sleepQuality,
      stressLevel,
      physicalActivity,
      caffeineIntake,
      academicPressure,
      deviceBeforeSleep,
      age,
      gender,
      mood,
      activityLevel,
      journalText,
      journalSentiment,
      immuneScore,
      anxietyRisk,
      suggestions,
      burnoutRisk
    });

    await newData.save();

    // 3. Update streaks
    await updateStreaks(userId);

    // 4. Trigger alerts (get previous data)
    try {
      const lastData = await DailyData.find({ userId }).sort({ date: -1 }).skip(1).limit(1);
      if (lastData.length > 0) {
        await checkAndTriggerAlerts(userId, newData, lastData[0]);
      }
    } catch (e) {
      console.error("Alert Trigger Error:", e.message);
    }

    res.status(201).json(newData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all entries for a user (for viewing history and previous reports)
router.get('/:userId', async (req, res) => {
  try {
    const data = await DailyData.find({ userId: req.params.userId }).sort({ date: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
