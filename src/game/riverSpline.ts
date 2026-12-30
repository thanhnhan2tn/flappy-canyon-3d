export interface RiverSample {
  x: number;
  z: number;
  /** Unit tangent along forward flight (-Z) */
  tx: number;
  tz: number;
  /** Unit right-hand normal */
  nx: number;
  nz: number;
  /** Signed horizontal curvature (positive = curving right, negative = curving left) */
  curvature: number;
}

/**
 * Clean-room parametric meandering river centerline along -Z.
 * Preserves exact longitudinal Z distance for 100% deterministic pipe reachability,
 * while giving the canyon, bird banking, and camera rich horizontal curves.
 */
export function sampleRiver(z: number, lateralOffset = 0): RiverSample {
  const s = -z;
  const xCenter =
    Math.sin(s * 0.021) * 4.8 +
    Math.sin(s * 0.0085 + 1.1) * 2.9;

  // dx/ds
  const dxds =
    0.021 * 4.8 * Math.cos(s * 0.021) +
    0.0085 * 2.9 * Math.cos(s * 0.0085 + 1.1);

  // d2x/ds2 for banking curvature
  const d2xds2 =
    -(0.021 * 0.021) * 4.8 * Math.sin(s * 0.021) -
    (0.0085 * 0.0085) * 2.9 * Math.sin(s * 0.0085 + 1.1);

  const invLen = 1 / Math.hypot(dxds, 1);
  const tx = dxds * invLen;
  const tz = -1 * invLen;
  const nx = -tz;
  const nz = tx;

  return {
    x: xCenter + nx * lateralOffset,
    z: z + nz * lateralOffset,
    tx,
    tz,
    nx,
    nz,
    curvature: d2xds2
  };
}
