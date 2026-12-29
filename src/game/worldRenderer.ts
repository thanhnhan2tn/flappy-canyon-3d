import * as THREE from 'three';
import {
  BIOMES,
  blendBiomes,
  type BiomeDefinition,
  type RgbColor
} from './biomeSystem';
import { createBirdModel, type BirdVisualController } from './birdModel';
import {
  CAMERA_BACK_OFFSET,
  CAMERA_BASE_VFOV,
  CAMERA_LOOK_AHEAD_Z,
  PIPE_POOL_SIZE,
  WATER_Y,
  type ResolvedQuality
} from './constants';
import type { PipeData } from './pipeGenerator';
import {
  createProceduralTextures,
  type ProceduralTexturePack
} from './proceduralTextures';
import type { DyingStage, GamePhase } from './stateMachine';

interface PipeVisualSlot {
  group: THREE.Group;
  bottomShaft: THREE.Mesh;
  bottomFlange: THREE.Mesh;
  bottomJoint: THREE.Mesh;
  bottomElbow: THREE.Mesh;
  bottomAnchorArm: THREE.Mesh;
  topShaft: THREE.Mesh;
  topFlange: THREE.Mesh;
  topJoint: THREE.Mesh;
  topElbow: THREE.Mesh;
  topAnchorArm: THREE.Mesh;
  activePipeId: number;
}

interface FeatherParticle {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  rot: THREE.Euler;
  rotVel: THREE.Vector3;
  scale: number;
  life: number;
  maxLife: number;
}

interface SplashDrop {
  active: boolean;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
  scale: number;
  life: number;
  maxLife: number;
}

interface PropSlot {
  z: number;
  side: -1 | 1;
  offsetX: number;
  scale: number;
  rotY: number;
  seed: number;
}

export interface WorldRenderInput {
  phase: GamePhase;
  dyingStage: DyingStage;
  dyingTimer: number;
  birdY: number;
  birdZ: number;
  birdPitch: number;
  birdRoll: number;
  birdWingPhase: number;
  birdFlapTimer: number;
  pipes: readonly PipeData[];
  nextPipe: PipeData | null;
  targetBiomeIndex: number;
  radianceBoost: number;
  cameraShake: number;
  splatPipeZ: number;
  splatPipeY: number;
  dt: number;
  elapsed: number;
}

function setColorFromRgb(target: THREE.Color, rgb: RgbColor): void {
  target.setRGB(rgb.r, rgb.g, rgb.b);
}

/**
 * Computes dynamic vertical FOV so pipe openings and framing never clip across
 * 4:3 (iPad), 16:9, 19.5:9 (iPhone), 22:9 (narrow phones), and portrait viewports.
 */
export function computeDynamicFov(aspect: number): number {
  const safeAspect = Math.max(0.4, Math.min(3.2, aspect));
  const refAspect = 16 / 9;
  if (safeAspect >= refAspect) {
    // Ultra-wide screens (19.5:9 -> 22:9): preserve vertical gap clearance cleanly
    const extraWide = Math.min(1, (safeAspect - refAspect) / 0.9);
    return CAMERA_BASE_VFOV + extraWide * 5.0;
  }
  // Narrower / portrait screens: expand vertical FOV to preserve horizontal canyon width
  const refRad = THREE.MathUtils.degToRad(CAMERA_BASE_VFOV);
  const hfovAtRef = 2 * Math.atan(Math.tan(refRad / 2) * refAspect);
  const neededVfov = 2 * Math.atan(Math.tan(hfovAtRef / 2) / Math.max(0.85, safeAspect));
  return THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(neededVfov), CAMERA_BASE_VFOV, 76);
}

export class WorldRenderer {
  public readonly renderer: THREE.WebGLRenderer;
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;

  private readonly canvas: HTMLCanvasElement;
  private readonly textures: ProceduralTexturePack;
  private readonly bird: BirdVisualController;

  // Lighting & Sky
  private readonly sunLight: THREE.DirectionalLight;
  private readonly hemiLight: THREE.HemisphereLight;
  private readonly fog: THREE.Fog;
  private readonly skyMat: THREE.ShaderMaterial;
  private readonly skyDome: THREE.Mesh;

  // Water & Altitude Cue
  private readonly waterGroup: THREE.Group;
  private readonly waterMesh: THREE.Mesh;
  private readonly waterGeoHigh: THREE.PlaneGeometry;
  private readonly waterGeoLow: THREE.PlaneGeometry;
  private readonly waterMat: THREE.MeshStandardMaterial;
  private readonly waterUniforms = {
    uTime: { value: 0 },
    uWaveAmp: { value: 0.06 },
    uFresnelColor: { value: new THREE.Color(0xbce8df) }
  };
  private readonly foamMesh: THREE.Mesh;
  private readonly foamMat: THREE.MeshBasicMaterial;
  private readonly birdReflectionMesh: THREE.Mesh;
  private readonly birdReflectionMat: THREE.MeshBasicMaterial;

  // Target Pipe Guide Ring (#N rim highlight)
  private readonly guideGroup: THREE.Group;
  private readonly guideRingTop: THREE.Mesh;
  private readonly guideRingBottom: THREE.Mesh;
  private readonly guideHalo: THREE.Mesh;
  private readonly guideMat: THREE.MeshBasicMaterial;
  private readonly guideHaloMat: THREE.MeshBasicMaterial;

  // Pooled Pipes + Instanced Bolts
  private readonly pipeSlots: PipeVisualSlot[] = [];
  private readonly pipeMaterial: THREE.MeshStandardMaterial;
  private readonly pipeFlangeMaterial: THREE.MeshStandardMaterial;
  private readonly boltInstanced: THREE.InstancedMesh;
  private readonly maxBolts = PIPE_POOL_SIZE * 24;

  // Canyon Banks & Instanced Biome Props
  private readonly bankLeft: THREE.Mesh;
  private readonly bankRight: THREE.Mesh;
  private readonly bankMat: THREE.MeshStandardMaterial;
  private readonly cliffMat: THREE.MeshStandardMaterial;

  private readonly treeTrunksInst: THREE.InstancedMesh;
  private readonly treeCanopiesInst: THREE.InstancedMesh;
  private readonly willowFrondsInst: THREE.InstancedMesh;
  private readonly flowerStemsInst: THREE.InstancedMesh;
  private readonly flowerBloomsInst: THREE.InstancedMesh;
  private readonly cliffRocksInst: THREE.InstancedMesh;
  private readonly jungleArchesInst: THREE.InstancedMesh;
  private readonly lilyPadsInst: THREE.InstancedMesh;
  private readonly lotusFlowersInst: THREE.InstancedMesh;
  private readonly snowPeaksInst: THREE.InstancedMesh;
  private readonly snowCapsInst: THREE.InstancedMesh;

  private readonly treeSlots: PropSlot[] = [];
  private readonly flowerSlots: PropSlot[] = [];
  private readonly rockSlots: PropSlot[] = [];
  private readonly jungleSlots: PropSlot[] = [];
  private readonly lilySlots: PropSlot[] = [];
  private readonly peakSlots: PropSlot[] = [];

  // Landmark & Atmospheric Feature Groups
  private readonly leftWaterfallGroup: THREE.Group;
  private readonly rightWaterfallGroup: THREE.Group;
  private readonly waterfallMat: THREE.MeshBasicMaterial;
  private readonly stoneBridgeGroup: THREE.Group;
  private readonly godRaysGroup: THREE.Group;
  private readonly godRayMat: THREE.MeshBasicMaterial;
  private readonly singleRainbowMesh: THREE.Mesh;
  private readonly singleRainbowMat: THREE.MeshBasicMaterial;
  private readonly doubleRainbowMesh: THREE.Mesh;
  private readonly doubleRainbowMat: THREE.MeshBasicMaterial;

  // Pooled Wildlife
  private readonly deerGroup: THREE.Group;
  private readonly bearGroup: THREE.Group;
  private readonly parrotGroups: THREE.Group[] = [];
  private readonly swanGroups: THREE.Group[] = [];
  private readonly flockGroups: THREE.Group[] = [];

  // Pooled Effects (Feather Burst + Water Splash)
  private readonly featherInst: THREE.InstancedMesh;
  private readonly feathers: FeatherParticle[] = [];
  private readonly splashRing: THREE.Mesh;
  private readonly splashRingMat: THREE.MeshBasicMaterial;
  private readonly splashDropsInst: THREE.InstancedMesh;
  private readonly splashDrops: SplashDrop[] = [];
  private splashAge = -1;
  private splashOrigin = new THREE.Vector3();

  // Reusable math temporaries (zero per-frame allocations)
  private readonly dummy = new THREE.Object3D();
  private readonly tempVec = new THREE.Vector3();
  private readonly lookTarget = new THREE.Vector3(0, 5.2, -20);
  private readonly camPos = new THREE.Vector3(0, 6.2, 7.4);

  // Smooth biome interpolation state
  private currentBiome: BiomeDefinition;
  private currentBiomeFloat = 0;
  private currentQuality: ResolvedQuality = 'high';
  private contextLost = false;
  private disposed = false;

