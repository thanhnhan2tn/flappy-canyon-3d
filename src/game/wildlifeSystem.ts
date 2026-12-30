import * as THREE from 'three';
import type { GameAssetPack } from './gameAssetLoader';
import { sampleRiver } from './riverSpline';

export type WildlifeSpecies =
  | 'deer'
  | 'fox'
  | 'bear'
  | 'fish'
  | 'rabbit'
  | 'capybara'
  | 'turtle'
  | 'frog'
  | 'duck'
  | 'duckling'
  | 'swan'
  | 'finch'
  | 'macaw'
  | 'egret';

interface WildlifeActor {
  species: WildlifeSpecies;
  group: THREE.Group;
  z: number;
  side: -1 | 1;
  offsetX: number;
  baseY: number;
  phase: number;
}

const SPECIES_LIST: readonly WildlifeSpecies[] = [
  'deer',
  'fox',
  'bear',
  'fish',
  'rabbit',
  'capybara',
  'turtle',
  'frog',
  'duck',
  'duckling',
  'swan',
  'finch',
  'macaw',
  'egret'
];

const SPECIES_COLORS: Record<WildlifeSpecies, number> = {
  deer: 0xb87642,
  fox: 0xd96226,
  bear: 0x5c3a21,
  fish: 0x4fc3f7,
  rabbit: 0xd8cfc4,
  capybara: 0x8d6346,
  turtle: 0x4d7c4a,
  frog: 0x56b847,
  duck: 0x6b8e23,
  duckling: 0xffd54f,
  swan: 0xf7f9fc,
  finch: 0xf4a261,
  macaw: 0xe63946,
  egret: 0xf1faee
};

/**
 * Clean-room 14-species procedural wildlife ecosystem along the canyon riverbanks.
 */
export class WildlifeEcosystem {
  private readonly actors: WildlifeActor[] = [];
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];

  constructor(scene: THREE.Scene) {
    const bodyGeo = new THREE.BoxGeometry(0.45, 0.35, 0.72);
    const headGeo = new THREE.SphereGeometry(0.18, 8, 8);
    this.geometries.push(bodyGeo, headGeo);

    SPECIES_LIST.forEach((species, idx) => {
      const mat = new THREE.MeshStandardMaterial({
        color: SPECIES_COLORS[species],
        roughness: 0.72,
        metalness: 0.05
      });
      this.materials.push(mat);

      const group = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, mat);
      const head = new THREE.Mesh(headGeo, mat);
      head.position.set(0, 0.24, -0.32);
      group.add(body, head);

      const scale =
        species === 'bear'
          ? 1.55
          : species === 'deer' || species === 'swan' || species === 'egret'
            ? 1.15
            : species === 'duckling' || species === 'frog' || species === 'finch'
              ? 0.55
              : 0.85;
      group.scale.setScalar(scale);

      const isWater =
        species === 'fish' ||
        species === 'turtle' ||
        species === 'duck' ||
        species === 'duckling' ||
        species === 'swan';
      const isAir = species === 'finch' || species === 'macaw';

      const side: -1 | 1 = idx % 2 === 0 ? -1 : 1;
      const offsetX = isWater ? side * (1.8 + (idx % 3)) : side * (6.2 + (idx % 3) * 1.1);
      const baseY = isWater ? 0.06 : isAir ? 4.8 + (idx % 3) * 1.2 : 0.48;
      const z = -12 - idx * 8.5;

      scene.add(group);
      this.actors.push({
        species,
        group,
        z,
        side,
        offsetX,
        baseY,
        phase: idx * 0.9
      });
    });
  }

  private appliedPack = false;

  public applyAssetPack(pack: GameAssetPack): void {
    if (this.appliedPack) return;
    this.appliedPack = true;

    this.actors.forEach((actor) => {
      const asset = pack.wildlife[actor.species];
      if (!asset) return;

      while (actor.group.children.length > 0) {
        actor.group.remove(actor.group.children[0]);
      }

      const mat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: asset.albedo,
        normalMap: asset.normal,
        roughness: 0.74,
        metalness: 0.04
      });
      this.materials.push(mat);
      const mesh = new THREE.Mesh(asset.geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      actor.group.add(mesh);
    });
  }

  public update(birdZ: number, elapsed: number): void {
    for (const actor of this.actors) {
      if (actor.z > birdZ + 18) {
        actor.z -= 120;
      }
      const river = sampleRiver(actor.z);
      const x = river.x + actor.offsetX;
      let y = actor.baseY;

      if (actor.species === 'fish') {
        y = 0.05 + Math.max(0, Math.sin(elapsed * 2.2 + actor.phase)) * 0.85;
      } else if (actor.species === 'rabbit' || actor.species === 'frog') {
        y = actor.baseY + Math.abs(Math.sin(elapsed * 4.0 + actor.phase)) * 0.25;
      } else if (actor.species === 'finch' || actor.species === 'macaw') {
        y = actor.baseY + Math.sin(elapsed * 2.6 + actor.phase) * 0.45;
      } else {
        y = actor.baseY + Math.sin(elapsed * 1.5 + actor.phase) * 0.04;
      }

      actor.group.position.set(x, y, actor.z);
      actor.group.rotation.y = actor.side * 0.6 + Math.sin(elapsed * 0.7 + actor.phase) * 0.2;
    }
  }

  public dispose(): void {
    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
  }
}
