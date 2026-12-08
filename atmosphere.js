(() => {
  const stage = document.querySelector('#presentation');
  const canvas = document.querySelector('#weather-canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 1, height = 1, frame = 0, last = 0;
  const snow = Array.from({length:130}, () => ({
    x:Math.random(), y:Math.random(), depth:.25+Math.random()*.75, phase:Math.random()*6.28
  }));
  const stars = Array.from({length:100}, () => ({x:Math.random(),y:Math.random()*.52,phase:Math.random()*6.28}));
  function draw(time) {
    frame = 0;
    const seconds = motion.matches ? 0 : time*.001;
    const delta = Math.min((time-last)*.001,.04);
    last = time;
    ctx.clearRect(0,0,width,height);
    for (const star of stars) {
      ctx.globalAlpha = .25+.65*(.5+.5*Math.sin(seconds*.8+star.phase));
      ctx.fillStyle='#e2f4ff';
      ctx.beginPath();ctx.arc(star.x*width,star.y*height,star.phase>5?1.3:.7,0,Math.PI*2);ctx.fill();
    }
    const sky = stage.hasAttribute('data-pitch');
    for (const flake of snow) {
      if (!motion.matches) {
        flake.y = (flake.y+delta*.045*flake.depth)%1;
        flake.x = (flake.x+delta*.013*flake.depth)%1;
      }
      ctx.globalAlpha = (sky?.13:.65)*flake.depth;
      ctx.fillStyle='#effaff';
      ctx.beginPath();
      ctx.arc(flake.x*width+Math.sin(seconds*.4+flake.phase)*12,flake.y*height,.5+flake.depth*1.4,0,Math.PI*2);
      ctx.fill();
    }
    ctx.globalAlpha=1;
    if (!motion.matches && !document.hidden && !stage.hidden && !document.body.hasAttribute('data-static-world')) frame=requestAnimationFrame(draw);
  }
  function wake() {
    if (frame) cancelAnimationFrame(frame);
    frame=0;last=performance.now();
    if (!stage.hidden && !document.hidden) draw(last);
  }
  new ResizeObserver(() => {
    width=stage.clientWidth;height=stage.clientHeight;
    const scale=Math.min(devicePixelRatio,1.5);
    canvas.width=width*scale;canvas.height=height*scale;
    ctx.setTransform(scale,0,0,scale,0,0);wake();
  }).observe(stage);
  new MutationObserver(wake).observe(stage,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(wake).observe(document.body,{attributes:true,attributeFilter:['data-static-world']});
  document.addEventListener('visibilitychange',wake);
  motion.addEventListener('change',wake);
})();
