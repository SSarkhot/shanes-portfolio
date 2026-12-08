import * as THREE from './vendor/three.module.js';

import { makeAtlas } from './atlas.js';

let atlas;
const stage = document.querySelector('#presentation');
const canvas = document.querySelector('#world-canvas');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const cameraState = { pitch: 0.105, travel: 0, yaw: 0 };
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(59, 1, 0.2, 700);
let renderer;
let frame = 0;
let skyTween;
let enabled = !document.body.hasAttribute('data-static-world');
let rendererReady = false;
let zoomTilt = 0;
let seed = 89;
const rand = () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};
const skyPalette = ['#547da1', '#605599', '#2b8e87', '#568464', '#4776aa', '#a15d63', '#8d724e','#537fb3'];
const skyColor = new THREE.Color(skyPalette[0]);
const skyUniform = {
  time: { value: 0 }, cloudColor: { value: skyColor },
  panorama: { value: null }, panoramaReady: { value: 0 }, elevation: { value: 0 },
  nebula: { value: null }, nebulaReady: { value: 0 }, region: { value: .2 },
};
const skyRegions = [.19, .72, .32, .27, .48, .88, .57, .36];
const limit = navigator.hardwareConcurrency > 4 ? 1300 : 630;

function height(x, z) {
  const distance = Math.abs(x + 4 * Math.sin(z * .045));
  const ridge = Math.min(1, Math.max(0, (distance - 7) / 25));
  const broad = 14 + 8 * Math.sin(z * .075 + x * .08) + 7 * Math.cos(z * .13 - x * .07);
  const detail = 2.8 * Math.sin(z * .39 + x * .31) + 1.5 * Math.cos(z * .77 - x * .51);
  return -1.8 + ridge * (broad + detail) + .6 * Math.sin(z * .18) + Math.min(18, Math.max(0, -z - 54) * .29);
}

function makeTerrain() {
  const terrain = new THREE.PlaneGeometry(145, 152, 120, 135);
  terrain.rotateX(-Math.PI / 2);
  terrain.translate(0, 0, -49);
  const positions = terrain.attributes.position;
  const palette = [];
  const rock = new THREE.Color('#263343');
  const snow = new THREE.Color('#94a8c2');
  const soil = new THREE.Color('#1c252f');
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i), z = positions.getZ(i);
    const y = height(x, z);
    positions.setY(i, y);
    const coverage = THREE.MathUtils.clamp((y - 4) / 18 + rand() * .35, 0, .93);
    const color = soil.clone().lerp(rock, Math.min(1, Math.abs(x) / 26)).lerp(snow, coverage);
    palette.push(color.r, color.g, color.b);
  }
  terrain.setAttribute('color', new THREE.Float32BufferAttribute(palette, 3));
  terrain.computeVertexNormals();
  scene.add(new THREE.Mesh(terrain, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })));
  const trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.055, .15, 1.65, 5), new THREE.MeshStandardMaterial({ color: '#24292e' }), 120);
  const crowns = new THREE.InstancedMesh(new THREE.ConeGeometry(.75, 2, 7), new THREE.MeshStandardMaterial({ color: '#183630', roughness: 1, flatShading: true }), 360);
  const transform = new THREE.Object3D();
  for (let i = 0; i < 120; i++) {
    const x = (7 + rand() * 35) * (i % 2 ? 1 : -1);
    const z = 13 - rand() * 104;
    const y = height(x, z);
    const scale = .48 + rand() * 1.22;
    transform.scale.setScalar(scale);
    transform.rotation.y = rand() * 6.28;
    transform.position.set(x, y + .76 * scale, z);
    transform.updateMatrix();
    trunks.setMatrixAt(i, transform.matrix);
    for (let layer = 0; layer < 3; layer++) {
      transform.scale.setScalar(scale * (1 - layer * .16));
      transform.position.set(x, y + (1.4 + layer * .57) * scale, z);
      transform.updateMatrix();
      crowns.setMatrixAt(i * 3 + layer, transform.matrix);
    }
  }
  scene.add(trunks, crowns);
}