  constructor(container: HTMLElement, quality: ResolvedQuality = 'high') {
    this.currentQuality = quality;
    this.currentBiome = { ...BIOMES[0] };

    this.renderer = new THREE.WebGLRenderer({
      antialias: quality !== 'low',
      powerPreference: 'high-performance',
      alpha: false,
      preserveDrawingBuffer: false
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = quality === 'high';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.canvas = this.renderer.domElement;
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.canvas.style.touchAction = 'none';
    container.appendChild(this.canvas);

    this.canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.canvas.addEventListener('webglcontextrestored', this.handleContextRestored, false);

    this.scene = new THREE.Scene();
    this.fog = new THREE.Fog(0xbce8df, 24, 92);
    this.scene.fog = this.fog;

    this.camera = new THREE.PerspectiveCamera(CAMERA_BASE_VFOV, 16 / 9, 0.2, 220);
    this.camera.position.copy(this.camPos);

    this.textures = createProceduralTextures();

    // Lighting
    this.hemiLight = new THREE.HemisphereLight(0xb6e8ff, 0x3f7a4a, 1.05);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.85);
    this.sunLight.position.set(16, 28, 12);
    this.sunLight.castShadow = quality === 'high';
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 75;
    this.sunLight.shadow.camera.left = -20;
    this.sunLight.shadow.camera.right = 20;
    this.sunLight.shadow.camera.top = 20;
    this.sunLight.shadow.camera.bottom = -20;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    // Gradient Sky Dome (custom shader for buttery-smooth biome color lerping)
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x4eaee8) },
        uHorizonColor: { value: new THREE.Color(0xdaf3ff) },
        uSunDir: { value: new THREE.Vector3(0.32, 0.42, -0.85).normalize() }
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y * 1.35 + 0.08, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.65));
          float sunDot = max(dot(normalize(vWorldDir), uSunDir), 0.0);
          col += vec3(1.0, 0.96, 0.82) * pow(sunDot, 28.0) * 0.28;
          col += vec3(1.0, 0.98, 0.9) * pow(sunDot, 180.0) * 0.42;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(165, 24, 16), this.skyMat);
    this.scene.add(this.skyDome);

    // Bird Model
    this.bird = createBirdModel(this.textures.birdPlush);
    this.scene.add(this.bird.root);

    // River Water + Rapids Foam + Bird Reflection Altitude Cue
    this.waterGroup = new THREE.Group();
    this.scene.add(this.waterGroup);

    this.waterMat = new THREE.MeshStandardMaterial({
      color: 0x28b8a0,
      map: this.textures.waterRipple,
      roughness: 0.16,
      metalness: 0.2,
      emissive: 0x0a3e40,
      emissiveIntensity: 0.24
    });
    this.waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.waterUniforms.uTime;
      shader.uniforms.uWaveAmp = this.waterUniforms.uWaveAmp;
      shader.uniforms.uFresnelColor = this.waterUniforms.uFresnelColor;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uTime;
uniform float uWaveAmp;
varying vec2 vWaterPos;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
vWaterPos = position.xy;
float w1 = sin(position.x * 0.45 + uTime * 2.1);
float w2 = cos(position.y * 0.35 - uTime * 2.6 + position.x * 0.18);
transformed.z += (w1 + w2) * uWaveAmp;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uTime;
uniform vec3 uFresnelColor;
varying vec2 vWaterPos;`
        )
        .replace(
          '#include <opaque_fragment>',
          `vec3 viewDirW = normalize(vViewPosition);
