const trees = [
  {
    "name": "Frontend",
    "stars": [
      [
        0,
        0,
        "Frontend skill",
        "CSS styling",
        "I style interfaces with consistent typography, spacing, colour and visual hierarchy.",
        [
          "CreditControl",
          "African Conservation Development Group",
          "GreatBingo"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "HTML structure",
        "I structure content with semantic headings, sections and links to support readable, maintainable pages.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Responsive layout",
        "I adapt layouts, spacing and content flow to work across desktop, tablet and mobile screens.",
        [
          "CreditControl",
          "Weather Plugin",
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "CSS animations",
        "I create transitions and animations that communicate interface changes and provide clear visual feedback.",
        [
          "Weather Plugin",
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "JavaScript events",
        "I connect interface actions to JavaScript behaviour through pointer, keyboard and input events.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Reusable components",
        "I build reusable page sections and interface patterns to keep layouts consistent and simplify updates.",
        [
          "Pal.community",
          "GreatBingo"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "AJAX handling and configuration",
        "I develop interfaces that load functionality and refresh data independently of the page, allowing visitors to continue without a full page reload.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Dynamic interfaces",
        "I update interface content, appearance and feedback in response to changing data and application state.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Container queries",
        "I adapt component layouts to the space available within their container.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Keyboard access",
        "I provide focusable controls and visible focus states so visitors can navigate with a keyboard.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Touch interaction",
        "I implement touch controls and clear selection feedback for mobile visitors.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Frontend skill",
        "Reduced motion",
        "I adapt animations to the visitor’s motion preferences while keeping controls and content accessible.",
        [
          "This portfolio"
        ]
      ]
    ]
  },
  {
    "name": "Backend",
    "stars": [
      [
        0,
        0,
        "Weather Plugin",
        "Plugin creation",
        "I develop custom WordPress plugins in PHP, organising functionality into maintainable components and integrating it with the WordPress lifecycle.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "PHP data caching",
        "I use WordPress transients to cache external data, reduce repeated requests and control when cached content expires.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "PHP maintenance",
        "I maintain and update custom PHP functionality in established WordPress installations.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "PHP administration settings",
        "I build administration screens that allow site managers to configure plugin behaviour.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "PHP API integration",
        "I connect PHP functionality to external services and make returned data available to site features.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "PHP HTTP requests",
        "I configure server-side requests to retrieve external data for use within a website.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "PHP configuration",
        "I expose application options through WordPress settings so functionality can be configured without editing source code.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "PHP classes and organisation",
        "I organise server-side logic into PHP classes to keep responsibilities clear and support ongoing maintenance.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "WordPress hooks",
        "I register plugin features through WordPress actions and filters to integrate custom behaviour with the platform.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Widgets and shortcodes",
        "I create PHP widgets and shortcodes that let editors place custom functionality throughout a WordPress site.",
        [
          "Immedia Ecosystem"
        ]
      ]
    ]
  },
  {
    "name": "UX / UI",
    "stars": [
      [
        0,
        0,
        "CreditControl",
        "Responsive design",
        "I arrange content and interface controls to remain clear and usable across screen sizes.",
        [
          "CreditControl"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "Interface states",
        "I use visual states, icons and feedback to communicate changing data and application behaviour.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "This portfolio",
        "Interaction design",
        "I connect pointer, keyboard and touch interactions to consistent interface outcomes.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "African Conservation Development Group",
        "Multilingual navigation",
        "I organise language switching and equivalent page structures to help visitors find content in their preferred language.",
        [
          "African Conservation Development Group"
        ]
      ],
      [
        0,
        0,
        "This portfolio",
        "Keyboard navigation",
        "I implement keyboard controls with clear focus behaviour and predictable navigation.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "Pal.community",
        "Storefront design",
        "I arrange product and supporting content into reusable sections that support browsing and purchasing.",
        [
          "Pal.community"
        ]
      ],
      [
        0,
        0,
        "This portfolio",
        "Information hierarchy",
        "I prioritise headings, descriptions and actions so visitors can understand the interface and find relevant details.",
        [
          "This portfolio"
        ]
      ],
      [
        0,
        0,
        "This portfolio",
        "Accessible controls",
        "I use labelled controls, visible focus indicators and keyboard-operable interface elements.",
        [
          "This portfolio"
        ]
      ]
    ]
  },
  {
    "name": "Database",
    "stars": [
      [
        0,
        0,
        "Immedia Ecosystem",
        "Database maintenance",
        "I maintain databases supporting WordPress websites as part of routine platform upkeep.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Content record inspection",
        "Use case — count records by type and status to establish a baseline before maintenance.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Restored data verification",
        "Use case — compare read-only record counts against a baseline to check restored data.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Date filtering",
        "Use case — filter records by date to focus an audit on a specific period.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Grouped reporting",
        "Use case — group records by status to produce a summary for a content review.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Read-only diagnostics",
        "Use case — inspect counts and recent records without changing production content.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Record comparison",
        "Use case — compare grouped records to understand content distribution and identify unexpected differences.",
        [
          "SQL use case"
        ]
      ],
      [
        0,
        0,
        "SQL use case",
        "Relationship checks",
        "Use case — compare related tables to identify records with missing relationships.",
        [
          "SQL use case"
        ]
      ]
    ]
  },
  {
    "name": "CMS",
    "stars": [
      [
        0,
        0,
        "Pal.community",
        "E-commerce configuration",
        "I configure WooCommerce and build storefront layouts to support site requirements.",
        [
          "Pal.community"
        ]
      ],
      [
        0,
        0,
        "DUT",
        "Website maintenance",
        "I manage content updates and support backend functionality across institutional WordPress websites.",
        [
          "DUT"
        ]
      ],
      [
        0,
        0,
        "African Conservation Development Group",
        "Multilingual content",
        "I configure language switching and maintain equivalent content across multiple languages.",
        [
          "African Conservation Development Group"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "Widgets and shortcodes",
        "I provide reusable content features that editors can place in different areas of a WordPress website.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "GreatBingo",
        "Themes and page builders",
        "I assemble and customise page layouts with WordPress themes and Elementor.",
        [
          "GreatBingo"
        ]
      ],
      [
        0,
        0,
        "Weather Plugin",
        "WordPress Plugin API",
        "I register custom functionality through the WordPress Plugin API to extend the platform.",
        [
          "Weather Plugin"
        ]
      ],
      [
        0,
        0,
        "Pal.community",
        "WooCommerce setup",
        "I configure store features and page structures to support commercial requirements.",
        [
          "Pal.community"
        ]
      ],
      [
        0,
        0,
        "DUT",
        "Content management",
        "I maintain website content and page structure across multiple WordPress installations.",
        [
          "DUT"
        ]
      ]
    ]
  },
  {
    "name": "Security",
    "stars": [
      [
        0,
        0,
        "Immedia Ecosystem",
        "Automated backups",
        "I configure automated website backups as part of regular platform and server management.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Apache troubleshooting",
        "I investigate website issues through Apache error logs and web server process monitoring.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "WordPress hardening",
        "I apply WordPress hardening measures to reduce opportunities for unauthorised access.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Process monitoring",
        "I monitor server processes to help identify operational issues affecting websites.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Resource management",
        "I review and optimise server resources as part of ongoing web server maintenance.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Incident diagnosis",
        "I investigate production issues using server logs and process monitoring.",
        [
          "Immedia Ecosystem"
        ]
      ],
      [
        0,
        0,
        "Web operations use case",
        "Backup verification",
        "Use case — restore a backup into a controlled environment and verify the result before relying on it for recovery.",
        [
          "Web operations use case"
        ]
      ],
      [
        0,
        0,
        "Immedia Ecosystem",
        "Server hardening",
        "I apply server and CMS hardening measures while maintaining website availability.",
        [
          "Immedia Ecosystem"
        ]
      ]
    ]
  },
  {
    "name": "Analytics",
    "stars": [
      [
        0,
        0,
        "Google Analytics Certification · 2026",
        "Website measurement",
        "I hold the Google Analytics certification and use website measurement concepts to interpret visitor behaviour.",
        [
          "Google Analytics Certification · 2026"
        ]
      ],
      [
        0,
        0,
        "Google AdSense use case",
        "Advertising performance",
        "Use case — compare ad impressions and earnings across pages to understand placement performance.",
        [
          "Google AdSense use case"
        ]
      ],
      [
        0,
        0,
        "Google Ad Manager use case",
        "Advertising inventory",
        "Use case — organise ad slots into inventory units and review delivery reports.",
        [
          "Google Ad Manager use case"
        ]
      ],
      [
        0,
        0,
        "Google Analytics use case",
        "Acquisition channels",
        "Use case — compare traffic from search, referrals and campaigns to understand how visitors arrive.",
        [
          "Google Analytics use case"
        ]
      ],
      [
        0,
        0,
        "Google Analytics use case",
        "Key actions",
        "Use case — measure important actions such as form submissions and contact-link clicks.",
        [
          "Google Analytics use case"
        ]
      ],
      [
        0,
        0,
        "Google Analytics use case",
        "Landing-page analysis",
        "Use case — compare engagement across entry pages to understand how visitors begin their journeys.",
        [
          "Google Analytics use case"
        ]
      ],
      [
        0,
        0,
        "Google AdSense use case",
        "Placement comparison",
        "Use case — compare impressions and earnings across advertising placements.",
        [
          "Google AdSense use case"
        ]
      ],
      [
        0,
        0,
        "Google Ad Manager use case",
        "Delivery monitoring",
        "Use case — review advertising delivery and performance by inventory unit.",
        [
          "Google Ad Manager use case"
        ]
      ]
    ]
  }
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

function skillStars(index) { return index === 7 ? recovery : trees[index].stars; }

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
  project.textContent = '';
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
  window.portfolioWorld?.constellation(index, initial);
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
