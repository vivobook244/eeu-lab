/**
 * Converts an angle expressed in degrees to radians.
 *
 * The conversion preserves negative values and complete rotations.
 */
export function degreesToRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Converts an angle expressed in radians to degrees.
 *
 * The conversion preserves negative values and complete rotations.
 */
export function radiansToDegrees(radians: number): number {
  return (radians * 180) / Math.PI;
}
