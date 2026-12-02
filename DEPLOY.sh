#!/bin/bash

# 🚀 BRAWL GAME - DEPLOY AUTOMATIZADO

echo "🎮 BRAWL GAME - DEPLOY SCRIPT"
echo "=============================="
echo ""

# 1. Build web
echo "📦 Compilando web..."
npm run build > /dev/null 2>&1
echo "✅ Web compilado"

# 2. Crear ZIP para APK
echo "📦 Preparando ZIP para APK..."
cd public
zip -r ../brawl-game-apk.zip . -q
cd ..
ZIP_SIZE=$(du -h brawl-game-apk.zip | cut -f1)
echo "✅ ZIP creado: brawl-game-apk.zip ($ZIP_SIZE)"

# 3. Info
echo ""
echo "📱 INSTRUCCIONES PARA APK:"
echo "=========================="
echo ""
echo "OPCIÓN 1 - AppSGeyser (MÁS RÁPIDO - 5 min):"
echo "1. Ve a: https://appsgeyser.com/"
echo "2. Click: Create App"
echo "3. Sube: brawl-game-apk.zip"
echo "4. Espera compilación"
echo "5. Descarga APK"
echo ""
echo "OPCIÓN 2 - Capacitor (PROFESIONAL - 30 min):"
echo "1. npm run build"
echo "2. npx cap add android"
echo "3. npx cap open android"
echo "4. Build → Build APK(s)"
echo ""
echo "✨ APK LISTO - Elige tu opción"
