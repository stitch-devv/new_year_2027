/* ===== EDIT YOUR TEXTS HERE ===== */
const CONFIG = {
    hello: "Давай отправимся в путешествие!",
    gift: "У меня есть маленький подарок для тебя.",
    tap: "Нажми, чтобы открыть его",
    wishes: [
        "Пусть этот год будет таким же сладким как этот мандарин",
        "Проведи каждый день нового года с близкими и любимыми людьми",
        "Пусть каждый день принесет тебе вдохновение и радость",
        "Пусть новый год войдёт в твою жизнь с добрыми переменами и счастливыми событиями",
        "Пусть будет как можно больше дней, в конце которых хочется сказать: «Какое счастье, что я живу именно эту жизнь»",
        "Обрети душевный покой, счастье и гармонию в новом году"],
    happy: "С Новым Годом",
    love: "Ты - самое лучшее, что случилось со мной за этот год. Я так благодарен и счастлив, что мы встретились. Спасибо, что пришла в мою жизнь. Я хочу провести годы, которые еще предстоят, рядом с тобой.",
    letter: "Добро пожаловать в 2027!",
    card2Title: "Для тебя",
    card2: "Не закрывай глаза пожалуйста Хочу на них смотреть. Я буду рядом в горе,  Буду рядом в радости. Я буду рядом даже в самой старости, Только ты не говори что ты со мной из жалости. \nБашкаларга окшош эмессиң - өзгөчө өлкөсүң. Сага унчукпаймын, Бир гана жүрөк сүйлөсүн.Адеми көздөрүңдү унутпаймын эч качан, Сүйлөгөн сөздөрүңдү кайталачы бир заман. \n Нажмите на гранатные семена ниже, чтобы съесть их."
    // card2: `<p>Не закрывай глаза пожалуйста</p>
    // <p>Хочу на них смотреть.</p>
    // <p>Я буду рядом в горе,</p>
    // <p>Буду рядом в радости.</p>
    // <p>Я буду рядом даже в самой старости,</p>
    // <p>Только ты не говори что ты со мной из жалости.</p>
    // <p>Башкаларга окшош эмессиң - өзгөчө өлкөсүң.</p>
    // <p>Сага унчукпаймын,</p>
    // <p>Бир гана жүрөк сүйлөсүн.</p>
    // <p>Адеми көздөрүңдү унутпаймын эч качан,</p>
    // <p>Сүйлөгөн сөздөрүңдү кайталачы бир заман.</p>
    // <p>Нажмите на гранатные семена ниже, чтобы съесть их.</p>`
};
/* ================================= */
const $ = id => document.getElementById(id), wait = ms => new Promise(r => setTimeout(r, ms)), ease = t => .5 - .5 * Math.cos(Math.PI * t);
function tween(d, f, lin) { return new Promise(r => { const t0 = performance.now(); (function s(n) { const t = Math.min(1, Math.max(0, (n - t0) / d)); f(lin ? t : ease(t), t); t < 1 ? requestAnimationFrame(s) : r() })(t0) }) }
let W, H, HZ, P, Z0;
const dep = y => .5 + .5 * Math.max(0, Math.min(1, (y - HZ) / (H - 60 - HZ)));
function dims() { W = innerWidth; H = innerHeight; HZ = Math.round(H * .44); P = W > 900 ? 3 : 2; Z0 = Math.max(2, Math.min(3.2, W / 480, H / 300)); document.documentElement.style.setProperty('--fu', Math.min(1, W / 420, H / 760)) }

