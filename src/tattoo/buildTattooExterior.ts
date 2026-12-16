import * as THREE from 'three';
import { TATTOO_DIMS } from './tattooShopSpecs';
import { TattooShopMaterials } from './tattooShopMaterials';
import {
  buildParkedCruiserBike,
  buildSidewalkChalkboard,
  buildVicePalmTree,
  buildViceRetroCoupe,
  buildViceStreetlamp,
} from './buildTattooProps';

export interface BuiltTattooExterior {
  shellGroup: THREE.Group;
  frontFacadeGroup: THREE.Group;
  roofGroup: THREE.Group;
  neonExteriorGroup: THREE.Group;
  streetContextGroup: THREE.Group;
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

/**
 * Builds the iconic vertical Art Deco Miami / Leonida Neon Blade Sign ("TATTOOS")
 * with riveted teal enamel steel housing, chrome speedlines, chasing marquee bulbs,
 * and bent 3D neon tube accents!
 */
function buildVerticalNeonBladeSign(mats: TattooShopMaterials): THREE.Group {
  const sign = new THREE.Group();
  sign.name = 'Neon_VerticalBladeSign_Tattoos';

  // Main double-sided vertical enamel steel blade cabinet
  addBox(sign, 0.24, 3.45, 1.05, mats.bladeEnamel, 0, 0, 0, 'Blade_SteelCabinet');
  // Stepped Art Deco chrome top & bottom finials
  addBox(sign, 0.28, 0.14, 1.14, mats.chrome, 0, 1.78, 0, 'Blade_TopCap');
  addBox(sign, 0.22, 0.22, 0.72, mats.chrome, 0, 1.94, 0, 'Blade_TopFinial');
  addBox(sign, 0.28, 0.14, 1.14, mats.chrome, 0, -1.78, 0, 'Blade_BottomCap');

  // Heavy steel wall mount brackets & diagonal tension guy-rods
  for (const by of [-1.25, 1.25]) {
    addBox(sign, 0.08, 0.08, 0.9, mats.matteBlackSteel, 0, by, -0.82, 'Blade_WallBracket');
  }

  // Dual crisp illuminated "T A T T O O S" Art Deco enamel sign faces + glowing 3D cyan perimeter tubes
  for (const sx of [-0.125, 0.125]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 3.26), mats.bladeSignMat);
    face.position.set(sx, 0, 0);
    face.rotation.y = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    face.name = sx > 0 ? 'Blade_SignFaceEast' : 'Blade_SignFaceWest';
    sign.add(face);

    // Outer cyan perimeter neon tubes
    const vTube1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.3, 8), mats.neonSecondary);
    vTube1.position.set(sx * 1.15, 0, 0.49);
    sign.add(vTube1);

    const vTube2 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.3, 8), mats.neonSecondary);
    vTube2.position.set(sx * 1.15, 0, -0.49);
    sign.add(vTube2);
  }

  // Front nose vertical chasing incandescent marquee bulbs
  for (let b = 0; b < 11; b++) {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mats.warmBulbEmissive);
    bulb.position.set(0, -1.5 + b * 0.3, 0.555);
    bulb.name = `Blade_MarqueeBulb_${b}`;
    sign.add(bulb);
  }

  return sign;
}

/**
 * Builds the Front Art Deco Neon Facade Header ("VICE INK" sculptural glowing Art Deco sign
 * + storefront window neon art: OPEN sign + glowing crossed dagger/rose neon).
 */
