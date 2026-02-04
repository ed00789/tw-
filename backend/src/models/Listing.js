const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema(
  {
    title: String,
    price: Number,
    currency: { type: String, default: 'EUR' },
    photos: [String],
    size: String,
    brand: String,
    condition: String,
    url: { type: String, required: true, unique: true },
    listedAt: Date,
    source: { type: String, default: 'vinted' },
    searchUrl: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Listing', ListingSchema);
