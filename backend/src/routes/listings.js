const express = require('express');
const Listing = require('../models/Listing');
const ScrapeLog = require('../models/ScrapeLog');
const User = require('../models/User');
const { requireAuth } = require('../utils/auth');
const { scrapeVintedListings } = require('../services/scraper');

const router = express.Router();

router.get('/', requireAuth, async (req, res) => {
  const { minPrice, maxPrice, brand, size, sort } = req.query;
  const filters = {};
  if (minPrice || maxPrice) {
    filters.price = {};
    if (minPrice) filters.price.$gte = Number(minPrice);
    if (maxPrice) filters.price.$lte = Number(maxPrice);
  }
  if (brand) filters.brand = brand;
  if (size) filters.size = size;

  const sortConfig = sort === 'price' ? { price: 1 } : { listedAt: -1 };
  const listings = await Listing.find(filters).sort(sortConfig).limit(200);
  res.json(listings);
});

router.get('/saved-searches', requireAuth, async (req, res) => {
  const user = await User.findById(req.user.sub);
  res.json(user?.savedSearches || []);
});

router.post('/saved-searches', requireAuth, async (req, res) => {
  const { url, label } = req.body;
  if (!url) {
    return res.status(400).json({ error: 'url required' });
  }
  const user = await User.findById(req.user.sub);
  user.savedSearches.push({ url, label });
  await user.save();
  return res.status(201).json(user.savedSearches);
});

router.post('/scrape', requireAuth, async (req, res) => {
  const { searchUrl } = req.body;
  if (!searchUrl) {
    return res.status(400).json({ error: 'searchUrl required' });
  }

  try {
    const scraped = await scrapeVintedListings(searchUrl);
    const upserts = await Promise.all(
      scraped.map((item) => Listing.findOneAndUpdate(
        { url: item.url },
        { ...item, searchUrl },
        { upsert: true, new: true }
      ))
    );

    await ScrapeLog.create({
      searchUrl,
      status: 'success',
      message: 'Scrape completed',
      listingsFound: upserts.length
    });

    return res.json({ count: upserts.length });
  } catch (error) {
    await ScrapeLog.create({
      searchUrl,
      status: 'error',
      message: error.message,
      listingsFound: 0
    });
    return res.status(500).json({ error: 'Scrape failed' });
  }
});

module.exports = router;
