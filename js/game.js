// ===== BATALLA NAVAL =====
// Juego de barcos con disparos laterales (cañones)

// ===== SISTEMA DE MONEDAS (persistente) =====
function getCoins() {
    return parseInt(localStorage.getItem('navalCoins') || '0');
}
function setCoins(amount) {
    localStorage.setItem('navalCoins', amount.toString());
}
function getUnlockedSkins() {
    const data = localStorage.getItem('navalUnlocked');
    return data ? JSON.parse(data) : [];
}
function unlockSkin(skinId) {
    const unlocked = getUnlockedSkins();
    if (!unlocked.includes(skinId)) {
        unlocked.push(skinId);
        localStorage.setItem('navalUnlocked', JSON.stringify(unlocked));
    }
}
function isSkinUnlocked(skinId) {
    const skin = SHIP_SKINS.find(s => s.id === skinId);
    if (!skin) return false;
    if (skin.cost === 0) return true; // skins gratis siempre desbloqueadas
    return getUnlockedSkins().includes(skinId);
}

// ===== SKINS DE BARCOS =====
const SHIP_SKINS = [
    // --- GRATIS ---
    {
        id: 'clasico',
        name: 'Clásico',
        cost: 0,
        hull: 0x8B4513,
        deck: 0xDEB887,
        sail: 0xFFFFFF,
        flag: 0x0066ff,
        cannons: 0x333333
    },
    {
        id: 'pirata',
        name: 'Pirata Negro',
        cost: 0,
        hull: 0x1a1a1a,
        deck: 0x3a3a3a,
        sail: 0x111111,
        flag: 0xffffff,
        cannons: 0x555555
    },
    {
        id: 'real',
        name: 'Armada Real',
        cost: 0,
        hull: 0x1a237e,
        deck: 0x3949ab,
        sail: 0xffffff,
        flag: 0xffd700,
        cannons: 0xffd700
    },
    {
        id: 'vikingo',
        name: 'Vikingo',
        cost: 0,
        hull: 0x5d4037,
        deck: 0x8d6e63,
        sail: 0xcc0000,
        flag: 0xffcc00,
        cannons: 0x222222
    },
    {
        id: 'fantasma',
        name: 'Barco Fantasma',
        cost: 0,
        hull: 0x4a6670,
        deck: 0x78909c,
        sail: 0xb0bec5,
        flag: 0x00e676,
        cannons: 0x37474f
    },
    {
        id: 'dorado',
        name: 'El Dorado',
        cost: 0,
        hull: 0xb8860b,
        deck: 0xdaa520,
        sail: 0xfffacd,
        flag: 0xff4500,
        cannons: 0x8b6914
    },
    // --- DE PAGO (monedas) --- con detalles únicos
    {
        id: 'infernal',
        name: 'Infernal',
        cost: 100000,
        hull: 0x2a0000,
        deck: 0x5a1010,
        sail: 0xff4500,
        flag: 0xffff00,
        cannons: 0xff3300,
        premium: true,
        drawDetails: function(g) {
            // Llamas en la cubierta
            g.fillStyle(0xff6600);
            g.fillTriangle(18, 45, 22, 35, 26, 45);
            g.fillTriangle(26, 48, 30, 38, 34, 48);
            g.fillStyle(0xffcc00);
            g.fillTriangle(20, 45, 23, 38, 25, 45);
            g.fillTriangle(28, 48, 31, 41, 33, 48);
            // Borde de lava
            g.lineStyle(2, 0xff3300, 1);
            g.strokeRect(10, 18, 30, 34);
            // Calavera en la vela
            g.fillStyle(0x000000);
            g.fillCircle(25, 18, 4);
            g.fillStyle(0xff0000);
            g.fillCircle(23, 17, 1);
            g.fillCircle(27, 17, 1);
        }
    },
    {
        id: 'esmeralda',
        name: 'Esmeralda',
        cost: 100000,
        hull: 0x003d30,
        deck: 0x00695c,
        sail: 0x00e676,
        flag: 0x69f0ae,
        cannons: 0x004d40,
        premium: true,
        drawDetails: function(g) {
            // Gemas incrustadas en el casco
            g.fillStyle(0x00ff88);
            g.fillCircle(15, 25, 3);
            g.fillCircle(35, 25, 3);
            g.fillCircle(25, 45, 3);
            g.fillStyle(0xaaffcc);
            g.fillCircle(15, 25, 1.5);
            g.fillCircle(35, 25, 1.5);
            g.fillCircle(25, 45, 1.5);
            // Enredaderas/algas
            g.lineStyle(1, 0x00aa44, 0.8);
            g.lineBetween(12, 35, 12, 48);
            g.lineBetween(14, 38, 11, 42);
            g.lineBetween(38, 35, 38, 48);
            g.lineBetween(36, 38, 39, 42);
            // Brillo en la vela
            g.fillStyle(0xb9f6ca);
            g.fillTriangle(25, 12, 22, 20, 28, 20);
        }
    },
    {
        id: 'celestial',
        name: 'Celestial',
        cost: 100000,
        hull: 0x0d1b4a,
        deck: 0x1a3070,
        sail: 0x82b1ff,
        flag: 0xe8eaf6,
        cannons: 0x7c4dff,
        premium: true,
        drawDetails: function(g) {
            // Estrellas en el casco
            g.fillStyle(0xffffff);
            g.fillCircle(15, 28, 1.5);
            g.fillCircle(35, 32, 1.5);
            g.fillCircle(20, 42, 1);
            g.fillCircle(30, 38, 1);
            g.fillCircle(14, 38, 1);
            g.fillCircle(37, 44, 1);
            // Aura brillante alrededor del barco
            g.lineStyle(1, 0x82b1ff, 0.6);
            g.strokeCircle(25, 27, 22);
            // Símbolo lunar en la vela
            g.lineStyle(2, 0xffffff, 0.9);
            g.arc(25, 18, 5, 0.5, 2.5, false);
            g.strokePath();
            // Detalles dorados en proa
            g.fillStyle(0xffd700);
            g.fillTriangle(25, 0, 22, 5, 28, 5);
        }
    },
    {
        id: 'dragon',
        name: 'Dragón Imperial',
        cost: 100000,
        hull: 0x1a0a00,
        deck: 0x3d2000,
        sail: 0x000000,
        flag: 0xffd600,
        cannons: 0xbf360c,
        premium: true,
        drawDetails: function(g) {
            // Cabeza de dragón en la proa
            g.fillStyle(0x4e342e);
            g.fillTriangle(25, -3, 19, 8, 31, 8);
            g.fillStyle(0xff6f00);
            g.fillCircle(23, 3, 1.5);
            g.fillCircle(27, 3, 1.5);
            // Escamas doradas en el casco
            g.fillStyle(0xffa000);
            g.fillRect(13, 22, 4, 3);
            g.fillRect(13, 28, 4, 3);
            g.fillRect(13, 34, 4, 3);
            g.fillRect(33, 22, 4, 3);
            g.fillRect(33, 28, 4, 3);
            g.fillRect(33, 34, 4, 3);
            // Dragón en la vela (silueta)
            g.fillStyle(0xffd600);
            g.fillTriangle(25, 10, 20, 22, 30, 22);
            g.fillTriangle(22, 18, 18, 26, 25, 22);
            g.fillTriangle(28, 18, 25, 22, 32, 26);
            // Cola en la popa
            g.lineStyle(2, 0x4e342e, 1);
            g.lineBetween(22, 50, 20, 55);
            g.lineBetween(28, 50, 30, 55);
            g.lineBetween(20, 55, 25, 53);
            g.lineBetween(30, 55, 25, 53);
        }
    },
    {
        id: 'cosmico',
        name: 'Cósmico',
        cost: 100000,
        hull: 0x0a0030,
        deck: 0x1a0050,
        sail: 0xea80fc,
        flag: 0x00e5ff,
        cannons: 0xd500f9,
        premium: true,
        drawDetails: function(g) {
            // Nebulosa/energía en la cubierta
            g.fillStyle(0x7c4dff);
            g.fillCircle(20, 25, 4);
            g.fillCircle(30, 35, 4);
            g.fillStyle(0xea80fc);
            g.fillCircle(20, 25, 2);
            g.fillCircle(30, 35, 2);
            // Estelas de energía
            g.lineStyle(1, 0x00e5ff, 0.7);
            g.lineBetween(15, 20, 20, 25);
            g.lineBetween(20, 25, 25, 22);
            g.lineBetween(25, 30, 30, 35);
            g.lineBetween(30, 35, 35, 32);
            // Anillo orbital
            g.lineStyle(1, 0x00e5ff, 0.5);
            g.strokeCircle(25, 28, 16);
            // Cristal en proa
            g.fillStyle(0x00ffff);
            g.fillTriangle(25, 0, 22, 7, 28, 7);
            g.fillStyle(0xffffff);
            g.fillTriangle(25, 2, 23, 6, 27, 6);
            // Partículas
            g.fillStyle(0xffffff);
            g.fillCircle(12, 22, 1);
            g.fillCircle(38, 30, 1);
            g.fillCircle(16, 40, 0.8);
            g.fillCircle(34, 42, 0.8);
            g.fillCircle(25, 50, 1);
        }
    },
    // --- SKINS DE BANDERAS (1000 monedas) ---
    {
        id: 'flag_mexico', name: '🇲🇽 México', cost: 100000,
        hull: 0x004d00, deck: 0xf5f5dc, sail: 0xffffff, flag: 0x006847, cannons: 0x8B4513,
        premium: true, drawDetails: function(g) {
            // Bandera tricolor en la vela
            g.fillStyle(0x006847); g.fillRect(16, 12, 6, 18);
            g.fillStyle(0xffffff); g.fillRect(22, 12, 6, 18);
            g.fillStyle(0xce1126); g.fillRect(28, 12, 6, 18);
            g.fillStyle(0x8B4513); g.fillCircle(25, 21, 2); // águila simbólica
        }
    },
    {
        id: 'flag_usa', name: '🇺🇸 USA', cost: 100000,
        hull: 0x002868, deck: 0xbfbfbf, sail: 0xffffff, flag: 0xbf0a30, cannons: 0x333333,
        premium: true, drawDetails: function(g) {
            // Franjas rojas y blancas
            g.fillStyle(0xbf0a30); g.fillRect(16, 12, 18, 2);
            g.fillStyle(0xffffff); g.fillRect(16, 14, 18, 2);
            g.fillStyle(0xbf0a30); g.fillRect(16, 16, 18, 2);
            g.fillStyle(0xffffff); g.fillRect(16, 18, 18, 2);
            g.fillStyle(0xbf0a30); g.fillRect(16, 20, 18, 2);
            // Cuadro azul
            g.fillStyle(0x002868); g.fillRect(16, 12, 8, 6);
            g.fillStyle(0xffffff); g.fillCircle(19, 14, 0.8); g.fillCircle(22, 14, 0.8);
        }
    },
    {
        id: 'flag_brasil', name: '🇧🇷 Brasil', cost: 100000,
        hull: 0x009739, deck: 0xfedd00, sail: 0x009739, flag: 0xfedd00, cannons: 0x333333,
        premium: true, drawDetails: function(g) {
            // Rombo amarillo
            g.fillStyle(0xfedd00);
            g.beginPath(); g.moveTo(25, 12); g.lineTo(34, 21); g.lineTo(25, 30); g.lineTo(16, 21); g.closePath(); g.fillPath();
            // Círculo azul
            g.fillStyle(0x002776); g.fillCircle(25, 21, 5);
            g.lineStyle(0.5, 0xffffff, 0.7); g.lineBetween(20, 21, 30, 21);
        }
    },
    {
        id: 'flag_espana', name: '🇪🇸 España', cost: 100000,
        hull: 0xaa151b, deck: 0xf1bf00, sail: 0xf1bf00, flag: 0xaa151b, cannons: 0x444444,
        premium: true, drawDetails: function(g) {
            // Franjas roja-amarilla-roja
            g.fillStyle(0xaa151b); g.fillRect(16, 12, 18, 5);
            g.fillStyle(0xf1bf00); g.fillRect(16, 17, 18, 8);
            g.fillStyle(0xaa151b); g.fillRect(16, 25, 18, 5);
            // Escudo simbólico
            g.fillStyle(0xaa151b); g.fillRect(22, 19, 6, 4);
            g.fillStyle(0xf1bf00); g.fillCircle(25, 19, 2);
        }
    },
    {
        id: 'flag_japon', name: '🇯🇵 Japón', cost: 100000,
        hull: 0x4a3020, deck: 0xffffff, sail: 0xffffff, flag: 0xbc002d, cannons: 0x222222,
        premium: true, drawDetails: function(g) {
            // Sol rojo sobre fondo blanco de la vela
            g.fillStyle(0xbc002d); g.fillCircle(25, 20, 6);
        }
    },
    {
        id: 'flag_uk', name: '🇬🇧 Reino Unido', cost: 100000,
        hull: 0x012169, deck: 0xcfcfcf, sail: 0x012169, flag: 0xc8102e, cannons: 0x333333,
        premium: true, drawDetails: function(g) {
            // Union Jack simplificada
            g.fillStyle(0x012169); g.fillRect(16, 12, 18, 18);
            // Cruz blanca
            g.fillStyle(0xffffff); g.fillRect(23, 12, 4, 18); g.fillRect(16, 19, 18, 4);
            // Cruz roja
            g.fillStyle(0xc8102e); g.fillRect(24, 12, 2, 18); g.fillRect(16, 20, 18, 2);
            // Diagonales
            g.lineStyle(1.5, 0xffffff, 0.8);
            g.lineBetween(16, 12, 34, 30); g.lineBetween(34, 12, 16, 30);
        }
    },
    {
        id: 'flag_argentina', name: '🇦🇷 Argentina', cost: 100000,
        hull: 0x6cace4, deck: 0xffffff, sail: 0x74acdf, flag: 0xf6b40e, cannons: 0x333333,
        premium: true, drawDetails: function(g) {
            // Franjas celeste-blanco-celeste
            g.fillStyle(0x74acdf); g.fillRect(16, 12, 18, 6);
            g.fillStyle(0xffffff); g.fillRect(16, 18, 18, 6);
            g.fillStyle(0x74acdf); g.fillRect(16, 24, 18, 6);
            // Sol de mayo
            g.fillStyle(0xf6b40e); g.fillCircle(25, 21, 3);
        }
    },
    {
        id: 'flag_colombia', name: '🇨🇴 Colombia', cost: 100000,
        hull: 0x003893, deck: 0xfcd116, sail: 0xfcd116, flag: 0xce1126, cannons: 0x333333,
        premium: true, drawDetails: function(g) {
            // Amarillo-azul-rojo
            g.fillStyle(0xfcd116); g.fillRect(16, 12, 18, 9);
            g.fillStyle(0x003893); g.fillRect(16, 21, 18, 5);
            g.fillStyle(0xce1126); g.fillRect(16, 26, 18, 4);
        }
    }
];

