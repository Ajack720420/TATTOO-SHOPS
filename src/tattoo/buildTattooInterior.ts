import * as THREE from 'three';
import { TATTOO_DIMS } from './tattooShopSpecs';
import { TattooShopMaterials } from './tattooShopMaterials';
import {
  buildArtistWorkstation,
  buildAutoclaveSterileBench,
  buildBeverageCooler,
  buildGetWhatYouGetMachine,
  buildParlorMerchIsland,
  buildReceptionCounter,
  buildStencilDraftingDesk,
  buildVinylTurntableConsole,
  buildWaitingLoungeSet,
  buildWallElectricGuitar,
} from './buildTattooProps';

export interface BuiltTattooInterior {
  interiorRoot: THREE.Group;
  ceilingDeckGroup: THREE.Group;
  stationsAndGearGroup: THREE.Group;
  flashAndDecorGroup: THREE.Group;
  neonInteriorGroup: THREE.Group;
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  name: string,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.name = name;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function addFloorContactShadow(
  parent: THREE.Object3D,
  mats: TattooShopMaterials,
  x: number,
  z: number,
  w: number,
  d: number,
  name: string,
): void {
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mats.contactShadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(x, 0.0045, z);
  shadow.name = name;
  parent.add(shadow);
}

function addWarmGlowHalo(
  parent: THREE.Object3D,
  mats: TattooShopMaterials,
  x: number,
  y: number,
  z: number,
  size: number,
  name: string,
): void {
  const geo = new THREE.PlaneGeometry(size, size);
  for (let i = 0; i < 2; i++) {
    const h = new THREE.Mesh(geo, mats.warmHaloMat);
    h.position.set(x, y, z);
    h.rotation.y = (i * Math.PI) / 2;
    h.name = `${name}_${i}`;
    parent.add(h);
  }
}

/**
 * Builds a sleek slatted-walnut, brushed-brass & fluted-glass artist station privacy divider
 * topped with a built-in brass mini-planter trough and lush greenery.
 */
function buildStationPrivacyPartition(
  mats: TattooShopMaterials,
  width: number,
  name: string,
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;

  addFloorContactShadow(g, mats, 0, 0, width + 0.32, 0.56, `${name}_ContactShadow`);

  // Lower fluted walnut slat wainscot base + brass toe-kick
  addBox(g, width, 0.06, 0.1, mats.brushedBrass, 0, 0.03, 0, `${name}_BrassKick`);
  addBox(g, width, 0.74, 0.09, mats.walnutSlat, 0, 0.43, 0, `${name}_LowerWalnutBase`);
  addBox(g, width + 0.03, 0.045, 0.115, mats.brushedBrass, 0, 0.81, 0, `${name}_MidBrassRail`);
  // Upper fluted Art Deco glass privacy screen framed in matte-black steel
  addBox(g, width - 0.1, 0.82, 0.025, mats.flutedGlass, 0, 1.24, 0, `${name}_FlutedGlass`);
  addBox(g, width + 0.03, 0.055, 0.11, mats.matteBlackSteel, 0, 1.67, 0, `${name}_TopSteelCap`);
  addBox(g, width + 0.03, 0.018, 0.115, mats.brushedBrass, 0, 1.705, 0, `${name}_TopBrassTrim`);
  // Vertical end posts & mid mullion
  for (const px of [-width * 0.5, 0, width * 0.5]) {
    addBox(g, 0.065, 1.69, 0.1, mats.matteBlackSteel, px, 0.845, 0, `${name}_Post_${px.toFixed(1)}`);
  }
  // Built-in matte-black steel & brass-lipped top-rail planter trough with layered tropical foliage
  addBox(g, 0.74, 0.095, 0.14, mats.matteBlackSteel, 0, 1.755, 0, `${name}_TopPlanterBox`);
  addBox(g, 0.76, 0.016, 0.152, mats.brushedBrass, 0, 1.804, 0, `${name}_TopPlanterBrassLip`);
  addBox(g, 0.69, 0.02, 0.105, mats.darkWalnut, 0, 1.802, 0, `${name}_PlanterSoil`);
  // Smoothly arched botanical sword-leaf blades (parabolically bent multi-segment ribbon geometry)
  const makeCurvedLeafBlade = (len: number, widthMax: number, archAmt: number): THREE.BufferGeometry => {
    const geo = new THREE.PlaneGeometry(widthMax, len, 2, 7);
    geo.translate(0, len * 0.5, 0);
    const pos = geo.attributes.position;
    for (let vi = 0; vi < pos.count; vi++) {
      const y = pos.getY(vi);
      const t = Math.max(0, Math.min(1, y / len));
      // Natural botanical taper: narrow base, graceful middle belly, soft pointed tip
      const widthProfile = Math.sin(Math.pow(t, 0.68) * Math.PI) * (1.0 - t * 0.15) + (1.0 - t) * 0.18;
      const x = pos.getX(vi) * widthProfile;
      // Gentle outward parabolic arch + subtle V-channel midrib cup
      const bendZ = t * t * archAmt + Math.abs(pos.getX(vi)) * 0.18;
      pos.setXYZ(vi, x, y * (1.0 - t * t * 0.12), bendZ);
    }
    geo.computeVertexNormals();
    return geo;
  };

  for (let i = 0; i < 13; i++) {
    const lx = -0.28 + i * 0.047;
    const side = i % 2 === 0 ? 1 : -1;
    const archH = 0.16 + (i % 4) * 0.044;
    const leafGeo = makeCurvedLeafBlade(archH, 0.044, side * (0.055 + (i % 3) * 0.02));
    const blade = new THREE.Mesh(leafGeo, mats.botanicalLeaf);
    blade.position.set(lx, 1.802, side * (0.01 + (i % 3) * 0.01));
    blade.rotation.set(0, (i * 0.62) % (Math.PI * 2), side * 0.14);
    blade.name = `${name}_PlanterBlade_${i}`;
    g.add(blade);
  }
  // Delicate arching trailing pothos vine stems with smooth rounded oval leaves draping over the brass lip
  for (const [vi, vx] of [-0.24, 0.03, 0.25].entries()) {
    const vineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(vx, 1.805, 0.032),
      new THREE.Vector3(vx + 0.012, 1.812, 0.082),
      new THREE.Vector3(vx + 0.028, 1.755, 0.098),
      new THREE.Vector3(vx + 0.04, 1.695, 0.094),
    ]);
    const vine = new THREE.Mesh(new THREE.TubeGeometry(vineCurve, 8, 0.0028, 5, false), mats.palmFrond);
    vine.name = `${name}_PlanterVine_${vi}`;
    g.add(vine);
    for (let s = 0; s < 3; s++) {
      const pt = vineCurve.getPoint(0.42 + s * 0.26);
      const leaf = new THREE.Mesh(makeCurvedLeafBlade(0.052, 0.036, 0.012), mats.botanicalLeaf);
      leaf.position.copy(pt);
      leaf.rotation.set(Math.PI * 0.72 + s * 0.08, vx * 1.6 + (s % 2 === 0 ? 0.45 : -0.45), 0.12);
      g.add(leaf);
    }
  }
  return g;
}

/**
 * Builds a dense, salon-style cluster of individually framed Tattoo Flash Art Sheets
 * with thin black/brass frames and warm brass gallery picture lamps above.
 */
