import * as THREE from 'three';
import type { WildlifeSpecies } from './wildlifeSystem';

export interface ExtractedMeshEntry {
  R: number;
  bones: number[][];
  p: string;
  u?: string;
  i?: string;
  j?: string;
}

export interface WorldPbrTextures {
  leaf: THREE.Texture | null;
  leafn: THREE.Texture | null;
  rock: THREE.Texture | null;
  rockn: THREE.Texture | null;
  bark: THREE.Texture | null;
  barkn: THREE.Texture | null;
  peb: THREE.Texture | null;
  pebn: THREE.Texture | null;
  moss: THREE.Texture | null;
  mossn: THREE.Texture | null;
  jlf: THREE.Texture | null;
  jlfn: THREE.Texture | null;
}

export interface WildlifeAssetEntry {
  geo: THREE.BufferGeometry;
  albedo: THREE.Texture | null;
  normal: THREE.Texture | null;
  radius: number;
}

export interface GameAssetPack {
  world: WorldPbrTextures;
  wildlife: Partial<Record<WildlifeSpecies, WildlifeAssetEntry>>;
}

function decodeBase64Bytes(b64: string): Uint8Array {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return bytes;
}

export function decodeMeshGeometry(entry: ExtractedMeshEntry): THREE.BufferGeometry {
  const geo = new THREE.BufferGeometry();
  const posBytes = decodeBase64Bytes(entry.p);
  const pos = new Float32Array(posBytes.buffer, posBytes.byteOffset, Math.floor(posBytes.byteLength / 4));
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

  if (entry.u) {
    const uvBytes = decodeBase64Bytes(entry.u);
    const uv = new Float32Array(uvBytes.buffer, uvBytes.byteOffset, Math.floor(uvBytes.byteLength / 4));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  }

  if (entry.i) {
    const idxBytes = decodeBase64Bytes(entry.i);
    const vertCount = pos.length / 3;
    if (vertCount > 65535) {
      const idx = new Uint32Array(idxBytes.buffer, idxBytes.byteOffset, Math.floor(idxBytes.byteLength / 4));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
    } else {
      const idx = new Uint16Array(idxBytes.buffer, idxBytes.byteOffset, Math.floor(idxBytes.byteLength / 2));
      geo.setIndex(new THREE.BufferAttribute(idx, 1));
    }
  }

  geo.computeVertexNormals();
  return geo;
}

const WORLD_TEX_FILES: Record<keyof WorldPbrTextures, { file: string; srgb: boolean; repeatX: number; repeatY: number }> = {
  leaf: { file: 'tex_28_TI.webp', srgb: true, repeatX: 1, repeatY: 1 },
  leafn: { file: 'tex_29_UI.webp', srgb: false, repeatX: 1, repeatY: 1 },
  rock: { file: 'tex_30_lI.webp', srgb: true, repeatX: 5, repeatY: 16 },
  rockn: { file: 'tex_31_jI.webp', srgb: false, repeatX: 5, repeatY: 16 },
  bark: { file: 'tex_32_RI.webp', srgb: true, repeatX: 2, repeatY: 4 },
  barkn: { file: 'tex_33_uI.webp', srgb: false, repeatX: 2, repeatY: 4 },
  peb: { file: 'tex_34_xI.webp', srgb: true, repeatX: 4, repeatY: 22 },
  pebn: { file: 'tex_35_zI.webp', srgb: false, repeatX: 4, repeatY: 22 },
  moss: { file: 'tex_36_kI.webp', srgb: true, repeatX: 6, repeatY: 28 },
  mossn: { file: 'tex_37_dI.webp', srgb: false, repeatX: 6, repeatY: 28 },
  jlf: { file: 'tex_38_pI.webp', srgb: true, repeatX: 1, repeatY: 1 },
  jlfn: { file: 'tex_39_vI.webp', srgb: false, repeatX: 1, repeatY: 1 }
};

