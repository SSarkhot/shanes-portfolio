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
const frontendStars = [
  [31, 67, 'CSS styling', 'I use CSS to establish hierarchy and adapt colour, spacing, and presentation to the design.', ['CreditControl', 'African Conservation Development Group', 'GreatBingo']],
  [45, 22, 'HTML structure', 'Organise content into headings, sections, and links so the page is easier to navigate and maintain.', ['This portfolio']],
  [58, 26, 'Responsive layout', 'Reflow content and spacing for narrow screens while preserving the page’s reading order.', ['CreditControl', 'Weather Plugin', 'This portfolio']],
  [61, 44, 'CSS animations', 'Use motion to draw attention to a change in state, such as a weather update or an active star.', ['Weather Plugin', 'This portfolio']],
  [50, 53, 'JavaScript events', 'Handle pointer and keyboard input so visitors can explore previews without leaving the scene.', ['This portfolio']],
  [34, 50, 'Reusable components', 'Build repeatable sections so layout and content can evolve without redesigning each page.', ['Pal.community', 'GreatBingo']],
  [20, 57, 'AJAX refresh', 'Refresh the weather reading in place so the visitor can keep their place on the page.', ['Weather Plugin']],
  [20, 79, 'Dynamic presentation', 'Update the visual state when the data changes, such as showing backgrounds and icons for the current weather.', ['Weather Plugin']],
  [38, 84, 'Container queries', 'Change the number of columns based on the width of a component’s container.', ['This portfolio']],
  [69, 57, 'Keyboard access', 'Use focusable controls and visible focus styles so keyboard users can reach the same details.', ['This portfolio']],
  [81, 69, 'Touch interaction', 'Make controls tappable and preserve an on-screen preview when a visitor selects a star.', ['This portfolio']],
  [66, 85, 'Reduced motion', 'Respect the visitor’s motion preference when playing the camera transition and other effects.', ['This portfolio']],
].map(([x, y, skill, description, projects]) => [x, y, 'Frontend skill', skill, description, projects]);

const expandedStars = [
  [],
  [[25, 74, 'Weather Plugin', 'HTTP requests', 'Connect an application to an external weather service and make the result available to the site.'],
   [51, 43, 'Weather Plugin', 'PHP configuration', 'Expose plugin configuration through WordPress settings.'],
   [79, 65, 'Immedia Ecosystem', 'Maintaining custom functionality', 'Keep existing backend behaviour working while updating legacy WordPress installations.']],
  [[21, 30, 'Pal.community', 'Storefront layout', 'Assemble the storefront from repeatable sections that support the site’s commercial needs.'],
   [58, 51, 'This portfolio', 'Information hierarchy', 'Give the active skill a clear heading and put the project explanation next to the interactive stars.'],
   [74, 37, 'This portfolio', 'Accessible controls', 'Use labelled buttons, visible focus indicators, and a keyboard-operable settings panel.']],
  [[18, 46, 'SQL use case', 'Read-only diagnostics', 'Inspect counts and recent records with read-only queries during a content audit.'],
   [47, 64, 'SQL use case', 'Compare grouped records', 'Group by content type and status to inspect how records are distributed.'],
   [77, 29, 'SQL use case', 'Find missing relationships', 'Compare related tables to flag records whose expected counterpart is missing.']],
  [[19, 60, 'Weather Plugin', 'WordPress Plugin API', 'Register the plugin’s front-facing features inside WordPress.'],
   [54, 33, 'Pal.community', 'WooCommerce configuration', 'Configure store functionality to support the site’s commercial requirements.'],
   [80, 70, 'DUT', 'Content maintenance', 'Manage content updates across multiple institutional websites.']],
  [[25, 35, 'Immedia Ecosystem', 'Incident diagnosis', 'Investigate production issues using server logs and process monitoring.'],
   [49, 76, 'Web operations use case', 'Backup verification', 'Test a restoration against a controlled copy before relying on backups for recovery.'],
   [74, 26, 'Immedia Ecosystem', 'Server hardening', 'Reduce the chance of unauthorised access while maintaining WordPress installations.']],
  [[21, 72, 'Google Analytics use case', 'Landing-page analysis', 'Review the pages visitors enter on and compare engagement across entry points.'],
   [52, 23, 'Google AdSense use case', 'Compare placements', 'Compare impressions and earnings across ad placements.'],
   [81, 72, 'Google Ad Manager use case', 'Monitor ad delivery', 'Use ad delivery reports to review performance by inventory unit.']],
];

