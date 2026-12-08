
import type {
  User,
  Flight,
  Route,
  DelayForecast,
  DelayRisk,
  LoadForecast
} from "./models";

import type {
  UserResponse,
  FlightResponse,
  RouteResponse,
  DelayForecastResponse,
  LoadForecastResponse,
  Paginated
} from "./dto";

export function toUserResponse(user: User): UserResponse {
  return {
    id: user.id,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt
  };
}

export function toFlightResponse(
  flight: Flight
): FlightResponse {
  return {
    id: flight.id,
    flightNumber: flight.flightNumber,
    airline: flight.airline,
    routeId: flight.routeId,
    scheduledDeparture: flight.scheduledDeparture,
    ...(flight.gate !== undefined
      ? { gate: flight.gate }
      : {}),
    status: flight.status,
    createdAt: flight.createdAt
  };
}

export function toRouteResponse(
  route: Route
): RouteResponse {
  return {
    id: route.id,
    origin: route.origin,
    destination: route.destination,
    distanceKm: route.distanceKm,
    seatsPerWeek: route.seatsPerWeek,
    status: route.status,
    createdAt: route.createdAt
  };
}

export function toDelayForecastResponse(
  forecast: DelayForecast
): DelayForecastResponse {
  return {
    id: forecast.id,
    flightId: forecast.flightId,
    delayProbability: forecast.delayProbability,
    expectedDelayMin: forecast.expectedDelayMin,
    risk: forecast.risk,
    generatedAt: forecast.generatedAt
  };
}

export function toLoadForecastResponse(
  forecast: LoadForecast
): LoadForecastResponse {
  return {
    id: forecast.id,
    routeId: forecast.routeId,
    weekStart: forecast.weekStart,
    forecastLoadPercent: forecast.forecastLoadPercent,
    recommendation: forecast.recommendation
  };
}

// Уровень риска по ожидаемой задержке (так же считает REST API и AI-сервис)
export function getDelayRisk(expectedDelayMin: number): DelayRisk {
  if (expectedDelayMin < 15) {
    return "LOW";
  }

  if (expectedDelayMin < 45) {
    return "MEDIUM";
  }

  return "HIGH";
}

export function paginate<T>(
  items: T[],
  page: number,
  limit: number
): Paginated<T> {
  const safePage = Math.max(1, Math.floor(page));
  const safeLimit = Math.max(1, Math.floor(limit));
  const start = (safePage - 1) * safeLimit;

  return {
    items: items.slice(start, start + safeLimit),
    total: items.length,
    page: safePage,
    limit: safeLimit
  };
}
