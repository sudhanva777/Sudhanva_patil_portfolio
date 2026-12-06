import * as THREE from "three";
import { CITY_THEME } from "./cityTheme";

const textureCache = new Map<string, THREE.CanvasTexture>();

export type BillboardIconType =
  | "portfolio"
  | "network"
  | "security"
  | "ai"
  | "software"
  | "research"
  | "education"
  | "experience"
  | "contact";

function createCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  return { canvas, ctx };
}

function finalizeTexture(
  key: string,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

function drawHexSEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(4, r * 0.14);
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();

  // Inner geometric S
  ctx.fillStyle = color;
  ctx.font = `900 ${Math.round(r * 1.1)}px Inter, system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("S", cx, cy + r * 0.06);
  ctx.restore();
}

function drawBillboardIcon(
  ctx: CanvasRenderingContext2D,
  iconType: BillboardIconType,
  cx: number,
  cy: number,
  r: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (iconType) {
    case "portfolio":
      drawHexSEmblem(ctx, cx, cy, r * 0.9, color);
      break;
    case "network": {
      const nodes = [
        [cx - r * 0.68, cy - r * 0.55],
        [cx + r * 0.68, cy - r * 0.55],
        [cx - r * 0.68, cy + r * 0.55],
        [cx + r * 0.68, cy + r * 0.55],
        [cx, cy],
      ];
      const edges = [
        [0, 1],
        [1, 3],
        [3, 2],
        [2, 0],
        [0, 4],
        [1, 4],
        [2, 4],
        [3, 4],
      ];
      edges.forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(nodes[a][0], nodes[a][1]);
        ctx.lineTo(nodes[b][0], nodes[b][1]);
        ctx.stroke();
      });
      nodes.forEach(([nx, ny]) => {
        ctx.beginPath();
        ctx.arc(nx, ny, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
      });
      break;
    }
    case "security": {
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.85);
      ctx.lineTo(cx + r * 0.72, cy - r * 0.52);
      ctx.lineTo(cx + r * 0.62, cy + r * 0.25);
      ctx.quadraticCurveTo(cx, cy + r * 0.9, cx, cy + r * 0.92);
      ctx.quadraticCurveTo(cx, cy + r * 0.9, cx - r * 0.62, cy + r * 0.25);
      ctx.lineTo(cx - r * 0.72, cy - r * 0.52);
      ctx.closePath();
      ctx.stroke();

      // Padlock inside shield
      ctx.fillRect(cx - r * 0.28, cy - r * 0.05, r * 0.56, r * 0.44);
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.08, r * 0.18, Math.PI, 0);
      ctx.stroke();
      break;
    }
    case "ai": {
      const boxR = r * 0.48;
      ctx.strokeRect(cx - boxR, cy - boxR, boxR * 2, boxR * 2);
      for (let i = -1; i <= 1; i++) {
        const off = i * r * 0.26;
        ctx.beginPath();
        ctx.moveTo(cx + off, cy - boxR);
        ctx.lineTo(cx + off, cy - r * 0.8);
        ctx.moveTo(cx + off, cy + boxR);
        ctx.lineTo(cx + off, cy + r * 0.8);
        ctx.moveTo(cx - boxR, cy + off);
        ctx.lineTo(cx - r * 0.8, cy + off);
        ctx.moveTo(cx + boxR, cy + off);
        ctx.lineTo(cx + r * 0.8, cy + off);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "software": {
      ctx.font = `900 ${Math.round(r * 1.15)}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("</>", cx, cy + 4);
      break;
    }
    case "research": {
      // Quantum/Atom orbital rings + core
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, r * 0.82, r * 0.32, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "education": {
      // Graduation cap
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.6);
      ctx.lineTo(cx + r * 0.85, cy - r * 0.15);
      ctx.lineTo(cx, cy + r * 0.3);
      ctx.lineTo(cx - r * 0.85, cy - r * 0.15);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.45, cy + r * 0.1);
      ctx.lineTo(cx - r * 0.45, cy + r * 0.55);
      ctx.quadraticCurveTo(cx, cy + r * 0.78, cx + r * 0.45, cy + r * 0.55);
      ctx.lineTo(cx + r * 0.45, cy + r * 0.1);
      ctx.stroke();
      break;
    }
    case "experience": {
      ctx.strokeRect(cx - r * 0.68, cy - r * 0.4, r * 1.36, r * 0.95);
      ctx.strokeRect(cx - r * 0.28, cy - r * 0.68, r * 0.56, r * 0.28);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.68, cy);
      ctx.lineTo(cx + r * 0.68, cy);
      ctx.stroke();
      break;
    }
    case "contact": {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }

  ctx.restore();
}

