export class Enemy {
  constructor(scene, x, y, player) {
    this.scene = scene;
    this.player = player;
    this.sprite = scene.physics.add.sprite(x, y, 'enemy');
    this.sprite.setData('entity', this);

    this.maxHealth = 50;
    this.health = this.maxHealth;
    this.speed = 150;
    this.damage = 5;
    this.fireRate = 1500;
    this.lastFireTime = 0;
    this.detectionRange = 400;

    this.bullets = scene.physics.add.group();
    this.createHealthBar();
  }

  createHealthBar() {
    const graphics = this.scene.add.graphics();
    this.healthBar = graphics;
  }

  updateHealthBar() {
    this.healthBar.clear();
    const x = this.sprite.x;
    const y = this.sprite.y - 25;

    this.healthBar.fillStyle(0x333333, 1);
    this.healthBar.fillRect(x - 15, y, 30, 5);

    this.healthBar.fillStyle(0xff006e, 1);
    this.healthBar.fillRect(x - 15, y, (this.health / this.maxHealth) * 30, 5);
  }

  update() {
    const distance = Phaser.Math.Distance.Between(
      this.sprite.x,
      this.sprite.y,
      this.player.sprite.x,
      this.player.sprite.y
    );

    if (distance < this.detectionRange) {
      const angle = Phaser.Math.Angle.Between(
        this.sprite.x,
        this.sprite.y,
        this.player.sprite.x,
        this.player.sprite.y
      );

      this.sprite.setVelocity(Math.cos(angle) * this.speed, Math.sin(angle) * this.speed);

      if (distance < 200) {
        this.shoot();
      }
    } else {
      this.sprite.setVelocity(0, 0);
    }

    this.updateHealthBar();
  }

  shoot() {
    const now = this.scene.time.now;
    if (now - this.lastFireTime < this.fireRate) return;
    this.lastFireTime = now;

    const angle = Phaser.Math.Angle.Between(
      this.sprite.x,
      this.sprite.y,
      this.player.sprite.x,
      this.player.sprite.y
    );

    const bullet = this.scene.physics.add.sprite(
      this.sprite.x,
      this.sprite.y,
      'enemy-bullet'
    );
    bullet.setVelocity(Math.cos(angle) * 300, Math.sin(angle) * 300);
    bullet.setData('damage', this.damage);
    bullet.setData('owner', 'enemy');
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
