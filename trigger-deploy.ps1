# 添加一个空行来触发 git 更新
$date = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$content = "`n# Last updated: $date`n"
Add-Content -Path "src/App.jsx" -Value $content

git add .
git commit -m "Trigger redeploy - $date"
git push origin main --force

Write-Host ""
Write-Host "✓ New commit pushed with timestamp" -ForegroundColor Green
Write-Host "✓ Commit: $(git rev-parse --short HEAD)" -ForegroundColor Cyan
Write-Host ""
Write-Host "Go to Vercel and click 'Redeploy'" -ForegroundColor Yellow
