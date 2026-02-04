const mongoose = require('mongoose');

const ScrapeLogSchema = new mongoose.Schema(
  {
    searchUrl: String,
    status: String,
    message: String,
    listingsFound: Number,
    executedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ScrapeLog', ScrapeLogSchema);
