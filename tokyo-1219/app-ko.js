/* TravelPlan: tokyo-1219, same renderer as tokyo-1212. */
'use strict';
const TRIP = "tokyo-1219-2026";
const kindLabel = {"bus": "버스", "train": "전철", "sight": "명소", "night": "일루미네이션", "meal": "저녁 식사", "hotel": "호텔", "event": "행사", "free": "도보"};
const days = [
  {
    "date": "2026-12-19",
    "tab": "토 12/19",
    "title": "히비야 어벤져스 트리 → 오다이바 불꽃 → 하마리큐 teamLab",
    "note": "16:00 정각에 히비야에서 만나요. 어벤져스 크리스마스 트리 점등과 정각 특별 공연에 딱 맞습니다. 간단히 저녁을 먹고 유리카모메로 오다이바에 가서 19:00 음악 불꽃을 보고, 시오도메로 돌아와 하마리큐 teamLab 야간 전시를 봅니다. ⚠ teamLab 티켓은 공식 사이트에서 사전 구매 필수, 현장 판매 없음!",
    "events": [
      [
        "16:00",
        "16:10",
        "🎄 히비야에서 집합",
        "16:00 정각에 히비야역/도쿄 미드타운 히비야 입구에서 만나요. 일찍 오실 필요 없이 점등과 정각 특별 공연을 바로 볼 수 있습니다. 쓰쿠바 동료와 도쿄대 친구 모두 환영해요!",
        "event",
        "東京ミッドタウン日比谷"
      ],
      [
        "16:10",
        "17:00",
        "🦸 어벤져스 크리스마스 트리와 히비야 마켓",
        "히비야 스텝 플라자: 「어벤져스: 둠스데이 presents HIBIYA Magic Time SQUARE 2026」. 약 8m 높이의 어벤져스 테마 크리스마스 트리에 오리지널 오너먼트와 어벤져스 소품 장식이 달려 있고, 16:00–23:00 점등되며, 30분마다 약 90초간 MARVEL 플레이리스트와 함께하는 음악・빛 특별 공연(16:00–22:30)이 열립니다. 영화가 12/18 개봉이라 12/19는 개봉 주말이에요! 이후 실내 크리스마스 마켓(19:00까지)과 히비야 나카도리 일루미네이션을 둘러봅니다.",
        "night",
        "東京ミッドタウン日比谷",
        null,
        "img/hibiya.svg"
      ],
      [
        "17:00",
        "17:40",
        "🍽️ 간단한 저녁 식사 (히비야/신바시)",
        "히비야나 신바시 근처에서 정식이나 라멘으로 가볍게 먹어요. 1인당 ¥1,500–2,500 정도. 짧게 먹고 17:40까지 신바시역으로 출발합니다.",
        "meal",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:40",
        "17:50",
        "🚶 신바시역으로 도보 이동",
        "신바시 유리카모메 승강장으로 걸어갑니다. 인파를 감안해 여유를 두고, 교통카드를 미리 준비해 주세요.",
        "free",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:50",
        "18:05",
        "🚃 신바시 → 오다이바 (유리카모메)",
        "17:45–18:00 사이에 유리카모메를 타고 오다이바로 갑니다. 약 13–15분 소요. 바다 쪽 좌석에서는 레인보우 브리지 야경을 볼 수 있어요.",
        "train",
        "お台場海浜公園"
      ],
      [
        "18:05",
        "19:00",
        "🌉 오다이바 해변공원에서 자리 잡기",
        "18:15 전에 해변 산책로에 도착하는 것을 목표로 해요. 자유의 여신상 쪽 전망이 가장 좋습니다. 바닷바람이 세니 모자, 장갑, 목도리를 챙기고 따뜻한 음료도 먼저 사 두세요.",
        "sight",
        "お台場海浜公園",
        null,
        "img/fireworks.svg"
      ],
      [
        "19:00",
        "19:05",
        "🎆 오다이바 음악 불꽃",
        "19:00부터 음악에 맞춘 5분간의 불꽃이 펼쳐집니다. 끝나면 바로 역으로 이동해요.",
        "event",
        "お台場海浜公園"
      ],
      [
        "19:05",
        "19:20",
        "🚶 행사 후 역으로 이동",
        "인파 팁: 불꽃이 끝나는 즉시 출발하세요. 도쿄국제크루즈터미널역이 다이바역보다 보통 덜 붐빕니다. 산책로에서 사진 찍느라 머무르지 마세요.",
        "free",
        "東京国際クルーズターミナル駅",
        "행사 후 인파 주의, 일행과 함께 이동하세요"
      ],
      [
        "19:20",
        "19:35",
        "🚃 오다이바 → 시오도메 (유리카모메)",
        "시오도메까지 약 13분 걸립니다. 19:30 입장 시간대는 빠듯하니 일찍 출발해 빠르게 걸어야 하고, 20:00 시간대가 여유 있어 추천합니다.",
        "train",
        "汐留駅 ゆりかもめ"
      ],
      [
        "19:35",
        "19:45",
        "🚶 시오도메에서 하마리큐 입구까지 도보",
        "역에서 걸어서 5–7분 거리입니다. 티켓 QR 코드를 준비해 주세요. 예약한 시간대 안에 입장합니다.",
        "free",
        "浜離宮恩賜庭園"
      ],
      [
        "19:45",
        "21:15",
        "✨ 하마리큐 teamLab 야간 전시",
        "19:30 또는 20:00 입장 시간대를 예약하세요 (20:00 추천). 성인 ¥2,500, 지정 시간대 온라인 예약만 가능하며 현장 판매는 없습니다. 공식 티켓은 입장 전까지 취소/시간 변경이 최대 3회까지 가능합니다. 마지막 입장 20:30, 폐장 21:15.",
        "night",
        "浜離宮恩賜庭園",
        "⚠ 공식 사이트에서 사전 구매 필수, 현장 판매 없음!",
        "img/teamlab.svg"
      ],
      [
        "21:15",
        "21:30",
        "🚉 해산 및 귀가",
        "시오도메/하마마츠초 방향으로 해산합니다. 쓰쿠바 방면은 JR로 도쿄/아키하바라까지 가서 TX로 갈아타거나, 시오도메에서 오에도선을 이용하세요. 실시간 시간표를 확인해 주세요.",
        "free",
        "汐留駅 ゆりかもめ"
      ]
    ]
  }
];
const places = {"東京ミッドタウン日比谷": [35.6745, 139.7595], "日比谷仲通り 東京": [35.6736, 139.7583], "新橋駅 ゆりかもめ": [35.6662, 139.7583], "お台場海浜公園": [35.6305, 139.7765], "東京国際クルーズターミナル駅": [35.625, 139.7748], "汐留駅 ゆりかもめ": [35.6626, 139.7603], "浜離宮恩賜庭園": [35.6597, 139.7633]};
const checklist = [["공식 사이트에서 teamLab 티켓 구매", "19:30 또는 20:00 시간대, 성인 ¥2,500, 현장 판매 없음"], ["날씨와 불꽃 행사 공지 확인", "바닷바람 주의, 행사 개최 여부 확인"], ["따뜻한 옷, 모자, 장갑, 보조배터리", "해변과 야간 야외 일정"], ["교통카드와 귀가 전철 확인", "실시간 시간표 확인"]];
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GM = 'https://www.google.com/maps/';
const mapUrl = q => GM + 'search/?api=1&query=' + encodeURIComponent(q);
/* No origin => Google Maps starts from the phone's current location. */
const dirUrl = (to, from, mode) => GM + 'dir/?api=1' + (from ? '&origin=' + encodeURIComponent(from) : '') +
  '&destination=' + encodeURIComponent(to) + '&travelmode=' + mode;
