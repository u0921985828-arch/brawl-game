# Brawl Game 🎮

Un juego de acción tipo **Brawl Stars** con vista isométrica, desarrollado con **Phaser 3**.

## 🎯 Características

✅ **Movimiento 8 direcciones** - Controla tu personaje con las flechas del teclado  
✅ **Sistema de combate** - Click para disparar hacia el cursor  
✅ **Enemigos IA** - Enemigos que te persiguen y disparan  
✅ **Sistema de salud** - Barra de vida visible para jugador y enemigos  
✅ **Oleadas infinitas** - Al eliminar todos los enemigos, spawn nuevas oleadas  
✅ **Puntuación** - Acumula puntos eliminando enemigos  
✅ **Estética Brawl Stars** - Diseño visual colorido con tema oscuro  

## 🛠️ Instalación

```bash
npm install
```

## 🚀 Desarrollo

```bash
npm run dev
```

Abre `http://localhost:8080` en tu navegador.

## 🏗️ Build para producción

```bash
npm run build
```

## 🎮 Controles

- **Flechas** - Movimiento
- **Click del ratón** - Disparar hacia el cursor
- **Esquiva** - Evita los disparos enemigos

## 📁 Estructura del Proyecto

```
brawl-game/
├── src/
│   ├── scenes/
│   │   └── GameScene.js      # Escena principal
│   ├── entities/
│   │   ├── Player.js         # Clase del jugador
│   │   └── Enemy.js          # Clase de enemigos
│   ├── managers/
│   │   └── AssetManager.js   # Gestión de assets
│   └── index.js              # Punto de entrada
├── public/
│   ├── index.html            # HTML principal
│   └── dist/                 # Build output
└── webpack.config.js         # Configuración webpack
```

## 🎨 Personalización

### Cambiar colores:
En `AssetManager.js`, modifica los colores hex:
- `'#00d4ff'` - Azul cian (jugador)
- `'#ff006e'` - Rosa (enemigos)

### Ajustar velocidad/dificultad:
En `Player.js` y `Enemy.js`:
- `speed` - Velocidad de movimiento
- `damage` - Daño por proyectil
- `fireRate` - Cadencia de fuego
- `detectionRange` - Rango de detección enemiga

### Aumentar enemigos iniciales:
En `GameScene.js`, método `spawnEnemies()`:
```javascript
for (let i = 0; i < 10; i++) { // Cambiar número
```

## 🔄 Próximas características

- Diferentes tipos de personajes
- Power-ups
- Mapas dinámicos
- Sistema de niveles
- Efectos visuales mejorados
- Sonido y música
- Multijugador

## 📝 Notas

Proyecto hecho con **Phaser 3** y **Webpack**. Listo para expandir y personalizar.

---

**Creado por: Tu nombre**  
**Usando: Phaser 3, Webpack**
