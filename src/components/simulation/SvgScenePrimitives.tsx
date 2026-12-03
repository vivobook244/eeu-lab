import { useId } from "react";
import type { ScreenPoint2D } from "../../visualization/coordinate-mapping-2d";

export interface SvgGridProps {
  readonly widthPx: number;
  readonly heightPx: number;
  readonly spacingPx: number;
  readonly stroke: string;
  readonly strokeWidthPx?: number;
}

export interface SvgAxisProps {
  readonly start: ScreenPoint2D;
  readonly end: ScreenPoint2D;
  readonly labelPosition: ScreenPoint2D;
  readonly label: string;
  readonly stroke: string;
  readonly strokeWidthPx?: number;
}

export interface ParticleMarkerProps {
  readonly point: ScreenPoint2D;
  readonly radiusPx: number;
  readonly fill: string;
  readonly stroke?: string;
  readonly strokeWidthPx?: number;
  readonly label: string;
}

export interface VectorArrowProps {
  readonly start: ScreenPoint2D;
  readonly end: ScreenPoint2D;
  readonly stroke: string;
  readonly strokeWidthPx?: number;
  readonly label?: string;
  readonly labelPosition?: ScreenPoint2D;
}

export interface TrajectoryPathProps {
  readonly points: readonly ScreenPoint2D[];
  readonly stroke: string;
  readonly strokeWidthPx?: number;
  readonly fill?: string;
  readonly label: string;
}

function assertPositiveFinite(value: number, field: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${field} must be a finite positive number`);
  }
}

function assertFinitePoint(point: ScreenPoint2D, field: string): void {
  if (!Number.isFinite(point.xPx) || !Number.isFinite(point.yPx)) {
    throw new RangeError(`${field} must contain finite screen coordinates`);
  }
}

function assertNonEmptyLabel(label: string, field: string): void {
  if (label.trim().length === 0) {
    throw new RangeError(`${field} must not be empty`);
  }
}

function createSafeSvgId(id: string, prefix: string): string {
  return `${prefix}-${id.replace(/:/g, "")}`;
}

function assertNonZeroVector(start: ScreenPoint2D, end: ScreenPoint2D): void {
  if (start.xPx === end.xPx && start.yPx === end.yPx) {
    throw new RangeError("SVG vector geometry must have a non-zero length");
  }
}

export function SvgGrid({
  widthPx,
  heightPx,
  spacingPx,
  stroke,
  strokeWidthPx = 1,
}: SvgGridProps) {
  const patternId = createSafeSvgId(useId(), "simulation-grid");

  assertPositiveFinite(widthPx, "widthPx");
  assertPositiveFinite(heightPx, "heightPx");
  assertPositiveFinite(spacingPx, "spacingPx");
  assertPositiveFinite(strokeWidthPx, "strokeWidthPx");
  assertNonEmptyLabel(stroke, "stroke");

  return (
    <g aria-hidden="true">
      <defs>
        <pattern
          height={spacingPx}
          id={patternId}
          patternUnits="userSpaceOnUse"
          width={spacingPx}
        >
          <path
            d={`M ${spacingPx} 0 L 0 0 0 ${spacingPx}`}
            fill="none"
            stroke={stroke}
            strokeWidth={strokeWidthPx}
          />
        </pattern>
      </defs>
      <rect width={widthPx} height={heightPx} fill={`url(#${patternId})`} />
    </g>
  );
}