/* Two names for one spot (e.g. 南禅寺 京都 / 南禅寺 三門) count as the same place. */
const same = (a, b) => a === b || (!!places[a] && String(places[a]) === String(places[b]));
const link = (href, text, cls = 'map') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${text}</a>`;

/* Current Tokyo time as "YYYY-MM-DD HH:MM" for string comparison. */
function tokyoNow() {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Tokyo', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false})
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day} ${p.hour === '24' ? '00' : p.hour}:${p.minute}`;
}

/* One pass over the day: previous place for each event, and numbered stops
 * (events with coordinates; a repeat of the same place in a row is one stop). */
function legs(d) {
  let prev = null, n = 0;
  return d.events.map(e => {
    const place = e[5], leg = {prev, no:0};
    if (place && places[place] && !same(place, prev)) leg.no = ++n;
    if (place) prev = place;
    return leg;
  });
}

function renderTabs(active) {
  $('#tabs').innerHTML = days.map((d, i) =>
    `<button type="button" role="tab" aria-selected="${i === active}" data-i="${i}">${esc(d.tab)}</button>`).join('');
  $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => show(Number(b.dataset.i)));
}

function renderEvent(d, e, leg, now) {
  const [from, to, title, desc, kind, place, flag, img] = e;
  const isNow = now >= `${d.date} ${from}` && now < `${d.date} ${to}`;
  const nav = place && leg.prev && !same(place, leg.prev)
    ? link(dirUrl(place, leg.prev, legMode(kind, leg.prev, place)), '🧭 이전 장소에서 여기로', 'map alt') : '';
  return `<li class="ev k-${esc(kind)}${isNow ? ' now' : ''}"${leg.no ? ` data-stop="${leg.no}"` : ''}>
    <div class="ev-time"><b>${esc(from)}</b><span>${esc(to)}</span>
      ${leg.no ? `<button type="button" class="stop" data-stop="${leg.no}" aria-label="${leg.no}번 정류장 경로 보기">${leg.no}</button>` : ''}</div>
    <div class="ev-body">
      ${img ? `<img class="ev-img" src="${esc(img)}" alt="${esc(title)}" loading="lazy">` : ''}
      <div class="ev-head"><h3>${esc(title)}</h3><span class="tag">${esc(kindLabel[kind] || '')}</span></div>
      <p>${esc(desc)}</p>
      ${flag ? `<p class="flag">⚠ ${esc(flag)}</p>` : ''}
      ${place ? `<div class="btns">${link(mapUrl(place), '📍 Google Maps')}${nav}</div>` : ''}
    </div>
  </li>`;
}

