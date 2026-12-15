// Twin Lanterns — a spot-the-difference game of six hand-painted twin
// pictures. Click either twin where they disagree; find all seven before
// the lantern timer burns down. Keyboard: arrows move the reticle, Enter
// guesses, H hints, 1-6 pick a scene, M mutes, R restarts.
import { SCENES, PANEL_W, PANEL_H } from './scenes.js';
import { disc, star, lantern, roundedRect, seeded } from './art.js';
import { soundFound, soundWrong, soundHint, soundClick, soundWin, soundLose, setMuted, isMuted } from './audio.js';

const W = 1280;
const H = 720;
const LEFT = { x: 36, y: 128 };
const RIGHT = { x: 664, y: 128 };
const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');

const G = {
  mode: 'title', // title | play | win | lose | campaign
  scene: 0,
  found: new Set(),
  score: 0,
  campaignScore: 0,
  combo: 0,
  bestCombo: 0,
  mistakes: 0,
  hints: 3,
  timeLeft: 0,
  elapsed: 0,
  message: '',
  messageAt: 0,
  hintAt: -9,
  hintDiff: null,
  wrongMarks: [],
  particles: [],
  floaters: [],
  reticle: { side: 'L', x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  stars: [0, 0, 0, 0, 0, 0],
  unlocked: 1,
  shake: 0,
  lastTick: performance.now(),
};

function scene() { return SCENES[G.scene]; }
function remaining() { return scene().diffs.length - G.found.size; }

export function startScene(index) {
  G.scene = Math.max(0, Math.min(SCENES.length - 1, index));
  G.mode = 'play';
  G.found = new Set();
  G.combo = 0;
  G.mistakes = 0;
  G.hints = 3;
  G.timeLeft = scene().time;
  G.elapsed = 0;
  G.message = '';
  G.hintDiff = null;
  G.wrongMarks = [];
  G.particles = [];
  G.floaters = [];
  G.reticle.visible = false;
}

function say(text) {
  G.message = text;
  G.messageAt = performance.now() / 1000;
}

export function guess(side, px, py) {
  if (G.mode !== 'play') return 'idle';
  const diffs = scene().diffs;
  for (let i = 0; i < diffs.length; i++) {
    if (G.found.has(i)) continue;
    const d = diffs[i];
    if (Math.hypot(px - d.x, py - d.y) <= d.r) {
      G.found.add(i);
      G.combo += 1;
      G.bestCombo = Math.max(G.bestCombo, G.combo);
      const points = 100 + (G.combo - 1) * 25;
      G.score += points;
      soundFound(G.combo);
      burst(LEFT.x + d.x, LEFT.y + d.y);
      burst(RIGHT.x + d.x, RIGHT.y + d.y);
      G.floaters.push({ x: (side === 'L' ? LEFT.x : RIGHT.x) + d.x, y: (side === 'L' ? LEFT.y : RIGHT.y) + d.y - 30, text: '+' + points, at: performance.now() / 1000 });
      say(d.label + '  ·  ' + remaining() + ' to go');
      if (remaining() === 0) winScene();
      return 'found';
    }
  }
  G.combo = 0;
  G.mistakes += 1;
  G.timeLeft = Math.max(0, G.timeLeft - 5);
  G.shake = performance.now() / 1000;
  G.wrongMarks.push({ side, x: px, y: py, at: performance.now() / 1000 });
  soundWrong();
  say('Not there — minus 5 seconds');
  if (G.timeLeft <= 0) loseScene();
  return 'wrong';
}

function winScene() {
  const bonus = Math.round(G.timeLeft) * 2;
  G.score += bonus;
  const par = scene().time;
  const used = G.elapsed;
  const stars = used < par * 0.45 && G.mistakes <= 2 ? 3 : used < par * 0.75 && G.mistakes <= 6 ? 2 : 1;
  G.stars[G.scene] = Math.max(G.stars[G.scene], stars);
  G.unlocked = Math.max(G.unlocked, Math.min(SCENES.length, G.scene + 2));
  G.campaignScore += G.score;
  G.mode = G.scene === SCENES.length - 1 ? 'campaign' : 'win';
  soundWin();
  for (let i = 0; i < 90; i++) {
    G.particles.push({
      x: 140 + Math.random() * 1000, y: -10 - Math.random() * 160,
      vx: -30 + Math.random() * 60, vy: 90 + Math.random() * 130,
      r: 3 + Math.random() * 5, color: ['#ffd166', '#ef6f8f', '#7ad1c3', '#f2b138', '#9d8df1'][i % 5],
      born: performance.now() / 1000, life: 3.2,
    });
  }
}

function loseScene() {
  G.mode = 'lose';
  soundLose();
}

export function useHint() {
  if (G.mode !== 'play' || G.hints <= 0) return false;
  const open = scene().diffs.map((d, i) => i).filter((i) => !G.found.has(i));
  if (!open.length) return false;
  G.hints -= 1;
  G.hintDiff = open[Math.floor(Math.random() * open.length)];
  G.hintAt = performance.now() / 1000;
  G.score = Math.max(0, G.score - 40);
  soundHint();
  say('A lantern glows near one difference (−40)');
  return true;
}

function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const sp = 50 + Math.random() * 130;
    G.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40,
      r: 2.5 + Math.random() * 3.5, color: ['#ffd166', '#7ad1c3', '#ffffff'][i % 3],
      born: performance.now() / 1000, life: 0.85,
    });
  }
}

