git add netlify.toml
git commit -m "Add Netlify configuration for SPA routing"
git push origin main --force
Write-Host ""
Write-Host "✓ Netlify config pushed!" -ForegroundColor Green
Write-Host "✓ Commit: $(git rev-parse --short HEAD)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next: Go to Netlify and redeploy" -ForegroundColor Yellow
