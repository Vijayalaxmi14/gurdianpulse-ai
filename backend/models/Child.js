const mongoose = require('mongoose');

const ChildSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'child' },
  streakCount: { type: Number, default: 0 }
});

module.exports = mongoose.model('Child', ChildSchema);
