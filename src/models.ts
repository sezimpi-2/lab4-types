
export type UserRole = "ADMIN" | "ANALYST" | "PASSENGER";

export type FlightStatus = "SCHEDULED" | "DELAYED" | "CANCELLED" | "DEPARTED";

export type RouteStatus = "ACTIVE" | "SEASONAL" | "SUSPENDED";

export type DelayRisk = "LOW" | "MEDIUM" | "HIGH";

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}

export interface Flight {
  id: number;
  flightNumber: string;
  airline: string;
  routeId: number;
  scheduledDeparture: string;
  gate?: string;
  status: FlightStatus;
  readonly createdAt: string;
}

export interface Route {
  id: number;
  origin: string;
  destination: string;
  distanceKm: number;
  seatsPerWeek: number;
  status: RouteStatus;
  readonly createdAt: string;
}

// Прогноз задержки рейса (результат работы AI-модели)
export interface DelayForecast {
  id: number;
  flightId: number;
  delayProbability: number;
  expectedDelayMin: number;
  risk: DelayRisk;
  generatedAt: string;
}

// Прогноз загрузки направления на неделю
export interface LoadForecast {
  id: number;
  routeId: number;
  weekStart: string;
  forecastLoadPercent: number;
  recommendation: string;
}
