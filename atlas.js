import * as THREE from './vendor/three.module.js';

export function makeAtlas(renderer, stage, canvas, motion, repaint) {
  const map = document.querySelector('#star-map');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(44, 1, .1, 60);
  const pose = { angle: 0, distance: 0, x: 0, y: 0 };
  const textureLoader = new THREE.TextureLoader();
  const projection = new THREE.Vector3();
  const groups = [];
  const radius = 14;
  const step = Math.PI / 4;
  let active = 0;
  let buttons = [];
  let tween;

  const glow = document.createElement('canvas');
  glow.width = glow.height = 64;
  const ctx = glow.getContext('2d');
  const bloom = ctx.createRadialGradient(32,32,0,32,32,32);
  for (const [stop,color] of [[0,'white'],[.08,'#fff8dc'],[.17,'#ffd88dd9'],[.4,'#ffc58040'],[1,'#ffa24400']]) bloom.addColorStop(stop,color);
  ctx.fillStyle = bloom;
  ctx.fillRect(0,0,64,64);
  const sprite = new THREE.CanvasTexture(glow);

  function build(data) {
    data.forEach(({id, points, edges}, index) => {
      const angle = index * step;
      const group = new THREE.Group();
      group.position.set(-radius*Math.sin(angle),0,-radius*Math.cos(angle));
      group.rotation.y = angle;
      scene.add(group);
      const positions = points.map(([x,y],i) => new THREE.Vector3((x-.5)*6,(y-.5)*6,.18+.38*Math.sin(i*1.9)));
      const texture = textureLoader.load('celestial/'+id+'.svg', repaint);
      texture.colorSpace = THREE.SRGBColorSpace;
      const art = new THREE.Mesh(new THREE.PlaneGeometry(6.4,6.4), new THREE.MeshBasicMaterial({map:texture,transparent:true,opacity:.72,depthWrite:false,blending:THREE.AdditiveBlending}));
      art.position.z = -.5;
      group.add(art);
      const paths = edges.flatMap(([a,b]) => [positions[a],positions[b]]);
      group.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(paths),new THREE.LineBasicMaterial({color:0xaeeaff,transparent:true,opacity:.92})));
      const nodes = new THREE.Points(new THREE.BufferGeometry().setFromPoints(positions),new THREE.PointsMaterial({map:sprite,size:.66,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
      group.add(nodes);
      groups.push({group, positions,nodes});
    });
  }

  function move(index, star, immediately) {
    if (!groups.length) return;
    active = index;
    buttons = [...map.querySelectorAll('.star')];
    const point = groups[index].positions[star];
    const angle = pose.angle + Math.atan2(Math.sin(index*step-pose.angle),Math.cos(index*step-pose.angle));
    const goal = {angle, distance:point?2.0:0, x:point?point.x*.59:0,y:point?point.y*.59:0};
    tween?.kill();
    if (motion.matches || immediately || !window.gsap) {
      Object.assign(pose,goal);
      repaint();
    } else tween = window.gsap.to(pose,{...goal,duration: point ? .8 : 1.05,ease:'power3.inOut',onUpdate:repaint});
  }

  function render(time) {
    if (!groups.length || !stage.matches('.world-ready[data-view="sky"]') || map.offsetWidth===0) return;
    const box = map.getBoundingClientRect(), outer = canvas.getBoundingClientRect();
    if (!box.height || !outer.height) return;
    // Frame the map vertically inside the full renderer. Keep the optical axis
    // on the canvas midpoint horizontally, independent of the skill HUD.
    camera.setViewOffset(outer.width, box.height, 0, outer.top - box.top, outer.width, outer.height);
    const fit = 8.65 / Math.min(1, box.width / box.height);
    const distance = radius-fit+pose.distance;
    camera.rotation.y = pose.angle;
    camera.position.set(-distance*Math.sin(pose.angle)+pose.x*Math.cos(pose.angle),pose.y,-distance*Math.cos(pose.angle)-pose.x*Math.sin(pose.angle));
    camera.updateMatrixWorld();
    const left=box.left-outer.left, bottom=outer.bottom-box.bottom;
    renderer.setViewport(0, 0, canvas.clientWidth, canvas.clientHeight);
    renderer.setScissor(left,bottom,box.width,box.height);
    renderer.setScissorTest(true);
    renderer.autoClear=false;
    renderer.clearDepth();
    if (!motion.matches) groups[active].nodes.material.size=.66+.04*Math.sin(time*.002);
    renderer.render(scene,camera);
    renderer.autoClear=true;
    renderer.setScissorTest(false);
    const {group,positions}=groups[active];
    buttons.forEach((button,index)=>{
      projection.copy(positions[index]).applyMatrix4(group.matrixWorld).project(camera);
      button.style.left = (projection.x + 1) * outer.width / 2 - left + 'px';
      button.style.top = (1 - projection.y) * outer.height / 2 + outer.top - box.top + 'px';
    });
  }
  return {build,move,render};
}