export function getAsphaltTexture(): THREE.CanvasTexture {
  const key = "asphalt";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = CITY_THEME.ground.asphalt;
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 4) {
      for (let x = 0; x < 256; x += 4) {
        const hash = ((x * 73856093) ^ (y * 19349663)) & 255;
        if (hash < 45) {
          ctx.fillStyle = "rgba(125,211,252,0.035)";
          ctx.fillRect(x, y, 2, 2);
        } else if (hash > 220) {
          ctx.fillStyle = "rgba(9,22,66,0.22)";
          ctx.fillRect(x, y, 2, 2);
        }
      }
    }
  }
  return finalizeTexture(key, canvas, 8, 8);
}

export function getPlazaTileTexture(): THREE.CanvasTexture {
  const key = "plaza-tile";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = CITY_THEME.ground.plazaBase;
    ctx.fillRect(0, 0, 256, 256);

    const step = 64;
    for (let y = 0; y < 256; y += step) {
      for (let x = 0; x < 256; x += step) {
        const alt = (x / step + y / step) % 2 === 0;
        ctx.fillStyle = alt ? CITY_THEME.ground.plazaAlt : CITY_THEME.ground.plazaBase;
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
        ctx.strokeStyle = "rgba(244, 63, 151, 0.22)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
  }
  return finalizeTexture(key, canvas, 14, 14);
}

export function getKioskScreenTexture(
  title: string,
  subtitle: string,
  accentColor: string
): THREE.CanvasTexture {
  const key = `kiosk-${title}-${accentColor}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(512, 320);
  if (ctx) {
    ctx.fillStyle = "#0a1744";
    ctx.fillRect(0, 0, 512, 320);

    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, `${accentColor}44`);
    grad.addColorStop(1, "rgba(244,63,151,0.18)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, 496, 304);

    // Stylized dashboard bars/telemetry preview
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.fillRect(28, 175, 456, 110);
    for (let i = 0; i < 6; i++) {
      const barH = 30 + ((i * 23) % 65);
      ctx.fillStyle = i % 2 === 0 ? accentColor : CITY_THEME.accents.rosePink;
      ctx.fillRect(46 + i * 72, 268 - barH, 44, barH);
    }

    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 34px Inter, system-ui, sans-serif";
    ctx.fillText(title, 28, 66);
    ctx.fillStyle = CITY_THEME.accents.cyan;
    ctx.font = "600 21px Inter, system-ui, sans-serif";
    ctx.fillText(subtitle, 28, 114);
  }
  return finalizeTexture(key, canvas);
}

export function getWindowGridTexture(
  accentColor: string,
  variant: "curtain" | "banded" | "modular" | "brick" = "curtain",
  seed = 1
): THREE.CanvasTexture {
  const key = `facade-${variant}-${accentColor}-${seed}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(512, 512);
  if (ctx) {
    if (variant === "brick") {
      ctx.fillStyle = "#2f3852";
      ctx.fillRect(0, 0, 512, 512);

      ctx.fillStyle = "#394362";
      for (let row = 0; row < 32; row++) {
        const y = row * 16;
        const offset = (row % 2) * 16;
        for (let col = -1; col < 17; col++) {
          ctx.fillRect(col * 32 + offset + 1, y + 1, 30, 14);
        }
      }

      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 4; c++) {
          const wx = 32 + c * 120;
          const wy = 40 + r * 150;
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(wx - 4, wy - 4, 68, 104);
          const lit = (r * 7 + c * 11 + seed) % 3 !== 0;
          ctx.fillStyle = lit ? "#fbbf24" : "#334155";
          ctx.globalAlpha = lit ? 0.78 : 0.82;
          ctx.fillRect(wx, wy, 60, 96);
          ctx.globalAlpha = 1;
          ctx.fillStyle = "#1e293b";
          ctx.fillRect(wx + 28, wy, 4, 96);
          ctx.fillRect(wx, wy + 46, 60, 4);
        }
      }
    } else {
      ctx.fillStyle = "#162038";
      ctx.fillRect(0, 0, 512, 512);

      const cols = variant === "modular" ? 6 : 8;
      const rows = variant === "banded" ? 12 : 16;
      const cw = 512 / cols;
      const rh = 512 / rows;

      for (let r = 0; r < rows; r++) {
        if (variant === "banded" && r % 2 === 0) {
          ctx.fillStyle = "#1e2c4a";
          ctx.fillRect(0, r * rh, 512, rh);
        }

        for (let c = 0; c < cols; c++) {
          const hash = (r * 31 + c * 17 + seed * 13) % 100;
          const wx = c * cw + 5;
          const wy = r * rh + 4;
          const ww = cw - 10;
          const wh = rh - 8;

          if (hash < 32) {
            ctx.fillStyle = "#fbbf24";
            ctx.globalAlpha = 0.55 + (hash % 25) / 100;
          } else if (hash < 66) {
            ctx.fillStyle = accentColor;
            ctx.globalAlpha = 0.32 + (hash % 22) / 100;
          } else if (hash < 84) {
            ctx.fillStyle = "#93c5fd";
            ctx.globalAlpha = 0.25;
          } else {
            ctx.fillStyle = "#1e293b";
            ctx.globalAlpha = 0.85;
          }
          ctx.fillRect(wx, wy, ww, wh);
          ctx.globalAlpha = 1;

          ctx.fillStyle = "rgba(255,255,255,0.09)";
          ctx.fillRect(wx, wy, ww * 0.28, wh);
        }
      }

      ctx.fillStyle = accentColor;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(0, 0, 512, 5);
      ctx.fillRect(0, 254, 512, 5);
      ctx.globalAlpha = 1;
    }
  }
  return finalizeTexture(key, canvas, 1, 2);
}

