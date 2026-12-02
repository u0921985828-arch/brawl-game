export class AvatarSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: 'AvatarSelectScene' });
  }

  preload() {
    // Generar sprites de avatares
    this.generateAvatarSprites();
  }

  generateAvatarSprites() {
    const avatars = [
      { key: 'avatar_cyan', color: '#00d4ff', name: 'Cyborg' },
      { key: 'avatar_red', color: '#ff0000', name: 'Fire' },
      { key: 'avatar_green', color: '#00ff00', name: 'Nature' },
      { key: 'avatar_purple', color: '#9d00ff', name: 'Shadow' },
    ];

    avatars.forEach(avatar => {
      const graphics = this.make.graphics({ x: 0, y: 0, add: false });
      graphics.fillStyle(Phaser.Display.Color.HexStringToColor(avatar.color).color);
      graphics.fillCircle(40, 40, 36);
      graphics.lineStyle(3, 0xffffff);
      graphics.strokeCircle(40, 40, 36);
      graphics.generateTexture(avatar.key, 80, 80);
      graphics.destroy();
    });
  }

  create() {
    this.cameras.main.setBackgroundColor('#0f0f1e');

    // Título
    this.add.text(600, 60, 'ELIGE TU AVATAR', {
      font: 'bold 60px Arial',
      fill: '#00d4ff',
      align: 'center',
    }).setOrigin(0.5);

    // Avatares disponibles
    const avatars = [
      { key: 'avatar_cyan', name: 'Cyborg', x: 250 },
      { key: 'avatar_red', name: 'Fire', x: 450 },
      { key: 'avatar_green', name: 'Nature', x: 750 },
      { key: 'avatar_purple', name: 'Shadow', x: 950 },
    ];

    this.selectedAvatar = null;

    avatars.forEach((avatar, index) => {
      // Contenedor
      const container = this.add.container(avatar.x, 350);

      // Sprite del avatar
      const sprite = this.add.sprite(0, 0, avatar.key)
        .setScale(2)
        .setInteractive({ useHandCursor: true })
        .on('pointerover', () => {
          sprite.setScale(2.3);
          this.tweens.add({
            targets: sprite,
            y: -10,
            duration: 200,
          });
        })
        .on('pointerout', () => {
          sprite.setScale(2);
          this.tweens.add({
            targets: sprite,
            y: 0,
            duration: 200,
          });
        })
        .on('pointerdown', () => {
          // Remover selección anterior
          if (this.selectedAvatar) {
            this.selectedAvatar.sprite.setStrokeStyle(0);
            this.selectedAvatar.check.setVisible(false);
          }

          // Nueva selección
          sprite.setStrokeStyle(5, 0xffff00);
          this.selectedAvatar = {
            key: avatar.key,
            name: avatar.name,
            sprite: sprite,
            check: check,
          };
          check.setVisible(true);
        });

      // Checkmark
      const check = this.add.text(0, 50, '✓', {
        font: 'bold 40px Arial',
        fill: '#00ff00',
      }).setOrigin(0.5).setVisible(false);

      container.add([sprite, check]);

      // Nombre
      this.add.text(avatar.x, 500, avatar.name, {
        font: 'bold 20px Arial',
        fill: '#fff',
        align: 'center',
      }).setOrigin(0.5);

      // Seleccionar automáticamente el primero
      if (index === 0) {
        sprite.setStrokeStyle(5, 0xffff00);
        this.selectedAvatar = {
          key: avatar.key,
          name: avatar.name,
          sprite: sprite,
          check: check,
        };
        check.setVisible(true);
      }
    });

    // Botón Continuar
    const continueButton = this.add.rectangle(600, 650, 300, 70, 0x00d4ff)
      .setInteractive({ useHandCursor: true })
      .on('pointerover', () => {
        continueButton.setFillStyle(0x00ffff);
      })
      .on('pointerout', () => {
        continueButton.setFillStyle(0x00d4ff);
      })
      .on('pointerdown', () => {
        this.scene.start('LobbyScene', {
          selectedAvatar: this.selectedAvatar.name,
          avatarKey: this.selectedAvatar.key,
        });
      });

    this.add.text(600, 650, 'CONTINUAR', {
      font: 'bold 32px Arial',
      fill: '#0f0f1e',
    }).setOrigin(0.5);

    // Botón Volver
    const backButton = this.add.rectangle(100, 750, 150, 50, 0x666)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.scene.start('MenuScene');
      });

    this.add.text(100, 750, '← Volver', {
      font: '16px Arial',
      fill: '#fff',
    }).setOrigin(0.5);
  }
}
