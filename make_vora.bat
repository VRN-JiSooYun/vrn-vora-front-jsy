@echo off
setlocal

REM 스크립트 위치
set "SCRIPT_DIR=%~dp0"

REM PowerShell로 대상 목록 생성, 출력 후 ZIP 생성
powershell -NoLogo -NoProfile -ExecutionPolicy Bypass -Command ^
  "Set-Location -LiteralPath '%SCRIPT_DIR%';" ^
  "$items = Get-ChildItem -LiteralPath '.' -Force | Where-Object { -not $_.Name.StartsWith('.') -and $_.Name -ne 'vrn-vora-front' -and $_.Name -ne 'vrn-vora-back' -and $_.Name -ne 'make_vora.sh' -and $_.Name -ne 'make_vora.bat' };" ^
  "$items.Name | ForEach-Object { $_ };" ^
  "$zip = Join-Path (Get-Location) 'vora.zip';" ^
  "if (Test-Path $zip) { Remove-Item $zip }" ^
  "Compress-Archive -LiteralPath $items.FullName -DestinationPath $zip -Force"

endlocal
