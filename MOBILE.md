# 📱 Brawl Game en Android

Tu juego Brawl Game ahora puede compilarse como APK para Android.

---

## 🚀 Opción MÁS FÁCIL (5 minutos)

### Sin instalar nada en tu máquina:

1. **Ve a**: https://appsgeyser.com/
2. **Crea cuenta** (gratis)
3. **Click en "Create App"**
4. **URL**: `http://localhost:8080` (o copia la carpeta `public/`)
5. **Build APK** → Descarga
6. **Instala en tu móvil** (transferir por USB o descargar directo)

---

## 💻 Opción RECOMENDADA (15-30 minutos)

### Requiere instalar Android SDK

Sigue la guía completa: **APK_GUIDE.md**

### Resumen rápido:

```bash
# 1. En tu máquina local
cd /ruta/a/brawl-game

# 2. Compila web
npm run build

# 3. Genera APK
npx cap add android  # Solo primera vez
npx cap sync
npx cap open android

# 4. En Android Studio
# Build → Build APK(s) → Espera a terminar

# 5. Archivo está en:
# android/app/build/outputs/apk/release/app-release.apk
```

---

## 📋 Lo que ya está configurado

✅ **Capacitor config**: `capacitor.config.json`  
✅ **Build script**: `build-apk.sh`  
✅ **Dependencias**: Ya instaladas  
✅ **Código web**: Totalmente compatible  

---

## 🎮 Cómo funciona en móvil

El juego mantiene **100% de funcionalidad**:

### Pantalla de Inicio
- Botones normales

### Selección de Avatar
- Tap para seleccionar
- Se adapta a pantalla táctil

### Gameplay
- **Tocar para mover** (opcional: implementar joystick virtual)
- **Tocar pantalla para disparar**
- **Botones UI**: Pausa, Menú (igual que web)

---

## 🎯 Mejoras Móvil (Opcional)

Si quieres mejorar los controles para móvil, agrega esto a `GameScene.js`:

```javascript
// Detectar si es móvil
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);

if (isMobile) {
  // Agregar joystick virtual o mejorar controles
  // Ver: https://github.com/jkanchelov/phaser3-joystick-plugin
}
```

---

## 📦 Tamaño estimado

- **APK Debug**: ~20-25 MB
- **APK Release**: ~15-20 MB
- **Instalado**: ~25-30 MB

---

## ⚙️ Requisitos

### Mínimo (Android):
- Android 5.0+ (API 21+)
- 30 MB de espacio libre

### Para compilar (tu máquina):
- Node.js 14+
- JDK 11+
- Android SDK
- Android Studio (recomendado)

---

## 🔧 Troubleshooting

### "No funciona la compilación"
1. Verifica que `npm run build` funciona
2. Asegúrate que Android SDK está instalado
3. Revisa la guía completa: **APK_GUIDE.md**

### "El juego se ve raro en móvil"
- El juego está optimizado para web (1200x800)
- Se escala automáticamente
- En futuro: agregar responsive design

### "No puedo instalar el APK"
- Habilita "Instalar apps desconocidas" en Configuración
- O transfiere vía USB
- O instala desde Google Play Store (futuro)

---

## 📱 Instalar APK en tu móvil

### Método 1: Archivo directo
1. Transfiere `app-release.apk` a tu móvil (USB, email, etc.)
2. Abre el archivo con un gestor de archivos
3. Tap en "Instalar"

### Método 2: ADB (si tienes configurado)
```bash
adb install app-release.apk
```

### Método 3: Google Drive
1. Sube el APK a Google Drive
2. Descarga desde tu móvil
3. Instala directamente

---

## 🎉 Resultado

Una vez compilado:
- ✅ App nativa en tu móvil
- ✅ Funciona igual que web
- ✅ Puedes jugar offline
- ✅ Puedes compartir con amigos
- ✅ Puedes subir a Google Play Store

---

## 📚 Recursos Útiles

- **Capacitor Docs**: https://capacitorjs.com/docs
- **Android Studio**: https://developer.android.com/studio
- **AppSGeyser**: https://appsgeyser.com/
- **Phaser on Mobile**: https://phaser.io/learn/mobile

---

## 🚀 Próximos Pasos

1. **Elige opción** (AppSGeyser o Capacitor)
2. **Sigue la guía** (APK_GUIDE.md si es Capacitor)
3. **Genera el APK**
4. **Prueba en tu móvil**
5. **¡A jugar!** 🎮

---

**¿Preguntas? Revisa APK_GUIDE.md para instrucciones detalladas.** 📱✨
