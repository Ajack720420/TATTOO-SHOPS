import * as THREE from 'three';
import type { FordPlantMaterials } from './fordPlantMaterials';

export type TruckBuildStage = 'biw_shell' | 'chassis_marriage' | 'trimmed' | 'finished';

export interface FordVehicleSpecs {
  readonly overallLength: number;
  readonly bodyWidth: number;
  readonly roofHalfWidth: number;
  readonly shoulderHalfWidth: number;
  readonly overallHeight: number;
  readonly wheelbase: number;
  readonly frontAxleZ: number;
  readonly rearAxleZ: number;
  readonly trackHalfWidth: number;
  readonly wheelRadius: number;
  readonly tireWidth: number;
  readonly wheelArchRadius: number;
  readonly rimRadius: number;
}

/**
 * Calibrated 2024–2025 Ford F-150 SuperCrew 4x4 physical dimensions (1 unit = 1 meter).
 * Maintains exact assembly-line skillet & decking-lift envelope clearance while delivering
 * authentic automotive proportions, tumblehome, and wheel-arch clearance.
 */
export const FORD_F150_SPECS: FordVehicleSpecs = {
  overallLength: 5.44,
  bodyWidth: 2.02,
  roofHalfWidth: 0.77,
  shoulderHalfWidth: 0.96,
  overallHeight: 1.94,
  wheelbase: 3.3,
  frontAxleZ: -1.62,
  rearAxleZ: 1.68,
  trackHalfWidth: 0.87,
  wheelRadius: 0.42,
  tireWidth: 0.29,
  wheelArchRadius: 0.488,
  rimRadius: 0.255,
};

/**
 * Front 3/4 hero automotive inspection camera framing finished F-150 Pre-Audit truck on Line 1.
 * Clear of overhead stanchions and Quality Tunnel walls with optimal light-strip clearcoat highlights.
 */
export const FORD_VEHICLE_INSPECT_CAMERA = {
  position: [-5.55, 1.82, -28.25] as [number, number, number],
  target: [-8.0, 1.04, -22.1] as [number, number, number],
  fov: 38,
};

/**
 * Builds a smooth indexed quad-strip surface lofted through ordered 3D cross-section rings.
 * Section order: front (-Z) to rear (+Z). Point order within each section: left (-X) over top (+Y) to right (+X)
 * so cross product (T_z x T_ring) consistently yields outward-facing unit normals.
 */
