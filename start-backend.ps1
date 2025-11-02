# Start Backend Server
Write-Host "Starting Eye Clinic Backend Server..." -ForegroundColor Cyan
Write-Host "API will be available at: http://localhost:8000" -ForegroundColor Green
Write-Host "API Documentation at: http://localhost:8000/docs" -ForegroundColor Green
Write-Host ""

Set-Location backend
uvicorn main:app --reload
