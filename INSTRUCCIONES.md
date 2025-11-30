# INSTRUCCIONES DE EJECUCION

## Pasos para ejecutar el proyecto completo

### 1. Abrir dos terminales en VS Code

### 2. Terminal 1 - Backend
```powershell
cd Backend
.\run-backend.ps1
```

O manualmente:
```powershell
cd Backend
dotnet ef database update
dotnet run
```

El Backend estara en: http://localhost:5000
Swagger UI en: http://localhost:5000/swagger

### 3. Terminal 2 - Frontend
```powershell
cd Frontend
.\run-frontend.ps1
```

O manualmente:
```powershell
cd Frontend
npm run dev
```

El Frontend estara en: http://localhost:5173

### 4. Acceder a la aplicacion
Abrir en el navegador: http://localhost:5173

## Notas Importantes

- Asegurarse de que SQL Server LocalDB este instalado
- El Backend debe estar corriendo antes de usar el Frontend
- Los puertos 5000 y 5173 deben estar disponibles
- La base de datos se crea automaticamente al ejecutar las migraciones

## Estructura de Navegacion

- **Inicio**: Dashboard con resumen del sistema
- **Autobuses**: CRUD completo de autobuses
- **Rutas**: CRUD completo de rutas
- **Horarios**: CRUD completo de horarios
- **Reservas**: CRUD de reservas (sin edicion)

## Desarrollado por
Kelvin Pina - Matricula 22-1083

