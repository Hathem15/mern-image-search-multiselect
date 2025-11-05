const express = require('express');
const axios = require('axios');
const Search = require('../models/Search');
const router = express.Router();

function ensureAuth(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.status(401).json({ message: 'Unauthorized' });
}

// POST /api/search { term }
router.post('/search', ensureAuth, async (req, res) => {
  try {
    const { term } = req.body;
    if (!term) return res.status(400).json({ message: 'term required' });

    // store search
    await Search.create({ userId: req.user._id, term });

    // call Unsplash
    const url = 'https://api.unsplash.com/search/photos';
    const response = await axios.get(url, {
      params: { query: term, per_page: 30 },
      headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}` }
    });

    const results = response.data.results.map(r => ({
      id: r.id,
      thumb: r.urls.thumb,
      small: r.urls.small,
      full: r.urls.full,
      alt: r.alt_description
    }));

    res.json({ term, total: response.data.total, results });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/top-searches
router.get('/top-searches', ensureAuth, async (req, res) => {
  const top = await Search.aggregate([
    { $group: { _id: '$term', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 }
  ]);
  res.json(top.map(t => ({ term: t._id, count: t.count })));
});

// GET /api/history
router.get('/history', ensureAuth, async (req, res) => {
  const history = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(50);
  res.json(history.map(h => ({ term: h.term, timestamp: h.timestamp })));
});

module.exports = router;