function buildFramedFlashCluster(
  mats: TattooShopMaterials,
  countCols: number,
  countRows: number,
  seedOffset: number,
  name: string,
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;

  const fw = 0.54;
  const fh = 0.68;
  const gapX = 0.1;
  const gapY = 0.1;
  const totalW = countCols * fw + (countCols - 1) * gapX;
  const totalH = countRows * fh + (countRows - 1) * gapY;

  for (let r = 0; r < countRows; r++) {
    for (let c = 0; c < countCols; c++) {
      const fx = -totalW * 0.5 + fw * 0.5 + c * (fw + gapX);
      const fy = -totalH * 0.5 + fh * 0.5 + r * (fh + gapY);
      const frameMat = (r + c + seedOffset) % 3 === 0 ? mats.brushedBrass : mats.matteBlackSteel;
      const artMat = mats.flashMaterials[(r * countCols + c + seedOffset) % mats.flashMaterials.length];

      const rail = 0.026;
      const depth = 0.036;
      // Dark recessed backing board + glazed flash sheet recessed inside true 3D perimeter frame rails
      addBox(g, fw - 0.02, fh - 0.02, 0.012, mats.matteBlackSteel, fx, fy, 0.006, `${name}_Back_${r}_${c}`);
      const art = new THREE.Mesh(new THREE.PlaneGeometry(fw - rail * 2 + 0.004, fh - rail * 2 + 0.004), artMat);
      art.position.set(fx, fy, 0.016);
      art.name = `${name}_Art_${r}_${c}`;
      g.add(art);
      // 4 protruding shadow-box frame rails creating crisp 3D depth & gallery-lamp bevel shadows
      addBox(g, fw, rail, depth, frameMat, fx, fy + fh * 0.5 - rail * 0.5, depth * 0.5, `${name}_TopRail_${r}_${c}`);
      addBox(g, fw, rail, depth, frameMat, fx, fy - fh * 0.5 + rail * 0.5, depth * 0.5, `${name}_BotRail_${r}_${c}`);
      addBox(g, rail, fh - rail * 2, depth, frameMat, fx - fw * 0.5 + rail * 0.5, fy, depth * 0.5, `${name}_LeftRail_${r}_${c}`);
      addBox(g, rail, fh - rail * 2, depth, frameMat, fx + fw * 0.5 - rail * 0.5, fy, depth * 0.5, `${name}_RightRail_${r}_${c}`);
    }
  }

  // Brass gallery picture lamp centered over the cluster
  const lampY = totalH * 0.5 + 0.14;
  addBox(g, 0.06, 0.06, 0.04, mats.brushedBrass, 0, lampY, 0.02, `${name}_PicLampMount`);
  addBox(g, 0.03, 0.03, 0.18, mats.brushedBrass, 0, lampY, 0.1, `${name}_PicLampArm`);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.48, 10), mats.brushedBrass);
  shade.rotation.z = Math.PI / 2;
  shade.position.set(0, lampY, 0.19);
  g.add(shade);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.016, 0.02), mats.warmBulbEmissive);
  bulb.position.set(0, lampY - 0.022, 0.19);
  g.add(bulb);

  return g;
}

/**
 * Builds the Interior Lounge Neon Feature Wall sculpture (glowing Sacred Heart + Crossed Lightning/Dagger
 * + neon framing bars mounted over exposed red brick behind the Chesterfield sofa).
 */
function buildInteriorFeatureNeon(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Neon_InteriorLoungeFeature';

  // Smoked steel & acrylic mounting housing + transformer box
  addBox(g, 2.38, 1.18, 0.06, mats.matteBlackSteel, 0, 0, 0.03, 'FeatureNeon_SteelFrame');
  addBox(g, 0.22, 0.12, 0.08, mats.matteBlackSteel, 0, -0.64, 0.04, 'FeatureNeon_Transformer');

  // High-resolution glowing "VICE INK · STAY GOLD" neon artwork face
  const face = new THREE.Mesh(new THREE.PlaneGeometry(2.26, 1.08), mats.interiorNeonSignMat);
  face.position.set(0, 0, 0.064);
  face.name = 'FeatureNeon_ViceInkFace';
  g.add(face);

  // Outer glowing 3D cyan Art Deco perimeter neon border
  const hLen = 2.36;
  const vLen = 1.16;
  for (const sy of [-vLen * 0.5, vLen * 0.5]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, hLen, 8), mats.neonSecondary);
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, sy, 0.075);
    g.add(bar);
  }
  for (const sx of [-hLen * 0.5, hLen * 0.5]) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, vLen, 8), mats.neonSecondary);
    bar.position.set(sx, 0, 0.075);
    g.add(bar);
  }

  return g;
}

/**
 * Builds vintage matte-black industrial 5-blade ceiling fan suspended from exposed joists.
 */
function buildCeilingFan(mats: TattooShopMaterials, name: string): THREE.Group {
  const fan = new THREE.Group();
  fan.name = name;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.52, 8), mats.matteBlackSteel);
  rod.position.y = -0.26;
  fan.add(rod);
  const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.14, 14), mats.matteBlackSteel);
  motor.position.y = -0.54;
  fan.add(motor);
  const brassTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.025, 14), mats.brushedBrass);
  brassTrim.position.y = -0.59;
  fan.add(brassTrim);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.014, 0.16), mats.darkWalnut);
    blade.position.set(Math.cos(a) * 0.42, -0.55, Math.sin(a) * 0.42);
    blade.rotation.y = -a;
    blade.rotation.x = 0.14;
    fan.add(blade);
  }
  return fan;
}

/**
 * Builds the complete AAA Tattoo Shop Interior:
 * - Art Deco Checkerboard Terrazzo Floor + Sterile Epoxy Alcove
 * - Exposed Brick + Charcoal Plaster + Teal Wainscot Interior Linings
 * - 4 Fully Stocked Artist Workstations with Fluted-Glass Privacy Dividers
 * - Reception Piercing Jewelry Counter + Oxblood Leather Waiting Lounge
 * - Dense Framed Tattoo Flash Wall Galleries + Glowing Neon Feature Wall
 * - Custom Stencil Drafting Desk + Glass-Walled Autoclave Sterile Room
 * - Exposed Ceiling Deck, Joists, Galvanized Spiral HVAC Ducts, Track Spots & Brass Pendants
 */
