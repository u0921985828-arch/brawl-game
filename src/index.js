import Phaser from 'phaser';
import { MenuScene } from './scenes/MenuScene.js';
import { AvatarSelectScene } from './scenes/AvatarSelectScene.js';
import { LobbyScene } from './scenes/LobbyScene.js';
import { GameScene } from './scenes/GameScene.js';

const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: '#0f0f1e',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    orientation: Phaser.Scale.Orientation.LANDSCAPE,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [MenuScene, AvatarSelectScene, LobbyScene, GameScene],
};

const game = new Phaser.Game(config);

// Redimensionar al cambiar ventana
window.addEventListener('resize', () => {
  game.scale.resize(window.innerWidth, window.innerHeight);
});