export function buildLoftedSurfaceGeometry(
  sections: ReadonlyArray<ReadonlyArray<[number, number, number]>>,
  options?: { closeRing?: boolean; capStart?: boolean; capEnd?: boolean },
): THREE.BufferGeometry {
  const numSections = sections.length;
  if (numSections < 2) {
    throw new Error('buildLoftedSurfaceGeometry requires at least 2 cross-sections');
  }
  const ringLen = sections[0].length;
  if (ringLen < 2) {
    throw new Error('Each cross-section must contain at least 2 points');
  }

  const closeRing = options?.closeRing ?? false;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < numSections; i++) {
    const sec = sections[i];
    const v = i / (numSections - 1);
    for (let j = 0; j < ringLen; j++) {
      const [x, y, z] = sec[j];
      positions.push(x, y, z);
      uvs.push(j / Math.max(1, ringLen - 1), v);
    }
  }

  const segsPerRing = closeRing ? ringLen : ringLen - 1;
  for (let i = 0; i < numSections - 1; i++) {
    for (let j = 0; j < segsPerRing; j++) {
      const jNext = (j + 1) % ringLen;
      const a = i * ringLen + j;
      const b = (i + 1) * ringLen + j;
      const c = (i + 1) * ringLen + jNext;
      const d = i * ringLen + jNext;
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  // Optional planar fan end caps for closed cross-sections
  if (options?.capStart && ringLen >= 3) {
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (const [x, y, z] of sections[0]) {
      cx += x;
      cy += y;
      cz += z;
    }
    const centerIdx = positions.length / 3;
    positions.push(cx / ringLen, cy / ringLen, cz / ringLen);
    uvs.push(0.5, 0.5);
    for (let j = 0; j < segsPerRing; j++) {
      const jNext = (j + 1) % ringLen;
      indices.push(centerIdx, j, jNext);
    }
  }

  if (options?.capEnd && ringLen >= 3) {
    const lastSec = sections[numSections - 1];
    const base = (numSections - 1) * ringLen;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (const [x, y, z] of lastSec) {
      cx += x;
      cy += y;
      cz += z;
    }
    const centerIdx = positions.length / 3;
    positions.push(cx / ringLen, cy / ringLen, cz / ringLen);
    uvs.push(0.5, 0.5);
    for (let j = 0; j < segsPerRing; j++) {
      const jNext = (j + 1) % ringLen;
      indices.push(centerIdx, base + jNext, base + j);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Evaluates the sculpted outer half-width of the Ford F-150 body flank at a given (y, z),
 * producing authentic barrel-sided door curvature, lower rocker tuck-in, muscular shoulder line,
 * and plan-view front/rear corner rounding.
 */
export function evaluateF150BodyHalfWidth(y: number, z: number): number {
  const baseHalfW = FORD_F150_SPECS.shoulderHalfWidth; // 0.96m at beltline shoulder

  // Vertical barrel curvature: peaks slightly around y = 0.98m, tucks in gracefully at lower rocker & upper shoulder
  const dy = (y - 0.96) / 0.44;
  const verticalBarrel = 1.0 - 0.055 * Math.min(1.6, dy * dy);

  // Plan-view front nose taper (smooth S-curve starting gently aft of front axle) & rear tailgate corner bevel
  let planTaper = 1.0;
  if (z < -1.55) {
    const t = Math.min(1, (-1.55 - z) / 1.02);
    const smoothT = t * t * (3 - 2 * t);
    planTaper -= 0.088 * smoothT;
  } else if (z > 2.15) {
    const t = Math.min(1, (z - 2.15) / 0.5);
    const smoothT = t * t * (3 - 2 * t);
    planTaper -= 0.044 * smoothT;
  }

  // Subtle muscular fender blister swell over front (-1.62) and rear (+1.68) wheel arches
  const dFront = (z - FORD_F150_SPECS.frontAxleZ) / 0.62;
  const dRear = (z - FORD_F150_SPECS.rearAxleZ) / 0.65;
  const archSwell =
    0.02 * Math.exp(-dFront * dFront * 1.4) + 0.024 * Math.exp(-dRear * dRear * 1.4);

  return baseHalfW * verticalBarrel * planTaper + archSwell;
}

/**
 * Builds a single side's NURBS-style sculpted lower body flank (front fender + crew-cab doors + pickup bed wall)
 * via dense multi-station lofting with semicircular wheel-arch cutouts, stamped wheel-arch lip flanges,
 * Ford F-150 front-door stepped beltline, muscular mid-body character crease, and curved nose/tail wrap-around.
 */
function createSculptedBodyFlankGeo(side: -1 | 1, cabOnly = false): THREE.BufferGeometry {
  const s = side;
  const frontZ = -2.565;
  const rearZ = cabOnly ? 0.44 : 2.585;
  const archR = FORD_F150_SPECS.wheelArchRadius; // 0.488
  const archY = 0.44;
  const fz = FORD_F150_SPECS.frontAxleZ; // -1.62
  const rz = FORD_F150_SPECS.rearAxleZ; // +1.68

  // Build strictly sorted Z stations with dense angular sampling across semicircular wheel arches
  const rawZ: number[] = [
    frontZ,
    -2.54,
    -2.49,
    -2.41,
    -2.3,
    -2.18,
  ];
  // Front wheel-arch semicircular arc (13 evenly spaced angular stations)
  const archStart = fz - archR + 0.008;
  const archEnd = fz + archR - 0.008;
  for (let i = 0; i <= 12; i++) {
    const theta = THREE.MathUtils.lerp(Math.PI - 0.04, 0.04, i / 12);
    rawZ.push(fz + Math.cos(theta) * archR);
  }
  rawZ.push(archStart, archEnd);
  rawZ.push(-1.05, -0.94, -0.82, -0.6, -0.34, -0.05, 0.24, 0.42);

  if (!cabOnly) {
    rawZ.push(0.49, 0.72, 0.98, 1.15);
    for (let i = 0; i <= 12; i++) {
      const theta = THREE.MathUtils.lerp(Math.PI - 0.04, 0.04, i / 12);
      rawZ.push(rz + Math.cos(theta) * archR);
    }
    rawZ.push(2.22, 2.38, 2.49, 2.555, rearZ);
  } else {
    rawZ.push(0.44);
  }

  rawZ.sort((a, b) => a - b);
  const zStations: number[] = [];
  for (const z of rawZ) {
    if (zStations.length === 0 || z - zStations[zStations.length - 1] > 0.012) {
      zStations.push(z);
    }
  }

  const evalBeltY = (z: number): number => {
    if (z < -1.26) {
      const t = Math.max(0, Math.min(1, (-1.26 - z) / (-1.26 - frontZ)));
      return 1.33 - 0.145 * Math.pow(t, 1.85);
    }
    if (z <= -1.14) {
      const t = (z + 1.26) / 0.12;
      return THREE.MathUtils.lerp(1.33, 1.28, t * t * (3 - 2 * t));
    }
    if (z <= -0.92) return 1.28;
    if (z <= -0.78) {
      const t = (z + 0.92) / 0.14;
      return THREE.MathUtils.lerp(1.28, 1.33, t * t * (3 - 2 * t));
    }
    if (z >= 0.43 && z <= 0.49 && !cabOnly) {
      return 1.32;
    }
    return z > 0.48 ? 1.34 : 1.33;
  };

  const evalBottomY = (z: number): number => {
    let rocker = 0.46;
    if (z < -2.1) {
      const t = Math.min(1, (-2.1 - z) / 0.465);
      rocker = THREE.MathUtils.lerp(0.48, 0.62, t * t);
    } else if (z > 2.18) {
      const t = Math.min(1, (z - 2.18) / 0.405);
      rocker = THREE.MathUtils.lerp(0.5, 0.63, t * t);
    }
    let archClip = 0;
    const df = Math.abs(z - fz);
    if (df < archR) {
      archClip = Math.max(archClip, archY + Math.sqrt(Math.max(0, archR * archR - df * df)));
    }
    if (!cabOnly) {
      const dr = Math.abs(z - rz);
      if (dr < archR) {
        archClip = Math.max(archClip, archY + Math.sqrt(Math.max(0, archR * archR - dr * dr)));
      }
    }
    return Math.max(rocker, archClip);
  };

  const sections: Array<Array<[number, number, number]>> = zStations.map((z) => {
    const yBot = evalBottomY(z);
    const yTop = evalBeltY(z);

    // Smooth wrap-around corner rounding into the front grille/headlamps & rear tailgate/taillights
    let cornerInset = 0;
    if (z < -2.42) {
      const t = Math.min(1, (-2.42 - z) / (-2.42 - frontZ));
      cornerInset = 0.115 * Math.pow(t, 2.2);
    } else if (!cabOnly && z > 2.44) {
      const t = Math.min(1, (z - 2.44) / (rearZ - 2.44));
      cornerInset = 0.085 * Math.pow(t, 2.2);
    }

    const vFractions = [0.0, 0.16, 0.38, 0.62, 0.82, 0.94, 1.0];
    const outerAt = (t: number): number => {
      const y = THREE.MathUtils.lerp(yBot, yTop, t);
      const baseX = evaluateF150BodyHalfWidth(y, z) - cornerInset;
      // Muscular Ford F-150 beltline shoulder crease + lower rocker contour kick
      const shoulderRidge = 0.014 * Math.exp(-Math.pow((t - 0.8) / 0.14, 2));
      const lowerKick = -0.01 * Math.exp(-Math.pow((t - 0.14) / 0.12, 2));
      const topRoll = t >= 0.98 ? -0.022 : t >= 0.92 ? -0.006 : 0;
      return baseX + shoulderRidge + lowerKick + topRoll;
    };

    const innerLipX = Math.max(0.56, outerAt(0.0) - 0.075);
    const innerTopX = Math.max(0.56, outerAt(1.0) - 0.12);

    // Ordered from bottom inner arch return -> outer body skin -> top inner bed/cowl lip
    // On left flank (-X), T_section(+Z) x T_ring = outward (-X / -Y arch / +Y top)!
    const ring: Array<[number, number, number]> = [
      [s * innerLipX, yBot - 0.004, z],
      ...vFractions.map((t): [number, number, number] => [
        s * outerAt(t),
        THREE.MathUtils.lerp(yBot, yTop, t),
        z,
      ]),
      [s * innerTopX, yTop - 0.014, z],
    ];

    return s > 0 ? [...ring].reverse() : ring;
  });

  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds the sculpted multi-station lofted Ford F-150 Hood with plan-view rounded leading edge,
 * center power-dome crown, twin stamped F-150 hood character ribs, and curved fender roll-downs.
 */
function createSculptedHoodGeo(): THREE.BufferGeometry {
  const stations: Array<{ z: number; baseY: number; crown: number; noseLead: number }> = [
    { z: -2.575, baseY: 1.182, crown: 0.028, noseLead: 0.095 },
    { z: -2.51, baseY: 1.228, crown: 0.038, noseLead: 0.082 },
    { z: -2.38, baseY: 1.26, crown: 0.048, noseLead: 0.062 },
    { z: -2.2, baseY: 1.278, crown: 0.054, noseLead: 0.044 },
    { z: -1.96, baseY: 1.296, crown: 0.058, noseLead: 0.028 },
    { z: -1.7, baseY: 1.314, crown: 0.056, noseLead: 0.016 },
    { z: -1.45, baseY: 1.329, crown: 0.05, noseLead: 0.006 },
    { z: -1.25, baseY: 1.34, crown: 0.042, noseLead: 0.0 },
  ];

  // Cross-section normalized x offsets from left (-1) over twin power-dome ridges to right (+1)
  const uProfile: Array<{ u: number; dy: number; domeWeight: number }> = [
    { u: -1.0, dy: -0.028, domeWeight: 0.0 },
    { u: -0.86, dy: 0.008, domeWeight: 0.25 },
    { u: -0.58, dy: 0.016, domeWeight: 0.65 },
    { u: -0.44, dy: 0.035, domeWeight: 1.0 }, // Left F-150 power-dome crease
    { u: -0.22, dy: 0.025, domeWeight: 0.9 },
    { u: 0.0, dy: 0.03, domeWeight: 0.95 }, // Subtle center hood crown
    { u: 0.22, dy: 0.025, domeWeight: 0.9 },
    { u: 0.44, dy: 0.035, domeWeight: 1.0 }, // Right F-150 power-dome crease
    { u: 0.58, dy: 0.016, domeWeight: 0.65 },
    { u: 0.86, dy: 0.008, domeWeight: 0.25 },
    { u: 1.0, dy: -0.028, domeWeight: 0.0 },
  ];

  const sections: Array<Array<[number, number, number]>> = stations.map((st, si) => {
    const domeFactor = si === 0 ? 0.32 : si === stations.length - 1 ? 0.55 : 1.0;
    const cornerTuck = si === 0 ? 0.065 : si === 1 ? 0.025 : 0.006;
    const halfW = evaluateF150BodyHalfWidth(st.baseY, st.z) - cornerTuck;
    return uProfile.map((p) => {
      const x = p.u * halfW;
      const zCurve = st.z - st.noseLead * (1 - p.u * p.u);
      const y = st.baseY + p.dy * domeFactor + st.crown * (1 - p.u * p.u) * 0.45;
      return [x, y, zCurve];
    });
  });

  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds the smoothly crowned, rain-channeled Crew-Cab Roof Panel with down-turned windshield/rear brows
 * and curved cant-rail drip edges (zero protruding boxy header bars).
 */
function createSculptedRoofGeo(): THREE.BufferGeometry {
  const zStations = [
    { z: -0.715, yEdge: 1.848, crown: 0.03, halfW: 0.755, lead: 0.044 },
    { z: -0.68, yEdge: 1.882, crown: 0.036, halfW: 0.772, lead: 0.038 },
    { z: -0.45, yEdge: 1.906, crown: 0.044, halfW: 0.785, lead: 0.02 },
    { z: -0.1, yEdge: 1.914, crown: 0.044, halfW: 0.786, lead: 0.008 },
    { z: 0.24, yEdge: 1.906, crown: 0.04, halfW: 0.778, lead: 0.004 },
    { z: 0.41, yEdge: 1.884, crown: 0.032, halfW: 0.768, lead: 0.0 },
    { z: 0.445, yEdge: 1.852, crown: 0.026, halfW: 0.748, lead: -0.008 },
  ];
  const uPts = [-1.0, -0.94, -0.82, -0.58, -0.25, 0.0, 0.25, 0.58, 0.82, 0.94, 1.0];

  const sections = zStations.map((st) =>
    uPts.map((u): [number, number, number] => {
      const absU = Math.abs(u);
      const x = u * st.halfW;
      const arch = Math.max(0, 1 - u * u);
      const sideRoll = absU > 0.94 ? -0.024 * ((absU - 0.94) / 0.06) : 0;
      const channel = Math.abs(absU - 0.82) < 0.04 ? -0.007 : 0;
      const y = st.yEdge + st.crown * Math.pow(arch, 0.75) + channel + sideRoll;
      const z = st.z - st.lead * arch;
      return [x, y, z];
    }),
  );

  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds a sleek, tapered lofted D-section cabin pillar connecting beltline shoulder cleanly into the roof cant rail.
 */
function createLoftedPillarGeo(
  pStart: THREE.Vector3,
  pEnd: THREE.Vector3,
  rxStart: number,
  rzStart: number,
  rxEnd: number,
  rzEnd: number,
  bow = new THREE.Vector3(0, 0, 0),
): THREE.BufferGeometry {
  const steps = 5;
  const ringSegs = 10;
  const tangent = new THREE.Vector3().subVectors(pEnd, pStart).normalize();
  const sideAxis = new THREE.Vector3(1, 0, 0);
  const fwdAxis = new THREE.Vector3().crossVectors(sideAxis, tangent).normalize();
  const realSide = new THREE.Vector3().crossVectors(tangent, fwdAxis).normalize();

  const sections: Array<Array<[number, number, number]>> = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const center = new THREE.Vector3()
      .lerpVectors(pStart, pEnd, t)
      .addScaledVector(bow, Math.sin(t * Math.PI));
    const rx = THREE.MathUtils.lerp(rxStart, rxEnd, t);
    const rz = THREE.MathUtils.lerp(rzStart, rzEnd, t);
    const ring: Array<[number, number, number]> = [];
    for (let j = 0; j < ringSegs; j++) {
      const ang = (j / ringSegs) * Math.PI * 2;
      const pt = center
        .clone()
        .addScaledVector(realSide, Math.cos(ang) * rx)
        .addScaledVector(fwdAxis, Math.sin(ang) * rz);
      ring.push([pt.x, pt.y, pt.z]);
    }
    sections.push(ring);
  }
  return buildLoftedSurfaceGeometry(sections, { closeRing: true, capStart: true, capEnd: true });
}

/**
 * Builds a smoothly curved automotive windshield panel fitting precisely between the raked A-pillars.
 */
function createCurvedWindshieldGeo(): THREE.BufferGeometry {
  const rows = 5;
  const cols = 7;
  const sections: Array<Array<[number, number, number]>> = [];

  for (let r = 0; r <= rows; r++) {
    const t = r / rows; // 0 = cowl base, 1 = roof header
    const zBase = THREE.MathUtils.lerp(-1.255, -0.685, t);
    const yBase = THREE.MathUtils.lerp(1.335, 1.885, t) + Math.sin(t * Math.PI) * 0.022;
    const halfW = THREE.MathUtils.lerp(0.86, 0.735, t);
    const bulgeZ = THREE.MathUtils.lerp(0.055, 0.036, t);

    const ring: Array<[number, number, number]> = [];
    for (let c = 0; c <= cols; c++) {
      const u = (c / cols) * 2 - 1;
      const arch = 1 - u * u;
      ring.push([u * halfW, yBase + arch * 0.024, zBase - bulgeZ * arch]);
    }
    sections.push(ring);
  }
  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds a curved wrap-around contoured bumper (front or rear) that sweeps seamlessly into the fenders.
 */
function createWrapAroundBumperGeo(isFront: boolean): THREE.BufferGeometry {
  const uAngles = [-1.0, -0.88, -0.72, -0.45, 0.0, 0.45, 0.72, 0.88, 1.0];
  const halfW = 0.995;
  const baseZ = isFront ? -2.54 : 2.55;
  const dir = isFront ? -1 : 1; // -1 projects forward (-Z), +1 projects rearward (+Z)

  // Profile rows from bottom lip -> outer crease -> upper step ledge -> inner tuck
  const rows = isFront
    ? [
        { y: 0.48, proj: 0.06, wScale: 0.96 },
        { y: 0.54, proj: 0.145, wScale: 1.0 },
        { y: 0.67, proj: 0.148, wScale: 1.0 },
        { y: 0.72, proj: 0.095, wScale: 0.99 },
        { y: 0.725, proj: 0.01, wScale: 0.95 },
      ]
    : [
        { y: 0.5, proj: 0.06, wScale: 0.96 },
        { y: 0.54, proj: 0.16, wScale: 1.0 },
        { y: 0.68, proj: 0.165, wScale: 1.0 },
        { y: 0.715, proj: 0.125, wScale: 0.99 },
        { y: 0.715, proj: 0.0, wScale: 0.95 },
      ];

  // Front bumper faces -Z: T_section = +Y (bottom-to-top rows) x T_ring (+X) -> -Z (outward).
  // Rear bumper faces +Z: T_section = -Y (reversed top-to-bottom rows) x T_ring (+X) -> +Z (outward).
  const orderedRows = isFront ? rows : [...rows].reverse();

  const sections = orderedRows.map((row) =>
    uAngles.map((u): [number, number, number] => {
      const absU = Math.abs(u);
      // Graceful corner wrap-around sweeping back toward the wheel arch
      const cornerSweep = absU > 0.7 ? Math.pow((absU - 0.7) / 0.3, 1.8) * 0.24 : 0;
      const centerCurve = (1 - u * u) * 0.055;
      const x = u * halfW * row.wScale;
      const z = baseZ + dir * (row.proj + centerCurve - cornerSweep);
      return [x, row.y, z];
    }),
  );

  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds a true bulged all-terrain truck tire via LatheGeometry rotated around the wheel axle (X-axis),
 * featuring rounded tread shoulders, bulging sidewalls, and a stepped alloy rim-guard bead.
 */
function createBulgedTireGeo(): THREE.BufferGeometry {
  const rOut = FORD_F150_SPECS.wheelRadius; // 0.42
  const rRim = FORD_F150_SPECS.rimRadius; // 0.255
  const hw = FORD_F150_SPECS.tireWidth * 0.5; // 0.145

  // LatheGeometry revolves around Y axis: Vector2(radius, axialOffset)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(rRim - 0.008, -hw + 0.014),
    new THREE.Vector2(rRim + 0.022, -hw + 0.002),
    new THREE.Vector2(rRim + 0.085, -hw - 0.008), // sidewall bulge
    new THREE.Vector2(rOut - 0.028, -hw + 0.004), // shoulder bevel
    new THREE.Vector2(rOut - 0.006, -hw + 0.026),
    new THREE.Vector2(rOut, -hw * 0.42),
    new THREE.Vector2(rOut + 0.004, 0), // subtle tread crown
    new THREE.Vector2(rOut, hw * 0.42),
    new THREE.Vector2(rOut - 0.006, hw - 0.026),
    new THREE.Vector2(rOut - 0.028, hw - 0.004),
    new THREE.Vector2(rRim + 0.085, hw + 0.008), // outer sidewall bulge
    new THREE.Vector2(rRim + 0.022, hw - 0.002),
    new THREE.Vector2(rRim - 0.008, hw - 0.014),
  ];

  const geo = new THREE.LatheGeometry(pts, 24);
  geo.rotateZ(Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a stepped concave outer alloy wheel rim flange via LatheGeometry.
 */
function createAlloyRimLipGeo(): THREE.BufferGeometry {
  const rRim = FORD_F150_SPECS.rimRadius;
  const hw = FORD_F150_SPECS.tireWidth * 0.5 - 0.012;
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(rRim - 0.04, -hw),
    new THREE.Vector2(rRim, -hw),
    new THREE.Vector2(rRim, hw - 0.018),
    new THREE.Vector2(rRim + 0.006, hw),
    new THREE.Vector2(rRim - 0.022, hw + 0.005),
    new THREE.Vector2(rRim - 0.036, hw - 0.018),
    new THREE.Vector2(rRim - 0.042, hw - 0.065),
  ];
  const geo = new THREE.LatheGeometry(pts, 22);
  geo.rotateZ(Math.PI * 0.5);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds a contoured matte-black wheel-arch fender flare hugging the semicircular wheel cutout.
 */
function createWheelArchFlareGeo(): THREE.BufferGeometry {
  const r = FORD_F150_SPECS.wheelArchRadius - 0.004;
  const geo = new THREE.TorusGeometry(r, 0.044, 10, 22, Math.PI - 0.14);
  geo.rotateZ(0.07);
  geo.rotateY(Math.PI * 0.5);
  // Flatten flare profile slightly along X so it hugs the body sheet-metal cleanly
  geo.scale(0.84, 1.0, 1.0);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds an inward/downward-facing wheel-well arch liner tunnel centered at (0,0,0) in (X-width, +Y-arch, Z).
 * Section +X x Ring(-Z -> +Y -> +Z) produces normals pointing directly toward the tire tread with zero protrusion.
 */
function createArchLinerGeo(): THREE.BufferGeometry {
  const r = FORD_F150_SPECS.wheelArchRadius - 0.012;
  const xEnds = [-0.23, 0.23];
  const steps = 18;
  const sections: Array<Array<[number, number, number]>> = xEnds.map((x) => {
    const pts: Array<[number, number, number]> = [];
    for (let i = 0; i <= steps; i++) {
      const theta = THREE.MathUtils.lerp(-0.1, Math.PI + 0.1, i / steps);
      const z = -Math.cos(theta) * r;
      const y = Math.sin(theta) * r;
      pts.push([x, y, z]);
    }
    return pts;
  });
  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds a sleek beveled rounded rectangle housing (for tow-mirror caps) centered at origin.
 */
function createRoundedHousingGeo(w: number, h: number, d: number, r: number): THREE.BufferGeometry {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const cr = Math.min(r, hw * 0.45, hh * 0.45);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  s.lineTo(hw, hh - cr);
  s.quadraticCurveTo(hw, hh, hw - cr, hh);
  s.lineTo(-hw + cr, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  s.lineTo(-hw, -hh + cr);
  s.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -d * 0.5);
  return geo;
}

/**
 * Builds a swept curved front grille plate/bar hugging the plan-view nose crown.
 */
function createCurvedNoseBarGeo(
  halfW: number,
  height: number,
  depth: number,
  crownZ: number,
): THREE.BufferGeometry {
  const uPts = [-1.0, -0.75, -0.45, 0.0, 0.45, 0.75, 1.0];
  const hh = height * 0.5;
  const rows = [
    { y: -hh * 0.78, zOff: depth * 0.4 },
    { y: -hh, zOff: 0.0 },
    { y: 0.0, zOff: -depth * 0.18 },
    { y: hh, zOff: 0.0 },
    { y: hh * 0.78, zOff: depth * 0.4 },
  ];
  const sections = rows.map((row) =>
    uPts.map((u): [number, number, number] => {
      const arch = 1 - u * u;
      const z = -crownZ * arch + row.zOff;
      return [u * halfW, row.y, z];
    }),
  );
  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds a swept corner-wrapping curved headlamp housing/lens conforming to the F-150 fender nose radius.
 */
function createSweptHeadlampGeo(side: -1 | 1, depthBias: number, radiusScale = 1.0): THREE.BufferGeometry {
  const s = side;
  const uPts = [0.0, 0.25, 0.55, 0.82, 1.0]; // inner -> outer fender corner
  const yPts = [-0.158, -0.125, 0.0, 0.125, 0.158];
  const rows = yPts.map((y) => {
    const ring = uPts.map((u): [number, number, number] => {
      const localX = s * THREE.MathUtils.lerp(-0.08, 0.118, u) * radiusScale;
      const cornerSweep = Math.pow(u, 1.8) * 0.095;
      const yCurv = Math.pow(Math.abs(y) / 0.158, 2) * 0.012;
      const yTaper = y * (1 - 0.14 * u);
      return [localX, yTaper, cornerSweep + yCurv + depthBias];
    });
    return s < 0 ? [...ring].reverse() : ring;
  });
  return buildLoftedSurfaceGeometry(rows);
}

/**
 * Builds a contoured lofted pickup tailgate with upper aero lip spoiler and smooth corner transitions.
 */
function createSculptedTailgateGeo(): THREE.BufferGeometry {
  const uPts = [-1.0, -0.82, -0.5, 0.0, 0.5, 0.82, 1.0];
  const rows = [
    { y: 0.71, z: 2.58, w: 0.83 },
    { y: 0.82, z: 2.61, w: 0.85 },
    { y: 1.05, z: 2.605, w: 0.855 },
    { y: 1.28, z: 2.615, w: 0.85 },
    { y: 1.355, z: 2.635, w: 0.845 }, // integrated tailgate upper lip spoiler
    { y: 1.35, z: 2.52, w: 0.84 },
  ];
  const ordered = [...rows].reverse();
  const sections = ordered.map((r) =>
    uPts.map((u): [number, number, number] => {
      const crown = (1 - u * u) * 0.025;
      return [u * r.w, r.y, r.z + crown];
    }),
  );
  return buildLoftedSurfaceGeometry(sections);
}

/**
 * Builds an iconic Ford F-150 C-Clamp LED DRL light tube sweeping backward around the front fender corner.
 */
function createCClampDrlGeo(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-s * 0.075, 0.132, -0.014),
    new THREE.Vector3(s * 0.038, 0.128, 0.008),
    new THREE.Vector3(s * 0.09, 0.104, 0.046),
    new THREE.Vector3(s * 0.096, 0.0, 0.064),
    new THREE.Vector3(s * 0.09, -0.104, 0.046),
    new THREE.Vector3(s * 0.038, -0.126, 0.008),
    new THREE.Vector3(-s * 0.075, -0.13, -0.014),
  ]);
  return new THREE.TubeGeometry(curve, 24, 0.014, 8, false);
}

/**
 * Builds a 3D wrap-around C-blade LED taillight light-guide projecting cleanly rearward (+Z).
 */
function createTaillightCBladeGeo(side: -1 | 1): THREE.BufferGeometry {
  const s = side;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-s * 0.06, 0.18, 0.028),
    new THREE.Vector3(s * 0.052, 0.18, 0.024),
    new THREE.Vector3(s * 0.075, 0.0, -0.008),
    new THREE.Vector3(s * 0.052, -0.18, 0.024),
    new THREE.Vector3(-s * 0.06, -0.18, 0.028),
  ]);
  return new THREE.TubeGeometry(curve, 18, 0.017, 7, false);
}

/**
 * Builds a true helical front coil-over suspension spring visible behind the front wheel arches.
 */
function createCoilSpringGeo(): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const turns = 5.5;
  const segs = 36;
  const height = 0.34;
  const radius = 0.052;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const ang = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(ang) * radius, t * height, Math.sin(ang) * radius));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.011, 5, false);
}

/**
 * Builds a sculpted aerodynamic shark-fin roof antenna.
 */
function createSharkFinGeo(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.095, 0);
  s.quadraticCurveTo(-0.02, 0.058, 0.075, 0.078);
  s.quadraticCurveTo(0.088, 0.045, 0.078, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  geo.rotateY(-Math.PI * 0.5);
  geo.translate(0.011, 0, 0);
  return geo;
}

/**
 * Builds a contoured automotive captain's chair bucket seat backrest.
 */
function createSeatBackShapeGeo(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(-0.22, 0);
  s.quadraticCurveTo(-0.25, 0.28, -0.19, 0.54);
  s.quadraticCurveTo(0, 0.59, 0.19, 0.54);
  s.quadraticCurveTo(0.25, 0.28, 0.22, 0);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.028,
    bevelSize: 0.022,
    bevelSegments: 2,
  });
  geo.translate(0, 0, -0.045);
  return geo;
}

