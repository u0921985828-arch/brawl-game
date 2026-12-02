# 📱 Guía: Convertir Brawl Game a APK para Android

## Opción 1: Capacitor (Recomendado - Más Fácil)

### Paso 1: Compilar el proyecto web
```bash
cd /home/user/brawl-game
npm run build
```

### Paso 2: Inicializar Capacitor
```bash
npx cap init
```

Responde las preguntas:
- **App name**: Brawl Game
- **App Package ID**: com.brawlgame.app
- **Web dir**: public

### Paso 3: Agregar plataforma Android
```bash
npx cap add android
```

### Paso 4: Sincronizar archivos
```bash
npx cap sync
```

### Paso 5: Abrir en Android Studio
```bash
npx cap open android
```

Desde Android Studio:
1. Click en **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. Espera a que termine
3. Localiza el APK en: `android/app/build/outputs/apk/`

---

## Opción 2: Cordova (Alternativa)

Si Capacitor no funciona, usa Cordova:

```bash
npm install -g cordova
cordova create brawl-game-mobile com.brawlgame.app "Brawl Game"
cd brawl-game-mobile
cordova platform add android
cordova build android
```

El APK estará en: `platforms/android/app/build/outputs/apk/`

---

## Opción 3: Usar APKBuilder Online (Más Fácil)

Si tu máquina no tiene Android SDK:

1. Ve a: https://appsgeyser.com/ o https://phonegap.com/
2. Sube tu carpeta `public/` como archivo ZIP
3. Genera el APK automáticamente
4. Descarga y instala en tu móvil

---

## 📋 Requisitos para Capacitor en tu Máquina

### Necesitas instalar:
- **JDK 11+** (Java Development Kit)
- **Android SDK** (descargar desde Android Studio)
- **Android Studio** (opcional pero recomendado)

### En Windows:
```bash
# Instalar con chocolatey
choco install jdk11 android-sdk
```

### En Mac:
```bash
# Instalar con homebrew
brew install openjdk@11
brew install android-sdk
```

### En Linux:
```bash
# Instalar con apt
sudo apt-get install openjdk-11-jdk-headless
sudo apt-get install android-sdk
```

---

## 🚀 Instrucciones Detalladas (Paso a Paso)

### **En tu máquina local (Windows/Mac/Linux):**

```bash
# 1. Clona o descarga el proyecto
cd /ruta/a/brawl-game

# 2. Instala dependencias
npm install

# 3. Compila para web
npm run build

# 4. Instala Capacitor
npm install @capacitor/core @capacitor/cli @capacitor/android

# 5. Inicializa Capacitor
npx cap init

# Responde:
# ? App name » Brawl Game
# ? App Package ID » com.brawlgame.app
# ? Web dir » public

# 6. Agrega Android
npx cap add android

# 7. Sincroniza
npx cap sync

# 8. Abre en Android Studio
npx cap open android
```

### **En Android Studio:**

1. Espera a que se sincronice Gradle
2. Ve a: **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
3. Selecciona **release** o **debug**
4. Espera a que compile (~2-5 minutos)
5. Te dirá dónde está el APK

### **Instalar en tu móvil:**

```bash
# Via USB (si tienes Android Debug Bridge)
adb install app-release.apk

# O simplemente transfiere el archivo APK a tu móvil
# y abre con un gestor de archivos
```

---

## ⚙️ Configuración de Capacitor

Crear archivo `capacitor.config.json`:

```json
{
  "appId": "com.brawlgame.app",
  "appName": "Brawl Game",
  "webDir": "public",
  "bundledWebRuntime": false,
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 0
    }
  },
  "server": {
    "androidScheme": "https"
  }
}
```

---

## 📦 Tamaño del APK

**Esperado**: 15-25 MB
- Phaser 3: ~1.3 MB
- Assets: Dinámicos (muy pequeños)
- Sistema: ~20 MB

---

## 🎮 Controles en Móvil

Después de empaquetar, el juego detectará automáticamente:

- **Tocar y arrastrar**: Movimiento
- **Tocar pantalla**: Disparar
- **Botones UI**: Pausa, Menú (igual que web)

### Para mejorar controles móviles (Futuro):

```javascript
// Agregar a GameScene.js
this.input.on('pointermove', (pointer) => {
  // Detecta toque
  this.mouseX = pointer.x;
  this.mouseY = pointer.y;
});

this.input.on('pointerdown', (pointer) => {
  // Detecta toque para disparar
  this.player.shoot(pointer.x, pointer.y);
});
```

---

## 🔧 Troubleshooting

### "No Android SDK found"
```bash
# Instala Android SDK manualmente
# https://developer.android.com/studio
```

### "Gradle build failed"
```bash
# Limpia y reconstruye
cd android
./gradlew clean
cd ..
npx cap sync
```

### "App no funciona en móvil"
- Verifica que `npm run build` compiló correctamente
- Revisa en DevTools (Chrome → about:inspect)
- Aumenta el tamaño de la ventana de Android Studio

---

## 📱 Distribución

### Opción A: Archivo APK directo
- Comparte el `.apk` con otros
- Pueden instalar manualmente

### Opción B: Google Play Store
- Registra cuenta de desarrollador ($25 único)
- Sigue el proceso de publicación
- Llena información de la app
- Sube el APK

### Opción C: GitHub Releases
```bash
git tag v1.0.0
git push origin v1.0.0
# Sube el APK como release en GitHub
```

---

## ✅ Próximos Pasos

1. **Instala Android SDK** en tu máquina
2. **Ejecuta los pasos de Capacitor**
3. **Genera el APK**
4. **Prueba en tu móvil**
5. **Comparte con amigos**

---

## 🎯 Resultado Final

Tu juego Brawl Game en Android:
- ✅ Funciona igual que en web
- ✅ Se instala como app normal
- ✅ Funciona offline (almacena datos locales)
- ✅ Acceso a features del móvil (opcional: micrófono, cámara, etc.)

---

**Ahora tienes un juego completamente funcional en web Y en móvil!** 📱✨
