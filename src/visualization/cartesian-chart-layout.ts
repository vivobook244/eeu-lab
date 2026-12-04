export interface NumericAxisScale {
  readonly minimum: number;
  readonly maximum: number;
  readonly tickStep: number;
  readonly ticks: readonly number[];
}

/**
 * Creates a zero-inclusive, human-readable linear axis for finite values.
 * Empty data receives a stable 0..1 scale so a chart can render its empty state.
 */
export function createNumericAxisScale(
  values: readonly number[],
  targetTickCount = 5,
): NumericAxisScale {
  if (!Number.isSafeInteger(targetTickCount) || targetTickCount < 2 || targetTickCount > 10) {
    throw new RangeError("targetTickCount must be a safe integer from 2 through 10");
  }

  let dataMinimum = 0;
  let dataMaximum = 0;

  for (const value of values) {
    if (!Number.isFinite(value)) {
      throw new RangeError("Axis values must be finite numbers");
    }
    dataMinimum = Math.min(dataMinimum, value);
    dataMaximum = Math.max(dataMaximum, value);
  }

  if (values.length === 0) dataMaximum = 1;
  if (dataMinimum === dataMaximum) dataMaximum = dataMinimum + 1;

  const range = dataMaximum - dataMinimum;
  if (!Number.isFinite(range) || range <= 0) {
    throw new RangeError("Axis range must be finite and positive");
  }

  const rawStep = range / (targetTickCount - 1);
  const magnitude = 10 ** Math.floor(Math.log10(rawStep));
  const normalizedStep = rawStep / magnitude;
  const multiplier =
    normalizedStep <= 1 ? 1 : normalizedStep <= 2 ? 2 : normalizedStep <= 5 ? 5 : 10;
  const tickStep = multiplier * magnitude;

  if (!Number.isFinite(tickStep) || tickStep <= 0) {
    throw new RangeError("Axis tick step must be finite and positive");
  }

  const minimum = Math.floor(dataMinimum / tickStep) * tickStep;
  const maximum = Math.ceil(dataMaximum / tickStep) * tickStep;

  if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum <= minimum) {
    throw new RangeError("Axis bounds must be finite and increasing");
  }

  const tickCount = Math.round((maximum - minimum) / tickStep) + 1;
  if (!Number.isSafeInteger(tickCount) || tickCount > 101) {
    throw new RangeError("Axis would require too many tick marks");
  }

  const ticks = Array.from({ length: tickCount }, (_, index) => {
    const value = minimum + index * tickStep;
    return Object.is(value, -0) ? 0 : value;
  });

  return Object.freeze({
    minimum,
    maximum,
    tickStep,
    ticks: Object.freeze(ticks),
  });
}

/** Maps one finite data value into an arbitrary screen-space interval. */
export function mapNumericValueToRange(
  value: number,
  scale: NumericAxisScale,
  rangeStart: number,
  rangeEnd: number,
): number {
  if (
    !Number.isFinite(value) ||
    !Number.isFinite(rangeStart) ||
    !Number.isFinite(rangeEnd) ||
    !Number.isFinite(scale.minimum) ||
    !Number.isFinite(scale.maximum) ||
    scale.maximum <= scale.minimum
  ) {
    throw new RangeError("Chart mapping requires finite values and an increasing axis scale");
  }

  const mapped =
    rangeStart +
    ((value - scale.minimum) / (scale.maximum - scale.minimum)) * (rangeEnd - rangeStart);

  if (!Number.isFinite(mapped)) {
    throw new RangeError("Chart mapping produced a non-finite screen coordinate");
  }

  return Object.is(mapped, -0) ? 0 : mapped;
}