/**
 * Shared per-material-instance geometry cache so all 24 vehicles (18 pickup trucks + 6 monorail cabs)
 * share heavy sculpted BufferGeometries with zero duplication and 100% leak-free disposal.
 */
interface FordVehicleGeoCache {
  flankLeft: THREE.BufferGeometry;
  flankRight: THREE.BufferGeometry;
  cabOnlyLeft: THREE.BufferGeometry;
  cabOnlyRight: THREE.BufferGeometry;
  hood: THREE.BufferGeometry;
  roof: THREE.BufferGeometry;
  windshield: THREE.BufferGeometry;
  frontBumper: THREE.BufferGeometry;
  rearBumper: THREE.BufferGeometry;
  tailgate: THREE.BufferGeometry;
  grilleBacking: THREE.BufferGeometry;
  grilleBar: THREE.BufferGeometry;
  grilleFrameBar: THREE.BufferGeometry;
  lampLensLeft: THREE.BufferGeometry;
  lampLensRight: THREE.BufferGeometry;
  lampBucketLeft: THREE.BufferGeometry;
  lampBucketRight: THREE.BufferGeometry;
  aPillarLeft: THREE.BufferGeometry;
  aPillarRight: THREE.BufferGeometry;
  bPillarLeft: THREE.BufferGeometry;
  bPillarRight: THREE.BufferGeometry;
  cPillarLeft: THREE.BufferGeometry;
  cPillarRight: THREE.BufferGeometry;
  tire: THREE.BufferGeometry;
  rimLip: THREE.BufferGeometry;
  archFlare: THREE.BufferGeometry;
  archLiner: THREE.BufferGeometry;
  drlLeft: THREE.BufferGeometry;
  drlRight: THREE.BufferGeometry;
  tailBladeLeft: THREE.BufferGeometry;
  tailBladeRight: THREE.BufferGeometry;
  coilSpring: THREE.BufferGeometry;
  sharkFin: THREE.BufferGeometry;
  seatBack: THREE.BufferGeometry;
  seatCushion: THREE.BufferGeometry;
  seatHeadrest: THREE.BufferGeometry;
  rearBenchBase: THREE.BufferGeometry;
  rearBenchBack: THREE.BufferGeometry;
  dashUpper: THREE.BufferGeometry;
  wheelSpoke: THREE.BufferGeometry;
  lugNut: THREE.BufferGeometry;
  brakeRotor: THREE.BufferGeometry;
  brakeCaliper: THREE.BufferGeometry;
  mirrorLowerCap: THREE.BufferGeometry;
  mirrorUpperCap: THREE.BufferGeometry;
}

