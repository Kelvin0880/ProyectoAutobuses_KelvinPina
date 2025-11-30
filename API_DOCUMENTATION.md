# Documentacion de la API - Sistema de Gestion de Autobuses

**Base URL:** `http://localhost:5000/api`

---

## Autobuses (Buses)

### GET /buses
Lista todos los autobuses

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "busNumber": "1234",
    "model": "Volvo B9R",
    "capacity": 50,
    "year": 2022,
    "status": "Active"
  }
]
```

### GET /buses/{id}
Obtiene un autobus especifico

**Parametros:**
- `id` (int): ID del autobus

**Respuesta exitosa (200):**
```json
{
  "id": 1,
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 50,
  "year": 2022,
  "status": "Active"
}
```

**Respuesta error (404):**
```json
{
  "message": "Bus not found"
}
```

### POST /buses
Crea un nuevo autobus

**Body:**
```json
{
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 50,
  "year": 2022,
  "status": "Active"
}
```

**Respuesta exitosa (201):**
```json
{
  "id": 1,
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 50,
  "year": 2022,
  "status": "Active"
}
```

### PUT /buses/{id}
Actualiza un autobus existente

**Parametros:**
- `id` (int): ID del autobus

**Body:**
```json
{
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 55,
  "year": 2022,
  "status": "Active"
}
```

**Respuesta exitosa (200):**
```json
{
  "id": 1,
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 55,
  "year": 2022,
  "status": "Active"
}
```

### DELETE /buses/{id}
Elimina un autobus

**Parametros:**
- `id` (int): ID del autobus

**Respuesta exitosa (204):** No Content

---

## Rutas (Routes)

### GET /routes
Lista todas las rutas

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "routeName": "Ruta 1",
    "origin": "Santo Domingo",
    "destination": "Santiago",
    "distance": 150.5
  }
]
```

### GET /routes/{id}
Obtiene una ruta especifica

**Respuesta exitosa (200):**
```json
{
  "id": 1,
  "routeName": "Ruta 1",
  "origin": "Santo Domingo",
  "destination": "Santiago",
  "distance": 150.5
}
```

### POST /routes
Crea una nueva ruta

**Body:**
```json
{
  "routeName": "Ruta 1",
  "origin": "Santo Domingo",
  "destination": "Santiago",
  "distance": 150.5
}
```

### PUT /routes/{id}
Actualiza una ruta existente

**Body:**
```json
{
  "routeName": "Ruta 1",
  "origin": "Santo Domingo",
  "destination": "Santiago",
  "distance": 155.0
}
```

### DELETE /routes/{id}
Elimina una ruta

**Respuesta exitosa (204):** No Content

---

## Horarios (Schedules)

### GET /schedules
Lista todos los horarios con informacion de bus y ruta

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "busId": 1,
    "routeId": 1,
    "departureTime": "2025-07-18T08:00:00",
    "arrivalTime": "2025-07-18T12:00:00",
    "busNumber": "1234",
    "routeName": "Ruta 1"
  }
]
```

### GET /schedules/{id}
Obtiene un horario especifico

### POST /schedules
Crea un nuevo horario

**Body:**
```json
{
  "busId": 1,
  "routeId": 1,
  "departureTime": "2025-07-18T08:00:00",
  "arrivalTime": "2025-07-18T12:00:00"
}
```

### PUT /schedules/{id}
Actualiza un horario existente

**Body:**
```json
{
  "busId": 1,
  "routeId": 1,
  "departureTime": "2025-07-18T09:00:00",
  "arrivalTime": "2025-07-18T13:00:00"
}
```

### DELETE /schedules/{id}
Elimina un horario

---

## Reservas (Reservations)

### GET /reservations
Lista todas las reservas con informacion de horario, bus y ruta

**Respuesta exitosa (200):**
```json
[
  {
    "id": 1,
    "scheduleId": 1,
    "passengerName": "John Doe",
    "seatNumber": 10,
    "reservationDate": "2025-07-18T10:00:00",
    "busNumber": "1234",
    "routeName": "Ruta 1"
  }
]
```

### GET /reservations/{id}
Obtiene una reserva especifica

### POST /reservations
Crea una nueva reserva

**Body:**
```json
{
  "scheduleId": 1,
  "passengerName": "John Doe",
  "seatNumber": 10,
  "reservationDate": "2025-07-18T10:00:00"
}
```

### DELETE /reservations/{id}
Elimina una reserva

**Respuesta exitosa (204):** No Content

---

## Codigos de Estado HTTP

- **200 OK**: Operacion exitosa
- **201 Created**: Recurso creado exitosamente
- **204 No Content**: Operacion exitosa sin contenido de respuesta
- **404 Not Found**: Recurso no encontrado
- **400 Bad Request**: Datos de entrada invalidos

## Swagger UI

La documentacion interactiva de la API esta disponible en:
`http://localhost:5000/swagger`

Permite probar todos los endpoints directamente desde el navegador.
