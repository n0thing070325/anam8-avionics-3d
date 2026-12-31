// 지상국 3D 화면: 기판, 케이스, 안테나 손잡이, 통신 규칙
{
  const G = window.GROUND, C = G.box, $ = i => document.getElementById(i), T = 1.6, W = window.SHOP || {};
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const K = Kit($('gl'), T), { cam, orbit, mat, mesh, box, cyl, pins, wire, still, GOLD, TIN, BLACK } = K, rad = Math.PI / 180;
  Object.assign(K.sun.shadow.camera, { left: -230, right: 230, top: 230, bottom: -230, far: 700 }); K.sun.position.set(-130, 270, 160); orbit.maxDistance = 2400;
  const root = new THREE.Group(); K.scene.add(root);
  const group = id => { const g = new THREE.Group(); g.userData.id = id; root.add(g); return g; };
  const FLOOR = -T - C.stand, TOP = FLOOR + C.inZ, X = C.inX / 2, Y = C.inY / 2, w = C.wall;

  // ---------- 기판과 부품 ----------
  const pcb = new THREE.Group(); root.add(pcb); const bd = K.boardMesh(window.BOARDS.ground, false); bd.userData.id = 'b:board'; pcb.add(bd);
  const partG = {};
  for (const p of G.parts) {
    const g = new THREE.Group(); g.position.set(p.x, 0, -p.y); g.userData.id = 'p:' + p.ref; partG[p.ref] = g; pcb.add(g);
    if (p.chip !== undefined) { const lay = p.w > p.d; box(g, lay ? p.w * .6 : p.w, p.h, lay ? p.d : p.d * .6, 0, 0, 0, [p.chip, 0, .6]); box(g, p.w, p.h * .85, p.d, 0, 0, 0, TIN); }
    if (p.ref === 'C3') { box(g, 5.3, 1, 5.3, 0, 0, 0, BLACK); cyl(g, 2.5, 4.4, 0, 1, 0, TIN); }
    if (p.ref === 'U2') { box(g, 14, .8, 20, 0, 0, 0, [0x163d2a, 0, .7]); box(g, 10, 2.2, 12.5, 0, .8, 2.4, TIN); box(g, 6, 2.2, 3.6, 2, .8, -5.6, TIN); cyl(g, 1.3, 1.2, -3, .8, -6.6, GOLD); }
    if (p.ref === 'U3') {
      for (const x of [-12.7, 12.7]) { box(g, 2.5, 8.5, 55.9, x, 0, 0, BLACK); box(g, 2.5, 2.5, 55.9, x, 8.5, 0, BLACK); pins(g, [...Array(22)].map((_, i) => [x, -26.67 + 2.54 * i]), .6, 15.5, -2.8, GOLD); }
      box(g, 28, 1.6, 57, 0, 11, 0, [0x1a1a1d, 0, .6]); box(g, 18, .8, 25.5, 0, 12.6, 22.1, [0x26262a, 0, .6]); box(g, 15.8, 2.4, 17.6, 0, 13.4, 19, TIN);
      for (const x of [-6.2, 6.2]) box(g, 9, 3.2, 7.4, x, 12.6, -25.6, TIN); for (const x of [-4, 4]) box(g, 3, 1.8, 3, x, 12.6, -14, [0xd9d9d2, 0, .6]); box(g, 5, 1, 5, 0, 12.6, -5, BLACK);
    }
  }
  // 선: IPEX -> 케이스 벽 SMA
  const sma = group('k:pigtail'), tube = (r, len, x, y, z, m, g, n = 24) => { const o = mesh(new THREE.CylinderGeometry(r, r, len, n), mat(...m), x, z, -(y + len / 2), g); o.rotation.x = Math.PI / 2; return o; };
  wire([[9.8, 2.4, -4.6], [8, 6, -2], [2, 10, 4], [4, 13, 14], [16, 14, 12], [19, 13, -8], [14, 12, -30], [C.sma.x, C.sma.z, -44]], .6, 0x26262a, sma); cyl(sma, 1.6, 1.4, 9.8, 1.7, 4.6, GOLD);
  tube(2.2, 5, C.sma.x, 43.5, C.sma.z, GOLD, sma); tube(4.6, 2, C.sma.x, Y - 2.2, C.sma.z, GOLD, sma, 6); tube(3.1, 11, C.sma.x, Y - .5, C.sma.z, GOLD, sma); tube(4.6, 1.8, C.sma.x, Y + w, C.sma.z, GOLD, sma, 6);
  const usb = group('k:usbc'), ux = G.parts[0].x + 6.2, uy = C.usb.z; box(usb, 8.3, 2.4, 6.6, ux, uy - 1.2, -32, TIN); box(usb, 11.4, 6.4, 24, ux, uy - 3.2, -46.8, [0x2a2a2d, 0, .6]);
  const usbNear = new THREE.Group(), usbRig = new THREE.Group(); usb.add(usbNear, usbRig);
  wire([[ux, uy, 57], [ux, uy, 72], [ux + 1, uy - 5, 92], [ux + 4, uy - 16, 116], [ux + 6, uy - 22, 140]], 2, 0x2a2a2d, usbNear);

  // ---------- 케이스 (그린 모양이 그대로 STL이 된다) ----------
  const cs = { body: group('c:body'), lid: group('c:lid'), plate: group('c:plate'), grip: group('c:grip') }, skins = {};
  const skin = (id, col) => skins[id] = new THREE.MeshStandardMaterial({ color: new THREE.Color(col).convertSRGBToLinear(), roughness: .6, transparent: true });
  skin('body', 0xe3dfd2); skin('lid', 0xf1eee4); skin('plate', 0x8b0029); skin('grip', 0x35363a);
  const poly = (pts, holes = []) => { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p))); for (const h of holes) { const q = new THREE.Path(); h.length === 3 ? q.absarc(h[0], h[1], h[2] / 2, 0, Math.PI * 2, true) : h.forEach((p, i) => i ? q.lineTo(...p) : q.moveTo(...p)); if (h.length !== 3) q.closePath(); s.holes.push(q); } return s; };
  const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const round = (x, y, r) => [[x - r, -y], [x, r - y], [x, y - r], [x - r, y], [r - x, y], [-x, y - r], [-x, r - y], [r - x, -y]].flatMap((p, i, a) => { if (i % 2) return [p]; const q = a[i + 1], cx = i === 0 || i === 2 ? x - r : r - x, cy = i === 2 || i === 4 ? y - r : r - y, a0 = [-90, 0, 90, 180][i / 2]; return [...Array(6)].map((_, k) => [cx + r * Math.cos((a0 + k * 18) * rad), cy + r * Math.sin((a0 + k * 18) * rad)]); });
  const flat = (id, s, z, h) => { const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 16 }); g.rotateX(-Math.PI / 2); return mesh(g, skins[id], 0, z, 0, cs[id]); };
  const wallY = (id, s, y0) => { const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, curveSegments: 20 }); return mesh(g, skins[id], 0, 0, -y0 - w, cs[id]); }; // s: (x, 높이)
  const px = X + w - C.post / 2, py = Y + w - C.post / 2, posts = [[px, py], [-px, py], [px, -py], [-px, -py]], holes = window.BOARDS.ground.drills.filter(d => d[2] > 1.9);
  flat('body', poly(round(X + w, Y + w, 3), C.foot.map(f => [...f, 3.4])), FLOOR - w, w);
  { const q = X + w - C.post; wallY('body', poly(rect(-q, FLOOR, q, TOP), [[C.sma.x, C.sma.z, C.sma.d]]), Y); const u = C.usb; wallY('body', poly(rect(-q, FLOOR, q, TOP), [rect(u.x - u.w / 2, u.z - u.h / 2, u.x + u.w / 2, u.z + u.h / 2)]), -Y - w);
    const l = Y + w - C.post; for (const s of [-1, 1]) flat('body', poly(rect(Math.min(s * X, s * (X + w)), -l, Math.max(s * X, s * (X + w)), l)), FLOOR, C.inZ);
    for (const [x, y] of posts) { const h = C.post / 2, sx = Math.sign(x), sy = Math.sign(y), r = 3, c = [x + sx * (h - r), y + sy * (h - r)], arc = [...Array(7)].map((_, k) => [c[0] + sx * r * Math.sin(k * 15 * rad), c[1] + sy * r * Math.cos(k * 15 * rad)]), p = [[x - sx * h, y - sy * h], [x - sx * h, y + sy * h], ...arc, [x + sx * h, y - sy * h]]; if (sx * sy > 0) p.reverse(); flat('body', poly(p, [[x, y, 2.5]]), FLOOR, C.inZ); }
    for (const h of holes) flat('body', poly([...Array(24)].map((_, k) => [h[0] + 2.6 * Math.cos(k * 15 * rad), h[1] + 2.6 * Math.sin(k * 15 * rad)]), [[h[0], h[1], 1.6]]), FLOOR, C.stand); }
  flat('lid', poly(round(X + w, Y + w, 3), [...posts.map(p => [...p, 3.4]), ...C.led.map(l => [...l, C.pipe])]), TOP, w);
  for (const s of [-1, 1]) flat('lid', poly(rect(Math.min(s * (X - .3), s * (X - 1.8)), -40, Math.max(s * (X - .3), s * (X - 1.8)), 40)), TOP - 2, 2);
  const extra = group('c:lid'); for (const p of posts) { cyl(extra, 2.75, 1.8, p[0], TOP + w, p[1], [0x9b9da0, .5, .4], 20); } const glowM = C.led.map(() => new THREE.MeshStandardMaterial({ color: 0xffd9d4, emissive: 0xff2a1a, emissiveIntensity: .8, transparent: true, opacity: .9 })); C.led.forEach((l, i) => mesh(new THREE.CylinderGeometry(1.5, 1.5, TOP + w + .8 - 1.4, 16), glowM[i], l[0], (TOP + w + .8 + 1.4) / 2, -l[1], extra));
  { const c = document.createElement('canvas'); c.width = 512; c.height = 160; const t = c.getContext('2d'); t.fillStyle = '#2b2b2b'; t.textAlign = 'center'; t.font = '600 60px "IBM Plex Sans KR",sans-serif'; t.fillText('RX', 116, 60); t.fillText('TX', 396, 60); const m = new THREE.Mesh(new THREE.PlaneGeometry(18.8, 5.9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true })); m.rotation.x = -Math.PI / 2; m.position.set(11.3, TOP + w + .06, 36.2); extra.add(m); }
  const screws = group('k:m2'); for (const h of holes) cyl(screws, 1.9, 1.3, h[0], 0, h[1], [0xb4b6b8, .5, .35], 16);

  // ---------- 안테나와 손잡이 ----------
  const PY = 100, PB = FLOOR - w; // 안테나 중심, 손잡이 판 윗면
  flat('plate', poly([[-50, -60], [50, -60], [50, 150], [-50, 150]], [[0, PY, 30], ...C.foot.map(f => [...f, 3.4]), ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [a * 18.5, PY + b * 18.5, 5.5])]), PB - 5, 5);
  { const s = poly([...Array(28)].map((_, k) => [16 * Math.cos(k * Math.PI / 14), 14 * Math.sin(k * Math.PI / 14)])), g = new THREE.ExtrudeGeometry(s, { depth: 115, bevelEnabled: false }); mesh(g, skins.grip, 0, PB - 9, 52, cs.grip); for (const x of [-20, 20]) { const b = new THREE.BoxGeometry(6, 5, 30); mesh(b, skins.grip, x * .5, PB - 7.5, 45, cs.grip); } }
  const patch = group('k:patch'); { const yb = PB - 5 - 8, z0 = -(PY - 45), len = 380, rod = (L, z) => { const c = new THREE.CylinderGeometry(4, 4, L, 16); c.rotateZ(Math.PI / 2); mesh(c, mat(0xb9bcc0, .5, .4), 0, yb - 11, z, patch); for (const s of [-1, 1]) { const e = new THREE.CylinderGeometry(4.6, 4.6, 6, 16); e.rotateZ(Math.PI / 2); mesh(e, mat(0x1c1c1e, 0, .7), s * L / 2, yb - 11, z, patch); } };
    mesh(new THREE.BoxGeometry(16, 16, len), mat(0xa9adb2, .5, .45), 0, yb, z0 - len / 2 + 10, patch); [165, 150, 142, 138, 134].forEach((L, k) => rod(L, z0 - [10, 95, 170, 260, 355][k])); cyl(patch, 8, 13, 0, PB - 6, PY, [0xc6c8ca, .5, .35], 24); }
  const coax = group('k:coax'); tube(4, 14, C.sma.x, Y + w + 3, C.sma.z, GOLD, coax, 6); cyl(coax, 9, 20, 0, PB + 1, PY, [0xc6c8ca, .5, .35], 24);
  wire([[C.sma.x, C.sma.z, -(Y + w + 16)], [C.sma.x + 1, C.sma.z + 1, -(Y + w + 26)], [30, 20, -100], [20, 30, -128], [4, PB + 34, -118], [0, PB + 28, -PY - 2], [0, PB + 20, -PY]], 1.25, 0x8a5a34, coax);
  wire([[ux, uy, 57], [ux, uy - 1, 72], [ux + 6, uy - 14, 92], [ux + 8, PB + 2, 120], [ux + 5, PB + 4, 160], [30, PB + 10, 200], [70, PB + 22, 232]], 2, 0x2a2a2d, usbRig);

  // ---------- 보기 ----------
  let mode = 'bare', sel = null, tab = 'start', glow = null, spotRing = null; const on = { parts: true, cable: true, label: true };
  function setMode(m, stay) {
    mode = m; for (const k of ['bare', 'see', 'out', 'rig']) $('m-' + k).setAttribute('aria-pressed', k === m);
    const inCase = m !== 'bare', rig = m === 'rig'; cs.body.visible = cs.lid.visible = extra.visible = inCase; cs.plate.visible = cs.grip.visible = patch.visible = coax.visible = rig; usbRig.visible = rig; usbNear.visible = !rig;
    for (const id of ['body', 'lid']) { skins[id].opacity = m === 'see' ? .2 : 1; skins[id].depthWrite = m !== 'see'; cs[id].traverse(o => { if (o.isMesh) o.castShadow = m !== 'see'; }); } glowM.forEach(g => { g.opacity = m === 'see' ? .6 : 1; });
    root.rotation.x = rig ? Math.PI / 2 : 0; root.updateMatrixWorld(true); vis(); makeTags(); if (!stay) look(); sub();
  }
  const vis = () => { for (const g of Object.values(partG)) g.visible = on.parts; sma.visible = usb.visible = on.cable; coax.visible = on.cable && mode === 'rig'; K.wake(); };
  const sub = () => { $('sub').textContent = { bare: '주문한 거버로 그린 실제 기판입니다. 부품이나 구멍을 눌러 보세요.', see: '케이스를 투명하게 본 모습입니다. 치수는 제안입니다.', out: `케이스 바깥 모습입니다. ${C.outX} × ${C.outY} × ${C.outZ} mm 제안입니다.`, rig: '안테나와 함께 손에 드는 모습입니다. 치수는 제안입니다.' }[mode]; };
  const ease = { on: 0 };
  function fly(p, t) { if (still) { cam.position.copy(p); orbit.target.copy(t); orbit.update(); K.wake(); return; } Object.assign(ease, { on: 1, t: 0, p0: cam.position.clone(), t0: orbit.target.clone(), p1: p, t1: t }); }
  $('gl').addEventListener('pointerdown', () => { ease.on = 0; });
  function look(name = 'iso', target) {
    root.updateMatrixWorld(true); const b = new THREE.Box3(); if (target) b.expandByObject(target); else { for (const g of root.children) if (g.visible && g !== usb) b.expandByObject(g); if (mode !== 'rig') b.expandByPoint(new THREE.Vector3(0, 0, 62)); }
    const c = b.getCenter(new THREE.Vector3()), rig = mode === 'rig', dir = { iso: rig ? [.75, .35, 1] : [.55, .95, 1], top: rig ? [0, 0, 1] : [0, 1, .001], side: [1, .05, 0], back: rig ? [-.6, .25, -1] : [-.6, .8, -1], bottom: rig ? [0, 0, -1] : [0, -1, .001] }[name], v = new THREE.Vector3(...dir).normalize();
    const m = new THREE.Matrix4().lookAt(v, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), r = new THREE.Vector3().setFromMatrixColumn(m, 0), u = new THREE.Vector3().setFromMatrixColumn(m, 1); let hx = 0, hy = 0, hz = 0;
    for (let i = 0; i < 8; i++) { const q = new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).sub(c); hx = Math.max(hx, Math.abs(q.dot(r))); hy = Math.max(hy, Math.abs(q.dot(u))); hz = Math.max(hz, q.dot(v)); }
    const H = $('view').clientHeight, t = Math.tan(cam.fov * rad / 2), pad = target ? 2.6 : 1.12; fly(c.clone().addScaledVector(v, Math.max(hy * pad / t * H / (H - 190), hx * pad / t / cam.aspect) + hz), c);
  }

  // ---------- 이름표 ----------
  let tags = []; const lab = $('labels');
  const spotXY = { m2: () => holes.map(h => [h[0], h[1]]), rowa: () => [[-27.58, 0]], rowb: () => [[-25.04, 0]], rowc: () => [[-2.18, 0]], gvia: () => window.BOARDS.ground.drills.filter(d => d[2] < .7).map(d => [d[0], d[1]]) };
  function makeTags() {
    const P = r => G.parts.find(p => p.ref === r), t = [], add = (text, id, at) => t.push({ text, id, at: new THREE.Vector3(...at) });
    if (on.label) {
      if (mode === 'bare') { for (const p of G.parts) if (p.tag && on.parts) add(p.tag, 'p:' + p.ref, [p.x, p.ref === 'U3' ? 17 : p.h, -p.y]); }
      if (mode === 'see') { add('ESP32 보드', 'p:U3', [P('U3').x, 16, -10]); add('LoRa 모듈', 'p:U2', [P('U2').x, 3, -11]); }
      if (mode === 'see' || mode === 'out') { add('표시등 구멍', 'p:LED1', [11, TOP + w, 42]); add('뚜껑', 'c:lid', [20, TOP + w, 10]); add('몸통', 'c:body', [X + w, 0, 20]); }
      if (mode === 'rig') { add('지향 안테나', 'k:patch', [70, PB - 24, -225]); add('N–SMA 선 50 cm', 'k:coax', [22, 28, -122]); add('케이스', 'c:body', [X, TOP, 0]); add('손잡이', 'c:grip', [14, PB - 9, 130]); add('손잡이 판', 'c:plate', [-48, PB, 40]); if (on.cable) add('노트북까지 USB 3 m', 'k:usbc', [70, PB + 22, 232]); }
      else if (on.cable) { add('SMA 단자', 'k:pigtail', [C.sma.x, C.sma.z, -Y - 8]); add('USB 선', 'k:usbc', [ux + 3, uy - 12, 104]); }
    }
    tags = t; lab.innerHTML = '<svg aria-hidden="true"></svg>'; for (const q of t) { q.el = document.createElement('b'); q.el.textContent = q.text; q.el.onclick = () => go(q.id); lab.append(q.el); q.ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); lab.firstChild.append(q.ln); } K.wake();
  }
  const V = new THREE.Vector3();
  function putTags() {
    const Wd = lab.clientWidth, H = lab.clientHeight, done = [];
    for (const t of tags) { V.copy(t.at).applyMatrix4(root.matrixWorld).project(cam); t.x = (V.x + 1) / 2 * Wd; t.y = (1 - V.y) / 2 * H; t.w ||= t.el.offsetWidth; }
    for (const t of [...tags].sort((a, b) => a.y - b.y)) { const right = t.x > Wd / 2, x = Math.max(4, Math.min(right ? t.x + 26 : t.x - t.w - 26, Wd - t.w - 4)); let y = Math.max(96, Math.min(t.y - 30, H - 130)); for (let k = 0; k < 12; k++) { const c = done.find(q => x < q.x + q.w + 4 && q.x < x + t.w + 4 && y < q.y + 27 && q.y < y + 27); if (!c) break; y = c.y + 28; } done.push({ x, y, w: t.w }); t.el.style.transform = `translate(${x}px,${y}px)`; const s = (k, v) => t.ln.setAttribute(k, v); s('x1', t.x); s('y1', t.y); s('x2', right ? x : x + t.w); s('y2', y + 13); }
  }

  // ---------- 오른쪽 판 ----------
  const SOLDER = { jlc: 'JLCPCB에서 납땜돼 옴', hand: '사서 직접 납땜', plug: '사서 꽂거나 끼움', bolt: '사서 나사로 조립' };
  const out = (u, t, m) => u ? `<a class="act${m ? ' main' : ''}" href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : '';
  const ol = a => `<ol>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`, dl = a => `<dl>${a.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
  const card = (k, title = 1) => { const p = G.shop[k]; return `<section class="card">${title ? `<h3>${esc(p.name)}</h3>` : ''}<p>${esc(p.what)}</p><p><span class="tag ${p.solder}">${SOLDER[p.solder]}</span></p><p>${out(p.url, p.solder === 'jlc' ? '직접 구매하기' : '구매하기', 1)}${out(p.doc, '데이터시트')}</p>${p.nodoc ? `<p><small>데이터시트: ${esc(p.nodoc)}</small></p>` : ''}<dl><dt>파는 곳</dt><dd>${esc(p.where)}${p.alt ? `, <a href="${esc(p.alt[1])}" target="_blank" rel="noopener">${esc(p.alt[0])}</a>` : ''}</dd><dt>가격</dt><dd>${esc(p.price)}</dd><dt>재고</dt><dd>${esc(p.stock)}</dd><dt>필요</dt><dd>${esc(p.qty)}</dd><dt>쓰는 곳</dt><dd>${esc(p.use)}</dd><dt>${p.ok ? '규격 확인' : '더 확인할 것'}</dt><dd>${esc(p.check)}</dd></dl>${p.how ? `<h3>쓰는 방법</h3>${ol(p.how)}` : ''}</section>`; };
  const cards = L => L.map(k => card(k)).join(''), row = (id, a, b, tag = '') => `<button class="row" data-id="${id}"><strong>${esc(a)}</strong>${tag}<small>${esc(b)}</small></button>`, back = '<button class="act" data-back="1">뒤로</button>';
  const text = (a, b, c = '') => `<div class="row" style="cursor:default"><strong>${esc(a)}</strong>${c}<small>${esc(b)}</small></div>`;
  function draw() { // 케이스 치수 그림
    const s = 2.6, ox = 44, oy = 26, W1 = C.outX * s, H1 = C.outY * s, q = (x, y) => [ox + (x + C.outX / 2) * s, oy + (C.outY / 2 - y) * s], z0 = oy + H1 + 54, ez = z => z0 + (C.outZ - (z - FLOOR + w)) * s, r = (x, y, a, b, k = '') => `<rect x="${x}" y="${y}" width="${a}" height="${b}" ${k}/>`, c = (x, y, d, k = '') => { const p = q(x, y); return `<circle cx="${p[0]}" cy="${p[1]}" r="${d * s / 2}" ${k}/>`; }, t = (x, y, m, k = '') => `<text x="${x}" y="${y}" ${k}>${m}</text>`;
    const b = q(-29.4, 43.8), v = q(-28.9, 28.4), sm = q(C.sma.x, Y), L1 = q(...C.led[0]), L2 = q(...C.led[1]);
    return `<svg class="draw" viewBox="0 0 330 ${Math.round(z0 + C.outZ * s + 40)}" role="img" aria-label="케이스 치수 그림: 위에서 본 모습과 USB 쪽에서 본 모습"><g>${r(ox, oy, W1, H1, 'rx="8"')}${r(ox + w * s, oy + w * s, C.inX * s, C.inY * s, 'class="thin"')}${r(b[0], b[1], 58.85 * s, 87.6 * s, 'class="pcb"')}${r(v[0], v[1], 28 * s, 57 * s, 'class="thin"')}${posts.map(p => c(...p, 3.4)).join('')}${holes.map(h => c(h[0], h[1], 2.03)).join('')}${c(...C.led[0], 3.2)}${c(...C.led[1], 3.2)}${r(sm[0] - 3.25 * s, oy, 6.5 * s, w * s, 'class="cut"')}${r(ox + (C.usb.x - C.usb.w / 2 + C.outX / 2) * s, oy + H1 - w * s, C.usb.w * s, w * s, 'class="cut"')}
      ${r(ox, z0, W1, C.outZ * s)}${r(ox + (C.usb.x - C.usb.w / 2 + C.outX / 2) * s, ez(C.usb.z + C.usb.h / 2), C.usb.w * s, C.usb.h * s, 'class="cut"')}<line x1="${ox}" x2="${ox + W1}" y1="${ez(TOP)}" y2="${ez(TOP)}"/></g>
      ${t(ox + W1 / 2, 16, `${C.outX} mm`, 'text-anchor="middle"')}${t(ox - 8, oy + H1 / 2, `${C.outY} mm`, `text-anchor="middle" transform="rotate(-90 ${ox - 8} ${oy + H1 / 2})"`)}${t(ox + W1 + 8, oy + 12, 'SMA 6.5')}${t(ox + W1 + 8, L1[1] + 5, '빛 구멍 3.2')}${t(ox + W1 + 8, oy + H1 / 2, '기판')}${t(ox + W1 + 8, oy + H1 / 2 + 17, '58.9 × 87.6')}${t(ox + W1 / 2, oy + H1 + 22, `USB 구멍 ${C.usb.w} × ${C.usb.h}`, 'text-anchor="middle"')}${t(ox - 8, z0 + C.outZ * s / 2, `${C.outZ} mm`, `text-anchor="middle" transform="rotate(-90 ${ox - 8} ${z0 + C.outZ * s / 2})"`)}${t(ox + W1 / 2, z0 + C.outZ * s + 22, 'USB 쪽에서 본 모습', 'text-anchor="middle"')}</svg>`;
  }
  const calc = { km: 1, a: 0, c: 1 };
  const calcText = () => { const r = G.budget(calc.km, calc.a, calc.c), m = Math.round(r.margin), c = G.cables[calc.c][1]; return `받는 세기 약 <strong>${Math.round(r.rx)} dBm</strong>, 여유 약 <strong>${m} dB</strong>입니다. ${m >= 20 ? '계산으로는 넉넉합니다.' : m >= 10 ? '목표(10 dB)를 겨우 넘습니다.' : '목표 10 dB보다 모자랍니다.'} 이 선 때문에 닿는 거리는 약 ${Math.round((1 - 10 ** (-c / 20)) * 100)}% 줄어듭니다.`; };
  const VIEW = {
    start: () => `<h2>기판이 도착했습니다. 이 순서로 하세요</h2><p>각 단계의 조건을 통과해야 다음으로 갑니다.</p>
      <ol class="steps">${G.steps.map(([a, b, c]) => `<li><strong>${esc(a)}</strong><p>${esc(b)}</p>${c ? `<small>통과 기준: ${esc(c)}</small>` : ''}</li>`).join('')}</ol>
      <p class="note">안테나 없이 전원을 넣지 마세요. 송신한 전파가 되돌아와 LoRa 모듈이 고장 날 수 있습니다.</p>
      <h3>가져갈 것</h3><p>누르면 구매처가 나옵니다.</p>${['esp', 'socket', 'pigtail', 'whip', 'usbc'].map(k => row('k:' + k, G.shop[k].name, G.shop[k].qty)).join('')}<p class="dim">인두, 납, 멀티미터, 노트북도 필요합니다. 큰 지향 안테나는 첫날에는 없어도 됩니다.</p>
      <h3>radio_begin 숫자 뜻</h3>${G.errs.map(([a, b, c]) => text(a, `${b}. ${c}`)).join('')}`,
    parts: () => `<h2>지상국 기판</h2><p>로켓이 보낸 전파를 받아 USB로 노트북에 넘깁니다. 3D에서 부품이나 구멍을 눌러도 됩니다.</p>${row('b:board', '기판', '58.85 × 87.6 mm, 2층')}${G.parts.map(p => row('p:' + p.ref, p.name, `${p.ref} · ${SOLDER[G.shop[p.shop[0]].solder]}`)).join('')}
      <h3>구멍</h3>${G.spots.map(s => row('s:' + s.id, s.name, s.why)).join('')}<h3>LoRa 모듈과 ESP32 연결</h3>${dl([['SCK, MOSI, MISO', 'GPIO 12, 11, 13'], ['NSS, NRST', 'GPIO 10, 9'], ['BUSY, DIO1', 'GPIO 8, 7'], ['TXEN, RXEN', 'GPIO 6, 5'], ['LED RX, TX', 'GPIO 4, 15']])}`,
    ant: () => `<h2>안테나와 선은 이렇게 삽니다</h2><p>안테나, 케이스, 손잡이를 <strong>한 덩어리로</strong> 들고, 긴 선은 USB로 합니다. 전파 선은 50 cm면 되고, 로켓을 따라 마음껏 움직일 수 있습니다.</p><p><button class="act main" data-m="rig">들고 쓰는 모습 보기</button></p>
      <h3>연결 순서</h3>${ol(['LoRa 모듈의 IPEX 단자', 'IPEX → SMA 암 선 15 cm (케이스 안)', '케이스 벽의 SMA 단자', 'SMA 수 – N 수 선 50 cm', '야기 안테나의 N 단자'])}
      ${['patch', 'pigtail', 'coax', 'usbc'].map(k => row('k:' + k, G.shop[k].name, G.shop[k].price)).join('')}<p class="note">SMA와 RP-SMA는 겉모양이 비슷하지만 서로 전기가 안 통합니다. 상품 이름에 RP나 REV가 붙은 것은 사지 마세요.</p>
      <h3>선이 길면 얼마나 약해지나</h3><p class="dim">값을 바꿔 보세요. 로켓 출력 8 dBm, 로켓 안테나 2 dBi 기준입니다.</p>
      <div class="calc"><label>거리 <output id="kmv">${calc.km} km</output><input type="range" id="km" min="0.5" max="10" step="0.5" value="${calc.km}"></label><label>안테나<select id="ca">${G.ants.map((a, i) => `<option value="${i}"${i === calc.a ? ' selected' : ''}>${esc(a[0])}</option>`).join('')}</select></label><label>안테나 선<select id="cc">${G.cables.map((a, i) => `<option value="${i}"${i === calc.c ? ' selected' : ''}>${esc(a[0])}</option>`).join('')}</select></label><p id="cr" aria-live="polite">${calcText()}</p></div>
      <p class="dim">장애물이 없는 이상적인 계산입니다. 실제로는 로켓이 도는 것, 땅, 노즈콘 때문에 10~30 dB가 더 깎일 수 있어 야외 시험으로 확인합니다. 여유는 수신 한계 −124 dBm과의 차이입니다.</p>
      <h3>로켓을 어떻게 따라가나</h3>${ol(['발사대에서 약 100 m 옆에 섭니다.', '올라가는 몇 초는 너무 빨라 따라가기 어렵습니다. 발사대 쪽 하늘 45°로 겨누고 그대로 둡니다.', '정점부터 내려오는 동안 천천히 따라갑니다. 이때가 가장 중요합니다.', '한 사람이 안테나를 들고, 다른 사람이 화면의 신호 세기를 불러 줍니다.', '착지한 뒤에도 마지막 방향을 유지해 위치를 끝까지 받습니다.'])}
      <h3>지금 산 915 MHz 안테나는 괜찮나</h3><p>로켓용 2 dBi 안테나는 "915 MHz"라고 적혀 있지만 우리 주파수 922.1 MHz와 0.8% 차이라 쓸 수 있을 것으로 봅니다. 다만 판매 화면의 보증 범위는 아니므로 야외 시험에서 확인합니다. 433 MHz나 2.4 GHz 안테나는 모양이 같아도 쓸 수 없습니다.</p>
      <h3>다른 안테나를 안 고른 이유</h3>${text('원형편파 판 안테나 (6 dB, 113,300원)', '로켓이 돌아도 신호가 덜 끊겨 성능은 더 안정적입니다. 다만 야기보다 약 10만 원 비쌉니다. 거리 시험에서 야기가 자꾸 끊기면 이것으로 바꿉니다.')}${text('3 dB 지향안테나 (55,000원)', '측정표를 보면 거의 모든 방향으로 고르게 퍼집니다. 막대 안테나와 큰 차이가 없습니다.')}`,
    case: () => `<h2>케이스 제안</h2><p>기판 거버와 부품 높이에서 계산한 치수입니다. 3D로 그린 모양을 그대로 STL로 내려받을 수 있습니다.</p><p><button class="act" data-m="see">케이스 투시</button><button class="act" data-m="out">바깥 모습</button><button class="act" data-m="rig">들고 쓰는 모습</button></p>${draw()}
      ${dl([['바깥 크기', `${C.outX} × ${C.outY} × ${C.outZ} mm`], ['안쪽 크기', `${C.inX} × ${C.inY} × ${C.inZ} mm`], ['벽, 바닥, 뚜껑', `${w} mm`], ['기판 받침', `높이 ${C.stand} mm, M2 구멍 1.6 mm`], ['뚜껑 나사', 'M3 네 개, 기둥 구멍 2.5 mm'], ['USB 구멍', `${C.usb.w} × ${C.usb.h} mm, 단자 두 개를 모두 덮음`], ['SMA 구멍', `지름 ${C.sma.d} mm, 위쪽 벽`], ['빛 구멍', `지름 ${C.pipe} mm 두 개`]])}
      <p><button class="act" data-stl="body">몸통 STL</button><button class="act" data-stl="lid">뚜껑 STL</button><button class="act" data-stl="plate">손잡이 판 STL</button><button class="act" data-stl="grip">손잡이 STL</button></p>
      <p class="note">USB 단자가 기판 끝보다 15 mm 안쪽에 있어서 플러그가 케이스 안까지 들어갑니다. 출력 전에 실제 보드 높이와 플러그 크기를 재서 확인하세요.</p>${Object.entries(G.caseParts).map(([k, c]) => row('c:' + k, c.name, c.what)).join('')}<h3>나사</h3>${['m2', 'm3'].map(k => row('k:' + k, G.shop[k].name, G.shop[k].what)).join('')}`,
    rule: () => `<h2>로켓과 지상국의 약속</h2><p>두 쪽이 <strong>같은 채널, 같은 속도, 같은 순서</strong>로 말해야 알아듣습니다. 이 약속이 통신 규칙입니다.</p>${ol(['로켓이 센서값을 41바이트 한 묶음으로 만듭니다.', '보내기 전에 5 ms 동안 채널이 조용한지 듣습니다.', '조용하면 보냅니다. 약 87 ms 걸립니다.', '지상국이 검사값을 확인하고, 깨진 묶음은 버립니다.', '신호 세기를 붙여 USB로 노트북에 보냅니다.', '노트북은 먼저 저장하고, 그다음 화면에 보여 줍니다.'])}<p class="dim">지상에서 로켓으로 명령을 보내지는 않습니다. 비행 기록은 로켓의 microSD에도 남습니다.</p>
      <h3>무선 설정 (양쪽 똑같이)</h3>${G.radio.map(([a, b, c]) => text(a, c, `<span class="val">${esc(b)}</span>`)).join('')}
      <h3>한 묶음의 내용, 모두 ${G.packet.reduce((s, p) => s + p[1], 0)}바이트</h3><div class="bytes" aria-hidden="true">${G.packet.map(p => `<i style="flex:${p[1]}"></i>`).join('')}</div>${G.packet.map(([a, n, c]) => text(a, c, `<span class="val">${n}바이트</span>`)).join('')}`,
    plan: () => `<h2>발사까지 이렇게 갑니다</h2><p>기판이 12월 31일에 도착해서 일정보다 앞서 있습니다. 발사는 2027년 2월 5일입니다.</p>${G.tests.map(([a, b, c, d]) => text(`${a} ${b}`, `${c} · 통과 기준: ${d}`)).join('')}<p class="note">2월 초 설 연휴 전에는 해외 배송이 늦어집니다. 해외에서 살 부품은 1월 초까지 주문합니다.</p>
      <h3>코드 저장소에 채울 것</h3><p>팀 저장소의 폴더별 계획입니다.</p>${G.repo.map(([a, b, c, d]) => `<section class="card"><h3>${esc(a)}</h3>${dl([['지금', b], ['채울 것', c], ['끝난 기준', d]])}</section>`).join('')}
      <h3>채우는 순서</h3>${ol(['지상국 기록과 표시등을 먼저 넣어 T2를 통과합니다.', '로켓 자세 센서와 핀을 새 에비오닉스 설계에 맞춥니다.', 'GPS, 비행 상태, SD 기록을 하나씩 넣고 시험합니다.', '실시간 화면을 만듭니다.', '발사에 쓴 프로그램에 날짜 이름표를 붙이고 더 고치지 않습니다.'])}
      <h3>지금 설계와 맞춰야 할 것</h3>${G.match.map(([a, b]) => text(a, b)).join('')}`,
    todo: () => `<h2>통신에서 정할 것 ${G.todo.length}가지</h2>${G.todo.map(([a, b]) => text(a, b)).join('')}`
  };
  function detailView(id) {
    const t = id[0], k = id.slice(2);
    if (t === 'k') return `<h2>${esc(G.shop[k].name)}</h2>${card(k, 0)}`; if (t === 'b') return `<h2>지상국 기판</h2>${card('gboard', 0)}<button class="act" data-t="parts">부품 전체 보기</button>`;
    if (t === 'p') { const p = G.parts.find(q => q.ref === k); return `<h2>${esc(p.name)}</h2><p>${esc(p.note)}</p>${dl([['기호', p.ref], ['크기', `${p.w} × ${p.d} × ${p.h} mm`]])}<h3>쓰는 부품과 구매처</h3>${cards(p.shop)}`; }
    if (t === 's') { const s = G.spots.find(q => q.id === k); return `<h2>${esc(s.name)}</h2><h3>왜 있나</h3><p>${esc(s.why)}</p><h3>어떻게 쓰나</h3>${ol(s.how)}<p class="note">${esc(s.care)}</p>${s.shop ? cards(s.shop) : ''}`; }
    const c = G.caseParts[k]; return `<h2>${esc(c.name)}</h2><p>${esc(c.what)}</p><h3>만들어 달라고 할 때</h3>${ol(c.ask)}<button class="act main" data-stl="${k}">STL 내려받기</button><button class="act" data-t="case">치수 그림 보기</button>`;
  }
  const nameOf = id => { const k = id.slice(2); return { k: () => G.shop[k]?.name, b: () => '지상국 기판', p: () => G.parts.find(p => p.ref === k)?.name, s: () => G.spots.find(s => s.id === k)?.name, c: () => G.caseParts[k]?.name }[id[0]]?.(); };
  function show(t = tab) { tab = t; for (const b of $('tabs').children) b.setAttribute('aria-selected', b.dataset.t === t); $('panel').innerHTML = sel ? back + detailView(sel) : VIEW[t](); $('panel').scrollTop = 0; window.viewer?.onchange?.(); }
  const objOf = id => ({ 'k:patch': patch, 'k:coax': coax, 'k:pigtail': sma, 'k:usbc': usb, 'k:m2': screws }[id] || (id[0] === 'c' ? cs[id.slice(2)] : id[0] === 'p' ? partG[id.slice(2)] : null));
  function mark(at) {
    for (const o of [glow, spotRing]) if (o) o.parent.remove(o); glow = spotRing = null; K.wake(); if (!sel) return;
    if (sel[0] === 's') { const k = sel.slice(2), all = spotXY[k](), row = k.startsWith('row'), L = row ? all : at ? [at] : all; spotRing = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: 0xe0004d }); for (const [x, y] of L) { if (row) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.5, .6, 56)), new THREE.LineBasicMaterial({ color: 0xe0004d })); e.position.set(x, .3, .1); spotRing.add(e); } else { const r = new THREE.Mesh(new THREE.TorusGeometry(k === 'm2' ? 2.2 : 1, .25, 8, 32), m); r.rotation.x = Math.PI / 2; r.position.set(x, .3, -y); spotRing.add(r); } } root.add(spotRing); return; }
    const o = objOf(sel); if (o?.visible) { glow = new THREE.BoxHelper(o, 0xe0004d); K.scene.add(glow); }
  }
  function go(id, at) {
    if (!nameOf(id)) return false; sel = id; const need = id[0] === 'c' ? (/plate|grip/.test(id) ? 'rig' : mode === 'bare' ? 'see' : mode) : /patch|coax/.test(id) ? 'rig' : 'psb'.includes(id[0]) ? (id === 'p:U2' || id === 'p:U3' ? (mode === 'see' ? 'see' : 'bare') : 'bare') : id === 'k:m2' ? 'bare' : mode; if (need !== mode) setMode(need); mark(at); show(); return true;
  }
  function detail(id) { const k = id.slice(2), t = id[0]; if (t === 'k') return G.shop[k]; if (t === 'b') return G.shop.gboard; if (t === 'p') { const p = G.parts.find(q => q.ref === k); return p && { ...p, shop: p.shop.map(s => G.shop[s]) }; } if (t === 's') return G.spots.find(s => s.id === k); return G.caseParts[k]; }
  $('tabs').onclick = e => { const t = e.target.dataset.t; if (!t) return; sel = null; mark(); show(t); if (t === 'case' && mode === 'bare') setMode('see'); if (t === 'ant' && mode !== 'rig') setMode('rig'); if (t === 'parts' && mode !== 'bare') setMode('bare'); };
  $('panel').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.id) go(d.id); else if (d.back) { sel = null; mark(); show(); } else if (d.m) setMode(d.m); else if (d.t) { sel = null; mark(); show(d.t); } else if (d.stl) save(d.stl); };
  $('panel').oninput = e => { const v = +e.target.value; if (e.target.id === 'km') { calc.km = v; $('kmv').textContent = v + ' km'; } else if (e.target.id === 'ca') calc.a = v; else if (e.target.id === 'cc') calc.c = v; else return; $('cr').innerHTML = calcText(); };
  for (const m of ['bare', 'see', 'out', 'rig']) $('m-' + m).onclick = () => { sel = null; mark(); setMode(m); show(m === 'bare' ? tab : m === 'rig' ? 'ant' : 'case'); };
  for (const v of ['iso', 'top', 'side', 'back', 'bottom']) $('v-' + v).onclick = () => look(v);
  const tog = (id, k) => $(id).onclick = e => { on[k] = !on[k]; e.currentTarget.setAttribute('aria-pressed', on[k]); vis(); makeTags(); }; tog('t-parts', 'parts'); tog('t-cable', 'cable'); tog('t-label', 'label');

  // ---------- STL ----------
  function stl(id) { // 그린 모양을 바닥이 아래인 mm 단위 STL로
    const tri = [], v = [0, 1, 2].map(() => new THREE.Vector3()); cs[id].traverse(m => { if (!m.isMesh) return; m.updateMatrix(); const a = m.geometry.attributes.position, ix = m.geometry.index; for (let i = 0; i < (ix ? ix.count : a.count); i += 3) { v.forEach((p, k) => p.fromBufferAttribute(a, ix ? ix.getX(i + k) : i + k).applyMatrix4(m.matrix)); tri.push(v.map(p => [p.x, -p.z, p.y])); } });
    const buf = new ArrayBuffer(84 + tri.length * 50), d = new DataView(buf); d.setUint32(80, tri.length, true); let o = 84; for (const t of tri) { const [a, b, c] = t, u = b.map((x, i) => x - a[i]), q = c.map((x, i) => x - a[i]), n = [u[1] * q[2] - u[2] * q[1], u[2] * q[0] - u[0] * q[2], u[0] * q[1] - u[1] * q[0]], l = Math.hypot(...n) || 1; for (const x of [...n.map(x => x / l), ...a, ...b, ...c]) { d.setFloat32(o, x, true); o += 4; } o += 2; } return buf;
  }
  function save(id) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([stl(id)], { type: 'model/stl' })); a.download = `anam8-ground-${id}.stl`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); }

  // ---------- 누르기와 그리기 ----------
  const ray = new THREE.Raycaster(); let down = null;
  $('gl').addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  $('gl').addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const r = $('gl').getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
    const hit = ray.intersectObject(root, true).find(h => { if (!h.object.isMesh) return false; for (let o = h.object; o; o = o.parent) if (!o.visible || (mode === 'see' && /^c:/.test(o.userData.id || ''))) return false; return true; }); if (!hit) return;
    let id = null; for (let o = hit.object; o && !id; o = o.parent) id = o.userData.id; if (id !== 'b:board') { if (id) go(id); return; }
    const p = root.worldToLocal(hit.point.clone()); let best = null, far = 1.9; for (const s of G.spots) for (const q of s.id.startsWith('row') ? [[spotXY[s.id]()[0][0], Math.max(-26.8, Math.min(26.6, -p.z))]] : spotXY[s.id]()) { const d = Math.hypot(q[0] - p.x, q[1] + p.z), lim = s.id === 'gvia' ? .9 : s.id === 'm2' ? 2.4 : 1.3; if (d < lim && d < far) { far = d; best = [s, q]; } } best ? go('s:' + best[0].id, best[1]) : go('b:board');
  });
  let last = performance.now(), vw = 0, vh = 0;
  function tick(now = performance.now()) { requestAnimationFrame(tick); const dt = Math.min(.05, (now - last) / 1000); last = now; const w0 = $('view').clientWidth, h0 = $('view').clientHeight; if (w0 !== vw || h0 !== vh) { const first = !vw; vw = w0; vh = h0; K.gl.setSize(vw, vh, false); cam.aspect = vw / vh; cam.updateProjectionMatrix(); look(); if (first) ease.t = 1; K.wake(); }
    if (ease.on) { ease.t = Math.min(1, ease.t + dt / .7); const k = 1 - (1 - ease.t) ** 3; cam.position.lerpVectors(ease.p0, ease.p1, k); orbit.target.lerpVectors(ease.t0, ease.t1, k); if (ease.t >= 1) ease.on = 0; K.wake(); } orbit.update(); if (K.isDirty()) { K.clean(); K.gl.render(K.scene, cam); putTags(); } }
  setMode('bare'); show(); tick(); document.fonts?.ready.then(makeTags);
  window.viewer = { detail, go, now: () => sel && { id: sel, name: nameOf(sel) }, brief: () => JSON.stringify({ ...G.brief(), 다른_화면: '로켓에 들어가는 에비오닉스 층과 부품은 위쪽의 에비오닉스 버튼을 누르면 나온다' }), SHOP: G.shop, G, setMode, look, stl, show, cam, root, C, get mode() { return mode; } };
}
