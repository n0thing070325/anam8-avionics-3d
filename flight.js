// 발사 과정 화면. 모든 움직임을 시각 T(몇 번째 단계 + 그 안의 진행)로 계산해서, 막대를 어디로 끌어도 같은 그림이 나온다
{
  const F = window.FLIGHT, S = F.steps, N = S.length, $ = i => document.getElementById(i);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const K = window.Model($('gl')), { scene, cam, gl, sun, orbit, mat, mesh, wire, still, D, M, HULL, PITCH, stack, hull, layers, moves, lamps, handles, polar, rig, glass } = K;
  const V3 = THREE.Vector3, lin = c => new THREE.Color(c).convertSRGBToLinear(), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), smooth = k => k * k * (3 - 2 * k);
  cam.near = 20; cam.far = 24000; orbit.minDistance = 120; orbit.maxDistance = 5000; orbit.enablePan = false; orbit.enableDamping = false;

  // ---------- 로켓 ----------
  layers.forEach(o => { o.g.position.y = o.i * PITCH; }); const BAY = -PITCH - 19; K.bay.position.y = BAY; rig(BAY); hull.visible = true;
  const R = HULL.R, LO = HULL.lo, HI = HULL.hi, TAIL = LO - 430, TOP = HI + 230, MID = (TAIL + TOP + 260) / 2, GROUND = TAIL - 150, H0 = MID - GROUND;
  const turn = new THREE.Group(), rk = new THREE.Group(), nose = new THREE.Group(), chute = new THREE.Group(), pad = new THREE.Group(), base = new THREE.Group(), earth = new THREE.Group();
  turn.position.y = MID; rk.position.y = -MID; scene.add(turn, earth); turn.add(rk); rk.add(stack, nose, chute); earth.add(pad, base);
  const white = mat(0xecebe4, 0, .55), red = mat(0x8b0029, 0, .55), dark = mat(0x26272b, .2, .6), steel = mat(0xa9acae, .5, .45);
  const tube = (r, a, b, m, g) => mesh(new THREE.CylinderGeometry(r, r, b - a, 64), m, 0, (a + b) / 2, 0, g);
  tube(R, TAIL, LO, white, rk); tube(R + .3, LO - 46, LO - 24, red, rk); tube(R, HI, TOP, white, rk); tube(R + .3, HI + 24, HI + 46, red, rk); tube(26, TAIL - 18, TAIL, dark, rk);
  const DOWN = 110; // 레일 쪽. 누웠을 때 바닥을 보는 방향
  for (const a of [65, 155, 245, 335]) { const s = new THREE.Shape([[R - 2, TAIL + 120], [R + 75, TAIL + 40], [R + 75, TAIL - 8], [R - 2, TAIL + 6]].map(p => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false }); g.translate(0, 0, -2); mesh(g, red, 0, 0, 0, rk).rotation.y = a * Math.PI / 180; }
  for (const y of [TAIL + 90, HI + 130]) { const p = polar(DOWN, R + 5, 0, y); mesh(new THREE.BoxGeometry(12, 20, 12), dark, ...p, rk).rotation.y = DOWN * Math.PI / 180; }
  { const pts = [...Array(29)].map((_, i) => { const k = i / 28; return new THREE.Vector2(Math.max(.01, R * Math.sqrt(1 - k ** 1.9)), k * 260); }); mesh(new THREE.LatheGeometry([new THREE.Vector2(.01, 0), ...pts], 64), red, 0, 0, 0, nose); }
  // 낙하산: 조각마다 색이 다른 반구와 줄
  const CR = 300, SKIRT = 430; for (let i = 0; i < 12; i++) { const g = new THREE.SphereGeometry(CR, 6, 14, i * Math.PI / 6, Math.PI / 6, 0, Math.PI * .47); const o = mesh(g, new THREE.MeshStandardMaterial({ color: lin(i % 2 ? 0xf2f0e8 : 0xa8123a), roughness: .8, side: THREE.DoubleSide }), 0, SKIRT, 0, chute); o.scale.y = .72;
    const a = i * Math.PI / 6, e = new V3(-Math.cos(a) * CR * .995, SKIRT + CR * .07, Math.sin(a) * CR * .995), q = new THREE.BufferGeometry().setFromPoints([new V3(), e]); chute.add(new THREE.Line(q, new THREE.LineBasicMaterial({ color: 0x3a3a3a }))); }
  const cords = [0, 1].map(() => { const o = mesh(new THREE.CylinderGeometry(1.6, 1.6, 1, 8), dark, 0, 0, 0, rk); return o; }), UP = new V3(0, 1, 0);
  const rope = (o, a, b) => { const d = b.clone().sub(a), l = d.length(); o.visible = l > 2; if (o.visible) { o.position.copy(a).addScaledVector(d, .5); o.scale.set(1, l, 1); o.quaternion.setFromUnitVectors(UP, d.normalize()); } };
  // 불꽃
  const flame = new THREE.Group(); rk.add(flame); flame.position.y = TAIL - 18;
  for (const [r, h, c, o] of [[24, 300, 0xff7a1a, .55], [15, 200, 0xffc940, .8], [8, 110, 0xfffbe0, 1]]) { const g = new THREE.ConeGeometry(r, h, 24, 1, true); g.rotateX(Math.PI); g.translate(0, -h / 2, 0); flame.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false }))); }

  // ---------- 땅, 발사대, 지상국 ----------
  const land = new THREE.Mesh(new THREE.CircleGeometry(15000, 64), new THREE.MeshStandardMaterial({ color: lin(0x9aa880), roughness: 1 })); land.rotation.x = -Math.PI / 2; land.position.y = GROUND; land.receiveShadow = true; earth.add(land);
  const blk = (w, h, d, x, y, z, m, g = pad) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, g);
  { const [rx, , rz] = polar(DOWN, R + 21, 0, 0), len = TOP + 260 - GROUND, rail = blk(20, len, 20, rx, GROUND + 20 + len / 2, rz, steel); rail.rotation.y = DOWN * Math.PI / 180;
    blk(330, 20, 330, 0, GROUND + 10, 0, steel); for (const a of [20, 110, 200, 290]) { const o = blk(300, 16, 26, ...polar(a, 250, 0, GROUND + 8), steel); o.rotation.y = a * Math.PI / 180; }
    const plate = blk(150, 6, 150, 0, GROUND + 50, 0, dark); plate.rotation.x = .45; }
  const ST = new V3(-1250, GROUND, 800); base.position.copy(ST); base.rotation.y = .5;
  { const w = mat(0x8a6a48), b = (...a) => blk(...a, base); b(420, 16, 220, 0, 240, 0, w); for (const x of [-190, 190]) for (const z of [-90, 90]) b(16, 240, 16, x, 120, z, w);
    b(190, 8, 130, 60, 252, 20, dark); const lid = b(190, 125, 6, 60, 314, -52, dark); lid.rotation.x = -.25; const scr = blk(176, 108, 1, 0, 0, 3.6, new THREE.MeshBasicMaterial({ color: 0x17324a }), lid); scr.castShadow = false;
    for (const [i, h] of [30, 44, 52, 40, 24, 12].entries()) { const o = blk(16, h, 1, -60 + i * 24, -40 + h / 2, 4.6, new THREE.MeshBasicMaterial({ color: 0x6fd08c }), lid); o.castShadow = false; }
    mesh(new THREE.CylinderGeometry(5, 5, 520, 12), steel, -170, 500, 0, base); const y = new THREE.Group(); y.position.set(-170, 740, 0); base.add(y); handles.yagi = y; blk(10, 10, 330, 0, 0, 110, steel, y); for (let i = 0; i < 6; i++) blk(170 - i * 10, 5, 5, 0, 7, -40 + i * 58, steel, y); }
  // 엄빌리컬 지상 케이블: 커넥터에서 나온 선을 땅까지 잇는다. 커넥터와 한 덩어리라 로켓이 올라가도 땅에 남는다
  { const b = -15, e = GROUND - ((M.items.find(q => q.id === 'umb').dy)); wire([[0, b - 62, 34], [0, b - 74, 62], [0, -190, 96], [0, -360, 104], [0, e + 60, 110], [-10, e + 4, 170], [-60, e + 3, 420], [-200, e + 3, 800]], 2, 0x2a2a2d, handles.plug); const post = mesh(new THREE.CylinderGeometry(7, 7, 330, 16), steel, 0, e + 165, 118, handles.plug); blk(20, 6, 22, 0, e + 300, 110, mat(0xe07b1a), handles.plug); blk(90, 10, 90, 0, e + 5, 118, steel, handles.plug); post.castShadow = true; }
  // 구름. 땅과 함께 움직여서 올라가는 속도가 보인다
  const rnd = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); }, clouds = new THREE.Group(), puff = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x666a70, roughness: 1, transparent: true, opacity: .9 }); earth.add(clouds);
  for (let i = 0; i < 34; i++) { const g = new THREE.Group(), a = rnd(i) * 6.28, r = 1500 + rnd(i + 50) * 2200; g.position.set(Math.cos(a) * r, 2600 + i * 820, Math.sin(a) * r); for (let k = 0; k < 6; k++) { const o = new THREE.Mesh(new THREE.SphereGeometry(150 + rnd(i * 7 + k) * 150, 16, 12), puff); o.position.set((k - 2.5) * 150, rnd(i + k * 9) * 90, rnd(i * 3 + k) * 160); o.scale.y = .55; g.add(o); } clouds.add(g); }
  // 연기
  const smoke = [...Array(16)].map((_, i) => { const o = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x777777, roughness: 1, transparent: true, depthWrite: false })); scene.add(o); return o; });

  // ---------- 전기 흐름, 전파, 소리 ----------
  const line = (...p) => new THREE.CatmullRomCurve3(p.map(([x, h, y]) => new V3(x, h, -y)), false, 'centripetal'), C5 = Math.cos(205 * Math.PI / 180) * 39.5, S5 = Math.sin(205 * Math.PI / 180) * 39.5, T2 = 2 * PITCH;
  const PATH = { ext: line([48, -6, 17.5], [34, 5, 12], [20, 7, 24], [26, 5, 6], [13, 6, -5], [9, 5, -12], [20, 9, -14]), bat: line([-24, BAY + 7, 2], [C5, BAY + 14, S5], [C5, 2, S5], [-18, 8, -17], [-4, 8, -17], [8.5, 5, -20], [12, 6, -11], [20, 9, -14]), bus: line([20, 9, -14], [8, 6, -5], [0, 6, 6], [-14, 7, 15], [-24, 7, 6], [-26, 8, 0], [-26, PITCH + 8, 0], [-26, T2 + 7, 0], [-10, T2 + 7, 0], [6, T2 + 8, -6]), pico: line([-26, PITCH + 5, 0], [-22, PITCH + 8, 8], [-10, PITCH + 17, 15], [10, PITCH + 17, 16]) };
  const dot = new THREE.SphereGeometry(1.9, 12, 8), flows = {}; for (const k in PATH) { const m = new THREE.MeshBasicMaterial({ color: k === 'bat' ? 0x12e05a : 0xff8a00, depthTest: false, transparent: true }); flows[k] = { m, a: [...Array(k === 'bus' ? 18 : k === 'pico' ? 6 : 12)].map(() => { const o = new THREE.Mesh(dot, m); o.renderOrder = 9; stack.add(o); return o; }) }; }
  const flow = (k, on, t, color) => { const f = flows[k], n = f.a.length; if (color) f.m.color.set(color); f.a.forEach((o, i) => { o.visible = on; if (on) o.position.copy(PATH[k].getPoint((i / n + t * .22) % 1)); }); };
  const rings = (n, c) => [...Array(n)].map(() => { const o = new THREE.Mesh(new THREE.TorusGeometry(1, .025, 6, 48), new THREE.MeshBasicMaterial({ color: c, transparent: true, depthWrite: false })); scene.add(o); return o; }), wave = rings(7, 0x1f6fe0), beep = rings(4, 0xd8123f), FWD = new V3(0, 0, 1);
  const pulse = (set, on, from, to, r0, r1, t) => { const d = to.clone().sub(from), q = new THREE.Quaternion().setFromUnitVectors(FWD, d.clone().normalize()); set.forEach((o, i) => { const k = (i / set.length + t) % 1; o.visible = on; o.position.copy(from).addScaledVector(d, k); o.quaternion.copy(q); o.scale.setScalar(r0 + (r1 - r0) * k); o.material.opacity = Math.sin(Math.PI * k) * .85; }); };

  // ---------- 시간표 ----------
  // [T, 값] 사이를 부드럽게 잇는다. T 9.5 = 열 번째 단계의 절반
  const LIE = 60 - H0 + 8, TRACKS = {
    alt: [[0, -129], [.98, -129], [.99, 760], [1.15, 760], [1.85, 0], [9.04, 0]], // 이륙 뒤는 height()에서 계산
    pin: [[0, 0], [3.3, 0], [3.7, 1], [14.3, 1], [14.5, 0]], // 1이면 뽑힘
    plug: [[2, 7], [2.3, 7], [2.75, 0]], // 커넥터가 떨어진 거리(34 mm 단위)
    sd: [[0, 1], [.35, 1], [.65, 0], [14.6, 0], [14.85, 1]],
    clear: [[2.9, 1], [3.15, .16], [4.95, .16], [5.1, 1], [8.95, 1], [9.1, .2], [9.9, .2], [10, 1], [11.05, 1], [11.15, .2], [11.4, .2], [11.5, 1], [14.05, 1], [14.2, .2], [14.5, .2], [14.6, 1]],
    flame: [[8.35, 0], [8.5, 1], [10.45, 1], [10.5, 0]],
    tilt: [[10.3, 0], [10.95, 12], [11.45, 84], [11.6, 84], [12, 0], [13.15, 0], [13.35, 92.5]],
    sep: [[11.5, 0], [11.7, 1]], open: [[11.6, 0], [11.95, 1], [13.2, 1], [13.45, .42]]
  };
  const ease = (tr, T) => { if (T <= tr[0][0]) return tr[0][1]; for (let i = 1; i < tr.length; i++) if (T <= tr[i][0]) { const [a, u] = tr[i - 1], [b, v] = tr[i]; return u + (v - u) * smooth((T - a) / (b - a)); } return tr[tr.length - 1][1]; };
  const PEAK = 27000, height = T => T < 9.04 ? ease(TRACKS.alt, T) : T < 10 ? 190 * ((T - 9.04) / .96) ** 2 : T < 11.45 ? 190 + (PEAK - 190) * (k => .35 * k * k * (3 - 2 * k) + .65 * k * (2 - k))((T - 10) / 1.45) * clamp((T - 10) / .25) : T < 12 ? PEAK - 900 * ((T - 11.45) / .55) ** 1.5 : T < 13.2 ? LIE + 300 + (PEAK - 1200 - LIE) * (1 - (T - 12) / 1.2) ** 1.3 : LIE + 300 * (1 - smooth(clamp((T - 13.2) / .15)));
  // a: 보는 방향(도), e: 내려다보는 각, d: 거리(mm), y: 바라보는 높이(로켓 기준) 또는 at: 공간 좌표
  const CAMS = [
    { a: 297, e: 10, d: 560, y: 30 }, { a: 262, e: 9, d: 3500, y: MID + 40 }, { a: 2, e: 9, d: 540, y: -25, r: 46 }, { a: 300, e: 14, d: 470, y: 8, r: 20 }, { a: 312, e: 15, d: 420, y: 16 }, { a: 222, e: 7, d: 470, y: 30 },
    { a: 292, e: 9, d: 3300, at: [-560, MID - 130, 340] }, { a: 318, e: 7, d: 3500, at: [-380, MID - 20, 240] }, { a: 285, e: 3, d: 3000, y: MID - 110 }, { a: 2, e: 8, d: 760, y: -60, r: 40 }, { a: 262, e: -3, d: 3500, y: MID - 170 }, { a: 205, e: 6, d: 3700, y: MID + 160 },
    { a: 232, e: 10, d: 3700, y: MID + 330 }, { a: 236, e: 24, d: 2300, at: [0, MID - 20, 0] }, { a: 262, e: 42, d: 800, at: [0, MID - 20, 0] }];
  const SHOW = { // 그림 위 이름표: [글, 로켓 좌표, 시작, 끝]
    0: [['제거 핀: 꽂혀 있으면 꺼짐', [...polar(315, R + 30, 0, 3)]], ['SD카드 문', polar(286, R, 0, PITCH + 8)]], 2: [['자석 커넥터', polar(20, R + 12, 0, -27)], ['로켓 쪽 포드', polar(20, R + 16, 0, 4)]], 3: [['제거 핀', polar(315, R + 36, 0, 3), 0, .75], ['스위치 SW1', [24.8, 8, 16.9]]],
    4: [['지상 5V', polar(20, R + 8, 0, -12)], ['스위치', [24.8, 8, 16.9]], ['전원층', [-38, 0, 12]], ['제어층: Pico', [-38, PITCH, 12]], ['센서층', [-38, T2, 12]]],
    5: [['전원', polar(205, R + 14, 0, T2 + 37), .15], ['GPS', polar(205, R + 14, 0, T2 + 15.6), .55], ['기록, 무선', polar(205, R + 14, 0, T2 - 5.7), .3]], 9: [['지상 5V → 배터리', [-24, BAY + 8, 2], .35], ['저절로 떨어짐', polar(20, R + 16, 0, -24), .35]],
    11: [['사출 신호', [0, HI + 20, 0], .15, .5], ['낙하산', [0, TOP + 560, 0], .85]], 14: [['핀을 다시 꽂음', polar(315, R + 30, 0, 3), .2, .6], ['SD카드', polar(286, R, 0, PITCH + 2), .75]] };

  // ---------- 그리기 ----------
  let T = 0, play = !still, stopAt = null, speed = 1, free = null, shownStep = -1, dirty = true, fit = 1, last = performance.now(), from = null;
  const starts = S.map((_, i) => S.slice(0, i).reduce((a, s) => a + s.sec, 0)), stepOf = t => Math.min(N - 1, Math.floor(t)), seconds = t => { const i = stepOf(t); return starts[i] + (t - i) * S[i].sec; };
  const q0 = new THREE.Quaternion(), dx = polar(DOWN, 1, 0, 0), AXIS = new V3(dx[2], 0, -dx[0]), worldOf = (p, o = rk) => o.localToWorld(new V3(...p));
  const lampGoal = (i, t) => { const fixed = [t > 4.25, t > 5.5, t > 5.28][i]; return ease(TRACKS.pin, t) < .5 || t < 3.5 ? 0 : fixed ? 1 : 0; };
  const powerOf = t => ease(TRACKS.pin, t) < .5 ? 'off' : t < 9.3 ? 'ext' : 'bat';
  const stateOf = t => t < 4.3 || t >= 14.4 ? '꺼짐' : t < 5 ? '켜지는 중' : t < 9.45 ? '대기' : t < 10.5 ? '연소' : t < 11.45 ? '상승' : t < 11.6 ? '정점' : t < 13.4 ? '하강' : '착지';
  function pose() {
    const s = seconds(T), h = height(T), pin = ease(TRACKS.pin, T), tilt = ease(TRACKS.tilt, T) * Math.PI / 180, sep = ease(TRACKS.sep, T), open = ease(TRACKS.open, T), fl = ease(TRACKS.flame, T), pw = powerOf(T);
    earth.position.y = -h; pad.visible = T >= .99 && T < 11; base.visible = pad.visible; clouds.visible = T > 9.9 && T < 13.25; land.visible = h < 12000;
    const drop = T < 2 ? 9 : T < 9.04 ? ease(TRACKS.plug, T) : h / 34; moves.umb(drop); handles.plug.visible = T >= 1.9 && T < 10.3;
    moves.switch(pin); K.driver.visible = pin < .97; moves.sd(ease(TRACKS.sd, T)); glass(ease(TRACKS.clear, T)); lamps.forEach((m, i) => { m.emissiveIntensity = lampGoal(i % 3, T); });
    turn.setRotationFromQuaternion(q0.setFromAxisAngle(AXIS, tilt)); if (T > 12 && T < 13.2) { const w = Math.min(1, (T - 12) * 4, (13.2 - T) * 6); turn.rotateZ(Math.sin(s * 1.3) * .05 * w); }
    // 분리와 낙하산
    const joint = new V3(0, TOP + 210 * sep, 0), [nx, , nz] = polar(200, 1, 0, 0), side = 135 * smooth(clamp(sep * 1.4 - .4)); nose.position.set(nx * side, TOP + 300 * Math.sin(Math.min(1, sep * 1.25) * Math.PI / 2) * (sep < .8 ? 1 : 1 - (sep - .8) * 1.5), nz * side); nose.rotation.set(0, 0, 0); nose.rotateOnAxis(new V3(nz, 0, -nx), Math.PI * smooth(sep));
    chute.visible = open > .01; chute.position.copy(joint); const wide = Math.min(1, open * 1.15); chute.scale.set(wide * open, Math.max(.05, Math.min(1, open * 1.5)), wide * open); cords.forEach(o => { o.visible = sep > .02; }); if (sep > .02) { rope(cords[0], new V3(0, TOP - 6, 0), joint); rope(cords[1], nose.position.clone(), joint); }
    // 불꽃과 연기
    const fk = fl * (.9 + .1 * Math.sin(s * 47) + .06 * Math.sin(s * 83)); flame.visible = fl > .01; flame.scale.set(.6 + .4 * fl, Math.max(.01, fk * (T < 9 ? .55 : 1)), .6 + .4 * fl);
    smoke.forEach((o, i) => { const k = (i / smoke.length + s * .5) % 1; if (T < 9.5) { const a = i * 2.4, r = 60 + k * 560; o.position.set(Math.cos(a) * r, GROUND - h + 40 + k * 90, Math.sin(a) * r); o.scale.setScalar(40 + k * 120); } else { o.position.set(Math.sin(i * 5) * 20 * k, TAIL - 300 - k * 1500, Math.cos(i * 3) * 20 * k); o.scale.setScalar(26 + k * 80); } o.material.opacity = (1 - k) * .55 * clamp(fl * 1.5 - .2); o.visible = o.material.opacity > .01; });
    // 전기
    const inside = ease(TRACKS.clear, T) < .9; flow('ext', inside && T >= 2.8 && T < 9.3 && pin >= 0, s); flow('bat', inside && T > 9.3 && pw === 'bat', s); const run = inside && pw !== 'off'; flow('bus', run, s, pw === 'bat' ? 0x12e05a : 0xff8a00); flow('pico', run, s, pw === 'bat' ? 0x12e05a : 0xff8a00);
    turn.updateMatrixWorld(true); earth.updateMatrixWorld(true);
    // 전파와 부저 소리
    const ant = worldOf(polar(250, R + 8, 0, PITCH + 50)), yagi = worldOf([0, 0, 280], handles.yagi), radio = T > 5.3 && T < 14.4 && (T >= 6 || T < 5) && !(T >= 9 && T < 10) && !(T >= 8 && T < 9) && !(T >= 11 && T < 12) && T < 14;
    handles.yagi.lookAt(h > 200 ? new V3(0, 0, 0) : ant); const near = T < 9; pulse(wave, radio, ant, near ? yagi : ant.clone().add(ST.clone().sub(new V3(0, GROUND, 0)).normalize().multiplyScalar(1100)).add(new V3(0, T < 13 ? -900 : 350, 0)), 14, near ? 120 : 190, s * .4);
    const bz = worldOf(polar(290, R + 2, 0, 3)), bo = worldOf(polar(290, R + 330, 0, 3)), rings5 = T > 5.3 && T < 5.5; pulse(beep, rings5 || (T > 13.45 && T < 14.45 && Math.sin(s * 5) > -.5), bz, bo, 14, 150, s * .9);
    // 하늘
    const sky = new THREE.Color(0xcfe0ec).lerp(new THREE.Color(0x6f9fcb), clamp(h / PEAK)); scene.background = sky; scene.fog ||= new THREE.Fog(0xffffff, 4200, 11500); scene.fog.color.copy(sky);
  }
  function camOf(i) { const c = CAMS[i], t = c.at ? new V3(...c.at) : new V3(...polar(c.r ? c.a : 0, c.r || 0, 0, c.y)); return { a: c.a, e: c.e, d: c.d * fit, t }; }
  function aim() { // 단계가 바뀌면 앞 단계 카메라에서 둥글게 옮겨 간다
    const i = stepOf(T), k = smooth(clamp((T - i) * S[i].sec / 1.7)), b = camOf(i), a = from || (i ? camOf(i - 1) : b); let da = ((b.a - a.a + 540) % 360) - 180; const A = (a.a + da * k) * Math.PI / 180, E = (a.e + (b.e - a.e) * k) * Math.PI / 180, d = Math.exp(Math.log(a.d) + (Math.log(b.d) - Math.log(a.d)) * k), t = a.t.clone().lerp(b.t, k);
    cam.position.set(t.x + Math.cos(A) * Math.cos(E) * d, t.y + Math.sin(E) * d, t.z - Math.sin(A) * Math.cos(E) * d); orbit.target.copy(t);
  }
  const tags = $('labels'); let tagEls = [];
  function makeTags(i) { tags.innerHTML = '<svg aria-hidden="true"></svg>'; tagEls = (SHOW[i] || []).map(([text, p, a = .05, b = 1.01]) => { const el = document.createElement('b'), ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); el.textContent = text; tags.append(el); tags.firstChild.append(ln); return { el, ln, p, a, b }; }); }
  function putTags() { const W = tags.clientWidth, H = tags.clientHeight, k = T - stepOf(T), done = []; for (const t of tagEls) { const on = k >= t.a && k < t.b; t.el.hidden = !on; t.ln.style.display = on ? '' : 'none'; if (!on) continue; const v = worldOf(t.p).project(cam), x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H, w = t.el.offsetWidth, right = x > W / 2; let X = clamp(right ? x + 46 : x - 46 - w, 6, W - w - 6), Y = y - 13; for (let n = 0; n < 8; n++) { const c = done.find(q => X < q.X + q.w + 4 && q.X < X + w + 4 && Math.abs(Y - q.Y) < 27); if (!c) break; Y = c.Y + 28; } done.push({ X, Y, w }); t.el.style.transform = `translate(${X}px,${Y}px)`; for (const [n, q] of [['x1', x], ['y1', y], ['x2', right ? X : X + w], ['y2', Y + 13]]) t.ln.setAttribute(n, q); } }
  function hud() {
    const pw = powerOf(T), run = pw !== 'off' && T > 4.3, alive = run && T < 14.4, plug = T >= 2.7 && T < 9.2;
    const cells = [['전원', { off: '꺼짐', ext: '지상 5V', bat: '배터리' }[pw], pw !== 'off'], ['비행 상태', stateOf(T), alive], ['엄빌리컬', plug ? '붙음' : T < 2.7 ? '아직 안 붙임' : '떨어짐', plug], ['이륙 신호', !alive ? '없음' : plug ? 'LOW' : 'HIGH', alive && !plug], ['SD 기록', alive && T > 5.28 ? '기록 중' : '멈춤', alive && T > 5.28], ['무선', alive && T > 5.28 ? '1초에 5번' : '멈춤', alive && T > 5.28]];
    cells.forEach(([, v, on], i) => { const d = $('hud').children[i]; if (d.lastChild.textContent !== v) d.lastChild.textContent = v; d.classList.toggle('on', on); });
    $('time').value = T; $('time').setAttribute('aria-valuetext', `${stepOf(T) + 1}단계 ${S[stepOf(T)].name}`);
  }

  // ---------- 순서도 ----------
  $('hud').innerHTML = ['전원', '비행 상태', '엄빌리컬', '이륙 신호', 'SD 기록', '무선'].map(n => `<div><span>${n}</span><strong></strong></div>`).join('');
  $('phases').innerHTML = F.phases.map(([n, a, c]) => `<button type="button" data-step="${a}" style="flex:${c}">${n}</button>`).join('');
  const ul = a => `<ul>${a.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
  $('panel').innerHTML = `<h2>발사 순서도</h2><p class="dim">단계를 누르면 그 장면이 재생됩니다. 네모는 사람이 하는 일, 둥근 칸은 로켓이 스스로 하는 일입니다.</p>` + F.phases.map(([n, a, c]) => `<h3>${n}</h3><div class="flow">${S.slice(a, a + c).map((s, k) => { const i = a + k; return `<div class="st ${s.who === '자동' ? 'auto' : ''}" id="st${i}"><button type="button" class="head" data-step="${i}" aria-expanded="false"><em>${i + 1}</em><span><strong>${esc(s.name)}</strong><small>${s.who === '자동' ? '로켓이 스스로' : '사람이'}</small></span></button><div class="body" hidden><p>${esc(s.sum)}</p>${s.people ? `<h4>${i === 5 ? '불의 뜻' : '사람이 할 일'}</h4>${ul(s.people)}` : ''}<h4>로켓 안에서는</h4><p>${esc(s.inside)}</p>${s.why ? `<p class="note">${esc(s.why)}</p>` : ''}</div></div>${s.ask ? `<div class="if"><p><strong>${esc(s.ask[0])}</strong></p><p><b>예</b> 다음 단계로</p><p><b class="no">아니오</b> ${esc(s.ask[1])}</p></div>` : ''}`; }).join('')}</div>`).join('') + `<h3>아직 정하지 않은 것</h3><ul><li>이륙, 최고점, 착지를 판단하는 기준 숫자</li><li>점화 방식과 사출 방식</li><li>센서가 고장 났을 때 낙하산을 펴는 예비 방법</li></ul><p class="dim">로켓 전체 모양, 낙하산, 발사대, 높이와 속도는 이해를 돕는 그림입니다. 에비오닉스 부분만 지금 설계와 같습니다. 실제 발사에서는 안전 담당과 발사장 규정을 먼저 따릅니다.</p>`;
  function onStep(i) {
    shownStep = i; free = null; $('sub').textContent = `${i + 1}. ${S[i].name}`; $('cap').textContent = S[i].sum; makeTags(i);
    for (let k = 0; k < N; k++) { const e = $('st' + k), on = k === i; e.classList.toggle('on', on); e.querySelector('.body').hidden = !on; e.firstChild.setAttribute('aria-expanded', on); }
    const p = $('panel'), e = $('st' + i); if (p.scrollHeight > p.clientHeight + 4 && getComputedStyle(p).overflowY === 'auto') p.scrollTo({ top: e.offsetTop - p.offsetTop - 70, behavior: still ? 'auto' : 'smooth' });
    $('prev').disabled = i === 0; window.viewer?.onchange?.();
  }
  const setPlay = v => { play = v; $('play').textContent = v ? '멈춤' : T >= N - .001 ? '처음부터' : '재생'; };
  function jump(i, only = false) { i = clamp(i, 0, N - 1); from = null; T = i; stopAt = only ? i + .999 : null; shownStep = -1; dirty = true; setPlay(true); if (still) { T = i + .999; setPlay(false); } }
  $('play').onclick = () => { if (!play && T >= N - .001) { T = 0; shownStep = -1; } else if (!play && stopAt !== null && T >= stopAt - .002) { T = Math.min(N, Math.floor(T) + 1); } stopAt = null; setPlay(!play); };
  $('prev').onclick = () => jump(stepOf(T) - (T - stepOf(T) < .25 ? 1 : 0), true); $('next').onclick = () => jump(stepOf(T) + 1, true);
  $('speed').onclick = e => { speed = speed === 1 ? 2 : speed === 2 ? .5 : 1; e.currentTarget.textContent = `속도 ${speed}배`; };
  $('time').max = N; $('time').oninput = e => { T = Math.min(N - .001, +e.target.value); stopAt = null; setPlay(false); dirty = true; };
  $('back').onclick = () => { free = null; dirty = true; };
  document.addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (!b) return; jump(+b.dataset.step, !b.closest('#phases')); if (innerWidth <= 900 && b.closest('#panel')) $('view').scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); });
  orbit.addEventListener('start', () => { free = true; dirty = true; }); orbit.addEventListener('change', () => { dirty = true; });
  new ResizeObserver(() => { const w = $('view').clientWidth, h = $('view').clientHeight, a = document.querySelector('header').offsetHeight + $('concept').offsetHeight + 16, b = $('bar').offsetHeight + 16; gl.setSize(w, h, false); cam.aspect = w / h; cam.setViewOffset(w, h, 0, (b - a) / 2, w, h); fit = Math.max(h / Math.max(160, h - a - b) * .82, clamp(1.05 / cam.aspect, .9, 2.1)); dirty = true; }).observe($('view'));
  function tick(now = performance.now()) {
    requestAnimationFrame(tick); const dt = clamp((now - last) / 1000, 0, .05); last = now;
    if (play) { const i = stepOf(T); T += dt * speed / S[i].sec; if (stopAt !== null && T >= stopAt) { T = stopAt; setPlay(false); } else if (T >= N - .001) { T = N - .001; setPlay(false); } dirty = true; }
    const i = stepOf(T); if (i !== shownStep) onStep(i); if (!dirty) return; dirty = false; pose(); if (!free) aim(); $('back').hidden = !free; cam.lookAt(orbit.target); cam.updateMatrixWorld();
    const r = clamp(cam.position.distanceTo(orbit.target) * .55, 200, 1500); sun.target.position.copy(orbit.target); sun.target.updateMatrixWorld(); sun.position.copy(orbit.target).add(new V3(-.38, .8, .46).multiplyScalar(r * 2.4)); Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 10, far: r * 5 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.normalBias = r * .0025;
    gl.render(scene, cam); putTags(); hud();
  }
  const text = i => ({ name: `${i + 1}단계 ${S[i].name}`, ...S[i] });
  window.viewer = { detail: id => id[0] === 'f' ? text(+id.slice(2) - 1) : M.items.find(q => 'i:' + q.id === id), go: id => { if (id[0] !== 'f' || !S[+id.slice(2) - 1]) return false; jump(+id.slice(2) - 1, true); return true; }, now: () => ({ id: 'f:' + (shownStep + 1), name: `${shownStep + 1}단계 ${S[shownStep]?.name}` }), brief: () => JSON.stringify({ 화면: '발사 과정 순서도', 단계: S.map((s, i) => ({ id: 'f:' + (i + 1), ...s })), 장착부품: M.items.map(q => ({ id: 'i:' + q.id, name: q.name, note: q.note })) }), set: (t, p = false) => { T = t; stopAt = null; setPlay(p); dirty = true; }, get T() { return T; }, get playing() { return play; }, cam, height, pose, turn, rk, nose, chute, N, tris: () => gl.info.render };
  setPlay(play); document.fonts?.ready.then(() => { for (const o of layers) K.setBoard(o, (window.BOARDS || {})[o.L.board] || K.planBoard(o.L), !(window.BOARDS || {})[o.L.board]); dirty = true; }); tick();
}
