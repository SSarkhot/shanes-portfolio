const trees = [
  {
    name: 'HTML / CSS',
    stars: [
      [20, 69, 'CreditControl', 'Responsive layout', 'Reworked content placement and adapted the site layout so it worked on smaller screens.'],
      [52, 29, 'African Conservation Development Group', 'Page styling', 'Updated page layouts and styles during the site overhaul, including layouts for the French-language pages.'],
      [80, 58, 'This portfolio', 'Container queries', 'Built the layout demo below so its cards switch from three columns to one based on the width of their container.'],
    ],
  },
  {
    name: 'PHP',
    stars: [
      [24, 28, 'Weather Plugin', 'Plugin architecture', 'Organised the plugin’s server-side logic into PHP classes and used the WordPress Plugin API to register widgets and shortcodes.'],
      [52, 71, 'Weather Plugin', 'Weather data caching', 'Used WordPress transients to cache weather API data between requests.'],
      [78, 36, 'Immedia Ecosystem', 'Legacy code maintenance', 'Updated custom PHP functionality on established WordPress sites as part of ongoing platform maintenance.'],
    ],
  },
  {
    name: 'JavaScript',
    stars: [
      [18, 58, 'Weather Plugin', 'AJAX refresh', 'Refreshed weather readings in place so visitors could see updated data without reloading the page.'],
      [53, 28, 'Weather Plugin', 'Weather display states', 'Used current conditions to drive changes in the display, including weather-specific backgrounds and icons.'],
      [79, 71, 'This portfolio', 'Interactive skill map', 'Connected mouse, keyboard and touch interactions to the same project preview.'],
    ],
  },
  {
    name: 'SQL',
    stars: [
      [25, 70, 'Immedia Ecosystem', 'Database maintenance', 'Maintained databases behind high-traffic institutional WordPress sites as part of regular platform upkeep.'],
      [52, 25, 'SQL use case', 'Check content records', 'An example query can count content records by type and status before scheduled maintenance.'],
      [79, 62, 'SQL use case', 'Verify restored data', 'Read-only counts can help compare a restored database with a baseline captured before recovery.'],
    ],
  },
  {
    name: 'WordPress',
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

const explorer = document.querySelector('#skill-explorer');
const selector = document.querySelector('#skill-select');
const map = document.querySelector('#star-map');
const canvas = map.querySelector('canvas');
const nodes = document.querySelector('#star-nodes');
const project = document.querySelector('#preview-project');
const title = document.querySelector('#preview-title');
const detail = document.querySelector('#preview-detail');
const heading = document.querySelector('#stack-title');
const section = document.querySelector('#stack');
const intro = document.querySelector('#intro');
let activeTree;

function drawMap() {
  const { clientWidth: width, clientHeight: height } = map;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const context = canvas.getContext('2d');
  if (!context || !width || !height) return;
  context.scale(scale, scale);
  for (let index = 1; index <= 145; index += 1) {
    const x = ((index * 19391) % 1459) / 1459 * width;
    const y = ((index * index * 421) % 1481) / 1481 * height;
    context.fillStyle = index % 9 === 0 ? '#b6dfff9e' : '#e2edff42';
    context.fillRect(x, y, index % 9 === 0 ? 1.8 : 1, index % 9 === 0 ? 1.8 : 1);
  }
  context.beginPath();
  activeTree.stars.forEach(([x, y], index) => {
    const point = [x / 100 * width, y / 100 * height];
    if (index === 0) context.moveTo(...point);
    else context.lineTo(...point);
  });
  context.strokeStyle = '#9fdcff9e';
  context.lineWidth = 1.5;
  context.shadowColor = '#88bfff';
  context.shadowBlur = 8;
  context.stroke();
}

function showStar(button, example) {
  nodes.querySelector('[data-active]')?.removeAttribute('data-active');
  button.setAttribute('data-active', '');
  const [, , projectName, exampleTitle, description] = example;
  project.textContent = projectName;
  title.textContent = exampleTitle;
  detail.textContent = description;
}

function selectTree(tree, selected) {
  activeTree = tree;
  selector.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button === selected));
  });
  nodes.replaceChildren();
  tree.stars.forEach(example => {
    const [x, y, projectName, exampleTitle, description] = example;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'star';
    button.style.setProperty('--x', x + '%');
    button.style.setProperty('--y', y + '%');
    button.setAttribute('aria-label', exampleTitle + ', ' + projectName);
    const accessibleDetail = document.createElement('span');
    accessibleDetail.id = 'star-example-' + nodes.childElementCount;
    accessibleDetail.hidden = true;
    accessibleDetail.textContent = description;
    button.setAttribute('aria-describedby', accessibleDetail.id);
    const preview = () => showStar(button, example);
    button.addEventListener('pointerenter', preview);
    button.addEventListener('focus', preview);
    button.addEventListener('click', preview);
    nodes.append(button, accessibleDetail);
  });
  showStar(nodes.firstElementChild, tree.stars[0]);
  map.classList.remove('tree-change');
  void map.offsetWidth;
  map.classList.add('tree-change');
  drawMap();
}

trees.forEach(tree => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = tree.name;
  button.addEventListener('click', () => selectTree(tree, button));
  selector.append(button);
});
explorer.hidden = false;
selectTree(trees[0], selector.firstElementChild);
new ResizeObserver(drawMap).observe(map);

const enterSkills = () => {
  heading.focus({ preventScroll: true });
  section.scrollIntoView();
};

document.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.key !== 'ArrowUp' || event.repeat ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('input, button, select, textarea, [contenteditable]') ||
      intro.getBoundingClientRect().bottom <= 0) return;
  event.preventDefault();
  enterSkills();
});

document.querySelector('[data-enter-skills]').addEventListener('click', event => {
  if (!event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    enterSkills();
  }
});

const entryObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    explorer.classList.add('skill-enter');
    entryObserver.disconnect();
  }
}, { threshold: 0.12 });
entryObserver.observe(explorer);
