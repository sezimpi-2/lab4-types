
import type {
  User,
  Flight,
  Route,
  DelayForecast,
  LoadForecast
} from "./models";

export type CreateFlightDto = Omit<
  Flight,
  "id" | "createdAt"
>;

export type UpdateFlightDto = Partial<CreateFlightDto>;

export type FlightResponse = Flight;

export type CreateRouteDto = Omit<
  Route,
  "id" | "createdAt"
>;

export type UpdateRouteDto = Partial<CreateRouteDto>;

export type RouteResponse = Route;

// Клиент запрашивает прогноз только по рейсу,
// остальные поля рассчитывает сервер
export type CreateDelayForecastDto = Pick<
  DelayForecast,
  "flightId"
>;

export type DelayForecastResponse = DelayForecast;

export type LoadForecastResponse = LoadForecast;

export type UserResponse = Omit<User, "passwordHash">;

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };
