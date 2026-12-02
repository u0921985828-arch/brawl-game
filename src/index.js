import Phaser from 'phaser';

console.log('===== INICIANDO JUEGO =====');
console.log('Phaser version:', Phaser.VERSION);

class TestScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TestScene' });
  }

  create() {
    console.log('TestScene.create() llamado');

    // Fondo
    this.cameras.main.setBackgroundColor('#000000');

    // Rectángulo de prueba
    const rect = this.add.rectangle(400, 300, 200, 100, 0x00ff00);
    console.log('Rectángulo creado:', rect);

    // Texto de prueba
    const text = this.add.text(400, 100, 'PHASER FUNCIONA', {
      font: '48px Arial',
      fill: '#00ffff',
    }).setOrigin(0.5);
    console.log('Texto creado:', text);
  }
}

try {
  console.log('Creando configuración de Phaser...');

  const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1a1a2e',
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    scene: TestScene,
  };

  console.log('Config creada, inicializando Phaser...');
  const game = new Phaser.Game(config);
  console.log('===== PHASER INICIADO EXITOSAMENTE =====');

} catch (e) {
  console.error('===== ERROR EN PHASER =====');
  console.error('Message:', e.message);
  console.error('Stack:', e.stack);
  document.body.innerHTML += '<div style="color: red; padding: 20px; font-family: monospace; white-space: pre-wrap;">' + e.message + '\n' + e.stack + '</div>';
}
