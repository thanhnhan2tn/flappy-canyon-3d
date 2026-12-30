import * as THREE from 'three';
import { BIOMES } from './biomeSystem';

export interface BiomeManifest {
  biomeId: string;
  version: number;
  skyPanorama: string;
  foliageCard: string;
  cliffCard: string;
  meadowTexture?: string;
  waterNormal: string;
  waterFoam: string;
  glbProps?: string[];
}

export interface BiomeAssetBundle {
  biomeId: string;
  manifest: BiomeManifest | null;
  skyPanorama: THREE.Texture | null;
  foliageCard: THREE.Texture | null;
  cliffCard: THREE.Texture | null;
  meadowTexture: THREE.Texture | null;
  waterNormal: THREE.Texture | null;
  waterFoam: THREE.Texture | null;
}

export class BiomeAssetLoader {
  private readonly loader = new THREE.TextureLoader();
  private readonly bundles = new Map<string, BiomeAssetBundle>();
  private readonly loadingPromises = new Map<string, Promise<BiomeAssetBundle>>();

  public preloadAll(): void {
    for (const biome of BIOMES) {
      void this.loadBiome(biome.id);
    }
  }

  public getBundle(biomeId: string): BiomeAssetBundle | undefined {
    return this.bundles.get(biomeId);
  }

  public loadBiome(biomeId: string): Promise<BiomeAssetBundle> {
    const cached = this.bundles.get(biomeId);
    if (cached) return Promise.resolve(cached);

    const inflight = this.loadingPromises.get(biomeId);
    if (inflight) return inflight;

    const promise = this.fetchBiomeBundle(biomeId).then((bundle) => {
      this.bundles.set(biomeId, bundle);
      this.loadingPromises.delete(biomeId);
      return bundle;
    });

    this.loadingPromises.set(biomeId, promise);
    return promise;
  }

  private async fetchBiomeBundle(biomeId: string): Promise<BiomeAssetBundle> {
    const basePath = `${import.meta.env.BASE_URL}assets/biomes/${biomeId}`;
    const manifestUrl = `${basePath}/manifest.json`;

    let manifest: BiomeManifest | null = null;
    try {
      const res = await fetch(manifestUrl);
      if (!res.ok) {
        console.warn(`[AssetLoader] Missing biome manifest (${res.status}): ${manifestUrl}`);
      } else {
        manifest = (await res.json()) as BiomeManifest;
      }
    } catch (err) {
      console.warn(`[AssetLoader] Failed to load biome manifest: ${manifestUrl}`, err);
    }

    const skyFile = manifest?.skyPanorama ?? 'sky.png';
    const foliageFile = manifest?.foliageCard ?? 'foliage.png';
    const cliffFile = manifest?.cliffCard ?? 'cliff.png';
    const meadowFile = manifest?.meadowTexture ?? 'meadow.png';
    const waterNormalFile = manifest?.waterNormal ?? 'water-normal.png';
    const waterFoamFile = manifest?.waterFoam ?? 'water-foam.png';

    const [skyPanorama, foliageCard, cliffCard, meadowTexture, waterNormal, waterFoam] = await Promise.all([
      this.loadTexture(`${basePath}/${skyFile}`, true, false),
      this.loadTexture(`${basePath}/${foliageFile}`, true, false),
      this.loadTexture(`${basePath}/${cliffFile}`, true, true, 4, 18),
      this.loadTexture(`${basePath}/${meadowFile}`, true, true, 6, 38),
      this.loadTexture(`${basePath}/${waterNormalFile}`, false, true, 4, 14),
      this.loadTexture(`${basePath}/${waterFoamFile}`, true, true, 4, 14)
    ]);

    return {
      biomeId,
      manifest,
      skyPanorama,
      foliageCard,
      cliffCard,
      meadowTexture,
      waterNormal,
      waterFoam
    };
  }

  private loadTexture(
    url: string,
    srgb: boolean,
    repeat: boolean,
    repeatX = 4,
    repeatY = 14
  ): Promise<THREE.Texture | null> {
    return new Promise((resolve) => {
      this.loader.load(
        url,
        (tex) => {
          tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          tex.wrapS = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
          if (repeat) {
            tex.repeat.set(repeatX, repeatY);
            tex.anisotropy = 4;
          }
          tex.needsUpdate = true;
          resolve(tex);
        },
        undefined,
        () => {
          console.warn(`[AssetLoader] Missing or failed biome texture asset: ${url}`);
          resolve(null);
        }
      );
    });
  }

  public dispose(): void {
    for (const bundle of this.bundles.values()) {
      bundle.skyPanorama?.dispose();
      bundle.foliageCard?.dispose();
      bundle.cliffCard?.dispose();
      bundle.meadowTexture?.dispose();
      bundle.waterNormal?.dispose();
      bundle.waterFoam?.dispose();
    }
    this.bundles.clear();
    this.loadingPromises.clear();
  }
}