/* ---------- pixel-art toolkit (shaded spheres / cylinders + auto outline) ---------- */
const tone = (h, k) => '#' + [1, 3, 5].map(i => Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k)).toString(16).padStart(2, '0')).join('');
const TN = h => [tone(h, 1.3), tone(h, 1), tone(h, .76), tone(h, .55)];
const mk = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c };
const R = (x, c, a, b, w, h) => { x.fillStyle = c; x.fillRect(a, b, w, h) };
function ball(x, cx, cy, rx, ry, p) { for (let j = Math.floor(cy - ry); j <= Math.ceil(cy + ry); j++)for (let i = Math.floor(cx - rx); i <= Math.ceil(cx + rx); i++) { const nx = (i + .5 - cx) / rx, ny = (j + .5 - cy) / ry, d = nx * nx + ny * ny; if (d > 1) continue; const l = -nx * .45 - ny * .55 + Math.sqrt(1 - d) * .7; R(x, p[l > .78 ? 0 : l > .42 ? 1 : l > .08 ? 2 : 3], i, j, 1, 1) } }
function cyl(x, x0, y0, w, h, p, rad = 0) { for (let j = 0; j < h; j++)for (let i = 0; i < w; i++) { if (rad) { const dx = Math.max(0, Math.abs(i + .5 - w / 2) - (w / 2 - rad)), dy = Math.max(0, Math.abs(j + .5 - h / 2) - (h / 2 - rad)); if (dx * dx + dy * dy > rad * rad) continue } const l = .4 - ((i + .5) / w * 2 - 1) * .6; R(x, p[l > .85 ? 0 : l > .35 ? 1 : l > -.1 ? 2 : 3], x0 + i, y0 + j, 1, 1) } }
function line(x, a, b, c, d, k) { const n = Math.max(Math.abs(c - a), Math.abs(d - b)); for (let i = 0; i <= n; i++)R(x, k, Math.round(a + (c - a) * i / n), Math.round(b + (d - b) * i / n), 2, 2) }
function fin(c, sh, oc = '#1d1530') { const x = c.getContext('2d'), w = c.width, h = c.height, a = x.getImageData(0, 0, w, h).data, g = (i, j) => i >= 0 && j >= 0 && i < w && j < h && a[(j * w + i) * 4 + 3] > 128, o = []; for (let j = 0; j < h; j++)for (let i = 0; i < w; i++)if (!g(i, j) && (g(i - 1, j) || g(i + 1, j) || g(i, j - 1) || g(i, j + 1))) o.push([i, j]); x.fillStyle = oc; o.forEach(p => x.fillRect(p[0], p[1], 1, 1)); if (sh) { x.globalCompositeOperation = 'destination-over'; x.fillStyle = 'rgba(8,16,50,.38)'; x.fillRect(w / 2 - sh, h - 3, sh * 2, 2); x.fillRect(w / 2 - sh + 2, h - 4, sh * 2 - 4, 1); x.fillRect(w / 2 - sh + 2, h - 1, sh * 2 - 4, 1) } return c }
function disc(n, f) { const c = mk(n, n, () => { }), x = c.getContext('2d'), m = (n - 1) / 2; for (let j = 0; j < n; j++)for (let i = 0; i < n; i++) { const dx = i - m, dy = j - m, r = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) + 6.2832) % 6.2832, k = f(r, a, i, j); if (k) R(x, k, i, j, 1, 1) } return c }

