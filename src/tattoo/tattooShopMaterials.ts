import * as THREE from 'three';
import { TATTOO_NEON_THEMES, TattooNeonThemeId } from './tattooShopSpecs';
import { TattooShopTextures } from './tattooShopTextures';

export interface TattooShopMaterials {
  // Architectural exterior
  stuccoCoral: THREE.MeshStandardMaterial;
  stuccoCream: THREE.MeshStandardMaterial;
  tealTile: THREE.MeshPhysicalMaterial;
  brickWall: THREE.MeshStandardMaterial;
  darkPlaster: THREE.MeshStandardMaterial;
  charcoalTrim: THREE.MeshStandardMaterial;
  awningCanvas: THREE.MeshStandardMaterial;
  bladeEnamel: THREE.MeshPhysicalMaterial;
  rooftopTar: THREE.MeshStandardMaterial;
  hvacGalvanized: THREE.MeshStandardMaterial;
  wetAsphalt: THREE.MeshPhysicalMaterial;
  sidewalkConcrete: THREE.MeshStandardMaterial;
  curbRedPaint: THREE.MeshStandardMaterial;
  roadYellowLine: THREE.MeshStandardMaterial;
  roadWhiteLine: THREE.MeshStandardMaterial;
  neighborPastelMint: THREE.MeshStandardMaterial;
  neighborPastelSand: THREE.MeshStandardMaterial;

  // Interior surfaces
  checkerFloor: THREE.MeshPhysicalMaterial;
  sterileFloor: THREE.MeshPhysicalMaterial;
  sterileWall: THREE.MeshPhysicalMaterial;
  sterileCabinetWhite: THREE.MeshPhysicalMaterial;
  walnutSlat: THREE.MeshStandardMaterial;
  darkWalnut: THREE.MeshPhysicalMaterial;
  darkQuartz: THREE.MeshPhysicalMaterial;
  ceilingDeck: THREE.MeshStandardMaterial;
  spiralDuctSteel: THREE.MeshStandardMaterial;

  // Metals & glass
  chrome: THREE.MeshPhysicalMaterial;
  brushedBrass: THREE.MeshPhysicalMaterial;
  matteBlackSteel: THREE.MeshStandardMaterial;
  stainlessSteel: THREE.MeshStandardMaterial;
  redToolCabinet: THREE.MeshPhysicalMaterial;
  storefrontGlass: THREE.MeshPhysicalMaterial;
  showcaseGlass: THREE.MeshPhysicalMaterial;
  storefrontGoldSign: THREE.MeshStandardMaterial;
  flutedGlass: THREE.MeshPhysicalMaterial;
  mirrorGlass: THREE.MeshPhysicalMaterial;
  copperMetallic: THREE.MeshPhysicalMaterial;

  // Fabrics, leather, organic
  blackLeather: THREE.MeshPhysicalMaterial;
  oxbloodLeather: THREE.MeshPhysicalMaterial;
  oxbloodTufted: THREE.MeshPhysicalMaterial;
  barrierFilmBlue: THREE.MeshStandardMaterial;
  velvetBlack: THREE.MeshStandardMaterial;
  linenThrow: THREE.MeshStandardMaterial;
  ceramicCream: THREE.MeshPhysicalMaterial;
  palmBark: THREE.MeshStandardMaterial;
  palmFrond: THREE.MeshStandardMaterial;
  botanicalLeaf: THREE.MeshPhysicalMaterial;
  terracottaPot: THREE.MeshStandardMaterial;
  biohazardRed: THREE.MeshStandardMaterial;
  biohazardBadge: THREE.MeshStandardMaterial;
  nitrileBlue: THREE.MeshStandardMaterial;
  paperTowelMat: THREE.MeshStandardMaterial;
  inkLabelMat: THREE.MeshStandardMaterial;
  sterilePouchMat: THREE.MeshPhysicalMaterial;
  distilledJugLabelMat: THREE.MeshStandardMaterial;
  medSupplyBoxMat: THREE.MeshStandardMaterial;
  oshaFirstAidMat: THREE.MeshPhysicalMaterial;
  eyewashSignMat: THREE.MeshStandardMaterial;
  amberGlass: THREE.MeshPhysicalMaterial;
  bookCoverMat: THREE.MeshStandardMaterial;
  hifiFaceplateMat: THREE.MeshStandardMaterial;
  autoclaveCassetteMat: THREE.MeshStandardMaterial;
  sodaCanMat: THREE.MeshPhysicalMaterial;
  paperTowelTopMat: THREE.MeshStandardMaterial;
  autoclaveGaugeMat: THREE.MeshPhysicalMaterial;
  sinkBasinMat: THREE.MeshStandardMaterial;
  gloveRackMat: THREE.MeshStandardMaterial;
  vinylSleeveMaterials: THREE.MeshStandardMaterial[];
  contactShadowMat: THREE.MeshBasicMaterial;
  warmHaloMat: THREE.MeshBasicMaterial;

