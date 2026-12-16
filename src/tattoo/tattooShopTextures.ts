import * as THREE from 'three';
import herringboneFloorUrl from '../assets/images/herringbone_walnut_floor_1797403794127.jpg';
import agedBrickUrl from '../assets/images/aged_wynwood_brick_1797403799247.jpg';
import vintageFlashUrl from '../assets/images/vintage_tattoo_flash_1797403797636.jpg';
import vintageFlashTwoUrl from '../assets/images/vintage_tattoo_flash_two_1797404806861.jpg';
import vintagePersianRugUrl from '../assets/images/vintage_persian_rug_1797404803951.jpg';
import clinicalSubwayTileUrl from '../assets/images/clinical_subway_tile_1797404803526.jpg';

export interface TattooShopTextures {
  stuccoMap: THREE.CanvasTexture;
  stuccoBump: THREE.CanvasTexture;
  tealTileMap: THREE.CanvasTexture;
  tealTileBump: THREE.CanvasTexture;
  tealTileRough: THREE.CanvasTexture;
  brickMap: THREE.CanvasTexture;
  brickBump: THREE.CanvasTexture;
  brickRough: THREE.CanvasTexture;
  checkerFloorMap: THREE.CanvasTexture;
  checkerFloorRough: THREE.CanvasTexture;
  floorBump: THREE.CanvasTexture;
  asphaltMap: THREE.CanvasTexture;
  asphaltRough: THREE.CanvasTexture;
  sidewalkMap: THREE.CanvasTexture;
  sidewalkRough: THREE.CanvasTexture;
  walnutSlatMap: THREE.CanvasTexture;
  walnutBump: THREE.CanvasTexture;
  darkWalnutMap: THREE.CanvasTexture;
  darkWalnutBump: THREE.CanvasTexture;
  darkQuartzMap: THREE.CanvasTexture;
  darkQuartzBump: THREE.CanvasTexture;
  leatherBump: THREE.CanvasTexture;
  oxbloodLeatherMap: THREE.CanvasTexture;
  oxbloodTuftMap: THREE.CanvasTexture;
  oxbloodTuftBump: THREE.CanvasTexture;
  linenWeaveMap: THREE.CanvasTexture;
  linenWeaveBump: THREE.CanvasTexture;
  brushedMetalBump: THREE.CanvasTexture;
  flutedGlassBump: THREE.CanvasTexture;
  biohazardBadgeMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  glowHaloMap: THREE.CanvasTexture;
  mirrorSheenMap: THREE.CanvasTexture;
  awningStripeMap: THREE.CanvasTexture;
  storefrontGlassSignMap: THREE.CanvasTexture;
  chalkboardMap: THREE.CanvasTexture;
  streetMuralMap: THREE.CanvasTexture;
  healthLicenseMap: THREE.CanvasTexture;
  powerSupplyLcdMap: THREE.CanvasTexture;
  autoclaveLcdMap: THREE.CanvasTexture;
  posScreenMap: THREE.CanvasTexture;
  gwygPlaqueMap: THREE.CanvasTexture;
  sterileFloorMap: THREE.CanvasTexture;
  rugBump: THREE.CanvasTexture;
  stencilPadMap: THREE.CanvasTexture;
  facadeMarqueeMap: THREE.CanvasTexture;
  bladeSignMap: THREE.CanvasTexture;
  interiorNeonSignMap: THREE.CanvasTexture;
  sterileTileMap: THREE.CanvasTexture;
  sterileTileBump: THREE.CanvasTexture;
  sterileTileRough: THREE.CanvasTexture;
  entryRugMap: THREE.CanvasTexture;
  loungeRugMap: THREE.CanvasTexture;
  priceBoardMap: THREE.CanvasTexture;
  sterileProtocolMap: THREE.CanvasTexture;
  skateDeckMap: THREE.CanvasTexture;
  aisleRunnerMap: THREE.CanvasTexture;
  spiralDuctMap: THREE.CanvasTexture;
  spiralDuctBump: THREE.CanvasTexture;
  paperTowelMap: THREE.CanvasTexture;
  paperTowelBump: THREE.CanvasTexture;
  inkLabelMap: THREE.CanvasTexture;
  velvetTealMap: THREE.CanvasTexture;
  velvetGoldMap: THREE.CanvasTexture;
  velvetPillowBump: THREE.CanvasTexture;
  monsteraLeafMap: THREE.CanvasTexture;
  monsteraLeafBump: THREE.CanvasTexture;
  sterilePouchMap: THREE.CanvasTexture;
  distilledJugLabelMap: THREE.CanvasTexture;
  medSupplyBoxMap: THREE.CanvasTexture;
  oshaFirstAidMap: THREE.CanvasTexture;
  eyewashSignMap: THREE.CanvasTexture;
  blackLeatherMap: THREE.CanvasTexture;
  blackLeatherRough: THREE.CanvasTexture;
  flutedGlassMap: THREE.CanvasTexture;
  ceramicSpeckleMap: THREE.CanvasTexture;
  ceramicSpeckleBump: THREE.CanvasTexture;
  bookCoverMap: THREE.CanvasTexture;
  hifiFaceplateMap: THREE.CanvasTexture;
  autoclaveCassetteMap: THREE.CanvasTexture;
  sodaCanLabelMap: THREE.CanvasTexture;
  paperTowelTopMap: THREE.CanvasTexture;
  autoclaveGaugeMap: THREE.CanvasTexture;
  sinkBasinMap: THREE.CanvasTexture;
  gloveRackMap: THREE.CanvasTexture;
  vinylSpineMap: THREE.CanvasTexture;
  flashSheets: THREE.CanvasTexture[];
  setShopName: (name: string) => void;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function seededRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finishTexture(
  canvas: HTMLCanvasElement,
  aniso: number,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = aniso;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  } else {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

/** Sun-baked Leonida coral-peach Art Deco stucco with trowel micro-relief and coastal humidity patina */
function createStuccoTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(601);

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#c9806e');
  grad.addColorStop(0.15, '#e8a28e');
  grad.addColorStop(0.85, '#df9681');
  grad.addColorStop(1, '#b67464');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);

  // Trowel stipple & coastal salt-air mottling
  for (let i = 0; i < 6500; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 1 + rand() * 5.5;
    const warm = rand() > 0.5;
    ctx.fillStyle = warm ? 'rgba(255,222,205,0.06)' : 'rgba(98,46,42,0.065)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const gVal = Math.floor(95 + rand() * 68);
    bctx.fillStyle = `rgb(${gVal},${gVal},${gVal})`;
    bctx.fillRect(x, y, r * 0.9, r * 0.7);
  }

  // Subtle vertical rain drip streaks near parapet edge
  for (let i = 0; i < 24; i++) {
    const x = rand() * 512;
    const len = 40 + rand() * 140;
    const g = ctx.createLinearGradient(x, 0, x, len);
    g.addColorStop(0, 'rgba(65,42,40,0.22)');
    g.addColorStop(1, 'rgba(65,42,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 4 + rand() * 9, len);
  }

  return [finishTexture(c, aniso, true, 2, 1), finishTexture(b, aniso, false, 2, 1)];
}

/** Artisanal Art Deco glazed ocean-teal zellige/subway ceramic tiles with per-tile patina, bevel bump & matte grout roughness */
function createTealTileTextures(
  aniso: number,
): [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const [rm, rctx] = makeCanvas(512, 512);
  const rand = seededRand(602);

  // Recessed warm dark-slate grout bed (dead matte in roughness map!)
  ctx.fillStyle = '#182428';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#242424';
  bctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = '#ececec';
  rctx.fillRect(0, 0, 512, 512);

  const cols = 4;
  const rows = 8;
  const tw = 512 / cols;
  const th = 512 / rows;
  const grout = 5;

  for (let r = 0; r < rows; r++) {
    const rowShift = r % 2 === 1 ? tw * 0.5 : 0;
    for (let col = -1; col <= cols; col++) {
      const tx = col * tw + rowShift + grout * 0.5;
      const ty = r * th + grout * 0.5;
      const w = tw - grout;
      const h = th - grout;
      const shade = (rand() - 0.5) * 28;
      const shiftG = (rand() - 0.5) * 18;
      const rr = Math.max(8, Math.min(255, Math.round(18 + shade * 0.45)));
      const gg = Math.max(40, Math.min(255, Math.round(112 + shade + shiftG)));
      const bb = Math.max(45, Math.min(255, Math.round(122 + shade * 0.9)));

      // Subtle artisanal glaze depth gradient per tile
      const tg = ctx.createLinearGradient(tx, ty, tx, ty + h);
      tg.addColorStop(0, `rgb(${Math.min(255, rr + 16)},${Math.min(255, gg + 18)},${Math.min(255, bb + 18)})`);
      tg.addColorStop(0.55, `rgb(${rr},${gg},${bb})`);
      tg.addColorStop(1, `rgb(${Math.max(0, rr - 14)},${Math.max(0, gg - 18)},${Math.max(0, bb - 16)})`);
      ctx.fillStyle = tg;
      ctx.fillRect(tx, ty, w, h);

      // Subtle ceramic glaze pooling & micro-crazing inside tile
      const spot = ctx.createRadialGradient(
        tx + w * (0.25 + rand() * 0.5),
        ty + h * (0.25 + rand() * 0.5),
        4,
        tx + w * 0.5,
        ty + h * 0.5,
        w * 0.7,
      );
      spot.addColorStop(0, 'rgba(180,245,248,0.12)');
      spot.addColorStop(1, 'rgba(8,32,38,0.14)');
      ctx.fillStyle = spot;
      ctx.fillRect(tx, ty, w, h);

      // Crisp kiln-fired top bevel highlight & bottom lip shadow
      ctx.fillStyle = 'rgba(218,255,255,0.22)';
      ctx.fillRect(tx, ty, w, 3);
      ctx.fillStyle = 'rgba(6,18,22,0.34)';
      ctx.fillRect(tx, ty + h - 3, w, 3);

      // Beveled bump pillow height
      bctx.fillStyle = '#9a9a9a';
      bctx.fillRect(tx, ty, w, h);
      bctx.fillStyle = '#e8e8e8';
      bctx.fillRect(tx + 3, ty + 3, w - 6, h - 6);

      // Glossy ceramic face (low roughness ~0.16..0.24)
      const rv = Math.floor(38 + rand() * 26);
      rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rctx.fillRect(tx + 1, ty + 1, w - 2, h - 2);
    }
  }

  return [
    finishTexture(c, aniso, true, 3.2, 1),
    finishTexture(b, aniso, false, 3.2, 1),
    finishTexture(rm, aniso, false, 3.2, 1),
  ];
}

/** Gritty weathered Wynwood industrial loft exposed red/charcoal brick with pixel-derived mortar bump & roughness */
function createBrickTextures(
  aniso: number,
  isAlive: () => boolean,
  onReady?: () => void,
): [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(1024, 1024);
  const [b, bctx] = makeCanvas(1024, 1024);
  const [rm, rctx] = makeCanvas(1024, 1024);
  const rand = seededRand(603);

  // Instant procedural muted Wynwood brick fallback so frame 0 looks grounded and warm
  ctx.fillStyle = '#47403a';
  ctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = '#363636';
  bctx.fillRect(0, 0, 1024, 1024);
  rctx.fillStyle = '#f2f2f2';
  rctx.fillRect(0, 0, 1024, 1024);

  const rows = 20;
  const cols = 10;
  const bh = 1024 / rows;
  const bw = 1024 / cols;
  const mortar = 6;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (bw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * bw + offset;
      const y = r * bh;
      const v = rand();
      const darkKiln = rand() > 0.78 ? 0.52 : 1.0;
      const rr = Math.round((78 + v * 52) * darkKiln);
      const gg = Math.round((42 + v * 26) * darkKiln);
      const bb = Math.round((34 + v * 18) * darkKiln);
      ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
      ctx.fillRect(x + mortar * 0.5, y + mortar * 0.5, bw - mortar, bh - mortar);
      const bVal = Math.round(170 + rand() * 55);
      bctx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
      bctx.fillRect(x + mortar * 0.5, y + mortar * 0.5, bw - mortar, bh - mortar);
      const rVal = Math.round(178 + rand() * 44);
      rctx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
      rctx.fillRect(x + mortar * 0.5, y + mortar * 0.5, bw - mortar, bh - mortar);
    }
  }

  const mapTex = finishTexture(c, aniso, true, 3.2, 1.55);
  const bumpTex = finishTexture(b, aniso, false, 3.2, 1.55);
  const roughTex = finishTexture(rm, aniso, false, 3.2, 1.55);

  if (typeof Image !== 'undefined') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!isAlive()) return;
      ctx.drawImage(img, 0, 0, 1024, 1024);
      // Extract deep tactile mortar-recess bump + powdery-mortar vs satin-clinker-brick roughness
      const src = ctx.getImageData(0, 0, 1024, 1024);
      const dst = bctx.createImageData(1024, 1024);
      const rDst = rctx.createImageData(1024, 1024);
      const sd = src.data;
      const dd = dst.data;
      const rd = rDst.data;
      for (let i = 0; i < sd.length; i += 4) {
        const r = sd[i];
        const g = sd[i + 1];
        const bl = sd[i + 2];
        const chroma = r - bl;
        const luma = 0.299 * r + 0.587 * g + 0.114 * bl;
        const isMortar = chroma < 16 && luma > 78;
        const hVal = isMortar
          ? Math.max(22, Math.min(92, Math.round(luma * 0.58)))
          : Math.max(122, Math.min(248, Math.round(148 + luma * 0.56)));
        // Powdery lime mortar is dead matte (~0.95); fired brick faces catch warm micro-sheen (0.68..0.88)
        const rVal = isMortar
          ? 244
          : Math.max(166, Math.min(228, Math.round(224 - luma * 0.26)));
        dd[i] = hVal;
        dd[i + 1] = hVal;
        dd[i + 2] = hVal;
        dd[i + 3] = 255;
        rd[i] = rVal;
        rd[i + 1] = rVal;
        rd[i + 2] = rVal;
        rd[i + 3] = 255;
      }
      bctx.putImageData(dst, 0, 0);
      rctx.putImageData(rDst, 0, 0);
      mapTex.needsUpdate = true;
      bumpTex.needsUpdate = true;
      roughTex.needsUpdate = true;
      onReady?.();
    };
    img.src = agedBrickUrl;
  }

  return [mapTex, bumpTex, roughTex];
}

/** Luxury oiled dark smoked-walnut herringbone parquet hardwood floor with micro-bevel bump & satin sheen variation */
function createCheckerFloorTextures(
  aniso: number,
  isAlive: () => boolean,
  onReady?: () => void,
): [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(1024, 1024);
  const [r, rctx] = makeCanvas(1024, 1024);
  const [b, bctx] = makeCanvas(1024, 1024);
  const rand = seededRand(604);

  // Instant rich dark walnut herringbone procedural fallback for frame 0
  ctx.fillStyle = '#241811';
  ctx.fillRect(0, 0, 1024, 1024);
  rctx.fillStyle = '#5c5c5c';
  rctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = '#a0a0a0';
  bctx.fillRect(0, 0, 1024, 1024);

  const plankW = 128;
  const plankH = 38;
  ctx.save();
  ctx.translate(512, 512);
  ctx.rotate(Math.PI / 4);
  ctx.translate(-768, -768);
  for (let row = 0; row < 40; row++) {
    for (let col = 0; col < 14; col++) {
      const x = col * plankW + (row % 2) * (plankW * 0.5);
      const y = row * plankH;
      const tone = (rand() - 0.5) * 26;
      const rr = Math.round(62 + tone);
      const gg = Math.round(41 + tone * 0.65);
      const bb = Math.round(28 + tone * 0.45);
      ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
      ctx.fillRect(x + 2, y + 2, plankW - 4, plankH - 4);
      ctx.strokeStyle = '#150d08';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 1, y + 1, plankW - 2, plankH - 2);
    }
  }
  ctx.restore();

  const mapTex = finishTexture(c, aniso, true, 4.5, 5.2);
  const roughTex = finishTexture(r, aniso, false, 4.5, 5.2);
  const bumpTex = finishTexture(b, aniso, false, 4.5, 5.2);

  if (typeof Image !== 'undefined') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!isAlive()) return;
      ctx.drawImage(img, 0, 0, 1024, 1024);
      const src = ctx.getImageData(0, 0, 1024, 1024);
      const bumpImg = bctx.createImageData(1024, 1024);
      const roughImg = rctx.createImageData(1024, 1024);
      const sd = src.data;
      const bd = bumpImg.data;
      const rd = roughImg.data;
      for (let i = 0; i < sd.length; i += 4) {
        const luma = 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
        // Dark plank micro-bevels are recessed and matte; wood grain catches silky satin light
        const isSeam = luma < 28;
        const bVal = isSeam ? 28 : Math.max(95, Math.min(235, Math.round(90 + luma * 1.45)));
        const rVal = isSeam ? 215 : Math.max(58, Math.min(138, Math.round(126 - luma * 0.55)));
        bd[i] = bVal;
        bd[i + 1] = bVal;
        bd[i + 2] = bVal;
        bd[i + 3] = 255;
        rd[i] = rVal;
        rd[i + 1] = rVal;
        rd[i + 2] = rVal;
        rd[i + 3] = 255;
      }
      bctx.putImageData(bumpImg, 0, 0);
      rctx.putImageData(roughImg, 0, 0);

      // Subtle architectural foot-traffic polish variation across floor
      for (let k = 0; k < 14; k++) {
        const px = rand() * 1024;
        const py = rand() * 1024;
        const rad = 70 + rand() * 130;
        const rg = rctx.createRadialGradient(px, py, 10, px, py, rad);
        rg.addColorStop(0, 'rgba(42,42,42,0.34)');
        rg.addColorStop(1, 'rgba(42,42,42,0)');
        rctx.fillStyle = rg;
        rctx.beginPath();
        rctx.arc(px, py, rad, 0, Math.PI * 2);
        rctx.fill();
      }

      mapTex.needsUpdate = true;
      roughTex.needsUpdate = true;
      bumpTex.needsUpdate = true;
      onReady?.();
    };
    img.src = herringboneFloorUrl;
  }

  return [mapTex, roughTex, bumpTex];
}

