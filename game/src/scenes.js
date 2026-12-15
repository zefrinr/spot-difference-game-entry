// The six twin pictures of Twin Lanterns. Each scene paints itself twice:
// paint(ctx, 'L') and paint(ctx, 'R') share every brushstroke except the
// seven listed differences, so the pair is near-identical by construction.
import {
  skyGradient, disc, glowDisc, cloud, bird, pineTree, roundTree, house,
  lantern, boat, flag, cat, star, flower, grassTuft, waveLine, speckles, seeded,
} from './art.js';

export const PANEL_W = 580;
export const PANEL_H = 440;

function harbor(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#7ec8e8'], [0.55, '#cdeef5'], [0.72, '#ffe3b3'], [1, '#ffd9a0']]);
  glowDisc(ctx, 96, 78, R ? 30 : 38, R ? '#ffb84d' : '#ffd94d', 'rgba(255,205,110,.5)');
  cloud(ctx, 250, 64, 0.9, 'rgba(255,255,255,.92)');
  cloud(ctx, 452, 96, 0.7, 'rgba(255,255,255,.85)');
  cloud(ctx, 150, 128, 0.55, 'rgba(255,255,255,.7)');
  bird(ctx, 330, 70, 1, '#2c4a63');
  bird(ctx, 372, 92, 0.8, '#2c4a63');
  if (!R) bird(ctx, 292, 104, 0.7, '#2c4a63');
  // far headland + lighthouse
  ctx.fillStyle = '#5d8a72';
  ctx.beginPath();
  ctx.moveTo(0, 292); ctx.quadraticCurveTo(120, 210, 250, 262); ctx.quadraticCurveTo(360, 300, 580, 268);
  ctx.lineTo(580, 320); ctx.lineTo(0, 320); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath();
  ctx.moveTo(486, 268); ctx.lineTo(496, 176); ctx.lineTo(520, 176); ctx.lineTo(530, 268); ctx.closePath(); ctx.fill();
  ctx.fillStyle = R ? '#2e7fa8' : '#d94f4f';
  ctx.fillRect(491, 214, 34, 20);
  ctx.fillRect(494, 182, 28, 14);
  ctx.fillStyle = '#33414f';
  ctx.fillRect(492, 158, 32, 18);
  disc(ctx, 508, 167, 6, '#ffe89a');
  ctx.beginPath(); ctx.moveTo(488, 158); ctx.lineTo(528, 158); ctx.lineTo(508, 138); ctx.closePath(); ctx.fill();
  // sea
  const sea = ctx.createLinearGradient(0, 300, 0, 440);
  sea.addColorStop(0, '#3f9db8'); sea.addColorStop(1, '#1f6f96');
  ctx.fillStyle = sea; ctx.fillRect(0, 300, 580, 140);
  for (let i = 0; i < 7; i++) waveLine(ctx, 24 + (i % 3) * 170, 322 + i * 16, 120, 'rgba(255,255,255,.35)');
  speckles(ctx, 41, 0, 306, 580, 128, 90, ['rgba(255,255,255,.5)', 'rgba(160,225,245,.6)'], 1.8);
  boat(ctx, 150, 348, 1.05, '#8a4b32', '#fff6e0', R ? null : '#e05a4e');
  boat(ctx, 372, 378, 0.72, '#2e6f8e', '#ffe9c9', '#2e9e7a');
  // dock, houses, crates
  ctx.fillStyle = '#9a6b43'; ctx.fillRect(0, 404, 580, 36);
  ctx.strokeStyle = 'rgba(70,45,25,.5)'; ctx.lineWidth = 2;
  for (let x = 20; x < 580; x += 46) { ctx.beginPath(); ctx.moveTo(x, 404); ctx.lineTo(x - 8, 440); ctx.stroke(); }
  house(ctx, 66, 404, 0.72, '#fdf3d8', '#c65b45', '#7a4a2b', true);
  house(ctx, 520, 404, 0.62, '#e8f2fb', '#3e6f9e', '#5a3d26', !R);
  flag(ctx, 238, 404, 1, R ? '#f2b138' : '#e05a4e');
  for (const [x, c] of [[286, '#b07a45'], [318, '#96683a']]) {
    ctx.fillStyle = c; ctx.fillRect(x, 378, 30, 26);
    ctx.strokeStyle = 'rgba(70,45,25,.6)'; ctx.strokeRect(x, 378, 30, 26);
    ctx.beginPath(); ctx.moveTo(x, 378); ctx.lineTo(x + 30, 404); ctx.moveTo(x + 30, 378); ctx.lineTo(x, 404); ctx.stroke();
  }
  if (!R) { disc(ctx, 296, 372, 7, '#e8862e'); disc(ctx, 310, 372, 7, '#f2a03d'); disc(ctx, 303, 362, 7, '#e8862e'); }
  lantern(ctx, 440, 368, 0.85, '#ffcf6e', '#8a4b32');
  cat(ctx, 478, 406, 0.8, '#e8862e', '#f2b8c6');
}

