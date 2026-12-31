// 3D 장면과 기판 그림 도구. app.js와 같은 방식이고 ground.js가 쓴다
window.Kit = (canvas, THICK) => {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // ---------- 장면 ----------
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 5, 3000);
  const gl = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  gl.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); gl.outputEncoding = THREE.sRGBEncoding;
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a82, .78));
  const sun = new THREE.DirectionalLight(0xffffff, .62); sun.position.set(-90, 190, 110); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -130, right: 130, top: 130, bottom: -130, near: 10, far: 520 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .15;
  scene.add(sun);
  const under = new THREE.DirectionalLight(0xffffff, .25); under.position.set(60, -150, -40); scene.add(under);
  const orbit = new THREE.OrbitControls(cam, canvas); orbit.enableDamping = !still; orbit.minDistance = 40; orbit.maxDistance = 700;
  let dirty = true; const wake = () => { dirty = true; }; orbit.addEventListener('change', wake);

  const mats = {}, mat = (c, m = 0, r = .75) => mats[[c, m, r]] ||= new THREE.MeshStandardMaterial({ color: new THREE.Color(c).convertSRGBToLinear(), metalness: m, roughness: r });
  const GOLD = [0xd9b25a, .5, .4], TIN = [0xc6c8ca, .45, .4], BLACK = [0x1c1c1e, 0, .7];
  const mesh = (geo, m, x, y, z, g) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
  // box: 부품 좌표계에서 (x, 아래면 높이, 앞뒤) 위치. 보드 +y는 3D의 -z
  const box = (g, w, h, d, x, y0, by, m) => mesh(new THREE.BoxGeometry(w, h, d), mat(...m), x, y0 + h / 2, -by, g);
  const cyl = (g, r, h, x, y0, by, m, n = 24) => mesh(new THREE.CylinderGeometry(r, r, h, n), mat(...m), x, y0 + h / 2, -by, g);
  const pins = (g, list, w, h, y0, m) => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, w), mat(...m), list.length), t = new THREE.Matrix4(); list.forEach(([x, y], i) => o.setMatrixAt(i, t.makeTranslation(x, y0 + h / 2, -y))); o.castShadow = true; g.add(o); };

  // ---------- 기판 그림 ----------
  const PX = 22;
  function paint(ctx, ops, color) {
    const loop = p => { ctx.beginPath(); ctx.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]); };
    ctx.fillStyle = ctx.strokeStyle = color; ctx.lineCap = ctx.lineJoin = 'round';
    for (let o of ops) {
      ctx.globalCompositeOperation = 'source-over';
      if (o[0] === '-') { ctx.globalCompositeOperation = 'destination-out'; o = o.slice(1); }
      if (o[0] === 'L') { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = o[1]; loop(o[2]); ctx.closePath(); ctx.stroke(); }
      else if (o[0] === 'l') { ctx.lineWidth = o[1]; loop(o[2]); ctx.stroke(); }
      else if (o[0] === 'p') { loop(o[1]); ctx.fill(); }
      else if (o[0] === 'c') { ctx.beginPath(); ctx.arc(o[1], o[2], Math.max(0, o[3] / 2), 0, 7); ctx.fill(); }
      else if (o[0] === 't') { ctx.save(); ctx.translate(o[1], o[2]); ctx.rotate(o[4] * Math.PI / 180); ctx.scale(1, -1); ctx.font = `600 ${o[3] * 1.35}px "IBM Plex Sans KR",sans-serif`; if (o[6]) ctx.textAlign = o[6]; ctx.fillText(o[5], 0, 0); ctx.restore(); }
    }
    ctx.globalCompositeOperation = 'source-over';
  }
  const skin = plan => plan ? { base: '#cfcfc8', cu: '#e9e9e3', pad: '#c9a24a', silk: '#3c3c38', edge: 0xcfcfc6 } : { base: '#124a2e', cu: '#1f7549', pad: '#dcb65c', silk: '#ffffff', edge: 0xb9b07a };
  function texture(bd, side, box4, s) {
    const [x0, y0, x1, y1] = box4, k = Math.min(PX, 2048 / Math.max(x1 - x0, y1 - y0)), W = Math.ceil((x1 - x0) * k), H = Math.ceil((y1 - y0) * k);
    const sheet = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const t = c.getContext('2d'); t.setTransform(k, 0, 0, -k, -x0 * k, y1 * k); return [c, t]; };
    const [out, o] = sheet(), d = bd[side]; const raw = (c) => { o.save(); o.setTransform(1, 0, 0, 1, 0, 0); o.drawImage(c, 0, 0); o.restore(); };
    o.fillStyle = s.base; o.fillRect(x0, y0, x1 - x0, y1 - y0);
    const [cu, ct] = sheet(); paint(ct, d.cu, s.cu); raw(cu);
    const [mk, mt] = sheet(); paint(mt, d.mask, '#c9bd8d'); raw(mk);
    ct.save(); ct.setTransform(1, 0, 0, 1, 0, 0); ct.globalCompositeOperation = 'source-in'; ct.fillStyle = s.pad; ct.fillRect(0, 0, W, H); ct.globalCompositeOperation = 'destination-in'; ct.drawImage(mk, 0, 0); ct.restore(); raw(cu);
    const [sk, st] = sheet(); paint(st, d.silk, s.silk); st.save(); st.setTransform(1, 0, 0, 1, 0, 0); st.globalCompositeOperation = 'destination-out'; st.drawImage(mk, 0, 0); st.restore(); raw(sk);
    for (const [x, y, r] of bd.drills) { o.fillStyle = '#26241f'; o.beginPath(); o.arc(x, y, r / 2, 0, 7); o.fill(); }
    const t = new THREE.CanvasTexture(out); t.encoding = THREE.sRGBEncoding; t.anisotropy = gl.capabilities.getMaxAnisotropy(); return t;
  }
  function boardMesh(bd, plan) {
    const s = skin(plan), P = p => { const r = []; for (let i = 0; i < p.length; i += 2) r.push(new THREE.Vector2(p[i], p[i + 1])); return r; };
    const xs = bd.outline.filter((_, i) => !(i % 2)), ys = bd.outline.filter((_, i) => i % 2), b4 = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    const shape = new THREE.Shape(P(bd.outline));
    for (const c of bd.cutouts) shape.holes.push(new THREE.Path(P(c)));
    for (const [x, y, d] of bd.drills) if (d >= 1.5) { const h = new THREE.Path(); h.absarc(x, y, d / 2, 0, Math.PI * 2, true); shape.holes.push(h); }
    const g = new THREE.Group(), T = THICK, side = new THREE.ExtrudeGeometry(shape, { depth: T - .06, bevelEnabled: false, curveSegments: 20 });
    side.rotateX(-Math.PI / 2); mesh(side, mat(s.edge, 0, .9), 0, -T + .03, 0, g);
    for (const [n, y] of [['top', 0], ['bottom', -T]]) {
      const f = new THREE.ShapeGeometry(shape, 20), p = f.attributes.position, uv = f.attributes.uv;
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - b4[0]) / (b4[2] - b4[0]), (p.getY(i) - b4[1]) / (b4[3] - b4[1]));
      f.rotateX(-Math.PI / 2);
      if (n === 'bottom') { const ix = f.index.array; for (let i = 0; i < ix.length; i += 3) { const a = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = a; } f.computeVertexNormals(); }
      const m = mesh(f, new THREE.MeshStandardMaterial({ map: texture(bd, n, b4, s), roughness: .62, metalness: .05 }), 0, y, 0, g); m.castShadow = false;
    }
    return g;
  }
  function wire(points, r, color, g) { const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), o = new THREE.Mesh(new THREE.TubeGeometry(c, 40, r, 8), mat(color, 0, .6)); o.castShadow = true; g.add(o); }
  return { scene, cam, gl, sun, orbit, mat, mesh, box, cyl, pins, wire, boardMesh, still, GOLD, TIN, BLACK, wake, isDirty: () => dirty, clean: () => { dirty = false; } };
};