/* ---------- characters ---------- */
const SNW = ['#ffffff', '#e8f1ff', '#bfd2f2', '#93aad8'], SK = TN('#ffd0a8');
const mkSnow = () => fin(mk(46, 62, x => {
    line(x, 12, 32, 3, 22, '#6b3f22'); line(x, 34, 32, 43, 24, '#6b3f22');
    ball(x, 23, 47, 14, 12.5, SNW); ball(x, 23, 31, 11, 10.5, SNW); ball(x, 23, 15, 8.6, 8.2, SNW);
    cyl(x, 15, 22, 16, 4, TN('#d62839'), 1); cyl(x, 28, 24, 4, 10, TN('#d62839'), 1);
    cyl(x, 17, 3, 12, 6, TN('#2b2d42'), 1); cyl(x, 14, 9, 18, 2, TN('#2b2d42'));
    R(x, '#1d1f33', 19, 14, 2, 2); R(x, '#1d1f33', 26, 14, 2, 2); R(x, '#ff8c1a', 22, 16, 6, 2); R(x, '#d9640a', 25, 17, 3, 1);
    [34, 39, 44].forEach(y => R(x, '#1d1f33', 22, y, 2, 2))
}), 9);
const kid = (o, off) => fin(mk(30, 54, x => {
    [9 - off, 16 + off].forEach(lx => { cyl(x, lx, 41, 5, 8, TN(o.pa)); cyl(x, lx - 1, 48, 7, 3, TN('#6b3f22'), 1) });
    ball(x, 15, 14, 8.6, 8.8, TN(o.hr));
    if (o.g) { cyl(x, 5, 17, 4, 9, TN(o.hr), 1); cyl(x, 21, 17, 4, 9, TN(o.hr), 1) }
    ball(x, 15, 17, 6.2, 6.4, SK);
    ball(x, 15, 9, 9, 6.2, TN(o.ht)); cyl(x, 6, 12, 18, 3, TN(o.ht), 1); ball(x, 15, 3.5, 2.6, 2.6, TN(o.pm));
    R(x, '#1d1f33', 12, 17, 1, 2); R(x, '#1d1f33', 18, 17, 1, 2); R(x, '#ff8aa0', 10, 20, 2, 1); R(x, '#ff8aa0', 19, 20, 2, 1);
    cyl(x, 9, 23, 12, 4, TN(o.sc), 1); cyl(x, 17, 26, 4, 9, TN(o.sc), 1);
    cyl(x, 8, 26, 15, 16, TN(o.co), 3); cyl(x, 4, 27, 4, 11, TN(o.co), 1); cyl(x, 22, 27, 4, 11, TN(o.co), 1);
    ball(x, 6, 40, 2.6, 2.6, o.g ? TN('#e63946') : SK); ball(x, 24, 40, 2.6, 2.6, o.g ? TN('#e63946') : TN('#2b2d42'))
}), 7);
const GRL = { hr: '#5a3825', ht: '#ff6b81', pm: '#ffe3ea', sc: '#ff9f1c', co: '#3d7bd9', pa: '#2b2d42', g: 1 }, BOY = { hr: '#4a2f1d', ht: '#f2b134', pm: '#fff0c4', sc: '#e63946', co: '#2b4c7e', pa: '#1b263b', g: 0 };
const mkMail = () => fin(mk(28, 48, x => { cyl(x, 12, 20, 4, 24, TN('#7b4a2a')); ball(x, 14, 44, 9, 2.6, SNW); cyl(x, 24, 3, 2, 11, TN('#ffd23f')); R(x, '#ffd23f', 20, 3, 5, 3); cyl(x, 2, 7, 22, 14, TN('#d62839'), 5); R(x, '#4a0f17', 6, 15, 14, 2); ball(x, 13, 7, 11, 3, SNW) }), 8);
const mkHeart = () => fin(mk(15, 14, x => { for (let j = 0; j < 12; j++)for (let i = 0; i < 13; i++) { const X = (i - 6) / 6.2, Y = (4.6 - j) / 4.8, v = Math.pow(X * X + Y * Y - 1, 3) - X * X * Y * Y * Y; if (v <= 0) { const l = -X * .5 + Y * .5; R(x, l > .55 ? '#ffa3b8' : l > .1 ? '#ff4d6d' : '#d6204a', i + 1, j + 1, 1, 1) } } }), 0, '#5a0a22');
const mkAril = () => fin(mk(11, 13, x => { ball(x, 5.5, 6.5, 4.3, 5.3, TN('#d9143f')); R(x, '#ffc2d0', 3, 3, 2, 2); R(x, '#fff', 3, 3, 1, 1) }), 0, '#3d0615');
const CH = [], L = { on: 0, p: 0 };
function char(frames, k) { const el = document.createElement('div'); el.className = 'c'; frames.forEach(c => { c.style.width = c.width + 'px'; c.style.height = c.height + 'px'; el.appendChild(c) }); $('chars').appendChild(el); const o = { el, fr: frames.length > 1 ? frames : null, ax: -999, ay: 0, ox: 0, oy: 0, d: 1, w: frames[0].width, h: frames[0].height, k: k || 1, walk: 0, x: 0, y: 0, Z: 1 }; CH.push(o); return o }
const sn = char([mkSnow()]), gl = char([kid(GRL, 2), kid(GRL, 0)]), by = char([kid(BOY, 2), kid(BOY, 0)], 1.08), mb = char([mkMail()]);
const show = c => c.el.classList.add('on');

/* ---------- trees (round-tier fir + tall pine) ---------- */
function treeA() {
    return fin(mk(38, 52, x => {
        cyl(x, 16, 43, 6, 7, TN('#7a3f22'));
        [[24, 17, 15], [13, 14, 11], [2, 10, 8]].forEach(([y0, hw, hh], t) => { const cl = TN(['#2aa84a', '#3fc455', '#5fe06a'][t]); for (let j = y0; j < y0 + hh + 6; j++)for (let i = 0; i < 38; i++) { const dx = i + .5 - 19, f = Math.min(1, (j - y0) / hh), half = Math.max(1, hw * (.1 + .9 * f)), bot = y0 + hh + 3 + 2.6 * Math.abs(Math.sin(i * .5)); if (Math.abs(dx) > half || j > bot) continue; const l = -dx / half * .6 + .35 - (j > bot - 3.5 ? .7 : 0); R(x, cl[l > .8 ? 0 : l > .3 ? 1 : l > -.15 ? 2 : 3], i, j, 1, 1) } })
    }), 0, '#0b2f1c')
}
function treeB() {
    return fin(mk(38, 76, x => {
        cyl(x, 16, 36, 6, 38, TN('#8a4b2b')); R(x, '#4e2714', 20, 36, 1, 38);
        for (let k = 0; k < 11; k++) { const y = 4 + k * 5.6, hw = 2.5 + k * 1.4; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const a = Math.abs(i), dr = a * .42 + ((i * 7 + k * 3) % 3 == 0 ? 1 : 0), top = y + dr - (1 - a / hw) * 3; for (let j = Math.floor(top); j < top + 5; j++) { const l = -i / hw * .4 - (j - top) * .1 + ((i * 13 + j * 7 + k) % 5 == 0 ? .5 : 0); R(x, l > .55 ? '#5cc06a' : l > .15 ? '#2f8a48' : l > -.15 ? '#1f6b3a' : '#134d2b', 19 + i, j, 1, 1) } } }
    }), 0, '#0b2f1c')
}
const TA = treeA(), TB = treeB();

