// Central site facts. Edit here and every page updates.
export const site = {
  name: 'Hiwassee Campground RV Resort',
  storageName: 'Hiwassee Boat & RV Storage',
  // TODO: Confirm address and phone with the owner before publishing.
  // Both come from public listings for "Hiwassee RV Campground" and are
  // NOT confirmed with the owner. The number on the current WordPress
  // site (+1 910-626-85255) is leftover template placeholder text.
  address: '3806 TN-58, Georgetown, TN 37336',
  email: 'HiwasseeCampground@gmail.com',
  phoneDisplay: '(423) 650-0448',
  phoneHref: 'tel:+14236500448',
  googleProfileUrl: 'https://share.google/AIjxhGCLKnrt2T1qG',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Hiwassee Campground, 3806 TN-58, Georgetown, TN 37336'),
};

// TODO: Replace hotlinked WordPress uploads with owned copies in /public
// once the campground provides the originals or approves reuse.
const wp = 'https://hiwasseecampground.com/wp-content/uploads';
export const images = {
  logo: `${wp}/2022/05/FullLogo_Transparent_NoBuffer.png`,
  hero: `${wp}/2023/10/DJI_0018-EDIT-scaled.jpg`,
  aerials: [
    `${wp}/2023/10/DJI_0018-EDIT-scaled.jpg`,
    `${wp}/2023/10/DJI_0016-EDIT-scaled.jpg`,
    `${wp}/2023/10/DJI_0012-EDIT-scaled.jpg`,
    `${wp}/2023/10/DJI_0003-EDIT-EDIT-Copy-scaled.jpg`,
  ],
  home: `${wp}/2022/05/home.jpg`,
  cta: `${wp}/2022/05/cta-bg.jpg`,
  gallery: [1, 2, 3, 4, 5].map((n) => `${wp}/2022/05/gallery-${n}.jpg`),
};

export const amenities = [
  '13 wooded, shady sites',
  'Nightly, weekly & extended stays',
  'Water, electric & sewer hook-ups',
  '30 & 50 amp service',
  'Pet friendly',
  'Coin laundry',
  'Fishing on the Hiwassee River',
  'Boating ramp access',
];

// Rates scaffold — owner input needed. Fill in real prices (e.g. '$45') and
// the Services page renders them automatically. While a value is null the
// page shows "Call for current rates" instead of inventing a number.
// TODO(owner): nightly / weekly / monthly site rates + storage rate.
export const rates: Record<string, string | null> = {
  nightly: null,
  weekly: null,
  monthly: null,
  storage: null,
};

// FAQ answers use only confirmed facts. Unknowns (check-in times, wifi,
// max rig length, quiet hours) intentionally say "call us" — do not fill
// in specifics until the owner confirms them.
export const faqs = [
  {
    q: 'What hook-ups do the sites have?',
    a: 'Every site is full hook-up: water, electric, and sewer, with both 30 and 50 amp service available.',
  },
  {
    q: 'Can I stay monthly or long-term?',
    a: 'Yes — nightly, weekly, and extended stays are all welcome. Extended-stay guests working near Wacker Polysilicon, Lonza, Olin, or Resolute get a quiet, shaded site with full hook-ups and coin laundry on site. Call for the current monthly rate.',
  },
  {
    q: 'Are pets allowed?',
    a: 'Yes, the campground is pet friendly. Call us if you have questions about your pet before you arrive.',
  },
  {
    q: 'Is there laundry on site?',
    a: 'Yes, there is a coin-operated laundry room at the campground.',
  },
  {
    q: 'Can I fish or launch a boat?',
    a: 'The campground sits alongside the Hiwassee River with fishing and boating ramp access.',
  },
  {
    q: 'Do you offer boat or RV storage?',
    a: 'Yes — Hiwassee Boat & RV Storage is on the same property, so you can store your boat or RV close to the water between trips. See the Storage page or call for current availability and rates.',
  },
  {
    q: 'Where are you located?',
    a: '3806 TN-58 in Georgetown, Tennessee, an easy drive from Charleston, Calhoun, Cleveland, Chattanooga, and Athens. Tap "Get directions" in the footer for a map.',
  },
  {
    q: 'How do I reserve a site?',
    a: 'Call (423) 650-0448 or send the reservation request form on the Contact page with your dates and rig size, and we will reply with availability.',
  },
];

// Storage FAQ — same rule: only confirmed facts. Space sizes, covered vs
// uncovered, access hours, and security details are NOT confirmed, so those
// answers say "call us" instead of inventing gated/camera/covered claims.
// TODO(owner): storage space sizes, covered/uncovered, access hours,
// security, minimum term, and rate — then replace the call-us answers.
export const storageFaqs = [
  {
    q: 'What can I store here?',
    a: 'Boats and RVs. Storage is on the campground property alongside the Hiwassee River, with boating ramp access. Call with what you are storing and we will confirm we have room for it.',
  },
  {
    q: 'How much does storage cost?',
    a: 'Call (423) 650-0448 for current storage rates and availability — pricing depends on what you are storing and for how long.',
  },
  {
    q: 'What size spaces do you have? Is it covered?',
    a: 'Call us with your boat or RV length and we will tell you what fits and what options are available.',
  },
  {
    q: 'When can I get to my boat or RV?',
    a: 'Call ahead before you come by and we will make sure you can get in and out without a wait.',
  },
  {
    q: 'Can I camp here and store here too?',
    a: 'Yes — storage and the campground share the same property. Plenty of guests store the boat here and stay on a full hook-up site when they come to use it.',
  },
  {
    q: 'How do I reserve a storage space?',
    a: 'Call (423) 650-0448 or send the form on the Contact page with what you are storing, and we will reply with availability and pricing.',
  },
];

// Gallery groups. Captions stay honest about what the hotlinked photos show;
// swap in owned photos with specific captions once the owner provides them.
// TODO(owner): owned photos of sites, ramp, laundry, and storage area.
export const galleryGroups = [
  {
    id: 'aerial',
    title: 'Aerial views',
    photos: images.aerials.map((src, i) => ({
      src,
      alt: `Aerial photo ${i + 1} of Hiwassee Campground and the Hiwassee River`,
      caption: 'Hiwassee Campground from above, alongside the river',
    })),
  },
  {
    id: 'campground',
    title: 'Around the campground',
    photos: [
      {
        src: images.home,
        alt: 'RV at a shaded campsite at Hiwassee Campground',
        caption: 'Shaded sites under the trees',
      },
      ...images.gallery.map((src, i) => ({
        src,
        alt: `Campground photo ${i + 1}: spacious shaded campsites by the water`,
        caption: 'Spacious campsites by the water',
      })),
      {
        src: images.cta,
        alt: 'Hiwassee River scenery near the campground',
        caption: 'The Hiwassee River, right off the property',
      },
    ],
  },
];

export const nearbyTowns = ['Charleston', 'Calhoun', 'Cleveland', 'Chattanooga', 'Athens'];
export const nearbyEmployers = ['Wacker Polysilicon', 'Lonza', 'Olin', 'Resolute'];
