// ===== SERVIDOR MULTIJUGADOR - BATALLA NAVAL =====
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const crypto = require('crypto');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir archivos estáticos
app.use(express.static(__dirname));

// Almacén de salas
const rooms = {};

// Generar código corto de sala
function generateRoomCode() {
    return crypto.randomBytes(3).toString('hex').toUpperCase();
}

// API para crear sala
app.get('/api/create-room', (req, res) => {
    const code = generateRoomCode();
    rooms[code] = {
        players: {},
        bullets: [],
        createdAt: Date.now(),
        state: 'waiting',
        isPublic: false
    };
    res.json({ code });
});

// API para buscar partida pública (matchmaking)
app.get('/api/find-public', (req, res) => {
    // Buscar una sala pública con espacio que esté esperando
    let foundCode = null;
    for (const code in rooms) {
        const room = rooms[code];
        if (room.isPublic && room.state === 'waiting' && Object.keys(room.players).length < 6) {
            foundCode = code;
            break;
        }
    }

    // Si no hay sala pública disponible, crear una nueva
    if (!foundCode) {
        foundCode = generateRoomCode();
        rooms[foundCode] = {
            players: {},
            bullets: [],
            createdAt: Date.now(),
            state: 'waiting',
            isPublic: true
        };

        // Auto-iniciar la partida pública cuando haya 2+ jugadores después de 15s
        setTimeout(() => {
            if (rooms[foundCode] && rooms[foundCode].state === 'waiting') {
                const playerCount = Object.keys(rooms[foundCode].players).length;
                if (playerCount >= 2) {
                    rooms[foundCode].state = 'playing';
                    io.to(foundCode).emit('gameStarted', { players: rooms[foundCode].players });
                }
            }
        }, 15000);
    }

    res.json({ code: foundCode });
});

// API para verificar si sala existe
app.get('/api/room/:code', (req, res) => {
    const code = req.params.code.toUpperCase();
    if (rooms[code]) {
        const playerCount = Object.keys(rooms[code].players).length;
        res.json({ exists: true, players: playerCount });
    } else {
        res.json({ exists: false });
    }
});

// WebSocket
io.on('connection', (socket) => {
    let currentRoom = null;
    let playerId = socket.id;

    // Unirse a una sala
    socket.on('joinRoom', (data) => {
        const code = data.code.toUpperCase();
        if (!rooms[code]) {
            socket.emit('error', { message: 'Sala no encontrada' });
            return;
        }

        const room = rooms[code];
        if (Object.keys(room.players).length >= 6) {
            socket.emit('error', { message: 'Sala llena (máx 6 jugadores)' });
            return;
        }

        currentRoom = code;
        socket.join(code);

        // Registrar jugador
        room.players[playerId] = {
            id: playerId,
            name: data.name || 'Pirata',
            skin: data.skin || 0,
            x: 400 + Math.random() * 1600,
            y: 400 + Math.random() * 1600,
            rotation: 0,
            health: 100,
            score: 0,
            alive: true
        };

        // Notificar a todos en la sala
        io.to(code).emit('playerJoined', {
            player: room.players[playerId],
            players: room.players,
            playerCount: Object.keys(room.players).length
        });

        socket.emit('roomJoined', {
            code,
            playerId,
            players: room.players
        });

        console.log(`Jugador ${data.name} se unió a sala ${code} (${Object.keys(room.players).length} jugadores)`);
    });

    // Actualización de posición del jugador
    socket.on('playerUpdate', (data) => {
        if (!currentRoom || !rooms[currentRoom]) return;
        const player = rooms[currentRoom].players[playerId];
        if (!player) return;

        player.x = data.x;
        player.y = data.y;
        player.rotation = data.rotation;
        player.health = data.health;

        // Enviar a otros jugadores
        socket.to(currentRoom).emit('playerMoved', {
            id: playerId,
            x: data.x,
            y: data.y,
            rotation: data.rotation,
            health: data.health
        });
    });

    // Disparo
    socket.on('playerShoot', (data) => {
        if (!currentRoom || !rooms[currentRoom]) return;

        // Reenviar a todos excepto el que disparó
        socket.to(currentRoom).emit('bulletFired', {
            playerId,
            bullets: data.bullets
        });
    });

    // Jugador recibe daño
    socket.on('playerHit', (data) => {
        if (!currentRoom || !rooms[currentRoom]) return;
        const room = rooms[currentRoom];

        if (room.players[data.targetId]) {
            room.players[data.targetId].health -= data.damage;

            io.to(currentRoom).emit('playerDamaged', {
                targetId: data.targetId,
                health: room.players[data.targetId].health,
                attackerId: playerId
            });

            // Si murió
            if (room.players[data.targetId].health <= 0) {
                room.players[data.targetId].alive = false;
                io.to(currentRoom).emit('playerKilled', {
                    targetId: data.targetId,
                    killerId: playerId
                });

                // Verificar si queda un solo jugador vivo
                const alivePlayers = Object.values(room.players).filter(p => p.alive);
                if (alivePlayers.length <= 1 && Object.keys(room.players).length > 1) {
                    io.to(currentRoom).emit('gameOver', {
                        winner: alivePlayers[0] || null
                    });
                }
            }
        }
    });

    // Iniciar partida
    socket.on('startGame', () => {
        if (!currentRoom || !rooms[currentRoom]) return;
        rooms[currentRoom].state = 'playing';
        io.to(currentRoom).emit('gameStarted', {
            players: rooms[currentRoom].players
        });
    });

    // Desconexión
    socket.on('disconnect', () => {
        if (currentRoom && rooms[currentRoom]) {
            delete rooms[currentRoom].players[playerId];
            io.to(currentRoom).emit('playerLeft', {
                id: playerId,
                players: rooms[currentRoom].players,
                playerCount: Object.keys(rooms[currentRoom].players).length
            });

            // Si la sala quedó vacía, eliminarla
            if (Object.keys(rooms[currentRoom].players).length === 0) {
                delete rooms[currentRoom];
                console.log(`Sala ${currentRoom} eliminada (vacía)`);
            }
        }
    });
});

// Limpiar salas viejas cada 10 minutos
setInterval(() => {
    const now = Date.now();
    for (const code in rooms) {
        if (now - rooms[code].createdAt > 3600000) { // 1 hora
            delete rooms[code];
        }
    }
}, 600000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`\n⚓ BATALLA NAVAL - Servidor Multijugador`);
    console.log(`🌐 Abre en tu navegador: http://localhost:${PORT}`);
    console.log(`📡 Jugadores en la misma red WiFi pueden unirse\n`);
});
