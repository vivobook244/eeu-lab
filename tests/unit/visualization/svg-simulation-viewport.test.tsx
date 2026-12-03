import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SvgSimulationViewport } from "../../../src/components/simulation/SvgSimulationViewport";

describe("SvgSimulationViewport", () => {
  it("renders a responsive SVG with a fixed logical viewBox", () => {
    const markup = renderToStaticMarkup(
      <SvgSimulationViewport
        widthPx={800}
        heightPx={400}
        title="Uniform motion"
        description="A particle moves along a horizontal axis."
      />,
    );

    expect(markup).toContain('viewBox="0 0 800 400"');
    expect(markup).toContain('width="100%"');
    expect(markup).toContain('height="100%"');
    expect(markup).toContain('preserveAspectRatio="xMidYMid meet"');
    expect(markup).toContain('role="group"');
  });

  it("connects the accessible title and description to the SVG", () => {
    const markup = renderToStaticMarkup(
      <SvgSimulationViewport
        widthPx={640}
        heightPx={480}
        title="Projectile motion"
        description="A projectile follows a curved trajectory."
      />,
    );
    const titleId = markup.match(/<title id="([^"]+)"/)?.[1];
    const descriptionId = markup.match(/<desc id="([^"]+)"/)?.[1];

    expect(titleId).toBeDefined();
    expect(descriptionId).toBeDefined();
    expect(markup).toContain(`aria-labelledby="${titleId}"`);
    expect(markup).toContain(`aria-describedby="${descriptionId}"`);
    expect(markup).toContain("<title");
    expect(markup).toContain("<desc");
  });

  it("renders SVG scene children without taking ownership of their geometry", () => {
    const markup = renderToStaticMarkup(
      <SvgSimulationViewport
        widthPx={320}
        heightPx={240}
        title="Particle"
        description="A particle at the origin."
      >
        <circle cx="160" cy="120" r="6" data-scene-object="particle" />
      </SvgSimulationViewport>,
    );

    expect(markup).toContain(
      '<circle cx="160" cy="120" r="6" data-scene-object="particle"></circle>',
    );
  });

  it("rejects non-finite or non-positive logical dimensions", () => {
    expect(() =>
      renderToStaticMarkup(
        <SvgSimulationViewport
          widthPx={0}
          heightPx={240}
          title="Invalid viewport"
          description="Invalid dimensions."
        />,
      ),
    ).toThrow(RangeError);

    expect(() =>
      renderToStaticMarkup(
        <SvgSimulationViewport
          widthPx={320}
          heightPx={Number.POSITIVE_INFINITY}
          title="Invalid viewport"
          description="Invalid dimensions."
        />,
      ),
    ).toThrow(RangeError);
  });

  it("requires non-empty accessible text", () => {
    expect(() =>
      renderToStaticMarkup(
        <SvgSimulationViewport
          widthPx={320}
          heightPx={240}
          title=" "
          description="A viewport without a title."
        />,
      ),
    ).toThrow(RangeError);
  });
});
