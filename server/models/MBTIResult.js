const mongoose = require('mongoose');

const mbtiResultSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers: { type: [Number], required: true },
  result: { type: String, required: true },
  scores: { E: Number, I: Number, S: Number, N: Number, T: Number, F: Number, J: Number, P: Number }
}, { timestamps: true });

module.exports = mongoose.model('MBTIResult', mbtiResultSchema);
