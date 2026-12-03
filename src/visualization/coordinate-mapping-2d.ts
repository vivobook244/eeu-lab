export type CoordinateAxisDirection = "left" | "right" | "up" | "down";

export interface CoordinateMapping2D {
  readonly originXPx: number;
  readonly originYPx: number;
  readonly pixelsPerMeter: number;
  readonly positiveXDirection: "left" | "right";
  readonly positiveYDirection: "up" | "down";
}

export interface WorldPoint2D {
  readonly xM: number;
  readonly yM: number;
}

export interface ScreenPoint2D {
  readonly xPx: number;
  readonly yPx: number;
}

export type CoordinateMappingIssueField =
  | "mapping"
  | "originXPx"
  | "originYPx"
  | "pixelsPerMeter"
  | "positiveXDirection"
  | "positiveYDirection"
  | "point"
  | "xM"
  | "yM"
  | "xPx"
  | "yPx";

export type CoordinateMappingIssueCode =
  | "not-object"
  | "not-number"
  | "not-finite"
  | "not-positive"
  | "invalid-direction"
  | "non-finite-result";

export interface CoordinateMappingIssue {
  readonly field: CoordinateMappingIssueField;
  readonly code: CoordinateMappingIssueCode;
}

export type CoordinateTransformResult<T> =
  | {
      readonly valid: true;
      readonly value: T;
    }
  | {
      readonly valid: false;
      readonly issues: readonly CoordinateMappingIssue[];
    };

export interface CoordinateMapper2D {
  readonly mapping: CoordinateMapping2D;
  worldToScreen(point: unknown): CoordinateTransformResult<ScreenPoint2D>;
  screenToWorld(point: unknown): CoordinateTransformResult<WorldPoint2D>;
}

export type CoordinateMapperCreationResult =
  | {
      readonly valid: true;
      readonly value: CoordinateMapper2D;
    }
  | {
      readonly valid: false;
      readonly issues: readonly CoordinateMappingIssue[];
    };

type PointCoordinates =
  | {
      readonly valid: true;
      readonly x: number;
      readonly y: number;
    }
  | {
      readonly valid: false;
      readonly issues: readonly CoordinateMappingIssue[];
    };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPointCoordinates(
  input: unknown,
  xField: "xM" | "xPx",
  yField: "yM" | "yPx",
): PointCoordinates {
  if (!isRecord(input)) {
    return {
      valid: false,
      issues: [{ field: "point", code: "not-object" }],
    };
  }

  const issues: CoordinateMappingIssue[] = [];
  const x = input[xField];
  const y = input[yField];

  if (typeof x !== "number") {
    issues.push({ field: xField, code: "not-number" });
  } else if (!Number.isFinite(x)) {
    issues.push({ field: xField, code: "not-finite" });
  }

  if (typeof y !== "number") {
    issues.push({ field: yField, code: "not-number" });
  } else if (!Number.isFinite(y)) {
    issues.push({ field: yField, code: "not-finite" });
  }

  if (issues.length > 0) {
    return { valid: false, issues };
  }

  return {
    valid: true,
    x: x as number,
    y: y as number,
  };
}

/**
 * Creates an immutable, uniform-scale mapper between SI world metres and
 * screen pixels. Axis directions are explicit; no implicit y-axis inversion
 * or coordinate rounding is performed.
 */
export function createCoordinateMapper2D(input: unknown): CoordinateMapperCreationResult {
  if (!isRecord(input)) {
    return {
      valid: false,
      issues: [{ field: "mapping", code: "not-object" }],
    };
  }

  const issues: CoordinateMappingIssue[] = [];
  const originXPx = input.originXPx;
  const originYPx = input.originYPx;
  const pixelsPerMeter = input.pixelsPerMeter;
  const positiveXDirection = input.positiveXDirection;
  const positiveYDirection = input.positiveYDirection;

  for (const [field, value] of [
    ["originXPx", originXPx],
    ["originYPx", originYPx],
    ["pixelsPerMeter", pixelsPerMeter],
  ] as const) {
    if (typeof value !== "number") {
      issues.push({ field, code: "not-number" });
    } else if (!Number.isFinite(value)) {
      issues.push({ field, code: "not-finite" });
    }
  }

  if (typeof pixelsPerMeter === "number" && Number.isFinite(pixelsPerMeter)) {
    if (pixelsPerMeter <= 0) {
      issues.push({ field: "pixelsPerMeter", code: "not-positive" });
    }
  }

  if (positiveXDirection !== "left" && positiveXDirection !== "right") {
    issues.push({ field: "positiveXDirection", code: "invalid-direction" });
  }

  if (positiveYDirection !== "up" && positiveYDirection !== "down") {
    issues.push({ field: "positiveYDirection", code: "invalid-direction" });
  }

  if (issues.length > 0) {
    return { valid: false, issues };
  }

  const mapping: CoordinateMapping2D = Object.freeze({
    originXPx: originXPx as number,
    originYPx: originYPx as number,
    pixelsPerMeter: pixelsPerMeter as number,
    positiveXDirection: positiveXDirection as "left" | "right",
    positiveYDirection: positiveYDirection as "up" | "down",
  });

  const xSign = mapping.positiveXDirection === "right" ? 1 : -1;
  const ySign = mapping.positiveYDirection === "down" ? 1 : -1;

  const mapper: CoordinateMapper2D = {
    mapping,

    worldToScreen(point) {
      const coordinates = readPointCoordinates(point, "xM", "yM");

      if (!coordinates.valid) {
        return { valid: false, issues: coordinates.issues };
      }

      const xPx = mapping.originXPx + coordinates.x * mapping.pixelsPerMeter * xSign;
      const yPx = mapping.originYPx + coordinates.y * mapping.pixelsPerMeter * ySign;
      const outputIssues: CoordinateMappingIssue[] = [];

      if (!Number.isFinite(xPx)) {
        outputIssues.push({ field: "xPx", code: "non-finite-result" });
      }

      if (!Number.isFinite(yPx)) {
        outputIssues.push({ field: "yPx", code: "non-finite-result" });
      }

      if (outputIssues.length > 0) {
        return { valid: false, issues: outputIssues };
      }

      return {
        valid: true,
        value: Object.freeze({ xPx, yPx }),
      };
    },

    screenToWorld(point) {
      const coordinates = readPointCoordinates(point, "xPx", "yPx");

      if (!coordinates.valid) {
        return { valid: false, issues: coordinates.issues };
      }

      const xM = ((coordinates.x - mapping.originXPx) / mapping.pixelsPerMeter) * xSign;
      const yM = ((coordinates.y - mapping.originYPx) / mapping.pixelsPerMeter) * ySign;
      const outputIssues: CoordinateMappingIssue[] = [];

      if (!Number.isFinite(xM)) {
        outputIssues.push({ field: "xM", code: "non-finite-result" });
      }

      if (!Number.isFinite(yM)) {
        outputIssues.push({ field: "yM", code: "non-finite-result" });
      }

      if (outputIssues.length > 0) {
        return { valid: false, issues: outputIssues };
      }

      return {
        valid: true,
        value: Object.freeze({ xM, yM }),
      };
    },
  };

  return {
    valid: true,
    value: Object.freeze(mapper),
  };
}
