window.VC_VIDEOS = [
  {
    src: '../videos/WhatsApp Video 2026-06-27 at 9.58.02 AM.mp4',
    title: 'Township Walkthrough',
    badge: 'Site Visit',
    desc: 'A closer look at plots, roads and development across the layout.'
  },
  {
    src: '../videos/WhatsApp Video 2026-06-27 at 9.58.03 AM.mp4',
    title: 'Development Highlights',
    badge: 'Progress',
    desc: 'Infrastructure and landscaping taking shape across VC Galaxy.'
  },
  {
    src: '../videos/WhatsApp Video 2026-06-27 at 9.58.04 AM.mp4',
    title: 'On-Ground Site Update',
    badge: 'Site Progress',
    desc: 'Latest footage from the VC Galaxy township — real progress on NH-275.'
  },
  {
    src: '../videos/WhatsApp Video 2026-06-27 at 9.58.05 AM.mp4',
    title: 'Layout & Surroundings',
    badge: 'Aerial View',
    desc: 'Views of the plotted township and its green, open surroundings.'
  },
  {
    src: '../videos/WhatsApp Video 2026-06-27 at 9.58.06 AM.mp4',
    title: 'VC Galaxy Experience',
    badge: 'Showcase',
    desc: 'Experience the scale and vision of VC Galaxy plotted development.'
  }
];

window.encodeVideoSrc = function (path) {
  var i = path.lastIndexOf('/');
  if (i === -1) return encodeURIComponent(path);
  return path.slice(0, i + 1) + encodeURIComponent(path.slice(i + 1));
};
