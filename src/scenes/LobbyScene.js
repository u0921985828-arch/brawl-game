export class LobbyScene extends Phaser.Scene {
  constructor() {
    super({ key: 'LobbyScene' });
  }

  init(data) {
    this.selectedAvatar = data.selectedAvatar;
    this.avatarKey = data.avatarKey;
  }

  preload() {
    // Generar sprite si no existe
    if (!this.textures.exists(this.avatarKey)) {
      this.generateAvatarSprites();
    }
  }

  generateAvatarSprites() {
    const colorMap = {
      'avatar_cyan': '#00d4ff',
      'avatar_red': '#ff0000',
      'avatar_green': '#00ff00',
      'avatar_purple': '#9d00ff',
    };

    const graphics = this.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(Phaser.Display.Color.HexStringToColor(colorMap[this.avatarKey] || '#00d4ff').color);
    graphics.fillCircle(40, 40, 36);
    graphics.lineStyle(3, 0xffffff);
    graphics.strokeCircle(40, 40, 36);
    graphics.generateTexture(this.avatarKey, 80, 80);
    graphics.destroy();
  }

  create() {
    this.cameras.main.setBackgroundColor('#0f0f1e');

    // Fondo degradado
    const graphics = this.add.graphics();
    graphics.fillStyle(0x1a1a2e, 1);
    graphics.fillRect(0, 0, 1200, 800);

    // Título
    this.add.text(600, 80, '⚔️ SALA DE ESPERA ⚔️', {
      font: 'bold 60px Arial',
      fill: '#00d4ff',
      align: 'center',
    }).setOrigin(0.5);

    // Avatar seleccionado
    this.add.sprite(600, 280, this.avatarKey)
      .setScale(4);

    // Nombre del avatar
    this.add.text(600, 450, this.selectedAvatar.toUpperCase(), {
      font: 'bold 48px Arial',
      fill: '#ff006e',
      align: 'center',
    }).setOrigin(0.5);

    // Stats ficticios
    this.add.text(600, 520, '❤️ Salud: 100', {
      font: '24px Arial',
      fill: '#fff',
      align: 'center',
    }).setOrigin(0.5);

    this.add.text(600, 560, '⚡ Velocidad: 300', {
      font: '24px Arial',
      fill: '#fff',
      align: 'center',
    }).setOrigin(0.5);

    this.add.text(600, 600, '💥 Daño: 10', {
      font: '24px Arial',
      fill: '#fff',
      align: 'center',
    }).setOrigin(0.5);

    // Countdown
    this.countdownText = this.add.text(600, 700, 'Iniciando en 3...', {
      font: 'bold 32px Arial',
      fill: '#00d4ff',
      align: 'center',
    }).setOrigin(0.5);

    this.countdown = 3;
    this.time.delayedCall(1000, this.updateCountdown, [], this);
  }

  updateCountdown() {
    this.countdown--;
    if (this.countdown > 0) {
      this.countdownText.setText(`Iniciando en ${this.countdown}...`);
      this.time.delayedCall(1000, this.updateCountdown, [], this);
    } else {
      this.countdownText.setText('¡YA!');
      this.time.delayedCall(500, () => {
        this.scene.start('GameScene', {
          selectedAvatar: this.selectedAvatar,
          avatarKey: this.avatarKey,
        });
      });
    }
  }
}