let selectedSkinIndex = 0;

// ===== SKINS DE ENEMIGOS =====
const ENEMY_SKINS = [
    { id: 'enemy_default', name: 'Pirata Clásico', cost: 0, hull: 0x3a0a0a, deck: 0x2a1508, sail: 0x111111, cannons: 0x333333 },
    { id: 'enemy_ghost', name: 'Fantasma', cost: 100000, hull: 0x2a3a4a, deck: 0x4a5a6a, sail: 0x88aacc, cannons: 0x5a6a7a },
    { id: 'enemy_gold', name: 'Dorado', cost: 100000, hull: 0x8b6914, deck: 0xdaa520, sail: 0xffd700, cannons: 0x996515 },
    { id: 'enemy_ice', name: 'Hielo', cost: 100000, hull: 0x1a3a5a, deck: 0x4a7a9a, sail: 0xaaddff, cannons: 0x2a5a7a },
    { id: 'enemy_lava', name: 'Lava', cost: 100000, hull: 0x3a0a00, deck: 0x6a1a00, sail: 0xff4400, cannons: 0x8a2a00 },
    { id: 'enemy_neon', name: 'Neón', cost: 100000, hull: 0x0a0a2a, deck: 0x1a1a3a, sail: 0x00ff88, cannons: 0xff00ff },
];
let selectedEnemySkinIndex = 0;

function getUnlockedEnemySkins() {
    const data = localStorage.getItem('navalUnlockedEnemy');
    return data ? JSON.parse(data) : [];
}
function unlockEnemySkin(id) {
    const arr = getUnlockedEnemySkins();
    if (!arr.includes(id)) { arr.push(id); localStorage.setItem('navalUnlockedEnemy', JSON.stringify(arr)); }
}
function isEnemySkinUnlocked(id) {
    const skin = ENEMY_SKINS.find(s => s.id === id);
    if (!skin) return false;
    if (skin.cost === 0) return true;
    return getUnlockedEnemySkins().includes(id);
}

// ===== SKINS DE MAPA =====
const MAP_SKINS = [
    { id: 'map_ocean', name: 'Océano', cost: 0, water: 0x0e5068, wave: 0x2299aa, accent: 0x1a7a9a },
    { id: 'map_tropical', name: 'Tropical', cost: 100000, water: 0x006060, wave: 0x00aaaa, accent: 0x00ccaa },
    { id: 'map_arctic', name: 'Ártico', cost: 100000, water: 0x1a3a5a, wave: 0x88bbdd, accent: 0xaaddff },
    { id: 'map_volcano', name: 'Volcánico', cost: 100000, water: 0x1a0a00, wave: 0x883300, accent: 0xff4400 },
    { id: 'map_night', name: 'Noche', cost: 100000, water: 0x050510, wave: 0x222255, accent: 0x4444aa },
    { id: 'map_swamp', name: 'Pantano', cost: 100000, water: 0x1a2a0a, wave: 0x4a6a2a, accent: 0x6a8a3a },
];
let selectedMapSkinIndex = 0;

function getUnlockedMapSkins() {
    const data = localStorage.getItem('navalUnlockedMap');
    return data ? JSON.parse(data) : [];
}
function unlockMapSkin(id) {
    const arr = getUnlockedMapSkins();
    if (!arr.includes(id)) { arr.push(id); localStorage.setItem('navalUnlockedMap', JSON.stringify(arr)); }
}
function isMapSkinUnlocked(id) {
    const skin = MAP_SKINS.find(s => s.id === id);
    if (!skin) return false;
    if (skin.cost === 0) return true;
    return getUnlockedMapSkins().includes(id);
}

