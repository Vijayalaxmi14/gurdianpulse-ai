const mongoose = require('mongoose');

const AlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, refPath: 'userModel', required: true },
  userModel: { type: String, required: true, enum: ['Child', 'Parent'] },
  type: { type: String, required: true },
  message: { type: String, required: true },
  severity: { type: String, enum: ["INFO", "WARNING", "CRITICAL"], default: "INFO" },
  date: { type: Date, default: Date.now },
  isRead: { type: Boolean, default: false }
});

module.exports = mongoose.model('Alert', AlertSchema);