const WILDLIFE_SPEC_MAP: Record<WildlifeSpecies, { meshKey: string; albedo: string; normal: string }> = {
  deer: { meshKey: 'jh', albedo: 'tex_00_Rh.webp', normal: 'tex_01_uh.webp' },
  fox: { meshKey: 'xh', albedo: 'tex_02_zh.webp', normal: 'tex_03_kh.webp' },
  bear: { meshKey: 'dh', albedo: 'tex_04_ph.webp', normal: 'tex_05_vh.webp' },
  rabbit: { meshKey: 'Yh', albedo: 'tex_06_Gh.webp', normal: 'tex_07_Nh.webp' },
  capybara: { meshKey: 'Sh', albedo: 'tex_08_Oh.webp', normal: 'tex_09_Lh.webp' },
  duck: { meshKey: 'yh', albedo: 'tex_10_Wh.webp', normal: 'tex_11_mh.webp' },
  duckling: { meshKey: 'bh', albedo: 'tex_12_Kh.webp', normal: 'tex_13_Jh.webp' },
  swan: { meshKey: 'Xh', albedo: 'tex_14_Vh.webp', normal: 'tex_15_Zh.webp' },
  turtle: { meshKey: 'qh', albedo: 'tex_16__h.webp', normal: 'tex_17_$h.webp' },
  frog: { meshKey: 'AI', albedo: 'tex_18_BI.webp', normal: 'tex_19_PI.webp' },
  finch: { meshKey: 'QI', albedo: 'tex_20_wI.webp', normal: 'tex_21_DI.webp' },
  macaw: { meshKey: 'gI', albedo: 'tex_22_EI.webp', normal: 'tex_23_eI.webp' },
  egret: { meshKey: 'CI', albedo: 'tex_24_tI.webp', normal: 'tex_25_oI.webp' },
  fish: { meshKey: 'sI', albedo: 'tex_26_nI.webp', normal: 'tex_27_iI.webp' }
};

export class GameAssetLoader {
  private pack: GameAssetPack | null = null;
  private loading: Promise<GameAssetPack> | null = null;
  private readonly texLoader = new THREE.TextureLoader();

  public getPack(): GameAssetPack | null {
    return this.pack;
  }

  public preload(): Promise<GameAssetPack> {
    if (this.pack) return Promise.resolve(this.pack);
    if (this.loading) return this.loading;

    this.loading = this.loadAll().then((pack) => {
      this.pack = pack;
      return pack;
    });
    return this.loading;
  }

  private loadTexture(
    url: string,
    srgb: boolean,
    repeatX = 1,
    repeatY = 1,
    flipY = true
  ): Promise<THREE.Texture | null> {
    return new Promise((resolve) => {
      this.texLoader.load(
        url,
        (tex) => {
          tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.flipY = flipY;
          if (repeatX > 1 || repeatY > 1) {
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(repeatX, repeatY);
            tex.anisotropy = 4;
          } else {
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
          }
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        () => resolve(null)
      );
    });
  }

  private async loadAll(): Promise<GameAssetPack> {
    const base = `${import.meta.env.BASE_URL}assets/game_assets`;
    const world: WorldPbrTextures = {
      leaf: null,
      leafn: null,
      rock: null,
      rockn: null,
      bark: null,
      barkn: null,
      peb: null,
      pebn: null,
      moss: null,
      mossn: null,
      jlf: null,
      jlfn: null
    };
    const wildlife: Partial<Record<WildlifeSpecies, WildlifeAssetEntry>> = {};

    try {
      const worldKeys = Object.keys(WORLD_TEX_FILES) as Array<keyof WorldPbrTextures>;
      const [meshRes, ...worldTextures] = await Promise.all([
        fetch(`${base}/meshes.json`),
        ...worldKeys.map((k) => {
          const spec = WORLD_TEX_FILES[k];
          return this.loadTexture(`${base}/${spec.file}`, spec.srgb, spec.repeatX, spec.repeatY, true);
        })
      ]);

      worldKeys.forEach((k, idx) => {
        world[k] = worldTextures[idx];
      });

      if (meshRes.ok) {
        const rawMeshes = (await meshRes.json()) as Record<string, ExtractedMeshEntry>;
        const speciesList = Object.keys(WILDLIFE_SPEC_MAP) as WildlifeSpecies[];
        await Promise.all(
          speciesList.map(async (species) => {
            const spec = WILDLIFE_SPEC_MAP[species];
            const raw = rawMeshes[spec.meshKey];
            if (!raw) return;
            const [albedo, normal] = await Promise.all([
              this.loadTexture(`${base}/${spec.albedo}`, true, 1, 1, false),
              this.loadTexture(`${base}/${spec.normal}`, false, 1, 1, false)
            ]);
            wildlife[species] = {
              geo: decodeMeshGeometry(raw),
              albedo,
              normal,
              radius: raw.R
            };
          })
        );
      }
    } catch (err) {
      console.warn('[GameAssetLoader] Failed to load game_assets:', err);
    }

    return { world, wildlife };
  }

  public dispose(): void {
    if (!this.pack) return;
    Object.values(this.pack.world).forEach((t) => t?.dispose());
    Object.values(this.pack.wildlife).forEach((w) => {
      w?.geo.dispose();
      w?.albedo?.dispose();
      w?.normal?.dispose();
    });
    this.pack = null;
  }
}
