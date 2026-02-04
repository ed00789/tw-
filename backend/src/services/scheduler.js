const cron = require('node-cron');
const Listing = require('../models/Listing');
const ScrapeLog = require('../models/ScrapeLog');
const { scrapeVintedListings } = require('./scraper');

async function runScheduledScrape() {
  const urls = (process.env.SCRAPE_URLS || '').split(',').map((url) => url.trim()).filter(Boolean);
  if (!urls.length) {
    return;
  }

  for (const searchUrl of urls) {
    try {
      const scraped = await scrapeVintedListings(searchUrl);
      await Promise.all(
        scraped.map((item) => Listing.findOneAndUpdate(
          { url: item.url },
          { ...item, searchUrl },
          { upsert: true, new: true }
        ))
      );

      await ScrapeLog.create({
        searchUrl,
        status: 'success',
        message: 'Scheduled scrape completed',
        listingsFound: scraped.length
      });
    } catch (error) {
      await ScrapeLog.create({
        searchUrl,
        status: 'error',
        message: error.message,
        listingsFound: 0
      });
    }
  }
}

function startScrapeScheduler() {
  const interval = process.env.SCRAPE_CRON || '*/15 * * * *';
  cron.schedule(interval, runScheduledScrape, { timezone: 'Europe/Paris' });
}

module.exports = { startScrapeScheduler };