/* ---------- smooth winding path (Catmull-Rom) ---------- */
let PA = [], MX = 0, MY = 0, PE, PCo, PL, shown = 0;
const cr = (a, b, c, d, t) => { const t2 = t * t, t3 = t2 * t, f = (p0, p1, p2, p3) => .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); return { x: f(a.x, b.x, c.x, d.x), y: f(a.y, b.y, c.y, d.y) } };
function buildPath() {
    const A = { x: Math.max(W * .14, W < 700 ? 95 : 190), y: H - 60 }, dy = Math.min(380, A.y - HZ - 50), B = { x: A.x + 200, y: A.y - dy }, C = { x: W * .5, y: Math.max(B.y + 80, H * .72) }, D = { x: W < 700 ? W * .6 : W * .76, y: HZ + Math.max(60, (H - HZ) * .14) };
    const zd = Z0 * dep(D.y); MX = D.x + 96 * zd; MY = D.y + 6; const E = { x: MX - 14 * zd, y: MY - 2 }, pts = [A, B, C, D, E], ex = [A, ...pts, E];
    PA = []; for (let s = 0; s < 4; s++)for (let k = 0; k < (s == 3 ? 81 : 80); k++)PA.push(cr(ex[s], ex[s + 1], ex[s + 2], ex[s + 3], k / 80));
    let l = 0; PA.forEach((p, i) => { if (i) l += Math.hypot(p.x - PA[i - 1].x, p.y - PA[i - 1].y); p.l = l }); mb.ax = MX; mb.ay = MY
}
const atL = l => { let i = 1; while (i < PA.length - 1 && PA[i].l < l) i++; const a = PA[i - 1], b = PA[i], f = (l - a.l) / ((b.l - a.l) || 1); return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f } };
function fd(x, cx, cy, r) { for (let j = Math.floor(cy - r); j <= cy + r; j++) { const dx = Math.sqrt(Math.max(0, r * r - (j + .5 - cy) ** 2)); x.fillRect(Math.floor(cx - dx), j, Math.ceil(dx * 2), 1) } }
function stamp(i) { const p = PA[i], hw = Math.max(2.5, 11 * Z0 * dep(p.y) / P), cx = p.x / P, cy = p.y / P; PE.fillStyle = '#7d352c'; fd(PE, cx, cy, hw + 1.4); PCo.fillStyle = '#c0603f'; fd(PCo, cx, cy, hw); PL.fillStyle = '#e08c5a'; fd(PL, cx, cy - hw * .25, hw * .45) }
function revealPath(ms) { shown = 0; return tween(ms, e => { const n = Math.round(e * 320); while (shown <= n) stamp(shown++) }) }