/** Sun-worn Florida boulevard asphalt with glossy post-rain puddles (GTA 6 signature look!) */
function createWetAsphaltTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [r, rctx] = makeCanvas(512, 512);
  const rand = seededRand(605);

  ctx.fillStyle = '#252830';
  ctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = '#c8c8c8'; // dry matte asphalt baseline
  rctx.fillRect(0, 0, 512, 512);

  // Aggregate mineral grit
  for (let i = 0; i < 12000; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const v = Math.floor(24 + rand() * 44);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 6})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Organic rain puddles: slightly darker albedo + ultra-low roughness (mirror-like neon reflections!)
  const puddles: Array<[number, number, number, number, number]> = [
    [130, 175, 92, 48, 0.2],
    [350, 310, 118, 56, -0.15],
    [250, 95, 70, 36, 0.35],
    [100, 400, 82, 42, -0.25],
    [415, 130, 66, 38, 0.1],
  ];
  for (const [px, py, rx, ry, rot] of puddles) {
    const cg = ctx.createRadialGradient(px, py, rx * 0.15, px, py, rx);
    cg.addColorStop(0, 'rgba(12,15,22,0.58)');
    cg.addColorStop(0.75, 'rgba(14,17,24,0.34)');
    cg.addColorStop(1, 'rgba(14,17,24,0)');
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const rg = rctx.createRadialGradient(px, py, rx * 0.2, px, py, rx);
    rg.addColorStop(0, 'rgb(14,14,14)');
    rg.addColorStop(0.7, 'rgb(28,28,28)');
    rg.addColorStop(1, 'rgba(200,200,200,0)');
    rctx.save();
    rctx.translate(px, py);
    rctx.rotate(rot);
    rctx.scale(1, ry / rx);
    rctx.fillStyle = rg;
    rctx.beginPath();
    rctx.arc(0, 0, rx, 0, Math.PI * 2);
    rctx.fill();
    rctx.restore();
  }

  return [finishTexture(c, aniso, true, 5, 2), finishTexture(r, aniso, false, 5, 2)];
}

/** Sun-bleached coastal concrete sidewalk slabs with joints and damp sheen patches */
function createSidewalkTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [r, rctx] = makeCanvas(512, 512);
  const rand = seededRand(606);

  ctx.fillStyle = '#9c968d';
  ctx.fillRect(0, 0, 512, 512);
  rctx.fillStyle = '#d4d4d4';
  rctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const v = Math.floor(125 + rand() * 52);
    ctx.fillStyle = `rgba(${v},${v - 4},${v - 10},0.22)`;
    ctx.fillRect(x, y, 3, 3);
  }

  // Expansion joints
  ctx.strokeStyle = '#534f49';
  ctx.lineWidth = 4;
  for (const p of [0, 256, 512]) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 512);
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
  }

  // Damp reflective sidewalk patches reflecting neon storefront
  for (const [px, py, rad] of [
    [150, 150, 74],
    [390, 360, 88],
  ]) {
    const rg = rctx.createRadialGradient(px, py, 10, px, py, rad);
    rg.addColorStop(0, 'rgb(36,36,36)');
    rg.addColorStop(0.65, 'rgb(75,75,75)');
    rg.addColorStop(1, 'rgba(212,212,212,0)');
    rctx.fillStyle = rg;
    rctx.beginPath();
    rctx.arc(px, py, rad, 0, Math.PI * 2);
    rctx.fill();

    const cg = ctx.createRadialGradient(px, py, 10, px, py, rad);
    cg.addColorStop(0, 'rgba(42,40,38,0.28)');
    cg.addColorStop(1, 'rgba(42,40,38,0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(px, py, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  return [finishTexture(c, aniso, true, 6, 2), finishTexture(r, aniso, false, 6, 2)];
}

/** Vertical walnut wood paneling slats + matching recessed slat bump map */
function createWalnutSlatTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(607);
  ctx.fillStyle = '#140c07';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, 512, 512);

  const slats = 16;
  const sw = 512 / slats;
  for (let i = 0; i < slats; i++) {
    const x = i * sw;
    const tone = Math.floor((rand() - 0.5) * 18);
    const g = ctx.createLinearGradient(x + 3, 0, x + sw - 3, 0);
    g.addColorStop(0, `rgb(${62 + tone},${36 + Math.floor(tone * 0.6)},${21 + Math.floor(tone * 0.4)})`);
    g.addColorStop(0.5, `rgb(${84 + tone},${50 + Math.floor(tone * 0.6)},${30 + Math.floor(tone * 0.4)})`);
    g.addColorStop(1, `rgb(${54 + tone},${31 + Math.floor(tone * 0.6)},${18 + Math.floor(tone * 0.4)})`);
    ctx.fillStyle = g;
    ctx.fillRect(x + 3, 0, sw - 6, 512);
    for (let gr = 0; gr < 20; gr++) {
      ctx.fillStyle = 'rgba(22,11,6,0.24)';
      ctx.fillRect(x + 4 + rand() * (sw - 9), 0, 1.5, 512);
    }
    bctx.fillStyle = '#d4d4d4';
    bctx.fillRect(x + 3, 0, sw - 6, 512);
  }
  return [finishTexture(c, aniso, true, 2, 1), finishTexture(b, aniso, false, 2, 1)];
}

/** Rich figured American dark smoked walnut grain + pore bump map for tabletops, counters, shelves & consoles */
function createDarkWalnutTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(619);

  // Warm chocolate-espresso walnut base
  const baseGrad = ctx.createLinearGradient(0, 0, 0, 512);
  baseGrad.addColorStop(0, '#3a2315');
  baseGrad.addColorStop(0.5, '#472c1b');
  baseGrad.addColorStop(1, '#331e12');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, 512, 512);

  bctx.fillStyle = '#848484';
  bctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal board laminations
  for (let p = 0; p < 4; p++) {
    const py = p * 128;
    const tone = (rand() - 0.5) * 14;
    ctx.fillStyle = `rgba(${Math.round(58 + tone)},${Math.round(35 + tone * 0.6)},${Math.round(21 + tone * 0.4)},0.42)`;
    ctx.fillRect(0, py, 512, 128);
    ctx.fillStyle = 'rgba(16,8,4,0.45)';
    ctx.fillRect(0, py, 512, 2);
    bctx.fillStyle = '#484848';
    bctx.fillRect(0, py, 512, 2);
  }

  // Organic wavy figured cathedral wood fibers + dark medullary pores
  for (let i = 0; i < 180; i++) {
    const y0 = rand() * 512;
    const amp = 4 + rand() * 14;
    const freq = 0.012 + rand() * 0.02;
    const phase = rand() * Math.PI * 2;
    const dark = rand() > 0.35;
    ctx.strokeStyle = dark
      ? `rgba(24,12,6,${0.14 + rand() * 0.22})`
      : `rgba(116,74,44,${0.1 + rand() * 0.16})`;
    ctx.lineWidth = 1 + rand() * 2.5;
    bctx.strokeStyle = dark ? 'rgba(88,88,88,0.45)' : 'rgba(168,168,168,0.35)';
    bctx.lineWidth = ctx.lineWidth;
    ctx.beginPath();
    bctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const y = y0 + Math.sin(x * freq + phase) * amp;
      if (x === 0) {
        ctx.moveTo(x, y);
        bctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
        bctx.lineTo(x, y);
      }
    }
    ctx.stroke();
    bctx.stroke();
  }

  // Fine dark open-grain walnut pores
  for (let i = 0; i < 2400; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 6 + rand() * 18;
    ctx.fillStyle = 'rgba(18,9,4,0.22)';
    ctx.fillRect(x, y, w, 1);
    bctx.fillStyle = 'rgba(54,54,54,0.45)';
    bctx.fillRect(x, y, w, 1);
  }

  return [finishTexture(c, aniso, true, 1.5, 1.5), finishTexture(b, aniso, false, 1.5, 1.5)];
}

/** Honed charcoal-graphite laboratory quartz countertop texture with mineral micro-flecks */
function createDarkQuartzTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(623);

  ctx.fillStyle = '#1b1f26';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);

  // Subtle smoky mineral clouding
  for (let i = 0; i < 42; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 30 + rand() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, rand() > 0.5 ? 'rgba(56,64,76,0.12)' : 'rgba(10,12,16,0.16)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine silvery-quartz mineral aggregate specks
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const sz = 1 + rand() * 1.8;
    const bright = rand() > 0.88;
    ctx.fillStyle = bright ? 'rgba(176,188,204,0.28)' : 'rgba(46,52,62,0.34)';
    ctx.fillRect(x, y, sz, sz);
    const bv = bright ? 156 : 112;
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, sz, sz);
  }

  return [finishTexture(c, aniso, true, 3, 1), finishTexture(b, aniso, false, 3, 1)];
}

/** Multi-scale full-grain pebble leather micro-bump map for tattoo chairs & Chesterfield sofa */
function createLeatherBumpTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const rand = seededRand(608);
  ctx.fillStyle = '#6c6c6c';
  ctx.fillRect(0, 0, 256, 256);
  // Organic pebbled hide cells with dark pore crevices & raised pebble domes
  for (let i = 0; i < 5200; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 1.2 + rand() * 2.8;
    const v = Math.floor(112 + rand() * 92);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.65 + rand() * 0.5), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  // Subtle natural leather stretch creases
  ctx.strokeStyle = 'rgba(42,42,42,0.38)';
  ctx.lineWidth = 1.1;
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    const sx = rand() * 256;
    const sy = rand() * 256;
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + (rand() - 0.5) * 44, sy + (rand() - 0.5) * 44, sx + (rand() - 0.5) * 80, sy + (rand() - 0.5) * 60);
    ctx.stroke();
  }
  return finishTexture(c, aniso, false, 4, 4);
}

/** Deep obsidian micro-pebbled calfskin studio chair leather (cool jet-black albedo + pore-vs-pebble roughness map) */
function createBlackLeatherTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [r, rctx] = makeCanvas(256, 256);
  const rand = seededRand(609);

  ctx.fillStyle = '#0e1015';
  ctx.fillRect(0, 0, 256, 256);
  rctx.fillStyle = '#b4b4b4'; // matte pores (~0.71 roughness)
  rctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 6200; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const rad = 0.8 + rand() * 1.65;
    const shade = Math.floor(13 + rand() * 11);
    ctx.fillStyle = `rgb(${shade},${shade + 1},${shade + 4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * (0.72 + rand() * 0.38), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    // Raised micro-pebbles are smoother than deep pores for authentic satin leather sheen
    const rv = Math.floor(86 + rand() * 46);
    rctx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rctx.beginPath();
    rctx.ellipse(x, y, rad * 0.82, rad * 0.62, rand() * Math.PI, 0, Math.PI * 2);
    rctx.fill();
  }

  // Subtle fine leather grain creases
  ctx.strokeStyle = 'rgba(6, 7, 10, 0.35)';
  ctx.lineWidth = 0.8;
  for (let s = 0; s < 48; s++) {
    const sx = rand() * 256;
    const sy = rand() * 256;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + (rand() - 0.5) * 28, sy + (rand() - 0.5) * 22, sx + (rand() - 0.5) * 44, sy + (rand() - 0.5) * 32);
    ctx.stroke();
  }

  return [finishTexture(c, aniso, true, 2, 2), finishTexture(r, aniso, false, 2, 2)];
}

/** Aged heirloom burgundy-oxblood hand-rubbed leather patina map for the Chesterfield sofa */
function createOxbloodLeatherMap(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const rand = seededRand(611);
  ctx.fillStyle = '#52151b';
  ctx.fillRect(0, 0, 512, 512);
  // Hand-rubbed antique bourbon-crimson patina clouds (worn warm highlights + deep oxblood crevices)
  for (let i = 0; i < 160; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 24 + rand() * 78;
    const warm = rand() > 0.48;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, warm ? 'rgba(132,36,38,0.22)' : 'rgba(34,7,11,0.28)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Fine full-grain hide speckle
  for (let i = 0; i < 6500; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(148,54,48,0.09)' : 'rgba(26,5,8,0.12)';
    ctx.fillRect(rand() * 512, rand() * 512, 2 + rand() * 2, 2);
  }
  return finishTexture(c, aniso, true, 2, 2);
}

/** Deep diamond-tufted Chesterfield leather albedo + recessed button/pleat bump map */
function createOxbloodTuftTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(627);

  ctx.fillStyle = '#52151b';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#d8d8d8';
  bctx.fillRect(0, 0, 512, 512);

  // Hand-rubbed warm crown glow + fine hide patina
  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 30 + rand() * 70;
    const g = ctx.createRadialGradient(x, y, 4, x, y, r);
    g.addColorStop(0, rand() > 0.45 ? 'rgba(136,38,40,0.2)' : 'rgba(30,6,10,0.24)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Classic Chesterfield diamond pleat channels + deep radial tuft dimples
  const cols = 4;
  const rows = 2;
  const cw = 512 / cols;
  const ch = 512 / rows;

  const drawPleat = (x1: number, y1: number, x2: number, y2: number) => {
    ctx.strokeStyle = 'rgba(18,3,6,0.65)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(150,48,46,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1 + 3, y1 + 2);
    ctx.lineTo(x2 + 3, y2 + 2);
    ctx.stroke();

    bctx.strokeStyle = 'rgba(42,42,42,0.85)';
    bctx.lineWidth = 10;
    bctx.beginPath();
    bctx.moveTo(x1, y1);
    bctx.lineTo(x2, y2);
    bctx.stroke();
  };

  for (let r = -1; r <= rows + 1; r++) {
    for (let col = -1; col <= cols + 1; col++) {
      const cx = col * cw + (r % 2 === 0 ? 0 : cw * 0.5);
      const cy = r * ch;
      // Diagonal fold channels linking neighboring tuft buttons
      drawPleat(cx, cy, cx + cw * 0.5, cy + ch);
      drawPleat(cx, cy, cx - cw * 0.5, cy + ch);

      // Soft puffed diamond cushion highlight between tufts
      const puffX = cx;
      const puffY = cy + ch * 0.5;
      const pg = ctx.createRadialGradient(puffX, puffY, 6, puffX, puffY, cw * 0.42);
      pg.addColorStop(0, 'rgba(158,52,48,0.28)');
      pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(puffX, puffY, cw * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Deep radial tuft dimple cavity around each button node
      const dg = ctx.createRadialGradient(cx, cy, 3, cx, cy, 32);
      dg.addColorStop(0, 'rgba(12,2,4,0.92)');
      dg.addColorStop(0.55, 'rgba(24,5,8,0.52)');
      dg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = dg;
      ctx.beginPath();
      ctx.arc(cx, cy, 32, 0, Math.PI * 2);
      ctx.fill();

      const dbg = bctx.createRadialGradient(cx, cy, 3, cx, cy, 30);
      dbg.addColorStop(0, 'rgba(16,16,16,0.95)');
      dbg.addColorStop(0.6, 'rgba(72,72,72,0.55)');
      dbg.addColorStop(1, 'rgba(216,216,216,0)');
      bctx.fillStyle = dbg;
      bctx.beginPath();
      bctx.arc(cx, cy, 30, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  return [finishTexture(c, aniso, true, 2, 1), finishTexture(b, aniso, false, 2, 1)];
}

/** Tactile herringbone-woven oatmeal cream linen textile + yarn slub bump for the draped sofa throw */
function createLinenWeaveTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);
  const rand = seededRand(631);

  ctx.fillStyle = '#ddd0ba';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);

  // Subtle woven warp & weft slub threads
  for (let y = 0; y < 256; y += 3) {
    const v = Math.floor((rand() - 0.5) * 18);
    ctx.fillStyle = `rgb(${220 + v},${206 + v},${184 + v})`;
    ctx.fillRect(0, y, 256, 2);
    const bv = 112 + (y % 6 === 0 ? 32 : -18);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 4) {
    const v = Math.floor((rand() - 0.5) * 14);
    ctx.fillStyle = `rgba(${198 + v},${184 + v},${162 + v},0.48)`;
    ctx.fillRect(x, 0, 2, 256);
    const bv = 128 + (x % 8 === 0 ? 28 : -20);
    bctx.fillStyle = `rgba(${bv},${bv},${bv},0.55)`;
    bctx.fillRect(x, 0, 2, 256);
  }

  // Boutique woven caramel-charcoal accent stripe band near blanket edge
  ctx.fillStyle = 'rgba(72,44,28,0.45)';
  ctx.fillRect(0, 212, 256, 12);
  ctx.fillStyle = 'rgba(176,124,62,0.42)';
  ctx.fillRect(0, 228, 256, 6);

  return [finishTexture(c, aniso, true, 2, 2), finishTexture(b, aniso, false, 2, 2)];
}

/** Fine directional horizontal brushed metal micro-grain bump for 304 surgical steel & brass */
function createBrushedMetalBumpTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const rand = seededRand(614);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y++) {
    const v = Math.floor(110 + rand() * 38);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 256, 1);
  }
  for (let i = 0; i < 420; i++) {
    const v = Math.floor(92 + rand() * 72);
    ctx.fillStyle = `rgba(${v},${v},${v},0.45)`;
    ctx.fillRect(rand() * 256, rand() * 256, 40 + rand() * 140, 1);
  }
  return finishTexture(c, aniso, false, 3, 3);
}

/** True vertical sinusoidal Art Deco fluted/reeded privacy glass (refractive rib map + deep bump) */
function createFlutedGlassTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 64);
  const [b, bctx] = makeCanvas(256, 64);
  const flutes = 26;
  for (let x = 0; x < 256; x++) {
    const phase = (x / 256) * flutes * Math.PI * 2;
    const s = Math.sin(phase);
    const cval = Math.cos(phase);
    // Authentic reeded glass vertical light-refraction streaks (crisp silver edge catchlight + cool smoke trough)
    const lum = Math.floor(172 + s * 42 + Math.pow(Math.max(0, cval), 4) * 34);
    const rCol = Math.min(248, lum - 6);
    const gCol = Math.min(252, lum + 4);
    const bCol = Math.min(255, lum + 12);
    ctx.fillStyle = `rgb(${rCol},${gCol},${bCol})`;
    ctx.fillRect(x, 0, 1, 64);

    const bv = Math.floor(128 + s * 118);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, 0, 1, 64);
  }
  return [finishTexture(c, aniso, true, 3, 1), finishTexture(b, aniso, false, 3, 1)];
}

/** Hand-thrown speckled warm oatmeal stoneware ceramic glaze + micro-tactile bump */
function createCeramicSpeckleTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);
  const rand = seededRand(940);

  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#ebe3d4');
  bg.addColorStop(0.55, '#e2d7c4');
  bg.addColorStop(1, '#d1c4ae');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal potter's wheel throwing rings
  for (let y = 0; y < 256; y += 3) {
    const a = 0.03 + rand() * 0.05;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255,252,244,${a})` : `rgba(120,104,84,${a})`;
    ctx.fillRect(0, y, 256, 1.5);
    const bv = Math.floor(118 + rand() * 20);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, 256, 2);
  }

  // Organic iron stoneware mineral speckles
  for (let i = 0; i < 900; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const s = 0.8 + rand() * 1.9;
    ctx.fillStyle = rand() > 0.3 ? 'rgba(92,76,60,0.48)' : 'rgba(54,42,32,0.62)';
    ctx.beginPath();
    ctx.arc(x, y, s, 0, Math.PI * 2);
    ctx.fill();
  }

  return [finishTexture(c, aniso, true, 2, 1), finishTexture(b, aniso, false, 2, 1)];
}

