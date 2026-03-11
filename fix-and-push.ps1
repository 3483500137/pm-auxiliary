git add .
git commit -q -m "Fix build errors: CSS import and Chinese object keys"
git push -u origin main --force
Write-Host "✓ Fixes pushed to GitHub!" -ForegroundColor Green
Write-Host ""
Write-Host "Next: Redeploy on Vercel" -ForegroundColor Cyan