/* ---------- background: dark night sky, mountains, snowfield, trees ---------- */
function sizeC() { const w = Math.ceil(W / P), h = Math.ceil(H / P);['bg', 'pe', 'pc', 'pl'].forEach(id => { const c = $(id); c.width = w; c.height = h; c.style.width = W + 'px'; c.style.height = H + 'px' }); $('fw').width = W; $('fw').height = H;[PE, PCo, PL] = ['pe', 'pc', 'pl'].map(id => $(id).getContext('2d')) }
function drawBG() {
    const w = Math.ceil(W / P), h = Math.ceil(H / P), hz = Math.round(HZ / P), x = $('bg').getContext('2d'); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647, F = (i, j, k) => { x.fillStyle = k; x.fillRect(i, j, 1, 1) };
    const sk = ['#04061a', '#080e2e', '#0e1a4a', '#17296b', '#25418f'];
    for (let j = 0; j < hz; j++) { const f = j / hz * 4, i0 = Math.min(3, f | 0), q = f - i0; for (let i = 0; i < w; i++)F(i, j, ((i * 3 + j * 5) % 7) / 7 < q ? sk[i0 + 1] : sk[i0]) }
    for (let n = 0; n < w * hz / 150; n++)F(r() * w | 0, r() * hz * .9 | 0, r() > .8 ? '#fff6c8' : '#b9cdf5');
    const mx = Math.round(w * .84), my = Math.round(hz * .26);
    for (let j = -16; j <= 16; j++)for (let i = -16; i <= 16; i++) { const d = Math.hypot(i, j); if (d < 7) F(mx + i, my + j, d > 5.2 ? '#dccf98' : (i * 3 + j * 5) % 17 == 0 ? '#d8cc92' : '#f6eec4'); else if (d < 16 && (i + j) % 2 == 0) { x.fillStyle = `rgba(255,250,210,${.07 * (1 - d / 16)})`; x.fillRect(mx + i, my + j, 1, 1) } }
    const nz = (i, sd) => Math.round(Math.sin(i * .8 + sd) * 1.2 + Math.sin(i * .31 + sd * 2) * 2.4);
    const mtn = (cx, hg, half, sd) => { for (let i = Math.max(0, cx - half); i <= Math.min(w - 1, cx + half); i++) { const t = Math.abs(i - cx) / half, rg = Math.round(hz - hg + hg * Math.pow(t, .8) * .9 + nz(i, sd) * (.3 + t)); for (let j = Math.max(0, rg); j < hz + 2; j++) { const d = (j - rg) / hg, lf = i < cx; let k; if (d < .12) k = lf ? '#e4edff' : '#a9bbe8'; else if (d < .4) k = lf ? '#b6caf2' : '#7d93d4'; else if (d < .46 && (i + j) & 1) k = lf ? '#b6caf2' : '#7d93d4'; else { k = lf ? '#5873bd' : '#34479a'; if (lf && d > .5 && (i * 3 + j * 2) % 11 < 3) k = '#94787c'; if (!lf && d > .55 && (i + j * 3) % 13 < 2) k = '#26377f' } F(i, j, k) } } };
    mtn(Math.round(w * .9), hz * .5, Math.round(w * .22), 5); mtn(Math.round(w * .15), hz * .46, Math.round(w * .2), 9); mtn(Math.round(w * .42), hz * .36, Math.round(w * .2), 2); mtn(Math.round(w * .62), hz * .82, Math.round(w * .34), 3);
    const GC = ['#e9f2ff', '#d0e1fb', '#b6cff2', '#9bb8e8', '#8099d4'];
    for (let j = hz; j < h; j++) { const g = (j - hz) / (h - hz); for (let i = 0; i < w; i++) { const v = Math.sin(i / 9 + j / 5) * .5 + Math.sin(i / 4.1 - j / 3) * .35 + Math.sin(i / 27 + j / 11) * .9; let t = Math.max(0, Math.min(4, Math.floor(1.3 + v * 1.15 + g * 1.7))); if (r() > .985) t = 0; F(i, j, GC[t]) } }
    [[2, .35], [3, .2]].forEach(([n, a]) => { x.fillStyle = `rgba(120,150,220,${a})`; x.fillRect(0, hz - n, w, n + 1) });
    const bl = (px, py) => PA.some((p, i) => i % 3 == 0 && Math.hypot(p.x - px, p.y - py) < 80), dr = (sp, xx, yy, sc) => { const sw = Math.round(sp.width * sc), sh = Math.round(sp.height * sc); x.imageSmoothingEnabled = false; x.drawImage(sp, Math.round(xx / P - sw / 2), Math.round(yy / P - sh), sw, sh) };
    for (let X = 6; X < W; X += 22 + (r() * 22 | 0)) { const Y = HZ + 4 + r() * 12; if (!bl(X, Y)) dr(r() > .5 ? TA : TB, X, Y, .36) }
    [[.04, .94, 0], [.1, .7, 1], [.94, .93, 0], [.88, .66, 1], [.3, .56, 0], [.7, .6, 1], [.55, .9, 1]].map(t => [t[0] * W, t[1] * H, t[2]]).sort((a, b) => a[1] - b[1]).forEach(([X, Y, t]) => { if (!bl(X, Y)) dr(t ? TB : TA, X, Y, Y < H * .58 ? .6 : 1) })
}

/* ---------- snow (top layer, 70%) ---------- */
const SC = $('snow'), SX = SC.getContext('2d'), INT = .7; let FL = [];
function snowSize() { SC.width = innerWidth; SC.height = innerHeight; const n = Math.max(90, Math.round(innerWidth * innerHeight / 6500 * INT)); FL = Array.from({ length: n }, () => ({ x: Math.random() * SC.width, y: Math.random() * SC.height, s: .9 + Math.random() * 1.8, p: Math.random() * 6.3, a: .5 + Math.random() * .5 })) }
function snow(dt, now) { SX.clearRect(0, 0, SC.width, SC.height); for (const f of FL) { f.y += (20 + f.s * 14) * dt; f.x += (Math.sin(now / 1700 + f.p) * 16 + 7) * dt; if (f.y > SC.height + 4) { f.y = -4; f.x = Math.random() * SC.width } if (f.x > SC.width + 4) f.x = -4; SX.fillStyle = `rgba(255,255,255,${f.a})`; SX.beginPath(); SX.arc(f.x, f.y, f.s, 0, 6.283); SX.fill() } }

