import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import {
  getTattooCameraPresetById,
  TATTOO_NEON_THEMES,
  TATTOO_SKY_PRESETS,
  TATTOO_STATION_INSPECT_CAMERA,
  TattooCameraId,
  TattooLightingPreset,
  TattooSkyPresetSpec,
  TattooVenueMetrics,
  TattooVisibilityOptions,
} from './tattooShopSpecs';
import { createTattooShopTextures } from './tattooShopTextures';
import { createTattooShopMaterials } from './tattooShopMaterials';
import { buildTattooShopVenue, BuiltTattooShop } from './buildTattooVenue';

export interface TattooShopStudioHandle {
  updateOptions: (options: TattooVisibilityOptions) => TattooVenueMetrics;
  setCameraPreset: (cameraId: TattooCameraId) => void;
  focusStationCloseup: () => void;
  setWireframe: (enabled: boolean) => void;
  setShowScaleRef: (enabled: boolean) => void;
  getVenueRoot: () => THREE.Group | null;
  dispose: () => void;
}

function detectSoftwareWebGL(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const ren = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render|ANGLE.*SwiftShader/i.test(ren)) {
        return true;
      }
    }
    const vendor = String(gl.getParameter(gl.RENDERER) || '');
    if (/SwiftShader|llvmpipe|softpipe|Software/i.test(vendor)) return true;
  } catch {
    // ignore
  }
  return false;
}

/**
 * Generates a rich GTA 6 Vice Beach PMREM cubemap:
 * warm coral-amber sunset horizon bands + electric cyan/magenta neon reflection cards +
 * crisp 5600K overhead task light bars so chrome chairs, brass tattoo machines, glass vitrines,
 * and wet boulevard asphalt puddles gleam with lush AAA specular reflections.
 */
function createViceEnvironmentTexture(
  renderer: THREE.WebGLRenderer,
): { envTex: THREE.Texture; dispose: () => void } {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x131222);

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const addPanel = (
    w: number,
    h: number,
    colorHex: number,
    intensity: number,
    pos: [number, number, number],
    lookAtTarget: [number, number, number] = [0, 0, 0],
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const col = new THREE.Color(colorHex).multiplyScalar(intensity);
    const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
    geos.push(geo);
    mats.push(mat);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAtTarget);
    envScene.add(mesh);
  };

  // Neutral cool studio-slate zenith & dark ground bounce so surgical stainless stays pure silver
  addPanel(46, 46, 0x323b4c, 0.85, [0, 24, 0], [0, 0, 0]);
  addPanel(46, 46, 0x16141d, 0.48, [0, -16, 0], [0, 0, 0]);

  // Warm studio-gold sunset side bounce & crisp neutral daylight horizon so stainless steel reads pure silver
  addPanel(44, 12, 0xffc899, 1.45, [-24, 5.5, 22], [0, 2, 0]);
  addPanel(44, 10, 0xeef3fa, 1.15, [22, 6.0, 22], [0, 2, 0]);

  // Crisp studio 5600K tattoo station light bars + restrained neon edge reflections
  for (const lx of [-8.0, 0.0, 8.0]) {
    addPanel(1.4, 24.0, 0xf6faff, 6.2, [lx, 14.5, 0], [lx, 0, 0]);
  }
  addPanel(5.0, 2.4, 0xf2e4ee, 0.9, [18, 4.5, 8], [0, 1.5, 4]);
  addPanel(6.0, 3.2, 0x00e5ff, 2.2, [-18, 4.5, 10], [0, 1.5, 4]);

  const rt = pmrem.fromScene(envScene, 0.032);
  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  pmrem.dispose();

  return {
    envTex: rt.texture,
    dispose: () => rt.dispose(),
  };
}

/**
 * GTA 6 Leonida Coastal Sky Dome Shader:
 * Rayleigh twilight gradient, coral-gold Mie sun halo, multi-octave tropical cumulus cloud deck
 * with warm backlit golden undersides, and crisp tropical night stars.
 */
