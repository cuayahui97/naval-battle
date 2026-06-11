// ===== ESCENA: SELECCIÓN DE SKIN (TABULADA) =====

class SkinSceneTabbed extends Phaser.Scene {
    constructor() {
        super({ key: 'SkinSceneTab' });
    }

    init(data) {
        this.activeTab = (data && data.tab) || 'ship';
    }

    create() {
        this.cameras.main.setBackgroundColor(0x0a1a2a);
        this.contentHeight = 600;

        // Header fijo
        this.add.rectangle(400, 40, 800, 80, 0x0a1a2a).setScrollFactor(0).setDepth(400);
        this.add.text(400, 12, '🪙 ' + getCoins().toLocaleString(), {
            fontSize: '14px', fontFamily: 'Arial', color: '#ffd700', stroke: '#000', strokeThickness: 2
        }).setOrigin(0.5).setScrollFactor(0).setDepth(401);

        // Tabs
        const tabs = [
            { id: 'ship', label: '⛵ Barco', x: 140 },
            { id: 'enemy', label: '☠️ Enemigos', x: 400 },
            { id: 'map', label: '🗺️ Mapa', x: 660 },
        ];
        tabs.forEach(tab => {
            const active = this.activeTab === tab.id;
            const btn = this.add.rectangle(tab.x, 45, 180, 30, active ? 0x2d6b4e : 0x222a3a, 1)
                .setScrollFactor(0).setDepth(401)
                .setInteractive({ useHandCursor: true })
                .setStrokeStyle(active ? 2 : 1, active ? 0x00ff88 : 0x445566);
            this.add.text(tab.x, 45, tab.label, {
                fontSize: '13px', fontFamily: 'Arial', color: active ? '#ffffff' : '#99aacc', fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(402);
            btn.on('pointerdown', () => { if (!active) this.scene.restart({ tab: tab.id }); });
        });

        // Renderizar contenido
        if (this.activeTab === 'ship') this.renderGrid(SHIP_SKINS, 'ship');
        else if (this.activeTab === 'enemy') this.renderGrid(ENEMY_SKINS, 'enemy');
        else if (this.activeTab === 'map') this.renderMapGrid();

        // Botón volver fijo
        this.add.rectangle(400, 580, 140, 30, 0x445566)
            .setScrollFactor(0).setDepth(400)
            .setInteractive({ useHandCursor: true })
            .on('pointerdown', () => this.scene.start('MenuScene'));
        this.add.text(400, 580, '← MENÚ', {
            fontSize: '13px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(401);

        // Scroll
        this.scrollY = 0;
        this.isDragging = false;
        this.lastPointerY = 0;
        const maxScroll = Math.max(0, this.contentHeight - 520);

        this.input.on('pointerdown', (p) => { this.isDragging = true; this.lastPointerY = p.y; });
        this.input.on('pointermove', (p) => {
            if (!this.isDragging) return;
            const dy = this.lastPointerY - p.y; this.lastPointerY = p.y;
            this.scrollY = Phaser.Math.Clamp(this.scrollY + dy, 0, maxScroll);
            this.cameras.main.scrollY = this.scrollY;
        });
        this.input.on('pointerup', () => { this.isDragging = false; });
        this.input.on('wheel', (p, go, dx, dy) => {
            this.scrollY = Phaser.Math.Clamp(this.scrollY + dy * 0.5, 0, maxScroll);
            this.cameras.main.scrollY = this.scrollY;
        });
    }

    renderGrid(skins, type) {
        const cols = 3;
        const cardW = 230, cardH = 130;
        const gapX = 12, gapY = 12;
        const totalW = cols * cardW + (cols - 1) * gapX;
        const startX = (800 - totalW) / 2 + cardW / 2;
        const startY = 130;
        const spacingX = cardW + gapX;
        const spacingY = cardH + gapY;
        this.contentHeight = startY + Math.ceil(skins.length / cols) * spacingY + 80;
        this.cameras.main.setBounds(0, 0, 800, Math.max(600, this.contentHeight));

        skins.forEach((skin, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const cx = startX + col * spacingX;
            const cy = startY + row * spacingY;

            // Generar textura preview
            const texKey = 'prev_' + type + '_' + skin.id;
            if (this.textures.exists(texKey)) this.textures.remove(texKey);
            const g = this.make.graphics({ x: 0, y: 0, add: false });
            g.fillStyle(skin.hull);
            g.beginPath(); g.moveTo(25,0); g.lineTo(40,20); g.lineTo(40,50); g.lineTo(10,50); g.lineTo(10,20); g.closePath(); g.fillPath();
            g.fillStyle(skin.deck); g.fillRect(14,15,22,30);
            g.fillStyle(skin.cannons); g.fillRect(6,20,8,4); g.fillRect(6,32,8,4); g.fillRect(36,20,8,4); g.fillRect(36,32,8,4);
            g.fillStyle(skin.sail); g.fillTriangle(25,8,18,28,32,28);
            g.fillStyle(skin.flag || skin.hull); g.fillRect(23,2,8,6);
            if (skin.drawDetails) skin.drawDetails(g);
            g.generateTexture(texKey, 50, 55); g.destroy();

            // Estado
            const selectedIdx = type === 'ship' ? selectedSkinIndex : selectedEnemySkinIndex;
            const isSelected = index === selectedIdx;
            const unlocked = type === 'ship' ? isSkinUnlocked(skin.id) : isEnemySkinUnlocked(skin.id);
            const canAfford = getCoins() >= skin.cost;

            const cardColor = isSelected ? 0x2a5a3a : (!unlocked ? 0x1a1a2a : 0x1a2a3a);
            const borderColor = isSelected ? 0x00ff88 : (!unlocked ? 0x553300 : 0x445566);
            const bw = isSelected ? 3 : (!unlocked ? 2 : 1);

            // Tarjeta centrada
            this.add.rectangle(cx, cy, cardW - 8, cardH - 8, cardColor)
                .setInteractive({ useHandCursor: true })
                .setStrokeStyle(bw, borderColor)
                .on('pointerdown', () => this.onSkinClick(type, skin, index, unlocked, canAfford));

            // Imagen del barco centrada en la tarjeta
            const img = this.add.image(cx, cy - 15, texKey).setScale(1.2);

            if (!unlocked) {
                img.setAlpha(0.4);
                this.add.text(cx, cy - 15, '🔒', { fontSize: '16px' }).setOrigin(0.5).setDepth(10);
            }

            // Nombre
            this.add.text(cx, cy + 35, skin.name, {
                fontSize: '10px', fontFamily: 'Arial', color: '#fff', fontStyle: 'bold'
            }).setOrigin(0.5);

            // Estado
            if (isSelected && unlocked) {
                this.add.text(cx, cy + 50, '✓ Equipado', { fontSize: '9px', fontFamily: 'Arial', color: '#00ff88' }).setOrigin(0.5);
            } else if (!unlocked) {
                this.add.text(cx, cy + 50, '🪙 ' + skin.cost.toLocaleString(), {
                    fontSize: '9px', fontFamily: 'Arial', color: canAfford ? '#ffd700' : '#ff6666', fontStyle: 'bold'
                }).setOrigin(0.5);
            }
        });
    }

    renderMapGrid() {
        const cols = 3;
        const cardW = 230, cardH = 130;
        const gapX = 12, gapY = 12;
        const totalW = cols * cardW + (cols - 1) * gapX;
        const startX = (800 - totalW) / 2 + cardW / 2;
        const startY = 130;
        const spacingX = cardW + gapX;
        const spacingY = cardH + gapY;
        this.contentHeight = startY + Math.ceil(MAP_SKINS.length / cols) * spacingY + 80;
        this.cameras.main.setBounds(0, 0, 800, Math.max(600, this.contentHeight));

        MAP_SKINS.forEach((skin, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const cx = startX + col * spacingX;
            const cy = startY + row * spacingY;

            const isSelected = index === selectedMapSkinIndex;
            const unlocked = isMapSkinUnlocked(skin.id);
            const canAfford = getCoins() >= skin.cost;

            const cardColor = isSelected ? 0x2a5a3a : (!unlocked ? 0x1a1a2a : 0x1a2a3a);
            const borderColor = isSelected ? 0x00ff88 : (!unlocked ? 0x553300 : 0x445566);
            const bw = isSelected ? 3 : (!unlocked ? 2 : 1);

            this.add.rectangle(cx, cy, cardW - 8, cardH - 8, cardColor)
                .setInteractive({ useHandCursor: true })
                .setStrokeStyle(bw, borderColor)
                .on('pointerdown', () => this.onMapClick(skin, index, unlocked, canAfford));

            // Preview de agua centrada
            this.add.rectangle(cx, cy - 12, 150, 50, skin.water).setStrokeStyle(1, skin.accent, 0.4);
            this.add.rectangle(cx - 25, cy - 12, 55, 2, skin.wave, 0.6);
            this.add.rectangle(cx + 20, cy - 2, 45, 2, skin.wave, 0.4);
            this.add.rectangle(cx - 10, cy - 22, 40, 2, skin.accent, 0.3);

            if (!unlocked) {
                this.add.text(cx, cy - 12, '🔒', { fontSize: '16px' }).setOrigin(0.5).setDepth(10);
            }

            this.add.text(cx, cy + 35, skin.name, {
                fontSize: '10px', fontFamily: 'Arial', color: '#fff', fontStyle: 'bold'
            }).setOrigin(0.5);

            if (isSelected && unlocked) {
                this.add.text(cx, cy + 50, '✓ Equipado', { fontSize: '9px', fontFamily: 'Arial', color: '#00ff88' }).setOrigin(0.5);
            } else if (!unlocked) {
                this.add.text(cx, cy + 50, '🪙 ' + skin.cost.toLocaleString(), {
                    fontSize: '9px', fontFamily: 'Arial', color: canAfford ? '#ffd700' : '#ff6666', fontStyle: 'bold'
                }).setOrigin(0.5);
            }
        });
    }

    onSkinClick(type, skin, index, unlocked, canAfford) {
        if (unlocked) {
            if (type === 'ship') { selectedSkinIndex = index; if (this.textures.exists('playerShip')) this.textures.remove('playerShip'); }
            else { selectedEnemySkinIndex = index; if (this.textures.exists('enemyShip')) this.textures.remove('enemyShip'); }
            this.scene.restart({ tab: this.activeTab });
        } else if (canAfford) {
            setCoins(getCoins() - skin.cost);
            if (type === 'ship') { unlockSkin(skin.id); selectedSkinIndex = index; if (this.textures.exists('playerShip')) this.textures.remove('playerShip'); }
            else { unlockEnemySkin(skin.id); selectedEnemySkinIndex = index; if (this.textures.exists('enemyShip')) this.textures.remove('enemyShip'); }
            audioManager.playCoin();
            this.scene.restart({ tab: this.activeTab });
        }
    }

    onMapClick(skin, index, unlocked, canAfford) {
        if (unlocked) {
            selectedMapSkinIndex = index;
            if (this.textures.exists('water')) this.textures.remove('water');
            this.scene.restart({ tab: 'map' });
        } else if (canAfford) {
            setCoins(getCoins() - skin.cost);
            unlockMapSkin(skin.id);
            selectedMapSkinIndex = index;
            if (this.textures.exists('water')) this.textures.remove('water');
            audioManager.playCoin();
            this.scene.restart({ tab: 'map' });
        }
    }
}
