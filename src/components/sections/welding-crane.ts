// Overhead crane in the background of the welding scene: the hall behind the plate, the crane bridge
// (girder), the hoist trolley and the hook block. Everything static is pre-rendered once per resize;
// the trolley and hook are sprites that the engine moves every frame.

export const STEEL_950 = [14, 17, 20] as const;
export const TAU = Math.PI * 2;

export const rand = (min: number, max: number) => min + Math.random() * (max - min);
export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const rgba = ([r, g, b]: readonly number[], a: number) => `rgba(${r | 0},${g | 0},${b | 0},${a.toFixed(3)})`;

export function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  return [canvas, canvas.getContext('2d')!] as const;
}

/** A pre-rendered object plus its dark silhouette (for distance shading) and an optional rim-light mask. */
export type Sprite = {
  base: HTMLCanvasElement;
  shadow: HTMLCanvasElement;
  rim: HTMLCanvasElement | null;
  /** Position of the drawing origin inside the sprite, in CSS px. */
  originX: number;
  originY: number;
  width: number;
  height: number;
};

type Bounds = { minX: number; maxX: number; minY: number; maxY: number };
type Paint = (g: CanvasRenderingContext2D, solid: string | null) => void;

function makeSprite(bounds: Bounds, unit: number, dpr: number, paint: Paint, light?: { x: number; y: number }): Sprite {
  const pad = 10;
  const scale = unit * dpr;
  const w = (bounds.maxX - bounds.minX + pad * 2) * scale;
  const h = (bounds.maxY - bounds.minY + pad * 2) * scale;
  const originX = (-bounds.minX + pad) * scale;
  const originY = (-bounds.minY + pad) * scale;
  const layer = (draw: (g: CanvasRenderingContext2D) => void) => {
    const [canvas, g] = makeCanvas(w, h);
    g.setTransform(scale, 0, 0, scale, originX, originY);
    draw(g);
    return canvas;
  };

  const base = layer((g) => paint(g, null));
  const shadow = layer((g) => paint(g, rgba(STEEL_950, 1)));
  const rim = light
    ? layer((g) => {
        paint(g, '#fff');
        // Keep only the side that faces the arc.
        g.globalCompositeOperation = 'source-in';
        const length = Math.hypot(light.x, light.y) || 1;
        const dx = light.x / length;
        const dy = light.y / length;
        const cx = (bounds.minX + bounds.maxX) / 2;
        const cy = (bounds.minY + bounds.maxY) / 2;
        const reach = Math.max(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY) * 0.42;
        const grad = g.createLinearGradient(cx - dx * reach, cy - dy * reach, cx + dx * reach, cy + dy * reach);
        grad.addColorStop(0, 'rgba(255,170,100,0)');
        grad.addColorStop(0.55, 'rgba(255,170,100,0.16)');
        grad.addColorStop(1, 'rgba(255,198,140,1)');
        g.fillStyle = grad;
        g.fillRect(
          bounds.minX - pad,
          bounds.minY - pad,
          bounds.maxX - bounds.minX + pad * 2,
          bounds.maxY - bounds.minY + pad * 2,
        );
      })
    : null;

  return { base, shadow, rim, originX: originX / dpr, originY: originY / dpr, width: w / dpr, height: h / dpr };
}

/** Hook block, in units with the origin at the top centre of the block. Total height ≈ 146 units. */
const hookBounds: Bounds = { minX: -40, maxX: 40, minY: -6, maxY: 152 };
export const HOOK_HEIGHT = 146;
export const HOOK_CENTER_Y = 72;
export const ROPE_OFFSET = 10;

