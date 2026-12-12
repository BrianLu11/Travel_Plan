/* TravelPlan skill: copied kansai-1122 renderer; trip-specific data. */
'use strict';
const TRIP = "tokyo-1212-2026";
const kindLabel = {"bus":"巴士","train":"電車","sight":"景點","night":"點燈","meal":"用餐","hotel":"住宿","event":"活動","free":"步行"};
const days = [
  {
    "date": "2026-12-12",
    "tab": "12/12 六",
    "title": "表參道 → 青之洞窟 → 澀谷晚餐 → 目黑川",
    "note": "16:30 表參道站旁石燈籠集合，先看表參道燈飾大道，再步行往青之洞窟。點燈免費至22:00。晚餐在澀谷，白天雪靴購物自行安排。",
    "events": [
      [
        "16:30",
        "16:40",
        "🏮 表參道站旁・石燈籠集合",
        "石燈籠（いしどうろう）：表參道站旁、表參道交差點附近的歷史地標，認這顆石燈籠集合，不會站錯角落。",
        "event",
        "石燈籠 表参道"
      ],
      [
        "16:40",
        "17:10",
        "✨ 表參道燈飾大道",
        "表参道（おもてさんどう）櫸木大道點燈：沿大道往原宿方向慢慢走，兩側金色燈海約1公里，邊走邊拍。",
        "night",
        "表参道 東京",
        null,
        "https://s3-ap-northeast-1.amazonaws.com/thegate/2020/11/06/11/41/37/omotesando_illumination.jpg"
      ],
      [
        "17:10",
        "17:25",
        "🚶 往代代木公園",
        "經神宮橋（じんぐうばし）往代代木公園ケヤキ並木，預留步行及人潮時間。",
        "free",
        "代々木公園 ケヤキ並木 渋谷"
      ],
      [
        "17:25",
        "18:00",
        "🔵 青之洞窟",
        "青の洞窟（あおのどうくつ）：代々木公園ケヤキ並木（よよぎこうえん），2026 新增 THE BLUE TREE。免費，17:00–22:00。",
        "night",
        "代々木公園 ケヤキ並木 渋谷",
        null,
        "https://tabibei.com/wp-content/uploads/2025/11/sibuya-aonodoukutsu.jpg"
      ],
      [
        "18:00",
        "18:15",
        "🚶 返回澀谷公園通",
        "沿原路往渋谷PARCO（餐廳樓層可作備案），避開過遠的餐廳。",
        "free",
        "渋谷PARCO 東京"
      ],
      [
        "18:15",
        "19:15",
        "🍽️ 澀谷晚餐",
        "公園通、PARCO 或澀谷站周邊，定食、拉麵、日式料理皆可。¥1,500–2,500／人。餐廳、集合出口及人數待確認，未訂位。",
        "meal",
        "渋谷PARCO 東京",
        null,
        "https://www.shibuyabunka.com/img/blog/1449642915/1449644599.jpg"
      ],
      [
        "19:15",
        "19:25",
        "🚶 前往 JR 澀谷站",
        "渋谷駅（しぶやえき），預留步行及人潮時間。",
        "free",
        "JR 渋谷駅 東京"
      ],
      [
        "19:25",
        "19:40",
        "🚃 澀谷 → 五反田",
        "JR 山手線内回り（やまのてせん），品川方向，經恵比寿與目黒，車程約8–10分鐘；實際班次依當日。",
        "train",
        "JR 五反田駅 東京"
      ],
      [
        "19:40",
        "20:10",
        "🌸 五反田親水廣場・光之漣漪",
        "五反田ふれあい水辺広場（ごたんだふれあいみずべひろば），東五反田2-9。粉紅冬季櫻花、互動藝術ひかりの波紋（預定至12/31）。",
        "night",
        "五反田ふれあい水辺広場 品川区",
        null,
        "https://shinagawa-kanko.or.jp/wp-content/uploads/2022/10/5c134fb621ad53eba484fa6bf2d76b85.jpg"
      ],
      [
        "20:10",
        "20:50",
        "✨ 目黑川冬季櫻花",
        "目黒川（めぐろがわ）沿岸經御成橋（おなりばし）往大崎散步。兩岸點燈總長約2.2 km，無需走完，免費，17:00–22:00。",
        "free",
        "御成橋 目黒川 品川区",
        null,
        "https://event-checker.info/wp-content/uploads/2023/10/minna-no-illumi2311_03-1200x675.jpg"
      ],
      [
        "20:50",
        "21:00",
        "🚉 大崎站・自由解散",
        "大崎駅（おおさきえき）。回筑波可搭JR山手線往品川、東京、秋葉原，再轉TX。班次未鎖定。",
        "free",
        "JR 大崎駅 東京"
      ]
    ]
  }
];
const places = {"石燈籠 表参道":[35.6653,139.7121],"表参道 東京":[35.6674,139.7085],"渋谷PARCO 東京":[35.662,139.6982],"代々木公園 ケヤキ並木 渋谷":[35.6661,139.6981],"JR 渋谷駅 東京":[35.6589,139.7012],"JR 五反田駅 東京":[35.626,139.7238],"五反田ふれあい水辺広場 品川区":[35.6241,139.726],"御成橋 目黒川 品川区":[35.622,139.7288],"JR 大崎駅 東京":[35.6198,139.7284]};
const checklist = [["查天氣及活動公告","出門前確認降雨及點燈"],["保暖衣物、折傘、行動電源","晚間戶外活動"],["確認晚餐人數","尚未訂位"],["交通IC卡及回程班次","依當日查詢"]];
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
