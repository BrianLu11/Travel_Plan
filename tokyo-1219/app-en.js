/* TravelPlan: tokyo-1219, same renderer as tokyo-1212. */
'use strict';
const TRIP = "tokyo-1219-2026";
const kindLabel = {"bus": "Bus", "train": "Train", "sight": "Sight", "night": "Lights", "meal": "Dinner", "hotel": "Hotel", "event": "Event", "free": "Walk"};
const days = [
  {
    "date": "2026-12-19",
    "tab": "Sat 12/19",
    "title": "Hibiya Avengers tree → Odaiba fireworks → teamLab Hamarikyu",
    "note": "Meet at Hibiya at 16:00 sharp, right for the Avengers Christmas tree switch-on and hourly special show. Then a simple dinner, Yurikamome to Odaiba for the 19:00 music fireworks, and back to Shiodome for the teamLab night exhibition at Hamarikyu. ⚠ teamLab tickets must be bought in advance on the official site — none sold on site!",
    "events": [
      [
        "16:00",
        "16:10",
        "🎄 Meet at Hibiya",
        "Meet at 16:00 sharp at Hibiya Station / Tokyo Midtown Hibiya entrance — no need to arrive early. We catch the illumination switch-on and the on-the-hour special show right away. Tsukuba colleagues and UTokyo friends, all welcome!",
        "event",
        "東京ミッドタウン日比谷"
      ],
      [
        "16:10",
        "17:00",
        "🦸 Avengers Christmas tree & Hibiya market",
        "Hibiya Step Plaza: “Avengers: Doomsday presents HIBIYA Magic Time SQUARE 2026” — an ~8 m Avengers-themed Christmas tree with original ornaments and Avengers props, lit 16:00–23:00, with a ~90-second music-and-light special show every 30 minutes (16:00–22:30) to a MARVEL playlist. The film opens Dec 18, so Dec 19 is opening weekend! Then browse the indoor Christmas market (open until 19:00) and the Hibiya Nakadori illuminations.",
        "night",
        "東京ミッドタウン日比谷",
        null,
        "img/hibiya.svg"
      ],
      [
        "17:00",
        "17:40",
        "🍽️ Simple dinner (Hibiya / Shimbashi)",
        "A quick bite around Hibiya or Shimbashi — set meals or ramen, ¥1,500–2,500 per person. Keep it short; leave for Shimbashi Station by 17:40.",
        "meal",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:40",
        "17:50",
        "🚶 Walk to Shimbashi Station",
        "Walk to the Yurikamome platform at Shimbashi. Allow time for crowds and have your IC card ready.",
        "free",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:50",
        "18:05",
        "🚃 Shimbashi → Odaiba (Yurikamome)",
        "Board the Yurikamome to Odaiba between about 17:45–18:00; about 13–15 minutes. Sea-side seats get Rainbow Bridge night views.",
        "train",
        "お台場海浜公園"
      ],
      [
        "18:05",
        "19:00",
        "🌉 Claim a spot at Odaiba Seaside Park",
        "Aim to be on the seaside promenade before 18:15; the view toward the Statue of Liberty is best. Strong sea breeze — hat, gloves and scarf on, grab a hot drink first.",
        "sight",
        "お台場海浜公園",
        null,
        "img/fireworks.svg"
      ],
      [
        "19:00",
        "19:05",
        "🎆 Odaiba music fireworks",
        "Five minutes of fireworks synced to music from 19:00. Once they end, head straight for the station.",
        "event",
        "お台場海浜公園"
      ],
      [
        "19:05",
        "19:20",
        "🚶 Move to the station after the show",
        "Crowd tip: leave the moment the fireworks end. Tokyo International Cruise Terminal Station is usually less crowded than Daiba Station. Don't linger on the promenade for photos.",
        "free",
        "東京国際クルーズターミナル駅",
        "Crowds after the show — stay with the group"
      ],
      [
        "19:20",
        "19:35",
        "🚃 Odaiba → Shiodome (Yurikamome)",
        "About 13 minutes back to Shiodome. The 19:30 entry slot is tight — leave earlier and walk fast; the 20:00 slot is comfortable and recommended.",
        "train",
        "汐留駅 ゆりかもめ"
      ],
      [
        "19:35",
        "19:45",
        "🚶 Walk from Shiodome to Hamarikyu entrance",
        "5–7 minutes on foot from the station. Have your ticket QR code ready; entry is within your reserved time slot.",
        "free",
        "浜離宮恩賜庭園"
      ],
      [
        "19:45",
        "21:15",
        "✨ teamLab night exhibition at Hamarikyu",
        "Reserve the 19:30 or 20:00 entry slot (20:00 recommended). Adults ¥2,500, online reservation for a fixed time slot only — no tickets sold on site. Official tickets can be cancelled or rescheduled up to 3 times before entry. Last entry 20:30, closes 21:15.",
        "night",
        "浜離宮恩賜庭園",
        "⚠ Buy tickets on the official site in advance — none sold on site!",
        "img/teamlab.svg"
      ],
      [
        "21:15",
        "21:30",
        "🚉 Close & head home",
        "Disperse toward Shiodome / Hamamatsucho. For Tsukuba: JR to Tokyo/Akihabara then TX, or Oedo Line connections from Shiodome. Check live timetables.",
        "free",
        "汐留駅 ゆりかもめ"
      ]
    ]
  }
];
const places = {"東京ミッドタウン日比谷": [35.6745, 139.7595], "日比谷仲通り 東京": [35.6736, 139.7583], "新橋駅 ゆりかもめ": [35.6662, 139.7583], "お台場海浜公園": [35.6305, 139.7765], "東京国際クルーズターミナル駅": [35.625, 139.7748], "汐留駅 ゆりかもめ": [35.6626, 139.7603], "浜離宮恩賜庭園": [35.6597, 139.7633]};
const checklist = [["Buy teamLab tickets on the official site", "19:30 or 20:00 slot, adults ¥2,500, none sold on site"], ["Check weather and fireworks notices", "Sea breeze; confirm the show is on"], ["Warm layers, hat, gloves, power bank", "Seaside and outdoor night trip"], ["Transit IC card and return trains", "Check live timetable"]];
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
    ? link(dirUrl(place, leg.prev, legMode(kind, leg.prev, place)), '🧭 Previous → here', 'map alt') : '';
  return `<li class="ev k-${esc(kind)}${isNow ? ' now' : ''}"${leg.no ? ` data-stop="${leg.no}"` : ''}>
    <div class="ev-time"><b>${esc(from)}</b><span>${esc(to)}</span>
      ${leg.no ? `<button type="button" class="stop" data-stop="${leg.no}" aria-label="Show route for stop ${leg.no}">${leg.no}</button>` : ''}</div>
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
  '&dirflg=' + (g.mode === 'walking' ? 'w' : 'r') + '&hl=en&output=embed';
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
    ${next ? `<p class="go">${link(dirUrl(next, null, 'transit'), `🧭 From my location → ${esc(next)}`, 'map go-btn')}</p>` : ''}
    ${hasMap ? `<section class="gbox" id="gbox">
      <div class="segs" id="segs" role="group" aria-label="Select route"></div>
      <iframe id="gmap" class="gmap" title="Google Maps route" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <p class="seg-path" id="seg-path"></p>
      <a class="map go-btn" id="seg-open" target="_blank" rel="noopener">Open route in Google Maps ↗</a>
      <p class="muted">🚶 Walking route · 🚃 Transit. Tap a stop number to select its route segment.</p>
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
