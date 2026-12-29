import * as THREE from 'three';

export interface ProceduralTexturePack {
  pipeColor: THREE.CanvasTexture;
  pipeBump: THREE.CanvasTexture;
  birdPlush: THREE.CanvasTexture;
  featherCard: THREE.CanvasTexture;
  waterRipple: THREE.CanvasTexture;
  waterFoam: THREE.CanvasTexture;
  waterfallStream: THREE.CanvasTexture;
  rockMoss: THREE.CanvasTexture;
  grassBank: THREE.CanvasTexture;
  bark: THREE.CanvasTexture;
  softGlow: THREE.CanvasTexture;
  birdShadowGlow: THREE.CanvasTexture;
  rainbowSingle: THREE.CanvasTexture;
  rainbowDouble: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function wrapTexture(canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1, srgb = true): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function createPipeColorTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  // Vibrant glossy emerald metal vertical stripes for cylindrical highlight sheen
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0.0, '#108f46');
  grad.addColorStop(0.16, '#1cc964');
  grad.addColorStop(0.32, '#69f7a0');
  grad.addColorStop(0.46, '#22d16b');
  grad.addColorStop(0.7, '#13a350');
  grad.addColorStop(0.88, '#28bd66');
  grad.addColorStop(1.0, '#108f46');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle metallic horizontal brushed bands & seam lines
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (let y = 0; y < 256; y += 6) {
    ctx.fillRect(0, y, 256, 1);
  }
  ctx.fillStyle = 'rgba(0,45,20,0.2)';
  ctx.fillRect(0, 126, 256, 4);
  ctx.fillStyle = 'rgba(200,255,220,0.28)';
  ctx.fillRect(0, 130, 256, 2);

  return wrapTexture(canvas, 1, 2, true);
}

function createPipeBumpTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 128);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? '#8c8c8c' : '#757575';
    ctx.fillRect(0, y, 128, 2);
  }
  ctx.fillStyle = '#404040';
  ctx.fillRect(0, 62, 128, 4);
  return wrapTexture(canvas, 1, 2, false);
}

function createBirdPlushTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffea4f');
  grad.addColorStop(0.5, '#ffd426');
  grad.addColorStop(1, '#efb012');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Dense fuzzy plush fur/down micro-tufts matching reference video
  for (let i = 0; i < 650; i++) {
    const x = (i * 47 + (i % 7) * 13) % 256;
    const y = (i * 73 + (i % 5) * 19) % 256;
    const len = 5 + (i % 5);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 250, 200, 0.36)' : 'rgba(212, 136, 10, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 3) - 1) * 2.5, y + len);
    ctx.stroke();
  }
  return wrapTexture(canvas, 3, 3, true);
}

function createFeatherCardTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 256);
  ctx.clearRect(0, 0, 128, 256);

  // Tapered golden-yellow feather blade with soft barbules & central rachis
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffe95c');
  grad.addColorStop(0.55, '#ffd024');
  grad.addColorStop(1, '#e89d0c');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(64, 8);
  ctx.quadraticCurveTo(118, 72, 104, 185);
  ctx.quadraticCurveTo(88, 244, 64, 248);
  ctx.quadraticCurveTo(40, 244, 24, 185);
  ctx.quadraticCurveTo(10, 72, 64, 8);
  ctx.closePath();
  ctx.fill();

  // Central feather shaft (rachis)
  ctx.strokeStyle = 'rgba(255, 248, 200, 0.72)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 22);
  ctx.lineTo(64, 242);
  ctx.stroke();

  // Subtle barb lines for plush feathery look
  ctx.strokeStyle = 'rgba(205, 130, 8, 0.35)';
  ctx.lineWidth = 1.6;
  for (let y = 36; y < 228; y += 14) {
    ctx.beginPath();
    ctx.moveTo(64, y);
    ctx.lineTo(24, y + 12);
    ctx.moveTo(64, y);
    ctx.lineTo(104, y + 12);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWaterRippleTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#6ec8d8';
  ctx.fillRect(0, 0, 256, 256);

  // Flowing directional river caustic bands
  for (let i = 0; i < 90; i++) {
    const x = (i * 37) % 256;
    const y = (i * 59) % 256;
    const w = 16 + (i % 4) * 9;
    const h = 42 + (i % 5) * 16;
    const g = ctx.createRadialGradient(x, y, 2, x, y, h * 0.6);
    g.addColorStop(0, 'rgba(225, 255, 255, 0.32)');
    g.addColorStop(0.5, 'rgba(130, 225, 235, 0.14)');
    g.addColorStop(1, 'rgba(30, 140, 160, 0)');
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(w / h, 1);
    ctx.beginPath();
    ctx.arc(0, 0, h * 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return wrapTexture(canvas, 4, 14, true);
}

function createWaterFoamTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    const x = (i * 53 + 17) % 256;
    const y = (i * 41 + 9) % 256;
    const rx = 8 + (i % 5) * 6;
    const ry = 20 + (i % 4) * 12;
    const g = ctx.createRadialGradient(x, y, 1, x, y, ry);
    g.addColorStop(0, 'rgba(255,255,255,0.88)');
    g.addColorStop(0.5, 'rgba(230,250,255,0.4)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx / ry, 1);
    ctx.beginPath();
    ctx.arc(0, 0, ry, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  return wrapTexture(canvas, 3, 12, true);
}

function createWaterfallStreamTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 256);
  const bg = ctx.createLinearGradient(0, 0, 128, 0);
  bg.addColorStop(0, 'rgba(165, 235, 255, 0.08)');
  bg.addColorStop(0.2, 'rgba(210, 248, 255, 0.78)');
  bg.addColorStop(0.5, 'rgba(255, 255, 255, 0.94)');
  bg.addColorStop(0.8, 'rgba(210, 248, 255, 0.78)');
  bg.addColorStop(1, 'rgba(165, 235, 255, 0.08)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 256);

  for (let i = 0; i < 40; i++) {
    const x = 14 + ((i * 29) % 100);
    const y = (i * 47) % 256;
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.fillRect(x, y, 3 + (i % 4), 28 + (i % 5) * 10);
  }
  return wrapTexture(canvas, 1, 2, true);
}

function createRockMossTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#6f746f';
  ctx.fillRect(0, 0, 256, 256);

  // Horizontal canyon rock strata
  for (let y = 0; y < 256; y += 14) {
    ctx.fillStyle = y % 28 === 0 ? 'rgba(55,60,58,0.28)' : 'rgba(155,152,140,0.22)';
    ctx.fillRect(0, y, 256, 8);
  }
  // Lush moss patches
  for (let i = 0; i < 36; i++) {
    const x = (i * 67) % 256;
    const y = (i * 43) % 256;
    const r = 10 + (i % 4) * 8;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, 'rgba(62, 148, 66, 0.65)');
    g.addColorStop(1, 'rgba(62, 148, 66, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  return wrapTexture(canvas, 2, 2, true);
}

function createGrassBankTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#5eb854';
  ctx.fillRect(0, 0, 256, 256);

  // Sunlit meadow grass variation & mossy tufts
  for (let i = 0; i < 120; i++) {
    const x = (i * 53 + 11) % 256;
    const y = (i * 79 + 23) % 256;
    const r = 10 + (i % 5) * 9;
    const g = ctx.createRadialGradient(x, y, 1, x, y, r);
    if (i % 3 === 0) {
      g.addColorStop(0, 'rgba(140, 224, 96, 0.45)');
      g.addColorStop(1, 'rgba(140, 224, 96, 0)');
    } else if (i % 3 === 1) {
      g.addColorStop(0, 'rgba(42, 122, 48, 0.42)');
      g.addColorStop(1, 'rgba(42, 122, 48, 0)');
    } else {
      g.addColorStop(0, 'rgba(118, 132, 92, 0.28)');
      g.addColorStop(1, 'rgba(118, 132, 92, 0)');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return wrapTexture(canvas, 3, 18, true);
}

function createBarkTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 256);
  ctx.fillStyle = '#5e4028';
  ctx.fillRect(0, 0, 128, 256);
  for (let x = 0; x < 128; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? 'rgba(42,26,14,0.45)' : 'rgba(116,84,52,0.32)';
    ctx.fillRect(x, 0, 3, 256);
  }
  return wrapTexture(canvas, 1, 3, true);
}

function createSoftGlowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.35, 'rgba(255,250,210,0.52)');
  g.addColorStop(0.75, 'rgba(255,240,170,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBirdShadowGlowTexture(): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(128, 128);
  // Warm golden-yellow bird reflection + crisp ripple ring on water for altitude cue
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
  g.addColorStop(0, 'rgba(255, 224, 54, 0.92)');
  g.addColorStop(0.32, 'rgba(255, 206, 36, 0.62)');
  g.addColorStop(0.62, 'rgba(255, 232, 120, 0.22)');
  g.addColorStop(1, 'rgba(255, 220, 60, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  // Subtle wing silhouette reflection
  ctx.fillStyle = 'rgba(255, 222, 60, 0.55)';
  ctx.beginPath();
  ctx.ellipse(64, 64, 42, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Concentric bright water highlight ring
  ctx.strokeStyle = 'rgba(255, 250, 205, 0.52)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(64, 64, 48, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRainbowTexture(doubleArc: boolean): THREE.CanvasTexture {
  const [canvas, ctx] = makeCanvas(512, 256);
  ctx.clearRect(0, 0, 512, 256);

  const bands = [
    'rgba(255, 70, 70, 0.62)',
    'rgba(255, 155, 50, 0.62)',
    'rgba(255, 235, 65, 0.62)',
    'rgba(80, 225, 115, 0.62)',
    'rgba(70, 185, 255, 0.62)',
    'rgba(135, 110, 255, 0.55)'
  ];

  const drawArc = (radius: number, bandWidth: number, alphaScale: number, reverse = false) => {
    const list = reverse ? [...bands].reverse() : bands;
    list.forEach((col, i) => {
      ctx.save();
      ctx.globalAlpha = alphaScale;
      ctx.strokeStyle = col;
      ctx.lineWidth = bandWidth;
      ctx.beginPath();
      ctx.arc(256, 252, radius - i * (bandWidth - 1), Math.PI * 1.04, Math.PI * 1.96);
      ctx.stroke();
      ctx.restore();
    });
  };

  drawArc(196, 11, 0.92, false);
  if (doubleArc) {
    drawArc(240, 8, 0.52, true);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createProceduralTextures(): ProceduralTexturePack {
  const pipeColor = createPipeColorTexture();
  const pipeBump = createPipeBumpTexture();
  const birdPlush = createBirdPlushTexture();
  const featherCard = createFeatherCardTexture();
  const waterRipple = createWaterRippleTexture();
  const waterFoam = createWaterFoamTexture();
  const waterfallStream = createWaterfallStreamTexture();
  const rockMoss = createRockMossTexture();
  const grassBank = createGrassBankTexture();
  const bark = createBarkTexture();
  const softGlow = createSoftGlowTexture();
  const birdShadowGlow = createBirdShadowGlowTexture();
  const rainbowSingle = createRainbowTexture(false);
  const rainbowDouble = createRainbowTexture(true);

  const all = [
    pipeColor,
    pipeBump,
    birdPlush,
    featherCard,
    waterRipple,
    waterFoam,
    waterfallStream,
    rockMoss,
    grassBank,
    bark,
    softGlow,
    birdShadowGlow,
    rainbowSingle,
    rainbowDouble
  ];

  return {
    pipeColor,
    pipeBump,
    birdPlush,
    featherCard,
    waterRipple,
    waterFoam,
    waterfallStream,
    rockMoss,
    grassBank,
    bark,
    softGlow,
    birdShadowGlow,
    rainbowSingle,
    rainbowDouble,
    dispose: () => {
      for (const tex of all) tex.dispose();
    }
  };
}
