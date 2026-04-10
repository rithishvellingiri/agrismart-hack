const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');
const Recommendation = require('../models/Recommendation');
const User = require('../models/User');

// POST /api/recommendation
router.post('/recommendation', auth, async (req, res) => {
  try {
    const { landSize, budget, soilType, waterAvailability, riskPreference, location } = req.body;
    
    // Call ML Microservice
    const mlResponse = await axios.post(`${process.env.ML_SERVICE_URL}/recommend`, {
      land_size: landSize,
      budget: budget,
      soil_type: soilType,
      water_availability: waterAvailability,
      risk_preference: riskPreference,
      location: location
    });

    const recommendation = new Recommendation({
      userId: req.user.userId,
      inputs: { landSize, budget, soilType, waterAvailability, riskPreference, location },
      results: mlResponse.data.recommendations.map(r => ({
        cropName: r.crop_name,
        expectedProfit: r.expected_profit,
        riskScore: r.risk_score,
        yieldEstimate: r.yield_estimate,
        sellingWindow: r.selling_window,
        investmentBreakdown: r.investment_breakdown
      })),
      summary: mlResponse.data.summary
    });

    await recommendation.save();
    res.status(201).json(recommendation);
  } catch (err) {
    console.error('ML Service Error:', err.message);
    res.status(500).json({ message: 'Error getting recommendations from AI engine' });
  }
});

// GET /api/history
router.get('/history', auth, async (req, res) => {
  try {
    const history = await Recommendation.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/user
router.get('/user', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
