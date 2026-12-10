# Photos, logo and link previews

## The rule
Real photos of Me² (the Command Centre, the team, real client work) always beat stock. Any stock photo is **atmosphere only**: never captioned or described as Me²'s office, team or clients, and when one is used the footer must say "Photos are illustrative stock images." Never use stock or AI-generated people as staff or testimonials.

## Photos in use
Proposed in the Dec 2026 ground-up redesign (branch `claude/project-thread-1osega`, not live). All Unsplash Licence, atmosphere only: businesses at work, never captioned as Me²'s team, office or clients; the home page footer says "Photos are illustrative stock images." No photo suggests one industry as our market (a shop owner holding keys was dropped for reading as real estate). EC, 9 Dec 2026: "less manual labour vibes", so the potter, blacksmith, machinist, workbench and roaster were swapped for offices, shops, studios and clinics.

EC, 9 Dec 2026: with the photos taken out of the sections the page was "i hate that" (the page sections), so the three "Start where it hurts most" tiles (clinic-owner, plant-shop-owner, gift-shop-owner, each labelled), the photo beside the back-office list (pharmacist, consultant, cafe-owner, bakery, florist, barista, salon-owner) and the photo beside the promises (shop-owner) are back. Avoid photos that show a real business's name or sign.

The owner photos carry a short label naming a kind of business ("Café owner", "Gym owner"): EC, 9 Dec 2026, "how am I supposed to know that they're business owners?". The label is a kind of business, never a name, and never a client.

| File | Where | Photographer and source |
| --- | --- | --- |
| `src/assets/photos/cafe-owner.jpg` | Hero (first of five that cross-fade: café, shop, salon, restaurant, gym; each labelled with the kind of business); version C strip | SpotOn, unsplash.com/photos/2cGIkBSspFM |
| `src/assets/photos/shop-owner.jpg` | Hero; version B gallery | Centre for Ageing Better, unsplash.com/photos/FsQ0fGd4Xfw |
| `src/assets/photos/salon-owner.jpg` | Hero; version C strip (cropped on the right so she sits clear of the headline) | Land O'Lakes, Inc., unsplash.com/photos/A5xiXjyxmAU |
| `src/assets/photos/restaurant-owner.jpg` | Hero; version B gallery | Vitaly Gariev, unsplash.com/photos/QGg-vsPYbu8 |
| `src/assets/photos/gym-owner.jpg` | Hero; version C strip | Vitaly Gariev, unsplash.com/photos/V-gUIqzSXig |
| `src/assets/photos/pharmacist.jpg` | Version C strip | National Cancer Institute, unsplash.com/photos/byGTytEGjBo |
| `src/assets/photos/plant-shop-owner.jpg` | Version B gallery | Daniel Manta, unsplash.com/photos/OAe-Mpn02P8 |
| `src/assets/photos/clinic-owner.jpg` | Version B gallery | Omar Lopez, unsplash.com/photos/oovoC0zQjxw |
| `src/assets/photos/gift-shop-owner.jpg` | Version B gallery | ALLAN LAINEZ, unsplash.com/photos/hGdZAztpqv4 |
| `src/assets/photos/consultant.jpg` | Back-office menu | Vitaly Gariev, unsplash.com (photo-1758598306980-c47a94c6708c) |
| `src/assets/photos/bakery.jpg` | Back-office menu | Ekaterina Tyapkina, unsplash.com/photos/b5kN9ClBRNU |
| `src/assets/photos/florist.jpg` | Back-office menu | Ellicia, unsplash.com/photos/24HcJhf0u6M |
| `src/assets/photos/barista.jpg` | Back-office menu | Brooke Cagle, unsplash.com/photos/8jp-6SjVibM |
| `src/assets/photos/dentist.jpg` | Back-office menu | Harold Hisona, unsplash.com (photo-1777331903190-341a3dd0441b) |
| `src/assets/photos/architect.jpg` | Back-office menu | GN Group, unsplash.com (photo-1772442198907-765685249ea4) |
| `src/assets/photos/shopkeeper.jpg` | "An extra set of hands" tile | Piret Ilver, unsplash.com (photo-1612012061228-78e9cb64cc16) |
| `src/assets/photos/busy-shop.jpg` | "The whole back office" tile; back-office menu; behind version B's person section | Jay lee, unsplash.com/photos/EgoTV1eqKyY |
| `src/assets/photos/storefront.jpg` | "Websites" tile | Kouji Tsuru, unsplash.com/photos/8QOiBUsU9FE |
| `src/assets/photos/open-late.jpg` | Behind the closing contact section, darkened | Khachik Simonian, unsplash.com/photos/XYavU5BGF9o |

Before (v0.13 to Nov 2026): none. Since v0.13 (9 Oct 2026) the page uses no photographs: the real estate keys photo (Unsplash, Maria Ziegler) was removed with the real estate section, and the footer's stock-photo note with it. The hero's Command Centre board, the demo and the type carry the page.