/* ---------- fireworks ---------- */
const FX = $('fw').getContext('2d'); let RK = [], PT = [], fwOn = 0, nextL = 0;
const FCOL = ['#ff9f1c', '#ffd166', '#e63946', '#ff4d6d', '#ffffff', '#f4a261', '#ff7b00'];
function fw(dt, now) {
    const k = Math.max(.7, H / 800), G = 320 * k;
    if (fwOn && now > nextL) { const ty = H * (.08 + .3 * Math.random()); RK.push({ x: W * (.1 + .8 * Math.random()), y: H, vy: -Math.sqrt(2 * G * (H - ty)) }); nextL = now + 380 + Math.random() * 520 }
    FX.globalCompositeOperation = 'destination-out'; FX.fillStyle = 'rgba(0,0,0,.2)'; FX.fillRect(0, 0, W, H); FX.globalCompositeOperation = 'source-over';
    for (const r of RK) {
        r.vy += G * dt; r.y += r.vy * dt; FX.fillStyle = '#ffe8a3'; FX.fillRect(r.x & ~3, r.y & ~3, 4, 4);
        if (r.vy > -25) { r.dead = 1; const c = FCOL[Math.random() * 7 | 0], c2 = FCOL[Math.random() * 7 | 0]; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283 + Math.random() * .1, v = (70 + Math.random() * 130) * k; PT.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.1 + Math.random() * .8, c: i % 3 ? c : c2 }) } }
    }
    RK = RK.filter(r => !r.dead);
    for (const p of PT) { p.vy += 80 * k * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; FX.globalAlpha = Math.min(1, p.l * 1.5); FX.fillStyle = p.c; FX.fillRect(p.x & ~3, p.y & ~3, 4, 4) }
    FX.globalAlpha = 1; PT = PT.filter(p => p.l > 0)
}

/* ---------- render loop ---------- */
function render(now) {
    for (const c of CH) { const dp = dep(c.ay), Zd = Z0 * dp * c.k, b = c.walk ? -Math.abs(Math.sin(now / 150)) * 2.4 * Zd : 0; c.x = c.ax + c.ox * Z0 * dp; c.y = c.ay + c.oy * Z0 * dp; c.Z = Zd; c.el.style.transform = `translate(${c.x - c.w / 2}px,${c.y - c.h + b}px) scale(${Zd * c.d},${Zd})`; c.el.style.zIndex = c.y | 0; if (c.fr) c.fr.forEach((f, i) => f.style.display = i == (c.walk ? (now / 160 | 0) % 2 : 1) ? 'block' : 'none') }
    if (L.on) { const b = gl.walk ? -Math.abs(Math.sin(now / 150)) * 2.4 * gl.Z : 0, x0 = gl.x + 11 * gl.Z, k = $('lk'); k.style.display = 'block'; k.style.transform = `translate(${x0}px,${gl.y - 15 * gl.Z + b}px)`; k.style.width = Math.max(0, by.x - 11 * by.Z - x0) * L.p + 'px'; k.style.height = 2.5 * gl.Z + 'px' }
}
let last = performance.now();
(function loop(now) { const dt = Math.min(.05, (now - last) / 1000); last = now; snow(dt, now); fw(dt, now); render(now); requestAnimationFrame(loop) })(last);
async function walk(cs, i0, i1, dur) { const l0 = PA[i0].l, l1 = PA[i1].l; let px = null; cs.forEach(c => c.walk = 1); await tween(dur, e => { const p = atL(l0 + (l1 - l0) * e); if (px != null && Math.abs(p.x - px) > .15) cs.forEach(c => c.d = p.x > px ? 1 : -1); px = p.x; cs.forEach(c => { c.ax = p.x; c.ay = p.y }) }); cs.forEach(c => c.walk = 0) }
async function slide(c, ax, ay, ox, dur) { const a = [c.ax, c.ay, c.ox]; c.walk = 1; await tween(dur, e => { c.ax = a[0] + (ax - a[0]) * e; c.ay = a[1] + (ay - a[1]) * e; c.ox = a[2] + (ox - a[2]) * e }); c.walk = 0 }

/* ---------- text / buttons ---------- */
function typeIn(e, t, ms) { e.innerHTML = '<i></i><b style="opacity:0;font-weight:inherit"></b>'; const [a, b] = e.children; return tween(ms, (_, p) => { const n = Math.floor(p * t.length); a.textContent = t.slice(0, n); b.textContent = t.slice(n) }, 1) }
function btn(l) { const b = $('btn'); b.textContent = l; b.classList.add('on'); return new Promise(r => b.onclick = () => { b.classList.remove('on'); b.onclick = null; r() }) }