float fresnel = pow(clamp(1.0 - max(dot(normalize(normal), viewDirW), 0.0), 0.0, 1.0), 3.2);
float g1 = sin(vWaterPos.x * 1.15 + vWaterPos.y * 0.22 + uTime * 1.8);
float g2 = sin(vWaterPos.x * 0.68 - vWaterPos.y * 0.34 - uTime * 2.3 + g1 * 1.4);
float g3 = cos(vWaterPos.y * 0.16 + vWaterPos.x * 0.42 + uTime * 1.5);
float spark = pow(clamp(g1 * g2 * 0.5 + g3 * 0.5, 0.0, 1.0), 10.0) * 0.16;
outgoingLight = mix(outgoingLight, uFresnelColor, fresnel * 0.20) + vec3(1.0, 0.98, 0.88) * spark;
#include <opaque_fragment>`
        );
    };
    this.waterGeoHigh = new THREE.PlaneGeometry(76, 220, 24, 80);
    this.waterGeoLow = new THREE.PlaneGeometry(76, 220, 1, 1);
    this.waterUniforms.uWaveAmp.value = quality === 'low' ? 0 : 0.06;
    this.waterMesh = new THREE.Mesh(
      quality === 'low' ? this.waterGeoLow : this.waterGeoHigh,
      this.waterMat
    );
    this.waterMesh.rotation.x = -Math.PI / 2;
    this.waterMesh.position.set(0, WATER_Y, -55);
    this.waterMesh.receiveShadow = true;
    this.waterGroup.add(this.waterMesh);

    this.foamMat = new THREE.MeshBasicMaterial({
      map: this.textures.waterFoam,
      transparent: true,
      opacity: 0.18,
      depthWrite: false
    });
    this.foamMesh = new THREE.Mesh(new THREE.PlaneGeometry(24, 210), this.foamMat);
    this.foamMesh.rotation.x = -Math.PI / 2;
    this.foamMesh.position.set(0, WATER_Y + 0.03, -55);
    this.waterGroup.add(this.foamMesh);

    this.birdReflectionMat = new THREE.MeshBasicMaterial({
      map: this.textures.birdShadowGlow,
      color: 0xffe44d,
      transparent: true,
      opacity: 0.94,
      depthWrite: false
    });
    this.birdReflectionMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.4), this.birdReflectionMat);
    this.birdReflectionMesh.rotation.x = -Math.PI / 2;
    this.birdReflectionMesh.position.set(0, WATER_Y + 0.07, -4.4);
    this.scene.add(this.birdReflectionMesh);

    // Target Pipe #N Pale-Gold Mouth Rim Highlight / Guide Ring
    this.guideGroup = new THREE.Group();
    this.guideMat = new THREE.MeshBasicMaterial({
      color: 0xfff099,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });
    this.guideHaloMat = new THREE.MeshBasicMaterial({
      map: this.textures.softGlow,
      color: 0xffe878,
      transparent: true,
      opacity: 0.09,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const ringGeo = new THREE.TorusGeometry(1.56, 0.085, 10, 28);
    this.guideRingTop = new THREE.Mesh(ringGeo, this.guideMat);
    this.guideRingTop.rotation.x = Math.PI / 2;
    this.guideRingBottom = new THREE.Mesh(ringGeo, this.guideMat);
    this.guideRingBottom.rotation.x = Math.PI / 2;
    this.guideHalo = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), this.guideHaloMat);
    this.guideGroup.add(this.guideRingTop, this.guideRingBottom, this.guideHalo);
    this.scene.add(this.guideGroup);

    // Pooled Glossy Emerald Pipes with Flanges, Joints, Bolts & L-Elbows
    this.pipeMaterial = new THREE.MeshStandardMaterial({
      color: 0x22d46e,
      map: this.textures.pipeColor,
      bumpMap: this.textures.pipeBump,
      bumpScale: 0.03,
      roughness: 0.16,
      metalness: 0.24,
      emissive: 0x0b4222,
      emissiveIntensity: 0.22
    });
    this.pipeFlangeMaterial = new THREE.MeshStandardMaterial({
      color: 0x2ee67b,
      map: this.textures.pipeColor,
      roughness: 0.14,
      metalness: 0.28,
      emissive: 0x0e4f29,
      emissiveIntensity: 0.24
    });
    this.initPipePool();

    const boltGeo = new THREE.CylinderGeometry(0.068, 0.068, 0.14, 6);
    const boltMat = new THREE.MeshStandardMaterial({
      color: 0xb7f2c9,
      roughness: 0.25,
      metalness: 0.72
    });
    this.boltInstanced = new THREE.InstancedMesh(boltGeo, boltMat, this.maxBolts);
    this.boltInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.boltInstanced.frustumCulled = false;
    this.scene.add(this.boltInstanced);

    // Continuous Riverbanks & Sloped Canyon Walls
    this.bankMat = new THREE.MeshStandardMaterial({
      color: 0x5cc452,
      map: this.textures.grassBank,
      roughness: 0.86,
      metalness: 0.0
    });
    this.cliffMat = new THREE.MeshStandardMaterial({
      color: 0x6e766b,
      map: this.textures.rockMoss,
      roughness: 0.92,
      metalness: 0.02
    });
    const bankGeo = new THREE.BoxGeometry(28, 12, 220);
    this.bankLeft = new THREE.Mesh(bankGeo, this.bankMat);
    this.bankRight = new THREE.Mesh(bankGeo, this.bankMat);
    this.bankLeft.rotation.z = -0.22;
    this.bankRight.rotation.z = 0.22;
    this.bankLeft.position.set(-22, -1.6, -55);
    this.bankRight.position.set(22, -1.6, -55);
    this.scene.add(this.bankLeft, this.bankRight);

    // Instanced Biome Props
    const trunkGeo = new THREE.CylinderGeometry(0.26, 0.42, 4.4, 7);
    const trunkMat = new THREE.MeshStandardMaterial({
      color: 0x6c4c2f,
      map: this.textures.bark,
      roughness: 0.92
    });
    const canopyGeo = new THREE.DodecahedronGeometry(2.1, 1);
    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x39a342,
      roughness: 0.82
    });
    this.treeTrunksInst = new THREE.InstancedMesh(trunkGeo, trunkMat, 48);
    this.treeCanopiesInst = new THREE.InstancedMesh(canopyGeo, canopyMat, 48);
    this.treeTrunksInst.frustumCulled = false;
    this.treeCanopiesInst.frustumCulled = false;
    this.scene.add(this.treeTrunksInst, this.treeCanopiesInst);

    // Drooping willow fronds (4 per tree canopy) weighted by biome.willows
    const frondGeo = new THREE.PlaneGeometry(0.18, 2.3);
    const frondMat = new THREE.MeshStandardMaterial({
      color: 0x359a3e,
      roughness: 0.84,
      side: THREE.DoubleSide
    });
    this.willowFrondsInst = new THREE.InstancedMesh(frondGeo, frondMat, 48 * 4);
    this.willowFrondsInst.frustumCulled = false;
    this.scene.add(this.willowFrondsInst);

    const stemGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.6, 5);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x389c3b, roughness: 0.85 });
    const bloomGeo = new THREE.OctahedronGeometry(0.24, 0);
    const bloomMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });
    this.flowerStemsInst = new THREE.InstancedMesh(stemGeo, stemMat, 64);
    this.flowerBloomsInst = new THREE.InstancedMesh(bloomGeo, bloomMat, 64);
    this.flowerStemsInst.frustumCulled = false;
    this.flowerBloomsInst.frustumCulled = false;
    const flowerPalette = [0xffe04a, 0xff7da8, 0xffffff, 0x9ce2ff, 0xffa748];
    const tmpCol = new THREE.Color();
    for (let i = 0; i < 64; i++) {
      tmpCol.setHex(flowerPalette[i % flowerPalette.length]);
      this.flowerBloomsInst.setColorAt(i, tmpCol);
    }
    this.scene.add(this.flowerStemsInst, this.flowerBloomsInst);

    const cliffRockGeo = new THREE.DodecahedronGeometry(3.4, 1);
    this.cliffRocksInst = new THREE.InstancedMesh(cliffRockGeo, this.cliffMat, 42);
    this.cliffRocksInst.frustumCulled = false;
    this.scene.add(this.cliffRocksInst);

    // Ancient Jungle Overhead Canopy Arches (Biome 3)
    const archGeo = new THREE.TorusGeometry(11.5, 1.35, 7, 18, Math.PI);
    const jungleArchMat = new THREE.MeshStandardMaterial({
      color: 0x3b6636,
      map: this.textures.bark,
      roughness: 0.9
    });
    this.jungleArchesInst = new THREE.InstancedMesh(archGeo, jungleArchMat, 14);
    this.jungleArchesInst.frustumCulled = false;
    this.scene.add(this.jungleArchesInst);

    // Alpine Lake Lily Pads + White Lotus Flowers (Biome 4)
    const padGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.06, 10);
    const padMat = new THREE.MeshStandardMaterial({ color: 0x2fa652, roughness: 0.65 });
    const lotusGeo = new THREE.ConeGeometry(0.32, 0.28, 7);
    const lotusMat = new THREE.MeshStandardMaterial({
      color: 0xfff8f2,
      emissive: 0x332222,
      emissiveIntensity: 0.15,
      roughness: 0.45
    });
    this.lilyPadsInst = new THREE.InstancedMesh(padGeo, padMat, 36);
    this.lotusFlowersInst = new THREE.InstancedMesh(lotusGeo, lotusMat, 36);
    this.lilyPadsInst.frustumCulled = false;
    this.lotusFlowersInst.frustumCulled = false;
    this.scene.add(this.lilyPadsInst, this.lotusFlowersInst);

    // Distant Snow-Capped Alpine Peaks (Biome 4, 5)
    const peakGeo = new THREE.ConeGeometry(16, 36, 6);
    const peakMat = new THREE.MeshStandardMaterial({ color: 0x5c758a, roughness: 0.92 });
    const capGeo = new THREE.ConeGeometry(7.2, 14, 6);
    const capMat = new THREE.MeshStandardMaterial({ color: 0xf4faff, roughness: 0.65 });
    this.snowPeaksInst = new THREE.InstancedMesh(peakGeo, peakMat, 12);
    this.snowCapsInst = new THREE.InstancedMesh(capGeo, capMat, 12);
    this.snowPeaksInst.frustumCulled = false;
    this.snowCapsInst.frustumCulled = false;
    this.scene.add(this.snowPeaksInst, this.snowCapsInst);

    this.initPropSlots();

    // Landmarks: Waterfalls, Stone Arch Bridge, God Rays, Single & Double Rainbows
    this.waterfallMat = new THREE.MeshBasicMaterial({
      map: this.textures.waterfallStream,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.leftWaterfallGroup = this.buildWaterfall(-1);
    this.rightWaterfallGroup = this.buildWaterfall(1);
    this.scene.add(this.leftWaterfallGroup, this.rightWaterfallGroup);

    this.stoneBridgeGroup = this.buildStoneBridge();
    this.scene.add(this.stoneBridgeGroup);

    this.godRayMat = new THREE.MeshBasicMaterial({
      map: this.textures.softGlow,
      color: 0xfff3b8,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    this.godRaysGroup = this.buildGodRays();
    this.scene.add(this.godRaysGroup);

    this.singleRainbowMat = new THREE.MeshBasicMaterial({
      map: this.textures.rainbowSingle,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    this.singleRainbowMesh = new THREE.Mesh(new THREE.PlaneGeometry(58, 28), this.singleRainbowMat);
    this.scene.add(this.singleRainbowMesh);

    this.doubleRainbowMat = new THREE.MeshBasicMaterial({
      map: this.textures.rainbowDouble,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false
    });
    this.doubleRainbowMesh = new THREE.Mesh(new THREE.PlaneGeometry(68, 34), this.doubleRainbowMat);
    this.scene.add(this.doubleRainbowMesh);

    // Pooled Stylized Wildlife
    this.deerGroup = this.buildStylizedDeer();
    this.bearGroup = this.buildStylizedBear();
    this.scene.add(this.deerGroup, this.bearGroup);

    const parrotColors = [0xff4444, 0x22c8ff, 0x4be05c, 0xffb822];
    for (let i = 0; i < 4; i++) {
      const p = this.buildStylizedFlyingBird(parrotColors[i], 0.42);
      this.parrotGroups.push(p);
      this.scene.add(p);
    }

    for (let i = 0; i < 4; i++) {
      const s = this.buildStylizedSwan();
      this.swanGroups.push(s);
      this.scene.add(s);
    }

    const flockColors = [0xff6b8b, 0x52d6ff, 0xffe04a, 0x76f082, 0xc98eff, 0xff9d42];
    for (let i = 0; i < 6; i++) {
      const fb = this.buildStylizedFlyingBird(flockColors[i], 0.28);
      this.flockGroups.push(fb);
      this.scene.add(fb);
    }

    // Pooled Instanced Golden Feather Burst (32 feathers)
    const featherGeo = new THREE.PlaneGeometry(0.32, 0.16);
    const featherMat = new THREE.MeshStandardMaterial({
      color: 0xffe045,
      emissive: 0x5c3e00,
      emissiveIntensity: 0.24,
      roughness: 0.55,
      side: THREE.DoubleSide
    });
    this.featherInst = new THREE.InstancedMesh(featherGeo, featherMat, 32);
    this.featherInst.frustumCulled = false;
    this.scene.add(this.featherInst);
    for (let i = 0; i < 32; i++) {
      this.feathers.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        rot: new THREE.Euler(),
        rotVel: new THREE.Vector3(),
        scale: 1,
        life: 0,
        maxLife: 1.2
      });
    }

    // Pooled Water Splash Ring + Droplets
    this.splashRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    this.splashRing = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.95, 24), this.splashRingMat);
    this.splashRing.rotation.x = -Math.PI / 2;
    this.splashRing.visible = false;
    this.scene.add(this.splashRing);

    const dropGeo = new THREE.SphereGeometry(0.14, 6, 6);
    const dropMat = new THREE.MeshBasicMaterial({ color: 0xe6fbff });
    this.splashDropsInst = new THREE.InstancedMesh(dropGeo, dropMat, 22);
    this.splashDropsInst.frustumCulled = false;
    this.scene.add(this.splashDropsInst);
    for (let i = 0; i < 22; i++) {
      this.splashDrops.push({
        active: false,
        pos: new THREE.Vector3(),
        vel: new THREE.Vector3(),
        scale: 1,
        life: 0,
        maxLife: 0.85
      });
    }

    this.resize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
  }

  private initPipePool(): void {
    const shaftGeo = new THREE.CylinderGeometry(1.25, 1.25, 1, 20);
    const flangeGeo = new THREE.CylinderGeometry(1.48, 1.48, 0.72, 20);
    const jointGeo = new THREE.CylinderGeometry(1.36, 1.36, 0.34, 20);
    const elbowGeo = new THREE.TorusGeometry(2.15, 1.18, 12, 16, Math.PI / 2);
    const armGeo = new THREE.CylinderGeometry(1.16, 1.16, 36.0, 14);
    armGeo.rotateZ(Math.PI / 2);

    for (let i = 0; i < PIPE_POOL_SIZE; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const bottomShaft = new THREE.Mesh(shaftGeo, this.pipeMaterial);
      const bottomFlange = new THREE.Mesh(flangeGeo, this.pipeFlangeMaterial);
      const bottomJoint = new THREE.Mesh(jointGeo, this.pipeFlangeMaterial);
      const bottomElbow = new THREE.Mesh(elbowGeo, this.pipeMaterial);
      const bottomAnchorArm = new THREE.Mesh(armGeo, this.pipeMaterial);

      const topShaft = new THREE.Mesh(shaftGeo, this.pipeMaterial);
      const topFlange = new THREE.Mesh(flangeGeo, this.pipeFlangeMaterial);
      const topJoint = new THREE.Mesh(jointGeo, this.pipeFlangeMaterial);
      const topElbow = new THREE.Mesh(elbowGeo, this.pipeMaterial);
      const topAnchorArm = new THREE.Mesh(armGeo, this.pipeMaterial);

      bottomShaft.castShadow = true;
      topShaft.castShadow = true;
      bottomFlange.castShadow = true;
      topFlange.castShadow = true;

      group.add(
        bottomShaft,
        bottomFlange,
        bottomJoint,
        bottomElbow,
        bottomAnchorArm,
        topShaft,
        topFlange,
        topJoint,
        topElbow,
        topAnchorArm
      );
      this.scene.add(group);

      this.pipeSlots.push({
        group,
        bottomShaft,
        bottomFlange,
        bottomJoint,
        bottomElbow,
        bottomAnchorArm,
        topShaft,
        topFlange,
        topJoint,
        topElbow,
        topAnchorArm,
        activePipeId: -1
      });
    }
  }

  private initPropSlots(): void {
    const pushSlots = (arr: PropSlot[], count: number, span: number, minX: number, maxX: number) => {
      for (let i = 0; i < count; i++) {
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        const hash = Math.sin(i * 12.9898 + count * 78.233) * 43758.5453;
        const frac = hash - Math.floor(hash);
        arr.push({
          z: 10 - (i / count) * span,
          side,
          offsetX: minX + frac * (maxX - minX),
          scale: 0.78 + ((i * 37) % 100) / 160,
          rotY: frac * Math.PI * 2,
          seed: frac
        });
      }
    };

    pushSlots(this.treeSlots, 48, 145, 0.8, 7.5);
    pushSlots(this.flowerSlots, 64, 130, 0.1, 4.2);
    pushSlots(this.rockSlots, 42, 150, 0.6, 6.2);
    pushSlots(this.jungleSlots, 14, 155, 0, 0);
    pushSlots(this.lilySlots, 36, 130, 2.8, 9.5);
    pushSlots(this.peakSlots, 12, 160, 20, 38);
  }

  private buildWaterfall(side: -1 | 1): THREE.Group {
    const g = new THREE.Group();
    const sheetGeo = new THREE.PlaneGeometry(5.8, 22);
    const sheet = new THREE.Mesh(sheetGeo, this.waterfallMat);
    sheet.position.set(0, 10.5, 0);
    sheet.rotation.y = side === -1 ? Math.PI * 0.36 : -Math.PI * 0.36;
    g.add(sheet);

    const sheet2 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 15), this.waterfallMat);
    sheet2.position.set(side * -1.4, 7.2, -3.5);
    sheet2.rotation.y = side === -1 ? Math.PI * 0.42 : -Math.PI * 0.42;
    g.add(sheet2);

    const mistMat = new THREE.MeshBasicMaterial({
      map: this.textures.softGlow,
      color: 0xe6fbff,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 5.2), mistMat);
    mist.position.set(side * -1.2, 1.4, 0.4);
    g.add(mist);

    return g;
  }

  private buildStoneBridge(): THREE.Group {
    const g = new THREE.Group();
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: 0x858a82,
      map: this.textures.rockMoss,
      roughness: 0.9
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(26, 1.3, 3.8), bridgeMat);
    deck.position.set(0, 15.2, 0);
    g.add(deck);

    const arch = new THREE.Mesh(new THREE.TorusGeometry(9.2, 1.35, 8, 18, Math.PI), bridgeMat);
    arch.position.set(0, 6.2, 0);
    g.add(arch);

    const parapetL = new THREE.Mesh(new THREE.BoxGeometry(26, 0.9, 0.55), bridgeMat);
    parapetL.position.set(0, 16.2, 1.65);
    const parapetR = parapetL.clone();
    parapetR.position.z = -1.65;
    g.add(parapetL, parapetR);
    return g;
  }

  private buildGodRays(): THREE.Group {
    const g = new THREE.Group();
    const rayGeo = new THREE.PlaneGeometry(4.8, 28);
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(rayGeo, this.godRayMat);
      m.position.set(-7 + i * 2.8, 10.5, -16 - i * 11);
      m.rotation.z = -0.38;
      m.rotation.y = 0.25;
      g.add(m);
    }
    return g;
  }

  private buildStylizedDeer(): THREE.Group {
    const g = new THREE.Group();
    const fur = new THREE.MeshStandardMaterial({ color: 0xb97b43, roughness: 0.85 });
    const lightFur = new THREE.MeshStandardMaterial({ color: 0xedd3ad, roughness: 0.85 });
    const antlerMat = new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.8 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.72, 1.55), fur);
    body.position.set(0, 1.18, 0);
    g.add(body);

    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.85, 0.42), fur);
    neck.position.set(0, 1.72, -0.58);
    neck.rotation.x = 0.25;
    g.add(neck);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.38, 0.62), lightFur);
    head.position.set(0, 2.15, -0.78);
    g.add(head);

    const legGeo = new THREE.CylinderGeometry(0.08, 0.06, 0.95, 6);
    const legOffsets: Array<[number, number]> = [
      [-0.28, -0.52],
      [0.28, -0.52],
      [-0.28, 0.52],
      [0.28, 0.52]
    ];
    for (const [lx, lz] of legOffsets) {
      const leg = new THREE.Mesh(legGeo, fur);
      leg.position.set(lx, 0.48, lz);
      g.add(leg);
    }

    const antlerGeo = new THREE.CylinderGeometry(0.03, 0.04, 0.58, 5);
    const aL = new THREE.Mesh(antlerGeo, antlerMat);
    aL.position.set(-0.16, 2.52, -0.74);
    aL.rotation.z = 0.35;
    const aR = new THREE.Mesh(antlerGeo, antlerMat);
    aR.position.set(0.16, 2.52, -0.74);
    aR.rotation.z = -0.35;
    g.add(aL, aR);

    g.scale.setScalar(1.25);
    return g;
  }

  private buildStylizedBear(): THREE.Group {
    const g = new THREE.Group();
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.75, 1),
      this.cliffMat
    );
    rock.scale.set(1.2, 0.72, 1.1);
    rock.position.y = 0.45;
    g.add(rock);

    const fur = new THREE.MeshStandardMaterial({ color: 0x6b4328, roughness: 0.88 });
    const snoutMat = new THREE.MeshStandardMaterial({ color: 0xb98c65, roughness: 0.85 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), fur);
    body.scale.set(0.95, 0.88, 1.32);
    body.position.set(0, 1.95, 0);
    g.add(body);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 10, 8), fur);
    head.position.set(0, 2.38, -0.98);
    g.add(head);

    const snout = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), snoutMat);
    snout.position.set(0, 2.26, -1.45);
    g.add(snout);

    const earGeo = new THREE.SphereGeometry(0.16, 6, 6);
    const eL = new THREE.Mesh(earGeo, fur);
    eL.position.set(-0.34, 2.82, -0.92);
    const eR = eL.clone();
    eR.position.x = 0.34;
    g.add(eL, eR);

    g.scale.setScalar(1.2);
    return g;
  }

  private buildStylizedSwan(): THREE.Group {
    const g = new THREE.Group();
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfbfdff, roughness: 0.45 });
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xff7e22, roughness: 0.4 });

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), whiteMat);
    body.scale.set(0.85, 0.58, 1.38);
    body.position.y = 0.25;
    g.add(body);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.95, 7), whiteMat);
    neck.position.set(0, 0.78, -0.58);
    neck.rotation.x = 0.22;
    g.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 8, 6), whiteMat);
    head.position.set(0, 1.24, -0.7);
    g.add(head);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.24, 5), beakMat);
    beak.position.set(0, 1.2, -0.92);
    beak.rotation.x = -Math.PI / 2;
    g.add(beak);

    return g;
  }

  private buildStylizedFlyingBird(hexColor: number, scale: number): THREE.Group {
    const g = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: hexColor, roughness: 0.55 });
    const body = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.1, 6), mat);
    body.rotation.x = -Math.PI / 2;
    g.add(body);

    const wingGeo = new THREE.BoxGeometry(1.1, 0.08, 0.42);
    const leftWing = new THREE.Mesh(wingGeo, mat);
    leftWing.position.set(-0.55, 0.04, 0);
    leftWing.name = 'leftWing';
    const rightWing = new THREE.Mesh(wingGeo, mat);
    rightWing.position.set(0.55, 0.04, 0);
    rightWing.name = 'rightWing';
    g.add(leftWing, rightWing);
    g.scale.setScalar(scale);
    return g;
  }

  public setQuality(quality: ResolvedQuality): void {
    if (this.currentQuality === quality) return;
    this.currentQuality = quality;
    this.renderer.shadowMap.enabled = quality === 'high';
    this.sunLight.castShadow = quality === 'high';
    this.waterMesh.geometry = quality === 'low' ? this.waterGeoLow : this.waterGeoHigh;
    this.waterUniforms.uWaveAmp.value = quality === 'low' ? 0 : 0.06;
    const rect = this.canvas.parentElement?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      this.resize(rect.width, rect.height);
    }
  }

  public resize(width: number, height: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    const dprCap =
      this.currentQuality === 'low' ? 1.15 : this.currentQuality === 'medium' ? 1.45 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);

    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.fov = computeDynamicFov(aspect);
    this.camera.updateProjectionMatrix();
  }

  public isContextLost(): boolean {
    return this.contextLost;
  }

  public getDrawCalls(): number {
    return this.renderer.info.render.calls;
  }

  public triggerFeatherBurst(x: number, y: number, z: number): void {
    for (let i = 0; i < this.feathers.length; i++) {
      const f = this.feathers[i];
      const angle = (i / this.feathers.length) * Math.PI * 2 + (i % 3) * 0.25;
      const elev = ((i % 7) - 3) * 0.24;
      const speed = 3.2 + (i % 5) * 1.45;
      f.active = true;
      f.pos.set(x + Math.cos(angle) * 0.22, y + Math.sin(angle) * 0.22, z + 0.15);
      f.vel.set(
        Math.cos(angle) * speed,
        Math.sin(angle) * speed * 0.85 + 2.8 + elev * 3,
        1.6 + (i % 4) * 0.9
      );
      f.rot.set(angle, elev, i);
      f.rotVel.set(6 + (i % 4), 8 + (i % 3), 7);
      f.scale = 0.8 + (i % 4) * 0.22;
      f.life = 0;
      f.maxLife = 1.05 + (i % 5) * 0.14;
    }
  }

  public triggerWaterSplash(x: number, z: number): void {
    this.splashAge = 0;
    this.splashOrigin.set(x, WATER_Y + 0.08, z);
    this.splashRing.visible = true;
    this.splashRing.position.set(x, WATER_Y + 0.08, z);

    for (let i = 0; i < this.splashDrops.length; i++) {
      const d = this.splashDrops[i];
      const ang = (i / this.splashDrops.length) * Math.PI * 2;
      const spd = 2.0 + (i % 5) * 0.72;
      d.active = true;
      d.pos.set(x, WATER_Y + 0.15, z);
      d.vel.set(Math.cos(ang) * spd, 4.8 + (i % 4) * 1.25, Math.sin(ang) * spd);
      d.scale = 0.7 + (i % 3) * 0.35;
      d.life = 0;
      d.maxLife = 0.65 + (i % 4) * 0.1;
    }
  }

  public triggerSkimSpray(z: number): void {
    let spawned = 0;
    for (let i = 0; i < this.splashDrops.length && spawned < 6; i++) {
      const d = this.splashDrops[i];
      if (d.active) continue;
      const side = spawned % 2 === 0 ? -1 : 1;
      const spread = 1.1 + (spawned % 3) * 0.55;
      d.active = true;
      d.pos.set(side * 0.25, WATER_Y + 0.12, z - 0.15);
      d.vel.set(side * spread, 2.5 + (spawned % 3) * 0.65, 2.2 + (spawned % 2) * 0.8);
      d.scale = 0.42 + (spawned % 3) * 0.12;
      d.life = 0;
      d.maxLife = 0.38;
      spawned += 1;
    }
  }

  public resetEffects(biomeIndex = 0, radianceBoost = 0): void {
    this.splashAge = -1;
    this.splashRing.visible = false;
    for (const f of this.feathers) f.active = false;
    for (const d of this.splashDrops) d.active = false;
    this.bird.resetVisual();
    this.snapBiome(biomeIndex, radianceBoost);
    this.hideUnusedEffects();
  }

  public snapBiome(biomeIndex: number, radianceBoost = 0): void {
    const idx = Math.max(0, Math.min(BIOMES.length - 1, Math.floor(biomeIndex)));
    this.currentBiomeFloat = idx;
    this.currentBiome = blendBiomes(BIOMES[idx], BIOMES[idx], 0, radianceBoost);
    this.applyBiomeVisuals(this.currentBiome);
  }

  private hideUnusedEffects(): void {
    this.dummy.position.set(0, -500, 0);
    this.dummy.scale.set(0.001, 0.001, 0.001);
    this.dummy.updateMatrix();
    for (let i = 0; i < this.feathers.length; i++) {
      this.featherInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.featherInst.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < this.splashDrops.length; i++) {
      this.splashDropsInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.splashDropsInst.instanceMatrix.needsUpdate = true;
  }

  private applyBiomeVisuals(b: BiomeDefinition): void {
    setColorFromRgb(this.skyMat.uniforms.uTopColor.value as THREE.Color, b.skyTop);
    setColorFromRgb(this.skyMat.uniforms.uHorizonColor.value as THREE.Color, b.skyHorizon);

    setColorFromRgb(this.fog.color, b.fogColor);
    this.fog.near = b.fogNear;
    this.fog.far = b.fogFar;

    setColorFromRgb(this.waterMat.color, b.waterShallow);
    setColorFromRgb(this.waterMat.emissive, b.waterDeep);
    setColorFromRgb(this.waterUniforms.uFresnelColor.value, b.fogColor);
    this.foamMat.opacity = 0.08 + b.waterFoam * 0.56;

    setColorFromRgb(this.sunLight.color, b.sunColor);
    this.sunLight.intensity = b.sunIntensity;
    setColorFromRgb(this.hemiLight.color, b.hemiSky);
    setColorFromRgb(this.hemiLight.groundColor, b.hemiGround);
    this.hemiLight.intensity = b.hemiIntensity;

    setColorFromRgb(this.bankMat.color, b.bankGrass);
    setColorFromRgb(this.cliffMat.color, b.cliffRock);

    this.singleRainbowMat.opacity = b.singleRainbow * 0.82;
    this.singleRainbowMesh.visible = b.singleRainbow > 0.03;

    this.doubleRainbowMat.opacity = b.doubleRainbow * 0.9;
    this.doubleRainbowMesh.visible = b.doubleRainbow > 0.03;

    this.godRayMat.opacity = b.godRays * 0.34;
    this.godRaysGroup.visible = b.godRays > 0.04;

    this.leftWaterfallGroup.visible = b.leftWaterfall > 0.08;
    this.rightWaterfallGroup.visible = b.rightWaterfall > 0.08;
    this.stoneBridgeGroup.visible = b.stoneBridge > 0.08;
    this.deerGroup.visible = b.deer > 0.1;
    this.bearGroup.visible = b.brownBear > 0.1;
  }

  public render(input: WorldRenderInput): void {
    if (this.disposed || this.contextLost) return;

    // 1. Smoothly lerp biome visuals toward targetBiomeIndex
    const targetIdx = Math.max(0, Math.min(BIOMES.length - 1, input.targetBiomeIndex));
    const lerpRate = Math.min(1, input.dt * 1.45);
    this.currentBiomeFloat += (targetIdx - this.currentBiomeFloat) * lerpRate;
    const lowIdx = Math.max(0, Math.min(BIOMES.length - 1, Math.floor(this.currentBiomeFloat)));
    const highIdx = Math.max(0, Math.min(BIOMES.length - 1, Math.ceil(this.currentBiomeFloat)));
    const frac = this.currentBiomeFloat - lowIdx;
    this.currentBiome = blendBiomes(BIOMES[lowIdx], BIOMES[highIdx], frac, input.radianceBoost);
    this.applyBiomeVisuals(this.currentBiome);

    // 2. Update bird position & animation state
    this.bird.root.position.set(0, input.birdY, input.birdZ);
    if (input.phase === 'dying') {
      if (input.dyingStage === 'hitstop' || input.dyingStage === 'splat') {
        this.bird.setSplatVisual(true, input.dyingTimer / 0.45);
      } else {
        this.bird.setTumbleVisual(input.dyingTimer);
      }
    } else if (input.phase === 'gameover') {
      this.bird.setTumbleVisual(1.2);
    } else {
      this.bird.updateFlight(
        input.birdWingPhase,
        input.birdPitch,
        input.birdRoll,
        input.birdFlapTimer
      );
    }

    // 3. Update Altitude Cue: bright golden bird reflection shimmer on water directly beneath flight line
    const heightAboveWater = Math.max(0, input.birdY - WATER_Y);
    const altitudeFactor = THREE.MathUtils.clamp(1 - heightAboveWater / 13.5, 0.32, 1);
    const reflScale = 0.78 + altitudeFactor * 0.95;
    // Project slightly forward along water reflection angle during chase-cam so it's always visible in lower frame;
    // snap directly under bird during top-down fall!
    const isTopDown =
      (input.phase === 'dying' && (input.dyingStage === 'fall' || input.dyingStage === 'splash')) ||
      input.phase === 'gameover';
    const reflZ = isTopDown ? input.birdZ : input.birdZ - (3.8 + heightAboveWater * 0.28);
    this.birdReflectionMesh.position.set(0, WATER_Y + 0.07, reflZ);
    this.birdReflectionMesh.scale.set(
      reflScale * (1 + Math.sin(input.elapsed * 7) * 0.05),
      isTopDown ? reflScale * 0.72 : reflScale * 1.12,
      1
    );
    this.birdReflectionMat.opacity = 0.58 + altitudeFactor * 0.4;

    // 4. Follow sky, water, sunlight, and canyon banks along birdZ
    this.skyDome.position.set(0, 0, input.birdZ);
    this.waterGroup.position.set(0, 0, input.birdZ);
    this.waterUniforms.uTime.value = input.elapsed;
    this.textures.waterRipple.offset.y = -input.birdZ * 0.065 + input.elapsed * 0.35;
    this.textures.waterFoam.offset.y = -input.birdZ * 0.08 + input.elapsed * 0.95;
    this.textures.waterfallStream.offset.y = input.elapsed * 1.65;
    this.textures.grassBank.offset.y = -input.birdZ * 0.055;

    const halfWidth = this.currentBiome.canyonWidth * 0.5;
    this.bankLeft.position.set(-(halfWidth + 13.2), -1.4, input.birdZ - 55);
    this.bankRight.position.set(halfWidth + 13.2, -1.4, input.birdZ - 55);

    this.sunLight.position.set(16, 28, input.birdZ + 12);
    this.sunLight.target.position.set(0, 4, input.birdZ - 20);
    this.sunLight.target.updateMatrixWorld();

    // 5. Update Pooled Pipes + Instanced Bolts + Guide Ring on target pipe #N
    this.updatePipesAndBolts(input.pipes, input.nextPipe, halfWidth, input.elapsed);

    // 6. Update Pooled Instanced Canyon Props, Landmarks & Wildlife
    this.updateBiomeProps(input.birdZ, halfWidth, input.elapsed);

    // 7. Update Feather Burst & Water Splash Pools
    this.updateEffects(input.dt);

    // 8. Update Camera (3rd-person chase aiming at next gap, or Splat / Top-Down Fall cinematic)
    this.updateCamera(input);

    this.renderer.render(this.scene, this.camera);
  }

  private updatePipesAndBolts(
    pipes: readonly PipeData[],
    nextPipe: PipeData | null,
    _halfWidth: number,
    elapsed: number
  ): void {
    let boltIndex = 0;

    for (let i = 0; i < PIPE_POOL_SIZE; i++) {
      const slot = this.pipeSlots[i];
      const pipe = pipes[i];
      if (!pipe) {
        slot.group.visible = false;
        slot.activePipeId = -1;
        continue;
      }

      slot.group.visible = true;
      slot.activePipeId = pipe.id;
      slot.group.position.set(0, 0, pipe.z);

      const gapBottom = pipe.gapY - pipe.gapSize * 0.5;
      const gapTop = pipe.gapY + pipe.gapSize * 0.5;
      const flangeH = pipe.flangeHeight;

      // Bottom pipe vertical shaft from water to mouth flange
      const bottomShaftHeight = Math.max(0.5, gapBottom - flangeH + 2.4);
      slot.bottomShaft.scale.set(1, bottomShaftHeight, 1);
      slot.bottomShaft.position.set(0, -2.4 + bottomShaftHeight * 0.5, 0);

      slot.bottomFlange.position.set(0, gapBottom - flangeH * 0.5, 0);
      slot.bottomJoint.position.set(0, Math.max(0.5, gapBottom * 0.45), 0);

      // L-elbow anchoring bottom pipe horizontally deep into canyon bank
      const bSide = pipe.elbowSide;
      const bElbowY = Math.max(0.65, Math.min(gapBottom - 1.5, 1.35));
      slot.bottomElbow.position.set(bSide * 2.15, bElbowY, 0);
      slot.bottomElbow.rotation.set(0, 0, bSide === 1 ? Math.PI : Math.PI * 1.5);
      slot.bottomAnchorArm.position.set(bSide * (2.15 + 18.0), bElbowY - 2.15, 0);

      // Top pipe vertical shaft from mouth flange up into canopy/cliff elbow
      const topElbowY = Math.min(13.6, gapTop + 3.2);
      const topShaftHeight = Math.max(1.0, topElbowY - (gapTop + flangeH));
      slot.topShaft.scale.set(1, topShaftHeight, 1);
      slot.topShaft.position.set(0, gapTop + flangeH + topShaftHeight * 0.5, 0);

      slot.topFlange.position.set(0, gapTop + flangeH * 0.5, 0);
      slot.topJoint.position.set(0, gapTop + flangeH + topShaftHeight * 0.52, 0);

      // Opposite side L-elbow anchoring top pipe deep into upper cliff/canopy wall
      const tSide = -pipe.elbowSide;
      slot.topElbow.position.set(tSide * 2.15, topElbowY, 0);
      slot.topElbow.rotation.set(0, 0, tSide === 1 ? Math.PI * 0.5 : 0);
      slot.topAnchorArm.position.set(tSide * (2.15 + 18.0), topElbowY + 2.15, 0);

      // Place 12 bolts around bottom flange + 12 bolts around top flange
      const boltRadius = pipe.flangeRadius + 0.03;
      const flangeYs = [gapBottom - flangeH * 0.5, gapTop + flangeH * 0.5];
      for (let fIdx = 0; fIdx < 2; fIdx++) {
        const fy = flangeYs[fIdx];
        for (let b = 0; b < 12 && boltIndex < this.maxBolts; b++) {
          const ang = (b / 12) * Math.PI * 2;
          this.dummy.position.set(
            Math.cos(ang) * boltRadius,
            fy,
            pipe.z + Math.sin(ang) * boltRadius
          );
          this.dummy.rotation.set(0, -ang, Math.PI / 2);
          this.dummy.scale.set(1, 1, 1);
          this.dummy.updateMatrix();
          this.boltInstanced.setMatrixAt(boltIndex++, this.dummy.matrix);
        }
      }
    }

    // Hide remaining unused bolt instances
    this.dummy.position.set(0, -500, 0);
    this.dummy.scale.set(0.001, 0.001, 0.001);
    this.dummy.updateMatrix();
    while (boltIndex < this.maxBolts) {
      this.boltInstanced.setMatrixAt(boltIndex++, this.dummy.matrix);
    }
    this.boltInstanced.instanceMatrix.needsUpdate = true;

    // Target pipe #N rim highlight / pale-gold mouth guide ring
    if (nextPipe) {
      this.guideGroup.visible = true;
      const pulse = 1 + Math.sin(elapsed * 5.2) * 0.035;
      const gapBottom = nextPipe.gapY - nextPipe.gapSize * 0.5;
      const gapTop = nextPipe.gapY + nextPipe.gapSize * 0.5;
      this.guideGroup.position.set(0, 0, nextPipe.z);
      this.guideRingBottom.position.set(0, gapBottom + 0.04, 0);
      this.guideRingTop.position.set(0, gapTop - 0.04, 0);
      this.guideRingBottom.scale.setScalar(pulse);
      this.guideRingTop.scale.setScalar(pulse);
      this.guideHalo.position.set(0, nextPipe.gapY, 0.35);
      this.guideHalo.scale.set(1, nextPipe.gapSize / 4.2, 1);
      this.guideMat.opacity = 0.58 + Math.sin(elapsed * 5.2) * 0.16;
    } else {
      this.guideGroup.visible = false;
    }
  }

  private recycleZ(slotZ: number, birdZ: number, span: number): number {
    let z = slotZ;
    while (z > birdZ + 14) z -= span;
    while (z < birdZ - span + 14) z += span;
    return z;
  }

  private updateBiomeProps(birdZ: number, halfWidth: number, elapsed: number): void {
    const b = this.currentBiome;
    const qualityMult = this.currentQuality === 'low' ? 0.55 : this.currentQuality === 'medium' ? 0.8 : 1.0;

    // 1. Trees / Willows along banks + drooping fronds
    const activeTrees = Math.floor(this.treeSlots.length * qualityMult);
    const showFronds = b.willows > 0.05;
    for (let i = 0; i < this.treeSlots.length; i++) {
      const s = this.treeSlots[i];
      s.z = this.recycleZ(s.z, birdZ, 145);
      if (i >= activeTrees) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.treeTrunksInst.setMatrixAt(i, this.dummy.matrix);
        this.treeCanopiesInst.setMatrixAt(i, this.dummy.matrix);
        for (let f = 0; f < 4; f++) {
          this.willowFrondsInst.setMatrixAt(i * 4 + f, this.dummy.matrix);
        }
        continue;
      }
      const x = s.side * (halfWidth + 1.8 + s.offsetX);
      const treeScale = s.scale * (0.72 + b.willows * 0.45 + b.jungleCanopy * 0.65);
      this.dummy.position.set(x, 2.2 * treeScale, s.z);
      this.dummy.rotation.set(0, s.rotY, s.side * -0.08);
      this.dummy.scale.set(treeScale, treeScale * 1.15, treeScale);
      this.dummy.updateMatrix();
      this.treeTrunksInst.setMatrixAt(i, this.dummy.matrix);

      // Canopy slightly leaning over the stream (weeping willow silhouette)
      const sway = Math.sin(elapsed * 1.6 + s.seed * 12) * 0.12;
      const canopyX = x - s.side * (0.55 + b.willows * 0.85);
      const canopyY = 4.8 * treeScale;
      this.dummy.position.set(canopyX, canopyY, s.z);
      this.dummy.rotation.set(sway, s.rotY, sway * 0.7);
      this.dummy.scale.set(
        treeScale * (1.1 + b.willows * 0.35),
        treeScale * (0.95 + b.willows * 0.2),
        treeScale * 1.15
      );
      this.dummy.updateMatrix();
      this.treeCanopiesInst.setMatrixAt(i, this.dummy.matrix);

      // 4 hanging drooping fronds per willow canopy
      for (let f = 0; f < 4; f++) {
        if (!showFronds) {
          this.dummy.position.set(0, -500, 0);
          this.dummy.scale.set(0.001, 0.001, 0.001);
          this.dummy.updateMatrix();
          this.willowFrondsInst.setMatrixAt(i * 4 + f, this.dummy.matrix);
          continue;
        }
        const fAng = (f / 4) * Math.PI * 1.2 - 0.6 + s.seed * 2.0;
        const fx = canopyX - s.side * (0.8 + Math.cos(fAng) * 0.65) * treeScale;
        const fz = s.z + Math.sin(fAng) * 1.35 * treeScale;
        const fy = canopyY - 1.15 * treeScale;
        const frondSway = Math.sin(elapsed * 2.1 + s.seed * 14 + f * 1.3) * 0.18;
        this.dummy.position.set(fx, fy, fz);
        this.dummy.rotation.set(frondSway * 0.6, s.rotY + f * 0.7, frondSway);
        this.dummy.scale.set(
          treeScale * (0.85 + b.willows * 0.35),
          treeScale * b.willows * (0.85 + (f % 2) * 0.25),
          1
        );
        this.dummy.updateMatrix();
        this.willowFrondsInst.setMatrixAt(i * 4 + f, this.dummy.matrix);
      }
    }
    this.treeTrunksInst.instanceMatrix.needsUpdate = true;
    this.treeCanopiesInst.instanceMatrix.needsUpdate = true;
    this.willowFrondsInst.instanceMatrix.needsUpdate = true;

    // 2. Wildflowers
    const flowerWeight = b.wildflowers;
    for (let i = 0; i < this.flowerSlots.length; i++) {
      const s = this.flowerSlots[i];
      s.z = this.recycleZ(s.z, birdZ, 130);
      if (flowerWeight < 0.05 || i > this.flowerSlots.length * qualityMult) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.flowerStemsInst.setMatrixAt(i, this.dummy.matrix);
        this.flowerBloomsInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      const x = s.side * (halfWidth + 0.25 + s.offsetX);
      const fs = s.scale * flowerWeight;
      this.dummy.position.set(x, 0.85 + fs * 0.2, s.z);
      this.dummy.rotation.set(0, s.rotY, 0);
      this.dummy.scale.setScalar(fs);
      this.dummy.updateMatrix();
      this.flowerStemsInst.setMatrixAt(i, this.dummy.matrix);

      this.dummy.position.set(x, 1.2 + fs * 0.45, s.z);
      this.dummy.scale.setScalar(fs * 1.25);
      this.dummy.updateMatrix();
      this.flowerBloomsInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.flowerStemsInst.instanceMatrix.needsUpdate = true;
    this.flowerBloomsInst.instanceMatrix.needsUpdate = true;

    // 3. Gorge Cliff Rocks & Mossy Boulders
    const cliffWeight = Math.max(0.25, b.gorgeCliffs);
    for (let i = 0; i < this.rockSlots.length; i++) {
      const s = this.rockSlots[i];
      s.z = this.recycleZ(s.z, birdZ, 150);
      const x = s.side * (halfWidth + 2.4 + s.offsetX * 1.2);
      const heightMult = 0.75 + cliffWeight * 2.4;
      this.dummy.position.set(x, 1.8 * heightMult, s.z);
      this.dummy.rotation.set(s.seed * 0.5, s.rotY, 0);
      this.dummy.scale.set(s.scale * 1.25, s.scale * heightMult, s.scale * 1.45);
      this.dummy.updateMatrix();
      this.cliffRocksInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.cliffRocksInst.instanceMatrix.needsUpdate = true;

    // 4. Ancient Jungle Overhead Vine Canopy Tunnel (Biome 3)
    for (let i = 0; i < this.jungleSlots.length; i++) {
      const s = this.jungleSlots[i];
      s.z = this.recycleZ(s.z, birdZ, 155);
      if (b.jungleCanopy < 0.05) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
      } else {
        this.dummy.position.set(0, 6.2, s.z);
        this.dummy.rotation.set(0, Math.sin(s.seed * 9) * 0.14, 0);
        this.dummy.scale.set(
          (halfWidth / 8.5) * b.jungleCanopy,
          1.15 * b.jungleCanopy,
          1.05 * b.jungleCanopy
        );
      }
      this.dummy.updateMatrix();
      this.jungleArchesInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.jungleArchesInst.instanceMatrix.needsUpdate = true;

    // 5. Alpine Lake Lily Pads + Lotus Flowers (Biome 4)
    for (let i = 0; i < this.lilySlots.length; i++) {
      const s = this.lilySlots[i];
      s.z = this.recycleZ(s.z, birdZ, 130);
      if (b.lilyPads < 0.05) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.lilyPadsInst.setMatrixAt(i, this.dummy.matrix);
        this.lotusFlowersInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      const x = s.side * (2.6 + s.offsetX * 0.72);
      const ls = s.scale * b.lilyPads;
      this.dummy.position.set(x, WATER_Y + 0.06, s.z);
      this.dummy.rotation.set(0, s.rotY + elapsed * 0.12, 0);
      this.dummy.scale.set(ls * 1.1, 1, ls * 1.1);
      this.dummy.updateMatrix();
      this.lilyPadsInst.setMatrixAt(i, this.dummy.matrix);

      // Every other lily pad carries a bright white lotus blossom
      if (i % 2 === 0) {
        this.dummy.position.set(x, WATER_Y + 0.24, s.z);
        this.dummy.scale.setScalar(ls * 1.15);
      } else {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
      }
      this.dummy.updateMatrix();
      this.lotusFlowersInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.lilyPadsInst.instanceMatrix.needsUpdate = true;
    this.lotusFlowersInst.instanceMatrix.needsUpdate = true;

    // 6. Distant Snow-Capped Alpine Peaks (Biome 4 & 5)
    for (let i = 0; i < this.peakSlots.length; i++) {
      const s = this.peakSlots[i];
      if (b.snowPeaks < 0.05) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.snowPeaksInst.setMatrixAt(i, this.dummy.matrix);
        this.snowCapsInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      const angle = ((i / this.peakSlots.length) - 0.5) * 1.85;
      const dist = 88 + (i % 3) * 14;
      const px = Math.sin(angle) * dist;
      const pz = birdZ - Math.cos(angle) * dist;
      const ps = (0.75 + s.seed * 0.75) * b.snowPeaks;
      this.dummy.position.set(px, 14 * ps, pz);
      this.dummy.rotation.set(0, s.rotY, 0);
      this.dummy.scale.set(ps * 1.25, ps, ps * 1.25);
      this.dummy.updateMatrix();
      this.snowPeaksInst.setMatrixAt(i, this.dummy.matrix);

      this.dummy.position.set(px, 25.5 * ps, pz);
      this.dummy.scale.set(ps * 1.26, ps * 1.02, ps * 1.26);
      this.dummy.updateMatrix();
      this.snowCapsInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.snowPeaksInst.instanceMatrix.needsUpdate = true;
    this.snowCapsInst.instanceMatrix.needsUpdate = true;

    // 7. Landmarks positioned cleanly ahead of bird
    const waterfallZ = birdZ - 34;
    this.leftWaterfallGroup.position.set(-(halfWidth + 2.2), 0, waterfallZ);
    this.rightWaterfallGroup.position.set(halfWidth + 2.2, 0, waterfallZ - 6);

    // Stone arch bridge periodically scrolling ahead in Gorge biome
    const bridgePeriod = 52;
    const bridgeZ = Math.floor((birdZ - 36) / bridgePeriod) * bridgePeriod;
    this.stoneBridgeGroup.position.set(0, 0, bridgeZ);

    // God rays sliding with camera in Jungle Canopy
    this.godRaysGroup.position.set(0, 0, birdZ);

    // Single / Double Rainbows framed majestically across canyon sky
    this.singleRainbowMesh.position.set(0, 14.5, birdZ - 58);
    this.doubleRainbowMesh.position.set(0, 15.8, birdZ - 62);

    // 8. Stylized Wildlife
    if (this.deerGroup.visible) {
      const deerZ = Math.floor((birdZ - 26) / 38) * 38;
      this.deerGroup.position.set(halfWidth + 0.9, 0.95, deerZ);
      this.deerGroup.rotation.y = Math.PI * 0.68 + Math.sin(elapsed * 1.2) * 0.08;
    }

    if (this.bearGroup.visible) {
      const bearZ = Math.floor((birdZ - 28) / 42) * 42;
      this.bearGroup.position.set(-(halfWidth - 0.6), 0.15, bearZ);
      this.bearGroup.rotation.y = -Math.PI * 0.32 + Math.sin(elapsed * 1.8) * 0.12;
    }

    const showParrots = b.parrots > 0.08;
    for (let i = 0; i < this.parrotGroups.length; i++) {
      const p = this.parrotGroups[i];
      p.visible = showParrots;
      if (!showParrots) continue;
      const cycle = (elapsed * 0.55 + i * 0.27) % 1;
      const dir = i % 2 === 0 ? 1 : -1;
      p.position.set(
        dir * (-16 + cycle * 32),
        8.2 + Math.sin(elapsed * 3.5 + i * 2) * 1.1,
        birdZ - 24 - i * 8
      );
      p.rotation.y = dir > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      const lw = p.getObjectByName('leftWing');
      const rw = p.getObjectByName('rightWing');
      if (lw && rw) {
        const wAng = Math.sin(elapsed * 16 + i * 2.1) * 0.62;
        lw.rotation.z = wAng;
        rw.rotation.z = -wAng;
      }
    }

    const showSwans = b.swans > 0.08;
    for (let i = 0; i < this.swanGroups.length; i++) {
      const sw = this.swanGroups[i];
      sw.visible = showSwans;
      if (!showSwans) continue;
      const side = i % 2 === 0 ? -1 : 1;
      const swZ = Math.floor((birdZ - 20 - i * 11) / 44) * 44 - i * 6;
      sw.position.set(
        side * (4.8 + (i % 2) * 2.6 + Math.sin(elapsed * 0.8 + i) * 0.8),
        WATER_Y + 0.04,
        swZ
      );
      sw.rotation.y = side * 0.4 + Math.sin(elapsed * 0.7 + i) * 0.25;
    }

    const showFlock = b.birdFlock > 0.08;
    for (let i = 0; i < this.flockGroups.length; i++) {
      const fb = this.flockGroups[i];
      fb.visible = showFlock;
      if (!showFlock) continue;
      const ang = elapsed * 0.9 + i * 0.52;
      fb.position.set(
        Math.sin(ang) * 11 + (i - 2.5) * 1.4,
        9.4 + Math.cos(ang * 1.3 + i) * 1.5,
        birdZ - 32 - i * 4.2
      );
      fb.rotation.y = Math.cos(ang) > 0 ? -Math.PI * 0.4 : Math.PI * 0.4;
      const lw = fb.getObjectByName('leftWing');
      const rw = fb.getObjectByName('rightWing');
      if (lw && rw) {
        const wAng = Math.sin(elapsed * 18 + i) * 0.65;
        lw.rotation.z = wAng;
        rw.rotation.z = -wAng;
      }
    }
  }

  private updateEffects(dt: number): void {
    // Update golden feather burst
    for (let i = 0; i < this.feathers.length; i++) {
      const f = this.feathers[i];
      if (!f.active) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.featherInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      f.life += dt;
      if (f.life >= f.maxLife) {
        f.active = false;
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.featherInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      f.vel.y -= 9.5 * dt;
      f.vel.multiplyScalar(1 - Math.min(0.4, dt * 1.4));
      f.pos.addScaledVector(f.vel, dt);
      f.rot.x += f.rotVel.x * dt;
      f.rot.y += f.rotVel.y * dt;
      f.rot.z += f.rotVel.z * dt;

      const fade = 1 - f.life / f.maxLife;
      this.dummy.position.copy(f.pos);
      this.dummy.rotation.copy(f.rot);
      this.dummy.scale.setScalar(f.scale * Math.max(0.15, fade));
      this.dummy.updateMatrix();
      this.featherInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.featherInst.instanceMatrix.needsUpdate = true;

    // Update water splash ring & droplets
    if (this.splashAge >= 0) {
      this.splashAge += dt;
      const t = Math.min(1, this.splashAge / 0.65);
      this.splashRing.visible = t < 1;
      this.splashRing.scale.setScalar(1 + t * 4.8);
      this.splashRingMat.opacity = (1 - t) * 0.85;
      if (t >= 1) {
        this.splashAge = -1;
      }
    }

    for (let i = 0; i < this.splashDrops.length; i++) {
      const d = this.splashDrops[i];
      if (!d.active) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.splashDropsInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      d.life += dt;
      if (d.life >= d.maxLife || d.pos.y < WATER_Y - 0.3) {
        d.active = false;
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.splashDropsInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      d.vel.y -= 18.0 * dt;
      d.pos.addScaledVector(d.vel, dt);
      const fade = 1 - d.life / d.maxLife;
      this.dummy.position.copy(d.pos);
      this.dummy.rotation.set(0, 0, 0);
      this.dummy.scale.setScalar(d.scale * fade);
      this.dummy.updateMatrix();
      this.splashDropsInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.splashDropsInst.instanceMatrix.needsUpdate = true;
  }

  private updateCamera(input: WorldRenderInput): void {
    const dt = Math.min(0.05, Math.max(0.001, input.dt));

    if (input.phase === 'dying' || input.phase === 'gameover') {
      if (input.dyingStage === 'hitstop' || input.dyingStage === 'splat') {
        // Dramatic close-up of squashed bird plastered onto the glossy emerald pipe
        const desiredPos = this.tempVec.set(1.55, input.birdY + 0.55, input.birdZ + 4.2);
        this.camPos.lerp(desiredPos, Math.min(1, dt * 14));
        const shakeAmt = input.cameraShake;
        this.camera.position.set(
          this.camPos.x + (Math.sin(input.elapsed * 95) * shakeAmt),
          this.camPos.y + (Math.cos(input.elapsed * 112) * shakeAmt),
          this.camPos.z
        );
        this.lookTarget.set(0, input.birdY, input.birdZ - 0.4);
        this.camera.lookAt(this.lookTarget);
        return;
      }

      // Abrupt top-down cinematic cut looking down along the green pipe toward the falling bird & water
      const topDownCamY = Math.max(input.splatPipeY + 6.8, 12.2);
      const topDownCamZ = input.splatPipeZ + 3.4;
      const desiredTop = this.tempVec.set(0.65, topDownCamY, topDownCamZ);
      this.camPos.lerp(desiredTop, Math.min(1, dt * 11));
      this.camera.position.copy(this.camPos);

      this.lookTarget.set(0, Math.max(WATER_Y, input.birdY - 0.4), input.birdZ);
      this.camera.lookAt(this.lookTarget);
      return;
    }

    // Standard 3rd-person chase camera: aligned close to bird altitude, looking straight at next pipe gap center!
    const targetGapY = input.nextPipe ? input.nextPipe.gapY : 5.4;
    const targetGapZ = input.nextPipe ? input.nextPipe.z : input.birdZ - CAMERA_LOOK_AHEAD_Z;

    const desiredCamY = THREE.MathUtils.clamp(input.birdY * 0.78 + 1.45, 2.5, 11.4);
    const desiredCamZ = input.birdZ + CAMERA_BACK_OFFSET;
    const desiredCamX = Math.sin(input.elapsed * 0.85) * (input.phase === 'ready' ? 0.35 : 0.08);

    this.camPos.x += (desiredCamX - this.camPos.x) * Math.min(1, dt * 8);
    this.camPos.y += (desiredCamY - this.camPos.y) * Math.min(1, dt * 10);
    this.camPos.z = desiredCamZ;
    this.camera.position.copy(this.camPos);

    const desiredLookY = targetGapY * 0.65 + input.birdY * 0.35;
    this.lookTarget.x += (0 - this.lookTarget.x) * Math.min(1, dt * 10);
    this.lookTarget.y += (desiredLookY - this.lookTarget.y) * Math.min(1, dt * 9);
    this.lookTarget.z = Math.min(input.birdZ - 12, targetGapZ);
    this.camera.lookAt(this.lookTarget);
  }

  private handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.contextLost = true;
  };

  private handleContextRestored = (): void => {
    this.contextLost = false;
  };

  public dispose(): void {
    this.disposed = true;
    this.canvas.removeEventListener('webglcontextlost', this.handleContextLost);
    this.canvas.removeEventListener('webglcontextrestored', this.handleContextRestored);
    this.bird.dispose();
    this.textures.dispose();
    this.renderer.dispose();
    if (this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }
  }
}