// ---------- drawing ----------
function text(str, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = weight + ' ' + size + 'px "Trebuchet MS", "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function backdrop(now) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#1d1b3d');
  g.addColorStop(0.55, '#2c2757');
  g.addColorStop(1, '#3d2c5e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  const rnd = seeded(2026);
  for (let i = 0; i < 130; i++) {
    const tw = 0.35 + 0.65 * Math.abs(Math.sin(now * 0.7 + i * 1.7));
    disc(ctx, rnd() * W, rnd() * 620, 1 + rnd() * 1.6, 'rgba(255,244,200,' + (0.25 * tw).toFixed(3) + ')');
  }
}

function drawPanel(origin, side, now) {
  ctx.save();
  roundedRect(ctx, origin.x - 6, origin.y - 6, PANEL_W + 12, PANEL_H + 12, 18);
  ctx.fillStyle = '#f6ecd2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,40,.55)';
  ctx.lineWidth = 2;
  ctx.stroke();
  roundedRect(ctx, origin.x, origin.y, PANEL_W, PANEL_H, 12);
  ctx.clip();
  ctx.translate(origin.x, origin.y);
  scene().paint(ctx, side);
  // found markers: a gold ring with a star on both twins
  for (const i of G.found) {
    const d = scene().diffs[i];
    const pulse = 1 + 0.05 * Math.sin(now * 3 + i);
    ctx.strokeStyle = '#ff4f7a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.78 * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.9)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r * 0.78 * pulse + 3.4, 0, Math.PI * 2);
    ctx.stroke();
    star(ctx, d.x + d.r * 0.62, d.y - d.r * 0.62, 13, '#ff4f7a');
    star(ctx, d.x + d.r * 0.62, d.y - d.r * 0.62, 8, '#fff3c4');
  }
  // hint glow
  if (G.hintDiff !== null && now - G.hintAt < 2.6 && !G.found.has(G.hintDiff)) {
    const d = scene().diffs[G.hintDiff];
    const k = 1 - (now - G.hintAt) / 2.6;
    const rad = 92 - 34 * (1 - k);
    const glow = ctx.createRadialGradient(d.x, d.y, 4, d.x, d.y, rad);
    glow.addColorStop(0, 'rgba(255,214,110,' + (0.5 * k).toFixed(3) + ')');
    glow.addColorStop(1, 'rgba(255,214,110,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,207,77,' + (0.9 * k).toFixed(3) + ')';
    ctx.lineWidth = 3;
    ctx.setLineDash([9, 7]);
    ctx.beginPath();
    ctx.arc(d.x, d.y, rad * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  // wrong-click crosses
  for (const m of G.wrongMarks) {
    if (m.side !== side) continue;
    const age = now - m.at;
    if (age > 0.9) continue;
    ctx.strokeStyle = 'rgba(224,60,60,' + (1 - age / 0.9).toFixed(3) + ')';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    const r = 15;
    ctx.beginPath();
    ctx.moveTo(m.x - r, m.y - r); ctx.lineTo(m.x + r, m.y + r);
    ctx.moveTo(m.x + r, m.y - r); ctx.lineTo(m.x - r, m.y + r);
    ctx.stroke();
  }
  ctx.restore();
}

function pill(x, y, w, label, value, accent) {
  roundedRect(ctx, x, y, w, 52, 14);
  ctx.fillStyle = 'rgba(24,20,52,.82)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,150,.35)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  text(label, x + w / 2, y + 15, 13, '#cbb8e8');
  text(value, x + w / 2, y + 37, 24, accent);
}

function drawHud(now) {
  lantern(ctx, 58, 52, 1.15, '#ffcf6e', '#8a4b32');
  lantern(ctx, 1222, 52, 1.15, '#ffcf6e', '#8a4b32');
  text('TWIN LANTERNS', W / 2, 40, 40, '#ffe9b8');
  text(scene().name + '  ·  ' + scene().sub, W / 2, 76, 19, '#d8c8f2', 'center', 600);
  const left = remaining();
  pill(150, 14, 150, 'DIFFERENCES LEFT', left + ' of ' + scene().diffs.length, left <= 2 ? '#7ad1c3' : '#ffd166');
  const mm = Math.floor(G.timeLeft / 60);
  const ss = String(Math.floor(G.timeLeft % 60)).padStart(2, '0');
  pill(980, 14, 150, 'LANTERN TIMER', mm + ':' + ss, G.timeLeft < 25 ? '#ff8f8f' : '#ffe9b8');
  // progress dots under the panels
  const total = scene().diffs.length;
  for (let i = 0; i < total; i++) {
    const x = W / 2 + (i - (total - 1) / 2) * 44;
    const done = G.found.has(i);
    disc(ctx, x, 606, 15, done ? '#ffcf4d' : 'rgba(255,255,255,.14)');
    if (done) star(ctx, x, 606, 9, '#8a5a10');
    else text('?', x, 607, 16, 'rgba(255,255,255,.55)');
  }
  text(left === 0 ? 'All seven found!' : left + ' difference' + (left === 1 ? '' : 's') + ' still hiding', W / 2, 644, 22, '#ffe9b8');
  if (G.message && now - G.messageAt < 3.4) {
    text(G.message, W / 2, 676, 19, '#a8e6d8', 'center', 600);
  } else if (G.mode !== 'play') {
    text(G.mode === 'title' ? 'Six scenes · seven differences each · one lantern timer' : 'Click to continue', W / 2, 676, 17, 'rgba(216,200,242,.75)', 'center', 600);
  } else {
    text('Click either picture where the twins disagree  ·  H = hint (' + G.hints + ' left)  ·  arrows + Enter work too', W / 2, 676, 17, 'rgba(216,200,242,.75)', 'center', 600);
  }
  text('Score ' + G.score + (G.combo > 1 ? '   ·   combo ×' + G.combo : ''), 36, 606, 22, '#ffd166', 'left');
  text('Scene ' + (G.scene + 1) + ' / ' + SCENES.length, 1244, 606, 22, '#d8c8f2', 'right');
  // scene picker chips
  SCENES.forEach((s, i) => {
    const x = 36 + i * 52;
    const open = i < G.unlocked;
    roundedRect(ctx, x, 648, 44, 40, 10);
    ctx.fillStyle = i === G.scene ? '#ffcf4d' : open ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.05)';
    ctx.fill();
    text(open ? String(i + 1) : '·', x + 22, 669, 19, i === G.scene ? '#4a3208' : '#e8def8');
    for (let k = 0; k < G.stars[i]; k++) star(ctx, x + 12 + k * 11, 640, 5.5, '#ffd166');
  });
  text(isMuted() ? 'M: sound off' : 'M: sound on', 1244, 676, 16, 'rgba(216,200,242,.7)', 'right', 600);
}

function overlayCard(title, lines, button) {
  ctx.fillStyle = 'rgba(16,13,38,.62)';
  ctx.fillRect(0, 0, W, H);
  roundedRect(ctx, W / 2 - 330, 168, 660, 384, 26);
  const g = ctx.createLinearGradient(0, 168, 0, 552);
  g.addColorStop(0, '#fff8e6');
  g.addColorStop(1, '#f6e3bc');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = '#c9962e';
  ctx.lineWidth = 3;
  ctx.stroke();
  lantern(ctx, W / 2 - 268, 238, 1.2, '#ffcf6e', '#8a4b32');
  lantern(ctx, W / 2 + 268, 238, 1.2, '#ffcf6e', '#8a4b32');
  text(title, W / 2, 232, 46, '#4a3208');
  lines.forEach((line, i) => text(line, W / 2, 292 + i * 34, 21, '#6b4e1e', 'center', 600));
  if (button) {
    roundedRect(ctx, W / 2 - 170, 462, 340, 58, 16);
    ctx.fillStyle = '#c94f6d';
    ctx.fill();
    text(button, W / 2, 492, 24, '#fff8e6');
  }
}

function drawTitle(now) {
  drawPanel(LEFT, 'L', now);
  drawPanel(RIGHT, 'R', now);
  overlayCard('Twin Lanterns', [
    'Six painted places, each drawn twice — almost.',
    'Seven small things differ between the twins.',
    'Click either picture where they disagree.',
    'Find all seven before the lantern timer dies.',
    'Wrong clicks cost 5 seconds. Hints cost 40 points.',
  ], '▶  Start: ' + SCENES[0].name);
}

function drawEnd(now) {
  drawPanel(LEFT, 'L', now);
  drawPanel(RIGHT, 'R', now);
  if (G.mode === 'win' || G.mode === 'campaign') {
    const stars = G.stars[G.scene];
    overlayCard(G.mode === 'campaign' ? 'All six places lit!' : scene().name + ' complete!', [
      '★'.repeat(stars) + '☆'.repeat(3 - stars) + '   ' + stars + ' of 3 stars',
      'Score ' + G.score + '  ·  best combo ×' + G.bestCombo + '  ·  ' + G.mistakes + ' wrong clicks',
      'Time bonus included: ' + Math.round(G.timeLeft) * 2 + ' points',
      G.mode === 'campaign' ? 'Campaign total ' + G.campaignScore + ' — replay any scene below.' : 'Next twin picture: ' + SCENES[G.scene + 1].name,
    ], G.mode === 'campaign' ? '▶  Play again' : '▶  Next scene');
  } else {
    overlayCard('The lantern went out', [
      remaining() + ' difference' + (remaining() === 1 ? '' : 's') + ' still hiding in ' + scene().name + '.',
      'Score ' + G.score + '  ·  ' + G.mistakes + ' wrong clicks',
      'The twins keep their secrets — this time.',
    ], '↻  Try again');
  }
}

function drawReticle() {
  if (!G.reticle.visible || G.mode !== 'play') return;
  const o = G.reticle.side === 'L' ? LEFT : RIGHT;
  const x = o.x + G.reticle.x;
  const y = o.y + G.reticle.y;
  ctx.strokeStyle = '#7ad1c3';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 34, y); ctx.lineTo(x - 14, y);
  ctx.moveTo(x + 14, y); ctx.lineTo(x + 34, y);
  ctx.moveTo(x, y - 34); ctx.lineTo(x, y - 14);
  ctx.moveTo(x, y + 14); ctx.lineTo(x, y + 34);
  ctx.stroke();
}

function drawFx(now, dt) {
  G.particles = G.particles.filter((p) => now - p.born < p.life);
  for (const p of G.particles) {
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 190 * dt;
    const k = 1 - (now - p.born) / p.life;
    disc(ctx, p.x, p.y, p.r * k + 0.6, p.color);
  }
  G.floaters = G.floaters.filter((f) => now - f.at < 1.2);
  for (const f of G.floaters) {
    const age = now - f.at;
    text(f.text, f.x, f.y - age * 46, 26, 'rgba(255,207,77,' + (1 - age / 1.2).toFixed(3) + ')');
  }
}

function frame() {
  const nowMs = performance.now();
  const now = nowMs / 1000;
  const dt = Math.min(0.05, (nowMs - G.lastTick) / 1000);
  G.lastTick = nowMs;
  if (G.mode === 'play') {
    G.timeLeft -= dt;
    G.elapsed += dt;
    if (G.timeLeft <= 0) { G.timeLeft = 0; loseScene(); }
  }
  backdrop(now);
  ctx.save();
  if (now - G.shake < 0.32) {
    const k = 1 - (now - G.shake) / 0.32;
    ctx.translate(Math.sin(now * 90) * 7 * k, 0);
  }
  if (G.mode === 'title') drawTitle(now);
  else if (G.mode === 'play') { drawPanel(LEFT, 'L', now); drawPanel(RIGHT, 'R', now); }
  else drawEnd(now);
  ctx.restore();
  drawHud(now);
  drawReticle();
  drawFx(now, dt);
  requestAnimationFrame(frame);
}

// ---------- input ----------
function toStage(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointerdown', (ev) => {
  const { x, y } = toStage(ev);
  if (G.mode === 'title') { soundClick(); G.score = 0; G.campaignScore = 0; startScene(0); return; }
  if (G.mode === 'win') { soundClick(); G.score = 0; startScene(G.scene + 1); return; }
  if (G.mode === 'campaign') { soundClick(); G.score = 0; G.campaignScore = 0; startScene(0); return; }
  if (G.mode === 'lose') { soundClick(); G.score = 0; startScene(G.scene); return; }
  // scene chips
  for (let i = 0; i < SCENES.length; i++) {
    if (x >= 36 + i * 52 && x <= 80 + i * 52 && y >= 648 && y <= 688 && i < G.unlocked) {
      soundClick(); G.score = 0; startScene(i); return;
    }
  }
  for (const [side, o] of [['L', LEFT], ['R', RIGHT]]) {
    if (x >= o.x && x <= o.x + PANEL_W && y >= o.y && y <= o.y + PANEL_H) {
      guess(side, x - o.x, y - o.y);
      return;
    }
  }
});

