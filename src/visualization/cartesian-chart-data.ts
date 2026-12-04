import type { KinematicsGraphData } from "../simulation/graph/kinematics-graph-data";

export interface CartesianChartPoint {
  readonly x: number;
  readonly y: number;
}

export interface CartesianChartSeries {
  readonly quantity: "position" | "velocity" | "acceleration";
  readonly unitSymbol: "m" | "m/s" | "m/s²";
  readonly points: readonly CartesianChartPoint[];
}

export interface CartesianChartData {
  readonly modelId: KinematicsGraphData["modelId"];
  readonly fixedDeltaTimeS: KinematicsGraphData["fixedDeltaTimeS"];
  readonly xAxis: KinematicsGraphData["xAxis"];
  readonly series: readonly CartesianChartSeries[];
}

/**
 * Adapts typed kinematics graph data to a renderer-neutral Cartesian contract.
 *
 * This boundary preserves SI values and point order. It performs no physics,
 * unit conversion, rounding, sorting, or renderer-specific work.
 */
export function createCartesianChartData(graph: KinematicsGraphData): CartesianChartData {
  return {
    modelId: graph.modelId,
    fixedDeltaTimeS: graph.fixedDeltaTimeS,
    xAxis: graph.xAxis,
    series: graph.series.map((series) => {
      switch (series.quantity) {
        case "position":
          return {
            quantity: series.quantity,
            unitSymbol: series.unitSymbol,
            points: series.points.map((point) => ({
              x: point.timeS,
              y: point.valueM,
            })),
          };
        case "velocity":
          return {
            quantity: series.quantity,
            unitSymbol: series.unitSymbol,
            points: series.points.map((point) => ({
              x: point.timeS,
              y: point.valueMPerS,
            })),
          };
        case "acceleration":
          return {
            quantity: series.quantity,
            unitSymbol: series.unitSymbol,
            points: series.points.map((point) => ({
              x: point.timeS,
              y: point.valueMPerS2,
            })),
          };
      }
    }),
  };
}
