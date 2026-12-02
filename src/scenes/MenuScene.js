// Phaser viene como global desde CDN
export function createMenuScene() {
  return class MenuScene extends window.Phaser.Scene {
    constructor() {
      super({ key: 'MenuScene' });
    }

  create() {
    console.log('MenuScene.create() START');

    try {
      this.cameras.main.setBackgroundColor('#1a1a2e');
      console.log('Background set');

      this.add.text(640, 50, 'BRAWL GAME', {
        font: '64px Arial',
        fill: '#00ffff',
      }).setOrigin(0.5);
      console.log('Title added');

      const btn = this.add.rectangle(640, 360, 200, 60, 0x00ff00);
      console.log('Button added:', btn);

      this.add.text(640, 360, 'PLAY', {
        font: '32px Arial',
        fill: '#000000',
      }).setOrigin(0.5);
      console.log('Button text added');

    } catch (e) {
      console.error('Error in MenuScene:', e.message, e.stack);
    }

    console.log('MenuScene.create() END');
    }
  };
}
