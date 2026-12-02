export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    console.log('MenuScene.create() iniciado');

    this.cameras.main.setBackgroundColor('#0a0a14');

    // Título
    this.add.text(600, 100, 'BRAWL GAME', {
      font: 'bold 80px Arial',
      fill: '#00ffff',
      align: 'center',
    }).setOrigin(0.5);

    // Subtítulo
    this.add.text(600, 200, 'ACCIÓN · ARENA · BATALLA', {
      font: 'bold 24px Arial',
      fill: '#ff006e',
      align: 'center',
    }).setOrigin(0.5);

    // Botón Play
    const playButton = this.add.rectangle(600, 400, 300, 80, 0x00d4ff)
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        playButton.setFillStyle(0x00ffff);
      })
      .on('pointerout', () => {
        playButton.setFillStyle(0x00d4ff);
      })
      .on('pointerdown', () => {
        console.log('Play presionado');
        this.scene.start('AvatarSelectScene');
      });

    this.add.text(600, 400, 'JUGAR AHORA', {
      font: 'bold 32px Arial',
      fill: '#0a0a14',
      align: 'center',
    }).setOrigin(0.5);

    this.add.text(600, 750, 'v1.0', {
      font: '14px Arial',
      fill: '#666',
      align: 'center',
    }).setOrigin(0.5);

    console.log('MenuScene.create() completado');
  }
}
