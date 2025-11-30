# Script para ejecutar el Backend

Write-Host "Aplicando migraciones a la base de datos..." -ForegroundColor Green
dotnet ef database update

if ($LASTEXITCODE -eq 0) {
    Write-Host "Base de datos actualizada correctamente" -ForegroundColor Green
    Write-Host "Iniciando Backend API..." -ForegroundColor Green
    dotnet run
} else {
    Write-Host "Error al actualizar la base de datos" -ForegroundColor Red
}
