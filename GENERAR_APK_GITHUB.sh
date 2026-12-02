#!/bin/bash

echo "🚀 BRAWL GAME - APK EN GITHUB ACTIONS"
echo "====================================="
echo ""

GITHUB_USER="${1}"

if [ -z "$GITHUB_USER" ]; then
    echo "❌ Uso: bash GENERAR_APK_GITHUB.sh TU_USUARIO_GITHUB"
    echo ""
    echo "Ejemplo:"
    echo "  bash GENERAR_APK_GITHUB.sh eddierealting"
    exit 1
fi

echo "✅ Preparando..."
echo ""

# 1. Agregar remote
git remote add origin https://github.com/$GITHUB_USER/brawl-game.git 2>/dev/null || git remote set-url origin https://github.com/$GITHUB_USER/brawl-game.git

# 2. Push a main
git branch -M main
git push -u origin main -f

echo ""
echo "✅ ¡Push completado!"
echo ""
echo "📱 TU APK SE GENERA AUTOMÁTICAMENTE"
echo ""
echo "1. Ve a: https://github.com/$GITHUB_USER/brawl-game/actions"
echo "2. Espera a que termine el workflow 'Build APK' (1-2 minutos)"
echo "3. El APK estará en:"
echo "   • Actions → Build APK → Artifacts"
echo "   • O en Releases: https://github.com/$GITHUB_USER/brawl-game/releases"
echo ""
echo "📥 Descargar APK:"
echo "   https://github.com/$GITHUB_USER/brawl-game/releases/download/apk-latest/BrawlGame.apk"
echo ""
echo "✨ APK LISTO EN GITHUB - Sin instalar nada"
