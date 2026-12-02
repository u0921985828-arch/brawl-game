export class AssetManager {
  static preload(scene, avatarKey = 'player') {
    // Avatares del jugador
    if (!scene.textures.exists('avatar_cyan')) {
      this.generateCharacterSprite(scene, 'avatar_cyan', '#00d4ff');
    }
    if (!scene.textures.exists('avatar_red')) {
      this.generateCharacterSprite(scene, 'avatar_red', '#ff0000');
    }
    if (!scene.textures.exists('avatar_green')) {
      this.generateCharacterSprite(scene, 'avatar_green', '#00ff00');
    }
    if (!scene.textures.exists('avatar_purple')) {
      this.generateCharacterSprite(scene, 'avatar_purple', '#9d00ff');
    }

    // Avatar por defecto
    this.generateCharacterSprite(scene, 'player', '#00d4ff');

    // Enemigos y proyectiles
    this.generateCharacterSprite(scene, 'enemy', '#ff006e');
    this.generateProjectileSprite(scene, 'bullet', '#00d4ff');
    this.generateProjectileSprite(scene, 'enemy-bullet', '#ff006e');
  }

  static generateCharacterSprite(scene, key, color) {
    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(Phaser.Display.Color.HexStringToColor(color).color);
    graphics.fillCircle(16, 16, 14);
    graphics.lineStyle(2, 0xffffff);
    graphics.strokeCircle(16, 16, 14);
    graphics.generateTexture(key, 32, 32);
    graphics.destroy();
  }

  static generateProjectileSprite(scene, key, color) {
    const graphics = scene.make.graphics({ x: 0, y: 0, add: false });
    graphics.fillStyle(Phaser.Display.Color.HexStringToColor(color).color);
    graphics.fillCircle(4, 4, 3);
    graphics.lineStyle(1, 0xffffff);
    graphics.strokeCircle(4, 4, 3);
    graphics.generateTexture(key, 8, 8);
    graphics.destroy();
  }
}
