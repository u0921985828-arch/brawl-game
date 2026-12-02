import Phaser from 'phaser';
import { MenuScene } from './scenes/MenuScene.js';

console.log('===== INICIANDO JUEGO =====');

try {
  const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    backgroundColor: '#000000',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      orientation: Phaser.Scale.Orientation.LANDSCAPE,
      expandParent: true,
    },
    physics: {
      default: 'arcade',
      arcade: {
        gravity: { y: 0 },
        debug: false,
      },
    },
    scene: [MenuScene],
  };

  console.log('Inicializando Phaser...');
  const game = new Phaser.Game(config);
  console.log('===== PHASER INICIADO EXITOSAMENTE =====');

} catch (e) {
  console.error('ERROR:', e.message);
  console.error(e.stack);
}
