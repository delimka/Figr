// Procedural welding scene for the home hero, drawn on a 2D canvas.
// The torch stays in place while the steel plate slides underneath it, so the bead grows forever and the
// loop never has to reset. Behind the plate an overhead crane works in the dim hall: the trolley travels
// along the girder, the hook block swings like a pendulum and hoists up and down. The welding arc is the
// main light source: it lights the plate, the torch, the fumes and the side of the crane that faces it.

import {
  DRUM_Y,
  HOOK_CENTER_Y,
  HOOK_HEIGHT,
  ROPE_OFFSET,
  STEEL_950,
  TAU,
  TROLLEY_HEIGHT,
  buildHall,
  clamp,
  makeCanvas,
  makeHookSprite,
  makeTrolleySprite,
  rand,
  rgba,
  type Sprite,
} from './welding-crane';

export type SceneLayout = {
  width: number;
  height: number;
  /** Arc position in CSS pixels, relative to the canvas. */
  arcX: number;
  arcY: number;
  /** Top of the plate's front face in CSS pixels; at or below `height` the face is out of view. */
  edgeY: number;
  /**
   * Top of the frame that stays visible after the intro, in CSS pixels. The canvas may extend above it
   * for the intro camera move; the crane girder is placed at this line when there is room.
   */
  top: number;
  /** Torch direction in radians, measured from the arc towards the handle. */
  torchAngle: number;
  /** Overall size factor, 1 at a 1440 px wide hero. */
  scale: number;
  dpr: number;
  /** Phones and tablets: a shorter scene with a smaller crane. */
  compact: boolean;
  /** Width on the left kept calm for the hero copy. */
  quietLeft: number;
};

type Spark = {
  x: number;
  y: number; // ground position on the plate (screen y of the point below the spark)
  h: number; // height above the plate
  vx: number;
  vy: number;
  vh: number;
  age: number;
  bounced: number; // age at the last bounce; the trail starts there
  life: number;
  width: number;
  splitAt: number;
  heat: number;
};

type Ripple = { born: number; wobble: number; size: number; time: number };
type Dot = { x: number; y: number; born: number; time: number };
type Puff = { x: number; y: number; vx: number; vy: number; r: number; age: number; life: number; seed: number };

type Crane = {
  unit: number;
  baseX: number;
  travel: number;
  girderTop: number;
  girderBottom: number;
  drumY: number;
  rope: number;
  hoist: number;
  hook: Sprite;
  trolley: Sprite;
};

/** Colour of glowing steel for a temperature between 0 (dark) and 1 (white hot). */
const heatStops: [number, number, number, number][] = [
  [0, 70, 22, 14],
  [0.14, 128, 30, 16],
  [0.3, 205, 62, 22],
  [0.48, 250, 122, 34],
  [0.66, 255, 182, 72],
  [0.84, 255, 228, 150],
  [1, 255, 251, 236],
];

function heatColor(t: number): [number, number, number] {
  const v = clamp(t);
  for (let i = 1; i < heatStops.length; i++) {
    const [p1, r1, g1, b1] = heatStops[i];
    if (v <= p1) {
      const [p0, r0, g0, b0] = heatStops[i - 1];
      const f = (v - p0) / (p1 - p0);
      return [r0 + (r1 - r0) * f, g0 + (g1 - g0) * f, b0 + (b1 - b0) * f];
    }
  }
  return [255, 251, 236];
}

