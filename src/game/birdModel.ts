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
export function createBirdModel(
  plushTexture: THREE.CanvasTexture,
  featherCardTexture: THREE.CanvasTexture
): BirdVisualController {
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
  const featherCardMat = new THREE.MeshStandardMaterial({
    color: 0xffe44a,
    map: featherCardTexture,
    alphaTest: 0.28,
    side: THREE.DoubleSide,
    roughness: 0.62,
    metalness: 0.02,
    emissive: 0x4d3400,
    emissiveIntensity: 0.2
  });
  const featherShellMat = new THREE.MeshStandardMaterial({
    color: 0xffeb6b,
    map: featherCardTexture,
    alphaTest: 0.22,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
    roughness: 0.72,
    depthWrite: false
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

  materials.push(yellowMat, featherCardMat, featherShellMat, bellyMat, wingTipMat, beakMat, eyeMat, sparkleMat, blushMat);

  // Plump stylized plush body + slightly smaller distinct head (matches reference 3D bird silhouette)
  const bodyGeo = new THREE.IcosahedronGeometry(0.53, 2);
  const headGeo = new THREE.IcosahedronGeometry(0.36, 2);
  geometries.push(bodyGeo, headGeo);

  const bodyMesh = new THREE.Mesh(bodyGeo, yellowMat);
  bodyMesh.scale.set(0.98, 0.94, 1.12);
  bodyMesh.position.set(0, -0.04, 0.08);
  bodyMesh.castShadow = true;
  bodyPivot.add(bodyMesh);

  const headMesh = new THREE.Mesh(headGeo, yellowMat);
  headMesh.position.set(0, 0.34, -0.26);
  headMesh.scale.set(0.98, 0.95, 1.0);
  headMesh.castShadow = true;
  bodyPivot.add(headMesh);

  // Soft lighter belly puff
  const bellyGeo = new THREE.IcosahedronGeometry(0.41, 1);
  geometries.push(bellyGeo);
  const bellyMesh = new THREE.Mesh(bellyGeo, bellyMat);
  bellyMesh.position.set(0, -0.18, -0.06);
  bellyMesh.scale.set(0.92, 0.8, 0.96);
  bodyPivot.add(bellyMesh);

  // Fluffy plush tufts around crown & cheeks
  const tuftGeo = new THREE.ConeGeometry(0.1, 0.22, 6);
  geometries.push(tuftGeo);

  const tuftSpecs: Array<[number, number, number, number, number, number, number]> = [
    [0, 0.68, -0.26, -0.15, 0, 0, 0.9],
    [-0.1, 0.65, -0.18, 0.1, 0, 0.35, 0.75],
    [0.1, 0.65, -0.18, 0.1, 0, -0.35, 0.75],
    [-0.36, 0.08, 0.12, 0.3, 0, 0.95, 0.72],
    [0.36, 0.08, 0.12, 0.3, 0, -0.95, 0.72]
  ];
  for (const [x, y, z, rx, ry, rz, s] of tuftSpecs) {
    const tuft = new THREE.Mesh(tuftGeo, yellowMat);
    tuft.position.set(x, y, z);
    tuft.rotation.set(rx, ry, rz);
    tuft.scale.setScalar(s);
    bodyPivot.add(tuft);
  }

  // Cute round black eyes (facing -Z forward, visible on both sides & front during splat)
  const eyeGeo = new THREE.SphereGeometry(0.105, 10, 10);
  const sparkleGeo = new THREE.SphereGeometry(0.035, 6, 6);
  const blushGeo = new THREE.SphereGeometry(0.075, 8, 6);
  geometries.push(eyeGeo, sparkleGeo, blushGeo);

  const leftEyeGroup = new THREE.Group();
  leftEyeGroup.position.set(-0.18, 0.36, -0.56);
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  const leftSparkle = new THREE.Mesh(sparkleGeo, sparkleMat);
  leftSparkle.position.set(-0.025, 0.035, -0.085);
  leftEyeGroup.add(leftEye, leftSparkle);
  bodyPivot.add(leftEyeGroup);

  const rightEyeGroup = new THREE.Group();
  rightEyeGroup.position.set(0.18, 0.36, -0.56);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  const rightSparkle = new THREE.Mesh(sparkleGeo, sparkleMat);
  rightSparkle.position.set(0.025, 0.035, -0.085);
  rightEyeGroup.add(rightEye, rightSparkle);
  bodyPivot.add(rightEyeGroup);

  const leftBlush = new THREE.Mesh(blushGeo, blushMat);
  leftBlush.position.set(-0.28, 0.24, -0.49);
  leftBlush.scale.set(1.0, 0.6, 0.45);
  const rightBlush = new THREE.Mesh(blushGeo, blushMat);
  rightBlush.position.set(0.28, 0.24, -0.49);
  rightBlush.scale.set(1.0, 0.6, 0.45);
  bodyPivot.add(leftBlush, rightBlush);

  // Small cute orange beak (upper + lower)
  const upperBeakGeo = new THREE.ConeGeometry(0.11, 0.26, 6);
  const lowerBeakGeo = new THREE.ConeGeometry(0.08, 0.18, 6);
  geometries.push(upperBeakGeo, lowerBeakGeo);

  const upperBeak = new THREE.Mesh(upperBeakGeo, beakMat);
  upperBeak.position.set(0, 0.29, -0.7);
  upperBeak.rotation.x = -Math.PI * 0.48;
  bodyPivot.add(upperBeak);

  const lowerBeak = new THREE.Mesh(lowerBeakGeo, beakMat);
  lowerBeak.position.set(0, 0.22, -0.66);
  lowerBeak.rotation.x = -Math.PI * 0.58;
  bodyPivot.add(lowerBeak);

  // Soft outer shell/card feathers wrapping torso & crown for organic fluffy outline
  const shellCardGeo = new THREE.PlaneGeometry(0.24, 0.34);
  geometries.push(shellCardGeo);
  const shellPositions: Array<[number, number, number, number, number, number]> = [
    [-0.42, 0.06, 0.14, 0.2, -0.7, 0.4],
    [0.42, 0.06, 0.14, 0.2, 0.7, -0.4],
    [-0.28, 0.24, 0.36, 0.45, -0.35, 0.2],
    [0.28, 0.24, 0.36, 0.45, 0.35, -0.2],
    [0, 0.36, 0.28, 0.65, 0, 0],
    [-0.3, -0.18, 0.32, -0.35, -0.4, 0.3],
    [0.3, -0.18, 0.32, -0.35, 0.4, -0.3],
    [0, -0.12, 0.48, -0.25, 0, 0]
  ];
  for (const [sx, sy, sz, rx, ry, rz] of shellPositions) {
    const sc = new THREE.Mesh(shellCardGeo, featherShellMat);
    sc.position.set(sx, sy, sz);
    sc.rotation.set(rx, ry, rz);
    bodyPivot.add(sc);
  }

  // Broad feathered wings with left/right pivots + alpha feather cards
  const wingArmGeo = new THREE.SphereGeometry(0.26, 8, 8);
  const featherBladeGeo = new THREE.PlaneGeometry(0.22, 0.56);
  featherBladeGeo.rotateZ(Math.PI / 2);
  featherBladeGeo.rotateX(Math.PI / 2);
  geometries.push(wingArmGeo, featherBladeGeo);

  const buildWing = (side: -1 | 1): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.42, 0.06, 0.04);

    const shoulder = new THREE.Mesh(wingArmGeo, yellowMat);
    shoulder.position.set(side * 0.22, 0, 0);
    shoulder.scale.set(1.1, 0.42, 0.88);
    pivot.add(shoulder);

    // Fan of 8 overlapping alpha-masked feather cards
    for (let i = 0; i < 8; i++) {
      const t = i / 7;
      const blade = new THREE.Mesh(featherBladeGeo, featherCardMat);
      const span = 0.46 + (1 - Math.abs(t - 0.35)) * 0.26;
      blade.scale.set(span / 0.56, 1, 0.95 + (1 - t) * 0.22);
      blade.position.set(
        side * (0.36 + (1 - t) * 0.22),
        0.01 - t * 0.02,
        -0.16 + t * 0.38
      );
      blade.rotation.y = side * (0.32 - t * 0.72);
      blade.rotation.z = side * (0.06 - t * 0.08);
      blade.castShadow = true;
      pivot.add(blade);
    }

    return pivot;
  };

  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  bodyPivot.add(leftWing, rightWing);

  // Fan-shaped feathered tail (9 alpha-masked feather cards in a clean semicircle)
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, -0.02, 0.54);
  const tailBladeGeo = new THREE.PlaneGeometry(0.18, 0.48);
  tailBladeGeo.rotateX(Math.PI / 2);
  geometries.push(tailBladeGeo);

  for (let i = 0; i < 9; i++) {
    const t = (i / 8) * 2 - 1; // -1 .. +1
    const ang = t * 0.68;
    const f = new THREE.Mesh(tailBladeGeo, featherCardMat);
    f.position.set(Math.sin(ang) * 0.22, 0.02, Math.cos(ang) * 0.16);
    f.rotation.y = -ang;
    f.rotation.x = -0.18;
    f.castShadow = true;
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

  let prevFlapAngle = 0;

  const updateFlight = (wingPhase: number, pitch: number, roll: number, flapTimer: number) => {
    bodyPivot.scale.set(1, 1, 1);
    bodyPivot.position.set(0, 0, 0);
    bodyPivot.rotation.set(pitch, 0, roll);

    const flapAmp = flapTimer > 0 ? 0.96 : 0.48;
    const flapAngle = Math.sin(wingPhase) * flapAmp;
    const wingVel = flapAngle - prevFlapAngle;
    prevFlapAngle = flapAngle;

    // Articulated wing kinematics: shoulder sweep + wrist fold + feather lag
    const wristFold = Math.max(0, -wingVel * 1.4) * 0.32;
    const featherLag = Math.max(-0.35, Math.min(0.35, -wingVel * 1.8));

    leftWing.rotation.z = -flapAngle + 0.12;
    rightWing.rotation.z = flapAngle - 0.12;
    leftWing.rotation.x = Math.cos(wingPhase) * 0.22 + featherLag * 0.45;
    rightWing.rotation.x = Math.cos(wingPhase) * 0.22 + featherLag * 0.45;
    leftWing.rotation.y = wristFold;
    rightWing.rotation.y = -wristFold;

    tailGroup.rotation.x = -pitch * 0.52 + Math.sin(wingPhase) * 0.1;
    tailGroup.scale.x = 1 + Math.max(0, -pitch) * 0.22;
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
