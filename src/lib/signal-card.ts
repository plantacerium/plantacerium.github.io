export interface SignalCardPayload {
  text: string;
  source: string;
  epistemicMode?: string;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, 6);
}

export function renderSignalCard(
  canvas: HTMLCanvasElement,
  payload: SignalCardPayload
): void {
  const width = 1200;
  const height = 630;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background Hull Gradient
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#060B0E');
  bg.addColorStop(0.55, '#0B1519');
  bg.addColorStop(1, '#060B0E');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Bioluminescent radial glows
  const glow1 = ctx.createRadialGradient(220, 140, 20, 220, 140, 420);
  glow1.addColorStop(0, 'rgba(46, 229, 157, 0.16)');
  glow1.addColorStop(1, 'rgba(46, 229, 157, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, width, height);

  const glow2 = ctx.createRadialGradient(980, 490, 20, 980, 490, 400);
  glow2.addColorStop(0, 'rgba(245, 176, 86, 0.14)');
  glow2.addColorStop(1, 'rgba(245, 176, 86, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, width, height);

  // Subtle spores
  for (let i = 0; i < 36; i++) {
    const x = ((i * 197) % 1080) + 60;
    const y = ((i * 113) % 510) + 60;
    const r = (i % 3) + 1.2;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(46, 229, 157, 0.45)'
        : i % 3 === 1
          ? 'rgba(216, 179, 106, 0.42)'
          : 'rgba(245, 176, 86, 0.36)';
    ctx.fill();
  }

  // Cabin Bezel Frame
  ctx.strokeStyle = 'rgba(244, 244, 240, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, width - 64, height - 64);

  ctx.strokeStyle = 'rgba(46, 229, 157, 0.32)';
  ctx.lineWidth = 1;
  ctx.strokeRect(42, 42, width - 84, height - 84);

  // Geometric Panda Hex Emblem (Top-Right)
  const cx = 1070;
  const cy = 122;
  ctx.save();
  ctx.strokeStyle = '#D8B36A';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 3) * i - Math.PI / 6;
    const px = cx + Math.cos(ang) * 44;
    const py = cy + Math.sin(ang) * 44;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  // Minimal Panda silhouette inside emblem
  ctx.fillStyle = '#0A1317';
  ctx.beginPath();
  ctx.arc(cx - 14, cy - 16, 7, 0, Math.PI * 2);
  ctx.arc(cx + 14, cy - 16, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F4F4F0';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2, 20, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#0A1317';
  ctx.beginPath();
  ctx.ellipse(cx - 8, cy + 1, 5.5, 6.5, 0.25, 0, Math.PI * 2);
  ctx.ellipse(cx + 8, cy + 1, 5.5, 6.5, -0.25, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#2EE59D';
  ctx.beginPath();
  ctx.arc(cx - 8, cy + 1, 2, 0, Math.PI * 2);
  ctx.arc(cx + 8, cy + 1, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Source Pill
  ctx.fillStyle = '#F5B056';
  ctx.font = '600 18px "JetBrains Mono", "Fira Code", monospace';
  ctx.fillText(`// ${payload.source.toUpperCase()}`, 84, 114);

  if (payload.epistemicMode) {
    ctx.fillStyle = '#2EE59D';
    ctx.font = '500 16px "JetBrains Mono", "Fira Code", monospace';
    ctx.fillText(`[MODO: ${payload.epistemicMode.toUpperCase()}]`, 84, 148);
  }

  // Quote Text
  ctx.fillStyle = '#F4F4F0';
  ctx.font = '600 36px "Space Grotesk", "Inter", sans-serif';
  const lines = wrapLines(ctx, `“${payload.text}”`, 960);
  const startY = 235;
  const lineHeight = 52;
  lines.forEach((line, idx) => {
    ctx.fillText(line, 84, startY + idx * lineHeight);
  });

  // Footer Telemetry
  ctx.strokeStyle = 'rgba(244, 244, 240, 0.14)';
  ctx.beginPath();
  ctx.moveTo(84, 528);
  ctx.lineTo(width - 84, 528);
  ctx.stroke();

  ctx.fillStyle = '#2EE59D';
  ctx.font = '600 18px "JetBrains Mono", "Fira Code", monospace';
  ctx.fillText('PLANTACERIUM.GITHUB.IO', 84, 566);

  ctx.fillStyle = '#B9CCC7';
  ctx.font = '400 16px "JetBrains Mono", "Fira Code", monospace';
  ctx.fillText('XenoJungle Starship v2 · Guardián Panda & Unidad Cozy', 560, 566);
}