/** Brushed, slightly mottled steel plate that tiles horizontally and vertically. */
function makePlateTile() {
  const w = 640;
  const h = 320;
  const [canvas, g] = makeCanvas(w, h);
  g.fillStyle = '#2e343a';
  g.fillRect(0, 0, w, h);

  const wrap = (draw: (dx: number, dy: number) => void) => {
    for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) draw(dx, dy);
  };

  // Mill-scale blotches: large, soft variations in tone.
  for (let i = 0; i < 46; i++) {
    const x = rand(0, w);
    const y = rand(0, h);
    const r = rand(18, 90);
    const light = Math.random() < 0.45;
    wrap((dx, dy) => {
      const grad = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      grad.addColorStop(0, light ? 'rgba(150,160,170,0.07)' : 'rgba(5,7,9,0.16)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    });
  }

  // Brushing marks along the plate.
  for (let i = 0; i < 1100; i++) {
    const x = rand(0, w);
    const y = rand(0, h);
    const len = rand(20, 320);
    const light = Math.random() < 0.55;
    g.strokeStyle = light ? `rgba(205,214,222,${rand(0.02, 0.07)})` : `rgba(4,6,8,${rand(0.05, 0.14)})`;
    g.lineWidth = rand(0.5, 1.3);
    wrap((dx, dy) => {
      g.beginPath();
      g.moveTo(x + dx, y + dy);
      g.lineTo(x + dx + len, y + dy + rand(-0.6, 0.6));
      g.stroke();
    });
  }

  // A few scratches across the grain.
  for (let i = 0; i < 26; i++) {
    const x = rand(0, w);
    const y = rand(0, h);
    const len = rand(14, 60);
    const angle = rand(-0.5, 0.5) + (Math.random() < 0.5 ? 0 : Math.PI);
    g.strokeStyle = `rgba(200,208,216,${rand(0.04, 0.1)})`;
    g.lineWidth = 0.6;
    wrap((dx, dy) => {
      g.beginPath();
      g.moveTo(x + dx, y + dy);
      g.lineTo(x + dx + Math.cos(angle) * len, y + dy + Math.sin(angle) * len);
      g.stroke();
    });
  }

  // Fine grain.
  const image = g.getImageData(0, 0, w, h);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (Math.random() - 0.5) * 14;
    data[i] += n;
    data[i + 1] += n;
    data[i + 2] += n;
  }
  g.putImageData(image, 0, 0);
  return canvas;
}

function makePuff(color: readonly number[]) {
  const size = 128;
  const [canvas, g] = makeCanvas(size, size);
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, rgba(color, 1));
  grad.addColorStop(0.45, rgba(color, 0.45));
  grad.addColorStop(1, rgba(color, 0));
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return canvas;
}

