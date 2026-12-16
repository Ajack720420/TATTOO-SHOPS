export type TattooSectionMode = 'full' | 'interior' | 'exterior';

export type TattooLightingPreset =
  | 'vice_sunset'
  | 'vice_midnight'
  | 'leonida_noon'
  | 'work_inspection'
  | 'bake_clay';

export type TattooNeonThemeId = 'vice_coral_cyan' | 'crimson_gold' | 'emerald_amber';

export type TattooCameraId =
  | 'exterior_hero'
  | 'interior_reception'
  | 'tattoo_bay'
  | 'station_closeup'
  | 'flash_gallery'
  | 'sterile_room'
  | 'cutaway_overview';

export interface TattooCameraPreset {
  id: TattooCameraId;
  label: string;
  shortLabel: string;
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

export interface TattooVisibilityOptions {
  shopName: string;
  sectionMode: TattooSectionMode;
  lightingPreset: TattooLightingPreset;
  neonTheme: TattooNeonThemeId;
  neonIntensity: number;
  roofCutaway: boolean;
  frontWallCutaway: boolean;
  showStationsAndGear: boolean;
  showFlashAndDecor: boolean;
  showNeonSignage: boolean;
  showExteriorStreet: boolean;
}

export const TATTOO_SHOP_NAME_PRESETS = [
  'BLACK PALM',
  'SUNSET INK',
  'ROYAL DAGGER',
  'VICE INK',
] as const;

export interface TattooGroupMetric {
  name: string;
  triangles: number;
  meshes: number;
}

export interface TattooVenueMetrics {
  triangleCount: number;
  vertexCount: number;
  meshCount: number;
  staticGroupCount: number;
  bakedLightCount: number;
  dimensionsMeters: [number, number, number];
  groups: TattooGroupMetric[];
}

export interface TattooLightAnchor {
  id: string;
  name: string;
  zone: string;
  kind: 'Point' | 'Spot' | 'Area';
  position: [number, number, number];
  direction?: [number, number, number];
  colorHex: string;
  intensity: number;
  range: number;
  spotAngleDeg?: number;
  areaSize?: [number, number];
  mode: 'Baked' | 'Mixed';
}

export interface TattooSkyPresetSpec {
  zenith: number;
  mid: number;
  horizon: number;
  ground: number;
  sunDir: [number, number, number];
  sunColor: number;
  sunGlow: number;
  cloudDensity: number;
  cloudLight: number;
  cloudShadow: number;
}

export interface TattooNeonPalette {
  id: TattooNeonThemeId;
  label: string;
  shortDesc: string;
  primaryHex: number;
  primaryCss: string;
  secondaryHex: number;
  secondaryCss: string;
  accentHex: number;
  accentCss: string;
}

export const TATTOO_NEON_THEMES: Record<TattooNeonThemeId, TattooNeonPalette> = {
  vice_coral_cyan: {
    id: 'vice_coral_cyan',
    label: 'Vice Pink & Cyan',
    shortDesc: 'Signature Leonida coastal flamingo-magenta & electric lagoon cyan tubes',
    primaryHex: 0xff2e88,
    primaryCss: '#ff2e88',
    secondaryHex: 0x00e5ff,
    secondaryCss: '#00e5ff',
    accentHex: 0xffb84d,
    accentCss: '#ffb84d',
  },
  crimson_gold: {
    id: 'crimson_gold',
    label: 'Old School Crimson',
    shortDesc: 'Classic American Traditional ruby-red & warm tungsten amber parlor glow',
    primaryHex: 0xff263b,
    primaryCss: '#ff263b',
    secondaryHex: 0xffb338,
    secondaryCss: '#ffb338',
    accentHex: 0xffe6b3,
    accentCss: '#ffe6b3',
  },
  emerald_amber: {
    id: 'emerald_amber',
    label: 'Miami Mint & Gold',
    shortDesc: 'Art Deco South Beach mint-emerald neon paired with sunset coral gold',
    primaryHex: 0x10f5a0,
    primaryCss: '#10f5a0',
    secondaryHex: 0xff6b35,
    secondaryCss: '#ff6b35',
    accentHex: 0xffe066,
    accentCss: '#ffe066',
  },
};

export const TATTOO_NEON_THEME_ORDER: TattooNeonThemeId[] = [
  'vice_coral_cyan',
  'crimson_gold',
  'emerald_amber',
];

/**
 * Real-world architectural dimensions in meters (1 Unity Unit = 1.0 Meter).
 * Coordinate frame:
 *  - X: West (-7.0m) to East (+7.0m) -> 14.0m total building width
 *  - Y: Floor/Sidewalk (0.0m) to Main Roof Slab (4.2m) & Art Deco Parapet Crest (5.8m)
 *  - Z: Rear Sterile/Alley (-8.0m) to Front Boulevard Storefront (+8.0m) -> 16.0m total depth
 */
export const TATTOO_DIMS = {
  width: 14.0,
  depth: 16.0,
  halfW: 7.0,
  halfD: 8.0,
  wallThickness: 0.3,
  interiorHalfW: 6.7,
  interiorHalfD: 7.7,
  ceilingY: 4.15,
  roofSlabY: 4.35,
  parapetY: 5.55,
  parapetCrestY: 6.15,
  sidewalkDepth: 4.4,
  roadWidth: 11.0,
  stationCount: 4,
} as const;

export const TATTOO_SKY_PRESETS: Record<TattooLightingPreset, TattooSkyPresetSpec> = {
  vice_sunset: {
    zenith: 0x1e2554,
    mid: 0x8f406f,
    horizon: 0xf78c61,
    ground: 0x261d28,
    sunDir: [-0.62, 0.19, 0.76],
    sunColor: 0xffa65c,
    sunGlow: 1.45,
    cloudDensity: 0.52,
    cloudLight: 0xffb98a,
    cloudShadow: 0x52355c,
  },
  vice_midnight: {
    zenith: 0x03050f,
    mid: 0x080d22,
    horizon: 0x15112c,
    ground: 0x05060c,
    sunDir: [0.45, 0.35, -0.82],
    sunColor: 0x7ba4ff,
    sunGlow: 0.16,
    cloudDensity: 0.24,
    cloudLight: 0x262147,
    cloudShadow: 0x060814,
  },
  leonida_noon: {
    zenith: 0x1d6ec7,
    mid: 0x54a8e8,
    horizon: 0xbfe3f7,
    ground: 0x424a52,
    sunDir: [0.48, 0.72, 0.5],
    sunColor: 0xfff4de,
    sunGlow: 1.05,
    cloudDensity: 0.44,
    cloudLight: 0xffffff,
    cloudShadow: 0x9ab8d4,
  },
  work_inspection: {
    zenith: 0x242c38,
    mid: 0x2c3544,
    horizon: 0x3b4658,
    ground: 0x1a2029,
    sunDir: [0.4, 0.75, 0.52],
    sunColor: 0xffffff,
    sunGlow: 0.3,
    cloudDensity: 0.0,
    cloudLight: 0xdbeafe,
    cloudShadow: 0x64748b,
  },
  bake_clay: {
    zenith: 0x181c24,
    mid: 0x1f2430,
    horizon: 0x29303f,
    ground: 0x13161d,
    sunDir: [0.42, 0.72, 0.55],
    sunColor: 0xffffff,
    sunGlow: 0.2,
    cloudDensity: 0.0,
    cloudLight: 0xe2e8f0,
    cloudShadow: 0x475569,
  },
};

export const TATTOO_CAMERA_PRESETS: TattooCameraPreset[] = [
  {
    id: 'exterior_hero',
    label: 'Vice Boulevard Storefront',
    shortLabel: 'Exterior',
    position: [-11.8, 3.55, 19.6],
    target: [0.85, 2.42, 6.45],
    fov: 46,
  },
  {
    id: 'interior_reception',
    label: 'Reception & Waiting Lounge',
    shortLabel: 'Reception',
    position: [2.85, 2.02, 7.15],
    target: [-2.15, 1.32, 3.35],
    fov: 52,
  },
  {
    id: 'tattoo_bay',
    label: 'Main Tattoo Floor & Bays',
    shortLabel: 'Tattoo Bay',
    position: [2.25, 2.08, 4.35],
    target: [-2.35, 1.32, -2.05],
    fov: 52,
  },
  {
    id: 'station_closeup',
    label: 'Artist Station #1 · Machines & Ink',
    shortLabel: 'Station 1',
    position: [-3.55, 1.48, 1.95],
    target: [-5.72, 1.04, 0.18],
    fov: 42,
  },
  {
    id: 'flash_gallery',
    label: 'Neon Feature & Flash Wall',
    shortLabel: 'Flash Wall',
    position: [-0.8, 1.85, 4.4],
    target: [6.4, 1.95, 5.1],
    fov: 48,
  },
  {
    id: 'sterile_room',
    label: 'Autoclave Sterile & Stencil Bay',
    shortLabel: 'Sterile Room',
    position: [2.18, 1.66, -4.55],
    target: [4.08, 1.38, -7.25],
    fov: 56,
  },
  {
    id: 'cutaway_overview',
    label: 'Architectural Cutaway Dollhouse',
    shortLabel: 'Cutaway',
    position: [-11.8, 12.2, 14.5],
    target: [0.0, 1.2, -0.2],
    fov: 42,
  },
];

export const TATTOO_STATION_INSPECT_CAMERA: TattooCameraPreset = {
  id: 'station_closeup',
  label: 'Artist Station #1 · Coil & Rotary Rig Macro',
  shortLabel: 'Station 1',
  position: [-4.55, 1.36, 1.28],
  target: [-6.12, 0.96, 0.22],
  fov: 40,
};

export function createDefaultTattooOptions(): TattooVisibilityOptions {
  return {
    shopName: 'BLACK PALM',
    sectionMode: 'full',
    lightingPreset: 'vice_sunset',
    neonTheme: 'vice_coral_cyan',
    neonIntensity: 1.15,
    roofCutaway: false,
    frontWallCutaway: false,
    showStationsAndGear: true,
    showFlashAndDecor: true,
    showNeonSignage: true,
    showExteriorStreet: true,
  };
}

export function getTattooCameraPresetById(id: TattooCameraId): TattooCameraPreset {
  return TATTOO_CAMERA_PRESETS.find((c) => c.id === id) ?? TATTOO_CAMERA_PRESETS[0];
}

export function buildTattooShopLightAnchors(
  options: Pick<TattooVisibilityOptions, 'neonTheme' | 'neonIntensity'>,
): TattooLightAnchor[] {
  const theme = TATTOO_NEON_THEMES[options.neonTheme];
  const mult = Math.max(0.5, Math.min(1.8, options.neonIntensity));
  const anchors: TattooLightAnchor[] = [];

  // 1. Exterior vertical neon blade sign + soffit awning downlights
  anchors.push({
    id: 'ext_blade_neon',
    name: 'BakedLight_NeonBlade_Tattoos',
    zone: 'Exterior_Facade',
    kind: 'Area',
    position: [5.4, 4.3, 8.95],
    direction: [0, -0.15, 1],
    colorHex: theme.primaryCss,
    intensity: 4.5 * mult,
    range: 11.0,
    areaSize: [0.9, 3.2],
    mode: 'Baked',
  });

  anchors.push({
    id: 'ext_window_neon_l',
    name: 'BakedLight_WindowNeon_Left',
    zone: 'Exterior_Facade',
    kind: 'Point',
    position: [-4.2, 2.35, 8.3],
    colorHex: theme.secondaryCss,
    intensity: 2.6 * mult,
    range: 6.5,
    mode: 'Baked',
  });

  anchors.push({
    id: 'ext_window_neon_r',
    name: 'BakedLight_WindowNeon_Right',
    zone: 'Exterior_Facade',
    kind: 'Point',
    position: [4.2, 2.35, 8.3],
    colorHex: theme.primaryCss,
    intensity: 2.6 * mult,
    range: 6.5,
    mode: 'Baked',
  });

  // Awning soffit warm downlights
  for (let i = 0; i < 4; i++) {
    const x = -4.8 + i * 3.2;
    anchors.push({
      id: `ext_awning_${i + 1}`,
      name: `BakedLight_AwningSoffit_0${i + 1}`,
      zone: 'Exterior_Sidewalk',
      kind: 'Spot',
      position: [x, 3.15, 9.15],
      direction: [0, -1, 0],
      colorHex: '#ffd7a1',
      intensity: 3.1,
      range: 6.5,
      spotAngleDeg: 74,
      mode: 'Baked',
    });
  }

  // Boulevard streetlamp
  anchors.push({
    id: 'ext_streetlamp_l',
    name: 'BakedLight_BoulevardLamp_West',
    zone: 'Exterior_Street',
    kind: 'Point',
    position: [-10.5, 4.6, 12.2],
    colorHex: '#ffcc80',
    intensity: 5.2,
    range: 16.0,
    mode: 'Mixed',
  });

  // 2. Reception pendants & jewelry case strip
  for (const [idx, px] of [
    [1, -3.1],
    [2, -1.5],
  ] as const) {
    anchors.push({
      id: `int_reception_pendant_${idx}`,
      name: `BakedLight_ReceptionPendant_0${idx}`,
      zone: 'Interior_Reception',
      kind: 'Spot',
      position: [px, 3.1, 4.5],
      direction: [0, -1, 0],
      colorHex: '#ffdba8',
      intensity: 3.4,
      range: 6.2,
      spotAngleDeg: 68,
      mode: 'Baked',
    });
  }

  // Waiting lounge neon feature wall
  anchors.push({
    id: 'int_lounge_neon',
    name: 'BakedLight_LoungeNeon_InkOrDie',
    zone: 'Interior_Lounge',
    kind: 'Area',
    position: [6.35, 2.25, 5.4],
    direction: [-1, -0.1, 0],
    colorHex: theme.primaryCss,
    intensity: 4.0 * mult,
    range: 8.5,
    areaSize: [2.2, 0.9],
    mode: 'Baked',
  });

  // 3. Four artist workstation high-CRI 5600K task lamps + overhead track spots
  const stationPositions: Array<[string, number, number]> = [
    ['Station1_WestFront', -4.3, 0.7],
    ['Station2_WestRear', -4.3, -2.8],
    ['Station3_EastFront', 4.3, 0.7],
    ['Station4_EastRear', 4.3, -2.8],
  ];
  for (const [sName, sx, sz] of stationPositions) {
    anchors.push({
      id: `int_${sName.toLowerCase()}_task`,
      name: `BakedLight_${sName}_RingLamp`,
      zone: 'Interior_TattooBay',
      kind: 'Spot',
      position: [sx, 2.15, sz],
      direction: [0, -1, 0],
      colorHex: '#f5f9ff',
      intensity: 4.4,
      range: 5.5,
      spotAngleDeg: 64,
      mode: 'Baked',
    });
  }

  // 4. Stencil drafting lightpad & Autoclave sterile alcove
  anchors.push({
    id: 'int_stencil_desk',
    name: 'BakedLight_StencilLightpad',
    zone: 'Interior_Stencil',
    kind: 'Point',
    position: [-4.4, 1.35, -5.8],
    colorHex: '#d8f1ff',
    intensity: 2.2,
    range: 4.8,
    mode: 'Baked',
  });

  anchors.push({
    id: 'int_sterile_ceiling',
    name: 'BakedLight_AutoclaveSterilePanel',
    zone: 'Interior_SterileRoom',
    kind: 'Area',
    position: [3.6, 3.85, -6.0],
    direction: [0, -1, 0],
    colorHex: '#effaff',
    intensity: 4.8,
    range: 7.5,
    areaSize: [1.8, 1.2],
    mode: 'Baked',
  });

  return anchors;
}