function market(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#2b2a55'], [0.6, '#54407a'], [1, '#8a5570']]);
  glowDisc(ctx, 508, 64, 26, '#f6ecd2', 'rgba(246,236,210,.35)');
  disc(ctx, R ? 522 : 496, R ? 52 : 56, 22, '#3a3668');
  speckles(ctx, 7, 0, 0, 580, 190, 110, ['#ffffff', '#ffe9a8', '#bcd6ff'], 1.6);
  if (!R) star(ctx, 120, 58, 9, '#ffe89a');
  star(ctx, 300, 40, 6, '#ffffff');
  // rooftops
  ctx.fillStyle = '#241f42';
  ctx.beginPath();
  ctx.moveTo(0, 210); ctx.lineTo(90, 150); ctx.lineTo(180, 210); ctx.lineTo(280, 142);
  ctx.lineTo(390, 210); ctx.lineTo(480, 156); ctx.lineTo(580, 210); ctx.lineTo(580, 440); ctx.lineTo(0, 440);
  ctx.closePath(); ctx.fill();
  for (const [x, y] of [[70, 196], [150, 206], [330, 192], [430, 204]]) {
    ctx.fillStyle = '#ffd873'; ctx.fillRect(x, y, 16, 20);
  }
  ctx.fillStyle = R ? '#33506b' : '#ffd873'; ctx.fillRect(252, 200, 16, 20);
  // lantern strings
  const string = (y0, sag, n, colors, skip = -1) => {
    ctx.strokeStyle = 'rgba(20,16,40,.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-6, y0); ctx.quadraticCurveTo(290, y0 + sag * 2, 586, y0); ctx.stroke();
    for (let i = 0; i < n; i++) {
      if (i === skip) continue;
      const t = (i + 0.5) / n;
      const x = -6 + t * 592;
      const y = y0 + sag * 2 * 2 * t * (1 - t) + 22;
      lantern(ctx, x, y, 0.8, colors[i % colors.length], '#5a2e3e');
    }
  };
  string(86, 34, 7, ['#ff9d5c', '#ffd166', '#ef6f8f'], R ? 3 : -1);
  string(150, 26, 6, ['#ffd166', '#7ad1c3', '#ff9d5c']);
  // stalls
  const stall = (x, awning, goods) => {
    ctx.fillStyle = '#6b4630'; ctx.fillRect(x - 78, 318, 156, 14);
    ctx.fillRect(x - 70, 332, 12, 72); ctx.fillRect(x + 58, 332, 12, 72);
    ctx.fillStyle = awning;
    ctx.beginPath();
    ctx.moveTo(x - 92, 292); ctx.lineTo(x + 92, 292); ctx.lineTo(x + 66, 252); ctx.lineTo(x - 66, 252);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = -2; i <= 2; i += 2) {
      ctx.beginPath();
      ctx.moveTo(x + i * 26 - 13, 292); ctx.lineTo(x + i * 26 + 13, 292);
      ctx.lineTo(x + i * 22 + 11, 252); ctx.lineTo(x + i * 22 - 11, 252);
      ctx.closePath(); ctx.fill();
    }
    goods(x);
  };
  stall(140, R ? '#2e9e7a' : '#c94f6d', (x) => {
    for (let i = 0; i < 6; i++) disc(ctx, x - 52 + i * 21, 308, 9, ['#e8862e', '#f2b138', '#d94f4f'][i % 3]);
    for (let i = 0; i < 5; i++) disc(ctx, x - 42 + i * 21, 292, 8, ['#f2b138', '#d94f4f', '#e8862e'][i % 3]);
  });
  stall(430, '#3e6f9e', (x) => {
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = ['#7ad1c3', '#ef6f8f', '#ffd166', '#9d8df1'][i];
      ctx.fillRect(x - 60 + i * 32, 282, 24, 36);
    }
    if (!R) flower(ctx, x + 58, 296, 1.1, '#ef6f8f', '#ffd166');
  });
  ctx.fillStyle = '#3a2c50'; ctx.fillRect(0, 404, 580, 36);
  speckles(ctx, 19, 0, 406, 580, 32, 70, ['rgba(255,217,150,.35)', 'rgba(180,160,230,.4)'], 1.7);
  cat(ctx, 292, 406, 0.9, '#f2ede2', '#f2b8c6');
  if (R) disc(ctx, 330, 398, 8, '#ef6f8f'); else disc(ctx, 330, 398, 8, '#7ad1c3');
  flag(ctx, 36, 404, 0.9, '#ffd166');
}