export function createWeldingScene(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: false })!;
  const plate = makePlateTile();
  const platePattern = ctx.createPattern(plate, 'repeat')!;
  const greyPuff = makePuff([150, 156, 163]);
  const warmPuff = makePuff([255, 168, 105]);

  let layout: SceneLayout | null = null;
  let k = 1;
  let maxSparks = 700;
  let horizon = 0;
  let hall: HTMLCanvasElement | null = null;
  let crane: Crane | null = null;

  const sparks: Spark[] = [];
  const ripples: Ripple[] = [];
  const dots: Dot[] = [];
  const puffs: Puff[] = [];

  let time = 0;
  let travel = 0; // how far the plate has moved, in CSS px
  let lastRipple = 0;
  let sparkDebt = 0;
  let puffDebt = 0;
  let intensity = 1;
  let dipUntil = -1;
  let nextDip = 1.6;
  let pendingBurst = 0;

  // Crane state: trolley position, rope length and pendulum swing of the hook.
  let trolleyX = 0;
  let rope = 0;
  let swing = 0.05;
  let swingSpeed = 0;

  const speed = () => 38 * k; // plate travel, px/s
  const rippleStep = () => 2.4 * k;
  const beadWidth = () => 15 * k;
  const grooveWidth = () => 8 * k;
  const weave = (t: number) => Math.sin(t * 7.4) * 1.3 * k;

  function setupCrane(next: SceneLayout) {
    const unit = k * (next.compact ? 0.8 : 1.2);
    const hookBottom = horizon - 8 * k;
    const blockTop = hookBottom - HOOK_HEIGHT * unit;
    const girderHeight = 40 * k;
    const trolleyHeight = TROLLEY_HEIGHT * unit;
    // The girder sits at the top of the frame when there is room, otherwise it slides up out of view.
    const girderTop = Math.min(next.top + 6 * k, blockTop - 16 * k - trolleyHeight - girderHeight);
    const girderBottom = girderTop + girderHeight;
    const drumY = girderBottom + DRUM_Y * unit;
    const ropeLength = blockTop - drumY;
    const baseX = next.arcX - (next.compact ? 135 : 215) * k;
    const hookCenterY = blockTop + HOOK_CENTER_Y * unit;
    crane = {
      unit,
      baseX,
      travel: (next.compact ? 40 : 75) * k,
      girderTop,
      girderBottom,
      drumY,
      rope: ropeLength,
      hoist: Math.min(16 * k, ropeLength * 0.3),
      hook: makeHookSprite(unit, next.dpr, { x: next.arcX - baseX, y: next.arcY - hookCenterY }),
      trolley: makeTrolleySprite(unit, next.dpr),
    };
    trolleyX = baseX;
    rope = ropeLength;
    hall = buildHall({
      width: next.width,
      height: horizon,
      dpr: next.dpr,
      k,
      arcX: next.arcX,
      arcY: next.arcY,
      girderTop,
      girderBottom,
      quietLeft: next.quietLeft,
    });
  }

  function emitSparks(count: number, arcX: number, arcY: number) {
    for (let i = 0; i < count && sparks.length < maxSparks; i++) {
      const theta = Math.random() * TAU;
      const elevation = rand(0.12, 1.15);
      const fast = Math.random() < 0.3;
      const v = k * (fast ? rand(450, 1100) : rand(100, 420));
      const flat = Math.cos(elevation);
      sparks.push({
        x: arcX + rand(-2, 2) * k,
        y: arcY + rand(-1, 1) * k,
        h: 3 * k,
        vx: v * flat * Math.cos(theta),
        vy: v * flat * Math.sin(theta) * 0.42,
        vh: v * Math.sin(elevation),
        age: 0,
        bounced: 0,
        life: fast ? rand(0.6, 1.5) : rand(0.22, 0.6),
        width: (fast ? 1.8 : 1.2) * k * rand(0.75, 1.25),
        splitAt: Math.random() < 0.16 ? rand(0.4, 0.75) : 2,
        heat: rand(0.86, 1),
      });
    }
  }

  function splitSpark(parent: Spark) {
    const children = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < children && sparks.length < maxSparks; i++) {
      const theta = Math.random() * TAU;
      const elevation = rand(-0.4, 1.1);
      const v = k * rand(70, 230);
      sparks.push({
        x: parent.x,
        y: parent.y,
        h: parent.h,
        vx: parent.vx * 0.3 + v * Math.cos(elevation) * Math.cos(theta),
        vy: parent.vy * 0.3 + v * Math.cos(elevation) * Math.sin(theta) * 0.42,
        vh: parent.vh * 0.3 + v * Math.sin(elevation),
        age: 0,
        bounced: 0,
        life: rand(0.1, 0.26),
        width: 0.8 * k,
        splitAt: 2,
        heat: 0.95,
      });
    }
  }

  function step(dt: number) {
    if (!layout) return;
    time += dt;
    travel += speed() * dt;
    const { arcX, arcY, width, height, edgeY } = layout;
    const ay = arcY + weave(time);

    // Arc flicker with an occasional short dip followed by a crackle of spatter.
    if (time > nextDip) {
      dipUntil = time + rand(0.04, 0.11);
      nextDip = time + rand(1.4, 4.2);
      pendingBurst = Math.round(rand(26, 60));
    }
    if (time < dipUntil) {
      intensity = 0.42;
    } else {
      if (pendingBurst) {
        emitSparks(pendingBurst, arcX, ay);
        pendingBurst = 0;
      }
      intensity = 0.86 + 0.08 * Math.sin(time * 37.1) * Math.sin(time * 23.7) + rand(-0.05, 0.05);
    }

    // Crane: the trolley travels back and forth, the hook lags behind as a damped pendulum.
    if (crane) {
      const period = 14;
      const phase = (TAU * time) / period;
      trolleyX = crane.baseX + crane.travel * Math.sin(phase);
      const acceleration = -crane.travel * (TAU / period) ** 2 * Math.sin(phase);
      const natural = TAU / 2.8;
      swingSpeed += (-natural * natural * swing - acceleration / (120 * k) - 0.3 * swingSpeed) * dt;
      swing += swingSpeed * dt;
      rope = crane.rope - crane.hoist * (0.5 - 0.5 * Math.cos((TAU * time) / 11));
    }

    // New bead ripples as the plate moves.
    while (travel - lastRipple >= rippleStep()) {
      lastRipple += rippleStep();
      ripples.push({ born: lastRipple, wobble: weave(time) / k, size: rand(0.94, 1.06), time });
    }
    const leftEdge = arcX + 20 * k;
    while (ripples.length && leftEdge - (travel - ripples[0].born) < -beadWidth() * 2) ripples.shift();

    // Sparks.
    sparkDebt += dt * 260 * intensity * (layout.compact ? 0.6 : 1);
    const due = Math.floor(sparkDebt);
    sparkDebt -= due;
    emitSparks(due, arcX, ay);

    const gravity = 1150 * k;
    const drag = Math.exp(-dt * 1.1);
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.age += dt;
      s.vx *= drag;
      s.vy *= drag;
      s.vh = s.vh * drag - gravity * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.h += s.vh * dt;
      // Sparks bounce on the plate; past its edges they keep falling.
      if (s.h <= 0 && s.y >= horizon && s.y <= edgeY) {
        s.h = 0;
        if (s.vh < -70 * k) {
          s.vh *= -0.34;
          s.bounced = s.age;
          s.vx *= 0.7;
          s.vy *= 0.7;
        } else {
          s.vh = 0;
          s.vx *= 0.86;
          s.vy *= 0.86;
          s.age += dt * 1.5;
          if (Math.abs(s.vx) + Math.abs(s.vy) < 25 * k) {
            if (Math.random() < 0.35 && dots.length < 160) dots.push({ x: s.x, y: s.y, born: travel, time });
            s.age = s.life;
          }
        }
      }
      if (s.age >= s.splitAt * s.life) {
        splitSpark(s);
        s.age = s.life;
      }
      const sy = s.y - s.h;
      if (s.age >= s.life || s.x < -60 || s.x > width + 60 || sy < -60 || sy > height + 60) {
        sparks[i] = sparks[sparks.length - 1];
        sparks.pop();
      }
    }

    for (let i = dots.length - 1; i >= 0; i--) if (time - dots[i].time > 2.4) dots.splice(i, 1);

    // Fumes.
    puffDebt += dt * 7;
    while (puffDebt >= 1 && puffs.length < 60) {
      puffDebt -= 1;
      puffs.push({
        x: arcX + rand(-5, 5) * k,
        y: ay - 12 * k,
        vx: rand(-10, 14) * k,
        vy: -rand(24, 46) * k,
        r: rand(9, 18) * k,
        age: 0,
        life: rand(3.2, 5.4),
        seed: rand(0, TAU),
      });
    }
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      p.age += dt;
      p.vx += Math.sin(p.age * 1.4 + p.seed) * 9 * k * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.r += 19 * k * dt;
      if (p.age >= p.life) puffs.splice(i, 1);
    }
  }

  /** How strongly the arc lights a point, 0..1. */
  function lightAt(x: number, y: number) {
    if (!layout) return 0;
    return clamp(1 - Math.hypot(x - layout.arcX, (y - layout.arcY) * 0.85) / (640 * k));
  }

  function drawSprite(sprite: Sprite, x: number, y: number, rotation: number, light: number) {
    ctx.save();
    ctx.translate(x, y);
    if (rotation) ctx.rotate(rotation);
    const left = -sprite.originX;
    const top = -sprite.originY;
    ctx.drawImage(sprite.base, left, top, sprite.width, sprite.height);
    ctx.globalAlpha = clamp((1 - light) * 0.92);
    ctx.drawImage(sprite.shadow, left, top, sprite.width, sprite.height);
    if (sprite.rim) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = clamp(light * 1.2 * intensity);
      ctx.drawImage(sprite.rim, left, top, sprite.width, sprite.height);
    }
    ctx.restore();
  }

  function drawCrane() {
    if (!crane) return;
    const u = crane.unit;
    const sin = Math.sin(swing);
    const cos = Math.cos(swing);
    const blockX = trolleyX + rope * sin;
    const blockY = crane.drumY + rope * cos;

    // Trolley on the girder.
    drawSprite(crane.trolley, trolleyX, crane.girderBottom, 0, lightAt(trolleyX, crane.girderBottom) * 0.8);

    // Wire ropes from the drum to the hook block.
    const ropeLight = lightAt(blockX, blockY);
    ctx.lineCap = 'butt';
    for (const side of [-1, 1]) {
      const offset = side * ROPE_OFFSET * u;
      const x0 = trolleyX + offset;
      const x1 = blockX + offset * cos;
      const y1 = blockY - offset * sin;
      const grad = ctx.createLinearGradient(0, crane.drumY, 0, y1);
      grad.addColorStop(0, rgba([70, 76, 84], 0.9));
      grad.addColorStop(1, rgba([150 + 80 * ropeLight, 140 + 40 * ropeLight, 130], 0.95));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2 * u;
      ctx.beginPath();
      ctx.moveTo(x0, crane.drumY);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // Hook block, rotated with the ropes.
    const centerX = blockX + HOOK_CENTER_Y * u * sin;
    const centerY = blockY + HOOK_CENTER_Y * u * cos;
    drawSprite(crane.hook, blockX, blockY, -swing, lightAt(centerX, centerY));
  }

  function drawTorch(arcX: number, arcY: number, angle: number) {
    const tipGap = 13 * k; // visible wire stick-out between the nozzle and the arc
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    const tipX = arcX + ux * tipGap;
    const tipY = arcY + uy * tipGap;

    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(angle);

    const silhouette = new Path2D();
    // Nozzle (cone) along +x; the neck and handle continue behind it.
    silhouette.moveTo(0, -13 * k);
    silhouette.lineTo(78 * k, -19.5 * k);
    silhouette.lineTo(78 * k, 19.5 * k);
    silhouette.lineTo(0, 13 * k);
    silhouette.closePath();

    const metal = (half: number, stops: string[]) => {
      const grad = ctx.createLinearGradient(0, -half, 0, half);
      stops.forEach((color, index) => grad.addColorStop(index / (stops.length - 1), color));
      return grad;
    };

    // Handle with grip ridges.
    ctx.fillStyle = metal(26 * k, ['#060708', '#1a1d21', '#3b4047', '#181b1e', '#050606']);
    ctx.fillRect(292 * k, -26 * k, 1000 * k, 52 * k);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    for (let x = 306 * k; x < 1290 * k; x += 20 * k) ctx.fillRect(x, -26 * k, 8 * k, 52 * k);
    // Handle collar.
    ctx.fillStyle = metal(22 * k, ['#0a0b0c', '#2b2f34', '#5d646b', '#25292d', '#08090a']);
    ctx.fillRect(278 * k, -22 * k, 18 * k, 44 * k);
    // Neck (gooseneck tube).
    ctx.fillStyle = metal(12 * k, ['#0b0d10', '#2f353b', '#a3acb5', '#3c434a', '#0b0d10']);
    ctx.fillRect(92 * k, -12 * k, 190 * k, 24 * k);
    // Insulator between nozzle and neck.
    ctx.fillStyle = metal(21.5 * k, ['#0a0b0c', '#26292d', '#50565d', '#202327', '#08090a']);
    ctx.fillRect(76 * k, -21.5 * k, 18 * k, 43 * k);

    ctx.fillStyle = metal(19.5 * k, ['#1b120b', '#5c3d22', '#c89058', '#f3cf9a', '#b07a43', '#4a3019', '#140d07']);
    ctx.fill(silhouette);

    // Arc light on the torch: strongest at the nozzle mouth.
    ctx.save();
    ctx.clip(silhouette);
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createLinearGradient(0, 0, 95 * k, 0);
    glow.addColorStop(0, rgba([255, 190, 120], 0.85 * intensity));
    glow.addColorStop(0.35, rgba([255, 140, 60], 0.28 * intensity));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, -20 * k, 95 * k, 40 * k);
    ctx.restore();

    // Nozzle mouth.
    ctx.fillStyle = '#0b0806';
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.2 * k, 13 * k, 0, 0, TAU);
    ctx.fill();
    ctx.globalCompositeOperation = 'lighter';
    ctx.strokeStyle = rgba([255, 170, 90], 0.55 * intensity);
    ctx.lineWidth = 1.2 * k;
    ctx.stroke();
    ctx.restore();

    // Glowing wire stick-out.
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const wire = ctx.createLinearGradient(arcX, arcY, tipX, tipY);
    wire.addColorStop(0, 'rgba(255,250,235,1)');
    wire.addColorStop(1, 'rgba(255,140,50,0.3)');
    ctx.strokeStyle = wire;
    ctx.lineWidth = 1.8 * k;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(arcX, arcY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
    ctx.restore();
  }

  function glowAt(x: number, y: number, radius: number, stops: [number, string][], scaleY = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, scaleY);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    for (const [offset, color] of stops) grad.addColorStop(offset, color);
    ctx.fillStyle = grad;
    ctx.fillRect(-radius, -radius, radius * 2, radius * 2);
    ctx.restore();
  }

  function edgeGlint(arcX: number, y: number, reach: number, alpha: number) {
    const glint = ctx.createLinearGradient(arcX - reach, 0, arcX + reach, 0);
    glint.addColorStop(0, 'rgba(255,170,100,0)');
    glint.addColorStop(0.5, rgba([255, 200, 150], alpha * intensity));
    glint.addColorStop(1, 'rgba(255,170,100,0)');
    ctx.fillStyle = glint;
    ctx.fillRect(arcX - reach, y - 0.5 * k, reach * 2, 1.6 * k);
  }

  function draw() {
    if (!layout) return;
    const { width, height, arcX, arcY, torchAngle, dpr, edgeY } = layout;
    const ay = arcY + weave(time);
    const bw = beadWidth();
    const gw = grooveWidth();

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = rgba(STEEL_950, 1);
    ctx.fillRect(0, 0, width, height);

    // 1. The hall and the crane behind the plate.
    if (hall) ctx.drawImage(hall, 0, 0, width, horizon);
    drawCrane();

    // 2. Plate, from its far edge (the horizon) to its front face.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, horizon, width, Math.max(0, edgeY - horizon));
    ctx.clip();
    platePattern.setTransform(new DOMMatrix([1, 0, 0, 1, -(travel % plate.width), 0]));
    ctx.fillStyle = platePattern;
    ctx.fillRect(0, horizon, width, edgeY - horizon);
    // A soft shadow just below the far edge separates the plate from the hall.
    const far = ctx.createLinearGradient(0, horizon, 0, horizon + 26 * k);
    far.addColorStop(0, 'rgba(14,17,20,0.5)');
    far.addColorStop(1, 'rgba(14,17,20,0)');
    ctx.fillStyle = far;
    ctx.fillRect(0, horizon, width, 26 * k);
    ctx.restore();

    // Front face of the plate; below it the floor matches the page background.
    if (edgeY < height) {
      const face = 22 * k;
      const front = ctx.createLinearGradient(0, edgeY, 0, edgeY + face);
      front.addColorStop(0, '#7c858e');
      front.addColorStop(0.08, '#3c434a');
      front.addColorStop(0.5, '#1b1f23');
      front.addColorStop(1, rgba(STEEL_950, 1));
      ctx.fillStyle = front;
      ctx.fillRect(0, edgeY, width, face);
    }

    // 3. Open groove ahead of the torch.
    const groove = ctx.createLinearGradient(0, arcY - gw / 2, 0, arcY + gw / 2);
    groove.addColorStop(0, '#8b949d');
    groove.addColorStop(0.14, '#4a5158');
    groove.addColorStop(0.46, '#06080a');
    groove.addColorStop(0.56, '#06080a');
    groove.addColorStop(0.86, '#2d3338');
    groove.addColorStop(1, '#646c75');
    ctx.fillStyle = groove;
    ctx.fillRect(arcX - 4 * k, arcY - gw / 2, width, gw);

    // 4. Heat tint either side of the finished bead.
    const haz = ctx.createLinearGradient(0, arcY - bw * 1.6, 0, arcY + bw * 1.6);
    haz.addColorStop(0, 'rgba(60,95,165,0)');
    haz.addColorStop(0.12, 'rgba(60,95,165,0.22)');
    haz.addColorStop(0.24, 'rgba(120,70,125,0.26)');
    haz.addColorStop(0.36, 'rgba(196,146,74,0.32)');
    haz.addColorStop(0.64, 'rgba(196,146,74,0.32)');
    haz.addColorStop(0.76, 'rgba(120,70,125,0.26)');
    haz.addColorStop(0.88, 'rgba(60,95,165,0.22)');
    haz.addColorStop(1, 'rgba(60,95,165,0)');
    ctx.fillStyle = haz;
    ctx.fillRect(0, arcY - bw * 1.6, arcX - 6 * k, bw * 3.2);

    // 5. Solidified bead: ripples drawn newest first so each older ripple shows its leading edge.
    const bead = ctx.createLinearGradient(0, arcY - bw / 2, 0, arcY + bw / 2);
    bead.addColorStop(0, '#23272c');
    bead.addColorStop(0.28, '#737b84');
    bead.addColorStop(0.44, '#b0b9c2');
    bead.addColorStop(0.6, '#646c75');
    bead.addColorStop(1, '#1d2125');
    const rx = bw * 0.44;
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      const x = arcX - 5 * k - (travel - r.born);
      if (x < -rx * 2) break;
      if (x > width + rx) continue;
      const y = arcY + r.wobble * k;
      ctx.fillStyle = bead;
      ctx.beginPath();
      ctx.ellipse(x, y, rx * r.size, (bw / 2) * r.size, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(205,214,223,0.38)';
      ctx.lineWidth = 0.9 * k;
      ctx.beginPath();
      ctx.ellipse(x, y, rx * r.size, (bw / 2) * r.size * 0.92, 0, -Math.PI / 2.4, Math.PI / 2.4);
      ctx.stroke();
    }

    // 6. Darkness on the plate: the arc is the only strong light in the shop.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, horizon, width, Math.max(0, edgeY + 22 * k - horizon));
    ctx.clip();
    ctx.translate(arcX, ay);
    ctx.scale(1, 0.6);
    const reach = 820 * k * (0.94 + intensity * 0.08);
    const dark = ctx.createRadialGradient(0, 0, 0, 0, 0, reach);
    dark.addColorStop(0, rgba(STEEL_950, 0));
    dark.addColorStop(0.08, rgba(STEEL_950, 0.04));
    dark.addColorStop(0.28, rgba(STEEL_950, 0.42));
    dark.addColorStop(0.55, rgba(STEEL_950, 0.78));
    dark.addColorStop(1, rgba(STEEL_950, 0.94));
    ctx.fillStyle = dark;
    ctx.fillRect(-width * 2, -height * 3, width * 4, height * 6);
    ctx.restore();

    // 7. Warm light pooled on the plate and caught by its edges.
    ctx.globalCompositeOperation = 'lighter';
    glowAt(
      arcX,
      ay,
      440 * k,
      [
        [0, rgba([255, 150, 70], 0.36 * intensity)],
        [0.35, rgba([255, 110, 40], 0.12 * intensity)],
        [1, 'rgba(0,0,0,0)'],
      ],
      0.5,
    );
    edgeGlint(arcX, horizon + 0.5 * k, 560 * k, 0.6);
    if (edgeY < height) edgeGlint(arcX, edgeY, 420 * k, 0.55);

    // 8. Hot bead cooling behind the torch.
    ctx.globalCompositeOperation = 'source-over';
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      const age = time - r.time;
      if (age > 5) break;
      const heat = Math.exp(-age / 1.3);
      const x = arcX - 5 * k - (travel - r.born);
      const y = arcY + r.wobble * k;
      ctx.fillStyle = rgba(heatColor(heat), clamp(heat * 3.2));
      ctx.beginPath();
      ctx.ellipse(x, y, rx * r.size * 0.96, (bw / 2) * r.size * 0.9, 0, 0, TAU);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'lighter';
    const trail = speed() * 1.7;
    glowAt(
      arcX - trail * 0.45,
      ay,
      trail,
      [
        [0, rgba([255, 120, 40], 0.42 * intensity)],
        [0.5, rgba([255, 80, 20], 0.12 * intensity)],
        [1, 'rgba(0,0,0,0)'],
      ],
      (bw * 1.4) / trail,
    );
    // Molten pool.
    glowAt(arcX - 3 * k, ay, 13 * k * (0.95 + Math.random() * 0.1), [
      [0, 'rgba(255,253,245,1)'],
      [0.45, rgba([255, 226, 150], 0.9)],
      [1, 'rgba(255,140,40,0)'],
    ]);

    // 9. Spatter that landed on the plate and is cooling.
    for (const d of dots) {
      const heat = clamp(1 - (time - d.time) / 2.4) ** 1.6;
      const x = d.x - (travel - d.born);
      ctx.fillStyle = rgba(heatColor(heat * 0.75), heat);
      ctx.beginPath();
      ctx.arc(x, d.y, 1.3 * k, 0, TAU);
      ctx.fill();
    }

    // 10. Fumes, visible only where the arc lights them.
    for (const p of puffs) {
      const fade = Math.sin((Math.PI * p.age) / p.life);
      const light = clamp(1 - Math.hypot(p.x - arcX, p.y - ay) / (380 * k));
      if (light <= 0) continue;
      const size = p.r * 2;
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.11 * fade * (0.2 + 0.8 * light);
      ctx.drawImage(greyPuff, p.x - p.r, p.y - p.r, size, size);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.09 * fade * light * intensity;
      ctx.drawImage(warmPuff, p.x - p.r, p.y - p.r, size, size);
    }
    ctx.globalAlpha = 1;

    // 11. Torch.
    ctx.globalCompositeOperation = 'source-over';
    drawTorch(arcX, ay, torchAngle);

    // 12. The arc itself.
    ctx.globalCompositeOperation = 'lighter';
    glowAt(arcX, ay - 2 * k, 240 * k * intensity, [
      [0, rgba([255, 196, 130], 0.5 * intensity)],
      [0.18, rgba([255, 140, 60], 0.2 * intensity)],
      [1, 'rgba(0,0,0,0)'],
    ]);
    glowAt(arcX, ay - 2 * k, 58 * k * (0.9 + intensity * 0.2), [
      [0, 'rgba(255,255,250,1)'],
      [0.22, rgba([255, 236, 200], 0.85 * intensity)],
      [1, 'rgba(255,170,90,0)'],
    ]);
    glowAt(arcX, ay - 2 * k, 11 * k, [
      [0, 'rgba(255,255,255,1)'],
      [0.55, 'rgba(215,232,255,0.95)'],
      [1, 'rgba(160,200,255,0)'],
    ]);
    // Anamorphic streak through the arc.
    const flare = 300 * k * intensity;
    const streak = ctx.createLinearGradient(arcX - flare, 0, arcX + flare, 0);
    streak.addColorStop(0, 'rgba(255,190,140,0)');
    streak.addColorStop(0.5, rgba([255, 226, 196], 0.38 * intensity));
    streak.addColorStop(1, 'rgba(255,190,140,0)');
    ctx.fillStyle = streak;
    ctx.fillRect(arcX - flare, ay - 2 * k - 0.8 * k, flare * 2, 1.6 * k);
    ctx.globalAlpha = 0.09;
    ctx.fillRect(arcX - flare, ay - 2 * k - 7 * k, flare * 2, 14 * k);
    ctx.globalAlpha = 1;

    // 13. Sparks, batched by temperature.
    const buckets: Spark[][] = [[], [], [], [], []];
    for (const s of sparks) {
      const heat = s.heat * (1 - s.age / s.life) ** 0.75;
      buckets[Math.min(4, Math.floor(heat * 5))].push(s);
    }
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const tail = 0.05;
    const gravity = 1150 * k;
    const maxTrail = 26 * k;
    // Position a moment ago, including gravity, so fast sparks draw as curved trails. Only sparks
    // above the plate are kept off it; ones that fell past its edge are already below it (h < 0), and
    // clamping them would stretch a line from the plate edge down to the spark.
    const past = (s: Spark, t: number) => {
      const h = s.h - s.vh * t - 0.5 * gravity * t * t;
      return [s.x - s.vx * t, s.y - s.vy * t - (s.h >= 0 ? Math.max(0, h) : h)] as const;
    };
    buckets.forEach((bucket, index) => {
      if (!bucket.length) return;
      const heat = (index + 0.6) / 5;
      const color = heatColor(0.35 + heat * 0.65);
      const path = new Path2D();
      let widthSum = 0;
      for (const s of bucket) {
        const x = s.x;
        const y = s.y - s.h;
        // No trail from before the last bounce, and never longer than maxTrail (fast falling sparks).
        let t = Math.min(tail, s.age - s.bounced);
        const speed = Math.hypot(s.vx, s.vy, s.vh);
        if (speed * t > maxTrail) t = maxTrail / speed;
        const [mx, my] = past(s, t / 2);
        const [tx, ty] = past(s, t);
        if (Math.abs(tx - x) + Math.abs(ty - y) < 1) {
          path.moveTo(x - 0.6, y);
          path.lineTo(x, y);
        } else {
          path.moveTo(tx, ty);
          path.lineTo(mx, my);
          path.lineTo(x, y);
        }
        widthSum += s.width;
      }
      const lineWidth = (widthSum / bucket.length) * (0.55 + heat * 0.5);
      if (index >= 2) {
        ctx.strokeStyle = rgba(color, index === 4 ? 0.2 : 0.12);
        ctx.lineWidth = lineWidth * 3.6;
        ctx.stroke(path);
      }
      ctx.strokeStyle = rgba(color, clamp(0.35 + heat));
      ctx.lineWidth = lineWidth;
      ctx.stroke(path);
    });

    ctx.globalCompositeOperation = 'source-over';
  }

  return {
    resize(next: SceneLayout) {
      layout = next;
      k = next.scale;
      maxSparks = next.compact ? 380 : 720;
      canvas.width = Math.round(next.width * next.dpr);
      canvas.height = Math.round(next.height * next.dpr);
      horizon = next.arcY - (next.compact ? 92 : 105) * k;
      if (horizon > 40 * k) {
        setupCrane(next);
      } else {
        hall = null;
        crane = null;
        horizon = 0;
      }
      sparks.length = 0;
      dots.length = 0;
      puffs.length = 0;
    },
    /** Advance the simulation without drawing, e.g. to show a mid-weld frame immediately. */
    warmUp(seconds: number) {
      for (let t = 0; t < seconds; t += 1 / 60) step(1 / 60);
    },
    frame(dt: number) {
      step(Math.min(dt, 1 / 20));
      draw();
    },
    draw,
  };
}
