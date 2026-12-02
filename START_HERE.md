# 🎮 START HERE - Brawl Game Completo

## ✨ ¡Tu juego está 100% listo!

Tu juego **Brawl Game** con menú, selección de avatar, lobby y gameplay está completamente funcional.

---

## 🚀 Cómo Ejecutar

```bash
cd /home/user/brawl-game
npm run dev
```

Abre **http://localhost:8080** en tu navegador.

---

## 🎮 Flujo del Juego

### 1️⃣ Pantalla de Inicio
- Título "BRAWL GAME"
- Click en **JUGAR** para empezar

### 2️⃣ Selección de Avatar (4 opciones)
- 🔵 **Cyborg** (Cian) - Equilibrado
- 🔴 **Fire** (Rojo) - Agresivo
- 🟢 **Nature** (Verde) - Defensivo
- 🟣 **Shadow** (Púrpura) - Rápido

Selecciona con **hover** y click. Se marca con ✓

### 3️⃣ Sala de Espera (Lobby)
- Muestra tu avatar seleccionado (4x mayor)
- Muestra stats base:
  - ❤️ Salud: 100
  - ⚡ Velocidad: 300
  - 💥 Daño: 10
- Countdown: 3... 2... 1... ¡YA!

### 4️⃣ Juego Principal
Controles:
- **Flechas** - Movimiento
- **Ratón** - Apunta
- **Click** - Dispara

Interfaz:
- 🏠 **Botón MENÚ** (arriba der) - Vuelve al inicio
- ⏸ **Botón PAUSA** (arriba der) - Pausa/reanuda el juego
- **Score**: Puntos acumulados
- **Health**: Barra de salud
- **Enemies**: Número de enemigos

---

## 🎯 Mecánicas

✅ Mueve tu personaje en 8 direcciones  
✅ Dispara hacia donde apunta el ratón  
✅ Elimina enemigos que te persiguen  
✅ Evita sus disparos  
✅ Gana 10 puntos por enemigo eliminado  
✅ Oleadas infinitas - al eliminar todos, aparecen más  
✅ Game Over cuando salud llega a 0  

---

## 📁 Estructura Creada

```
brawl-game/
├── src/
│   ├── scenes/
│   │   ├── MenuScene.js           ← Pantalla inicio
│   │   ├── AvatarSelectScene.js   ← Selección avatar
│   │   ├── LobbyScene.js          ← Sala espera
│   │   └── GameScene.js           ← Gameplay
│   ├── entities/
│   │   ├── Player.js              ← Tu personaje
│   │   └── Enemy.js               ← Enemigos IA
│   ├── managers/
│   │   └── AssetManager.js        ← Sprites dinámicos
│   ├── utils/
│   │   └── Constants.js           ← Configuración
│   └── index.js                   ← Entry point
├── public/
│   ├── index.html
│   └── dist/bundle.js             ← Build compilado
├── FLOW.md                        ← Flujo de escenas
└── TUTORIAL.md                    ← Cómo personalizar
```

---

## 🎨 Personalizar Avatares

### Agregar Nuevo Avatar

1. En `AvatarSelectScene.js`, agrega a `avatars`:

```javascript
{ key: 'avatar_yellow', name: 'Thunder', x: 1150 }
```

2. En `AvatarSelectScene.js` preload, agrega:

```javascript
{ key: 'avatar_yellow', color: '#FFFF00', name: 'Thunder' }
```

3. En `AssetManager.js`, agrega:

```javascript
this.generateCharacterSprite(scene, 'avatar_yellow', '#FFFF00');
```

### Cambiar Colores de Avatares

En `AvatarSelectScene.js` y `AssetManager.js`:

```javascript
// Cambiar estos colores hex:
{ key: 'avatar_cyan', color: '#00d4ff', name: 'Cyborg' }
//                                      ^^^ Cambiar aquí
```

Colores sugeridos:
- `#FF8C00` - Naranja
- `#20B2AA` - Verde mar
- `#FFB6C1` - Rosa
- `#87CEEB` - Azul cielo

---

## 🎮 Personalizar Gameplay

### Cambiar Velocidad del Jugador

En `src/entities/Player.js`:

```javascript
this.speed = 300;  // Cambiar a 200 (lento) o 500 (rápido)
```

### Cambiar Número de Enemigos Iniciales

En `src/scenes/GameScene.js`:

```javascript
for (let i = 0; i < 5; i++) {  // Cambiar de 5 a 10, 15, etc.
```

### Cambiar Dificultad

En `TUTORIAL.md` → Sección "Ajuste de Dificultad"

---

## 📊 Próximas Mejoras (Fáciles)

- [ ] **Agregar más avatares** (copia el patrón)
- [ ] **Cambiar colores** (edit hex codes)
- [ ] **Aumentar enemigos** (edit número en loop)
- [ ] **Música de fondo** (agregar archivo .mp3)
- [ ] **Diferentes tipos de enemigos** (copiar Enemy.js)
- [ ] **Power-ups** (crear Powerup.js)

Ver `IMPROVEMENTS.md` para lista completa.

---

## 🐛 Troubleshooting

**Q: El juego no carga**  
A: Verifica que `npm run dev` está ejecutándose

**Q: Veo pantalla en blanco**  
A: Recarga la página (F5) o abre DevTools (F12) para ver errores

**Q: Los cambios no aparecen**  
A: El servidor recarga automáticamente. Espera 2-3 segundos.

**Q: "Cannot find module"**  
A: Ejecuta `npm install` nuevamente

---

## 📚 Documentación

- **FLOW.md** - Diagrama completo del flujo de escenas
- **TUTORIAL.md** - Cómo personalizar todo
- **IMPROVEMENTS.md** - Ideas para expandir
- **README.md** - Información general

---

## 🎉 ¡Listo para jugar!

```bash
npm run dev
# → http://localhost:8080
```

**¡A divertirse!** 🕹️✨

---

**Tu juego incluye:**
- ✅ Pantalla de inicio profesional
- ✅ Selección de 4 avatares
- ✅ Sala de espera con countdown
- ✅ Gameplay completo
- ✅ Sistema de pausa
- ✅ Botón volver al menú
- ✅ UI minimalista pero funcional
- ✅ Código escalable y limpio
- ✅ Listo para expandir

**Estado:** 🟢 PRODUCTIVO - Listo para jugar y personalizar