  // Art & decals
  chalkboard: THREE.MeshStandardMaterial;
  streetMural: THREE.MeshStandardMaterial;
  healthLicense: THREE.MeshStandardMaterial;
  powerSupplyLcd: THREE.MeshStandardMaterial;
  autoclaveLcd: THREE.MeshStandardMaterial;
  posScreen: THREE.MeshStandardMaterial;
  gwygPlaque: THREE.MeshStandardMaterial;
  stencilPadEmissive: THREE.MeshStandardMaterial;
  entryRugMat: THREE.MeshStandardMaterial;
  loungeRugMat: THREE.MeshStandardMaterial;
  priceBoardMat: THREE.MeshStandardMaterial;
  sterileProtocolMat: THREE.MeshStandardMaterial;
  skateDeckMat: THREE.MeshStandardMaterial;
  aisleRunnerMat: THREE.MeshStandardMaterial;
  pillowTeal: THREE.MeshPhysicalMaterial;
  pillowGold: THREE.MeshPhysicalMaterial;
  carPaintCoral: THREE.MeshPhysicalMaterial;
  flashMaterials: THREE.MeshPhysicalMaterial[];
  inkBottleMaterials: THREE.MeshPhysicalMaterial[];

  // Emissive & Neon
  neonPrimary: THREE.MeshStandardMaterial;
  neonSecondary: THREE.MeshStandardMaterial;
  neonAccent: THREE.MeshStandardMaterial;
  facadeMarqueeMat: THREE.MeshStandardMaterial;
  bladeSignMat: THREE.MeshStandardMaterial;
  interiorNeonSignMat: THREE.MeshStandardMaterial;
  warmBulbEmissive: THREE.MeshStandardMaterial;
  taskLampEmissive: THREE.MeshStandardMaterial;
  sterilePanelEmissive: THREE.MeshStandardMaterial;
  bikePaintCandy: THREE.MeshPhysicalMaterial;
  tireRubber: THREE.MeshStandardMaterial;

  // Bake clay & control methods
  clayMaterial: THREE.MeshStandardMaterial;
  setNeonTheme: (themeId: TattooNeonThemeId, intensity: number) => void;
  setNightGlow: (nightStrength: number) => void;
  setWireframe: (enabled: boolean) => void;
  dispose: () => void;
}

function applyInteriorArchAO(
  mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial,
  mode: 'wall' | 'floor',
  strength: number,
): void {
  const s = strength.toFixed(3);
  mat.customProgramCacheKey = () => `tattoo_arch_ao_${mode}_${s}`;
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vArchWorldPos;`,
      )
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
vArchWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
      );

    const aoGlsl =
      mode === 'wall'
        ? `
  float archInShop = smoothstep(7.92, 7.25, vArchWorldPos.z)
    * smoothstep(7.15, 6.72, abs(vArchWorldPos.x))
    * smoothstep(4.55, 4.15, vArchWorldPos.y);
  float archFloorAo = mix(1.0 - 0.36 * ${s}, 1.0, smoothstep(0.0, 0.56, vArchWorldPos.y));
  float archCeilAo = mix(1.0 - 0.28 * ${s}, 1.0, smoothstep(4.26, 3.42, vArchWorldPos.y));
  float archNearX = 1.0 - smoothstep(5.95, 6.82, abs(vArchWorldPos.x));
  float archNearZ = 1.0 - smoothstep(6.95, 7.82, abs(vArchWorldPos.z));
  float archCornerAo = 1.0 - (1.0 - archNearX) * (1.0 - archNearZ) * (0.24 * ${s});
  float archAo = archFloorAo * archCeilAo * archCornerAo;
  outgoingLight *= mix(1.0, archAo, archInShop);
`
        : `
  float archInShop = smoothstep(7.92, 7.25, vArchWorldPos.z);
  float archEdgeX = smoothstep(6.82, 5.82, abs(vArchWorldPos.x));
  float archEdgeZ = smoothstep(7.82, 6.82, abs(vArchWorldPos.z));
  float archPerim = min(archEdgeX, archEdgeZ);
  float archAo = mix(1.0 - 0.34 * ${s}, 1.0, archPerim);
  outgoingLight *= mix(1.0, archAo, archInShop);
`;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
varying vec3 vArchWorldPos;`,
      )
      .replace(
        '#include <opaque_fragment>',
        `${aoGlsl}
#include <opaque_fragment>`,
      );
  };
}

