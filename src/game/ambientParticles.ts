import * as THREE from 'three';
import { sampleRiver } from './riverSpline';

const PARTICLE_COUNT = 110;

/**
 * Single-draw-call 110-instance GPU ambient particle system:
 * - Sun-motes / fireflies
 * - Drifting canyon leaves
 * - Fluttering butterflies
 */
export class AmbientParticleSystem {
  public readonly mesh: THREE.InstancedMesh;
  private readonly geometry: THREE.PlaneGeometry;
  private readonly material: THREE.ShaderMaterial;
  private readonly seeds: Float32Array;
  private readonly dummy = new THREE.Object3D();

  constructor(scene: THREE.Scene) {
    this.geometry = new THREE.PlaneGeometry(0.18, 0.18);
    this.seeds = new Float32Array(PARTICLE_COUNT * 4);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.seeds[i * 4 + 0] = Math.random(); // phase
      this.seeds[i * 4 + 1] = Math.random(); // lateral
      this.seeds[i * 4 + 2] = Math.random(); // height
      this.seeds[i * 4 + 3] = i % 3; // kind: 0=firefly, 1=leaf, 2=butterfly
    }

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float d = length(p);
          if (d > 1.0) discard;
          float alpha = smoothstep(1.0, 0.15, d) * 0.72;
          vec3 col = mix(vec3(1.0, 0.94, 0.65), vec3(0.75, 0.98, 0.72), 0.35 + 0.35 * sin(uTime));
          gl_FragColor = vec4(col, alpha);
        }
      `
    });

    this.mesh = new THREE.InstancedMesh(this.geometry, this.material, PARTICLE_COUNT);
    this.mesh.frustumCulled = false;
    scene.add(this.mesh);
  }

  public update(birdZ: number, elapsed: number): void {
    this.material.uniforms.uTime.value = elapsed;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const phase = this.seeds[i * 4 + 0];
      const lat = this.seeds[i * 4 + 1];
      const h = this.seeds[i * 4 + 2];
      const kind = this.seeds[i * 4 + 3];

      const zOffset = ((phase * 70 + elapsed * (kind === 1 ? 1.8 : 0.7)) % 70) - 55;
      const z = birdZ + zOffset;
      const river = sampleRiver(z);
      const x = river.x + (lat - 0.5) * 14.0 + Math.sin(elapsed * 1.4 + phase * 12) * 0.6;
      const y = 0.6 + h * 8.5 + Math.sin(elapsed * 2.5 + phase * 20) * 0.35;

      this.dummy.position.set(x, y, z);
      const flap = kind === 2 ? Math.abs(Math.sin(elapsed * 12 + phase * 30)) * 0.6 + 0.4 : 1.0;
      const s = kind === 0 ? 0.75 : 1.15;
      this.dummy.scale.set(s * flap, s, s);
      this.dummy.rotation.set(elapsed * 0.5 + phase, elapsed * 0.8, phase * 6.28);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  public dispose(): void {
    this.geometry.dispose();
    this.material.dispose();
  }
}
