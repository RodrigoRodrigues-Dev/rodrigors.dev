import type { MotionGeometry } from "./motionGeometry";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const out = (x: number) => 1 - (1 - clamp(x)) ** 3;
function smooth(value: number) {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Stable trajectories across frames, resizes and recordings (B + C seed).
function makeSparks() {
  let seed = 713;
  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  return Array.from({ length: 158 }, () => Array.from({ length: 10 }, random));
}

export function createLight(
  canvas: HTMLCanvasElement,
  geometry: MotionGeometry,
  trail = true,
) {
  const {
    left,
    top,
    right,
    bottom,
    art,
    slash,
    mark,
    emblem,
    mobile,
    cold,
    scale: s,
    slashScale: bar,
    x,
    y,
    angle,
    slashX,
    slashY,
    slashAngle,
    tipX,
    tipY,
    gripX,
    gripY,
    streakY,
  } = geometry;
  const width = right - left,
    height = bottom - top;
  const density = Math.min(window.devicePixelRatio, 2);
  canvas.width = Math.ceil(width * density);
  canvas.height = Math.ceil(height * density);
  Object.assign(canvas.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
  });
  const context = canvas.getContext("2d");
  if (!context) return;
  const ctx = context;
  ctx.scale(canvas.width / width, canvas.height / height);
  ctx.translate(-left, -top);
  const styles = getComputedStyle(canvas);
  // Canvas serializes opaque colors as #rrggbb even when CSS minifies to #rgb.
  // The gradient stops below append a separate two-digit alpha.
  function token(key: string) {
    ctx.fillStyle = styles.getPropertyValue(key).trim();
    return ctx.fillStyle;
  }
  const colors = new Map<string, string>();
  for (const key of [
    "glint",
    "ember",
    "flame",
    "smoke",
    "spark",
    "trail",
    "aura",
    "edge",
    "tip",
    "light",
    "core",
    "shard",
    "shard-bright",
    "streak",
    "streak-core",
    "dust",
  ]) {
    colors.set(key, token(`--fx-${key}`));
  }
  const color = (key: string) => colors.get(key)!;
  const white = token("--palette-white");
  const sparks = makeSparks();

  function glow(
    cx: number,
    cy: number,
    r: number,
    tint: string,
    strength: number,
    stretch = 1,
    rotation = 0,
  ) {
    if (strength <= 0) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.scale(1, stretch);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    gradient.addColorStop(0, tint);
    gradient.addColorStop(0.24, tint + "86");
    gradient.addColorStop(0.6, tint + "21");
    gradient.addColorStop(1, tint + "00");
    ctx.fillStyle = gradient;
    ctx.globalAlpha = clamp(strength);
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  }

  function ray(
    cx: number,
    cy: number,
    rotation: number,
    r: number,
    thickness: number,
    tint: string,
    strength: number,
  ) {
    if (strength <= 0) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);
    ctx.globalAlpha = clamp(strength);
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(0, -thickness);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, thickness);
    ctx.fillStyle = tint;
    ctx.fill();
    ctx.restore();
  }

  function light(cx: number, cy: number, size: number, strength: number) {
    glow(cx, cy, 130 * size, color("light"), strength * 0.58);
    glow(cx, cy, 35 * size, color("core"), strength);
    glow(cx, cy, 180 * size, color("light"), strength, 0.042, -0.09);
    ray(cx, cy, -0.09, 128 * size, 1.25 * size, color("glint"), strength);
    ray(cx, cy, 1.13, 30 * size, 0.86 * size, white, strength);
  }

  function particles(t: number) {
    const count = (cold ? 56 : 158) * (mobile ? 0.63 : 1);
    for (let i = 0; i < count; i++) {
      const [
        side,
        sign,
        spread,
        delay,
        reach,
        offset,
        lifetime,
        energy,
        brightness,
        spin,
      ] = sparks[i];
      const age =
        (t - (cold ? 0.09 : 0.105) - delay * 0.18) / (0.32 + lifetime * 0.43);
      if (age < 0 || age >= 1) continue;
      const theta = cold
        ? angle + Math.PI * 0.5 * (sign > 0.5 ? 1 : -1) + (spread - 0.5) * 0.82
        : i % 3 === 0
          ? side * 6.28
          : -Math.PI * 0.6 + (side > 0.5 ? 1 : -1) * (0.25 + 1.55 * spread);
      const distance = (cold ? 44 + 145 * reach : 65 + 300 * reach ** 2) * s;
      const travel = distance * (1 - (1 - age) ** (cold ? 2 : 1.65));
      const origin = (offset - 0.5) * (mobile ? 55 : cold ? 320 : 180) * s;
      const px = x + Math.cos(angle) * origin + Math.cos(theta) * travel;
      const py =
        y +
        Math.sin(angle) * origin +
        Math.sin(theta) * travel +
        age ** 2 * (cold ? 10 : 140) * s;
      const alpha = smooth(age * 10) * (1 - age ** 1.45) * (0.5 + 0.5 * energy);
      if (cold) {
        const dir = angle + (brightness - 0.5) * 0.46 + age * (spin - 0.5) * 2;
        const length = (2 + 14 * spin ** 3) * s * (1 - age * 0.6);
        ray(
          px,
          py,
          dir,
          length,
          (0.5 + 1.9 * brightness) * s,
          color(brightness > 0.58 ? "shard-bright" : "shard"),
          alpha,
        );
        if (i % 3 === 0)
          ray(px, py, dir, length * 3, 0.3, color("trail"), alpha * 0.7);
      } else {
        const tail = (2 + (1 - age) ** 3 * (6 + 34 * energy)) * s;
        const speed = distance * 1.65 * (1 - age) ** 0.65;
        const dir = Math.atan2(
          Math.sin(theta) * speed + 280 * age * s,
          Math.cos(theta) * speed,
        );
        if (spin > 0.45)
          glow(px, py, (4 + 9 * energy) * s, color("ember"), alpha * 0.8);
        ray(
          px,
          py,
          dir,
          tail,
          (0.45 + brightness * 1.4) * s,
          color(brightness > 0.54 ? "shard-bright" : "shard"),
          alpha,
        );
        if (spin > 0.55)
          ray(px, py, dir, tail * 0.54, 0.72 * s, color("spark"), alpha);
      }
    }
  }

  function sweep(t: number) {
    const fade = smooth((t - 0.02) / 0.1) * (1 - smooth((t - 0.175) / 0.52));
    if (!fade) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const hot = color("edge"),
      radius = (mobile ? 143 : 317) * s;
    const edge = mix(-radius, radius, out((t - 0.025) / 0.31));
    function line(
      start: number,
      end: number,
      bend: number,
      bias: number,
      weight: number,
      tint: string,
      strength: number,
    ) {
      if (end <= start) return;
      const gradient = ctx.createLinearGradient(start, 0, end, 0);
      gradient.addColorStop(0, tint + "00");
      gradient.addColorStop(0.38, tint + "cb");
      gradient.addColorStop(0.82, tint);
      gradient.addColorStop(1, tint + "00");
      ctx.fillStyle = gradient;
      ctx.globalAlpha = strength;
      ctx.beginPath();
      for (let i = 0; i <= 42; i++) {
        const u = (i <= 21 ? i : 42 - i) / 21,
          dx = mix(start, end, u);
        const dy = bias + bend * (dx / radius) ** 2;
        ctx.lineTo(
          dx,
          dy + (i <= 21 ? -1 : 1) * Math.sin(Math.PI * u) * weight,
        );
      }
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    const bend = (cold ? -7 : 56) * s,
      shift = (cold ? -15 : -10) * s;
    for (let i = 0; i < (cold ? 6 : 11); i++) {
      const [offset, curve, weight, start, end] = sparks[i];
      const bias = (offset - 0.5) * (cold ? 94 : 130) * s * (0.24 + t * 3.1);
      line(
        -radius * (0.3 + start * 0.74),
        Math.min(edge, radius * (0.5 + end * 0.6)),
        bend * (0.3 + curve * 1.6),
        bias,
        (0.3 + weight * 1.8) * s,
        hot,
        fade * (0.85 - 0.4 * offset),
      );
    }
    for (const [weight, alpha] of [
      [31, 0.08],
      [10, 0.19],
      [3, 0.81],
    ])
      line(-radius, edge, bend, shift, s * weight, hot, fade * alpha);
    line(-radius, edge, bend, shift, 1.65 * s, white, fade);
    if (!cold) {
      for (let i = 13; i < 22; i++) {
        const [, length, delay, rotation, stretch] = sparks[i];
        const r = s * (43 + 177 * out((t - 0.08) / (0.7 + delay * 0.19)));
        ctx.save();
        ctx.rotate(rotation * 6.28);
        ctx.scale(1, 0.65 + stretch * 0.52);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, 0.32 + length * 0.84);
        ctx.lineWidth = s * (0.65 + 1.3 * length);
        ctx.strokeStyle = hot;
        ctx.globalAlpha = fade * (1 - t) * 0.52;
        ctx.stroke();
        ctx.restore();
      }
    }
    glow(
      edge,
      shift + bend * (edge / radius) ** 2,
      57 * s,
      color("tip"),
      fade * (1 - smooth((t - 0.1) / 0.18)),
    );
    ctx.restore();
  }

  function streak(t: number) {
    // Brand-bar sweep — slash axis on every viewport (compact wave on mobile).
    const start = slashX + 2,
      distance = mark.x + mark.w - 4 - start;
    const px = start + out((t - 0.18) / 0.58) * distance;
    const alpha = smooth((t - 0.18) / 0.09) * (1 - smooth((t - 0.43) / 0.42));
    glow(px, streakY, 69, color("aura"), 0.53 * alpha, 0.14);
    ray(px - 42, streakY, 0, 72, 0.78, color("streak"), alpha);
    glow(px, streakY, 14, color("streak-core"), alpha * 0.85);
    for (let i = 0; i < 26; i++) {
      const [delay, spread, size] = sparks[i],
        age = t - 0.18 - delay * 0.42;
      if (age > 0 && age < 0.22)
        ray(
          start + out((delay * 0.42) / 0.58) * distance,
          streakY + age * (spread - 0.5) * 117,
          0,
          1 + 3 * size,
          0.63,
          color("dust"),
          alpha * (1 - age / 0.22),
        );
    }
  }

  function slashBloom(pulse: number) {
    glow(
      slashX,
      slashY,
      287 * bar,
      color("aura"),
      0.31 * pulse,
      0.55,
      slashAngle,
    );
    glow(
      slashX,
      slashY,
      143 * bar,
      color("aura"),
      0.4 * pulse,
      0.21,
      slashAngle,
    );
  }

  // Fade into the available space, leaving type, actions and summary readable.
  function mask(vertical: boolean, stops: number[][]) {
    const gradient = ctx.createLinearGradient(
      left,
      top,
      vertical ? left : right,
      vertical ? bottom : top,
    );
    for (const [position, alpha] of stops) {
      gradient.addColorStop(
        clamp(
          (position - (vertical ? top : left)) / (vertical ? height : width),
        ),
        `rgba(0,0,0,${alpha})`,
      );
    }
    ctx.fillStyle = gradient;
    ctx.fillRect(left, top, width, height);
  }

  return (t: number) => {
    ctx.clearRect(left, top, width, height);
    ctx.globalCompositeOperation = "lighter";
    const pulse = smooth(t / 0.15) * (1 - smooth((t - 0.16) / 0.75));
    if (mobile) {
      slashBloom(pulse);
    } else {
      glow(x, y, 430 * s, color("aura"), 0.31 * pulse, 0.55, angle);
      glow(x, y, 288 * s, color("aura"), 0.4 * pulse, 0.21, angle);
      // Same brand-bar bloom the compact layout uses on the slash.
      slashBloom(pulse);
    }
    if (trail) {
      sweep(t);
      if (!cold) {
        const u = out((t - 0.1) / 0.64);
        glow(x, y, (100 + u * 230) * s, color("flame"), 0.31 * pulse);
        for (let i = 40; i < 60; i++) {
          const [rotation, reach, stretch] = sparks[i],
            a = rotation * 6.28;
          glow(
            x + Math.cos(a) * u * reach * 219 * s,
            y + Math.sin(a) * u * reach * 219 * s,
            90 * s,
            color("smoke"),
            0.14 * pulse,
            0.3 + stretch * 0.55,
            a,
          );
        }
      }
      particles(t);
      const progress = smooth((t - 0.09) / 0.44);
      light(
        mix(gripX, tipX, progress),
        mix(gripY, tipY, progress),
        s,
        smooth(t / 0.18) * (1 - smooth((t - 0.18) / 0.43)),
      );
    }
    // Compact layout keeps the brand-bar sweep; desktop only blooms the slash.
    if (mobile) streak(t);
    if (mobile) {
      ctx.globalCompositeOperation = "destination-in";
      mask(true, [
        [top, 0],
        [art.y - 5, 0.22],
        [gripY - 2, 1],
        [tipY + 2, 1],
        [streakY + 2, 0.98],
        [bottom, 0],
      ]);
      ctx.globalCompositeOperation = "destination-out";
      const guard = ctx.createLinearGradient(gripX, 0, gripX + art.w * 1.5, 0);
      guard.addColorStop(0, "transparent");
      guard.addColorStop(1, "rgba(0,0,0,.8)");
      ctx.fillStyle = guard;
      ctx.fillRect(gripX, top, right - gripX, tipY + 1 - top);
    } else {
      const glint = smooth((t - 0.26) / 0.16) * (1 - smooth((t - 0.42) / 0.38));
      if (trail) light(tipX, tipY, s * 0.56, glint);
      if (emblem.w) {
        const p = smooth((t - 0.28) / 0.46);
        glow(
          emblem.x + emblem.w * 0.5,
          emblem.y + emblem.h * 0.5,
          emblem.w,
          color("aura"),
          glint * 0.23,
        );
        light(
          emblem.x + emblem.w * (0.16 + 0.63 * p),
          emblem.y + emblem.h * (0.345 + 0.3 * p),
          0.33,
          glint,
        );
      }
      ctx.globalCompositeOperation = "destination-in";
      mask(true, [
        [top, 0],
        [Math.min(slash.y, gripY), 1],
        [bottom - (emblem.w ? 48 : 122) * s, 1],
        [bottom, 0],
      ]);
      mask(false, [
        [left, 0],
        [slash.x, 1],
        [right - 68 * s, 1],
        [right, 0],
      ]);
    }
  };
}
