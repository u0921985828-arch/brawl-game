import Phaser from 'phaser';
import { MenuScene } from './scenes/MenuScene.js';
import { AvatarSelectScene } from './scenes/AvatarSelectScene.js';
import { LobbyScene } from './scenes/LobbyScene.js';
import { GameScene } from './scenes/GameScene.js';

console.log('Inicializando Phaser...');

try {
  const config = {
    type: Phaser.AUTO,
    width: 1200,
    height: 800,
    backgroundColor: '#000000',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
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

  console.log('Config:', config);
  const game = new Phaser.Game(config);
  console.log('Phaser iniciado correctamente');
} catch (e) {
  console.error('Error inicializando Phaser:', e);
  document.body.innerHTML = '<div style="color: red; padding: 20px; font-family: Arial;">' + e.message + '</div>';
}
