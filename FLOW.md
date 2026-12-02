# 🎮 Flujo del Juego - Brawl Game

## Escenas del Juego

```
┌─────────────────────────────────────────────────────────┐
│                      MENU SCENE                         │
│                   (Pantalla Principal)                  │
│                                                         │
│         ┌──────────────────────────────────────┐       │
│         │   🎮 BRAWL GAME 🎮                 │       │
│         │   ⚡ Acción arcade en tiempo real  │       │
│         │                                      │       │
│         │  [  JUGAR  ] [  CRÉDITOS  ]        │       │
│         └──────────────────────────────────────┘       │
└──────────────────────────────────────────────────────────┘
              ⬇️ (Click en JUGAR)
┌─────────────────────────────────────────────────────────┐
│               AVATAR SELECT SCENE                       │
│               (Selección de Personaje)                  │
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │ 🔵       │ │ 🔴       │ │ 🟢       │ │ 🟣       │  │
│  │ Cyborg   │ │ Fire     │ │ Nature   │ │ Shadow   │  │
│  │  ✓       │ │          │ │          │ │          │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                                                         │
│            [  CONTINUAR  ]  [← Volver]                │
└─────────────────────────────────────────────────────────┘
              ⬇️ (Personaje seleccionado)
┌─────────────────────────────────────────────────────────┐
│                 LOBBY SCENE                             │
│           (Sala de Espera / Preparación)               │
│                                                         │
│         ┌──────────────────────────────────────┐       │
│         │  ⚔️ SALA DE ESPERA ⚔️              │       │
│         │                                      │       │
│         │          🔵 (Avatar Grande)         │       │
│         │                                      │       │
│         │       CYBORG                        │       │
│         │  ❤️  Salud: 100                    │       │
│         │  ⚡  Velocidad: 300                │       │
│         │  💥  Daño: 10                      │       │
│         │                                      │       │
│         │   Iniciando en 3...                │       │
│         └──────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────┘
              ⬇️ (Countdown finaliza)
┌─────────────────────────────────────────────────────────┐
│                 GAME SCENE                              │
│            (Gameplay Principal)                         │
│                                                         │
│  🏠 MENÚ        UI                                      │
│  ⏸ PAUSA                                               │
│                                                         │
│        CYBORG              Score: 0                     │
│        Health: 100/100     Enemies: 5                  │
│        ⚡ Velocidad: 300                                │
│                                                         │
│     [Mapa del Juego con Enemigos]                      │
│                                                         │
│        🔵 (Jugador)         🔴 (Enemigos)             │
│        🔴 Proyectiles       🔴 Proyectiles             │
│                                                         │
│        Al destruir todos → Nuevas oleadas              │
│        Salud a 0 → GAME OVER                           │
│                                                         │
│        🏠 MENÚ: Regresa a MenuScene                   │
│        ⏸ PAUSA: Pausa el juego                        │
└─────────────────────────────────────────────────────────┘
```

---

## Detalles de Cada Escena

### 🎯 MenuScene (Pantalla Principal)
- **Archivo**: `src/scenes/MenuScene.js`
- **Propósito**: Entrada del juego
- **Componentes**:
  - Título "BRAWL GAME"
  - Botón "JUGAR" → lleva a AvatarSelectScene
  - Botón "CRÉDITOS"
  - Información del pie
- **Interacciones**: Click en botones

### 👤 AvatarSelectScene (Selección de Avatar)
- **Archivo**: `src/scenes/AvatarSelectScene.js`
- **Propósito**: Elegir personaje
- **Avatares Disponibles**:
  1. **Cyborg** (Cian - `#00d4ff`)
  2. **Fire** (Rojo - `#ff0000`)
  3. **Nature** (Verde - `#00ff00`)
  4. **Shadow** (Púrpura - `#9d00ff`)
- **Componentes**:
  - 4 avatares seleccionables
  - Hover effect (sube y agranda)
  - Checkmark al seleccionar
  - Botón "CONTINUAR"
  - Botón "Volver"
- **Datos Pasados**: 
  - `selectedAvatar` (nombre)
  - `avatarKey` (textura)

### 🎪 LobbyScene (Sala de Espera)
- **Archivo**: `src/scenes/LobbyScene.js`
- **Propósito**: Preparación antes del juego
- **Componentes**:
  - Avatar seleccionado (4x mayor)
  - Nombre del personaje
  - Stats ficticios:
    - ❤️ Salud: 100
    - ⚡ Velocidad: 300
    - 💥 Daño: 10
  - Countdown: "Iniciando en 3... 2... 1... ¡YA!"
- **Duración**: ~4 segundos
- **Transición**: Lleva a GameScene

### 🎮 GameScene (Gameplay Principal)
- **Archivo**: `src/scenes/GameScene.js`
- **Propósito**: Juego principal
- **Componentes UI**:
  - Nombre del avatar (arriba izq)
  - Score
  - Health
  - Enemies count
  - Botón Pausa (arriba der)
  - Botón Menú (arriba der)
- **Mecánicas**:
  - Movimiento: Flechas
  - Disparo: Click del ratón
  - Enemigos que persiguen
  - Sistema de salud
  - Oleadas infinitas
- **Controles Especiales**:
  - **Pausa**: Detiene el juego
  - **Menú**: Regresa a MenuScene

---

## Parámetros Pasados Entre Escenas

| De | A | Parámetro | Valor |
|---|---|-----------|-------|
| AvatarSelectScene | LobbyScene | `selectedAvatar` | Nombre (ej: "Cyborg") |
| AvatarSelectScene | LobbyScene | `avatarKey` | Clave de textura (ej: "avatar_cyan") |
| LobbyScene | GameScene | `selectedAvatar` | Nombre del personaje |
| LobbyScene | GameScene | `avatarKey` | Clave de textura |

---

## Estados del Juego

### En MenuScene
- Espera input del usuario
- Música de fondo (futuro)

### En AvatarSelectScene
- Permite selección
- Resalta avatar al hover
- Muestra checkmark al seleccionar

### En LobbyScene
- Muestra información del personaje
- Countdown en progreso
- No acepta input (excepto esperar)

### En GameScene
- **Normal**: Juego activo
- **Pausa**: Juego detenido, muestra "PAUSA"
- **Game Over**: Juego terminado, muestra score final

---

## Flujo de Datos del Avatar

```
MenuScene
    ↓
AvatarSelectScene (selecciona avatar)
    ↓ avatarKey + selectedAvatar
LobbyScene (muestra avatar seleccionado)
    ↓ avatarKey + selectedAvatar
GameScene (carga avatar del jugador)
    ↓
Player recibe avatarKey → usa ese sprite/color
```

---

## Próximos Pasos

- [ ] Agregar efectos de sonido en transiciones
- [ ] Música de fondo en cada escena
- [ ] Pantalla de game over mejorada
- [ ] Stats reales del avatar (diferentes stats por personaje)
- [ ] Leaderboard
- [ ] Guardado de progreso
