const { chromium } = require('playwright');

async function scrapeVintedListings(searchUrl) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1500);

    const data = await page.evaluate(() => {
      const raw = document.querySelector('#__NEXT_DATA__')?.textContent;
      if (!raw) {
        return null;
      }
      try {
        return JSON.parse(raw);
      } catch (error) {
        return null;
      }
    });

    if (!data) {
      return [];
    }

    const items = data?.props?.pageProps?.items || data?.props?.pageProps?.itemsResponse?.items || [];

    return items.map((item) => ({
      title: item?.title,
      price: Number(item?.price?.amount || item?.price || 0),
      currency: item?.price?.currency || 'EUR',
      photos: (item?.photos || []).map((photo) => photo?.url).filter(Boolean),
      size: item?.size_title || item?.size || '',
      brand: item?.brand_title || item?.brand || '',
      condition: item?.status || item?.item_condition || '',
      url: item?.url || item?.url_path ? `${location.origin}${item.url_path}` : item?.item_page?.url,
      listedAt: item?.created_at ? new Date(item.created_at) : null
    })).filter((item) => item.url);
  } finally {
    await browser.close();
  }
}

module.exports = { scrapeVintedListings };
