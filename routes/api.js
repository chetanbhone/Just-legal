// routes/api.js
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Lawyer = require('../models/Lawyer');
const Review = require('../models/Review');

// ─── USER / ENQUIRY ──────────────────────────────────────────────────────────

// POST /api/enquiry  – save contact form
router.post('/enquiry', async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.json({ success: true, message: 'Enquiry saved successfully', id: user._id });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// GET /api/enquiries – list all (admin)
router.get('/enquiries', async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── LAWYERS ─────────────────────────────────────────────────────────────────

// GET /api/lawyers
router.get('/lawyers', async (req, res) => {
  try {
    const lawyers = await Lawyer.find({ isAvailable: true }).sort({ rating: -1 });
    res.json({ success: true, data: lawyers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/lawyers/:id
router.get('/lawyers/:id', async (req, res) => {
  try {
    const lawyer = await Lawyer.findById(req.params.id);
    if (!lawyer) return res.status(404).json({ success: false, message: 'Lawyer not found' });
    const reviews = await Review.find({ lawyer: req.params.id }).sort({ createdAt: -1 });
    res.json({ success: true, data: { ...lawyer.toObject(), reviews } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/lawyers – add a lawyer (admin seeding)
router.post('/lawyers', async (req, res) => {
  try {
    const lawyer = new Lawyer(req.body);
    await lawyer.save();
    res.json({ success: true, data: lawyer });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ─── REVIEWS ─────────────────────────────────────────────────────────────────

// GET /api/reviews/:lawyerId
router.get('/reviews/:lawyerId', async (req, res) => {
  try {
    const reviews = await Review.find({ lawyer: req.params.lawyerId }).sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/reviews
router.post('/reviews', async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();

    // Recalculate lawyer rating
    const allReviews = await Review.find({ lawyer: req.body.lawyer });
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Lawyer.findByIdAndUpdate(req.body.lawyer, {
      rating: Math.round(avg * 10) / 10,
      reviewCount: allReviews.length
    });

    res.json({ success: true, data: review });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ─── PAYMENT ─────────────────────────────────────────────────────────────────

// GET /api/payment-link
router.get('/payment-link', (req, res) => {
  res.json({ success: true, link: process.env.RAZORPAY_LINK || 'https://rzp.io/rzp/pALyucv' });
});

module.exports = router;
