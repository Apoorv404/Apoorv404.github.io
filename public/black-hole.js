const tau = Math.PI * 2;
const inner = 1.48;
const outer = 5.8;

// Coordinates are measured in shadow radii. The near side crosses the
// shadow, while light from the far side curves above and below its rim.
function orbitHeight(radius, x, side) {
  const edge = Math.sqrt(Math.max(0, 1 - (x / radius) ** 2));
  if (side === 0) return edge * radius * 0.145;

  const bend = side > 0 ? 1.05 + radius * 0.16 : 1.02 + radius * 0.043;
  const d = bend * bend - x * x;
  const arch = Math.sqrt((d + Math.hypot(d, 0.48)) / 2);
  return -side * edge * (arch + 0.035 * radius);
}

function glow(ctx, x, y, width, height, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(width, height);
  const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  light.addColorStop(0, color);
  light.addColorStop(1, "transparent");
  ctx.fillStyle = light;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

// Cache the luminous gas and photon ring. Only the moving filaments and
// background stars need to be projected again when the camera moves.
function makeDisk(scale) {
  const disk = document.createElement("canvas");
  disk.width = Math.ceil(12 * scale);
  disk.height = Math.ceil(6 * scale);
  const ctx = disk.getContext("2d");
  ctx.translate(disk.width / 2, disk.height / 2);
  ctx.scale(scale, scale);
  ctx.globalCompositeOperation = "lighter";
  glow(ctx, 0, 0, 3.3, 2.8, "#e66d1550");
  glow(ctx, 0, 0, 5.9, 1.2, "#d65a123d");

  const rim = ctx.createRadialGradient(0, 0, 0.985, 0, 0, 1.8);
  rim.addColorStop(0, "#000");
  rim.addColorStop(0.014, "#ff8c28");
  rim.addColorStop(0.022, "#fff8cc");
  rim.addColorStop(0.035, "#ffaf42");
  rim.addColorStop(0.09, "#bb4d1550");
  rim.addColorStop(0.35, "#7f311212");
  rim.addColorStop(1, "transparent");
  ctx.fillStyle = rim;
  ctx.fillRect(-2, -2, 4, 4);
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#010104";
  ctx.beginPath();
  ctx.arc(0, 0, 0.989, 0, tau);
  ctx.fill();
  ctx.globalCompositeOperation = "lighter";

  // A brighter approaching limb and a warmer, dimmer receding limb.
  const gas = ctx.createLinearGradient(-outer, 0, outer, 0);
  gas.addColorStop(0, "#661a06");
  gas.addColorStop(0.32, "#ffb45b");
  gas.addColorStop(0.53, "#ee7924");
  gas.addColorStop(0.74, "#9a3609");
  gas.addColorStop(1, "#521105");
  ctx.strokeStyle = gas;
  for (let i = 0; i < 420; i++) {
    const radius = inner + (outer - inner) * i / 420;
    const heat = Math.min(1, i / 14) * Math.exp(-i / 112);
    const intensity = heat * (0.3 + 0.7 * Math.sin(i * 0.34) ** 2);
    for (const side of [-1, 1, 0]) {
      ctx.beginPath();
      for (let j = 0; j <= 240; j++) {
        const x = radius * Math.cos(Math.PI * j / 240);
        ctx.lineTo(x, orbitHeight(radius, x, side));
      }
      ctx.lineWidth = 0.055;
      ctx.globalAlpha = intensity * (side === -1 ? 0.009 : 0.05);
      ctx.stroke();
      ctx.lineWidth = 0.005;
      ctx.globalAlpha *= 7;
      ctx.stroke();
    }
  }
  return disk;
}

function renderBlackHole(canvas, zero) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const stars = Array.from({ length: 2400 }, () => ({
    x: Math.random() - 0.5, y: Math.random() - 0.5,
    size: 0.2 + Math.random() ** 5 * 1.25,
  }));
  const dust = Array.from({ length: 1500 }, () => ({
    phase: Math.random(), angle: Math.random() * tau,
    length: 0.005 + Math.random() ** 3 * 0.2,
  }));
  let disk, scale, frame, last, centerY;
  let time = 0, x = 0, y = 0, targetX = 0, targetY = 0;

  function paint() {
    const { width, height } = canvas;
    ctx.fillStyle = "#030409";
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, centerY);
    ctx.scale(scale, scale);
    const cx = x * 0.12, cy = y * 0.1;
    glow(ctx, cx - 2, cy - 0.7, 6, 3, "#77432c40");
    glow(ctx, cx + 3, cy + 2, 5, 4, "#23418035");

    // Project each star through a radial lens, stretching it tangentially.
    ctx.fillStyle = "#e4eeff";
    for (const star of stars) {
      const sx = star.x * width / scale - cx;
      const sy = ((star.y + 0.5) * height - centerY) / scale - cy;
      const r = Math.hypot(sx, sy) || 0.001;
      const zoom = 0.5 + Math.sqrt(0.25 + 1.06 / (r * r));
      const size = star.size / scale;
      ctx.globalAlpha = Math.min(1, star.size * 0.72);
      const px = cx + sx * zoom, py = cy + sy * zoom;
      if (r < 1) {
        ctx.beginPath();
        ctx.ellipse(px, py, size, size * Math.min(16, zoom), Math.atan2(sy, sx), 0, tau);
        ctx.fill();
      } else {
        ctx.fillRect(px, py, size, size);
      }
    }
    ctx.globalAlpha = 1;
    ctx.translate(cx, cy);
    ctx.rotate(-0.13 + x * 0.09 + y * 0.08);
    ctx.drawImage(disk, -6, -3, 12, 6);
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    ctx.lineWidth = 0.006;
    ctx.strokeStyle = "#ffc66c";
    for (const grain of dust) {
      // Spiral inward with faster angular motion near the inner edge.
      const life = (grain.phase + time * 0.042) % 1;
      const radius = outer - (outer - inner) * life;
      const angle = grain.angle + 35 * (1 / Math.sqrt(radius) - 1 / Math.sqrt(outer));
      ctx.globalAlpha = life * Math.min(1, (1 - life) * 16) * 0.74;
      ctx.beginPath();
      for (let j = 0; j <= 4; j++) {
        const a = angle - grain.length * j / 4;
        const side = Math.sin(a) > 0 ? 0 : 1;
        const px = radius * Math.cos(a);
        ctx.lineTo(px, orbitHeight(radius, px, side));
      }
      ctx.stroke();
    }

    // Sparse sparks outside the disk tighten into arcs at the photon ring.
    for (let i = 0; i < 160; i++) {
      const grain = dust[i];
      const life = (grain.phase + time * 0.09) % 1;
      const radius = 1.01 + 3.6 * (1 - life) ** 2;
      const angle = grain.angle + 9 / radius;
      ctx.globalAlpha = Math.sin(life * Math.PI) * 0.65;
      ctx.beginPath();
      ctx.arc(0, 0, radius, angle - grain.length * 0.32 / radius, angle);
      ctx.stroke();
    }
    ctx.restore();
  }

  function animate(now) {
    frame = requestAnimationFrame(animate);
    if (now - last < 1000 / 30 - 1) return;
    time += Math.min(0.1, (now - last) / 1000);
    last = now;
    x += (targetX - x) * 0.09;
    y += (targetY - y) * 0.09;
    paint();
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio, 1800 / canvas.clientWidth, 1400 / canvas.clientHeight);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    // Anchor the shadow to the zero even when the message wraps on mobile.
    const slot = zero.getBoundingClientRect();
    centerY = (slot.top - canvas.getBoundingClientRect().top + slot.height / 2) * ratio;
    scale = slot.height * 0.47 * ratio;
    if (disk?.width !== Math.ceil(12 * scale)) disk = makeDisk(scale);
    paint();
  }

  function move(event) {
    if (event.pointerType === "touch") return;
    targetX = event.clientX / window.innerWidth * 2 - 1;
    targetY = event.clientY / window.innerHeight * 2 - 1;
  }

  function play() {
    cancelAnimationFrame(frame);
    if (!reduce.matches && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }

  // This script lives only on the standalone error document.
  resize();
  zero.style.visibility = "hidden";
  play();
  window.addEventListener("pointermove", move);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(zero);
  document.fonts.ready.then(resize);
  document.addEventListener("visibilitychange", play);
  reduce.addEventListener("change", play);
}

renderBlackHole(document.querySelector("canvas"), document.querySelector(".zero"));