function buildFacadeNeonSignage(mats: TattooShopMaterials): THREE.Group {
  const neon = new THREE.Group();
  neon.name = 'Neon_ExteriorSignage';

  const frontZ = TATTOO_DIMS.halfD;

  // 1. Vertical Blade Sign cantilevered on the East pilaster
  const blade = buildVerticalNeonBladeSign(mats);
  blade.position.set(5.85, 4.15, frontZ + 0.92);
  neon.add(blade);

  // 2. Art Deco horizontal neon speedline strips wrapping the upper coral parapet
  for (const [sy, mat, len] of [
    [4.28, mats.neonSecondary, 13.4],
    [5.44, mats.neonPrimary, 7.6],
  ] as const) {
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, len, 10), mat);
    tube.rotation.z = Math.PI / 2;
    tube.position.set(0, sy, frontZ + 0.24);
    tube.name = `Facade_NeonSpeedline_${sy.toFixed(2)}`;
    neon.add(tube);
  }

  // 3. Central Illuminated Art Deco Marquee Sign Box ("VICE INK · CUSTOM TATTOOS · BODY PIERCING")
  addBox(neon, 6.45, 1.06, 0.24, mats.charcoalTrim, 0, 4.86, frontZ + 0.16, 'SignBox_MainHeader');
  addBox(neon, 6.52, 0.06, 0.28, mats.brushedBrass, 0, 5.4, frontZ + 0.17, 'SignBox_BrassTopTrim');
  addBox(neon, 6.52, 0.06, 0.28, mats.brushedBrass, 0, 4.32, frontZ + 0.17, 'SignBox_BrassBotTrim');
  const marqueeFace = new THREE.Mesh(new THREE.PlaneGeometry(6.24, 0.94), mats.facadeMarqueeMat);
  marqueeFace.position.set(0, 4.86, frontZ + 0.292);
  marqueeFace.name = 'SignBox_ViceInkMarqueeFace';
  neon.add(marqueeFace);

  // Framing 3D glowing cyan halo tubes around header marquee
  const hTop = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 6.48, 8), mats.neonSecondary);
  hTop.rotation.z = Math.PI / 2;
  hTop.position.set(0, 5.38, frontZ + 0.31);
  neon.add(hTop);
  const hBot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 6.48, 8), mats.neonSecondary);
  hBot.rotation.z = Math.PI / 2;
  hBot.position.set(0, 4.34, frontZ + 0.31);
  neon.add(hBot);

  // 4. Hung Storefront Window Neon Signs (visible from street AND interior with real steel mounting frames & chains!)
  // Left window: Cyan diamond + pink "OPEN" bar neon on matte-black frame
  const winL = new THREE.Group();
  winL.name = 'WindowNeon_OpenLeft';
  winL.position.set(-4.2, 2.38, frontZ - 0.18);
  addBox(winL, 0.16, 0.07, 0.06, mats.matteBlackSteel, 0, 0.41, 0, 'WinL_Transformer');
  for (const cx of [-0.18, 0.18]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.05, 6), mats.brushedBrass);
    chain.position.set(cx, 0.88, 0);
    winL.add(chain);
  }
  const diaL = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.016, 10, 4), mats.neonSecondary);
  winL.add(diaL);
  addBox(winL, 0.5, 0.048, 0.02, mats.neonPrimary, 0, 0.05, 0.018, 'WinL_OpenBar1');
  addBox(winL, 0.34, 0.04, 0.02, mats.neonAccent, 0, -0.07, 0.018, 'WinL_OpenBar2');
  neon.add(winL);

  // Right window: Sculpted Art Deco Neon Halo, Traditional Dagger & Rose Emblem with steel mount & brass chains
  const winR = new THREE.Group();
  winR.name = 'WindowNeon_EmblemRight';
  winR.position.set(4.2, 2.38, frontZ - 0.18);
  addBox(winR, 0.16, 0.07, 0.06, mats.matteBlackSteel, 0, 0.44, 0, 'WinR_Transformer');
  addBox(winR, 0.62, 0.018, 0.018, mats.matteBlackSteel, 0, 0.0, -0.024, 'WinR_MountCrossH');
  addBox(winR, 0.018, 0.72, 0.018, mats.matteBlackSteel, 0, 0.0, -0.024, 'WinR_MountCrossV');
  for (const cx of [-0.22, 0.22]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1.02, 6), mats.brushedBrass);
    chain.position.set(cx, 0.88, 0);
    winR.add(chain);
  }
  const ringR = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.015, 10, 28), mats.neonPrimary);
  winR.add(ringR);
  const innerRingR = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.008, 8, 24), mats.neonSecondary);
  winR.add(innerRingR);
  // Sculpted vertical traditional dagger + crossguard + pommel + rose center jewel
  const bladeNeon = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.54, 4), mats.neonSecondary);
  bladeNeon.position.set(0, -0.08, 0.012);
  bladeNeon.rotation.z = Math.PI;
  winR.add(bladeNeon);
  const hiltNeon = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 8), mats.neonAccent);
  hiltNeon.position.set(0, 0.25, 0.012);
  winR.add(hiltNeon);
  const guardNeon = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 8), mats.neonAccent);
  guardNeon.rotation.z = Math.PI / 2;
  guardNeon.position.set(0, 0.16, 0.012);
  winR.add(guardNeon);
  const roseCenter = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.014, 8, 16), mats.neonPrimary);
  roseCenter.position.set(0, 0.0, 0.022);
  winR.add(roseCenter);
  neon.add(winR);

  return neon;
}

