import * as THREE from './vendor/three.module.js';

const aspect = 1672 / 941;
const vertex = `
  varying vec2 uvPosition;
  void main() {
    uvPosition = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }`;
const noise = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p) {
    vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
      mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
  }
  float fbm(vec2 p) {
    return noise(p)*.57+noise(p*2.03)*.28+noise(p*4.1)*.15;
  }`;

export function makeLandscape(scene, camera, repaint) {
  const loader = new THREE.TextureLoader();
  const time = {value:0};
  const tint = {value:new THREE.Color('#bd783e')};
  const heavens = new THREE.Group();
  scene.add(heavens);
  const planes = [];
  let failed = false;
  let loaded = 0;
  const textures = ['sky.webp','moon.webp','aurora.webp','mountains.webp'].map(file => {
    const texture = loader.load('landscape/'+file, () => { loaded += 1; repaint(); }, undefined, () => {
      failed = true;
      document.querySelector('#presentation').classList.remove('world-ready');
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });

  textures.forEach((texture,index) => {
    const material = new THREE.ShaderMaterial({
      uniforms: { art:{value:texture},time,layer:{value:index} },
      transparent:true,depthWrite:false,
      vertexShader:vertex,
      fragmentShader: `
        varying vec2 uvPosition;
        uniform sampler2D art;
        uniform float time;
        uniform int layer;
        ${noise}
        void main() {
          vec2 p=uvPosition;
          if(layer==0) p+=vec2(sin(time*.007)*.0015,cos(time*.006)*.0006);
          if(layer==1) p+=vec2(sin(time*.001)*.0007,cos(time*.0013)*.0004);
          if(layer==2) {
            float flow=fbm(p*vec2(7.,3.)+vec2(time*.025,-time*.018));
            p+=vec2(sin(p.y*15.+time*.16+flow*3.)*.006,
              sin(p.x*12.+time*.11)*.003+flow*.004);
          }
          vec4 color=texture2D(art,clamp(p,0.,1.));
          if(layer==2) {
            // Filter the extracted mask to suppress bright keyed fringes and isolated speckles.
            vec2 pixel=vec2(1./1672.,1./941.);
            float mask=color.a*.25;
            mask+=texture2D(art,p+pixel*vec2(3.,0.)).a*.1875;
            mask+=texture2D(art,p-pixel*vec2(3.,0.)).a*.1875;
            mask+=texture2D(art,p+pixel*vec2(0.,3.)).a*.1875;
            mask+=texture2D(art,p-pixel*vec2(0.,3.)).a*.1875;
            color.rgb=mix(vec3(.12,.58,.48),vec3(.44,.86,.74),fbm(p*9.+time*.03));
            color.a=smoothstep(.018,.40,mask)*.32*(.85+.15*sin(time*.2+p.x*13.));
          }
          if(layer==3) {
            vec2 pixel=vec2(.45/1672.,.45/941.);
            color.a=(color.a*2.+texture2D(art,p+pixel).a+texture2D(art,p-pixel).a)*.25;
          }
          gl_FragColor=color;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1,1),material);
    mesh.position.z = -[44,40,36,28][index];
    mesh.renderOrder = index+1;
    scene.add(mesh);
    planes.push(mesh);
  });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(220,32,20), new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,
    uniforms:{time,tint,nebula:{value:loader.load('sky.webp',repaint)}},
    vertexShader:`
      varying vec3 direction;
      void main() { direction=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`
      varying vec3 direction;
      uniform float time;
      uniform vec3 tint;
      uniform sampler2D nebula;
      ${noise}
      void main() {
        vec3 d=normalize(direction);
        vec2 p=vec2(.5)+d.xz*.44;
        float cloud=fbm(p*vec2(14.,9.)+vec2(time*.004,0.));
        vec3 art=texture2D(nebula,clamp(p+vec2(sin(time*.003)*.002,0.),.001,.999)).rgb;
        float luminance=dot(art,vec3(.2126,.7152,.0722));
        vec3 color=vec3(.006,.011,.024)+art*.09
          +tint*(luminance*.62+pow(cloud,3.)*.26);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  }));
  heavens.add(dome);

  const positions=[], phases=[];
  let seed=91;
  function random() { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; }
  for(let i=0;i<700;i++) {
    const y=random(),angle=random()*Math.PI*2,r=Math.sqrt(1-y*y)*150;
    positions.push(Math.sin(angle)*r,y*150,Math.cos(angle)*r);
    phases.push(random()*6.28);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('phase',new THREE.Float32BufferAttribute(phases,1));
  const stars = new THREE.Points(geometry,new THREE.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,
    vertexShader:`
      attribute float phase;
      uniform float time;
      varying float light;
      void main() {
        light=.3+.7*(.5+.5*sin(time*.7+phase));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=1.3+phase*.24;
      }`,
    fragmentShader:`
      varying float light;
      void main() { float r=length(gl_PointCoord-.5); gl_FragColor=vec4(.8,.91,1.,light*smoothstep(.5,.06,r)); }`
  }));
  stars.renderOrder=1.5;
  heavens.add(stars);

  // A soft lunar halo uses the same canvas coordinates as the supplied moon.
  const halo = new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({
    uniforms:{time},transparent:true,depthWrite:false,vertexShader:vertex,
    fragmentShader:`
      varying vec2 uvPosition;
      uniform float time;
      void main() {
        vec2 p=(uvPosition-vec2(.132,.871))*vec2(1.777,1.);
        float r=length(p);
        float glow=exp(-r*r*800.)*.10*(.97+.03*sin(time*.08));
        gl_FragColor=vec4(.55,.73,.91,glow);
      }`
  }));
  halo.position.z=-39.9;halo.renderOrder=2;scene.add(halo);

  function resize() {
    // Equal angular dimensions preserve pixel alignment despite separate depth planes.
    const height=2*Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    const cover=Math.max(1,camera.aspect/aspect)*1.045;
    for(const plane of [...planes,halo]) {
      const h=height*-plane.position.z*cover;
      plane.scale.set(h*aspect,h,1);
    }
  }
  function update(seconds,pointer,reduced) {
    time.value=reduced?0:seconds;
    planes.forEach((plane,index) => {
      const strength=[.16,.10,.06,0][index];
      plane.position.x=reduced?0:pointer.x*strength;
      plane.position.y=reduced?0:pointer.y*strength*.6;
    });
    halo.position.x=planes[1].position.x;
    halo.position.y=planes[1].position.y;
  }
  return {resize,update,tint,heavens,get failed(){return failed;},get loaded(){return loaded === 4;}};
}
