import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CartesianKinematicsChart } from "../../../src/components/simulation/CartesianKinematicsChart";
import type { CartesianChartData } from "../../../src/visualization/cartesian-chart-data";

const labels = {
  time: "Waktu",
  position: "Posisi",
  velocity: "Kecepatan",
  acceleration: "Percepatan",
};

const populatedData: CartesianChartData = {
  modelId: "mechanics.constant-acceleration",
  fixedDeltaTimeS: 0.5,
  xAxis: { quantity: "time", unitSymbol: "s" },
  series: [
    {
      quantity: "position",
      unitSymbol: "m",
      points: [
        { x: 0, y: -2 },
        { x: 0.5, y: 1 },
        { x: 1, y: 4 },
      ],
    },
    {
      quantity: "velocity",
      unitSymbol: "m/s",
      points: [
        { x: 0, y: -1 },
        { x: 0.5, y: 2 },
        { x: 1, y: 5 },
      ],
    },
    {
      quantity: "acceleration",
      unitSymbol: "m/s²",
      points: [
        { x: 0, y: 2 },
        { x: 0.5, y: 2 },
        { x: 1, y: 2 },
      ],
    },
  ],
};

describe("CartesianKinematicsChart", () => {
  it("renders separate labeled panels with explicit SI units and a shared time axis", () => {
    const markup = renderToStaticMarkup(
      <CartesianKinematicsChart
        data={populatedData}
        locale="id"
        title="Grafik gerak"
        description="Grafik posisi, kecepatan, dan percepatan terhadap waktu."
        emptyMessage="Belum ada data."
        labels={labels}
      />,
    );

    expect(markup).toContain("Posisi (m)");
    expect(markup).toContain("Kecepatan (m/s)");
    expect(markup).toContain("Percepatan (m/s²)");
    expect(markup).toContain("Waktu (s)");
    expect(markup).toContain('data-quantity="position"');
    expect(markup).toContain('data-quantity="velocity"');
    expect(markup).toContain('data-quantity="acceleration"');
    expect(markup).toContain("<path");
    expect(markup).toContain('tabindex="0"');
    expect(markup).toContain('aria-keyshortcuts="ArrowLeft ArrowRight Home End Escape"');
    expect(markup).toContain("focus-visible:ring-2");
    expect(markup).toContain("Use the left and right arrow keys");
    expect(markup).toContain('role="status" aria-live="polite"');
  });

  it("renders an honest empty state without inventing measurement paths", () => {
    const emptyData: CartesianChartData = {
      ...populatedData,
      series: populatedData.series.map((series) => ({ ...series, points: [] })),
    };

    const markup = renderToStaticMarkup(
      <CartesianKinematicsChart
        data={emptyData}
        locale="en"
        title="Motion graph"
        description="Empty motion graph."
        emptyMessage="No measurements have been recorded."
        labels={{
          time: "Time",
          position: "Position",
          velocity: "Velocity",
          acceleration: "Acceleration",
        }}
      />,
    );

    expect(markup).toContain("No measurements have been recorded.");
    expect(markup).toContain("Time (s)");
    expect(markup).not.toContain("<path");
  });

  it("rejects invalid chart dimensions and missing labels", () => {
    expect(() =>
      renderToStaticMarkup(
        <CartesianKinematicsChart
          data={populatedData}
          locale="id"
          title="Chart"
          description="Description"
          emptyMessage="Empty"
          labels={labels}
          widthPx={200}
        />,
      ),
    ).toThrow(RangeError);

    expect(() =>
      renderToStaticMarkup(
        <CartesianKinematicsChart
          data={populatedData}
          locale="id"
          title="Chart"
          description="Description"
          emptyMessage="Empty"
          labels={{ ...labels, velocity: " " }}
        />,
      ),
    ).toThrow(RangeError);
  });
});
