import * as THREE from 'three';
import { TattooShopMaterials } from './tattooShopMaterials';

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

function addRoundedBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  radius: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  name: string,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const b = Math.min(radius, w * 0.28, h * 0.28, d * 0.28);
  const iw = Math.max(0.004, w - b * 2);
  const ih = Math.max(0.004, h - b * 2);
  const id = Math.max(0.004, d - b * 2);
  const s = new THREE.Shape();
  s.moveTo(-iw * 0.5, -ih * 0.5);
  s.lineTo(iw * 0.5, -ih * 0.5);
  s.lineTo(iw * 0.5, ih * 0.5);
  s.lineTo(-iw * 0.5, ih * 0.5);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: id,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: b,
    bevelThickness: b,
  });
  geo.center();
  geo.computeVertexNormals();
  // Triplanar metric UV projection so beveled cushions, stone counters & cabinetry get crisp uniform PBR grain
  const posAttr = geo.attributes.position;
  const normAttr = geo.attributes.normal;
  const uvAttr = geo.attributes.uv;
  if (posAttr && normAttr && uvAttr) {
    const uvScale = 1.85;
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      const pz = posAttr.getZ(i);
      const ax = Math.abs(normAttr.getX(i));
      const ay = Math.abs(normAttr.getY(i));
      const az = Math.abs(normAttr.getZ(i));
      if (ax >= ay && ax >= az) {
        uvAttr.setXY(i, (pz + d * 0.5) * uvScale, (py + h * 0.5) * uvScale);
      } else if (ay >= az) {
        uvAttr.setXY(i, (px + w * 0.5) * uvScale, (pz + d * 0.5) * uvScale);
      } else {
        uvAttr.setXY(i, (px + w * 0.5) * uvScale, (py + h * 0.5) * uvScale);
      }
    }
    uvAttr.needsUpdate = true;
  }
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.name = name;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function addCyl(
  parent: THREE.Object3D,
  rt: number,
  rb: number,
  h: number,
  segs: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  name: string,
  rx = 0,
  ry = 0,
  rz = 0,
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, segs), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.name = name;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function addContactShadow(
  parent: THREE.Object3D,
  w: number,
  d: number,
  mats: TattooShopMaterials,
  x: number,
  z: number,
  name: string,
  y = 0.006,
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mats.contactShadowMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  m.name = name;
  parent.add(m);
  return m;
}

/**
 * Composite AAA Brass Dual-Coil Tattoo Machine + Wireless Rotary Pen resting on stainless Mayo tray.
 */
export function buildTattooMachineRig(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_TattooMachines_CoilAndRotary';

  // --- 1. Classic Cast-Brass & Copper-Wound Dual-Coil Tattoo Machine ---
  const coil = new THREE.Group();
  coil.name = 'TattooMachine_BrassDualCoil';
  // Cast brass frame base, upright & rear binding post
  addBox(coil, 0.088, 0.012, 0.026, mats.brushedBrass, 0, 0.008, 0, 'Coil_FrameBase');
  addBox(coil, 0.014, 0.056, 0.024, mats.brushedBrass, -0.036, 0.034, 0, 'Coil_RearUpright');
  addBox(coil, 0.044, 0.012, 0.022, mats.brushedBrass, -0.016, 0.058, 0, 'Coil_TopBridge');
  // Twin gleaming copper-wire-wrapped electromagnetic coils + capacitor + brass washers
  addCyl(coil, 0.0115, 0.0115, 0.035, 14, mats.copperMetallic, -0.012, 0.031, 0, 'Coil_SpoolRear');
  addCyl(coil, 0.0115, 0.0115, 0.035, 14, mats.copperMetallic, 0.014, 0.031, 0, 'Coil_SpoolFront');
  addCyl(coil, 0.013, 0.013, 0.004, 12, mats.brushedBrass, -0.012, 0.048, 0, 'Coil_WasherRearTop');
  addCyl(coil, 0.013, 0.013, 0.004, 12, mats.brushedBrass, 0.014, 0.048, 0, 'Coil_WasherFrontTop');
  addCyl(coil, 0.013, 0.013, 0.004, 12, mats.brushedBrass, -0.012, 0.015, 0, 'Coil_WasherRearBot');
  addCyl(coil, 0.013, 0.013, 0.004, 12, mats.brushedBrass, 0.014, 0.015, 0, 'Coil_WasherFrontBot');
  addCyl(coil, 0.0055, 0.0055, 0.022, 8, mats.matteBlackSteel, -0.026, 0.026, 0.014, 'Coil_Capacitor');
  // Armature bar, front contact thumbscrew & tension leaf spring
  addBox(coil, 0.058, 0.006, 0.012, mats.chrome, 0.004, 0.054, 0, 'Coil_ArmatureBar');
  addBox(coil, 0.032, 0.003, 0.008, mats.stainlessSteel, -0.005, 0.061, 0, 'Coil_LeafSpring');
  addCyl(coil, 0.0045, 0.0045, 0.03, 8, mats.brushedBrass, 0.024, 0.068, 0, 'Coil_ContactScrew', 0, 0, 0.35);
  // Knurled stainless grip tube & cartridge needle bar angled forward
  addCyl(coil, 0.0135, 0.0125, 0.058, 14, mats.chrome, 0.046, 0.034, 0, 'Coil_GripTube', 0, 0, -0.45);
  addCyl(coil, 0.0145, 0.0145, 0.012, 14, mats.matteBlackSteel, 0.044, 0.037, 0, 'Coil_GripCollar', 0, 0, -0.45);
  addCyl(coil, 0.005, 0.003, 0.046, 8, mats.stainlessSteel, 0.068, 0.004, 0, 'Coil_NeedleTip', 0, 0, -0.45);
  // Blue sanitary barrier-wrapped clip cord trailing cleanly toward power supply
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.044, 0.022, 0),
    new THREE.Vector3(-0.095, 0.016, 0.03),
    new THREE.Vector3(-0.15, 0.01, -0.02),
    new THREE.Vector3(-0.22, 0.014, -0.08),
  ]);
  const cordMesh = new THREE.Mesh(
    new THREE.TubeGeometry(cordCurve, 14, 0.004, 6, false),
    mats.barrierFilmBlue,
  );
  cordMesh.name = 'Coil_ClipCord';
  coil.add(cordMesh);
  coil.position.set(-0.06, 0.002, 0.05);
  coil.rotation.set(0, 0.42, 0);
  g.add(coil);

  // --- 2. Sleek Anodized Wireless Rotary Pen Machine ---
  const pen = new THREE.Group();
  pen.name = 'TattooMachine_WirelessRotaryPen';
  addCyl(pen, 0.016, 0.015, 0.088, 14, mats.matteBlackSteel, 0, 0.018, 0, 'Rotary_Body', Math.PI / 2, 0, 0);
  addCyl(pen, 0.0168, 0.0168, 0.016, 14, mats.copperMetallic, 0, 0.018, -0.034, 'Rotary_AccentRing', Math.PI / 2, 0, 0);
  addCyl(pen, 0.0155, 0.014, 0.034, 14, mats.brushedBrass, 0, 0.018, -0.059, 'Rotary_BatteryCap', Math.PI / 2, 0, 0);
  addCyl(pen, 0.012, 0.004, 0.042, 12, mats.chrome, 0, 0.018, 0.063, 'Rotary_CartridgeTip', Math.PI / 2, 0, 0);
  pen.position.set(0.1, 0.002, 0.01);
  pen.rotation.set(0, -0.52, 0);
  g.add(pen);

  return g;
}

/**
 * Full Hydraulic Reclining Tattoo Chair + Padded Armrest Stand + Rolling Artist Saddle Stool
 * + Red Mechanic Tool Cabinet stocked with Machines, Digital Power Supply, 24 Ink Bottles,
 * Biohazard Sharps Container, Green Soap, Nitrile Gloves, and Articulated LED Ring Lamp.
 */
