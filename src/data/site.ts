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

export const nearbyTowns = ['Charleston', 'Calhoun', 'Cleveland', 'Chattanooga', 'Athens'];
export const nearbyEmployers = ['Wacker Polysilicon', 'Lonza', 'Olin', 'Resolute'];
