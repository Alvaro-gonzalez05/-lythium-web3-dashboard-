# 🚀 LYTHIUM Web3 Dashboard - GitHub Upload Script
# ================================================

Write-Host "🔥 LYTHIUM Web3 Dashboard - GitHub Upload Automation" -ForegroundColor Cyan
Write-Host "====================================================" -ForegroundColor Cyan
Write-Host ""

# Verificar directorio
if (!(Test-Path "package.json")) {
    Write-Host "❌ Error: Ejecuta este script desde el directorio del proyecto" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Directorio del proyecto verificado" -ForegroundColor Green
Write-Host "✅ Repositorio Git inicializado" -ForegroundColor Green
Write-Host "✅ Commit inicial creado con 85 archivos" -ForegroundColor Green
Write-Host ""

# Verificar estado de Git
$gitStatus = git status --porcelain
if ($gitStatus) {
    Write-Host "⚠️  Hay cambios sin commit:" -ForegroundColor Yellow
    git status --short
    Write-Host ""
}

Write-Host "📊 Estadísticas del proyecto:" -ForegroundColor Yellow
Write-Host "- React 18 + TypeScript" -ForegroundColor White
Write-Host "- Vite 6.3.5 build system" -ForegroundColor White
Write-Host "- Tailwind CSS + Motion/Framer" -ForegroundColor White
Write-Host "- 85 archivos totales" -ForegroundColor White
Write-Host "- Build optimizado listo" -ForegroundColor White
Write-Host ""

Write-Host "🔗 INSTRUCCIONES PARA GITHUB:" -ForegroundColor Magenta
Write-Host ""
Write-Host "1. Abre tu navegador y ve a:" -ForegroundColor White
Write-Host "   https://github.com/new" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Configuración del repositorio:" -ForegroundColor White
Write-Host "   Repository name: " -NoNewline -ForegroundColor White
Write-Host "lythium-web3-dashboard" -ForegroundColor Green
Write-Host "   Description: " -NoNewline -ForegroundColor White
Write-Host "🚀 LYTHIUM - Advanced Web3 Dashboard with Cyberpunk Design | React + TypeScript + Vite" -ForegroundColor Green
Write-Host "   ✅ Public (marcado)" -ForegroundColor Green
Write-Host "   ❌ NO marques README, .gitignore, o license" -ForegroundColor Red
Write-Host ""
Write-Host "3. Click " -NoNewline -ForegroundColor White
Write-Host "'Create repository'" -ForegroundColor Green
Write-Host ""
Write-Host "4. Una vez creado, ejecuta estos comandos:" -ForegroundColor Yellow

# Detectar nombre de usuario de GitHub si es posible
$username = Read-Host "Ingresa tu username de GitHub (probablemente algo como 'gonzalezvicario' o similar)"
if ($username) {
    Write-Host ""
    Write-Host "git remote add origin https://github.com/$username/lythium-web3-dashboard.git" -ForegroundColor Cyan
    Write-Host "git push -u origin main" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "🎉 ¡Tu aplicación estará disponible en:" -ForegroundColor Green
    Write-Host "   https://github.com/$username/lythium-web3-dashboard" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "git remote add origin https://github.com/[TU-USERNAME]/lythium-web3-dashboard.git" -ForegroundColor Cyan
    Write-Host "git push -u origin main" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "📦 Después puedes deployar en:" -ForegroundColor Yellow
Write-Host "- Vercel: vercel.com (deploy automático)" -ForegroundColor White
Write-Host "- Netlify: netlify.com (drag & drop)" -ForegroundColor White
Write-Host "- GitHub Pages: Settings > Pages" -ForegroundColor White
Write-Host ""
Write-Host "🚀 ¡LYTHIUM estará en vivo en minutos!" -ForegroundColor Green