export function buildArtistWorkstation(
  mats: TattooShopMaterials,
  stationIndex: number,
  facingSide: 'east' | 'west',
): THREE.Group {
  const root = new THREE.Group();
  root.name = `Prop_ArtistStation_0${stationIndex}`;
  const sign = facingSide === 'east' ? 1 : -1;

  // --- 1. Hydraulic Reclining Tattoo Chair / Client Bed (centered at x = sign * 0.45, z = 0) ---
  addContactShadow(root, 1.35, 1.55, mats, sign * 0.42, 0.08, `Chair_ContactShadow_0${stationIndex}`);
  addContactShadow(root, 0.92, 1.15, mats, -sign * 0.76, -0.35, `Cab_ContactShadow_0${stationIndex}`);
  addContactShadow(root, 0.62, 0.62, mats, sign * 0.96, -0.45, `Stool_ContactShadow_0${stationIndex}`);
  addContactShadow(root, 0.56, 0.56, mats, sign * 1.05, 0.42, `ArmStand_ContactShadow_0${stationIndex}`);

  const chair = new THREE.Group();
  chair.name = `TattooChair_0${stationIndex}`;
  chair.position.set(sign * 0.42, 0, 0.05);
  chair.rotation.y = facingSide === 'east' ? 0.16 : -0.16;

  // Heavy beveled chrome floor plate + hydraulic pump cylinder + machined flange collar + ribbed foot pump pedal
  addRoundedBox(chair, 0.62, 0.036, 0.92, 0.012, mats.chrome, 0, 0.018, 0, 'Chair_ChromeBasePlate');
  addRoundedBox(chair, 0.54, 0.024, 0.84, 0.01, mats.matteBlackSteel, 0, 0.042, 0, 'Chair_RubberMat');
  addCyl(chair, 0.115, 0.13, 0.042, 18, mats.chrome, 0, 0.072, 0, 'Chair_HydraulicCollar');
  addCyl(chair, 0.085, 0.095, 0.42, 18, mats.chrome, 0, 0.25, 0, 'Chair_HydraulicColumn');
  addCyl(chair, 0.012, 0.012, 0.28, 10, mats.chrome, -0.18 * sign, 0.14, 0.22, 'Chair_PumpBar', 0, 0, Math.PI / 2);
  addRoundedBox(chair, 0.12, 0.02, 0.056, 0.005, mats.tireRubber, -0.32 * sign, 0.14, 0.22, 'Chair_FootPedal');

  // Seat frame & plush sculpted beveled black leather cushion with rounded bolsters
  addBox(chair, 0.56, 0.06, 0.66, mats.matteBlackSteel, 0, 0.48, 0, 'Chair_Underframe');
  addRoundedBox(chair, 0.58, 0.115, 0.62, 0.032, mats.blackLeather, 0, 0.565, 0.02, 'Chair_SeatCore');
  for (const sx of [-0.275, 0.275]) {
    addCyl(chair, 0.052, 0.052, 0.56, 12, mats.blackLeather, sx, 0.57, 0.02, 'Chair_SeatBolster', Math.PI / 2, 0, 0);
  }

  // Recline angle varied naturally per station + plush contoured beveled leather backrest
  const backTilt = -0.36 - (stationIndex % 2) * 0.18;
  const backGroup = new THREE.Group();
  backGroup.position.set(0, 0.58, -0.26);
  backGroup.rotation.x = backTilt;
  // Rigid matte-black outer shell + contoured side wing bolsters + 3 plush beveled channel-stitched cushions
  addRoundedBox(backGroup, 0.54, 0.7, 0.055, 0.014, mats.matteBlackSteel, 0, 0.36, -0.042, 'Chair_BackrestShell');
  for (const bx of [-0.245, 0.245]) {
    addCyl(backGroup, 0.048, 0.054, 0.68, 12, mats.blackLeather, bx, 0.36, 0.0, 'Chair_BackSideBolster');
    addBox(backGroup, 0.025, 0.26, 0.045, mats.chrome, bx * 1.2, 0.14, -0.04, 'Chair_ChromeReclineHinge');
  }
  // 3 plush contoured beveled ergonomic leather pads (lumbar, mid-back, upper shoulder) with subtle recessed stitch channels
  for (let p = 0; p < 3; p++) {
    const py = 0.14 + p * 0.215;
    addRoundedBox(backGroup, 0.45, 0.195, 0.082, 0.024, mats.blackLeather, 0, py, 0.015, `Chair_BackPad_${p}`);
  }
  // Sculpted plush ergonomic headrest pillow + twin chrome posts with collar rings
  addRoundedBox(backGroup, 0.37, 0.2, 0.095, 0.028, mats.blackLeather, 0, 0.835, 0.012, 'Chair_HeadrestPad');
  for (const hx of [-0.085, 0.085]) {
    addCyl(backGroup, 0.01, 0.01, 0.15, 8, mats.chrome, hx, 0.72, -0.015, 'Chair_HeadrestRod');
    addCyl(backGroup, 0.018, 0.018, 0.016, 8, mats.chrome, hx, 0.71, -0.015, 'Chair_HeadrestCollar');
  }
  chair.add(backGroup);

  // Lower sculpted plush leg-rest with rounded side bolsters
  const legRest = new THREE.Group();
  legRest.position.set(0, 0.55, 0.32);
  legRest.rotation.x = 0.52;
  addRoundedBox(legRest, 0.52, 0.088, 0.5, 0.024, mats.blackLeather, 0, -0.02, 0.25, 'Chair_LegRestCore');
  chair.add(legRest);

  // Twin contoured plush padded armrests with curved chrome stanchions
  for (const ax of [-0.35, 0.35]) {
    addBox(chair, 0.024, 0.2, 0.036, mats.chrome, ax, 0.64, -0.04, 'Chair_ArmBracket');
    addRoundedBox(chair, 0.092, 0.06, 0.5, 0.018, mats.blackLeather, ax, 0.75, 0.04, 'Chair_ArmrestPad');
  }
  root.add(chair);

  // --- 2. Tripod Adjustable Tattoo Armrest Stand (wrapped in blue sanitary barrier film) ---
  const armStand = new THREE.Group();
  armStand.name = `TattooArmrestStand_0${stationIndex}`;
  armStand.position.set(sign * 1.05, 0, 0.42);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.3;
    addBox(
      armStand,
      0.032,
      0.026,
      0.34,
      mats.matteBlackSteel,
      Math.cos(ang) * 0.15,
      0.03,
      Math.sin(ang) * 0.15,
      `ArmStand_Leg_${i}`,
      0,
      -ang + Math.PI / 2,
      0,
    );
  }
  addCyl(armStand, 0.022, 0.026, 0.45, 10, mats.matteBlackSteel, 0, 0.25, 0, 'ArmStand_LowerPole');
  addCyl(armStand, 0.015, 0.015, 0.32, 10, mats.chrome, 0, 0.58, 0, 'ArmStand_UpperPole');
  addRoundedBox(armStand, 0.22, 0.068, 0.4, 0.022, mats.blackLeather, 0, 0.76, 0, 'ArmStand_Pad', 0.12, 0.25, 0);
  // Blue disposable sanitary barrier wrap over cushion
  addRoundedBox(armStand, 0.23, 0.072, 0.34, 0.022, mats.barrierFilmBlue, 0, 0.762, 0, 'ArmStand_BarrierWrap', 0.12, 0.25, 0);
  root.add(armStand);

  // --- 3. Rolling Artist Saddle Stool ---
  const stool = new THREE.Group();
  stool.name = `ArtistStool_0${stationIndex}`;
  stool.position.set(sign * 0.96, 0, -0.45);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    addBox(
      stool,
      0.028,
      0.022,
      0.24,
      mats.chrome,
      Math.cos(ang) * 0.11,
      0.055,
      Math.sin(ang) * 0.11,
      `Stool_Spoke_${i}`,
      0,
      -ang + Math.PI / 2,
      0,
    );
    addCyl(stool, 0.022, 0.022, 0.022, 8, mats.matteBlackSteel, Math.cos(ang) * 0.22, 0.022, Math.sin(ang) * 0.22, `Stool_Caster_${i}`, Math.PI / 2, 0, 0);
  }
  addCyl(stool, 0.028, 0.028, 0.44, 10, mats.chrome, 0, 0.28, 0, 'Stool_Piston');
  addCyl(stool, 0.2, 0.17, 0.075, 16, mats.blackLeather, 0, 0.53, 0, 'Stool_LeatherSeat');
  root.add(stool);

  // --- 3b. Stainless Steel Tattoo Foot Pedal Switch & Power Cord on floor ---
  const pedal = new THREE.Group();
  pedal.name = `TattooFootPedal_0${stationIndex}`;
  pedal.position.set(sign * 0.45, 0, -0.58);
  addBox(pedal, 0.11, 0.016, 0.14, mats.matteBlackSteel, 0, 0.008, 0, 'Pedal_RubberBase');
  addBox(pedal, 0.095, 0.014, 0.125, mats.stainlessSteel, 0, 0.026, 0.005, 'Pedal_ChromeLeaf', 0.18, 0, 0);
  const pCord = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.014, -0.07),
    new THREE.Vector3(-sign * 0.35, 0.014, -0.22),
    new THREE.Vector3(-sign * 0.92, 0.02, 0.08),
  ]);
  const pCordMesh = new THREE.Mesh(new THREE.TubeGeometry(pCord, 12, 0.0055, 6, false), mats.matteBlackSteel);
  pCordMesh.name = 'Pedal_FloorCable';
  pedal.add(pCordMesh);
  root.add(pedal);

  // --- 4. Red Powder-Coated Mechanic Rolling Tool Chest & Sterile Setup Tray ---
  const cab = new THREE.Group();
  cab.name = `ToolCabinet_Station0${stationIndex}`;
  cab.position.set(-sign * 0.76, 0, -0.35);
  cab.rotation.y = facingSide === 'east' ? Math.PI / 2 : -Math.PI / 2;

  // 4 swivel casters
  for (const cx of [-0.36, 0.36]) {
    for (const cz of [-0.21, 0.21]) {
      addCyl(cab, 0.04, 0.04, 0.032, 10, mats.matteBlackSteel, cx, 0.04, cz, 'Cab_Caster', 0, 0, Math.PI / 2);
    }
  }
  // Glossy crimson powder-coated cabinet body with beveled corners
  addRoundedBox(cab, 0.86, 0.78, 0.52, 0.012, mats.redToolCabinet, 0, 0.47, 0, 'Cab_Body');
  // 5 drawers with recessed dark shadow reveals and gleaming brushed-stainless full-width pull rails + end-caps
  const drawerHeights = [0.1, 0.1, 0.12, 0.16, 0.2];
  let dy = 0.81;
  drawerHeights.forEach((dh, i) => {
    dy -= dh + 0.015;
    addBox(cab, 0.8, dh + 0.008, 0.012, mats.matteBlackSteel, 0, dy + dh * 0.5, 0.258, `Cab_DrawerReveal_${i}`);
    addRoundedBox(cab, 0.78, dh - 0.004, 0.02, 0.004, mats.redToolCabinet, 0, dy + dh * 0.5, 0.266, `Cab_Drawer_${i}`);
    addRoundedBox(cab, 0.72, 0.018, 0.022, 0.004, mats.stainlessSteel, 0, dy + dh * 0.78, 0.282, `Cab_Pull_${i}`);
    for (const ex of [-0.365, 0.365]) {
      addBox(cab, 0.016, 0.024, 0.026, mats.matteBlackSteel, ex, dy + dh * 0.78, 0.282, `Cab_PullCap_${i}_${ex > 0 ? 'R' : 'L'}`);
    }
  });
  // Side push bar handle
  addCyl(cab, 0.014, 0.014, 0.38, 8, mats.chrome, 0.48, 0.78, 0, 'Cab_PushBar', Math.PI / 2, 0, 0);
  // Stainless steel butcher top & blue disposable dental bib liner
  addRoundedBox(cab, 0.9, 0.034, 0.56, 0.008, mats.stainlessSteel, 0, 0.876, 0, 'Cab_StainlessTop');
  addBox(cab, 0.66, 0.004, 0.42, mats.barrierFilmBlue, -0.06, 0.895, 0.02, 'Cab_DentalBib');

  // Hero Tattoo Machine Rig (Brass Dual-Coil + Wireless Rotary Pen)
  const machineRig = buildTattooMachineRig(mats);
  machineRig.position.set(-0.08, 0.898, 0.02);
  cab.add(machineRig);

  // Digital Tattoo Power Supply Unit with Glowing Cyan/Pink Voltage LCD + Curved Silicone Clip-Cord to Coil Machine!
  addRoundedBox(cab, 0.17, 0.095, 0.13, 0.01, mats.matteBlackSteel, -0.32, 0.94, -0.14, 'PowerSupply_Chassis');
  addBox(cab, 0.145, 0.072, 0.008, mats.powerSupplyLcd, -0.32, 0.945, -0.072, 'PowerSupply_LCD');
  addCyl(cab, 0.015, 0.015, 0.018, 10, mats.chrome, -0.25, 0.92, -0.072, 'PowerSupply_VoltDial', Math.PI / 2, 0, 0);
  // Brass 1/4" phono jack plug & draped black silicone clip-cord physically linking power supply to coil machine
  addCyl(cab, 0.007, 0.007, 0.028, 8, mats.brushedBrass, -0.365, 0.916, -0.062, 'PowerSupply_PhonoPlug', Math.PI / 2, 0, 0);
  const clipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.365, 0.916, -0.048),
    new THREE.Vector3(-0.32, 0.902, 0.055),
    new THREE.Vector3(-0.22, 0.904, 0.078),
    new THREE.Vector3(-0.145, 0.928, 0.018),
  ]);
  const clipCord = new THREE.Mesh(new THREE.TubeGeometry(clipCurve, 14, 0.0045, 6, false), mats.matteBlackSteel);
  clipCord.name = 'Station_ClipCordCable';
  cab.add(clipCord);
  // Sterile sealed needle cartridge blister packs + wooden tongue depressor spatulas on dental bib
  for (let np = 0; np < 3; np++) {
    addBox(cab, 0.022, 0.006, 0.092, mats.sterileCabinetWhite, 0.095 + np * 0.026, 0.899, 0.04, `NeedleCartridgePack_${np}`, 0, 0.08, 0);
    addBox(cab, 0.012, 0.008, 0.055, mats.matteBlackSteel, 0.095 + np * 0.026, 0.902, 0.04, `NeedleCartridgeShell_${np}`, 0, 0.08, 0);
  }
  addBox(cab, 0.016, 0.004, 0.11, mats.linenThrow, 0.055, 0.898, 0.15, 'Station_TongueDepressor', 0, 0.42, 0);

  // Sculpted laboratory Green Soap wash squeeze bottle with tapered shoulder, curved gooseneck spout + rinse cup + ointment jar
  const soapPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.036, 0.0),
    new THREE.Vector2(0.038, 0.008),
    new THREE.Vector2(0.038, 0.106),
    new THREE.Vector2(0.034, 0.126),
    new THREE.Vector2(0.017, 0.142),
    new THREE.Vector2(0.016, 0.152),
  ];
  const soapBottle = new THREE.Mesh(new THREE.LatheGeometry(soapPts, 18), mats.showcaseGlass);
  soapBottle.position.set(0.24, 0.892, -0.14);
  soapBottle.name = 'GreenSoap_Bottle';
  cab.add(soapBottle);
  addCyl(cab, 0.034, 0.035, 0.092, 16, mats.palmFrond, 0.24, 0.94, -0.14, 'GreenSoap_Liquid');
  addCyl(cab, 0.0185, 0.0185, 0.022, 14, mats.sterileCabinetWhite, 0.24, 1.042, -0.14, 'GreenSoap_Cap');
  const soapSpoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.24, 1.05, -0.14),
    new THREE.Vector3(0.24, 1.084, -0.135),
    new THREE.Vector3(0.236, 1.092, -0.105),
    new THREE.Vector3(0.232, 1.072, -0.088),
  ]);
  const soapSpout = new THREE.Mesh(
    new THREE.TubeGeometry(soapSpoutCurve, 12, 0.0036, 6, false),
    mats.sterileCabinetWhite,
  );
  soapSpout.name = 'GreenSoap_Nozzle';
  cab.add(soapSpout);
  addCyl(cab, 0.036, 0.028, 0.085, 16, mats.stainlessSteel, 0.11, 0.938, -0.14, 'Station_RinseCup');
  addCyl(cab, 0.032, 0.032, 0.048, 14, mats.ceramicCream, 0.18, 0.92, 0.14, 'Station_OintmentJar');
  addCyl(cab, 0.033, 0.033, 0.012, 14, mats.matteBlackSteel, 0.18, 0.948, 0.14, 'Station_OintmentLid');
  // Sleek matte-black studio nitrile glove box with gold trim stripe & peeking black glove cuff
  addRoundedBox(cab, 0.22, 0.082, 0.12, 0.008, mats.matteBlackSteel, 0.31, 0.935, 0.13, 'NitrileGloves_Box');
  addBox(cab, 0.224, 0.018, 0.124, mats.brushedBrass, 0.31, 0.915, 0.13, 'NitrileGloves_AccentBand');
  addRoundedBox(cab, 0.075, 0.025, 0.055, 0.008, mats.blackLeather, 0.31, 0.985, 0.13, 'NitrileGloves_Cuff', 0.2, 0.3, 0.15);
  // Quilted embossed paper towel roll upright on weighted stainless holder base with spiral-layered top cap & tear-arm
  addCyl(cab, 0.068, 0.072, 0.012, 18, mats.stainlessSteel, -0.36, 0.898, 0.12, 'PaperTowel_HolderBase');
  addCyl(cab, 0.058, 0.058, 0.24, 20, mats.paperTowelMat, -0.36, 1.022, 0.12, 'PaperTowel_Roll');
  const rollTop = new THREE.Mesh(new THREE.CircleGeometry(0.058, 20), mats.paperTowelTopMat);
  rollTop.rotation.x = -Math.PI / 2;
  rollTop.position.set(-0.36, 1.143, 0.12);
  rollTop.name = 'PaperTowel_SpiralTop';
  cab.add(rollTop);
  addCyl(cab, 0.011, 0.011, 0.268, 12, mats.stainlessSteel, -0.36, 1.028, 0.12, 'PaperTowel_Core');
  addCyl(cab, 0.005, 0.005, 0.16, 8, mats.chrome, -0.296, 0.98, 0.12, 'PaperTowel_TearArm');
  // Silicone 6-well ink cap holder tray + glossy filled pigment caps
  addBox(cab, 0.22, 0.008, 0.042, mats.matteBlackSteel, -0.07, 0.899, 0.16, 'InkCap_Tray');
  for (let ic = 0; ic < 6; ic++) {
    addCyl(
      cab,
      0.011,
      0.009,
      0.015,
      8,
      mats.inkBottleMaterials[ic % mats.inkBottleMaterials.length],
      -0.16 + ic * 0.034,
      0.909,
      0.16,
      `InkCap_${ic}`,
    );
  }
  // Chrome cabinet top-drawer lock cylinder
  addCyl(cab, 0.012, 0.012, 0.014, 10, mats.chrome, 0.34, 0.825, 0.268, 'Cab_LockCylinder', Math.PI / 2, 0, 0);
  root.add(cab);

  // --- 5. Molded Red Biohazard Sharps Disposal Bin with tapered hopper, safety chute & warning plate ---
  const sharps = new THREE.Group();
  sharps.name = `BiohazardSharpsBin_0${stationIndex}`;
  sharps.position.set(-sign * 0.72, 0, 0.34);
  // Dark rubber base kick + molded rounded crimson polypropylene bin body
  addRoundedBox(sharps, 0.22, 0.026, 0.18, 0.012, mats.matteBlackSteel, 0, 0.013, 0, 'Sharps_BaseKick');
  addRoundedBox(sharps, 0.23, 0.335, 0.19, 0.022, mats.biohazardRed, 0, 0.19, 0, 'Sharps_BinBody');
  // Molded crimson upper flange collar + rounded side carry handles
  addRoundedBox(sharps, 0.256, 0.036, 0.216, 0.014, mats.biohazardRed, 0, 0.355, 0, 'Sharps_UpperCollar');
  addRoundedBox(sharps, 0.272, 0.016, 0.082, 0.008, mats.biohazardRed, 0, 0.345, 0, 'Sharps_SideHandles');
  // Clean clinical white molded safety lid + recessed dark drop chute hood
  addRoundedBox(sharps, 0.252, 0.038, 0.212, 0.014, mats.sterileCabinetWhite, 0, 0.388, 0, 'Sharps_ChuteLid');
  addRoundedBox(sharps, 0.142, 0.03, 0.092, 0.01, mats.matteBlackSteel, 0, 0.414, 0, 'Sharps_DropSlotHood');
  addBox(sharps, 0.11, 0.008, 0.04, mats.chrome, 0, 0.431, 0, 'Sharps_DropSlotLip');
  // Crisp medical biohazard trefoil warning decals mapped onto both front & aisle-facing bin panels
  addBox(sharps, 0.132, 0.102, 0.006, mats.biohazardBadge, 0, 0.225, 0.096, 'Sharps_WarningBadgeF');
  addBox(sharps, 0.006, 0.102, 0.126, mats.biohazardBadge, sign * 0.116, 0.225, 0, 'Sharps_WarningBadgeSide');
  root.add(sharps);

  // --- 6. Wall-Mounted 24-Bottle Tiered Acrylic Tattoo Ink Rack + Station Vanity Mirror + Floating Shelf ---
  const wallMount = new THREE.Group();
  wallMount.name = `StationWallGear_0${stationIndex}`;
  wallMount.position.set(-sign * 1.18, 0, 0);
  wallMount.rotation.y = facingSide === 'east' ? Math.PI / 2 : -Math.PI / 2;

  // Backlit Art Deco brass & matte-black vertical vanity mirror with warm halo rim
  addBox(wallMount, 0.92, 1.2, 0.018, mats.warmBulbEmissive, 0.35, 1.72, 0.008, 'Station_MirrorHalo');
  addBox(wallMount, 0.88, 1.16, 0.04, mats.matteBlackSteel, 0.35, 1.72, 0.025, 'Station_MirrorFrame');
  addBox(wallMount, 0.84, 1.12, 0.028, mats.brushedBrass, 0.35, 1.72, 0.032, 'Station_MirrorBrassTrim');
  addBox(wallMount, 0.78, 1.06, 0.02, mats.mirrorGlass, 0.35, 1.72, 0.04, 'Station_MirrorGlass');
  // Floating dark walnut supply shelf with brass brackets, sculpted rosette succulent & amber apothecary bottle
  addBox(wallMount, 1.48, 0.045, 0.24, mats.darkWalnut, 0.0, 1.04, 0.12, 'Station_WallShelf');
  for (const sx of [-0.55, 0.55]) {
    addBox(wallMount, 0.03, 0.14, 0.18, mats.brushedBrass, sx, 0.96, 0.09, `Shelf_Bracket_${sx}`);
  }
  addCyl(wallMount, 0.044, 0.036, 0.075, 12, mats.ceramicCream, 0.56, 1.1, 0.12, 'Shelf_SucculentPot');
  for (let sl = 0; sl < 7; sl++) {
    const a = (sl / 7) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.068, 5), mats.palmFrond);
    petal.scale.set(1.0, 1.0, 0.35);
    petal.position.set(0.56 + Math.cos(a) * 0.024, 1.152, 0.12 + Math.sin(a) * 0.024);
    petal.rotation.set(Math.sin(a) * 0.65, -a, -Math.cos(a) * 0.65);
    wallMount.add(petal);
  }
  addCyl(wallMount, 0.034, 0.034, 0.055, 10, mats.brushedBrass, 0.32, 1.09, 0.13, 'Shelf_BalmTin');
  addCyl(wallMount, 0.024, 0.026, 0.11, 10, mats.copperMetallic, 0.14, 1.118, 0.12, 'Shelf_SprayBottle');
  // Dress left side of mirror shelf: folded black shop towels, stencil marker brass tumbler & artist license plaque
  addBox(wallMount, 0.24, 0.034, 0.16, mats.matteBlackSteel, -0.52, 1.08, 0.12, 'Shelf_BlackTowelStack1');
  addBox(wallMount, 0.23, 0.032, 0.155, mats.charcoalTrim, -0.515, 1.113, 0.12, 'Shelf_BlackTowelStack2', 0, 0.06, 0);
  addCyl(wallMount, 0.032, 0.028, 0.088, 10, mats.brushedBrass, -0.26, 1.106, 0.12, 'Shelf_MarkerCup');
  for (const [mi, mx, mMat] of [
    [0, -0.27, mats.matteBlackSteel],
    [1, -0.255, mats.biohazardRed],
    [2, -0.245, mats.inkBottleMaterials[1]],
  ] as const) {
    addCyl(wallMount, 0.0055, 0.0055, 0.12, 6, mMat, mx, 1.15, 0.12, `Shelf_StencilMarker_${mi}`, 0.14, 0, (mi - 1) * 0.16);
  }
  addBox(wallMount, 0.14, 0.18, 0.012, mats.brushedBrass, -0.06, 1.15, 0.055, 'Shelf_MiniLicenseFrame', -0.14, 0.08, 0);
  addBox(wallMount, 0.118, 0.156, 0.006, mats.healthLicense, -0.06, 1.15, 0.062, 'Shelf_MiniLicenseFace', -0.14, 0.08, 0);

  // Tiered 3-row Tattoo Ink Pigment Rack (24 sculpted shouldered dropper bottles with printed studio labels & twist nozzles)
  const inkProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.0175, 0.0),
    new THREE.Vector2(0.0185, 0.006),
    new THREE.Vector2(0.0185, 0.068),
    new THREE.Vector2(0.0155, 0.082),
    new THREE.Vector2(0.0095, 0.09),
    new THREE.Vector2(0.0095, 0.096),
  ];
  const inkBottleGeo = new THREE.LatheGeometry(inkProfile, 12);
  addBox(wallMount, 0.62, 0.56, 0.08, mats.matteBlackSteel, -0.46, 1.62, 0.04, 'InkRack_Backboard');
  for (let row = 0; row < 3; row++) {
    const ry = 1.41 + row * 0.165;
    addBox(wallMount, 0.6, 0.016, 0.11, mats.flutedGlass, -0.46, ry, 0.075, `InkRack_Tier_${row}`);
    for (let col = 0; col < 8; col++) {
      const bx = -0.71 + col * 0.072;
      const matIdx = (row * 3 + col + stationIndex) % mats.inkBottleMaterials.length;
      const bottle = new THREE.Mesh(inkBottleGeo, mats.inkBottleMaterials[matIdx]);
      bottle.position.set(bx, ry + 0.008, 0.08);
      bottle.name = `InkBottle_${row}_${col}`;
      wallMount.add(bottle);
      addCyl(wallMount, 0.0191, 0.0191, 0.042, 12, mats.inkLabelMat, bx, ry + 0.044, 0.08, `InkLabel_${row}_${col}`);
      addCyl(wallMount, 0.0125, 0.013, 0.012, 10, mats.matteBlackSteel, bx, ry + 0.099, 0.08, `InkCollar_${row}_${col}`);
      addCyl(wallMount, 0.0038, 0.0105, 0.024, 10, mats.matteBlackSteel, bx, ry + 0.115, 0.08, `InkNozzle_${row}_${col}`);
    }
  }
  root.add(wallMount);

  // --- 7. Rear-Clamped Articulated Swing-Arm Ring LED Task Lamp (dual arms + brass pivot knobs!) ---
  const lamp = new THREE.Group();
  lamp.name = `ArticulatedRingLamp_0${stationIndex}`;
  lamp.position.set(-sign * 0.92, 0.89, -0.72);
  // Matte-black & brass C-clamp anchored cleanly to the rear stainless cabinet edge
  addBox(lamp, 0.07, 0.06, 0.07, mats.matteBlackSteel, 0, 0.02, 0, 'Lamp_TableClamp');
  addCyl(lamp, 0.022, 0.024, 0.05, 10, mats.brushedBrass, 0, 0.065, 0, 'Lamp_SwivelCollar');
  // Dual parallel lower swing-arm struts + brass elbow tension knob
  addCyl(lamp, 0.011, 0.012, 0.72, 8, mats.matteBlackSteel, 0, 0.4, 0.014, 'Lamp_LowerArmA', 0, 0, -sign * 0.16);
  addCyl(lamp, 0.011, 0.012, 0.72, 8, mats.matteBlackSteel, 0, 0.4, -0.014, 'Lamp_LowerArmB', 0, 0, -sign * 0.16);
  addCyl(lamp, 0.024, 0.024, 0.052, 10, mats.brushedBrass, sign * 0.06, 0.75, 0, 'Lamp_ElbowPivot', Math.PI / 2, 0, 0);
  // Upper boom arm arching toward client chair
  addCyl(lamp, 0.013, 0.014, 0.96, 8, mats.matteBlackSteel, sign * 0.48, 1.0, 0.28, 'Lamp_UpperArm', 0.34, 0, -sign * 1.02);
  addCyl(lamp, 0.02, 0.02, 0.04, 10, mats.brushedBrass, sign * 0.88, 1.24, 0.56, 'Lamp_HeadJoint', Math.PI / 2, 0, 0);
  // Ring light head hovering right above client chair
  const ringHead = new THREE.Group();
  ringHead.position.set(sign * 1.06, 1.24, 0.64);
  ringHead.rotation.x = Math.PI / 2 + 0.16;
  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.024, 10, 24), mats.matteBlackSteel);
  ringOuter.name = 'Lamp_RingHousing';
  ringHead.add(ringOuter);
  const ringDiffuser = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.016, 8, 24), mats.taskLampEmissive);
  ringDiffuser.position.z = 0.012;
  ringDiffuser.name = 'Lamp_RingLED_Emissive';
  ringHead.add(ringDiffuser);
  lamp.add(ringHead);
  root.add(lamp);

  return root;
}