const vehicleGeoCacheMap = new WeakMap<FordPlantMaterials, FordVehicleGeoCache>();

function getVehicleGeoCache(mats: FordPlantMaterials): FordVehicleGeoCache {
  let cached = vehicleGeoCacheMap.get(mats);
  if (cached) return cached;

  const archLiner = createArchLinerGeo();

  const wheelSpoke = new THREE.BoxGeometry(0.026, 0.19, 0.026);
  const lugNut = new THREE.CylinderGeometry(0.011, 0.011, 0.024, 6);
  lugNut.rotateZ(Math.PI * 0.5);

  const brakeRotor = new THREE.CylinderGeometry(0.195, 0.195, 0.032, 18);
  brakeRotor.rotateZ(Math.PI * 0.5);

  const brakeCaliper = new THREE.BoxGeometry(0.068, 0.145, 0.088);
  const mirrorLowerCap = createRoundedHousingGeo(0.155, 0.105, 0.115, 0.035);
  const mirrorUpperCap = createRoundedHousingGeo(0.158, 0.082, 0.118, 0.032);

  const shX = 0.91;
  const rfX = FORD_F150_SPECS.roofHalfWidth;

  cached = {
    flankLeft: createSculptedBodyFlankGeo(-1, false),
    flankRight: createSculptedBodyFlankGeo(1, false),
    cabOnlyLeft: createSculptedBodyFlankGeo(-1, true),
    cabOnlyRight: createSculptedBodyFlankGeo(1, true),
    hood: createSculptedHoodGeo(),
    roof: createSculptedRoofGeo(),
    windshield: createCurvedWindshieldGeo(),
    frontBumper: createWrapAroundBumperGeo(true),
    rearBumper: createWrapAroundBumperGeo(false),
    tailgate: createSculptedTailgateGeo(),
    grilleBacking: createCurvedNoseBarGeo(0.66, 0.42, 0.06, 0.065),
    grilleBar: createCurvedNoseBarGeo(0.67, 0.044, 0.05, 0.07),
    grilleFrameBar: createCurvedNoseBarGeo(0.67, 0.036, 0.055, 0.065),
    lampLensLeft: createSweptHeadlampGeo(-1, -0.022, 1.0),
    lampLensRight: createSweptHeadlampGeo(1, -0.022, 1.0),
    lampBucketLeft: createSweptHeadlampGeo(-1, 0.015, 0.99),
    lampBucketRight: createSweptHeadlampGeo(1, 0.015, 0.99),
    aPillarLeft: createLoftedPillarGeo(
      new THREE.Vector3(-shX, 1.3, -1.25),
      new THREE.Vector3(-rfX, 1.875, -0.68),
      0.046,
      0.052,
      0.038,
      0.042,
      new THREE.Vector3(-0.015, 0.025, 0),
    ),
    aPillarRight: createLoftedPillarGeo(
      new THREE.Vector3(shX, 1.3, -1.25),
      new THREE.Vector3(rfX, 1.875, -0.68),
      0.046,
      0.052,
      0.038,
      0.042,
      new THREE.Vector3(0.015, 0.025, 0),
    ),
    bPillarLeft: createLoftedPillarGeo(
      new THREE.Vector3(-(shX + 0.005), 1.31, -0.34),
      new THREE.Vector3(-(rfX + 0.004), 1.88, -0.32),
      0.034,
      0.066,
      0.03,
      0.058,
    ),
    bPillarRight: createLoftedPillarGeo(
      new THREE.Vector3(shX + 0.005, 1.31, -0.34),
      new THREE.Vector3(rfX + 0.004, 1.88, -0.32),
      0.034,
      0.066,
      0.03,
      0.058,
    ),
    cPillarLeft: createLoftedPillarGeo(
      new THREE.Vector3(-shX, 1.31, 0.38),
      new THREE.Vector3(-rfX, 1.87, 0.38),
      0.056,
      0.088,
      0.048,
      0.075,
    ),
    cPillarRight: createLoftedPillarGeo(
      new THREE.Vector3(shX, 1.31, 0.38),
      new THREE.Vector3(rfX, 1.87, 0.38),
      0.056,
      0.088,
      0.048,
      0.075,
    ),
    tire: createBulgedTireGeo(),
    rimLip: createAlloyRimLipGeo(),
    archFlare: createWheelArchFlareGeo(),
    archLiner,
    drlLeft: createCClampDrlGeo(-1),
    drlRight: createCClampDrlGeo(1),
    tailBladeLeft: createTaillightCBladeGeo(-1),
    tailBladeRight: createTaillightCBladeGeo(1),
    coilSpring: createCoilSpringGeo(),
    sharkFin: createSharkFinGeo(),
    seatBack: createSeatBackShapeGeo(),
    seatCushion: createRoundedHousingGeo(0.46, 0.11, 0.44, 0.04),
    seatHeadrest: createRoundedHousingGeo(0.21, 0.13, 0.08, 0.035),
    rearBenchBase: createRoundedHousingGeo(1.42, 0.12, 0.44, 0.04),
    rearBenchBack: createRoundedHousingGeo(1.42, 0.5, 0.1, 0.04),
    dashUpper: createRoundedHousingGeo(1.56, 0.2, 0.4, 0.045),
    wheelSpoke,
    lugNut,
    brakeRotor,
    brakeCaliper,
    mirrorLowerCap,
    mirrorUpperCap,
  };
  vehicleGeoCacheMap.set(mats, cached);
  return cached;
}


/**
 * Builds a realistic Ford F-150 6-split-spoke concave alloy wheel with bulged all-terrain tire,
 * machined brake rotor, painted red multi-piston caliper, 6 chrome lug nuts & Blue Oval center cap.
 */
function buildSculptedTruckWheel(
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  outSign: -1 | 1,
): THREE.Group {
  const wheelGrp = new THREE.Group();

  // 1. Bulged All-Terrain Tire (LatheGeometry with rounded sidewalls)
  const tire = new THREE.Mesh(geo.tire, mats.tireRubber);
  tire.castShadow = true;
  tire.receiveShadow = true;
  wheelGrp.add(tire);

  // 2. Stepped Machined Outer Alloy Rim Lip + Dark Recessed Inner Barrel
  const rimLip = new THREE.Mesh(geo.rimLip, mats.alloyRim);
  if (outSign < 0) rimLip.rotation.y = Math.PI;
  wheelGrp.add(rimLip);

  const innerBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.228, 0.228, 0.23, 18),
    mats.chassisFrameBlack,
  );
  innerBarrel.rotation.z = Math.PI * 0.5;
  innerBarrel.position.x = -outSign * 0.018;
  wheelGrp.add(innerBarrel);

  // 3. Vented Steel Brake Rotor + Red Painted Multi-Piston Brake Caliper visible through open spokes
  const rotor = new THREE.Mesh(geo.brakeRotor, mats.brakeDiscSteel);
  rotor.position.x = outSign * 0.042;
  wheelGrp.add(rotor);

  const caliper = new THREE.Mesh(geo.brakeCaliper, mats.toolChestRed);
  caliper.position.set(outSign * 0.055, 0.082, -0.125);
  caliper.rotation.x = 0.52;
  wheelGrp.add(caliper);

  // 4. Concave 6-Split-Spoke (12 Y-Spokes) Machined Alloy Face
  for (let sp = 0; sp < 6; sp++) {
    const baseAng = (sp / 6) * Math.PI * 2;
    for (const pairOff of [-0.145, 0.145]) {
      const ang = baseAng + pairOff;
      const spoke = new THREE.Mesh(geo.wheelSpoke, mats.alloyRim);
      // Angle spokes slightly concavely from outer lip into hub center
      const rMid = 0.148;
      spoke.position.set(outSign * 0.112, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.order = 'XYZ';
      spoke.rotation.x = ang - pairOff * 0.35;
      spoke.rotation.z = outSign * 0.13;
      wheelGrp.add(spoke);
    }

    // 6 Chrome Hex Lug Nuts around concave hub dish
    const lugAng = baseAng + Math.PI / 6;
    const lug = new THREE.Mesh(geo.lugNut, mats.chromeHardware);
    lug.position.set(outSign * 0.105, Math.cos(lugAng) * 0.056, Math.sin(lugAng) * 0.056);
    wheelGrp.add(lug);
  }

  // 5. Machined Center Hub Dish + Ford Blue Oval Center Cap
  const hubDish = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.088, 0.05, 14), mats.alloyRim);
  hubDish.rotation.z = Math.PI * 0.5;
  hubDish.position.x = outSign * 0.095;
  wheelGrp.add(hubDish);

  const centerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.018, 12), mats.truckPaintBlue);
  centerCap.rotation.z = Math.PI * 0.5;
  centerCap.position.x = outSign * 0.122;
  wheelGrp.add(centerCap);

  return wheelGrp;
}

