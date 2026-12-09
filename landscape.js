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
  const gasDetail = {value:1};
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
          if(layer==0) p+=vec2(sin(time*.022)*.004,cos(time*.017)*.002);
          if(layer==2) {
            float flow=fbm(p*vec2(5.,2.)+vec2(time*.11,-time*.09));
            p+=vec2((flow-.5)*.075+sin(p.y*13.+time*.49)*.018,
              sin(p.x*11.-time*.38)*.025+(flow-.5)*.030);
          }
          vec4 color=texture2D(art,clamp(p,0.,1.));
          if(layer==0) {
            // Suppress cyan light baked into the supplied sky plate.
            float cyan = max(0.,color.g - color.b*.49 - color.r*.27);
            float bakedAurora = smoothstep(.004,.085,cyan);
            color.rgb = max(vec3(0.),color.rgb - cyan*vec3(.18,1.28,1.05)*bakedAurora);

            // Twinkling is drawn over the opaque sky plate, below the terrain.
            vec2 starGrid=p*vec2(154.,87.);
            vec2 cell=floor(starGrid);
            float seed=hash(cell);
            vec2 centre=.24+.52*vec2(hash(cell+7.1),hash(cell-4.9));
            float spark=1.-smoothstep(.035,.19,length(fract(starGrid)-centre));
            float twinkle=pow(.5+.5*sin(time*(.75+seed*1.15)+seed*25.),2.);
            color.rgb+=vec3(.45,.64,1.)*spark*step(.87,seed)*smoothstep(.47,.67,p.y)*(.08+.62*twinkle);
          }
          if(layer==2) {
            // Soften the extracted mask and let light run along the curtains.
            vec2 pixel=vec2(7./1672.,7./941.);
            float mask=color.a*.4;
            mask+=texture2D(art,p+vec2(pixel.x,0.)).a*.2;
            mask+=texture2D(art,p-vec2(pixel.x,0.)).a*.2;
            mask+=texture2D(art,p+vec2(0.,pixel.y)).a*.2;
            float strands=fbm(p*vec2(82.,5.)+vec2(time*.31,-time*.12));
            float pulse=.48+.52*sin(p.x*22.+p.y*9.-time*.82);
            color.rgb=mix(vec3(.018,.23,.29),vec3(.19,.75,.47),strands);
            color.a=smoothstep(.025,.36,mask)*(.19+.59*strands+.28*pulse);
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

  const panorama = loader.load('constellation-panorama.webp', repaint);
  panorama.colorSpace = THREE.SRGBColorSpace;
  panorama.generateMipmaps = false;
  panorama.minFilter = THREE.LinearFilter;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(220,32,20), new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,
    uniforms:{time,gasDetail,nebula:{value:panorama}},
    vertexShader:`
      varying vec3 direction;
      void main() { direction=mat3(modelMatrix)*position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader:`
      varying vec3 direction;
      uniform float time;
      uniform float gasDetail;
      uniform sampler2D nebula;
      ${noise}
      float stopAt(float index) {
        if(index<1.) return .075;
        if(index<2.) return .22;
        if(index<3.) return .37;
        if(index<4.) return .47;
        if(index<5.) return .64;
        if(index<6.) return .75;
        if(index<7.) return .87;
        return .95;
      }
      vec3 sectorTint(float index) {
        if(index<1.) return vec3(.23,.012,.025);
        if(index<2.) return vec3(.21,.10,.014);
        if(index<3.) return vec3(.012,.17,.06);
        if(index<4.) return vec3(.01,.17,.17);
        if(index<5.) return vec3(.018,.065,.25);
        if(index<6.) return vec3(.054,.028,.21);
        if(index<7.) return vec3(.21,.018,.13);
        return vec3(.23,.025,.07);
      }
      void main() {
        vec3 d=normalize(direction);
        float latitude=asin(clamp(d.y,-1.,1.));
        float azimuth=atan(-d.x,-d.z);
        float sector=mod(azimuth*1.27323954+8.,8.);
        float current=floor(sector), phase=fract(sector);
        float next=mod(current+1.,8.);
        vec2 flow=vec2(0.);
        if(gasDetail>.5) {
          vec2 key=vec2(cos(azimuth),sin(azimuth))*3.+latitude*2.;
          flow=vec2(fbm(key+time*.025),fbm(key-time*.017+3.1))-.5;
        }
        float v=clamp(.53+(latitude-1.05)*1.18+flow.y*.028,.003,.997);
        vec3 art;
        if(current>=7.) {
          // A fixed angular seam blends the two ends of the non-looping source.
          vec3 rose=texture2D(nebula,vec2(clamp(.95+phase*.045+flow.x*.018,0.,1.),v)).rgb;
          vec3 crimson=texture2D(nebula,vec2(clamp(.075*phase+flow.x*.018,0.,1.),v)).rgb;
          art=mix(rose,crimson,smoothstep(.0,1.,phase));
        } else {
          float u=mix(stopAt(current),stopAt(next),phase)+flow.x*.018;
          art=texture2D(nebula,vec2(u,v)).rgb;
        }
        vec3 tint=mix(sectorTint(current),sectorTint(next),phase);
        float density=dot(art,vec3(.2126,.7152,.0722));
        float cap=smoothstep(.24,.72,cos(latitude));
        vec3 color=vec3(.003,.005,.011)+(art*.64+tint*(density*.6+.018))*(.32+.68*cap);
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
    const y=random(),angle=random()*Math.PI*2,depth=70+random()*100;
    const r=Math.sqrt(1-y*y)*depth;
    positions.push(Math.sin(angle)*r,y*depth,Math.cos(angle)*r);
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
        light=.2+.8*pow(.5+.5*sin(time*(.46+phase*.1)+phase),2.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_PointSize=1.3+phase*.24;
      }`,
    fragmentShader:`
      varying float light;
      void main() { float r=length(gl_PointCoord-.5); gl_FragColor=vec4(.8,.91,1.,light*(1.-smoothstep(.06,.5,r))); }`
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
  function update(seconds,pointer,reduced, pitch) {
    time.value=reduced?0:seconds;
    const landscapeVisible = pitch < .98;
    for (const plane of planes) plane.visible = landscapeVisible;
    halo.visible = landscapeVisible;
    planes.forEach((plane,index) => {
      const strength=[.06,.10,0,0][index];
      plane.position.x=reduced?0:pointer.x*strength;
      plane.position.y=reduced?0:pointer.y*strength*.6;
    });
    if (!reduced) {
      planes[1].position.x += Math.sin(seconds * .035) * .09;
      planes[1].position.y += Math.sin(seconds * .026) * .045;
    }
    halo.position.x=planes[1].position.x;
    halo.position.y=planes[1].position.y;
  }
  function setQuality(low) {
    gasDetail.value = low ? 0 : 1;
    geometry.setDrawRange(0, low ? 240 : 700);
  }
  return {resize,update,setQuality,get failed(){return failed;},get loaded(){return loaded === 4;}};
}