function createViceSkyDome(): {
  mesh: THREE.Mesh;
  applyPreset: (spec: TattooSkyPresetSpec, isNight: boolean) => void;
  dispose: () => void;
} {
  const geo = new THREE.SphereGeometry(260, 40, 24);
  const initial = TATTOO_SKY_PRESETS.vice_sunset;
  const mat = new THREE.ShaderMaterial({
    name: 'ViceBeach_SkyDome_Atmosphere',
    uniforms: {
      uZenith: { value: new THREE.Color(initial.zenith) },
      uMid: { value: new THREE.Color(initial.mid) },
      uHorizon: { value: new THREE.Color(initial.horizon) },
      uGround: { value: new THREE.Color(initial.ground) },
      uSunDir: { value: new THREE.Vector3(...initial.sunDir).normalize() },
      uSunColor: { value: new THREE.Color(initial.sunColor) },
      uSunGlow: { value: initial.sunGlow },
      uCloudDensity: { value: initial.cloudDensity },
      uCloudLight: { value: new THREE.Color(initial.cloudLight) },
      uCloudShadow: { value: new THREE.Color(initial.cloudShadow) },
      uNightStrength: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform float uCloudDensity;
      uniform vec3 uCloudLight;
      uniform vec3 uCloudShadow;
      uniform float uNightStrength;
      varying vec3 vWorldDir;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float valueNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float fbmClouds(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * valueNoise(p);
          p = rot * p * 2.07 + vec2(5.1, 11.7);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = dir.y;
        vec3 col;

        if (h < 0.0) {
          col = mix(uHorizon, uGround, smoothstep(0.0, -0.22, h));
        } else {
          vec3 low = mix(uHorizon, uMid, smoothstep(0.0, 0.28, h));
          col = mix(low, uZenith, smoothstep(0.18, 0.82, h));

          vec3 sunDir = normalize(uSunDir);
          float sunDot = max(dot(dir, sunDir), 0.0);
          float horizonBand = exp(-h * 4.6);
          float mieWide = pow(sunDot, 4.5) * 0.36 * uSunGlow;
          float mieHalo = pow(sunDot, 28.0) * 0.55 * uSunGlow;
          float sunDisk = smoothstep(0.996, 0.9992, sunDot) * 1.55 * uSunGlow;
          col += uSunColor * (mieWide * (0.55 + horizonBand * 0.85) + mieHalo + sunDisk);

          if (uCloudDensity > 0.01) {
            vec2 cloudUv = dir.xz / (h + 0.22) * 1.12 + vec2(0.9, -1.2);
            float n1 = fbmClouds(cloudUv);
            float n2 = fbmClouds(cloudUv * 2.2 + vec2(3.7, 2.1));
            float cloudRaw = n1 * 0.72 + n2 * 0.28;
            float threshold = 0.58 - uCloudDensity * 0.28;
            float coverage = smoothstep(threshold, threshold + 0.22, cloudRaw);
            float horizonFade = smoothstep(0.02, 0.2, h);
            float alpha = coverage * horizonFade * clamp(uCloudDensity * 1.4, 0.0, 0.92);

            float litSample = fbmClouds(cloudUv + sunDir.xz * 0.14);
            float bevelLit = clamp((cloudRaw - litSample) * 2.4 + 0.58, 0.0, 1.0);
            float rimGlow = pow(sunDot, 6.0) * (1.0 - coverage * 0.4) * 0.72 * uSunGlow;
            vec3 cloudCol = mix(uCloudShadow, uCloudLight, clamp(bevelLit + rimGlow, 0.0, 1.0));
            cloudCol += uSunColor * rimGlow * 0.52;
            col = mix(col, cloudCol, alpha);
          }

          if (uNightStrength > 0.01 && h > 0.1) {
            vec2 starUv = dir.xz / (h + 0.35) * 128.0;
            vec2 starCell = floor(starUv);
            vec2 starLocal = fract(starUv) - 0.5;
            float starRand = hash21(starCell);
            if (starRand > 0.985) {
              vec2 jitter = vec2(hash21(starCell + 13.7), hash21(starCell + 29.1)) - 0.5;
              float dist = length(starLocal - jitter * 0.55);
              float pinpoint = smoothstep(0.16, 0.02, dist);
              float starBright = pinpoint * smoothstep(0.985, 1.0, starRand) * uNightStrength * smoothstep(0.1, 0.34, h);
              col += vec3(0.84, 0.9, 1.0) * starBright * 0.8;
            }
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'Atmosphere_LeonidaViceSkyDome';
  mesh.frustumCulled = false;

  return {
    mesh,
    applyPreset: (spec, isNight) => {
      mat.uniforms.uZenith.value.setHex(spec.zenith);
      mat.uniforms.uMid.value.setHex(spec.mid);
      mat.uniforms.uHorizon.value.setHex(spec.horizon);
      mat.uniforms.uGround.value.setHex(spec.ground);
      mat.uniforms.uSunDir.value.set(...spec.sunDir).normalize();
      mat.uniforms.uSunColor.value.setHex(spec.sunColor);
      mat.uniforms.uSunGlow.value = spec.sunGlow;
      mat.uniforms.uCloudDensity.value = spec.cloudDensity;
      mat.uniforms.uCloudLight.value.setHex(spec.cloudLight);
      mat.uniforms.uCloudShadow.value.setHex(spec.cloudShadow);
      mat.uniforms.uNightStrength.value = isNight ? 1.0 : 0.0;
    },
    dispose: () => {
      geo.dispose();
      mat.dispose();
    },
  };
}

function buildScaleFigures(): THREE.Group {
  const group = new THREE.Group();
  group.name = 'ScaleRef_175cm_TattooFigures';
  const mat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.45,
    metalness: 0.12,
    emissive: 0x075985,
    emissiveIntensity: 0.35,
  });

  const makePerson = (x: number, y: number, z: number, label: string) => {
    const p = new THREE.Group();
    p.name = label;
    p.position.set(x, y, z);
    for (const lx of [-0.1, 0.1]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.85, 8), mat);
      leg.position.set(lx, 0.425, 0);
      p.add(leg);
    }
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.63, 10), mat);
    torso.position.set(0, 1.165, 0);
    p.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), mat);
    head.position.set(0, 1.635, 0);
    p.add(head);
    return p;
  };

  group.add(makePerson(-1.4, 0, 10.6, 'ScaleFigure_Sidewalk'));
  group.add(makePerson(-0.2, 0, 4.6, 'ScaleFigure_Reception'));
  group.add(makePerson(-2.2, 0, 0.4, 'ScaleFigure_TattooBay'));
  group.add(makePerson(2.4, 0.02, -5.8, 'ScaleFigure_SterileRoom'));
  group.visible = false;
  return group;
}