/**
 * Curved Dark-Walnut & Illuminated Glass Piercing Jewelry Reception Counter
 * with POS Touchscreen, Velvet Piercing Stands, Tip Jar, and Health Dept Licenses.
 */
export function buildReceptionCounter(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_ReceptionAndJewelryCounter';

  addContactShadow(g, 3.35, 1.35, mats, 0, 0, 'Reception_FrontShadow');
  addContactShadow(g, 1.25, 2.05, mats, -1.04, -1.16, 'Reception_ReturnShadow');

  // L-shaped walnut slatted main desk body
  addBox(g, 2.85, 1.02, 0.78, mats.walnutSlat, 0, 0.51, 0, 'Reception_FrontBase');
  addBox(g, 0.76, 1.02, 1.7, mats.walnutSlat, -1.04, 0.51, -1.16, 'Reception_ReturnWing');
  // Honed dark-veined quartz countertop with brushed brass inlay edge
  addRoundedBox(g, 2.94, 0.056, 0.86, 0.008, mats.darkQuartz, 0, 1.048, 0, 'Reception_CounterTop');
  addRoundedBox(g, 0.84, 0.056, 1.74, 0.008, mats.darkQuartz, -1.04, 1.048, -1.16, 'Reception_ReturnTop');
  addBox(g, 2.95, 0.022, 0.022, mats.brushedBrass, 0, 1.048, 0.435, 'Reception_BrassEdge');
  addBox(g, 2.86, 0.06, 0.02, mats.brushedBrass, 0, 0.08, 0.395, 'Reception_BrassKickplate');

  // Illuminated Crystal-Clear Glass Piercing Jewelry Vitrine on right half of counter
  const vitrine = new THREE.Group();
  vitrine.name = 'Reception_PiercingJewelryVitrine';
  vitrine.position.set(0.68, 1.075, 0.06);
  addBox(vitrine, 1.32, 0.025, 0.56, mats.velvetBlack, 0, 0.012, 0, 'Vitrine_VelvetFloor');
  // Brass corner posts, open top perimeter rails & crystal-clear showcase glass panels
  for (const vx of [-0.65, 0.65]) {
    for (const vz of [-0.27, 0.27]) {
      addBox(vitrine, 0.022, 0.34, 0.022, mats.brushedBrass, vx, 0.17, vz, 'Vitrine_BrassPost');
    }
  }
  addBox(vitrine, 1.32, 0.016, 0.018, mats.brushedBrass, 0, 0.34, 0.27, 'Vitrine_TopRailFront');
  addBox(vitrine, 1.32, 0.016, 0.018, mats.brushedBrass, 0, 0.34, -0.27, 'Vitrine_TopRailBack');
  addBox(vitrine, 0.018, 0.016, 0.56, mats.brushedBrass, -0.65, 0.34, 0, 'Vitrine_TopRailLeft');
  addBox(vitrine, 0.018, 0.016, 0.56, mats.brushedBrass, 0.65, 0.34, 0, 'Vitrine_TopRailRight');
  addBox(vitrine, 1.3, 0.34, 0.01, mats.showcaseGlass, 0, 0.17, 0.27, 'Vitrine_FrontGlass');
  addBox(vitrine, 1.28, 0.01, 0.52, mats.showcaseGlass, 0, 0.34, 0, 'Vitrine_TopGlass');
  // Sloped beveled velvet jeweler's display busts, brass jewelry T-bar stands & gleaming gold/titanium piercing rings & studs
  for (let i = 0; i < 6; i++) {
    const jx = -0.48 + i * 0.19;
    const hR = 0.065 + (i % 2) * 0.045;
    addRoundedBox(vitrine, 0.126, hR, 0.15, 0.008, mats.velvetBlack, jx, hR * 0.5 + 0.01, 0.02, `JewelryRiser_${i}`, 0.16, 0, 0);
    addBox(vitrine, 0.13, 0.008, 0.154, mats.brushedBrass, jx, 0.014, 0.02, `JewelryRiserTrim_${i}`);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.026, 0.0055, 10, 20),
      i % 2 === 0 ? mats.brushedBrass : mats.chrome,
    );
    ring.position.set(jx, hR + 0.04, 0.03);
    ring.name = `PiercingRing_${i}`;
    vitrine.add(ring);
    // Secondary back-row brass T-bar barbell stand for rich jewelry boutique density
    if (i % 2 === 0) {
      addCyl(vitrine, 0.005, 0.005, 0.12, 6, mats.brushedBrass, jx, 0.075, -0.15, `JewelryTBarStem_${i}`);
      addCyl(vitrine, 0.005, 0.005, 0.11, 6, mats.brushedBrass, jx, 0.135, -0.15, `JewelryTBarTop_${i}`, 0, 0, Math.PI / 2);
      for (const bx of [-0.03, 0, 0.03]) {
        const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.009, 0), mats.chrome);
        stud.position.set(jx + bx, 0.128, -0.15);
        vitrine.add(stud);
      }
    }
  }
  // Hidden top LED jewelry bar
  addBox(vitrine, 1.24, 0.014, 0.02, mats.taskLampEmissive, 0, 0.328, 0.22, 'Vitrine_LedBar');
  g.add(vitrine);

  // Modern POS Touchscreen Register + Thermal Receipt Printer + Tap Card Terminal + Leather Ledger
  addBox(g, 0.38, 0.04, 0.32, mats.matteBlackSteel, -0.78, 1.095, -0.05, 'POS_CashDrawer');
  addBox(g, 0.06, 0.22, 0.05, mats.matteBlackSteel, -0.78, 1.2, -0.08, 'POS_Stand');
  addBox(g, 0.36, 0.24, 0.024, mats.matteBlackSteel, -0.78, 1.32, -0.04, 'POS_ScreenHousing', -0.22, 0, 0);
  addBox(g, 0.33, 0.21, 0.008, mats.posScreen, -0.78, 1.32, -0.052, 'POS_TouchScreen', -0.22, 0, 0);
  // Thermal receipt printer with crisp printed paper slip
  addBox(g, 0.13, 0.1, 0.15, mats.matteBlackSteel, -1.06, 1.125, -0.08, 'POS_ReceiptPrinter');
  addBox(g, 0.072, 0.065, 0.006, mats.stuccoCream, -1.06, 1.195, -0.06, 'POS_ReceiptSlip', 0.22, 0, 0);
  // Sleek angled tap-to-pay reader facing client
  addBox(g, 0.09, 0.045, 0.14, mats.matteBlackSteel, -1.16, 1.1, 0.18, 'POS_CardTerminal', 0.38, -0.2, 0);
  addBox(g, 0.072, 0.008, 0.085, mats.posScreen, -1.16, 1.124, 0.172, 'POS_CardScreen', 0.38, -0.2, 0);

  // Open leather appointment ledger, consent clipboard + brass pen, desk bell, business card holder & brass easel sign
  addBox(g, 0.3, 0.018, 0.26, mats.oxbloodLeather, -0.24, 1.084, 0.15, 'Consent_Ledger', 0, 0.18, 0);
  addBox(g, 0.26, 0.006, 0.22, mats.stuccoCream, -0.24, 1.096, 0.15, 'Consent_Paper', 0, 0.18, 0);
  addCyl(g, 0.0045, 0.0045, 0.14, 6, mats.brushedBrass, -0.14, 1.103, 0.15, 'Consent_BrassPen', Math.PI / 2, 0, -0.35);
  addCyl(g, 0.045, 0.05, 0.032, 12, mats.brushedBrass, -0.05, 1.092, 0.28, 'Reception_ServiceBell');
  addCyl(g, 0.009, 0.009, 0.012, 8, mats.chrome, -0.05, 1.112, 0.28, 'Reception_ServiceBellPin');
  addBox(g, 0.11, 0.045, 0.04, mats.brushedBrass, -0.38, 1.098, 0.31, 'Reception_CardHolder');
  addBox(g, 0.095, 0.052, 0.022, mats.stuccoCream, -0.38, 1.106, 0.31, 'Reception_BusinessCards');
  // Framed brass countertop "CHECK IN / ID REQUIRED" easel plaque on front-left corner
  addBox(g, 0.16, 0.19, 0.014, mats.brushedBrass, -1.32, 1.165, 0.26, 'Reception_CounterSignFrame', -0.22, 0.28, 0);
  addBox(g, 0.135, 0.165, 0.008, mats.priceBoardMat, -1.318, 1.165, 0.268, 'Reception_CounterSignFace', -0.22, 0.28, 0);
  addCyl(g, 0.055, 0.058, 0.15, 12, mats.showcaseGlass, -0.54, 1.15, 0.24, 'Reception_TipJar');
  addBox(g, 0.06, 0.08, 0.04, mats.palmFrond, -0.54, 1.12, 0.24, 'Reception_TipBills', 0, 0.4, 0.15);

  // Art Deco Brass Banker's Desk Lamp + ceramic studio coffee mug + stacked artist portfolio binder on return wing
  addCyl(g, 0.085, 0.095, 0.025, 12, mats.brushedBrass, -1.04, 1.09, -0.68, 'DeskLamp_Base');
  addCyl(g, 0.014, 0.016, 0.34, 8, mats.brushedBrass, -1.04, 1.26, -0.68, 'DeskLamp_Stem');
  addCyl(g, 0.065, 0.065, 0.22, 12, mats.tealTile, -1.04, 1.42, -0.64, 'DeskLamp_EmeraldShade', 0, 0, Math.PI / 2);
  addBox(g, 0.18, 0.018, 0.04, mats.warmBulbEmissive, -1.04, 1.37, -0.64, 'DeskLamp_Glow');
  addCyl(g, 0.038, 0.034, 0.095, 12, mats.ceramicCream, -0.96, 1.122, -1.12, 'Reception_CoffeeMug');
  addBox(g, 0.34, 0.038, 0.44, mats.blackLeather, -1.02, 1.094, -1.52, 'Reception_PortfolioBinder', 0, 0.12, 0);
  addBox(g, 0.3, 0.008, 0.4, mats.flashMaterials[7], -1.02, 1.116, -1.52, 'Reception_PortfolioCover', 0, 0.12, 0);

  // Rolling Black Leather Receptionist Swivel Chair behind desk
  const rChair = new THREE.Group();
  rChair.name = 'Reception_SwivelChair';
  rChair.position.set(-0.22, 0, -0.92);
  rChair.rotation.y = 0.28;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    addBox(rChair, 0.028, 0.024, 0.28, mats.matteBlackSteel, Math.cos(a) * 0.13, 0.055, Math.sin(a) * 0.13, `RChair_Leg_${i}`, 0, -a + Math.PI / 2, 0);
  }
  addCyl(rChair, 0.028, 0.028, 0.42, 10, mats.chrome, 0, 0.27, 0, 'RChair_Piston');
  addRoundedBox(rChair, 0.48, 0.085, 0.46, 0.022, mats.blackLeather, 0, 0.49, 0, 'RChair_Seat');
  addRoundedBox(rChair, 0.46, 0.54, 0.08, 0.022, mats.blackLeather, 0, 0.78, -0.21, 'RChair_Back', -0.1, 0, 0);
  g.add(rChair);

  return g;
}

/**
 * Tufted Oxblood Leather Chesterfield Waiting Sofa + Reclaimed Wood Coffee Table with Lookbooks
 * + Potted Tropical Monstera Plant.
 */
