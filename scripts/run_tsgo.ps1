$env:LADA_LOCAL_CHECK = "0"
$output = & "C:\Program Files\nodejs\node.exe" "C:\Users\LALITKO\Downloads\files\lada ai\node_modules\.bin\tsgo" --noEmit 2>&1
$errors = $output | Where-Object { $_.ToString() -match "error TS" -and $_.ToString() -notmatch "node_modules" }
$errors | Select-Object -First 50
Write-Host "--- Total src errors: $($errors.Count)"
