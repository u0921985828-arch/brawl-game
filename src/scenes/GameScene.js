import { AssetManager } from '../managers/AssetManager.js';
import { Player } from '../entities/Player.js';
import { Enemy } from '../entities/Enemy.js';

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  init(data) {
    this.selectedAvatar = data?.selectedAvatar || 'Player';
    this.avatarKey = data?.avatarKey || 'avatar_cyan';
  }

  preload() {
    AssetManager.preload(this, this.avatarKey);
  }

  create() {
    // Usar dimensiones completas de la pantalla
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Establecer área de juego igual a la pantalla
    this.physics.world.setBounds(0, 0, width, height);
    this.cameras.main.setBounds(0, 0, width, height);

    this.player = new Player(this, width / 2, height / 2, this.avatarKey);
    this.enemies = [];
    this.cursors = this.input.keyboard.createCursorKeys();
    this.isPaused = false;

    this.input.on('pointermove', (pointer) => {
      this.mouseX = pointer.x + this.cameras.main.scrollX;
      this.mouseY = pointer.y + this.cameras.main.scrollY;
    });

    this.input.on('pointerdown', () => {
      if (this.mouseX !== undefined && this.mouseY !== undefined) {
        this.player.shoot(this.mouseX, this.mouseY);
      }
    });

    this.spawnEnemies();
    this.createCollisions();
    this.createUI();
  }

  spawnEnemies() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    for (let i = 0; i < 5; i++) {
      let x, y, valid = false;
      while (!valid) {
        x = Phaser.Math.Between(50, width - 50);
        y = Phaser.Math.Between(50, height - 50);
        const dist = Phaser.Math.Distance.Between(x, y, this.player.sprite.x, this.player.sprite.y);
        if (dist > 300) valid = true;
      }
      this.enemies.push(new Enemy(this, x, y, this.player));
    }
  }

  createCollisions() {
    // Colisión: balas del jugador con enemigos
    this.physics.overlap(this.player.bullets, this.enemies, (bullet, enemy) => {
      const enemyEntity = enemy.getData('entity');
      if (enemyEntity) {
        const dead = enemyEntity.takeDamage(bullet.getData('damage'));
        bullet.destroy();
        if (dead) {
          this.removeEnemy(enemyEntity);
          this.score += 10;
          this.updateScore();
        }
      }
    });

    // Colisión: balas de enemigos con jugador
    for (let enemy of this.enemies) {
      this.physics.overlap(enemy.bullets, this.player.sprite, (bullet, player) => {
        const playerDead = this.player.takeDamage(bullet.getData('damage'));
        bullet.destroy();
        if (playerDead) {
          this.gameOver();
        }
      });
    }
  }

  removeEnemy(enemy) {
    const index = this.enemies.indexOf(enemy);
    if (index > -1) {
      this.enemies.splice(index, 1);
      enemy.destroy();
    }

    if (this.enemies.length === 0) {
      this.spawnEnemies();
    }
  }

  createUI() {
    this.score = 0;

    // Avatar info
    this.avatarText = this.add.text(16, 16, `${this.selectedAvatar.toUpperCase()}`, {
      font: 'bold 20px Arial',
      fill: '#ff006e',
    });
    this.avatarText.setScrollFactor(0);

    this.scoreText = this.add.text(16, 45, 'Score: 0', {
      font: '20px Arial',
      fill: '#00d4ff',
    });
    this.scoreText.setScrollFactor(0);

    this.healthText = this.add.text(16, 75, `Health: ${this.player.health}/${this.player.maxHealth}`, {
      font: '18px Arial',
      fill: '#00d4ff',
    });
    this.healthText.setScrollFactor(0);

    this.waveText = this.add.text(16, 105, `Enemies: ${this.enemies.length}`, {
      font: '18px Arial',
      fill: '#00d4ff',
    });
    this.waveText.setScrollFactor(0);

    // Botones arriba a la derecha
    const pauseButton = this.add.rectangle(1150, 30, 80, 50, 0x666)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.togglePause());
    this.pauseButton = pauseButton;
    this.pauseButtonText = this.add.text(1150, 30, '⏸ PAUSA', {
      font: '14px Arial',
      fill: '#fff',
    }).setOrigin(0.5).setScrollFactor(0);

    const menuButton = this.add.rectangle(1150, 95, 80, 50, 0xff006e)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => this.backToMenu());
    this.add.text(1150, 95, '🏠 MENÚ', {
      font: '14px Arial',
      fill: '#fff',
    }).setOrigin(0.5).setScrollFactor(0);

    pauseButton.setScrollFactor(0);
    menuButton.setScrollFactor(0);
  }

  togglePause() {
    if (this.isPaused) {
      this.physics.resume();
      this.isPaused = false;
      this.pauseButtonText.setText('⏸ PAUSA');
      if (this.pauseMenuText) this.pauseMenuText.destroy();
    } else {
      this.physics.pause();
      this.isPaused = true;
      this.pauseButtonText.setText('▶ REANUDAR');
      this.pauseMenuText = this.add.text(600, 400, 'PAUSA', {
        font: 'bold 60px Arial',
        fill: '#00d4ff',
        align: 'center',
      }).setOrigin(0.5).setScrollFactor(0);
    }
  }

  backToMenu() {
    this.scene.start('MenuScene');
  }

  updateScore() {
    this.scoreText.setText('Score: ' + this.score);
  }

  gameOver() {
    this.physics.pause();
    this.add.text(600, 400, `GAME OVER\nScore: ${this.score}`, {
      font: 'bold 48px Arial',
      fill: '#ff006e',
      align: 'center',
      origin: 0.5,
    }).setScrollFactor(0);
  }

  update() {
    if (!this.physics.isPaused) {
      this.player.update(this.cursors);
      for (let enemy of this.enemies) {
        enemy.update();
      }

      this.healthText.setText(`Health: ${this.player.health}/${this.player.maxHealth}`);
      this.waveText.setText(`Enemies: ${this.enemies.length}`);

      this.cameras.main.centerOn(this.player.sprite.x, this.player.sprite.y);
    }
  }
}