/** Printed hardcover tattoo monograph art book cover for existing coffee table stack */
function createBookCoverTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 320);
  ctx.fillStyle = '#24171a';
  ctx.fillRect(0, 0, 256, 320);
  ctx.strokeStyle = '#d4a348';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 228, 292);
  ctx.strokeStyle = 'rgba(212, 163, 72, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, 208, 272);

  // Vintage crest medallion
  ctx.strokeStyle = '#d4a348';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 152, 54, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8b1e2b';
  ctx.beginPath();
  ctx.arc(128, 152, 42, 0, Math.PI * 2);
  ctx.fill();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5e7c8';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('AMERICAN', 128, 66);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('TRADITIONAL', 128, 94);
  ctx.fillStyle = '#e5b85b';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('FLASH ARCHIVE · VOL IV', 128, 248);
  ctx.fillStyle = '#b8a48c';
  ctx.font = '11px monospace';
  ctx.fillText('VICE BEACH PRESS', 128, 274);

  return finishTexture(c, aniso, true);
}

/** Vintage brushed-silver Hi-Fi receiver faceplate with dual glowing amber analog VU meters */
function createHiFiFaceplateTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 160);
  const bg = ctx.createLinearGradient(0, 0, 0, 160);
  bg.addColorStop(0, '#dce2e8');
  bg.addColorStop(0.5, '#c2cbd4');
  bg.addColorStop(1, '#aeb8c2');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 160);

  // Dark recessed smoked-glass tuner & dual amber VU window
  ctx.fillStyle = '#12151c';
  ctx.fillRect(24, 20, 310, 76);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 20, 310, 76);

  // Dual glowing warm-amber analog VU meter faces
  for (const vx of [42, 134]) {
    const vg = ctx.createLinearGradient(vx, 30, vx, 84);
    vg.addColorStop(0, '#ffcf70');
    vg.addColorStop(1, '#d97706');
    ctx.fillStyle = vg;
    ctx.fillRect(vx, 32, 76, 52);
    ctx.strokeStyle = '#1e1b18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(vx + 38, 76, 30, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    // Red needle
    ctx.strokeStyle = '#991b1b';
    ctx.beginPath();
    ctx.moveTo(vx + 38, 78);
    ctx.lineTo(vx + 52, 46);
    ctx.stroke();
  }

  // Cyan FM stereo frequency tuning scale
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 13px monospace';
  ctx.fillText('88  94  100  106  FM', 222, 54);
  ctx.fillStyle = '#fb7185';
  ctx.fillRect(274, 34, 3, 50);

  // Crisp bottom toggle switch markings & model stamp
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('MODEL 2270 STEREO', 28, 128);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(210 + i * 24, 114, 10, 18);
  }
  return finishTexture(c, aniso, true);
}

/** Perforated 304 stainless steel autoclave surgical instrument cassette top texture */
function createAutoclaveCassetteTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 192);
  ctx.fillStyle = '#cfd7df';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 240, 176);

  // Blue medical-grade silicone instrument retention rails
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(16, 26, 224, 12);
  ctx.fillRect(16, 154, 224, 12);

  // Precision laser-cut oval steam-vent perforations
  ctx.fillStyle = '#1e293b';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      ctx.beginPath();
      ctx.roundRect(26 + col * 30, 50 + row * 24, 18, 12, 6);
      ctx.fill();
    }
  }
  return finishTexture(c, aniso, true);
}

/** Vice Beach craft sparkling beverage aluminum can wraparound label */
function createSodaCanLabelTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 160);
  const bg = ctx.createLinearGradient(0, 0, 256, 160);
  bg.addColorStop(0, '#0ea5e9');
  bg.addColorStop(0.5, '#06b6d4');
  bg.addColorStop(1, '#ec4899');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 160);

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 14, 256, 8);
  ctx.fillRect(0, 138, 256, 8);
  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 52, 256, 56);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('VICE FIZZ', 128, 84);
  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('TROPICAL CITRUS TONIC', 128, 102);

  return finishTexture(c, aniso, true);
}

/** Crisp clinical BIOHAZARD · SHARPS warning label decal for existing station & sterile sharps bins */
function createBiohazardBadgeTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 192);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#18181b';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 246, 182);

  // Crimson header bar
  ctx.fillStyle = '#c81e1e';
  ctx.fillRect(10, 10, 236, 44);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 26px "Impact", "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BIOHAZARD', 128, 42);

  // Crisp black biohazard trefoil emblem
  ctx.save();
  ctx.translate(128, 108);
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 7;
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * 17, Math.sin(a) * 17, 19, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#111827';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 14, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 17px "Arial", sans-serif';
  ctx.fillText('SHARPS · DO NOT OVERFILL', 128, 174);
  return finishTexture(c, aniso, true);
}

/** Soft radial ambient-occlusion floor contact shadow disc for physically grounded props */
function createContactShadowTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
  g.addColorStop(0, 'rgba(6,4,8,0.88)');
  g.addColorStop(0.55, 'rgba(6,4,8,0.48)');
  g.addColorStop(0.85, 'rgba(6,4,8,0.12)');
  g.addColorStop(1, 'rgba(6,4,8,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial atmospheric bloom halo for warm Edison pendants, sconces, and globe lamps */
function createGlowHaloTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
  g.addColorStop(0, 'rgba(255,244,214,0.95)');
  g.addColorStop(0.28, 'rgba(255,200,120,0.48)');
  g.addColorStop(0.65, 'rgba(255,155,80,0.14)');
  g.addColorStop(1, 'rgba(255,140,70,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

/** Deep silvered architectural studio mirror reflection (soft opposite brick wall, brass frames & warm bokeh — zero harsh slashes) */
function createMirrorSheenTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 640);
  const rand = seededRand(812);

  // Rich smoked-silver studio depth gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 640);
  bg.addColorStop(0, '#2a2224');
  bg.addColorStop(0.22, '#3d2d29');
  bg.addColorStop(0.56, '#332829');
  bg.addColorStop(0.72, '#221916');
  bg.addColorStop(1, '#181416');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 640);

  // Soft out-of-focus reflected brick courses on upper two-thirds
  for (let row = 0; row < 16; row++) {
    const y = 30 + row * 26;
    const offset = (row % 2) * 34;
    for (let col = -1; col < 8; col++) {
      const x = col * 72 + offset;
      const shade = Math.floor(48 + rand() * 34);
      ctx.fillStyle = `rgba(${shade + 22}, ${Math.floor(shade * 0.72)}, ${Math.floor(shade * 0.58)}, 0.16)`;
      ctx.fillRect(x, y, 66, 20);
    }
  }

  // Softly reflected dark walnut wainscot & warm brass chair rail across lower third
  const wainscot = ctx.createLinearGradient(0, 420, 0, 640);
  wainscot.addColorStop(0, 'rgba(38, 24, 16, 0.52)');
  wainscot.addColorStop(1, 'rgba(18, 12, 10, 0.72)');
  ctx.fillStyle = wainscot;
  ctx.fillRect(0, 426, 512, 214);
  const railGrad = ctx.createLinearGradient(0, 418, 0, 434);
  railGrad.addColorStop(0, 'rgba(220, 174, 92, 0)');
  railGrad.addColorStop(0.5, 'rgba(220, 174, 92, 0.22)');
  railGrad.addColorStop(1, 'rgba(220, 174, 92, 0)');
  ctx.fillStyle = railGrad;
  ctx.fillRect(0, 418, 512, 16);

  // Blurred reflected framed flash cards in background
  const frames: Array<[number, number, number, number]> = [
    [68, 150, 96, 122],
    [194, 150, 96, 122],
    [320, 150, 96, 122],
  ];
  for (const [fx, fy, fw, fh] of frames) {
    ctx.fillStyle = 'rgba(235, 220, 192, 0.11)';
    ctx.fillRect(fx, fy, fw, fh);
    ctx.strokeStyle = 'rgba(204, 162, 86, 0.18)';
    ctx.lineWidth = 4;
    ctx.strokeRect(fx, fy, fw, fh);
  }

  // Soft warm Edison pendant & subtle parlor neon bokeh reflections
  const bokeh: Array<[number, number, number, string]> = [
    [118, 86, 72, 'rgba(255,226,172,0.34)'],
    [392, 98, 66, 'rgba(255,218,160,0.30)'],
    [256, 74, 54, 'rgba(255,238,204,0.22)'],
    [388, 300, 118, 'rgba(255,112,174,0.12)'],
    [126, 330, 108, 'rgba(84,228,248,0.11)'],
  ];
  for (const [bx, by, br, col] of bokeh) {
    const rg = ctx.createRadialGradient(bx, by, 3, bx, by, br);
    rg.addColorStop(0, col);
    rg.addColorStop(0.45, col.replace(/[\d.]+\)$/, '0.07)'));
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Very subtle diffused skylight veil & silvered diagonal glass sheen
  const veil = ctx.createLinearGradient(0, 0, 512, 640);
  veil.addColorStop(0, 'rgba(255,248,236,0.13)');
  veil.addColorStop(0.28, 'rgba(255,252,244,0.03)');
  veil.addColorStop(0.46, 'rgba(255,250,240,0.09)');
  veil.addColorStop(0.62, 'rgba(255,255,255,0.02)');
  veil.addColorStop(1, 'rgba(10,12,18,0.22)');
  ctx.fillStyle = veil;
  ctx.fillRect(0, 0, 512, 640);

  // Subtle smoked perimeter bevel frame catchlight (authentic 12mm beveled salon mirror)
  ctx.strokeStyle = 'rgba(255,248,234,0.34)';
  ctx.lineWidth = 7;
  ctx.strokeRect(8, 8, 496, 624);
  ctx.strokeStyle = 'rgba(12,12,16,0.52)';
  ctx.lineWidth = 3;
  ctx.strokeRect(15, 15, 482, 610);

  return finishTexture(c, aniso, true);
}

/** Ribbed sun-bleached Vice Beach striped canvas awning */
function createAwningStripeTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const stripes = 8;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#1b2029' : '#e6dfd1';
    ctx.fillRect(i * sw, 0, sw, 512);
  }
  // Subtle coastal weathering gradient near outer edge
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, 'rgba(30,22,18,0.18)');
  g.addColorStop(0.7, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(20,16,14,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  return finishTexture(c, aniso, true, 3, 1);
}

function normalizeShopLabel(raw: string): string {
  const cleaned = raw.trim().toUpperCase().slice(0, 22);
  return cleaned.length > 0 ? cleaned : 'BLACK PALM';
}

function fitFontSize(basePx: number, text: string, maxChars: number, minPx: number): number {
  if (text.length <= maxChars) return basePx;
  return Math.max(minPx, Math.round((basePx * maxChars) / text.length));
}

function drawStorefrontGlassSign(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.clearRect(0, 0, 1024, 512);

  // Ornamental gold pinstripe border
  ctx.strokeStyle = '#f1c96b';
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, 968, 456);
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 940, 428);

  // Main gold-leaf title
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f4cd70';
  ctx.strokeStyle = '#181412';
  ctx.lineWidth = 8;
  const fs = fitFontSize(92, label, 10, 48);
  ctx.font = `bold ${fs}px Georgia, serif`;
  ctx.strokeText(label, 512, 178);
  ctx.fillText(label, 512, 178);

  // Sub-banner
  ctx.font = 'bold 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#fff5dc';
  ctx.lineWidth = 5;
  ctx.strokeText('CUSTOM TATTOOS  ·  BODY PIERCING', 512, 248);
  ctx.fillText('CUSTOM TATTOOS  ·  BODY PIERCING', 512, 248);

  // Vintage diamond divider
  ctx.fillStyle = '#ff4d8d';
  ctx.beginPath();
  ctx.moveTo(512, 278);
  ctx.lineTo(532, 298);
  ctx.lineTo(512, 318);
  ctx.lineTo(492, 298);
  ctx.closePath();
  ctx.fill();

  ctx.font = '600 32px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#6cf4ff';
  ctx.strokeText('WALK-INS WELCOME · OPEN LATE 2AM', 512, 382);
  ctx.fillText('WALK-INS WELCOME · OPEN LATE 2AM', 512, 382);

  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#e8c468';
  ctx.fillText('EST. 1998  ·  OCEAN VIEW BLVD · LEONIDA', 512, 434);
}

