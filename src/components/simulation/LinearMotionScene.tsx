import type { ConstantAccelerationState } from "../../physics/models/mechanics/constant-acceleration-contract";
import type { Locale } from "../../i18n/config";
import { formatMeasurementValue } from "../react/simulation/format-measurement-value";
import { SvgAxis, ParticleMarker, SvgGrid, VectorArrow } from "./SvgScenePrimitives";
import { SvgSimulationViewport } from "./SvgSimulationViewport";
import { createCoordinateMapper2D } from "../../visualization/coordinate-mapping-2d";

export interface LinearMotionSceneMessages {
  readonly title: string;
  readonly description: string;
  readonly objectLabel: string;
  readonly velocityVectorLabel: string;
  readonly axisLabel: string;
  readonly invalidSceneMessage: string;
}

export interface LinearMotionSceneProps {
  readonly state: ConstantAccelerationState;
  readonly locale: Locale;
  readonly messages: LinearMotionSceneMessages;
}

/**
 * Renders one-dimensional motion from a single authoritative Runtime state.
 * The camera follows only after the object reaches the edge of the initial view.
 */
export function LinearMotionScene({ state, locale, messages }: LinearMotionSceneProps) {
  const cameraOffsetM =
    state.positionM > 12 ? state.positionM - 12 : state.positionM < -12 ? state.positionM + 12 : 0;
  const visiblePositionM = state.positionM - cameraOffsetM;
  const mapperResult = createCoordinateMapper2D({
    originXPx: 400,
    originYPx: 156,
    pixelsPerMeter: 24,
    positiveXDirection: "right",
    positiveYDirection: "up",
  });

  if (!mapperResult.valid) {
    return <p role="alert">{messages.invalidSceneMessage}</p>;
  }

  const particle = mapperResult.value.worldToScreen({ xM: visiblePositionM, yM: 0 });
  const velocityOffsetM =
    state.velocityMPerS === 0
      ? 0
      : Math.sign(state.velocityMPerS) *
        Math.min(2, Math.max(0.35, Math.abs(state.velocityMPerS) * 0.2));
  const velocityTip = mapperResult.value.worldToScreen({
    xM: visiblePositionM + velocityOffsetM,
    yM: 0,
  });

  if (!particle.valid || !velocityTip.valid) {
    return <p role="alert">{messages.invalidSceneMessage}</p>;
  }

  return (
    <div
      className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
      data-testid="simulation-viewport"
    >
      <SvgSimulationViewport
        widthPx={800}
        heightPx={240}
        title={messages.title}
        description={messages.description}
        className="block h-auto w-full"
      >
        <SvgGrid widthPx={800} heightPx={240} spacingPx={40} stroke="#e2e8f0" />
        <rect x="40" y="148" width="720" height="16" rx="8" fill="#cbd5e1" />
        <SvgAxis
          start={{ xPx: 40, yPx: 156 }}
          end={{ xPx: 760, yPx: 156 }}
          labelPosition={{ xPx: 716, yPx: 139 }}
          label={messages.axisLabel}
          stroke="#475569"
        />
        <g data-testid="simulation-object">
          <ParticleMarker
            point={particle.value}
            radiusPx={13}
            fill="#2563eb"
            stroke="#ffffff"
            strokeWidthPx={3}
            label={messages.objectLabel}
          />
        </g>
        {velocityOffsetM === 0 ? null : (
          <g data-testid="velocity-vector">
            <VectorArrow
              start={particle.value}
              end={velocityTip.value}
              stroke="#0d9488"
              strokeWidthPx={3}
              label={messages.velocityVectorLabel}
              labelPosition={{
                xPx: (particle.value.xPx + velocityTip.value.xPx) / 2,
                yPx: 125,
              }}
            />
          </g>
        )}
        <text x="400" y="214" fill="#475569" fontSize="15" fontWeight="600" textAnchor="middle">
          x = {formatMeasurementValue(state.positionM, locale)} m
        </text>
      </SvgSimulationViewport>
    </div>
  );
}