/**
 * Adds the complete visible interior cabin (floorpan, seats, dashboard with carbon fiber trim,
 * glowing SYNC screen, gauge cluster, steering wheel, center console & headliner).
 */
function addVehicleInteriorCabin(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  trimmed: boolean,
  bodyOffsetY: number,
): void {
  const cabin = new THREE.Group();
  cabin.position.y = bodyOffsetY;
  parent.add(cabin);

  const baseMat = trimmed ? mats.cockpitSoftTouchLeather : mats.truckPrimerEcoat;

  // Cab floorpan + center transmission tunnel + front firewall + rear cab wall
  const floorPan = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.08, 1.72), baseMat);
  floorPan.position.set(0, 0.62, -0.42);
  cabin.add(floorPan);

  const firewall = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.68, 0.07), baseMat);
  firewall.position.set(0, 0.96, -1.24);
  cabin.add(firewall);

  const rearBulkhead = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.72, 0.08), baseMat);
  rearBulkhead.position.set(0, 0.98, 0.42);
  cabin.add(rearBulkhead);

  if (!trimmed) {
    // Bare BIW stamped cross-car steel IP beam visible through open windshield aperture
    const ccBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.038, 1.62, 10),
      mats.conduitGalvanized,
    );
    ccBeam.rotation.z = Math.PI * 0.5;
    ccBeam.position.set(0, 1.12, -1.04);
    cabin.add(ccBeam);
    return;
  }

  // Sculpted Dark Soft-Touch Dashboard Upper Pad + Instrument Binnacle + Carbon Fiber Trim Strip
  const dashUpper = new THREE.Mesh(geo.dashUpper, mats.cockpitSoftTouchLeather);
  dashUpper.position.set(0, 1.19, -1.04);
  cabin.add(dashUpper);

  const dashCarbon = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.075, 0.05), mats.interiorTrimCarbon);
  dashCarbon.position.set(0, 1.18, -0.82);
  cabin.add(dashCarbon);

  // Driver gauge hood + glowing digital cluster
  const binnacle = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.24), mats.cockpitSoftTouchLeather);
  binnacle.position.set(-0.44, 1.32, -0.96);
  cabin.add(binnacle);

  const clusterScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.1), mats.cockpitGaugeClusterMat);
  clusterScreen.position.set(-0.44, 1.28, -0.835);
  cabin.add(clusterScreen);

  // Center 12-inch SYNC Infotainment Screen + Carbon Console Waterfall + Shifter
  const syncScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.21), mats.cockpitSyncScreenMat);
  syncScreen.position.set(0, 1.18, -0.79);
  cabin.add(syncScreen);

  const centerConsole = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.34, 0.92), mats.cockpitSoftTouchLeather);
  centerConsole.position.set(0, 0.84, -0.48);
  cabin.add(centerConsole);

  const consoleTopCarbon = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.03, 0.62), mats.interiorTrimCarbon);
  consoleTopCarbon.position.set(0, 1.02, -0.58);
  cabin.add(consoleTopCarbon);

  // Sculpted 3-Spoke Steering Wheel on tilted column (driver side -X)
  const steerGrp = new THREE.Group();
  steerGrp.position.set(-0.44, 1.21, -0.74);
  steerGrp.rotation.x = 0.38;
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.022, 8, 18), mats.cockpitSoftTouchLeather);
  steerGrp.add(wheelRim);
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.05, 12), mats.tireRubber);
  wheelHub.rotation.x = Math.PI * 0.5;
  steerGrp.add(wheelHub);
  cabin.add(steerGrp);

  // Rearview Mirror mounted to upper windshield header
  const mirrorStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.09, 6), mats.tireRubber);
  mirrorStem.position.set(0, 1.81, -0.75);
  cabin.add(mirrorStem);
  const intMirror = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.058, 0.032), mats.tireRubber);
  intMirror.position.set(0, 1.76, -0.75);
  cabin.add(intMirror);

  // Front Sculpted Leather Captain's Chairs (Driver & Passenger)
  for (const sx of [-0.46, 0.46]) {
    const seatGrp = new THREE.Group();
    seatGrp.position.set(sx, 0.72, -0.45);

    const cushion = new THREE.Mesh(geo.seatCushion, mats.cockpitSoftTouchLeather);
    cushion.position.set(0, 0.07, 0);
    cushion.rotation.x = Math.PI * 0.5;
    seatGrp.add(cushion);

    const backrest = new THREE.Mesh(geo.seatBack, mats.cockpitSoftTouchLeather);
    backrest.position.set(0, 0.12, 0.2);
    backrest.rotation.x = -0.22;
    seatGrp.add(backrest);

    // Twin chrome headrest posts + contoured headrest cushion
    for (const px of [-0.06, 0.06]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 6), mats.chromeHardware);
      post.position.set(px, 0.72, 0.31);
      seatGrp.add(post);
    }
    const headrest = new THREE.Mesh(geo.seatHeadrest, mats.cockpitSoftTouchLeather);
    headrest.position.set(0, 0.81, 0.32);
    seatGrp.add(headrest);

    cabin.add(seatGrp);
  }

  // Rear SuperCrew 60/40 Sculpted Bench Seat with 3 Adjustable Headrests
  const rearBenchBase = new THREE.Mesh(geo.rearBenchBase, mats.cockpitSoftTouchLeather);
  rearBenchBase.position.set(0, 0.79, 0.08);
  rearBenchBase.rotation.x = Math.PI * 0.5;
  cabin.add(rearBenchBase);

  const rearBenchBack = new THREE.Mesh(geo.rearBenchBack, mats.cockpitSoftTouchLeather);
  rearBenchBack.position.set(0, 1.12, 0.31);
  rearBenchBack.rotation.x = -0.15;
  cabin.add(rearBenchBack);

  for (const hx of [-0.46, 0.0, 0.46]) {
    const rHead = new THREE.Mesh(geo.seatHeadrest, mats.cockpitSoftTouchLeather);
    rHead.position.set(hx, 1.48, 0.35);
    cabin.add(rHead);
  }
}

/**
 * Adds the sculpted hollow SuperCrew Cab Greenhouse (lofted tapered A/B/C pillars with genuine tumblehome,
 * smooth curved roof panel with down-turned brow lips, optional curved glazing, moonroof & shark-fin antenna).
 */
function addSculptedCrewCabGreenhouse(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  bodyMat: THREE.Material,
  withGlass: boolean,
  bodyOffsetY: number,
): void {
  const gh = new THREE.Group();
  gh.position.y = bodyOffsetY;
  parent.add(gh);

  const shX = 0.91;
  const rfX = FORD_F150_SPECS.roofHalfWidth;

  // 1. Crowned Curved Crew-Cab Roof Panel (includes seamless front & rear windshield brows)
  const roofMesh = new THREE.Mesh(geo.roof, bodyMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  gh.add(roofMesh);

  // Dark inner roof headliner underside so looking up through windows looks solid & tailored
  const headliner = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.028, 0.98), mats.tireRubber);
  headliner.position.set(0, 1.878, -0.14);
  gh.add(headliner);

  // 2. Sculpted Lofted Swept A-Pillars, Gloss-Black B-Pillars & Muscular C-Pillars (zero rectangular stick boxes!)
  const aLeft = new THREE.Mesh(geo.aPillarLeft, bodyMat);
  aLeft.castShadow = true;
  aLeft.receiveShadow = true;
  gh.add(aLeft);

  const aRight = new THREE.Mesh(geo.aPillarRight, bodyMat);
  aRight.castShadow = true;
  aRight.receiveShadow = true;
  gh.add(aRight);

  const bMat = withGlass ? mats.tireRubber : bodyMat;
  const bLeft = new THREE.Mesh(geo.bPillarLeft, bMat);
  bLeft.castShadow = true;
  gh.add(bLeft);
  const bRight = new THREE.Mesh(geo.bPillarRight, bMat);
  bRight.castShadow = true;
  gh.add(bRight);

  const cLeft = new THREE.Mesh(geo.cPillarLeft, bodyMat);
  cLeft.castShadow = true;
  cLeft.receiveShadow = true;
  gh.add(cLeft);
  const cRight = new THREE.Mesh(geo.cPillarRight, bodyMat);
  cRight.castShadow = true;
  cRight.receiveShadow = true;
  gh.add(cRight);

  // Subtle curved rear cab lower beltline sill tie behind rear window
  const rearLowerTie = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.08, 0.08), bodyMat);
  rearLowerTie.position.set(0, 1.33, 0.4);
  gh.add(rearLowerTie);

  // 3. Curved Semi-Transparent Automotive Glazing, Panoramic Moonroof, Wipers & Antenna
  if (withGlass) {
    // Curved raked laminated windshield
    const windshield = new THREE.Mesh(geo.windshield, mats.truckGlass);
    windshield.renderOrder = 2;
    gh.add(windshield);

    // Black textured cowl grille panel + twin articulated windshield wiper arms
    const cowlPanel = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.055, 0.16), mats.tireRubber);
    cowlPanel.position.set(0, 1.33, -1.27);
    gh.add(cowlPanel);

    for (const [wx, rotZ] of [
      [-0.36, 0.08],
      [0.24, 0.04],
    ]) {
      const wiper = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.016, 0.02), mats.tireRubber);
      wiper.position.set(wx, 1.365, -1.24);
      wiper.rotation.z = rotZ;
      gh.add(wiper);
    }

    // Flush Tumblehome Side Door Windows (tilted at exact 14° inward tumblehome angle!)
    const tumbleTilt = Math.atan2(shX - rfX, 1.89 - 1.32); // ~0.248 rad
    for (const s of [-1, 1] as const) {
      // Front door window (trapezoid following A-pillar slope & F-150 stepped front beltline)
      const fWinShape = new THREE.Shape();
      fWinShape.moveTo(-1.18, 0.0);
      fWinShape.lineTo(-0.38, 0.04);
      fWinShape.lineTo(-0.38, 0.56);
      fWinShape.lineTo(-0.69, 0.56);
      fWinShape.closePath();

      const fWinGeo = new THREE.ShapeGeometry(fWinShape);
      fWinGeo.rotateY(s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      // Mirror Z on left side so front (-1.18) always points toward -Z!
      if (s > 0) {
        fWinGeo.scale(1, 1, -1);
      }
      const fWin = new THREE.Mesh(fWinGeo, mats.truckGlass);
      fWin.position.set(s * (shX - 0.015), 1.31, 0);
      fWin.rotation.z = s * tumbleTilt;
      fWin.renderOrder = 2;
      gh.add(fWin);

      // Rear SuperCrew door window
      const rWinGeo = new THREE.PlaneGeometry(0.74, 0.54);
      rWinGeo.rotateY(s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
      const rWin = new THREE.Mesh(rWinGeo, mats.truckGlass);
      rWin.position.set(s * ((shX + rfX) * 0.5 - 0.01), 1.61, 0.04);
      rWin.rotation.z = s * tumbleTilt;
      rWin.renderOrder = 2;
      gh.add(rWin);

      // Satin-black lower beltline window weatherstrip molding
      const weatherStrip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.026, 1.54), mats.tireRubber);
      weatherStrip.position.set(s * (shX + 0.015), 1.332, -0.4);
      gh.add(weatherStrip);
    }

    // Rear power-sliding cab backlight glass + black perimeter trim
    const rearGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 0.52), mats.truckGlass);
    rearGlass.position.set(0, 1.61, 0.415);
    rearGlass.renderOrder = 2;
    gh.add(rearGlass);

    for (const sx of [-0.24, 0.24]) {
      const sliderTrack = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.5, 0.014), mats.tireRubber);
      sliderTrack.position.set(sx, 1.61, 0.428);
      gh.add(sliderTrack);
    }

    // Twin-panel panoramic smoked moonroof glass inset on crowned roof
    const moonroof = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.016, 0.78), mats.truckGlass);
    moonroof.position.set(0, 1.942, -0.14);
    gh.add(moonroof);

    // Aerodynamic shark-fin satellite antenna & LED CHMSL 3rd brake light + cargo lamps
    const fin = new THREE.Mesh(geo.sharkFin, mats.tireRubber);
    fin.position.set(0, 1.938, 0.28);
    gh.add(fin);

    const chmslHousing = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.062, 0.045), mats.tireRubber);
    chmslHousing.position.set(0, 1.888, 0.445);
    gh.add(chmslHousing);
    const chmslRed = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.038, 0.02), mats.taillightRed);
    chmslRed.position.set(0, 1.888, 0.462);
    gh.add(chmslRed);
    for (const cx of [-0.145, 0.145]) {
      const cargoLamp = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.036, 0.02), mats.headlampLed);
      cargoLamp.position.set(cx, 1.888, 0.462);
      gh.add(cargoLamp);
    }
  }
}

