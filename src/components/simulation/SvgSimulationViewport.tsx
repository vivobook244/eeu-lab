import { useId, type ReactNode } from "react";

export interface SvgSimulationViewportProps {
  readonly widthPx: number;
  readonly heightPx: number;
  readonly title: string;
  readonly description: string;
  readonly className?: string;
  readonly children?: ReactNode;
}

/**
 * Accessible, responsive SVG surface for a simulation scene.
 *
 * The dimensions define the logical viewBox. The parent controls the rendered
 * box size; preserveAspectRatio keeps the scientific geometry undistorted.
 */
export function SvgSimulationViewport({
  widthPx,
  heightPx,
  title,
  description,
  className = "block h-full w-full",
  children,
}: SvgSimulationViewportProps) {
  const titleId = useId();
  const descriptionId = useId();

  if (!Number.isFinite(widthPx) || widthPx <= 0) {
    throw new RangeError("Simulation viewport widthPx must be a finite positive number");
  }

  if (!Number.isFinite(heightPx) || heightPx <= 0) {
    throw new RangeError("Simulation viewport heightPx must be a finite positive number");
  }

  if (title.trim().length === 0 || description.trim().length === 0) {
    throw new RangeError("Simulation viewport title and description must not be empty");
  }

  return (
    <svg
      aria-describedby={descriptionId}
      aria-labelledby={titleId}
      aria-roledescription="simulation viewport"
      className={className}
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      role="group"
      viewBox={`0 0 ${widthPx} ${heightPx}`}
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title id={titleId}>{title}</title>
      <desc id={descriptionId}>{description}</desc>
      {children}
    </svg>
  );
}
