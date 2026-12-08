
import type {
  Flight,
  Route,
  DelayForecast,
  LoadForecast,
  User
} from "./models";
import {
  toFlightResponse,
  toRouteResponse,
  toDelayForecastResponse,
  toLoadForecastResponse,
  toUserResponse,
  getDelayRisk,
  paginate
} from "./mappers";
import { parseFlightResponse, parseDelayForecastResponse } from "./api";

const routes: Route[] = [
  {
    id: 1,
    origin: "FRU",
    destination: "IST",
    distanceKm: 3720,
    seatsPerWeek: 1323,
    status: "ACTIVE",
    createdAt: "2026-09-01T09:00:00Z"
  },
  {
    id: 2,
    origin: "FRU",
    destination: "SVO",
    distanceKm: 2990,
    seatsPerWeek: 1540,
    status: "ACTIVE",
    createdAt: "2026-09-01T09:00:00Z"
  },
  {
    id: 3,
    origin: "OSS",
    destination: "FRU",
    distanceKm: 300,
    seatsPerWeek: 532,
    status: "SEASONAL",
    createdAt: "2026-09-02T09:00:00Z"
  }
];

const flights: Flight[] = [
  {
    id: 1,
    flightNumber: "KR501",
    airline: "Ала-Тоо Эйр",
    routeId: 1,
    scheduledDeparture: "2026-12-10T08:15:00+06:00",
    gate: "A3",
    status: "SCHEDULED",
    createdAt: "2026-11-01T09:00:00Z"
  },
  {
    id: 2,
    flightNumber: "KR503",
    airline: "Ала-Тоо Эйр",
    routeId: 2,
    scheduledDeparture: "2026-12-10T07:40:00+06:00",
    status: "DELAYED",
    createdAt: "2026-11-01T09:00:00Z"
  },
  {
    id: 3,
    flightNumber: "KR505",
    airline: "Ала-Тоо Эйр",
    routeId: 3,
    scheduledDeparture: "2026-12-10T12:30:00+06:00",
    status: "SCHEDULED",
    createdAt: "2026-11-02T09:00:00Z"
  }
];

const delayForecasts: DelayForecast[] = [
  {
    id: 1,
    flightId: 1,
    delayProbability: 0.1,
    expectedDelayMin: 5,
    risk: getDelayRisk(5),
    generatedAt: "2026-12-09T18:00:00Z"
  },
  {
    id: 2,
    flightId: 2,
    delayProbability: 0.72,
    expectedDelayMin: 55,
    risk: getDelayRisk(55),
    generatedAt: "2026-12-09T18:00:00Z"
  },
  {
    id: 3,
    flightId: 3,
    delayProbability: 0.15,
    expectedDelayMin: 0,
    risk: getDelayRisk(0),
    generatedAt: "2026-12-09T18:00:00Z"
  }
];

const loadForecasts: LoadForecast[] = [
  {
    id: 1,
    routeId: 1,
    weekStart: "2026-12-14",
    forecastLoadPercent: 98,
    recommendation: "Увеличить ёмкость"
  },
  {
    id: 2,
    routeId: 3,
    weekStart: "2026-12-14",
    forecastLoadPercent: 49,
    recommendation: "Сократить частоту рейсов"
  }
];

const user: User = {
  id: 10,
  email: "analyst@alatoo-air.example",
  passwordHash: "demo-hash-not-a-real-password",
  role: "ANALYST",
  createdAt: "2026-09-01T09:00:00Z"
};

console.log("=== Рейсы ===");
console.log(flights.map(toFlightResponse));

console.log("=== Направления ===");
console.log(routes.map(toRouteResponse));

console.log("=== Прогнозы задержки ===");
console.log(delayForecasts.map(toDelayForecastResponse));

console.log("=== Прогнозы загрузки направлений ===");
console.log(loadForecasts.map(toLoadForecastResponse));

console.log("=== Пользователь без passwordHash ===");
console.log(toUserResponse(user));

console.log("=== Первая страница рейсов ===");
console.log(paginate(flights, 1, 2));

console.log("=== Проверка JSON рейса ===");

const flightJson = [
  JSON.stringify(flights[0]),
  JSON.stringify({ ...flights[0], id: "не число" }),
  JSON.stringify({
    flightNumber: "KR501",
    airline: "Ала-Тоо Эйр"
  }),
  JSON.stringify({ ...flights[0], status: "LANDED" }),
  "{invalid json"
];

for (const json of flightJson) {
  console.log(parseFlightResponse(json));
}

console.log("=== Проверка JSON прогноза от AI-модели ===");

const forecastJson = [
  JSON.stringify(delayForecasts[1]),
  JSON.stringify({ ...delayForecasts[1], delayProbability: 1.5 }),
  JSON.stringify({ ...delayForecasts[1], expectedDelayMin: -10 })
];

for (const json of forecastJson) {
  console.log(parseDelayForecastResponse(json));
}
