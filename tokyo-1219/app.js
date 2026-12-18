/* TravelPlan: tokyo-1219, same renderer as tokyo-1212. */
'use strict';
const TRIP = "tokyo-1219-2026";
const kindLabel = {"bus": "巴士", "train": "電車", "sight": "景點", "night": "點燈", "meal": "用餐", "hotel": "住宿", "event": "活動", "free": "步行"};
const days = [
  {
    "date": "2026-12-19",
    "tab": "12/19 六",
    "title": "日比谷復仇者聖誕樹 → 台場煙火 → 濱離宮 teamLab",
    "note": "16:00 日比谷集合就好，正好趕上復仇者主題聖誕樹點燈與整點特別演出。之後簡單晚餐、搭ゆりかもめ去台場看19:00音樂煙火，再回汐留逛濱離宮 teamLab 夜間展。⚠ teamLab 必須事先上官方站買指定時段票，現場無售票！",
    "events": [
      [
        "16:00",
        "16:10",
        "🎄 日比谷集合",
        "16:00 在日比谷站／東京中城日比谷（東京ミッドタウン日比谷）入口集合就好，不用提早。集合點正好趕上點燈開始與整點特別演出，先看完再逛。筑波同事、東大朋友都歡迎一起！",
        "event",
        "東京ミッドタウン日比谷"
      ],
      [
        "16:10",
        "17:00",
        "🦸 復仇者聯盟主題聖誕樹＋日比谷市集",
        "日比谷ステップ広場「『アベンジャーズ／ドゥームズデイ』presents HIBIYA Magic Time SQUARE 2026」：約8m復仇者主題聖誕樹、原創飾品與復仇者道具裝飾，16:00–23:00點燈，16:00–22:30每30分鐘約90秒音樂燈光特別演出，BGM是MARVEL歌單。電影《復仇者聯盟：末日之戰》12/18上映，12/19剛好開幕週末！再逛室內聖誕市集（營業至19:00）與日比谷仲通燈飾。",
        "night",
        "東京ミッドタウン日比谷",
        null,
        "img/hibiya.svg"
      ],
      [
        "17:00",
        "17:40",
        "🍽️ 簡單晚餐（日比谷／新橋）",
        "日比谷或新橋周邊簡單吃，定食、拉麵皆可，¥1,500–2,500／人。不要吃太久，17:40前出發往新橋站。",
        "meal",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:40",
        "17:50",
        "🚶 步行前往新橋站",
        "日比谷步行到新橋站ゆりかもめ月台，預留人潮時間，IC卡先準備好。",
        "free",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:50",
        "18:05",
        "🚃 新橋 → 台場（ゆりかもめ）",
        "約17:45–18:00之間搭ゆりかもめ往台場，車程約13–15分鐘。靠海側座位可看彩虹大橋夜景。",
        "train",
        "お台場海浜公園"
      ],
      [
        "18:05",
        "19:00",
        "🌉 台場海濱公園卡位",
        "建議18:15前到海濱步道卡位，自由女神像外海方向視野最好。海風大、體感冷，帽子手套圍巾都戴好，熱飲先買。",
        "sight",
        "お台場海浜公園",
        null,
        "img/fireworks.svg"
      ],
      [
        "19:00",
        "19:05",
        "🎆 台場音樂煙火",
        "19:00施放5分鐘，音樂同步煙火。拍完照不要久留，馬上往車站移動。",
        "event",
        "お台場海浜公園"
      ],
      [
        "19:05",
        "19:20",
        "🚶 散場移動往車站",
        "避人潮小提醒：煙火一結束立刻走，往東京國際郵輪碼頭站（船の科学館方向）通常比台場站人少；不要在海濱步道停留拍照。",
        "free",
        "東京国際クルーズターミナル駅",
        "散場人潮多，跟緊隊伍、不要逆向"
      ],
      [
        "19:20",
        "19:35",
        "🚃 台場 → 汐留（ゆりかもめ）",
        "搭回汐留站約13分鐘。買19:30時段的人要更早離場、加快腳步；20:00時段時間較寬裕，推薦20:00。",
        "train",
        "汐留駅 ゆりかもめ"
      ],
      [
        "19:35",
        "19:45",
        "🚶 汐留站步行到濱離宮入口",
        "出站步行5–7分鐘到濱離宮入口。入口與購票QR code先開好，指定時段內入場。",
        "free",
        "浜離宮恩賜庭園"
      ],
      [
        "19:45",
        "21:15",
        "✨ 濱離宮 teamLab 夜間展",
        "預訂19:30或20:00入場時段（推薦20:00）。成人¥2,500，指定時段線上預約、現場無售票；官方票入場前可取消／改期最多3次。最終入場20:30，21:15閉園。",
        "night",
        "浜離宮恩賜庭園",
        "⚠ 務必事先上官方站買票，現場買不到！",
        "img/teamlab.svg"
      ],
      [
        "21:15",
        "21:30",
        "🚉 閉園・自由解散",
        "汐留／浜松町方向解散。回筑波：JR往東京／秋葉原轉TX，或汐留搭大江戶線轉乘，依當日班次。",
        "free",
        "汐留駅 ゆりかもめ"
      ]
    ]
  }
];
const places = {"東京ミッドタウン日比谷": [35.6745, 139.7595], "日比谷仲通り 東京": [35.6736, 139.7583], "新橋駅 ゆりかもめ": [35.6662, 139.7583], "お台場海浜公園": [35.6305, 139.7765], "東京国際クルーズターミナル駅": [35.625, 139.7748], "汐留駅 ゆりかもめ": [35.6626, 139.7603], "浜離宮恩賜庭園": [35.6597, 139.7633]};
const checklist = [["teamLab 官方站買票", "19:30或20:00時段，成人¥2,500，現場無售票"], ["查天氣及煙火公告", "海風大，確認是否施放"], ["保暖衣物、帽子手套、行動電源", "海濱與夜間戶外"], ["交通IC卡及回程班次", "依當日查詢"]];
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
    ? link(dirUrl(place, leg.prev, legMode(kind, leg.prev, place)), '🧭 上一站 → 這站', 'map alt') : '';
  return `<li class="ev k-${esc(kind)}${isNow ? ' now' : ''}"${leg.no ? ` data-stop="${leg.no}"` : ''}>
    <div class="ev-time"><b>${esc(from)}</b><span>${esc(to)}</span>
      ${leg.no ? `<button type="button" class="stop" data-stop="${leg.no}" aria-label="在地圖上看第 ${leg.no} 站所在路段">${leg.no}</button>` : ''}</div>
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
  '&dirflg=' + (g.mode === 'walking' ? 'w' : 'r') + '&hl=zh-TW&output=embed';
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
    ${next ? `<p class="go">${link(dirUrl(next, null, 'transit'), `🧭 從我現在位置 → ${esc(next)}`, 'map go-btn')}</p>` : ''}
    ${hasMap ? `<section class="gbox" id="gbox">
      <div class="segs" id="segs" role="group" aria-label="選擇路段"></div>
      <iframe id="gmap" class="gmap" title="Google 地圖路線" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <p class="seg-path" id="seg-path"></p>
      <a class="map go-btn" id="seg-open" target="_blank" rel="noopener">在 Google Maps 開啟這段 ↗</a>
      <p class="muted">🚶＝同一區走路的幾站（多站步行路線）　🚃＝搭車（大眾運輸）。數字是行程左邊的站號，點站號會切到所在路段。</p>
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
