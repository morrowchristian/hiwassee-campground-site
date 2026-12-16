# Hiwassee Campground Website

Rebuilt marketing site for **Hiwassee Campground RV Resort** and **Hiwassee Boat & RV
Storage** (3806 TN-58, Georgetown, TN), mimicking the structure of
[hiwasseecampground.com](https://hiwasseecampground.com) and fixing what is broken there.
Built with [Astro 5](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com) as a
fully static site.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, RV resort + storage offerings, amenities, location strip, gallery preview, CTA |
| `/services` | Amenities, stay types with photos, extended-stay/workforce block, rates scaffold, storage cross-sell, FAQ |
| `/storage` | Boat & RV storage |
| `/location` | Address, directions, Hiwassee River background |
| `/gallery` | Aerial and campground photos |
| `/contact` | Contact details, directions, reservation-request form (FormSubmit) |

Site facts (address, email, amenities, image URLs) live in `src/data/site.ts` — edit there
and every page updates.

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
Point the domain at the deployment when the campground is ready to switch.

## SEO

- Titles, meta descriptions, canonical URLs, Open Graph + Twitter card tags
  (with aerial `og:image`) on every page via `src/layouts/BaseLayout.astro`.
- `Campground` structured data (JSON-LD) in the layout: name, address, phone,
  email, amenities, and `sameAs` pointing at the Google Business Profile
  (https://share.google/AIjxhGCLKnrt2T1qG). No geo, ratings, prices, or hours
  are claimed — add them only once confirmed with the owner.
- `public/sitemap.xml` (all 6 pages) referenced from `public/robots.txt`.
- Footer and contact page link to the Google Business Profile.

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
  HiwasseeCampground@gmail.com (activation TODO below).
- Rates scaffold on `/services` reads the `rates` object in
  `src/data/site.ts`. Values are `null` until the owner provides prices, so
  the page shows "Call for current rates" — fill in e.g. `nightly: '$45'`
  and it renders automatically. No prices are invented.
- FAQ on `/services` (data in `src/data/site.ts`) answers only confirmed
  facts; unknowns (check-in times, wifi, max rig length, quiet hours) say
  "call us" until the owner confirms specifics.

## TODO before launch

- [ ] Confirm phone (423) 650-0448 and address 3806 TN-58 with the owner —
      both are from public listings, not owner-confirmed (see `src/data/site.ts`).
- [ ] Owner input: rates (nightly/weekly/monthly/storage) → fill `rates` in `src/data/site.ts`; check-in/out times, wifi, max rig length, quiet hours, site type (pull-through/back-in) → then update FAQ.
- [ ] Decide on online booking/reservations vs. email inquiries.
- [ ] Replace hotlinked WordPress images with owned copies in `public/`.
- [ ] Activate the FormSubmit endpoint for the contact form (one-time email click),
      or swap in another form backend.
- [ ] Confirm storage details: sizes, covered/uncovered, access hours.
- [ ] Add favicon (Open Graph image is set).
