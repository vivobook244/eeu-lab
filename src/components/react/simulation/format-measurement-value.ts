import type { Locale } from "../../../i18n/config";

/** Formats a finite SI quantity for display without mutating the source value. */
export function formatMeasurementValue(value: number, locale: Locale): string {
  if (!Number.isFinite(value)) {
    return "—";
  }

  return new Intl.NumberFormat(locale, {
    maximumSignificantDigits: 6,
  }).format(value);
}
