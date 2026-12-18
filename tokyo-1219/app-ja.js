/* TravelPlan: tokyo-1219, same renderer as tokyo-1212. */
'use strict';
const TRIP = "tokyo-1219-2026";
const kindLabel = {"bus": "バス", "train": "電車", "sight": "観光", "night": "イルミネーション", "meal": "夕食", "hotel": "ホテル", "event": "イベント", "free": "徒歩"};
const days = [
  {
    "date": "2026-12-19",
    "tab": "土 12/19",
    "title": "日比谷アベンジャーズツリー → お台場花火 → 浜離宮 teamLab",
    "note": "16:00ちょうどに日比谷で集合。アベンジャーズのクリスマスツリー点灯と毎時00分の特別演出にぴったり間に合います。軽く夕食をとって、ゆりかもめでお台場へ移動し19:00の音楽花火を鑑賞、汐留に戻って浜離宮のteamLab夜間展へ。⚠ teamLabのチケットは公式サイトでの事前購入が必須です。当日券の販売はありません！",
    "events": [
      [
        "16:00",
        "16:10",
        "🎄 日比谷で集合",
        "16:00ちょうどに日比谷駅／東京ミッドタウン日比谷の入口で集合。早めに来る必要はありません。点灯と毎時00分の特別演出をすぐに見られます。つくばの同僚も東大の友達も大歓迎です！",
        "event",
        "東京ミッドタウン日比谷"
      ],
      [
        "16:10",
        "17:00",
        "🦸 アベンジャーズのクリスマスツリー＆日比谷マーケット",
        "日比谷ステップ広場：「『アベンジャーズ／ドゥームズデイ』presents HIBIYA Magic Time SQUARE 2026」。高さ約8mのアベンジャーズをテーマにしたクリスマスツリーにオリジナルオーナメントとアベンジャーズのアイテム装飾が飾られ、16:00〜23:00に点灯。30分ごとに約90秒、MARVELのプレイリストに合わせた音楽と光の特別演出（16:00〜22:30）があります。映画は12/18公開なので、12/19は公開週末です！その後は屋内クリスマスマーケット（19:00まで）と日比谷仲通りのイルミネーションを散策します。",
        "night",
        "東京ミッドタウン日比谷",
        null,
        "img/hibiya.svg"
      ],
      [
        "17:00",
        "17:40",
        "🍽️ 軽い夕食（日比谷／新橋）",
        "日比谷か新橋の近くで定食やラーメンを軽く食べます。1人¥1,500〜2,500ほど。短めに済ませて、17:40までに新橋駅へ出発しましょう。",
        "meal",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:40",
        "17:50",
        "🚶 新橋駅まで徒歩移動",
        "新橋のゆりかもめホームまで歩きます。混雑を見込んで余裕を持ち、交通系ICカードを準備しておきましょう。",
        "free",
        "新橋駅 ゆりかもめ"
      ],
      [
        "17:50",
        "18:05",
        "🚃 新橋 → お台場（ゆりかもめ）",
        "17:45〜18:00ごろにゆりかもめでお台場へ。所要時間は約13〜15分。海側の席からはレインボーブリッジの夜景が見えます。",
        "train",
        "お台場海浜公園"
      ],
      [
        "18:05",
        "19:00",
        "🌉 お台場海浜公園で場所取り",
        "18:15前に海沿いの遊歩道に着くのが目標です。自由の女神像の方向の眺めが一番おすすめ。海風が強いので帽子・手袋・マフラーを着けて、温かい飲み物も先に買っておきましょう。",
        "sight",
        "お台場海浜公園",
        null,
        "img/fireworks.svg"
      ],
      [
        "19:00",
        "19:05",
        "🎆 お台場 音楽花火",
        "19:00から音楽に合わせた5分間の花火が打ち上がります。終わったらすぐに駅へ向かいましょう。",
        "event",
        "お台場海浜公園"
      ],
      [
        "19:05",
        "19:20",
        "🚶 花火の後は駅へ移動",
        "混雑回避のコツ：花火が終わった瞬間に出発しましょう。東京国際クルーズターミナル駅は台場駅より空いていることが多いです。遊歩道で写真を撮って長居しないように。",
        "free",
        "東京国際クルーズターミナル駅",
        "花火後は混雑します。グループからはぐれないように"
      ],
      [
        "19:20",
        "19:35",
        "🚃 お台場 → 汐留（ゆりかもめ）",
        "汐留まで約13分。19:30入場枠はぎりぎりなので早めに出て早歩きが必要です。20:00枠なら余裕があるのでおすすめです。",
        "train",
        "汐留駅 ゆりかもめ"
      ],
      [
        "19:35",
        "19:45",
        "🚶 汐留から浜離宮入口まで徒歩",
        "駅から徒歩5〜7分。チケットのQRコードを準備しておきましょう。予約した時間枠内に入場します。",
        "free",
        "浜離宮恩賜庭園"
      ],
      [
        "19:45",
        "21:15",
        "✨ 浜離宮 teamLab 夜間展",
        "19:30または20:00の入場枠を予約しましょう（20:00がおすすめ）。大人¥2,500、指定時間枠のオンライン予約のみで、当日券の販売はありません。公式チケットは入場前ならキャンセル・日時変更が最大3回まで可能です。最終入場20:30、閉園21:15。",
        "night",
        "浜離宮恩賜庭園",
        "⚠ 公式サイトで事前購入が必須です。当日券の販売はありません！",
        "img/teamlab.svg"
      ],
      [
        "21:15",
        "21:30",
        "🚉 解散・帰路へ",
        "汐留／浜松町方面で解散します。つくば方面はJRで東京・秋葉原まで出てTXに乗り換えるか、汐留から大江戸線の接続を利用しましょう。最新の運行情報を確認してください。",
        "free",
        "汐留駅 ゆりかもめ"
      ]
    ]
  }
];
const places = {"東京ミッドタウン日比谷": [35.6745, 139.7595], "日比谷仲通り 東京": [35.6736, 139.7583], "新橋駅 ゆりかもめ": [35.6662, 139.7583], "お台場海浜公園": [35.6305, 139.7765], "東京国際クルーズターミナル駅": [35.625, 139.7748], "汐留駅 ゆりかもめ": [35.6626, 139.7603], "浜離宮恩賜庭園": [35.6597, 139.7633]};
const checklist = [["公式サイトでteamLabのチケットを購入", "19:30または20:00枠、大人¥2,500、当日券なし"], ["天気と花火の開催情報を確認", "海風に注意。開催されるか確認を"], ["防寒着、帽子、手袋、モバイルバッテリー", "海辺と夜の屋外散策"], ["交通系ICカードと帰りの電車を確認", "最新の運行情報をチェック"]];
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
    ? link(dirUrl(place, leg.prev, legMode(kind, leg.prev, place)), '🧭 前の場所からここへ', 'map alt') : '';
  return `<li class="ev k-${esc(kind)}${isNow ? ' now' : ''}"${leg.no ? ` data-stop="${leg.no}"` : ''}>
    <div class="ev-time"><b>${esc(from)}</b><span>${esc(to)}</span>
      ${leg.no ? `<button type="button" class="stop" data-stop="${leg.no}" aria-label="スポット${leg.no}のルートを表示">${leg.no}</button>` : ''}</div>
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
  '&dirflg=' + (g.mode === 'walking' ? 'w' : 'r') + '&hl=ja&output=embed';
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
    ${next ? `<p class="go">${link(dirUrl(next, null, 'transit'), `🧭 現在地から → ${esc(next)}`, 'map go-btn')}</p>` : ''}
    ${hasMap ? `<section class="gbox" id="gbox">
      <div class="segs" id="segs" role="group" aria-label="ルートを選択"></div>
      <iframe id="gmap" class="gmap" title="Google マップのルート" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      <p class="seg-path" id="seg-path"></p>
      <a class="map go-btn" id="seg-open" target="_blank" rel="noopener">Google マップでルートを開く ↗</a>
      <p class="muted">🚶 徒歩ルート · 🚃 公共交通機関。スポット番号をタップするとその区間のルートが表示されます。</p>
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
