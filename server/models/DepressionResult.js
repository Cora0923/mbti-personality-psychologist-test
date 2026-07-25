const mongoose = require('mongoose');

const depressionResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: { type: [Number], required: true },
  totalScore: { type: Number, required: true },
  severity: { type: String, enum: ['none', 'mild', 'moderate', 'moderately-severe', 'severe'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('DepressionResult', depressionResultSchema);