/** Gold-leaf storefront window lettering texture (transparent glass overlay) */
function createStorefrontGlassSignTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(1024, 512);
  drawStorefrontGlassSign(c, shopName);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  tex.needsUpdate = true;
  return tex;
}

/** Sidewalk A-Frame chalkboard menu */
function createChalkboardTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 640);
  ctx.fillStyle = '#191d22';
  ctx.fillRect(0, 0, 512, 640);

  // Chalk dust smudge
  const g = ctx.createRadialGradient(256, 300, 40, 256, 300, 320);
  g.addColorStop(0, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(0,0,0,0.2)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#e5e1d8';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 464, 592);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff7ab3';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('WALK-INS', 256, 112);
  ctx.fillStyle = '#73f0ff';
  ctx.font = 'bold 48px Georgia, serif';
  ctx.fillText('WELCOME!', 256, 170);

  ctx.strokeStyle = '#ffd166';
  ctx.beginPath();
  ctx.moveTo(80, 205);
  ctx.lineTo(432, 205);
  ctx.stroke();

  ctx.fillStyle = '#f5f1e6';
  ctx.font = 'bold 30px sans-serif';
  ctx.fillText('FLASH SPECIALS   $80', 256, 272);
  ctx.fillText('CUSTOM SLEEVES', 256, 332);
  ctx.fillText('BLACK & GREY', 256, 386);
  ctx.fillText('PIERCINGS        $40', 256, 444);

  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 28px monospace';
  ctx.fillText('NO APPOINTMENT NEEDED', 256, 526);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '22px monospace';
  ctx.fillText('18+ WITH VALID ID', 256, 574);

  return finishTexture(c, aniso, true);
}

function drawStreetMural(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.fillStyle = '#181a24';
  ctx.fillRect(0, 0, 1024, 512);

  const g = ctx.createLinearGradient(0, 40, 1024, 460);
  g.addColorStop(0, '#ff3385');
  g.addColorStop(0.45, '#ff8c42');
  g.addColorStop(0.75, '#00d9e8');
  g.addColorStop(1, '#4f2885');
  ctx.globalAlpha = 0.72;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(512, 256, 440, 190, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1.0;

  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(260, 230, 115, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181a24';
  for (let i = 0; i < 4; i++) {
    ctx.fillRect(130, 252 + i * 24, 260, 8 + i * 2);
  }

  ctx.save();
  ctx.translate(740, 255);
  ctx.rotate(0.28);
  ctx.fillStyle = '#f8fafc';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(0, -170);
  ctx.lineTo(30, 30);
  ctx.lineTo(0, 50);
  ctx.lineTo(-30, 30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(-62, 25, 124, 22);
  ctx.strokeRect(-62, 25, 124, 22);
  ctx.fillStyle = '#be123c';
  ctx.fillRect(-16, 47, 32, 95);
  ctx.strokeRect(-16, 47, 32, 95);
  ctx.restore();

  ctx.textAlign = 'center';
  const fs = fitFontSize(112, label, 10, 58);
  ctx.font = `italic 900 ${fs}px "Outfit", sans-serif`;
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#0d0f17';
  ctx.strokeText(label, 512, 310);
  ctx.fillStyle = '#fef08a';
  ctx.fillText(label, 512, 310);

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#00f0ff';
  ctx.strokeText(label, 506, 304);
}

/** Colorful GTA 6 Leonida side-alley brick street-art mural */
function createStreetMuralTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(1024, 512);
  drawStreetMural(c, shopName);
  return finishTexture(c, aniso, true);
}

function drawHealthLicense(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.fillStyle = '#f4efe2';
  ctx.fillRect(0, 0, 512, 384);
  ctx.strokeStyle = '#1f364d';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, 480, 352);
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, 456, 328);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#16293d';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('STATE OF LEONIDA', 256, 78);
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('DEPARTMENT OF HEALTH · TATTOO ESTABLISHMENT LICENSE', 256, 114);

  ctx.fillStyle = '#991b1b';
  const fs = fitFontSize(30, `${label} TATTOO LLC`, 22, 19);
  ctx.font = `bold ${fs}px Georgia, serif`;
  ctx.fillText(`${label} TATTOO LLC`, 256, 178);

  ctx.fillStyle = '#334155';
  ctx.font = '16px monospace';
  ctx.fillText('PERMIT #FL-VB-049821 · AUTOCLAVE CERTIFIED', 256, 224);
  ctx.fillText('BLOODBORNE PATHOGENS COMPLIANT', 256, 254);

  ctx.fillStyle = '#d4a33b';
  ctx.beginPath();
  ctx.arc(395, 298, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8f6415';
  ctx.lineWidth = 4;
  ctx.stroke();
}

/** Framed health dept license & sanitation certificate */
function createHealthLicenseTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(512, 384);
  drawHealthLicense(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Digital tattoo power supply LED readout screen */
function createPowerSupplyLcdTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = '#090c12';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#243040';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 244, 116);

  ctx.fillStyle = '#00f2ff';
  ctx.font = 'bold 58px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('8.4V', 128, 72);

  ctx.fillStyle = '#ff4d8d';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('LINER · 118 Hz', 128, 108);

  return finishTexture(c, aniso, true);
}

/** Dedicated Class-B Hospital Steam Autoclave Digital LCD Readout */
function createAutoclaveLcdTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 144);
  ctx.fillStyle = '#06151c';
  ctx.fillRect(0, 0, 256, 144);
  ctx.strokeStyle = '#1b5064';
  ctx.lineWidth = 4;
  ctx.strokeRect(5, 5, 246, 134);

  ctx.fillStyle = '#0d2b36';
  ctx.fillRect(10, 10, 236, 26);
  ctx.fillStyle = '#7dd3fc';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('CLASS-B STERILIZER · READY', 128, 28);

  ctx.fillStyle = '#34d399';
  ctx.font = 'bold 38px monospace';
  ctx.fillText('134.0°C', 128, 78);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('2.1 BAR · SPORE PASS', 128, 114);

  return finishTexture(c, aniso, true);
}

/** Modern Tattoo Studio Reception POS Booking & Checkout Touchscreen UI */
function drawPosScreen(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.fillStyle = '#0c111b';
  ctx.fillRect(0, 0, 512, 320);

  // Header bar
  ctx.fillStyle = '#172033';
  ctx.fillRect(0, 0, 512, 46);
  ctx.fillStyle = '#f5cb6e';
  ctx.font = 'bold 18px "Outfit", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`${label} STUDIO POS`, 18, 29);
  ctx.fillStyle = '#38bdf8';
  ctx.textAlign = 'right';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('4 STATIONS ACTIVE', 494, 29);

  // Left column: artist schedule slots
  const slots = [
    ['STN 1 · MARCO', 'CUSTOM SLEEVE', '#ff4d94'],
    ['STN 2 · JADE', 'IREZUMI KOI', '#38bdf8'],
    ['STN 3 · RICO', 'WALK-IN OPEN', '#34d399'],
    ['STN 4 · ELENA', 'FINE LINE ROSE', '#f59e0b'],
  ];
  slots.forEach(([artist, job, col], i) => {
    const y = 62 + i * 58;
    ctx.fillStyle = '#131b2b';
    ctx.fillRect(16, y, 282, 48);
    ctx.fillStyle = col;
    ctx.fillRect(16, y, 6, 48);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(artist, 32, y + 20);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '13px monospace';
    ctx.fillText(job, 32, y + 39);
  });

  // Right column: checkout total card
  ctx.fillStyle = '#131b2b';
  ctx.fillRect(312, 62, 184, 224);
  ctx.strokeStyle = '#24324c';
  ctx.lineWidth = 2;
  ctx.strokeRect(312, 62, 184, 224);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('CHECKOUT', 404, 92);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px monospace';
  ctx.fillText('$240.00', 404, 140);
  ctx.fillStyle = '#34d399';
  ctx.fillRect(330, 174, 148, 42);
  ctx.fillStyle = '#062018';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('TAP TO PAY', 404, 200);
  ctx.fillStyle = '#64748b';
  ctx.font = '12px monospace';
  ctx.fillText('DEPOSIT + AFTERCARE', 404, 248);
}

function createPosScreenTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(512, 320);
  drawPosScreen(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Crisp enamel "$100 GET WHAT YOU GET" brass vending plaque */
function createGwygPlaqueTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 160);
  ctx.fillStyle = '#141216';
  ctx.fillRect(0, 0, 256, 160);
  ctx.strokeStyle = '#e8b954';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 144);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5cb6e';
  ctx.font = '900 40px "Outfit", Impact, sans-serif';
  ctx.fillText('$100', 128, 58);
  ctx.fillStyle = '#fff3d6';
  ctx.font = '800 22px "Outfit", sans-serif';
  ctx.fillText('GET WHAT YOU GET', 128, 98);
  ctx.fillStyle = '#ff4d94';
  ctx.font = '700 16px monospace';
  ctx.fillText('SPIN FOR MYSTERY FLASH', 128, 130);
  return finishTexture(c, aniso, true);
}

/** Hospital-grade polished clinical terrazzo epoxy floor with multi-scale mineral chips & clean welded seams */
function createSterileFloorTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  const rand = seededRand(612);
  ctx.fillStyle = '#c8d3dc';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle troweled epoxy tonal clouds for organic architectural variation
  for (let i = 0; i < 28; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 36 + rand() * 72;
    const rg = ctx.createRadialGradient(x, y, 4, x, y, r);
    rg.addColorStop(0, rand() > 0.5 ? 'rgba(240,247,252,0.22)' : 'rgba(148,166,180,0.16)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Angular marble & basalt terrazzo aggregate chips (larger hero flecks + fine quartz dust)
  const heroChips = ['#f1f6fa', '#8496a6', '#5c6e7e', '#aebfca', '#3d4c59', '#ffffff'];
  for (let i = 0; i < 1100; i++) {
    ctx.fillStyle = heroChips[Math.floor(rand() * heroChips.length)];
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 2.5 + rand() * 5.8;
    const h = 2.0 + rand() * 4.4;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI);
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, -h * 0.35);
    ctx.lineTo(w * 0.45, -h * 0.45);
    ctx.lineTo(w * 0.5, h * 0.4);
    ctx.lineTo(-w * 0.35, h * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  const microFlecks = ['#eef4f8', '#7d92a3', '#a6b9c7', '#4e606e', '#ffffff'];
  for (let i = 0; i < 4800; i++) {
    ctx.fillStyle = microFlecks[Math.floor(rand() * microFlecks.length)];
    const x = rand() * 512;
    const y = rand() * 512;
    const s = 1 + rand() * 2.2;
    ctx.fillRect(x, y, s, s);
  }

  // Crisp heat-welded clinical terrazzo expansion seams
  ctx.strokeStyle = 'rgba(72, 88, 102, 0.34)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  return finishTexture(c, aniso, true, 3, 2);
}

/** Galvanized spiral lock-seam HVAC ducting (zinc spangle crystal texture + helical seam ribs) */
function createSpiralDuctTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  const rand = seededRand(901);

  ctx.fillStyle = '#9aa4b2';
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 512, 512);

  // Subtle galvanized crystalline zinc spangle facets
  for (let i = 0; i < 1600; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 4 + rand() * 14;
    const v = Math.floor(136 + rand() * 44);
    ctx.fillStyle = `rgba(${v},${v + 4},${v + 10},0.28)`;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.6);
    ctx.lineTo(x + r * 0.7, y);
    ctx.lineTo(x, y + r * 0.6);
    ctx.lineTo(x - r * 0.6, y);
    ctx.closePath();
    ctx.fill();
  }

  // Helical crimped spiral lock-seams running cleanly along the duct circumference
  for (let offset = -512; offset < 1024; offset += 64) {
    // Dark recessed shadow fold + bright crimped steel highlight ridge
    ctx.strokeStyle = 'rgba(42, 48, 58, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, offset);
    ctx.lineTo(512, offset + 128);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(232, 240, 248, 0.42)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, offset + 4);
    ctx.lineTo(512, offset + 132);
    ctx.stroke();

    bctx.strokeStyle = '#383838';
    bctx.lineWidth = 4;
    bctx.beginPath();
    bctx.moveTo(0, offset);
    bctx.lineTo(512, offset + 128);
    bctx.stroke();

    bctx.strokeStyle = '#e0e0e0';
    bctx.lineWidth = 3;
    bctx.beginPath();
    bctx.moveTo(0, offset + 4);
    bctx.lineTo(512, offset + 132);
    bctx.stroke();
  }

  return [finishTexture(c, aniso, true, 1, 6), finishTexture(b, aniso, false, 1, 6)];
}