/**
 * Builds the complete GTA 6 Art Deco / MiMo Tattoo Shop Exterior,
 * Removable Cutaway Roof & Front Wall, and Vice Boulevard Street Context.
 */
export function buildTattooExterior(mats: TattooShopMaterials): BuiltTattooExterior {
  const shellGroup = new THREE.Group();
  shellGroup.name = 'Static_Exterior_TattooShopShell';

  const frontFacadeGroup = new THREE.Group();
  frontFacadeGroup.name = 'Cutaway_FrontFacade_ViceBlvd';

  const roofGroup = new THREE.Group();
  roofGroup.name = 'Cutaway_RoofSlab_And_HVAC';

  const streetContextGroup = new THREE.Group();
  streetContextGroup.name = 'Context_ViceBoulevard_And_Palms';

  const { width, depth, halfW, halfD, wallThickness, roofSlabY, parapetY, parapetCrestY } = TATTOO_DIMS;

  // ============================================================================
  // 1. SIDE & REAR EXTERIOR WALLS (Weathered Coral Stucco + Brick Side Alley + Street Mural)
  // ============================================================================
  // West side wall (exposed weathered red brick with colorful GTA 6 Leonida Street Mural!)
  addBox(shellGroup, wallThickness, parapetY, depth, mats.brickWall, -halfW, parapetY * 0.5, 0, 'Ext_WestBrickWall');
  addBox(shellGroup, 0.04, 2.9, 6.2, mats.streetMural, -halfW - wallThickness * 0.52, 2.1, 1.4, 'Ext_WestAlleyStreetMural');
  // Galvanized steel electrical conduit & meter box on West alley wall
  addBox(shellGroup, 0.14, 0.42, 0.32, mats.hvacGalvanized, -halfW - 0.19, 1.65, -3.4, 'Ext_AlleyElectricMeter');
  addBox(shellGroup, 0.04, 3.6, 0.04, mats.hvacGalvanized, -halfW - 0.17, 2.4, -3.4, 'Ext_AlleyConduitPipe');

  // East side wall (sun-faded coral stucco with cream coping)
  addBox(shellGroup, wallThickness, parapetY, depth, mats.stuccoCoral, halfW, parapetY * 0.5, 0, 'Ext_EastStuccoWall');

  // Rear North wall (painted brick + steel rear fire-exit door + caged alley bulkhead light)
  addBox(shellGroup, width, parapetY, wallThickness, mats.brickWall, 0, parapetY * 0.5, -halfD, 'Ext_RearAlleyWall');
  addBox(shellGroup, 1.15, 2.25, 0.14, mats.matteBlackSteel, -1.8, 1.125, -halfD - 0.14, 'Ext_RearFireExitDoor');
  addBox(shellGroup, 0.16, 0.24, 0.12, mats.warmBulbEmissive, -1.8, 2.55, -halfD - 0.2, 'Ext_RearBulkheadLight');

  // ============================================================================
  // 2. FRONT ART DECO / MiMo STOREFRONT FACADE (Cutaway-capable!)
  // ============================================================================
  // Stepped Art Deco Upper Parapet & Center Pylon Crest (Coral Stucco + Cream Coping)
  addBox(frontFacadeGroup, width + 0.3, 1.65, 0.42, mats.stuccoCoral, 0, 4.68, halfD, 'Facade_UpperParapet');
  addBox(frontFacadeGroup, 7.2, 0.72, 0.48, mats.stuccoCoral, 0, 5.76, halfD + 0.03, 'Facade_CenterCrest');
  // Art Deco cream concrete coping caps & fluted vertical pilasters
  addBox(frontFacadeGroup, width + 0.44, 0.14, 0.52, mats.stuccoCream, 0, parapetY + 0.02, halfD, 'Facade_ParapetCoping');
  addBox(frontFacadeGroup, 7.4, 0.14, 0.58, mats.stuccoCream, 0, parapetCrestY, halfD + 0.03, 'Facade_CrestCoping');

  // Corner & flanking Art Deco fluted pilasters
  for (const px of [-6.65, -2.05, 2.05, 6.65]) {
    const pW = Math.abs(px) > 5 ? 0.85 : 0.48;
    addBox(frontFacadeGroup, pW, parapetY, 0.52, mats.stuccoCoral, px, parapetY * 0.5, halfD + 0.04, `Facade_Pilaster_${px}`);
    // Art Deco vertical cream speed-ribs on each pilaster
    addBox(frontFacadeGroup, 0.08, 3.6, 0.08, mats.stuccoCream, px, 2.95, halfD + 0.31, `Facade_PilasterRib_${px}`);
  }

  // Glazed Ocean-Teal Art Deco Ceramic Tile Bulkheads below the twin display windows
  for (const wx of [-4.35, 4.35]) {
    addBox(frontFacadeGroup, 4.12, 0.92, 0.4, mats.tealTile, wx, 0.46, halfD, `Facade_TealBulkhead_${wx}`);
    addBox(frontFacadeGroup, 4.18, 0.08, 0.46, mats.brushedBrass, wx, 0.94, halfD + 0.02, `Facade_WindowSillBrass_${wx}`);
    // Matte-black aluminum storefront window frames + mullions
    addBox(frontFacadeGroup, 4.12, 0.1, 0.24, mats.charcoalTrim, wx, 3.82, halfD, `Facade_WinHead_${wx}`);
    addBox(frontFacadeGroup, 0.07, 2.86, 0.2, mats.charcoalTrim, wx, 2.38, halfD, `Facade_WinCenterMullion_${wx}`);
    // Clear architectural storefront glass
    addBox(frontFacadeGroup, 4.04, 2.82, 0.03, mats.storefrontGlass, wx, 2.38, halfD, `Facade_DisplayGlass_${wx}`);
    // Gold-leaf painted window lettering decal overlay
    const signPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 1.75), mats.storefrontGoldSign);
    signPlane.position.set(wx, 2.38, halfD + 0.03);
    signPlane.name = `Facade_GoldLeafSign_${wx}`;
    frontFacadeGroup.add(signPlane);
  }

  // Recessed Center Entry Vestibule (double glass door + brass push bar + teal tiled entry threshold)
  const doorZ = halfD - 0.65;
  addBox(frontFacadeGroup, 3.64, 0.05, 0.95, mats.tealTile, 0, 0.025, halfD - 0.2, 'Facade_EntryThreshold');
  addBox(frontFacadeGroup, 3.64, 0.85, 0.18, mats.storefrontGlass, 0, 3.36, doorZ, 'Facade_EntryTransomGlass');
  addBox(frontFacadeGroup, 3.68, 0.1, 0.22, mats.charcoalTrim, 0, 2.92, doorZ, 'Facade_EntryTransomBar');
  // Twin glass entry doors framed in brushed brass & matte black
  for (const dx of [-0.78, 0.78]) {
    addBox(frontFacadeGroup, 1.48, 2.86, 0.08, mats.storefrontGlass, dx, 1.45, doorZ, `Facade_EntryDoorGlass_${dx}`);
    addBox(frontFacadeGroup, 1.52, 0.16, 0.1, mats.charcoalTrim, dx, 0.12, doorZ, `Facade_DoorKick_${dx}`);
    addBox(frontFacadeGroup, 0.09, 2.86, 0.1, mats.charcoalTrim, dx - 0.72, 1.45, doorZ, `Facade_DoorStileL_${dx}`);
    addBox(frontFacadeGroup, 0.09, 2.86, 0.1, mats.charcoalTrim, dx + 0.72, 1.45, doorZ, `Facade_DoorStileR_${dx}`);
    // Brushed brass commercial pull handles & push bar
    addBox(frontFacadeGroup, 1.18, 0.045, 0.06, mats.brushedBrass, dx, 1.12, doorZ + 0.08, `Facade_DoorPushBar_${dx}`);
  }

  // Ribbed Striped Vice Beach Canvas Awning with steel tie-rods & underside soffit downlights
  const awning = new THREE.Group();
  awning.name = 'Facade_StripedCanvasAwning';
  awning.position.set(0, 3.62, halfD + 0.92);
  addBox(awning, 12.6, 0.08, 1.95, mats.awningCanvas, 0, 0.0, 0, 'Awning_SlopedCanopy', 0.32, 0, 0);
  addBox(awning, 12.6, 0.26, 0.05, mats.awningCanvas, 0, -0.4, 0.94, 'Awning_FrontValance');
  addBox(awning, 12.66, 0.05, 0.05, mats.matteBlackSteel, 0, -0.3, 0.94, 'Awning_FrontBar');
  // Diagonal steel tie-rods anchoring awning to parapet
  for (const tx of [-5.8, -2.0, 2.0, 5.8]) {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.05, 8), mats.matteBlackSteel);
    rod.position.set(tx, 0.36, -0.05);
    rod.rotation.x = -0.78;
    awning.add(rod);
  }
  // 4 warm glowing soffit downlights tucked beneath awning
  for (let i = 0; i < 4; i++) {
    const lx = -4.8 + i * 3.2;
    const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.03, 10), mats.warmBulbEmissive);
    bulb.position.set(lx, -0.18, 0.12);
    bulb.name = `Awning_SoffitDownlight_${i}`;
    awning.add(bulb);
  }
  frontFacadeGroup.add(awning);

  // ============================================================================
  // 3. ROOF SLAB, PARAPET COPING & ROOFTOP MECHANICAL HVAC UNITS (Cutaway-capable!)
  // ============================================================================
  addBox(roofGroup, width - 0.1, 0.28, depth - 0.1, mats.rooftopTar, 0, roofSlabY, 0, 'Roof_TarDeckSlab');
  // Side & rear parapet coping rims
  addBox(roofGroup, 0.42, 0.14, depth + 0.2, mats.stuccoCream, -halfW, parapetY + 0.02, 0, 'Roof_WestCoping');
  addBox(roofGroup, 0.42, 0.14, depth + 0.2, mats.stuccoCream, halfW, parapetY + 0.02, 0, 'Roof_EastCoping');
  addBox(roofGroup, width + 0.4, 0.14, 0.42, mats.stuccoCream, 0, parapetY + 0.02, -halfD, 'Roof_RearCoping');

  // Twin Galvanized Commercial Rooftop HVAC Condensers + Sheet-Metal Supply Ducts + Roof Access Hatch
  for (const [idx, hx, hz] of [
    [1, -2.8, -3.2],
    [2, 2.2, -3.6],
  ] as const) {
    const hvac = new THREE.Group();
    hvac.name = `Roof_HVACUnit_0${idx}`;
    hvac.position.set(hx, roofSlabY + 0.14, hz);
    addBox(hvac, 2.2, 1.1, 1.55, mats.hvacGalvanized, 0, 0.55, 0, 'HVAC_Cabinet');
    addBox(hvac, 1.85, 0.72, 0.06, mats.matteBlackSteel, 0, 0.58, 0.78, 'HVAC_CondenserGrille');
    addBox(hvac, 0.85, 0.08, 0.85, mats.matteBlackSteel, 0, 1.14, 0, 'HVAC_TopFanShroud');
    addBox(hvac, 0.7, 0.55, 1.2, mats.hvacGalvanized, 0, 0.35, 1.35, 'HVAC_SupplyTrunk');
    roofGroup.add(hvac);
  }
  addBox(roofGroup, 1.1, 0.32, 1.1, mats.hvacGalvanized, -4.6, roofSlabY + 0.3, 1.4, 'Roof_AccessHatch');

  // ============================================================================
  // 4. EXTERIOR NEON SIGNAGE GROUP
  // ============================================================================
  const neonExteriorGroup = buildFacadeNeonSignage(mats);

  // ============================================================================
  // 5. VICE BOULEVARD STREETSCAPE, WET ASPHALT, PALM TREES & NEIGHBORING ART DECO BLOCKS
  // ============================================================================
  // Extended Coastal Concrete Sidewalk & Curb
  const sidewalkZ = halfD + TATTOO_DIMS.sidewalkDepth * 0.5;
  addBox(
    streetContextGroup,
    56.0,
    0.16,
    TATTOO_DIMS.sidewalkDepth,
    mats.sidewalkConcrete,
    0,
    -0.08,
    sidewalkZ,
    'Street_CoastalSidewalk',
  );
  // Sidewalk curb edge & painted red no-parking curb strip on East side
  addBox(streetContextGroup, 56.0, 0.18, 0.22, mats.stuccoCream, 0, -0.09, halfD + TATTOO_DIMS.sidewalkDepth + 0.06, 'Street_ConcreteCurb');
  addBox(streetContextGroup, 6.5, 0.19, 0.24, mats.curbRedPaint, 9.5, -0.088, halfD + TATTOO_DIMS.sidewalkDepth + 0.06, 'Street_RedFireCurb');

  // Rear & side concrete alley aprons
  addBox(streetContextGroup, 56.0, 0.14, 24.0, mats.sidewalkConcrete, 0, -0.09, -4.0, 'Street_LotApron');

  // Glossy Post-Rain Vice Boulevard Asphalt Roadway (reflects neon & sunset sky!)
  const roadCenterZ = halfD + TATTOO_DIMS.sidewalkDepth + TATTOO_DIMS.roadWidth * 0.5 + 0.12;
  addBox(
    streetContextGroup,
    68.0,
    0.1,
    TATTOO_DIMS.roadWidth,
    mats.wetAsphalt,
    0,
    -0.19,
    roadCenterZ,
    'Street_WetAsphaltBoulevard',
  );
  // Double yellow boulevard centerline & dashed white parking/lane stripes
  addBox(streetContextGroup, 66.0, 0.012, 0.14, mats.roadYellowLine, 0, -0.132, roadCenterZ - 0.14, 'Street_CenterLineN');
  addBox(streetContextGroup, 66.0, 0.012, 0.14, mats.roadYellowLine, 0, -0.132, roadCenterZ + 0.14, 'Street_CenterLineS');
  for (let i = -3; i <= 3; i++) {
    addBox(streetContextGroup, 2.4, 0.012, 0.12, mats.roadWhiteLine, i * 6.5, -0.132, roadCenterZ - 3.2, `Street_LaneDash_${i}`);
  }

  // Far-side boulevard sidewalk & median strip
  addBox(streetContextGroup, 68.0, 0.16, 4.5, mats.sidewalkConcrete, 0, -0.08, roadCenterZ + TATTOO_DIMS.roadWidth * 0.5 + 2.2, 'Street_SouthSidewalk');

  // Neighboring Low-Detail Pastel Leonida Art Deco Storefronts (flanking left & right blocks with alleyways)
  const westNeighbor = new THREE.Group();
  westNeighbor.name = 'Context_Neighbor_WestSurfMotel';
  addBox(westNeighbor, 12.5, 6.2, 14.5, mats.neighborPastelMint, -16.8, 3.1, -0.2, 'NeighborW_Body');
  addBox(westNeighbor, 12.8, 0.25, 14.8, mats.stuccoCream, -16.8, 6.28, -0.2, 'NeighborW_Coping');
  addBox(westNeighbor, 9.6, 2.4, 0.15, mats.charcoalTrim, -16.8, 1.5, 7.06, 'NeighborW_Storefront');
  addBox(westNeighbor, 9.2, 2.0, 0.08, mats.storefrontGlass, -16.8, 1.5, 7.1, 'NeighborW_Glass');
  streetContextGroup.add(westNeighbor);

  const eastNeighbor = new THREE.Group();
  eastNeighbor.name = 'Context_Neighbor_EastDecoCorner';
  addBox(eastNeighbor, 13.5, 7.6, 15.0, mats.neighborPastelSand, 17.5, 3.8, -0.4, 'NeighborE_Body');
  addBox(eastNeighbor, 13.8, 0.28, 15.3, mats.stuccoCream, 17.5, 7.68, -0.4, 'NeighborE_Coping');
  // Art Deco horizontal eyebrow ledges & upper-story pastel windows
  addBox(eastNeighbor, 11.4, 0.16, 0.65, mats.stuccoCream, 17.5, 4.15, 7.22, 'NeighborE_EyebrowLedge');
  addBox(eastNeighbor, 10.6, 0.14, 0.45, mats.tealTile, 17.5, 6.72, 7.18, 'NeighborE_UpperTrim');
  for (const wx of [13.8, 17.5, 21.2]) {
    addBox(eastNeighbor, 2.2, 1.6, 0.14, mats.charcoalTrim, wx, 5.45, 7.12, `NeighborE_UpWinFrame_${wx}`);
    addBox(eastNeighbor, 1.95, 1.38, 0.08, mats.storefrontGlass, wx, 5.45, 7.18, `NeighborE_UpWinGlass_${wx}`);
  }
  addBox(eastNeighbor, 10.2, 2.6, 0.15, mats.charcoalTrim, 17.5, 1.6, 7.12, 'NeighborE_Storefront');
  addBox(eastNeighbor, 9.8, 2.1, 0.08, mats.storefrontGlass, 17.5, 1.6, 7.16, 'NeighborE_Glass');
  addBox(eastNeighbor, 10.4, 0.07, 1.45, mats.tealTile, 17.5, 3.15, 7.72, 'NeighborE_Canopy', 0.24, 0, 0);
  streetContextGroup.add(eastNeighbor);

  // Sidewalk Hero Props:
  // 1. Parked Custom Vice Beach Street Cruiser Motorcycle right near the curb!
  const cruiser = buildParkedCruiserBike(mats);
  cruiser.position.set(-4.5, 0.0, halfD + 3.25);
  cruiser.rotation.y = 1.18;
  streetContextGroup.add(cruiser);

  // 1b. Parked GTA 6 Vice Beach 1980s Coral-Rose Convertible Coupe on the wet boulevard curb
  const coupe = buildViceRetroCoupe(mats);
  coupe.position.set(2.85, -0.14, halfD + TATTOO_DIMS.sidewalkDepth + 2.05);
  coupe.rotation.y = -Math.PI * 0.5 + 0.06;
  streetContextGroup.add(coupe);

  // 2. Sidewalk A-Frame Chalkboard ("WALK-INS WELCOME · FLASH SPECIALS $80")
  const aframe = buildSidewalkChalkboard(mats);
  aframe.position.set(2.45, 0.0, halfD + 1.85);
  aframe.rotation.y = -0.34;
  streetContextGroup.add(aframe);

  // 3. Boulevard Cast-Iron Double-Globe Streetlamps
  for (const [idx, lx] of [
    [1, -9.6],
    [2, 9.8],
  ] as const) {
    const lamp = buildViceStreetlamp(mats);
    lamp.name = `Street_DoubleGlobeLamp_0${idx}`;
    lamp.position.set(lx, 0.0, halfD + 3.75);
    streetContextGroup.add(lamp);
  }

  // 4. Yellow Fire Hydrant + Vintage Florida Newspaper Boxes + Alley Metal Dumpster
  const hydrant = new THREE.Group();
  hydrant.name = 'Street_FireHydrant';
  hydrant.position.set(7.9, 0.0, halfD + 3.82);
  addBox(hydrant, 0.22, 0.08, 0.22, mats.neonAccent, 0, 0.04, 0, 'Hydrant_Base');
  const hBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.62, 10), mats.brushedBrass);
  hBody.position.y = 0.38;
  hydrant.add(hBody);
  const hCap = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), mats.brushedBrass);
  hCap.position.y = 0.7;
  hydrant.add(hCap);
  streetContextGroup.add(hydrant);

  // Twin vintage sidewalk newspaper dispenser boxes
  addBox(streetContextGroup, 0.44, 0.96, 0.36, mats.redToolCabinet, -7.8, 0.48, halfD + 3.55, 'Street_NewsBox_Red');
  addBox(streetContextGroup, 0.44, 0.96, 0.36, mats.tealTile, -7.32, 0.48, halfD + 3.55, 'Street_NewsBox_Teal');

  // West alley commercial metal dumpster
  addBox(streetContextGroup, 1.55, 1.25, 1.95, mats.matteBlackSteel, -8.5, 0.62, -5.6, 'Alley_DumpsterBody');
  addBox(streetContextGroup, 1.62, 0.1, 2.0, mats.charcoalTrim, -8.5, 1.28, -5.6, 'Alley_DumpsterLid', 0, 0, -0.06);

  // 5. Lush Sculpted Leonida / Vice Beach Palm Trees framing the storefront & boulevard cleanly!
  const palmSpecs: Array<[number, number, number, number, number, number]> = [
    [-10.9, halfD + 3.55, 7.6, -0.85, 0.35, 1],
    [8.9, halfD + 3.55, 7.8, 0.55, 0.4, 2],
    [-15.8, halfD + 3.6, 8.8, -0.4, 0.5, 3],
    [14.2, halfD + 3.6, 7.9, 0.55, 0.25, 4],
    [-6.5, roadCenterZ + TATTOO_DIMS.roadWidth * 0.5 + 1.8, 8.5, 0.45, -0.5, 5],
    [7.5, roadCenterZ + TATTOO_DIMS.roadWidth * 0.5 + 1.8, 9.1, -0.55, -0.4, 6],
  ];
  for (const [px, pz, ph, lx, lz, seed] of palmSpecs) {
    const palm = buildVicePalmTree(mats, ph, lx, lz, seed);
    palm.position.set(px, 0, pz);
    streetContextGroup.add(palm);
  }

  return {
    shellGroup,
    frontFacadeGroup,
    roofGroup,
    neonExteriorGroup,
    streetContextGroup,
  };
}
