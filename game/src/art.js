// Procedural painting helpers for Twin Lanterns. Every picture in the game is
// drawn with these primitives at runtime: no image files, no network.

export function skyGradient(ctx, w, h, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function glowDisc(ctx, x, y, r, color, halo) {
  const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 3.2);
  g.addColorStop(0, halo);
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x, y, r, color);
}

export function cloud(ctx, x, y, s, color) {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 26], [-30, 6, 19], [30, 7, 21], [-12, -10, 18], [16, -8, 16]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillRect(x - 46 * s, y, 92 * s, 13 * s);
}

export function bird(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, y);
  ctx.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 11 * s, y);
  ctx.stroke();
}

export function pineTree(ctx, x, y, s, trunk, leaf, leafDark) {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - 4 * s, y - 26 * s, 8 * s, 26 * s);
  const tiers = [[46, 0], [38, -34], [29, -64], [19, -90]];
  tiers.forEach(([half, dy], i) => {
    ctx.fillStyle = i % 2 ? leafDark : leaf;
    ctx.beginPath();
    ctx.moveTo(x - half * s, y - 18 * s + dy * s);
    ctx.lineTo(x + half * s, y - 18 * s + dy * s);
    ctx.lineTo(x, y - 62 * s + dy * s);
    ctx.closePath();
    ctx.fill();
  });
}

export function roundTree(ctx, x, y, s, trunk, leaf, leafDark, fruit) {
  ctx.strokeStyle = trunk;
  ctx.lineWidth = 9 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + 4 * s, y - 42 * s, x - 2 * s, y - 74 * s);
  ctx.stroke();
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - 48 * s);
  ctx.quadraticCurveTo(x - 26 * s, y - 66 * s, x - 38 * s, y - 88 * s);
  ctx.moveTo(x + 2 * s, y - 56 * s);
  ctx.quadraticCurveTo(x + 28 * s, y - 72 * s, x + 40 * s, y - 92 * s);
  ctx.stroke();
  const blobs = [[0, -112, 44], [-40, -92, 30], [40, -94, 31], [-18, -132, 30], [22, -130, 28]];
  blobs.forEach(([dx, dy, r], i) => disc(ctx, x + dx * s, y + dy * s, r * s, i % 2 ? leafDark : leaf));
  if (fruit) {
    for (const [dx, dy] of [[-30, -104], [8, -96], [34, -116], [-6, -132], [18, -84], [-44, -84]]) {
      disc(ctx, x + dx * s, y + dy * s, 4.5 * s, fruit);
    }
  }
}

export function house(ctx, x, y, s, wall, roof, door, windowLit) {
  ctx.fillStyle = wall;
  ctx.fillRect(x - 44 * s, y - 62 * s, 88 * s, 62 * s);
  ctx.fillStyle = roof;
  ctx.beginPath();
  ctx.moveTo(x - 56 * s, y - 60 * s);
  ctx.lineTo(x + 56 * s, y - 60 * s);
  ctx.lineTo(x, y - 104 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = door;
  ctx.fillRect(x - 11 * s, y - 38 * s, 22 * s, 38 * s);
  disc(ctx, x + 6 * s, y - 19 * s, 2.4 * s, '#f6d67c');
  for (const dx of [-30, 30]) {
    ctx.fillStyle = windowLit ? '#ffd873' : '#33506b';
    ctx.fillRect(x + dx * s - 10 * s, y - 50 * s, 20 * s, 20 * s);
    ctx.strokeStyle = 'rgba(60,40,25,.65)';
    ctx.lineWidth = 2 * s;
    ctx.strokeRect(x + dx * s - 10 * s, y - 50 * s, 20 * s, 20 * s);
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y - 50 * s);
    ctx.lineTo(x + dx * s, y - 30 * s);
    ctx.stroke();
  }
}

export function lantern(ctx, x, y, s, body, cap) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
  g.addColorStop(0, 'rgba(255,196,96,.55)');
  g.addColorStop(1, 'rgba(255,196,96,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, 34 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(x, y, 13 * s, 16 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,50,20,.45)';
  ctx.lineWidth = 1.4 * s;
  for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, 13 * Math.abs(Math.cos(k * 1.4))) * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = cap;
  ctx.fillRect(x - 7 * s, y - 20 * s, 14 * s, 5 * s);
  ctx.fillRect(x - 7 * s, y + 15 * s, 14 * s, 5 * s);
  ctx.strokeStyle = cap;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(x, y + 20 * s);
  ctx.lineTo(x, y + 30 * s);
  ctx.stroke();
}

