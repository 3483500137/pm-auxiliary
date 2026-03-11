git commit -q -m "Initial commit - PM Auxiliary App"
Write-Host "✓ Code committed successfully!"

git remote set-url origin https://github.com/3483500137/pm-auxiliary.git 2>$null
if ($LASTEXITCODE -ne 0) {
    git remote add origin https://github.com/3483500137/pm-auxiliary.git
}
Write-Host "✓ Remote repository configured!"

git push -u origin main --force
Write-Host "✓ Code pushed to GitHub successfully!"
Write-Host ""
Write-Host "Next step: Deploy to Vercel at https://vercel.com/new" -ForegroundColor Green