function skillStars(index) {
  if (index === 7) return recovery;
  return index === 0 ? frontendStars : [...trees[index].stars, ...additionalStars[index], ...expandedStars[index]];
}

const ids = ['frontend','backend','design','database','cms','shield','analytics','sword'];
const names = ['Frontend Development','Backend Development','UX/UI Design','Database Management','Content Management Systems','Web Security Hardening','Analytics and Advertising','Web Malware Cleanup'];
const recovery = [
  ['Incident triage','Record affected URLs, timestamps and symptoms to establish the scope of an incident.'],
  ['Isolate the site','Place the affected installation in maintenance mode while preserving evidence.'],
  ['Preserve a snapshot','Keep an isolated copy of affected files and logs for investigation.'],
  ['Review integrity','Compare core files with a trusted release to identify unexpected changes.'],
  ['Inspect accounts','Review administrative users and remove unauthorised access.'],
  ['Restore trusted files','Replace affected components from a verified clean source.'],
  ['Rotate credentials','Renew affected passwords and service credentials after containment.'],
  ['Verify recovery','Test the restored site and monitor logs for recurring indicators.'],
].map(([title,description]) => [0,0,'Recovery workflow example',title,description,[]]);
trees.push({name:'Malware cleanup', stars: recovery});
trees[5].name = 'Security';
skies.push(['#365b77','34% 56%','hue-rotate(-18deg) brightness(.85)']);
const layouts = ids.map(id => ({id,...constellationLayouts[id]}));
let focusedStar;
let atlasInitialized = false;
function initAtlas() {
  const atlas = window.portfolioWorld?.atlas;
  if (!atlas || atlasInitialized) return;
  atlas.build(layouts);
  atlasInitialized = true;
  if (current >= 0) atlas.move(current,focusedStar,true);
}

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
let pinnedPreview = false;

const project = document.querySelector('#preview-project');
const title = document.querySelector('#preview-title');
const projectList = document.querySelector('#preview-project-links');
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

  const stars = layouts[current].points.map(([x,y]) => [x*100,(1-y)*100]);
  const paths = layouts[current].edges;
  context.beginPath();
  paths.forEach(([from, to]) => {
    const [x, y] = stars[from];
    const [endX, endY] = stars[to];
    context.moveTo(x / 100 * width, y / 100 * height);
    context.lineTo(endX / 100 * width, endY / 100 * height);
  });
  context.strokeStyle = '#daf8ffdf';
  context.lineWidth = 1.65;
  context.shadowColor = '#9ee8ff';
  context.shadowBlur = 11;
  context.stroke();
}

function showStar(button, [, , projectName, exampleTitle, description, relatedProjects = [projectName]]) {
  nodes.querySelector('[data-active]')?.removeAttribute('data-active');
  button.setAttribute('data-active', '');
  project.textContent = projectName;
  title.textContent = exampleTitle;
  detail.textContent = description;
  projectList.replaceChildren();
  relatedProjects.filter(name => Object.hasOwn(projectRoutes, name)).forEach(name => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = projectRoutes[name];
    link.dataset.journal = '';
    link.textContent = name;
    item.append(link);
    projectList.append(item);
  });
  projectList.hidden = !projectList.childElementCount;
}

