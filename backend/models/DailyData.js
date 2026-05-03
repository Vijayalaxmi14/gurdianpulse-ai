const mongoose = require('mongoose');

const DailyDataSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Child', required: true },
  date: { type: Date, required: true },
  sleepHours: { type: Number, required: true },
  screenTime: { type: Number, required: true },
  studyHours: { type: Number, default: 0 },
  sleepQuality: { type: Number, default: 5 },
  stressLevel: { type: Number, default: 5 },
  physicalActivity: { type: Number, default: 0 },
  caffeineIntake: { type: Number, default: 0 },
  academicPressure: { type: Number, default: 5 },
  deviceBeforeSleep: { type: String, enum: ["Yes", "No"], default: "No" },
  age: { type: Number, default: 18 },
  gender: { type: String, enum: ["Male", "Female"], default: "Female" },
  mood: { type: String, enum: ["happy", "neutral", "sad", "angry"], required: true },
  activityLevel: { type: String, enum: ["low", "medium", "high"], required: true },
  journalText: { type: String, default: "" },
  journalSentiment: { type: Number, default: 0 },
  immuneScore: { type: Number, required: true },
  anxietyRisk: { type: String, enum: ["LOW", "MEDIUM", "HIGH"], required: true },
  suggestions: { type: [String], default: [] },
  burnoutRisk: { type: String, enum: ["LOW", "MEDIUM", "HIGH"], default: "LOW" }
});

module.exports = mongoose.model('DailyData', DailyDataSchema);