const paintHook: Paint = (g, solid) => {
  const frame = new Path2D();
  frame.moveTo(-30, 74);
  frame.lineTo(-30, 30);
  frame.arc(0, 30, 30, Math.PI, 0);
  frame.lineTo(30, 74);
  frame.closePath();
  const plate = new Path2D();
  plate.moveTo(-25, 69);
  plate.lineTo(-25, 30);
  plate.arc(0, 30, 25, Math.PI, 0);
  plate.lineTo(25, 69);
  plate.closePath();
  const hook = new Path2D();
  hook.moveTo(0, 96);
  hook.lineTo(0, 124);
  hook.arc(-14, 124, 14, 0, Math.PI * 1.3);
  const latch = new Path2D();
  latch.moveTo(-4, 107);
  latch.lineTo(-21, 111);

  g.lineCap = 'round';
  if (solid) {
    g.fillStyle = solid;
    g.strokeStyle = solid;
    g.fill(frame);
    g.fillRect(-22, 73, 44, 10);
    g.fillRect(-9, 82, 18, 8);
    g.lineWidth = 12;
    g.stroke(hook);
    g.lineWidth = 2.4;
    g.stroke(latch);
    return;
  }

  g.fillStyle = '#1c1e21';
  g.fill(frame);

  // Yellow and black hazard stripes on the side plate.
  g.save();
  g.clip(plate);
  g.fillStyle = '#f0b21a';
  g.fillRect(-26, -2, 52, 74);
  g.fillStyle = '#17191c';
  for (let x = -110; x < 60; x += 17) {
    g.beginPath();
    g.moveTo(x, 72);
    g.lineTo(x + 8.5, 72);
    g.lineTo(x + 82.5, -2);
    g.lineTo(x + 74, -2);
    g.closePath();
    g.fill();
  }
  const shade = g.createLinearGradient(-25, 0, 25, 70);
  shade.addColorStop(0, 'rgba(255,255,255,0.16)');
  shade.addColorStop(0.6, 'rgba(0,0,0,0.1)');
  shade.addColorStop(1, 'rgba(0,0,0,0.45)');
  g.fillStyle = shade;
  g.fillRect(-26, -2, 52, 74);
  g.restore();
  g.lineWidth = 1.4;
  g.strokeStyle = 'rgba(0,0,0,0.55)';
  g.stroke(plate);
  g.lineWidth = 1;
  g.strokeStyle = 'rgba(255,255,255,0.14)';
  g.stroke(frame);

  // Sheave pin.
  const pin = g.createRadialGradient(-2.5, 27.5, 1, 0, 30, 8.5);
  pin.addColorStop(0, '#d5dbe0');
  pin.addColorStop(1, '#3a4148');
  g.fillStyle = pin;
  g.beginPath();
  g.arc(0, 30, 8.5, 0, TAU);
  g.fill();
  g.fillStyle = '#262b30';
  g.beginPath();
  g.arc(0, 30, 3.6, 0, TAU);
  g.fill();

  // Rope entries.
  g.fillStyle = '#08090a';
  for (const x of [-ROPE_OFFSET, ROPE_OFFSET]) {
    g.beginPath();
    g.ellipse(x, 3.5, 3.2, 2, 0, 0, TAU);
    g.fill();
  }

  // Crosshead and nut.
  const steelV = (y0: number, y1: number) => {
    const s = g.createLinearGradient(0, y0, 0, y1);
    s.addColorStop(0, '#6b737b');
    s.addColorStop(0.5, '#3a4047');
    s.addColorStop(1, '#1d2125');
    return s;
  };
  g.fillStyle = steelV(73, 83);
  g.fillRect(-22, 73, 44, 10);
  g.fillStyle = steelV(82, 90);
  g.fillRect(-9, 82, 18, 8);

  // Forged hook.
  const steel = g.createLinearGradient(-34, 0, 7, 0);
  steel.addColorStop(0, '#1d2126');
  steel.addColorStop(0.35, '#6c757e');
  steel.addColorStop(0.55, '#aab3bc');
  steel.addColorStop(0.8, '#48505a');
  steel.addColorStop(1, '#1a1d21');
  g.lineWidth = 12;
  g.strokeStyle = steel;
  g.stroke(hook);
  g.lineWidth = 2;
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.beginPath();
  g.arc(-14, 124, 9.5, Math.PI * 0.12, Math.PI * 0.95);
  g.stroke();

  // Safety latch.
  g.lineWidth = 2.2;
  g.strokeStyle = '#d4d9de';
  g.stroke(latch);
};

/** Hoist trolley under the girder, in units with the origin at the top centre (on the girder flange). */
const trolleyBounds: Bounds = { minX: -64, maxX: 64, minY: -2, maxY: 38 };
export const TROLLEY_HEIGHT = 34;
export const DRUM_Y = 24;

