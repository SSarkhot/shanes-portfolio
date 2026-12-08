const trees = [
  {
    name: 'Frontend',
    stars: [
      [20, 69, 'Weather Plugin', 'JavaScript · AJAX refresh', 'Refreshed weather readings in place without reloading the page.'],
      [52, 29, 'African Conservation Development Group', 'HTML and CSS · Page styling', 'Updated page layouts and styles during the site overhaul, including layouts for the French-language pages.'],
      [80, 58, 'This portfolio', 'Container queries', 'Built the layout demo below so its cards switch from three columns to one based on the width of their container.'],
    ],
  },
  {
    name: 'Backend',
    stars: [
      [24, 28, 'Weather Plugin', 'Plugin architecture', 'Organised the plugin’s server-side logic into PHP classes and used the WordPress Plugin API to register widgets and shortcodes.'],
      [52, 71, 'Weather Plugin', 'Weather data caching', 'Used WordPress transients to cache weather API data between requests.'],
      [78, 36, 'Immedia Ecosystem', 'Legacy code maintenance', 'Updated custom PHP functionality on established WordPress sites as part of ongoing platform maintenance.'],
    ],
  },
  {
    name: 'UX / UI',
    stars: [
      [18, 58, 'CreditControl', 'Responsive layout', 'Reworked content placement and adapted the site layout so it worked on smaller screens.'],
      [53, 28, 'Weather Plugin', 'Weather display states', 'Used weather-specific backgrounds and icons to make changing conditions easy to recognise.'],
      [79, 71, 'This portfolio', 'Interactive skill map', 'Connected mouse, keyboard and touch interactions to the same project preview.'],
    ],
  },
  {
    name: 'Database',
    stars: [
      [25, 70, 'Immedia Ecosystem', 'Database maintenance', 'Maintained databases behind high-traffic institutional WordPress sites as part of regular platform upkeep.'],
      [52, 25, 'SQL use case', 'Check content records', 'An example query can count content records by type and status before scheduled maintenance.'],
      [79, 62, 'SQL use case', 'Verify restored data', 'Read-only counts can help compare a restored database with a baseline captured before recovery.'],
    ],
  },
  {
    name: 'CMS',
    stars: [
      [20, 32, 'Pal.community', 'E-commerce setup', 'Built the page layout with Elementor and configured WooCommerce for the shop’s needs.'],
      [49, 68, 'DUT', 'Institutional site maintenance', 'Managed content updates and supported backend functionality across several DUT sites, including the main website.'],
      [80, 29, 'African Conservation Development Group', 'Bilingual website', 'Added a language-switching plugin and built French versions of new and existing pages.'],
    ],
  },
  {
    name: 'Web operations',
    stars: [
      [24, 66, 'Immedia Ecosystem', 'Automated backups', 'Set up automated website backups as part of regular web server management.'],
      [52, 33, 'Immedia Ecosystem', 'Apache troubleshooting', 'Used Apache error logs to investigate issues and monitored web server processes.'],
      [78, 71, 'Immedia Ecosystem', 'CMS hardening', 'Applied WordPress hardening measures to reduce the risk of unauthorised access.'],
    ],
  },
  {
    name: 'Analytics',
    stars: [
      [24, 36, 'Google Analytics Certification · 2026', 'Website measurement', 'Earned the Google Analytics certification. A typical use is checking which pages visitors land on and what they do next.'],
      [51, 70, 'Google AdSense use case', 'Ad performance', 'A publisher can compare ad impressions and earnings across pages to understand how placements perform.'],
      [78, 34, 'Google Ad Manager use case', 'Ad inventory', 'A publisher can organise ad slots into units and use delivery reports to review how that inventory is used.'],
    ],
  },
];

