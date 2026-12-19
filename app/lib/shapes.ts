/**
 * Particle "keyframes". Every generator returns exactly `n` xyz points, so the
 * canvas can interpolate any shape into any other, the way Skip2Smooth fills
 * the frames between two keyframes.
 */

export type ShapeName =
  | "scatter"
  | "sphere"
  | "bolt"
  | "film"
  | "calendar"
  | "wings"
  | "infinity"
  | "masonry"
  | "lattice"
  | "knot"
  | "paper"
  | "helix"
  | "torus"
  | "smiley"
  | "paths"
  | "waves"
  | "peaks";

/** Seeded RNG so every visit builds the same shapes. */
function rng(seed = 7) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = [number, number, number];
type Seg = [number, number, number, number];

/** Spread n points along a set of 2D line segments (outlines). */
function alongSegments(segs: Seg[], n: number, r: () => number, jitter = 0.02, depth = 0.08): Pt[] {
  const lens = segs.map(([x1, y1, x2, y2]) => Math.hypot(x2 - x1, y2 - y1));
  const total = lens.reduce((a, b) => a + b, 0);
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    let d = r() * total;
    let k = 0;
    while (d > lens[k] && k < segs.length - 1) d -= lens[k++];
    const [x1, y1, x2, y2] = segs[k];
    const t = lens[k] ? d / lens[k] : 0;
    out.push([
      x1 + (x2 - x1) * t + (r() - 0.5) * jitter,
      y1 + (y2 - y1) * t + (r() - 0.5) * jitter,
      (r() - 0.5) * depth,
    ]);
  }
  return out;
}

function rect(x: number, y: number, w: number, h: number): Seg[] {
  return [
    [x, y, x + w, y],
    [x + w, y, x + w, y + h],
    [x + w, y + h, x, y + h],
    [x, y + h, x, y],
  ];
}

/** Uniform points inside a rectangle. */
function fillRect(x: number, y: number, w: number, h: number, n: number, r: () => number, depth = 0.1): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) out.push([x + r() * w, y + r() * h, (r() - 0.5) * depth]);
  return out;
}

