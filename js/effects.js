// ===== EFECTOS VISUALES MEJORADOS =====

// Crear océano animado con olas
function createAnimatedOcean(scene) {
    // Textura base de agua con más detalle
    const waterGraphics = scene.make.graphics({ x: 0, y: 0, add: false });

    // Fondo degradado
    waterGraphics.fillStyle(0x145577);
    waterGraphics.fillRect(0, 0, 200, 200);

    // Capas de color para profundidad
    waterGraphics.fillStyle(0x1a6b8a, 0.5);
    waterGraphics.fillRect(0, 0, 200, 100);

    // Olas decorativas
    waterGraphics.lineStyle(1, 0x2299bb, 0.25);
    for (let i = 0; i < 6; i++) {
        const y = 30 * i + 15;
        waterGraphics.beginPath();
        for (let x = 0; x < 200; x += 4) {
            const wy = y + Math.sin(x * 0.05) * 3;
            if (x === 0) waterGraphics.moveTo(x, wy);
            else waterGraphics.lineTo(x, wy);
        }
        waterGraphics.strokePath();
    }

    // Espuma / reflejos
    waterGraphics.fillStyle(0x88ccdd, 0.08);
    waterGraphics.fillCircle(50, 50, 20);
    waterGraphics.fillCircle(150, 130, 15);
    waterGraphics.fillCircle(100, 170, 12);

    waterGraphics.generateTexture('water', 200, 200);
    waterGraphics.destroy();

    // Colocar tiles
    for (let x = 0; x < 2400; x += 200) {
        for (let y = 0; y < 2400; y += 200) {
            scene.add.image(x + 100, y + 100, 'water');
        }
    }

    // Olas animadas flotantes (sprites que se mueven suavemente)
    scene.waveSprites = [];
    for (let i = 0; i < 20; i++) {
        const wx = Phaser.Math.Between(100, 2300);
        const wy = Phaser.Math.Between(100, 2300);
        const wave = scene.add.ellipse(wx, wy, Phaser.Math.Between(60, 120), 6, 0x88ccee, 0.12);
        scene.tweens.add({
            targets: wave,
            x: wx + Phaser.Math.Between(-30, 30),
            y: wy + Phaser.Math.Between(-15, 15),
            scaleX: { from: 1, to: 1.3 },
            alpha: { from: 0.12, to: 0.04 },
            duration: Phaser.Math.Between(3000, 5000),
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
        scene.waveSprites.push(wave);
    }

    // Textura de partículas
    if (!scene.textures.exists('particle')) {
        const pg = scene.make.graphics({ x: 0, y: 0, add: false });
        pg.fillStyle(0xffffff);
        pg.fillCircle(4, 4, 4);
        pg.generateTexture('particle', 8, 8);
        pg.destroy();
    }
}

// Explosión mejorada con fragmentos
function createBetterExplosion(scene, x, y, isBoss) {
    const numParticles = isBoss ? 20 : 10;
    const maxRadius = isBoss ? 60 : 35;
    const colors = [0xff6600, 0xff3300, 0xffaa00, 0xffdd00];

    // Anillo de fuego
    const ring = scene.add.circle(x, y, 5, 0xff6600, 0.8);
    scene.tweens.add({
        targets: ring,
        radius: maxRadius,
        alpha: 0,
        duration: isBoss ? 700 : 400,
        ease: 'Quad.easeOut',
        onComplete: () => ring.destroy()
    });

    // Segundo anillo
    const ring2 = scene.add.circle(x, y, 5, 0xffaa00, 0.5);
    scene.tweens.add({
        targets: ring2,
        radius: maxRadius * 0.7,
        alpha: 0,
        duration: isBoss ? 500 : 300,
        ease: 'Quad.easeOut',
        onComplete: () => ring2.destroy()
    });

    // Fragmentos volando
    for (let i = 0; i < numParticles; i++) {
        const angle = (Math.PI * 2 / numParticles) * i + Math.random() * 0.5;
        const dist = Phaser.Math.Between(20, maxRadius);
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Phaser.Math.Between(2, isBoss ? 6 : 4);

        const frag = scene.add.circle(x, y, size, color, 0.9);
        scene.tweens.add({
            targets: frag,
            x: x + Math.cos(angle) * dist,
            y: y + Math.sin(angle) * dist,
            alpha: 0,
            scale: 0.3,
            duration: Phaser.Math.Between(300, 600),
            ease: 'Quad.easeOut',
            onComplete: () => frag.destroy()
        });
    }

    // Humo oscuro
    for (let i = 0; i < 5; i++) {
        const sx = x + Phaser.Math.Between(-10, 10);
        const sy = y + Phaser.Math.Between(-10, 10);
        const smoke = scene.add.circle(sx, sy, Phaser.Math.Between(4, 8), 0x333333, 0.6);
        scene.tweens.add({
            targets: smoke,
            y: sy - Phaser.Math.Between(20, 40),
            alpha: 0,
            scale: 2,
            duration: Phaser.Math.Between(500, 900),
            ease: 'Quad.easeOut',
            onComplete: () => smoke.destroy()
        });
    }

    // Flash de luz
    const flash = scene.add.circle(x, y, isBoss ? 30 : 15, 0xffffff, 0.6);
    scene.tweens.add({
        targets: flash,
        alpha: 0,
        scale: 2,
        duration: 150,
        onComplete: () => flash.destroy()
    });
}

// Estela del barco (wake trail)
function createWakeTrail(scene, ship) {
    if (!ship || !ship.active) return;

    const speed = Math.sqrt(
        (ship.body ? ship.body.velocity.x : 0) ** 2 +
        (ship.body ? ship.body.velocity.y : 0) ** 2
    );

    if (speed < 20) return; // No crear estela si está casi quieto

    const rot = ship.rotation;
    const backAngle = rot + Math.PI / 2; // Dirección trasera
    const bx = ship.x + Math.cos(backAngle) * 25;
    const by = ship.y + Math.sin(backAngle) * 25;

    // Burbuja de estela
    const wake = scene.add.ellipse(
        bx + Phaser.Math.FloatBetween(-3, 3),
        by + Phaser.Math.FloatBetween(-3, 3),
        6, 4, 0xaaddff, 0.3
    );

    scene.tweens.add({
        targets: wake,
        alpha: 0,
        scaleX: 2.5,
        scaleY: 1.5,
        duration: 800,
        ease: 'Quad.easeOut',
        onComplete: () => wake.destroy()
    });
}

// Efecto de impacto mejorado
function createImpactEffect(scene, x, y, isPlayerHit) {
    const color = isPlayerHit ? 0xff3300 : 0xffaa00;

    // Chispa central
    const spark = scene.add.circle(x, y, 4, 0xffffff, 1);
    scene.tweens.add({
        targets: spark,
        scale: 3,
        alpha: 0,
        duration: 200,
        onComplete: () => spark.destroy()
    });

    // Fragmentos de madera / chispas
    for (let i = 0; i < 6; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Phaser.Math.Between(10, 25);
        const piece = scene.add.rectangle(
            x, y,
            Phaser.Math.Between(2, 5),
            Phaser.Math.Between(1, 3),
            color, 0.9
        );
        piece.rotation = Math.random() * Math.PI;
        scene.tweens.add({
            targets: piece,
            x: x + Math.cos(angle) * dist,
            y: y + Math.sin(angle) * dist,
            alpha: 0,
            rotation: piece.rotation + Math.PI,
            duration: Phaser.Math.Between(200, 400),
            ease: 'Quad.easeOut',
            onComplete: () => piece.destroy()
        });
    }
}

// Efecto de monedas flotando
function createCoinEffect(scene, x, y) {
    const coin = scene.add.text(x, y, '🪙', { fontSize: '20px' }).setOrigin(0.5);
    scene.tweens.add({
        targets: coin,
        y: y - 40,
        alpha: 0,
        duration: 1000,
        ease: 'Quad.easeOut',
        onComplete: () => coin.destroy()
    });
}