const paintTrolley: Paint = (g, solid) => {
  if (solid) {
    g.fillStyle = solid;
    g.fillRect(-60, 0, 120, 7);
    g.fillRect(-50, 4, 107, 30);
    return;
  }
  // Carriage running on the bottom flange, with wheels.
  g.fillStyle = '#15181b';
  g.fillRect(-60, 0, 120, 7);
  g.fillStyle = '#2a2f35';
  for (const x of [-46, -22, 22, 46]) {
    g.beginPath();
    g.arc(x, 2, 4.5, 0, TAU);
    g.fill();
  }
  // Rope drum with grooves.
  const drum = g.createLinearGradient(0, 7, 0, 34);
  drum.addColorStop(0, '#1e2328');
  drum.addColorStop(0.45, '#737c85');
  drum.addColorStop(1, '#1a1e22');
  g.fillStyle = drum;
  g.fillRect(-44, 7, 70, 27);
  g.strokeStyle = 'rgba(255,255,255,0.1)';
  g.lineWidth = 0.9;
  for (let x = -42; x < 24; x += 4.5) {
    g.beginPath();
    g.moveTo(x, 8);
    g.lineTo(x + 3, 33);
    g.stroke();
  }
  // End plates.
  g.fillStyle = '#121417';
  g.fillRect(-50, 4, 7, 30);
  g.fillRect(25, 4, 6, 30);
  // Gearbox and motor in crane yellow.
  const motor = g.createLinearGradient(0, 4, 0, 34);
  motor.addColorStop(0, '#5a420c');
  motor.addColorStop(0.5, '#c4921a');
  motor.addColorStop(1, '#3d2d08');
  g.fillStyle = motor;
  g.fillRect(31, 6, 26, 26);
  g.fillStyle = 'rgba(0,0,0,0.35)';
  for (let y = 9; y < 30; y += 4) g.fillRect(33, y, 22, 1.4);
};

export function makeHookSprite(unit: number, dpr: number, light: { x: number; y: number }) {
  return makeSprite(hookBounds, unit, dpr, paintHook, light);
}

export function makeTrolleySprite(unit: number, dpr: number) {
  return makeSprite(trolleyBounds, unit, dpr, paintTrolley);
}

export type HallOptions = {
  width: number;
  height: number; // the horizon: the hall is drawn above it
  dpr: number;
  k: number;
  arcX: number;
  arcY: number;
  girderTop: number;
  girderBottom: number;
  /** Lamps stay out of this many CSS px on the left, where the hero copy sits. */
  quietLeft: number;
};

