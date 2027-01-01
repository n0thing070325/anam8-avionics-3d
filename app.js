{
  const D = window.AVIONICS, B = window.BOARDS || {}, $ = i => document.getElementById(i);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const MOUNT = { SMD: '표면 실장(SMD)', TH: '스루홀', MOD: '모듈' }, STATE = { done: '설계됨', plan: '가안' };
  const PITCH = D.gap + D.thick, N = D.layers.length;

  // ---------- 3D 모형 (model.js) ----------
  const M3 = window.Model($('gl')), { scene, cam, gl, orbit, mat, wake, isDirty, clean, still, INK, BUS, SLOT, slotAt, planBoard, moves, lamps, polar, ends, stack, layers, setBoard, ghosts, bay, bat, link, rods, M, hull, HULL, bayLo, skinMesh, driver, spots } = M3;
  let item = null; const demo = { switch: 1, umb: 0, sd: 0, usb: 0 }, now = { ...demo };
  function applyDemo() { for (const k in now) moves[k]?.(now[k]); for (const m of lamps) m.emissiveIntensity = now.switch > .5 ? 1 : 0; if (driver) driver.visible = item?.id === 'switch' || now.switch < .9; wake(); }
  function pickItem(q) {
    item = q; piece = null; mark(); if (mode === 'bare') setMode('see', 1); if (focus) { focus = sel = null; mark(); place(); } applyDemo(); makeTags(); show('mount'); shown = goal(); place();
    const y = q.level ? D.layers.findIndex(l => l.id === q.level) * PITCH + q.dy : bayLo, a = (q.angle + (q.kind === 'pod' ? 38 : 16)) * Math.PI / 180, big = Math.max(74, (q.h || 0) * 1.25) + (q.id === 'switch' ? 50 : 0) + (q.id === 'umb' ? 40 : 0), dist = big / Math.tan(cam.fov * Math.PI / 360) / 1.1 / Math.min(1, cam.aspect * .95) + 40, c = new THREE.Vector3(Math.cos(q.angle * Math.PI / 180) * 30, y - (q.id === 'umb' ? 16 : 0), -Math.sin(q.angle * Math.PI / 180) * 30);
    fly(c.clone().add(new THREE.Vector3(Math.cos(a) * dist, dist * .22, -Math.sin(a) * dist)), c);
  }
  function setMode(m, keep) {
    if (!keep) item = null;
    mode = m; for (const k of ['bare', 'see', 'out']) $('m-' + k).setAttribute('aria-pressed', k === m); $('spreadbox').hidden = m !== 'bare';
    M3.glass(m === 'see' ? .2 : 1);
    if (m !== 'bare') { focus = sel = null; mark(); } if (still) shown = goal(); place(); makeTags(); applyDemo(); if (!keep) look();
  }

  // ---------- 배치 ----------
  const pad = [80, 80];
  let spread = .45, shown = .45, focus = null, ign = false, mode = 'bare'; const goal = () => mode === 'bare' ? spread : 0; const on = { parts: true, cable: true, label: true };
  const lvl = k => k * (PITCH + shown * 34);
  function place() {
    for (const o of layers) { o.g.position.y = lvl(o.i); o.g.visible = !focus || focus === o; o.parts.visible = on.parts; o.cables.visible = on.cable && on.parts }
    hull.visible = mode !== 'bare' && !focus;
    for (const q of ghosts) { q.g.position.y = lvl(q.k); q.g.visible = ign && !focus; }
    const by = lvl(-1) - 19 - shown * 8; bay.position.y = by; bay.visible = link.visible = rods.visible = !focus; link.visible &&= on.cable && on.parts;
    M3.rig(by, !focus);
    wake();
  }
  const ease = { on: 0 };
  function fly(pos, tgt) { if (still) { cam.position.copy(pos); orbit.target.copy(tgt); orbit.update(); ease.on = 0; wake(); return; } Object.assign(ease, { on: 1, t: 0, p0: cam.position.clone(), t0: orbit.target.clone(), p1: pos, t1: tgt }); }
  $('gl').addEventListener('pointerdown', () => { ease.on = 0; });
  function look(name = 'iso') {
    const s = shown; shown = goal(); let lo = focus ? lvl(focus.i) - 10 : lvl(-1) - 21 - shown * 8, hi = focus ? lvl(focus.i) + 8 : lvl(ign ? N : N - 1) + 10; shown = s; const inHull = mode !== 'bare' && !focus; if (inHull) { lo = HULL.lo; hi = HULL.hi; }
    const c = new THREE.Vector3(0, (lo + hi) / 2, 0), dir = { iso: inHull ? [.12, .3, 1] : [.52, focus ? 1.05 : .5, 1], top: [0, 1, .001], side: [0, .02, 1], back: [-.75, focus ? 1.05 : .4, -.75], bottom: [0, -1, .001] }[name];
    const v = new THREE.Vector3(...dir).normalize(), h = hi - lo, R = inHull ? HULL.R + 12 : D.radius + (focus && on.cable && M.items.some(q => q.inside && q.level === focus.L.id) ? 24 : 9), up = Math.sqrt(1 - v.y * v.y);
    const free = $('view').clientHeight, needV = ((h * up + 2 * R * Math.abs(v.y)) / 2 + 4) * free / Math.max(120, free - pad[0] - pad[1]), needH = R + (cam.aspect > 1 ? 22 : 12), t = Math.tan(cam.fov * Math.PI / 360);
    fly(c.clone().addScaledVector(v, Math.max(needV / t, needH / t / cam.aspect) + R * up * .6), c);
  }

  // ---------- 이름표 ----------
  const box2 = $('labels'); let tags = [];
  function makeTags() {
    tags = !on.label ? [] : mode !== 'bare' && !focus ? spots.map(s => ({ text: s.q.name, n: s.n, at: () => s.at, go: () => pickItem(s.q) })) : focus ? focus.L.parts.filter(p => p.tag && on.parts).map(p => ({ text: p.tag, at: () => [p.x, p.h + (p.lift || 0), -p.y], go: () => pick(focus, p) })).concat(on.cable && on.parts ? M.items.filter(q => ends[q.id] && q.level === focus.L.id).map(q => ({ text: q.name + ' (동체 바깥)', at: () => [ends[q.id].a[0], q.dy + (q.inside === 'whip' ? 24 : 12), ends[q.id].a[2]], go: () => pickItem(q) })) : [])
      : [...layers.map(o => ({ text: o.L.name, side: 1, at: () => [0, o.g.position.y, 0], go: () => pick(o) })), { text: `배터리 ${bat.name.replace('LiPo ', '')}`, side: 1, at: () => [0, bay.position.y + bat.h / 2, 0], go: () => show('power') }, ...(ign ? ghosts.map((q, i) => ({ text: i ? '사출 점화층 자리' : '모터 점화층 자리', side: 1, at: () => [0, q.g.position.y, 0] })) : [])];
    box2.innerHTML = '<svg aria-hidden="true"></svg>'; const svg = box2.firstChild;
    for (const t of tags) { t.el = document.createElement('b'); t.el.textContent = t.text; if (t.go) t.el.onclick = t.go; box2.append(t.el); t.ln = document.createElementNS('http://www.w3.org/2000/svg', 'line'); svg.append(t.ln); }
    wake();
  }
  const V = new THREE.Vector3();
  function putTags() {
    const W = box2.clientWidth, H = box2.clientHeight, right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), done = [];
    const eye = cam.position.clone().sub(orbit.target).normalize();
    for (const t of tags) { t.off = t.n && t.n.dot(eye) < .12; t.el.hidden = t.off; t.ln.style.display = t.off ? 'none' : ''; V.set(...t.at()); if (!t.side && focus) V.y += focus.g.position.y; if (t.side) V.addScaledVector(right, D.radius + 1); V.project(cam); t.x = (V.x + 1) / 2 * W; t.y = (1 - V.y) / 2 * H; t.w ||= t.el.offsetWidth; }
    for (const t of tags.filter(q => !q.off).sort((a, b) => a.y - b.y)) {
      let x = t.n ? (t.x > W / 2 ? Math.min(W / 2 + H * .27, W - t.w - 6) : Math.max(6, W / 2 - H * .27 - t.w)) : t.side ? Math.min(t.x + 22, W - t.w - 6) : Math.max(4, Math.min(t.x - t.w / 2, W - t.w - 4)), y = t.y - (t.side || t.n ? 12 : 44);
      for (let k = 0; k < 12; k++) { const c = done.find(q => x < q.x + q.w + 4 && q.x < x + t.w + 4 && y < q.y + 26 && q.y < y + 26); if (!c) break; y = c.y + 27; }
      done.push({ x, y, w: t.w }); t.el.style.transform = `translate(${x}px,${y}px)`;
      const set = (k, v) => t.ln.setAttribute(k, v); set('x1', t.x); set('y1', t.y); set('x2', t.n ? (t.x > W / 2 ? x : x + t.w) : t.side ? x : x + t.w / 2); set('y2', y + 12);
    }
  }

  // ---------- 오른쪽 판 ----------
  let tab = 'layers', sel = null, piece = null;
  const SHOP = window.SHOP, SOLDER = { jlc: 'JLCPCB에서 납땜돼 올 예정', hand: '사서 직접 납땜', plug: '사서 꽂거나 끼움', bolt: '사서 나사로 조립' };
  const out = (u, text, main) => `<a class="act${main ? ' main' : ''}" href="${esc(u)}" target="_blank" rel="noopener">${esc(text)}</a>`;
  const card = (k, title = 1) => { const p = SHOP[k]; return `<section class="card">${title ? `<h3>${esc(p.name)}</h3>` : ''}<p>${esc(p.what)}</p><p><span class="tag ${p.solder}">${SOLDER[p.solder]}</span></p>
      ${p.solder === 'jlc' ? '<p class="dim">EasyEDA로 기판을 주문할 때 JLCPCB에 조립까지 맡길 예정입니다. 조립을 못 맡기게 되면 아래에서 사서 직접 납땜합니다.</p>' : ''}
      <p>${out(p.url, p.solder === 'jlc' ? '직접 구매하기' : '구매하기', 1)}${p.doc ? out(p.doc, /\.pdf|pdf-down|lit\/ds/.test(p.doc) ? '데이터시트 PDF' : '제조사 규격') : ''}</p>${p.nodoc ? `<p><small>데이터시트: ${esc(p.nodoc)}</small></p>` : ''}
      <dl><dt>파는 곳</dt><dd>${esc(p.where)}${p.alt ? `, <a href="${esc(p.alt[1])}" target="_blank" rel="noopener">${esc(p.alt[0])}</a>` : ''}</dd><dt>가격</dt><dd>${esc(p.price)}</dd><dt>재고</dt><dd>${esc(p.stock)}</dd><dt>필요</dt><dd>${esc(p.qty)}</dd><dt>쓰는 곳</dt><dd>${esc(p.use)}</dd><dt>${p.ok ? '규격 확인' : '더 확인할 것'}</dt><dd>${esc(p.check)}</dd></dl>${p.how ? `<h3>역할과 쓰는 방법</h3><ol>${p.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}</section>`; };
  const cards = (L, solo) => L.map((k, i) => card(k, !(solo && !i))).join('') + `<p class="dim">가격과 재고는 ${window.SHOP_DATE}에 확인했습니다. 개당, 부가세 별도입니다.</p>`;
  const SPOTS = window.SPOTS, signal = n => { for (const [a, b] of D.bus) { const L = a.split(', '), i = L.indexOf(String(n)); if (i >= 0) { const s = b.split(', '); return s.length === L.length ? s[i] : b; } } return '예약 (비워 둡니다)'; };
  const spotView = s => `<button class="act" data-back="piece">뒤로</button><h2>${esc(s.name)}</h2><h3>왜 있나</h3><p>${esc(s.why)}</p><h3>어떻게 쓰나</h3><ol>${s.how.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p class="note">${esc(s.care)}</p>${s.shop ? `<h3>쓰는 부품과 구매처</h3>${cards(s.shop)}` : ''}`;
  function spotAt(o, p) { const q = o.g.worldToLocal(p.clone()), x = q.x, y = -q.z; if (Math.abs(q.y) > D.thick * 1.6) return null; let best = null, far = 1e9; const near = (s, a, b) => { const d = Math.hypot(a - x, b - y); if (d < s.r && d < far) { far = d; best = { s, x: a, y: b }; } };
    for (const s of SPOTS) { if (s.layer !== '*' && s.layer !== o.L.id) continue; if (s.holes) for (const h of D.holes) near(s, h[0], h[1]); else if (s.slots) for (const [A] of SLOT.at) near(s, ...slotAt(A, D.radius - 3, 0)); else if (s.via) { if (!best && B[o.L.board]) for (const h of B[o.L.board].drills) if (h[2] < .6) near(s, h[0], h[1]); } else near(s, s.x, s.y); } return best; }
  function pickSpot(o, s, x = s.x ?? (s.slots ? slotAt(SLOT.at[0][0], D.radius - 3, 0)[0] : D.holes[2][0]), y = s.y ?? (s.slots ? slotAt(SLOT.at[0][0], D.radius - 3, 0)[1] : D.holes[2][1])) { if (focus !== o || mode !== 'bare') pick(o); sel = null; mark(); piece = s; back = 'layers'; glow = new THREE.Mesh(new THREE.TorusGeometry(Math.min(s.r, 3.6) + .3, .28, 8, 40), new THREE.MeshBasicMaterial({ color: 0xe0004d })); glow.rotation.x = Math.PI / 2; glow.position.set(x, .3, -y); o.g.add(glow); wake(); show('layers'); }
  let pinNo = 0; const pieceView = k => typeof k === 'object' ? spotView(k) : `<button class="act" data-back="piece">뒤로</button><h2>${esc(SHOP[k].name)}</h2>${k === 'header' && pinNo ? `<p class="note"><strong>누른 핀: ${pinNo}번</strong><br>${esc(signal(pinNo))}</p>` : ''}${cards([k], 1)}${k === 'header' ? `<h3>40핀 배정</h3><dl>${D.bus.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p class="dim">나머지 핀은 예약입니다. 홀수 번호가 위쪽(+Y) 줄, 짝수 번호가 아래쪽 줄입니다.</p>` : ''}${/^pillar11|^nut/.test(k) ? `<h3>기둥이 지나는 구멍</h3><p>${esc(SPOTS.find(s => s.holes).why)}</p>` : ''}`;
  function pickPiece(k, o, pin = 0) { pinNo = pin; item = null; sel = null; mark(); piece = k; if (o) { glow = new THREE.BoxHelper(o, 0xe0004d); scene.add(glow); wake(); } applyDemo(); show('layers'); }
  const badge = s => `<span class="tag ${s}">${STATE[s]}</span>`, stateOf = o => o.real ? 'done' : 'plan';
  const tall = L => Math.max(...L.parts.map(p => p.h + (p.lift || 0)));
  function partView(o, p) {
    return `<button class="act" data-back="layer">${esc(o.L.name)}으로</button><h2>${esc(p.name)}</h2>${p.shop ? cards(p.shop, 1) : `<p class="note">${p.mount === 'SMD' ? '제품이 아직 정해지지 않았습니다. 회로를 설계하면서 정하고, 구매처도 그때 넣습니다. JLCPCB에서 납땜돼 오게 할 예정입니다.' : '제품이 아직 정해지지 않았습니다.'}</p>`}<h3>설계 정보</h3><p>${esc(p.note || '')}</p><dl>
      <dt>기호</dt><dd>${esc(p.ref)}</dd><dt>상태</dt><dd>${badge(o.L.state)}</dd><dt>실장</dt><dd>${MOUNT[p.mount]}</dd>
      <dt>납땜</dt><dd>${p.lift ? '소켓에 꽂음 (소켓은 직접 납땜)' : p.hand || p.mount !== 'SMD' ? '직접 납땜' : 'JLCPCB 조립 예정'}</dd><dt>크기</dt><dd>${p.w} × ${p.d} × ${p.h} mm</dd>${p.lift ? `<dt>기판에서</dt><dd>소켓과 핀헤더로 ${p.lift} mm 띄움</dd>` : ''}
      <dt>위치</dt><dd>(${p.x}, ${p.y}) mm</dd>${p.code ? `<dt>JLC 번호</dt><dd>${esc(p.code)}</dd>` : ''}</dl>`;
  }
  function layerView(o) {
    const L = o.L, h = tall(L);
    return `<button class="act" data-back="all">전체 보기</button><h2>${esc(L.name)} ${badge(stateOf(o))}</h2><p>${esc(L.sum)}</p>
      <p><button class="act main" id="gput">거버 zip으로 보기</button>${o.note ? '<button class="act" id="gdel">원래대로</button>' : ''}</p>${o.note ? `<p class="note">${esc(o.note)}</p>` : ''}
      <p class="dim">가장 높은 부품 ${h} mm. 한계는 ${D.maxHeight} mm입니다.</p>
      ${L.parts.map((p, i) => `<button class="row" data-p="${i}"><strong>${esc(p.ref)}</strong>${esc(p.name)}<small>${p.shop ? SOLDER[SHOP[p.shop[0]].solder] : '제품 미정'}</small></button>`).join('')}
      <h3>구멍과 시험 단자</h3><p class="dim">기판에서 직접 눌러도 나옵니다.</p>${SPOTS.map((s, i) => s.layer === L.id || (s.layer === '*' && (!s.via || B[L.board])) ? `<button class="row" data-s="${i}"><strong>${esc(s.name)}</strong></button>` : '').join('')}`;
  }
  const COLOR = { red: '빨강', black: '검정', white: '흰색', blue: '파랑', gray: '검은 동축선' };
  const wires = q => q.wires.map(([c, a, s, b]) => `<div class="wire"><i style="background:#${INK[c].toString(16).padStart(6, '0')}"></i><span><strong>${esc(s)}</strong> ${COLOR[c]}</span><small>${esc(a)} → ${esc(b)}</small></div>`).join('');
  function itemView(q) {
    const k = q.id === 'led' ? 'switch' : q.id;
    return `<button class="act" data-back="mount">장착 전체</button><h2>${esc(q.name)}</h2><p>${esc(q.note)}</p>${q.shop && q.kind === 'pod' ? `<p>${out(SHOP[q.shop[0]].url, '구매하기', 1)}${SHOP[q.shop[0]].doc ? out(SHOP[q.shop[0]].doc, '데이터시트 PDF') : ''}<br><small>${esc(SHOP[q.shop[0]].name)}, ${esc(SHOP[q.shop[0]].price)}. 자세한 내용은 아래에 있습니다.</small></p>` : ''}
      <p>${q.demo ? `<button class="act main" data-demo="${k}">${esc(q.demo[demo[k] ? 0 : 1])}</button>` : ''}<button class="act" data-m="${mode === 'see' ? 'out' : 'see'}">${mode === 'see' ? '바깥 모습' : '동체 투시'}</button></p>
      ${q.id === 'umb' ? `<p class="note">${demo.umb ? '빠진 상태입니다. UMB_DET는 HIGH이고 배터리로 동작합니다.' : '꽂힌 상태입니다. UMB_DET는 LOW이고 지상 5V로 동작합니다.'}</p>` : ''}
      ${q.wires ? `<h3>선 연결</h3>${wires(q)}` : ''}<h3>사용 방법</h3><ol>${q.use.map(t => `<li>${esc(t)}</li>`).join('')}</ol><h3>설계과에 부탁할 것</h3><p>${esc(q.ask)}</p>${q.shop ? `<h3>쓰는 부품과 구매처</h3>${cards(q.shop)}` : ''}`;
  }
  const VIEW = {
    layers: () => piece ? pieceView(piece) : sel ? partView(focus, sel) : focus ? layerView(focus) : `<h2>위에서부터 세 층</h2><p><strong>3D에서 부품, 기둥, 구멍을 누르면</strong> 무엇인지, 왜 있는지, 어디서 사는지, 데이터시트까지 바로 나옵니다.</p>
      ${[...layers].reverse().map(o => `<button class="row" data-l="${o.i}"><strong>${esc(o.L.name)}</strong>${badge(stateOf(o))}<small>${esc(o.L.sum)}</small></button>`).join('')}
      <button class="row" data-t="power"><strong>배터리</strong>${badge('plan')}<small>${esc(bat.name)}, 전원층에 XT30으로 연결</small></button>
      <h3>층을 잇는 부품</h3>${['pillar11', 'pillar30', 'nut', 'bolt', 'header'].map(k => `<button class="row" data-k="${k}"><strong>${esc(SHOP[k].name)}</strong><small>${esc(SHOP[k].what)}</small></button>`).join('')}
      <h3>공통 규격</h3><dl><dt>기판</dt><dd>지름 ${D.radius * 2} mm, 두께 ${D.thick} mm, 2층</dd><dt>층간 간격</dt><dd>약 ${D.gap} mm</dd><dt>구멍</dt><dd>M3 네 개, 중심에서 36 mm</dd><dt>선 홈</dt><dd>${SLOT.at.map(q => q[0] + '°').join(', ')}에 폭 ${SLOT.w} mm, 깊이 ${SLOT.d} mm</dd><dt>부품 높이</dt><dd>${D.maxHeight} mm까지</dd></dl>
      <p class="dim">점화층 두 개는 담당자에게 정보를 받은 뒤 추가합니다. 기준일 ${D.updated}.</p>`,
    conn: () => `<h2>기판 밖으로 나가는 선</h2><p>누르면 선이 어디서 어디로 가는지 3D로 보여 줍니다.</p>
      ${M.items.map((q, i) => q.wires ? `<button class="row" data-i="${i}"><strong>${esc(q.name)}</strong><small>${esc(q.wires.map(w => w[2]).join(', '))}</small><small>${esc(q.wires[0][1].replace(/-1$/, ''))}에서 시작</small></button>` : '').join('')}
      <button class="row" data-t="power"><strong>배터리</strong><small>빨강 +, 검정 −</small><small>전원층 J2(XT30)에서 시작</small></button>
      <h3>커넥터</h3><p>힘을 받는 커넥터는 스루홀로 고정하고 직접 납땜합니다. 누르면 3D에서 보여 줍니다.</p>
      ${D.connectors.map((c, i) => `<button class="row" data-c="${i}"><strong>${esc(c.name)}</strong>${badge(c.state)}<small>${esc(c.where)} · ${MOUNT[c.mount]} · ${esc(c.use)}</small><small>${esc(c.note)}</small></button>`).join('')}
      <h3>40핀 버스 배정</h3><dl>${D.bus.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><p class="dim">나머지 핀은 예약입니다. 비워 두세요.</p>`,
    power: () => `<h2>배터리 하나로 세 전압을 만듭니다</h2><p>${badge('plan')} 1S LiPo를 가정한 제안입니다.</p>
      <dl><dt>종류</dt><dd>1S LiPo, 3.7 V (3.0~4.2 V)</dd><dt>용량</dt><dd>1000 mAh</dd><dt>크기 예시</dt><dd>${bat.w} × ${bat.d} × ${bat.h} mm, 28.5 g</dd><dt>커넥터</dt><dd>XT30 (기판 쪽 XT30PW-M, 스루홀)</dd><dt>사용 시간</dt><dd>최대 전류 0.5 A가 계속 흘러도 약 1.6시간 (용량의 80% 사용)</dd><dt>위치</dt><dd>스택 맨 아래 별도 칸, 끈으로 고정</dd></dl>
      <h3>전원이 가는 길</h3><dl><dt>배터리</dt><dd>XT30 → 퓨즈 → 전원 선택 → 스위치 → VBAT</dd><dt>엄빌리컬</dt><dd>지상 5V → 전원 선택 → 스위치 → VBAT</dd><dt>VBAT</dt><dd>Pico 2 (다이오드 거쳐), 컨버터 입력</dd><dt>3.3 V</dt><dd>E22 LoRa, microSD, BMP388, BNO055</dd><dt>5 V</dt><dd>BE-220 GPS, 상태 LED</dd></dl>
      <p class="note">2S 배터리로 바꾸면 최대 8.4 V가 되어 Pico 전원 입력 한계(5.5 V)를 넘습니다. 회로를 고치기 전에는 꽂지 마세요.</p><button class="act" data-l="0">전원층 보기</button><h3>배터리와 커넥터 구매처</h3>${cards(['battery', 'xt30pw', 'xt30u'])}`,
    mount: () => item ? itemView(item) : `<h2>동체에 넣으면 이렇게 보입니다</h2><p>${badge('plan')} 동체 안지름 ${M.inner} mm, 두께 ${M.wall} mm로 가정했습니다. 설계과 확인이 필요합니다.</p>
      <p><button class="act${mode === 'see' ? ' main' : ''}" data-m="see">동체 투시</button><button class="act${mode === 'out' ? ' main' : ''}" data-m="out">바깥 모습</button></p>
      <dl><dt>칸 높이</dt><dd>격벽 사이 약 ${Math.round(HULL.bay)} mm (점화층 두 자리와 배터리 포함)</dd><dt>벽과 간격</dt><dd>기판 가장자리에서 ${(M.inner / 2 - D.radius).toFixed(1)} mm</dd><dt>고정 방법</dt><dd>M3 봉 네 개를 위아래 격벽에 연결하고, 격벽을 동체에 나사로 고정</dd><dt>외피</dt><dd>탄소섬유. 전파를 막아서 안테나와 GPS는 플라스틱 포드로 뺐습니다.</dd></dl>
      <h3>바깥에서 보이는 것</h3><p class="dim">누르면 연결과 사용 방법이 나옵니다.</p>${M.items.map((q, i) => `<button class="row" data-i="${i}"><strong>${esc(q.name)}</strong><small>${esc(q.note)}</small></button>`).join('')}
      <h3>조립 순서</h3><ol>${M.steps.map(t => `<li>${esc(t)}</li>`).join('')}</ol>
      <p class="note">구멍과 포드의 크기, 위치는 모두 제안입니다. 탄소섬유는 전기가 통하므로 기판과 배선이 동체 안쪽에 닿지 않게 절연해야 합니다.</p>`,
    buy: () => { let g = ''; const jlc = Object.values(SHOP).filter(p => p.solder === 'jlc').length; return `<h2>전체 부품 목록</h2><p>${Object.keys(SHOP).length}가지 중 ${jlc}가지는 JLCPCB에서 납땜돼 오게 할 예정이고, 나머지는 우리가 사서 조립합니다. 누르면 자세히 나옵니다.</p>
      ${Object.entries(SHOP).map(([k, p]) => `${p.group !== g ? `<h3>${esc(g = p.group)}</h3>` : ''}<button class="row" data-k="${k}"><strong>${esc(p.name)}</strong><span class="tag ${p.solder}">${p.solder === 'jlc' ? 'JLCPCB 납땜' : SOLDER[p.solder].replace('사서 ', '')}</span><small>${esc(p.price)} · ${esc(p.qty)}${p.ok ? '' : ' · 더 확인 필요'}</small></button>`).join('')}
      <p class="note">퓨즈, 전원 선택 회로, 전원층 커패시터, 부저는 회로를 설계하면서 정합니다.</p>`; },
    todo: () => `<h2>아직 정할 것 ${D.todo.length}가지</h2><p>3D에는 제안한 값으로 그려 두었습니다. 정해지면 data/avionics.js를 고칩니다.</p>${D.todo.map(([a, b]) => `<div class="row" style="cursor:default"><strong>${esc(a)}</strong><small>${esc(b)}</small></div>`).join('')}`
  };
  // ---------- 질문창(ask.js)에 넘기는 내용 ----------
  const itemOf = id => M.items.find(q => q.id === id), partOf = id => { const [l, r] = id.split('/'), o = layers.find(q => q.L.id === l); return o && { o, p: o.L.parts.find(q => q.ref === r) }; };
  const shopText = k => { const p = SHOP[k]; return { ...p, solder: SOLDER[p.solder] }; };
  function detail(id) { const [t, k] = [id.slice(0, 1), id.slice(2)];
    if (t === 'k') return SHOP[k] && shopText(k); if (t === 's') { const s = SPOTS.find(q => q.id === k); return s && { name: s.name, why: s.why, how: s.how, care: s.care }; }
    if (t === 'p') { const q = partOf(k); return q?.p && { name: q.p.name, layer: q.o.L.name, ref: q.p.ref, note: q.p.note, size_mm: [q.p.w, q.p.d, q.p.h], mount: MOUNT[q.p.mount], shop: q.p.shop ? q.p.shop.map(shopText) : '제품 미정' }; }
    if (t === 'i') { const q = itemOf(k); return q && { name: q.name, note: q.note, wires: q.wires, use: q.use, ask_to_airframe_team: q.ask, shop: (q.shop || []).map(shopText) }; }
    if (t === 'l') { const o = layers.find(q => q.L.id === k); return o && { name: o.L.name, state: STATE[stateOf(o)], sum: o.L.sum, parts: o.L.parts.map(p => `p:${k}/${p.ref} ${p.name}`) }; } return null; }
  function go(id) { const t = id.slice(0, 1), k = id.slice(2); if (!detail(id)) return false; if (t === 'k') { back = 'layers'; if (mode !== 'bare' || focus) pick(null); let m = null; const f = q => { if (q.userData.key === k) m ||= q; }; layers.forEach(o => o.hard.traverse(f)); rods.traverse(f); pickPiece(k, m); } else if (t === 's') { const s = SPOTS.find(q => q.id === k); pickSpot(s.layer === '*' ? focus || layers.find(o => o.L.id === 'control') : layers.find(o => o.L.id === s.layer), s); } else if (t === 'p') { const q = partOf(k); pick(q.o, q.p); } else if (t === 'i') pickItem(itemOf(k)); else pick(layers.find(o => o.L.id === k)); return true; }
  function nowOn() { const id = piece ? (typeof piece === 'object' ? 's:' + piece.id : 'k:' + piece) : sel ? `p:${focus.L.id}/${sel.ref}` : item ? 'i:' + item.id : focus ? 'l:' + focus.L.id : null; return id && { id, name: detail(id).name }; }
  const brief = () => JSON.stringify({ 층_위에서부터: [...layers].reverse().map(o => ({ id: 'l:' + o.L.id, name: o.L.name, state: STATE[stateOf(o)], sum: o.L.sum, parts: o.L.parts.map(p => `p:${o.L.id}/${p.ref} ${p.name}`) })), 동체_장착: M.items.map(q => `i:${q.id} ${q.name}: ${q.note}`), 구멍과_단자: SPOTS.map(s => `s:${s.id} ${s.name}`), 구매부품: Object.entries(SHOP).map(([k, p]) => `k:${k} ${p.name} (${SOLDER[p.solder]})`), 버스40핀: D.bus, 배터리: D.battery, 규격: { 기판지름_mm: D.radius * 2, 층간격_mm: D.gap, 부품높이한계_mm: D.maxHeight, 선홈: D.slots, 동체안지름_가정_mm: M.inner }, 무선_팀계획서: '922.1 MHz, 대역폭 125 kHz, SF7, 모듈 출력 8 dBm, 안테나 이득을 더한 EIRP 10 dBm 이하, 안테나 케이블 15 cm 이내, 안테나 없이 송신 금지, 안테나 자리 1순위는 비전도성 노즈콘 안', 정할것: D.todo, 지상국과_통신: window.GROUND && JSON.parse(JSON.stringify(window.GROUND.brief()).replace(/"[a-z]:\w+ /g, '"')), 다른_화면: '지상국 3D와 조립 순서, 케이스 치수는 위쪽의 지상국과 통신 버튼을 누르면 나온다' });

  function show(t = tab) {
    tab = t; for (const b of $('tabs').children) b.setAttribute('aria-selected', b.dataset.t === t);
    $('panel').innerHTML = VIEW[t](); $('panel').scrollTop = 0; window.viewer?.onchange?.();
    $('sub').textContent = mode !== 'bare' && !focus ? (mode === 'see' ? '동체를 투명하게 본 모습입니다. 치수는 가정값입니다.' : '로켓 바깥에서 본 모습입니다. 치수는 가정값입니다.') : focus ? `${focus.L.name}만 보는 중입니다.` : '드래그로 돌리고, 휠로 확대하고, 부품을 눌러 보세요.';
  }
  function pick(o, p = null) { item = null; piece = null; const moved = focus !== o || mode !== 'bare'; if (mode !== 'bare') setMode('bare', 1); focus = o; sel = p; mark(); place(); makeTags(); if (moved) look(); show('layers'); }
  let glow = null; function mark() { if (glow) { glow.parent?.remove(glow); glow = null; } if (sel) { const g = focus.parts.children.find(c => c.userData.part === sel); const b = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(-sel.w / 2 - .6, -.1, -sel.d / 2 - .6), new THREE.Vector3(sel.w / 2 + .6, sel.h + (sel.lift || 0) + .6, sel.d / 2 + .6)), 0xe0004d); g.add(glow = b); } wake(); }
  $('tabs').onclick = e => { const t = e.target.dataset.t; item = null; if (piece) { piece = null; mark(); } if (t === 'mount' && mode === 'bare') setMode('see'); applyDemo(); if (t) show(t); };
  for (const m of ['bare', 'see', 'out']) $('m-' + m).onclick = () => { piece = null; mark(); setMode(m); show(m === 'bare' ? (tab === 'mount' ? 'layers' : tab) : 'mount'); };
  let back = 'layers';
  $('panel').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.s) pickSpot(focus, SPOTS[d.s]); else if (d.k) { const from = tab; pickPiece(d.k); back = from; } else if (d.back === 'piece') { piece = null; mark(); show(back); } else if (d.i) pickItem(M.items[d.i]); else if (d.demo) { demo[d.demo] = demo[d.demo] ? 0 : 1; if (still) { Object.assign(now, demo); applyDemo(); } show('mount'); wake(); } else if (d.back === 'mount') { setMode(mode); show('mount'); } else if (d.m) { setMode(d.m, !!item); show('mount'); } else if (d.l) pick(layers[d.l]); else if (d.t) { piece = null; show(d.t); } else if (d.p) pick(focus, focus.L.parts[d.p]);
    else if (d.back === 'all') pick(null); else if (d.back) pick(focus);
    else if (d.c) { const c = D.connectors[d.c], o = layers.find(q => q.L.id === c.layer); pick(o, c.ref ? o.L.parts.find(p => p.ref === c.ref) : null); }
    else if (b.id === 'gput') $('gfile').click(); else if (b.id === 'gdel') { const o = focus; o.note = null; setBoard(o, B[o.L.board] ? B[o.L.board] : planBoard(o.L), !B[o.L.board]); show(); }
  };

  // ---------- 거버 ----------
  async function useGerber(o, buf, name) {
    try {
      const g = await Gerber.read(buf); setBoard(o, g, false);
      const off = Math.abs(g.size[0] - D.radius * 2) > .5 || Math.abs(g.size[1] - D.radius * 2) > .5, m3 = D.holes.filter(h => g.drills.some(d => Math.hypot(d[0] - h[0], d[1] - h[1]) < .1 && Math.abs(d[2] - 3.2) < .15)).length, bus = BUS.filter(h => g.drills.some(d => Math.hypot(d[0] - h[0], d[1] - h[1]) < .1)).length;
      o.note = `${name}: ${g.size.map(v => v.toFixed(1)).join(' × ')} mm. ${off ? '외곽이 공통 규격(지름 85 mm)과 다릅니다. ' : ''}장착 구멍 ${m3}/4개, 버스 구멍 ${bus}/40개가 규격 위치에 있습니다.${g.warn.length ? ' 그리지 못한 것: ' + g.warn.join(', ') + '.' : ''}`;
    } catch (e) { o.note = `${name}을 읽지 못했습니다. ${e.message}`; }
    if (focus === o) show(); wake();
  }
  $('gfile').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f && focus) useGerber(focus, await f.arrayBuffer(), f.name); };
  $('view').ondragover = e => e.preventDefault();
  $('view').ondrop = async e => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (!f) return; if (!focus) { $('sub').textContent = '먼저 층을 하나 고른 뒤 거버 zip을 놓아 주세요.'; return; } useGerber(focus, await f.arrayBuffer(), f.name); };
  for (const o of layers) if (o.L.gerber) fetch(o.L.gerber).then(r => { if (!r.ok) throw Error('파일이 없습니다(' + r.status + ').'); return r.arrayBuffer(); }).then(b => useGerber(o, b, o.L.gerber.split('/').pop())).catch(e => { o.note = `${o.L.gerber}: ${e.message}`; });

  // ---------- 조작 ----------
  $('spread').oninput = e => { if (piece) mark(); spread = e.target.value / 100; if (still) { shown = goal(); place(); } wake(); };
  $('spread').onchange = () => { if (!focus) look(); };
  for (const v of ['iso', 'top', 'side', 'back', 'bottom']) $('v-' + v).onclick = () => look(v);
  const tog = (id, f) => $(id).onclick = e => { const v = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', v); f(v); place(); makeTags(); };
  tog('t-parts', v => on.parts = v); tog('t-cable', v => on.cable = v); tog('t-label', v => on.label = v); tog('t-ign', v => { ign = v; if (v && focus) pick(null); else look(); });
  const ray = new THREE.Raycaster(); let down = null;
  $('gl').addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  $('gl').addEventListener('pointerup', e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return; const r = $('gl').getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
    const hit = ray.intersectObjects(stack.children.filter(c => c.visible), true).find(h => { for (let o = h.object; o; o = o.parent) if (!o.visible || (mode === 'see' && (o === skinMesh || o.userData.shell))) return false; return h.object.isMesh; }); if (!hit) return;
    let p, L, b, h, it, spot, key; for (let o = hit.object; o; o = o.parent) { it ||= o.userData.item; key ||= o.userData.key; if (o.userData.spot !== undefined) spot ||= M.items[o.userData.spot]; h ||= o === hull; p ||= o.userData.part; L ||= o.userData.layer; b ||= o.userData.bat; }
    if (key && !h) { back = 'layers'; let n = 0; if (key === 'header') { const o = layers.find(q => q.L === L), q = o.g.worldToLocal(hit.point.clone()); n = 1 + BUS.reduce((b, c, i) => Math.hypot(c[0] - q.x, c[1] + q.z) < Math.hypot(BUS[b][0] - q.x, BUS[b][1] + q.z) ? i : b, 0); } pickPiece(key, hit.object, n); } else if (h || it) { const q = it || spot; q ? pickItem(q) : show('mount'); } else if (b) { piece = null; mark(); show('power'); } else if (L) { const o = layers.find(q => q.L === L), s = p ? null : spotAt(o, hit.point); if (s) pickSpot(o, s.s, s.x, s.y); else pick(o, p || null); }
  });
  new ResizeObserver(() => { const w = $('view').clientWidth, h = $('view').clientHeight; gl.setSize(w, h, false); cam.aspect = w / h; pad[0] = document.querySelector('header').offsetHeight + $('concept').offsetHeight + 24; pad[1] = $('bar').offsetHeight + 24; cam.setViewOffset(w, h, 0, (pad[1] - pad[0]) / 2, w, h); if (!ready) { ready = 1; look(); if (ease.on) ease.t = 1; } wake(); }).observe($('view')); let ready = 0;
  function tick() {
    requestAnimationFrame(tick);
    const want = goal(); if (Math.abs(want - shown) > .002) { shown += (want - shown) * .22; if (Math.abs(want - shown) <= .002) shown = want; place(); }
    for (const k in demo) if (now[k] !== demo[k]) { now[k] += (demo[k] - now[k]) * .14; if (Math.abs(now[k] - demo[k]) < .01) now[k] = demo[k]; applyDemo(); }
    if (ease.on) { ease.t = Math.min(1, ease.t + .045); const k = 1 - (1 - ease.t) ** 3; cam.position.lerpVectors(ease.p0, ease.p1, k); orbit.target.lerpVectors(ease.t0, ease.t1, k); if (ease.t >= 1) ease.on = 0; wake(); }
    orbit.update(); if (!isDirty()) return; clean(); gl.render(scene, cam); if (tags.length) putTags();
  }
  applyDemo(); place(); makeTags(); show(); tick();
  document.fonts?.ready.then(() => { for (const o of layers) if (!o.note) setBoard(o, B[o.L.board] ? B[o.L.board] : planBoard(o.L), !B[o.L.board]); makeTags(); });
  window.viewer = { detail, go, now: nowOn, brief, pickSpot, SPOTS, pickPiece, SHOP, cam, setMode, pickItem, M, demo, spots, polar, HULL, layers, useGerber, pick, look, D };
}
