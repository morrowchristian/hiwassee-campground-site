# Hiwassee Campground Website

Rebuilt marketing site for **Hiwassee Campground RV Resort** and **Hiwassee Boat & RV
Storage** (3806 State Hwy 58 S, Georgetown, TN), mimicking the structure of
[hiwasseecampground.com](https://hiwasseecampground.com) and fixing what is broken there.
Built with [Astro 5](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com) as a
fully static site.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, RV resort + storage offerings, amenities, location strip, gallery preview, CTA |
| `/services` | Amenities, nightly / weekly / extended stays |
| `/storage` | Boat & RV storage |
| `/location` | Address, directions, Hiwassee River background |
| `/gallery` | Aerial and campground photos |
| `/contact` | Contact details, directions, inquiry form (FormSubmit) |

Site facts (address, email, amenities, image URLs) live in `src/data/site.ts` — edit there
and every page updates.

## What this fixes vs. the current WordPress site

- **Empty homepage `<title>`** — every page now has a proper title and meta description.
- **Lorem ipsum** — the Services and Boat & RV Storage pages were almost entirely
  placeholder text; both are now written from the campground's real offerings.
- **Default "Sample Page" live** — dropped.
- **Phone number typo** — the current site shows `+1 910-626-85255` (11 digits after +1).
  Shown as-is here with a TODO; confirm the correct number before launch.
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

## TODO before launch

- [ ] Confirm the correct phone number (see `src/data/site.ts`).
- [ ] Add rates/pricing (nightly, weekly, extended stay, storage) once confirmed.
- [ ] Decide on online booking/reservations vs. email inquiries.
- [ ] Replace hotlinked WordPress images with owned copies in `public/`.
- [ ] Activate the FormSubmit endpoint for the contact form (one-time email click),
      or swap in another form backend.
- [ ] Confirm storage details: sizes, covered/uncovered, access hours.
- [ ] Add favicon and Open Graph image.