export function SvgAxis({
  start,
  end,
  labelPosition,
  label,
  stroke,
  strokeWidthPx = 2,
}: SvgAxisProps) {
  const markerId = createSafeSvgId(useId(), "simulation-axis-arrow");

  assertFinitePoint(start, "start");
  assertFinitePoint(end, "end");
  assertFinitePoint(labelPosition, "labelPosition");
  assertNonZeroVector(start, end);
  assertPositiveFinite(strokeWidthPx, "strokeWidthPx");
  assertNonEmptyLabel(label, "label");
  assertNonEmptyLabel(stroke, "stroke");

  return (
    <g aria-label={label} role="group">
      <defs>
        <marker
          id={markerId}
          markerHeight="8"
          markerUnits="strokeWidth"
          markerWidth="8"
          orient="auto"
          refX="7"
          refY="4"
        >
          <path d="M 0 0 L 8 4 L 0 8 z" fill={stroke} />
        </marker>
      </defs>
      <line
        markerEnd={`url(#${markerId})`}
        stroke={stroke}
        strokeWidth={strokeWidthPx}
        x1={start.xPx}
        x2={end.xPx}
        y1={start.yPx}
        y2={end.yPx}
      />
      <text fill={stroke} x={labelPosition.xPx} y={labelPosition.yPx}>
        {label}
      </text>
    </g>
  );
}

export function ParticleMarker({
  point,
  radiusPx,
  fill,
  stroke,
  strokeWidthPx = 1,
  label,
}: ParticleMarkerProps) {
  assertFinitePoint(point, "point");
  assertPositiveFinite(radiusPx, "radiusPx");
  assertPositiveFinite(strokeWidthPx, "strokeWidthPx");
  assertNonEmptyLabel(fill, "fill");
  assertNonEmptyLabel(label, "label");

  if (stroke !== undefined) {
    assertNonEmptyLabel(stroke, "stroke");
  }

  return (
    <circle
      aria-label={label}
      cx={point.xPx}
      cy={point.yPx}
      fill={fill}
      r={radiusPx}
      role="img"
      stroke={stroke}
      strokeWidth={stroke === undefined ? undefined : strokeWidthPx}
    />
  );
}

export function VectorArrow({
  start,
  end,
  stroke,
  strokeWidthPx = 2,
  label,
  labelPosition,
}: VectorArrowProps) {
  const markerId = createSafeSvgId(useId(), "simulation-vector-arrow");

  assertFinitePoint(start, "start");
  assertFinitePoint(end, "end");
  assertNonZeroVector(start, end);
  assertPositiveFinite(strokeWidthPx, "strokeWidthPx");
  assertNonEmptyLabel(stroke, "stroke");

  if (label !== undefined) {
    assertNonEmptyLabel(label, "label");
  }

  if (labelPosition !== undefined) {
    assertFinitePoint(labelPosition, "labelPosition");
  }

  const resolvedLabelPosition =
    labelPosition ?? {
      xPx: (start.xPx + end.xPx) / 2,
      yPx: (start.yPx + end.yPx) / 2,
    };

  return (
    <g aria-label={label ?? "Vector"} role="group">
      <defs>
        <marker
          id={markerId}
          markerHeight="8"
          markerUnits="strokeWidth"
          markerWidth="8"
          orient="auto"
          refX="7"
          refY="4"
        >
          <path d="M 0 0 L 8 4 L 0 8 z" fill={stroke} />
        </marker>
      </defs>
      <line
        markerEnd={`url(#${markerId})`}
        stroke={stroke}
        strokeWidth={strokeWidthPx}
        x1={start.xPx}
        x2={end.xPx}
        y1={start.yPx}
        y2={end.yPx}
      />
      {label === undefined ? null : (
        <text fill={stroke} x={resolvedLabelPosition.xPx} y={resolvedLabelPosition.yPx}>
          {label}
        </text>
      )}
    </g>
  );
}

export function TrajectoryPath({
  points,
  stroke,
  strokeWidthPx = 2,
  fill = "none",
  label,
}: TrajectoryPathProps) {
  if (points.length < 2) {
    throw new RangeError("TrajectoryPath requires at least two screen points");
  }

  for (const point of points) {
    assertFinitePoint(point, "points");
  }

  assertPositiveFinite(strokeWidthPx, "strokeWidthPx");
  assertNonEmptyLabel(stroke, "stroke");
  assertNonEmptyLabel(label, "label");

  const pathData = points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.xPx} ${point.yPx}`)
    .join(" ");

  return (
    <path
      aria-label={label}
      d={pathData}
      fill={fill}
      role="img"
      stroke={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidthPx}
    />
  );
}
