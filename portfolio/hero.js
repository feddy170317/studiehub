// Live 3D robot: scroll takes it apart, puts it together and match-cuts to game footage.
{
const $ = s => document.querySelector(s), T = window.THREE, top_ = $('#top'), stage = $('#stage'), cv = $('#robot'), film = $('#cut'), caps = [$('#cap0'),$('#cap1'),$('#cap2')], dock = $('#dock');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (x,a=0,b=1) => Math.min(b,Math.max(a,x)), sm = (a,b,x) => { x = clamp((x-a)/(b-a)); return x*x*(3-2*x); }, mix = (a,b,k) => a+(b-a)*k;
let p = 0, ready = false, fail = !T;
const show = (el,o) => { el.style.opacity = o; el.style.visibility = o < .02 ? 'hidden' : 'visible'; };

function scroll() {
  const r = top_.getBoundingClientRect(); p = clamp(-r.top / Math.max(1, r.height - innerHeight));
  $('header').classList.toggle('on', scrollY > innerHeight * .5);
  show(caps[0], 1 - sm(.04,.12,p)); show(caps[1], sm(.18,.27,p) * (1 - sm(.55,.63,p))); show(caps[2], sm(.84,.91,p)); show(dock, 1 - sm(.02,.08,p));
  if (p < .08 || p > .6) for (const e of $('#labels').children) e.style.opacity = 0; $('#wires').style.visibility = p < .08 || p > .6 ? 'hidden' : 'visible';
  const f = fail ? 1 : sm(.8,.86,p); show(film, f);
  if (f > .02 && !still) { if (film.paused) film.play().catch(()=>{}); } else if (!film.paused) { film.pause(); film.currentTime = 0; }
}
addEventListener('scroll', scroll, {passive:true}); addEventListener('resize', scroll); scroll();

const PARTS = [['kappe','Kappe','Cover',-104,-22],['batteri','Batteri 48 V','48 V battery',118,0],['lidar','Lidar','Lidar',74,-26],['plovskjold','Plovskjold','Plough blade',30,64],['slipkobling_H','Slipkobling','Slip clutch',-20,96],['motor_H','Gearmotor','Gear motor',150,-40],['daek_H','Hjul','Wheel',46,56],['saltspreder','Saltspreder','Salt spreader',-60,-48]];

async function start() {
  // download with real progress
  const res = await fetch('media/robot.gltf.json'); if (!res.ok) throw Error('robot ' + res.status);
  const rd = res.body.getReader(), buf = []; let got = 0;
  for (;;) { const {done,value} = await rd.read(); if (done) break; buf.push(value); got += value.length; const k = Math.min(99, got/44927.02|0); $('#pct').textContent = k + ' %'; $('#bar').style.width = k + '%'; }
  const [text, info] = await Promise.all([new Blob(buf).text(), fetch('media/robot_parts.json').then(r => r.json())]);
  const gltf = await new Promise((ok,no) => new T.GLTFLoader().parse(text, '', ok, no));

  const R = new T.WebGLRenderer({canvas:cv, antialias:true, powerPreference:'high-performance'});
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.12; R.autoClear = false; R.setClearColor(0x0b0c12);
  const S = new T.Scene(), cam = new T.PerspectiveCamera(42, 1, .05, 60);
  // studio reflections: soft boxes baked into an environment map
  { const e = new T.Scene(), box = (c,k,x,y,z,w,h,d) => { const m = new T.Mesh(new T.BoxGeometry(w,h,d), new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k)})); m.position.set(x,y,z); e.add(m); };
    e.add(new T.Mesh(new T.SphereGeometry(20,24,12), new T.MeshBasicMaterial({color:0x14141d, side:T.BackSide})));
    box(0xffffff,9,0,7,0,7,.2,1.1); box(0xcfd2ff,6,1,6,4,6,.2,.6); box(0xd8d4ff,5,8,2.5,3,.2,3.5,5); box(0xff8a3a,5,-7,2,-4,.2,3,6); box(0xffffff,3,2,1.6,9,9,.5,.2);
    const pm = new T.PMREMGenerator(R); S.environment = pm.fromScene(e, .02).texture; pm.dispose(); }
  const bot = gltf.scene, rig = new T.Group(); rig.add(bot); S.add(rig);
  bot.traverse(o => { if (o.isMesh) { o.material.envMapIntensity = o.material.name === 'gummi' ? .5 : 1.05; if (o.material.name === 'lak_orange') { o.material.color.set(0xf04d00).convertSRGBToLinear(); o.material.roughness = .34; o.material.envMapIntensity = .7; } } });
  const key = new T.DirectionalLight(0xffffff, .95); key.position.set(3,6,4); const rim = new T.DirectionalLight(0xff9a55, 1.3); rim.position.set(-5,3,-4); S.add(key, rim, new T.HemisphereLight(0xb3aecb, 0x14141c, .3));

  // each component with its own offset, taken from the game's part list
  const moves = [], center = {};
  info.parts.forEach((q,i) => q.nodes.forEach(n => { const o = bot.getObjectByName(n); if (!o) return; moves.push({o, home:o.position.clone(), d:new T.Vector3(...q.explode), lag:i%12/12});
    if (!center[q.id]) { const g = o.isMesh ? o : o.getObjectByProperty('isMesh', true); if (g) { g.geometry.computeBoundingBox(); center[q.id] = [g, g.geometry.boundingBox.getCenter(new T.Vector3())]; } } }));
  const plough = bot.getObjectByName('plov_pivot');

  // floor: polished ice with a lidar sweep
  const fu = {t:{value:0}, glow:{value:1}};
  const floor = new T.Mesh(new T.CircleGeometry(16,72), new T.ShaderMaterial({transparent:true, depthWrite:false, uniforms:fu,
    vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 v;uniform float t,glow;void main(){float r=length(v);vec3 c=vec3(.043,.047,.071);c+=vec3(.17,.16,.23)*exp(-r*r*.13);
      float w=fract(t*.22)*7.;float s=exp(-pow((r-w)*7.,2.))*smoothstep(7.,1.,w)*smoothstep(.3,1.2,w);c+=vec3(1.,.4,.07)*s*.6*glow;
      vec2 g=abs(fract(v*2.)-.5);float l=smoothstep(.485,.5,max(g.x,g.y));c+=vec3(.36,.34,.47)*l*exp(-r*.55)*.3+vec3(1.,.4,.07)*l*exp(-pow((r-w)*1.9,2.))*smoothstep(7.,1.,w)*.45*glow;
      float a=mix(.8,1.,smoothstep(1.4,4.5,r));gl_FragColor=vec4(pow(c,vec3(.82)),a);}`}));
  floor.rotation.x = -Math.PI/2; floor.renderOrder = 1; const F = new T.Scene(); F.add(floor);
  const N = 420, pos = new Float32Array(N*3), sp = new Float32Array(N); for (let i=0;i<N;i++) { pos.set([(Math.random()-.5)*11, Math.random()*5, (Math.random()-.5)*11], i*3); sp[i] = .15+Math.random()*.3; }
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.BufferAttribute(pos,3)); const snowM = new T.PointsMaterial({color:0xe9e7f7, size:2.2, sizeAttenuation:false, transparent:true, opacity:.6, depthWrite:false}); F.add(new T.Points(pg, snowM));

  const wires = $('#wires'), box = $('#labels'); const tags = PARTS.filter(q => center[q[0]]).map(q => { const s = document.createElement('span'); box.append(s); const l = document.createElementNS('http://www.w3.org/2000/svg','line'), c = document.createElementNS('http://www.w3.org/2000/svg','circle'); c.setAttribute('r',3); wires.append(l,c); return {q,s,l,c}; });
  const words = () => tags.forEach(g => { g.s.textContent = document.documentElement.lang === 'en' ? g.q[2] : g.q[1]; g.w = g.s.offsetWidth; }); words(); addEventListener('lang', words); document.fonts && document.fonts.ready.then(words);

  let W=1, H=1, tall=false, pr = Math.min(devicePixelRatio||1, 1.75);
  const size = () => { W = stage.clientWidth; H = stage.clientHeight; tall = W < H || W <= 700; R.setPixelRatio(pr); R.setSize(W,H,false); cam.aspect = W/H; words(); }; size(); new ResizeObserver(size).observe(stage);

  let yaw = 0, vy = 0, drag = null; cv.onpointerdown = e => { drag = e.clientX; cv.setPointerCapture(e.pointerId); }; cv.onpointermove = e => { if (drag !== null) { vy = (e.clientX-drag)*.008; yaw += vy; drag = e.clientX; } }; cv.onpointerup = cv.onpointercancel = () => drag = null;
  const A = new T.Vector3(), B = new T.Vector3(), V = new T.Vector3(), lerp3 = (o,a,b,c,e,q) => o.set(mix(mix(a[0],b[0],e),c[0],q), mix(mix(a[1],b[1],e),c[1],q), mix(mix(a[2],b[2],e),c[2],q));
  let last = 0, q_ = p, slow = 0, n = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05,(now-last)/1000); slow += now-last; last = now;
    if (p > .87 || top_.getBoundingClientRect().bottom < 0 || document.hidden) { n = slow = 0; q_ = p; return; }
    if (++n === 45) { if (slow/n > 34 && pr > .8) { pr = Math.max(.8, pr*.8); size(); } n = slow = 0; } // keep it smooth on slow phones
    q_ = still ? p : mix(q_, p, 1-Math.exp(-dt*9));
    const e = sm(.1,.34,q_)*(1-sm(.56,.72,q_)), eFrom = sm(.08,.34,q_), q = sm(.58,.8,q_);
    if (drag === null) { yaw += vy; vy *= .94; }
    const back = Math.round(yaw/(2*Math.PI))*2*Math.PI; if (q > 0) yaw = mix(yaw, back, q*.15);
    rig.rotation.y = mix((still?0:Math.sin(now*.00035)*.32) + yaw, back, q);
    for (const m of moves) m.o.position.copy(m.home).addScaledVector(m.d, sm(m.lag*.35, .65+m.lag*.35, e)*.92);
    if (plough) plough.rotation.y = mix(-.3, .7, sm(.62,.8,q_));
    const far = tall ? mix(H<720?2.3:1.95, 2.05, eFrom) : clamp(1.7/cam.aspect, 1, 1.5);
    lerp3(cam.position, [3.5*far,1.15*far,2.9*far], [2.9*far,1.95*far,4.1*far], [4.6,1.15,2.2], eFrom, q); lerp3(A, [.1,.42,0], [.05,.72,0], [.35,.55,0], eFrom, q); cam.lookAt(A);
    const k = 1-q; cam.setViewOffset(W, H, tall ? 0 : -W*.19*k, tall ? H*(H<720?.27:.2)*k : H*mix(.05,0,eFrom)*k, W, H); cam.updateProjectionMatrix();
    fu.t.value = still ? .5 : now*.001; fu.glow.value = 1-q; snowM.opacity = .5+q*.5;
    if (!still) { for (let i=0;i<N;i++) { pos[i*3+1] -= sp[i]*dt; pos[i*3] += dt*.08; if (pos[i*3+1] < 0) { pos[i*3+1] = 5; pos[i*3] = (Math.random()-.5)*11; } } pg.attributes.position.needsUpdate = true; }
    R.clear(); rig.scale.y = -1; R.render(S,cam); R.clearDepth(); rig.scale.y = 1; R.render(F,cam); R.render(S,cam);
    const vis = e*(1-sm(.52,.58,q_)); wires.style.opacity = vis;
    tags.forEach((g,i) => { const on = vis > .5 && !(tall && i > 4); g.s.style.opacity = on ? (vis-.5)*2 : 0; g.l.style.opacity = g.c.style.opacity = on ? 1 : 0; if (!on) return;
      const [o,c] = center[g.q[0]]; V.copy(c); o.localToWorld(V); V.project(cam); const x = (V.x+1)/2*W, y = (1-V.y)/2*H, f = tall ? .55 : 1; const tx = clamp(x+g.q[3]*f, g.w/2+8, W-g.w/2-8), ty = clamp(y+g.q[4]*f, 76, H-30);
      g.s.style.transform = `translate(${tx-g.w/2}px,${ty-14}px)`; g.l.setAttribute('x1',x); g.l.setAttribute('y1',y); g.l.setAttribute('x2',tx); g.l.setAttribute('y2',ty); g.c.setAttribute('cx',x); g.c.setAttribute('cy',y); });
    if (!ready) { ready = true; $('#load').style.opacity = 0; window.heroReady = true; }
  }
  requestAnimationFrame(now => { last = now; frame(now); });
}
if (fail) { $('#load').hidden = true; scroll(); }
else start().catch(e => { console.warn(e); fail = true; $('#load').hidden = true; scroll(); });
}
