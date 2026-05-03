const mongoose = require('mongoose');

const HabitStreakSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Child', required: true },
  habitType: { type: String, enum: ["sleep", "screen", "mood", "activity"], required: true },
  habitName: { type: String, required: true },
  icon: { type: String, default: "🔥" },
  count: { type: Number, default: 0 },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HabitStreak', HabitStreakSchema);
