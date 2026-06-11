// ===== SISTEMA DE POWER-UPS =====

const POWERUP_TYPES = {
    speed: {
        name: 'Velocidad',
        emoji: '⚡',
        color: 0x00e5ff,
        glowColor: 0x00bcd4,
        duration: 8000, // 8 segundos
        description: '+50% velocidad'
    },
    damage: {
        name: 'Daño',
        emoji: '🔥',
        color: 0xff6d00,
        glowColor: 0xff3d00,
        duration: 10000, // 10 segundos
        description: '+100% daño'
    },
    health: {
        name: 'Reparación',
        emoji: '💚',
        color: 0x00e676,
        glowColor: 0x00c853,
        duration: 0, // instantáneo
        description: '+30 vida'
    }
};

class PowerUpManager {
    constructor(scene) {
        this.scene = scene;
        this.powerups = [];
        this.activeEffects = {
            speed: false,
            damage: false
        };
        this.spawnTimer = 0;
        this.spawnInterval = 12000; // cada 12 segundos intenta spawnar uno
    }

    update(delta) {
        this.spawnTimer += delta;
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;
            // 60% de probabilidad de spawnar
            if (Math.random() < 0.6) {
                this.spawnRandom();
            }
        }

        // Animar powerups existentes
        this.powerups.forEach(pu => {
            if (!pu.active) return;
            pu.glow.rotation += 0.02;
        });