// ===== ESCENA: MENU PRINCIPAL =====
class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x1a6b8a);

        this.add.text(400, 100, '⚓ BATALLA NAVAL ⚓', {
            fontSize: '42px',
            fontFamily: 'Arial',
            color: '#ffffff',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(400, 160, 'Destruye los barcos enemigos', {
            fontSize: '18px',
            fontFamily: 'Arial',
            color: '#ccddee'
        }).setOrigin(0.5);

        // Monedero
        this.add.text(400, 205, '🪙 ' + getCoins() + ' monedas', {
            fontSize: '18px', fontFamily: 'Arial', color: '#ffd700',
            stroke: '#000000', strokeThickness: 2, fontStyle: 'bold'
        }).setOrigin(0.5);

        // Botón JUGAR
        const playBtn = this.add.rectangle(400, 290, 200, 60, 0x2d8b4e, 1)
            .setInteractive({ useHandCursor: true });
        this.add.text(400, 290, '▶ JUGAR', {
            fontSize: '28px',
            fontFamily: 'Arial',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        playBtn.on('pointerover', () => playBtn.setFillStyle(0x3da85e));
        playBtn.on('pointerout', () => playBtn.setFillStyle(0x2d8b4e));
        playBtn.on('pointerdown', () => {
            if (typeof canPlay === 'function' && !canPlay()) {
                if (typeof checkConnection === 'function') checkConnection();
                return;
            }
            this.scene.start('GameScene');
        });

        // Botón SKINS
        const skinBtn = this.add.rectangle(250, 370, 160, 45, 0x6a3dba, 1)
            .setInteractive({ useHandCursor: true });
        this.add.text(250, 370, '🎨 SKINS', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        skinBtn.on('pointerover', () => skinBtn.setFillStyle(0x7e4fd6));
        skinBtn.on('pointerout', () => skinBtn.setFillStyle(0x6a3dba));
        skinBtn.on('pointerdown', () => this.scene.start('SkinSceneTab'));

        // Botón ONLINE
        const multiBtn = this.add.rectangle(550, 370, 160, 45, 0xc62828, 1)
            .setInteractive({ useHandCursor: true });
        this.add.text(550, 370, '🌐 ONLINE', {
            fontSize: '20px',
            fontFamily: 'Arial',
            color: '#ffffff',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        multiBtn.on('pointerover', () => multiBtn.setFillStyle(0xe53935));
        multiBtn.on('pointerout', () => multiBtn.setFillStyle(0xc62828));
        multiBtn.on('pointerdown', () => this.scene.start('LobbyScene'));

        // Botón TIENDA
        const storeBtn = this.add.rectangle(400, 435, 200, 40, 0xd4a017, 1)
            .setInteractive({ useHandCursor: true });
        this.add.text(400, 435, '🛒 TIENDA', {
            fontSize: '18px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        storeBtn.on('pointerover', () => storeBtn.setFillStyle(0xe6b422));
        storeBtn.on('pointerout', () => storeBtn.setFillStyle(0xd4a017));
        storeBtn.on('pointerdown', () => this.scene.start('StoreScene'));

        // Skin actual
        this.add.text(400, 475, 'Skin: ' + SHIP_SKINS[selectedSkinIndex].name, {
            fontSize: '12px', fontFamily: 'Arial', color: '#bbaaee'
        }).setOrigin(0.5);

        this.add.text(400, 505, 'PC: WASD/Flechas | ESPACIO disparar', {
            fontSize: '12px', fontFamily: 'Arial', color: '#99bbcc'
        }).setOrigin(0.5);
        this.add.text(400, 525, 'CELULAR: Joystick + Botón disparar', {
            fontSize: '12px', fontFamily: 'Arial', color: '#99bbcc'
        }).setOrigin(0.5);
        this.add.text(400, 555, 'Ganas 1,000 🪙 por oleada | 👥 Invita amigos | 🛒 Compra monedas', {
            fontSize: '11px', fontFamily: 'Arial', color: '#ffdd77'
        }).setOrigin(0.5);
    }
}

// ===== ESCENA: TIENDA =====
class StoreScene extends Phaser.Scene {
    constructor() {
        super({ key: 'StoreScene' });
    }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x0a1520);

        this.add.text(400, 35, '🛒 Tienda de Monedas', {
            fontSize: '28px', fontFamily: 'Arial', color: '#ffd700',
            fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5);

        this.add.text(400, 65, '🪙 ' + getCoins() + ' monedas actuales', {
            fontSize: '16px', fontFamily: 'Arial', color: '#ffdd77'
        }).setOrigin(0.5);

        // Paquetes de monedas (precios en MXN)
        const packages = [
            { coins: 10000, price: '$35 MXN', color: 0x4a7a3a, id: 'coins_10k' },
            { coins: 50000, price: '$139 MXN', color: 0x3a6a8a, id: 'coins_50k' },
            { coins: 120000, price: '$259 MXN', color: 0x6a4a8a, id: 'coins_120k' },
            { coins: 300000, price: '$519 MXN', color: 0x8a5a2a, id: 'coins_300k' },
            { coins: 750000, price: '$869 MXN', color: 0x8a3a3a, id: 'coins_750k' },
        ];

        const startY = 110;
        packages.forEach((pkg, i) => {
            const y = startY + i * 62;

            const card = this.add.rectangle(400, y, 520, 52, pkg.color, 1)
                .setInteractive({ useHandCursor: true })
                .setStrokeStyle(1, 0xffffff, 0.2);

            const coinSize = Math.min(20 + i * 2, 28);
            this.add.text(170, y, '🪙', { fontSize: coinSize + 'px' }).setOrigin(0.5);

            this.add.text(260, y - 7, pkg.coins.toLocaleString() + ' monedas', {
                fontSize: '16px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0, 0.5);

            if (pkg.coins >= 120000) {
                const bonus = pkg.coins >= 750000 ? '¡MEGA OFERTA!' : pkg.coins >= 300000 ? '¡Mejor valor!' : '+20% bonus';
                this.add.text(260, y + 9, bonus, {
                    fontSize: '10px', fontFamily: 'Arial', color: '#ffdd44'
                }).setOrigin(0, 0.5);
            }

            const priceBtn = this.add.rectangle(575, y, 110, 34, 0x2d8b4e, 1)
                .setInteractive({ useHandCursor: true });
            this.add.text(575, y, pkg.price, {
                fontSize: '13px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);

            priceBtn.on('pointerdown', () => this.purchaseCoins(pkg.id, pkg.coins, pkg.price));
            card.on('pointerover', () => card.setStrokeStyle(2, 0xffd700, 0.5));
            card.on('pointerout', () => card.setStrokeStyle(1, 0xffffff, 0.2));
        });

        // === VERSIÓN SIN ANUNCIOS ===
        const noAdsY = startY + packages.length * 62 + 20;
        const noAdsBg = this.add.rectangle(400, noAdsY, 520, 55, 0x1a5276, 1)
            .setInteractive({ useHandCursor: true })
            .setStrokeStyle(2, 0x00bcd4);
        this.add.text(200, noAdsY, '🚫🎬', { fontSize: '22px' }).setOrigin(0.5);
        this.add.text(310, noAdsY - 8, 'Quitar anuncios para siempre', {
            fontSize: '14px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0, 0.5);
        this.add.text(310, noAdsY + 9, 'Sin interrupciones, juega limpio', {
            fontSize: '10px', fontFamily: 'Arial', color: '#88ddee'
        }).setOrigin(0, 0.5);
        const noAdsBtn = this.add.rectangle(575, noAdsY, 110, 34, 0x00838f, 1)
            .setInteractive({ useHandCursor: true });
        this.add.text(575, noAdsY, '$30 MXN', {
            fontSize: '13px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        noAdsBtn.on('pointerdown', () => this.purchaseNoAds());
        noAdsBg.on('pointerover', () => noAdsBg.setStrokeStyle(2, 0x4dd0e1));
        noAdsBg.on('pointerout', () => noAdsBg.setStrokeStyle(2, 0x00bcd4));

        // Nota
        this.add.text(400, noAdsY + 45, 'Pagos seguros con Google Play', {
            fontSize: '10px', fontFamily: 'Arial', color: '#667788'
        }).setOrigin(0.5);

        // Ver anuncio por monedas gratis
        const adBtnY = noAdsY + 80;
        const adBtn = this.add.rectangle(400, adBtnY, 300, 40, 0x555555)
            .setInteractive({ useHandCursor: true });
        this.add.text(400, adBtnY, '🎬 Ver anuncio = +500 🪙 GRATIS', {
            fontSize: '13px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        adBtn.on('pointerdown', () => this.watchAdForCoins());

        // Botón volver
        const backBtn = this.add.rectangle(70, 30, 100, 30, 0x445566)
            .setInteractive({ useHandCursor: true });
        this.add.text(70, 30, '← Menú', { fontSize: '14px', fontFamily: 'Arial', color: '#ffffff' }).setOrigin(0.5);
        backBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    }

    purchaseCoins(productId, coins, price) {
        if (typeof window.CapacitorPurchases !== 'undefined') {
            window.CapacitorPurchases.purchase({ productId: productId })
                .then(() => {
                    setCoins(getCoins() + coins);
                    this.scene.restart();
                })
                .catch(err => console.log('Compra cancelada', err));
        } else {
            const confirm = window.confirm(
                '🛒 MODO PRUEBA\n\n' +
                'Comprar ' + coins.toLocaleString() + ' monedas por ' + price + '?\n\n' +
                '(En la APK real esto abrirá Google Play para pagar)'
            );
            if (confirm) {
                setCoins(getCoins() + coins);
                audioManager.playCoin();
                this.scene.restart();
            }
        }
    }

    purchaseNoAds() {
        if (typeof window.CapacitorPurchases !== 'undefined') {
            window.CapacitorPurchases.purchase({ productId: 'remove_ads' })
                .then(() => {
                    localStorage.setItem('navalNoAds', 'true');
                    this.scene.restart();
                })
                .catch(err => console.log('Compra cancelada', err));
        } else {
            const confirm = window.confirm(
                '🛒 MODO PRUEBA\n\n' +
                'Quitar anuncios para siempre por $30 MXN?\n\n' +
                '(En la APK real esto abrirá Google Play para pagar)'
            );
            if (confirm) {
                localStorage.setItem('navalNoAds', 'true');
                this.scene.restart();
            }
        }
    }

    watchAdForCoins() {
        // En APK real: mostrar rewarded ad de AdMob
        if (typeof window.AdMob !== 'undefined') {
            window.AdMob.showRewardedAd().then(() => {
                setCoins(getCoins() + 500);
                this.scene.restart();
            });
        } else {
            // Modo prueba: simular ver anuncio
            const overlay = document.getElementById('ad-overlay');
            if (overlay) {
                overlay.classList.add('visible');
                const skipBtn = document.getElementById('ad-skip');
                const timer = document.getElementById('ad-timer');
                skipBtn.classList.remove('active');
                let remaining = 5;
                timer.textContent = 'Anuncio termina en ' + remaining + 's';
                const interval = setInterval(() => {
                    remaining--;
                    if (remaining <= 0) {
                        clearInterval(interval);
                        skipBtn.classList.add('active');
                        skipBtn.textContent = '✓ Reclamar +500 🪙';
                        timer.textContent = '';
                        skipBtn.onclick = () => {
                            overlay.classList.remove('visible');
                            setCoins(getCoins() + 500);
                            audioManager.playCoin();
                            this.scene.restart();
                        };
                    } else {
                        timer.textContent = 'Anuncio termina en ' + remaining + 's';
                    }
                }, 1000);
            } else {
                setCoins(getCoins() + 500);
                audioManager.playCoin();
                this.scene.restart();
            }
        }
    }
}

// ===== ESCENA: SELECCIÓN DE SKIN =====
class SkinScene extends Phaser.Scene {
    constructor() {
        super({ key: 'SkinScene' });
    }

    create() {
        this.cameras.main.setBackgroundColor(0x0a1a2a);

        // Header fijo
        this.add.rectangle(400, 30, 800, 60, 0x0a1a2a).setScrollFactor(0).setDepth(400);
        this.add.text(400, 18, '🎨 Selecciona tu Barco', {
            fontSize: '22px', fontFamily: 'Arial', color: '#ffffff',
            fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5).setScrollFactor(0).setDepth(401);
        this.add.text(400, 45, '🪙 ' + getCoins().toLocaleString() + ' monedas', {
            fontSize: '14px', fontFamily: 'Arial', color: '#ffd700',
            stroke: '#000000', strokeThickness: 2
        }).setOrigin(0.5).setScrollFactor(0).setDepth(401);

        // Grid de skins con scroll
        const cols = 3;
        const startX = 140;
        const startY = 90;
        const spacingX = 200;
        const spacingY = 150;
        const totalRows = Math.ceil(SHIP_SKINS.length / cols);
        const contentHeight = startY + totalRows * spacingY + 80;

        // Configurar bounds de cámara para scroll
        this.cameras.main.setBounds(0, 0, 800, Math.max(600, contentHeight));

        SHIP_SKINS.forEach((skin, index) => {
            const col = index % cols;
            const row = Math.floor(index / cols);
            const cx = startX + col * spacingX;
            const cy = startY + row * spacingY;

            const texKey = 'skinPreview_' + skin.id;
            if (this.textures.exists(texKey)) this.textures.remove(texKey);

            const g = this.make.graphics({ x: 0, y: 0, add: false });
            g.fillStyle(skin.hull);
            g.beginPath(); g.moveTo(25,0); g.lineTo(40,20); g.lineTo(40,50); g.lineTo(10,50); g.lineTo(10,20); g.closePath(); g.fillPath();
            g.fillStyle(skin.deck); g.fillRect(14, 15, 22, 30);
            g.fillStyle(skin.cannons); g.fillRect(6,20,8,4); g.fillRect(6,32,8,4); g.fillRect(36,20,8,4); g.fillRect(36,32,8,4);
            g.fillStyle(skin.sail); g.fillTriangle(25, 8, 18, 28, 32, 28);
            g.fillStyle(skin.flag); g.fillRect(23, 2, 8, 6);
            if (skin.drawDetails) skin.drawDetails(g);
            g.generateTexture(texKey, 50, 55); g.destroy();

            const isSelected = index === selectedSkinIndex;
            const unlocked = isSkinUnlocked(skin.id);
            const canAfford = getCoins() >= skin.cost;

            let cardColor, borderColor, borderWidth;
            if (isSelected) { cardColor = 0x2a5a3a; borderColor = 0x00ff88; borderWidth = 3; }
            else if (!unlocked) { cardColor = 0x1a1a2a; borderColor = 0x553300; borderWidth = 2; }
            else { cardColor = 0x1a2a3a; borderColor = 0x445566; borderWidth = 1; }

            const card = this.add.rectangle(cx, cy + 15, 175, 130, cardColor, 1)
                .setInteractive({ useHandCursor: true })
                .setStrokeStyle(borderWidth, borderColor);

            const ship = this.add.image(cx, cy, texKey).setScale(1.4);

            if (!unlocked) {
                ship.setAlpha(0.4);
                this.add.text(cx, cy - 5, '🔒', { fontSize: '20px' }).setOrigin(0.5).setDepth(10);
            }

            this.add.text(cx, cy + 48, skin.name, {
                fontSize: '10px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
            }).setOrigin(0.5);

            if (isSelected && unlocked) {
                this.add.text(cx, cy + 62, '✓ Equipado', {
                    fontSize: '9px', fontFamily: 'Arial', color: '#00ff88'
                }).setOrigin(0.5);
            } else if (!unlocked) {
                const costColor = canAfford ? '#ffd700' : '#ff6666';
                this.add.text(cx, cy + 62, '🪙 ' + skin.cost.toLocaleString(), {
                    fontSize: '10px', fontFamily: 'Arial', color: costColor, fontStyle: 'bold'
                }).setOrigin(0.5);
            }

            card.on('pointerdown', () => {
                if (unlocked) {
                    selectedSkinIndex = index;
                    if (this.textures.exists('playerShip')) this.textures.remove('playerShip');
                    this.scene.restart();
                } else if (canAfford) {
                    setCoins(getCoins() - skin.cost);
                    unlockSkin(skin.id);
                    selectedSkinIndex = index;
                    if (this.textures.exists('playerShip')) this.textures.remove('playerShip');
                    this.scene.restart();
                }
            });

            card.on('pointerover', () => {
                if (!isSelected) card.setStrokeStyle(2, unlocked ? 0x88aaff : (canAfford ? 0xffd700 : 0x663333));
            });
            card.on('pointerout', () => {
                if (!isSelected) card.setStrokeStyle(borderWidth, borderColor);
            });
        });

        // Scroll con arrastre (touch y mouse)
        this.scrollY = 0;
        this.isDragging = false;
        this.lastPointerY = 0;

        this.input.on('pointerdown', (pointer) => {
            this.isDragging = true;
            this.lastPointerY = pointer.y;
        });

        this.input.on('pointermove', (pointer) => {
            if (!this.isDragging) return;
            const dy = this.lastPointerY - pointer.y;
            this.lastPointerY = pointer.y;
            this.scrollY = Phaser.Math.Clamp(
                this.scrollY + dy, 0, Math.max(0, contentHeight - 600)
            );
            this.cameras.main.scrollY = this.scrollY;
        });

        this.input.on('pointerup', () => { this.isDragging = false; });

        // Scroll con rueda del mouse
        this.input.on('wheel', (pointer, gameObjects, deltaX, deltaY) => {
            this.scrollY = Phaser.Math.Clamp(
                this.scrollY + deltaY * 0.5, 0, Math.max(0, contentHeight - 600)
            );
            this.cameras.main.scrollY = this.scrollY;
        });

        // Botón volver (fijo)
        const backBg = this.add.rectangle(400, 580, 160, 36, 0x445566)
            .setScrollFactor(0).setDepth(400).setInteractive({ useHandCursor: true });
        this.add.text(400, 580, '← VOLVER', {
            fontSize: '16px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(401);
        backBg.on('pointerdown', () => this.scene.start('MenuScene'));

        // Indicador de scroll
        if (contentHeight > 600) {
            this.add.text(400, 560, '↕ Desliza para ver más skins', {
                fontSize: '10px', fontFamily: 'Arial', color: '#667788'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(401);
        }
    }
}

// ===== ESCENA: LOBBY MULTIJUGADOR =====
class LobbyScene extends Phaser.Scene {
    constructor() {
        super({ key: 'LobbyScene' });
    }

    create() {
        this.add.rectangle(400, 300, 800, 600, 0x0a1520);

        this.add.text(400, 35, '🌐 Modo Online', {
            fontSize: '30px', fontFamily: 'Arial', color: '#ffffff',
            fontStyle: 'bold', stroke: '#000000', strokeThickness: 3
        }).setOrigin(0.5);

        this.add.text(400, 65, 'Todos contra todos — el último barco en pie gana', {
            fontSize: '12px', fontFamily: 'Arial', color: '#88ccff'
        }).setOrigin(0.5);

        this.statusText = this.add.text(400, 100, '', {
            fontSize: '14px', fontFamily: 'Arial', color: '#aaaaaa'
        }).setOrigin(0.5);

        this.roomCodeText = this.add.text(400, 190, '', {
            fontSize: '42px', fontFamily: 'monospace', color: '#00e5ff',
            fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
        }).setOrigin(0.5);

        this.linkText = this.add.text(400, 230, '', {
            fontSize: '11px', fontFamily: 'Arial', color: '#88ccff'
        }).setOrigin(0.5);

        this.playersText = this.add.text(400, 280, '', {
            fontSize: '15px', fontFamily: 'Arial', color: '#ffffff'
        }).setOrigin(0.5);

        this.infoText = this.add.text(400, 310, '', {
            fontSize: '13px', fontFamily: 'Arial', color: '#ffdd77'
        }).setOrigin(0.5);

        // === BUSCAR PARTIDA PÚBLICA ===
        const publicBtn = this.add.rectangle(400, 370, 350, 55, 0xc62828, 1)
            .setInteractive({ useHandCursor: true })
            .setStrokeStyle(2, 0xff5252);
        this.add.text(400, 370, '⚔️ BUSCAR PARTIDA PÚBLICA', {
            fontSize: '18px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        publicBtn.on('pointerover', () => publicBtn.setFillStyle(0xe53935));
        publicBtn.on('pointerout', () => publicBtn.setFillStyle(0xc62828));
        publicBtn.on('pointerdown', () => this.findPublicMatch());

        // === SALA PRIVADA ===
        this.add.text(400, 420, '— o crea/únete a sala privada —', {
            fontSize: '11px', fontFamily: 'Arial', color: '#667788'
        }).setOrigin(0.5);

        // Botón Crear Sala
        const createBtn = this.add.rectangle(260, 460, 160, 42, 0x2d8b4e)
            .setInteractive({ useHandCursor: true });
        this.add.text(260, 460, '➕ Crear Sala', {
            fontSize: '15px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        createBtn.on('pointerdown', () => this.createRoom());

        // Botón Unirse con código
        const joinBtn = this.add.rectangle(540, 460, 160, 42, 0x1565c0)
            .setInteractive({ useHandCursor: true });
        this.add.text(540, 460, '🔗 Código', {
            fontSize: '15px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);
        joinBtn.on('pointerdown', () => this.joinRoom());

        // Botón Copiar Link (oculto inicialmente)
        this.copyBtn = this.add.rectangle(400, 510, 200, 35, 0x455a64)
            .setInteractive({ useHandCursor: true }).setVisible(false);
        this.copyBtnText = this.add.text(400, 510, '📋 Copiar Link', {
            fontSize: '14px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5).setVisible(false);
        this.copyBtn.on('pointerdown', () => this.copyLink());

        // Botón Iniciar (oculto)
        this.startBtn = this.add.rectangle(400, 540, 200, 45, 0xff6f00)
            .setInteractive({ useHandCursor: true }).setVisible(false);
        this.startBtnText = this.add.text(400, 540, '⚔️ ¡INICIAR!', {
            fontSize: '18px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5).setVisible(false);
        this.startBtn.on('pointerdown', () => { if (this.socket) this.socket.emit('startGame'); });

        // Botón volver
        const backBtn = this.add.rectangle(70, 30, 100, 30, 0x445566)
            .setInteractive({ useHandCursor: true });
        this.add.text(70, 30, '← Menú', { fontSize: '14px', fontFamily: 'Arial', color: '#ffffff' }).setOrigin(0.5);
        backBtn.on('pointerdown', () => { if (this.socket) this.socket.disconnect(); this.scene.start('MenuScene'); });

        this.roomCode = null;
        this.socket = null;
        this.players = {};

        // Auto-join si hay código en URL
        const urlParams = new URLSearchParams(window.location.search);
        const joinCode = urlParams.get('room');
        if (joinCode) {
            this.statusText.setText('Uniéndose a sala ' + joinCode.toUpperCase() + '...');
            this.connectAndJoin(joinCode.toUpperCase());
        } else {
            this.statusText.setText('Crea una sala o únete con un código');
        }
    }

    connectSocket() {
        if (this.socket && this.socket.connected) return;
        this.socket = io();
        this.socket.on('connect', () => { this.statusText.setText('✓ Conectado'); });
        this.socket.on('roomJoined', (data) => { this.roomCode = data.code; this.players = data.players; this.updateLobbyUI(); });
        this.socket.on('playerJoined', (data) => { this.players = data.players; this.updateLobbyUI(); });
        this.socket.on('playerLeft', (data) => { this.players = data.players; this.updateLobbyUI(); });
        this.socket.on('gameStarted', (data) => {
            this.scene.start('MultiGameScene', { socket: this.socket, players: data.players, roomCode: this.roomCode, myId: this.socket.id });
        });
        this.socket.on('error', (data) => { this.statusText.setText('❌ ' + data.message); });
    }

    findPublicMatch() {
        this.connectSocket();
        this.statusText.setText('🔍 Buscando partida pública...');

        fetch('/api/find-public').then(r => r.json()).then(data => {
            const tryJoin = () => {
                if (this.socket && this.socket.connected) {
                    this.socket.emit('joinRoom', {
                        code: data.code,
                        name: 'Pirata ' + Math.floor(Math.random() * 999),
                        skin: selectedSkinIndex
                    });
                } else { setTimeout(tryJoin, 300); }
            };
            tryJoin();
        }).catch(() => {
            this.statusText.setText('❌ Servidor no disponible. Ejecuta: node server.js');
        });
    }

    createRoom() {
        this.connectSocket();
        this.statusText.setText('Creando sala...');
        fetch('/api/create-room').then(r => r.json()).then(data => {
            const tryJoin = () => {
                if (this.socket && this.socket.connected) {
                    this.socket.emit('joinRoom', { code: data.code, name: 'Host', skin: selectedSkinIndex });
                } else { setTimeout(tryJoin, 300); }
            };
            tryJoin();
        }).catch(() => { this.statusText.setText('❌ Servidor no disponible. Ejecuta: node server.js'); });
    }

    joinRoom() {
        const code = prompt('Ingresa el código de sala:');
        if (!code) return;
        this.connectAndJoin(code.toUpperCase());
    }

    connectAndJoin(code) {
        this.connectSocket();
        const tryJoin = () => {
            if (this.socket && this.socket.connected) {
                this.socket.emit('joinRoom', { code, name: 'Pirata ' + Math.floor(Math.random() * 99), skin: selectedSkinIndex });
            } else { setTimeout(tryJoin, 300); }
        };
        tryJoin();
    }

    updateLobbyUI() {
        this.roomCodeText.setText(this.roomCode);
        const link = window.location.origin + window.location.pathname + '?room=' + this.roomCode;
        this.linkText.setText(link);
        const count = Object.keys(this.players).length;
        const names = Object.values(this.players).map(p => p.name).join(', ');
        this.playersText.setText('Jugadores (' + count + '/6): ' + names);
        this.infoText.setText('Comparte el código o link con tus amigos');
        this.copyBtn.setVisible(true);
        this.copyBtnText.setVisible(true);
        if (count >= 2) { this.startBtn.setVisible(true); this.startBtnText.setVisible(true); }
    }

    copyLink() {
        const link = window.location.origin + window.location.pathname + '?room=' + this.roomCode;
        navigator.clipboard.writeText(link).then(() => {
            this.copyBtnText.setText('✓ ¡Copiado!');
            this.time.delayedCall(2000, () => { this.copyBtnText.setText('📋 Copiar Link'); });
        });
    }
}

// ===== ESCENA: JUEGO MULTIJUGADOR =====
class MultiGameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MultiGameScene' });
    }

    init(data) {
        this.socket = data.socket;
        this.serverPlayers = data.players;
        this.roomCode = data.roomCode;
        this.myId = data.myId;
    }

    create() {
        this.playerHealth = 100;
        this.canShoot = true;
        this.shootCooldown = 500;
        this.otherPlayers = {};
        this.playerBullets = [];
        this.remoteBullets = [];
        this.score = 0;

        this.physics.world.setBounds(0, 0, 2400, 2400);

        // Océano
        if (!this.textures.exists('water')) {
            const wg = this.make.graphics({ x: 0, y: 0, add: false });
            wg.fillStyle(0x1a6b8a); wg.fillRect(0, 0, 200, 200);
            wg.lineStyle(1, 0x2288aa, 0.3);
            for (let i = 0; i < 5; i++) wg.lineBetween(0, 40 * i + 20, 200, 40 * i + 20);
            wg.generateTexture('water', 200, 200); wg.destroy();
        }
        for (let x = 0; x < 2400; x += 200)
            for (let y = 0; y < 2400; y += 200)
                this.add.image(x + 100, y + 100, 'water').setAlpha(0.9);

        // Jugador local
        const skin = SHIP_SKINS[selectedSkinIndex];
        if (this.textures.exists('playerShip')) this.textures.remove('playerShip');
        const g = this.make.graphics({ x: 0, y: 0, add: false });
        g.fillStyle(skin.hull); g.beginPath(); g.moveTo(25,0); g.lineTo(40,20); g.lineTo(40,50); g.lineTo(10,50); g.lineTo(10,20); g.closePath(); g.fillPath();
        g.fillStyle(skin.deck); g.fillRect(14,15,22,30);
        g.fillStyle(skin.cannons); g.fillRect(6,20,8,4); g.fillRect(6,32,8,4); g.fillRect(36,20,8,4); g.fillRect(36,32,8,4);
        g.fillStyle(skin.sail); g.fillTriangle(25,8,18,28,32,28);
        g.fillStyle(skin.flag); g.fillRect(23,2,8,6);
        if (skin.drawDetails) skin.drawDetails(g);
        g.generateTexture('playerShip', 50, 55); g.destroy();

        const spawn = this.serverPlayers[this.myId];
        this.player = this.physics.add.sprite(spawn.x, spawn.y, 'playerShip');
        this.player.setCollideWorldBounds(true).setDamping(true).setDrag(0.95).setMaxVelocity(150);

        // Otros jugadores
        if (!this.textures.exists('remoteShip')) {
            const rg = this.make.graphics({ x: 0, y: 0, add: false });
            rg.fillStyle(0x8B0000); rg.beginPath(); rg.moveTo(25,0); rg.lineTo(40,20); rg.lineTo(40,50); rg.lineTo(10,50); rg.lineTo(10,20); rg.closePath(); rg.fillPath();
            rg.fillStyle(0x654321); rg.fillRect(14,15,22,30);
            rg.fillStyle(0x333333); rg.fillRect(6,20,8,4); rg.fillRect(6,32,8,4); rg.fillRect(36,20,8,4); rg.fillRect(36,32,8,4);
            rg.fillStyle(0xcc0000); rg.fillTriangle(25,8,18,28,32,28);
            rg.fillStyle(0xff0000); rg.fillRect(23,2,8,6);
            rg.generateTexture('remoteShip', 50, 55); rg.destroy();
        }
        for (const id in this.serverPlayers) {
            if (id !== this.myId) this.addRemotePlayer(id, this.serverPlayers[id]);
        }

        // Cámara
        this.cameras.main.setBounds(0, 0, 2400, 2400);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

        // Controles
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({ up: 'W', down: 'S', left: 'A', right: 'D', fire: 'SPACE' });

        // UI
        this.add.rectangle(400, 30, 204, 24, 0x333333).setScrollFactor(0).setDepth(200);
        this.healthBar = this.add.rectangle(400, 30, 200, 20, 0x00cc44).setScrollFactor(0).setDepth(201);
        this.killsText = this.add.text(20, 10, 'Eliminaciones: 0', { fontSize: '16px', fontFamily: 'Arial', color: '#fff', stroke: '#000', strokeThickness: 2 }).setScrollFactor(0).setDepth(200);
        this.add.text(400, 580, '⚔️ Sala: ' + this.roomCode, { fontSize: '14px', fontFamily: 'Arial', color: '#88ccff', stroke: '#000', strokeThickness: 2 }).setOrigin(0.5).setScrollFactor(0).setDepth(200);

        // Socket
        this.setupSocket();

        // Enviar posición periódicamente
        this.time.addEvent({ delay: 50, callback: () => {
            if (this.player && this.player.visible)
                this.socket.emit('playerUpdate', { x: this.player.x, y: this.player.y, rotation: this.player.rotation, health: this.playerHealth });
        }, loop: true });
    }

    addRemotePlayer(id, data) {
        const sprite = this.add.sprite(data.x, data.y, 'remoteShip');
        const name = this.add.text(data.x, data.y - 38, data.name, { fontSize: '11px', fontFamily: 'Arial', color: '#fff', stroke: '#000', strokeThickness: 2 }).setOrigin(0.5);
        const hp = this.add.rectangle(data.x, data.y - 28, 40, 4, 0xff0000);
        this.otherPlayers[id] = { sprite, name, hp, health: 100 };
    }

    setupSocket() {
        this.socket.on('playerMoved', (d) => {
            const p = this.otherPlayers[d.id];
            if (p) { p.sprite.x = d.x; p.sprite.y = d.y; p.sprite.rotation = d.rotation; p.name.setPosition(d.x, d.y - 38); p.hp.setPosition(d.x, d.y - 28); p.hp.width = 40 * (d.health / 100); }
        });
        this.socket.on('bulletFired', (d) => {
            d.bullets.forEach(b => {
                const bullet = this.add.circle(b.x, b.y, 5, 0xff4444);
                bullet.speedX = b.vx; bullet.speedY = b.vy; bullet.birthTime = this.time.now; bullet.alive = true;
                this.remoteBullets.push(bullet);
            });
        });
        this.socket.on('playerJoined', (d) => { for (const id in d.players) { if (id !== this.myId && !this.otherPlayers[id]) this.addRemotePlayer(id, d.players[id]); } });
        this.socket.on('playerLeft', (d) => { if (this.otherPlayers[d.id]) { this.otherPlayers[d.id].sprite.destroy(); this.otherPlayers[d.id].name.destroy(); this.otherPlayers[d.id].hp.destroy(); delete this.otherPlayers[d.id]; } });
        this.socket.on('playerDamaged', (d) => { if (d.targetId === this.myId) { this.playerHealth = d.health; this.cameras.main.flash(150, 255, 0, 0); } if (this.otherPlayers[d.targetId]) this.otherPlayers[d.targetId].health = d.health; });
        this.socket.on('playerKilled', (d) => {
            if (d.targetId === this.myId) { this.player.setVisible(false); this.add.text(400, 300, '💀 ¡Te hundieron!', { fontSize: '34px', fontFamily: 'Arial', color: '#ff4444', stroke: '#000', strokeThickness: 4 }).setOrigin(0.5).setScrollFactor(0).setDepth(500); }
            if (d.killerId === this.myId) { this.score++; this.killsText.setText('Eliminaciones: ' + this.score); }
            if (this.otherPlayers[d.targetId]) this.otherPlayers[d.targetId].sprite.setAlpha(0.3);
        });
        this.socket.on('gameOver', (d) => {
            const msg = (d.winner && d.winner.id === this.myId) ? '🏆 ¡GANASTE!' : '💀 Fin de la partida';
            this.add.text(400, 250, msg, { fontSize: '38px', fontFamily: 'Arial', color: '#ffd700', stroke: '#000', strokeThickness: 5, fontStyle: 'bold' }).setOrigin(0.5).setScrollFactor(0).setDepth(500);
            this.time.delayedCall(4000, () => { this.socket.disconnect(); this.scene.start('MenuScene'); });
        });
    }

    update() {
        if (!this.player || !this.player.visible) return;
        const accel = 240;
        let ax = 0, ay = 0;
        if (this.cursors.left.isDown || this.wasd.left.isDown) ax = -1;
        else if (this.cursors.right.isDown || this.wasd.right.isDown) ax = 1;
        if (this.cursors.up.isDown || this.wasd.up.isDown) ay = -1;
        else if (this.cursors.down.isDown || this.wasd.down.isDown) ay = 1;
        this.player.body.setAcceleration(ax * accel, ay * accel);
        if (ax !== 0 || ay !== 0) {
            const t = Math.atan2(ay, ax) + Math.PI / 2;
            let d = t - this.player.rotation; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2;
            this.player.rotation += d * 0.08;
        }
        if (this.wasd.fire.isDown && this.canShoot) { this.fireMP(); this.canShoot = false; this.time.delayedCall(this.shootCooldown, () => { this.canShoot = true; }); }
        this.updateBulletsMP();
        this.healthBar.width = 200 * (Math.max(0, this.playerHealth) / 100);
    }

    fireMP() {
        const rot = this.player.rotation;
        const left = rot + Math.PI, right = rot;
        const off = 20, speed = 450;
        const bullets = [];
        [left, right].forEach(a => {
            const x = this.player.x + Math.cos(a) * off, y = this.player.y + Math.sin(a) * off;
            const vx = Math.cos(a) * speed, vy = Math.sin(a) * speed;
            const b = this.add.circle(x, y, 5, 0x333333); b.speedX = vx; b.speedY = vy; b.birthTime = this.time.now; b.alive = true;
            this.playerBullets.push(b);
            bullets.push({ x, y, vx, vy });
        });
        this.socket.emit('playerShoot', { bullets });
    }

    updateBulletsMP() {
        const now = this.time.now, dt = this.game.loop.delta / 1000;
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            const b = this.playerBullets[i];
            if (!b.alive) { this.playerBullets.splice(i, 1); continue; }
            b.x += b.speedX * dt; b.y += b.speedY * dt;
            if (now - b.birthTime > 550) { b.destroy(); b.alive = false; this.playerBullets.splice(i, 1); continue; }
            for (const id in this.otherPlayers) {
                const p = this.otherPlayers[id]; if (p.health <= 0) continue;
                if (Phaser.Math.Distance.Between(b.x, b.y, p.sprite.x, p.sprite.y) < 28) {
                    this.socket.emit('playerHit', { targetId: id, damage: 20 });
                    b.destroy(); b.alive = false; this.playerBullets.splice(i, 1); break;
                }
            }
        }
        for (let i = this.remoteBullets.length - 1; i >= 0; i--) {
            const b = this.remoteBullets[i];
            if (!b.alive) { this.remoteBullets.splice(i, 1); continue; }
            b.x += b.speedX * dt; b.y += b.speedY * dt;
            if (now - b.birthTime > 550) { b.destroy(); b.alive = false; this.remoteBullets.splice(i, 1); }
        }
    }
}

// ===== ESCENA: JUEGO PRINCIPAL =====
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    preload() {
        // Los gráficos se generan proceduralmente en create
    }

    create() {
        this.score = 0;
        this.playerHealth = 100;
        this.waveNumber = 1;
        this.enemiesRemaining = 0;
        this.canShoot = true;
        this.shootCooldown = 500;
        this.bossActive = false;
        this.boss = null;
        this.wakeTimer = 0;
        this.damageMultiplier = 1;

        // Inicializar audio
        audioManager.init();
        musicManager.init();

        // Activar audio con primer click y empezar música
        this.input.once('pointerdown', () => {
            audioManager.resume();
            musicManager.start();
        });
        // También activar con teclado
        this.input.keyboard.once('keydown', () => {
            audioManager.resume();
            musicManager.start();
        });

        this.physics.world.setBounds(0, 0, 2400, 2400);

        // Océano mejorado con assets SVG
        this.createOcean();

        this.playerBullets = [];
        this.enemyBullets = [];
        this.enemies = this.physics.add.group();

        this.createPlayer();

        this.cameras.main.setBounds(0, 0, 2400, 2400);
        this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            down: Phaser.Input.Keyboard.KeyCodes.S,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            fire: Phaser.Input.Keyboard.KeyCodes.SPACE
        });

        this.createTouchControls();
        this.createUI();
        this.createMinimap();

        this.physics.add.collider(this.player, this.enemies, this.shipCollision, null, this);

        // Power-ups
        this.powerUpManager = new PowerUpManager(this);

        this.startWave();
    }

    createOcean() {
        const mapSkin = MAP_SKINS[selectedMapSkinIndex] || MAP_SKINS[0];

        // Textura de agua con colores del mapa seleccionado
        if (!this.textures.exists('water')) {
            const wg = this.make.graphics({ x: 0, y: 0, add: false });
            wg.fillStyle(mapSkin.water); wg.fillRect(0, 0, 200, 200);
            wg.fillStyle(mapSkin.accent, 0.12); wg.fillCircle(60, 60, 40);
            wg.fillStyle(mapSkin.accent, 0.08); wg.fillCircle(150, 140, 30);
            wg.lineStyle(0.8, mapSkin.wave, 0.2);
            for (let i = 0; i < 6; i++) {
                wg.beginPath();
                for (let x = 0; x < 200; x += 5) {
                    const wy = 30 * i + 15 + Math.sin(x * 0.04 + i) * 3;
                    if (x === 0) wg.moveTo(x, wy); else wg.lineTo(x, wy);
                }
                wg.strokePath();
            }
            wg.fillStyle(mapSkin.wave, 0.05);
            wg.fillCircle(45, 45, 15); wg.fillCircle(150, 130, 12);
            wg.generateTexture('water', 200, 200); wg.destroy();
        }

        for (let x = 0; x < 2400; x += 200)
            for (let y = 0; y < 2400; y += 200)
                this.add.image(x + 100, y + 100, 'water');

        // Olas animadas con color del mapa
        for (let i = 0; i < 20; i++) {
            const wx = Phaser.Math.Between(100, 2300);
            const wy = Phaser.Math.Between(100, 2300);
            const wave = this.add.ellipse(wx, wy, Phaser.Math.Between(60, 120), 5, mapSkin.wave, 0.08);
            this.tweens.add({
                targets: wave,
                x: wx + Phaser.Math.Between(-30, 30),
                scaleX: { from: 1, to: 1.3 },
                alpha: { from: 0.08, to: 0.03 },
                duration: Phaser.Math.Between(3000, 5000),
                yoyo: true, repeat: -1, ease: 'Sine.easeInOut'
            });
        }

        // Partículas
        if (!this.textures.exists('particle')) {
            const pg = this.make.graphics({ x: 0, y: 0, add: false });
            pg.fillStyle(0xffffff); pg.fillCircle(4, 4, 4);
            pg.generateTexture('particle', 8, 8); pg.destroy();
        }
    }

    createPlayer() {
        if (this.textures.exists('playerShip')) this.textures.remove('playerShip');

        const skin = SHIP_SKINS[selectedSkinIndex];
        const g = this.make.graphics({ x: 0, y: 0, add: false });

        // Sombra
        g.fillStyle(0x000000, 0.15);
        g.fillEllipse(26, 50, 38, 12);

        // Casco
        g.fillStyle(skin.hull);
        g.beginPath();
        g.moveTo(25, 2); g.lineTo(38, 14); g.lineTo(40, 22); g.lineTo(40, 48);
        g.lineTo(37, 52); g.lineTo(13, 52); g.lineTo(10, 48); g.lineTo(10, 22); g.lineTo(12, 14);
        g.closePath(); g.fillPath();
        g.lineStyle(1, 0x000000, 0.3); g.strokePath();

        // Línea flotación
        g.lineStyle(1.5, skin.deck, 0.5);
        g.lineBetween(11, 40, 39, 40);

        // Cubierta
        g.fillStyle(skin.deck);
        g.fillRoundedRect(14, 14, 22, 34, 2);
        // Tablones
        g.lineStyle(0.5, 0x000000, 0.12);
        for (let i = 0; i < 5; i++) g.lineBetween(14, 19 + i * 6, 36, 19 + i * 6);

        // Mástil
        g.fillStyle(0x3d2010); g.fillRect(24, 6, 2, 38);

        // Vela
        g.fillStyle(skin.sail);
        g.beginPath();
        g.moveTo(25, 9); g.lineTo(17, 17); g.lineTo(16, 28); g.lineTo(18, 32);
        g.lineTo(32, 32); g.lineTo(34, 28); g.lineTo(33, 17); g.closePath(); g.fillPath();
        g.lineStyle(0.5, 0x000000, 0.1);
        g.lineBetween(21, 13, 20, 30); g.lineBetween(29, 13, 30, 30);

        // Cañones
        g.fillStyle(skin.cannons);
        g.fillRect(5, 20, 9, 4); g.fillRect(5, 32, 9, 4);
        g.fillRect(36, 20, 9, 4); g.fillRect(36, 32, 9, 4);

        // Bandera
        g.fillStyle(0x3d2010); g.fillRect(24, 0, 1, 9);
        g.fillStyle(skin.flag);
        g.beginPath(); g.moveTo(25, 1); g.lineTo(33, 4); g.lineTo(25, 7); g.closePath(); g.fillPath();

        // Proa
        g.fillStyle(skin.deck); g.fillTriangle(25, 1, 22, 7, 28, 7);

        if (skin.drawDetails) skin.drawDetails(g);

        g.generateTexture('playerShip', 50, 55); g.destroy();

        this.player = this.physics.add.sprite(1200, 1200, 'playerShip');
        this.player.setCollideWorldBounds(true);
        this.player.setDamping(true);
        this.player.setDrag(0.95);
        this.player.setMaxVelocity(150);
        this.player.body.setSize(36, 45);
    }

    createTouchControls() {
        this.touchActive = false;
        this.firePressed = false;

        this.joystickBase = this.add.circle(120, 480, 60, 0x000000, 0.3)
            .setScrollFactor(0).setDepth(100);
        this.joystickThumb = this.add.circle(120, 480, 30, 0xffffff, 0.5)
            .setScrollFactor(0).setDepth(101);

        this.fireButton = this.add.circle(700, 480, 50, 0xff3333, 0.4)
            .setScrollFactor(0).setDepth(100).setInteractive();
        this.add.text(700, 480, '💥', { fontSize: '30px' })
            .setOrigin(0.5).setScrollFactor(0).setDepth(101);

        this.fireButton.on('pointerdown', () => { this.firePressed = true; });
        this.fireButton.on('pointerup', () => { this.firePressed = false; });
        this.fireButton.on('pointerout', () => { this.firePressed = false; });

        this.joystickVector = new Phaser.Math.Vector2(0, 0);

        this.input.on('pointerdown', (pointer) => {
            if (pointer.x < 300) {
                this.touchActive = true;
                this.updateJoystick(pointer);
            }
        });
        this.input.on('pointermove', (pointer) => {
            if (this.touchActive && pointer.x < 400) {
                this.updateJoystick(pointer);
            }
        });
        this.input.on('pointerup', (pointer) => {
            if (pointer.x < 400) {
                this.touchActive = false;
                this.joystickThumb.setPosition(120, 480);
                this.joystickVector.set(0, 0);
            }
        });
    }

    updateJoystick(pointer) {
        const dx = pointer.x - 120;
        const dy = pointer.y - 480;
        const distance = Math.min(Math.sqrt(dx * dx + dy * dy), 60);
        const angle = Math.atan2(dy, dx);

        this.joystickThumb.setPosition(
            120 + Math.cos(angle) * distance,
            480 + Math.sin(angle) * distance
        );

        this.joystickVector.set(
            Math.cos(angle) * (distance / 60),
            Math.sin(angle) * (distance / 60)
        );
    }

    createUI() {
        this.healthBarBg = this.add.rectangle(400, 30, 204, 24, 0x333333)
            .setScrollFactor(0).setDepth(200);
        this.healthBar = this.add.rectangle(400, 30, 200, 20, 0x00cc44)
            .setScrollFactor(0).setDepth(201);
        this.add.text(400, 30, 'CASCO', {
            fontSize: '12px', fontFamily: 'Arial', color: '#ffffff'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(202);

        this.scoreText = this.add.text(20, 10, 'Puntos: 0', {
            fontSize: '20px', fontFamily: 'Arial', color: '#ffffff',
            stroke: '#000000', strokeThickness: 3
        }).setScrollFactor(0).setDepth(200);

        this.waveText = this.add.text(20, 40, 'Oleada: 1', {
            fontSize: '16px', fontFamily: 'Arial', color: '#ffdd44',
            stroke: '#000000', strokeThickness: 2
        }).setScrollFactor(0).setDepth(200);

        this.enemyCountText = this.add.text(780, 10, '', {
            fontSize: '16px', fontFamily: 'Arial', color: '#ff8888',
            stroke: '#000000', strokeThickness: 2
        }).setOrigin(1, 0).setScrollFactor(0).setDepth(200);

        // Monedas
        this.coinsText = this.add.text(20, 65, '🪙 ' + getCoins(), {
            fontSize: '15px', fontFamily: 'Arial', color: '#ffd700',
            stroke: '#000000', strokeThickness: 2
        }).setScrollFactor(0).setDepth(200);

        // Barra de vida del boss (oculta por defecto)
        this.bossBarBg = this.add.rectangle(400, 570, 304, 20, 0x333333)
            .setScrollFactor(0).setDepth(200).setVisible(false);
        this.bossBar = this.add.rectangle(400, 570, 300, 16, 0xff0000)
            .setScrollFactor(0).setDepth(201).setVisible(false);
        this.bossNameText = this.add.text(400, 570, '', {
            fontSize: '11px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5).setScrollFactor(0).setDepth(202).setVisible(false);
    }

    // ===== MINIMAPA =====
    createMinimap() {
        // Minimapa en esquina superior derecha
        this.minimapSize = 140;
        this.minimapX = 800 - this.minimapSize - 10; // esquina derecha
        this.minimapY = 60;
        this.minimapScale = this.minimapSize / 2400; // ratio mundo->minimap

        // Fondo del minimapa
        this.minimapBg = this.add.rectangle(
            this.minimapX + this.minimapSize / 2,
            this.minimapY + this.minimapSize / 2,
            this.minimapSize + 4, this.minimapSize + 4, 0x000000, 0.7
        ).setScrollFactor(0).setDepth(300);

        // Agua del minimapa
        this.minimapWater = this.add.rectangle(
            this.minimapX + this.minimapSize / 2,
            this.minimapY + this.minimapSize / 2,
            this.minimapSize, this.minimapSize, 0x0d4f6a, 1
        ).setScrollFactor(0).setDepth(301);

        // Indicador del jugador (punto verde)
        this.minimapPlayer = this.add.circle(0, 0, 4, 0x00ff00)
            .setScrollFactor(0).setDepth(303);

        // Contenedor para puntos de enemigos
        this.minimapEnemyDots = [];

        // Borde
        this.minimapBorder = this.add.rectangle(
            this.minimapX + this.minimapSize / 2,
            this.minimapY + this.minimapSize / 2,
            this.minimapSize + 4, this.minimapSize + 4
        ).setScrollFactor(0).setDepth(304).setStrokeStyle(2, 0xffffff, 0.8).setFillStyle();

        // Campo de visión (rectángulo que muestra lo que ve la cámara)
        this.minimapFov = this.add.rectangle(0, 0, 0, 0)
            .setScrollFactor(0).setDepth(302).setStrokeStyle(1, 0xffffff, 0.5).setFillStyle();
    }

    updateMinimap() {
        // Posición del jugador en el minimapa
        const px = this.minimapX + this.player.x * this.minimapScale;
        const py = this.minimapY + this.player.y * this.minimapScale;
        this.minimapPlayer.setPosition(px, py);

        // Campo de visión de la cámara
        const cam = this.cameras.main;
        const fovX = this.minimapX + cam.scrollX * this.minimapScale;
        const fovY = this.minimapY + cam.scrollY * this.minimapScale;
        const fovW = 800 * this.minimapScale;
        const fovH = 600 * this.minimapScale;
        this.minimapFov.setPosition(fovX + fovW / 2, fovY + fovH / 2);
        this.minimapFov.setSize(fovW, fovH);

        // Limpiar puntos anteriores de enemigos y powerups
        this.minimapEnemyDots.forEach(dot => dot.destroy());
        this.minimapEnemyDots = [];

        // Dibujar enemigos
        this.enemies.getChildren().forEach(enemy => {
            if (!enemy.active) return;
            const ex = this.minimapX + enemy.x * this.minimapScale;
            const ey = this.minimapY + enemy.y * this.minimapScale;
            const isBoss = enemy.isBoss;
            const size = isBoss ? 6 : 3;
            const color = isBoss ? 0xff00ff : 0xff3333;
            const dot = this.add.circle(ex, ey, size, color)
                .setScrollFactor(0).setDepth(303);
            this.minimapEnemyDots.push(dot);
        });

        // Dibujar power-ups en minimapa
        if (this.powerUpManager) {
            this.powerUpManager.powerups.forEach(pu => {
                if (!pu.active) return;
                const pux = this.minimapX + pu.x * this.minimapScale;
                const puy = this.minimapY + pu.y * this.minimapScale;
                const puColor = POWERUP_TYPES[pu.type].color;
                const dot = this.add.circle(pux, puy, 4, puColor)
                    .setScrollFactor(0).setDepth(303);
                this.minimapEnemyDots.push(dot); // reusar el array para limpieza
            });
        }
    }

    // ===== OLEADAS Y DIFICULTAD =====
    startWave() {
        const isBossWave = this.waveNumber % 5 === 0;

        if (isBossWave) {
            // Oleada de jefe
            this.enemiesRemaining = 1;

            const waveMsg = this.add.text(400, 280, '☠️ ¡JEFE PIRATA! ☠️', {
                fontSize: '40px', fontFamily: 'Arial', color: '#ff00ff',
                stroke: '#000000', strokeThickness: 5, fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

            const subMsg = this.add.text(400, 330, 'Oleada ' + this.waveNumber, {
                fontSize: '20px', fontFamily: 'Arial', color: '#ffaaff',
                stroke: '#000000', strokeThickness: 3
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

            this.time.delayedCall(2500, () => {
                waveMsg.destroy();
                subMsg.destroy();
            });

            this.time.delayedCall(3000, () => this.spawnBoss());
            audioManager.playBossAppear();
        } else {
            // Oleada normal con dificultad escalada
            const baseEnemies = 2;
            const extraPerWave = Math.floor(this.waveNumber * 0.8);
            const enemyCount = Math.min(baseEnemies + extraPerWave, 12);
            this.enemiesRemaining = enemyCount;

            const waveMsg = this.add.text(400, 300, '⚔️ Oleada ' + this.waveNumber + ' ⚔️', {
                fontSize: '36px', fontFamily: 'Arial', color: '#ffffff',
                stroke: '#000000', strokeThickness: 4
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);

            this.time.delayedCall(2000, () => waveMsg.destroy());
            audioManager.playWaveStart();

            for (let i = 0; i < enemyCount; i++) {
                this.time.delayedCall(i * 600, () => this.spawnEnemy());
            }
        }
    }

    spawnEnemy() {
        let x, y;
        do {
            x = Phaser.Math.Between(100, 2300);
            y = Phaser.Math.Between(100, 2300);
        } while (Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y) < 400);

        if (!this.textures.exists('enemyShip')) {
            const eSkin = ENEMY_SKINS[selectedEnemySkinIndex] || ENEMY_SKINS[0];
            const eg = this.make.graphics({ x: 0, y: 0, add: false });
            eg.fillStyle(0x000000, 0.15); eg.fillEllipse(26, 50, 38, 12);
            eg.fillStyle(eSkin.hull);
            eg.beginPath();
            eg.moveTo(25, 2); eg.lineTo(38, 14); eg.lineTo(40, 22); eg.lineTo(40, 48);
            eg.lineTo(37, 52); eg.lineTo(13, 52); eg.lineTo(10, 48); eg.lineTo(10, 22); eg.lineTo(12, 14);
            eg.closePath(); eg.fillPath();
            eg.lineStyle(1, 0x000000, 0.3); eg.strokePath();
            eg.fillStyle(eSkin.deck); eg.fillRoundedRect(14, 14, 22, 34, 2);
            eg.lineStyle(0.5, 0x000000, 0.12);
            for (let i = 0; i < 5; i++) eg.lineBetween(14, 19 + i * 6, 36, 19 + i * 6);
            eg.fillStyle(eSkin.deck); eg.fillRect(24, 6, 2, 38);
            eg.fillStyle(eSkin.sail);
            eg.beginPath();
            eg.moveTo(25, 9); eg.lineTo(17, 17); eg.lineTo(16, 28); eg.lineTo(18, 32);
            eg.lineTo(32, 32); eg.lineTo(34, 28); eg.lineTo(33, 17); eg.closePath(); eg.fillPath();
            eg.fillStyle(0xcccccc); eg.fillCircle(25, 21, 4);
            eg.fillStyle(0x111111); eg.fillCircle(23, 20, 1); eg.fillCircle(27, 20, 1);
            eg.fillRect(23, 24, 4, 2);
            eg.fillStyle(eSkin.cannons);
            eg.fillRect(5, 20, 9, 4); eg.fillRect(5, 32, 9, 4);
            eg.fillRect(36, 20, 9, 4); eg.fillRect(36, 32, 9, 4);
            eg.fillStyle(eSkin.deck); eg.fillRect(24, 0, 1, 9);
            eg.fillStyle(eSkin.sail);
            eg.beginPath(); eg.moveTo(25, 1); eg.lineTo(33, 4); eg.lineTo(25, 7); eg.closePath(); eg.fillPath();
            eg.generateTexture('enemyShip', 50, 55); eg.destroy();
        }

        const enemy = this.physics.add.sprite(x, y, 'enemyShip');
        enemy.setCollideWorldBounds(true);
        enemy.isBoss = false;
        enemy.body.setSize(36, 45);

        // Dificultad escalada: más vida y velocidad conforme avanzan oleadas
        enemy.health = 40 + this.waveNumber * 15;
        enemy.maxHealth = enemy.health;
        enemy.fireTimer = 0;
        enemy.fireRate = Math.max(800, 2000 - this.waveNumber * 120);
        enemy.speed = Math.min(110 + this.waveNumber * 12, 140); // nunca más rápido que el jugador
        enemy.aiState = 'patrol';
        enemy.patrolTarget = new Phaser.Math.Vector2(
            Phaser.Math.Between(200, 2200),
            Phaser.Math.Between(200, 2200)
        );
        enemy.body.setSize(36, 45);

        enemy.healthBar = this.add.rectangle(x, y - 35, 40, 5, 0xff0000).setDepth(50);
        enemy.healthBarBg = this.add.rectangle(x, y - 35, 42, 7, 0x000000).setDepth(49);

        this.enemies.add(enemy);
    }

    // ===== JEFE FINAL =====
    spawnBoss() {
        if (!this.textures.exists('bossShip')) {
            const bg = this.make.graphics({ x: 0, y: 0, add: false });
            // Sombra
            bg.fillStyle(0x000000, 0.15); bg.fillEllipse(40, 88, 60, 14);
            // Casco masivo
            bg.fillStyle(0x1a0030);
            bg.beginPath();
            bg.moveTo(40, 2); bg.lineTo(65, 22); bg.lineTo(68, 35); bg.lineTo(68, 80);
            bg.lineTo(63, 88); bg.lineTo(17, 88); bg.lineTo(12, 80); bg.lineTo(12, 35); bg.lineTo(15, 22);
            bg.closePath(); bg.fillPath();
            bg.lineStyle(1.5, 0x0a0015, 0.5); bg.strokePath();
            // Cubierta
            bg.fillStyle(0x2a0a4a); bg.fillRoundedRect(18, 20, 44, 60, 3);
            // Mástil
            bg.fillStyle(0x1a0020); bg.fillRect(39, 6, 3, 70);
            // Vela 1
            bg.fillStyle(0x0a0a0a);
            bg.beginPath(); bg.moveTo(40, 10); bg.lineTo(26, 22); bg.lineTo(25, 38);
            bg.lineTo(28, 44); bg.lineTo(52, 44); bg.lineTo(55, 38); bg.lineTo(54, 22); bg.closePath(); bg.fillPath();
            // Calavera grande
            bg.fillStyle(0xdddddd); bg.fillCircle(40, 28, 6);
            bg.fillStyle(0x0a0a0a); bg.fillCircle(38, 27, 1.5); bg.fillCircle(42, 27, 1.5);
            bg.fillRect(37, 32, 6, 2);
            // Vela 2
            bg.fillStyle(0x1a0020);
            bg.beginPath(); bg.moveTo(40, 48); bg.lineTo(30, 56); bg.lineTo(29, 68);
            bg.lineTo(32, 72); bg.lineTo(48, 72); bg.lineTo(51, 68); bg.lineTo(50, 56); bg.closePath(); bg.fillPath();
            // Cañones (3 por lado)
            bg.fillStyle(0x444444);
            bg.fillRect(5, 28, 12, 5); bg.fillRect(5, 44, 12, 5); bg.fillRect(5, 60, 12, 5);
            bg.fillRect(63, 28, 12, 5); bg.fillRect(63, 44, 12, 5); bg.fillRect(63, 60, 12, 5);
            // Proa dorada
            bg.fillStyle(0xffd700); bg.fillTriangle(40, 0, 35, 10, 45, 10);
            // Ojos
            bg.fillStyle(0xff0000); bg.fillCircle(33, 14, 3); bg.fillCircle(47, 14, 3);
            bg.fillStyle(0xffffff); bg.fillCircle(33, 13, 1); bg.fillCircle(47, 13, 1);
            // Bandera
            bg.fillStyle(0x1a0020); bg.fillRect(39, 0, 2, 10);
            bg.fillStyle(0x9900ff);
            bg.beginPath(); bg.moveTo(41, 1); bg.lineTo(52, 4); bg.lineTo(41, 7); bg.closePath(); bg.fillPath();
            bg.generateTexture('bossShip', 80, 95); bg.destroy();
        }

        let x, y;
        do {
            x = Phaser.Math.Between(300, 2100);
            y = Phaser.Math.Between(300, 2100);
        } while (Phaser.Math.Distance.Between(x, y, this.player.x, this.player.y) < 600);

        const boss = this.physics.add.sprite(x, y, 'bossShip');
        boss.setCollideWorldBounds(true);
        boss.setScale(1.2);
        boss.isBoss = true;
        boss.body.setSize(60, 75);

        // Stats del boss (escalan con la oleada)
        const bossLevel = Math.floor(this.waveNumber / 5);
        boss.health = 300 + bossLevel * 150;
        boss.maxHealth = boss.health;
        boss.fireTimer = 0;
        boss.fireRate = 1200 - Math.min(bossLevel * 100, 600);
        boss.speed = 70 + bossLevel * 10;
        boss.aiState = 'attack';
        boss.patrolTarget = new Phaser.Math.Vector2(this.player.x, this.player.y);
        boss.body.setSize(60, 80);

        // Ataques especiales del boss
        boss.specialTimer = 0;
        boss.specialRate = 5000; // ataque especial cada 5s
        boss.phase = 1; // fase del boss (cambia comportamiento)

        boss.healthBar = this.add.rectangle(x, y - 55, 60, 6, 0xff0000).setDepth(50);
        boss.healthBarBg = this.add.rectangle(x, y - 55, 62, 8, 0x000000).setDepth(49);

        this.enemies.add(boss);
        this.boss = boss;
        this.bossActive = true;

        // Mostrar barra de vida del boss en UI
        this.bossBarBg.setVisible(true);
        this.bossBar.setVisible(true);
        this.bossNameText.setVisible(true);
        this.bossNameText.setText('⚠️ CAPITÁN OSCURO Lv.' + bossLevel + ' ⚠️');
    }

    updateBoss(delta) {
        if (!this.bossActive || !this.boss || !this.boss.active) return;

        const boss = this.boss;
        const dist = Phaser.Math.Distance.Between(
            boss.x, boss.y, this.player.x, this.player.y
        );

        // Cambiar fase si baja de 50% vida
        if (boss.health < boss.maxHealth * 0.5 && boss.phase === 1) {
            boss.phase = 2;
            boss.fireRate = Math.max(400, boss.fireRate - 400);
            boss.speed += 30;
            // Flash para indicar fase 2
            boss.setTint(0xff00ff);
            this.time.delayedCall(300, () => {
                if (boss.active) boss.clearTint();
            });
            const phaseMsg = this.add.text(400, 250, '¡FASE 2 - FURIA!', {
                fontSize: '28px', fontFamily: 'Arial', color: '#ff00ff',
                stroke: '#000000', strokeThickness: 4, fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);
            this.time.delayedCall(2000, () => phaseMsg.destroy());
        }

        // Disparo normal
        boss.fireTimer += delta;
        if (boss.fireTimer >= boss.fireRate && dist < 500) {
            this.bossFire(boss);
            boss.fireTimer = 0;
        }

        // Ataque especial
        boss.specialTimer += delta;
        if (boss.specialTimer >= boss.specialRate) {
            this.bossSpecialAttack(boss);
            boss.specialTimer = 0;
        }

        // Actualizar barra de UI del boss
        this.bossBar.width = 300 * (boss.health / boss.maxHealth);
    }

    bossFire(boss) {
        // El boss tiene 3 cañones por lado
        const rot = boss.rotation;
        const rightSideAngle = rot;
        const leftSideAngle = rot + Math.PI;
        const forwardAngle = rot - Math.PI / 2;
        const sideOffset = 35;

        const offsets = [-18, 0, 18]; // 3 cañones distribuidos

        offsets.forEach(fwd => {
            const lx = boss.x + Math.cos(leftSideAngle) * sideOffset + Math.cos(forwardAngle) * fwd;
            const ly = boss.y + Math.sin(leftSideAngle) * sideOffset + Math.sin(forwardAngle) * fwd;
            const rx = boss.x + Math.cos(rightSideAngle) * sideOffset + Math.cos(forwardAngle) * fwd;
            const ry = boss.y + Math.sin(rightSideAngle) * sideOffset + Math.sin(forwardAngle) * fwd;

            this.createBullet(lx, ly, leftSideAngle, false);
            this.createBullet(rx, ry, rightSideAngle, false);
        });

        this.createCannonSmoke(
            boss.x + Math.cos(leftSideAngle) * sideOffset,
            boss.y + Math.sin(leftSideAngle) * sideOffset,
            leftSideAngle
        );
        this.createCannonSmoke(
            boss.x + Math.cos(rightSideAngle) * sideOffset,
            boss.y + Math.sin(rightSideAngle) * sideOffset,
            rightSideAngle
        );
    }

    bossSpecialAttack(boss) {
        // Ataque especial: disparo circular (andanada en todas direcciones)
        const numBullets = boss.phase === 2 ? 16 : 10;
        for (let i = 0; i < numBullets; i++) {
            const angle = (Math.PI * 2 / numBullets) * i;
            const bx = boss.x + Math.cos(angle) * 40;
            const by = boss.y + Math.sin(angle) * 40;
            this.createBullet(bx, by, angle, false);
        }

        // Efecto visual del ataque especial
        const ring = this.add.circle(boss.x, boss.y, 20, 0xff00ff, 0.4);
        this.tweens.add({
            targets: ring,
            radius: 80,
            alpha: 0,
            duration: 500,
            onComplete: () => ring.destroy()
        });

        // Aviso en pantalla
        if (boss.phase === 2) {
            this.cameras.main.shake(200, 0.005);
        }
    }

    update(time, delta) {
        if (!this.player || !this.player.active) return;

        this.handlePlayerMovement();
        this.handleShooting();
        this.updateEnemies(time, delta);
        this.updateBoss(delta);
        this.updateUI();
        this.updateMinimap();
        this.cleanupBullets();

        // Estela del barco
        this.wakeTimer += delta;
        if (this.wakeTimer > 100) {
            this.wakeTimer = 0;
            createWakeTrail(this, this.player);
        }

        // Power-ups
        this.powerUpManager.update(delta);
        this.powerUpManager.updateAuras();
    }

    handlePlayerMovement() {
        const acceleration = 240;
        let ax = 0;
        let ay = 0;

        if (this.cursors.left.isDown || this.wasd.left.isDown) ax = -1;
        else if (this.cursors.right.isDown || this.wasd.right.isDown) ax = 1;
        if (this.cursors.up.isDown || this.wasd.up.isDown) ay = -1;
        else if (this.cursors.down.isDown || this.wasd.down.isDown) ay = 1;

        if (this.touchActive) {
            ax = this.joystickVector.x;
            ay = this.joystickVector.y;
        }

        this.player.body.setAcceleration(ax * acceleration, ay * acceleration);

        if (ax !== 0 || ay !== 0) {
            const targetAngle = Math.atan2(ay, ax) + Math.PI / 2;
            let currentAngle = this.player.rotation;
            let diff = targetAngle - currentAngle;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            this.player.rotation += diff * 0.08;
        }
    }

    handleShooting() {
        const wantsFire = this.wasd.fire.isDown || this.firePressed;

        if (wantsFire && this.canShoot) {
            this.fireCannons();
            this.canShoot = false;
            this.time.delayedCall(this.shootCooldown, () => {
                this.canShoot = true;
            });
        }
    }

    fireCannons() {
        const rot = this.player.rotation;
        const rightSideAngle = rot;
        const leftSideAngle = rot + Math.PI;
        const forwardAngle = rot - Math.PI / 2;

        const sideOffset = 20;
        const cannonFwd = -5;
        const cannonAft = 5;

        const lf_x = this.player.x + Math.cos(leftSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonFwd;
        const lf_y = this.player.y + Math.sin(leftSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonFwd;
        const lb_x = this.player.x + Math.cos(leftSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonAft;
        const lb_y = this.player.y + Math.sin(leftSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonAft;
        const rf_x = this.player.x + Math.cos(rightSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonFwd;
        const rf_y = this.player.y + Math.sin(rightSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonFwd;
        const rb_x = this.player.x + Math.cos(rightSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonAft;
        const rb_y = this.player.y + Math.sin(rightSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonAft;

        this.createBullet(lf_x, lf_y, leftSideAngle, true);
        this.createBullet(lb_x, lb_y, leftSideAngle, true);
        this.createBullet(rf_x, rf_y, rightSideAngle, true);
        this.createBullet(rb_x, rb_y, rightSideAngle, true);

        this.createCannonSmoke(lf_x, lf_y, leftSideAngle);
        this.createCannonSmoke(rf_x, rf_y, rightSideAngle);

        this.cameras.main.shake(100, 0.003);
        audioManager.playCannon();
    }

    createCannonSmoke(x, y, angle) {
        for (let i = 0; i < 4; i++) {
            const spread = (Math.random() - 0.5) * 0.4;
            const smokeAngle = angle + spread;
            const dist = 10 + Math.random() * 15;
            const smokeX = x + Math.cos(smokeAngle) * dist;
            const smokeY = y + Math.sin(smokeAngle) * dist;

            const smoke = this.add.circle(smokeX, smokeY, 3 + Math.random() * 4, 0xcccccc, 0.7);
            this.tweens.add({
                targets: smoke,
                x: smokeX + Math.cos(smokeAngle) * 20,
                y: smokeY + Math.sin(smokeAngle) * 20,
                alpha: 0,
                scale: 2.5,
                duration: 400 + Math.random() * 200,
                onComplete: () => smoke.destroy()
            });
        }
    }

    createBullet(x, y, angle, isPlayer) {
        if (!this.textures.exists('cannonball')) {
            const bg = this.make.graphics({ x: 0, y: 0, add: false });
            bg.fillStyle(0x111111); bg.fillCircle(6, 6, 6);
            bg.fillStyle(0x444444); bg.fillCircle(5, 4, 3);
            bg.fillStyle(0x666666); bg.fillCircle(4, 3, 1.5);
            bg.generateTexture('cannonball', 12, 12); bg.destroy();
        }

        const bullet = this.add.sprite(x, y, 'cannonball');

        // Recorre 248px (4.5x barco) en ~0.55s
        bullet.speedX = Math.cos(angle) * 450;
        bullet.speedY = Math.sin(angle) * 450;
        bullet.isPlayer = isPlayer;
        bullet.birthTime = this.time.now;
        bullet.lifespan = 550;
        bullet.alive = true;

        if (!isPlayer) {
            bullet.setTint(0xff4444);
        }

        if (isPlayer) {
            this.playerBullets.push(bullet);
        } else {
            this.enemyBullets.push(bullet);
        }

        return bullet;
    }

    updateEnemies(time, delta) {
        this.enemies.getChildren().forEach(enemy => {
            if (!enemy.active) return;
            if (enemy.isBoss) {
                // Boss: maniobra para presentar costado
                const angleToPlayer = Math.atan2(
                    this.player.y - enemy.y, this.player.x - enemy.x
                );
                const broadsideAngle = angleToPlayer + Math.PI / 2;
                const desiredRotation = broadsideAngle + Math.PI / 2;

                let diff = desiredRotation - enemy.rotation;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                enemy.rotation += diff * 0.02;

                // Mantener distancia pero NUNCA reversa
                const dist = Phaser.Math.Distance.Between(enemy.x, enemy.y, this.player.x, this.player.y);
                let moveSpeed = enemy.speed;
                if (dist < 250) {
                    // Girar para alejarse, pero siempre avanzar
                    const awayAngle = Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x);
                    const awayRot = awayAngle + Math.PI / 2;
                    let awayDiff = awayRot - enemy.rotation;
                    while (awayDiff > Math.PI) awayDiff -= Math.PI * 2;
                    while (awayDiff < -Math.PI) awayDiff += Math.PI * 2;
                    enemy.rotation += awayDiff * 0.03;
                    moveSpeed = enemy.speed * 0.6;
                } else if (dist > 450) {
                    moveSpeed = enemy.speed;
                } else {
                    moveSpeed = enemy.speed * 0.4;
                }

                this.physics.velocityFromRotation(
                    enemy.rotation - Math.PI / 2, moveSpeed, enemy.body.velocity
                );

                enemy.healthBar.setPosition(enemy.x, enemy.y - 60);
                enemy.healthBarBg.setPosition(enemy.x, enemy.y - 60);
                enemy.healthBar.width = 60 * (enemy.health / enemy.maxHealth);
                return;
            }

            const dist = Phaser.Math.Distance.Between(
                enemy.x, enemy.y, this.player.x, this.player.y
            );

            if (dist < 550) {
                enemy.aiState = 'attack';
            } else {
                enemy.aiState = 'patrol';
            }

            if (enemy.aiState === 'attack') {
                // IA: posicionar costado hacia el jugador
                const angleToPlayer = Math.atan2(
                    this.player.y - enemy.y, this.player.x - enemy.x
                );

                // Navegar perpendicular al jugador (para presentar costado)
                const broadsideAngle = angleToPlayer - Math.PI / 2;
                const desiredRotation = broadsideAngle + Math.PI / 2;

                let diff = desiredRotation - enemy.rotation;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                enemy.rotation += diff * 0.04;

                // Siempre avanzar hacia adelante, nunca reversa
                // Si está muy cerca, girar para alejarse en vez de ir atrás
                let moveSpeed = enemy.speed;
                if (dist < 180) {
                    // Muy cerca: girar rápido para alejarse, pero seguir avanzando
                    const awayAngle = Math.atan2(enemy.y - this.player.y, enemy.x - this.player.x);
                    const awayRotation = awayAngle + Math.PI / 2;
                    let awayDiff = awayRotation - enemy.rotation;
                    while (awayDiff > Math.PI) awayDiff -= Math.PI * 2;
                    while (awayDiff < -Math.PI) awayDiff += Math.PI * 2;
                    enemy.rotation += awayDiff * 0.06;
                    moveSpeed = enemy.speed * 0.8;
                } else if (dist > 380) {
                    moveSpeed = enemy.speed;
                } else {
                    // Distancia ideal: avanzar lento, orbitar
                    moveSpeed = enemy.speed * 0.5;
                }

                this.physics.velocityFromRotation(
                    enemy.rotation - Math.PI / 2, moveSpeed, enemy.body.velocity
                );

                // Disparar cuando el costado apunta al jugador
                enemy.fireTimer += delta;
                if (enemy.fireTimer >= enemy.fireRate && dist < 420) {
                    // Verificar que el costado realmente apunta hacia el jugador
                    const sideAngle = enemy.rotation; // dirección del costado derecho
                    const angleDiff = Math.abs(Phaser.Math.Angle.Wrap(sideAngle - angleToPlayer));
                    const canAim = angleDiff < 0.8 || angleDiff > Math.PI * 2 - 0.8 ||
                                   Math.abs(angleDiff - Math.PI) < 0.8; // también el costado izquierdo

                    if (canAim) {
                        this.enemyFire(enemy);
                        enemy.fireTimer = 0;
                    }
                }
            } else {
                // Patrullar
                const targetX = enemy.patrolTarget.x;
                const targetY = enemy.patrolTarget.y;
                const patrolDist = Phaser.Math.Distance.Between(
                    enemy.x, enemy.y, targetX, targetY
                );
                if (patrolDist < 50) {
                    enemy.patrolTarget.set(
                        Phaser.Math.Between(200, 2200),
                        Phaser.Math.Between(200, 2200)
                    );
                }

                const angleToTarget = Math.atan2(targetY - enemy.y, targetX - enemy.x);
                let diff = angleToTarget - (enemy.rotation - Math.PI / 2);
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                enemy.rotation += diff * 0.025;

                this.physics.velocityFromRotation(
                    enemy.rotation - Math.PI / 2, enemy.speed * 0.7, enemy.body.velocity
                );
            }

            enemy.healthBar.setPosition(enemy.x, enemy.y - 35);
            enemy.healthBarBg.setPosition(enemy.x, enemy.y - 35);
            enemy.healthBar.width = 40 * (enemy.health / enemy.maxHealth);
        });
    }

    enemyFire(enemy) {
        const rot = enemy.rotation;
        const rightSideAngle = rot;
        const leftSideAngle = rot + Math.PI;
        const forwardAngle = rot - Math.PI / 2;
        const sideOffset = 20;
        const cannonFwd = -5;

        const lf_x = enemy.x + Math.cos(leftSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonFwd;
        const lf_y = enemy.y + Math.sin(leftSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonFwd;
        const rf_x = enemy.x + Math.cos(rightSideAngle) * sideOffset + Math.cos(forwardAngle) * cannonFwd;
        const rf_y = enemy.y + Math.sin(rightSideAngle) * sideOffset + Math.sin(forwardAngle) * cannonFwd;

        this.createBullet(lf_x, lf_y, leftSideAngle, false);
        this.createBullet(rf_x, rf_y, rightSideAngle, false);

        this.createCannonSmoke(lf_x, lf_y, leftSideAngle);
        this.createCannonSmoke(rf_x, rf_y, rightSideAngle);
    }

    bulletHitEnemy(bullet, enemy) {
        createImpactEffect(this, bullet.x, bullet.y, false);
        audioManager.playHit();
        bullet.destroy();
        bullet.alive = false;
        enemy.health -= 25 * (this.damageMultiplier || 1);

        enemy.setTint(0xffffff);
        this.time.delayedCall(100, () => {
            if (enemy.active) enemy.clearTint();
        });

        if (enemy.health <= 0) {
            this.destroyEnemy(enemy);
        }
    }

    bulletHitPlayer(bullet, player) {
        createImpactEffect(this, bullet.x, bullet.y, true);
        audioManager.playHit();
        bullet.destroy();
        bullet.alive = false;
        this.playerHealth -= 10;

        this.cameras.main.flash(200, 255, 0, 0, true);
        player.setTint(0xff0000);
        this.time.delayedCall(150, () => {
            if (player.active) player.clearTint();
        });

        if (this.playerHealth <= 0) {
            this.gameOver();
        }
    }

    shipCollision(player, enemy) {
        this.playerHealth -= 5;
        if (!enemy.isBoss) {
            enemy.health -= 15;
        } else {
            enemy.health -= 5;
            this.playerHealth -= 10; // el boss hace más daño al chocar
        }

        const angle = Math.atan2(player.y - enemy.y, player.x - enemy.x);
        player.body.velocity.x += Math.cos(angle) * 200;
        player.body.velocity.y += Math.sin(angle) * 200;

        if (enemy.health <= 0) this.destroyEnemy(enemy);
        if (this.playerHealth <= 0) this.gameOver();
    }

    destroyEnemy(enemy) {
        const ex = enemy.x;
        const ey = enemy.y;
        const wasBoss = enemy.isBoss;

        enemy.healthBar.destroy();
        enemy.healthBarBg.destroy();
        enemy.destroy();

        if (wasBoss) {
            // Explosión épica del boss con efectos mejorados
            for (let i = 0; i < 5; i++) {
                this.time.delayedCall(i * 200, () => {
                    const ox = ex + Phaser.Math.Between(-40, 40);
                    const oy = ey + Phaser.Math.Between(-40, 40);
                    createBetterExplosion(this, ox, oy, true);
                    audioManager.playExplosion();
                });
            }
            this.cameras.main.shake(800, 0.01);
            this.score += 1000 * this.waveNumber;
            this.bossActive = false;
            this.boss = null;

            this.bossBarBg.setVisible(false);
            this.bossBar.setVisible(false);
            this.bossNameText.setVisible(false);

            this.playerHealth = 100; // solo el boss restaura vida completa

            audioManager.playVictory();

            const victoryMsg = this.add.text(400, 300, '🏆 ¡JEFE DERROTADO! 🏆', {
                fontSize: '32px', fontFamily: 'Arial', color: '#ffd700',
                stroke: '#000000', strokeThickness: 4, fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);
            this.time.delayedCall(3000, () => victoryMsg.destroy());
        } else {
            // Explosión normal mejorada
            createBetterExplosion(this, ex, ey, false);
            audioManager.playExplosion();
            this.score += 100 * this.waveNumber;
        }

        this.enemiesRemaining--;

        if (this.enemiesRemaining <= 0) {
            // Recompensa de monedas
            const coinReward = wasBoss ? 3000 : 1000;
            setCoins(getCoins() + coinReward);
            audioManager.playCoin();

            // Mensaje de recompensa
            const rewardMsg = this.add.text(400, 250, '+' + coinReward + ' 🪙', {
                fontSize: '28px', fontFamily: 'Arial', color: '#ffd700',
                stroke: '#000000', strokeThickness: 3, fontStyle: 'bold'
            }).setOrigin(0.5).setScrollFactor(0).setDepth(300);
            this.tweens.add({
                targets: rewardMsg,
                y: 220,
                alpha: 0,
                duration: 1500,
                ease: 'Quad.easeOut',
                onComplete: () => rewardMsg.destroy()
            });

            this.waveNumber++;
            this.time.delayedCall(2500, () => this.startWave());
        }
    }

    updateUI() {
        this.healthBar.width = 200 * (this.playerHealth / 100);
        if (this.playerHealth > 60) this.healthBar.setFillStyle(0x00cc44);
        else if (this.playerHealth > 30) this.healthBar.setFillStyle(0xffaa00);
        else this.healthBar.setFillStyle(0xff2222);

        this.scoreText.setText('Puntos: ' + this.score);
        this.waveText.setText('Oleada: ' + this.waveNumber);
        this.enemyCountText.setText('Enemigos: ' + this.enemies.countActive());
        this.coinsText.setText('🪙 ' + getCoins());
    }

    cleanupBullets() {
        const now = this.time.now;
        const delta = this.game.loop.delta / 1000;

        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            const bullet = this.playerBullets[i];
            if (!bullet.alive) {
                this.playerBullets.splice(i, 1);
                continue;
            }

            bullet.x += bullet.speedX * delta;
            bullet.y += bullet.speedY * delta;

            const age = (now - bullet.birthTime) / bullet.lifespan;
            bullet.setScale(1.2 - age * 0.8);

            if (now - bullet.birthTime > bullet.lifespan) {
                this.splashEffect(bullet.x, bullet.y);
                bullet.destroy();
                bullet.alive = false;
                this.playerBullets.splice(i, 1);
                continue;
            }

            let hit = false;
            this.enemies.getChildren().forEach(enemy => {
                if (!enemy.active || hit) return;
                const hitDist = enemy.isBoss ? 45 : 28;
                const dist = Phaser.Math.Distance.Between(bullet.x, bullet.y, enemy.x, enemy.y);
                if (dist < hitDist) {
                    hit = true;
                    this.bulletHitEnemy(bullet, enemy);
                }
            });
            if (hit) {
                bullet.alive = false;
                this.playerBullets.splice(i, 1);
            }
        }

        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const bullet = this.enemyBullets[i];
            if (!bullet.alive) {
                this.enemyBullets.splice(i, 1);
                continue;
            }

            bullet.x += bullet.speedX * delta;
            bullet.y += bullet.speedY * delta;

            const age = (now - bullet.birthTime) / bullet.lifespan;
            bullet.setScale(1.2 - age * 0.8);

            if (now - bullet.birthTime > bullet.lifespan) {
                this.splashEffect(bullet.x, bullet.y);
                bullet.destroy();
                bullet.alive = false;
                this.enemyBullets.splice(i, 1);
                continue;
            }

            if (this.player && this.player.active) {
                const dist = Phaser.Math.Distance.Between(bullet.x, bullet.y, this.player.x, this.player.y);
                if (dist < 25) {
                    this.bulletHitPlayer(bullet, this.player);
                    bullet.alive = false;
                    this.enemyBullets.splice(i, 1);
                }
            }
        }
    }

    splashEffect(x, y) {
        // Splash mejorado con ondas concéntricas
        const splash1 = this.add.circle(x, y, 3, 0x88ccff, 0.6);
        this.tweens.add({
            targets: splash1,
            radius: 12,
            alpha: 0,
            duration: 300,
            onComplete: () => splash1.destroy()
        });
        const splash2 = this.add.circle(x, y, 2, 0xaaeeff, 0.4);
        this.tweens.add({
            targets: splash2,
            radius: 8,
            alpha: 0,
            duration: 200,
            delay: 50,
            onComplete: () => splash2.destroy()
        });
    }

    gameOver() {
        this.cameras.main.shake(500, 0.01);
        this.player.setActive(false).setVisible(false);
        audioManager.playGameOver();
        musicManager.stop();

        this.time.delayedCall(1500, () => {
            this.scene.start('GameOverScene', {
                score: this.score,
                wave: this.waveNumber
            });
        });
    }
}

// ===== ESCENA: GAME OVER =====
class GameOverScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameOverScene' });
    }

    create(data) {
        // Mostrar anuncio intersticial cada 3 muertes
        if (typeof showAd === 'function') showAd();

        this.add.rectangle(400, 300, 800, 600, 0x0a0a2a);

        this.add.text(400, 120, '💀 HUNDIDO 💀', {
            fontSize: '48px', fontFamily: 'Arial', color: '#ff4444',
            fontStyle: 'bold', stroke: '#000000', strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(400, 220, 'Puntos: ' + (data.score || 0), {
            fontSize: '32px', fontFamily: 'Arial', color: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(400, 270, 'Oleada alcanzada: ' + (data.wave || 1), {
            fontSize: '24px', fontFamily: 'Arial', color: '#ffdd44'
        }).setOrigin(0.5);

        const retryBtn = this.add.rectangle(400, 380, 220, 60, 0x2d8b4e)
            .setInteractive({ useHandCursor: true });
        this.add.text(400, 380, '🔄 REINTENTAR', {
            fontSize: '24px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);

        retryBtn.on('pointerover', () => retryBtn.setFillStyle(0x3da85e));
        retryBtn.on('pointerout', () => retryBtn.setFillStyle(0x2d8b4e));
        retryBtn.on('pointerdown', () => this.scene.start('GameScene'));

        const menuBtn = this.add.rectangle(400, 460, 220, 60, 0x445566)
            .setInteractive({ useHandCursor: true });
        this.add.text(400, 460, '🏠 MENÚ', {
            fontSize: '24px', fontFamily: 'Arial', color: '#ffffff', fontStyle: 'bold'
        }).setOrigin(0.5);

        menuBtn.on('pointerover', () => menuBtn.setFillStyle(0x556677));
        menuBtn.on('pointerout', () => menuBtn.setFillStyle(0x445566));
        menuBtn.on('pointerdown', () => this.scene.start('MenuScene'));
    }
}

// ===== CONFIGURACION E INICIO DEL JUEGO =====
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#1a6b8a',
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [MenuScene, StoreScene, SkinScene, LobbyScene, MultiGameScene, GameScene, GameOverScene]
};

// Diferir inicialización para que skins-scene.js se cargue primero
function startGame() {
    // Agregar SkinSceneTabbed si existe
    if (typeof SkinSceneTabbed !== 'undefined') {
        config.scene.splice(2, 0, SkinSceneTabbed);
    }
    const game = new Phaser.Game(config);
}

// Iniciar cuando todo esté cargado
if (document.readyState === 'complete') {
    startGame();
} else {
    window.addEventListener('load', startGame);
}
