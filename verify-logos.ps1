# Busy Minds Logo Verification Script
# Run this script to check if logos are in place before generating icons

Write-Host ""
Write-Host "BUSY MINDS LOGO VERIFICATION" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

$webLogo = "src\assets\icon\busy-minds-logo.png"
$mobileLogo = "resources\icon.png"
$allGood = $true

# Check Web Logo
Write-Host "Checking Web Logo..." -ForegroundColor Yellow
if (Test-Path $webLogo) {
    Write-Host "OK - Web logo found: $webLogo" -ForegroundColor Green
    $webSize = (Get-Item $webLogo).Length
    Write-Host "   File size: $([math]::Round($webSize/1KB, 2)) KB" -ForegroundColor Gray
} else {
    Write-Host "MISSING - Web logo NOT found: $webLogo" -ForegroundColor Red
    Write-Host "   Please save the logo as: $webLogo" -ForegroundColor Yellow
    $allGood = $false
}

Write-Host ""

# Check Mobile Logo
Write-Host "Checking Mobile Icon Source..." -ForegroundColor Yellow
if (Test-Path $mobileLogo) {
    Write-Host "OK - Mobile icon found: $mobileLogo" -ForegroundColor Green
    $mobileSize = (Get-Item $mobileLogo).Length
    Write-Host "   File size: $([math]::Round($mobileSize/1KB, 2)) KB" -ForegroundColor Gray
    
    # Try to check dimensions
    try {
        Add-Type -AssemblyName System.Drawing
        $img = [System.Drawing.Image]::FromFile((Resolve-Path $mobileLogo))
        $width = $img.Width
        $height = $img.Height
        $img.Dispose()
        
        Write-Host "   Dimensions: ${width}x${height}px" -ForegroundColor Gray
        
        if ($width -lt 1024 -or $height -lt 1024) {
            Write-Host "   WARNING - Recommended minimum is 1024x1024px" -ForegroundColor Yellow
        } else {
            Write-Host "   OK - Dimensions are good!" -ForegroundColor Green
        }
    } catch {
        Write-Host "   (Could not verify dimensions)" -ForegroundColor Gray
    }
} else {
    Write-Host "MISSING - Mobile icon NOT found: $mobileLogo" -ForegroundColor Red
    Write-Host "   Please save the logo as: $mobileLogo" -ForegroundColor Yellow
    $allGood = $false
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan

if ($allGood) {
    Write-Host "SUCCESS - All logos are in place!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next step: Generate app icons with:" -ForegroundColor White
    Write-Host "   npx @capacitor/assets generate" -ForegroundColor Magenta
    Write-Host ""
} else {
    Write-Host "ACTION REQUIRED - Please add missing logo files" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "See LOGO_SETUP.md for detailed instructions" -ForegroundColor Gray
    Write-Host ""
}