        // Verificar colisión con jugador
        this.checkCollection();
    }

    spawnRandom() {
        const types = Object.keys(POWERUP_TYPES);
        const type = types[Math.floor(Math.random() * types.length)];
        this.spawn(type);
    }

    spawn(type) {
        const scene = this.scene;
        const player = scene.player;

        // Posición aleatoria no muy lejos del jugador pero no encima
        let x, y;
        do {
            x = Phaser.Math.Between(200, 2200);
            y = Phaser.Math.Between(200, 2200);
        } while (
            Phaser.Math.Distance.Between(x, y, player.x, player.y) < 200 ||
            Phaser.Math.Distance.Between(x, y, player.x, player.y) > 800
        );

        const config = POWERUP_TYPES[type];

        // Glow de fondo (anillo pulsante)
        const glow = scene.add.circle(x, y, 18, config.glowColor, 0.3);
        scene.tweens.add({
            targets: glow,
            scale: { from: 0.8, to: 1.4 },
            alpha: { from: 0.4, to: 0.1 },
            duration: 1000,
            yoyo: true,
            repeat: -1
        });

        // Icono central
        const icon = scene.add.text(x, y, config.emoji, {
            fontSize: '22px'
        }).setOrigin(0.5);

        // Flotación suave
        scene.tweens.add({
            targets: [icon],
            y: y - 5,
            duration: 1500,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        const powerup = {
            type,
            x, y,
            glow,
            icon,
            active: true,
            spawnTime: scene.time.now
        };

        this.powerups.push(powerup);

        // Auto-destruir después de 20 segundos si no se recoge
        scene.time.delayedCall(20000, () => {
            if (powerup.active) {
                this.removePowerup(powerup);
            }
        });
    }

    checkCollection() {
        const scene = this.scene;
        const player = scene.player;
        if (!player || !player.active) return;

        for (let i = this.powerups.length - 1; i >= 0; i--) {
            const pu = this.powerups[i];
            if (!pu.active) continue;

            const dist = Phaser.Math.Distance.Between(player.x, player.y, pu.x, pu.y);
            if (dist < 35) {
                this.collect(pu);
                this.powerups.splice(i, 1);
            }
        }
    }

    collect(powerup) {
        const scene = this.scene;
        const type = powerup.type;
        const config = POWERUP_TYPES[type];

        // Efecto de recolección
        this.createCollectEffect(powerup.x, powerup.y, config.color);

        // Remover visual
        this.removePowerup(powerup);

        // Aplicar efecto
        switch (type) {
            case 'speed':
                this.applySpeed();
                break;
            case 'damage':
                this.applyDamage();
                break;
            case 'health':
                this.applyHealth();
                break;
        }

        // Mensaje en pantalla
        const msg = scene.add.text(400, 100, config.emoji + ' ' + config.description, {
            fontSize: '20px', fontFamily: 'Arial', color: '#ffffff',
            stroke: '#000000', strokeThickness: 3, fontStyle: 'bold'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(350);

        scene.tweens.add({
            targets: msg,
            y: 80,
            alpha: 0,
            duration: 2000,
            ease: 'Quad.easeOut',
            onComplete: () => msg.destroy()
        });

        // Sonido
        audioManager.playCoin();
    }

    applySpeed() {
        const scene = this.scene;
        if (this.activeEffects.speed) return; // no acumular

        this.activeEffects.speed = true;
        scene.player.setMaxVelocity(225); // +50%

        // Indicador visual en el barco
        const speedAura = scene.add.circle(0, 0, 30, 0x00e5ff, 0.2);
        speedAura.setDepth(-1);
        this.speedAura = speedAura;

        // Timer para remover
        scene.time.delayedCall(POWERUP_TYPES.speed.duration, () => {
            this.activeEffects.speed = false;
            scene.player.setMaxVelocity(150);
            if (this.speedAura) { this.speedAura.destroy(); this.speedAura = null; }
        });
    }

    applyDamage() {
        const scene = this.scene;
        if (this.activeEffects.damage) return;

        this.activeEffects.damage = true;
        scene.damageMultiplier = 2;

        // Indicador visual
        const dmgAura = scene.add.circle(0, 0, 30, 0xff6d00, 0.2);
        dmgAura.setDepth(-1);
        this.dmgAura = dmgAura;

        scene.time.delayedCall(POWERUP_TYPES.damage.duration, () => {
            this.activeEffects.damage = false;
            scene.damageMultiplier = 1;
            if (this.dmgAura) { this.dmgAura.destroy(); this.dmgAura = null; }
        });
    }

    applyHealth() {
        const scene = this.scene;
        scene.playerHealth = Math.min(scene.playerHealth + 30, 100);

        // Efecto visual de curación
        const heal = scene.add.circle(scene.player.x, scene.player.y, 10, 0x00e676, 0.6);
        scene.tweens.add({
            targets: heal,
            radius: 40,
            alpha: 0,
            duration: 500,
            onComplete: () => heal.destroy()
        });
    }

    updateAuras() {
        const scene = this.scene;
        if (!scene.player || !scene.player.active) return;

        if (this.speedAura) {
            this.speedAura.setPosition(scene.player.x, scene.player.y);
        }
        if (this.dmgAura) {
            this.dmgAura.setPosition(scene.player.x, scene.player.y);
        }
    }

    removePowerup(powerup) {
        powerup.active = false;
        if (powerup.glow) powerup.glow.destroy();
        if (powerup.icon) powerup.icon.destroy();
    }

    createCollectEffect(x, y, color) {
        const scene = this.scene;

        // Partículas radiales
        for (let i = 0; i < 8; i++) {
            const angle = (Math.PI * 2 / 8) * i;
            const particle = scene.add.circle(x, y, 3, color, 0.9);
            scene.tweens.add({
                targets: particle,
                x: x + Math.cos(angle) * 30,
                y: y + Math.sin(angle) * 30,
                alpha: 0,
                scale: 0.3,
                duration: 400,
                ease: 'Quad.easeOut',
                onComplete: () => particle.destroy()
            });
        }

        // Flash central
        const flash = scene.add.circle(x, y, 8, 0xffffff, 0.8);
        scene.tweens.add({
            targets: flash,
            scale: 3,
            alpha: 0,
            duration: 300,
            onComplete: () => flash.destroy()
        });
    }
}
