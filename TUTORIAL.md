# Tutorial Rápido - Brawl Game

## 🚀 Comenzar

```bash
cd /home/user/brawl-game
npm run dev
```

Abre **http://localhost:8080** en tu navegador.

## 🎮 Cómo Jugar

### Controles Básicos
- **Flechas del teclado** → Movimiento (arriba, abajo, izquierda, derecha)
- **Ratón** → Mueve el cursor donde quieras disparar
- **Click izquierdo** → Dispara hacia el cursor

### Objetivo
- 🎯 Elimina todos los enemigos
- 📈 Gana puntos (10 puntos por enemigo)
- ❤️ Mantén tu salud > 0

### Mecánicas
- Los enemigos te **persiguen** cuando estás cerca
- Los enemigos **disparan** si estás en rango
- Cuando matas todos los enemigos, **aparecen más** (oleadas infinitas)
- Tu salud aparece en la esquina superior izquierda

---

## 🛠️ Personalización Básica

### 1. Cambiar Velocidad del Jugador

Abre `src/entities/Player.js` y busca:

```javascript
this.speed = 300;  // Cambiar este número (más alto = más rápido)
```

Probables valores: **200** (lento), **300** (normal), **500** (rápido)

### 2. Cambiar Daño

En `Player.js`:
```javascript
this.damage = 10;  // Cambiar a 15, 20, etc.
```

### 3. Cambiar Cadencia de Fuego

En `Player.js`:
```javascript
this.fireRate = 500;  // Milisegundos entre disparos (menor = más rápido)
```

Valores recomendados: **1000** (lento), **500** (normal), **200** (rápido)

### 4. Cambiar Número de Enemigos Iniciales

Abre `src/scenes/GameScene.js` y busca el método `spawnEnemies()`:

```javascript
for (let i = 0; i < 5; i++) {  // Cambiar de 5 a 10, 15, etc.
```

### 5. Cambiar Colores

Abre `src/managers/AssetManager.js`:

```javascript
this.generateCharacterSprite(scene, 'player', '#00d4ff');  // Color del jugador
this.generateCharacterSprite(scene, 'enemy', '#ff006e');   // Color enemigos
```

**Códigos de color útiles:**
- `#FF0000` - Rojo
- `#00FF00` - Verde
- `#0000FF` - Azul
- `#FFFF00` - Amarillo
- `#FF00FF` - Magenta
- `#00FFFF` - Cian
- `#FFA500` - Naranja

---

## 📊 Ajuste de Dificultad

### Fácil
```javascript
// Player.js
this.speed = 400;      // Más rápido
this.fireRate = 300;   // Disparos más rápidos
this.damage = 15;      // Más daño

// Enemy.js
this.speed = 100;      // Enemigos lentos
this.fireRate = 2500;  // Enemigos disparan lento
this.damage = 2;       // Daño reducido
```

### Normal (Actual)
No necesita cambios

### Difícil
```javascript
// Player.js
this.speed = 250;      // Más lento
this.fireRate = 800;   // Disparos más lentos
this.damage = 5;       // Menos daño

// Enemy.js (en GameScene.js spawnEnemies)
for (let i = 0; i < 15; i++) {  // Muchos enemigos
this.speed = 200;      // Enemigos rápidos
this.fireRate = 800;   // Enemigos disparan rápido
this.damage = 10;      // Daño aumentado
```

---

## 🎨 Próximos Pasos

### Agregar Power-ups
Crea `src/entities/Powerup.js` con:
- Escudo temporal
- Munición infinita
- Velocidad boost

### Agregar Diferentes Tipos de Enemigos
Crea `src/entities/FastEnemy.js`, `src/entities/StrongEnemy.js`

### Agregar Menú Principal
Crea `src/scenes/MenuScene.js`

### Mejorar Gráficos
- Cargar sprites personalizados
- Agregar animaciones
- Efectos de partículas

---

## 🐛 Troubleshooting

**Q: El juego no carga**
- Verifica que corriste `npm run dev`
- Abre http://localhost:8080 (no http://localhost:8000)

**Q: Los cambios no se ven**
- El servidor recarga automáticamente (hot reload)
- Si no, recarga el navegador (F5)

**Q: Phaser no se encuentra**
- Ejecuta `npm install` nuevamente
- Elimina `node_modules` y `npm install`

---

## 📚 Referencia Rápida

| Archivo | Qué hace |
|---------|----------|
| `src/scenes/GameScene.js` | Lógica principal del juego |
| `src/entities/Player.js` | Comportamiento del jugador |
| `src/entities/Enemy.js` | Comportamiento de enemigos |
| `src/managers/AssetManager.js` | Creación de sprites |
| `src/index.js` | Configuración de Phaser |

---

**¡Diviértete personalizando tu juego!** 🎮✨