export function buildTattooInterior(mats: TattooShopMaterials): BuiltTattooInterior {
  const interiorRoot = new THREE.Group();
  interiorRoot.name = 'TattooShop_Interior_Root';

  const ceilingDeckGroup = new THREE.Group();
  ceilingDeckGroup.name = 'Cutaway_InteriorCeiling_HVACAndTrack';

  const stationsAndGearGroup = new THREE.Group();
  stationsAndGearGroup.name = 'Props_ArtistStations_And_SterileGear';

  const flashAndDecorGroup = new THREE.Group();
  flashAndDecorGroup.name = 'Props_FlashWalls_Reception_And_Lounge';

  const neonInteriorGroup = new THREE.Group();
  neonInteriorGroup.name = 'Neon_InteriorFeatureAndAccents';

  const { interiorHalfW, interiorHalfD, ceilingY } = TATTOO_DIMS;
  const intW = interiorHalfW * 2;
  const intD = interiorHalfD * 2;

  // ============================================================================
  // 1. FLOORING & INTERIOR WALL FINISHES (Static Architecture)
  // ============================================================================
  const archGroup = new THREE.Group();
  archGroup.name = 'Static_Interior_FloorAndWalls';

  // Oiled Smoked Walnut Herringbone Parquet Main Floor
  const mainFloor = new THREE.Mesh(new THREE.PlaneGeometry(intW + 0.1, intD + 0.1), mats.checkerFloor);
  mainFloor.rotation.x = -Math.PI / 2;
  mainFloor.position.set(0, 0.002, 0);
  mainFloor.receiveShadow = true;
  mainFloor.name = 'Interior_CheckerTerrazzoFloor';
  archGroup.add(mainFloor);

  // Flush Art Deco Brushed-Brass Floor Inlay Border framing the L-shaped parlor floor
  const inlayY = 0.0042;
  const inlayW = 0.048;
  const addBrassInlay = (w: number, d: number, x: number, z: number, label: string) => {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mats.brushedBrass);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(x, inlayY, z);
    strip.receiveShadow = true;
    strip.name = label;
    archGroup.add(strip);
  };
  addBrassInlay(inlayW, 13.25, -5.95, 0.0, 'Floor_BrassInlay_West');
  addBrassInlay(11.95, inlayW, 0.0, 6.6, 'Floor_BrassInlay_South');
  addBrassInlay(inlayW, 10.9, 5.95, 1.175, 'Floor_BrassInlay_East');
  addBrassInlay(6.65, inlayW, -2.65, -6.6, 'Floor_BrassInlay_NorthWest');
  addBrassInlay(inlayW, 2.4, 0.65, -5.425, 'Floor_BrassInlay_SterileWestReturn');
  addBrassInlay(5.35, inlayW, 3.3, -4.25, 'Floor_BrassInlay_SterileFrontReturn');

  // Raised Clinical White Epoxy Floor inside Rear-East Sterile / Autoclave Room (offset Y = 0.022)
  addBox(archGroup, 5.7, 0.022, 3.1, mats.sterileFloor, 3.85, 0.011, -6.15, 'Interior_SterileRoomFloor');

  // Interior Wall Linings (offset slightly inside exterior walls so zero Z-fighting)
  // West Wall: Aged Wynwood Exposed Brick with Espresso-Walnut Fluted Wainscoting & Brushed-Brass Chair Rail
  addBox(archGroup, 0.08, ceilingY, intD, mats.brickWall, -interiorHalfW - 0.02, ceilingY * 0.5, 0, 'Interior_WestBrickLining');
  addBox(archGroup, 0.12, 0.12, intD, mats.matteBlackSteel, -interiorHalfW + 0.02, 0.06, 0, 'Interior_WestBaseboard');
  addBox(archGroup, 0.09, 0.94, intD, mats.walnutSlat, -interiorHalfW + 0.01, 0.58, 0, 'Interior_WestWalnutWainscot');
  addBox(archGroup, 0.115, 0.045, intD, mats.brushedBrass, -interiorHalfW + 0.015, 1.06, 0, 'Interior_WestBrassChairRail');
  addBox(archGroup, 0.11, 0.12, intD, mats.matteBlackSteel, -interiorHalfW + 0.02, ceilingY - 0.14, 0, 'Interior_WestSteelCornice');

  // East Wall: Aged Wynwood Brick + Walnut Wainscot in Front Lounge + Ocean-Teal Wainscot in Tattoo Bay
  addBox(archGroup, 0.08, ceilingY, 5.5, mats.brickWall, interiorHalfW + 0.02, ceilingY * 0.5, 4.95, 'Interior_EastLoungeBrick');
  addBox(archGroup, 0.12, 0.12, 5.2, mats.matteBlackSteel, interiorHalfW - 0.02, 0.06, 5.15, 'Interior_EastLoungeBaseboard');
  addBox(archGroup, 0.09, 0.94, 5.2, mats.walnutSlat, interiorHalfW - 0.01, 0.58, 5.15, 'Interior_EastLoungeWalnutWainscot');
  addBox(archGroup, 0.115, 0.045, 5.2, mats.brushedBrass, interiorHalfW - 0.015, 1.06, 5.15, 'Interior_EastLoungeBrassChairRail');
  addBox(archGroup, 0.08, ceilingY, 6.8, mats.brickWall, interiorHalfW + 0.02, ceilingY * 0.5, -1.2, 'Interior_EastBayBrick');
  addBox(archGroup, 0.1, 1.05, 6.8, mats.tealTile, interiorHalfW - 0.01, 0.525, -1.2, 'Interior_EastBayTealWainscot');
  addBox(archGroup, 0.12, 0.05, 6.8, mats.brushedBrass, interiorHalfW - 0.01, 1.06, -1.2, 'Interior_EastBayBrassRail');
  addBox(archGroup, 0.11, 0.12, 12.2, mats.matteBlackSteel, interiorHalfW - 0.02, ceilingY - 0.14, 1.55, 'Interior_EastSteelCornice');

  // Rear North Wall: Exposed brick + ocean-teal wainscot & brass rail on West, clinical tile on East
  addBox(archGroup, 7.6, ceilingY, 0.08, mats.brickWall, -2.9, ceilingY * 0.5, -interiorHalfD - 0.02, 'Interior_RearWestWall');
  addBox(archGroup, 7.6, 1.05, 0.1, mats.tealTile, -2.9, 0.525, -interiorHalfD + 0.01, 'Interior_RearWestTealWainscot');
  addBox(archGroup, 7.6, 0.05, 0.12, mats.brushedBrass, -2.9, 1.06, -interiorHalfD + 0.01, 'Interior_RearWestBrassRail');
  addBox(archGroup, 7.6, 0.12, 0.11, mats.matteBlackSteel, -2.9, ceilingY - 0.14, -interiorHalfD + 0.02, 'Interior_RearWestSteelCornice');
  addBox(archGroup, 5.8, ceilingY, 0.08, mats.sterileWall, 3.8, ceilingY * 0.5, -interiorHalfD - 0.02, 'Interior_RearSterileWall');
  addBox(archGroup, 0.08, ceilingY, 3.2, mats.sterileWall, interiorHalfW + 0.01, ceilingY * 0.5, -6.1, 'Interior_EastSterileWall');

  // Glass-and-Black-Steel Enclosure Wall around Sterile / Autoclave Room (industrial loft steel muntins!)
  // Left glass partition wall at X = +0.95, Z = -7.7 to -4.6
  addBox(archGroup, 0.08, 1.05, 3.15, mats.sterileWall, 0.95, 0.525, -6.12, 'Sterile_WestHalfWall');
  addBox(archGroup, 0.06, 2.85, 3.1, mats.storefrontGlass, 0.95, 2.48, -6.12, 'Sterile_WestGlass');
  addBox(archGroup, 0.095, 0.055, 3.15, mats.matteBlackSteel, 0.95, 1.06, -6.12, 'Sterile_WestCap');
  addBox(archGroup, 0.075, 0.04, 3.15, mats.matteBlackSteel, 0.95, 2.45, -6.12, 'Sterile_WestTransom');
  addBox(archGroup, 0.07, 2.85, 0.04, mats.matteBlackSteel, 0.95, 2.48, -6.12, 'Sterile_WestMullionMid');
  addBox(archGroup, 0.09, ceilingY, 0.09, mats.matteBlackSteel, 0.95, ceilingY * 0.5, -4.55, 'Sterile_CornerColumn');
  // Front glass partition at Z = -4.55, X = +2.45 to +6.7 (leaving X = +1.0..+2.4 open walkway!)
  addBox(archGroup, 4.25, 1.05, 0.08, mats.sterileWall, 4.58, 0.525, -4.55, 'Sterile_FrontHalfWall');
  addBox(archGroup, 4.2, 2.85, 0.05, mats.storefrontGlass, 4.58, 2.48, -4.55, 'Sterile_FrontGlass');
  addBox(archGroup, 4.25, 0.055, 0.095, mats.matteBlackSteel, 4.58, 1.06, -4.55, 'Sterile_FrontCap');
  addBox(archGroup, 4.25, 0.04, 0.075, mats.matteBlackSteel, 4.58, 2.45, -4.55, 'Sterile_FrontTransom');
  for (const mx of [3.85, 5.28]) {
    addBox(archGroup, 0.04, 2.85, 0.07, mats.matteBlackSteel, mx, 2.48, -4.55, `Sterile_FrontMullion_${mx}`);
  }
  addBox(archGroup, 5.8, 0.1, 0.1, mats.matteBlackSteel, 3.85, 3.92, -4.55, 'Sterile_FrontHeader');
  // Doorway frame jambs & lintel into Sterile Room
  addBox(archGroup, 0.08, 2.45, 0.1, mats.matteBlackSteel, 2.42, 1.225, -4.55, 'Sterile_DoorJambR');
  addBox(archGroup, 1.48, 0.08, 0.1, mats.matteBlackSteel, 1.68, 2.45, -4.55, 'Sterile_DoorLintel');

  // Architectural Art Deco Brick Pilasters with Walnut Wainscot, EMT Conduit & Warm Brass Wall Sconces
  const pilasterSpecs: Array<[number, number]> = [
    [-interiorHalfW + 0.06, 2.55],
    [-interiorHalfW + 0.06, -1.05],
    [-interiorHalfW + 0.06, -4.55],
    [interiorHalfW - 0.06, 2.55],
    [interiorHalfW - 0.06, -1.05],
  ];
  pilasterSpecs.forEach(([px, pz], idx) => {
    const dir = px < 0 ? 1 : -1;
    addBox(archGroup, 0.24, ceilingY, 0.36, mats.brickWall, px, ceilingY * 0.5, pz, `Arch_Pilaster_${idx}`);
    addBox(archGroup, 0.28, 1.06, 0.4, mats.walnutSlat, px, 0.53, pz, `Arch_PilasterBase_${idx}`);
    addBox(archGroup, 0.3, 0.055, 0.42, mats.brushedBrass, px, 1.08, pz, `Arch_PilasterCap_${idx}`);
    // Exposed matte-black steel EMT electrical conduit rising cleanly from sconce to ceiling cornice
    const conduit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.011, 0.011, ceilingY - 2.52, 8),
      mats.matteBlackSteel,
    );
    conduit.position.set(px + dir * 0.135, 2.52 + (ceilingY - 2.52) * 0.5, pz);
    conduit.name = `WallSconce_Conduit_${idx}`;
    archGroup.add(conduit);
    // Brushed-brass baseboard duplex outlet plate on lower walnut wainscot
    addBox(archGroup, 0.012, 0.11, 0.072, mats.brushedBrass, px + dir * 0.145, 0.38, pz, `Pilaster_OutletPlate_${idx}`);
    // Warm Art Deco brass wall sconce cylinder with frosted glowing glass diffuser & soft halo
    addBox(archGroup, 0.04, 0.28, 0.11, mats.brushedBrass, px + dir * 0.14, 2.38, pz, `WallSconce_Plate_${idx}`);
    for (const cy of [-0.135, 0.135]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.024, 10), mats.brushedBrass);
      cap.position.set(px + dir * 0.19, 2.38 + cy, pz);
      archGroup.add(cap);
    }
    const sconceGlobe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.24, 10),
      mats.warmBulbEmissive,
    );
    sconceGlobe.position.set(px + dir * 0.19, 2.38, pz);
    sconceGlobe.name = `WallSconce_Bulb_${idx}`;
    archGroup.add(sconceGlobe);
    addWarmGlowHalo(archGroup, mats, px + dir * 0.21, 2.38, pz, 0.42, `WallSconce_Halo_${idx}`);
  });

  // Grand Overhead Art Deco Walnut & Matte-Steel Studio Archway separating Front Lounge from Main Tattoo Bays
  addBox(archGroup, intW, 0.34, 0.28, mats.darkWalnut, 0, ceilingY - 0.48, 2.55, 'Arch_OverheadStudioBeam');
  addBox(archGroup, intW, 0.035, 0.31, mats.matteBlackSteel, 0, ceilingY - 0.66, 2.55, 'Arch_OverheadSteelFlange');
  // Subtle glowing warm LED accent strips & brass soffit downlights along the archway
  for (let bx = -4.5; bx <= 4.5; bx += 2.25) {
    const dl = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 10), mats.warmBulbEmissive);
    dl.position.set(bx, ceilingY - 0.675, 2.55);
    archGroup.add(dl);
  }

  // Fluted-Glass & Slatted-Walnut Privacy Dividers separating Reception and the 4 Tattoo Bays
  const divWestMid = buildStationPrivacyPartition(mats, 2.7, 'Partition_WestStationsMid');
  divWestMid.position.set(-5.3, 0, -1.05);
  archGroup.add(divWestMid);

  const divEastMid = buildStationPrivacyPartition(mats, 2.7, 'Partition_EastStationsMid');
  divEastMid.position.set(5.3, 0, -1.05);
  archGroup.add(divEastMid);

  const divEastLounge = buildStationPrivacyPartition(mats, 2.8, 'Partition_EastLoungeToBay');
  divEastLounge.position.set(5.25, 0, 2.55);
  archGroup.add(divEastLounge);

  interiorRoot.add(archGroup);

  // ============================================================================
  // 2. EXPOSED INDUSTRIAL CEILING DECK, SPIRAL HVAC DUCTS, TRACK LIGHTS & FANS
  // ============================================================================
  addBox(ceilingDeckGroup, intW, 0.08, intD, mats.ceilingDeck, 0, ceilingY, 0, 'Ceiling_SteelDeck');

  // Exposed dark steel ceiling joists every 2.6m + recessed walnut acoustic slat coffer panels
  for (let z = -6.5; z <= 6.5; z += 2.6) {
    addBox(ceilingDeckGroup, intW, 0.22, 0.14, mats.matteBlackSteel, 0, ceilingY - 0.12, z, `Ceiling_Joist_${z.toFixed(1)}`);
  }
  for (const cz of [-2.6, 0.0, 2.6, 5.2]) {
    addBox(ceilingDeckGroup, intW - 0.6, 0.04, 1.95, mats.walnutSlat, 0, ceilingY - 0.055, cz, `Ceiling_AcousticCoffer_${cz.toFixed(1)}`);
    addBox(ceilingDeckGroup, intW - 0.6, 0.018, 0.035, mats.brushedBrass, 0, ceilingY - 0.075, cz - 0.96, `Ceiling_CofferTrimN_${cz.toFixed(1)}`);
    addBox(ceilingDeckGroup, intW - 0.6, 0.018, 0.035, mats.brushedBrass, 0, ceilingY - 0.075, cz + 0.96, `Ceiling_CofferTrimS_${cz.toFixed(1)}`);
  }

  // Twin Galvanized Spiral HVAC Air Ducts with flange seam collars, hangers & louvered supply diffusers
  for (const dx of [-2.4, 2.4]) {
    const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, intD - 1.0, 14), mats.spiralDuctSteel);
    duct.rotation.x = Math.PI / 2;
    duct.position.set(dx, ceilingY - 0.42, 0);
    duct.name = `Ceiling_SpiralHVACDuct_${dx > 0 ? 'East' : 'West'}`;
    ceilingDeckGroup.add(duct);

    // Ribbed galvanized duct flange seam collars every 2.0m
    for (let fz = -6.0; fz <= 6.0; fz += 2.0) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.014, 6, 16), mats.matteBlackSteel);
      collar.position.set(dx, ceilingY - 0.42, fz);
      ceilingDeckGroup.add(collar);
    }

    // Suspension straps & matte-black louvered supply diffuser grilles facing center aisle
    const innerDir = dx > 0 ? -1 : 1;
    for (const sz of [-5.2, -1.2, 2.8, 5.8]) {
      addBox(ceilingDeckGroup, 0.05, 0.44, 0.05, mats.matteBlackSteel, dx, ceilingY - 0.22, sz, `Duct_Hanger_${dx}_${sz}`);
      addBox(ceilingDeckGroup, 0.055, 0.14, 0.36, mats.matteBlackSteel, dx + innerDir * 0.23, ceilingY - 0.42, sz - 0.85, `Duct_DiffuserFrame_${dx}_${sz}`);
      for (let lv = -1; lv <= 1; lv++) {
        addBox(ceilingDeckGroup, 0.015, 0.018, 0.31, mats.stainlessSteel, dx + innerDir * 0.258, ceilingY - 0.42 + lv * 0.036, sz - 0.85, `Duct_DiffuserLouver_${dx}_${sz}_${lv}`);
      }
    }
  }

  // Exposed Matte-Black Overhead Fire Sprinkler Pipe & Brass Pendant Deflector Heads along ceiling center
  const sprinklerPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, intD - 1.2, 8), mats.matteBlackSteel);
  sprinklerPipe.rotation.x = Math.PI / 2;
  sprinklerPipe.position.set(0.0, ceilingY - 0.24, 0);
  sprinklerPipe.name = 'Ceiling_FireSprinklerPipe';
  ceilingDeckGroup.add(sprinklerPipe);
  for (let spz = -5.4; spz <= 5.4; spz += 2.7) {
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.07, 6), mats.brushedBrass);
    drop.position.set(0.0, ceilingY - 0.28, spz);
    ceilingDeckGroup.add(drop);
    const deflector = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.008, 8), mats.brushedBrass);
    deflector.position.set(0.0, ceilingY - 0.315, spz);
    ceilingDeckGroup.add(deflector);
  }

  // Black Track Lighting Rails with Gimbal Spotlights above Tattoo Bays & Flash Walls
  for (const tx of [-4.1, 0.0, 4.1]) {
    addBox(ceilingDeckGroup, 0.05, 0.04, 12.6, mats.matteBlackSteel, tx, ceilingY - 0.28, 0.2, `TrackRail_${tx}`);
    for (let tz = -4.2; tz <= 5.4; tz += 2.4) {
      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.14, 10), mats.matteBlackSteel);
      can.position.set(tx, ceilingY - 0.38, tz);
      can.rotation.x = 0.25;
      ceilingDeckGroup.add(can);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.015, 10), mats.warmBulbEmissive);
      lens.position.set(tx, ceilingY - 0.45, tz + 0.02);
      lens.rotation.x = 0.25;
      ceilingDeckGroup.add(lens);
    }
  }

  // Twin Spun-Brass Art Deco Pendants suspended directly over the Reception Counter
  const recShadePts = [
    new THREE.Vector2(0.238, 0.0),
    new THREE.Vector2(0.252, 0.0),
    new THREE.Vector2(0.245, 0.012),
    new THREE.Vector2(0.205, 0.075),
    new THREE.Vector2(0.135, 0.145),
    new THREE.Vector2(0.068, 0.195),
    new THREE.Vector2(0.042, 0.22),
  ];
  const recShadeGeo = new THREE.LatheGeometry(recShadePts, 28);
  const recInnerPts = [
    new THREE.Vector2(0.04, 0.205),
    new THREE.Vector2(0.13, 0.135),
    new THREE.Vector2(0.234, 0.004),
  ];
  const recInnerGeo = new THREE.LatheGeometry(recInnerPts, 24);
  for (const px of [-3.6, -2.0]) {
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 16), mats.brushedBrass);
    canopy.position.set(px, ceilingY - 0.06, 4.35);
    ceilingDeckGroup.add(canopy);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.15, 8), mats.matteBlackSteel);
    cord.position.set(px, ceilingY - 0.62, 4.35);
    ceilingDeckGroup.add(cord);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.052, 0.08, 16), mats.brushedBrass);
    collar.position.set(px, ceilingY - 1.02, 4.35);
    ceilingDeckGroup.add(collar);
    const shade = new THREE.Mesh(recShadeGeo, mats.brushedBrass);
    shade.position.set(px, ceilingY - 1.25, 4.35);
    ceilingDeckGroup.add(shade);
    const liner = new THREE.Mesh(recInnerGeo, mats.ceramicCream);
    liner.position.set(px, ceilingY - 1.25, 4.35);
    ceilingDeckGroup.add(liner);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), mats.warmBulbEmissive);
    bulb.position.set(px, ceilingY - 1.22, 4.35);
    ceilingDeckGroup.add(bulb);
    addWarmGlowHalo(ceilingDeckGroup, mats, px, ceilingY - 1.24, 4.35, 0.56, `ReceptionPendant_Halo_${px}`);
  }

  // Dedicated Sculptural Spun-Brass Dome Pendant suspended over the Center Merch Display Island
  {
    const mx = 0.75;
    const mz = 3.65;
    const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.035, 16), mats.brushedBrass);
    canopy.position.set(mx, ceilingY - 0.06, mz);
    ceilingDeckGroup.add(canopy);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 1.18, 10), mats.matteBlackSteel);
    rod.position.set(mx, ceilingY - 0.64, mz);
    ceilingDeckGroup.add(rod);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.09, 16), mats.copperMetallic);
    collar.position.set(mx, ceilingY - 1.18, mz);
    ceilingDeckGroup.add(collar);
    const domePts = [
      new THREE.Vector2(0.258, 0.0),
      new THREE.Vector2(0.275, 0.0),
      new THREE.Vector2(0.268, 0.015),
      new THREE.Vector2(0.242, 0.112),
      new THREE.Vector2(0.185, 0.195),
      new THREE.Vector2(0.115, 0.242),
      new THREE.Vector2(0.048, 0.26),
    ];
    const dome = new THREE.Mesh(new THREE.LatheGeometry(domePts, 28), mats.brushedBrass);
    dome.position.set(mx, ceilingY - 1.46, mz);
    dome.name = 'MerchIsland_BrassDomePendant';
    ceilingDeckGroup.add(dome);
    const domeLiner = new THREE.Mesh(
      new THREE.LatheGeometry(
        [
          new THREE.Vector2(0.046, 0.248),
          new THREE.Vector2(0.175, 0.185),
          new THREE.Vector2(0.252, 0.008),
        ],
        24,
      ),
      mats.ceramicCream,
    );
    domeLiner.position.set(mx, ceilingY - 1.46, mz);
    ceilingDeckGroup.add(domeLiner);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 10), mats.warmBulbEmissive);
    bulb.position.set(mx, ceilingY - 1.38, mz);
    ceilingDeckGroup.add(bulb);
    addWarmGlowHalo(ceilingDeckGroup, mats, mx, ceilingY - 1.4, mz, 0.64, 'MerchIsland_PendantHalo');
  }

  // Crisp Surgical LED Panel Ceiling Light inside Sterile / Autoclave Room
  addBox(ceilingDeckGroup, 1.9, 0.06, 1.1, mats.matteBlackSteel, 3.7, ceilingY - 0.12, -6.1, 'Sterile_CeilingPanelFrame');
  addBox(ceilingDeckGroup, 1.8, 0.03, 1.0, mats.sterilePanelEmissive, 3.7, ceilingY - 0.15, -6.1, 'Sterile_CeilingPanelEmissive');

  // Draped Warm Edison Festoon String Bulbs crisscrossing above the Tattoo Floor for cozy GTA 6 parlor atmosphere
  const festoonSpans: Array<[number, number, number, number]> = [
    [-4.2, 2.35, 4.2, 1.25],
    [-4.2, -0.45, 4.2, -1.55],
    [-4.2, -3.15, 3.6, -4.15],
  ];
  festoonSpans.forEach(([x0, z0, x1, z1], idx) => {
    const pts: THREE.Vector3[] = [];
    const steps = 9;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const sag = Math.sin(t * Math.PI) * 0.32;
      pts.push(new THREE.Vector3(x0 + (x1 - x0) * t, ceilingY - 0.56 - sag, z0 + (z1 - z0) * t));
    }
    const wire = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.008, 5, false),
      mats.matteBlackSteel,
    );
    wire.name = `Ceiling_FestoonWire_${idx}`;
    ceilingDeckGroup.add(wire);
    for (let i = 1; i < steps; i++) {
      const p = pts[i];
      const edison = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), mats.warmBulbEmissive);
      edison.position.set(p.x, p.y - 0.045, p.z);
      ceilingDeckGroup.add(edison);
    }
  });

  // Two Matte-Black Vintage Industrial Ceiling Fans down center aisle
  const fanFront = buildCeilingFan(mats, 'CeilingFan_FrontLounge');
  fanFront.position.set(0.3, ceilingY - 0.06, 4.85);
  ceilingDeckGroup.add(fanFront);

  const fanMid = buildCeilingFan(mats, 'CeilingFan_MainBay');
  fanMid.position.set(0.0, ceilingY - 0.06, -1.1);
  ceilingDeckGroup.add(fanMid);

  interiorRoot.add(ceilingDeckGroup);

  // ============================================================================
  // 3. FOUR ARTIST WORKSTATIONS + STENCIL DESK + AUTOCLAVE STERILE ROOM
  // ============================================================================
  const stationLayouts: Array<{ idx: number; x: number; z: number; side: 'east' | 'west' }> = [
    { idx: 1, x: -5.42, z: 0.72, side: 'east' },
    { idx: 2, x: -5.42, z: -2.85, side: 'east' },
    { idx: 3, x: 5.42, z: 0.72, side: 'west' },
    { idx: 4, x: 5.42, z: -2.85, side: 'west' },
  ];
  for (const s of stationLayouts) {
    const station = buildArtistWorkstation(mats, s.idx, s.side);
    station.position.set(s.x, 0, s.z);
    stationsAndGearGroup.add(station);
  }

  // Custom Design & Stencil Drafting Desk in Rear-West corner
  const stencilDesk = buildStencilDraftingDesk(mats);
  stencilDesk.position.set(-4.35, 0, -6.65);
  stationsAndGearGroup.add(stencilDesk);

  // Autoclave & Sterilization Medical Counter in Rear-East Sterile Room
  const autoclaveBench = buildAutoclaveSterileBench(mats);
  autoclaveBench.position.set(4.1, 0, -7.25);
  stationsAndGearGroup.add(autoclaveBench);

  // Sterile Room Right (East) Wall Balance: OSHA First Aid & Eyewash Station Cabinet + Spore-Test Log Clipboard
  {
    const ex = interiorHalfW - 0.04;
    const osha = new THREE.Group();
    osha.name = 'Sterile_RightWall_OSHACabinet';
    osha.position.set(ex, 1.88, -6.15);
    osha.rotation.y = -Math.PI / 2;
    // Crisp clinical enameled ANSI Z308.1 OSHA First Aid wall cabinet with printed door graphic & stainless trim
    addBox(osha, 0.46, 0.56, 0.14, mats.sterileCabinetWhite, 0, 0, 0.07, 'OSHA_CabinetBody');
    const oshaDoor = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.54), mats.oshaFirstAidMat);
    oshaDoor.position.set(0, 0, 0.142);
    oshaDoor.name = 'OSHA_CabinetDoorGraphic';
    osha.add(oshaDoor);
    addBox(osha, 0.48, 0.025, 0.15, mats.stainlessSteel, 0, 0.285, 0.07, 'OSHA_TopTrim');
    addBox(osha, 0.48, 0.025, 0.15, mats.stainlessSteel, 0, -0.285, 0.07, 'OSHA_BotTrim');
    addBox(osha, 0.022, 0.085, 0.026, mats.chrome, 0.215, 0, 0.146, 'OSHA_Latch');
    // Emergency Eyewash Dual-Bottle Wall Cradle with printed OSHA safety placard & contoured saline bottles
    addBox(osha, 0.4, 0.3, 0.022, mats.palmFrond, 0, -0.52, 0.015, 'Eyewash_Backplate');
    const eyewashSign = new THREE.Mesh(new THREE.PlaneGeometry(0.39, 0.29), mats.eyewashSignMat);
    eyewashSign.position.set(0, -0.52, 0.027);
    eyewashSign.name = 'Eyewash_SafetySign';
    osha.add(eyewashSign);
    addBox(osha, 0.34, 0.022, 0.11, mats.sterileCabinetWhite, 0, -0.635, 0.06, 'Eyewash_Shelf');
    for (const bx of [-0.085, 0.085]) {
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.175, 14), mats.sterileCabinetWhite);
      bottle.position.set(bx, -0.53, 0.065);
      osha.add(bottle);
      const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.032, 0.024, 12), mats.sterileCabinetWhite);
      shoulder.position.set(bx, -0.432, 0.065);
      osha.add(shoulder);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.015, 0.036, 12), mats.palmFrond);
      cup.position.set(bx, -0.404, 0.065);
      osha.add(cup);
    }
    // Framed Stainless Spore-Test Sterilization Log Clipboard hung cleanly beside cabinet
    addBox(osha, 0.28, 0.38, 0.016, mats.matteBlackSteel, -0.56, -0.04, 0.014, 'Sterile_LogBoard');
    addBox(osha, 0.24, 0.32, 0.008, mats.healthLicense, -0.56, -0.055, 0.024, 'Sterile_LogSheet');
    addBox(osha, 0.1, 0.035, 0.024, mats.chrome, -0.56, 0.135, 0.026, 'Sterile_LogClip');
    stationsAndGearGroup.add(osha);
  }

  interiorRoot.add(stationsAndGearGroup);

  // ============================================================================
  // 4. RECEPTION COUNTER, WAITING LOUNGE & DENSE FRAMED FLASH WALL GALLERIES
  // ============================================================================
  const reception = buildReceptionCounter(mats);
  reception.position.set(-2.95, 0, 4.35);
  flashAndDecorGroup.add(reception);

  const lounge = buildWaitingLoungeSet(mats);
  lounge.position.set(5.75, 0, 5.15);
  flashAndDecorGroup.add(lounge);

  // Custom Heavy Rubber Entry Door Mat inside front vestibule
  const entryMat = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.014, 1.15), mats.entryRugMat);
  entryMat.position.set(0.0, 0.008, 6.45);
  entryMat.receiveShadow = true;
  entryMat.name = 'Decor_ViceInkEntryMat';
  flashAndDecorGroup.add(entryMat);

  // Antique Hand-Knotted Persian Center-Aisle Runner Rug with natural woven linen fringe ends
  const aisleRunner = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.014, 5.75), mats.aisleRunnerMat);
  aisleRunner.position.set(0.0, 0.008, -0.75);
  aisleRunner.receiveShadow = true;
  aisleRunner.name = 'Decor_CenterAisleRunnerRug';
  flashAndDecorGroup.add(aisleRunner);
  for (const rfz of [-3.655, 2.155]) {
    addBox(flashAndDecorGroup, 1.82, 0.005, 0.065, mats.linenThrow, 0.0, 0.005, rfz, `Decor_RunnerFringe_${rfz}`);
  }

  // Center-Front Illuminated Merch & Aftercare Display Island (walnut slats, glass showcase, tees, caps, balms)
  const merchIsland = buildParlorMerchIsland(mats);
  merchIsland.position.set(0.75, 0, 3.65);
  merchIsland.rotation.y = -0.14;
  flashAndDecorGroup.add(merchIsland);

  // Iconic "$100 GET WHAT YOU GET" Tattoo Capsule Gumball Machine right near Reception!
  const gwyg = buildGetWhatYouGetMachine(mats);
  gwyg.position.set(-1.12, 0, 4.48);
  gwyg.rotation.y = 0.25;
  flashAndDecorGroup.add(gwyg);

  // Illuminated Client Beverage Mini-Fridge angled cleanly toward the parlor aisle so drinks glow through glass
  const cooler = buildBeverageCooler(mats);
  cooler.position.set(3.55, 0, 3.05);
  cooler.rotation.y = -Math.PI * 0.42;
  flashAndDecorGroup.add(cooler);

  // Mid-Century Walnut Vinyl Turntable Console & Record Collection near front-east lounge window
  const vinylConsole = buildVinylTurntableConsole(mats);
  vinylConsole.position.set(4.55, 0, 7.12);
  vinylConsole.rotation.y = Math.PI;
  flashAndDecorGroup.add(vinylConsole);

  // Custom Wall-Mounted Coral-Sunburst Electric Guitar beside the rear stencil gallery
  const wallGuitar = buildWallElectricGuitar(mats);
  wallGuitar.position.set(-2.22, 2.15, -interiorHalfD + 0.06);
  wallGuitar.rotation.z = -0.14;
  flashAndDecorGroup.add(wallGuitar);

  // Full-Length Brass-Framed Client Tattoo Check Mirror standing near rear consultation bay
  {
    const fm = new THREE.Group();
    fm.name = 'Decor_ClientFullLengthMirror';
    fm.position.set(-2.58, 0, -interiorHalfD + 0.24);
    fm.rotation.set(-0.08, 0.22, 0);
    addBox(fm, 0.72, 1.88, 0.045, mats.matteBlackSteel, 0, 0.94, 0, 'FullMirror_OuterFrame');
    addBox(fm, 0.67, 1.83, 0.03, mats.brushedBrass, 0, 0.94, 0.012, 'FullMirror_BrassInlay');
    addBox(fm, 0.62, 1.78, 0.016, mats.mirrorGlass, 0, 0.94, 0.022, 'FullMirror_Glass');
    addBox(fm, 0.74, 0.03, 0.09, mats.brushedBrass, 0, 0.015, 0.02, 'FullMirror_BaseShoe');
    flashAndDecorGroup.add(fm);
  }

  // Framed Parlor Rates & Piercing Menu Board behind reception counter (clear of pilaster at z=2.55)
  addBox(flashAndDecorGroup, 0.04, 0.96, 0.78, mats.brushedBrass, -interiorHalfW + 0.04, 2.02, 3.22, 'RatesBoard_Frame');
  const ratesPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.88), mats.priceBoardMat);
  ratesPlane.rotation.y = Math.PI / 2;
  ratesPlane.position.set(-interiorHalfW + 0.065, 2.02, 3.22);
  ratesPlane.name = 'RatesBoard_Face';
  flashAndDecorGroup.add(ratesPlane);

  // Twin Custom Painted Skate Decks mounted vertically as wall art near Stencil Corner
  for (const [idx, sz] of [
    [1, -5.2],
    [2, -5.68],
  ] as const) {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.86, 0.24), mats.skateDeckMat);
    deck.position.set(-interiorHalfW + 0.05, 2.15, sz);
    deck.rotation.x = idx === 1 ? 0.05 : -0.05;
    deck.name = `Decor_ViceSkateDeck_0${idx}`;
    flashAndDecorGroup.add(deck);
  }

  // Framed Health Dept License & Sanitation Certificates on West wall behind reception
  for (const [idx, lz] of [
    [1, 4.18],
    [2, 5.02],
  ] as const) {
    addBox(flashAndDecorGroup, 0.04, 0.56, 0.74, mats.darkWalnut, -interiorHalfW + 0.04, 1.92, lz, `HealthCert_Frame_${idx}`);
    const cert = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.48), mats.healthLicense);
    cert.rotation.y = Math.PI / 2;
    cert.position.set(-interiorHalfW + 0.065, 1.92, lz);
    flashAndDecorGroup.add(cert);
  }

  // Dense Salon-Style Framed Tattoo Flash Art Galleries using all 12 unique hand-painted museum prints!
  // West wall front reception gallery (3x2 = 6 sheets: 0..5)
  const flashWestFront = buildFramedFlashCluster(mats, 3, 2, 0, 'FlashWall_WestReception');
  flashWestFront.position.set(-interiorHalfW + 0.04, 2.08, 6.15);
  flashWestFront.rotation.y = Math.PI / 2;
  flashAndDecorGroup.add(flashWestFront);

  // West wall above Bay divider / between Station 1 & 2 (3x2 = 6 sheets: 6..11)
  const flashWestMid = buildFramedFlashCluster(mats, 3, 2, 6, 'FlashWall_WestBayMid');
  flashWestMid.position.set(-interiorHalfW + 0.04, 2.15, -1.05);
  flashWestMid.rotation.y = Math.PI / 2;
  flashAndDecorGroup.add(flashWestMid);

  // East wall flanking the Neon Feature Wall in Waiting Lounge (8 completely unique prints: 0..3 & 6..9!)
  const flashEastLoungeN = buildFramedFlashCluster(mats, 2, 2, 0, 'FlashWall_EastLoungeNorth');
  flashEastLoungeN.position.set(interiorHalfW - 0.04, 2.08, 3.35);
  flashEastLoungeN.rotation.y = -Math.PI / 2;
  flashAndDecorGroup.add(flashEastLoungeN);

  const flashEastLoungeS = buildFramedFlashCluster(mats, 2, 2, 6, 'FlashWall_EastLoungeSouth');
  flashEastLoungeS.position.set(interiorHalfW - 0.04, 2.08, 6.85);
  flashEastLoungeS.rotation.y = -Math.PI / 2;
  flashAndDecorGroup.add(flashEastLoungeS);

  // East wall mid-bay gallery (3x2 = 6 sheets: 3..8)
  const flashEastMid = buildFramedFlashCluster(mats, 3, 2, 3, 'FlashWall_EastBayMid');
  flashEastMid.position.set(interiorHalfW - 0.04, 2.18, -1.05);
  flashEastMid.rotation.y = -Math.PI / 2;
  flashAndDecorGroup.add(flashEastMid);

  // Rear-West wall above Stencil Drafting Desk (4x2 = 8 sheets: 4..11)
  const flashRearStencil = buildFramedFlashCluster(mats, 4, 2, 4, 'FlashWall_RearStencil');
  flashRearStencil.position.set(-4.35, 2.25, -interiorHalfD + 0.04);
  flashAndDecorGroup.add(flashRearStencil);

  // Rear-Center Walnut Display Shelves & Sculpted Parlor Collectibles
  addBox(flashAndDecorGroup, 2.38, 0.055, 0.28, mats.darkWalnut, -0.75, 1.38, -interiorHalfD + 0.16, 'RearWall_CollectibleShelf');
  addBox(flashAndDecorGroup, 2.38, 0.055, 0.28, mats.darkWalnut, -0.75, 0.96, -interiorHalfD + 0.16, 'RearWall_LowerShelf');
  for (const bx of [-1.68, -0.75, 0.18]) {
    addBox(flashAndDecorGroup, 0.032, 0.14, 0.22, mats.brushedBrass, bx, 1.29, -interiorHalfD + 0.14, `RearShelf_BracketTop_${bx}`);
    addBox(flashAndDecorGroup, 0.032, 0.14, 0.22, mats.brushedBrass, bx, 0.87, -interiorHalfD + 0.14, `RearShelf_BracketBot_${bx}`);
  }

  // 1. Sculpted Ceramic Anatomical Skull Bust on Walnut Plinth
  {
    const sz = -interiorHalfD + 0.17;
    const sx = -1.68;
    addBox(flashAndDecorGroup, 0.16, 0.035, 0.15, mats.darkWalnut, sx, 1.425, sz, 'RearShelf_SkullPlinth');
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), mats.ceramicCream);
    cranium.scale.set(0.92, 1.06, 1.05);
    cranium.position.set(sx, 1.545, sz);
    cranium.name = 'RearShelf_Curio_Skull';
    flashAndDecorGroup.add(cranium);
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.078, 0.055, 0.07), mats.ceramicCream);
    jaw.position.set(sx, 1.472, sz + 0.02);
    flashAndDecorGroup.add(jaw);
    for (const ex of [-0.026, 0.026]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.017, 8, 6), mats.matteBlackSteel);
      eye.position.set(sx + ex, 1.535, sz + 0.062);
      flashAndDecorGroup.add(eye);
    }
  }

  // 2. Brushed-Brass Tattoo Convention "Best in Show" Trophy on Marble Base
  {
    const tx = -1.28;
    const tz = -interiorHalfD + 0.17;
    addBox(flashAndDecorGroup, 0.11, 0.045, 0.11, mats.matteBlackSteel, tx, 1.43, tz, 'RearShelf_TrophyBase');
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.026, 0.08, 10), mats.brushedBrass);
    stem.position.set(tx, 1.49, tz);
    flashAndDecorGroup.add(stem);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.022, 0.095, 12), mats.brushedBrass);
    cup.position.set(tx, 1.565, tz);
    cup.name = 'RearShelf_Curio_AwardTrophy';
    flashAndDecorGroup.add(cup);
    const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), mats.copperMetallic);
    crest.scale.set(0.7, 1.45, 0.4);
    crest.position.set(tx, 1.635, tz);
    flashAndDecorGroup.add(crest);
  }

  // 3. Stacked Hardcover Tattoo Art Monographs (Upper Shelf)
  addBox(flashAndDecorGroup, 0.24, 0.032, 0.18, mats.oxbloodLeather, -0.84, 1.425, -interiorHalfD + 0.17, 'RearShelf_BookStack_0');
  addBox(flashAndDecorGroup, 0.22, 0.03, 0.17, mats.tealTile, -0.85, 1.456, -interiorHalfD + 0.17, 'RearShelf_BookStack_1', 0, 0.08, 0);
  addBox(flashAndDecorGroup, 0.2, 0.028, 0.16, mats.ceramicCream, -0.83, 1.485, -interiorHalfD + 0.17, 'RearShelf_BookStack_2', 0, -0.06, 0);

  // 4. Miniature Brass-Framed Flash Print on Easel
  {
    const fx = -0.4;
    const fz = -interiorHalfD + 0.17;
    addBox(flashAndDecorGroup, 0.19, 0.24, 0.018, mats.brushedBrass, fx, 1.525, fz, 'RearShelf_MiniFrame', -0.14, -0.12, 0);
    const miniArt = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.21), mats.flashMaterials[2]);
    miniArt.position.set(fx + 0.002, 1.525, fz + 0.011);
    miniArt.rotation.set(-0.14, -0.12, 0);
    flashAndDecorGroup.add(miniArt);
  }

  // 5. Trio of Amber & Cobalt Apothecary Bottles with Cork Stoppers
  for (const [idx, ox, h, rad, mat] of [
    [0, -0.08, 0.18, 0.036, mats.copperMetallic],
    [1, 0.02, 0.14, 0.03, mats.inkBottleMaterials[1]],
    [2, 0.1, 0.16, 0.032, mats.inkBottleMaterials[4]],
  ] as const) {
    const bz = -interiorHalfD + 0.16 + (idx === 1 ? 0.035 : -0.01);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.85, rad, h, 10), mat);
    body.position.set(ox, 1.408 + h * 0.5, bz);
    body.name = `RearShelf_Apothecary_${idx}`;
    flashAndDecorGroup.add(body);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.42, rad * 0.48, 0.035, 8), mat);
    neck.position.set(ox, 1.408 + h + 0.015, bz);
    flashAndDecorGroup.add(neck);
    const cork = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.36, rad * 0.32, 0.022, 8), mats.darkWalnut);
    cork.position.set(ox, 1.408 + h + 0.038, bz);
    flashAndDecorGroup.add(cork);
  }

  // 6. Fluted Cream Ceramic Pot with Trailing Pothos Foliage draping off Shelf Edge
  {
    const px = 0.3;
    const pz = -interiorHalfD + 0.17;
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.13, 12), mats.ceramicCream);
    pot.position.set(px, 1.472, pz);
    pot.name = 'RearShelf_Curio_TrailingPot';
    flashAndDecorGroup.add(pot);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const lf = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.11, 5), mats.palmFrond);
      lf.scale.set(1.0, 1.0, 0.25);
      lf.position.set(px + Math.cos(a) * 0.065, 1.545 + (i % 2) * 0.02, pz + Math.sin(a) * 0.065);
      lf.rotation.set(Math.sin(a) * 0.7, -a, -Math.cos(a) * 0.7);
      flashAndDecorGroup.add(lf);
    }
    // Cascading vine tendrils down the front of the walnut shelf
    for (let v = 0; v < 4; v++) {
      const vl = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 5), mats.palmFrond);
      vl.scale.set(1.0, 1.0, 0.24);
      vl.position.set(px + (v - 1.5) * 0.035, 1.44 - v * 0.055, pz + 0.1 + v * 0.012);
      vl.rotation.set(2.35, v * 0.5, 0.25);
      flashAndDecorGroup.add(vl);
    }
  }

  // Lower Shelf Styling: Standing Art Books, Rolled Flash Scrolls & Brass Bookend
  for (let b = 0; b < 7; b++) {
    const bh = 0.21 + (b % 3) * 0.035;
    const bMat = b % 3 === 0 ? mats.oxbloodLeather : b % 3 === 1 ? mats.matteBlackSteel : mats.ceramicCream;
    addBox(flashAndDecorGroup, 0.036, bh, 0.19, bMat, -1.62 + b * 0.044, 0.988 + bh * 0.5, -interiorHalfD + 0.17, `RearLowerShelf_Book_${b}`);
  }
  addBox(flashAndDecorGroup, 0.04, 0.14, 0.14, mats.brushedBrass, -1.28, 1.058, -interiorHalfD + 0.17, 'RearLowerShelf_BrassBookend');
  for (let s = 0; s < 3; s++) {
    const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 10), mats.stuccoCream);
    scroll.rotation.z = Math.PI / 2;
    scroll.rotation.y = (s - 1) * 0.06;
    scroll.position.set(-0.62, 1.012 + (s === 2 ? 0.038 : 0), -interiorHalfD + 0.14 + (s % 2) * 0.05);
    flashAndDecorGroup.add(scroll);
  }
  addBox(flashAndDecorGroup, 0.28, 0.13, 0.2, mats.walnutSlat, 0.06, 1.053, -interiorHalfD + 0.17, 'RearLowerShelf_ArchiveBox');
  addBox(flashAndDecorGroup, 0.06, 0.025, 0.02, mats.brushedBrass, 0.06, 1.06, -interiorHalfD + 0.275, 'RearLowerShelf_ArchivePull');

  interiorRoot.add(flashAndDecorGroup);

  // ============================================================================
  // 5. INTERIOR NEON FEATURE WALL & ACCENT LIGHTING TUBES
  // ============================================================================
  const featureNeon = buildInteriorFeatureNeon(mats);
  featureNeon.position.set(interiorHalfW - 0.04, 2.22, 5.15);
  featureNeon.rotation.y = -Math.PI / 2;
  neonInteriorGroup.add(featureNeon);

  // Rear-Center Hero "VICE INK · STAY GOLD" Neon Sign anchoring the Main Tattoo Bay sightline!
  const rearHeroNeon = buildInteriorFeatureNeon(mats);
  rearHeroNeon.name = 'Neon_RearBayHeroSign';
  rearHeroNeon.position.set(-0.75, 2.48, -interiorHalfD + 0.05);
  neonInteriorGroup.add(rearHeroNeon);

  // Subtle cyan & pink neon under-counter cove glow strip beneath reception brass overhang
  const counterStrip = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.024, 0.024), mats.neonSecondary);
  counterStrip.position.set(-2.95, 1.0, 4.77);
  counterStrip.name = 'Neon_ReceptionUnderCounterStrip';
  neonInteriorGroup.add(counterStrip);

  // Neon "STERILE" clinical cyan bar above autoclave room entrance
  const sterileBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.032, 0.032), mats.neonSecondary);
  sterileBar.position.set(1.68, 2.66, -4.5);
  sterileBar.name = 'Neon_SterileRoomDoorBar';
  neonInteriorGroup.add(sterileBar);

  interiorRoot.add(neonInteriorGroup);

  return {
    interiorRoot,
    ceilingDeckGroup,
    stationsAndGearGroup,
    flashAndDecorGroup,
    neonInteriorGroup,
  };
}