window.addEventListener('keydown', (ev) => {
  const key = ev.key.toLowerCase();
  if (key === 'm') { setMuted(!isMuted()); return; }
  if (key === 'h') { useHint(); return; }
  if (key === 'r' && G.mode !== 'title') { G.score = 0; startScene(G.scene); return; }
  if (/^[1-6]$/.test(key)) {
    const i = Number(key) - 1;
    if (i < G.unlocked) { G.score = 0; startScene(i); }
    return;
  }
  if (key === 'enter' || key === ' ') {
    ev.preventDefault();
    if (G.mode === 'title') { G.score = 0; startScene(0); }
    else if (G.mode === 'win') { G.score = 0; startScene(G.scene + 1); }
    else if (G.mode === 'campaign') { G.score = 0; G.campaignScore = 0; startScene(0); }
    else if (G.mode === 'lose') { G.score = 0; startScene(G.scene); }
    else if (G.reticle.visible) guess(G.reticle.side, G.reticle.x, G.reticle.y);
    return;
  }
  const step = ev.shiftKey ? 42 : 14;
  const r = G.reticle;
  if (key === 'arrowleft') { r.visible = true; r.x -= step; if (r.x < 0) { r.side = 'L'; r.x = PANEL_W + r.x; } }
  else if (key === 'arrowright') { r.visible = true; r.x += step; if (r.x > PANEL_W) { r.side = 'R'; r.x -= PANEL_W; } }
  else if (key === 'arrowup') { r.visible = true; r.y = Math.max(0, r.y - step); }
  else if (key === 'arrowdown') { r.visible = true; r.y = Math.min(PANEL_H, r.y + step); }
  else return;
  ev.preventDefault();
  r.x = Math.max(0, Math.min(PANEL_W, r.x));
});

