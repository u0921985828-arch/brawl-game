#!/bin/bash

# 🚀 PUSH A GITHUB + GITHUB PAGES + APK

echo "🎮 BRAWL GAME - ENTREGA A GITHUB"
echo "================================="
echo ""

# Variables
GITHUB_USER="${1:-TU_USUARIO}"
REPO_NAME="brawl-game"

echo "📋 Instrucciones:"
echo ""
echo "1. Crea un repositorio en GitHub llamado: $REPO_NAME"
echo "   URL: https://github.com/$GITHUB_USER/$REPO_NAME"
echo ""
echo "2. Ejecuta este script con tu usuario:"
echo "   bash PUSH_TO_GITHUB.sh TU_USUARIO"
echo ""
echo "3. Luego en GitHub:"
echo "   - Settings → Pages"
echo "   - Source: Deploy from a branch"
echo "   - Branch: master / main"
echo "   - Folder: /public"
echo "   - Guarda"
echo ""
echo "4. Tu juego estará en:"
echo "   https://$GITHUB_USER.github.io/$REPO_NAME"
echo ""

if [ "$GITHUB_USER" = "TU_USUARIO" ]; then
    echo "⚠️ Reemplaza TU_USUARIO con tu usuario de GitHub"
    exit 1
fi

echo "✅ Procediendo con push..."
echo ""

# Agregar remote
git remote add origin https://github.com/$GITHUB_USER/$REPO_NAME.git
git branch -M master main

# Push
git push -u origin main

echo ""
echo "✅ ¡Push completado!"
echo ""
echo "📱 Próximos pasos:"
echo "1. Ve a: https://github.com/$GITHUB_USER/$REPO_NAME/settings/pages"
echo "2. Enable GitHub Pages"
echo "3. Source: main branch / /public folder"
echo "4. Tu juego está en: https://$GITHUB_USER.github.io/$REPO_NAME"
echo ""
echo "🎮 URL de tu juego:"
echo "   https://$GITHUB_USER.github.io/$REPO_NAME"