function shrine(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#a8d8c8'], [0.6, '#dff2d8'], [1, '#f6ecd2']]);
  glowDisc(ctx, 500, 66, R ? 22 : 30, '#fff3b0', 'rgba(255,240,170,.5)');
  cloud(ctx, 140, 62, 0.75, 'rgba(255,255,255,.9)');
  cloud(ctx, 350, 44, 0.55, 'rgba(255,255,255,.8)');
  ctx.fillStyle = '#7fae7a';
  ctx.beginPath();
  ctx.moveTo(0, 250); ctx.quadraticCurveTo(170, 170, 340, 232); ctx.quadraticCurveTo(470, 272, 580, 226);
  ctx.lineTo(580, 440); ctx.lineTo(0, 440); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5d9463';
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.quadraticCurveTo(220, 282, 580, 336); ctx.lineTo(580, 440); ctx.lineTo(0, 440);
  ctx.closePath(); ctx.fill();
  pineTree(ctx, 52, 330, 1.15, '#5a3d26', '#2e6f4e', '#245c40');
  pineTree(ctx, 528, 322, 1.3, '#5a3d26', '#2e6f4e', '#245c40');
  pineTree(ctx, 452, 300, 0.8, '#5a3d26', '#357a56', '#2a6446');
  roundTree(ctx, 128, 348, 1.05, '#6b4630', R ? '#e8a2b8' : '#7ab648', R ? '#d98aa6' : '#63963c', R ? null : '#e05a4e');
  // vermilion gate
  ctx.fillStyle = '#c6452e';
  ctx.fillRect(238, 196, 16, 150); ctx.fillRect(326, 196, 16, 150);
  ctx.fillRect(214, 176, 152, 16);
  ctx.beginPath(); ctx.moveTo(204, 176); ctx.quadraticCurveTo(290, 158, 376, 176); ctx.lineTo(376, 188);
  ctx.quadraticCurveTo(290, 172, 204, 188); ctx.closePath(); ctx.fill();
  ctx.fillRect(232, 232, 116, 12);
  if (!R) { ctx.fillStyle = '#f6d67c'; ctx.fillRect(278, 244, 24, 30); disc(ctx, 290, 259, 6, '#c6452e'); }
  // stone lanterns + path
  const stone = (x, y, lit) => {
    ctx.fillStyle = '#9aa3a8';
    ctx.fillRect(x - 16, y - 12, 32, 12);
    ctx.fillRect(x - 6, y - 44, 12, 32);
    ctx.fillRect(x - 14, y - 66, 28, 22);
    ctx.beginPath(); ctx.moveTo(x - 20, y - 66); ctx.lineTo(x + 20, y - 66); ctx.lineTo(x, y - 84);
    ctx.closePath(); ctx.fill();
    disc(ctx, x, y - 88, 5, '#9aa3a8');
    ctx.fillStyle = lit ? '#ffd873' : '#5d6a70';
    ctx.fillRect(x - 7, y - 61, 14, 12);
  };
  stone(196, 392, true);
  stone(388, 392, R);
  ctx.fillStyle = '#d9c9a3';
  ctx.beginPath();
  ctx.moveTo(262, 440); ctx.lineTo(282, 346); ctx.lineTo(300, 346); ctx.lineTo(326, 440);
  ctx.closePath(); ctx.fill();
  speckles(ctx, 31, 250, 350, 90, 86, 40, ['#b8a67e', '#efe3c2'], 2.6);
  // pond
  ctx.fillStyle = '#7fc4c9';
  ctx.beginPath(); ctx.ellipse(92, 408, 84, 26, 0, 0, Math.PI * 2); ctx.fill();
  waveLine(ctx, 40, 404, 90, 'rgba(255,255,255,.55)', 0.8);
  disc(ctx, 128, 412, 12, '#4e9e6a'); disc(ctx, 60, 416, 9, '#4e9e6a');
  flower(ctx, 128, 408, 0.9, '#f2a7c3', '#ffd166');
  if (!R) { ctx.fillStyle = '#e8862e'; ctx.beginPath(); ctx.ellipse(92, 410, 13, 5, 0.3, 0, Math.PI * 2); ctx.fill(); }
  // deer
  const deer = (x, y, s, spots) => {
    ctx.fillStyle = '#b07a4e';
    ctx.beginPath(); ctx.ellipse(x, y - 34 * s, 34 * s, 19 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b07a4e'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    for (const dx of [-24, -14, 16, 26]) { ctx.beginPath(); ctx.moveTo(x + dx * s, y - 22 * s); ctx.lineTo(x + dx * s, y); ctx.stroke(); }
    ctx.lineWidth = 11 * s;
    ctx.beginPath(); ctx.moveTo(x + 28 * s, y - 42 * s); ctx.quadraticCurveTo(x + 42 * s, y - 62 * s, x + 46 * s, y - 76 * s); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + 52 * s, y - 80 * s, 13 * s, 9 * s, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 3 * s;
    for (const dx of [44, 54]) {
      ctx.beginPath(); ctx.moveTo(x + dx * s, y - 88 * s);
      ctx.quadraticCurveTo(x + (dx - 4) * s, y - 104 * s, x + (dx - 10) * s, y - 110 * s); ctx.stroke();
    }
    if (spots) for (const [dx, dy] of [[-16, -42], [0, -34], [14, -44], [-4, -48]]) disc(ctx, x + dx * s, y + dy * s, 3.4 * s, '#f6ecd2');
    disc(ctx, x + 56 * s, y - 82 * s, 2.2 * s, '#2b2118');
  };
  deer(472, 404, 0.92, !R);
  for (let i = 0; i < 9; i++) grassTuft(ctx, 30 + i * 64, 434, 0.9, '#4e8a52');
  flower(ctx, 352, 420, 0.9, '#ffffff', '#f2b138');
  flower(ctx, R ? 420 : 396, 428, 0.9, '#f2a7c3', '#ffd166');
}

function oasis(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#f7c873'], [0.55, '#f9dfa8'], [1, '#f6ecd2']]);
  glowDisc(ctx, 290, 92, R ? 54 : 44, '#fff0b8', 'rgba(255,225,150,.55)');
  cloud(ctx, 110, 70, 0.7, 'rgba(255,246,224,.9)');
  cloud(ctx, 470, 58, 0.6, 'rgba(255,246,224,.85)');
  bird(ctx, 150, 130, 0.9, '#8a5a34');
  if (!R) bird(ctx, 196, 108, 0.7, '#8a5a34');
  const dune = (y, amp, color, seed) => {
    const rnd = seeded(seed);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let x = 0; x <= 580; x += 58) ctx.quadraticCurveTo(x + 29, y - amp * (0.5 + rnd()), x + 58, y);
    ctx.lineTo(580, 440); ctx.lineTo(0, 440); ctx.closePath(); ctx.fill();
  };
  dune(268, 44, '#e8b96e', 3);
  dune(330, 36, '#dfa856', 5);
  dune(398, 26, '#d29a44', 9);
  speckles(ctx, 53, 0, 300, 580, 136, 120, ['rgba(255,240,200,.6)', 'rgba(170,115,50,.45)'], 1.8);
  // pond
  ctx.fillStyle = '#4fb3b0';
  ctx.beginPath(); ctx.ellipse(300, 392, 150, 36, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#79cbc4';
  ctx.beginPath(); ctx.ellipse(300, 386, 128, 27, 0, 0, Math.PI * 2); ctx.fill();
  waveLine(ctx, R ? 238 : 220, R ? 396 : 388, 150, 'rgba(255,255,255,.6)', 0.9);
  // palms
  const palm = (x, y, s, lean, dates) => {
    ctx.strokeStyle = '#8a5f38'; ctx.lineWidth = 11 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 30 * s, y - 80 * s, x + lean * 58 * s, y - 140 * s); ctx.stroke();
    const tx = x + lean * 58 * s, ty = y - 140 * s;
    ctx.strokeStyle = '#3e8a52'; ctx.lineWidth = 6 * s;
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.08 + i * 0.14);
      ctx.beginPath(); ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * 52 * s, ty - Math.sin(a) * 44 * s,
        tx + Math.cos(a) * 84 * s, ty - Math.sin(a) * 30 * s + 26 * s);
      ctx.stroke();
    }
    if (dates) for (const [dx, dy] of [[-8, 12], [6, 16], [0, 24]]) disc(ctx, tx + dx * s, ty + dy * s, 6 * s, '#e8862e');
    disc(ctx, tx - 10 * s, ty + 6 * s, 7 * s, '#6b4630');
    disc(ctx, tx + 12 * s, ty + 4 * s, 7 * s, '#6b4630');
  };
  palm(128, 398, 1.05, 1, true);
  palm(478, 404, 0.92, -1, !R);
  // tent + caravan
  ctx.fillStyle = R ? '#3e6f9e' : '#b5502e';
  ctx.beginPath(); ctx.moveTo(36, 402); ctx.lineTo(104, 316); ctx.lineTo(172, 402); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,246,224,.9)';
  ctx.beginPath(); ctx.moveTo(78, 402); ctx.lineTo(104, 352); ctx.lineTo(130, 402); ctx.closePath(); ctx.fill();
  flag(ctx, 104, 330, 0.75, '#ffd166');
  const camel = (x, y, s, blanket) => {
    ctx.fillStyle = '#c99a5e';
    ctx.beginPath(); ctx.ellipse(x, y - 44 * s, 42 * s, 21 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x - 6 * s, y - 66 * s, 17 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#c99a5e'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round';
    for (const dx of [-30, -18, 20, 32]) { ctx.beginPath(); ctx.moveTo(x + dx * s, y - 30 * s); ctx.lineTo(x + dx * s, y); ctx.stroke(); }
    ctx.lineWidth = 13 * s;
    ctx.beginPath(); ctx.moveTo(x + 36 * s, y - 52 * s);
    ctx.quadraticCurveTo(x + 56 * s, y - 78 * s, x + 58 * s, y - 96 * s); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + 66 * s, y - 100 * s, 14 * s, 8 * s, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = blanket;
    ctx.fillRect(x - 24 * s, y - 66 * s, 40 * s, 26 * s);
    ctx.fillStyle = 'rgba(255,246,224,.85)';
    ctx.fillRect(x - 24 * s, y - 56 * s, 40 * s, 5 * s);
    disc(ctx, x + 70 * s, y - 102 * s, 2.2 * s, '#2b2118');
  };
  camel(430, 352, 0.82, R ? '#7a4a9e' : '#c94f6d');
  for (const [x, y] of [[206, 420], [392, 428]]) {
    ctx.fillStyle = '#a8723e'; ctx.fillRect(x, y - 24, 30, 24);
    ctx.strokeStyle = 'rgba(90,55,25,.6)'; ctx.strokeRect(x, y - 24, 30, 24);
  }
  if (!R) lantern(ctx, 222, 382, 0.8, '#ffd166', '#8a4b32');
  grassTuft(ctx, 168, 424, 1, '#5d9463');
  grassTuft(ctx, 452, 420, 1, '#5d9463');
}

