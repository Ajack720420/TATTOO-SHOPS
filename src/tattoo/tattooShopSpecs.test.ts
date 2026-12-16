import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildTattooShopLightAnchors,
  createDefaultTattooOptions,
  getTattooCameraPresetById,
  TATTOO_CAMERA_PRESETS,
  TATTOO_DIMS,
  TATTOO_NEON_THEMES,
  TATTOO_SKY_PRESETS,
  TATTOO_STATION_INSPECT_CAMERA,
} from './tattooShopSpecs';

test('TATTOO_DIMS defines realistic 1:1 meter architectural footprint', () => {
  assert.equal(TATTOO_DIMS.width, 14.0);
  assert.equal(TATTOO_DIMS.depth, 16.0);
  assert.equal(TATTOO_DIMS.halfW * 2, TATTOO_DIMS.width);
  assert.equal(TATTOO_DIMS.halfD * 2, TATTOO_DIMS.depth);
  assert.ok(TATTOO_DIMS.parapetCrestY > TATTOO_DIMS.ceilingY);
  assert.equal(TATTOO_DIMS.stationCount, 4);
});

test('all 7 camera presets and station macro camera have valid non-degenerate view vectors', () => {
  assert.equal(TATTOO_CAMERA_PRESETS.length, 7);
  const allPresets = [...TATTOO_CAMERA_PRESETS, TATTOO_STATION_INSPECT_CAMERA];
  for (const cam of allPresets) {
    assert.ok(cam.fov >= 32 && cam.fov <= 65, `FOV out of range for ${cam.id}`);
    const dx = cam.position[0] - cam.target[0];
    const dy = cam.position[1] - cam.target[1];
    const dz = cam.position[2] - cam.target[2];
    const dist = Math.hypot(dx, dy, dz);
    assert.ok(dist > 1.2, `Camera ${cam.id} too close to target (${dist})`);
  }
  assert.equal(getTattooCameraPresetById('tattoo_bay').id, 'tattoo_bay');
});

test('default options select Vice Sunset and Vice Pink & Cyan neon theme', () => {
  const opts = createDefaultTattooOptions();
  assert.equal(opts.sectionMode, 'full');
  assert.equal(opts.lightingPreset, 'vice_sunset');
  assert.equal(opts.neonTheme, 'vice_coral_cyan');
  assert.equal(opts.roofCutaway, false);
  assert.equal(opts.frontWallCutaway, false);
  assert.ok(TATTOO_SKY_PRESETS[opts.lightingPreset].sunGlow > 1.0);
  assert.ok(TATTOO_NEON_THEMES[opts.neonTheme].primaryCss.startsWith('#'));
});

test('buildTattooShopLightAnchors generates complete baked lighting rig matching theme', () => {
  const anchors = buildTattooShopLightAnchors({
    neonTheme: 'vice_coral_cyan',
    neonIntensity: 1.2,
  });
  assert.ok(anchors.length >= 14);
  const blade = anchors.find((a) => a.id === 'ext_blade_neon');
  assert.ok(blade);
  assert.equal(blade.colorHex, TATTOO_NEON_THEMES.vice_coral_cyan.primaryCss);

  const crimsonAnchors = buildTattooShopLightAnchors({
    neonTheme: 'crimson_gold',
    neonIntensity: 1.0,
  });
  const crimsonBlade = crimsonAnchors.find((a) => a.id === 'ext_blade_neon');
  assert.equal(crimsonBlade?.colorHex, TATTOO_NEON_THEMES.crimson_gold.primaryCss);
});
