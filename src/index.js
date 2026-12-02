console.log('===== INICIANDO JUEGO =====');

// Esperar a que Phaser se cargue desde CDN
function waitForPhaser(callback) {
  if (window.Phaser) {
    callback();
  } else {
    setTimeout(() => waitForPhaser(callback), 100);
  }
}

waitForPhaser(async () => {
  try {
    const { createMenuScene } = await import('./scenes/MenuScene.js');
    const MenuScene = createMenuScene();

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
  } catch (err) {
    console.error('ERROR:', err.message);
    console.error(err.stack);
  }
});
