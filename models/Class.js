const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: { type: String, required: true },
  year: { type: Number, required: true, min: 2000 },
  shift: { type: String, enum: ['Manhã', 'Tarde', 'Noite'], required: true },
  capacity: { type: Number, required: true, min: 1 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Class', classSchema);