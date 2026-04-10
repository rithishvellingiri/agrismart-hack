const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  inputs: {
    landSize: Number,
    budget: Number,
    soilType: String,
    waterAvailability: String,
    riskPreference: String,
    location: String
  },
  results: [
    {
      cropName: String,
      expectedProfit: Number,
      riskScore: Number,
      yieldEstimate: Number,
      sellingWindow: String,
      investmentBreakdown: Object
    }
  ],
  summary: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