export function boat(ctx, x, y, s, hull, sail, stripe) {
  ctx.strokeStyle = '#5a3d26';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - 8 * s);
  ctx.lineTo(x, y - 96 * s);
  ctx.stroke();
  ctx.fillStyle = sail;
  ctx.beginPath();
  ctx.moveTo(x + 4 * s, y - 94 * s);
  ctx.lineTo(x + 4 * s, y - 16 * s);
  ctx.lineTo(x + 52 * s, y - 16 * s);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 4 * s, y - 86 * s);
  ctx.lineTo(x - 4 * s, y - 16 * s);
  ctx.lineTo(x - 38 * s, y - 16 * s);
  ctx.closePath();
  ctx.fill();
  if (stripe) {
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 7 * s;
    ctx.beginPath();
    ctx.moveTo(x + 6 * s, y - 44 * s);
    ctx.lineTo(x + 34 * s, y - 44 * s);
    ctx.stroke();
  }
  ctx.fillStyle = hull;
  ctx.beginPath();
  ctx.moveTo(x - 58 * s, y - 10 * s);
  ctx.lineTo(x + 58 * s, y - 10 * s);
  ctx.lineTo(x + 40 * s, y + 16 * s);
  ctx.lineTo(x - 40 * s, y + 16 * s);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.fillRect(x - 58 * s, y - 14 * s, 116 * s, 5 * s);
}

export function flag(ctx, x, y, s, color, flip = 1) {
  ctx.strokeStyle = '#4a3626';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 54 * s);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - 54 * s);
  ctx.quadraticCurveTo(x + 20 * flip * s, y - 50 * s, x + 38 * flip * s, y - 44 * s);
  ctx.quadraticCurveTo(x + 20 * flip * s, y - 38 * s, x, y - 34 * s);
  ctx.closePath();
  ctx.fill();
}

export function cat(ctx, x, y, s, fur, ear) {
  ctx.fillStyle = fur;
  ctx.beginPath();
  ctx.ellipse(x, y - 12 * s, 20 * s, 13 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x + 18 * s, y - 24 * s, 11 * s, fur);
  for (const dx of [11, 25]) {
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.moveTo(x + (dx - 5) * s, y - 31 * s);
    ctx.lineTo(x + dx * s, y - 43 * s);
    ctx.lineTo(x + (dx + 5) * s, y - 31 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = ear;
    ctx.beginPath();
    ctx.moveTo(x + (dx - 2.5) * s, y - 32 * s);
    ctx.lineTo(x + dx * s, y - 39 * s);
    ctx.lineTo(x + (dx + 2.5) * s, y - 32 * s);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 18 * s, y - 14 * s);
  ctx.quadraticCurveTo(x - 34 * s, y - 26 * s, x - 30 * s, y - 42 * s);
  ctx.stroke();
  disc(ctx, x + 15 * s, y - 25 * s, 1.8 * s, '#22242c');
  disc(ctx, x + 22 * s, y - 25 * s, 1.8 * s, '#22242c');
}

export function star(ctx, x, y, r, color, rot = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function flower(ctx, x, y, s, petal, center) {
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    disc(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5 * s, petal);
  }
  disc(ctx, x, y, 4 * s, center);
}

export function grassTuft(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.2 * s;
  ctx.lineCap = 'round';
  for (const dx of [-7, -3, 0, 3, 7]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y);
    ctx.quadraticCurveTo(x + dx * 1.5 * s, y - 9 * s, x + dx * 2 * s, y - 15 * s);
    ctx.stroke();
  }
}

export function waveLine(ctx, x, y, len, color, s = 1) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i <= len; i += 4) {
    const px = x + i;
    const py = y + Math.sin(i / 11) * 3 * s;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.stroke();
}

export function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Deterministic scatter so both twins share every speck of texture.
export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function speckles(ctx, seed, x, y, w, h, count, colors, rMax = 2.4) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    disc(ctx, x + rnd() * w, y + rnd() * h, 0.8 + rnd() * rMax, colors[i % colors.length]);
  }
}
