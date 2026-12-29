import * as THREE from 'three';

export interface BirdVisualController {
  root: THREE.Group;
  updateFlight: (wingPhase: number, pitch: number, roll: number, flapTimer: number) => void;
  setSplatVisual: (active: boolean, progress: number) => void;
  setTumbleVisual: (tumbleTime: number) => void;
  resetVisual: () => void;
  dispose: () => void;
}

/**
 * Builds a cute stylized low-poly fluffy yellow bird (plush look) facing -Z (forward).
 */
export function createBirdModel(plushTexture: THREE.CanvasTexture): BirdVisualController {
  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const yellowMat = new THREE.MeshStandardMaterial({
    color: 0xffdf36,
    map: plushTexture,
    roughness: 0.68,
    metalness: 0.02,
    emissive: 0x5c3e00,
    emissiveIntensity: 0.25
  });
  const bellyMat = new THREE.MeshStandardMaterial({
    color: 0xfff6c4,
    roughness: 0.78,
    metalness: 0.0,
    emissive: 0x423000,
    emissiveIntensity: 0.14
  });
  const wingTipMat = new THREE.MeshStandardMaterial({
    color: 0xffc824,
    map: plushTexture,
    roughness: 0.65,
    metalness: 0.02,
    emissive: 0x4a3000,
    emissiveIntensity: 0.2
  });
  const beakMat = new THREE.MeshStandardMaterial({
    color: 0xff7b1c,
    roughness: 0.35,
    metalness: 0.05
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: 0x111217,
    roughness: 0.12,
    metalness: 0.1
  });
  const sparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const blushMat = new THREE.MeshBasicMaterial({
    color: 0xff8a7a,
    transparent: true,
    opacity: 0.52
  });

  materials.push(yellowMat, bellyMat, wingTipMat, beakMat, eyeMat, sparkleMat, blushMat);

  // Plump stylized low-poly plush body
  const bodyGeo = new THREE.IcosahedronGeometry(0.56, 2);
  geometries.push(bodyGeo);
  const bodyMesh = new THREE.Mesh(bodyGeo, yellowMat);
  bodyMesh.scale.set(0.98, 0.96, 1.12);
  bodyMesh.castShadow = true;
  bodyPivot.add(bodyMesh);

  // Soft lighter belly puff
  const bellyGeo = new THREE.IcosahedronGeometry(0.43, 1);
  geometries.push(bellyGeo);
  const bellyMesh = new THREE.Mesh(bellyGeo, bellyMat);
  bellyMesh.position.set(0, -0.14, -0.1);
  bellyMesh.scale.set(0.92, 0.82, 0.96);
  bodyPivot.add(bellyMesh);

  // Fluffy plush tufts around crown, cheeks, and back for unmistakably fuzzy silhouette
  const tuftGeo = new THREE.ConeGeometry(0.13, 0.28, 6);
  geometries.push(tuftGeo);

  const tuftSpecs: Array<[number, number, number, number, number, number, number]> = [
    [0, 0.56, -0.04, -0.25, 0, 0, 1.0],
    [-0.12, 0.53, 0.06, 0.15, 0, 0.35, 0.85],
    [0.12, 0.53, 0.06, 0.15, 0, -0.35, 0.85],
    [0, 0.44, 0.25, 0.65, 0, 0, 0.9],
    [-0.32, 0.16, 0.22, 0.4, 0, 0.9, 0.78],
    [0.32, 0.16, 0.22, 0.4, 0, -0.9, 0.78]
  ];
  for (const [x, y, z, rx, ry, rz, s] of tuftSpecs) {
    const tuft = new THREE.Mesh(tuftGeo, yellowMat);
    tuft.position.set(x, y, z);
    tuft.rotation.set(rx, ry, rz);
    tuft.scale.setScalar(s);
    bodyPivot.add(tuft);
  }

  // Cute round black eyes (facing -Z forward, visible on both sides & front during splat)
  const eyeGeo = new THREE.SphereGeometry(0.115, 10, 10);
  const sparkleGeo = new THREE.SphereGeometry(0.038, 6, 6);
  const blushGeo = new THREE.SphereGeometry(0.08, 8, 6);
  geometries.push(eyeGeo, sparkleGeo, blushGeo);

  const leftEyeGroup = new THREE.Group();
  leftEyeGroup.position.set(-0.22, 0.14, -0.49);
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  const leftSparkle = new THREE.Mesh(sparkleGeo, sparkleMat);
  leftSparkle.position.set(-0.03, 0.04, -0.09);
  leftEyeGroup.add(leftEye, leftSparkle);
  bodyPivot.add(leftEyeGroup);

  const rightEyeGroup = new THREE.Group();
  rightEyeGroup.position.set(0.22, 0.14, -0.49);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  const rightSparkle = new THREE.Mesh(sparkleGeo, sparkleMat);
  rightSparkle.position.set(0.03, 0.04, -0.09);
  rightEyeGroup.add(rightEye, rightSparkle);
  bodyPivot.add(rightEyeGroup);

  const leftBlush = new THREE.Mesh(blushGeo, blushMat);
  leftBlush.position.set(-0.34, -0.02, -0.42);
  leftBlush.scale.set(1.1, 0.65, 0.5);
  const rightBlush = new THREE.Mesh(blushGeo, blushMat);
  rightBlush.position.set(0.34, -0.02, -0.42);
  rightBlush.scale.set(1.1, 0.65, 0.5);
  bodyPivot.add(leftBlush, rightBlush);

  // Small cute orange beak (upper + lower)
  const upperBeakGeo = new THREE.ConeGeometry(0.14, 0.32, 6);
  const lowerBeakGeo = new THREE.ConeGeometry(0.1, 0.22, 6);
  geometries.push(upperBeakGeo, lowerBeakGeo);

  const upperBeak = new THREE.Mesh(upperBeakGeo, beakMat);
  upperBeak.position.set(0, 0.03, -0.68);
  upperBeak.rotation.x = -Math.PI * 0.48;
  bodyPivot.add(upperBeak);

  const lowerBeak = new THREE.Mesh(lowerBeakGeo, beakMat);
  lowerBeak.position.set(0, -0.06, -0.63);
  lowerBeak.rotation.x = -Math.PI * 0.58;
  bodyPivot.add(lowerBeak);

  // Articulated flapping wings (layered rounded feathers)
  const wingGeo = new THREE.SphereGeometry(0.36, 10, 8);
  const featherTipGeo = new THREE.ConeGeometry(0.11, 0.34, 5);
  geometries.push(wingGeo, featherTipGeo);

  const buildWing = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.46, 0.04, 0.04);

    const mainWing = new THREE.Mesh(wingGeo, wingTipMat);
    mainWing.position.set(side * 0.28, 0, 0.02);
    mainWing.scale.set(1.25, 0.34, 0.78);
    mainWing.castShadow = true;
    pivot.add(mainWing);

    for (let i = 0; i < 3; i++) {
      const tip = new THREE.Mesh(featherTipGeo, yellowMat);
      tip.position.set(side * (0.55 + i * 0.06), -0.01, -0.08 + i * 0.12);
      tip.rotation.z = -side * Math.PI * 0.48;
      tip.rotation.y = side * (0.25 - i * 0.18);
      pivot.add(tip);
    }

    return pivot;
  };

  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  bodyPivot.add(leftWing, rightWing);

  // Tail fan (very visible from behind in 3rd-person chase cam!)
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.05, 0.58);
  const tailFeatherGeo = new THREE.ConeGeometry(0.14, 0.44, 6);
  geometries.push(tailFeatherGeo);

  const tailAngles = [-0.36, 0, 0.36];
  for (const ang of tailAngles) {
    const f = new THREE.Mesh(tailFeatherGeo, wingTipMat);
    f.position.set(Math.sin(ang) * 0.16, 0.04, 0.12);
    f.rotation.x = Math.PI * 0.42;
    f.rotation.z = -ang;
    f.scale.set(1, 1, 0.42);
    tailGroup.add(f);
  }
  bodyPivot.add(tailGroup);

  // Tiny tucked orange feet
  const footGeo = new THREE.SphereGeometry(0.085, 6, 6);
  geometries.push(footGeo);
  const leftFoot = new THREE.Mesh(footGeo, beakMat);
  leftFoot.position.set(-0.16, -0.48, 0.12);
  leftFoot.scale.set(0.9, 0.55, 1.3);
  const rightFoot = new THREE.Mesh(footGeo, beakMat);
  rightFoot.position.set(0.16, -0.48, 0.12);
  rightFoot.scale.set(0.9, 0.55, 1.3);
  bodyPivot.add(leftFoot, rightFoot);

  const resetVisual = () => {
    bodyPivot.scale.set(1, 1, 1);
    bodyPivot.rotation.set(0, 0, 0);
    bodyPivot.position.set(0, 0, 0);
    leftEyeGroup.scale.setScalar(1);
    rightEyeGroup.scale.setScalar(1);
    leftWing.rotation.set(0, 0, 0);
    rightWing.rotation.set(0, 0, 0);
    tailGroup.rotation.set(0, 0, 0);
  };

  const updateFlight = (wingPhase: number, pitch: number, roll: number, flapTimer: number) => {
    bodyPivot.scale.set(1, 1, 1);
    bodyPivot.position.set(0, 0, 0);
    bodyPivot.rotation.set(pitch, 0, roll);

    const flapAmp = flapTimer > 0 ? 0.92 : 0.46;
    const flapAngle = Math.sin(wingPhase) * flapAmp;
    leftWing.rotation.z = -flapAngle + 0.12;
    rightWing.rotation.z = flapAngle - 0.12;
    leftWing.rotation.x = Math.cos(wingPhase) * 0.18;
    rightWing.rotation.x = Math.cos(wingPhase) * 0.18;

    tailGroup.rotation.x = -pitch * 0.45 + Math.sin(wingPhase) * 0.08;
    leftEyeGroup.scale.setScalar(1);
    rightEyeGroup.scale.setScalar(1);
  };

  const setSplatVisual = (active: boolean, progress: number) => {
    if (!active) {
      resetVisual();
      return;
    }
    // Squash flat against front face of pipe + reveal wide stunned eyes & orange beak toward camera
    const bounce = Math.sin(Math.min(1, progress * 3.5) * Math.PI) * 0.14;
    bodyPivot.scale.set(1.42 + bounce, 1.24 - bounce * 0.5, 0.24);
    // Rotate Y toward +Z camera so player sees the squashed stunned face clearly!
    bodyPivot.rotation.set(0.08, Math.PI * 0.92, Math.sin(progress * 26) * 0.08);
    leftWing.rotation.z = 0.65;
    rightWing.rotation.z = -0.65;
    // Wide stunned comic eyes
    leftEyeGroup.scale.setScalar(1.38);
    rightEyeGroup.scale.setScalar(1.38);
  };

  const setTumbleVisual = (tumbleTime: number) => {
    // Rebound slowly from squash into tumbling fall
    const recover = Math.min(1, tumbleTime * 3.2);
    const sx = 1.35 + (1 - 1.35) * recover;
    const sy = 1.18 + (1 - 1.18) * recover;
    const sz = 0.34 + (1 - 0.34) * recover;
    bodyPivot.scale.set(sx, sy, sz);
    bodyPivot.rotation.set(
      tumbleTime * 6.8,
      Math.PI * 0.85 + tumbleTime * 2.4,
      tumbleTime * 5.2
    );
    leftWing.rotation.z = Math.sin(tumbleTime * 22) * 0.5 + 0.4;
    rightWing.rotation.z = -Math.sin(tumbleTime * 22) * 0.5 - 0.4;
    leftEyeGroup.scale.setScalar(1.28);
    rightEyeGroup.scale.setScalar(1.28);
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return {
    root,
    updateFlight,
    setSplatVisual,
    setTumbleVisual,
    resetVisual,
    dispose
  };
}