function snow(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#8fb6d9'], [0.6, '#cfe4f2'], [1, '#f2f7fb']]);
  glowDisc(ctx, 86, 66, R ? 20 : 28, '#fff6d8', 'rgba(255,244,200,.45)');
  cloud(ctx, 300, 58, 0.85, 'rgba(255,255,255,.95)');
  cloud(ctx, 478, 104, 0.65, 'rgba(255,255,255,.9)');
  ctx.fillStyle = '#e8f1f8';
  ctx.beginPath();
  ctx.moveTo(0, 250); ctx.quadraticCurveTo(150, 196, 300, 240); ctx.quadraticCurveTo(450, 280, 580, 232);
  ctx.lineTo(580, 440); ctx.lineTo(0, 440); ctx.closePath(); ctx.fill();
  pineTree(ctx, 44, 330, 1.25, '#5a3d26', '#2c5f4a', '#224e3c');
  pineTree(ctx, 536, 326, 1.35, '#5a3d26', '#2c5f4a', '#224e3c');
  pineTree(ctx, 470, 300, 0.85, '#5a3d26', '#35705a', '#2a5c48');
  speckles(ctx, 67, 20, 210, 90, 110, 26, ['#ffffff'], 2.6);
  speckles(ctx, 71, 500, 200, 70, 116, 26, ['#ffffff'], 2.6);
  house(ctx, 170, 392, 1.15, '#fdf6e8', R ? '#3e6f9e' : '#b5502e', '#7a4a2b', true);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(104, 274); ctx.lineTo(236, 274); ctx.lineTo(170, 226); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5f38'; ctx.fillRect(212, 240, 16, 34);
  if (!R) {
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    disc(ctx, 224, 222, 10, 'rgba(255,255,255,.85)');
    disc(ctx, 236, 204, 13, 'rgba(255,255,255,.7)');
    disc(ctx, 252, 184, 16, 'rgba(255,255,255,.5)');
  }
  house(ctx, 400, 398, 0.92, '#eef4fb', '#5d7a96', '#4a3626', R);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.moveTo(348, 302); ctx.lineTo(452, 302); ctx.lineTo(400, 262); ctx.closePath(); ctx.fill();
  // snowman
  disc(ctx, 292, 398, 30, '#ffffff');
  disc(ctx, 292, 352, 21, '#ffffff');
  disc(ctx, 292, 318, 15, '#ffffff');
  ctx.strokeStyle = '#7a5230'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(274, 352); ctx.lineTo(240, 332); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(310, 352); ctx.lineTo(R ? 338 : 344, R ? 366 : 330); ctx.stroke();
  ctx.fillStyle = '#e8862e';
  ctx.beginPath(); ctx.moveTo(292, 318); ctx.lineTo(316, 322); ctx.lineTo(292, 326); ctx.closePath(); ctx.fill();
  disc(ctx, 286, 312, 2.4, '#2b2118'); disc(ctx, 298, 312, 2.4, '#2b2118');
  ctx.fillStyle = R ? '#2e9e7a' : '#c94f6d';
  ctx.fillRect(276, 330, 32, 9);
  ctx.fillRect(298, 339, 10, 24);
  disc(ctx, 292, 356, 3, '#2b2118'); disc(ctx, 292, 372, 3, '#2b2118');
  if (!R) disc(ctx, 292, 388, 3, '#2b2118');
  // sled + lantern + falling snow
  ctx.strokeStyle = '#b5502e'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 428); ctx.lineTo(168, 428); ctx.quadraticCurveTo(182, 428, 180, 416); ctx.stroke();
  ctx.fillStyle = '#c96a45'; ctx.fillRect(104, 412, 58, 8);
  lantern(ctx, 500, 396, 0.9, '#ffd166', '#5a3d26');
  speckles(ctx, 83, 0, 0, 580, 400, 130, ['rgba(255,255,255,.9)'], 2.2);
  cat(ctx, 226, 430, 0.72, '#3a3f4d', '#f2b8c6');
}

