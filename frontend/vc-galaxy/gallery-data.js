/* Gallery — only images that exist in frontend/images (safe for Vercel deploy) */
window.NEW_SITE_IMAGES = Array.from({ length: 17 }, (_, i) => 'newimg' + (i + 1) + '.jpg');

window.GALLERY_PREVIEW_IMAGES = [
  'newimg10.jpg',
  'newimg17.jpg',
  'newimg8.jpg',
  'newimg11.jpg',
  'newimg14.jpg',
  'newimg15.jpg'
];

window.GALLERY_IMAGES = [
  ...window.NEW_SITE_IMAGES,
  'Namdroling Golden Temple.jpg',
  'Kaveri Nisargadhama.jpg',
  'Dubare Elephant Camp.jpg',
  'Madikeri.jpg',
  'VC Investment Logo.png',
  'Vc gallexy logo.png'
];

window.GALLERY_IMAGE_LABELS = {
  'newimg1.jpg': 'VC Galaxy — Township Entry',
  'newimg2.jpg': 'VC Galaxy — Internal Roads',
  'newimg3.jpg': 'VC Galaxy — Plot Layout',
  'newimg4.jpg': 'VC Galaxy — NH-275 Frontage',
  'newimg5.jpg': 'VC Galaxy — Road & Curb Work',
  'newimg6.jpg': 'VC Galaxy — Site Infrastructure',
  'newimg7.jpg': 'VC Galaxy — Development Progress',
  'newimg8.jpg': 'VC Galaxy — Avenue View',
  'newimg9.jpg': 'VC Galaxy — On-Ground Work',
  'newimg10.jpg': 'VC Galaxy — Plotting & Levelling',
  'newimg11.jpg': 'VC Galaxy — Perimeter Roads',
  'newimg12.jpg': 'VC Galaxy — Utility Lines',
  'newimg13.jpg': 'VC Galaxy — Road Stretch',
  'newimg14.jpg': 'VC Galaxy — Layout Corridor',
  'newimg15.jpg': 'VC Galaxy — Site Panorama',
  'newimg16.jpg': 'VC Galaxy — Green Buffer',
  'newimg17.jpg': 'VC Galaxy — Latest Site Photo',
  'vc-galaxy-plotting-levelling.png': 'VC Galaxy — Plotting & Levelling',
  'vc-galaxy-latest-site.png': 'VC Galaxy — Latest Site Photo',
  'Namdroling Golden Temple.jpg': 'Namdroling Golden Temple',
  'Kaveri Nisargadhama.jpg': 'Kaveri Nisargadhama',
  'Dubare Elephant Camp.jpg': 'Dubare Elephant Camp',
  'Madikeri.jpg': 'Madikeri / Coorg',
  'VC Investment Logo.png': 'VC Galaxy Investment',
  'Vc gallexy logo.png': 'VC Galaxy Logo'
};

window.getGalleryLabel = function (file) {
  if (window.GALLERY_IMAGE_LABELS && window.GALLERY_IMAGE_LABELS[file]) {
    return window.GALLERY_IMAGE_LABELS[file];
  }
  const name = file.replace(/\.[^.]+$/, '').replace(/_/g, ' ').trim();
  return name.replace(/\b\w/g, (c) => c.toUpperCase());
};