function makeSky() {
  new THREE.TextureLoader().load('pass.webp', texture => {
    skyUniform.panorama.value = texture;
    skyUniform.panoramaReady.value = 1;
    paint(performance.now());
  });
  new THREE.TextureLoader().load('sky.webp', texture => {
    skyUniform.nebula.value = texture;
    skyUniform.nebulaReady.value = 1;
    paint(performance.now());
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(290, 36, 24), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniform,
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform float time;
      uniform vec3 cloudColor;
      uniform sampler2D panorama;
      uniform float panoramaReady;
      uniform float elevation;
      uniform sampler2D nebula;
      uniform float nebulaReady;
      uniform float region;
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
      float noise(vec3 p) {
        vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      void main() {
        vec3 v=normalize(direction), p=v*5. + vec3(time*.019,0.,0.);
        float drift=noise(p)*.54+noise(p*2.23)*.28+noise(p*4.9)*.13+noise(p*10.)*.05;
        float band=exp(-5.0*abs(v.y-.5+.31*sin(v.x*3.1+v.z*1.9)));
        float veil=smoothstep(.36,.79,drift)*band;
        float horizon=exp(-6.*abs(v.y+.015));
        vec3 color=vec3(.012,.021,.048)+horizon*vec3(.043,.072,.118);
        color+=cloudColor*veil*(.82+.18*sin(v.x*16.+drift*9.));
        vec2 cloudUV=vec2(region+v.x*.24+sin(time*.065)*.025,.51+v.z*.47);
        vec3 cloudArt=texture2D(nebula,clamp(cloudUV,0.,1.)).rgb;
        color+=cloudArt*.55*nebulaReady*smoothstep(.30,1.04,elevation);
        vec2 uv=.5+vec2(v.x,(v.y-.055)*1.70)/max(.15,-v.z)*.43;
        vec2 frame=smoothstep(vec2(0.),vec2(.115),uv)*smoothstep(vec2(0.),vec2(.115),1.-uv);
        float scenic=frame.x*frame.y*step(0.,-v.z)*panoramaReady*(1.-smoothstep(.20, .91, elevation));
        color=mix(color, texture2D(panorama,clamp(uv,0.,1.)).rgb,scenic*.91);
        gl_FragColor=vec4(color,1.);
      }`,
  }));
  scene.add(dome);
  const starPositions = [];
  for (let i = 0; i < limit; i++) {
    const y = rand() * .97 + .03, angle = rand() * Math.PI * 2;
    const radius = Math.sqrt(1 - y * y) * 230;
    starPositions.push(Math.cos(angle) * radius, y * 230, Math.sin(angle) * radius);
  }
  const stars = new THREE.BufferGeometry();
  stars.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));
  scene.add(new THREE.Points(stars, new THREE.PointsMaterial({ color: '#cbdaf8', size: .68, transparent: true, opacity: .78, fog: false })));
}

function makeDrift() {
  const points = [];
  for (let i = 0; i < 100; i++) points.push((rand() - .5) * 64, 2 + rand() * 25, 14 - rand() * 75);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  const flakes = new THREE.Points(geometry, new THREE.PointsMaterial({ color: '#c5d8e7', size: .085, transparent: true, opacity: .48, depthWrite: false }));
  scene.add(flakes);
  return flakes;
}

function resize() {
  if (!rendererReady || stage.hidden) return;
  const width = canvas.clientWidth, height = canvas.clientHeight;
  if (!width || !height) return;
  camera.aspect = width / height;
  camera.fov = width < height ? 68 : 59;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
  paint(performance.now());
}

let flakes;
function paint(time) {
  if (!rendererReady || !enabled || stage.hidden || document.hidden) return;
  skyUniform.time.value = motion.matches ? 0 : time / 1000;
  skyUniform.elevation.value = cameraState.pitch;
  camera.position.set(0, 4.1 + cameraState.travel * .19, 15 - cameraState.travel);
  camera.rotation.order = 'YXZ';
  camera.rotation.set(cameraState.pitch, cameraState.yaw + zoomTilt, 0);
  flakes.position.set(motion.matches ? 0 : Math.sin(time * .0003) * 3, motion.matches ? 0 : -time % 22000 * .0002, 0);
  renderer.setClearColor(0x000000, 0);
  renderer.clear();
  atlas?.render(time);
}

function loop(time) {
  frame = 0;
  paint(time);
  if (enabled && rendererReady && !motion.matches && !stage.hidden && !document.hidden) frame = requestAnimationFrame(loop);
}

function wake() {
  if (!enabled || !rendererReady || frame || stage.hidden || document.hidden) return;
  if (motion.matches) paint(performance.now());
  else frame = requestAnimationFrame(loop);
}

try {
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  scene.fog = new THREE.FogExp2('#243e59', .014);
  scene.add(new THREE.HemisphereLight('#b9d9ff', '#242736', 1.37));
  const moon = new THREE.DirectionalLight('#c7dbff', 2.0);
  moon.position.set(-16, 22, -13);
  scene.add(moon);
  atlas = makeAtlas(renderer, stage, canvas, motion, () => paint(performance.now()));

  flakes = new THREE.Group();
  rendererReady = true;
  stage.classList.toggle('world-ready', enabled);
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(wake).observe(stage, { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', wake);
  motion.addEventListener('change', wake);
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    rendererReady = false;
    stage.classList.remove('world-ready');
  });
  canvas.addEventListener('webglcontextrestored', () => {
    rendererReady = true;
    stage.classList.toggle('world-ready', enabled);
    resize();
    wake();
  });
  resize();
  wake();
} catch {
  stage.classList.remove('world-ready');
}

window.portfolioWorld = {
  get ready() { return rendererReady && enabled && Boolean(window.gsap); },
  get atlas() { return atlas; },
  setEnabled(value) {
    enabled = value;
    stage.classList.toggle('world-ready', enabled && rendererReady);
    if (value) {
      if (window.gsap) this.travel(stage.hasAttribute('data-pitch'), 0);
      resize();
      wake();
    }
  },
  travel(isSky, duration, onComplete) {
    window.gsap.killTweensOf(cameraState);
    window.gsap.to(cameraState, {
      yaw: isSky ? (Number(stage.dataset.tree) || 0)*.19 : 0, pitch: isSky ? 1.21 : .105, travel: isSky ? 7 : 0, duration,
      ease: 'power3.inOut', onUpdate: () => paint(performance.now()), onComplete,
    });
  },
  constellation(index) {
    skyTween?.kill();
    const color = new THREE.Color(skyPalette[index] || skyPalette[0]);
    if (window.gsap) skyTween = window.gsap.to(skyColor, {
      r: color.r, g: color.g, b: color.b, duration: motion.matches ? 0 : .9,
      onUpdate: () => paint(performance.now()),
    });
    else skyColor.copy(color);
    skyUniform.region.value = skyRegions[index] || skyRegions[0];
    window.gsap?.to(cameraState, {yaw:index*.19, duration:motion.matches ? 0 : 1, overwrite:'auto', onUpdate:() => paint(performance.now())});
  },
};
if (stage.dataset.view === 'sky' && window.portfolioWorld.ready) window.portfolioWorld.travel(true, 0);

document.dispatchEvent(new Event('world-initialized'));