function observatory(ctx, side) {
  const R = side === 'R';
  skyGradient(ctx, PANEL_W, PANEL_H, [[0, '#141a38'], [0.65, '#2c2a5e'], [1, '#4a3a72']]);
  speckles(ctx, 97, 0, 0, 580, 300, 170, ['#ffffff', '#ffe9a8', '#bcd6ff'], 1.7);
  star(ctx, 84, 64, 10, '#ffe89a');
  if (!R) star(ctx, 452, 52, 8, '#ffffff');
  star(ctx, 300, 110, 6, '#ffe9a8');
  glowDisc(ctx, 508, 150, 30, '#f6ecd2', 'rgba(246,236,210,.3)');
  disc(ctx, 492, 140, 26, '#2c2a5e');
  // ringed planet
  disc(ctx, 140, 150, 34, R ? '#7ad1c3' : '#ef9d8f');
  ctx.strokeStyle = 'rgba(246,236,210,.85)'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(140, 156, 62, 15, -0.28, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.35)';
  ctx.beginPath(); ctx.ellipse(128, 138, 20, 8, -0.4, 0, Math.PI * 2); ctx.fill();
  // shooting star
  if (!R) {
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(330, 60); ctx.lineTo(386, 92); ctx.stroke();
    disc(ctx, 388, 93, 4, '#ffffff');
  }
  ctx.fillStyle = '#232048';
  ctx.beginPath();
  ctx.moveTo(0, 330); ctx.quadraticCurveTo(200, 282, 400, 322); ctx.quadraticCurveTo(500, 342, 580, 318);
  ctx.lineTo(580, 440); ctx.lineTo(0, 440); ctx.closePath(); ctx.fill();
  pineTree(ctx, 40, 404, 1.1, '#3a2c1e', '#1e4636', '#17382c');
  pineTree(ctx, 540, 400, 1.2, '#3a2c1e', '#1e4636', '#17382c');
  // dome + telescope
  ctx.fillStyle = '#e8e2d2';
  ctx.fillRect(228, 330, 140, 86);
  ctx.fillStyle = '#b8c4d4';
  ctx.beginPath(); ctx.arc(298, 330, 74, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#232048';
  ctx.beginPath();
  ctx.moveTo(298, 256); ctx.lineTo(340, 262); ctx.lineTo(330, 330); ctx.lineTo(298, 330);
  ctx.closePath(); ctx.fill();
  ctx.save();
  ctx.translate(322, 292); ctx.rotate(-0.62);
  ctx.fillStyle = R ? '#f2b138' : '#c94f6d';
  ctx.fillRect(0, -11, 96, 22);
  ctx.fillStyle = '#e8e2d2'; ctx.fillRect(84, -14, 16, 28);
  ctx.fillRect(-16, -7, 16, 14);
  ctx.restore();
  ctx.fillStyle = '#5a3d26'; ctx.fillRect(284, 372, 28, 44);
  ctx.fillStyle = '#ffd873'; ctx.fillRect(244, 352, 20, 20);
  ctx.fillStyle = R ? '#33506b' : '#ffd873'; ctx.fillRect(334, 352, 20, 20);
  flag(ctx, 228, 416, 0.95, '#7ad1c3');
  // garden of glowing mushrooms + fireflies
  const shroom = (x, y, s, cap) => {
    ctx.fillStyle = '#f2ede2'; ctx.fillRect(x - 5 * s, y - 22 * s, 10 * s, 22 * s);
    ctx.fillStyle = cap;
    ctx.beginPath(); ctx.arc(x, y - 22 * s, 18 * s, Math.PI, 0); ctx.closePath(); ctx.fill();
    disc(ctx, x - 7 * s, y - 30 * s, 3 * s, 'rgba(255,255,255,.85)');
    disc(ctx, x + 6 * s, y - 26 * s, 2.4 * s, 'rgba(255,255,255,.85)');
  };
  shroom(120, 424, 1, '#c94f6d');
  shroom(168, 432, 0.7, '#7a4a9e');
  shroom(452, 428, 0.9, R ? '#2e9e7a' : '#c94f6d');
  if (!R) shroom(408, 436, 0.6, '#f2b138');
  const rnd = seeded(113);
  for (let i = 0; i < 26; i++) {
    disc(ctx, 30 + rnd() * 520, 300 + rnd() * 120, 2.2, 'rgba(255,232,150,.9)');
  }
  cat(ctx, 492, 434, 0.78, '#f2ede2', '#f2b8c6');
  lantern(ctx, 84, 386, 0.85, '#ffd166', '#5a3d26');
}

export const SCENES = [
  {
    id: 'harbor', name: 'Harbor Dawn', sub: 'Boats, gulls and one sleepy cat', time: 150, paint: harbor,
    diffs: [
      { x: 96, y: 78, r: 48, label: 'The sun shrank' },
      { x: 292, y: 104, r: 34, label: 'A gull flew away' },
      { x: 508, y: 220, r: 42, label: 'Lighthouse stripes turned blue' },
      { x: 172, y: 304, r: 44, label: 'The big sail lost its stripe' },
      { x: 520, y: 376, r: 40, label: 'Cottage windows went dark' },
      { x: 257, y: 380, r: 36, label: 'The dock flag changed colour' },
      { x: 303, y: 376, r: 36, label: 'Oranges vanished from the crate' },
    ],
  },
  {
    id: 'market', name: 'Lantern Market', sub: 'A night bazaar under paper moons', time: 150, paint: market,
    diffs: [
      { x: 120, y: 58, r: 34, label: 'A bright star went out' },
      { x: 260, y: 210, r: 34, label: 'One window went dark' },
      { x: 290, y: 140, r: 42, label: 'A lantern is missing' },
      { x: 140, y: 272, r: 52, label: 'The fruit stall awning turned green' },
      { x: 488, y: 296, r: 36, label: 'The pink flower is gone' },
      { x: 330, y: 398, r: 32, label: 'The yarn ball changed colour' },
      { x: 508, y: 64, r: 44, label: 'The moon moved its shadow' },
    ],
  },
  {
    id: 'shrine', name: 'Forest Shrine', sub: 'A vermilion gate and a shy deer', time: 165, paint: shrine,
    diffs: [
      { x: 128, y: 250, r: 56, label: 'The tree bloomed pink' },
      { x: 290, y: 259, r: 38, label: 'The gate plaque is missing' },
      { x: 388, y: 344, r: 40, label: 'A stone lantern lit up' },
      { x: 92, y: 410, r: 38, label: 'The pond fish swam off' },
      { x: 472, y: 366, r: 52, label: 'The deer lost its spots' },
      { x: 408, y: 428, r: 34, label: 'A flower hopped sideways' },
      { x: 500, y: 66, r: 42, label: 'The sun is smaller' },
    ],
  },
  {
    id: 'oasis', name: 'Desert Oasis', sub: 'Palms, a tent and a patient camel', time: 165, paint: oasis,
    diffs: [
      { x: 196, y: 108, r: 34, label: 'A bird flew away' },
      { x: 104, y: 360, r: 52, label: 'The tent turned blue' },
      { x: 430, y: 300, r: 50, label: 'The camel blanket changed colour' },
      { x: 478, y: 330, r: 48, label: 'Dates vanished from the palm' },
      { x: 222, y: 382, r: 36, label: 'The lantern is missing' },
      { x: 300, y: 392, r: 52, label: 'The pond ripples shifted' },
      { x: 290, y: 92, r: 52, label: 'The sun grew' },
    ],
  },
  {
    id: 'snow', name: 'Snowy Village', sub: 'Warm windows and a proud snowman', time: 180, paint: snow,
    diffs: [
      { x: 170, y: 252, r: 56, label: 'The cottage roof turned blue' },
      { x: 236, y: 204, r: 44, label: 'Chimney smoke stopped' },
      { x: 400, y: 370, r: 46, label: 'Windows lit up' },
      { x: 292, y: 336, r: 44, label: 'The scarf turned green' },
      { x: 292, y: 388, r: 34, label: 'A coat button is missing' },
      { x: 330, y: 352, r: 40, label: 'The snowman arm dropped' },
      { x: 86, y: 66, r: 42, label: 'The sun shrank' },
    ],
  },
  {
    id: 'observatory', name: 'Star Observatory', sub: 'A dome, a telescope and fireflies', time: 180, paint: observatory,
    diffs: [
      { x: 452, y: 52, r: 34, label: 'A star went out' },
      { x: 140, y: 150, r: 56, label: 'The planet turned teal' },
      { x: 358, y: 76, r: 42, label: 'The shooting star faded' },
      { x: 368, y: 262, r: 48, label: 'The telescope turned gold' },
      { x: 344, y: 362, r: 36, label: 'A window went dark' },
      { x: 452, y: 402, r: 40, label: 'A mushroom cap turned green' },
      { x: 408, y: 424, r: 34, label: 'A small mushroom vanished' },
    ],
  },
];