/**
 * Builds the unmistakable 2024–2025 Ford F-150 Front Fascia:
 * recessed honeycomb grille, chrome perimeter frame, signature twin horizontal billet bars,
 * beveled Blue Oval emblem, C-Clamp LED DRL headlamps with twin stacked bi-LED projectors,
 * contoured wrap-around front bumper, LED fog lamps, forged recovery tow hooks & lower air dam.
 */
function addFordF150FrontFascia(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  stage: TruckBuildStage,
  bodyOffsetY: number,
): void {
  const fascia = new THREE.Group();
  fascia.position.y = bodyOffsetY;
  parent.add(fascia);

  // Dark recessed radiator core backing tucked cleanly behind grille & headlamp buckets
  const coreSupport = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.44, 0.14), mats.tireRubber);
  coreSupport.position.set(0, 0.9, -2.455);
  fascia.add(coreSupport);

  if (stage === 'biw_shell' || stage === 'chassis_marriage') {
    // Bare front radiator core support & aluminum crash beam before fascia installation
    const crashBar = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.14, 0.12), mats.evBatterySilver);
    crashBar.position.set(0, 0.62, -2.54);
    fascia.add(crashBar);
    return;
  }

  // 1. Multi-Layer Curved Ford Honeycomb Grille Surround + Signature Swept Twin Billet Chrome Bars
  const grilleMeshBack = new THREE.Mesh(geo.grilleBacking, mats.tireRubber);
  grilleMeshBack.position.set(0, 0.96, -2.555);
  fascia.add(grilleMeshBack);

  // Fine swept horizontal mesh louvers inside recessed curved grille
  for (let ly = 0.79; ly <= 1.13; ly += 0.048) {
    const louver = new THREE.Mesh(geo.grilleFrameBar, mats.structuralSteel);
    louver.scale.set(0.95, 0.35, 0.5);
    louver.position.set(0, ly, -2.565);
    fascia.add(louver);
  }

  // Chrome curved outer grille perimeter frame (top & bottom swept chrome trim)
  const topFrame = new THREE.Mesh(geo.grilleFrameBar, mats.chromeHardware);
  topFrame.position.set(0, 1.18, -2.565);
  fascia.add(topFrame);
  const botFrame = new THREE.Mesh(geo.grilleFrameBar, mats.chromeHardware);
  botFrame.scale.set(0.98, 0.9, 0.9);
  botFrame.position.set(0, 0.748, -2.56);
  fascia.add(botFrame);

  // Signature twin full-width curved chamfered chrome F-150 grille bars
  for (const barY of [0.885, 1.035]) {
    const bar = new THREE.Mesh(geo.grilleBar, mats.chromeHardware);
    bar.position.set(0, barY, -2.582);
    fascia.add(bar);
  }

  // Sculpted Center Ford Blue Oval Emblem with Chrome Bezel Ring
  const ovalBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.032, 16), mats.chromeHardware);
  ovalBezel.rotation.x = Math.PI * 0.5;
  ovalBezel.scale.set(1.52, 1.0, 0.72);
  ovalBezel.position.set(0, 0.96, -2.655);
  fascia.add(ovalBezel);

  const ovalFace = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.104, 0.036, 16), mats.truckPaintBlue);
  ovalFace.rotation.x = Math.PI * 0.5;
  ovalFace.scale.set(1.48, 1.0, 0.68);
  ovalFace.position.set(0, 0.96, -2.66);
  fascia.add(ovalFace);

  // 2. Iconic Ford F-150 Swept Corner-Wrap C-Clamp LED Headlamps with Cylindrical Bi-LED Projectors
  const isLit = stage === 'finished';
  const drlMat = isLit ? mats.headlampLed : mats.chromeHardware;
  const amberMat = isLit ? mats.andonAmberMat : mats.chromeHardware;

  for (const s of [-1, 1] as const) {
    const lampGrp = new THREE.Group();
    lampGrp.position.set(s * 0.725, 0.955, -2.555);
    fascia.add(lampGrp);

    // Smoked black swept reflector bowl hugging the fender corner
    const bucket = new THREE.Mesh(s < 0 ? geo.lampBucketLeft : geo.lampBucketRight, mats.tireRubber);
    lampGrp.add(bucket);

    // Illuminated swept corner-wrapping C-Clamp LED DRL tube
    const drl = new THREE.Mesh(s < 0 ? geo.drlLeft : geo.drlRight, drlMat);
    lampGrp.add(drl);

    // Dual Stacked Cylindrical Bi-LED Projector Lenses with Chrome Halo Shrouds
    for (const py of [-0.056, 0.056]) {
      const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.036, 14), mats.chromeHardware);
      shroud.rotation.x = Math.PI * 0.5;
      shroud.scale.set(1.14, 1.0, 0.85);
      shroud.position.set(-s * 0.008, py, 0.012);
      lampGrp.add(shroud);

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.037, 0.022, 12), drlMat);
      lens.rotation.x = Math.PI * 0.5;
      lens.scale.set(1.1, 1.0, 0.82);
      lens.position.set(-s * 0.008, py, -0.004);
      lampGrp.add(lens);
    }

    // Sleek corner wrap-around Amber LED Side-Marker accent tucked behind the outer C-Clamp leg
    const amberMarker = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.17, 8), amberMat);
    amberMarker.scale.set(0.85, 1.0, 1.35);
    amberMarker.position.set(s * 0.109, 0.0, 0.082);
    lampGrp.add(amberMarker);

    // Clear swept curved polycarbonate outer headlamp cover lens wrapping cleanly around the fender
    const outerCover = new THREE.Mesh(s < 0 ? geo.lampLensLeft : geo.lampLensRight, mats.truckGlass);
    outerCover.renderOrder = 3;
    lampGrp.add(outerCover);
  }

  // 3. Sculpted Wrap-Around Contoured Front Bumper + Intercooler Intake + Fog Lamps + Tow Hooks
  const frontBumper = new THREE.Mesh(geo.frontBumper, mats.chromeHardware);
  frontBumper.castShadow = true;
  frontBumper.receiveShadow = true;
  fascia.add(frontBumper);

  // Center recessed intercooler intake pocket + license bracket
  const intakeRecess = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.16, 0.08), mats.tireRubber);
  intakeRecess.position.set(0, 0.59, -2.69);
  fascia.add(intakeRecess);

  // Aerodynamic lower chin air dam + front aluminum skid plate
  const airDam = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.095, 0.12), mats.tireRubber);
  airDam.position.set(0, 0.425, -2.56);
  fascia.add(airDam);

  const skidPlate = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.04, 0.36), mats.evBatterySilver);
  skidPlate.position.set(0, 0.38, -2.35);
  skidPlate.rotation.x = 0.28;
  fascia.add(skidPlate);

  // Forged front recovery tow hooks + recessed corner LED fog-lamp pods
  for (const s of [-1, 1] as const) {
    const towLoop = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.015, 6, 12), mats.tireRubber);
    towLoop.rotation.x = Math.PI * 0.5;
    towLoop.position.set(s * 0.46, 0.54, -2.72);
    fascia.add(towLoop);

    const fogBezel = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.115, 0.055), mats.tireRubber);
    fogBezel.position.set(s * 0.74, 0.595, -2.66);
    fogBezel.rotation.y = -s * 0.22;
    fascia.add(fogBezel);

    const fogLed = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 0.03), drlMat);
    fogLed.position.set(s * 0.745, 0.595, -2.682);
    fogLed.rotation.y = -s * 0.22;
    fascia.add(fogLed);
  }
}

/**
 * Builds the Sculpted Pickup Bed Interior, Stamped Contoured Tailgate, 3D C-Blade LED Taillights,
 * Wrap-Around Step Bumper, Class IV Tow Hitch & Polished Oval Exhaust Tip.
 */
