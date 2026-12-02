export class Player {
  constructor(scene, x, y, avatarKey = 'player') {
    this.scene = scene;
    const textureKey = scene.textures.exists(avatarKey) ? avatarKey : 'player';
    this.sprite = scene.physics.add.sprite(x, y, textureKey);
    this.sprite.setCollideWorldBounds(true);
    this.sprite.setBounce(0.2);
    this.sprite.setData('entity', this);

    this.maxHealth = 100;
    this.health = this.maxHealth;
    this.speed = 300;
    this.damage = 10;
    this.fireRate = 500;
    this.lastFireTime = 0;

    this.bullets = scene.physics.add.group();
    this.createHealthBar();
  }

  createHealthBar() {
    const graphics = this.scene.add.graphics();
    this.healthBar = graphics;
    this.updateHealthBar();
  }

  updateHealthBar() {
    this.healthBar.clear();
    const x = this.sprite.x;
    const y = this.sprite.y - 25;

    this.healthBar.fillStyle(0x333333, 1);
    this.healthBar.fillRect(x - 20, y, 40, 6);

    this.healthBar.fillStyle(0x00d4ff, 1);
    this.healthBar.fillRect(x - 20, y, (this.health / this.maxHealth) * 40, 6);

    this.healthBar.lineStyle(1, 0xffffff);
    this.healthBar.strokeRect(x - 20, y, 40, 6);
  }

  update(cursors) {
    this.sprite.setVelocity(0, 0);

    if (cursors.left.isDown) this.sprite.setVelocityX(-this.speed);
    if (cursors.right.isDown) this.sprite.setVelocityX(this.speed);
    if (cursors.up.isDown) this.sprite.setVelocityY(-this.speed);
    if (cursors.down.isDown) this.sprite.setVelocityY(this.speed);

    this.updateHealthBar();
  }

  shoot(targetX, targetY) {
    const now = this.scene.time.now;
    if (now - this.lastFireTime < this.fireRate) return;
    this.lastFireTime = now;

    const angle = Phaser.Math.Angle.Between(
      this.sprite.x,
      this.sprite.y,
      targetX,
      targetY
    );

    const bullet = this.scene.physics.add.sprite(
      this.sprite.x,
      this.sprite.y,
      'bullet'
    );
    bullet.setVelocity(Math.cos(angle) * 400, Math.sin(angle) * 400);
    bullet.setData('damage', this.damage);
    bullet.setData('owner', 'player');
    this.bullets.add(bullet);

    this.scene.time.delayedCall(5000, () => bullet.destroy());
  }

  takeDamage(amount) {
    this.health = Math.max(0, this.health - amount);
    return this.health <= 0;
  }

  destroy() {
    this.sprite.destroy();
    this.healthBar.destroy();
    this.bullets.destroy(true);
  }
}
