import * as THREE from './vendor/three.module.js';
import { makeAtlas } from './atlas.js?v=orbit1';
import { makeLandscape } from './landscape.js?v=orbit1';

const stage=document.querySelector('#presentation');
const canvas=document.querySelector('#world-canvas');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const camera=new THREE.PerspectiveCamera(50,1,.1,400);
const scene=new THREE.Scene();
const pose={pitch:0,dolly:0};
const pointer={x:0,y:0};
let enabled=!document.body.hasAttribute('data-static-world');
let renderer,landscape,atlas;
let ready=false,frame=0,elapsed=0,last=0;
const smallScreen=matchMedia('(max-width: 48rem)');
let graphicsQuality='auto';

function paint(now) {
  if(!ready || !enabled || stage.hidden || document.hidden || landscape.failed) return;
  stage.classList.toggle('world-ready',landscape.loaded);
  const delta=last?Math.min((now-last)*.001,.05):0;
  last=now;
  if(!motion.matches) elapsed+=delta;
  camera.position.set(0,0,-pose.dolly);
  const yaw = atlas.angle * THREE.MathUtils.smoothstep(pose.pitch,.48,1.05);
  camera.rotation.set(pose.pitch,yaw,0,'YXZ');
  landscape.update(elapsed,pointer,motion.matches,pose.pitch);
  renderer.setViewport(0,0,canvas.clientWidth,canvas.clientHeight);
  renderer.setScissorTest(false);
  renderer.setClearColor('#050d18',1);
  renderer.render(scene,camera);
  atlas.render(motion.matches?0:elapsed*1000);
}
function repaint() {
  if (!frame) paint(performance.now());
}
function loop(now) {
  frame=0;
  paint(now);
  if(enabled && ready && !motion.matches && !stage.hidden && !document.hidden) frame=requestAnimationFrame(loop);
}
function wake() {
  if(frame || !ready || !enabled || stage.hidden || document.hidden) return;
  last=0;
  if(motion.matches) paint(performance.now());
  else frame=requestAnimationFrame(loop);
}
function resize() {
  if(!ready || stage.hidden) return;
  const width=canvas.clientWidth,height=canvas.clientHeight;
  if(!width || !height) return;
  camera.aspect=width/height;
  camera.updateProjectionMatrix();
  const low = graphicsQuality === 'low' || (graphicsQuality === 'auto' && smallScreen.matches);
  const pixelBudget = Math.sqrt(5200000 / (width * height));
  const ratio = Math.min(devicePixelRatio || 1, low ? 1 : 1.5, pixelBudget);
  if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
  renderer.setSize(width,height,false);
  landscape.setQuality(low);
  landscape.resize();
  paint(performance.now());
}
function travel(isSky,duration,onComplete) {
  const goal={pitch:isSky?1.13:0,dolly:isSky?1.2:0};
  window.gsap?.killTweensOf(pose);
  if(!window.gsap || motion.matches || !duration) {
    Object.assign(pose,goal);
    paint(performance.now());
    onComplete?.();
    return;
  }
  window.gsap.to(pose,{...goal,duration,ease:'power3.inOut',
    onUpdate:repaint,onComplete});
}

try {
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  landscape=makeLandscape(scene,camera,repaint);
  atlas=makeAtlas(renderer,stage,canvas,motion,repaint);
  ready=true;
  stage.classList.toggle('world-ready',enabled&&landscape.loaded);
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(()=>{resize();wake();}).observe(stage,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',wake);
  smallScreen.addEventListener('change',resize);
  motion.addEventListener('change',()=>{
    window.gsap?.killTweensOf(pointer);
    pointer.x=pointer.y=0;
    travel(stage.hasAttribute('data-pitch'),0);
    wake();
  });
  stage.addEventListener('pointermove',event=>{
    if(motion.matches || stage.hasAttribute('data-pitch') || event.pointerType==='touch') return;
    const box=stage.getBoundingClientRect();
    window.gsap?.to(pointer,{
      x:(event.clientX-box.left)/box.width*2-1,
      y:1-(event.clientY-box.top)/box.height*2,
      duration:1.25,ease:'power2.out',overwrite:true
    });
  });
  stage.addEventListener('pointerleave',()=>{
    window.gsap?.to(pointer,{x:0,y:0,duration:1.5,overwrite:true});
  });
  canvas.addEventListener('webglcontextlost',event=>{
    event.preventDefault();ready=false;
    stage.classList.remove('world-ready');
  });
  canvas.addEventListener('webglcontextrestored',()=>{
    ready=true;
    stage.classList.toggle('world-ready',enabled&&landscape.loaded&&!landscape.failed);
    resize();wake();
  });
  resize();wake();
} catch {
  ready=false;
  stage.classList.remove('world-ready');
}

window.portfolioWorld={
  get ready(){return ready&&enabled&&!landscape.failed;},
  get atlas(){return atlas;},
  setEnabled(value) {
    enabled=value;
    stage.classList.toggle('world-ready',value&&ready&&landscape.loaded&&!landscape.failed);
    if(value) {travel(stage.hasAttribute('data-pitch'),0);resize();wake();}
  },
  travel,
  setQuality(value) {
    graphicsQuality = value;
    resize();
  }
};
if (stage.dataset.view === 'sky') travel(true, 0);
document.dispatchEvent(new Event('world-initialized'));