export function buildWaitingLoungeSet(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_WaitingLoungeSet';

  // --- 0. Vintage Crimson-Gold Persian Woven Area Rug with natural linen fringe ends ---
  const rug = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.012, 3.45), mats.loungeRugMat);
  rug.position.set(-0.42, 0.007, 0);
  rug.receiveShadow = true;
  rug.name = 'Lounge_PersianAreaRug';
  g.add(rug);
  for (const fz of [-1.755, 1.755]) {
    addBox(g, 2.72, 0.005, 0.065, mats.linenThrow, -0.42, 0.005, fz, `Lounge_RugFringe_${fz}`);
  }

  // Soft floor AO contact shadows resting just above rug for crisp furniture grounding
  addContactShadow(g, 1.3, 2.75, mats, 0.42, 0, 'Sofa_ContactShadow', 0.015);
  addContactShadow(g, 1.1, 1.65, mats, -0.85, 0, 'CoffeeTable_ContactShadow', 0.015);
  addContactShadow(g, 0.75, 0.75, mats, 0.35, -1.68, 'Planter_ContactShadow', 0.008);
  addContactShadow(g, 0.55, 0.55, mats, 0.38, 1.56, 'FLamp_ContactShadow', 0.008);

  // --- 1. Sculpted Diamond-Tufted Oxblood Leather Chesterfield Sofa (along East wall, facing West) ---
  const sofa = new THREE.Group();
  sofa.name = 'Lounge_ChesterfieldSofa';
  sofa.position.set(0.45, 0, 0);

  // Turned dark-wood bun feet with brass caster ferrules
  for (const fx of [-0.36, 0.36]) {
    for (const fz of [-1.12, 1.12]) {
      addCyl(sofa, 0.042, 0.032, 0.09, 10, mats.darkWalnut, fx, 0.06, fz, 'Sofa_Foot');
      addCyl(sofa, 0.03, 0.028, 0.028, 10, mats.brushedBrass, fx, 0.014, fz, 'Sofa_BrassFerrule');
    }
  }
  // Base apron frame & three plump sculpted seat cushions with rounded front bullnose rolls
  addBox(sofa, 0.88, 0.22, 2.42, mats.oxbloodLeather, 0, 0.22, 0, 'Sofa_BaseFrame');
  for (const cz of [-0.67, 0, 0.67]) {
    addRoundedBox(sofa, 0.72, 0.165, 0.655, 0.042, mats.oxbloodLeather, -0.08, 0.41, cz, 'Sofa_SeatCushion');
  }
  // High diamond-tufted backrest + rounded top bolster + recessed tufted button studs
  addBox(sofa, 0.24, 0.58, 2.42, mats.oxbloodTufted, 0.34, 0.58, 0, 'Sofa_TuftedBack');
  addCyl(sofa, 0.145, 0.145, 2.44, 14, mats.oxbloodLeather, 0.34, 0.87, 0, 'Sofa_BackBolster', Math.PI / 2, 0, 0);
  // Diamond tuft buttons across backrest face
  for (let row = 0; row < 2; row++) {
    const by = 0.58 + row * 0.17;
    const count = row === 0 ? 7 : 6;
    for (let bi = 0; bi < count; bi++) {
      const bz = -0.84 + bi * 0.28 + (row === 1 ? 0.14 : 0);
      addCyl(sofa, 0.016, 0.018, 0.014, 8, mats.darkWalnut, 0.218, by, bz, `Sofa_TuftButton_${row}_${bi}`, 0, 0, Math.PI / 2);
    }
  }
  // Rolled Chesterfield arms with pleated front scroll trim & brass nailhead arc
  for (const az of [-1.14, 1.14]) {
    addBox(sofa, 0.88, 0.46, 0.22, mats.oxbloodLeather, 0, 0.54, az, 'Sofa_SideArm');
    addCyl(sofa, 0.135, 0.135, 0.88, 14, mats.oxbloodLeather, 0, 0.78, az, 'Sofa_RolledArmTop', 0, 0, Math.PI / 2);
    addCyl(sofa, 0.115, 0.115, 0.025, 14, mats.oxbloodLeather, -0.44, 0.78, az, 'Sofa_ArmScrollFace', 0, 0, Math.PI / 2);
    for (let s = 0; s < 5; s++) {
      const a = -0.7 + s * 0.35;
      addCyl(
        sofa,
        0.009,
        0.009,
        0.012,
        6,
        mats.brushedBrass,
        -0.455,
        0.78 + Math.sin(a) * 0.1,
        az + Math.cos(a) * 0.1 * (az > 0 ? 1 : -1),
        `Sofa_ArmStud_${s}`,
        0,
        0,
        Math.PI / 2,
      );
    }
  }
  // Brass nailhead studs along lower front apron
  for (let i = 0; i < 10; i++) {
    addCyl(sofa, 0.01, 0.01, 0.012, 6, mats.brushedBrass, -0.445, 0.22, -1.08 + i * 0.24, `Sofa_Stud_${i}`, 0, 0, Math.PI / 2);
  }

  // Plush Sculpted Puffed Velvet Throw Pillows (organic pinched-seam pillow geometry + woven kilim velvet texture!)
  const makePuffedPillowGeo = (sizeY: number, sizeZ: number, thickness: number): THREE.BufferGeometry => {
    const geo = new THREE.BoxGeometry(thickness, sizeY, sizeZ, 4, 12, 12);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = y / (sizeY * 0.5); // -1..1
      const nz = z / (sizeZ * 0.5); // -1..1
      // Smooth pillow puff dome that pinches down gracefully to a crisp fabric welt seam at edges
      const dome = Math.cos(ny * Math.PI * 0.5) * Math.cos(nz * Math.PI * 0.5);
      const puff = 0.22 + 0.98 * Math.pow(Math.max(0, dome), 0.62);
      // Slight gentle corner ear flare + soft gravity sag at bottom
      const cornerFlare = 1.0 + 0.055 * (ny * ny) * (nz * nz);
      const crease = Math.sin(nz * Math.PI) * 0.008 * (1.0 - ny * ny);
      pos.setXYZ(i, x * puff + crease, y * cornerFlare, z * cornerFlare);
    }
    geo.computeVertexNormals();
    return geo;
  };
  const puffedPillowGeo = makePuffedPillowGeo(0.4, 0.4, 0.16);

  const buildSquarePillow = (
    mat: THREE.Material,
    py: number,
    pz: number,
    rotY: number,
    label: string,
  ) => {
    const p = new THREE.Group();
    p.name = label;
    p.position.set(0.11, py, pz);
    p.rotation.set(0, rotY, -0.26);
    const body = new THREE.Mesh(puffedPillowGeo, mat);
    body.name = `${label}_Body`;
    body.castShadow = true;
    body.receiveShadow = true;
    p.add(body);
    addCyl(p, 0.016, 0.016, 0.014, 10, mats.brushedBrass, -0.094, 0, 0, `${label}_TuftButton`, 0, 0, Math.PI / 2);
    return p;
  };
  sofa.add(buildSquarePillow(mats.pillowTeal, 0.64, -0.82, 0.34, 'Sofa_SquarePillowTeal'));
  sofa.add(buildSquarePillow(mats.pillowGold, 0.64, 0.82, -0.32, 'Sofa_SquarePillowGold'));

  // Single continuous sculpted woven oatmeal linen throw blanket draping organically over the rolled south arm
  const drapeProfile = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.54, 0.96),
    new THREE.Vector3(0, 0.82, 0.98),
    new THREE.Vector3(0, 0.935, 1.14),
    new THREE.Vector3(0, 0.82, 1.29),
    new THREE.Vector3(0, 0.48, 1.285),
  ]);
  const segU = 18;
  const segV = 28;
  const throwGeo = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const profPts = drapeProfile.getPoints(segV);
  for (let iu = 0; iu <= segU; iu++) {
    const u = iu / segU;
    const x = -0.34 + u * 0.64;
    const foldWave = Math.sin(u * Math.PI * 5.0) * 0.011 + Math.sin(u * Math.PI * 2.0) * 0.008;
    const edgeFlare = Math.sin(u * Math.PI);
    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const p = profPts[iv];
      const hangAmt = Math.abs(v - 0.5) * 2.0; // ripples deepen near hanging ends
      const px = x + Math.sin(v * Math.PI) * 0.018;
      const py = p.y + foldWave * (0.45 + 0.55 * edgeFlare) - hangAmt * 0.012 * Math.cos(u * Math.PI * 4.0);
      const pz = p.z + foldWave * hangAmt * (v < 0.5 ? -1.1 : 1.1);
      positions.push(px, py, pz);
      uvs.push(u, v);
    }
  }
  const stride = segV + 1;
  for (let iu = 0; iu < segU; iu++) {
    for (let iv = 0; iv < segV; iv++) {
      const a = iu * stride + iv;
      const b = (iu + 1) * stride + iv;
      const c = (iu + 1) * stride + (iv + 1);
      const d = iu * stride + (iv + 1);
      indices.push(a, b, d, b, c, d);
    }
  }
  throwGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  throwGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  throwGeo.setIndex(indices);
  throwGeo.computeVertexNormals();
  const throwMesh = new THREE.Mesh(throwGeo, mats.linenThrow);
  throwMesh.name = 'Sofa_LinenThrowDrape';
  throwMesh.castShadow = true;
  throwMesh.receiveShadow = true;
  sofa.add(throwMesh);

  g.add(sofa);

  // --- 2. Industrial Walnut, Brass & Black-Steel Coffee Table with Open Hand-Painted Flash Lookbooks ---
  const table = new THREE.Group();
  table.name = 'Lounge_CoffeeTable';
  table.position.set(-0.85, 0, 0);
  for (const lx of [-0.34, 0.34]) {
    for (const lz of [-0.62, 0.62]) {
      addBox(table, 0.036, 0.42, 0.036, mats.matteBlackSteel, lx, 0.21, lz, 'Table_SteelLeg');
      addBox(table, 0.05, 0.055, 0.05, mats.brushedBrass, lx, 0.03, lz, 'Table_BrassFoot');
    }
  }
  addBox(table, 0.72, 0.025, 1.28, mats.matteBlackSteel, 0, 0.12, 0, 'Table_LowerShelf');
  // Stack of hardcover tattoo archive monograph & vintage magazine on lower shelf
  addRoundedBox(table, 0.32, 0.044, 0.42, 0.006, mats.oxbloodLeather, 0.04, 0.154, -0.22, 'Table_LowerBookStack', 0, 0.12, 0);
  addBox(table, 0.3, 0.032, 0.4, mats.stuccoCream, 0.044, 0.154, -0.22, 'Table_LowerBookPages', 0, 0.12, 0);
  const bookTop = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.41), mats.bookCoverMat);
  bookTop.rotation.set(-Math.PI / 2, 0, 0.12);
  bookTop.position.set(0.04, 0.178, -0.22);
  bookTop.name = 'Table_LowerBookCover';
  table.add(bookTop);
  addRoundedBox(table, 0.28, 0.034, 0.38, 0.005, mats.stuccoCream, -0.04, 0.15, 0.28, 'Table_LowerMagStack', 0, -0.18, 0);
  const magTop = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.36), mats.flashMaterials[4]);
  magTop.rotation.set(-Math.PI / 2, 0, -0.18);
  magTop.position.set(-0.04, 0.169, 0.28);
  magTop.name = 'Table_LowerMagCover';
  table.add(magTop);
  // Thick beveled walnut tabletop with subtle brass edge inlay
  addRoundedBox(table, 0.78, 0.056, 1.38, 0.012, mats.darkWalnut, 0, 0.44, 0, 'Table_WoodTop');
  addBox(table, 0.79, 0.016, 1.39, mats.brushedBrass, 0, 0.415, 0, 'Table_BrassUnderTrim');

  // Open Tattoo Artist Portfolio Lookbooks using our hand-painted flash textures!
  addBox(table, 0.38, 0.024, 0.5, mats.matteBlackSteel, 0.06, 0.48, -0.34, 'Lookbook_Binder1', 0, 0.16, 0);
  addBox(table, 0.34, 0.008, 0.45, mats.flashMaterials[0], 0.06, 0.495, -0.34, 'Lookbook_Page1', 0, 0.16, 0);
  addBox(table, 0.34, 0.022, 0.44, mats.matteBlackSteel, -0.05, 0.48, 0.36, 'Lookbook_Binder2', 0, -0.24, 0);
  addBox(table, 0.3, 0.008, 0.4, mats.flashMaterials[8], -0.05, 0.494, 0.36, 'Lookbook_Page2', 0, -0.24, 0);

  // Brass serving tray with sculpted amber glass whiskey decanter, rocks tumbler, copper votive candle & ceramic ashtray
  addRoundedBox(table, 0.24, 0.014, 0.3, 0.004, mats.brushedBrass, -0.18, 0.474, 0.02, 'Table_BrassServingTray', 0, 0.1, 0);
  const decanterPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.042, 0.0),
    new THREE.Vector2(0.048, 0.016),
    new THREE.Vector2(0.05, 0.088),
    new THREE.Vector2(0.044, 0.112),
    new THREE.Vector2(0.019, 0.132),
    new THREE.Vector2(0.017, 0.162),
    new THREE.Vector2(0.022, 0.168),
    new THREE.Vector2(0.016, 0.172),
  ];
  const decanter = new THREE.Mesh(new THREE.LatheGeometry(decanterPts, 20), mats.amberGlass);
  decanter.position.set(-0.2, 0.48, -0.04);
  decanter.castShadow = true;
  decanter.name = 'Table_WhiskeyDecanter';
  table.add(decanter);
  addCyl(table, 0.019, 0.019, 0.01, 14, mats.brushedBrass, -0.2, 0.642, -0.04, 'Table_DecanterCollar');
  const stopperPts = [
    new THREE.Vector2(0.012, 0.0),
    new THREE.Vector2(0.014, 0.014),
    new THREE.Vector2(0.026, 0.026),
    new THREE.Vector2(0.022, 0.04),
    new THREE.Vector2(0.0, 0.042),
  ];
  const stopper = new THREE.Mesh(new THREE.LatheGeometry(stopperPts, 16), mats.showcaseGlass);
  stopper.position.set(-0.2, 0.65, -0.04);
  stopper.name = 'Table_DecanterStopper';
  table.add(stopper);
  addCyl(table, 0.034, 0.03, 0.078, 16, mats.showcaseGlass, -0.15, 0.518, 0.08, 'Table_GlassTumbler');
  addCyl(table, 0.042, 0.038, 0.068, 16, mats.copperMetallic, 0.22, 0.502, 0.02, 'Table_CandleVotive');
  addCyl(table, 0.024, 0.024, 0.018, 12, mats.warmBulbEmissive, 0.22, 0.542, 0.02, 'Table_CandleFlame');
  addCyl(table, 0.056, 0.05, 0.022, 16, mats.ceramicCream, 0.16, 0.479, 0.15, 'Table_CeramicAshtray');
  g.add(table);

  // --- 3. Sculpted Fluted Art Deco Ceramic Planter on Brass Stand with Lush Multi-Tiered Monstera Plant ---
  const planter = new THREE.Group();
  planter.name = 'Lounge_TropicalPlanter';
  planter.position.set(0.35, 0, -1.68);
  // Brushed brass mid-century crossed plant stand
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    addCyl(planter, 0.014, 0.012, 0.46, 8, mats.brushedBrass, Math.cos(a) * 0.24, 0.23, Math.sin(a) * 0.24, `Planter_BrassLeg_${i}`);
  }
  addBox(planter, 0.48, 0.02, 0.02, mats.brushedBrass, 0, 0.14, 0, 'Planter_StandCrossA', 0, Math.PI / 4, 0);
  addBox(planter, 0.48, 0.02, 0.02, mats.brushedBrass, 0, 0.14, 0, 'Planter_StandCrossB', 0, -Math.PI / 4, 0);
  // Continuous smooth fluted speckled-stoneware ceramic vessel (zero dark seam gaps!)
  const potGeo = new THREE.CylinderGeometry(0.236, 0.196, 0.42, 72, 6, false);
  const potPos = potGeo.attributes.position;
  for (let vi = 0; vi < potPos.count; vi++) {
    const px = potPos.getX(vi);
    const py = potPos.getY(vi);
    const pz = potPos.getZ(vi);
    const r = Math.hypot(px, pz);
    if (r > 0.02) {
      const ang = Math.atan2(pz, px);
      const vMask = 1.0 - Math.pow(Math.abs(py) / 0.21, 6);
      const flute = 1.0 + 0.028 * Math.sin(ang * 20) * Math.max(0, vMask);
      potPos.setX(vi, px * flute);
      potPos.setZ(vi, pz * flute);
    }
  }
  potGeo.computeVertexNormals();
  const potMesh = new THREE.Mesh(potGeo, mats.ceramicCream);
  potMesh.position.set(0, 0.35, 0);
  potMesh.castShadow = true;
  potMesh.receiveShadow = true;
  potMesh.name = 'Planter_CeramicBody';
  planter.add(potMesh);
  addCyl(planter, 0.246, 0.241, 0.032, 24, mats.brushedBrass, 0, 0.56, 0, 'Planter_BrassRim');
  addCyl(planter, 0.218, 0.218, 0.04, 16, mats.darkWalnut, 0, 0.54, 0, 'Planter_Soil');

  // Lush curving botanical Monstera stems (TubeGeometry) + sculpted arching heart-shaped tropical leaves
  const makeMonsteraLeafGeo = (len: number, width: number): THREE.BufferGeometry => {
    const geo = new THREE.PlaneGeometry(width, len, 4, 7);
    geo.translate(0, len * 0.5, 0);
    const pos = geo.attributes.position;
    for (let vi = 0; vi < pos.count; vi++) {
      const y = pos.getY(vi);
      const t = Math.max(0, Math.min(1, y / len));
      // Broad heart-shaped Monstera silhouette tapering gracefully to a curved drip-tip
      const heartW = Math.sin(Math.pow(t, 0.58) * Math.PI) * (1.12 - t * 0.25);
      const x = pos.getX(vi) * heartW;
      // Graceful downward tropical arch + gentle center-vein cup
      const archZ = Math.sin(t * Math.PI) * 0.025 - t * t * (len * 0.26) + Math.abs(x) * 0.22;
      pos.setXYZ(vi, x, y * (1.0 - t * t * 0.14), archZ);
    }
    geo.computeVertexNormals();
    return geo;
  };
  const monsteraLeafGeo = makeMonsteraLeafGeo(0.32, 0.24);

  for (let i = 0; i < 14; i++) {
    const ang = (i / 14) * Math.PI * 2 + (i % 2) * 0.22;
    const tier = i % 3;
    const h = 0.48 + tier * 0.24;
    const reach = 0.24 + tier * 0.13;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(ang) * 0.04, 0.53, Math.sin(ang) * 0.04),
      new THREE.Vector3(Math.cos(ang) * reach * 0.55, 0.53 + h * 0.72, Math.sin(ang) * reach * 0.55),
      new THREE.Vector3(Math.cos(ang) * reach, 0.53 + h * 0.94, Math.sin(ang) * reach),
    ]);
    const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, 0.0075, 6, false), mats.palmFrond);
    planter.add(stem);

    const tip = curve.getPoint(1);
    const leaf = new THREE.Mesh(monsteraLeafGeo, mats.botanicalLeaf);
    const leafScale = 0.85 + tier * 0.14;
    leaf.scale.setScalar(leafScale);
    leaf.position.copy(tip);
    leaf.rotation.set(Math.PI * 0.34 + tier * 0.06, -ang + Math.PI / 2, 0);
    leaf.name = `Planter_MonsteraLeaf_${i}`;
    planter.add(leaf);
  }
  g.add(planter);

  // --- 4. Vintage Brushed-Brass Art Deco Globe Floor Lamp beside Sofa with Warm Additive Halo ---
  const flamp = new THREE.Group();
  flamp.name = 'Lounge_ArtDecoFloorLamp';
  flamp.position.set(0.38, 0, 1.56);
  addCyl(flamp, 0.18, 0.2, 0.045, 16, mats.matteBlackSteel, 0, 0.022, 0, 'FLamp_MarbleBase');
  addCyl(flamp, 0.15, 0.16, 0.02, 16, mats.brushedBrass, 0, 0.055, 0, 'FLamp_BrassCollar');
  addCyl(flamp, 0.015, 0.019, 1.56, 10, mats.brushedBrass, 0, 0.84, 0, 'FLamp_Pole');
  addCyl(flamp, 0.055, 0.04, 0.06, 12, mats.brushedBrass, 0, 1.56, 0, 'FLamp_SocketCup');
  const fGlobe = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 12), mats.warmBulbEmissive);
  fGlobe.position.set(0, 1.68, 0);
  fGlobe.name = 'FLamp_FrostedGlobe';
  flamp.add(fGlobe);
  // Subtle crossed additive warm glow halo around the milk-glass globe
  for (const ry of [0, Math.PI / 2]) {
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.82), mats.warmHaloMat);
    halo.position.set(0, 1.68, 0);
    halo.rotation.y = ry;
    flamp.add(halo);
  }
  g.add(flamp);

  return g;
}

/**
 * Custom Design & Stencil Transfer Desk with Backlit LED Tracing Lightpad,
 * Thermal Stencil Copier, Studio Display Monitor, Drafting Lamp, and Rolling Artist Chair.
 */
