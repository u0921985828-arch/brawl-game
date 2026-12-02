import Phaser from 'phaser';
import { MenuScene } from './scenes/MenuScene.js';
import { AvatarSelectScene } from './scenes/AvatarSelectScene.js';
import { LobbyScene } from './scenes/LobbyScene.js';
import { GameScene } from './scenes/GameScene.js';

console.log('===== INICIANDO JUEGO =====');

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

  console.log('Inicializando Phaser...');
  const game = new Phaser.Game(config);
  console.log('===== PHASER INICIADO EXITOSAMENTE =====');

} catch (e) {
  console.error('ERROR:', e.message);
  console.error(e.stack);
}