const skies = [
  ['#5b3421', '18% 68%', 'sepia(.58) saturate(1.28) brightness(.80)'],
  ['#423369', '86% 20%', 'hue-rotate(15deg) saturate(1.35) brightness(.72)'],
  ['#0e585f', '55% 48%', 'hue-rotate(45deg) saturate(1.3) brightness(.85)'],
  ['#315031', '24% 88%', 'sepia(.35) hue-rotate(65deg) brightness(.75)'],
  ['#1d4175', '50% 16%', 'hue-rotate(-20deg) saturate(1.45) brightness(.78)'],
  ['#6b242a', '92% 75%', 'sepia(.55) hue-rotate(-42deg) saturate(1.65) brightness(.72)'],
  ['#6e4a24', '70% 36%', 'sepia(.76) saturate(1.6) brightness(.87)'],
];
const additionalStars = [
  [
    [37, 42, 'Pal.community', 'Reusable page sections', 'Built page sections in Elementor from reusable templates to establish a consistent site layout.'],
    [63, 73, 'GreatBingo', 'Theme-based styling', 'Used OceanWP and Elementor to build the site’s layout and visual presentation.'],
  ],
  [
    [32, 52, 'Weather Plugin', 'Admin settings', 'Built a WordPress settings screen to configure the plugin.'],
    [64, 51, 'Weather Plugin', 'Weather API integration', 'Connected the plugin to an external weather API to display live conditions.'],
  ],
  [
    [33, 32, 'African Conservation Development Group', 'Navigation between languages', 'Added a language switcher and organised equivalent English and French pages.'],
    [56, 67, 'This portfolio', 'Keyboard navigation', 'Keyboard events open the skill presentation and let visitors move between constellations.'],
  ],
  [
    [35, 39, 'SQL use case', 'Filter content by date', 'A date filter can narrow a content audit to records added in a particular period.'],
    [67, 43, 'SQL use case', 'Group results for an audit', 'Grouping records by status can produce a summary for a content review.'],
  ],
  [
    [39, 25, 'Weather Plugin', 'Widgets and shortcodes', 'The plugin supports both insertion methods, so editors can display weather in different parts of a WordPress site.'],
    [62, 53, 'GreatBingo', 'WordPress theme and page builder', 'Used OceanWP as the base theme and Elementor to assemble the pages.'],
  ],
  [
    [36, 25, 'Immedia Ecosystem', 'Process monitoring', 'Monitored server processes as part of keeping production websites operational.'],
    [65, 52, 'Immedia Ecosystem', 'Resource management', 'Optimised server resources as part of regular web server management.'],
  ],
  [
    [35, 56, 'Google Analytics use case', 'Compare acquisition channels', 'A traffic acquisition report can show how visitors arrive through search, referrals, or campaigns.'],
    [66, 55, 'Google Analytics use case', 'Track a key action', 'A key event can measure actions such as a form submission or a click on a contact link.'],
  ],
];
const links = [
  [[0,3],[3,1],[1,2],[2,4],[4,0],[3,4]],
  [[0,3],[3,1],[1,4],[4,2],[0,4]],
  [[0,3],[3,1],[1,4],[4,2],[0,4]],
  [[0,3],[3,1],[1,4],[4,2],[2,0]],
  [[0,3],[3,2],[2,4],[4,1],[1,0],[3,4]],
  [[0,1],[1,3],[1,4],[4,2],[2,0]],
  [[0,3],[3,1],[1,4],[4,2],[0,2]],
];

const projectRoutes = {
  'Weather Plugin': '#weather', 'DUT': '#dut', 'Pal.community': '#pal',
  'African Conservation Development Group': '#acdg', CreditControl: '#creditcontrol',
  GreatBingo: '#greatbingo', 'This portfolio': '#demo', 'Immedia Ecosystem': '#career',
};

const stage = document.querySelector('#presentation');
const intro = document.querySelector('#intro');
const section = document.querySelector('#stack');
const selector = document.querySelector('#skill-select');
const map = document.querySelector('#star-map');
const canvas = map.querySelector('canvas');
const nodes = document.querySelector('#star-nodes');
const project = document.querySelector('#preview-project');
const title = document.querySelector('#preview-title');
const projectLink = document.querySelector('#preview-link');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const journalRoutes = new Set(['#career', '#projects', '#profile', '#education', '#journey', '#demo', '#contact', ...Object.values(projectRoutes)]);
let transitioning = false;
let pendingTransition = [];
const detail = document.querySelector('#preview-detail');
const heading = document.querySelector('#stack-title');
const chapter = document.querySelector('#chapter');
const writtenCV = document.querySelector('#written-cv');
const cvFooter = document.querySelector('#cv-footer');
const previous = document.querySelector('#prev-tree');
const next = document.querySelector('#next-tree');
const layers = [...document.querySelectorAll('.sky-layer')];
let current = -1;
let visibleLayer = 1;
const skyImage = new Image();
skyImage.src = 'sky.webp';