export function getDistrictBillboardTexture(
  title: string,
  subtitle: string,
  iconType: BillboardIconType,
  accentColor: string
): THREE.CanvasTexture {
  const key = `billboard-${title}-${subtitle}-${iconType}-${accentColor}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(512, 512);
  if (ctx) {
    // Deep stylized slate-navy panel with radial glow behind icon
    ctx.fillStyle = "#0a1124";
    ctx.fillRect(0, 0, 512, 512);

    const glow = ctx.createRadialGradient(256, 178, 12, 256, 178, 190);
    glow.addColorStop(0, `${accentColor}44`);
    glow.addColorStop(1, "rgba(10, 17, 36, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 512);

    // Outer double border
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(12, 12, 488, 488);
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 464, 464);

    // Vector Icon at top-center
    drawBillboardIcon(ctx, iconType, 256, 170, 86, accentColor);

    // Title Banner Pill
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fillRect(36, 300, 440, 142);
    ctx.strokeStyle = `${accentColor}88`;
    ctx.lineWidth = 3;
    ctx.strokeRect(36, 300, 440, 142);

    let fontSize = 46;
    ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
    while (ctx.measureText(title).width > 406 && fontSize > 26) {
      fontSize -= 2;
      ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(title, 256, 354);

    ctx.font = "700 22px Inter, system-ui, sans-serif";
    ctx.fillStyle = accentColor;
    ctx.fillText(subtitle.toUpperCase(), 256, 410);
  }
  return finalizeTexture(key, canvas);
}

export function getSignageTexture(
  title: string,
  subtitle: string,
  accentColor: string
): THREE.CanvasTexture {
  const key = `sign-${title}-${subtitle}-${accentColor}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(1024, 256);
  if (ctx) {
    ctx.fillStyle = "#0b1224";
    ctx.fillRect(0, 0, 1024, 256);

    const grad = ctx.createLinearGradient(0, 0, 1024, 256);
    grad.addColorStop(0, `${accentColor}26`);
    grad.addColorStop(0.5, "rgba(255,255,255,0.02)");
    grad.addColorStop(1, `${accentColor}1c`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 10, 1004, 236);

    ctx.fillStyle = accentColor;
    ctx.fillRect(28, 34, 16, 188);

    ctx.font = "bold 30px Inter, system-ui, sans-serif";
    ctx.fillStyle = accentColor;
    ctx.textBaseline = "top";
    ctx.fillText(subtitle.toUpperCase(), 68, 42);

    let fontSize = 72;
    ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
    while (ctx.measureText(title).width > 900 && fontSize > 38) {
      fontSize -= 4;
      ctx.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
    }
    ctx.fillStyle = "#f8fafc";
    ctx.fillText(title, 68, 102);
  }
  return finalizeTexture(key, canvas);
}

