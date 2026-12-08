

import type { FlightResponse, DelayForecastResponse } from "./dto";

export function isRecord(
  x: unknown
): x is Record<string, unknown> {
  return (
    typeof x === "object" &&
    x !== null &&
    !Array.isArray(x)
  );
}

export function isFlightResponse(
  x: unknown
): x is FlightResponse {
  if (!isRecord(x)) {
    return false;
  }

  const validStatus =
    x.status === "SCHEDULED" ||
    x.status === "DELAYED" ||
    x.status === "CANCELLED" ||
    x.status === "DEPARTED";

  return (
    typeof x.id === "number" &&
    Number.isFinite(x.id) &&
    typeof x.flightNumber === "string" &&
    /^[A-Z0-9]{2}\d{1,4}$/.test(x.flightNumber) &&
    typeof x.airline === "string" &&
    typeof x.routeId === "number" &&
    typeof x.scheduledDeparture === "string" &&
    (
      x.gate === undefined ||
      typeof x.gate === "string"
    ) &&
    validStatus &&
    typeof x.createdAt === "string"
  );
}

// Проверка прогноза задержки, полученного от AI-модели.
// Те же ограничения, что в Pydantic-схеме FlightDelayForecast:
// вероятность от 0 до 1, задержка от 0 до 1440 минут.
export function isDelayForecastResponse(
  x: unknown
): x is DelayForecastResponse {
  if (!isRecord(x)) {
    return false;
  }

  const validRisk =
    x.risk === "LOW" ||
    x.risk === "MEDIUM" ||
    x.risk === "HIGH";

  return (
    typeof x.id === "number" &&
    typeof x.flightId === "number" &&
    typeof x.delayProbability === "number" &&
    x.delayProbability >= 0 &&
    x.delayProbability <= 1 &&
    typeof x.expectedDelayMin === "number" &&
    Number.isInteger(x.expectedDelayMin) &&
    x.expectedDelayMin >= 0 &&
    x.expectedDelayMin <= 1440 &&
    validRisk &&
    typeof x.generatedAt === "string"
  );
}
