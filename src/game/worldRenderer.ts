import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { BiomeAssetLoader } from './assetLoader';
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
import { AmbientParticleSystem } from './ambientParticles';
import { GameAssetLoader } from './gameAssetLoader';
import { sampleRiver } from './riverSpline';
import type { DyingStage, GamePhase } from './stateMachine';
import { WildlifeEcosystem } from './wildlifeSystem';

interface PipeVisualSlot {
  group: THREE.Group;
  bottomShaft: THREE.Mesh;
  bottomFlange: THREE.Mesh;
  bottomJoint: THREE.Mesh;
  bottomElbow: THREE.Mesh;
  bottomAnchorArm: THREE.Mesh;
  bottomRocks: THREE.Group;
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
  private readonly assetLoader: BiomeAssetLoader;
  private readonly bird: BirdVisualController;
  private activeAssetBiomeId = '';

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
    uHalfWidth: { value: 8.25 },
    uFresnelColor: { value: new THREE.Color(0xbce8df) }
  };
  private readonly reflUniforms = {
    uTime: { value: 0 }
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

  private readonly foliageCardsInst: THREE.InstancedMesh;
  private readonly foliageCardMat: THREE.MeshStandardMaterial;
  private readonly canyonCliffLeft: THREE.Mesh;
  private readonly canyonCliffRight: THREE.Mesh;
  private readonly flowerStemsInst: THREE.InstancedMesh;
  private readonly flowerBloomsInst: THREE.InstancedMesh;
  private readonly jungleArchesInst: THREE.InstancedMesh;
  private readonly lilyPadsInst: THREE.InstancedMesh;
  private readonly lotusFlowersInst: THREE.InstancedMesh;

  private readonly treeSlots: PropSlot[] = [];
  private readonly flowerSlots: PropSlot[] = [];
  private readonly rockSlots: PropSlot[] = [];
  private readonly jungleSlots: PropSlot[] = [];
  private readonly lilySlots: PropSlot[] = [];

  // Real 3D Blender GLB Environment Pools (keeping Three.js bird & pipes)
  private readonly blenderEnvGroup = new THREE.Group();
  private readonly blenderTrees: Array<{ obj: THREE.Object3D; z: number; side: -1 | 1; offsetX: number; scale: number; seed: number }> = [];
  private readonly blenderCliffs: Array<{ obj: THREE.Object3D; z: number; side: -1 | 1; scale: number; rotY: number }> = [];
  private readonly blenderBoulders: Array<{ obj: THREE.Object3D; z: number; side: -1 | 1; offsetX: number; scale: number; rotY: number }> = [];
  private readonly blenderFlowers: Array<{ obj: THREE.Object3D; z: number; side: -1 | 1; offsetX: number; scale: number; rotY: number }> = [];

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
  private gameAssetsLoaded = false;
  private riverbedMesh?: THREE.Mesh;
  private readonly canyonProps: Array<{ obj: THREE.Object3D; z: number; side: -1 | 1; offsetX: number; baseY: number }> = [];
  private ambientParticles?: AmbientParticleSystem;
  private wildlifeEcosystem?: WildlifeEcosystem;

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
    this.assetLoader = new BiomeAssetLoader();
    this.assetLoader.preloadAll();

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

    // Asset-Driven Sky Dome Panorama + sky-matched horizon
    this.skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTopColor: { value: new THREE.Color(0x4eaee8) },
        uHorizonColor: { value: new THREE.Color(0xdaf3ff) },
        uSunDir: { value: new THREE.Vector3(0.32, 0.42, -0.85).normalize() },
        uTime: { value: 0 },
        uSkyTex: { value: null },
        uHasSkyTex: { value: 0 }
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
        uniform float uTime;
        uniform sampler2D uSkyTex;
        uniform float uHasSkyTex;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = clamp(dir.y * 1.35 + 0.08, 0.0, 1.0);
          vec3 col = mix(uHorizonColor, uTopColor, pow(h, 0.65));

          if (uHasSkyTex > 0.5) {
            float u = atan(dir.x, -dir.z) / 6.2831853 + 0.5;
            float v = clamp(dir.y * 1.15 + 0.22, 0.02, 0.98);
            vec3 texCol = texture2D(uSkyTex, vec2(u, v)).rgb;
            col = mix(col, texCol, 0.88);
          }

          float sunDot = max(dot(dir, uSunDir), 0.0);
          col += vec3(1.0, 0.96, 0.82) * pow(sunDot, 28.0) * 0.22;
          col += vec3(1.0, 0.98, 0.9) * pow(sunDot, 180.0) * 0.34;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.skyDome = new THREE.Mesh(new THREE.SphereGeometry(165, 24, 16), this.skyMat);
    this.scene.add(this.skyDome);

    // Bird Model (left/right wing pivots + shell/card feathers)
    this.bird = createBirdModel(this.textures.birdPlush, this.textures.featherCard);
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
      shader.uniforms.uHalfWidth = this.waterUniforms.uHalfWidth;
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
uniform float uHalfWidth;
uniform vec3 uFresnelColor;
varying vec2 vWaterPos;`
        )
        .replace(
          '#include <opaque_fragment>',
          `vec3 viewDirW = normalize(vViewPosition);
float rippleX = sin(vWaterPos.x * 1.4 + uTime * 2.1) * 0.08;
float rippleZ = cos(vWaterPos.y * 1.2 - uTime * 2.5) * 0.08;
vec3 pNorm = normalize(normal + vec3(rippleX, rippleZ, 0.0));
float fresnel = pow(clamp(1.0 - max(dot(pNorm, viewDirW), 0.0), 0.0, 1.0), 2.8);

// Subtle shoreline foam only right at the bank edge (keep river center crystal-clear turquoise-emerald!)
float edgeDist = abs(vWaterPos.x) - (uHalfWidth - 0.55);
float shoreFoam = smoothstep(-0.35, 0.55, edgeDist + rippleX * 3.5) * 0.42;

// Rich turquoise-blue sky & lush green bank reflection (no milky white washout)
float shoreBand = smoothstep(4.2, 10.5, abs(vWaterPos.x) + rippleX * 10.0);
float cloudWave = sin(vWaterPos.x * 0.32 + vWaterPos.y * 0.14 - uTime * 0.4) * cos(vWaterPos.y * 0.22 + uTime * 0.25);
float cloudRefl = smoothstep(0.28, 0.72, cloudWave);
vec3 skyRefl = mix(vec3(0.14, 0.58, 0.76), vec3(0.78, 0.94, 1.0), cloudRefl * 0.45);
vec3 shoreRefl = vec3(0.10, 0.48, 0.28);
vec3 envRefl = mix(skyRefl, shoreRefl, shoreBand * 0.78);

// Crisp sunlit water caustics
float g1 = sin(vWaterPos.x * 1.2 + vWaterPos.y * 0.24 + uTime * 1.8);
float g2 = sin(vWaterPos.x * 0.7 - vWaterPos.y * 0.32 - uTime * 2.2 + g1 * 1.3);
float spark = pow(clamp(g1 * g2, 0.0, 1.0), 12.0) * 0.16;

outgoingLight = mix(outgoingLight, envRefl, clamp(0.08 + fresnel * 0.26, 0.0, 0.34));
outgoingLight = mix(outgoingLight, vec3(0.90, 0.98, 1.0), shoreFoam) + vec3(0.95, 1.0, 0.95) * spark;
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
    // Wave-distorted bird reflection shader
    this.birdReflectionMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = this.reflUniforms.uTime;
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uTime;`
        )
        .replace(
          '#include <map_fragment>',
          `#ifdef USE_MAP
  vec2 wUv = vMapUv;
  wUv.x += sin(vMapUv.y * 20.0 + uTime * 5.2) * 0.055;
  wUv.y += cos(vMapUv.x * 14.0 - uTime * 4.1) * 0.035;
  vec4 sampledDiffuseColor = texture2D( map, wUv );
  diffuseColor *= sampledDiffuseColor;
#endif`
        );
    };
    this.birdReflectionMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 5.4), this.birdReflectionMat);
    this.birdReflectionMesh.rotation.x = -Math.PI / 2;
    this.birdReflectionMesh.position.set(0, WATER_Y + 0.07, -4.4);
    this.scene.add(this.birdReflectionMesh);

    // Target Pipe #N Pale-Gold Mouth Rim Highlight / Guide Ring (subtle, fades out when close)
    this.guideGroup = new THREE.Group();
    this.guideMat = new THREE.MeshBasicMaterial({
      color: 0xfff099,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.guideHaloMat = new THREE.MeshBasicMaterial({
      map: this.textures.softGlow,
      color: 0xffe878,
      transparent: true,
      opacity: 0.05,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const ringGeo = new THREE.TorusGeometry(1.49, 0.026, 8, 28);
    this.guideRingTop = new THREE.Mesh(ringGeo, this.guideMat);
    this.guideRingTop.rotation.x = Math.PI / 2;
    this.guideRingBottom = new THREE.Mesh(ringGeo, this.guideMat);
    this.guideRingBottom.rotation.x = Math.PI / 2;
    this.guideHalo = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 3.4), this.guideHaloMat);
    this.guideGroup.add(this.guideRingTop, this.guideRingBottom, this.guideHalo);
    this.scene.add(this.guideGroup);

    // Continuous Sloped 3D Riverbanks (NO BoxGeometry vertical side walls with stretched stripes!)
    this.bankMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.textures.grassBank,
      roughness: 0.88,
      metalness: 0.0
    });
    this.cliffMat = new THREE.MeshStandardMaterial({
      color: 0xb8bfb6,
      map: this.textures.rockMoss,
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.DoubleSide
    });

    // Pooled Glossy Emerald Pipes with Flanges, Joints, Bolts & Curved Stems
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
    const makeSlopedBank = (side: -1 | 1): THREE.Mesh => {
      const geo = new THREE.PlaneGeometry(26, 220, 10, 44);
      geo.rotateX(-Math.PI / 2);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i); // -13 .. +13
        const z = pos.getZ(i);
        // Inner edge (closest to river at x = -side * 13) dips smoothly below water; outer edge rises gently
        const distFromRiver = side === -1 ? 13 - x : x + 13; // 0 at river .. 26 outer
        const t = Math.max(0, Math.min(1, distFromRiver / 26));
        const roll = Math.sin(z * 0.07 + x * 0.15) * 0.22;
        const y = -0.75 + Math.pow(t, 0.7) * 5.2 + roll * t;
        pos.setY(i, y);
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, this.bankMat);
      mesh.position.set(side * 21, 0, -55);
      mesh.receiveShadow = true;
      return mesh;
    };
    this.bankLeft = makeSlopedBank(-1);
    this.bankRight = makeSlopedBank(1);
    this.scene.add(this.bankLeft, this.bankRight);

    // Asset-Driven Camera-Facing Foliage Billboards (1 plane/tree facing +Z so zero edge-on slivers!)
    const foliageGeo = new THREE.PlaneGeometry(7.6, 8.4);
    this.foliageCardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.82
    });
    this.foliageCardsInst = new THREE.InstancedMesh(foliageGeo, this.foliageCardMat, 48);
    this.foliageCardsInst.frustumCulled = false;
    this.scene.add(this.foliageCardsInst);

    // 3D Sculpted Rocky Canyon Walls rising behind the tree line
    const makeCliffWall = (side: -1 | 1): THREE.Mesh => {
      const geo = new THREE.PlaneGeometry(220, 20, 44, 6);
      // Plane lies in XY: X is length along Z, Y is height
      geo.rotateY(side === -1 ? Math.PI / 2 : -Math.PI / 2);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const ridge =
          Math.sin(z * 0.08 + y * 0.25) * 1.6 +
          Math.cos(z * 0.21 - y * 0.3) * 0.9;
        // Lean outward with height
        const lean = (y + 10) * 0.22;
        pos.setX(i, pos.getX(i) + side * (lean - ridge));
      }
      geo.computeVertexNormals();
      const mesh = new THREE.Mesh(geo, this.cliffMat);
      mesh.position.set(side * 22, 8.5, -55);
      return mesh;
    };
    this.canyonCliffLeft = makeCliffWall(-1);
    this.canyonCliffRight = makeCliffWall(1);
    this.scene.add(this.canyonCliffLeft, this.canyonCliffRight);
    this.scene.add(this.blenderEnvGroup);
    this.loadBlenderEnvironmentModels();

    const stemGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.6, 5);
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x389c3b, roughness: 0.85 });
    const bloomGeo = new THREE.OctahedronGeometry(0.24, 0);
    const bloomMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55 });
    this.flowerStemsInst = new THREE.InstancedMesh(stemGeo, stemMat, 64);
    this.flowerBloomsInst = new THREE.InstancedMesh(bloomGeo, bloomMat, 64);
    this.flowerStemsInst.frustumCulled = false;
    this.flowerBloomsInst.frustumCulled = false;
    const flowerPalette = [0x5868ff, 0xff3b47, 0xffe63b, 0xff5cb0, 0xffffff, 0x8060ff];
    const tmpCol = new THREE.Color();
    for (let i = 0; i < 64; i++) {
      tmpCol.setHex(flowerPalette[i % flowerPalette.length]);
      this.flowerBloomsInst.setColorAt(i, tmpCol);
    }
    this.scene.add(this.flowerStemsInst, this.flowerBloomsInst);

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
    const shaftGeo = new THREE.CylinderGeometry(1.25, 1.25, 1, 28);
    // Hollow pipe collar/flange with beveled lip and recessed inner bore
    const flangePoints = [
      new THREE.Vector2(1.11, -0.36),
      new THREE.Vector2(1.48, -0.36),
      new THREE.Vector2(1.48, 0.30),
      new THREE.Vector2(1.43, 0.36),
      new THREE.Vector2(1.16, 0.36),
      new THREE.Vector2(1.11, 0.30),
      new THREE.Vector2(1.11, -0.36)
    ];
    const flangeGeo = new THREE.LatheGeometry(flangePoints, 28);
    const boreCapGeo = new THREE.CircleGeometry(1.12, 28);
    boreCapGeo.rotateX(-Math.PI / 2);
    let boreTex: THREE.CanvasTexture | null = null;
    if (typeof document !== 'undefined') {
      const boreCanvas = document.createElement('canvas');
      boreCanvas.width = 128;
      boreCanvas.height = 128;
      const bctx = boreCanvas.getContext('2d');
      if (bctx) {
        bctx.fillStyle = '#062914';
        bctx.fillRect(0, 0, 128, 128);
        const grad = bctx.createRadialGradient(82, 46, 6, 64, 64, 66);
        grad.addColorStop(0.0, '#1d9149');
        grad.addColorStop(0.5, '#0f5a2c');
        grad.addColorStop(1.0, '#062914');
        bctx.fillStyle = grad;
        bctx.fillRect(0, 0, 128, 128);
      }
      boreTex = new THREE.CanvasTexture(boreCanvas);
      boreTex.colorSpace = THREE.SRGBColorSpace;
    }
    const boreMat = new THREE.MeshStandardMaterial({
      map: boreTex,
      color: boreTex ? 0xffffff : 0x0d5228,
      roughness: 0.42,
      metalness: 0.14,
      emissive: 0x062914,
      emissiveIntensity: 0.18
    });
    const jointGeo = new THREE.CylinderGeometry(1.36, 1.36, 0.34, 24);
    const elbowGeo = new THREE.TorusGeometry(2.15, 1.18, 12, 16, Math.PI / 2);
    const armGeo = new THREE.CylinderGeometry(1.16, 1.16, 26.0, 14);
    armGeo.rotateZ(Math.PI / 2);
    const baseRockGeo = new THREE.DodecahedronGeometry(0.95, 1);

    for (let i = 0; i < PIPE_POOL_SIZE; i++) {
      const group = new THREE.Group();
      group.visible = false;

      const bottomShaft = new THREE.Mesh(shaftGeo, this.pipeMaterial);
      const bottomFlange = new THREE.Mesh(flangeGeo, this.pipeFlangeMaterial);
      const bottomBore = new THREE.Mesh(boreCapGeo, boreMat);
      bottomBore.position.y = -0.24;
      bottomBore.receiveShadow = true;
      bottomFlange.add(bottomBore);
      const bottomJoint = new THREE.Mesh(jointGeo, this.pipeFlangeMaterial);
      const bottomElbow = new THREE.Mesh(elbowGeo, this.pipeMaterial);
      const bottomAnchorArm = new THREE.Mesh(armGeo, this.pipeMaterial);

      const bottomRocks = new THREE.Group();
      const rockOffsets: Array<[number, number, number, number]> = [
        [-1.15, 0.25, 0.55, 1.0],
        [1.1, 0.22, 0.45, 0.92],
        [-0.45, 0.32, -1.1, 0.85],
        [0.75, 0.28, -0.95, 0.96]
      ];
      for (const [rx, ry, rz, rs] of rockOffsets) {
        const r = new THREE.Mesh(baseRockGeo, this.cliffMat);
        r.position.set(rx, ry, rz);
        r.scale.set(rs * 1.15, rs * 0.72, rs * 1.05);
        r.rotation.set(rx * 0.4, rz * 0.7, 0);
        bottomRocks.add(r);
      }

      const topShaft = new THREE.Mesh(shaftGeo, this.pipeMaterial);
      const topFlange = new THREE.Mesh(flangeGeo, this.pipeFlangeMaterial);
      topFlange.rotation.x = Math.PI;
      const topBore = new THREE.Mesh(boreCapGeo, boreMat);
      topBore.position.y = -0.24;
      topBore.receiveShadow = true;
      topFlange.add(topBore);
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
        bottomRocks,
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
        bottomRocks,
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

    setColorFromRgb(this.fog.color, b.skyHorizon);
    this.fog.near = b.fogNear * 1.45;
    this.fog.far = b.fogFar * 1.25;

    setColorFromRgb(this.waterMat.color, b.waterShallow);
    setColorFromRgb(this.waterMat.emissive, b.waterDeep);
    setColorFromRgb(this.waterUniforms.uFresnelColor.value, b.skyHorizon);
    this.waterUniforms.uHalfWidth.value = b.canyonWidth * 0.5;
    this.foamMat.opacity = 0.0;

    // Bind Asset-Driven Biome Textures only when game.js PBR pack is not active
    if (!this.gameAssetsLoaded && this.activeAssetBiomeId !== b.id) {
      const bundle = this.assetLoader.getBundle(b.id);
      if (bundle) {
        this.activeAssetBiomeId = b.id;
        this.skyMat.uniforms.uHasSkyTex.value = 0;
        if (bundle.foliageCard && this.foliageCardMat.map !== bundle.foliageCard) {
          this.foliageCardMat.map = bundle.foliageCard;
          this.foliageCardMat.needsUpdate = true;
        }
        if (bundle.cliffCard && this.cliffMat.map !== bundle.cliffCard) {
          this.cliffMat.map = bundle.cliffCard;
          this.cliffMat.needsUpdate = true;
        }
        if (this.bankMat.map !== null) {
          this.bankMat.map = null;
          this.bankMat.needsUpdate = true;
        }
        if (bundle.waterNormal && this.waterMat.normalMap !== bundle.waterNormal) {
          this.waterMat.normalMap = bundle.waterNormal;
          this.waterMat.needsUpdate = true;
        }
        if (bundle.waterFoam && this.foamMat.map !== bundle.waterFoam) {
          this.foamMat.map = bundle.waterFoam;
          this.foamMat.needsUpdate = true;
        }
      }
    }

    setColorFromRgb(this.sunLight.color, b.sunColor);
    this.sunLight.intensity = b.sunIntensity;
    setColorFromRgb(this.hemiLight.color, b.hemiSky);
    setColorFromRgb(this.hemiLight.groundColor, b.hemiGround);
    this.hemiLight.intensity = b.hemiIntensity;

    if (!this.gameAssetsLoaded) {
      setColorFromRgb(this.bankMat.color, b.bankGrass);
      setColorFromRgb(this.cliffMat.color, b.cliffRock);
    }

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

    if (!this.ambientParticles) {
      this.ambientParticles = new AmbientParticleSystem(this.scene);
    }
    if (!this.wildlifeEcosystem) {
      this.wildlifeEcosystem = new WildlifeEcosystem(this.scene);
      const loader = new GameAssetLoader();
      this.blenderEnvGroup.visible = false;

      void loader.preload().then((pack) => {
        if (this.disposed) return;
        this.gameAssetsLoaded = true;
        this.wildlifeEcosystem?.applyAssetPack(pack);

        const w = pack.world;
        // 1. Mossy canyon riverbanks (moss + mossn)
        if (w.moss) {
          this.bankMat.map = w.moss;
          this.bankMat.normalMap = w.mossn;
          this.bankMat.color.setHex(0xffffff);
          this.bankMat.roughness = 0.88;
          this.bankMat.needsUpdate = true;
        }
        // 2. Stratified canyon rock walls (rock + rockn)
        if (w.rock) {
          this.cliffMat.map = w.rock;
          this.cliffMat.normalMap = w.rockn;
          this.cliffMat.color.setHex(0xffffff);
          this.cliffMat.roughness = 0.9;
          this.cliffMat.needsUpdate = true;
          this.canyonCliffLeft.visible = true;
          this.canyonCliffRight.visible = true;
        }
        // 3. Alpha-masked lush willow/canopy foliage (leaf + leafn)
        if (w.leaf) {
          this.foliageCardMat.map = w.leaf;
          this.foliageCardMat.normalMap = w.leafn;
          this.foliageCardMat.color.setHex(0xffffff);
          this.foliageCardMat.alphaTest = 0.35;
          this.foliageCardMat.side = THREE.DoubleSide;
          this.foliageCardMat.needsUpdate = true;
          this.foliageCardsInst.visible = true;
        }
        // 4. Sunlit pebble riverbed visible beneath semi-transparent turquoise water (peb + pebn)
        if (w.peb && !this.riverbedMesh) {
          const bedGeo = new THREE.PlaneGeometry(36, 220, 1, 1);
          bedGeo.rotateX(-Math.PI / 2);
          const bedMat = new THREE.MeshStandardMaterial({
            color: 0xd8f0e8,
            map: w.peb,
            normalMap: w.pebn,
            roughness: 0.92
          });
          this.riverbedMesh = new THREE.Mesh(bedGeo, bedMat);
          this.riverbedMesh.position.set(0, -0.58, -55);
          this.scene.add(this.riverbedMesh);

          this.waterMat.transparent = true;
          this.waterMat.opacity = 0.72;
          this.waterMat.roughness = 0.08;
          this.waterMat.needsUpdate = true;
        }

        // 5. Scrolling lush canyon trees (bark + leaf), shoreline ferns (jlf), and mossy boulders (rock)
        const trunkMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: w.bark,
          normalMap: w.barkn,
          roughness: 0.92
        });
        const willowMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: w.leaf,
          normalMap: w.leafn,
          alphaTest: 0.32,
          side: THREE.DoubleSide,
          roughness: 0.78
        });
        const fernMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: w.jlf ?? w.leaf,
          normalMap: w.jlfn ?? w.leafn,
          alphaTest: 0.3,
          side: THREE.DoubleSide,
          roughness: 0.75
        });
        const boulderMat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: w.rock,
          normalMap: w.rockn,
          roughness: 0.88
        });

        const trunkGeo = new THREE.CylinderGeometry(0.24, 0.44, 6.2, 7);
        const leafCardGeo = new THREE.PlaneGeometry(4.6, 5.2);
        const fernGeo = new THREE.PlaneGeometry(2.6, 2.2);
        const rockGeo = new THREE.DodecahedronGeometry(1.35, 1);

        for (let i = 0; i < 28; i++) {
          const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
          const z = -6 - i * 6.5;

          // Willow / Canyon Tree
          const tree = new THREE.Group();
          const trunk = new THREE.Mesh(trunkGeo, trunkMat);
          trunk.position.y = 3.1;
          trunk.rotation.z = -side * 0.14;
          tree.add(trunk);
          for (let c = 0; c < 4; c++) {
            const card = new THREE.Mesh(leafCardGeo, willowMat);
            card.position.set(-side * 0.45, 5.6 + (c % 2) * 0.6, 0);
            card.rotation.y = (c * Math.PI) / 4;
            tree.add(card);
          }
          const offsetX = side * (9.2 + (i % 3) * 1.8);
          tree.position.set(offsetX, 0.2, z);
          tree.scale.setScalar(0.95 + (i % 3) * 0.22);
          this.scene.add(tree);
          this.canyonProps.push({ obj: tree, z, side, offsetX, baseY: 0.2 });

          // Shoreline fern + boulder
          const fernGroup = new THREE.Group();
          for (let f = 0; f < 3; f++) {
            const fg = new THREE.Mesh(fernGeo, fernMat);
            fg.position.y = 0.85;
            fg.rotation.y = (f * Math.PI) / 3;
            fernGroup.add(fg);
          }
          const rock = new THREE.Mesh(rockGeo, boulderMat);
          rock.scale.set(1.1, 0.65, 1.0);
          rock.position.set(-side * 1.1, 0.2, 0.6);
          fernGroup.add(rock);
          const fernX = side * (7.2 + (i % 2) * 1.0);
          fernGroup.position.set(fernX, 0.1, z - 2.4);
          this.scene.add(fernGroup);
          this.canyonProps.push({ obj: fernGroup, z: z - 2.4, side, offsetX: fernX, baseY: 0.1 });
        }
      });
    }

    // Recycle scrolling canyon trees, ferns, boulders, and riverbed along birdZ
    if (this.riverbedMesh) {
      this.riverbedMesh.position.z = input.birdZ - 55;
    }
    for (const prop of this.canyonProps) {
      if (prop.z > input.birdZ + 18) {
        prop.z -= 182;
      }
      prop.obj.position.set(prop.offsetX, prop.baseY, prop.z);
    }

    this.ambientParticles.update(input.birdZ, input.elapsed);
    this.wildlifeEcosystem.update(input.birdZ, input.elapsed);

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
    this.skyMat.uniforms.uTime.value = input.elapsed;
    this.waterGroup.position.set(0, 0, input.birdZ);
    this.waterUniforms.uTime.value = input.elapsed;
    this.reflUniforms.uTime.value = input.elapsed;
    if (this.waterMat.normalMap) {
      this.waterMat.normalMap.offset.y = (-input.birdZ / 220) * this.waterMat.normalMap.repeat.y + input.elapsed * 0.25;
    }
    this.textures.waterRipple.offset.y = (-input.birdZ / 220) * this.textures.waterRipple.repeat.y + input.elapsed * 0.22;
    this.textures.waterFoam.offset.y = (-input.birdZ / 220) * this.textures.waterFoam.repeat.y + input.elapsed * 0.55;
    this.textures.waterfallStream.offset.y = input.elapsed * 1.65;

    // Lock meadow & cliff UV scroll cleanly to world Z so banks never slide backward!
    if (this.bankMat.map) {
      this.bankMat.map.offset.y = (-input.birdZ / 220) * this.bankMat.map.repeat.y;
    }
    if (this.cliffMat.map) {
      this.cliffMat.map.offset.x = (-input.birdZ / 220) * this.cliffMat.map.repeat.x;
    }

    const halfWidth = this.currentBiome.canyonWidth * 0.5;
    this.bankLeft.position.set(-(halfWidth + 12.2), 0, input.birdZ - 55);
    this.bankRight.position.set(halfWidth + 12.2, 0, input.birdZ - 55);
    const cliffY = 4.5 + this.currentBiome.gorgeCliffs * 4.5;
    this.canyonCliffLeft.position.set(-(halfWidth + 13.5), cliffY, input.birdZ - 55);
    this.canyonCliffRight.position.set(halfWidth + 13.5, cliffY, input.birdZ - 55);

    this.sunLight.position.set(16, 28, input.birdZ + 12);
    this.sunLight.target.position.set(0, 4, input.birdZ - 20);
    this.sunLight.target.updateMatrixWorld();

    // 5. Update Pooled Pipes + Instanced Bolts + Guide Ring on target pipe #N
    this.updatePipesAndBolts(input.pipes, input.nextPipe, halfWidth, input.elapsed, input.birdZ);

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
    elapsed: number,
    birdZ: number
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

      // Bottom pipe vertical shaft rising out of mossy rocks + low bank elbow
      const bottomShaftHeight = Math.max(0.5, gapBottom - flangeH + 2.4);
      slot.bottomShaft.scale.set(1, bottomShaftHeight, 1);
      slot.bottomShaft.position.set(0, -2.4 + bottomShaftHeight * 0.5, 0);

      slot.bottomFlange.position.set(0, gapBottom - flangeH * 0.5, 0);
      slot.bottomJoint.position.set(0, Math.max(0.5, gapBottom * 0.45), 0);
      slot.bottomRocks.position.set(0, WATER_Y, 0);
      slot.bottomRocks.rotation.y = pipe.index * 1.1;

      const bSide = pipe.elbowSide;
      const bElbowY = Math.max(0.35, Math.min(gapBottom - 1.5, 0.85));
      slot.bottomElbow.position.set(bSide * 2.15, bElbowY, 0);
      slot.bottomElbow.rotation.set(0, 0, bSide === 1 ? Math.PI : Math.PI * 1.5);
      slot.bottomAnchorArm.position.set(bSide * (2.15 + 13.0), bElbowY - 2.15, 0);

      // Top pipe vertical shaft + high L-elbow plugging into side cliff wall (out of central view)
      const topElbowY = Math.min(14.8, Math.max(12.2, gapTop + 3.8));
      const topShaftHeight = Math.max(1.2, topElbowY - (gapTop + flangeH));
      slot.topShaft.scale.set(1, topShaftHeight, 1);
      slot.topShaft.position.set(0, gapTop + flangeH + topShaftHeight * 0.5, 0);

      slot.topFlange.position.set(0, gapTop + flangeH * 0.5, 0);
      slot.topJoint.position.set(0, gapTop + flangeH + topShaftHeight * 0.52, 0);

      const tSide = -pipe.elbowSide;
      slot.topElbow.position.set(tSide * 2.15, topElbowY, 0);
      slot.topElbow.rotation.set(0, 0, tSide === 1 ? Math.PI * 0.5 : 0);
      slot.topAnchorArm.position.set(tSide * (2.15 + 13.0), topElbowY + 2.15, 0);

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

    // Target pipe #N rim highlight / pale-gold mouth guide ring (fades out when pipe is close)
    if (nextPipe) {
      const distToBird = Math.max(0, birdZ - nextPipe.z);
      const distFade = THREE.MathUtils.clamp((distToBird - 3.5) / 4.0, 0, 1);
      if (distFade > 0.02) {
        this.guideGroup.visible = true;
        const pulse = 1 + Math.sin(elapsed * 5.2) * 0.022;
        const gapBottom = nextPipe.gapY - nextPipe.gapSize * 0.5;
        const gapTop = nextPipe.gapY + nextPipe.gapSize * 0.5;
        this.guideGroup.position.set(0, 0, nextPipe.z);
        this.guideRingBottom.position.set(0, gapBottom + 0.02, 0);
        this.guideRingTop.position.set(0, gapTop - 0.02, 0);
        this.guideRingBottom.scale.setScalar(pulse);
        this.guideRingTop.scale.setScalar(pulse);
        this.guideHalo.position.set(0, nextPipe.gapY, 0.35);
        this.guideHalo.scale.set(1, nextPipe.gapSize / 4.2, 1);
        this.guideMat.opacity = (0.24 + Math.sin(elapsed * 5.2) * 0.08) * distFade;
        this.guideHaloMat.opacity = 0.05 * distFade;
      } else {
        this.guideGroup.visible = false;
      }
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

    // 1. Camera-facing Alpha-Masked Foliage Billboards (replaced when Blender GLB trees load)
    this.updateBlenderEnvironment(birdZ, halfWidth, elapsed);
    const activeTrees = Math.floor(this.treeSlots.length * qualityMult);
    for (let i = 0; i < this.treeSlots.length; i++) {
      const s = this.treeSlots[i];
      s.z = this.recycleZ(s.z, birdZ, 145);
      if (i >= activeTrees) {
        this.dummy.position.set(0, -500, 0);
        this.dummy.scale.set(0.001, 0.001, 0.001);
        this.dummy.updateMatrix();
        this.foliageCardsInst.setMatrixAt(i, this.dummy.matrix);
        continue;
      }
      const x = s.side * (halfWidth + 1.8 + s.offsetX);
      const treeScale = s.scale * (0.9 + b.willows * 0.35 + b.jungleCanopy * 0.5);
      const sway = Math.sin(elapsed * 1.6 + s.seed * 12) * 0.05;
      // Always face toward camera (+Z) with only subtle ±0.18 rad yaw so no edge-on sliver ever appears
      const subtleYaw = (s.seed - 0.5) * 0.36;

      this.dummy.position.set(x, 3.8 * treeScale, s.z);
      this.dummy.rotation.set(sway * 0.4, subtleYaw, sway);
      this.dummy.scale.set(treeScale, treeScale, 1);
      this.dummy.updateMatrix();
      this.foliageCardsInst.setMatrixAt(i, this.dummy.matrix);
    }
    this.foliageCardsInst.instanceMatrix.needsUpdate = true;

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

    // 6. Landmarks positioned cleanly ahead of bird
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

    if (input.phase === 'title' || input.phase === 'loading') {
      // Gentle 3D hero orbit camera showcasing the hovering bird & selected biome
      const orbitAngle = input.elapsed * 0.28;
      const desiredOrbitX = Math.sin(orbitAngle) * 3.4;
      const desiredOrbitY = input.birdY + 0.65 + Math.sin(input.elapsed * 0.45) * 0.25;
      const desiredOrbitZ = input.birdZ + 5.6 + Math.cos(orbitAngle) * 1.1;
      this.camPos.x += (desiredOrbitX - this.camPos.x) * Math.min(1, dt * 4.5);
      this.camPos.y += (desiredOrbitY - this.camPos.y) * Math.min(1, dt * 4.5);
      this.camPos.z = desiredOrbitZ;
      this.camera.position.copy(this.camPos);

      this.lookTarget.set(0, input.birdY + 0.12, input.birdZ - 2.4);
      this.camera.lookAt(this.lookTarget);
      return;
    }

    // Standard 3rd-person chase camera: follows river spline & smartly frames upcoming pipe gap
    const riverAtBird = sampleRiver(input.birdZ);
    const targetGapY = input.nextPipe ? input.nextPipe.gapY : 5.4;
    const targetGapZ = input.nextPipe ? input.nextPipe.z : input.birdZ - CAMERA_LOOK_AHEAD_Z;
    const riverAtGap = sampleRiver(targetGapZ);

    const smartGapBlend = input.nextPipe ? 0.35 : 0.0;
    const desiredCamY = THREE.MathUtils.clamp(
      input.birdY * (1 - smartGapBlend) + targetGapY * smartGapBlend + 0.48,
      2.0,
      11.2
    );
    const desiredCamZ = input.birdZ + CAMERA_BACK_OFFSET;
    const desiredCamX =
      riverAtBird.x * 0.45 +
      Math.sin(input.elapsed * 0.85) * (input.phase === 'ready' ? 0.35 : 0.08);

    this.camPos.x += (desiredCamX - this.camPos.x) * Math.min(1, dt * 8);
    this.camPos.y += (desiredCamY - this.camPos.y) * Math.min(1, dt * 10);
    this.camPos.z = desiredCamZ;
    this.camera.position.copy(this.camPos);

    const desiredLookY = targetGapY * 0.65 + input.birdY * 0.35;
    this.lookTarget.x += (riverAtGap.x * 0.35 - this.lookTarget.x) * Math.min(1, dt * 10);
    this.lookTarget.y += (desiredLookY - this.lookTarget.y) * Math.min(1, dt * 9);
    this.lookTarget.z = Math.min(input.birdZ - 12, targetGapZ);
    this.camera.lookAt(this.lookTarget);
  }

  private loadBlenderEnvironmentModels(): void {
    // Disabled: replaced by 100% extracted game.js PBR Canyon environment assets
    this.blenderEnvGroup.visible = false;
    return;
    const loader = new GLTFLoader();
    const base = import.meta.env.BASE_URL;

    loader.load(`${base}assets/models/willow_tree.glb`, (gltf) => {
      this.foliageCardsInst.visible = false;
      gltf.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = false;
        }
      });
      for (let i = 0; i < 16; i++) {
        const clone = gltf.scene.clone(true);
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        this.blenderEnvGroup.add(clone);
        this.blenderTrees.push({
          obj: clone,
          z: 8 - i * 9.0,
          side,
          offsetX: (i % 3) * 1.1,
          scale: 0.95 + (i % 4) * 0.14,
          seed: i * 0.73
        });
      }
    });

    loader.load(`${base}assets/models/cliff_wall.glb`, (gltf) => {
      this.canyonCliffLeft.visible = false;
      this.canyonCliffRight.visible = false;
      gltf.scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = false;
        }
      });
      for (let i = 0; i < 20; i++) {
        const clone = gltf.scene.clone(true);
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        this.blenderEnvGroup.add(clone);
        this.blenderCliffs.push({
          obj: clone,
          z: 10 - i * 7.8,
          side,
          scale: 1.05 + (i % 3) * 0.18,
          rotY: (i * 1.37) % (Math.PI * 2)
        });
      }
    });

    loader.load(`${base}assets/models/river_boulder.glb`, (gltf) => {
      for (let i = 0; i < 12; i++) {
        const clone = gltf.scene.clone(true);
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        this.blenderEnvGroup.add(clone);
        this.blenderBoulders.push({
          obj: clone,
          z: 4 - i * 11.5,
          side,
          offsetX: 1.6 + (i % 3) * 0.9,
          scale: 0.75 + (i % 3) * 0.25,
          rotY: i * 1.1
        });
      }
    });

    loader.load(`${base}assets/models/wildflower_cluster.glb`, (gltf) => {
      this.flowerStemsInst.visible = false;
      this.flowerBloomsInst.visible = false;
      for (let i = 0; i < 20; i++) {
        const clone = gltf.scene.clone(true);
        const side: -1 | 1 = i % 2 === 0 ? -1 : 1;
        this.blenderEnvGroup.add(clone);
        this.blenderFlowers.push({
          obj: clone,
          z: 6 - i * 6.8,
          side,
          offsetX: 0.4 + (i % 4) * 0.75,
          scale: 1.15 + (i % 3) * 0.2,
          rotY: i * 0.9
        });
      }
    });
  }

  private updateBlenderEnvironment(birdZ: number, halfWidth: number, elapsed: number): void {
    for (const t of this.blenderTrees) {
      t.z = this.recycleZ(t.z, birdZ, 144);
      const x = t.side * (halfWidth + 1.8 + t.offsetX);
      const sway = Math.sin(elapsed * 1.4 + t.seed) * 0.04;
      t.obj.position.set(x, 0.35, t.z);
      t.obj.rotation.set(sway * 0.3, t.seed, sway);
      t.obj.scale.setScalar(t.scale);
    }

    for (const c of this.blenderCliffs) {
      c.z = this.recycleZ(c.z, birdZ, 156);
      const x = c.side * (halfWidth + 8.6);
      c.obj.position.set(x, 4.2, c.z);
      c.obj.rotation.set(0, c.rotY, 0);
      c.obj.scale.set(c.scale, c.scale * 1.15, c.scale);
    }

    for (const b of this.blenderBoulders) {
      b.z = this.recycleZ(b.z, birdZ, 138);
      const x = b.side * Math.min(halfWidth - 0.8, 3.2 + b.offsetX);
      b.obj.position.set(x, WATER_Y + 0.12, b.z);
      b.obj.rotation.set(0, b.rotY, 0);
      b.obj.scale.setScalar(b.scale);
    }

    for (const fl of this.blenderFlowers) {
      fl.z = this.recycleZ(fl.z, birdZ, 136);
      const x = fl.side * (halfWidth + 0.5 + fl.offsetX);
      fl.obj.position.set(x, WATER_Y + 0.45, fl.z);
      fl.obj.rotation.set(0, fl.rotY, 0);
      fl.obj.scale.setScalar(fl.scale);
    }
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
    this.assetLoader.dispose();
    this.renderer.dispose();
    if (this.canvas.parentElement) {
      this.canvas.parentElement.removeChild(this.canvas);
    }
  }
}
