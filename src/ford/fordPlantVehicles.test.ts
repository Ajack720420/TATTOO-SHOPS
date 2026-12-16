import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {
  buildLoftedSurfaceGeometry,
  evaluateF150BodyHalfWidth,
  FORD_F150_SPECS,
  FORD_VEHICLE_INSPECT_CAMERA,
} from './fordPlantVehicles';
import { FORD_DIMS } from './fordPlantSpecs';

test('FORD_F150_SPECS enforces genuine greenhouse tumblehome and wheel-arch clearance', () => {
  assert.ok(
    FORD_F150_SPECS.roofHalfWidth < FORD_F150_SPECS.shoulderHalfWidth,
    'Roof cant rail must taper inward from door beltline shoulder for realistic automotive tumblehome',
  );
  assert.ok(
    FORD_F150_SPECS.wheelArchRadius > FORD_F150_SPECS.wheelRadius + 0.04,
    'Wheel-arch cutout radius must clear all-terrain tire outer radius',
  );
  assert.equal(
    Number((FORD_F150_SPECS.rearAxleZ - FORD_F150_SPECS.frontAxleZ).toFixed(2)),
    FORD_F150_SPECS.wheelbase,
  );
});

test('evaluateF150BodyHalfWidth models barrel-sided door curvature and nose taper', () => {
  const midDoor = evaluateF150BodyHalfWidth(0.96, -0.4);
  const lowerRocker = evaluateF150BodyHalfWidth(0.5, -0.4);
  const frontNose = evaluateF150BodyHalfWidth(0.96, -2.52);

  assert.ok(midDoor > lowerRocker, 'Mid-door beltline should bow outward relative to tucked lower rocker');
  assert.ok(midDoor > frontNose, 'Front grille fascia should taper smoothly relative to mid-body flank');
});

test('buildLoftedSurfaceGeometry generates valid indexed geometry with outward unit normals', () => {
  const sections: Array<Array<[number, number, number]>> = [
    [
      [-1, 1.0, -2],
      [0, 1.08, -2],
      [1, 1.0, -2],
    ],
    [
      [-1, 1.15, 0],
      [0, 1.24, 0],
      [1, 1.15, 0],
    ],
  ];
  const geo = buildLoftedSurfaceGeometry(sections);
  const pos = geo.getAttribute('position');
  const norm = geo.getAttribute('normal');
  const idx = geo.getIndex();

  assert.equal(pos.count, 6);
  assert.ok(idx && idx.count === 12);

  const n = new THREE.Vector3();
  for (let i = 0; i < norm.count; i++) {
    n.fromBufferAttribute(norm, i);
    assert.ok(Math.abs(n.length() - 1) < 0.02, 'Generated surface normal must be unit length');
    assert.ok(n.y > 0.7, 'Top-facing lofted surface normals must point upward (+Y)');
  }
  geo.dispose();
});

test('FORD_VEHICLE_INSPECT_CAMERA aims at Line 1 Pre-Audit F-150 inside facility hall', () => {
  const [px, py, pz] = FORD_VEHICLE_INSPECT_CAMERA.position;
  const [tx, ty, tz] = FORD_VEHICLE_INSPECT_CAMERA.target;

  assert.ok(Math.abs(px) < FORD_DIMS.width * 0.5);
  assert.ok(py > 1.2 && py < 3.5);
  assert.ok(Math.abs(pz) < FORD_DIMS.depth * 0.5);
  assert.equal(tx, FORD_DIMS.line1X);
  assert.ok(ty > 0.5 && ty < 1.8);
  assert.ok(Math.abs(tz - -22.0) < 0.6);
});
