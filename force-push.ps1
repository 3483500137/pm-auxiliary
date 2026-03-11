git add .
git commit --amend --no-edit -q
git push -u origin main --force
Write-Host ""
Write-Host "✓ Code pushed successfully!" -ForegroundColor Green
Write-Host "✓ Commit: $(git rev-parse --short HEAD)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Go to Vercel and redeploy: https://vercel.com/dashboard" -ForegroundColor Yellow
