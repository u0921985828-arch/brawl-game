export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    this.cameras.main.setBackgroundColor('#0f0f1e');

    // Fondo degradado
    const graphics = this.add.graphics();
    graphics.fillStyle(0x1a1a2e, 1);
    graphics.fillRect(0, 0, 1200, 800);

    // Título
    this.add.text(600, 100, 'BRAWL GAME', {
      font: 'bold 80px Arial',
      fill: '#00d4ff',
      align: 'center',
    }).setOrigin(0.5);

    // Subtítulo
    this.add.text(600, 200, '⚡ Acción arcade en tiempo real ⚡', {
      font: '24px Arial',
      fill: '#ff006e',
      align: 'center',
    }).setOrigin(0.5);

    // Botón Play
    const playButton = this.add.rectangle(600, 450, 250, 70, 0x00d4ff)
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        playButton.setFillStyle(0x00ffff);
        playButton.setScale(1.05);
      })
      .on('pointerout', () => {
        playButton.setFillStyle(0x00d4ff);
        playButton.setScale(1);
      })
      .on('pointerdown', () => {
        this.scene.start('AvatarSelectScene');
      });

    this.add.text(600, 450, 'JUGAR', {
      font: 'bold 36px Arial',
      fill: '#0f0f1e',
      align: 'center',
    }).setOrigin(0.5);

    // Botón Créditos
    const creditsButton = this.add.rectangle(600, 570, 250, 70, 0xff006e)
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        creditsButton.setFillStyle(0xff1493);
        creditsButton.setScale(1.05);
      })
      .on('pointerout', () => {
        creditsButton.setFillStyle(0xff006e);
        creditsButton.setScale(1);
      });

    this.add.text(600, 570, 'CRÉDITOS', {
      font: 'bold 36px Arial',
      fill: '#fff',
      align: 'center',
    }).setOrigin(0.5);

    // Info abajo
    this.add.text(600, 750, 'Hecho con Phaser 3 | v1.0', {
      font: '14px Arial',
      fill: '#666',
      align: 'center',
    }).setOrigin(0.5);
  }
}
