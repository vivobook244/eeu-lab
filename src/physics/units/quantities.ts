/**
 * Semantic scalar aliases for the SI quantities used by introductory mechanics.
 *
 * These aliases intentionally remain plain numbers: their names document the
 * expected unit but do not provide nominal type safety. Keep units explicit in
 * parameter and state property names at domain boundaries.
 */
export type LengthM = number;
export type MassKg = number;
export type TimeS = number;
export type VelocityMPerS = number;
export type AccelerationMPerS2 = number;