export function buildStencilDraftingDesk(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_StencilDraftingDesk';

  addContactShadow(g, 2.35, 1.15, mats, 0, 0, 'StencilDesk_ContactShadow');
  addContactShadow(g, 0.72, 0.72, mats, -0.18, 0.62, 'StencilChair_ContactShadow');

  // Steel drafting desk frame with lower rear modesty bar & dark walnut desktop
  for (const lx of [-0.92, 0.92]) {
    addBox(g, 0.05, 0.78, 0.68, mats.matteBlackSteel, lx, 0.39, 0, 'StencilDesk_LegFrame');
  }
  addBox(g, 1.84, 0.04, 0.04, mats.matteBlackSteel, 0, 0.22, -0.28, 'StencilDesk_Crossbar');
  addBox(g, 2.0, 0.045, 0.82, mats.darkWalnut, 0, 0.79, 0, 'StencilDesk_Top');
  addBox(g, 2.01, 0.012, 0.012, mats.brushedBrass, 0, 0.79, 0.412, 'StencilDesk_BrassEdge');

  // Under-desk rolling drawer pedestal (right) + black mesh studio wastebasket (left)
  addBox(g, 0.42, 0.64, 0.56, mats.matteBlackSteel, 0.64, 0.36, -0.04, 'StencilDesk_DrawerUnit');
  for (let d = 0; d < 3; d++) {
    addBox(g, 0.36, 0.16, 0.02, mats.charcoalTrim, 0.64, 0.2 + d * 0.19, 0.245, `StencilDrawer_${d}`);
    addBox(g, 0.16, 0.016, 0.025, mats.brushedBrass, 0.64, 0.24 + d * 0.19, 0.26, `StencilDrawerPull_${d}`);
  }
  addCyl(g, 0.145, 0.115, 0.32, 12, mats.matteBlackSteel, -0.74, 0.16, 0.06, 'StencilDesk_WasteBin');

  // Ergonomic Rolling Black Leather Artist Drafting Chair tucked naturally in front of desk
  const aChair = new THREE.Group();
  aChair.name = 'StencilDesk_ArtistChair';
  aChair.position.set(-0.18, 0, 0.62);
  aChair.rotation.y = Math.PI + 0.26;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    addBox(aChair, 0.028, 0.024, 0.28, mats.chrome, Math.cos(a) * 0.13, 0.055, Math.sin(a) * 0.13, `AChair_Leg_${i}`, 0, -a + Math.PI / 2, 0);
    addCyl(aChair, 0.022, 0.022, 0.022, 8, mats.matteBlackSteel, Math.cos(a) * 0.26, 0.022, Math.sin(a) * 0.26, `AChair_Caster_${i}`, Math.PI / 2, 0, 0);
  }
  addCyl(aChair, 0.028, 0.028, 0.44, 10, mats.chrome, 0, 0.28, 0, 'AChair_Piston');
  addBox(aChair, 0.48, 0.08, 0.46, mats.blackLeather, 0, 0.5, 0, 'AChair_Seat');
  addBox(aChair, 0.45, 0.52, 0.07, mats.blackLeather, 0, 0.8, -0.21, 'AChair_Back', -0.1, 0, 0);
  for (const ax of [-0.26, 0.26]) {
    addBox(aChair, 0.04, 0.18, 0.04, mats.matteBlackSteel, ax, 0.58, -0.02, 'AChair_ArmPost');
    addBox(aChair, 0.05, 0.03, 0.28, mats.blackLeather, ax, 0.68, 0.02, 'AChair_ArmPad');
  }
  g.add(aChair);

  // Angled LED Tracing Lightpad showing glowing blue/purple carbon skull & rose stencil
  addBox(g, 0.62, 0.025, 0.46, mats.matteBlackSteel, -0.35, 0.85, 0.06, 'Lightpad_Frame', 0.16, 0, 0);
  addBox(g, 0.56, 0.01, 0.41, mats.stencilPadEmissive, -0.35, 0.862, 0.06, 'Lightpad_GlowingGlass', 0.16, 0, 0);

  // Articulated Architect Drafting Task Lamp on left edge
  addCyl(g, 0.075, 0.085, 0.024, 12, mats.matteBlackSteel, -0.84, 0.824, -0.18, 'DraftLamp_Base');
  addCyl(g, 0.012, 0.012, 0.44, 8, mats.brushedBrass, -0.82, 1.03, -0.16, 'DraftLamp_Stem', 0.18, 0, -0.22);
  addCyl(g, 0.01, 0.01, 0.38, 8, mats.brushedBrass, -0.66, 1.24, -0.04, 'DraftLamp_Arm', 0.2, 0, -1.05);
  addCyl(g, 0.06, 0.085, 0.11, 12, mats.matteBlackSteel, -0.49, 1.26, 0.02, 'DraftLamp_Hood', 0.15, 0, 0.25);

  // Thermal Tattoo Stencil Copier Machine + carbon stencil paper stack + transfer gel bottle + pen cup
  addBox(g, 0.44, 0.15, 0.24, mats.matteBlackSteel, 0.48, 0.885, -0.1, 'ThermalCopier_Chassis');
  addBox(g, 0.36, 0.015, 0.16, mats.stuccoCream, 0.48, 0.96, 0.06, 'ThermalCopier_StencilPaper', 0.28, 0, 0);
  addBox(g, 0.06, 0.025, 0.02, mats.neonSecondary, 0.62, 0.92, 0.025, 'ThermalCopier_StatusLED');
  addBox(g, 0.28, 0.042, 0.36, mats.nitrileBlue, 0.52, 0.834, 0.19, 'StencilPaper_CarbonBox', 0, -0.12, 0);
  addCyl(g, 0.036, 0.036, 0.14, 10, mats.ceramicCream, 0.82, 0.88, -0.16, 'StencilGel_Bottle');
  addCyl(g, 0.038, 0.034, 0.1, 10, mats.brushedBrass, 0.14, 0.862, -0.22, 'StencilDesk_PenCup');

  // Studio iMac / Drawing Reference Display + espresso mug + overhead hanging purple thermal stencil rail
  addBox(g, 0.18, 0.018, 0.16, mats.stainlessSteel, -0.35, 0.822, -0.26, 'StudioDisplay_Foot');
  addBox(g, 0.06, 0.24, 0.02, mats.stainlessSteel, -0.35, 0.94, -0.29, 'StudioDisplay_Neck');
  addBox(g, 0.66, 0.42, 0.026, mats.matteBlackSteel, -0.35, 1.18, -0.27, 'StudioDisplay_Bezel');
  addBox(g, 0.62, 0.37, 0.008, mats.flashMaterials[1], -0.35, 1.19, -0.255, 'StudioDisplay_Screen');
  addCyl(g, 0.032, 0.028, 0.075, 10, mats.ceramicCream, 0.18, 0.85, 0.18, 'StencilDesk_EspressoMug');
  // Sleek brass wall clip rail above stencil copier with 3 hanging purple carbon thermal transfer sheets
  addBox(g, 0.96, 0.018, 0.025, mats.brushedBrass, 0.45, 1.56, -0.38, 'StencilWall_ClipRail');
  for (let sh = 0; sh < 3; sh++) {
    const sx = 0.16 + sh * 0.29;
    addBox(g, 0.028, 0.035, 0.022, mats.chrome, sx, 1.555, -0.365, `StencilClip_${sh}`);
    addBox(g, 0.22, 0.28, 0.005, mats.sterileCabinetWhite, sx, 1.4, -0.365, `StencilSheet_${sh}`, 0.04, 0, (sh - 1) * 0.04);
    addBox(g, 0.18, 0.22, 0.006, mats.flashMaterials[6 + sh], sx, 1.4, -0.361, `StencilArt_${sh}`, 0.04, 0, (sh - 1) * 0.04);
  }

  return g;
}

/**
 * Sterilization / Autoclave Medical Counter with Tabletop Steam Autoclave,
 * Stainless Commercial Sink, Ultrasonic Cleaner, Under-Cabinet LED Task Strips, and Sealed Sterile Pouches.
 */
