// Renders public/og-image.png (1200×630), the picture shown when the site is shared, in the ads' owner mosaic:
// four business owners in their premises, labelled with the kind of business, beside the hero line in the serif.
// The drawing lives in scripts/ad-creative.mjs with the paid social ad images, so the two always match.
// Run with `npm run og` (uses the installed Microsoft Edge through Playwright; PW_EXECUTABLE for another Chromium).
process.argv.push('--og');
await import('./ad-creative.mjs');