## Portfolio images (v0.15 proposal)
Screenshots of real Me² projects, in `src/assets/work/<image>.png`, named by the project's `image` key in `content.work.items` (`src/content/site.ts`). Astro resizes them to AVIF and WebP at build time.

| File | What it is | Status |
| --- | --- | --- |
| `src/assets/work/apnre.png`, `apnre-phone.png`, `apnre-phone-2.png` | The home page of apnre.com.au at 1600×1000 and on a 390×844 phone (at 2×), captured 9 Oct 2026 (hero and the "one team" section; no staff photos). A fourth, wide "explore" shot was dropped on 14 Nov 2026 (EC: the top three are fine without it), so every project shows three | EC, 26 Oct 2026: APN's OK confirmed |
| `src/assets/work/serenive.png`, `serenive-phone.png`, `serenive-phone-2.png` | serenive.com.au at 1600×1000 and on a 390×844 phone (at 2×), recaptured 12 Nov 2026 after EC said the first set (mid-page sections) "isn't what the site looks like": the hero on computer and phone, and "A sanctuary from the everyday" on the phone. The person in the hero is seen from behind, not identifiable. The treatments list (a face, and prices) is left out | EC, 12 Nov 2026: Serenive's OK confirmed |
| `src/assets/work/mesquared-media.png`, `mesquared-media-phone.png`, `mesquared-media-phone-2.png` | mesquaredmedia.com (Me²'s own photo-editing service) at the same sizes, recaptured 12 Nov 2026 after EC called the first set "awful": the hero with its before-and-after on computer and phone, and the edits menu on the phone. They show Me² Media's own per-photo prices; EC to confirm that's fine | EC, 12 Nov 2026: approved, although Me² Media is AI-first |

Never use a screenshot that shows or names an individual person (team pages, agent profiles, reviews). A project without an image is not shown.

**Adding a photo:** put it in `src/assets/photos/` (landscape, at least 2000px wide, metadata stripped), show it with Astro's `<Image>` so it is resized at build time, add a row here with the photographer and source, and put the footer note back (`footer.imagery` in `src/content/site.ts`).

## Logo
| File | What it is |
| --- | --- |
| `src/assets/brand/me2-logo-supplied.png` | The me² logo EC supplied on 7 Oct 2026 (427×328 PNG) |
| `src/assets/brand/me2-logo.svg` | Vector version traced from that PNG (navy "me", coral "2"). Used on light backgrounds |
| `src/assets/brand/me2-logo-light.svg` | The same with a white "me", for the header, footer and dark backgrounds |
| `public/logo.png` | 1200px-wide PNG at a fixed address (`/logo.png`) for email signatures, partners and search engines |
| `public/favicon.svg`, `favicon-32.png`, `favicon.ico`, `apple-touch-icon.png` | Browser tab and phone home-screen icons. `favicon.ico` (16, 32 and 48px) is for anything that asks for that path instead of reading the page, such as bookmark and link-preview services and Google's icon crawler |

The SVGs were traced from the small PNG, so at very large sizes the edges are slightly soft. When the designer supplies a master SVG, replace both SVGs (keep the `viewBox`, `role="img"` and `aria-label` attributes) and run `npm run brand`. That regenerates `logo.png`, the favicons and the link-preview image.

## Link previews (OG image)
`public/og-image.png` (1200×630) is what shows when someone shares the site on LinkedIn, Facebook, iMessage or Slack. Since 10 Dec 2026 it uses the ads' owner mosaic (EC chose it after the full-bleed owner under a navy shade was "I hate theee"): four business owners in their premises (café, salon, plant shop, shop), each labelled with the kind of business, in a grid on warm paper beside the hero line in Instrument Serif and the navy logo. No type over the photos. `npm run og` (also part of `npm run brand`) draws it with the site's own photos, fonts, logo and copy, using Microsoft Edge (`PW_EXECUTABLE=/opt/pw-browsers/chromium` in a cloud container). Rerun it whenever the logo, the hero line or the photos change, then commit the PNG. Facebook and LinkedIn cache the old picture: ask them to scrape the page again (Facebook's Sharing Debugger, LinkedIn's Post Inspector).

## Paid social ads
`npm run ads` draws the Meta (Facebook and Instagram) ad images into `.verify/ads/` (not committed) in the same mosaic, for two sets of four owners (a: café, salon, plant shop, shop; b: restaurant, gym, gift shop, salon) at 1080×1350, 1080×1080, 1080×1920 (Stories, with Meta's own top and bottom bars kept clear) and 1200×628. The same rules as the page apply: illustrative stock labelled with a kind of business, never a name, a client, a result or a price, and no photo showing a real business's name.
