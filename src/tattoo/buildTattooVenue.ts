import * as THREE from 'three';
import {
  buildTattooShopLightAnchors,
  TATTOO_DIMS,
  TattooGroupMetric,
  TattooVenueMetrics,
  TattooVisibilityOptions,
} from './tattooShopSpecs';
import { TattooShopMaterials } from './tattooShopMaterials';
import { buildTattooExterior } from './buildTattooExterior';
import { buildTattooInterior } from './buildTattooInterior';

export interface BuiltTattooShop {
  root: THREE.Group;
  applyVisibilityAndLook: (options: TattooVisibilityOptions, mats: TattooShopMaterials) => void;
  computeMetrics: (options: TattooVisibilityOptions) => TattooVenueMetrics;
  dispose: () => void;
}

function countGroupStats(obj: THREE.Object3D): { triangles: number; vertices: number; meshes: number } {
  let triangles = 0;
  let vertices = 0;
  let meshes = 0;

  obj.traverse((child) => {
    if (!child.visible) return;
    if ((child as THREE.Mesh).isMesh) {
      const m = child as THREE.Mesh;
      const geo = m.geometry;
      if (!geo) return;
      const pos = geo.getAttribute('position');
      if (!pos) return;
      const mult = (m as THREE.InstancedMesh).isInstancedMesh
        ? (m as THREE.InstancedMesh).count
        : 1;
      const tri = geo.index ? geo.index.count / 3 : pos.count / 3;
      triangles += Math.round(tri) * mult;
      vertices += pos.count * mult;
      meshes += 1;
    }
  });

  return { triangles, vertices, meshes };
}

export function buildTattooShopVenue(
  mats: TattooShopMaterials,
  initialOptions: TattooVisibilityOptions,
): BuiltTattooShop {
  const root = new THREE.Group();
  root.name = 'ViceInk_TattooShop_Root';

  const ext = buildTattooExterior(mats);
  const int = buildTattooInterior(mats);

  root.add(ext.shellGroup);
  root.add(ext.frontFacadeGroup);
  root.add(ext.roofGroup);
  root.add(ext.neonExteriorGroup);
  root.add(ext.streetContextGroup);
  root.add(int.interiorRoot);

  // Cache original materials so Clay Bake GI mode toggles cleanly and restores exact PBR materials
  const claySaved = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
  root.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const m = obj as THREE.Mesh;
      claySaved.set(m, m.material);
      m.userData._origMat = m.material;
    }
  });

  let clayActive = false;

  const setClayMode = (enabled: boolean) => {
    if (clayActive === enabled) return;
    clayActive = enabled;
    for (const [mesh, orig] of claySaved.entries()) {
      if (enabled) {
        // Keep transparent glass & emissives clean in clay bake preview
        const firstMat = Array.isArray(orig) ? orig[0] : orig;
        if (
          firstMat &&
          (firstMat.transparent || firstMat.name.includes('Emissive') || firstMat.name.includes('Neon'))
        ) {
          mesh.material = orig;
        } else {
          mesh.material = mats.clayMaterial;
        }
      } else {
        mesh.material = orig;
      }
    }
  };

  const applyVisibilityAndLook = (
    options: TattooVisibilityOptions,
    materials: TattooShopMaterials,
  ) => {
    const isExtOnly = options.sectionMode === 'exterior';
    const isIntOnly = options.sectionMode === 'interior';

    // Exterior shell & cutaway rules
    ext.shellGroup.visible = !isIntOnly;
    ext.frontFacadeGroup.visible = !isIntOnly && !options.frontWallCutaway;
    ext.roofGroup.visible = !isIntOnly && !options.roofCutaway;
    ext.neonExteriorGroup.visible =
      !isIntOnly && !options.frontWallCutaway && options.showNeonSignage;
    ext.streetContextGroup.visible = !isIntOnly && options.showExteriorStreet;

    // Interior groups
    int.interiorRoot.visible = !isExtOnly;
    int.ceilingDeckGroup.visible = !isExtOnly && !options.roofCutaway;
    int.stationsAndGearGroup.visible = !isExtOnly && options.showStationsAndGear;
    int.flashAndDecorGroup.visible = !isExtOnly && options.showFlashAndDecor;
    int.neonInteriorGroup.visible = !isExtOnly && options.showNeonSignage;

    materials.setNeonTheme(options.neonTheme, options.neonIntensity);
    setClayMode(options.lightingPreset === 'bake_clay');
  };

  const computeMetrics = (options: TattooVisibilityOptions): TattooVenueMetrics => {
    const groups: TattooGroupMetric[] = [];
    const tracked: THREE.Group[] = [
      ext.shellGroup,
      ext.frontFacadeGroup,
      ext.roofGroup,
      ext.neonExteriorGroup,
      ext.streetContextGroup,
      int.ceilingDeckGroup,
      int.stationsAndGearGroup,
      int.flashAndDecorGroup,
      int.neonInteriorGroup,
    ];

    let totalTris = 0;
    let totalVerts = 0;
    let totalMeshes = 0;

    // Also include interior floor & walls group
    const archChild = int.interiorRoot.children.find((c) => c.name === 'Static_Interior_FloorAndWalls');
    const allTracked = archChild ? [archChild, ...tracked] : tracked;

    for (const grp of allTracked) {
      if (!grp.visible) continue;
      // Avoid counting interior children when interiorRoot itself is hidden
      if (grp.parent === int.interiorRoot && !int.interiorRoot.visible) continue;
      const st = countGroupStats(grp);
      groups.push({
        name: grp.name,
        triangles: st.triangles,
        meshes: st.meshes,
      });
      totalTris += st.triangles;
      totalVerts += st.vertices;
      totalMeshes += st.meshes;
    }

    const anchors = buildTattooShopLightAnchors(options);

    return {
      triangleCount: totalTris,
      vertexCount: totalVerts,
      meshCount: totalMeshes,
      staticGroupCount: groups.length,
      bakedLightCount: anchors.length,
      dimensionsMeters: [TATTOO_DIMS.width, TATTOO_DIMS.parapetCrestY, TATTOO_DIMS.depth],
      groups,
    };
  };

  applyVisibilityAndLook(initialOptions, mats);

  const dispose = () => {
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        (obj as THREE.Mesh).geometry.dispose();
      }
    });
    claySaved.clear();
  };

  return {
    root,
    applyVisibilityAndLook,
    computeMetrics,
    dispose,
  };
}
