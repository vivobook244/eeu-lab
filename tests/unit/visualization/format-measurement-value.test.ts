import { describe, expect, it } from "vitest";
import { formatMeasurementValue } from "../../../src/components/react/simulation/format-measurement-value";

describe("formatMeasurementValue", () => {
  it("limits Indonesian measurements to two decimal places and uses a decimal comma", () => {
    expect(formatMeasurementValue(1234.5678, "id")).toBe("1.234,57");
    expect(formatMeasurementValue(0.125, "id")).toBe("0,13");
  });

  it("limits English measurements to two decimal places and uses a decimal point", () => {
    expect(formatMeasurementValue(1234.5678, "en")).toBe("1,234.57");
    expect(formatMeasurementValue(0.125, "en")).toBe("0.13");
  });

  it("does not add unnecessary trailing zeroes", () => {
    expect(formatMeasurementValue(2.5, "id")).toBe("2,5");
    expect(formatMeasurementValue(5, "en")).toBe("5");
  });

  it("rounds displayed values at the second decimal place", () => {
    expect(formatMeasurementValue(1.234, "id")).toBe("1,23");
    expect(formatMeasurementValue(1.235, "en")).toBe("1.24");
  });

  it("normalizes negative zero and marks non-finite values as unavailable", () => {
    expect(formatMeasurementValue(-0, "id")).toBe("0");
    expect(formatMeasurementValue(Number.NaN, "en")).toBe("—");
    expect(formatMeasurementValue(Number.POSITIVE_INFINITY, "en")).toBe("—");
  });
});
