# One-Click GitHub Pages Updater for AnalystDeck (v5 - 5 New App Screens & Clean Assets)
$ErrorActionPreference = "Stop"
$RepoUrl = "https://github.com/sumitsharmafinance/AnalystDeck.git"
$TempRepo = Join-Path $env:TEMP "AnalystDeck_Pages_Sync"

Write-Host "Syncing AnalystDeck website (with 5 new app screenshots) to GitHub Pages..." -ForegroundColor Yellow

if (Test-Path $TempRepo) {
    Remove-Item -Recurse -Force $TempRepo
}

git clone $RepoUrl $TempRepo

# Remove superseded earlier screenshots so only the 5 new clean screens remain
$RepoAssets = Join-Path $TempRepo "assets"
if (Test-Path $RepoAssets) {
    Remove-Item -Path (Join-Path $RepoAssets "screen-*.png") -Force -ErrorAction SilentlyContinue
    Remove-Item -Path (Join-Path $RepoAssets "app-preview.png") -Force -ErrorAction SilentlyContinue
}

Copy-Item -Path (Join-Path $PSScriptRoot "*") -Destination $TempRepo -Recurse -Force -Exclude "update_github.ps1"

Push-Location $TempRepo
git add -A
git commit -m "Update AnalystDeck website with 5 new tab screenshots and remove earlier shows"
git push origin main
Pop-Location

Remove-Item -Recurse -Force $TempRepo
Write-Host "Done! Live site will refresh within ~60 seconds at: https://sumitsharmafinance.github.io/AnalystDeck/" -ForegroundColor Green