/** Dim hall behind the plate: back wall, columns, lamps and the crane bridge, lit by the arc. */
export function buildHall(o: HallOptions) {
  const { width, height, dpr, k, arcX, arcY } = o;
  const [raw, g] = makeCanvas(width * dpr, height * dpr);
  g.setTransform(dpr, 0, 0, dpr, 0, 0);

  const wall = g.createLinearGradient(0, 0, 0, height);
  wall.addColorStop(0, '#0a0d10');
  wall.addColorStop(1, '#141a20');
  g.fillStyle = wall;
  g.fillRect(0, 0, width, height);

  // Steel columns along the back wall and a runway beam.
  for (let x = rand(30, 140) * k; x < width; x += rand(230, 310) * k) {
    const cw = 20 * k;
    const col = g.createLinearGradient(x, 0, x + cw, 0);
    col.addColorStop(0, '#101418');
    col.addColorStop(0.5, '#1f252c');
    col.addColorStop(1, '#0f1215');
    g.fillStyle = col;
    g.fillRect(x, 0, cw, height);
  }
  g.fillStyle = '#1a1f25';
  g.fillRect(0, height * 0.46, width, 9 * k);

  // Light falls off with distance from the arc.
  const falloff = (reach: number, stops: [number, number][]) => {
    g.save();
    g.translate(arcX, arcY);
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, reach);
    for (const [offset, alpha] of stops) grad.addColorStop(offset, rgba(STEEL_950, alpha));
    g.fillStyle = grad;
    g.fillRect(-arcX - 10, -arcY - 10, width + 20, height + 20 + Math.max(0, arcY - height));
    g.restore();
  };
  falloff(1050 * k, [
    [0, 0],
    [0.3, 0.32],
    [0.65, 0.72],
    [1, 0.9],
  ]);

  // Hall lamps, out of focus.
  g.globalCompositeOperation = 'lighter';
  const lamps = Math.round(clamp(width / (230 * k), 3, 7));
  for (let i = 0; i < lamps; i++) {
    const x = rand(o.quietLeft, width - 20 * k);
    const y = rand(0.08, 0.42) * height;
    const r = rand(10, 26) * k;
    const warm = Math.random() < 0.6;
    const color = warm ? [255, 206, 158] : [205, 222, 255];
    for (const [radius, alpha] of [
      [r * 3.2, 0.05],
      [r, rand(0.1, 0.2)],
    ] as const) {
      const lamp = g.createRadialGradient(x, y, 0, x, y, radius);
      lamp.addColorStop(0, rgba(color, alpha));
      lamp.addColorStop(0.7, rgba(color, alpha * 0.6));
      lamp.addColorStop(1, rgba(color, 0));
      g.fillStyle = lamp;
      g.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
  }
  g.globalCompositeOperation = 'source-over';

  // Crane bridge: a yellow box girder across the top, lit from below by the arc.
  if (o.girderBottom > 0) {
    const top = o.girderTop;
    const bottom = o.girderBottom;
    const girder = g.createLinearGradient(0, top, 0, bottom);
    girder.addColorStop(0, '#5f460c');
    girder.addColorStop(0.55, '#a3771a');
    girder.addColorStop(0.8, '#c3901f');
    girder.addColorStop(0.84, '#3b2b08');
    girder.addColorStop(1, '#251b06');
    g.fillStyle = girder;
    g.fillRect(-10, top, width + 20, bottom - top);
    g.fillStyle = 'rgba(0,0,0,0.24)';
    for (let x = arcX % (56 * k); x < width; x += 56 * k) g.fillRect(x, top + 3 * k, 2.2 * k, (bottom - top) * 0.76);

    // Capacity sign.
    const signW = 46 * k;
    const signH = 17 * k;
    const signX = Math.min(width - signW - 24 * k, arcX + 120 * k);
    const signY = top + (bottom - top) * 0.32;
    g.fillStyle = '#121417';
    g.fillRect(signX, signY, signW, signH);
    g.fillStyle = '#f3c641';
    g.font = `700 ${11.5 * k}px "Inter Tight Variable", "Inter Variable", system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('5 t', signX + signW / 2, signY + signH / 2 + 0.5 * k);

    // Shade the girder away from the arc, then catch the arc light on its bottom edge.
    const shade = g.createLinearGradient(arcX - 900 * k, 0, arcX + 900 * k, 0);
    shade.addColorStop(0, rgba(STEEL_950, 0.86));
    shade.addColorStop(0.4, rgba(STEEL_950, 0.42));
    shade.addColorStop(0.5, rgba(STEEL_950, 0.3));
    shade.addColorStop(0.6, rgba(STEEL_950, 0.42));
    shade.addColorStop(1, rgba(STEEL_950, 0.86));
    g.fillStyle = shade;
    g.fillRect(-10, top, width + 20, bottom - top);
    g.globalCompositeOperation = 'lighter';
    const rim = g.createLinearGradient(arcX - 620 * k, 0, arcX + 620 * k, 0);
    rim.addColorStop(0, 'rgba(255,170,100,0)');
    rim.addColorStop(0.5, 'rgba(255,190,130,0.5)');
    rim.addColorStop(1, 'rgba(255,170,100,0)');
    g.fillStyle = rim;
    g.fillRect(-10, bottom - 1.6 * k, width + 20, 1.6 * k);
    g.globalCompositeOperation = 'source-over';
  }

  // Slight depth-of-field blur on the background.
  const [hall, hg] = makeCanvas(width * dpr, height * dpr);
  hg.filter = `blur(${(1.1 * dpr).toFixed(2)}px)`;
  hg.drawImage(raw, 0, 0);
  return hall;
}
