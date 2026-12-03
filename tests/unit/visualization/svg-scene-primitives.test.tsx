import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  ParticleMarker,
  SvgAxis,
  SvgGrid,
  TrajectoryPath,
  VectorArrow,
} from "../../../src/components/simulation/SvgScenePrimitives";

describe("SVG scene primitives", () => {
  it("renders a screen-space grid with a unique pattern definition", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <SvgGrid widthPx={400} heightPx={300} spacingPx={20} stroke="#ddd" />
      </svg>,
    );

    const patternId = markup.match(/<pattern height="20" id="([^"]+)"/)?.[1];

    expect(patternId).toBeDefined();
    expect(markup).toContain('width="20"');
    expect(markup).toContain(`fill="url(#${patternId})"`);
  });

  it("renders an accessible axis with an arrowhead and label", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <SvgAxis
          start={{ xPx: 10, yPx: 100 }}
          end={{ xPx: 300, yPx: 100 }}
          labelPosition={{ xPx: 305, yPx: 105 }}
          label="x (m)"
          stroke="#333"
        />
      </svg>,
    );

    expect(markup).toContain('aria-label="x (m)"');
    expect(markup).toContain('marker-end="url(#simulation-axis-arrow-');
    expect(markup).toContain('x1="10"');
    expect(markup).toContain('x2="300"');
    expect(markup).toContain("x (m)");
  });

  it("renders a labeled particle marker in screen coordinates", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <ParticleMarker
          point={{ xPx: 120, yPx: 80 }}
          radiusPx={6}
          fill="#2563eb"
          label="Particle A"
        />
      </svg>,
    );

    expect(markup).toContain('cx="120"');
    expect(markup).toContain('cy="80"');
    expect(markup).toContain('r="6"');
    expect(markup).toContain('aria-label="Particle A"');
  });

  it("renders a vector arrow with a midpoint label by default", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <VectorArrow
          start={{ xPx: 20, yPx: 40 }}
          end={{ xPx: 120, yPx: 80 }}
          stroke="#dc2626"
          label="v"
        />
      </svg>,
    );

    expect(markup).toContain('marker-end="url(#simulation-vector-arrow-');
    expect(markup).toContain('x="70"');
    expect(markup).toContain('y="60"');
    expect(markup).toContain(">v</text>");
  });

  it("renders a trajectory as an accessible path", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <TrajectoryPath
          points={[
            { xPx: 0, yPx: 100 },
            { xPx: 50, yPx: 60 },
            { xPx: 100, yPx: 20 },
          ]}
          stroke="#16a34a"
          label="Particle trajectory"
        />
      </svg>,
    );

    expect(markup).toContain('d="M 0 100 L 50 60 L 100 20"');
    expect(markup).toContain('aria-label="Particle trajectory"');
    expect(markup).toContain('fill="none"');
  });

  it("rejects degenerate or non-finite primitive geometry", () => {
    expect(() =>
      renderToStaticMarkup(
        <svg>
          <ParticleMarker
            point={{ xPx: 0, yPx: 0 }}
            radiusPx={0}
            fill="#000"
            label="Invalid particle"
          />
        </svg>,
      ),
    ).toThrow(RangeError);

    expect(() =>
      renderToStaticMarkup(
        <svg>
          <VectorArrow
            start={{ xPx: 1, yPx: 1 }}
            end={{ xPx: 1, yPx: 1 }}
            stroke="#000"
          />
        </svg>,
      ),
    ).toThrow(RangeError);

    expect(() =>
      renderToStaticMarkup(
        <svg>
          <TrajectoryPath points={[{ xPx: 0, yPx: 0 }]} stroke="#000" label="Invalid path" />
        </svg>,
      ),
    ).toThrow(RangeError);
  });

  it("creates distinct marker identifiers for multiple arrows", () => {
    const markup = renderToStaticMarkup(
      <svg>
        <VectorArrow
          start={{ xPx: 0, yPx: 0 }}
          end={{ xPx: 10, yPx: 0 }}
          stroke="#000"
          label="A"
        />
        <VectorArrow
          start={{ xPx: 0, yPx: 10 }}
          end={{ xPx: 10, yPx: 10 }}
          stroke="#000"
          label="B"
        />
      </svg>,
    );
    const markerIds = [...markup.matchAll(/<marker id="([^"]+)"/g)].map((match) => match[1]);

    expect(markerIds).toHaveLength(2);
    expect(new Set(markerIds).size).toBe(2);
  });
});
