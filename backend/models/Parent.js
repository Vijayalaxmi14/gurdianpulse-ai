const mongoose = require('mongoose');

const ParentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'parent' },
  linkedChildId: { type: mongoose.Schema.Types.ObjectId, ref: 'Child' }
});

module.exports = mongoose.model('Parent', ParentSchema);
