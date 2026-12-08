
import type {
  Result,
  FlightResponse,
  DelayForecastResponse
} from "./dto";
import { isFlightResponse, isDelayForecastResponse } from "./guards";

// Безопасный разбор JSON: данные не считаются корректными,
// пока не прошли проверку type guard
function parseJson<T>(
  json: string,
  guard: (x: unknown) => x is T,
  typeName: string
): Result<T> {
  let data: unknown;

  try {
    data = JSON.parse(json);
  } catch {
    return {
      ok: false,
      status: 400,
      message: "Некорректный JSON"
    };
  }

  if (!guard(data)) {
    return {
      ok: false,
      status: 422,
      message: `Данные не соответствуют ${typeName}`
    };
  }

  return { ok: true, data };
}

export function parseFlightResponse(
  json: string
): Result<FlightResponse> {
  return parseJson(json, isFlightResponse, "FlightResponse");
}

export function parseDelayForecastResponse(
  json: string
): Result<DelayForecastResponse> {
  return parseJson(json, isDelayForecastResponse, "DelayForecastResponse");
}