/* Next event with a place: the one running now or the next to start; before the day, its first. */
function nextPlace(d, now) {
  const e = d.events.find(e => e[5] && now < `${d.date} ${e[1]}`);
  return e ? e[5] : null;
}

/* Train/bus legs ride; anything within 1.5 km, or marked free, walks. */
const km = ([a, b], [c, d]) => Math.hypot(a - c, (b - d) * Math.cos(a * Math.PI / 180)) * 111;
function legMode(kind, from, to) {
  if (kind === 'train' || kind === 'bus') return 'transit';
  if (kind === 'free') return 'walking';
  return places[from] && places[to] && km(places[from], places[to]) < 1.5 ? 'walking' : 'transit';
}

/* The day as Google Maps can draw it: runs of walked stops (one multi-stop walking route)
 * joined by rides (one two-point transit route). Same rule as the per-card button. */
function segments(d, ls) {
  const stops = d.events.map((e, j) => ({place:e[5], kind:e[4], no:ls[j].no})).filter(s => s.no);
  const out = [];
  let walk = stops.slice(0, 1);
  const flush = () => { if (walk.length > 1) out.push({mode:'walking', pts:walk}); };
  stops.slice(1).forEach((s, i) => {
    const prev = stops[i];
    if (legMode(s.kind, prev.place, s.place) === 'walking') return walk.push(s);
    flush();
    out.push({mode:'transit', pts:[prev, s]});
    walk = [s];
  });
  flush();
  return out;
}

const segLabel = g => (g.mode === 'walking' ? '🚶 ' : '🚃 ') +
  (g.pts.length > 2 ? `${g.pts[0].no}–${g.pts.at(-1).no}` : `${g.pts[0].no}→${g.pts[1].no}`);
/* Keyless legacy embed: saddr/daddr with "+to:" stops; dirflg w = walk, r = transit. */
const embedUrl = g => 'https://www.google.com/maps?saddr=' + encodeURIComponent(g.pts[0].place) +
  '&daddr=' + g.pts.slice(1).map(p => encodeURIComponent(p.place)).join('+to:') +
  '&dirflg=' + (g.mode === 'walking' ? 'w' : 'r') + '&hl=ko&output=embed';
