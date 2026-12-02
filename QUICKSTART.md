# ⚡ QuickStart - Brawl Game

Tu juego de acción estilo **Brawl Stars** está listo para jugar.

## 🚀 En 30 segundos

```bash
cd /home/user/brawl-game
npm run dev
```

Abre **http://localhost:8080**

## ✅ Qué Está Incluido

### 🎮 Gameplay Funcional
- ✓ Movimiento 8 direcciones con flechas
- ✓ Disparos con ratón (click para atacar)
- ✓ Enemigos que persiguen y disparan
- ✓ Sistema de salud con barra visual
- ✓ Puntuación (10 pts por enemigo)
- ✓ Oleadas infinitas de enemigos

### 🏗️ Arquitectura Escalable
```
brawl-game/
├── src/
│   ├── scenes/GameScene.js        ← Lógica principal
│   ├── entities/
│   │   ├── Player.js              ← Tu personaje
│   │   └── Enemy.js               ← Enemigos IA
│   ├── managers/AssetManager.js   ← Sprites
│   ├── utils/Constants.js         ← Configuración
│   └── index.js                   ← Entry point
├── public/index.html              ← UI HTML
└── webpack.config.js              ← Build config
```

### 🎨 Estética
- Tema oscuro (Brawl Stars)
- Sprites generados dinámicamente
- Colores vibrantes (cian/rosa)
- Barra de salud con borde blanco
- UI minimalista pero funcional

---

## 📖 Próximos Pasos (Fáciles)

### 1️⃣ Cambiar Dificultad (5 min)
Abre `TUTORIAL.md` → Sección "Ajuste de Dificultad"
Cambia números en `src/entities/Player.js` y `Enemy.js`

### 2️⃣ Cambiar Colores (2 min)
En `src/managers/AssetManager.js`:
```javascript
this.generateCharacterSprite(scene, 'player', '#00FF00');  // Verde
this.generateCharacterSprite(scene, 'enemy', '#FF0000');   // Rojo
```

### 3️⃣ Agregar Más Enemigos (1 min)
En `src/scenes/GameScene.js`, método `spawnEnemies()`:
```javascript
for (let i = 0; i < 15; i++) {  // Cambiar de 5 a 15
```

### 4️⃣ Personalizar Stats (3 min)
En `src/entities/Player.js`:
```javascript
this.speed = 400;      // Velocidad
this.damage = 20;      // Daño
this.fireRate = 300;   // Cadencia
this.maxHealth = 150;  // Vida
```

---

## 🎯 Mejoras Intermedias (1-2 horas c/u)

- [ ] Diferentes tipos de enemigos (rápidos, fuertes)
- [ ] Power-ups (escudo, munición infinita, velocidad)
- [ ] Menú principal
- [ ] Pausa
- [ ] Diferentes mapas

Ve a `IMPROVEMENTS.md` para lista completa.

---

## 🔧 Comandos Útiles

```bash
npm run dev      # Desarrollo (hot reload)
npm run build    # Producción optimizado
npm install      # Instalar dependencias
```

---

## 🎮 Gameplay Tips

- 💡 El espacio vacío es tu aliado - **esquiva**
- 🎯 Click rápido para disparar - apunta bien
- ⚡ Mantén distancia de enemigos múltiples
- 💪 Elimina enemigos en oleadas completas

---

## 📚 Recursos

- **Tutorial completo**: `TUTORIAL.md`
- **Ideas de mejora**: `IMPROVEMENTS.md`
- **README**: `README.md`
- **Código**: Ver `src/` para inspeccionar arquitectura

---

## 🤔 Problemas?

**El juego no carga:**
- Verifica `npm run dev` está ejecutándose
- Recarga la página (F5)

**Los cambios no aparecen:**
- El servidor recarga automáticamente
- Espera 2-3 segundos

**Error de módulos:**
- Ejecuta `npm install` nuevamente

---

## 🎉 ¡Listo!

Tu juego está **100% funcional** y listo para:
1. ✅ Jugar ahora mismo
2. ✅ Personalizar fácilmente
3. ✅ Expandir con nuevas features

**¡A divertirse!** 🕹️✨