export function buildAutoclaveSterileBench(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_AutoclaveSterileBench';

  addContactShadow(g, 0.85, 0.68, mats, 0.65, 1.15, 'MayoCart_ContactShadow', 0.026);
  addContactShadow(g, 0.52, 0.52, mats, -1.65, 0.35, 'BioWaste_ContactShadow', 0.026);

  // Recessed stainless floor drain grate & ribbed black rubber anti-fatigue standing mat on epoxy floor
  addBox(g, 0.22, 0.006, 0.22, mats.stainlessSteel, -0.15, 0.025, 1.48, 'Sterile_FloorDrainFrame');
  for (let s = -2; s <= 2; s++) {
    addBox(g, 0.16, 0.008, 0.014, mats.matteBlackSteel, -0.15, 0.026, 1.48 + s * 0.036, `Sterile_DrainSlot_${s}`);
  }
  addBox(g, 1.88, 0.012, 0.66, mats.tireRubber, 0.35, 0.028, 0.72, 'Sterile_AntiFatigueMat');
  addBox(g, 1.82, 0.014, 0.6, mats.matteBlackSteel, 0.35, 0.028, 0.72, 'Sterile_AntiFatigueMatInner');

  // Crisp satin-white hospital shaker cabinetry with dark graphite quartz worktop & stainless backsplash
  addBox(g, 3.6, 0.86, 0.72, mats.sterileCabinetWhite, 0, 0.43, 0, 'Sterile_BaseCabinet');
  addBox(g, 3.6, 0.09, 0.68, mats.matteBlackSteel, 0, 0.045, 0.01, 'Sterile_ToeKick');
  for (let d = 0; d < 4; d++) {
    const dx = -1.32 + d * 0.88;
    // Recessed 3D shaker cabinet door frame + inner panel + vertical brushed-stainless bar pull
    addBox(g, 0.84, 0.72, 0.018, mats.sterileCabinetWhite, dx, 0.48, 0.362, `Sterile_LowerDoorPanel_${d}`);
    addBox(g, 0.84, 0.05, 0.028, mats.sterileCabinetWhite, dx, 0.815, 0.368, `Sterile_DoorTopRail_${d}`);
    addBox(g, 0.84, 0.05, 0.028, mats.sterileCabinetWhite, dx, 0.145, 0.368, `Sterile_DoorBotRail_${d}`);
    addBox(g, 0.05, 0.72, 0.028, mats.sterileCabinetWhite, dx - 0.395, 0.48, 0.368, `Sterile_DoorStileL_${d}`);
    addBox(g, 0.05, 0.72, 0.028, mats.sterileCabinetWhite, dx + 0.395, 0.48, 0.368, `Sterile_DoorStileR_${d}`);
    // Brushed-chrome hospital C-shaped bar pull with top & bottom standoffs
    addCyl(g, 0.0075, 0.0075, 0.22, 8, mats.chrome, dx + 0.33, 0.62, 0.402, `Sterile_LowerPull_${d}`);
    for (const sy of [0.52, 0.72]) {
      addCyl(g, 0.007, 0.007, 0.03, 6, mats.chrome, dx + 0.33, sy, 0.386, `Sterile_PullStandoff_${d}_${sy}`, Math.PI / 2, 0, 0);
    }
  }
  addBox(g, 3.66, 0.052, 0.78, mats.darkQuartz, 0, 0.886, 0, 'Sterile_QuartzCounterTop');
  addBox(g, 3.66, 0.014, 0.014, mats.stainlessSteel, 0, 0.908, 0.39, 'Sterile_CounterEdgeTrim');
  addBox(g, 3.66, 0.16, 0.032, mats.stainlessSteel, 0, 0.99, -0.374, 'Sterile_Backsplash');

  // Commercial Recessed Brushed Stainless Sink Basin, Raised Rim, Gooseneck Faucet with Aerator & Color-Coded Wrist-Blade Handles
  addBox(g, 0.74, 0.022, 0.046, mats.stainlessSteel, 0.95, 0.922, -0.217, 'Sterile_SinkRimBack');
  addBox(g, 0.74, 0.022, 0.046, mats.stainlessSteel, 0.95, 0.922, 0.257, 'Sterile_SinkRimFront');
  addBox(g, 0.046, 0.022, 0.52, mats.stainlessSteel, 0.603, 0.922, 0.02, 'Sterile_SinkRimL');
  addBox(g, 0.046, 0.022, 0.52, mats.stainlessSteel, 1.297, 0.922, 0.02, 'Sterile_SinkRimR');
  const sinkPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.65, 0.43), mats.sinkBasinMat);
  sinkPlane.rotation.x = -Math.PI / 2;
  sinkPlane.position.set(0.95, 0.916, 0.02);
  sinkPlane.name = 'Sterile_SinkBasin';
  g.add(sinkPlane);
  addCyl(g, 0.016, 0.018, 0.34, 14, mats.chrome, 0.95, 1.08, -0.24, 'Sterile_FaucetStem');
  addCyl(g, 0.032, 0.034, 0.014, 14, mats.chrome, 0.95, 0.922, -0.24, 'Sterile_FaucetEscutcheon');
  for (const [hx, dotMat] of [
    [-0.1, mats.biohazardRed],
    [0.1, mats.nitrileBlue],
  ] as const) {
    addCyl(g, 0.016, 0.018, 0.045, 10, mats.chrome, 0.95 + hx, 0.94, -0.24, `Sterile_ValveBase_${hx}`);
    addCyl(g, 0.008, 0.008, 0.006, 8, dotMat, 0.95 + hx, 0.966, -0.24, `Sterile_ValveDot_${hx}`);
    addBox(g, 0.085, 0.014, 0.018, mats.chrome, 0.95 + hx * 1.35, 0.968, -0.23, `Sterile_WristBlade_${hx}`);
  }
  const spout = new THREE.Mesh(
    new THREE.TorusGeometry(0.1, 0.014, 10, 20, Math.PI),
    mats.chrome,
  );
  spout.position.set(0.95, 1.24, -0.14);
  spout.rotation.y = Math.PI / 2;
  g.add(spout);
  addCyl(g, 0.016, 0.015, 0.024, 12, mats.chrome, 0.95, 1.23, -0.04, 'Sterile_FaucetAerator');
  // Hand-wash antimicrobial soap & Cavicide trigger spray disinfectant beside sink
  addCyl(g, 0.038, 0.04, 0.14, 14, mats.palmFrond, 1.44, 0.985, -0.14, 'Sterile_AntisepticPump');
  addCyl(g, 0.01, 0.01, 0.055, 10, mats.chrome, 1.44, 1.08, -0.14, 'Sterile_PumpNozzle');
  addCyl(g, 0.036, 0.042, 0.16, 14, mats.sterileCabinetWhite, 1.58, 0.992, -0.12, 'Sterile_CavicideBottle');
  addRoundedBox(g, 0.068, 0.035, 0.026, 0.006, mats.biohazardRed, 1.56, 1.09, -0.12, 'Sterile_SprayTrigger');

  // Hospital Class-B Steam Autoclave Sterilizer (beveled brushed stainless + medical white bezel + sculpted handwheel + PSI dial!)
  const auto = new THREE.Group();
  auto.name = 'Medical_SteamAutoclave';
  auto.position.set(-1.05, 0.916, -0.02);
  addRoundedBox(auto, 0.56, 0.44, 0.62, 0.018, mats.stainlessSteel, 0, 0.22, 0, 'Autoclave_Housing');
  addRoundedBox(auto, 0.54, 0.42, 0.036, 0.014, mats.sterileCabinetWhite, 0, 0.22, 0.305, 'Autoclave_FrontBezel');
  addRoundedBox(auto, 0.495, 0.355, 0.024, 0.01, mats.charcoalTrim, 0, 0.22, 0.317, 'Autoclave_FrontPlate');
  // Recessed brushed-stainless chamber door, black pressure gasket, gleaming chrome locking collar & 3-spoke surgical handwheel
  addCyl(auto, 0.156, 0.156, 0.026, 28, mats.matteBlackSteel, -0.06, 0.21, 0.326, 'Autoclave_DoorGasket', Math.PI / 2, 0, 0);
  addCyl(auto, 0.142, 0.142, 0.036, 28, mats.stainlessSteel, -0.06, 0.21, 0.334, 'Autoclave_ChamberDoor', Math.PI / 2, 0, 0);
  const doorCollar = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.01, 10, 28), mats.chrome);
  doorCollar.position.set(-0.06, 0.21, 0.352);
  auto.add(doorCollar);
  for (let lg = 0; lg < 4; lg++) {
    const la = (lg / 4) * Math.PI * 2 + Math.PI / 4;
    addBox(auto, 0.026, 0.014, 0.018, mats.chrome, -0.06 + Math.cos(la) * 0.132, 0.21 + Math.sin(la) * 0.132, 0.354, `Autoclave_LockLug_${lg}`, 0, 0, la);
  }
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.012, 12, 24), mats.chrome);
  wheelRim.position.set(-0.06, 0.21, 0.382);
  auto.add(wheelRim);
  for (let sp = 0; sp < 3; sp++) {
    const sa = (sp / 3) * Math.PI * 2;
    addCyl(auto, 0.007, 0.007, 0.072, 8, mats.chrome, -0.06 + Math.cos(sa) * 0.036, 0.21 + Math.sin(sa) * 0.036, 0.38, `Autoclave_WheelSpoke_${sp}`, 0, 0, sa - Math.PI / 2);
  }
  addCyl(auto, 0.024, 0.028, 0.036, 16, mats.chrome, -0.06, 0.21, 0.368, 'Autoclave_WheelHub', Math.PI / 2, 0, 0);
  addCyl(auto, 0.013, 0.013, 0.01, 12, mats.biohazardRed, -0.06, 0.21, 0.388, 'Autoclave_PressureCap', Math.PI / 2, 0, 0);
  // Crisp clinical PSI/Bar analog pressure dial with glass bezel + dedicated 134°C Class-B LCD screen!
  addCyl(auto, 0.044, 0.044, 0.02, 20, mats.chrome, 0.165, 0.145, 0.332, 'Autoclave_PressureGaugeBezel', Math.PI / 2, 0, 0);
  const gaugeDial = new THREE.Mesh(new THREE.CircleGeometry(0.037, 20), mats.autoclaveGaugeMat);
  gaugeDial.position.set(0.165, 0.145, 0.344);
  gaugeDial.name = 'Autoclave_PressureGaugeFace';
  auto.add(gaugeDial);
  addBox(auto, 0.15, 0.088, 0.014, mats.autoclaveLcd, 0.165, 0.305, 0.332, 'Autoclave_DigitalReadout');
  addBox(auto, 0.032, 0.012, 0.016, mats.neonSecondary, 0.165, 0.235, 0.334, 'Autoclave_StatusLED');
  g.add(auto);

  // Molded 1-Gallon Steam-Distilled Water Jug beside Autoclave with sculpted rounded shoulders & clinical label
  addRoundedBox(g, 0.152, 0.255, 0.152, 0.028, mats.showcaseGlass, -1.56, 1.044, -0.05, 'Sterile_DistilledWaterJug');
  addRoundedBox(g, 0.136, 0.205, 0.136, 0.022, mats.barrierFilmBlue, -1.56, 1.022, -0.05, 'Sterile_DistilledWaterFill');
  addCyl(g, 0.026, 0.04, 0.032, 12, mats.showcaseGlass, -1.56, 1.18, -0.05, 'Sterile_DistilledJugNeck');
  addCyl(g, 0.024, 0.026, 0.028, 12, mats.nitrileBlue, -1.56, 1.208, -0.05, 'Sterile_DistilledJugCap');
  addBox(g, 0.114, 0.082, 0.006, mats.distilledJugLabelMat, -1.56, 1.052, 0.028, 'Sterile_DistilledJugLabel');

  // Ultrasonic Bath Cleaner + Stainless Sterile Instrument Tray with Surgical Forceps (center)
  addRoundedBox(g, 0.38, 0.22, 0.28, 0.016, mats.stainlessSteel, -0.05, 1.025, -0.06, 'Ultrasonic_Cleaner');
  addBox(g, 0.14, 0.045, 0.012, mats.autoclaveLcd, -0.05, 1.02, 0.084, 'Ultrasonic_TimerLCD');
  addRoundedBox(g, 0.36, 0.022, 0.26, 0.008, mats.chrome, -0.05, 1.145, -0.06, 'Ultrasonic_Lid');
  addBox(g, 0.11, 0.022, 0.02, mats.matteBlackSteel, -0.05, 1.168, -0.06, 'Ultrasonic_Handle');
  addRoundedBox(g, 0.32, 0.022, 0.22, 0.008, mats.chrome, 0.36, 0.926, 0.14, 'Sterile_InstrumentTray');
  for (let t = 0; t < 3; t++) {
    addCyl(g, 0.006, 0.005, 0.17, 6, mats.stainlessSteel, 0.29 + t * 0.055, 0.944, 0.14, `Sterile_TubeGrip_${t}`, Math.PI / 2, 0.08, 0);
  }

  // Self-sealing autoclave sterilization pouches with printed steam-indicator strip + wall-mounted dispensers
  for (let i = 0; i < 6; i++) {
    addBox(g, 0.022, 0.18, 0.22, mats.sterilePouchMat, -0.45 + i * 0.044, 1.008, 0.12, `SterilePouch_${i}`, 0, 0, 0.1);
  }
  // Wall triple nitrile glove rack (S / M / L) with clinical brushed-stainless header plate, recessed windows & peeking glove cuffs
  addRoundedBox(g, 0.48, 0.24, 0.11, 0.008, mats.stainlessSteel, 0.25, 1.62, -0.32, 'Wall_GloveDispenser');
  const gloveRackFace = new THREE.Mesh(new THREE.PlaneGeometry(0.468, 0.228), mats.gloveRackMat);
  gloveRackFace.position.set(0.25, 1.62, -0.264);
  gloveRackFace.name = 'Wall_GloveRackLabelPlate';
  g.add(gloveRackFace);
  const gloveColors: Array<[number, THREE.Material]> = [
    [-0.14, mats.matteBlackSteel],
    [0, mats.barrierFilmBlue],
    [0.14, mats.sterileCabinetWhite],
  ];
  for (const [gx, cuffMat] of gloveColors) {
    addBox(g, 0.102, 0.145, 0.012, mats.sterileCabinetWhite, 0.25 + gx, 1.592, -0.261, `Wall_GloveBoxFace_${gx}`);
    addBox(g, 0.062, 0.095, 0.01, mats.matteBlackSteel, 0.25 + gx, 1.592, -0.253, `Wall_GloveOval_${gx}`);
    addBox(g, 0.042, 0.032, 0.024, cuffMat, 0.25 + gx, 1.58, -0.244, `Wall_GloveCuff_${gx}`, 0.25, 0, 0);
  }
  // Wall stainless paper towel dispenser with level-window slot, folded white towel & touchless soap dispenser
  addRoundedBox(g, 0.34, 0.32, 0.13, 0.012, mats.stainlessSteel, 1.38, 1.56, -0.31, 'Wall_PaperTowelDispenser');
  addBox(g, 0.025, 0.14, 0.012, mats.matteBlackSteel, 1.50, 1.56, -0.244, 'Wall_TowelLevelWindow');
  addBox(g, 0.24, 0.085, 0.012, mats.paperTowelMat, 1.38, 1.365, -0.29, 'Wall_PaperTowelSheet', 0.12, 0, 0);
  addRoundedBox(g, 0.12, 0.24, 0.11, 0.012, mats.stainlessSteel, 0.95, 1.48, -0.32, 'Wall_TouchlessSoapDispenser');
  addBox(g, 0.03, 0.11, 0.012, mats.barrierFilmBlue, 0.95, 1.50, -0.264, 'Wall_SoapWindow');
  addRoundedBox(g, 0.22, 0.26, 0.12, 0.014, mats.biohazardRed, -0.42, 1.56, -0.31, 'Wall_SharpsContainer');
  addRoundedBox(g, 0.236, 0.042, 0.132, 0.01, mats.sterileCabinetWhite, -0.42, 1.70, -0.31, 'Wall_SharpsTopChute');
  addBox(g, 0.142, 0.106, 0.008, mats.biohazardBadge, -0.42, 1.56, -0.248, 'Wall_SharpsLabel');

  // --- Upper Wall-Mounted Stainless & Clear-Glass Medical Supply Cabinets + Crisp Under-Cabinet LED Strips ---
  for (const [idx, cx] of [
    [1, -1.12],
    [2, 1.18],
  ] as const) {
    const cab = new THREE.Group();
    cab.name = `Sterile_UpperCabinet_0${idx}`;
    cab.position.set(cx, 2.28, -0.18);
    // Recessed hollow stainless shell so interior supplies are visible through crystal-clear glass
    addBox(cab, 1.12, 0.76, 0.03, mats.sterileCabinetWhite, 0, 0, -0.16, 'MedCab_BackPanel');
    addBox(cab, 1.14, 0.035, 0.36, mats.stainlessSteel, 0, 0.38, 0, 'MedCab_Top');
    addBox(cab, 1.14, 0.035, 0.36, mats.stainlessSteel, 0, -0.38, 0, 'MedCab_Bottom');
    addBox(cab, 0.035, 0.76, 0.36, mats.stainlessSteel, -0.552, 0, 0, 'MedCab_SideL');
    addBox(cab, 0.035, 0.76, 0.36, mats.stainlessSteel, 0.552, 0, 0, 'MedCab_SideR');
    addBox(cab, 1.08, 0.022, 0.3, mats.stainlessSteel, 0, -0.02, 0, 'MedCab_MidShelf');
    // Under-cabinet surgical LED task light bar illuminating quartz worktop below
    addBox(cab, 0.98, 0.016, 0.035, mats.taskLampEmissive, 0, -0.405, -0.06, 'MedCab_UnderLedBar');
    // Stocked labeled medical supplies inside glass cabinet (nitrile exam boxes, sterile pouches, gallon green soap, labeled sharps refill)
    addBox(cab, 0.24, 0.11, 0.18, mats.medSupplyBoxMat, -0.34, 0.055, 0.02, 'MedCab_NitrilePack1');
    addBox(cab, 0.24, 0.11, 0.18, mats.medSupplyBoxMat, -0.34, 0.175, 0.02, 'MedCab_NitrilePack2');
    addBox(cab, 0.24, 0.16, 0.18, mats.medSupplyBoxMat, 0.02, 0.08, 0.02, 'MedCab_GauzeBox');
    addCyl(cab, 0.062, 0.068, 0.21, 12, mats.palmFrond, 0.34, 0.105, 0.02, 'MedCab_GreenSoapGallon');
    addCyl(cab, 0.024, 0.056, 0.032, 10, mats.palmFrond, 0.34, 0.224, 0.02, 'MedCab_GreenSoapShoulder');
    addCyl(cab, 0.024, 0.024, 0.022, 10, mats.sterileCabinetWhite, 0.34, 0.25, 0.02, 'MedCab_GreenSoapCap');
    addBox(cab, 0.38, 0.075, 0.2, mats.sterilePouchMat, -0.22, -0.26, 0.02, 'MedCab_PouchStack');
    addRoundedBox(cab, 0.24, 0.22, 0.18, 0.016, mats.biohazardRed, 0.28, -0.2, 0.02, 'MedCab_SharpsRefill');
    addBox(cab, 0.13, 0.095, 0.008, mats.biohazardBadge, 0.28, -0.19, 0.112, 'MedCab_SharpsRefillLabel');
    // Crystal-clear cabinet glass doors + chrome pulls
    addBox(cab, 1.07, 0.72, 0.012, mats.showcaseGlass, 0, 0, 0.175, 'MedCab_GlassDoors');
    addBox(cab, 0.018, 0.15, 0.028, mats.chrome, -0.04, 0, 0.195, 'MedCab_PullL');
    addBox(cab, 0.018, 0.15, 0.028, mats.chrome, 0.04, 0, 0.195, 'MedCab_PullR');
    g.add(cab);
  }

  // Framed Class-B Autoclave Sterilization Protocol Wall Chart cleanly centered between cabinets
  addBox(g, 0.68, 0.52, 0.03, mats.matteBlackSteel, 0.03, 2.26, -0.36, 'Sterile_ProtocolFrame');
  const protoPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.46), mats.sterileProtocolMat);
  protoPlane.position.set(0.03, 2.26, -0.34);
  protoPlane.name = 'Sterile_ProtocolChart';
  g.add(protoPlane);

  // Rolling Stainless Surgical Mayo Prep Cart with guardrails, folded sterile drape & instruments
  const cart = new THREE.Group();
  cart.name = 'Sterile_SurgicalMayoCart';
  cart.position.set(0.65, 0, 1.15);
  for (const cx of [-0.28, 0.28]) {
    for (const cz of [-0.18, 0.18]) {
      addCyl(cart, 0.014, 0.014, 0.78, 8, mats.chrome, cx, 0.43, cz, 'Cart_Leg');
      addCyl(cart, 0.028, 0.028, 0.024, 8, mats.matteBlackSteel, cx, 0.028, cz, 'Cart_Wheel', 0, 0, Math.PI / 2);
    }
  }
  addBox(cart, 0.62, 0.024, 0.42, mats.stainlessSteel, 0, 0.8, 0, 'Cart_TopTray');
  // Raised chrome tray perimeter rails
  addBox(cart, 0.62, 0.012, 0.012, mats.chrome, 0, 0.845, -0.2, 'Cart_RailBack');
  addBox(cart, 0.012, 0.012, 0.42, mats.chrome, -0.3, 0.845, 0, 'Cart_RailL');
  addBox(cart, 0.012, 0.012, 0.42, mats.chrome, 0.3, 0.845, 0, 'Cart_RailR');
  addBox(cart, 0.6, 0.02, 0.4, mats.stainlessSteel, 0, 0.3, 0, 'Cart_LowerShelf');
  addBox(cart, 0.34, 0.012, 0.26, mats.barrierFilmBlue, -0.08, 0.818, 0.02, 'Cart_SterileDrape');
  addRoundedBox(cart, 0.24, 0.042, 0.16, 0.008, mats.stainlessSteel, -0.1, 0.845, 0.02, 'Cart_AutoclaveCassette');
  const cassetteLid = new THREE.Mesh(new THREE.PlaneGeometry(0.222, 0.144), mats.autoclaveCassetteMat);
  cassetteLid.rotation.x = -Math.PI / 2;
  cassetteLid.position.set(-0.1, 0.867, 0.02);
  cassetteLid.name = 'Cart_AutoclaveCassettePerf';
  cart.add(cassetteLid);
  for (let f = 0; f < 2; f++) {
    addCyl(cart, 0.005, 0.005, 0.18, 6, mats.chrome, 0.08 + f * 0.032, 0.83, 0.02, `Cart_Forceps_${f}`, Math.PI / 2, 0.12, 0);
  }
  addCyl(cart, 0.038, 0.04, 0.125, 14, mats.sterileCabinetWhite, 0.2, 0.875, -0.06, 'Cart_AlcoholSprayBottle');
  addCyl(cart, 0.015, 0.038, 0.038, 14, mats.sterileCabinetWhite, 0.2, 0.955, -0.06, 'Cart_AlcoholShoulder');
  addCyl(cart, 0.017, 0.017, 0.018, 12, mats.biohazardRed, 0.2, 0.982, -0.06, 'Cart_AlcoholCollar');
  addRoundedBox(cart, 0.062, 0.024, 0.022, 0.006, mats.biohazardRed, 0.182, 1.0, -0.06, 'Cart_AlcoholNozzle');
  addBox(cart, 0.008, 0.03, 0.012, mats.sterileCabinetWhite, 0.166, 0.978, -0.06, 'Cart_AlcoholTrigger', 0, 0, 0.35);
  g.add(cart);

  // Biohazard Medical Foot-Pedal Waste Bin with domed stainless-trimmed lid & clinical warning badge
  addCyl(g, 0.172, 0.152, 0.44, 20, mats.biohazardRed, -1.65, 0.22, 0.35, 'Sterile_BioWasteCan');
  addCyl(g, 0.178, 0.178, 0.022, 20, mats.stainlessSteel, -1.65, 0.446, 0.35, 'Sterile_BioWasteCollar');
  const binLid = new THREE.Mesh(
    new THREE.SphereGeometry(0.176, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.46),
    mats.matteBlackSteel,
  );
  binLid.scale.set(1, 0.36, 1);
  binLid.position.set(-1.65, 0.452, 0.35);
  binLid.name = 'Sterile_BioWasteLid';
  g.add(binLid);
  addBox(g, 0.12, 0.092, 0.008, mats.biohazardBadge, -1.65, 0.27, 0.514, 'Sterile_BioWasteLabel');
  addRoundedBox(g, 0.088, 0.016, 0.065, 0.004, mats.chrome, -1.65, 0.045, 0.52, 'Sterile_BioWastePedal');

  return g;
}

/**
 * Sculpted GTA 6 Tropical Royal / Coconut Palm Tree with gracefully curved ringed trunk,
 * terracotta sidewalk tree curb, and feathered pinnate palm fronds (zero rectangular slabs!).
 */
export function buildVicePalmTree(
  mats: TattooShopMaterials,
  height: number,
  leanX: number,
  leanZ: number,
  seed: number,
): THREE.Group {
  const tree = new THREE.Group();
  tree.name = `Prop_VicePalmTree_${seed}`;

  // Sidewalk terracotta / concrete palm planter collar grounding the trunk cleanly
  addCyl(tree, 0.56, 0.62, 0.14, 8, mats.stuccoCream, 0, 0.07, 0, 'Palm_PlanterCurb');
  addCyl(tree, 0.48, 0.48, 0.08, 8, mats.darkWalnut, 0, 0.11, 0, 'Palm_MulchBed');

  // Curved organic trunk via TubeGeometry
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(leanX * 0.25, height * 0.34, leanZ * 0.25),
    new THREE.Vector3(leanX * 0.65, height * 0.7, leanZ * 0.65),
    new THREE.Vector3(leanX, height, leanZ),
  ]);
  const trunkGeo = new THREE.TubeGeometry(curve, 14, 0.21, 8, false);
  // Taper trunk gently from base to crown
  const pos = trunkGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i);
    const t = Math.max(0, Math.min(1, y / height));
    const center = curve.getPoint(t);
    const scale = 1.28 - t * 0.52;
    pos.setX(i, center.x + (pos.getX(i) - center.x) * scale);
    pos.setZ(i, center.z + (pos.getZ(i) - center.z) * scale);
  }
  trunkGeo.computeVertexNormals();
  const trunk = new THREE.Mesh(trunkGeo, mats.palmBark);
  trunk.name = 'Palm_Trunk';
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  tree.add(trunk);

  // Crown cluster of coconuts + 12 arching feathered pinnate palm fronds
  const crown = new THREE.Group();
  crown.position.set(leanX, height, leanZ);
  for (let c = 0; c < 4; c++) {
    const ca = (c / 4) * Math.PI * 2 + seed;
    const nut = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mats.darkWalnut);
    nut.position.set(Math.cos(ca) * 0.18, -0.14, Math.sin(ca) * 0.18);
    crown.add(nut);
  }

  const frondCount = 12;
  for (let i = 0; i < frondCount; i++) {
    const ang = (i / frondCount) * Math.PI * 2 + seed * 0.7;
    const tier = i % 2 === 0 ? 0.34 : -0.06;
    const frond = new THREE.Group();
    frond.rotation.y = ang;
    frond.rotation.z = tier;

    // Arched central rachis spine + tapered feathery leaflet pairs along the arch
    const frondCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.95, 0.38, 0),
      new THREE.Vector3(1.95, 0.12, 0),
      new THREE.Vector3(2.68, -0.62, 0),
    ]);
    const spine = new THREE.Mesh(new THREE.TubeGeometry(frondCurve, 8, 0.025, 5, false), mats.palmFrond);
    frond.add(spine);

    for (let lf = 1; lf <= 10; lf++) {
      const t = lf / 10.6;
      const pt = frondCurve.getPoint(t);
      const bladeLen = Math.sin(t * Math.PI) * 0.74 + 0.24;
      for (const side of [-1, 1]) {
        const leaflet = new THREE.Mesh(
          new THREE.ConeGeometry(0.115, bladeLen, 4),
          mats.palmFrond,
        );
        leaflet.position.set(pt.x, pt.y - 0.04, side * bladeLen * 0.42);
        leaflet.rotation.set(side * (Math.PI * 0.44), 0, -0.34 - t * 0.42);
        leaflet.scale.set(1.18, 1.0, 0.24);
        frond.add(leaflet);
      }
    }

    crown.add(frond);
  }
  tree.add(crown);
  return tree;
}

/**
 * Custom Vice Beach Street Cruiser Motorcycle parked outside the tattoo parlor curb.
 */
