const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);
const nb = $('.nb'), nav = $('#nav');
nb.addEventListener('click', () => nb.setAttribute('aria-expanded', nav.classList.toggle('open')));
nav.addEventListener('click', () => { nav.classList.remove('open'); nb.setAttribute('aria-expanded', 'false'); });
const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && x.target.classList.add('in')), { threshold: .08 });
document.querySelectorAll('.rv').forEach(n => io.observe(n));
if (!reduce && matchMedia('(hover:hover)').matches) document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('pointermove', v => { const b = c.getBoundingClientRect(), x = (v.clientX - b.left) / b.width - .5, y = (v.clientY - b.top) / b.height - .5;
    c.style.setProperty('--ry', x * 8 + 'deg'); c.style.setProperty('--rx', -y * 8 + 'deg'); c.style.setProperty('--gx', (x + .5) * 100 + '%'); c.style.setProperty('--gy', (y + .5) * 100 + '%'); });
  c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
});
// About: 3D technology constellation. Static chips remain when reduced motion, data-saver, weak phone or no WebGL.
const box = $('.net'), cv = $('#net');
let gl = false; try { gl = !!(cv.getContext('webgl2') || cv.getContext('webgl')); } catch (_) {}
const weak = reduce || navigator.connection?.saveData || (innerWidth < 700 && (navigator.hardwareConcurrency || 4) < 6);
if (gl && !weak) new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); import('three').then(init).catch(() => {}); } }).observe(box);
function init(T) {
  const r = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'low-power' });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const s = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 50); cam.position.z = 8.5;
  s.add(new T.AmbientLight(0xffffff, .8)); const k = new T.PointLight(0x8b7bff, 80, 20); k.position.set(3, 3, 5); s.add(k);
  const g = new T.Group(); s.add(g);
  const core = new T.Mesh(new T.IcosahedronGeometry(.7, 2), new T.MeshStandardMaterial({ color: 0x4f8cff, emissive: 0x3a2fb0, emissiveIntensity: .8, roughness: .3, flatShading: true })); g.add(core);
  const label = (t, hot) => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d');
    x.fillStyle = hot ? 'rgba(79,227,240,.9)' : 'rgba(20,24,60,.92)'; x.beginPath(); x.roundRect(4, 4, 248, 88, 44); x.fill(); x.strokeStyle = 'rgba(139,123,255,.9)'; x.lineWidth = 4; x.stroke();
    x.fillStyle = hot ? '#060914' : '#eaf0ff'; x.font = '700 40px sans-serif'; x.textAlign = 'center'; x.fillText(t, 128, 62); return new T.CanvasTexture(c); };
  const names = ['Java', 'Python', 'React', 'AI', 'Databases', 'APIs', 'Cloud'], nodes = [];
  names.forEach((n, i) => {
    const y = 1 - (i / (names.length - 1)) * 2, rad = Math.sqrt(1 - y * y), a = i * 2.4, p = new T.Vector3(Math.cos(a) * rad, y, Math.sin(a) * rad).multiplyScalar(2.7);
    const sp = new T.Sprite(new T.SpriteMaterial({ map: label(n, false), transparent: true })); sp.scale.set(1.5, .56, 1); sp.position.copy(p); sp.userData = { n, base: label(n, false), hot: label(n, true) };
    const ln = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), p]), new T.LineBasicMaterial({ color: 0x4fe3f0, transparent: true, opacity: .3 })); sp.userData.ln = ln; g.add(ln, sp); nodes.push(sp);
  });
  const rc = new T.Raycaster(), m = new T.Vector2(2, 2); let mx = 0, hov = null, vis = true; const clock = new T.Clock();
  cv.addEventListener('pointermove', v => { const b = cv.getBoundingClientRect(); m.set((v.clientX - b.left) / b.width * 2 - 1, -((v.clientY - b.top) / b.height) * 2 + 1); mx = m.x; });
  cv.addEventListener('pointerleave', () => { m.set(2, 2); mx = 0; });
  new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(box);
  const size = () => { const w = box.clientWidth, h = box.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(box); size(); box.classList.add('live');
  (function loop() {
    requestAnimationFrame(loop); if (!vis || document.hidden) return;
    const t = clock.getElapsedTime(); g.rotation.y = t * .18 + mx * .5; g.rotation.x = Math.sin(t * .3) * .12; core.rotation.y = t * .4;
    rc.setFromCamera(m, cam); const h = rc.intersectObjects(nodes)[0]?.object || null;
    if (h !== hov) { if (hov) { hov.material.map = hov.userData.base; hov.scale.set(1.5, .56, 1); hov.userData.ln.material.opacity = .3; } if (h) { h.material.map = h.userData.hot; h.scale.set(1.8, .67, 1); h.userData.ln.material.opacity = 1; } hov = h; }
    r.render(s, cam);
  })();
}