/** Quilted diamond-embossed absorbent paper towel roll with crisp perforation seam */
function createPaperTowelTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);

  ctx.fillStyle = '#f2ede3';
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = '#888888';
  bctx.fillRect(0, 0, 256, 256);

  // Fine quilted diamond embossing pattern with crisp light/shadow crease
  const step = 16;
  ctx.strokeStyle = 'rgba(162, 154, 140, 0.5)';
  ctx.lineWidth = 1.4;
  bctx.strokeStyle = '#3c3c3c';
  bctx.lineWidth = 2.4;
  for (let i = -256; i < 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.moveTo(i + 256, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(i, 0);
    bctx.lineTo(i + 256, 256);
    bctx.moveTo(i + 256, 0);
    bctx.lineTo(i, 256);
    bctx.stroke();
  }

  // Embossed micro-dots inside quilt diamonds
  ctx.fillStyle = 'rgba(168, 160, 148, 0.42)';
  bctx.fillStyle = '#d4d4d4';
  for (let y = 8; y < 256; y += step) {
    for (let x = 8; x < 256; x += step) {
      ctx.beginPath();
      ctx.arc(x, y, 2.3, 0, Math.PI * 2);
      ctx.fill();
      bctx.beginPath();
      bctx.arc(x, y, 2.6, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  // Crisp vertical sheet-tear perforation edge + subtle paper overlap shadow
  ctx.fillStyle = 'rgba(130, 122, 110, 0.14)';
  ctx.fillRect(128, 0, 6, 256);
  ctx.strokeStyle = 'rgba(126, 118, 106, 0.65)';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.stroke();
  ctx.setLineDash([]);

  return [finishTexture(c, aniso, true, 2, 2), finishTexture(b, aniso, false, 2, 2)];
}

/** Concentric spiral paper-layer top cap for upright paper towel roll */
function createPaperTowelTopTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#efeae0';
  ctx.fillRect(0, 0, 256, 256);
  for (let r = 46; r <= 124; r += 5) {
    ctx.strokeStyle = r % 10 === 0 ? 'rgba(155, 146, 132, 0.48)' : 'rgba(182, 174, 160, 0.34)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(128, 128, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Brown kraft cardboard inner core ring
  ctx.fillStyle = '#6f5239';
  ctx.beginPath();
  ctx.arc(128, 128, 44, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#261c14';
  ctx.beginPath();
  ctx.arc(128, 128, 36, 0, Math.PI * 2);
  ctx.fill();
  return finishTexture(c, aniso, true);
}

/** Clinical Class-B Autoclave analog PSI/BAR pressure dial gauge face */
function createAutoclaveGaugeTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#f6f8fa';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle inner metallic dial bezel shadow
  const rg = ctx.createRadialGradient(128, 128, 82, 128, 128, 126);
  rg.addColorStop(0, 'rgba(255,255,255,0)');
  rg.addColorStop(0.84, 'rgba(120,136,154,0.16)');
  rg.addColorStop(1, 'rgba(40,52,68,0.45)');
  ctx.fillStyle = rg;
  ctx.fillRect(0, 0, 256, 256);

  // Safe sterilization green arc (1.8–2.4 bar) & over-pressure crimson arc
  ctx.lineWidth = 14;
  ctx.strokeStyle = '#16a34a';
  ctx.beginPath();
  ctx.arc(128, 128, 92, -Math.PI * 0.35, Math.PI * 0.05);
  ctx.stroke();
  ctx.strokeStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(128, 128, 92, Math.PI * 0.05, Math.PI * 0.25);
  ctx.stroke();

  // Graduated pressure ticks
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI * 0.75 + (i / 24) * Math.PI * 1.5;
    const major = i % 4 === 0;
    const r0 = major ? 76 : 85;
    const r1 = 102;
    ctx.strokeStyle = major ? '#111827' : '#64748b';
    ctx.lineWidth = major ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * r0, 128 + Math.sin(a) * r0);
    ctx.lineTo(128 + Math.cos(a) * r1, 128 + Math.sin(a) * r1);
    ctx.stroke();
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BAR / PSI', 128, 184);
  ctx.font = 'bold 16px monospace';
  ctx.fillStyle = '#475569';
  ctx.fillText('2.1 BAR', 128, 208);

  // Crisp crimson pressure needle resting in the green sterile zone
  const needleAng = -Math.PI * 0.16;
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128 - Math.cos(needleAng) * 22, 128 - Math.sin(needleAng) * 22);
  ctx.lineTo(128 + Math.cos(needleAng) * 84, 128 + Math.sin(needleAng) * 84);
  ctx.stroke();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(128, 128, 14, 0, Math.PI * 2);
  ctx.fill();

  return finishTexture(c, aniso, true);
}

/** Recessed brushed surgical stainless sink basin with realistic 3D depth shading & strainer basket */
function createSinkBasinTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 384);
  const rand = seededRand(841);

  // Deep brushed stainless interior gradient (brighter left/front wall catching light, deep rear shadow)
  const bg = ctx.createLinearGradient(0, 0, 0, 384);
  bg.addColorStop(0, '#363d46');
  bg.addColorStop(0.22, '#626c78');
  bg.addColorStop(0.55, '#7e8996');
  bg.addColorStop(0.84, '#545e69');
  bg.addColorStop(1, '#313740');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 384);

  // Inner beveled side-wall creases creating unmistakable recessed sink basin depth
  const leftWall = ctx.createLinearGradient(0, 0, 74, 0);
  leftWall.addColorStop(0, 'rgba(18,22,28,0.72)');
  leftWall.addColorStop(1, 'rgba(18,22,28,0)');
  ctx.fillStyle = leftWall;
  ctx.fillRect(0, 0, 74, 384);
  const rightWall = ctx.createLinearGradient(512, 0, 438, 0);
  rightWall.addColorStop(0, 'rgba(215,226,238,0.34)');
  rightWall.addColorStop(1, 'rgba(215,226,238,0)');
  ctx.fillStyle = rightWall;
  ctx.fillRect(438, 0, 74, 384);

  // Diagonal basin fold crease lines radiating from center drain to corners
  ctx.strokeStyle = 'rgba(25,30,38,0.36)';
  ctx.lineWidth = 3;
  for (const [x, y] of [[0, 0], [512, 0], [0, 384], [512, 384]]) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(256, 192);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(235,244,252,0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 34, 428, 316);

  // Fine horizontal brushed stainless grain
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(12,16,22,0.05)';
    ctx.fillRect(0, rand() * 384, 512, 1.5);
  }

  // Stainless perforated drain basket centered in basin
  ctx.fillStyle = '#c8d2dc';
  ctx.beginPath();
  ctx.arc(256, 192, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#252b33';
  ctx.beginPath();
  ctx.arc(256, 192, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a4b0bc';
  ctx.beginPath();
  ctx.arc(256, 192, 8, 0, Math.PI * 2);
  ctx.fill();
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2;
    ctx.strokeStyle = '#aeb9c4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(256 + Math.cos(a) * 8, 192 + Math.sin(a) * 8);
    ctx.lineTo(256 + Math.cos(a) * 24, 192 + Math.sin(a) * 24);
    ctx.stroke();
  }

  return finishTexture(c, aniso, true);
}

/** Clinical brushed-stainless triple glove rack faceplate with S / M / L headers */
function createGloveRackTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 256);
  ctx.fillStyle = '#d4dce4';
  ctx.fillRect(0, 0, 512, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#e3eaf0');
  g.addColorStop(0.5, '#cbd4de');
  g.addColorStop(1, '#bcc6d1');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  // Dark clinical header strip
  ctx.fillStyle = '#182433';
  ctx.fillRect(10, 8, 492, 32);
  ctx.fillStyle = '#e2f1ff';
  ctx.font = 'bold 17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('POWDER-FREE NITRILE EXAM GLOVES · S / M / L', 256, 30);

  // Size badges above the 3 glove box slots
  const labels = ['SMALL', 'MEDIUM', 'LARGE'];
  labels.forEach((lbl, i) => {
    const cx = 104 + i * 152;
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(cx - 42, 46, 84, 20);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 13px sans-serif';
    ctx.fillText(lbl, cx, 60);
  });

  // Clean brushed stainless border trim
  ctx.strokeStyle = '#8b96a3';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 504, 248);

  return finishTexture(c, aniso, true);
}

/** Vintage record sleeve cardboard spine texture for Lounge Vinyl Console */
function createVinylSpineTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const rand = seededRand(877);
  ctx.fillStyle = '#d9ccb6';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle aged paper fiber noise
  for (let i = 0; i < 1800; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,250,240,0.08)' : 'rgba(50,36,24,0.08)';
    ctx.fillRect(rand() * 256, rand() * 256, 3, 2);
  }
  // Vintage LP spine accent bands & typography marks
  ctx.fillStyle = 'rgba(24, 20, 18, 0.35)';
  ctx.fillRect(0, 26, 256, 14);
  ctx.fillRect(0, 212, 256, 10);
  ctx.fillStyle = 'rgba(24, 20, 18, 0.55)';
  for (let y = 64; y < 188; y += 16) {
    ctx.fillRect(42, y, 172, 6);
  }
  return finishTexture(c, aniso, true);
}

/** Wraparound studio tattoo pigment bottle label with typography & sterile lot barcode */
function createInkLabelTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 128);
  ctx.fillStyle = '#f4efe2';
  ctx.fillRect(0, 0, 256, 128);

  // Deep charcoal header + antique gold pinstripe
  ctx.fillStyle = '#15171d';
  ctx.fillRect(0, 0, 256, 36);
  ctx.fillStyle = '#d4a348';
  ctx.fillRect(0, 36, 256, 6);
  ctx.fillRect(0, 118, 256, 10);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f6eedc';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('BLACK PALM INK', 128, 24);

  ctx.fillStyle = '#1a1c22';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('STUDIO PIGMENT', 128, 66);
  ctx.fillStyle = '#525866';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('STERILE · VEGAN · 1 OZ', 128, 86);

  // Tiny authentic barcode strip
  ctx.fillStyle = '#18181b';
  for (let bx = 74; bx < 182; bx += 4) {
    const bw = (bx * 7) % 3 === 0 ? 2.5 : 1.2;
    ctx.fillRect(bx, 94, bw, 16);
  }
  return finishTexture(c, aniso, true);
}

/** Plush woven velvet & kilim-accent designer throw pillow textures (teal & mustard gold) + twill bump */
function createVelvetPillowTextures(
  aniso: number,
): [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture] {
  const buildFace = (baseHex: string, deepHex: string, bandHex: string, seed: number) => {
    const [c, ctx] = makeCanvas(256, 256);
    const rand = seededRand(seed);
    const rg = ctx.createRadialGradient(128, 128, 20, 128, 128, 175);
    rg.addColorStop(0, baseHex);
    rg.addColorStop(1, deepHex);
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, 256, 256);

    // Fine woven velvet slub fibers
    for (let y = 0; y < 256; y += 2) {
      const a = 0.04 + rand() * 0.07;
      ctx.fillStyle = rand() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
      ctx.fillRect(0, y, 256, 1);
    }
    for (let x = 0; x < 256; x += 3) {
      ctx.fillStyle = `rgba(0,0,0,${0.03 + rand() * 0.05})`;
      ctx.fillRect(x, 0, 1, 256);
    }

    // Woven boutique horizontal kilim stripe + cream stitched piping borders
    ctx.fillStyle = bandHex;
    ctx.fillRect(0, 106, 256, 44);
    ctx.fillStyle = 'rgba(232, 222, 202, 0.85)';
    ctx.fillRect(0, 100, 256, 5);
    ctx.fillRect(0, 151, 256, 5);

    // Subtle woven geometric diamond motif along center kilim band
    ctx.strokeStyle = 'rgba(236, 204, 134, 0.65)';
    ctx.lineWidth = 2;
    for (let dx = 16; dx < 256; dx += 32) {
      ctx.beginPath();
      ctx.moveTo(dx, 114);
      ctx.lineTo(dx + 12, 128);
      ctx.lineTo(dx, 142);
      ctx.lineTo(dx - 12, 128);
      ctx.closePath();
      ctx.stroke();
    }

    // Subtle corner-pinch velvet shadow vignette
    const vig = ctx.createRadialGradient(128, 128, 65, 128, 128, 175);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.32)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 256, 256);

    return finishTexture(c, aniso, true);
  };

  const tealMap = buildFace('#1b7a89', '#0e4852', '#261814', 911);
  const goldMap = buildFace('#d19736', '#8d5e18', '#52181c', 912);

  const [b, bctx] = makeCanvas(256, 256);
  const rand = seededRand(913);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    for (let x = 0; x < 256; x += 2) {
      const v = Math.floor(110 + rand() * 38);
      bctx.fillStyle = `rgb(${v},${v},${v})`;
      bctx.fillRect(x, y, 2, 2);
    }
  }
  const bump = finishTexture(b, aniso, false, 2, 2);
  return [tealMap, goldMap, bump];
}

/** Glossy deep-emerald tropical Monstera botanical leaf texture + raised lateral vein bump map */
function createMonsteraLeafTextures(aniso: number): [THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);

  const lg = ctx.createLinearGradient(0, 256, 0, 0);
  lg.addColorStop(0, '#184222');
  lg.addColorStop(0.45, '#256634');
  lg.addColorStop(0.85, '#337a3d');
  lg.addColorStop(1, '#265c2c');
  ctx.fillStyle = lg;
  ctx.fillRect(0, 0, 256, 256);

  bctx.fillStyle = '#7a7a7a';
  bctx.fillRect(0, 0, 256, 256);

  // Central botanical midrib vein
  ctx.strokeStyle = '#5da155';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 256);
  ctx.lineTo(128, 14);
  ctx.stroke();

  bctx.strokeStyle = '#d4d4d4';
  bctx.lineWidth = 7;
  bctx.beginPath();
  bctx.moveTo(128, 256);
  bctx.lineTo(128, 14);
  bctx.stroke();

  // Curved lateral botanical leaf veins
  for (let i = 0; i < 8; i++) {
    const sy = 228 - i * 26;
    const ey = Math.max(12, sy - 42);
    for (const side of [-1, 1]) {
      ctx.strokeStyle = 'rgba(104, 172, 92, 0.58)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(128, sy);
      ctx.quadraticCurveTo(128 + side * 56, sy - 10, 128 + side * 116, ey);
      ctx.stroke();

      bctx.strokeStyle = '#bdbdbd';
      bctx.lineWidth = 3;
      bctx.beginPath();
      bctx.moveTo(128, sy);
      bctx.quadraticCurveTo(128 + side * 56, sy - 10, 128 + side * 116, ey);
      bctx.stroke();
    }
  }

  return [finishTexture(c, aniso, true), finishTexture(b, aniso, false)];
}

/** Realistic medical autoclave self-seal sterilization pouches with peel chevron & steam-indicator strip */
function createSterilePouchTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  // Translucent tinted medical blue film base
  const bg = ctx.createLinearGradient(0, 0, 256, 256);
  bg.addColorStop(0, '#5ec2e8');
  bg.addColorStop(0.5, '#3aa4d1');
  bg.addColorStop(1, '#2b8bb8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 256);

  // White sterile medical paper backing strip along top & side weld borders
  ctx.fillStyle = '#eef4f8';
  ctx.fillRect(0, 0, 256, 46);
  ctx.fillRect(0, 0, 18, 256);
  ctx.fillRect(238, 0, 18, 256);
  ctx.fillRect(0, 236, 256, 20);

  // Heat-seal waffle ribs along border
  ctx.strokeStyle = 'rgba(90, 148, 178, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 48, 216, 184);

  // Steam autoclave color-change indicator bar (turned brown/amber = STERILIZED)
  ctx.fillStyle = '#b45309';
  ctx.fillRect(28, 14, 42, 16);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('STEAM OK · 134°C', 78, 26);

  // Faint chrome stainless tattoo tube silhouette visible inside sealed film
  ctx.fillStyle = 'rgba(216, 232, 242, 0.42)';
  ctx.fillRect(114, 72, 28, 134);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.fillRect(108, 92, 40, 38);

  return finishTexture(c, aniso, true);
}

/** Medical 1-Gallon Steam-Distilled Water jug label */
function createDistilledJugLabelTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 160);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(0, 0, 256, 42);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 42, 256, 8);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('DISTILLED H₂O', 128, 28);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 17px monospace';
  ctx.fillText('AUTOCLAVE GRADE', 128, 82);
  ctx.fillStyle = '#475569';
  ctx.font = '13px monospace';
  ctx.fillText('STEAM PURIFIED · 1 GAL', 128, 108);
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(36, 126, 184, 16);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('0 PPM MINERAL FREE', 128, 138);
  return finishTexture(c, aniso, true);
}

/** Clinical medical supply box graphics for upper glass cabinet stock (Nitrile Exam Gloves / Sterile Gauze) */
function createMedSupplyBoxTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 160);
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 0, 256, 160);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 48);
  ctx.fillStyle = '#0ea5e9';
  ctx.fillRect(0, 48, 256, 10);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('BLACK NITRILE', 18, 31);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('EXAM GLOVES · 100 CT', 18, 88);
  ctx.fillStyle = '#475569';
  ctx.font = '13px monospace';
  ctx.fillText('POWDER-FREE · MEDICAL', 18, 112);

  // Dispensing oval silhouette graphic on box face
  ctx.fillStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.ellipse(208, 114, 28, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 2;
  ctx.stroke();

  return finishTexture(c, aniso, true);
}

/** Enameled ANSI Z308.1 OSHA First Aid Wall Cabinet door face */
function createOshaFirstAidTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 320);
  ctx.fillStyle = '#f3f6f8';
  ctx.fillRect(0, 0, 256, 320);

  // Subtle recessed door bevel outline
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 240, 304);

  // Green OSHA header & medical cross
  ctx.fillStyle = '#15803d';
  ctx.fillRect(24, 24, 208, 42);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('FIRST AID', 128, 53);

  ctx.fillStyle = '#15803d';
  ctx.fillRect(102, 92, 52, 128);
  ctx.fillRect(64, 130, 128, 52);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px monospace';
  ctx.fillText('OSHA · ANSI Z308.1', 128, 256);
  ctx.fillStyle = '#475569';
  ctx.font = '12px monospace';
  ctx.fillText('BLOODBORNE PATHOGEN KIT', 128, 280);

  return finishTexture(c, aniso, true);
}

/** OSHA Emergency Eyewash Wall Cradle Backplate Sign */
function createEyewashSignTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 192);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 236, 172);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('EMERGENCY EYEWASH', 128, 44);
  ctx.font = 'bold 12px monospace';
  ctx.fillStyle = '#dcfce7';
  ctx.fillText('STERILE SALINE · FLUSH 15 MIN', 128, 66);

  return finishTexture(c, aniso, true);
}

/** Woven wool Persian rug yarn-knot micro-bump map */
function createRugBumpTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  const rand = seededRand(615);
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    for (let x = 0; x < 256; x += 2) {
      const v = Math.floor(96 + rand() * 68);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 2, 1.6);
    }
  }
  return finishTexture(c, aniso, false, 6, 8);
}