export function buildParkedCruiserBike(mats: TattooShopMaterials): THREE.Group {
  const bike = new THREE.Group();
  bike.name = 'Prop_ParkedCruiserMotorcycle';
  // Subtle kickstand lean
  bike.rotation.z = 0.11;

  // Front & rear fat cruiser tires, chrome dish rims, axle hubs & brake rotors
  for (const [label, wz, rad] of [
    ['RearWheel', -0.78, 0.33],
    ['FrontWheel', 0.84, 0.35],
  ] as const) {
    const tire = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.09, 12, 24), mats.tireRubber);
    tire.position.set(0, rad + 0.02, wz);
    tire.rotation.y = Math.PI / 2;
    tire.castShadow = true;
    tire.name = `Bike_${label}`;
    bike.add(tire);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(rad * 0.72, 0.024, 8, 20), mats.chrome);
    rim.position.set(0, rad + 0.02, wz);
    rim.rotation.y = Math.PI / 2;
    bike.add(rim);

    // Brushed steel brake rotor & central chrome hub
    addCyl(bike, rad * 0.48, rad * 0.48, 0.015, 16, mats.stainlessSteel, 0.055, rad + 0.02, wz, `Bike_${label}_Rotor`, 0, 0, Math.PI / 2);
    addCyl(bike, 0.07, 0.07, 0.18, 12, mats.chrome, 0, rad + 0.02, wz, `Bike_${label}_Hub`, 0, 0, Math.PI / 2);
    // 6 alloy wheel spokes
    for (let s = 0; s < 6; s++) {
      const sa = (s / 6) * Math.PI;
      addBox(bike, 0.018, rad * 1.38, 0.024, mats.chrome, 0, rad + 0.02, wz, `Bike_${label}_Spoke_${s}`, sa, 0, 0);
    }
  }

  // Tubular cradle frame & sculpted V-twin engine (crankcase, finned chrome cylinders, teardrop air cleaner)
  addCyl(bike, 0.024, 0.024, 0.92, 8, mats.matteBlackSteel, 0, 0.34, -0.02, 'Bike_LowerFrameTube', Math.PI / 2, 0, 0);
  addCyl(bike, 0.024, 0.024, 0.78, 8, mats.matteBlackSteel, 0, 0.62, 0.42, 'Bike_DownTube', -0.45, 0, 0);
  addCyl(bike, 0.022, 0.022, 0.62, 8, mats.matteBlackSteel, 0.14, 0.38, -0.48, 'Bike_SwingarmR', Math.PI / 2, 0, 0);
  addCyl(bike, 0.022, 0.022, 0.62, 8, mats.matteBlackSteel, -0.14, 0.38, -0.48, 'Bike_SwingarmL', Math.PI / 2, 0, 0);

  // Rounded aluminum crankcase + primary drive cover
  addCyl(bike, 0.15, 0.15, 0.28, 14, mats.stainlessSteel, 0, 0.44, -0.06, 'Bike_Crankcase', 0, 0, Math.PI / 2);
  addCyl(bike, 0.12, 0.12, 0.06, 14, mats.chrome, -0.16, 0.44, -0.14, 'Bike_PrimaryCover', 0, 0, Math.PI / 2);

  // Twin V-angle chrome cylinders with rocker boxes & teardrop chrome air filter
  for (const [label, cz, tilt] of [
    ['FrontCylinder', 0.08, 0.42],
    ['RearCylinder', -0.18, -0.42],
  ] as const) {
    addCyl(bike, 0.092, 0.088, 0.32, 12, mats.matteBlackSteel, 0, 0.64, cz, `Bike_${label}`, tilt, 0, 0);
    addCyl(bike, 0.106, 0.106, 0.055, 12, mats.chrome, 0, 0.78, cz + tilt * 0.14, `Bike_${label}_Rocker`, tilt, 0, 0);
  }
  addCyl(bike, 0.095, 0.085, 0.08, 14, mats.chrome, 0.18, 0.65, -0.04, 'Bike_AirCleaner', 0, 0, Math.PI / 2);

  // Twin chrome shotgun exhaust pipes sweeping back
  for (const [ey, ez] of [
    [0.32, -0.34],
    [0.44, -0.42],
  ] as const) {
    addCyl(bike, 0.03, 0.03, 1.12, 10, mats.chrome, 0.19, ey, ez, 'Bike_ExhaustPipe', Math.PI / 2, 0, 0);
  }

  // Metallic Vice-Teal Candy Teardrop Fuel Tank + Chrome Console Strip
  const tank = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), mats.bikePaintCandy);
  tank.scale.set(0.88, 0.72, 1.58);
  tank.position.set(0, 0.89, 0.18);
  tank.castShadow = true;
  tank.name = 'Bike_CandyTank';
  bike.add(tank);
  addBox(bike, 0.08, 0.04, 0.46, mats.chrome, 0, 1.04, 0.16, 'Bike_TankChromeDash', -0.18, 0, 0);

  // Curved front & rear candy-teal fenders + glowing ruby taillight + stitched leather saddle
  const rearFender = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 14, Math.PI * 0.55), mats.bikePaintCandy);
  rearFender.position.set(0, 0.36, -0.78);
  rearFender.rotation.set(0, Math.PI / 2, 0.35);
  rearFender.name = 'Bike_RearFender';
  bike.add(rearFender);

  const frontFender = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.075, 8, 14, Math.PI * 0.42), mats.bikePaintCandy);
  frontFender.position.set(0, 0.38, 0.84);
  frontFender.rotation.set(0, Math.PI / 2, 0.55);
  frontFender.name = 'Bike_FrontFender';
  bike.add(frontFender);

  addBox(bike, 0.09, 0.06, 0.04, mats.biohazardRed, 0, 0.7, -1.16, 'Bike_TailLight');
  addCyl(bike, 0.13, 0.14, 0.44, 12, mats.blackLeather, 0, 0.74, -0.34, 'Bike_LeatherSeat', Math.PI / 2 - 0.14, 0, 0);

  // Raked chrome twin forks, triple clamp, wide handlebars with grips & chrome bullet headlight
  for (const fx of [-0.11, 0.11]) {
    addCyl(bike, 0.024, 0.024, 0.88, 8, mats.chrome, fx, 0.74, 0.65, 'Bike_ForkTube', -0.44, 0, 0);
  }
  addBox(bike, 0.28, 0.045, 0.1, mats.chrome, 0, 1.04, 0.5, 'Bike_TripleClamp');
  addCyl(bike, 0.016, 0.016, 0.82, 8, mats.chrome, 0, 1.14, 0.43, 'Bike_Handlebar', 0, 0, Math.PI / 2);
  for (const gx of [-0.36, 0.36]) {
    addCyl(bike, 0.022, 0.022, 0.14, 8, mats.tireRubber, gx, 1.14, 0.43, 'Bike_Grip', 0, 0, Math.PI / 2);
  }
  addCyl(bike, 0.092, 0.072, 0.15, 12, mats.chrome, 0, 0.94, 0.7, 'Bike_HeadlightShell', Math.PI / 2, 0, 0);
  addCyl(bike, 0.078, 0.078, 0.02, 12, mats.warmBulbEmissive, 0, 0.94, 0.77, 'Bike_HeadlightLens', Math.PI / 2, 0, 0);

  // Kickstand grounded to concrete
  addCyl(bike, 0.012, 0.012, 0.42, 6, mats.chrome, -0.18, 0.2, -0.12, 'Bike_Kickstand', 0, 0, 0.45);

  return bike;
}

/**
 * Vintage Cast-Iron Vice Beach Boulevard Streetlamp with Twin Glowing Glass Globes.
 */
export function buildViceStreetlamp(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_ViceBoulevardStreetlamp';

  addCyl(g, 0.16, 0.22, 0.85, 10, mats.matteBlackSteel, 0, 0.425, 0, 'Lamp_Pedestal');
  addCyl(g, 0.075, 0.11, 3.6, 10, mats.matteBlackSteel, 0, 2.65, 0, 'Lamp_FlutedPost');
  addBox(g, 1.15, 0.07, 0.07, mats.matteBlackSteel, 0, 4.35, 0, 'Lamp_CrossArm');
  for (const lx of [-0.52, 0.52]) {
    addCyl(g, 0.06, 0.04, 0.14, 8, mats.matteBlackSteel, lx, 4.44, 0, 'Lamp_GlobeCollar');
    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), mats.warmBulbEmissive);
    globe.position.set(lx, 4.62, 0);
    globe.name = 'Lamp_GlowingGlobe_Emissive';
    g.add(globe);
  }
  return g;
}

/**
 * Sidewalk Wooden A-Frame Chalkboard Menu ("WALK-INS WELCOME · FLASH SPECIALS $80").
 */
export function buildSidewalkChalkboard(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_SidewalkAFrameSign';

  for (const [sign, ry] of [
    [1, 0],
    [-1, Math.PI],
  ] as const) {
    const panel = new THREE.Group();
    panel.position.set(0, 0.52, sign * 0.22);
    panel.rotation.x = -sign * 0.22;
    panel.rotation.y = ry;
    addBox(panel, 0.68, 1.04, 0.036, mats.darkWalnut, 0, 0, 0, 'AFrame_WoodFrame');
    addBox(panel, 0.6, 0.88, 0.012, mats.chalkboard, 0, 0.03, 0.018, 'AFrame_ChalkFace');
    g.add(panel);
  }
  return g;
}

/**
 * Iconic Tattoo Parlor Coin-Op "$100 GET WHAT YOU GET" Capsule Gumball Machine
 * on cast-iron pedestal filled with 20 colorful tattoo flash capsules.
 */
export function buildGetWhatYouGetMachine(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_GetWhatYouGet_CapsuleMachine';
  addContactShadow(g, 0.64, 0.64, mats, 0, 0, 'GWYG_ContactShadow');

  // Heavy sculpted vintage black cast-iron tiered pedestal base & chrome column
  const ironFootPts = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.245, 0.0),
    new THREE.Vector2(0.242, 0.024),
    new THREE.Vector2(0.215, 0.042),
    new THREE.Vector2(0.185, 0.052),
    new THREE.Vector2(0.145, 0.082),
    new THREE.Vector2(0.072, 0.105),
    new THREE.Vector2(0.05, 0.118),
  ];
  const ironFoot = new THREE.Mesh(new THREE.LatheGeometry(ironFootPts, 24), mats.matteBlackSteel);
  ironFoot.castShadow = true;
  ironFoot.receiveShadow = true;
  ironFoot.name = 'GWYG_IronFoot';
  g.add(ironFoot);
  addCyl(g, 0.032, 0.042, 0.72, 14, mats.chrome, 0, 0.45, 0, 'GWYG_PedestalColumn');
  // Sculpted rounded crimson vending hopper housing + chrome globe collar + "$100 GET WHAT YOU GET" brass plaque
  addRoundedBox(g, 0.28, 0.28, 0.28, 0.022, mats.redToolCabinet, 0, 0.94, 0, 'GWYG_VendingBody');
  addCyl(g, 0.145, 0.155, 0.026, 20, mats.chrome, 0, 1.09, 0, 'GWYG_GlobeCollar');
  const plaque = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.135), mats.gwygPlaque);
  plaque.position.set(0, 1.0, 0.142);
  plaque.name = 'GWYG_PricePlaque';
  g.add(plaque);
  addCyl(g, 0.048, 0.048, 0.026, 16, mats.chrome, 0, 0.9, 0.145, 'GWYG_CoinPlate', Math.PI / 2, 0, 0);
  addRoundedBox(g, 0.085, 0.022, 0.032, 0.006, mats.chrome, 0, 0.9, 0.164, 'GWYG_TurnHandle');
  addRoundedBox(g, 0.095, 0.058, 0.022, 0.006, mats.chrome, 0, 0.835, 0.148, 'GWYG_DispenseChute');

  // Clear spherical glass globe packed with colorful tattoo capsules
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), mats.showcaseGlass);
  globe.position.set(0, 1.25, 0);
  globe.name = 'GWYG_GlassGlobe';
  g.add(globe);
  for (let i = 0; i < 18; i++) {
    const a = (i * 2.399) % (Math.PI * 2);
    const r = 0.05 + ((i * 7) % 10) * 0.011;
    const cy = 1.13 + Math.floor(i / 6) * 0.075;
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.036, 8, 6),
      mats.inkBottleMaterials[i % mats.inkBottleMaterials.length],
    );
    cap.position.set(Math.cos(a) * r, cy, Math.sin(a) * r);
    g.add(cap);
  }
  // Crimson metal top lid & brass finial knob
  addCyl(g, 0.14, 0.17, 0.055, 14, mats.redToolCabinet, 0, 1.46, 0, 'GWYG_TopLid');
  addCyl(g, 0.024, 0.024, 0.04, 10, mats.brushedBrass, 0, 1.505, 0, 'GWYG_LockKnob');

  return g;
}

/**
 * Matte-Black Glass-Door Client Beverage Cooler stocked with glowing neon-lit cold drinks.
 */
export function buildBeverageCooler(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_ClientBeverageCooler';
  addContactShadow(g, 0.86, 0.8, mats, 0, 0, 'Cooler_ContactShadow');

  // Hollow matte-black cabinet shell (back, top, bottom, sides) so interior cans are 100% visible!
  addBox(g, 0.62, 1.02, 0.05, mats.matteBlackSteel, 0, 0.51, -0.255, 'Cooler_Back');
  addBox(g, 0.62, 0.06, 0.56, mats.matteBlackSteel, 0, 0.99, 0, 'Cooler_Top');
  addBox(g, 0.62, 0.08, 0.56, mats.matteBlackSteel, 0, 0.04, 0, 'Cooler_Bottom');
  addBox(g, 0.05, 1.02, 0.56, mats.matteBlackSteel, -0.285, 0.51, 0, 'Cooler_SideL');
  addBox(g, 0.05, 1.02, 0.56, mats.matteBlackSteel, 0.285, 0.51, 0, 'Cooler_SideR');
  addBox(g, 0.52, 0.86, 0.015, mats.sterileFloor, 0, 0.52, -0.22, 'Cooler_LinerBack');
  // Internal crisp cool-white refrigeration LED bar (natural, zero cyan wash!)
  addBox(g, 0.48, 0.018, 0.028, mats.taskLampEmissive, 0, 0.94, 0.16, 'Cooler_TopLed');
  // 3 chrome wire shelves stocked with cold craft soda/energy cans (metallic aluminum tops!) & glass bottles
  for (let row = 0; row < 3; row++) {
    const sy = 0.22 + row * 0.24;
    addBox(g, 0.5, 0.014, 0.4, mats.chrome, 0, sy, 0.02, `Cooler_Shelf_${row}`);
    for (let col = 0; col < 5; col++) {
      const cx = -0.18 + col * 0.09;
      const mat = mats.inkBottleMaterials[(row * 2 + col + 1) % mats.inkBottleMaterials.length];
      if (row === 2) {
        addCyl(g, 0.024, 0.028, 0.125, 10, mat, cx, sy + 0.07, 0.08, `Cooler_Bottle_${col}`);
        addCyl(g, 0.011, 0.018, 0.055, 8, mat, cx, sy + 0.155, 0.08, `Cooler_BottleNeck_${col}`);
        addCyl(g, 0.012, 0.012, 0.014, 8, mats.brushedBrass, cx, sy + 0.186, 0.08, `Cooler_BottleCap_${col}`);
      } else {
        addCyl(g, 0.028, 0.028, 0.128, 12, mats.sodaCanMat, cx, sy + 0.072, 0.08, `Cooler_Can_${row}_${col}`, 0, (col - 2) * 0.32 + row * 0.4, 0);
        addCyl(g, 0.0255, 0.028, 0.012, 12, mats.chrome, cx, sy + 0.14, 0.08, `Cooler_CanRim_${row}_${col}`);
      }
    }
  }
  // Brushed stainless steel perimeter door frame + crystal-clear glass door + chrome pull handle
  addBox(g, 0.58, 0.032, 0.024, mats.stainlessSteel, 0, 0.955, 0.278, 'Cooler_DoorFrameT');
  addBox(g, 0.58, 0.032, 0.024, mats.stainlessSteel, 0, 0.085, 0.278, 'Cooler_DoorFrameB');
  addBox(g, 0.032, 0.88, 0.024, mats.stainlessSteel, -0.274, 0.52, 0.278, 'Cooler_DoorFrameL');
  addBox(g, 0.032, 0.88, 0.024, mats.stainlessSteel, 0.274, 0.52, 0.278, 'Cooler_DoorFrameR');
  addBox(g, 0.52, 0.84, 0.014, mats.showcaseGlass, 0, 0.52, 0.278, 'Cooler_GlassDoor');
  addCyl(g, 0.01, 0.01, 0.34, 8, mats.chrome, 0.22, 0.56, 0.308, 'Cooler_Handle');

  return g;
}

/**
 * Center-Aisle Slatted Walnut & Illuminated Crystal-Clear Merch / Aftercare Display Island
 * showcasing graphic printed studio streetwear tees, sculpted gilded skull, snapback cap, and gold balm tins.
 */