/* ---------- tangerine ---------- */
const OR = TN('#ff8a12'), T3 = Math.PI / 3;
const skinF = (r, a, u, v) => { if (r > 22) return null; const nx = (u - 23.5) / 22, ny = (v - 23.5) / 22, d = r / 22, l = -nx * .45 - ny * .55 + Math.sqrt(Math.max(0, 1 - d * d)) * .7; return d > .94 ? '#7a3200' : (u * 7 + v * 11) % 13 == 0 && d < .9 ? OR[3] : OR[l > .78 ? 0 : l > .42 ? 1 : l > .08 ? 2 : 3] };
const F = $('fruit'), pith = disc(48, r => r <= 22.5 ? '#fff0c7' : null), skin = disc(48, skinF);
{ const x = skin.getContext('2d'); R(x, '#2f9e44', 24, 0, 8, 3); R(x, '#52c25a', 24, 0, 5, 1); R(x, '#1f7a35', 28, 2, 4, 1); R(x, '#6b3f22', 23, 0, 2, 4) }
const WD = [0, 1, 2, 3, 4, 5].map(i => disc(48, (r, a, u, v) => { if (r > 22 || r < 2.2 || Math.floor(a / T3) !== i) return null; const l = a - i * T3; if (l < .06 || l > T3 - .06) return null; return r > 20 ? '#e07a00' : (u * 5 + v * 3) % 7 < 2 ? '#ffd166' : r < 9 ? '#ffb52e' : (((u + v) & 1) && r > 14) ? '#ff9a10' : '#ffa31a' }));
[pith, ...WD, skin].forEach(c => { c.style.cssText = 'position:absolute;left:0;top:0;width:240px;height:240px;image-rendering:pixelated;transition:transform 1.1s ease,opacity .7s'; F.appendChild(c) });
let eaten = 0, fdone;
function wish(t) { const w = $('wish'); w.classList.remove('on'); setTimeout(() => { w.textContent = t; w.classList.add('on') }, 300) }
function eat(k) { if (WD[k].dead) return; WD[k].dead = 1; const m = (k + .5) * T3; WD[k].style.transform = `translate(${Math.cos(m) * 50}px,${Math.sin(m) * 50}px) scale(.1) rotate(25deg)`; WD[k].style.opacity = 0; wish(CONFIG.wishes[k]); if (++eaten == 6) setTimeout(() => fdone(), 4200) }
F.onclick = e => { const b = F.getBoundingClientRect(), dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height / 2); if (Math.hypot(dx, dy) > b.width * .55) return; eat(Math.floor((Math.atan2(dy, dx) + 6.2832) % 6.2832 / T3)) };
async function fruit() {
    F.classList.add('on'); await wait(1900);
    skin.style.transform = 'rotate(35deg) scale(1.5)'; skin.style.opacity = 0; await wait(1500);
    pith.style.opacity = 0; WD.forEach((w, i) => { const m = (i + .5) * T3; w.style.transform = `translate(${Math.cos(m) * 26}px,${Math.sin(m) * 26}px)` }); await wait(1300);
    wish(CONFIG.tap); F.classList.add('rd');
    await new Promise(r => fdone = r);
    F.classList.remove('rd'); F.classList.remove('on'); $('wish').classList.remove('on'); await wait(1000)
}

/* ---------- pomegranate half with clickable seeds ---------- */
const inCh = (nx, ny) => { const r = Math.hypot(nx, ny); if (r < .14 || r > .74) return 0; const a = Math.atan2(ny, nx); for (let k = 0; k < 5; k++) { let d = Math.abs(a - (-Math.PI / 2 + k * 1.2566)); d = Math.min(d, 6.2832 - d); if (d * r < .04) return 0 } return 1 };
const mkPom = () => fin(mk(100, 100, x => { const sk = TN('#d81b4a'); for (let j = 0; j < 100; j++)for (let i = 0; i < 100; i++) { const nx = (i + .5 - 50) / 44, ny = (j + .5 - 56) / 44, r = Math.hypot(nx, ny); if (r > 1) continue; const l = -nx * .5 - ny * .6; R(x, r > .9 ? sk[l > .5 ? 0 : l > 0 ? 1 : l > -.5 ? 2 : 3] : r > .82 ? '#f07a9c' : inCh(nx, ny) ? '#8e1033' : r > .76 ? '#f6d3a8' : '#fbe8c4', i, j, 1, 1) } [-8, -4, 0, 4, 8].forEach(o => { for (let t = 0; t < 9 - Math.abs(o) / 2; t++)R(x, t < 4 ? '#f08a2a' : '#a8461c', 49 + o, 13 - t, 2, 1) }) }), 0, '#4a0618');
function arils() {
    const B = $('pom'); B.innerHTML = ''; const pc = mkPom(); pc.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; B.appendChild(pc); const pts = []; let n = 0;
    while (pts.length < 70 && n++ < 8000) { const nx = Math.random() * 1.6 - .8, ny = Math.random() * 1.6 - .8; if (inCh(nx, ny) && pts.every(p => Math.hypot(p[0] - nx, p[1] - ny) > .105)) pts.push([nx, ny]) }
    pts.sort((a, b) => a[1] - b[1]).forEach(([nx, ny]) => { const c = mkAril(); c.className = 'a'; c.style.left = (50 + nx * 44) + '%'; c.style.top = (56 + ny * 44) + '%'; c.style.rotate = (Math.random() * 50 - 25 | 0) + 'deg'; c.onclick = () => { c.classList.add('p'); setTimeout(() => c.remove(), 350) }; B.appendChild(c) })
}
function heart() { const h = mkHeart(); h.style.width = 15 * gl.Z * .9 + 'px'; h.className = 'h'; h.style.left = (gl.x + by.x) / 2 - 8 * gl.Z + 'px'; h.style.top = gl.y - 70 * gl.Z + 'px'; $('chars').appendChild(h); setTimeout(() => h.remove(), 2300) }
$('letter').textContent = CONFIG.letter;
{ const h = document.createElement('h2'); h.textContent = CONFIG.card2Title; const p = document.createElement('div'); p.textContent = CONFIG.card2; $('c2t').append(h, p) }

