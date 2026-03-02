$BackendPath = "d:\project-Training and placement celll portal\backend"
$FrontendPath = "d:\project-Training and placement celll portal\frontend"

Write-Host "Starting Backend..." -ForegroundColor Green
Start-Process -FilePath "mvnw.cmd" -ArgumentList "spring-boot:run" -WorkingDirectory $BackendPath -WindowStyle Minimized

Write-Host "Starting Frontend..." -ForegroundColor Green
Start-Process -FilePath "npm.cmd" -ArgumentList "run dev" -WorkingDirectory $FrontendPath -WindowStyle Minimized

Write-Host "Waiting for services to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

Write-Host "Opening in Chrome..." -ForegroundColor Cyan
Start-Process "chrome.exe" "http://localhost:5173"