export function getBannerFlagTexture(accentColor = "#38bdf8"): THREE.CanvasTexture {
  const key = `banner-${accentColor}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(128, 256);
  if (ctx) {
    ctx.fillStyle = "#172554";
    ctx.fillRect(0, 0, 128, 256);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 6;
    ctx.strokeRect(6, 6, 116, 244);
    drawHexSEmblem(ctx, 64, 112, 34, accentColor);
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "bold 14px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("DEV CITY", 64, 198);
  }
  return finalizeTexture(key, canvas);
}

export function getBlimpBannerTexture(): THREE.CanvasTexture {
  const key = "blimp-banner";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(1024, 192);
  if (ctx) {
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, 1024, 192);
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 8;
    ctx.strokeRect(6, 6, 1012, 180);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 58px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Build  •  Secure  •  Innovate", 512, 98);
  }
  return finalizeTexture(key, canvas);
}

export function getMoonTexture(): THREE.CanvasTexture {
  const key = "moon-surface";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = "#e2e8f0";
    ctx.fillRect(0, 0, 256, 256);

    const craters = [
      [72, 84, 24],
      [164, 68, 18],
      [124, 152, 32],
      [192, 174, 20],
      [62, 178, 14],
    ];
    craters.forEach(([x, y, r]) => {
      ctx.fillStyle = "rgba(148, 163, 184, 0.45)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(100, 116, 139, 0.25)";
      ctx.beginPath();
      ctx.arc(x + 4, y + 4, r * 0.72, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  return finalizeTexture(key, canvas);
}

export function getCharacterFaceTexture(): THREE.CanvasTexture {
  const key = "sudhanva-face";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = "#df9e74";
    ctx.fillRect(0, 0, 256, 256);

    // Classic Roblox expressive oval eyes with white highlights
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.ellipse(86, 114, 13, 17, 0, 0, Math.PI * 2);
    ctx.ellipse(170, 114, 13, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(90, 108, 4.5, 0, Math.PI * 2);
    ctx.arc(174, 108, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Confident arched eyebrows
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(64, 84);
    ctx.quadraticCurveTo(86, 76, 108, 84);
    ctx.moveTo(148, 84);
    ctx.quadraticCurveTo(170, 76, 192, 84);
    ctx.stroke();

    // Cheerful Roblox smile
    ctx.strokeStyle = "#18181b";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(128, 142, 36, 0.16 * Math.PI, 0.84 * Math.PI);
    ctx.stroke();
  }
  return finalizeTexture(key, canvas);
}

export function getHoodieFrontTexture(): THREE.CanvasTexture {
  const key = "sudhanva-hoodie-front";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = "#141b2d";
    ctx.fillRect(0, 0, 256, 256);

    // Center zip/seam & subtle pocket outline
    ctx.strokeStyle = "rgba(148, 163, 184, 0.25)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(128, 0);
    ctx.lineTo(128, 256);
    ctx.stroke();

    // Drawstrings
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(112, 16);
    ctx.lineTo(110, 76);
    ctx.moveTo(144, 16);
    ctx.lineTo(146, 76);
    ctx.stroke();

    // Left-chest glowing cyan S-hexagon crest
    drawHexSEmblem(ctx, 174, 88, 24, "#38bdf8");

    // Subtle hem ribbing
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 224, 256, 32);
  }
  return finalizeTexture(key, canvas);
}

export function getHoodieBackTexture(): THREE.CanvasTexture {
  const key = "sudhanva-hoodie-back";
  const cached = textureCache.get(key);
  if (cached) return cached;

  const { canvas, ctx } = createCanvas(256, 256);
  if (ctx) {
    ctx.fillStyle = "#141b2d";
    ctx.fillRect(0, 0, 256, 256);

    // Large glowing cyan S-hexagon back emblem (matching reference image!)
    drawHexSEmblem(ctx, 128, 118, 52, "#38bdf8");

    // Subtle hem ribbing
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 224, 256, 32);
  }
  return finalizeTexture(key, canvas);
}

export function disposeProceduralTextures() {
  textureCache.forEach((tex) => tex.dispose());
  textureCache.clear();
}