function addFordF150RearBedAndTailgate(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  bodyMat: THREE.Material,
  stage: TruckBuildStage,
  bodyOffsetY: number,
): void {
  const rear = new THREE.Group();
  rear.position.y = bodyOffsetY;
  parent.add(rear);

  // 1. Corrugated Recessed Pickup Bed Floor + Inner Wheel-House Humps + Front Bed Bulkhead
  const bedFloor = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.1, 2.08), mats.tireRubber);
  bedFloor.position.set(0, 0.69, 1.52);
  bedFloor.receiveShadow = true;
  rear.add(bedFloor);

  for (let rx = -0.6; rx <= 0.601; rx += 0.24) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.024, 1.98), mats.tireRubber);
    rib.position.set(rx, 0.752, 1.52);
    rear.add(rib);
  }

  const bedFrontWall = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.62, 0.08), mats.tireRubber);
  bedFrontWall.position.set(0, 1.02, 0.5);
  rear.add(bedFrontWall);

  // Sculpted inner bed wheel-house humps + black molded bed-rail caps
  for (const s of [-1, 1] as const) {
    const wheelHouse = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.26, 14, 1, false, 0, Math.PI),
      mats.tireRubber,
    );
    wheelHouse.rotation.z = Math.PI * 0.5;
    wheelHouse.position.set(s * 0.74, 0.72, FORD_F150_SPECS.rearAxleZ);
    rear.add(wheelHouse);

    const railCap = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.036, 2.1), mats.tireRubber);
    railCap.position.set(s * 0.87, 1.355, 1.53);
    rear.add(railCap);
  }

  // 2. Sculpted Lofted Contoured Tailgate with Integrated Upper Aero Lip Spoiler
  const tailgateMain = new THREE.Mesh(geo.tailgate, bodyMat);
  tailgateMain.castShadow = true;
  tailgateMain.receiveShadow = true;
  rear.add(tailgateMain);

  const tailgateLip = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.042, 0.135), mats.tireRubber);
  tailgateLip.position.set(0, 1.358, 2.585);
  rear.add(tailgateLip);

  if (stage === 'trimmed' || stage === 'finished') {
    // Satin chrome tailgate applique bar, handle + backup camera, Blue Oval emblem
    const applique = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.14, 0.032), mats.alloyRim);
    applique.position.set(0, 1.08, 2.605);
    rear.add(applique);

    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.072, 0.048), mats.tireRubber);
    handle.position.set(0, 1.255, 2.61);
    rear.add(handle);

    const rearOvalBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.028, 14), mats.chromeHardware);
    rearOvalBezel.rotation.x = Math.PI * 0.5;
    rearOvalBezel.scale.set(1.5, 1.0, 0.7);
    rearOvalBezel.position.set(0, 1.08, 2.625);
    rear.add(rearOvalBezel);

    const rearOval = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.076, 0.032, 14), mats.truckPaintBlue);
    rearOval.rotation.x = Math.PI * 0.5;
    rearOval.scale.set(1.46, 1.0, 0.66);
    rearOval.position.set(0, 1.08, 2.63);
    rear.add(rearOval);

    // 3D Wrap-Around C-Blade LED Taillight Assemblies
    const tailMat = stage === 'finished' ? mats.taillightRed : mats.toolChestRed;
    for (const s of [-1, 1] as const) {
      const tlGrp = new THREE.Group();
      tlGrp.position.set(s * 0.875, 1.06, 2.575);
      rear.add(tlGrp);

      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.14), mats.tireRubber);
      housing.position.set(-s * 0.015, 0, -0.05);
      tlGrp.add(housing);

      // Sculpted ruby-red C-Blade LED light guide
      const blade = new THREE.Mesh(s < 0 ? geo.tailBladeLeft : geo.tailBladeRight, tailMat);
      tlGrp.add(blade);

      // White reverse lamp center bar
      const revLamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.025), mats.headlampLed);
      revLamp.position.set(-s * 0.01, -0.02, 0.022);
      tlGrp.add(revLamp);

      // Smoked outer corner taillight lens cleanly clearing C-blade
      const outerLens = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.43, 0.018), mats.truckGlass);
      outerLens.position.set(-s * 0.01, 0, 0.048);
      outerLens.renderOrder = 3;
      tlGrp.add(outerLens);
    }

    // Wrap-Around Rear Step Bumper, Step Pad, License Pocket, Class IV Hitch & Oval Chrome Exhaust Tip
    const rearBumper = new THREE.Mesh(geo.rearBumper, mats.chromeHardware);
    rearBumper.castShadow = true;
    rearBumper.receiveShadow = true;
    rear.add(rearBumper);

    const stepPad = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.036, 0.155), mats.tireRubber);
    stepPad.position.set(0, 0.725, 2.63);
    rear.add(stepPad);

    const plateRecess = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.165, 0.05), mats.tireRubber);
    plateRecess.position.set(0, 0.6, 2.71);
    rear.add(plateRecess);

    const hitchTube = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.18), mats.chassisFrameBlack);
    hitchTube.position.set(0, 0.44, 2.6);
    rear.add(hitchTube);

    const exhaustTip = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.28, 12), mats.chromeHardware);
    exhaustTip.rotation.x = Math.PI * 0.46;
    exhaustTip.rotation.z = -0.18;
    exhaustTip.scale.set(1.22, 1.0, 0.85);
    exhaustTip.position.set(0.66, 0.42, 2.54);
    rear.add(exhaustTip);
  } else {
    // Bare BIW taillight pocket cavities before lamp installation
    for (const s of [-1, 1] as const) {
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.4, 0.05), mats.tireRubber);
      pocket.position.set(s * 0.87, 1.06, 2.58);
      rear.add(pocket);
    }
  }
}

/**
 * Adds aerodynamic sculpted side tow mirrors, flush door handles, fender vent badges,
 * side step running boards with brackets, and crisp door panel seam creases.
 */
function addExteriorSideDetails(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  bodyMat: THREE.Material,
  bodyOffsetY: number,
): void {
  const details = new THREE.Group();
  details.position.y = bodyOffsetY;
  parent.add(details);

  for (const s of [-1, 1] as const) {
    // 1. Sculpted Aerodynamic Two-Tone Side Tow Mirror (triangular sail mount + twin arms + beveled curved cap + amber LED)
    const mirrorGrp = new THREE.Group();
    mirrorGrp.position.set(s * 0.94, 1.37, -0.94);
    details.add(mirrorGrp);

    const sailMount = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.14), mats.tireRubber);
    mirrorGrp.add(sailMount);

    for (const ay of [-0.032, 0.032]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.024, 0.042), mats.tireRubber);
      arm.position.set(s * 0.095, ay, 0.01);
      mirrorGrp.add(arm);
    }

    // Two-tone contoured beveled mirror housing (painted upper skullcap + black lower housing + reflective glass + amber signal)
    const lowerCap = new THREE.Mesh(geo.mirrorLowerCap, mats.tireRubber);
    lowerCap.position.set(s * 0.205, 0.0, 0.02);
    mirrorGrp.add(lowerCap);

    const upperCap = new THREE.Mesh(geo.mirrorUpperCap, bodyMat);
    upperCap.position.set(s * 0.205, 0.095, 0.02);
    mirrorGrp.add(upperCap);

    const amberStrip = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.018, 0.018), mats.andonAmberMat);
    amberStrip.position.set(s * 0.205, 0.048, -0.058);
    mirrorGrp.add(amberStrip);

    const mirrorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.175), mats.chromeHardware);
    mirrorGlass.position.set(s * 0.205, 0.042, 0.096);
    mirrorGrp.add(mirrorGlass);

    // 2. Sculpted Chrome & Black Crew-Cab Door Handles with Recessed Finger Pockets
    for (const hz of [-0.54, 0.12]) {
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.068, 0.185), mats.tireRubber);
      pocket.position.set(s * 0.962, 1.15, hz);
      details.add(pocket);

      const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.034, 0.165), mats.chromeHardware);
      handleBar.position.set(s * 0.985, 1.155, hz);
      details.add(handleBar);
    }

    // 3. F-150 Signature Front Fender Side Vent Badge behind front wheel arch
    const ventBadge = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.11, 0.16), mats.tireRubber);
    ventBadge.position.set(s * 0.958, 1.17, -1.24);
    details.add(ventBadge);
    const ventAccent = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.035, 0.13), mats.chromeHardware);
    ventAccent.position.set(s * 0.962, 1.195, -1.24);
    details.add(ventAccent);

    // 4. Sculpted Crew-Cab Door Panel Seam Lines & Lower Beltline Accent Molding
    for (const dz of [-1.09, -0.34, 0.42]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.78, 0.012), mats.tireRubber);
      seam.position.set(s * 0.964, 0.91, dz);
      details.add(seam);
    }

    // 5. Full-Length Aluminum & Grip-Tread Step Running Boards with Frame Mounting Brackets
    const stepDeck = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.052, 2.02), mats.tireRubber);
    stepDeck.position.set(s * 0.99, 0.43, -0.18);
    stepDeck.castShadow = true;
    details.add(stepDeck);

    const stepChrome = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.044, 1.98), mats.chromeHardware);
    stepChrome.position.set(s * 1.078, 0.432, -0.18);
    details.add(stepChrome);

    for (const bz of [-0.95, 0.0, 0.65]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.045, 0.075), mats.chassisFrameBlack);
      bracket.position.set(s * 0.84, 0.45, bz);
      details.add(bracket);
    }
  }
}

/**
 * Builds the detailed boxed ladder frame, front independent coil-over suspension,
 * rear live axle + leaf springs + differential, driveshaft, engine/EV drive unit & exhaust system.
 */
