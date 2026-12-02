#!/bin/bash

# Script para compilar APK de Brawl Game
# Uso: bash build-apk.sh

set -e

echo "🎮 Brawl Game - Build APK Script"
echo "=================================="
echo ""

# Colores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Paso 1: Compilar web
echo -e "${YELLOW}📦 Compilando web...${NC}"
npm run build
echo -e "${GREEN}✓ Web compilado${NC}"
echo ""

# Paso 2: Sincronizar con Capacitor
echo -e "${YELLOW}🔄 Sincronizando con Capacitor...${NC}"
npx cap sync android
echo -e "${GREEN}✓ Sincronizado${NC}"
echo ""

# Paso 3: Información para próximos pasos
echo -e "${YELLOW}📱 Próximos pasos:${NC}"
echo ""
echo "1. Si es la primera vez:"
echo "   npx cap add android"
echo ""
echo "2. Para abrir en Android Studio:"
echo "   npx cap open android"
echo ""
echo "3. En Android Studio:"
echo "   Build → Build Bundle(s) / APK(s) → Build APK(s)"
echo ""
echo "4. El APK estará en:"
echo "   android/app/build/outputs/apk/"
echo ""
echo -e "${GREEN}✨ ¡Listo para generar APK!${NC}"
