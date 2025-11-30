# Sistema de Gestion de Autobuses

Sistema completo de gestion de autobuses desarrollado con .NET Web API y React + Material UI.

**Desarrollado por:** Kelvin Pina  
**Matricula:** 22-1083

## Descripcion del Proyecto

Sistema de gestion que permite administrar:
- Autobuses
- Rutas
- Horarios
- Reservas de pasajeros

## Tecnologias Utilizadas

### Backend
- .NET 9.0 Web API
- Entity Framework Core 9.0
- SQL Server (LocalDB)
- Patron Repository/Service
- DTOs para transferencia de datos

### Frontend
- React 18
- Vite
- Material UI (MUI)
- Axios
- React Router DOM

## Estructura del Proyecto

```
ProyectoAutobuses_KelvinPina/
├── Backend/
│   ├── Controllers/      # Controladores REST API
│   ├── Models/          # Entidades de la base de datos
│   ├── DTOs/            # Data Transfer Objects
│   ├── Services/        # Logica de negocio
│   ├── Data/            # DbContext
│   └── Program.cs       # Configuracion de la aplicacion
├── Frontend/
│   ├── src/
│   │   ├── components/  # Componentes reutilizables
│   │   ├── pages/       # Paginas principales
│   │   └── services/    # Servicios API
│   └── package.json
└── README.md
```

## Instrucciones de Configuracion

### Pre-requisitos

- .NET SDK 9.0 o superior
- Node.js 18 o superior
- SQL Server LocalDB

### Configuracion del Backend

1. Navegar al directorio del Backend:
```powershell
cd Backend
```

2. Restaurar paquetes NuGet:
```powershell
dotnet restore
```

3. Crear la base de datos (migraciones):
```powershell
dotnet ef migrations add InitialCreate
dotnet ef database update
```

4. Ejecutar el Backend:
```powershell
dotnet run
```

El backend estara disponible en: `http://localhost:5000`

### Configuracion del Frontend

1. Navegar al directorio del Frontend:
```powershell
cd Frontend
```

2. Instalar dependencias:
```powershell
npm install
```

3. Ejecutar el Frontend:
```powershell
npm run dev
```

El frontend estara disponible en: `http://localhost:5173`

## Endpoints de la API

### Autobuses
- `GET /api/buses` - Listar todos los autobuses
- `GET /api/buses/{id}` - Obtener un autobus especifico
- `POST /api/buses` - Crear un nuevo autobus
- `PUT /api/buses/{id}` - Actualizar un autobus
- `DELETE /api/buses/{id}` - Eliminar un autobus

### Rutas
- `GET /api/routes` - Listar todas las rutas
- `GET /api/routes/{id}` - Obtener una ruta especifica
- `POST /api/routes` - Crear una nueva ruta
- `PUT /api/routes/{id}` - Actualizar una ruta
- `DELETE /api/routes/{id}` - Eliminar una ruta

### Horarios
- `GET /api/schedules` - Listar todos los horarios
- `GET /api/schedules/{id}` - Obtener un horario especifico
- `POST /api/schedules` - Crear un nuevo horario
- `PUT /api/schedules/{id}` - Actualizar un horario
- `DELETE /api/schedules/{id}` - Eliminar un horario

### Reservas
- `GET /api/reservations` - Listar todas las reservas
- `GET /api/reservations/{id}` - Obtener una reserva especifica
- `POST /api/reservations` - Crear una nueva reserva
- `DELETE /api/reservations/{id}` - Eliminar una reserva

## Ejemplos de JSON

### Crear Autobus
```json
{
  "busNumber": "1234",
  "model": "Volvo B9R",
  "capacity": 50,
  "year": 2022,
  "status": "Active"
}
```

### Crear Ruta
```json
{
  "routeName": "Ruta 1",
  "origin": "Santo Domingo",
  "destination": "Santiago",
  "distance": 150.5
}
```

### Crear Horario
```json
{
  "busId": 1,
  "routeId": 1,
  "departureTime": "2025-07-18T08:00:00",
  "arrivalTime": "2025-07-18T12:00:00"
}
```

### Crear Reserva
```json
{
  "scheduleId": 1,
  "passengerName": "John Doe",
  "seatNumber": 10,
  "reservationDate": "2025-07-18T10:00:00"
}
```

## Notas Importantes

- El Backend debe estar ejecutandose antes de iniciar el Frontend
- La base de datos se creara automaticamente al ejecutar las migraciones
- El puerto del Backend esta configurado en `http://localhost:5000`
- El puerto del Frontend esta configurado en `http://localhost:5173`
- CORS esta configurado para permitir comunicacion entre Frontend y Backend

## Caracteristicas Implementadas

- CRUD completo para todas las entidades
- Validaciones de formularios en el Frontend
- Mensajes de error y exito
- Interfaz responsiva con Material UI
- Componentes reutilizables
- Patron Repository/Service en el Backend
- Uso de DTOs para seguridad
- Relaciones entre entidades configuradas correctamente

## Autor

Kelvin Piña - Matricula 22-1083


**AQUI LAS IMAGENES DEL SISTEMA** 
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
![alt text](image-4.png)

**El swagger**
https://drive.google.com/file/d/1Sps49Rt4BZ8pB21S5rYGkSrgXStve1Vd/view?usp=sharing


**Todo funcionando(Probare todas las funcionalidades)**

![alt text](image-5.png)
![alt text](image-6.png)
![alt text](image-7.png)
![alt text](image-8.png)