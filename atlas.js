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
  let dragAngle = 0;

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
      const highlight = new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xffe0a2,transparent:true,opacity:.96,depthWrite:false}));
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({map:sprite,blending:THREE.AdditiveBlending,depthWrite:false}));
      glow.scale.setScalar(1.32);
      const ring = new THREE.Mesh(new THREE.RingGeometry(3.27,3.29,80),new THREE.MeshBasicMaterial({color:0x9dc5ea,transparent:true,opacity:.22,depthWrite:false}));
      ring.position.z=-.49;
      highlight.visible=glow.visible=ring.visible=false;
      group.add(highlight,glow,ring);
      groups.push({group,positions,nodes,edges,highlight,glow,ring});
    });
  }

  function bind(index) {
    active = index;
    buttons = [...map.querySelectorAll('.star')];
    groups.forEach((entry,i) => { entry.ring.visible = i === index; });
  }

  function move(index, star, immediately, onComplete) {
    if (!groups.length) return;
    const entry = groups[index];
    for (const item of groups) item.highlight.visible = item.glow.visible = false;
    const point = entry.positions[star];
    if (point) {
      const paths = entry.edges.filter(edge => edge.includes(star)).flatMap(edge => edge.map(i => entry.positions[i]));
      entry.highlight.geometry.dispose();
      entry.highlight.geometry = new THREE.BufferGeometry().setFromPoints(paths);
      entry.glow.position.copy(point);
      entry.highlight.visible = entry.glow.visible = true;
    }
    const startAngle = pose.angle + dragAngle;
    const delta = index * step - startAngle;
    const angle = startAngle + Math.atan2(Math.sin(delta), Math.cos(delta));
    const goal = {angle, distance:point?2.6:0, x:point?point.x*.43:0,y:point?point.y*.43:0};
    tween?.kill();
    pose.angle = startAngle;
    dragAngle = 0;
    if (motion.matches || immediately || !window.gsap) {
      Object.assign(pose,goal);
      repaint();
      onComplete?.();
      return;
    }
    const turning = Math.abs(angle - startAngle) > .01;
    tween = window.gsap.to(pose,{
      ...goal, duration: turning ? 1.65 : .75, delay: turning && onComplete ? .16 : 0,
      ease:'power3.inOut', onComplete, onUpdate:repaint
    });
  }

  function drag(offset) {
    dragAngle = motion.matches ? 0 : offset;
    repaint();
  }

  function render(time) {
    if (!groups.length || !stage.matches('.world-ready[data-view="sky"]') || map.offsetWidth===0) return;
    const box = map.getBoundingClientRect(), outer = canvas.getBoundingClientRect();
    if (!box.height || !outer.height) return;
    // Frame the map vertically inside the full renderer. Keep the optical axis
    // on the canvas midpoint horizontally, independent of the skill HUD.
    const fit = 8.65 / Math.min(1, box.width / box.height);
    camera.fov = THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(22))*fit/radius));
    camera.setViewOffset(outer.width, box.height, 0, outer.top - box.top, outer.width, outer.height);
    const angle = pose.angle + dragAngle;
    camera.rotation.y = angle;
    camera.position.set(-pose.distance*Math.sin(angle)+pose.x*Math.cos(angle),pose.y,-pose.distance*Math.cos(angle)-pose.x*Math.sin(angle));
    camera.updateMatrixWorld();
    const left=box.left-outer.left, bottom=outer.bottom-box.bottom;
    renderer.setViewport(0, 0, canvas.clientWidth, canvas.clientHeight);
    renderer.setScissor(0,bottom,canvas.clientWidth,box.height);
    renderer.setScissorTest(true);
    renderer.autoClear=false;
    renderer.clearDepth();
    const entry=groups[active];
    entry.nodes.material.size=.66+.04*Math.sin(time*.002);
    entry.ring.material.opacity=.18+.065*Math.sin(time*.0013);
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
  return {build,bind,move,drag,render,get angle(){return pose.angle+dragAngle;}};
}