function inPoly(x: number, y: number, poly: number[][]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

function toArray(pts: Pt[], n: number, r: () => number): Float32Array {
  const a = new Float32Array(n * 3);
  // Shuffle so neighbouring indices land in different places: morphs look like a swarm, not a wipe.
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  for (let i = 0; i < n; i++) {
    const p = pts[i % pts.length];
    a[i * 3] = p[0];
    a[i * 3 + 1] = p[1];
    a[i * 3 + 2] = p[2];
  }
  return a;
}

const gen: Record<ShapeName, (n: number, r: () => number) => Pt[]> = {
  scatter: (n, r) => Array.from({ length: n }, () => [(r() - 0.5) * 16, (r() - 0.5) * 10, (r() - 0.5) * 8] as Pt),

  sphere: (n, r) => {
    const out: Pt[] = [];
    const g = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = g * i;
      const s = 1.9 + (r() - 0.5) * 0.05;
      out.push([Math.cos(th) * rad * s, y * s, Math.sin(th) * rad * s]);
    }
    return out;
  },

  // The bolt from the logo, plus its three speed lines.
  bolt: (n, r) => {
    const poly = [
      [0.55, 2.1], [-0.95, -0.05], [0.05, -0.05], [-0.35, -2.1], [1.15, 0.25], [0.15, 0.25],
    ];
    const bars: [number, number, number][] = [
      [-2.0, 1.05, 1.15],
      [-2.2, 0.0, 1.05],
      [-1.95, -1.05, 1.0],
    ];
    const out: Pt[] = [];
    const nb = Math.floor(n * 0.66);
    while (out.length < nb) {
      const x = -1 + r() * 2.2;
      const y = -2.15 + r() * 4.3;
      if (inPoly(x, y, poly)) out.push([x, y, (r() - 0.5) * 0.35]);
    }
    const per = Math.ceil((n - nb) / 3);
    for (const [x, y, w] of bars) {
      for (let i = 0; i < per && out.length < n; i++) {
        out.push([x + r() * w, y + (r() - 0.5) * 0.28, (r() - 0.5) * 0.25]);
      }
    }
    return out;
  },

  // A film strip. Every second frame is only half there: keyframes vs. the frames in between.
  film: (n, r) => {
    const segs: Seg[] = [];
    const fw = 1.15;
    const x0 = -3 * fw;
    segs.push([x0, 1.0, -x0, 1.0], [x0, -1.0, -x0, -1.0], [x0, 0.72, -x0, 0.72], [x0, -0.72, -x0, -0.72]);
    for (let i = 0; i < 6; i++) segs.push(...rect(x0 + i * fw + 0.08, -0.6, fw - 0.16, 1.2));
    const out = alongSegments(segs, Math.floor(n * 0.55), r, 0.02, 0.1);
    for (let i = 0; i < 6; i++) {
      const filled = i % 2 === 0;
      out.push(...fillRect(x0 + i * fw + 0.12, -0.55, fw - 0.24, 1.1, Math.floor((n * (filled ? 0.11 : 0.04)) / 1), r));
    }
    // sprocket holes
    for (let i = 0; i < 18; i++) {
      out.push(...fillRect(x0 + 0.1 + i * 0.385, 0.8, 0.16, 0.13, 20, r, 0.05));
      out.push(...fillRect(x0 + 0.1 + i * 0.385, -0.93, 0.16, 0.13, 20, r, 0.05));
    }
    return out;
  },

  calendar: (n, r) => {
    const segs: Seg[] = [];
    const cw = 0.62;
    const ox = -3.5 * cw;
    const oy = 1.6;
    segs.push(...rect(ox - 0.12, -1.9, 7 * cw + 0.24, 4.0));
    for (let row = 0; row < 5; row++)
      for (let col = 0; col < 7; col++) segs.push(...rect(ox + col * cw + 0.06, oy - (row + 1) * cw - 0.15, cw - 0.12, cw - 0.12));
    const out = alongSegments(segs, Math.floor(n * 0.7), r, 0.015, 0.08);
    out.push(...fillRect(ox - 0.12, 1.65, 7 * cw + 0.24, 0.45, Math.floor(n * 0.12), r));
    const busy = [2, 5, 9, 11, 16, 19, 23, 26, 30];
    const per = Math.floor((n * 0.18) / busy.length);
    for (const k of busy) {
      const row = Math.floor(k / 7);
      const col = k % 7;
      out.push(...fillRect(ox + col * cw + 0.1, oy - (row + 1) * cw - 0.11, cw - 0.2, cw - 0.2, per, r));
    }
    return out;
  },

  wings: (n, r) => {
    const out: Pt[] = [];
    // body
    for (let i = 0; i < n * 0.12; i++) {
      const t = r() * Math.PI * 2;
      const rr = Math.sqrt(r());
      out.push([Math.cos(t) * 0.32 * rr, Math.sin(t) * 0.5 * rr, (r() - 0.5) * 0.3]);
    }
    while (out.length < n) {
      const side = r() < 0.5 ? -1 : 1;
      const upper = r() < 0.6;
      const t = r() * Math.PI * 2;
      const rr = Math.sqrt(r());
      const cx = upper ? 1.35 : 0.95;
      const cy = upper ? 0.55 : -0.55;
      const rx = upper ? 1.15 : 0.75;
      const ry = upper ? 0.9 : 0.6;
      out.push([side * (cx + Math.cos(t) * rx * rr), cy + Math.sin(t) * ry * rr, (r() - 0.5) * 0.12]);
    }
    return out;
  },

  infinity: (n, r) => {
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const t = r() * Math.PI * 2;
      const d = 1 + Math.sin(t) ** 2;
      const a = 2.6;
      const cx = (a * Math.cos(t)) / d;
      const cy = (a * Math.sin(t) * Math.cos(t)) / d;
      const th = r() * Math.PI * 2;
      const tube = 0.22 * Math.sqrt(r());
      out.push([cx + Math.cos(th) * tube * 0.3, cy + Math.sin(th) * tube, Math.cos(th + 1) * tube * 1.4]);
    }
    return out;
  },

  masonry: (n, r) => {
    const cols = 4;
    const cw = 1.05;
    const heights = [
      [1.3, 0.9, 1.6], [0.8, 1.7, 1.1], [1.5, 1.0, 1.0], [1.0, 1.2, 1.4],
    ];
    const segs: Seg[] = [];
    const fills: [number, number, number, number][] = [];
    for (let c = 0; c < cols; c++) {
      let y = 2.0 - (c % 2) * 0.35;
      for (const h of heights[c]) {
        const x = -2.1 + c * cw;
        segs.push(...rect(x, y - h, cw - 0.12, h - 0.12));
        fills.push([x + 0.06, y - h + 0.06, cw - 0.24, h * 0.55]);
        y -= h;
      }
    }
    const out = alongSegments(segs, Math.floor(n * 0.6), r, 0.015, 0.08);
    const per = Math.floor((n * 0.4) / fills.length);
    for (const [x, y, w, h] of fills) out.push(...fillRect(x, y, w, h, per, r));
    return out;
  },

  lattice: (n, r) => {
    const out: Pt[] = [];
    const s = 1.5;
    while (out.length < n) {
      // points on cube edges plus a sparse interior grid
      const pick = r();
      if (pick < 0.55) {
        const axis = Math.floor(r() * 3);
        const p: Pt = [(Math.round(r()) * 2 - 1) * s, (Math.round(r()) * 2 - 1) * s, (Math.round(r()) * 2 - 1) * s];
        p[axis] = (r() * 2 - 1) * s;
        out.push(p);
      } else {
        const g = () => (Math.floor(r() * 5) / 4) * 2 * s - s;
        const axis = Math.floor(r() * 3);
        const p: Pt = [g(), g(), g()];
        p[axis] = (r() * 2 - 1) * s;
        out.push(p);
      }
    }
    return out;
  },

  knot: (n, r) => {
    const out: Pt[] = [];
    const p = 2;
    const q = 3;
    for (let i = 0; i < n; i++) {
      const t = r() * Math.PI * 2;
      const rr = 1.6 + 0.6 * Math.cos(q * t);
      const c: Pt = [rr * Math.cos(p * t), rr * Math.sin(p * t), 0.6 * Math.sin(q * t)];
      const th = r() * Math.PI * 2;
      const tube = 0.22 * Math.sqrt(r());
      out.push([c[0] + Math.cos(th) * tube, c[1] + Math.sin(th) * tube, c[2] + Math.cos(th * 1.3) * tube]);
    }
    return out;
  },

  // A page of paper, gently curled, with lines of "text".
  paper: (n, r) => {
    const out: Pt[] = [];
    const w = 2.6;
    const h = 3.4;
    const segs: Seg[] = rect(-w / 2, -h / 2, w, h);
    for (let i = 0; i < 12; i++) {
      const y = h / 2 - 0.45 - i * 0.24;
      const len = i % 4 === 3 ? 0.9 : 1.7 + ((i * 37) % 5) / 10;
      segs.push([-w / 2 + 0.3, y, -w / 2 + 0.3 + len, y]);
    }
    for (const [x, y] of alongSegments(segs, n, r, 0.012, 0)) {
      out.push([x, y, Math.sin(x * 1.2) * 0.25 + Math.cos(y * 0.9) * 0.15]);
    }
    return out;
  },

  helix: (n, r) => {
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const strand = r();
      const t = r() * Math.PI * 6;
      const y = (t / (Math.PI * 6)) * 7 - 3.5;
      if (strand < 0.12) {
        // rungs
        const k = Math.floor(r() * 24);
        const tt = (k / 24) * Math.PI * 6;
        const yy = (tt / (Math.PI * 6)) * 7 - 3.5;
        const u = r() * 2 - 1;
        out.push([Math.cos(tt) * 1.2 * u, yy, Math.sin(tt) * 1.2 * u]);
      } else {
        const ph = strand < 0.56 ? 0 : Math.PI;
        out.push([Math.cos(t + ph) * 1.2 + (r() - 0.5) * 0.08, y, Math.sin(t + ph) * 1.2 + (r() - 0.5) * 0.08]);
      }
    }
    return out.map(([x, y, z]) => [y, x, z] as Pt);
  },

  torus: (n, r) => {
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const u = r() * Math.PI * 2;
      const v = r() * Math.PI * 2;
      const R = 1.7;
      const t = 0.5;
      out.push([(R + t * Math.cos(v)) * Math.cos(u), (R + t * Math.cos(v)) * Math.sin(u), t * Math.sin(v)]);
    }
    return out;
  },

  smiley: (n, r) => {
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const k = r();
      if (k < 0.55) {
        const t = r() * Math.PI * 2;
        const rr = 2.2 + (r() - 0.5) * 0.12;
        out.push([Math.cos(t) * rr, Math.sin(t) * rr, (r() - 0.5) * 0.15]);
      } else if (k < 0.75) {
        const side = r() < 0.5 ? -1 : 1;
        const t = r() * Math.PI * 2;
        const rr = Math.sqrt(r()) * 0.28;
        out.push([side * 0.75 + Math.cos(t) * rr, 0.65 + Math.sin(t) * rr * 1.4, (r() - 0.5) * 0.15]);
      } else {
        const t = Math.PI * (1.15 + r() * 0.7);
        const rr = 1.3 + (r() - 0.5) * 0.12;
        out.push([Math.cos(t) * rr, Math.sin(t) * rr + 0.1, (r() - 0.5) * 0.15]);
      }
    }
    return out;
  },

  // A fan of simulated stock-price paths, all starting at today's price, layered in depth:
  // what the hedging agent trains on.
  paths: (n, r) => {
    const P = 26;
    const K = 90;
    const walks: number[][] = [];
    for (let p = 0; p < P; p++) {
      let y = 0;
      let v = 0.04 + r() * 0.05;
      const w = [0];
      for (let k = 1; k <= K; k++) {
        // Variance that wanders, like Heston, so some paths fan out far more than others.
        v = Math.max(0.005, v + 0.12 * (0.06 - v) + 0.05 * Math.sqrt(v) * (r() - 0.5) * 3.4);
        y += Math.sqrt(v) * (r() - 0.5) * 0.62;
        w.push(y);
      }
      walks.push(w);
    }
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      if (r() < 0.07) {
        // The strike, as a dashed line at today's price.
        const t = Math.floor(r() * 15) * 2 + r();
        out.push([-3.2 + (t / 30) * 6.4, 0, (r() - 0.5) * 0.1]);
        continue;
      }
      const p = Math.floor(r() * P);
      const t = r() * K;
      const k = Math.floor(t);
      const f = t - k;
      const w = walks[p];
      const y = w[k] + (w[Math.min(K, k + 1)] - w[k]) * f;
      out.push([-3.2 + (t / K) * 6.4, y * 1.15 + (r() - 0.5) * 0.03, (p / (P - 1) - 0.5) * 1.6]);
    }
    return out;
  },

  // A rolling sea surface, seen from a low angle.
  waves: (n, r) => {
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 9;
      const z = (r() - 0.5) * 4;
      const y = Math.sin(x * 1.1 + z * 0.8) * 0.35 + Math.sin(x * 2.3 - z * 1.7) * 0.12 - 1.2 + z * 0.35;
      out.push([x, y, z]);
    }
    return out;
  },

  // A Himalayan ridge line with snow scattered below the peaks.
  peaks: (n, r) => {
    const ridge = (x: number) =>
      -1.4 + Math.max(0, 2.6 - Math.abs(x + 1.2) * 1.3) + Math.max(0, 1.9 - Math.abs(x - 1.6) * 1.1) + Math.sin(x * 5.3) * 0.08;
    const out: Pt[] = [];
    for (let i = 0; i < n; i++) {
      const x = (r() - 0.5) * 8;
      const top = ridge(x);
      if (r() < 0.55) out.push([x, top + (r() - 0.5) * 0.05, (r() - 0.5) * 0.3]);
      else {
        // Snow below the ridge, thinning towards the valley.
        const d = Math.pow(r(), 1.8) * (top + 1.6);
        out.push([x, top - d, (r() - 0.5) * 0.8]);
      }
    }
    return out;
  },
};

/** Shapes that look good spinning all the way round. Flat ones only sway. */
export const SPINS: Partial<Record<ShapeName, boolean>> = {
  sphere: true,
  lattice: true,
  knot: true,
  helix: true,
  torus: true,
  scatter: true,
};

/** Per-shape size, so wide shapes do not spill over the text column. */
export const SCALE: Partial<Record<ShapeName, number>> = {
  film: 0.62,
  calendar: 0.85,
  wings: 0.85,
  infinity: 0.72,
  masonry: 0.85,
  helix: 0.85,
  lattice: 0.9,
  paper: 0.95,
  bolt: 1.05,
  paths: 0.66,
  waves: 0.9,
  peaks: 0.85,
};

const cache = new Map<string, Float32Array>();

export function shape(name: ShapeName, n: number): Float32Array {
  const key = `${name}:${n}`;
  let a = cache.get(key);
  if (!a) {
    const r = rng(name.length * 977 + 13);
    a = toArray(gen[name](n, r), n, r);
    cache.set(key, a);
  }
  return a;
}
