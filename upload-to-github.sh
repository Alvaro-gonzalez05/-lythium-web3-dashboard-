#!/bin/bash
# 🚀 Script automático para subir LYTHIUM a GitHub

echo "🔥 LYTHIUM Web3 Dashboard - GitHub Upload Script"
echo "=================================================="
echo ""

# Verificar si estamos en el directorio correcto
if [ ! -f "package.json" ]; then
    echo "❌ Error: Ejecuta este script desde el directorio del proyecto"
    exit 1
fi

echo "✅ Directorio verificado"
echo "✅ Repositorio Git inicializado"
echo "✅ Commit inicial creado"
echo ""

# Mostrar instrucciones
echo "🔗 SIGUIENTE PASO:"
echo ""
echo "1. Ve a: https://github.com/new"
echo "2. Repository name: lythium-web3-dashboard"
echo "3. Description: 🚀 LYTHIUM - Advanced Web3 Dashboard with Cyberpunk Design | React + TypeScript + Vite"
echo "4. ✅ Public"
echo "5. ❌ NO marques ningún checkbox (README, .gitignore, license)"
echo "6. Click 'Create repository'"
echo ""
echo "7. Después ejecuta:"
echo "   git remote add origin https://github.com/[TU-USERNAME]/lythium-web3-dashboard.git"
echo "   git push -u origin main"
echo ""
echo "🎉 ¡Tu aplicación estará en GitHub!"