const mongoose = require('mongoose');

const WeeklySummarySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  weekStart: { type: Date, required: true },
  avgSleep: { type: Number, required: true },
  avgScreen: { type: Number, required: true },
  avgScore: { type: Number, required: true },
  riskTrend: { type: String, required: true },
  grade: { type: String, required: true },
  topSuggestion: { type: String, required: true }
});

module.exports = mongoose.model('WeeklySummary', WeeklySummarySchema);
