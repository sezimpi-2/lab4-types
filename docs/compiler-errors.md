
# Журнал ошибок компилятора и работы с ИИ

## 1. Ошибка несовместимости типов

**Код:**
```typescript
const delayMin: number = "45";
```

**Причина:** строка присвоена переменной типа `number`; при сравнении с порогами риска такая задержка обрабатывалась бы неверно.

**Исправление:**
```typescript
const delayMin: number = 45;
```

## 2. Ошибка отсутствующего свойства

**Код:**
```typescript
const flight = { flightNumber: "KR501" };
console.log(flight.airline);
```

**Причина:** свойство `airline` отсутствует в типе объекта.

**Исправление:**
```typescript
const flight = {
  flightNumber: "KR501",
  airline: "Ала-Тоо Эйр"
};
```

## 3. Возможное значение undefined

**Код:**
```typescript
const flight = flights.find(f => f.id === 99);
console.log(flight.flightNumber);
```

**Причина:** метод `find` может вернуть `undefined`.

**Исправление:**
```typescript
const flight = flights.find(f => f.id === 99);

if (flight) {
  console.log(flight.flightNumber);
}
```

## 4. Изменение readonly-свойства

**Код:**
```typescript
flight.createdAt = "2026-12-01T09:00:00Z";
```

**Причина:** свойство `createdAt` доступно только для чтения.

**Исправление:** задать дату при создании объекта или создать новый объект.

## 5. Недопустимое значение статуса

**Код:**
```typescript
const status: FlightStatus = "LANDED";
```

**Причина:** значение `LANDED` не входит в объединение `FlightStatus`.

**Исправление:**
```typescript
const status: FlightStatus = "DEPARTED";
```

## 6. Работа с ИИ: проверка DTO

**Запрос:** проверить DTO и исключить передачу секретных полей клиенту.

**Результат:** для `UserResponse` применён тип `Omit<User, "passwordHash">`.

**Проверка:** в выводе программы отсутствует `passwordHash`.

## 7. Работа с ИИ: проверка JSON

**Запрос:** реализовать безопасную проверку JSON без доверия входным данным.

**Результат:** применены `unknown`, `try/catch` и функция `isFlightResponse`.

**Проверка:** `npm run check` и `npm run dev` завершились успешно.

## 8. Работа с ИИ: проверка прогноза от нейросети

**Запрос:** описать тип прогноза задержки так, чтобы клиент не принимал некорректный ответ AI-модели.

**Результат:** добавлены интерфейс `DelayForecast`, тип `DelayRisk` и функция `isDelayForecastResponse`, которая проверяет те же ограничения, что Pydantic-схема `FlightDelayForecast` в AI-сервисе: вероятность от 0 до 1 и задержка от 0 до 1440 минут.

**Проверка:** в выводе `npm run dev` прогноз с `delayProbability: 1.5` и с `expectedDelayMin: -10` отклоняется со статусом 422.