export function createTattooShopStudioScene(
  container: HTMLDivElement,
  initialOptions: TattooVisibilityOptions,
  initialCamera: TattooCameraId,
  onContextLost: () => void,
): TattooShopStudioHandle {
  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 240);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });
  const isSoftwareGl = detectSoftwareWebGL(renderer);

  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.dataset.testid = 'tattoo-webgl-canvas';
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const handleContextLost = (ev: Event) => {
    ev.preventDefault();
    onContextLost();
  };
  renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x523152);
  scene.fog = new THREE.FogExp2(0x804b63, 0.0085);

  const skyDome = createViceSkyDome();
  scene.add(skyDome.mesh);

  const customEnv = createViceEnvironmentTexture(renderer);
  scene.environment = customEnv.envTex;
  scene.environmentIntensity = 0.88;

  const startPreset = getTattooCameraPresetById(initialCamera);
  const camera = new THREE.PerspectiveCamera(startPreset.fov, width / height, 0.12, 360);
  camera.position.set(...startPreset.position);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(...startPreset.target);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.07;
  controls.minDistance = 0.65;
  controls.maxDistance = 68.0;
  controls.maxPolarAngle = Math.PI * 0.51;
  controls.update();

  // --- GTA 6 Multi-Temperature Lighting Rig (Warm Sunset Key + Cool Sky Fill + Neon & Station Pools) ---
  const hemiLight = new THREE.HemisphereLight(0xf6b8d2, 0x261d2e, 0.72);
  scene.add(hemiLight);

  const sunKeyLight = new THREE.DirectionalLight(0xffb478, 1.95);
  sunKeyLight.position.set(-28, 16, 32);
  sunKeyLight.castShadow = !isSoftwareGl;
  sunKeyLight.shadow.mapSize.set(2048, 2048);
  sunKeyLight.shadow.camera.near = 2;
  sunKeyLight.shadow.camera.far = 96;
  sunKeyLight.shadow.camera.left = -26;
  sunKeyLight.shadow.camera.right = 26;
  sunKeyLight.shadow.camera.top = 24;
  sunKeyLight.shadow.camera.bottom = -20;
  sunKeyLight.shadow.bias = -0.00045;
  sunKeyLight.shadow.normalBias = 0.025;
  scene.add(sunKeyLight);

  // Calibrated interior/exterior point lights (<= 6 active unshadowed pools for crisp PBR contrast!)
  const facadeNeonLight = new THREE.PointLight(0xff2e88, 13, 11.5, 2.05);
  facadeNeonLight.position.set(5.4, 4.4, 11.4);
  scene.add(facadeNeonLight);

  const sidewalkWarmLight = new THREE.PointLight(0xffcf94, 9, 18, 1.75);
  sidewalkWarmLight.position.set(-3.2, 4.4, 11.4);
  scene.add(sidewalkWarmLight);

  const receptionLight = new THREE.PointLight(0xffcb8f, 10.2, 13.0, 1.72);
  receptionLight.position.set(-1.6, 2.72, 4.65);
  scene.add(receptionLight);

  const loungeNeonLight = new THREE.PointLight(0xff2e88, 3.6, 5.2, 2.3);
  loungeNeonLight.position.set(5.6, 2.65, 4.85);
  scene.add(loungeNeonLight);

  const tattooBayLight = new THREE.PointLight(0xfff5e8, 15.2, 15.5, 1.68);
  tattooBayLight.position.set(0.0, 3.25, -0.9);
  scene.add(tattooBayLight);

  const sterileRoomLight = new THREE.PointLight(0xeef8ff, 11.4, 8.8, 1.85);
  sterileRoomLight.position.set(3.8, 3.3, -6.15);
  scene.add(sterileRoomLight);

  // Soft GPU overhead interior SpotLight casting real architectural chair/station shadows onto the walnut floor
  if (!isSoftwareGl) {
    const interiorShadowKey = new THREE.SpotLight(0xfff4e6, 14.0, 14.5, Math.PI * 0.44, 0.65, 1.5);
    interiorShadowKey.position.set(0.0, 4.05, 0.2);
    interiorShadowKey.target.position.set(0.0, 0.0, -0.4);
    interiorShadowKey.castShadow = true;
    interiorShadowKey.shadow.mapSize.set(1024, 1024);
    interiorShadowKey.shadow.bias = -0.0004;
    interiorShadowKey.shadow.normalBias = 0.02;
    scene.add(interiorShadowKey);
    scene.add(interiorShadowKey.target);
  }

  // GPU Softbox RectAreaLights for authentic elongated neon & lamp specular highlights
  const gpuAreaLights: THREE.RectAreaLight[] = [];
  if (!isSoftwareGl) {
    RectAreaLightUniformsLib.init();
    const areaSpecs: Array<[number, number, number, number, number, number, number, number, number]> = [
      [-4.3, 2.4, 0.7, 1.6, 1.6, 0xfff5e8, 3.5, -4.3, 0.7],
      [4.3, 2.4, 0.7, 1.6, 1.6, 0xfff5e8, 3.5, 4.3, 0.7],
      [6.1, 2.2, 5.15, 2.4, 1.0, 0xff2e88, 5.0, 2.0, 5.15],
    ];
    for (const [ax, ay, az, aw, ah, col, inten, tx, tz] of areaSpecs) {
      const rl = new THREE.RectAreaLight(col, inten, aw, ah);
      rl.position.set(ax, ay, az);
      rl.lookAt(tx, 1.1, tz);
      scene.add(rl);
      gpuAreaLights.push(rl);
    }
  }

  let triggerRender = () => {};
  const maxAniso = isSoftwareGl ? 2 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tex = createTattooShopTextures(maxAniso, initialOptions.shopName, () => triggerRender());
  const mats = createTattooShopMaterials(tex, isSoftwareGl);

  const builtShop: BuiltTattooShop = buildTattooShopVenue(mats, initialOptions);
  scene.add(builtShop.root);

  const scaleFigures = buildScaleFigures();
  scene.add(scaleFigures);

  // --- GTA 6 Post-Processing Pipeline: High-Threshold Neon Halation Bloom + ACES + Vice Filmic Grade ---
  const composerTarget = new THREE.WebGLRenderTarget(width, height, {
    type: THREE.HalfFloatType,
    samples: isSoftwareGl ? 0 : 4,
  });
  const composer = new EffectComposer(renderer, composerTarget);
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(width, height);

  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);

  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, Math.floor(width / 2)), Math.max(1, Math.floor(height / 2))),
    0.22,
    0.42,
    1.55,
  );
  composer.addPass(bloomPass);

  const outputPass = new OutputPass();
  composer.addPass(outputPass);

  const viceFilmicPass = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uTexelSize: { value: new THREE.Vector2(1 / width, 1 / height) },
      uVignette: { value: 0.22 },
      uClarity: { value: 0.13 },
      uWarmth: { value: 0.35 },
      uGrain: { value: 0.012 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uTexelSize;
      uniform float uVignette;
      uniform float uClarity;
      uniform float uWarmth;
      uniform float uGrain;
      varying vec2 vUv;

      float hash12(vec2 p) {
        vec3 p3 = fract(vec3(p.xyx) * 0.1031);
        p3 += dot(p3, p3.yzx + 33.33);
        return fract((p3.x + p3.y) * p3.z);
      }

      void main() {
        vec2 centered = (vUv - 0.5) * vec2(1.16, 1.0);
        float dist = dot(centered, centered);
        vec2 caOff = (vUv - 0.5) * (0.00055 * dist);
        vec4 base = texture2D(tDiffuse, vUv);
        vec3 col = vec3(
          texture2D(tDiffuse, clamp(vUv + caOff, 0.0, 1.0)).r,
          base.g,
          texture2D(tDiffuse, clamp(vUv - caOff, 0.0, 1.0)).b
        );

        vec3 blur = (
          texture2D(tDiffuse, vUv + vec2(uTexelSize.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv - vec2(uTexelSize.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv + vec2(0.0, uTexelSize.y)).rgb +
          texture2D(tDiffuse, vUv - vec2(0.0, uTexelSize.y)).rgb
        ) * 0.25;
        col = clamp(col + (col - blur) * uClarity, 0.0, 1.0);

        // GTA 6 Leonida filmic S-curve + rich teal/violet shadows & coral-gold highlights
        float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
        vec3 sCurve = col * col * (3.0 - 2.0 * col);
        col = mix(col, sCurve, 0.15);

        if (uWarmth > 0.01) {
          vec3 shadowTint = vec3(0.95, 0.96, 1.04);
          vec3 highTint = vec3(1.045, 0.99, 0.94);
          col *= mix(shadowTint, highTint, smoothstep(0.15, 0.85, luma) * uWarmth + 0.25);
        } else if (uWarmth < -0.01) {
          vec3 nightGrade = vec3(0.94, 0.96, 1.06);
          col *= mix(vec3(1.0), nightGrade, (-uWarmth) * (1.0 - luma * 0.45));
        }

        float vig = 1.0 - smoothstep(0.2, 0.96, dist) * uVignette;
        col *= vig;

        float n = (hash12(vUv * 1247.3) - 0.5) * uGrain * (1.0 - luma * 0.45);
        col = clamp(col + vec3(n), 0.0, 1.0);

        gl_FragColor = vec4(col, base.a);
      }
    `,
  });
  composer.addPass(viceFilmicPass);

  let currentOptions: TattooVisibilityOptions = { ...initialOptions };
  let activeCameraId: TattooCameraId | 'station_macro' = initialCamera;

  const applyLightingAndTheme = (options: TattooVisibilityOptions) => {
    const preset: TattooLightingPreset = options.lightingPreset;
    const theme = TATTOO_NEON_THEMES[options.neonTheme];
    const mult = Math.max(0.5, Math.min(1.8, options.neonIntensity));
    const skySpec = TATTOO_SKY_PRESETS[preset];
    const isNight = preset === 'vice_midnight';

    skyDome.applyPreset(skySpec, isNight);
    mats.setNeonTheme(options.neonTheme, mult);
    mats.setNightGlow(isNight ? 1.0 : preset === 'vice_sunset' ? 0.55 : 0.1);

    facadeNeonLight.color.setHex(theme.primaryHex);
    loungeNeonLight.color.setHex(theme.primaryHex);
    if (gpuAreaLights[2]) gpuAreaLights[2].color.setHex(theme.primaryHex);

    if (preset === 'vice_sunset') {
      scene.background = new THREE.Color(0x6b3b5d);
      scene.fog = new THREE.FogExp2(0x8e5368, 0.0075);
      scene.environmentIntensity = 0.82;
      renderer.toneMappingExposure = 0.98;
      bloomPass.strength = 0.22;
      bloomPass.threshold = 1.55;
      viceFilmicPass.uniforms.uWarmth.value = 0.45;

      hemiLight.color.setHex(0xf5e4df);
      hemiLight.groundColor.setHex(0x282132);
      hemiLight.intensity = 0.62;

      sunKeyLight.color.setHex(0xffb474);
      sunKeyLight.position.set(-28, 15, 34);
      sunKeyLight.intensity = 1.75;

      facadeNeonLight.intensity = 12 * mult;
      sidewalkWarmLight.intensity = 8.5;
      receptionLight.intensity = 10.2;
      loungeNeonLight.intensity = 3.6 * mult;
      tattooBayLight.intensity = 15.6;
      sterileRoomLight.intensity = 11.4;
    } else if (preset === 'vice_midnight') {
      scene.background = new THREE.Color(0x050712);
      scene.fog = new THREE.FogExp2(0x0b0c1c, 0.0115);
      scene.environmentIntensity = 0.28;
      renderer.toneMappingExposure = 0.96;
      bloomPass.strength = 0.34;
      bloomPass.threshold = 1.45;
      viceFilmicPass.uniforms.uWarmth.value = -0.38;

      hemiLight.color.setHex(0x2b396b);
      hemiLight.groundColor.setHex(0x090812);
      hemiLight.intensity = 0.16;

      sunKeyLight.color.setHex(0x7ca2ff);
      sunKeyLight.position.set(18, 24, -22);
      sunKeyLight.intensity = 0.22;

      facadeNeonLight.intensity = 22 * mult;
      sidewalkWarmLight.intensity = 13.5;
      receptionLight.intensity = 11.8;
      loungeNeonLight.intensity = 6.4 * mult;
      tattooBayLight.intensity = 16.5;
      sterileRoomLight.intensity = 11.0;
    } else if (preset === 'leonida_noon') {
      scene.background = new THREE.Color(0x6db4ea);
      scene.fog = new THREE.FogExp2(0x9bcce8, 0.0058);
      scene.environmentIntensity = 0.92;
      renderer.toneMappingExposure = 0.96;
      bloomPass.strength = 0.12;
      bloomPass.threshold = 1.65;
      viceFilmicPass.uniforms.uWarmth.value = 0.12;

      hemiLight.color.setHex(0xd8efff);
      hemiLight.groundColor.setHex(0x524b44);
      hemiLight.intensity = 0.8;

      sunKeyLight.color.setHex(0xfff4de);
      sunKeyLight.position.set(24, 38, 26);
      sunKeyLight.intensity = 1.95;

      facadeNeonLight.intensity = 6 * mult;
      sidewalkWarmLight.intensity = 4;
      receptionLight.intensity = 9.5;
      loungeNeonLight.intensity = 3.0 * mult;
      tattooBayLight.intensity = 14;
      sterileRoomLight.intensity = 9.8;
    } else if (preset === 'work_inspection') {
      scene.background = new THREE.Color(0x232a36);
      scene.fog = new THREE.FogExp2(0x28303e, 0.004);
      scene.environmentIntensity = 0.88;
      renderer.toneMappingExposure = 1.0;
      bloomPass.strength = 0.1;
      bloomPass.threshold = 1.7;
      viceFilmicPass.uniforms.uWarmth.value = 0.0;

      hemiLight.color.setHex(0xf8fafc);
      hemiLight.groundColor.setHex(0x475569);
      hemiLight.intensity = 0.92;

      sunKeyLight.color.setHex(0xffffff);
      sunKeyLight.position.set(22, 32, 26);
      sunKeyLight.intensity = 1.3;

      facadeNeonLight.intensity = 7 * mult;
      sidewalkWarmLight.intensity = 6;
      receptionLight.intensity = 10.8;
      loungeNeonLight.intensity = 3.4 * mult;
      tattooBayLight.intensity = 17;
      sterileRoomLight.intensity = 11.2;
    } else {
      // bake_clay
      scene.background = new THREE.Color(0x161a22);
      scene.fog = new THREE.FogExp2(0x1a1f28, 0.005);
      scene.environmentIntensity = 0.42;
      renderer.toneMappingExposure = 0.96;
      bloomPass.strength = 0.08;
      bloomPass.threshold = 1.75;
      viceFilmicPass.uniforms.uWarmth.value = 0.0;

      hemiLight.color.setHex(0xe2e8f0);
      hemiLight.groundColor.setHex(0x334155);
      hemiLight.intensity = 0.72;

      sunKeyLight.color.setHex(0xffffff);
      sunKeyLight.position.set(20, 30, 24);
      sunKeyLight.intensity = 1.15;

      facadeNeonLight.intensity = 6 * mult;
      sidewalkWarmLight.intensity = 5;
      receptionLight.intensity = 10;
      loungeNeonLight.intensity = 6 * mult;
      tattooBayLight.intensity = 13;
      sterileRoomLight.intensity = 6.5;
    }

    if (!options.showNeonSignage) {
      facadeNeonLight.intensity = 0;
      loungeNeonLight.intensity = 0;
    }
  };

  let disposed = false;
  let renderBusy = false;
  let renderDirty = false;
  let frameId = 0;

  let camTransitioning = false;
  const targetCamPos = new THREE.Vector3(...startPreset.position);
  const targetLookAt = new THREE.Vector3(...startPreset.target);
  let targetFov = startPreset.fov;

  const pressedKeys = new Set<string>();
  const moveForward = new THREE.Vector3();
  const moveRight = new THREE.Vector3();
  const moveDelta = new THREE.Vector3();

  const afterDraw = (cb: () => void) => {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      frameId = window.setTimeout(cb, 40);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (disposed) {
        if (sync) gl.deleteSync(sync);
        return;
      }
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        frameId = window.setTimeout(cb, 50);
      }
    };
    frameId = window.setTimeout(poll, 5);
  };

  const syncCanvasMetadata = () => {
    const el = renderer.domElement;
    el.dataset.renderedSection = currentOptions.sectionMode;
    el.dataset.renderedCamera = activeCameraId;
    el.dataset.renderedPreset = currentOptions.lightingPreset;
    el.dataset.renderedNeon = currentOptions.neonTheme;
    el.dataset.renderedCutaway =
      `${currentOptions.roofCutaway ? 'roof' : ''}${currentOptions.frontWallCutaway ? '+front' : ''}` ||
      'none';
  };

  let lastFrameTime = performance.now();

  const requestRender = () => {
    if (disposed) return;
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = window.requestAnimationFrame((now) => {
      renderDirty = false;
      if (disposed) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      let needsAnother = false;

      if (camTransitioning) {
        if (isSoftwareGl) {
          camera.position.copy(targetCamPos);
          controls.target.copy(targetLookAt);
          camera.fov = targetFov;
          camera.updateProjectionMatrix();
          camTransitioning = false;
        } else {
          const alpha = 1 - Math.exp(-8 * dt);
          camera.position.lerp(targetCamPos, alpha);
          controls.target.lerp(targetLookAt, alpha);
          camera.fov += (targetFov - camera.fov) * alpha;
          camera.updateProjectionMatrix();
          if (
            camera.position.distanceTo(targetCamPos) < 0.03 &&
            controls.target.distanceTo(targetLookAt) < 0.03 &&
            Math.abs(camera.fov - targetFov) < 0.06
          ) {
            camera.position.copy(targetCamPos);
            controls.target.copy(targetLookAt);
            camera.fov = targetFov;
            camera.updateProjectionMatrix();
            camTransitioning = false;
          } else {
            needsAnother = true;
          }
        }
      }

      if (pressedKeys.size > 0) {
        camTransitioning = false;
        const speed = (pressedKeys.has('shift') ? 10.5 : 4.5) * dt;
        camera.getWorldDirection(moveForward);
        moveForward.y = 0;
        if (moveForward.lengthSq() > 0.0001) moveForward.normalize();
        moveRight.crossVectors(moveForward, camera.up).normalize();
        moveDelta.set(0, 0, 0);

        if (pressedKeys.has('w')) moveDelta.addScaledVector(moveForward, speed);
        if (pressedKeys.has('s')) moveDelta.addScaledVector(moveForward, -speed);
        if (pressedKeys.has('d')) moveDelta.addScaledVector(moveRight, speed);
        if (pressedKeys.has('a')) moveDelta.addScaledVector(moveRight, -speed);
        if (pressedKeys.has('e')) moveDelta.y += speed * 0.65;
        if (pressedKeys.has('q')) moveDelta.y -= speed * 0.65;

        camera.position.add(moveDelta);
        controls.target.add(moveDelta);
        needsAnother = true;
      }

      if (controls.enableDamping) {
        if (controls.update()) needsAnother = true;
      } else {
        controls.update();
      }

      composer.render();
      syncCanvasMetadata();

      const done = () => {
        renderBusy = false;
        if (needsAnother || renderDirty) requestRender();
      };
      if (isSoftwareGl) afterDraw(done);
      else done();
    });
  };

  triggerRender = requestRender;

  controls.addEventListener('start', () => {
    camTransitioning = false;
  });
  controls.addEventListener('change', () => {
    requestRender();
  });

  const WALK_KEYS = new Set(['w', 'a', 's', 'd', 'q', 'e', 'shift']);
  const onKeyDown = (e: KeyboardEvent) => {
    if (
      e.target instanceof HTMLInputElement ||
      e.target instanceof HTMLTextAreaElement ||
      e.target instanceof HTMLSelectElement
    ) {
      return;
    }
    const k = e.key.toLowerCase();
    if (WALK_KEYS.has(k)) {
      pressedKeys.add(k);
      requestRender();
    }
  };
  const onKeyUp = (e: KeyboardEvent) => {
    pressedKeys.delete(e.key.toLowerCase());
  };
  const onBlur = () => pressedKeys.clear();
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  const resizeObserver = new ResizeObserver(() => {
    if (disposed) return;
    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.setSize(Math.max(1, Math.floor(w / 2)), Math.max(1, Math.floor(h / 2)));
    viceFilmicPass.uniforms.uTexelSize.value.set(1 / w, 1 / h);
    requestRender();
  });
  resizeObserver.observe(container);

  builtShop.applyVisibilityAndLook(initialOptions, mats);
  applyLightingAndTheme(initialOptions);
  requestRender();

  return {
    updateOptions: (next) => {
      currentOptions = { ...next };
      tex.setShopName(next.shopName);
      builtShop.applyVisibilityAndLook(next, mats);
      applyLightingAndTheme(next);
      const metrics = builtShop.computeMetrics(next);
      requestRender();
      return metrics;
    },
    setCameraPreset: (cameraId) => {
      const preset = getTattooCameraPresetById(cameraId);
      activeCameraId = preset.id;
      targetCamPos.set(...preset.position);
      targetLookAt.set(...preset.target);
      targetFov = preset.fov;
      camTransitioning = true;
      requestRender();
    },
    focusStationCloseup: () => {
      activeCameraId = 'station_macro';
      targetCamPos.set(...TATTOO_STATION_INSPECT_CAMERA.position);
      targetLookAt.set(...TATTOO_STATION_INSPECT_CAMERA.target);
      targetFov = TATTOO_STATION_INSPECT_CAMERA.fov;
      camTransitioning = true;
      requestRender();
    },
    setWireframe: (enabled) => {
      mats.setWireframe(enabled);
      requestRender();
    },
    setShowScaleRef: (enabled) => {
      scaleFigures.visible = enabled;
      requestRender();
    },
    getVenueRoot: () => builtShop.root,
    dispose: () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      controls.dispose();
      scene.remove(builtShop.root);
      builtShop.dispose();
      scaleFigures.traverse((c) => {
        if ((c as THREE.Mesh).isMesh) {
          (c as THREE.Mesh).geometry.dispose();
          const m = (c as THREE.Mesh).material;
          if (Array.isArray(m)) m.forEach((x) => x.dispose());
          else m.dispose();
        }
      });
      mats.dispose();
      tex.dispose();
      skyDome.dispose();
      customEnv.dispose();
      viceFilmicPass.dispose();
      outputPass.dispose();
      bloomPass.dispose();
      composer.dispose();
      composerTarget.dispose();
      renderer.dispose();
    },
  };
}