// Staged screenshots + play-test hook: ?shot=cover|market|shrine|win
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'cover') {
  startScene(0);
  G.score = 425; G.combo = 3; G.timeLeft = 104; G.elapsed = 46;
  [0, 2, 3].forEach((i) => G.found.add(i));
  say('The big sail lost its stripe  ·  4 to go');
} else if (shot === 'market') {
  G.unlocked = 6; G.stars = [3, 0, 0, 0, 0, 0];
  startScene(1);
  G.score = 550; G.combo = 4; G.timeLeft = 88; G.elapsed = 62;
  [2, 3, 5].forEach((i) => G.found.add(i));
  G.hintDiff = 4; G.hintAt = performance.now() / 1000 - 0.4; G.hints = 2;
  say('A lantern glows near one difference (−40)');
} else if (shot === 'shrine') {
  G.unlocked = 6; G.stars = [3, 2, 0, 0, 0, 0];
  startScene(2);
  G.score = 300; G.combo = 2; G.timeLeft = 121; G.elapsed = 44;
  [0, 4].forEach((i) => G.found.add(i));
  say('The deer lost its spots  ·  5 to go');
} else if (shot === 'win') {
  G.unlocked = 6; G.stars = [3, 3, 2, 3, 0, 0];
  startScene(3);
  G.score = 875; G.combo = 7; G.bestCombo = 7; G.mistakes = 1;
  G.timeLeft = 63; G.elapsed = 102;
  scene().diffs.forEach((d, i) => G.found.add(i));
  G.stars[3] = 3;
  G.mode = 'win';
  say('All seven found!');
}

window.__twinLanterns = { G, SCENES, startScene, guess, useHint, remaining };
requestAnimationFrame(frame);
