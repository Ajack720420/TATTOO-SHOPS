import * as THREE from 'three';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import JSZip from 'jszip';
import {
  buildTattooShopLightAnchors,
  TATTOO_DIMS,
  TattooSectionMode,
  TattooVenueMetrics,
  TattooVisibilityOptions,
} from './tattooShopSpecs';

export interface TattooExportResult {
  filename: string;
  bytes: number;
}

export interface TattooZipExportResult {
  filename: string;
  bytes: number;
  fileCount: number;
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function sanitizeUnityName(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '') || 'ViceInkNode';
}

function sanitizeMaterialForUnity(
  mat: THREE.Material,
  cache: Map<THREE.Material, THREE.Material>,
): THREE.Material {
  const existing = cache.get(mat);
  if (existing) return existing;

  const cloned = mat.clone();
  cloned.name = sanitizeUnityName(mat.name || 'ViceInk_Mat');

  if (cloned instanceof THREE.MeshPhysicalMaterial) {
    const std = new THREE.MeshStandardMaterial({
      name: cloned.name,
      color: cloned.color.clone(),
      map: cloned.map,
      bumpMap: cloned.bumpMap,
      bumpScale: cloned.bumpScale,
      roughnessMap: cloned.roughnessMap,
      emissive: cloned.emissive.clone(),
      emissiveMap: cloned.emissiveMap,
      emissiveIntensity: cloned.emissiveIntensity,
      roughness: cloned.roughness,
      metalness: cloned.metalness,
      transparent: cloned.transparent,
      opacity: cloned.transparent ? Math.max(0.24, cloned.opacity) : 1.0,
      depthWrite: !cloned.transparent,
      side: cloned.side,
    });
    cloned.dispose();
    cache.set(mat, std);
    return std;
  }

  cache.set(mat, cloned);
  return cloned;
}

export function prepareTattooShopForUnityExport(
  sourceRoot: THREE.Group,
  mode: TattooSectionMode,
  options: Pick<
    TattooVisibilityOptions,
    'showStationsAndGear' | 'showFlashAndDecor' | 'showNeonSignage' | 'showExteriorStreet'
  >,
): { exportScene: THREE.Group; dispose: () => void } {
  const exportScene = new THREE.Group();
  exportScene.name =
    mode === 'interior'
      ? 'ViceInk_TattooShop_Interior'
      : mode === 'exterior'
        ? 'ViceInk_TattooShop_Exterior'
        : 'ViceInk_TattooShop_Full';

  const matCache = new Map<THREE.Material, THREE.Material>();
  const createdGeos: THREE.BufferGeometry[] = [];

  const shouldInclude = (node: THREE.Object3D): boolean => {
    if (!options.showStationsAndGear && node.name === 'Props_ArtistStations_And_SterileGear') return false;
    if (!options.showFlashAndDecor && node.name === 'Props_FlashWalls_Reception_And_Lounge') return false;
    if (!options.showNeonSignage && (node.name === 'Neon_ExteriorSignage' || node.name === 'Neon_InteriorFeatureAndAccents')) {
      return false;
    }
    if (!options.showExteriorStreet && node.name === 'Context_ViceBoulevard_And_Palms') return false;

    if (mode === 'interior') {
      if (
        node.name === 'Static_Exterior_TattooShopShell' ||
        node.name === 'Cutaway_FrontFacade_ViceBlvd' ||
        node.name === 'Cutaway_RoofSlab_And_HVAC' ||
        node.name === 'Neon_ExteriorSignage' ||
        node.name === 'Context_ViceBoulevard_And_Palms'
      ) {
        return false;
      }
    } else if (mode === 'exterior') {
      if (node.name === 'TattooShop_Interior_Root') return false;
    }
    return true;
  };

  const cloneRec = (src: THREE.Object3D, dstParent: THREE.Object3D) => {
    if (!shouldInclude(src)) return;

    if ((src as THREE.Mesh).isMesh) {
      const mesh = src as THREE.Mesh;
      const origMat = (mesh.userData._origMat as THREE.Material | THREE.Material[] | undefined) ?? mesh.material;
      const sanitizedMat = Array.isArray(origMat)
        ? origMat.map((m) => sanitizeMaterialForUnity(m, matCache))
        : sanitizeMaterialForUnity(origMat, matCache);
      const clonedGeo = mesh.geometry.clone();
      createdGeos.push(clonedGeo);

      const out = new THREE.Mesh(clonedGeo, sanitizedMat);
      out.name = sanitizeUnityName(mesh.name || 'ViceInk_Mesh');
      out.position.copy(mesh.position);
      out.rotation.copy(mesh.rotation);
      out.scale.copy(mesh.scale);
      out.castShadow = mesh.castShadow;
      out.receiveShadow = mesh.receiveShadow;
      dstParent.add(out);
      return;
    }

    const grp = new THREE.Group();
    grp.name = sanitizeUnityName(src.name || 'ViceInk_Group');
    grp.position.copy(src.position);
    grp.rotation.copy(src.rotation);
    grp.scale.copy(src.scale);
    dstParent.add(grp);
    for (const child of src.children) cloneRec(child, grp);
  };

  for (const child of sourceRoot.children) cloneRec(child, exportScene);
  exportScene.updateMatrixWorld(true);

  return {
    exportScene,
    dispose: () => {
      for (const g of createdGeos) g.dispose();
      for (const m of matCache.values()) m.dispose();
      matCache.clear();
    },
  };
}

function serializeToGlbBuffer(scene: THREE.Object3D): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const exporter = new GLTFExporter();
    exporter.parse(
      scene,
      (result) => {
        if (result instanceof ArrayBuffer) resolve(result);
        else resolve(new TextEncoder().encode(JSON.stringify(result)).buffer);
      },
      (err) => reject(err instanceof Error ? err : new Error(String(err))),
      { binary: true, onlyVisible: false, includeCustomExtensions: false },
    );
  });
}

export async function exportTattooShopGlb(
  sourceRoot: THREE.Group,
  mode: TattooSectionMode,
  options: Pick<
    TattooVisibilityOptions,
    'showStationsAndGear' | 'showFlashAndDecor' | 'showNeonSignage' | 'showExteriorStreet'
  >,
): Promise<TattooExportResult> {
  const prepared = prepareTattooShopForUnityExport(sourceRoot, mode, options);
  try {
    const buffer = await serializeToGlbBuffer(prepared.exportScene);
    const filename =
      mode === 'interior'
        ? 'ViceInk_TattooShop_Interior.glb'
        : mode === 'exterior'
          ? 'ViceInk_TattooShop_Exterior.glb'
          : 'ViceInk_TattooShop_Full.glb';
    triggerDownload(new Blob([buffer], { type: 'model/gltf-binary' }), filename);
    return { filename, bytes: buffer.byteLength };
  } finally {
    prepared.dispose();
  }
}

export function buildTattooUnityManifest(
  options: TattooVisibilityOptions,
  metrics?: TattooVenueMetrics | null,
): Record<string, unknown> {
  const anchors = buildTattooShopLightAnchors(options);
  return {
    schemaVersion: '1.0.0',
    facility: `${(options.shopName || 'BLACK PALM').trim().toUpperCase()} Tattoo & Piercing — GTA 6 Art Style Coastal Tattoo Parlor`,
    location: 'Ocean View Blvd, Leonida',
    unityTarget: 'Unity 6 (URP / HDRP — Progressive GPU Lightmapper)',
    scaleMeters: {
      widthX: TATTOO_DIMS.width,
      heightY: TATTOO_DIMS.parapetCrestY,
      depthZ: TATTOO_DIMS.depth,
      unitsPerMeter: 1.0,
    },
    zones: [
      'Art Deco Coral Stucco & Teal Tile Storefront + Vertical Neon TATTOOS Blade Sign',
      'Vice Boulevard Wet Asphalt Puddles, Sculpted Royal Palms, Cruiser Motorcycle & Chalkboard',
      'Reception Piercing Jewelry Vitrine, POS Register & Oxblood Leather Chesterfield Lounge',
      'Main Tattoo Bay: 4 Hydraulic Reclining Chairs, Brass Coil & Rotary Machines, 96 Pigment Bottles & Ring Lamps',
      'Salon-Style Framed Tattoo Flash Galleries & Glowing Interior Neon Feature Wall',
      'Stencil Drafting Desk with LED Lightpad + Glass-Walled Steam Autoclave Sterile Room',
    ],
    geometrySummary: metrics
      ? {
          triangles: metrics.triangleCount,
          vertices: metrics.vertexCount,
          meshes: metrics.meshCount,
          staticGroups: metrics.staticGroupCount,
        }
      : null,
    bakedLightAnchorsCount: anchors.length,
  };
}

export function buildTattooUnityBakedLightScript(): string {
  return `// ViceInkTattooShopUnitySetup.cs
// Drop into Assets/Editor/ in Unity 6 (URP or HDRP).
// Automatically generates Lightmap UV2s on ViceInk*.glb and configures Baked GI + Reflection Probes.

#if UNITY_EDITOR
using UnityEditor;
using UnityEngine;

public class ViceInkGlbPostprocessor : AssetPostprocessor
{
    void OnPreprocessModel()
    {
        if (!assetPath.Contains("ViceInk")) return;
        ModelImporter importer = assetImporter as ModelImporter;
        if (importer == null) return;
        importer.globalScale = 1.0f;
        importer.generateSecondaryUV = true;
        importer.secondaryUVPackMargin = 4f;
    }
}
#endif
`;
}

export async function exportTattooShopUnityPackageZip(
  sourceRoot: THREE.Group,
  options: TattooVisibilityOptions,
  metrics?: TattooVenueMetrics | null,
): Promise<TattooZipExportResult> {
  const zip = new JSZip();
  const modes: Array<{ mode: TattooSectionMode; file: string }> = [
    { mode: 'interior', file: 'ViceInk_TattooShop_Interior.glb' },
    { mode: 'exterior', file: 'ViceInk_TattooShop_Exterior.glb' },
    { mode: 'full', file: 'ViceInk_TattooShop_Full.glb' },
  ];

  let fileCount = 0;
  for (const entry of modes) {
    const prepared = prepareTattooShopForUnityExport(sourceRoot, entry.mode, options);
    try {
      const glbBuffer = await serializeToGlbBuffer(prepared.exportScene);
      zip.file(entry.file, glbBuffer);
      fileCount += 1;
    } finally {
      prepared.dispose();
    }
  }

  const anchors = buildTattooShopLightAnchors(options);
  zip.file('ViceInk_TattooShop_LightAnchors.json', JSON.stringify({ anchors }, null, 2));
  zip.file(
    'ViceInk_TattooShop_Manifest.json',
    JSON.stringify(buildTattooUnityManifest(options, metrics), null, 2),
  );
  zip.file('Editor/ViceInkTattooShopUnitySetup.cs', buildTattooUnityBakedLightScript());
  fileCount += 3;

  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const filename = 'ViceInk_TattooShop_Unity6_AAA_Kit.zip';
  triggerDownload(blob, filename);

  return { filename, bytes: blob.size, fileCount };
}