function drawMap() {
  const { clientWidth: width, clientHeight: height } = map;
  if (!width || !height || current < 0) return;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context) return;
  context.scale(scale, scale);
  for (let index = 1; index <= 105; index += 1) {
    const x = ((index * 19391 + current * 201) % 1459) / 1459 * width;
    const y = ((index * index * 421 + current * 157) % 1481) / 1481 * height;
    context.fillStyle = index % 9 === 0 ? '#f8dfadab' : '#fff9e55c';
    context.fillRect(x, y, index % 9 === 0 ? 1.8 : 1, index % 9 === 0 ? 1.8 : 1);
  }
  const stars = [...trees[current].stars, ...additionalStars[current]];
  context.beginPath();
  links[current].forEach(([from, to]) => {
    const [x, y] = stars[from];
    const [endX, endY] = stars[to];
    context.moveTo(x / 100 * width, y / 100 * height);
    context.lineTo(endX / 100 * width, endY / 100 * height);
  });
  context.strokeStyle = '#e4f2ffca';
  context.lineWidth = 1.35;
  context.shadowColor = '#d1dcff';
  context.shadowBlur = 8;
  context.stroke();
}

function showStar(button, [, , projectName, exampleTitle, description]) {
  nodes.querySelector('[data-active]')?.removeAttribute('data-active');
  button.setAttribute('data-active', '');
  project.textContent = projectName;
  title.textContent = exampleTitle;
  detail.textContent = description;
  projectLink.hidden = !projectRoutes[projectName];
  if (!projectLink.hidden) projectLink.href = projectRoutes[projectName];
}

function selectTree(index) {
  if (current === index) return;
  current = index;
  window.portfolioWorld?.constellation(index);
  const tree = trees[index];
  const [color, position, filter] = skies[index];
  const incoming = layers[1 - visibleLayer];
  incoming.style.setProperty('--cloud', color);
  incoming.style.setProperty('--sky-image', 'url("sky.webp")');
  incoming.style.setProperty('--sky-position', position);
  incoming.style.setProperty('--sky-filter', filter);
  incoming.setAttribute('data-visible', '');
  layers[visibleLayer].removeAttribute('data-visible');
  visibleLayer = 1 - visibleLayer;

  chapter.textContent = 'Constellation ' + (index + 1) + ' of ' + trees.length;
  heading.textContent = tree.name;
  previous.disabled = index === 0;
  next.textContent = index === trees.length - 1 ? 'Read the CV' : 'Next sky';
  [...selector.children].forEach((button, item) => {
    button.setAttribute('aria-pressed', String(item === index));
  });
  nodes.replaceChildren();
  const stars = [...tree.stars, ...additionalStars[index]];
  stars.forEach((example, item) => {
    const [x, y, projectName, exampleTitle, description] = example;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'star';
    button.style.setProperty('--x', x + '%');
    button.style.setProperty('--y', y + '%');
    button.setAttribute('aria-label', exampleTitle + ', ' + projectName);
    const accessibleDetail = document.createElement('span');
    accessibleDetail.id = 'star-example-' + item;
    accessibleDetail.hidden = true;
    accessibleDetail.textContent = description;
    button.setAttribute('aria-describedby', accessibleDetail.id);
    const preview = () => showStar(button, example);
    button.addEventListener('pointerenter', preview);
    button.addEventListener('focus', preview);
    button.addEventListener('click', preview);
    nodes.append(button, accessibleDetail);
  });
  showStar(nodes.firstElementChild, stars[0]);
  map.classList.remove('tree-change');
  void map.offsetWidth;
  map.classList.add('tree-change');
  drawMap();
}

function setCVVisible(show) {
  writtenCV.hidden = cvFooter.hidden = !show;
  stage.hidden = show;
}

function navigate(hash, updateHistory) {
  if (updateHistory && location.hash !== hash) history.pushState(null, '', hash);
}

function cameraTransition(toSky, animate) {
  if (transitioning) return;
  const duration = animate && !reducedMotion.matches ? 2.5 : 0;
  const source = toSky ? intro : section;
  const destination = toSky ? section : intro;
  transitioning = duration > 0;
  stage.toggleAttribute('data-travelling', transitioning);
  stage.toggleAttribute('data-pitch', toSky);
  source.inert = transitioning;
  if (toSky && current < 0) selectTree(0);
  if (window.portfolioWorld?.ready) window.portfolioWorld.travel(toSky, duration);

  const reveal = () => {
    source.hidden = true;
    source.inert = false;
    destination.hidden = false;
    destination.inert = transitioning;
    stage.dataset.view = toSky ? 'sky' : 'pass';
    if (toSky) drawMap();
  };
  const complete = () => {
    transitioning = false;
    stage.removeAttribute('data-travelling');
    destination.inert = false;
    (toSky ? heading : document.querySelector('[data-enter-skills]')).focus({ preventScroll: true });
    stage.scrollIntoView({ behavior: 'instant' });
    pendingTransition = [];
  };
  if (duration) {
    pendingTransition = [setTimeout(reveal, 1350), setTimeout(complete, 2500)];
  } else {
    reveal();
    complete();
  }
}

