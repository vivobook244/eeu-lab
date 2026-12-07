import type { Locale } from "../../../i18n/config";

/** Formats a finite SI quantity for display without mutating the source value. */
export function formatMeasurementValue(value: number, locale: Locale): string {
  if (!Number.isFinite(value)) {
    return "—";
  }

  const displayValue = Math.abs(value) < 0.005 ? 0 : value;

  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(Object.is(displayValue, -0) ? 0 : displayValue);
}