/** Backlit LED tracing stencil pad showing blue-purple carbon thermal tattoo transfer art */
function createStencilPadTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 384);
  ctx.fillStyle = '#e7f5ff';
  ctx.fillRect(0, 0, 512, 384);

  // Thermal purple carbon paper stencil linework (skull + roses)
  ctx.strokeStyle = '#4c1d95';
  ctx.lineWidth = 5;
  ctx.translate(256, 192);

  // Skull dome
  ctx.beginPath();
  ctx.arc(0, -25, 76, Math.PI, 0);
  ctx.lineTo(54, 48);
  ctx.lineTo(36, 86);
  ctx.lineTo(-36, 86);
  ctx.lineTo(-54, 48);
  ctx.closePath();
  ctx.stroke();

  // Eye sockets
  ctx.fillStyle = 'rgba(76,29,149,0.25)';
  for (const ex of [-28, 28]) {
    ctx.beginPath();
    ctx.ellipse(ex, -8, 20, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // Nose & teeth
  ctx.beginPath();
  ctx.moveTo(0, 14);
  ctx.lineTo(-10, 36);
  ctx.lineTo(10, 36);
  ctx.closePath();
  ctx.stroke();
  for (let t = -24; t <= 24; t += 12) {
    ctx.beginPath();
    ctx.moveTo(t, 56);
    ctx.lineTo(t, 86);
    ctx.stroke();
  }
  // Flanking stencil roses
  for (const rx of [-110, 110]) {
    ctx.beginPath();
    ctx.arc(rx, 45, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rx, 45, 22, 0, Math.PI * 2);
    ctx.stroke();
  }

  return finishTexture(c, aniso, true);
}

/**
 * Generates 4 distinct, high-resolution, richly illustrated Tattoo Flash Art Sheets
 * (American Traditional, Japanese Irezumi, Black & Grey Chicano, Tropical Vice Neo-Trad).
 */
function createFlashSheetTextures(aniso: number): THREE.CanvasTexture[] {
  const sheets: THREE.CanvasTexture[] = [];

  const drawRose = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    fill: string,
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    // Leaves
    ctx.fillStyle = '#1b6b43';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 4;
    for (const ang of [-2.4, -0.7, 0.8, 2.3]) {
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(r * 0.95, 0, r * 0.55, r * 0.25, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    // Outer petals
    ctx.fillStyle = fill;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.42, Math.sin(a) * r * 0.42, r * 0.46, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Inner swirl
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  };

  const drawSkull = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#f2ead7';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -r * 0.16, r * 0.72, Math.PI, 0);
    ctx.lineTo(r * 0.48, r * 0.42);
    ctx.lineTo(r * 0.36, r * 0.78);
    ctx.lineTo(-r * 0.36, r * 0.78);
    ctx.lineTo(-r * 0.48, r * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#121216';
    ctx.beginPath();
    ctx.ellipse(-r * 0.26, -r * 0.05, r * 0.19, r * 0.16, 0, 0, Math.PI * 2);
    ctx.ellipse(r * 0.26, -r * 0.05, r * 0.19, r * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(0, r * 0.14);
    ctx.lineTo(-r * 0.1, r * 0.36);
    ctx.lineTo(r * 0.1, r * 0.36);
    ctx.closePath();
    ctx.fill();

    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * r * 0.13, r * 0.48);
      ctx.lineTo(i * r * 0.13, r * 0.78);
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawDagger = (ctx: CanvasRenderingContext2D, cx: number, cy: number, len: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.42);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.fillStyle = '#d1d9e0';
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.55);
    ctx.lineTo(len * 0.11, len * 0.15);
    ctx.lineTo(-len * 0.11, len * 0.15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#e5a93c';
    ctx.fillRect(-len * 0.22, len * 0.13, len * 0.44, len * 0.08);
    ctx.strokeRect(-len * 0.22, len * 0.13, len * 0.44, len * 0.08);
    ctx.fillStyle = '#a31c24';
    ctx.fillRect(-len * 0.06, len * 0.21, len * 0.12, len * 0.28);
    ctx.strokeRect(-len * 0.06, len * 0.21, len * 0.12, len * 0.28);
    ctx.restore();
  };

  const drawHeartBanner = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    text: string,
  ) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#cf2334';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, r * 0.75);
    ctx.bezierCurveTo(-r * 1.15, r * 0.1, -r * 0.95, -r * 0.85, 0, -r * 0.3);
    ctx.bezierCurveTo(r * 0.95, -r * 0.85, r * 1.15, r * 0.1, 0, r * 0.75);
    ctx.fill();
    ctx.stroke();

    // Ribbon banner
    ctx.fillStyle = '#f5d276';
    ctx.fillRect(-r * 0.95, -r * 0.12, r * 1.9, r * 0.34);
    ctx.strokeRect(-r * 0.95, -r * 0.12, r * 1.9, r * 0.34);
    ctx.fillStyle = '#111111';
    ctx.font = `bold ${Math.round(r * 0.26)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.fillText(text, 0, r * 0.13);
    ctx.restore();
  };

  const drawKoi = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    // Blue wave halo
    ctx.fillStyle = '#256c8e';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.95, 0, Math.PI * 2);
    ctx.fill();

    // Curved orange-gold koi body
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.fillStyle = '#ea5826';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.34, r * 0.76, 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // White spots
    ctx.fillStyle = '#f8f4e8';
    ctx.beginPath();
    ctx.arc(-r * 0.08, -r * 0.22, r * 0.18, 0, Math.PI * 2);
    ctx.arc(r * 0.12, r * 0.2, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
    // Tail fin
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(r * 0.2, r * 0.55);
    ctx.lineTo(r * 0.6, r * 0.9);
    ctx.lineTo(-r * 0.05, r * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  const drawSunPalm = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    const g = ctx.createLinearGradient(0, -r, 0, r);
    g.addColorStop(0, '#ff3385');
    g.addColorStop(0.55, '#ffb703');
    g.addColorStop(1, '#00c6d7');
    ctx.fillStyle = g;
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Palm trunk & fronds silhouette
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-r * 0.1, r * 0.75);
    ctx.quadraticCurveTo(r * 0.18, r * 0.15, r * 0.05, -r * 0.25);
    ctx.stroke();
    ctx.lineWidth = 5;
    for (const ang of [-2.5, -1.9, -1.1, -0.35, 0.2]) {
      ctx.beginPath();
      ctx.moveTo(r * 0.05, -r * 0.25);
      ctx.quadraticCurveTo(
        r * 0.05 + Math.cos(ang) * r * 0.4,
        -r * 0.25 + Math.sin(ang) * r * 0.35 - 10,
        r * 0.05 + Math.cos(ang) * r * 0.65,
        -r * 0.25 + Math.sin(ang) * r * 0.55 + 10,
      );
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawPanther = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    // Fiery gold starburst aura behind screaming panther head
    ctx.fillStyle = '#e59f2a';
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rr = i % 2 === 0 ? r * 1.05 : r * 0.68;
      if (i === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
    // Obsidian panther head & ears
    ctx.fillStyle = '#121318';
    ctx.strokeStyle = '#07080a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.66, 0, Math.PI * 2);
    ctx.fill();
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(sx * r * 0.25, -r * 0.52);
      ctx.lineTo(sx * r * 0.62, -r * 0.78);
      ctx.lineTo(sx * r * 0.58, -r * 0.25);
      ctx.closePath();
      ctx.fill();
    }
    // Fierce emerald-yellow eyes
    ctx.fillStyle = '#facc15';
    for (const sx of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(sx * r * 0.24, -r * 0.14, r * 0.14, r * 0.08, sx * -0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    // Roaring crimson jaws + white fangs
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.28, r * 0.34, r * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    for (const fx of [-0.2, 0.2]) {
      ctx.beginPath();
      ctx.moveTo(fx * r - r * 0.06, r * 0.1);
      ctx.lineTo(fx * r, r * 0.32);
      ctx.lineTo(fx * r + r * 0.06, r * 0.1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  const drawSerpent = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.bezierCurveTo(r * 0.85, -r * 0.45, -r * 0.85, r * 0.05, r * 0.65, r * 0.55);
    ctx.bezierCurveTo(r * 0.9, r * 0.75, -r * 0.2, r * 0.95, -r * 0.45, r * 0.82);
    ctx.stroke();

    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 14;
    ctx.stroke();

    ctx.strokeStyle = '#eab308';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 10]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Crimson forked tongue & head
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.85, r * 0.2, r * 0.14, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-r * 0.14, -r * 0.92);
    ctx.lineTo(-r * 0.34, -r * 1.05);
    ctx.stroke();
    ctx.restore();
  };

  const drawCompassStar = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.72, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.2, -r * 0.2);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.lineTo(-r * 0.2, -r * 0.2);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };

  const drawSacredEye = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.translate(cx, cy);
    // Golden pyramid rays
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = '#111111';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.9);
    ctx.lineTo(r * 0.92, r * 0.75);
    ctx.lineTo(-r * 0.92, r * 0.75);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Eye sclera & electric cyan iris
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, r * 0.14);
    ctx.quadraticCurveTo(0, -r * 0.34, r * 0.56, r * 0.14);
    ctx.quadraticCurveTo(0, r * 0.56, -r * 0.56, r * 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0891b2';
    ctx.beginPath();
    ctx.arc(0, r * 0.12, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#09090b';
    ctx.beginPath();
    ctx.arc(0, r * 0.12, r * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const palettes = [
    { bg: '#efe4cc', border: '#1a1715', text: '#1a1715', title: 'AMERICAN TRADITIONAL' },
    { bg: '#e8dfc9', border: '#7f1d1d', text: '#7f1d1d', title: 'IREZUMI & KOI FLASH' },
    { bg: '#161922', border: '#d4a64a', text: '#f3d284', title: 'NOCTURNE BLACKWORK' },
    { bg: '#f2e8dc', border: '#9d174d', text: '#9d174d', title: 'LEONIDA TROPICAL FLASH' },
    { bg: '#eadec7', border: '#14532d', text: '#14532d', title: 'SERPENT & DAGGER SERIES' },
    { bg: '#221319', border: '#f43f5e', text: '#fda4af', title: 'MIDNIGHT PANTHER SHEET' },
    { bg: '#e6e2d8', border: '#1e3a5f', text: '#1e3a5f', title: 'MARITIME & COMPASS INK' },
    { bg: '#efe6d5', border: '#92400e', text: '#78350f', title: 'ESOTERIC & SACRED ART' },
    { bg: '#1b1d24', border: '#d8a64b', text: '#f3d284', title: 'ROYAL CROWN & DAGGER' },
    { bg: '#efe4cf', border: '#1c4452', text: '#1c4452', title: 'CLIPPER SHIP CLASSIC' },
    { bg: '#20181b', border: '#b83244', text: '#f5d495', title: 'EMERALD DRAGON IREZUMI' },
    { bg: '#efe7d6', border: '#5c3c1e', text: '#3b2412', title: 'DEATH MOTH & COMPASS' },
  ];

  palettes.forEach((pal, idx) => {
    const [c, ctx] = makeCanvas(512, 640);
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, 512, 640);

    const vg = ctx.createRadialGradient(256, 320, 80, 256, 320, 390);
    vg.addColorStop(0, 'rgba(255,252,240,0.0)');
    vg.addColorStop(1, 'rgba(60,42,26,0.24)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, 512, 640);

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 8;
    ctx.strokeRect(18, 18, 476, 604);
    ctx.lineWidth = 2;
    ctx.strokeRect(30, 30, 452, 580);

    ctx.fillStyle = pal.text;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(pal.title, 256, 64);

    const mod = idx % 8;
    if (mod === 0) {
      drawSkull(ctx, 145, 185, 76);
      drawDagger(ctx, 370, 185, 165);
      drawRose(ctx, 370, 200, 46, '#c81e30');
      drawHeartBanner(ctx, 256, 365, 82, 'TRUE LOVE');
      drawRose(ctx, 132, 515, 58, '#d97706');
      drawSkull(ctx, 372, 512, 64);
    } else if (mod === 1) {
      drawKoi(ctx, 162, 200, 88);
      drawRose(ctx, 368, 195, 62, '#dc2626');
      drawKoi(ctx, 345, 395, 92);
      drawRose(ctx, 145, 420, 62, '#e11d48');
      drawDagger(ctx, 240, 525, 140);
    } else if (mod === 2) {
      drawSacredEye(ctx, 256, 210, 96);
      drawSkull(ctx, 140, 425, 64);
      drawSkull(ctx, 372, 425, 64);
      drawRose(ctx, 256, 515, 62, '#e11d48');
    } else if (mod === 3) {
      drawSunPalm(ctx, 155, 195, 82);
      drawHeartBanner(ctx, 365, 195, 72, 'STAY GOLD');
      drawRose(ctx, 256, 365, 74, '#ec4899');
      drawSunPalm(ctx, 365, 515, 68);
      drawDagger(ctx, 152, 510, 155);
    } else if (mod === 4) {
      drawSerpent(ctx, 256, 255, 125);
      drawDagger(ctx, 256, 265, 225);
      drawRose(ctx, 135, 505, 64, '#be123c');
      drawRose(ctx, 378, 505, 64, '#d97706');
    } else if (mod === 5) {
      drawPanther(ctx, 256, 235, 118);
      drawDagger(ctx, 136, 470, 150);
      drawHeartBanner(ctx, 348, 475, 76, 'NO FEAR');
    } else if (mod === 6) {
      drawCompassStar(ctx, 256, 225, 108);
      drawSunPalm(ctx, 145, 465, 76);
      drawHeartBanner(ctx, 360, 465, 74, 'ANCHOR');
    } else {
      drawSacredEye(ctx, 256, 220, 108);
      drawSerpent(ctx, 150, 465, 82);
      drawCompassStar(ctx, 368, 465, 76);
    }

    sheets.push(finishTexture(c, aniso, true));
  });

  return sheets;
}

function drawFacadeMarquee(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);

  const bg = ctx.createLinearGradient(0, 0, 0, 256);
  bg.addColorStop(0, '#0c1224');
  bg.addColorStop(0.5, '#121a30');
  bg.addColorStop(1, '#090e1c');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 996, 228);
  ctx.strokeStyle = '#ffb84d';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(26, 26, 972, 204);

  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 5;
  for (const sx of [68, 956]) {
    const dir = sx < 512 ? 1 : -1;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(sx, 86 + i * 32);
      ctx.lineTo(sx + dir * (78 - i * 14), 86 + i * 32);
      ctx.stroke();
    }
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fs = fitFontSize(100, label, 8, 50);
  ctx.font = `900 ${fs}px "Outfit", Impact, sans-serif`;
  ctx.fillStyle = '#24051a';
  ctx.fillText(label, 516, 114);

  ctx.shadowColor = '#ff2e88';
  ctx.shadowBlur = 22;
  ctx.strokeStyle = '#ff2e88';
  ctx.lineWidth = 10;
  ctx.strokeText(label, 512, 108);
  ctx.fillStyle = '#ffe5f2';
  ctx.fillText(label, 512, 108);

  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 12;
  ctx.font = '800 30px "Outfit", sans-serif';
  ctx.fillStyle = '#aef7ff';
  ctx.fillText('CUSTOM TATTOOS  ·  BODY PIERCING  ·  EST. 1998', 512, 192);
  ctx.shadowBlur = 0;
}

/** High-contrast Art Deco illuminated marquee sign */
function createFacadeMarqueeTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(1024, 256);
  drawFacadeMarquee(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Crisp vertical Art Deco enamel blade sign: "T A T T O O S" */
function createBladeSignTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 1024);

  const bg = ctx.createLinearGradient(0, 0, 256, 0);
  bg.addColorStop(0, '#0a2b34');
  bg.addColorStop(0.5, '#114450');
  bg.addColorStop(1, '#08232b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 1024);

  // Art Deco gold & cyan vertical border trim
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 16, 228, 992);
  ctx.strokeStyle = '#f5be58';
  ctx.lineWidth = 3;
  ctx.strokeRect(26, 28, 204, 968);

  // Art Deco chevron accents top & bottom
  ctx.strokeStyle = '#f5be58';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(64, 72);
  ctx.lineTo(128, 44);
  ctx.lineTo(192, 72);
  ctx.moveTo(64, 952);
  ctx.lineTo(128, 980);
  ctx.lineTo(192, 952);
  ctx.stroke();

  // Stacked vertical glowing letters T A T T O O S
  const letters = ['T', 'A', 'T', 'T', 'O', 'O', 'S'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 108px "Outfit", Impact, sans-serif';

  letters.forEach((ch, idx) => {
    const y = 148 + idx * 120;
    ctx.shadowColor = '#ff2e88';
    ctx.shadowBlur = 20;
    ctx.strokeStyle = '#ff2e88';
    ctx.lineWidth = 8;
    ctx.strokeText(ch, 128, y);
    ctx.fillStyle = '#fff0f7';
    ctx.fillText(ch, 128, y);
  });
  ctx.shadowBlur = 0;

  return finishTexture(c, aniso, true);
}

function drawInteriorNeonSign(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);

  ctx.fillStyle = '#0d1019';
  ctx.fillRect(0, 0, 1024, 512);

  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 18;
  ctx.strokeStyle = '#6cf4ff';
  ctx.lineWidth = 10;
  ctx.strokeRect(26, 26, 972, 460);

  ctx.save();
  ctx.translate(168, 256);
  ctx.shadowColor = '#ff2e88';
  ctx.shadowBlur = 22;
  ctx.strokeStyle = '#ff4da0';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(0, 0, 98, 0, Math.PI * 2);
  ctx.stroke();

  ctx.shadowColor = '#ffb84d';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#ffd685';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-16, 88);
  ctx.quadraticCurveTo(16, 18, 5, -30);
  ctx.stroke();
  for (const ang of [-2.6, -2.0, -1.2, -0.4, 0.25]) {
    ctx.beginPath();
    ctx.moveTo(5, -30);
    ctx.quadraticCurveTo(
      5 + Math.cos(ang) * 48,
      -30 + Math.sin(ang) * 36 - 14,
      5 + Math.cos(ang) * 80,
      -30 + Math.sin(ang) * 56 + 12,
    );
    ctx.stroke();
  }
  ctx.restore();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = '#ff2e88';
  ctx.shadowBlur = 24;
  const fs = fitFontSize(102, label, 8, 48);
  ctx.font = `italic 900 ${fs}px "Outfit", Impact, sans-serif`;
  ctx.strokeStyle = '#ff2e88';
  ctx.lineWidth = 9;
  ctx.strokeText(label, 632, 198);
  ctx.fillStyle = '#ffe9f4';
  ctx.fillText(label, 632, 198);

  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 16;
  ctx.font = '800 42px "Outfit", sans-serif';
  ctx.fillStyle = '#b4f8ff';
  ctx.fillText('STAY GOLD · TATTOO & PIERCING', 632, 344);

  ctx.shadowColor = '#ffb84d';
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ffe094';
  ctx.fillRect(368, 392, 528, 8);
  ctx.shadowBlur = 0;
}

/** Interior custom neon feature artwork */
function createInteriorNeonSignTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(1024, 512);
  drawInteriorNeonSign(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Photorealistic glossy beveled white clinical subway tile albedo + grout bump + glaze roughness for the Autoclave Sterile Room */
function createSterileTileTextures(
  aniso: number,
  isAlive: () => boolean,
  onReady?: () => void,
): [THREE.CanvasTexture, THREE.CanvasTexture, THREE.CanvasTexture] {
  const [c, ctx] = makeCanvas(1024, 1024);
  const [bc, bctx] = makeCanvas(1024, 1024);
  const [rc, rctx] = makeCanvas(1024, 1024);

  ctx.fillStyle = '#aeb9c2';
  ctx.fillRect(0, 0, 1024, 1024);
  bctx.fillStyle = '#484848';
  bctx.fillRect(0, 0, 1024, 1024);
  rctx.fillStyle = '#ebebeb';
  rctx.fillRect(0, 0, 1024, 1024);

  const rows = 16;
  const cols = 8;
  const tw = 1024 / cols;
  const th = 1024 / rows;

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (tw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * tw + off;
      const y = r * th;
      const shade = 236 + ((r * 13 + col * 7) % 10);
      ctx.fillStyle = `rgb(${shade - 4}, ${shade}, ${shade + 4})`;
      ctx.fillRect(x + 3, y + 3, tw - 6, th - 6);
      bctx.fillStyle = '#e8e8e8';
      bctx.fillRect(x + 3, y + 3, tw - 6, th - 6);
      rctx.fillStyle = '#2a2a2a';
      rctx.fillRect(x + 3, y + 3, tw - 6, th - 6);
    }
  }

  const mapTex = finishTexture(c, aniso, true, 3.2, 2.2);
  const bumpTex = finishTexture(bc, aniso, false, 3.2, 2.2);
  const roughTex = finishTexture(rc, aniso, false, 3.2, 2.2);

  if (typeof Image !== 'undefined') {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!isAlive()) return;
      ctx.drawImage(img, 0, 0, 1024, 1024);
      const src = ctx.getImageData(0, 0, 1024, 1024);
      const dst = bctx.createImageData(1024, 1024);
      const rDst = rctx.createImageData(1024, 1024);
      const sd = src.data;
      const dd = dst.data;
      const rd = rDst.data;
      for (let i = 0; i < sd.length; i += 4) {
        const luma = 0.299 * sd[i] + 0.587 * sd[i + 1] + 0.114 * sd[i + 2];
        // Grout seams are darker grey (<205) and matte; glazed tile faces are high (>220) and glossy
        const isGrout = luma < 205;
        const hVal = isGrout
          ? Math.max(24, Math.round((luma - 140) * 1.4))
          : Math.min(250, Math.round(180 + (luma - 205) * 1.35));
        const rVal = isGrout ? 236 : 42;
        dd[i] = hVal;
        dd[i + 1] = hVal;
        dd[i + 2] = hVal;
        dd[i + 3] = 255;
        rd[i] = rVal;
        rd[i + 1] = rVal;
        rd[i + 2] = rVal;
        rd[i + 3] = 255;
      }
      bctx.putImageData(dst, 0, 0);
      rctx.putImageData(rDst, 0, 0);
      mapTex.needsUpdate = true;
      bumpTex.needsUpdate = true;
      roughTex.needsUpdate = true;
      onReady?.();
    };
    img.src = clinicalSubwayTileUrl;
  }

  return [mapTex, bumpTex, roughTex];
}

function drawEntryRug(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.fillStyle = '#14161d';
  ctx.fillRect(0, 0, 512, 256);

  for (let i = 0; i < 2400; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.2)';
    ctx.fillRect(x, y, 3, 2);
  }

  ctx.strokeStyle = '#e0a94c';
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 220);
  ctx.strokeStyle = '#ff3d8b';
  ctx.lineWidth = 3;
  ctx.strokeRect(30, 30, 452, 196);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f5d287';
  const fs = fitFontSize(68, label, 10, 34);
  ctx.font = `900 ${fs}px "Outfit", Impact, sans-serif`;
  ctx.fillText(label, 256, 108);

  ctx.fillStyle = '#ff5ea1';
  ctx.font = '700 22px "Outfit", sans-serif';
  ctx.fillText('CUSTOM TATTOOS · LEONIDA · EST. 1998', 256, 174);
}

/** Custom black & gold-coral heavy rubber-backed doorway mat */
function createEntryRugTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(512, 256);
  drawEntryRug(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Rich vintage crimson-indigo-gold Persian woven area rug under waiting lounge */
function createLoungeRugTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 512);
  ctx.fillStyle = '#5c1824';
  ctx.fillRect(0, 0, 512, 512);

  // Ornate multi-frame woven borders
  ctx.strokeStyle = '#d4a253';
  ctx.lineWidth = 18;
  ctx.strokeRect(22, 22, 468, 468);
  ctx.strokeStyle = '#13283d';
  ctx.lineWidth = 22;
  ctx.strokeRect(52, 52, 408, 408);
  ctx.strokeStyle = '#e2be78';
  ctx.lineWidth = 5;
  ctx.strokeRect(72, 72, 368, 368);

  // Center Art Deco / Persian geometric medallion
  ctx.save();
  ctx.translate(256, 256);
  ctx.fillStyle = '#16354d';
  ctx.beginPath();
  ctx.moveTo(0, -135);
  ctx.lineTo(115, 0);
  ctx.lineTo(0, 135);
  ctx.lineTo(-115, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#dfb15b';
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.fillStyle = '#8f2234';
  ctx.beginPath();
  ctx.moveTo(0, -76);
  ctx.lineTo(64, 0);
  ctx.lineTo(0, 76);
  ctx.lineTo(-64, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e7c67e';
  ctx.beginPath();
  ctx.arc(0, 0, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Woven fiber grain
  for (let y = 0; y < 512; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,245,220,0.045)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, y, 512, 1.5);
  }

  return finishTexture(c, aniso, true);
}

function drawPriceBoard(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  ctx.fillStyle = '#12151e';
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#dba94b';
  ctx.lineWidth = 10;
  ctx.strokeRect(16, 16, 480, 608);
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(28, 28, 456, 584);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff4d94';
  const heading = `${label} RATES`;
  const fs = fitFontSize(40, heading, 15, 24);
  ctx.font = `900 ${fs}px "Outfit", sans-serif`;
  ctx.fillText(heading, 256, 86);

  ctx.fillStyle = '#00e5ff';
  ctx.font = '700 20px "Outfit", sans-serif';
  ctx.fillText('WALK-INS WELCOME · CASH & CARD', 256, 124);

  const rows: Array<[string, string]> = [
    ['SHOP MINIMUM', '$100'],
    ['CUSTOM HOURLY', '$180 / HR'],
    ['FLASH SPECIALS', '$80 – $150'],
    ['GET WHAT YOU GET', '$100 SPIN'],
    ['HALF SLEEVE', '$950+'],
    ['BODY PIERCING', '$45'],
    ['14K GOLD JEWELRY', '$85+'],
    ['AFTERCARE BALM', '$20'],
  ];
  ctx.font = '700 24px monospace';
  rows.forEach(([rowLabel, price], idx) => {
    const y = 186 + idx * 52;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e5e7eb';
    ctx.fillText(rowLabel, 48, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#f5cb6e';
    ctx.fillText(price, 464, y);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(48, y + 14, 416, 1.5);
  });
}

/** Framed parlor rates & piercing menu board behind reception */
function createPriceBoardTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(512, 640);
  drawPriceBoard(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Medical autoclave sterilization protocol chart for sterile room wall */
function createSterileProtocolTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(512, 384);
  ctx.fillStyle = '#eef4f7';
  ctx.fillRect(0, 0, 512, 384);
  ctx.fillStyle = '#0f4c64';
  ctx.fillRect(0, 0, 512, 82);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 26px "Outfit", sans-serif';
  ctx.fillText('CLASS-B AUTOCLAVE STERILIZATION', 256, 40);
  ctx.font = '700 16px monospace';
  ctx.fillStyle = '#7dd3fc';
  ctx.fillText('134°C · 30 PSI · SPORE TEST VERIFIED WEEKLY', 256, 66);

  const steps = [
    '1. ULTRASONIC ENZYMATIC BATH (15 MIN)',
    '2. DISTILLED RINSE & INSPECT BARRELS',
    '3. SEAL IN INDICATOR AUTOCLAVE POUCH',
    '4. STEAM CYCLE 134°C · VERIFY COLOR STRIP',
    '5. SINGLE-USE CARTRIDGES TO SHARPS BIN',
  ];
  ctx.textAlign = 'left';
  ctx.font = '700 18px monospace';
  ctx.fillStyle = '#1e293b';
  steps.forEach((s, i) => {
    ctx.fillText(s, 30, 134 + i * 44);
  });

  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 368);

  return finishTexture(c, aniso, true);
}

function drawSkateDeck(c: HTMLCanvasElement, shopName: string): void {
  const ctx = c.getContext('2d')!;
  const label = normalizeShopLabel(shopName);
  const g = ctx.createLinearGradient(0, 0, 0, 768);
  g.addColorStop(0, '#ff2e88');
  g.addColorStop(0.5, '#ffb703');
  g.addColorStop(1, '#00b4d8');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 768);

  ctx.fillStyle = '#11131d';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(0, 120 + i * 110, 256, 22);
  }
  ctx.save();
  ctx.translate(128, 384);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fs = fitFontSize(68, label, 10, 36);
  ctx.font = `900 ${fs}px "Outfit", Impact, sans-serif`;
  ctx.strokeStyle = '#0d1018';
  ctx.lineWidth = 14;
  ctx.strokeText(label, 0, 0);
  ctx.fillStyle = '#fff5f9';
  ctx.fillText(label, 0, 0);
  ctx.restore();
}

/** Custom Art Deco painted skateboard deck wall art */
function createSkateDeckTexture(aniso: number, shopName: string): THREE.CanvasTexture {
  const [c] = makeCanvas(256, 768);
  drawSkateDeck(c, shopName);
  return finishTexture(c, aniso, true);
}

/** Rich Art Deco deep-teal, obsidian & burnished-gold woven parlor center-aisle runner rug */
function createAisleRunnerTexture(aniso: number): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 1024);
  ctx.fillStyle = '#14262f';
  ctx.fillRect(0, 0, 256, 1024);

  // Outer brass-gold & crimson woven runner border
  ctx.strokeStyle = '#c89a47';
  ctx.lineWidth = 14;
  ctx.strokeRect(14, 14, 228, 996);
  ctx.strokeStyle = '#6f1d2c';
  ctx.lineWidth = 12;
  ctx.strokeRect(32, 32, 192, 960);
  ctx.strokeStyle = '#dfc07c';
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 46, 164, 932);

  // Repeating Art Deco geometric medallions down the runner
  for (let i = 0; i < 5; i++) {
    const cy = 148 + i * 182;
    ctx.save();
    ctx.translate(128, cy);
    ctx.fillStyle = '#5e1a28';
    ctx.beginPath();
    ctx.moveTo(0, -64);
    ctx.lineTo(54, 0);
    ctx.lineTo(0, 64);
    ctx.lineTo(-54, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d4a64e';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#1b4754';
    ctx.beginPath();
    ctx.moveTo(0, -34);
    ctx.lineTo(28, 0);
    ctx.lineTo(0, 34);
    ctx.lineTo(-28, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e5c172';
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fine woven fiber striation
  for (let y = 0; y < 1024; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,245,220,0.04)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(0, y, 256, 2);
  }

  return finishTexture(c, aniso, true);
}

/** Composites real antique hand-knotted Persian Heriz wool rug photography onto Lounge Rug & Aisle Runner */
function enhanceRugsWithPersianPhoto(
  loungeRugTex: THREE.CanvasTexture,
  aisleRunnerTex: THREE.CanvasTexture,
  isAlive: () => boolean,
  onReady?: () => void,
): void {
  if (typeof Image === 'undefined') return;
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    if (!isAlive()) return;
    const iw = img.naturalWidth || 1200;
    const ih = img.naturalHeight || 800;
    // Trim narrow white fringe margins on left/right so the woven carpet fills edge-to-edge cleanly
    const sx = iw * 0.022;
    const sy = ih * 0.014;
    const sw = iw - sx * 2;
    const sh = ih - sy * 2;

    // 1. Waiting Lounge Persian Area Rug (rotated 90deg so long axis aligns cleanly along sofa Z-axis)
    const lc = loungeRugTex.image as HTMLCanvasElement;
    const lctx = lc.getContext('2d');
    if (lctx) {
      lctx.save();
      lctx.translate(lc.width / 2, lc.height / 2);
      lctx.rotate(Math.PI / 2);
      lctx.drawImage(img, sx, sy, sw, sh, -lc.height / 2, -lc.width / 2, lc.height, lc.width);
      lctx.restore();
      loungeRugTex.needsUpdate = true;
    }

    // 2. Main Tattoo Bay Center Aisle Runner (two mirrored/seamless Persian medallions stitched along runner length)
    const ac = aisleRunnerTex.image as HTMLCanvasElement;
    const actx = ac.getContext('2d');
    if (actx) {
      const halfH = ac.height / 2;
      actx.save();
      actx.translate(ac.width / 2, halfH / 2);
      actx.rotate(Math.PI / 2);
      actx.drawImage(img, sx, sy, sw, sh, -halfH / 2, -ac.width / 2, halfH, ac.width);
      actx.restore();
      actx.save();
      actx.translate(ac.width / 2, halfH + halfH / 2);
      actx.rotate(-Math.PI / 2);
      actx.drawImage(img, sx, sy, sw, sh, -halfH / 2, -ac.width / 2, halfH, ac.width);
      actx.restore();
      aisleRunnerTex.needsUpdate = true;
    }

    onReady?.();
  };
  img.src = vintagePersianRugUrl;
}

/** Helper to draw one museum-matted framed flash card onto a canvas */
function paintMattedFlashCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  img: HTMLImageElement,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  title: string,
  mat: string,
  border: string,
  dark: boolean,
): void {
  ctx.fillStyle = mat;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = border;
  ctx.lineWidth = 10;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.strokeStyle = dark ? 'rgba(245,216,155,0.45)' : 'rgba(32,22,16,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  ctx.fillStyle = '#f2e6cf';
  ctx.fillRect(46, 50, w - 92, h - 132);
  ctx.drawImage(img, sx, sy, sw, sh, 54, 58, w - 108, h - 148);

  ctx.strokeStyle = border;
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 50, w - 92, h - 132);

  ctx.textAlign = 'center';
  ctx.fillStyle = dark ? '#f1d497' : '#231812';
  ctx.font = '900 24px "Outfit", serif';
  ctx.fillText(title, w * 0.5, h - 46);
  ctx.fillStyle = dark ? 'rgba(241,212,151,0.68)' : 'rgba(65,45,32,0.68)';
  ctx.font = '700 13px monospace';
  ctx.fillText('ORIGINAL STUDIO FLASH PRINT', w * 0.5, h - 24);
}

/** Composites 12 distinct museum-grade hand-painted flash prints from BOTH generated vintage flash sheets */
function enhanceFlashSheetsWithPhotoArt(
  flashSheets: THREE.CanvasTexture[],
  isAlive: () => boolean,
  onReady?: () => void,
): void {
  if (typeof Image === 'undefined') return;

  // Sheet Volume I (3 cols x 2 rows) -> flashSheets[0..5]
  const img1 = new Image();
  img1.crossOrigin = 'anonymous';
  img1.onload = () => {
    if (!isAlive()) return;
    const iw = img1.naturalWidth || 1024;
    const ih = img1.naturalHeight || 1024;
    const padX = iw * 0.055;
    const padY = ih * 0.075;
    const pw = iw - padX * 2;
    const ph = ih - padY * 2;
    const cellW = pw / 3;
    const cellH = ph / 2;

    const crops1 = [
      { sx: padX + cellW * 0.02, sy: padY + cellH * 0.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'CRIMSON ROSE', mat: '#efe3cd', border: '#7b1f2b', dark: false },
      { sx: padX + cellW * 1.02, sy: padY + cellH * 0.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'ROYAL TIGER', mat: '#1b1d24', border: '#d8a64b', dark: true },
      { sx: padX + cellW * 2.02, sy: padY + cellH * 0.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'SERPENT & DAGGER', mat: '#f0e5d1', border: '#1d4c4f', dark: false },
      { sx: padX + cellW * 0.02, sy: padY + cellH * 1.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'SACRED HEART', mat: '#22181c', border: '#c98e3a', dark: true },
      { sx: padX + cellW * 1.02, sy: padY + cellH * 1.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'BLUE SWALLOW', mat: '#f1e6d2', border: '#1f3b5c', dark: false },
      { sx: padX + cellW * 2.02, sy: padY + cellH * 1.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'IREZUMI KOI', mat: '#15252d', border: '#d4a24c', dark: true },
    ];

    crops1.forEach((spec, idx) => {
      const tex = flashSheets[idx];
      if (!tex) return;
      const c = tex.image as HTMLCanvasElement;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      paintMattedFlashCard(ctx, c.width, c.height, img1, spec.sx, spec.sy, spec.sw, spec.sh, spec.title, spec.mat, spec.border, spec.dark);
      tex.needsUpdate = true;
    });
    onReady?.();
  };
  img1.src = vintageFlashUrl;

  // Sheet Volume II (2 cols x 3 rows) -> flashSheets[6..11]
  const img2 = new Image();
  img2.crossOrigin = 'anonymous';
  img2.onload = () => {
    if (!isAlive()) return;
    const iw = img2.naturalWidth || 960;
    const ih = img2.naturalHeight || 1280;
    const padX = iw * 0.048;
    const padY = ih * 0.032;
    const pw = iw - padX * 2;
    const ph = ih - padY * 2;
    const cellW = pw / 2;
    const cellH = ph / 3;

    const crops2 = [
      { sx: padX + cellW * 0.02, sy: padY + cellH * 0.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'BLACK PANTHER', mat: '#1d1519', border: '#d89f3c', dark: true },
      { sx: padX + cellW * 1.02, sy: padY + cellH * 0.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'CROWNED SKULL', mat: '#efe4cf', border: '#6d1e2b', dark: false },
      { sx: padX + cellW * 0.02, sy: padY + cellH * 1.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'CLIPPER SHIP', mat: '#142330', border: '#d4a64c', dark: true },
      { sx: padX + cellW * 1.02, sy: padY + cellH * 1.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'EMERALD DRAGON', mat: '#f0e4cd', border: '#174c3c', dark: false },
      { sx: padX + cellW * 0.02, sy: padY + cellH * 2.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'DEATH HEAD MOTH', mat: '#1c1816', border: '#cfa048', dark: true },
      { sx: padX + cellW * 1.02, sy: padY + cellH * 2.02, sw: cellW * 0.96, sh: cellH * 0.96, title: 'TRUE NORTH COMPASS', mat: '#f1e5ce', border: '#8c232f', dark: false },
    ];

    crops2.forEach((spec, idx) => {
      const tex = flashSheets[6 + idx];
      if (!tex) return;
      const c = tex.image as HTMLCanvasElement;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      paintMattedFlashCard(ctx, c.width, c.height, img2, spec.sx, spec.sy, spec.sw, spec.sh, spec.title, spec.mat, spec.border, spec.dark);
      tex.needsUpdate = true;
    });
    onReady?.();
  };
  img2.src = vintageFlashTwoUrl;
}

export function createTattooShopTextures(
  aniso: number,
  initialShopName = 'BLACK PALM',
  onAssetUpdated?: () => void,
): TattooShopTextures {
  let alive = true;
  const isAlive = () => alive;

  const shopName = normalizeShopLabel(initialShopName);
  const [stuccoMap, stuccoBump] = createStuccoTextures(aniso);
  const [tealTileMap, tealTileBump, tealTileRough] = createTealTileTextures(aniso);
  const [brickMap, brickBump, brickRough] = createBrickTextures(aniso, isAlive, onAssetUpdated);
  const [checkerFloorMap, checkerFloorRough, floorBump] = createCheckerFloorTextures(aniso, isAlive, onAssetUpdated);
  const [asphaltMap, asphaltRough] = createWetAsphaltTextures(aniso);
  const [sidewalkMap, sidewalkRough] = createSidewalkTextures(aniso);
  const [walnutSlatMap, walnutBump] = createWalnutSlatTextures(aniso);
  const [darkWalnutMap, darkWalnutBump] = createDarkWalnutTextures(aniso);
  const [darkQuartzMap, darkQuartzBump] = createDarkQuartzTextures(aniso);
  const leatherBump = createLeatherBumpTexture(aniso);
  const [blackLeatherMap, blackLeatherRough] = createBlackLeatherTextures(aniso);
  const oxbloodLeatherMap = createOxbloodLeatherMap(aniso);
  const [oxbloodTuftMap, oxbloodTuftBump] = createOxbloodTuftTextures(aniso);
  const [linenWeaveMap, linenWeaveBump] = createLinenWeaveTextures(aniso);
  const brushedMetalBump = createBrushedMetalBumpTexture(aniso);
  const [flutedGlassMap, flutedGlassBump] = createFlutedGlassTextures(aniso);
  const [ceramicSpeckleMap, ceramicSpeckleBump] = createCeramicSpeckleTextures(aniso);
  const bookCoverMap = createBookCoverTexture(aniso);
  const hifiFaceplateMap = createHiFiFaceplateTexture(aniso);
  const autoclaveCassetteMap = createAutoclaveCassetteTexture(aniso);
  const sodaCanLabelMap = createSodaCanLabelTexture(aniso);
  const paperTowelTopMap = createPaperTowelTopTexture(aniso);
  const autoclaveGaugeMap = createAutoclaveGaugeTexture(aniso);
  const sinkBasinMap = createSinkBasinTexture(aniso);
  const gloveRackMap = createGloveRackTexture(aniso);
  const vinylSpineMap = createVinylSpineTexture(aniso);
  const biohazardBadgeMap = createBiohazardBadgeTexture(aniso);
  const contactShadowMap = createContactShadowTexture(aniso);
  const glowHaloMap = createGlowHaloTexture(aniso);
  const mirrorSheenMap = createMirrorSheenTexture(aniso);
  const awningStripeMap = createAwningStripeTexture(aniso);
  const storefrontGlassSignMap = createStorefrontGlassSignTexture(aniso, shopName);
  const chalkboardMap = createChalkboardTexture(aniso);
  const streetMuralMap = createStreetMuralTexture(aniso, shopName);
  const healthLicenseMap = createHealthLicenseTexture(aniso, shopName);
  const powerSupplyLcdMap = createPowerSupplyLcdTexture(aniso);
  const autoclaveLcdMap = createAutoclaveLcdTexture(aniso);
  const posScreenMap = createPosScreenTexture(aniso, shopName);
  const gwygPlaqueMap = createGwygPlaqueTexture(aniso);
  const sterileFloorMap = createSterileFloorTexture(aniso);
  const rugBump = createRugBumpTexture(aniso);
  const stencilPadMap = createStencilPadTexture(aniso);
  const facadeMarqueeMap = createFacadeMarqueeTexture(aniso, shopName);
  const bladeSignMap = createBladeSignTexture(aniso);
  const interiorNeonSignMap = createInteriorNeonSignTexture(aniso, shopName);
  const [sterileTileMap, sterileTileBump, sterileTileRough] = createSterileTileTextures(aniso, isAlive, onAssetUpdated);
  const entryRugMap = createEntryRugTexture(aniso, shopName);
  const loungeRugMap = createLoungeRugTexture(aniso);
  const priceBoardMap = createPriceBoardTexture(aniso, shopName);
  const sterileProtocolMap = createSterileProtocolTexture(aniso);
  const skateDeckMap = createSkateDeckTexture(aniso, shopName);
  const aisleRunnerMap = createAisleRunnerTexture(aniso);
  const [spiralDuctMap, spiralDuctBump] = createSpiralDuctTextures(aniso);
  const [paperTowelMap, paperTowelBump] = createPaperTowelTextures(aniso);
  const inkLabelMap = createInkLabelTexture(aniso);
  const [velvetTealMap, velvetGoldMap, velvetPillowBump] = createVelvetPillowTextures(aniso);
  const [monsteraLeafMap, monsteraLeafBump] = createMonsteraLeafTextures(aniso);
  const sterilePouchMap = createSterilePouchTexture(aniso);
  const distilledJugLabelMap = createDistilledJugLabelTexture(aniso);
  const medSupplyBoxMap = createMedSupplyBoxTexture(aniso);
  const oshaFirstAidMap = createOshaFirstAidTexture(aniso);
  const eyewashSignMap = createEyewashSignTexture(aniso);
  enhanceRugsWithPersianPhoto(loungeRugMap, aisleRunnerMap, isAlive, onAssetUpdated);
  const flashSheets = createFlashSheetTextures(aniso);
  enhanceFlashSheetsWithPhotoArt(flashSheets, isAlive, onAssetUpdated);

  const all: THREE.Texture[] = [
    stuccoMap,
    stuccoBump,
    tealTileMap,
    tealTileBump,
    tealTileRough,
    brickMap,
    brickBump,
    brickRough,
    checkerFloorMap,
    checkerFloorRough,
    floorBump,
    asphaltMap,
    asphaltRough,
    sidewalkMap,
    sidewalkRough,
    walnutSlatMap,
    walnutBump,
    darkWalnutMap,
    darkWalnutBump,
    darkQuartzMap,
    darkQuartzBump,
    leatherBump,
    blackLeatherMap,
    blackLeatherRough,
    oxbloodLeatherMap,
    oxbloodTuftMap,
    oxbloodTuftBump,
    linenWeaveMap,
    linenWeaveBump,
    brushedMetalBump,
    flutedGlassMap,
    flutedGlassBump,
    ceramicSpeckleMap,
    ceramicSpeckleBump,
    bookCoverMap,
    hifiFaceplateMap,
    autoclaveCassetteMap,
    sodaCanLabelMap,
    paperTowelTopMap,
    autoclaveGaugeMap,
    sinkBasinMap,
    gloveRackMap,
    vinylSpineMap,
    biohazardBadgeMap,
    contactShadowMap,
    glowHaloMap,
    mirrorSheenMap,
    awningStripeMap,
    storefrontGlassSignMap,
    chalkboardMap,
    streetMuralMap,
    healthLicenseMap,
    powerSupplyLcdMap,
    autoclaveLcdMap,
    posScreenMap,
    gwygPlaqueMap,
    sterileFloorMap,
    rugBump,
    stencilPadMap,
    facadeMarqueeMap,
    bladeSignMap,
    interiorNeonSignMap,
    sterileTileMap,
    sterileTileBump,
    sterileTileRough,
    entryRugMap,
    loungeRugMap,
    priceBoardMap,
    sterileProtocolMap,
    skateDeckMap,
    aisleRunnerMap,
    spiralDuctMap,
    spiralDuctBump,
    paperTowelMap,
    paperTowelBump,
    inkLabelMap,
    velvetTealMap,
    velvetGoldMap,
    velvetPillowBump,
    monsteraLeafMap,
    monsteraLeafBump,
    sterilePouchMap,
    distilledJugLabelMap,
    medSupplyBoxMap,
    oshaFirstAidMap,
    eyewashSignMap,
    ...flashSheets,
  ];

  let lastDrawnName = shopName;

  return {
    stuccoMap,
    stuccoBump,
    tealTileMap,
    tealTileBump,
    tealTileRough,
    brickMap,
    brickBump,
    brickRough,
    checkerFloorMap,
    checkerFloorRough,
    floorBump,
    asphaltMap,
    asphaltRough,
    sidewalkMap,
    sidewalkRough,
    walnutSlatMap,
    walnutBump,
    darkWalnutMap,
    darkWalnutBump,
    darkQuartzMap,
    darkQuartzBump,
    leatherBump,
    blackLeatherMap,
    blackLeatherRough,
    oxbloodLeatherMap,
    oxbloodTuftMap,
    oxbloodTuftBump,
    linenWeaveMap,
    linenWeaveBump,
    brushedMetalBump,
    flutedGlassMap,
    flutedGlassBump,
    ceramicSpeckleMap,
    ceramicSpeckleBump,
    bookCoverMap,
    hifiFaceplateMap,
    autoclaveCassetteMap,
    sodaCanLabelMap,
    paperTowelTopMap,
    autoclaveGaugeMap,
    sinkBasinMap,
    gloveRackMap,
    vinylSpineMap,
    biohazardBadgeMap,
    contactShadowMap,
    glowHaloMap,
    mirrorSheenMap,
    awningStripeMap,
    storefrontGlassSignMap,
    chalkboardMap,
    streetMuralMap,
    healthLicenseMap,
    powerSupplyLcdMap,
    autoclaveLcdMap,
    posScreenMap,
    gwygPlaqueMap,
    sterileFloorMap,
    rugBump,
    stencilPadMap,
    facadeMarqueeMap,
    bladeSignMap,
    interiorNeonSignMap,
    sterileTileMap,
    sterileTileBump,
    sterileTileRough,
    entryRugMap,
    loungeRugMap,
    priceBoardMap,
    sterileProtocolMap,
    skateDeckMap,
    aisleRunnerMap,
    spiralDuctMap,
    spiralDuctBump,
    paperTowelMap,
    paperTowelBump,
    inkLabelMap,
    velvetTealMap,
    velvetGoldMap,
    velvetPillowBump,
    monsteraLeafMap,
    monsteraLeafBump,
    sterilePouchMap,
    distilledJugLabelMap,
    medSupplyBoxMap,
    oshaFirstAidMap,
    eyewashSignMap,
    flashSheets,
    setShopName: (nextRaw: string) => {
      const next = normalizeShopLabel(nextRaw);
      if (next === lastDrawnName) return;
      lastDrawnName = next;
      drawStorefrontGlassSign(storefrontGlassSignMap.image as HTMLCanvasElement, next);
      storefrontGlassSignMap.needsUpdate = true;
      drawStreetMural(streetMuralMap.image as HTMLCanvasElement, next);
      streetMuralMap.needsUpdate = true;
      drawHealthLicense(healthLicenseMap.image as HTMLCanvasElement, next);
      healthLicenseMap.needsUpdate = true;
      drawFacadeMarquee(facadeMarqueeMap.image as HTMLCanvasElement, next);
      facadeMarqueeMap.needsUpdate = true;
      drawInteriorNeonSign(interiorNeonSignMap.image as HTMLCanvasElement, next);
      interiorNeonSignMap.needsUpdate = true;
      drawEntryRug(entryRugMap.image as HTMLCanvasElement, next);
      entryRugMap.needsUpdate = true;
      drawPriceBoard(priceBoardMap.image as HTMLCanvasElement, next);
      priceBoardMap.needsUpdate = true;
      drawSkateDeck(skateDeckMap.image as HTMLCanvasElement, next);
      skateDeckMap.needsUpdate = true;
      drawPosScreen(posScreenMap.image as HTMLCanvasElement, next);
      posScreenMap.needsUpdate = true;
    },
    dispose: () => {
      alive = false;
      for (const t of all) t.dispose();
    },
  };
}