export function createTattooShopMaterials(
  tex: TattooShopTextures,
  isSoftwareGl: boolean,
): TattooShopMaterials {
  const stuccoCoral = new THREE.MeshStandardMaterial({
    name: 'Tattoo_StuccoCoral',
    color: 0xffffff,
    map: tex.stuccoMap,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.025,
    roughness: 0.84,
    metalness: 0.0,
  });

  const stuccoCream = new THREE.MeshStandardMaterial({
    name: 'Tattoo_StuccoCream',
    color: 0xf2e4d4,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.018,
    roughness: 0.82,
    metalness: 0.0,
  });

  const tealTile = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ArtDecoTealTile',
    color: 0xffffff,
    map: tex.tealTileMap,
    bumpMap: tex.tealTileBump,
    bumpScale: 0.022,
    roughnessMap: tex.tealTileRough,
    roughness: 1.0,
    metalness: 0.04,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });
  applyInteriorArchAO(tealTile, 'wall', 0.85);

  const brickWall = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AgedBrick',
    color: 0xffffff,
    map: tex.brickMap,
    bumpMap: tex.brickBump,
    bumpScale: 0.048,
    roughnessMap: tex.brickRough,
    roughness: 1.0,
    metalness: 0.02,
  });
  applyInteriorArchAO(brickWall, 'wall', 1.0);

  const darkPlaster = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CharcoalPlaster',
    color: 0x20232c,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.014,
    roughness: 0.82,
    metalness: 0.04,
  });

  const charcoalTrim = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CharcoalTrim',
    color: 0x1a1e26,
    roughness: 0.45,
    metalness: 0.55,
  });

  const awningCanvas = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AwningStripedCanvas',
    color: 0xffffff,
    map: tex.awningStripeMap,
    roughness: 0.9,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  const bladeEnamel = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_BladeEnamelSteel',
    color: 0x165e68,
    roughness: 0.34,
    metalness: 0.55,
    clearcoat: 0.48,
    clearcoatRoughness: 0.26,
  });

  const rooftopTar = new THREE.MeshStandardMaterial({
    name: 'Tattoo_RooftopTar',
    color: 0x282b31,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.022,
    roughness: 0.92,
    metalness: 0.02,
  });

  const hvacGalvanized = new THREE.MeshStandardMaterial({
    name: 'Tattoo_HVACGalvanized',
    color: 0x9aa3ad,
    roughness: 0.46,
    metalness: 0.72,
  });

  const wetAsphalt = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_WetAsphaltBoulevard',
    color: 0xffffff,
    map: tex.asphaltMap,
    roughnessMap: tex.asphaltRough,
    roughness: 0.95,
    metalness: 0.06,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
  });

  const sidewalkConcrete = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CoastalSidewalk',
    color: 0xffffff,
    map: tex.sidewalkMap,
    roughnessMap: tex.sidewalkRough,
    roughness: 0.9,
    metalness: 0.02,
  });

  const curbRedPaint = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CurbRedPaint',
    color: 0x9f2c2c,
    roughness: 0.84,
    metalness: 0.0,
  });

  const roadYellowLine = new THREE.MeshStandardMaterial({
    name: 'Tattoo_RoadYellowLine',
    color: 0xd9a12b,
    roughness: 0.78,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const roadWhiteLine = new THREE.MeshStandardMaterial({
    name: 'Tattoo_RoadWhiteLine',
    color: 0xd8d8d4,
    roughness: 0.8,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const neighborPastelMint = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NeighborMint',
    color: 0x9dc7bc,
    roughness: 0.88,
    metalness: 0.0,
  });

  const neighborPastelSand = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NeighborSand',
    color: 0xd7c1a5,
    roughness: 0.88,
    metalness: 0.0,
  });

  const checkerFloor = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_HerringboneWalnutFloor',
    color: 0xffffff,
    map: tex.checkerFloorMap,
    roughnessMap: tex.checkerFloorRough,
    bumpMap: tex.floorBump,
    bumpScale: 0.018,
    roughness: 0.66,
    metalness: 0.02,
    clearcoat: 0.24,
    clearcoatRoughness: 0.36,
    envMapIntensity: 0.92,
  });
  applyInteriorArchAO(checkerFloor, 'floor', 1.0);

  const sterileFloor = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SterileEpoxyFloor',
    color: 0xffffff,
    map: tex.sterileFloorMap,
    roughness: 0.22,
    metalness: 0.04,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
    envMapIntensity: 0.95,
  });
  applyInteriorArchAO(sterileFloor, 'floor', 0.85);

  const sterileWall = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SterileSubwayTileWall',
    color: 0xf0f7fc,
    map: tex.sterileTileMap,
    bumpMap: tex.sterileTileBump,
    bumpScale: 0.024,
    roughnessMap: tex.sterileTileRough,
    roughness: 1.0,
    metalness: 0.02,
    clearcoat: 0.78,
    clearcoatRoughness: 0.12,
  });
  applyInteriorArchAO(sterileWall, 'wall', 0.78);

  const sterileCabinetWhite = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SterileCabinetLacquer',
    color: 0xe8f1f8,
    roughness: 0.26,
    metalness: 0.05,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
  });

  const walnutSlat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_WalnutSlats',
    color: 0xffffff,
    map: tex.walnutSlatMap,
    bumpMap: tex.walnutBump,
    bumpScale: 0.028,
    roughness: 0.52,
    metalness: 0.04,
  });
  applyInteriorArchAO(walnutSlat, 'wall', 0.8);

  const darkWalnut = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_DarkWalnut',
    color: 0xffffff,
    map: tex.darkWalnutMap,
    bumpMap: tex.darkWalnutBump,
    bumpScale: 0.012,
    roughness: 0.44,
    metalness: 0.03,
    clearcoat: 0.28,
    clearcoatRoughness: 0.32,
  });

  const darkQuartz = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SterileDarkQuartz',
    color: 0xffffff,
    map: tex.darkQuartzMap,
    bumpMap: tex.darkQuartzBump,
    bumpScale: 0.006,
    roughness: 0.3,
    metalness: 0.06,
    clearcoat: 0.52,
    clearcoatRoughness: 0.2,
  });

  const ceilingDeck = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CeilingDeck',
    color: 0x151820,
    roughness: 0.82,
    metalness: 0.25,
  });

  const spiralDuctSteel = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SpiralHVACDuct',
    color: 0xffffff,
    map: tex.spiralDuctMap,
    bumpMap: tex.spiralDuctBump,
    bumpScale: 0.022,
    roughness: 0.34,
    metalness: 0.84,
  });

  const chrome = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_PolishedChrome',
    color: 0xf4f8fc,
    roughness: 0.14,
    metalness: 0.88,
    clearcoat: 0.55,
    clearcoatRoughness: 0.09,
    envMapIntensity: 0.95,
  });

  const brushedBrass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_BrushedBrass',
    color: 0xdba94b,
    bumpMap: tex.brushedMetalBump,
    bumpScale: 0.005,
    roughness: 0.24,
    metalness: 0.92,
    clearcoat: 0.38,
    clearcoatRoughness: 0.16,
  });

  const matteBlackSteel = new THREE.MeshStandardMaterial({
    name: 'Tattoo_MatteBlackSteel',
    color: 0x1a1d24,
    roughness: 0.42,
    metalness: 0.72,
  });

  const stainlessSteel = new THREE.MeshStandardMaterial({
    name: 'Tattoo_StainlessMedical',
    color: 0xe6ecf2,
    bumpMap: tex.brushedMetalBump,
    bumpScale: 0.004,
    roughness: 0.26,
    metalness: 0.8,
    envMapIntensity: 0.72,
  });

  const redToolCabinet = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_CrimsonToolCabinet',
    color: 0xa61520,
    bumpMap: tex.brushedMetalBump,
    bumpScale: 0.002,
    roughness: 0.22,
    metalness: 0.44,
    clearcoat: 0.95,
    clearcoatRoughness: 0.1,
  });

  const storefrontGlass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_StorefrontGlass',
    color: 0xd8f1ff,
    roughness: 0.08,
    metalness: 0.08,
    transparent: true,
    opacity: isSoftwareGl ? 0.2 : 0.22,
    depthWrite: false,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    side: THREE.DoubleSide,
  });

  const showcaseGlass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ShowcaseClearGlass',
    color: 0xf4fbff,
    roughness: 0.05,
    metalness: 0.02,
    transparent: true,
    opacity: isSoftwareGl ? 0.04 : 0.06,
    depthWrite: false,
    clearcoat: 0.48,
    clearcoatRoughness: 0.1,
    envMapIntensity: 0.55,
    side: THREE.DoubleSide,
  });

  const storefrontGoldSign = new THREE.MeshStandardMaterial({
    name: 'Tattoo_StorefrontGoldLeafSign',
    color: 0xffffff,
    map: tex.storefrontGlassSignMap,
    emissive: 0x453214,
    emissiveMap: tex.storefrontGlassSignMap,
    emissiveIntensity: 0.35,
    transparent: true,
    roughness: 0.28,
    metalness: 0.65,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const flutedGlass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_FlutedPartitionGlass',
    color: 0xffffff,
    map: tex.flutedGlassMap,
    bumpMap: tex.flutedGlassBump,
    bumpScale: 0.038,
    roughness: 0.16,
    metalness: 0.06,
    clearcoat: 0.88,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.4,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mirrorGlass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_StationMirror',
    color: 0xffffff,
    map: tex.mirrorSheenMap,
    emissive: 0xffffff,
    emissiveMap: tex.mirrorSheenMap,
    emissiveIntensity: 0.42,
    roughness: 0.06,
    metalness: 0.28,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.1,
  });

  const copperMetallic = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_BrushedCopper',
    color: 0xc97b4c,
    bumpMap: tex.brushedMetalBump,
    bumpScale: 0.004,
    roughness: 0.26,
    metalness: 0.9,
    clearcoat: 0.38,
  });

  const blackLeather = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ChairBlackLeather',
    color: 0xdbe2ec,
    map: tex.blackLeatherMap,
    roughnessMap: tex.blackLeatherRough,
    bumpMap: tex.leatherBump,
    bumpScale: 0.015,
    roughness: 1.0,
    metalness: 0.02,
    clearcoat: 0.14,
    clearcoatRoughness: 0.42,
    envMapIntensity: 0.68,
  });

  const oxbloodLeather = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SofaOxbloodLeather',
    color: 0xffffff,
    map: tex.oxbloodLeatherMap,
    bumpMap: tex.leatherBump,
    bumpScale: 0.018,
    roughness: 0.38,
    metalness: 0.04,
    clearcoat: 0.3,
    clearcoatRoughness: 0.28,
  });

  const oxbloodTufted = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SofaOxbloodTufted',
    color: 0xffffff,
    map: tex.oxbloodTuftMap,
    bumpMap: tex.oxbloodTuftBump,
    bumpScale: 0.042,
    roughness: 0.38,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
  });

  const barrierFilmBlue = new THREE.MeshStandardMaterial({
    name: 'Tattoo_BarrierFilmBlue',
    color: 0x2ea8e6,
    roughness: 0.32,
    metalness: 0.05,
    transparent: true,
    opacity: 0.82,
  });

  const velvetBlack = new THREE.MeshStandardMaterial({
    name: 'Tattoo_JewelryVelvet',
    color: 0x121216,
    roughness: 0.96,
    metalness: 0.0,
  });

  const linenThrow = new THREE.MeshStandardMaterial({
    name: 'Tattoo_WovenLinenThrow',
    color: 0xffffff,
    map: tex.linenWeaveMap,
    bumpMap: tex.linenWeaveBump,
    bumpScale: 0.016,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });

  const ceramicCream = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ArtDecoCeramicPlanter',
    color: 0xffffff,
    map: tex.ceramicSpeckleMap,
    bumpMap: tex.ceramicSpeckleBump,
    bumpScale: 0.008,
    roughness: 0.34,
    metalness: 0.02,
    clearcoat: 0.55,
    clearcoatRoughness: 0.22,
  });

  const palmBark = new THREE.MeshStandardMaterial({
    name: 'Tattoo_PalmTrunkBark',
    color: 0x6b5c4d,
    bumpMap: tex.stuccoBump,
    bumpScale: 0.04,
    roughness: 0.92,
    metalness: 0.0,
  });

  const palmFrond = new THREE.MeshStandardMaterial({
    name: 'Tattoo_TropicalPalmFrond',
    color: 0x2a6634,
    roughness: 0.56,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });

  const botanicalLeaf = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_MonsteraBotanicalLeaf',
    color: 0xffffff,
    map: tex.monsteraLeafMap,
    bumpMap: tex.monsteraLeafBump,
    bumpScale: 0.014,
    roughness: 0.38,
    metalness: 0.02,
    clearcoat: 0.44,
    clearcoatRoughness: 0.28,
    side: THREE.DoubleSide,
  });

  const terracottaPot = new THREE.MeshStandardMaterial({
    name: 'Tattoo_TerracottaPot',
    color: 0xa65239,
    roughness: 0.82,
    metalness: 0.0,
  });

  const biohazardRed = new THREE.MeshStandardMaterial({
    name: 'Tattoo_BiohazardSharpsRed',
    color: 0xd92626,
    roughness: 0.36,
    metalness: 0.05,
  });

  const biohazardBadge = new THREE.MeshStandardMaterial({
    name: 'Tattoo_BiohazardWarningLabel',
    color: 0xffffff,
    map: tex.biohazardBadgeMap,
    roughness: 0.34,
    metalness: 0.02,
  });

  const nitrileBlue = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NitrileGloveBox',
    color: 0x2563eb,
    roughness: 0.55,
    metalness: 0.02,
  });

  const paperTowelMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_QuiltedPaperTowel',
    color: 0xffffff,
    map: tex.paperTowelMap,
    bumpMap: tex.paperTowelBump,
    bumpScale: 0.012,
    roughness: 0.94,
    metalness: 0.0,
  });

  const inkLabelMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_InkBottleLabel',
    color: 0xffffff,
    map: tex.inkLabelMap,
    roughness: 0.44,
    metalness: 0.04,
  });

  const sterilePouchMat = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_SterileAutoclavePouch',
    color: 0xffffff,
    map: tex.sterilePouchMap,
    roughness: 0.24,
    metalness: 0.02,
    clearcoat: 0.65,
    clearcoatRoughness: 0.16,
  });

  const distilledJugLabelMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_DistilledWaterLabel',
    color: 0xffffff,
    map: tex.distilledJugLabelMap,
    roughness: 0.38,
    metalness: 0.02,
  });

  const medSupplyBoxMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_MedicalSupplyBox',
    color: 0xffffff,
    map: tex.medSupplyBoxMap,
    roughness: 0.56,
    metalness: 0.02,
  });

  const oshaFirstAidMat = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_OshaFirstAidDoor',
    color: 0xffffff,
    map: tex.oshaFirstAidMap,
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.52,
    clearcoatRoughness: 0.18,
  });

  const eyewashSignMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_EmergencyEyewashSign',
    color: 0xffffff,
    map: tex.eyewashSignMap,
    roughness: 0.38,
    metalness: 0.04,
  });

  const amberGlass = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_AmberWhiskeyDecanter',
    color: 0xb45309,
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    transparent: true,
    opacity: 0.78,
  });

  const bookCoverMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_FlashArchiveBookCover',
    color: 0xffffff,
    map: tex.bookCoverMap,
    roughness: 0.62,
    metalness: 0.04,
  });

  const hifiFaceplateMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_VintageHiFiFaceplate',
    color: 0xffffff,
    map: tex.hifiFaceplateMap,
    emissive: 0xffffff,
    emissiveMap: tex.hifiFaceplateMap,
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.55,
  });

  const autoclaveCassetteMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AutoclaveCassettePerf',
    color: 0xffffff,
    map: tex.autoclaveCassetteMap,
    roughness: 0.28,
    metalness: 0.78,
  });

  const sodaCanMat = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ViceFizzSodaCan',
    color: 0xffffff,
    map: tex.sodaCanLabelMap,
    roughness: 0.22,
    metalness: 0.65,
    clearcoat: 0.6,
    clearcoatRoughness: 0.14,
  });

  const paperTowelTopMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_PaperTowelSpiralTop',
    color: 0xffffff,
    map: tex.paperTowelTopMap,
    roughness: 0.94,
    metalness: 0.0,
  });

  const autoclaveGaugeMat = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_AutoclavePressureGauge',
    color: 0xffffff,
    map: tex.autoclaveGaugeMap,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.95,
    clearcoatRoughness: 0.06,
  });

  const sinkBasinMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SurgicalSinkBasin',
    color: 0xffffff,
    map: tex.sinkBasinMap,
    bumpMap: tex.brushedMetalBump,
    bumpScale: 0.003,
    roughness: 0.28,
    metalness: 0.74,
    envMapIntensity: 0.75,
  });

  const gloveRackMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SterileGloveRackPanel',
    color: 0xffffff,
    map: tex.gloveRackMap,
    roughness: 0.34,
    metalness: 0.52,
  });

  const vinylPalette = [0xe8dec8, 0x8b2c2c, 0x243b55, 0xc79238, 0x2f4d3f, 0x30343f];
  const vinylSleeveMaterials = vinylPalette.map(
    (hex, i) =>
      new THREE.MeshStandardMaterial({
        name: `Tattoo_VinylSleeve_0${i + 1}`,
        color: hex,
        map: tex.vinylSpineMap,
        roughness: 0.86,
        metalness: 0.0,
      }),
  );

  const contactShadowMat = new THREE.MeshBasicMaterial({
    name: 'Tattoo_ContactShadowAO',
    map: tex.contactShadowMap,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });

  const warmHaloMat = new THREE.MeshBasicMaterial({
    name: 'Tattoo_WarmBulbHalo',
    map: tex.glowHaloMap,
    color: 0xffd28a,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const chalkboard = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SidewalkChalkboard',
    color: 0xffffff,
    map: tex.chalkboardMap,
    roughness: 0.85,
  });

  const streetMural = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AlleyStreetMural',
    color: 0xffffff,
    map: tex.streetMuralMap,
    bumpMap: tex.brickBump,
    bumpScale: 0.018,
    roughness: 0.78,
  });

  const healthLicense = new THREE.MeshStandardMaterial({
    name: 'Tattoo_HealthLicenseCert',
    color: 0xffffff,
    map: tex.healthLicenseMap,
    roughness: 0.45,
  });

  const powerSupplyLcd = new THREE.MeshStandardMaterial({
    name: 'Tattoo_PowerSupplyLCD_Emissive',
    color: 0xffffff,
    map: tex.powerSupplyLcdMap,
    emissive: 0xffffff,
    emissiveMap: tex.powerSupplyLcdMap,
    emissiveIntensity: 1.45,
    roughness: 0.2,
  });

  const autoclaveLcd = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AutoclaveLCD_Emissive',
    color: 0xffffff,
    map: tex.autoclaveLcdMap,
    emissive: 0xffffff,
    emissiveMap: tex.autoclaveLcdMap,
    emissiveIntensity: 1.35,
    roughness: 0.18,
  });

  const posScreen = new THREE.MeshStandardMaterial({
    name: 'Tattoo_ReceptionPOS_Emissive',
    color: 0xffffff,
    map: tex.posScreenMap,
    emissive: 0xffffff,
    emissiveMap: tex.posScreenMap,
    emissiveIntensity: 1.15,
    roughness: 0.18,
  });

  const gwygPlaque = new THREE.MeshStandardMaterial({
    name: 'Tattoo_GWYGBrassPlaque',
    color: 0xffffff,
    map: tex.gwygPlaqueMap,
    roughness: 0.36,
    metalness: 0.35,
  });

  const stencilPadEmissive = new THREE.MeshStandardMaterial({
    name: 'Tattoo_StencilLightpad_Emissive',
    color: 0xffffff,
    map: tex.stencilPadMap,
    emissive: 0xdbf0ff,
    emissiveMap: tex.stencilPadMap,
    emissiveIntensity: 1.35,
    roughness: 0.22,
  });

  const entryRugMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_EntryDoorMat',
    color: 0xffffff,
    map: tex.entryRugMap,
    bumpMap: tex.rugBump,
    bumpScale: 0.012,
    roughness: 0.94,
    metalness: 0.0,
  });

  const loungeRugMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_PersianLoungeRug',
    color: 0xffffff,
    map: tex.loungeRugMap,
    bumpMap: tex.rugBump,
    bumpScale: 0.016,
    roughness: 0.92,
    metalness: 0.0,
  });

  const priceBoardMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_RatesMenuBoard',
    color: 0xffffff,
    map: tex.priceBoardMap,
    roughness: 0.42,
    metalness: 0.05,
  });

  const sterileProtocolMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SterileProtocolChart',
    color: 0xffffff,
    map: tex.sterileProtocolMap,
    roughness: 0.4,
  });

  const skateDeckMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_CustomSkateDeck',
    color: 0xffffff,
    map: tex.skateDeckMap,
    roughness: 0.32,
    metalness: 0.1,
  });

  const aisleRunnerMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_AisleRunnerRug',
    color: 0xffffff,
    map: tex.aisleRunnerMap,
    bumpMap: tex.rugBump,
    bumpScale: 0.016,
    roughness: 0.93,
    metalness: 0.0,
  });

  const pillowTeal = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_VelvetPillowTeal',
    color: 0xffffff,
    map: tex.velvetTealMap,
    bumpMap: tex.velvetPillowBump,
    bumpScale: 0.014,
    roughness: 0.86,
    metalness: 0.0,
    sheen: 0.85,
    sheenRoughness: 0.55,
    sheenColor: new THREE.Color(0x52b6c4),
  });

  const pillowGold = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_VelvetPillowGold',
    color: 0xffffff,
    map: tex.velvetGoldMap,
    bumpMap: tex.velvetPillowBump,
    bumpScale: 0.014,
    roughness: 0.84,
    metalness: 0.0,
    sheen: 0.85,
    sheenRoughness: 0.52,
    sheenColor: new THREE.Color(0xf0c26b),
  });

  const carPaintCoral = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_ViceRetroCoupePaint',
    color: 0xe64d6d,
    roughness: 0.14,
    metalness: 0.58,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  const flashMaterials = tex.flashSheets.map(
    (sheet, i) =>
      new THREE.MeshPhysicalMaterial({
        name: `Tattoo_FlashSheet_0${i + 1}`,
        color: 0xffffff,
        map: sheet,
        roughness: 0.48,
        metalness: 0.02,
        clearcoat: 0.28,
        clearcoatRoughness: 0.34,
        envMapIntensity: 0.75,
      }),
  );

  const inkColors = [
    0x111116, // triple black
    0xdc2626, // crimson red
    0xf59e0b, // sunburst gold
    0x10b981, // emerald green
    0x06b6d4, // electric cyan
    0xec4899, // vice magenta
    0x7c3aed, // royal violet
    0xf8fafc, // snow white
  ];
  const inkBottleMaterials = inkColors.map(
    (hex, i) =>
      new THREE.MeshPhysicalMaterial({
        name: `Tattoo_InkBottle_0${i + 1}`,
        color: hex,
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.12,
      }),
  );

  const initTheme = TATTOO_NEON_THEMES.vice_coral_cyan;
  const neonPrimary = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NeonPrimary_Emissive',
    color: initTheme.primaryHex,
    emissive: initTheme.primaryHex,
    emissiveIntensity: 2.35,
    roughness: 0.15,
  });

  const neonSecondary = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NeonSecondary_Emissive',
    color: initTheme.secondaryHex,
    emissive: initTheme.secondaryHex,
    emissiveIntensity: 2.25,
    roughness: 0.15,
  });

  const neonAccent = new THREE.MeshStandardMaterial({
    name: 'Tattoo_NeonAccent_Emissive',
    color: initTheme.accentHex,
    emissive: initTheme.accentHex,
    emissiveIntensity: 2.0,
    roughness: 0.18,
  });

  const facadeMarqueeMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_FacadeMarquee_Emissive',
    color: 0xffffff,
    map: tex.facadeMarqueeMap,
    emissive: 0xffffff,
    emissiveMap: tex.facadeMarqueeMap,
    emissiveIntensity: 1.25,
    roughness: 0.25,
    metalness: 0.12,
  });

  const bladeSignMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_BladeSign_Emissive',
    color: 0xffffff,
    map: tex.bladeSignMap,
    emissive: 0xffffff,
    emissiveMap: tex.bladeSignMap,
    emissiveIntensity: 1.32,
    roughness: 0.24,
    metalness: 0.15,
  });

  const interiorNeonSignMat = new THREE.MeshStandardMaterial({
    name: 'Tattoo_InteriorNeonSign_Emissive',
    color: 0xffffff,
    map: tex.interiorNeonSignMap,
    emissive: 0xffffff,
    emissiveMap: tex.interiorNeonSignMap,
    emissiveIntensity: 1.35,
    roughness: 0.62,
    metalness: 0.04,
  });

  const warmBulbEmissive = new THREE.MeshStandardMaterial({
    name: 'Tattoo_WarmBulb_Emissive',
    color: 0xffe4b5,
    emissive: 0xffc670,
    emissiveIntensity: 1.9,
    roughness: 0.2,
  });

  const taskLampEmissive = new THREE.MeshStandardMaterial({
    name: 'Tattoo_RingTaskLamp_Emissive',
    color: 0xf4f9ff,
    emissive: 0xeef7ff,
    emissiveIntensity: 1.85,
    roughness: 0.18,
  });

  const sterilePanelEmissive = new THREE.MeshStandardMaterial({
    name: 'Tattoo_SterileCeilingPanel_Emissive',
    color: 0xe8f6ff,
    emissive: 0xd0ecff,
    emissiveIntensity: 1.25,
    roughness: 0.22,
  });

  const bikePaintCandy = new THREE.MeshPhysicalMaterial({
    name: 'Tattoo_CruiserBikeCandyPaint',
    color: 0x0b9ea8,
    roughness: 0.16,
    metalness: 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });

  const tireRubber = new THREE.MeshStandardMaterial({
    name: 'Tattoo_TireRubber',
    color: 0x16171a,
    roughness: 0.88,
    metalness: 0.04,
  });

  const clayMaterial = new THREE.MeshStandardMaterial({
    name: 'Tattoo_BakeClay_Override',
    color: 0xd8dce3,
    roughness: 0.86,
    metalness: 0.0,
  });

  const allMaterials: THREE.Material[] = [
    stuccoCoral,
    stuccoCream,
    tealTile,
    brickWall,
    darkPlaster,
    charcoalTrim,
    awningCanvas,
    bladeEnamel,
    rooftopTar,
    hvacGalvanized,
    wetAsphalt,
    sidewalkConcrete,
    curbRedPaint,
    roadYellowLine,
    roadWhiteLine,
    neighborPastelMint,
    neighborPastelSand,
    checkerFloor,
    sterileFloor,
    sterileWall,
    sterileCabinetWhite,
    walnutSlat,
    darkWalnut,
    darkQuartz,
    ceilingDeck,
    spiralDuctSteel,
    chrome,
    brushedBrass,
    matteBlackSteel,
    stainlessSteel,
    redToolCabinet,
    storefrontGlass,
    showcaseGlass,
    storefrontGoldSign,
    flutedGlass,
    mirrorGlass,
    copperMetallic,
    blackLeather,
    oxbloodLeather,
    oxbloodTufted,
    barrierFilmBlue,
    velvetBlack,
    linenThrow,
    ceramicCream,
    palmBark,
    palmFrond,
    botanicalLeaf,
    terracottaPot,
    biohazardRed,
    biohazardBadge,
    nitrileBlue,
    paperTowelMat,
    inkLabelMat,
    sterilePouchMat,
    distilledJugLabelMat,
    medSupplyBoxMat,
    oshaFirstAidMat,
    eyewashSignMat,
    amberGlass,
    bookCoverMat,
    hifiFaceplateMat,
    autoclaveCassetteMat,
    sodaCanMat,
    paperTowelTopMat,
    autoclaveGaugeMat,
    sinkBasinMat,
    gloveRackMat,
    ...vinylSleeveMaterials,
    contactShadowMat,
    warmHaloMat,
    chalkboard,
    streetMural,
    healthLicense,
    powerSupplyLcd,
    autoclaveLcd,
    posScreen,
    gwygPlaque,
    stencilPadEmissive,
    entryRugMat,
    loungeRugMat,
    priceBoardMat,
    sterileProtocolMat,
    skateDeckMat,
    aisleRunnerMat,
    pillowTeal,
    pillowGold,
    carPaintCoral,
    ...flashMaterials,
    ...inkBottleMaterials,
    neonPrimary,
    neonSecondary,
    neonAccent,
    facadeMarqueeMat,
    bladeSignMat,
    interiorNeonSignMat,
    warmBulbEmissive,
    taskLampEmissive,
    sterilePanelEmissive,
    bikePaintCandy,
    tireRubber,
    clayMaterial,
  ];

  let lastNeonMult = 1.15;
  let lastNightBoost = 0.0;

  const updateNeonIntensities = () => {
    const boost = 1.0 + lastNightBoost * 0.4;
    neonPrimary.emissiveIntensity = 2.15 * lastNeonMult * boost;
    neonSecondary.emissiveIntensity = 2.05 * lastNeonMult * boost;
    neonAccent.emissiveIntensity = 1.85 * lastNeonMult * boost;
    facadeMarqueeMat.emissiveIntensity = (1.1 + lastNightBoost * 0.45) * Math.max(0.75, lastNeonMult);
    bladeSignMat.emissiveIntensity = (1.15 + lastNightBoost * 0.5) * Math.max(0.75, lastNeonMult);
    interiorNeonSignMat.emissiveIntensity = (1.15 + lastNightBoost * 0.35) * Math.max(0.75, lastNeonMult);
    warmBulbEmissive.emissiveIntensity = (1.65 + lastNightBoost * 0.85) * Math.max(0.85, lastNeonMult);
    storefrontGoldSign.emissiveIntensity = 0.25 + lastNightBoost * 0.5;
  };

  return {
    stuccoCoral,
    stuccoCream,
    tealTile,
    brickWall,
    darkPlaster,
    charcoalTrim,
    awningCanvas,
    bladeEnamel,
    rooftopTar,
    hvacGalvanized,
    wetAsphalt,
    sidewalkConcrete,
    curbRedPaint,
    roadYellowLine,
    roadWhiteLine,
    neighborPastelMint,
    neighborPastelSand,
    checkerFloor,
    sterileFloor,
    sterileWall,
    sterileCabinetWhite,
    walnutSlat,
    darkWalnut,
    darkQuartz,
    ceilingDeck,
    spiralDuctSteel,
    chrome,
    brushedBrass,
    matteBlackSteel,
    stainlessSteel,
    redToolCabinet,
    storefrontGlass,
    showcaseGlass,
    storefrontGoldSign,
    flutedGlass,
    mirrorGlass,
    copperMetallic,
    blackLeather,
    oxbloodLeather,
    oxbloodTufted,
    barrierFilmBlue,
    velvetBlack,
    linenThrow,
    ceramicCream,
    palmBark,
    palmFrond,
    botanicalLeaf,
    terracottaPot,
    biohazardRed,
    biohazardBadge,
    nitrileBlue,
    paperTowelMat,
    inkLabelMat,
    sterilePouchMat,
    distilledJugLabelMat,
    medSupplyBoxMat,
    oshaFirstAidMat,
    eyewashSignMat,
    amberGlass,
    bookCoverMat,
    hifiFaceplateMat,
    autoclaveCassetteMat,
    sodaCanMat,
    paperTowelTopMat,
    autoclaveGaugeMat,
    sinkBasinMat,
    gloveRackMat,
    vinylSleeveMaterials,
    contactShadowMat,
    warmHaloMat,
    chalkboard,
    streetMural,
    healthLicense,
    powerSupplyLcd,
    autoclaveLcd,
    posScreen,
    gwygPlaque,
    stencilPadEmissive,
    entryRugMat,
    loungeRugMat,
    priceBoardMat,
    sterileProtocolMat,
    skateDeckMat,
    aisleRunnerMat,
    pillowTeal,
    pillowGold,
    carPaintCoral,
    flashMaterials,
    inkBottleMaterials,
    neonPrimary,
    neonSecondary,
    neonAccent,
    facadeMarqueeMat,
    bladeSignMat,
    interiorNeonSignMat,
    warmBulbEmissive,
    taskLampEmissive,
    sterilePanelEmissive,
    bikePaintCandy,
    tireRubber,
    clayMaterial,
    setNeonTheme: (themeId, intensity) => {
      const t = TATTOO_NEON_THEMES[themeId];
      neonPrimary.color.setHex(t.primaryHex);
      neonPrimary.emissive.setHex(t.primaryHex);
      neonSecondary.color.setHex(t.secondaryHex);
      neonSecondary.emissive.setHex(t.secondaryHex);
      neonAccent.color.setHex(t.accentHex);
      neonAccent.emissive.setHex(t.accentHex);
      lastNeonMult = intensity;
      updateNeonIntensities();
    },
    setNightGlow: (nightStrength) => {
      lastNightBoost = Math.max(0, Math.min(1, nightStrength));
      updateNeonIntensities();
    },
    setWireframe: (enabled) => {
      for (const m of allMaterials) {
        if ('wireframe' in m) {
          (m as THREE.MeshStandardMaterial).wireframe = enabled;
        }
      }
    },
    dispose: () => {
      for (const m of allMaterials) m.dispose();
    },
  };
}
