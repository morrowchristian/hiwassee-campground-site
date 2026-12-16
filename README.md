# Hiwassee Campground Website

Rebuilt marketing site for **Hiwassee Campground RV Resort** and **Hiwassee Boat & RV
Storage** (3806 TN-58, Georgetown, TN), mimicking the structure of
[hiwasseecampground.com](https://hiwasseecampground.com) and fixing what is broken there.
Built with [Astro 5](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com) as a
fully static site. Live preview: https://hiwassee-campground-site.vercel.app

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, RV resort + storage offerings, amenities, location strip, gallery preview, CTA |
| `/services` | Amenities, stay types with photos, extended-stay/workforce block, rates scaffold, storage cross-sell, FAQ |
| `/storage` | Who storage is for, benefits, how it works, rates scaffold, campground cross-sell, storage FAQ |
| `/location` | Embedded Google Map, directions, nearby towns, employers/extended stays, Hiwassee River, arrival tips |
| `/gallery` | Grouped photo grid (aerial views / around the campground) with captions and lightbox, CTA |
| `/contact` | Contact details, directions, reservation-request form (FormSubmit) |

Site facts (address, email, amenities, image URLs, FAQs, gallery groups) live in
`src/data/site.ts` — edit there and every page updates.

## What this fixes vs. the current WordPress site

- **Empty homepage `<title>`** — every page now has a proper title and meta description.
- **Lorem ipsum** — the Services and Boat & RV Storage pages were almost entirely
  placeholder text; both are now written from the campground's real offerings.
- **Default "Sample Page" live** — dropped.
- **Placeholder phone number** — the current site shows `+1 910-626-85255`, which is
  leftover template placeholder text, not a real number. This rebuild uses
  (423) 650-0448 and 3806 TN-58, Georgetown, TN 37336 from public listings for
  "Hiwassee RV Campground" — **not yet confirmed with the owner**; confirm both
  before publishing.
- **Speed/maintenance** — no WordPress, plugins, or database to patch; static HTML that
  can be hosted free on Vercel/Netlify/Cloudflare Pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # preview the production build
```

## Deploy

Import the repo into Vercel (framework preset: Astro) — no environment variables needed.
Pushes to `main` auto-deploy. Point the domain at the deployment when the campground is
ready to switch.

## SEO

- Titles, meta descriptions, canonical URLs, Open Graph + Twitter card tags
  (with aerial `og:image`) on every page via `src/layouts/BaseLayout.astro`.
- `Campground` structured data (JSON-LD) in the layout: name, address, phone,
  email, amenities, and `sameAs` pointing at the Google Business Profile
  (https://share.google/AIjxhGCLKnrt2T1qG). No geo, ratings, prices, or hours
  are claimed — add them only once confirmed with the owner.
- `public/sitemap.xml` (all 6 pages) referenced from `public/robots.txt`.
- Footer, contact, location, and gallery pages link to the Google Business Profile.
- Location page embeds a Google Map (address query, no API key).

### Domain cutover TODO

When hiwasseecampground.com points at this deployment:

1. Change `site` in `astro.config.mjs` to `https://hiwasseecampground.com`.
2. Replace the vercel.app host in `public/sitemap.xml` and `public/robots.txt`.
3. Update the Google Business Profile website URL to the real domain and check
   NAP consistency (name / address / phone identical on the profile, the site,
   and other listings).
4. Submit the sitemap in Google Search Console.

## Conversion features

- Sticky mobile call bar (Call to Reserve / Request a Site) + header
  "Call to Reserve" button, tap-to-call (423) 650-0448.
- Reservation-request form on `/contact#reserve`: dates, rig type/length,
  30/50 amp, guests/pets — submits via FormSubmit to
  HiwasseeCampground@gmail.com (activation TODO below). Storage inquiries use
  the same form/phone.
- Rates scaffold on `/services` and `/storage` reads the `rates` object in
  `src/data/site.ts`. Values are `null` until the owner provides prices, so
  pages show "Call for current rates" — fill in e.g. `nightly: '$45'`
  and it renders automatically. No prices are invented.
- FAQs on `/services` and `/storage` (data in `src/data/site.ts`) answer only
  confirmed facts; unknowns (check-in times, wifi, max rig length, quiet
  hours, storage sizes/access/security) say "call us" until the owner
  confirms specifics. No gated/camera/covered storage claims are made.
- Gallery lightbox (native `<dialog>`, no dependencies), grouped photos with
  captions/alt text, lazy-loaded images with aspect ratios to avoid layout shift.

## TODO before launch

- [ ] Confirm phone (423) 650-0448 and address 3806 TN-58 with the owner —
      both are from public listings, not owner-confirmed (see `src/data/site.ts`).
- [ ] Owner input: rates (nightly/weekly/monthly/storage) → fill `rates` in `src/data/site.ts`; check-in/out times, wifi, max rig length, quiet hours, site type (pull-through/back-in) → then update FAQ.
- [ ] Owner input (storage): space sizes, covered/uncovered, access hours,
      security, minimum term, drop-off/pick-up process → then update storage
      FAQ and "How it works" copy.
- [ ] Owner input (location): verified drive times/distances to nearby towns
      and employers if wanted; arrival/check-in instructions.
- [ ] Decide on online booking/reservations vs. email inquiries.
- [ ] Replace hotlinked WordPress images with owned copies in `public/`
      (sites, ramp, laundry, storage area photos for the gallery).
- [ ] Activate the FormSubmit endpoint for the contact form (one-time email click),
      or swap in another form backend.
- [ ] Add favicon (Open Graph image is set).
