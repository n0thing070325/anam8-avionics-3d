// 옆에서 바로 물어보는 창. claude.ai에서 열면 보는 사람의 Claude로 답하고, 다른 곳에서는 여는 링크를 보여 준다
{
  const $ = id => document.getElementById(id), v = window.viewer, HOME = 'https://claude.ai/artifact/EBRNK16MJEHQSofRDQHVvc';
  const log = []; let sample = null, web = false, busy = null;
  const RULES = `너는 고려대학교 로켓 동아리 고로켓의 ANAM8 에비오닉스와 지상국 3D 화면 옆에서 팀원 질문에 답하는 도우미다.
- 한국어로, 전자를 처음 배우는 사람도 알 수 있게 짧고 쉽게 답한다. 보통 2~6문장. 순서가 있으면 1. 2. 3.으로 쓴다. 마크다운 기호(**, #, 표)는 쓰지 않는다.
- 아래 설계 자료를 먼저 따른다. 자료에 없는 것은 일반 지식임을 밝히고, 팀이 아직 안 정한 것은 "아직 정해지지 않았습니다"라고 말한다. 값이나 재고를 지어내지 않는다.
- 전원, 배터리, 점화, 무선 송신처럼 위험할 수 있는 일은 조심할 점을 한 문장으로 붙인다. 점화 회로의 구체적인 설계는 점화 담당에게 물어보라고 한다.
- "이거", "얘"는 지금 화면에서 고른 것을 뜻한다.
- 이 화면은 개념도라서 치수와 위치가 바뀔 수 있다. 가격과 재고는 ${window.SHOP_DATE}에 확인한 값이다.`;
  const context = tools => `${RULES}\n${tools ? '- 부품의 자세한 내용(구매처, 가격, 재고, 사용 방법)이 필요하면 get_details로 읽는다. 위치를 묻거나 보여 주면 이해가 쉬울 때는 show_in_3d로 3D 화면에서 가리킨다.\n' : '- 필요하면 웹에서 찾는다.\n'}\n[설계 자료]\n${v.brief()}`;
  const TOOLS = [
    { name: 'get_details', description: '설계 자료의 id들로 자세한 내용을 읽는다. 한 번에 최대 6개.', inputSchema: { type: 'object', properties: { ids: { type: 'array', items: { type: 'string' } } }, required: ['ids'] }, execute: ({ ids }) => (ids || []).slice(0, 6).map(id => ({ id, detail: v.detail(id) || '그런 id가 없습니다' })) },
    { name: 'show_in_3d', description: '3D 화면에서 해당 부품, 기둥, 구멍, 포드를 골라 강조한다.', inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] }, execute: ({ id }) => v.go(id) ? '화면에 표시했습니다' : '그런 id가 없습니다' }
  ];
  const link = (u, t) => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t; return a; };
  function fill(el, text) { el.textContent = ''; for (const s of String(text).split(/(https:\/\/[^\s)\]"'<>]+)/)) el.append(/^https:\/\//.test(s) ? link(s, s) : s); }
  function bubble(who, text) { const p = document.createElement('div'); p.className = who; fill(p, text); $('chat').append(p); $('chat').hidden = false; $('chat').scrollTop = 1e6; return p; }
  function redraw() { $('chat').textContent = ''; $('chat').hidden = !log.length; for (const m of log) bubble(m.role === 'user' ? 'me' : 'ai', m.shown || m.content); $('clear').hidden = !log.length; }
  function subject() { const n = v.now(); $('about').textContent = n ? `지금 고른 것: ${n.name}` : '화면에서 부품을 고르고 물어보면 더 정확합니다.'; }
  async function ask(q) {
    q = q.trim(); if (!q || busy || !sample) return; const n = v.now(), useWeb = web && $('web').checked;
    const content = `${n ? `[지금 화면에서 고른 것]\n${JSON.stringify({ id: n.id, ...v.detail(n.id) })}\n\n` : ''}[질문]\n${q}`;
    log.push({ role: 'user', content, shown: q }); bubble('me', q); const el = bubble('ai', '생각하는 중…'); $('q').value = ''; busy = new AbortController(); $('send').textContent = '멈추기'; $('clear').hidden = false;
    let last = '';
    try {
      const past = log.slice(-9); while (past[0].role !== 'user') past.shift();
      const msgs = past.map((m, i) => ({ role: m.role, content: i ? (m.role === 'user' && i < past.length - 1 ? `[질문]\n${m.shown}` : m.content) : `${context(!useWeb)}\n\n${i === past.length - 1 ? m.content : `[질문]\n${m.shown}`}` }));
      const r = await sample(msgs, { cache: false, signal: busy.signal, onText: ({ text }) => { last = text; fill(el, text); $('chat').scrollTop = 1e6; }, ...(useWeb ? { webSearch: true } : { tools: TOOLS }) });
      const text = (r.text || last || '답을 받지 못했습니다. 다시 물어봐 주세요.') + (r.truncated ? '\n(답이 길어서 잘렸습니다. "이어서"라고 물어보세요.)' : ''); fill(el, text); log.push({ role: 'assistant', content: text });
      const src = (r.sources || []).filter(s => /^https?:\/\//.test(s.url)).slice(0, 5); if (src.length) { const s = document.createElement('small'); s.append('찾아본 곳: '); src.forEach((k, i) => { if (i) s.append(', '); s.append(link(k.url, k.title || k.url)); }); el.append(document.createElement('br'), s); }
    } catch (e) {
      if (busy.signal.aborted && last) log.push({ role: 'assistant', content: last }); else { log.pop(); if (!$('q').value) $('q').value = q; }
      fill(el, busy.signal.aborted ? (last || '멈췄습니다.') : e?.code === 'rate_limited' ? 'Claude 사용량을 다 썼습니다. 조금 뒤에 다시 물어봐 주세요.' : e?.code === 'not_granted' ? '이 페이지가 Claude를 쓰도록 허락해야 답할 수 있습니다. 다시 물어보면 허락 창이 나옵니다.' : '답을 받지 못했습니다. 잠시 뒤 다시 물어봐 주세요.');
    }
    busy = null; $('send').textContent = '물어보기'; $('chat').scrollTop = 1e6;
  }
  $('askform').onsubmit = e => { e.preventDefault(); busy ? busy.abort() : ask($('q').value); };
  $('q').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (!busy) ask($('q').value); } };
  $('hints').onclick = e => { const b = e.target.closest('button'); if (b) ask(b.textContent); };
  $('clear').onclick = () => { if (busy) busy.abort(); log.length = 0; redraw(); };
  $('copy').onclick = async () => { const n = v.now(); try { await navigator.clipboard.writeText(`${context(false)}\n${n ? `\n[지금 고른 것]\n${JSON.stringify(v.detail(n.id))}\n` : ''}\n[질문]\n`); $('copy').textContent = '복사했습니다'; } catch { $('copy').textContent = '복사하지 못했습니다'; } setTimeout(() => $('copy').textContent = '설계 내용 복사', 2500); };
  $('home').href = HOME; v.onchange = subject; subject();
  const mode = m => { $('askform').hidden = m !== 'on'; $('askoff').hidden = m !== 'off'; $('askwait').hidden = m !== 'wait'; };
  if (!window.claude?.use) mode('off'); else {
    mode('wait');
    Promise.resolve(window.claude.use('sample')).then(async s => { sample = s; mode(s ? 'on' : 'off'); if (s) { try { web = !!(await s.limits()).webSearch; } catch { web = false; } $('webbox').hidden = !web; } }).catch(() => mode('off'));
    const hot = window.claude.hot; hot?.snapshot?.(() => ({ q: $('q').value, log })); hot?.ready?.(d => { if (d?.log?.length) { log.push(...d.log); redraw(); } if (d?.q) $('q').value = d.q; });
  }
}
