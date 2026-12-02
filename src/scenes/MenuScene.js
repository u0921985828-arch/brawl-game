export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    this.cameras.main.setBackgroundColor('#0a0a14');

    // Fondo con gradiente visual
    const graphics = this.add.graphics();
    graphics.fillStyle(0x0f1629, 1);
    graphics.fillRect(0, 0, 1200, 800);

    // Línea decorativa arriba
    graphics.lineStyle(3, 0x00d4ff, 0.5);
    graphics.lineBetween(0, 60, 1200, 60);

    // Título con fuente moderna
    this.add.text(600, 80, 'BRAWL GAME', {
      font: 'bold 90px Orbitron',
      fill: '#00ffff',
      align: 'center',
      stroke: '#0066ff',
      strokeThickness: 3,
    }).setOrigin(0.5);

    // Subtítulo moderno
    this.add.text(600, 190, 'ACCIÓN · ARENA · BATALLA', {
      font: 'bold 20px Poppins',
      fill: '#ff006e',
      align: 'center',
    }).setOrigin(0.5);

    // Botón Play (mejorado)
    const playButton = this.add.rectangle(600, 400, 280, 80, 0x00d4ff)
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        playButton.setFillStyle(0x00ffff);
        playButton.setScale(1.1);
      })
      .on('pointerout', () => {
        playButton.setFillStyle(0x00d4ff);
        playButton.setScale(1);
      })
      .on('pointerdown', () => {
        this.scene.start('AvatarSelectScene');
      });

    this.add.text(600, 400, 'JUGAR AHORA', {
      font: 'bold 32px Poppins',
      fill: '#0a0a14',
      align: 'center',
    }).setOrigin(0.5);

    // Info abajo minimalista
    this.add.text(600, 750, 'v1.0', {
      font: '12px Poppins',
      fill: '#666',
      align: 'center',
    }).setOrigin(0.5);
  }
}