export function buildParlorMerchIsland(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_ParlorMerchDisplayIsland';
  addContactShadow(g, 1.92, 1.24, mats, 0, 0, 'Merch_ContactShadow');

  // Slatted dark-walnut pedestal base with recessed brass toe-kick & cyan neon cove strip
  addBox(g, 1.38, 0.08, 0.72, mats.brushedBrass, 0, 0.04, 0, 'Merch_BrassToeKick');
  addBox(g, 1.46, 0.76, 0.78, mats.walnutSlat, 0, 0.46, 0, 'Merch_WalnutBase');
  addRoundedBox(g, 1.5, 0.042, 0.82, 0.008, mats.darkQuartz, 0, 0.86, 0, 'Merch_CounterDeck');
  addBox(g, 1.48, 0.018, 0.018, mats.neonSecondary, 0, 0.82, 0.405, 'Merch_FrontGlowStrip');
  addBox(g, 1.48, 0.018, 0.018, mats.neonSecondary, 0, 0.82, -0.405, 'Merch_BackGlowStrip');

  // Velvet merch deck + open perimeter brass-framed crystal-clear glass showcase hood
  addBox(g, 1.4, 0.02, 0.72, mats.velvetBlack, 0, 0.89, 0, 'Merch_VelvetDeck');
  for (const vx of [-0.71, 0.71]) {
    for (const vz of [-0.37, 0.37]) {
      addBox(g, 0.022, 0.38, 0.022, mats.brushedBrass, vx, 1.07, vz, 'Merch_CornerPost');
    }
  }
  // Open 4-rail perimeter brass top frame (so glass lid is genuinely clear from above!)
  addBox(g, 1.44, 0.02, 0.022, mats.brushedBrass, 0, 1.26, 0.37, 'Merch_TopBrassRailFront');
  addBox(g, 1.44, 0.02, 0.022, mats.brushedBrass, 0, 1.26, -0.37, 'Merch_TopBrassRailBack');
  addBox(g, 0.022, 0.02, 0.76, mats.brushedBrass, -0.71, 1.26, 0, 'Merch_TopBrassRailLeft');
  addBox(g, 0.022, 0.02, 0.76, mats.brushedBrass, 0.71, 1.26, 0, 'Merch_TopBrassRailRight');
  addBox(g, 1.38, 0.01, 0.7, mats.showcaseGlass, 0, 1.26, 0, 'Merch_TopGlass');
  addBox(g, 1.4, 0.36, 0.01, mats.showcaseGlass, 0, 1.07, 0.37, 'Merch_FrontGlass');
  addBox(g, 1.4, 0.36, 0.01, mats.showcaseGlass, 0, 1.07, -0.37, 'Merch_BackGlass');
  addBox(g, 0.01, 0.36, 0.72, mats.showcaseGlass, -0.71, 1.07, 0, 'Merch_LeftGlass');
  addBox(g, 0.01, 0.36, 0.72, mats.showcaseGlass, 0.71, 1.07, 0, 'Merch_RightGlass');
  addBox(g, 1.32, 0.014, 0.018, mats.taskLampEmissive, 0, 1.24, 0, 'Merch_InteriorLedBar');

  // Folded studio streetwear graphic tees with crisp printed flash artwork on top shirts!
  const teeMats = [mats.matteBlackSteel, mats.oxbloodLeather, mats.pillowTeal];
  for (let s = 0; s < 2; s++) {
    const sx = -0.48 + s * 0.36;
    for (let layer = 0; layer < 3; layer++) {
      const ty = 0.92 + layer * 0.036;
      const rot = (layer - 1) * 0.06;
      addBox(g, 0.27, 0.034, 0.35, teeMats[(s + layer) % teeMats.length], sx, ty, 0.04, `Merch_FoldedTee_${s}_${layer}`, 0, rot, 0);
      if (layer === 2) {
        // Screen-printed tattoo chest graphic on top shirt
        const print = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.22), mats.flashMaterials[1 + s * 2]);
        print.rotation.set(-Math.PI / 2, 0, rot);
        print.position.set(sx, ty + 0.019, 0.04);
        g.add(print);
      }
    }
  }

  // Center Hero Sculpted Gilded Studio Skull Sculpture on black velvet & brass plinth
  addBox(g, 0.22, 0.06, 0.22, mats.velvetBlack, 0.14, 0.93, -0.02, 'Merch_SkullPlinth');
  addBox(g, 0.23, 0.012, 0.23, mats.brushedBrass, 0.14, 0.962, -0.02, 'Merch_SkullPlinthTrim');
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), mats.brushedBrass);
  cranium.scale.set(0.92, 1.05, 1.12);
  cranium.position.set(0.14, 1.08, -0.03);
  g.add(cranium);
  addBox(g, 0.1, 0.072, 0.085, mats.brushedBrass, 0.14, 1.01, 0.02, 'Merch_SkullJaw');
  for (const ex of [0.105, 0.175]) {
    addCyl(g, 0.022, 0.02, 0.02, 8, mats.matteBlackSteel, ex, 1.07, 0.06, 'Merch_SkullSocket', Math.PI / 2, 0, 0);
  }

  // Brass-tin tattoo aftercare balms, amber glass dropper oil bottles & studio snapback cap on chrome riser
  for (let b = 0; b < 4; b++) {
    const bx = 0.42 + (b % 2) * 0.14;
    const bz = -0.16 + Math.floor(b / 2) * 0.15;
    addCyl(g, 0.044, 0.044, 0.046, 12, mats.brushedBrass, bx, 0.924, bz, `Merch_AftercareTin_${b}`);
    addCyl(g, 0.041, 0.041, 0.012, 12, mats.matteBlackSteel, bx, 0.952, bz, `Merch_AftercareLid_${b}`);
  }
  // Amber glass tattoo aftercare serum dropper bottles + brass-framed mini flash print card
  for (const ax of [0.34, 0.41]) {
    addCyl(g, 0.021, 0.022, 0.082, 12, mats.amberGlass, ax, 0.942, 0.18, `Merch_SerumBottle_${ax}`);
    addCyl(g, 0.01, 0.012, 0.028, 10, mats.matteBlackSteel, ax, 0.996, 0.18, `Merch_SerumDropper_${ax}`);
  }
  addBox(g, 0.14, 0.17, 0.01, mats.brushedBrass, 0.14, 0.995, 0.21, 'Merch_MiniPrintEasel', -0.28, -0.18, 0);
  addBox(g, 0.12, 0.15, 0.006, mats.flashMaterials[10], 0.14, 0.996, 0.216, 'Merch_MiniPrintArt', -0.28, -0.18, 0);
  // 4 micro brass LED puck corner spotlights inside top hood
  for (const px of [-0.62, 0.62]) {
    for (const pz of [-0.28, 0.28]) {
      addCyl(g, 0.022, 0.022, 0.018, 8, mats.brushedBrass, px, 1.242, pz, 'Merch_CornerPuck');
      addCyl(g, 0.014, 0.014, 0.008, 8, mats.taskLampEmissive, px, 1.231, pz, 'Merch_CornerPuckLed');
    }
  }
  addCyl(g, 0.01, 0.01, 0.18, 8, mats.chrome, 0.55, 0.98, 0.14, 'Merch_CapStand');
  const capDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.105, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
    mats.pillowTeal,
  );
  capDome.position.set(0.55, 1.07, 0.14);
  g.add(capDome);
  addBox(g, 0.17, 0.012, 0.1, mats.matteBlackSteel, 0.55, 1.075, 0.225, 'Merch_CapBrim');

  return g;
}

/**
 * Mid-Century Dark-Walnut Vinyl Turntable Console with glowing amber VU-meter Hi-Fi amplifier,
 * clear acrylic turntable lid, copper-cone studio monitors, and stacked vinyl record collection.
 */
export function buildVinylTurntableConsole(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Prop_LoungeVinylConsole';
  addContactShadow(g, 1.72, 0.72, mats, 0, 0, 'Vinyl_ContactShadow');

  // Tapered mid-century brass legs
  for (const lx of [-0.62, 0.62]) {
    for (const lz of [-0.18, 0.18]) {
      addCyl(g, 0.018, 0.01, 0.28, 8, mats.brushedBrass, lx, 0.14, lz, 'Vinyl_Leg');
    }
  }
  // Open walnut record credenza cabinet with fluted walnut right sliding door
  addBox(g, 1.42, 0.035, 0.46, mats.darkWalnut, 0, 0.29, 0, 'Vinyl_Bottom');
  addRoundedBox(g, 1.42, 0.038, 0.46, 0.008, mats.darkWalnut, 0, 0.72, 0, 'Vinyl_Top');
  addBox(g, 1.42, 0.44, 0.03, mats.darkWalnut, 0, 0.505, -0.215, 'Vinyl_Back');
  for (const dx of [-0.695, -0.22, 0.22, 0.695]) {
    addBox(g, 0.03, 0.44, 0.44, mats.darkWalnut, dx, 0.505, 0, `Vinyl_Divider_${dx}`);
  }
  // Fluted walnut cabinet door on right bay + brass finger pull
  addBox(g, 0.44, 0.39, 0.025, mats.walnutSlat, 0.46, 0.505, 0.205, 'Vinyl_RightFlutedDoor');
  addBox(g, 0.02, 0.12, 0.025, mats.brushedBrass, 0.3, 0.505, 0.225, 'Vinyl_DoorBrassPull');

  // Vintage Brushed-Aluminum Hi-Fi Stereo Receiver Amplifier in center bay with dual analog amber VU meters & cyan FM dial
  addBox(g, 0.4, 0.14, 0.34, mats.matteBlackSteel, 0.0, 0.38, -0.02, 'HiFi_AmpChassis');
  addBox(g, 0.39, 0.125, 0.016, mats.stainlessSteel, 0.0, 0.38, 0.155, 'HiFi_AmpFaceplate');
  const hifiFace = new THREE.Mesh(new THREE.PlaneGeometry(0.385, 0.12), mats.hifiFaceplateMat);
  hifiFace.position.set(0.0, 0.38, 0.165);
  hifiFace.name = 'HiFi_AmpDialFace';
  g.add(hifiFace);
  for (let k = 0; k < 3; k++) {
    addCyl(g, 0.016, 0.016, 0.024, 12, mats.chrome, 0.075 + k * 0.044, 0.362, 0.174, `HiFi_Knob_${k}`, Math.PI / 2, 0, 0);
  }

  // Stacked curated vintage vinyl LP cardboard sleeves in left cubby
  for (let i = 0; i < 8; i++) {
    const ox = (i - 3.5) * 0.048;
    const mat = mats.vinylSleeveMaterials[i % mats.vinylSleeveMaterials.length];
    addBox(g, 0.015, 0.335, 0.335, mat, -0.46 + ox, 0.48, 0.02, `Vinyl_LP_${i}`, 0, 0, ((i % 3) - 1) * 0.055);
  }

  // Matte-black direct-drive turntable + spinning vinyl platter + S-tonearm + propped-open hinged acrylic dust cover!
  addBox(g, 0.46, 0.06, 0.36, mats.matteBlackSteel, 0, 0.768, 0, 'Turntable_Plinth');
  addCyl(g, 0.155, 0.155, 0.012, 20, mats.chrome, -0.04, 0.802, 0, 'Turntable_StrobePlatter');
  addCyl(g, 0.148, 0.148, 0.014, 20, mats.tireRubber, -0.04, 0.808, 0, 'Turntable_VinylLP');
  addCyl(g, 0.048, 0.048, 0.016, 12, mats.biohazardRed, -0.04, 0.811, 0, 'Turntable_RecordLabel');
  addCyl(g, 0.022, 0.022, 0.032, 10, mats.chrome, 0.16, 0.814, -0.1, 'Turntable_TonearmGimbal');
  addBox(g, 0.01, 0.01, 0.22, mats.brushedBrass, 0.135, 0.828, -0.01, 'Turntable_Tonearm', 0, 0.24, 0);
  addBox(g, 0.022, 0.014, 0.036, mats.matteBlackSteel, 0.105, 0.824, 0.09, 'Turntable_Headshell', 0, 0.34, 0);
  // Propped-open hinged acrylic dust cover with rear chrome hinges
  const dustPivot = new THREE.Group();
  dustPivot.position.set(0, 0.798, -0.175);
  dustPivot.rotation.x = -0.62;
  addBox(dustPivot, 0.45, 0.012, 0.35, mats.showcaseGlass, 0, 0.04, 0.175, 'Turntable_AcrylicCoverTop');
  addBox(dustPivot, 0.45, 0.045, 0.01, mats.showcaseGlass, 0, 0.02, 0.345, 'Turntable_AcrylicCoverFront');
  g.add(dustPivot);
  for (const hx of [-0.15, 0.15]) {
    addBox(g, 0.032, 0.022, 0.018, mats.chrome, hx, 0.802, -0.18, `Turntable_Hinge_${hx}`);
  }

  // Twin toed-in walnut audiophile monitors with black acoustic baffles, gleaming copper woofers & horn tweeters
  for (const sx of [-0.52, 0.52]) {
    const spk = new THREE.Group();
    spk.name = `Speaker_Monitor_${sx > 0 ? 'R' : 'L'}`;
    spk.position.set(sx, 0.738, -0.02);
    spk.rotation.y = sx > 0 ? -0.34 : 0.34;
    addBox(spk, 0.22, 0.02, 0.22, mats.brushedBrass, 0, 0.01, 0, 'Speaker_IsoPad');
    addRoundedBox(spk, 0.24, 0.36, 0.24, 0.012, mats.darkWalnut, 0, 0.2, 0, 'Speaker_Cab');
    addBox(spk, 0.215, 0.335, 0.012, mats.matteBlackSteel, 0, 0.2, 0.118, 'Speaker_AcousticBaffle');
    addCyl(spk, 0.082, 0.082, 0.014, 16, mats.brushedBrass, 0, 0.135, 0.124, 'Speaker_TrimRing', Math.PI / 2, 0, 0);
    addCyl(spk, 0.07, 0.052, 0.022, 16, mats.copperMetallic, 0, 0.135, 0.128, 'Speaker_Woofer', Math.PI / 2, 0, 0);
    addCyl(spk, 0.022, 0.022, 0.024, 12, mats.matteBlackSteel, 0, 0.135, 0.133, 'Speaker_DustCap', Math.PI / 2, 0, 0);
    addCyl(spk, 0.038, 0.038, 0.018, 12, mats.brushedBrass, 0, 0.285, 0.126, 'Speaker_Tweeter', Math.PI / 2, 0, 0);
    addCyl(spk, 0.018, 0.018, 0.02, 10, mats.matteBlackSteel, 0, 0.285, 0.13, 'Speaker_TweeterDome', Math.PI / 2, 0, 0);
    g.add(spk);
  }

  return g;
}

/**
 * Wall-Mounted Custom Coral-Sunburst Electric Guitar & Trailing Hanging Pothos Plant Decor.
 */
export function buildWallElectricGuitar(mats: TattooShopMaterials): THREE.Group {
  const g = new THREE.Group();
  g.name = 'Decor_WallElectricGuitar';
  // Contoured solid body (stacked double-cutaway spheres/cylinders + cream pickguard + chrome bridge)
  const lowerBody = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.045, 16), mats.carPaintCoral);
  lowerBody.rotation.x = Math.PI / 2;
  lowerBody.position.set(0, -0.24, 0.04);
  g.add(lowerBody);
  const upperBody = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.045, 16), mats.carPaintCoral);
  upperBody.rotation.x = Math.PI / 2;
  upperBody.position.set(0, -0.06, 0.04);
  g.add(upperBody);
  addBox(g, 0.16, 0.22, 0.015, mats.stuccoCream, 0.02, -0.15, 0.065, 'Guitar_Pickguard');
  addBox(g, 0.09, 0.035, 0.022, mats.chrome, 0, -0.26, 0.07, 'Guitar_Bridge');
  addBox(g, 0.085, 0.04, 0.02, mats.matteBlackSteel, 0, -0.14, 0.072, 'Guitar_Pickup');
  // Maple fretboard neck + headstock + tuning pegs
  addBox(g, 0.056, 0.64, 0.026, mats.darkWalnut, 0, 0.32, 0.045, 'Guitar_Neck');
  addBox(g, 0.088, 0.18, 0.024, mats.carPaintCoral, 0.012, 0.72, 0.045, 'Guitar_Headstock', 0, 0, -0.08);
  addBox(g, 0.09, 0.06, 0.06, mats.brushedBrass, 0, 0.62, 0.02, 'Guitar_WallHanger');
  return g;
}

/**
 * GTA 6 Vice Beach Retro 1980s Coral-Rose Convertible Sports Coupe parked along the wet boulevard!
 */
export function buildViceRetroCoupe(mats: TattooShopMaterials): THREE.Group {
  const car = new THREE.Group();
  car.name = 'Prop_ViceBeachRetroConvertible';

  // Sculpted lower wedge chassis + rear deck + sculpted hood
  addBox(car, 1.88, 0.42, 4.35, mats.carPaintCoral, 0, 0.54, 0, 'Car_LowerBody');
  addBox(car, 1.82, 0.22, 1.55, mats.carPaintCoral, 0, 0.82, 1.32, 'Car_FrontHood', 0.04, 0, 0);
  addBox(car, 1.84, 0.24, 1.25, mats.carPaintCoral, 0, 0.84, -1.48, 'Car_RearDeck');
  // Black side rub-strips & chrome front/rear bumpers
  for (const sx of [-0.95, 0.95]) {
    addBox(car, 0.03, 0.07, 3.8, mats.matteBlackSteel, sx, 0.54, 0, `Car_SideTrim_${sx}`);
  }
  addBox(car, 1.94, 0.13, 0.18, mats.chrome, 0, 0.38, 2.22, 'Car_FrontBumper');
  addBox(car, 1.94, 0.13, 0.18, mats.chrome, 0, 0.38, -2.22, 'Car_RearBumper');
  addBox(car, 1.15, 0.16, 0.06, mats.matteBlackSteel, 0, 0.56, 2.18, 'Car_FrontGrille');

  // Quad glowing headlights & wide 80s neon-red rear taillight bar
  for (const hx of [-0.72, -0.52, 0.52, 0.72]) {
    addBox(car, 0.15, 0.1, 0.04, mats.warmBulbEmissive, hx, 0.62, 2.19, `Car_Headlight_${hx}`);
  }
  addBox(car, 1.72, 0.14, 0.04, mats.biohazardRed, 0, 0.64, -2.19, 'Car_RearTailBar');

  // Open convertible cabin: dark dashboard, steering wheel, twin cream leather bucket seats, raked windshield
  addBox(car, 1.56, 0.32, 1.52, mats.matteBlackSteel, 0, 0.66, -0.15, 'Car_CabinTub');
  addBox(car, 1.54, 0.18, 0.42, mats.blackLeather, 0, 0.82, 0.48, 'Car_Dashboard');
  for (const sx of [-0.38, 0.38]) {
    addBox(car, 0.48, 0.54, 0.14, mats.stuccoCream, sx, 0.95, -0.48, `Car_SeatBack_${sx}`, -0.22, 0, 0);
    addBox(car, 0.48, 0.14, 0.48, mats.stuccoCream, sx, 0.68, -0.22, `Car_SeatBase_${sx}`);
  }
  // Raked chrome-framed convertible windshield
  addBox(car, 1.66, 0.54, 0.04, mats.storefrontGlass, 0, 1.06, 0.54, 'Car_Windshield', -0.68, 0, 0);
  addBox(car, 1.72, 0.05, 0.06, mats.chrome, 0, 1.26, 0.36, 'Car_WindshieldHeader');
  for (const px of [-0.84, 0.84]) {
    addBox(car, 0.055, 0.58, 0.055, mats.chrome, px, 1.06, 0.54, `Car_APillar_${px}`, -0.68, 0, 0);
  }

  // Four deep-dish retro alloy wheels & wide rubber tires
  for (const [wx, wz] of [
    [-0.92, 1.38],
    [0.92, 1.38],
    [-0.92, -1.36],
    [0.92, -1.36],
  ] as const) {
    addCyl(car, 0.32, 0.32, 0.24, 16, mats.tireRubber, wx, 0.32, wz, `Car_Tire_${wx}_${wz}`, 0, 0, Math.PI / 2);
    addCyl(car, 0.2, 0.2, 0.255, 14, mats.chrome, wx, 0.32, wz, `Car_Rim_${wx}_${wz}`, 0, 0, Math.PI / 2);
  }

  return car;
}