function openSky(updateHistory = true) {
  if (transitioning) return;
  const fromJournal = stage.hidden;
  setCVVisible(false);
  navigate('#stack', updateHistory);
  if (section.hidden) cameraTransition(true, !fromJournal && updateHistory);
  else heading.focus({ preventScroll: true });
  stage.scrollIntoView({ behavior: 'instant' });
}

function openPass(updateHistory = true) {
  if (transitioning) return;
  const fromJournal = stage.hidden;
  setCVVisible(false);
  navigate('#intro', updateHistory);
  if (intro.hidden) cameraTransition(false, !fromJournal && updateHistory);
  else document.querySelector('[data-enter-skills]').focus({ preventScroll: true });
  stage.scrollIntoView({ behavior: 'instant' });
}

function openCV(anchor = '#career', updateHistory = true) {
  if (transitioning) return;
  const target = document.querySelector(anchor);
  if (!target) return;
  setCVVisible(true);
  navigate(anchor, updateHistory);
  if (target.matches('details')) target.open = true;
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: 'instant' });
}

function followLocation() {
  if (transitioning) {
    pendingTransition.forEach(clearTimeout);
    pendingTransition = [];
    transitioning = false;
    stage.removeAttribute('data-travelling');
    intro.inert = section.inert = false;
    const settledSky = !section.hidden;
    stage.toggleAttribute('data-pitch', settledSky);
    stage.dataset.view = settledSky ? 'sky' : 'pass';
    if (window.portfolioWorld?.ready) window.portfolioWorld.travel(settledSky, 0);
  }
  if (journalRoutes.has(location.hash)) openCV(location.hash, false);
  else if (location.hash === '#stack') openSky(false);
  else openPass(false);
}

trees.forEach((tree, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = tree.name;
  button.addEventListener('click', () => selectTree(index));
  selector.append(button);
});
new ResizeObserver(drawMap).observe(map);

previous.addEventListener('click', () => {
  selectTree(current - 1);
  if (previous.disabled) heading.focus({ preventScroll: true });
});
next.addEventListener('click', () => {
  if (current === trees.length - 1) openCV();
  else selectTree(current + 1);
});

stage.addEventListener('wheel', event => {
  if (event.ctrlKey || document.querySelector('#game-settings').open) return;
  if (transitioning) {
    event.preventDefault();
    return;
  }
  if (!section.hidden || event.deltaY <= 0) return;
  event.preventDefault();
  openSky();
}, { passive: false });

let startY;
intro.addEventListener('touchstart', event => {
  startY = event.touches.length === 1 ? event.touches[0].clientY : undefined;
}, { passive: true });
intro.addEventListener('touchend', event => {
  if (startY !== undefined && startY - event.changedTouches[0].clientY > 40) openSky();
  startY = undefined;
}, { passive: true });

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey ||
      event.metaKey || event.shiftKey || event.target.closest('input, textarea, select, [contenteditable]')) return;
  if (document.querySelector('#game-settings').open) return;
  if (event.key === 'Escape' && (stage.hidden || !section.hidden)) {
    event.preventDefault();
    openPass();
    return;
  }
  const bounds = stage.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
  if (section.hidden && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
    event.preventDefault();
    openSky();
  } else if (!section.hidden && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    const destination = current + (event.key === 'ArrowLeft' ? -1 : 1);
    if (transitioning || destination < 0 || destination >= trees.length) return;
    event.preventDefault();
    selectTree(destination);
    heading.focus({ preventScroll: true });
  }
});

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (link.matches('[data-enter-skills], [data-continue], [data-back-to-sky]')) {
    event.preventDefault();
    openSky();
  } else if (link.matches('[data-return], [data-back-to-world]')) {
    event.preventDefault();
    openPass();
  } else if (link.matches('[data-journal], [data-open-cv], #preview-link') && journalRoutes.has(link.hash)) {
    event.preventDefault();
    openCV(link.hash);
  }
});
window.addEventListener('popstate', followLocation);
if (location.hash) followLocation();
else setCVVisible(false);