/* ---------- the story ---------- */
async function main() {
    const m = $('msg'), ttl = $('ttl');
    sn.ax = W / 2; sn.ay = H * .8; show(sn); await wait(1400);
    m.textContent = CONFIG.hello; m.classList.add('on'); await wait(2800); m.classList.remove('on'); await wait(900);
    revealPath(2600); await wait(2000);
    await slide(sn, PA[0].x, PA[0].y, 18, 2300);                         // snowman → bottom-left
    gl.ax = -120; gl.ay = PA[0].y; gl.ox = -16; show(gl); await slide(gl, PA[0].x, PA[0].y, -16, 2000); await wait(500);   // girl runs in from the left
    await walk([gl, sn], 0, 80, 6500);                                  // 200px forward, 380px up along the curve
    await btn('Stop');
    WL.classList.add('blur'); await wait(1500);
    m.textContent = ''; m.classList.add('on'); await typeIn(m, CONFIG.gift, 12000); await wait(900); m.classList.remove('on'); await wait(1400);
    await fruit();
    WL.classList.remove('blur'); await wait(1800);
    await walk([gl, sn], 80, 160, 4800);                                // to the centre
    fwOn = 1; nextL = performance.now(); await wait(900); ttl.textContent = CONFIG.happy; ttl.classList.add('on');
    await wait(17100); fwOn = 0; ttl.classList.remove('on'); await wait(2500);
    by.d = -1; by.ax = W + 140; by.ay = PA[160].y; by.ox = 62; show(by); await slide(by, PA[160].x, PA[160].y, 62, 2600);   // boy runs in from the right
    const o0 = [sn.ox, gl.ox, by.ox];[gl, sn, by].forEach(c => c.walk = 1); sn.d = -1;
    await tween(1900, e => { sn.ox = o0[0] + (-44 - o0[0]) * e; gl.ox = o0[1] * (1 - e); by.ox = o0[2] + (40 - o0[2]) * e; sn.oy = 5 * Math.sin(Math.PI * e); gl.oy = -14 * Math.sin(Math.PI * e) });
    [gl, sn, by].forEach(c => c.walk = 0); sn.d = 1; sn.oy = gl.oy = 0;
    L.on = 1; await tween(800, e => L.p = e); heart(); await wait(1000);      // holding hands
    WL.classList.add('blur'); await wait(1500);
    m.textContent = ''; m.classList.add('on'); await typeIn(m, CONFIG.love, 13000); await wait(2200); m.classList.remove('on'); await wait(1400);
    WL.classList.remove('blur'); await wait(1600);
    show(mb); await walk([sn, gl, by], 160, 240, 5400);                   // to the mailbox
    await btn('Open');
    WL.classList.add('blur'); await wait(900);
    $('letter').classList.add('on'); await wait(8500); $('letter').classList.remove('on'); await wait(1300);
    arils(); $('card2').classList.add('on'); await wait(1000);
    $('tb').firstChild.style.width = '0%'; await wait(30000);
    $('card2').classList.remove('on'); await wait(1300); WL.classList.remove('blur'); await wait(1500);
    await btn('Replay'); location.reload()
}
const WL = $('world');
dims(); sizeC(); buildPath(); drawBG(); snowSize();
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { const ow = W, oh = H; dims(); CH.forEach(c => { c.ax *= W / ow; c.ay *= H / oh }); sizeC(); buildPath(); drawBG(); for (let i = 0; i < shown; i++)stamp(i); snowSize() }, 150) });
Promise.race([document.fonts.ready, wait(1500)]).then(main);