const openUrl = g => dirUrl(g.pts.at(-1).place, g.pts[0].place, g.mode) +
  (g.pts.length > 2 ? '&waypoints=' + g.pts.slice(1, -1).map(p => encodeURIComponent(p.place)).join('%7C') : '');

let segs = [];
function pickSeg(k) {
  const g = segs[k];
  if (!g) return;
  $('#gmap').src = embedUrl(g);
  $('#seg-open').href = openUrl(g);
  $('#seg-path').textContent = g.pts.map(p => `${p.no}. ${p.place}`).join(' → ');
  $('#segs').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', Number(b.dataset.k) === k));
}

/* A stop's segment: the walk it belongs to, else the ride that reaches it. */
function segOf(no) {
  const has = g => g.pts.some(p => p.no === no);
  const w = segs.findIndex(g => g.mode === 'walking' && has(g));
  return w >= 0 ? w : segs.findIndex(has);
}

/* Open on the segment of the stop running now (or next); otherwise the first. */
function renderSegs(d, ls, now) {
  segs = segments(d, ls);
  $('#segs').innerHTML = segs.map((g, k) => `<button type="button" data-k="${k}">${segLabel(g)}</button>`).join('');
  $('#segs').querySelectorAll('button').forEach(b => b.onclick = () => pickSeg(Number(b.dataset.k)));
  const j = d.events.findIndex((e, j) => ls[j].no && now < `${d.date} ${e[1]}`);
  pickSeg(Math.max(0, j < 0 ? 0 : segOf(ls[j].no)));
}

function show(i) {
  const d = days[i], now = tokyoNow(), ls = legs(d);
  const hasMap = segments(d, ls).length > 0, next = nextPlace(d, now);
  renderTabs(i);
  $('#day').innerHTML = `<h2>${esc(d.title)}</h2><p class="day-note">${esc(d.note)}</p>
    ${next ? `<p class="go">${link(dirUrl(next, null, 'transit'), `🧭 내 위치에서 → ${esc(next)}`, 'map go-btn')}</p>` : ''}
    ${hasMap ? `<section class="gbox" id="gbox">
      <div class="segs" id="segs" role="group" aria-label="경로 선택"></div>
      <iframe id="gmap" class="gmap" title="Google Maps 경로" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <p class="seg-path" id="seg-path"></p>
      <a class="map go-btn" id="seg-open" target="_blank" rel="noopener">Google Maps에서 경로 열기 ↗</a>
      <p class="muted">🚶 도보 경로 · 🚃 대중교통. 정류장 번호를 누르면 해당 구간 경로를 선택할 수 있습니다.</p>
    </section>` : ''}
    <ol class="timeline">${d.events.map((e, j) => renderEvent(d, e, ls[j], now)).join('')}</ol>`;
  if (hasMap) renderSegs(d, ls, now);
  $('#day').querySelectorAll('button.stop').forEach(b => b.onclick = () => {
    pickSeg(segOf(Number(b.dataset.stop)));
    $('#gbox').scrollIntoView({behavior:'smooth', block:'start'});
  });
  history.replaceState(null, '', '#day-' + (i + 1));
  $('#day').querySelector('.now')?.scrollIntoView({block:'center'});
}

function renderChecklist() {
  const key = i => `${TRIP}_check_${i}`;
  const get = i => { try { return localStorage.getItem(key(i)) === '1'; } catch (_) { return false; } };
  $('#checks').innerHTML = checklist.map(([t, s], i) =>
    `<label class="check"><input type="checkbox" data-i="${i}" ${get(i) ? 'checked' : ''}><span><b>${esc(t)}</b><small>${esc(s)}</small></span></label>`).join('');
  $('#checks').querySelectorAll('input').forEach(c => c.onchange = () => {
    try { localStorage.setItem(key(c.dataset.i), c.checked ? '1' : '0'); } catch (_) {}
  });
}

/* Open the day matching today's Tokyo date, else the hash, else day 1. */
function initialDay() {
  const m = location.hash.match(/^#day-(\d)$/);
  if (m && days[m[1] - 1]) return m[1] - 1;
  const today = tokyoNow().slice(0, 10);
  const i = days.findIndex(d => d.date === today);
  return i < 0 ? 0 : i;
}

renderChecklist();
show(initialDay());