function selectTree(index) {
  if (current === index) return;
  const initial = current < 0;
  current = index;
  focusedStar = undefined;
  stage.dataset.tree = index;
  document.querySelector("#celestial-symbol").src = "celestial/"+ids[index]+".svg";
  pinnedPreview = false;
  map.toggleAttribute('data-frontend', index === 0);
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
  heading.textContent = names[index];
  previous.disabled = index === 0;
  next.textContent = index === trees.length - 1 ? 'Read the CV' : 'Next sky';
  [...selector.children].forEach((button, item) => {
    button.setAttribute('aria-pressed', String(item === index));
  });
  nodes.replaceChildren();
  const stars = skillStars(index);
  stars.forEach((example, item) => {
    const [, , projectName, exampleTitle, description] = example;
    const [nx,ny] = layouts[index].points[item];
    const x=nx*100, y=(1-ny)*100;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'star';
    button.style.setProperty('--x', x + '%');
    button.style.setProperty('--y', y + '%');
    button.dataset.label = exampleTitle;
    button.setAttribute('aria-label', exampleTitle + ', ' + projectName);
    const accessibleDetail = document.createElement('span');
    accessibleDetail.id = 'star-example-' + item;
    accessibleDetail.hidden = true;
    accessibleDetail.textContent = description;
    button.setAttribute('aria-describedby', accessibleDetail.id);
    const preview = () => showStar(button, example);
    button.addEventListener('pointerenter', () => {
      if (!pinnedPreview) preview();
    });
    button.addEventListener('focus', () => { if (!pinnedPreview) preview(); });
    button.addEventListener('click', () => {
      pinnedPreview = true;
      focusedStar = item;
      window.portfolioWorld?.atlas?.move(current,item);
      map.dataset.focused = '';
      preview();
    });
    nodes.append(button, accessibleDetail);
  });
  delete map.dataset.focused;
  window.portfolioWorld?.atlas?.move(index,undefined,initial);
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
    if (toSky) { drawMap(); window.portfolioWorld?.atlas?.move(current,focusedStar,true); }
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
let drag;
let suppressClick = false;
map.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0) return;
  suppressClick = false;
  drag = { id:event.pointerId, x:event.clientX, y:event.clientY };
});
map.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId || Math.abs(event.clientX-drag.x)<16) return;
  if (Math.abs(event.clientY-drag.y)>Math.abs(event.clientX-drag.x)) return;
  map.setPointerCapture(event.pointerId);
});
map.addEventListener('pointercancel', () => { drag = undefined; });
window.addEventListener('pointerup', event => {
  if (drag?.id !== event.pointerId) return;
  const dx=event.clientX-drag.x, dy=event.clientY-drag.y;
  drag=undefined;
  if (Math.abs(dx)<40 || Math.abs(dx)<Math.abs(dy)*1.2) return;
  suppressClick=true;
  selectTree((current + (dx<0?1:-1) + trees.length)%trees.length);
});
map.addEventListener('click',event=>{
  if (suppressClick) { event.stopImmediatePropagation(); suppressClick=false; }
},true);
document.addEventListener('world-initialized',initAtlas);
initAtlas();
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
    if (!stage.hidden && !section.hidden && focusedStar !== undefined) {
      focusedStar = undefined;
      pinnedPreview = false;
      delete map.dataset.focused;
      window.portfolioWorld?.atlas?.move(current);
    } else openPass();
    document.dispatchEvent(new Event('portfolio-key-navigation'));
    return;
  }
  const bounds = stage.getBoundingClientRect();
  if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
  if (section.hidden && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
    event.preventDefault();
    openSky();
    document.dispatchEvent(new Event('portfolio-key-navigation'));
  } else if (!section.hidden && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    const destination = current + (event.key === 'ArrowLeft' ? -1 : 1);
    if (transitioning || destination < 0 || destination >= trees.length) return;
    event.preventDefault();
    selectTree(destination);
    heading.focus({ preventScroll: true });
    document.dispatchEvent(new Event('portfolio-key-navigation'));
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