function addChassisAndSuspension(
  parent: THREE.Group,
  mats: FordPlantMaterials,
  geo: FordVehicleGeoCache,
  stage: TruckBuildStage,
  axleY: number,
): void {
  const chassis = new THREE.Group();
  parent.add(chassis);

  // Boxed high-strength steel ladder frame rails & tubular crossmembers
  for (const fx of [-0.45, 0.45]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 4.92), mats.chassisFrameBlack);
    rail.position.set(fx, axleY + 0.09, 0.02);
    rail.castShadow = true;
    rail.receiveShadow = true;
    chassis.add(rail);
  }
  for (const cz of [-2.28, -1.62, -0.55, 0.55, 1.68, 2.34]) {
    const cross = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.11, 0.13), mats.chassisFrameBlack);
    cross.position.set(0, axleY + 0.09, cz);
    chassis.add(cross);
  }

  // Front double-wishbone independent suspension arms + true helical coil-over struts
  for (const s of [-1, 1] as const) {
    const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.055, 0.14), mats.alloyRim);
    lowerArm.position.set(s * 0.62, axleY - 0.02, FORD_F150_SPECS.frontAxleZ);
    chassis.add(lowerArm);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.042, 0.1), mats.chassisFrameBlack);
    upperArm.position.set(s * 0.6, axleY + 0.22, FORD_F150_SPECS.frontAxleZ);
    chassis.add(upperArm);

    const coil = new THREE.Mesh(geo.coilSpring, mats.conduitGalvanized);
    coil.position.set(s * 0.64, axleY + 0.02, FORD_F150_SPECS.frontAxleZ);
    chassis.add(coil);

    const strutDamper = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.38, 8), mats.chassisFrameBlack);
    strutDamper.position.set(s * 0.64, axleY + 0.2, FORD_F150_SPECS.frontAxleZ);
    chassis.add(strutDamper);
  }

  // Rear solid live axle tube, finned differential housing, driveshaft & longitudinal leaf springs
  const rearAxle = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 1.62, 12), mats.chassisFrameBlack);
  rearAxle.rotation.z = Math.PI * 0.5;
  rearAxle.position.set(0, axleY, FORD_F150_SPECS.rearAxleZ);
  chassis.add(rearAxle);

  const diffHousing = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), mats.chassisFrameBlack);
  diffHousing.position.set(0.06, axleY, FORD_F150_SPECS.rearAxleZ);
  chassis.add(diffHousing);

  const driveshaft = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 2.25, 10), mats.conduitGalvanized);
  driveshaft.rotation.x = Math.PI * 0.5;
  driveshaft.position.set(0.03, axleY + 0.06, 0.52);
  chassis.add(driveshaft);

  for (const s of [-1, 1] as const) {
    const leafPack = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.055, 1.18), mats.chassisFrameBlack);
    leafPack.position.set(s * 0.56, axleY + 0.08, FORD_F150_SPECS.rearAxleZ);
    chassis.add(leafPack);
  }

  // Front powertrain block + Underbody EV battery pack tray / stainless exhaust muffler
  const engineBlock = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.84), mats.conduitGalvanized);
  engineBlock.position.set(0, axleY + 0.34, -1.52);
  chassis.add(engineBlock);

  const underTray = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.13, 2.02), mats.evBatterySilver);
  underTray.position.set(0, axleY + 0.05, 0.02);
  chassis.add(underTray);

  const muffler = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.62, 10), mats.conduitGalvanized);
  muffler.rotation.x = Math.PI * 0.5;
  muffler.position.set(0.56, axleY + 0.02, 0.72);
  chassis.add(muffler);

  const tailpipe = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 3.1, 8), mats.conduitGalvanized);
  tailpipe.rotation.x = Math.PI * 0.5;
  tailpipe.position.set(0.56, axleY + 0.01, 0.85);
  chassis.add(tailpipe);

  // Ergonomic skillet scissor-lift cradle pads beneath BIW & Chassis Marriage trucks
  if (stage === 'biw_shell' || stage === 'chassis_marriage') {
    for (const lz of [-1.25, 1.25]) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.11, 0.24), mats.safetyYellow);
      pad.position.set(0, axleY - 0.04, lz);
      chassis.add(pad);
      for (const lx of [-0.42, 0.42]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, Math.max(0.08, axleY - 0.04), 0.14), mats.structuralSteel);
        strut.position.set(lx, (axleY - 0.04) * 0.5, lz);
        chassis.add(strut);
      }
    }
  }
}

/**
 * Photorealistic Sculpted 2024–2025 Ford F-150 SuperCrew 4x4 Pickup Truck across all 4 assembly stages:
 * - `biw_shell`: E-coat primed sculpted body-in-white with open wheel arches, open hollow greenhouse & body-jig clamps
 * - `chassis_marriage`: Painted sculpted body married to full ladder frame, coil-over suspension & 4 alloy wheels
 * - `trimmed`: Full sculpted exterior trim, semi-transparent curved glazing, visible leather/carbon interior & mirrors
 * - `finished`: Quality-audit ready truck with illuminated C-Clamp LED DRLs, bi-LED projectors & C-Blade LED taillights
 */
export function buildSculptedFordPickupTruck(
  mats: FordPlantMaterials,
  stage: TruckBuildStage,
  paintMat: THREE.MeshPhysicalMaterial,
  name: string,
): THREE.Group {
  const g = new THREE.Group();
  g.name = name;

  const geo = getVehicleGeoCache(mats);
  const bodyMat: THREE.Material = stage === 'biw_shell' ? mats.truckPrimerEcoat : paintMat;
  const wheelR = FORD_F150_SPECS.wheelRadius;
  const axleY = stage === 'biw_shell' ? 0.58 : wheelR;
  const bodyOffsetY = stage === 'biw_shell' ? 0.16 : 0.0;
  const isTrimmedOrFinished = stage === 'trimmed' || stage === 'finished';

  // Ground contact shadow disc
  const shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 20), mats.aoCircleMat);
  shadow.rotation.x = -Math.PI * 0.5;
  shadow.scale.set(1.38, 3.12, 1);
  shadow.position.y = 0.018;
  shadow.name = `${name}_ContactAO`;
  g.add(shadow);

  // 1. Boxed Ladder Frame, Independent Front Coil-Over Struts, Live Rear Axle & Exhaust
  addChassisAndSuspension(g, mats, geo, stage, axleY);

  // 2. Sculpted Barrel-Curved Body Flanks WITH True Open Semicircular Wheel-Arch Cutouts
  const bodyGroup = new THREE.Group();
  bodyGroup.position.y = bodyOffsetY;
  g.add(bodyGroup);

  const flankL = new THREE.Mesh(geo.flankLeft, bodyMat);
  flankL.castShadow = true;
  flankL.receiveShadow = true;
  bodyGroup.add(flankL);

  const flankR = new THREE.Mesh(geo.flankRight, bodyMat);
  flankR.castShadow = true;
  flankR.receiveShadow = true;
  bodyGroup.add(flankR);

  // Sculpted Lofted Power-Dome Hood
  const hoodMesh = new THREE.Mesh(geo.hood, bodyMat);
  hoodMesh.castShadow = true;
  hoodMesh.receiveShadow = true;
  bodyGroup.add(hoodMesh);

  // Recessed Dark Inner Wheel-Well Liners + Contoured Matte-Black Wheel-Arch Fender Flares
  for (const s of [-1, 1] as const) {
    for (const wz of [FORD_F150_SPECS.frontAxleZ, FORD_F150_SPECS.rearAxleZ]) {
      const liner = new THREE.Mesh(geo.archLiner, mats.tireRubber);
      liner.position.set(s * 0.72, 0.44, wz);
      bodyGroup.add(liner);

      const linerBackWall = new THREE.Mesh(
        new THREE.CircleGeometry(FORD_F150_SPECS.wheelArchRadius - 0.01, 18, 0, Math.PI),
        mats.tireRubber,
      );
      linerBackWall.rotation.y = s > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      linerBackWall.position.set(s * 0.49, 0.44, wz);
      bodyGroup.add(linerBackWall);

      if (isTrimmedOrFinished) {
        const flare = new THREE.Mesh(geo.archFlare, mats.tireRubber);
        flare.position.set(s * 0.952, 0.435, wz);
        bodyGroup.add(flare);
      }
    }
  }

  // BIW precision body-jig rocker alignment clamps on early BIW shell stage
  if (stage === 'biw_shell') {
    for (const cx of [-0.99, 0.99]) {
      for (const cz of [-1.05, 0.95]) {
        const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.22, 0.12), mats.safetyYellow);
        clamp.position.set(cx, 0.62, cz);
        g.add(clamp);
      }
    }
  }

  // 3. Sculpted Hollow Crew-Cab Greenhouse (Open Windows + Tumblehome A/B/C Pillars + Curved Glass)
  addSculptedCrewCabGreenhouse(g, mats, geo, bodyMat, isTrimmedOrFinished, bodyOffsetY);

  // 4. Visible Sculpted Interior Cabin (Dashboard, Carbon Console, SYNC Screen, Steering Wheel & Leather Seats)
  addVehicleInteriorCabin(g, mats, geo, isTrimmedOrFinished, bodyOffsetY);

  // 5. Unmistakable Ford F-150 Front Fascia (Honeycomb Grille, Twin Chrome Bars, C-Clamp LED Headlights, Bumper)
  addFordF150FrontFascia(g, mats, geo, stage, bodyOffsetY);

  // 6. Sculpted Pickup Bed, Contoured Tailgate, 3D C-Blade LED Taillights & Rear Step Bumper
  addFordF150RearBedAndTailgate(g, mats, geo, bodyMat, stage, bodyOffsetY);

  // 7. Aerodynamic Two-Tone Tow Mirrors, Flush Door Handles, Fender Vent Badges & Step Running Boards
  if (isTrimmedOrFinished) {
    addExteriorSideDetails(g, mats, geo, bodyMat, bodyOffsetY);
  }

  // 8. Four Sculpted Bulged All-Terrain Tires + 6-Split-Spoke Concave Alloy Wheels + Red Brake Calipers
  if (stage === 'chassis_marriage' || isTrimmedOrFinished) {
    const wheelCoords: Array<[-1 | 1, number]> = [
      [-1, FORD_F150_SPECS.frontAxleZ],
      [1, FORD_F150_SPECS.frontAxleZ],
      [-1, FORD_F150_SPECS.rearAxleZ],
      [1, FORD_F150_SPECS.rearAxleZ],
    ];
    for (const [side, wz] of wheelCoords) {
      const wheel = buildSculptedTruckWheel(mats, geo, side);
      wheel.position.set(side * FORD_F150_SPECS.trackHalfWidth, wheelR, wz);
      g.add(wheel);
    }
  }

  return g;
}

/**
 * Builds the matching sculpted hollow Crew-Cab painted body shell suspended inside
 * the overhead Power-and-Free Monorail C-hook carriers (zero blocky primitives!).
 */
export function buildSculptedMonorailCrewCab(
  mats: FordPlantMaterials,
  paintMat: THREE.MeshPhysicalMaterial,
): THREE.Group {
  const cab = new THREE.Group();
  const geo = getVehicleGeoCache(mats);

  // Offset so cab bottom sill sits cleanly on the C-hook rubber cradle pads (local y = 0)
  const localBodyOffsetY = -0.46;
  const innerGroup = new THREE.Group();
  // Shift Z slightly forward so the crew-cab + front clip balances symmetrically inside the C-hooks
  innerGroup.position.set(0, localBodyOffsetY, 0.92);
  cab.add(innerGroup);

  const flankL = new THREE.Mesh(geo.cabOnlyLeft, paintMat);
  flankL.castShadow = true;
  innerGroup.add(flankL);

  const flankR = new THREE.Mesh(geo.cabOnlyRight, paintMat);
  flankR.castShadow = true;
  innerGroup.add(flankR);

  const hoodMesh = new THREE.Mesh(geo.hood, paintMat);
  hoodMesh.castShadow = true;
  innerGroup.add(hoodMesh);

  addSculptedCrewCabGreenhouse(innerGroup, mats, geo, paintMat, false, 0);
  addVehicleInteriorCabin(innerGroup, mats, geo, false, 0);

  return cab;
}
