const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(__dirname));

const rooms = {};

function generateRoomCode() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

function getRoomPlayerSummary(room) {
    return Object.values(room.players).map((p) => ({
        id: p.id,
        name: p.name,
        color: p.color || "#38bdf8",
        charId: p.charId || "normal",
        isHost: p.id === room.hostId,
        hp: p.hp,
        maxHp: p.maxHp,
        alive: p.alive
    }));
}


function getAlivePlayerCount(room) {
    return Object.values(room.players).filter((p) => p.alive).length;
}

function broadcastRoomUpdate(roomCode) {
    const room = rooms[roomCode];
    if (!room) return;
    io.to(roomCode).emit("roomUpdated", {
        roomCode,
        players: Object.keys(room.players),
        playerList: getRoomPlayerSummary(room),
        hostId: room.hostId,
        started: room.started,
        difficulty: room.difficulty
    });
}

function handlePlayerLeaveRoom(socket) {
    const roomCode = socket.roomCode;
    if (!roomCode || !rooms[roomCode]) return;

    const room = rooms[roomCode];
    const leavingPlayer = room.players[socket.id];
    const leavingName = leavingPlayer ? leavingPlayer.name : "Người chơi";

    delete room.players[socket.id];
    socket.leave(roomCode);
    socket.roomCode = null;

    const remainingIds = Object.keys(room.players);

    if (remainingIds.length === 0) {
        delete rooms[roomCode];
        console.log(`Đã xóa phòng trống ${roomCode}`);
        return;
    }

    if (room.hostId === socket.id) {
        room.hostId = remainingIds[0];
        io.to(room.hostId).emit("youAreHost");
    }

    if (!room.started) {
        room.difficulty = remainingIds.length;
    }

    io.to(roomCode).emit("playerLeftGame", {
        playerId: socket.id,
        name: leavingName,
        newHostId: room.hostId
    });

    broadcastRoomUpdate(roomCode);

    if (room.started && getAlivePlayerCount(room) === 0) {
        room.started = false;
        io.to(roomCode).emit("onlineMatchEnded", {
            score: room.score,
            reason: "Tất cả người chơi đã ngã xuống!"
        });
    }
}

io.on("connection", (socket) => {
    console.log("Người chơi kết nối:", socket.id);

    socket.on("createRoom", () => {
        if (socket.roomCode) {
            handlePlayerLeaveRoom(socket);
        }

        let roomCode = generateRoomCode();
        while (rooms[roomCode]) {
            roomCode = generateRoomCode();
        }

        rooms[roomCode] = {
            hostId: socket.id,
            started: false,
            difficulty: 1,
            score: 0,
            time: 0,
            players: {
                [socket.id]: {
                    id: socket.id,
                    name: "Người chơi 1",
                    color: "#38bdf8",
                    charId: "normal",
                    x: 0,
                    y: 0,
                    angle: 0,
                    hp: 10,
                    maxHp: 10,
                    alive: true,
                    reviveProgress: 0,
                    barrels: 1,
                    shieldType: null,
                    juiceActive: false,
                    godMode: false,
                    iceCastle: false,
                    coins: 0,
                    supportCards: {},
                    lastUpdate: Date.now()
                }


            }
        };

        socket.join(roomCode);
        socket.roomCode = roomCode;

        socket.emit("roomCreated", {
            roomCode,
            players: Object.keys(rooms[roomCode].players),
            playerList: getRoomPlayerSummary(rooms[roomCode]),
            hostId: socket.id,
            difficulty: rooms[roomCode].difficulty
        });
    });

    socket.on("joinRoom", (rawCode) => {
        const roomCode = String(rawCode || "").trim().toUpperCase();
        const room = rooms[roomCode];

        if (!room) {
            socket.emit("roomError", "Không tìm thấy phòng!");
            return;
        }
        if (room.started) {
            socket.emit("roomError", "Trận đấu đã bắt đầu, không thể vào!");
            return;
        }
        const currentCount = Object.keys(room.players).length;
        if (currentCount >= 6) {
            socket.emit("roomError", "Phòng đã đầy (tối đa 6 người)!");
            return;
        }
        if (socket.roomCode) {
            handlePlayerLeaveRoom(socket);
        }

        const playerIndex = currentCount + 1;
        room.players[socket.id] = {
            id: socket.id,
            name: `Người chơi ${playerIndex}`,
            color: "#22c55e",
            charId: "normal",
            x: 0,
            y: 0,

            angle: 0,
            hp: 10,
            maxHp: 10,
            alive: true,
            reviveProgress: 0,
            barrels: 1,
            shieldType: null,
            juiceActive: false,
            godMode: false,
            iceCastle: false,
            lastUpdate: Date.now()
        };

        room.difficulty = Object.keys(room.players).length;
        socket.join(roomCode);
        socket.roomCode = roomCode;

        socket.emit("roomJoined", {
            roomCode,
            players: Object.keys(room.players),
            playerList: getRoomPlayerSummary(room),
            hostId: room.hostId,
            difficulty: room.difficulty
        });

        broadcastRoomUpdate(roomCode);
    });

    socket.on("leaveRoom", () => {
        handlePlayerLeaveRoom(socket);
    });

    socket.on("setRoomDifficulty", (rawDiff) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || room.started || room.hostId !== socket.id) return;
        room.difficulty = Math.min(6, Math.max(1, Math.round(Number(rawDiff) || 1)));
        broadcastRoomUpdate(roomCode);
    });

    socket.on("updateOnlineProfile", ({ name, color, charId }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.players[socket.id]) return;
        const p = room.players[socket.id];
        if (typeof name === "string" && name.trim()) p.name = name.trim().slice(0, 16);
        if (typeof color === "string" && /^#[0-9a-fA-F]{6}$/.test(color)) p.color = color;
        if (typeof charId === "string" && charId) p.charId = charId;
        broadcastRoomUpdate(roomCode);
    });

    socket.on("startGame", () => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || room.hostId !== socket.id) return;

        room.started = true;
        room.score = 0;
        room.time = 0;
        const playerCount = Math.min(6, Math.max(1, Object.keys(room.players).length));
        room.difficulty = Math.min(6, Math.max(1, Number(room.difficulty) || playerCount));

        let idx = 0;
        for (const pid of Object.keys(room.players)) {
            const p = room.players[pid];
            const angle = (Math.PI * 2 * idx) / playerCount;
            p.x = Math.cos(angle) * 80;
            p.y = Math.sin(angle) * 80;
            p.hp = 10;
            p.maxHp = 10;
            p.alive = true;
            p.coins = 0;
            p.supportCards = {};

            p.reviveProgress = 0;

            idx++;
        }

        io.to(roomCode).emit("gameStarted", {
            roomCode,
            hostId: room.hostId,
            difficulty: room.difficulty,
            players: room.players
        });
    });

    socket.on("playerState", (data) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;

        const p = room.players[socket.id];
        const now = Date.now();
        const dt = Math.max(0.016, (now - p.lastUpdate) / 1000);

        const nx = Number(data.x) || 0;
        const ny = Number(data.y) || 0;
        const dist = Math.hypot(nx - p.x, ny - p.y);
        if (dist <= 2200 * dt + 350) {
            p.x = nx;
            p.y = ny;
        }
        p.angle = Number(data.angle) || 0;
        p.maxHp = Math.min(50000, Math.max(10, Number(data.maxHp) || 10));
        p.hp = Math.min(p.maxHp, Math.max(0, Number(data.hp) || 0));


        p.alive = Boolean(data.alive) && p.hp > 0;
        p.barrels = Math.min(6, Math.max(1, Number(data.barrels) || 1));
        p.shieldType = data.shieldType || null;
        p.juiceActive = Boolean(data.juiceActive);
        p.godMode = Boolean(data.godMode);
        p.iceCastle = Boolean(data.iceCastle);
        p.lastUpdate = now;

        socket.to(roomCode).emit("remotePlayerState", {
            id: socket.id,
            name: p.name,
            color: p.color || "#22d3ee",
            charId: p.charId || "normal",
            x: p.x,
            y: p.y,

            angle: p.angle,
            hp: p.hp,
            maxHp: p.maxHp,
            alive: p.alive,
            reviveProgress: p.reviveProgress,
            barrels: p.barrels,
            shieldType: p.shieldType,
            juiceActive: p.juiceActive,
            godMode: p.godMode,
            iceCastle: p.iceCastle
        });

        if (getAlivePlayerCount(room) === 0) {
            room.started = false;
            io.to(roomCode).emit("onlineMatchEnded", {
                score: room.score,
                reason: "Cả đội đã bị tiêu diệt!"
            });
        }
    });

    socket.on("playerShoot", (payload) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;
        socket.to(roomCode).emit("remotePlayerShoot", {
            playerId: socket.id,
            bullets: Array.isArray(payload.bullets) ? payload.bullets.slice(0, 12) : []
        });
    });

    socket.on("playerSkillFx", (fx) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;
        socket.to(roomCode).emit("remoteSkillFx", {
            playerId: socket.id,
            fx
        });
    });

    socket.on("reviveTick", ({ targetId, delta }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;

        const rescuer = room.players[socket.id];
        const target = room.players[targetId];
        if (!rescuer || !target || !rescuer.alive || target.alive) return;

        const REVIVE_RANGE = 500;
        const REVIVE_TIME = 10;

        const d = Math.hypot(rescuer.x - target.x, rescuer.y - target.y);
        if (d <= REVIVE_RANGE) {
            const safeDelta = Math.min(0.25, Math.max(0, Number(delta) || 0));
            target.reviveProgress = Math.min(REVIVE_TIME, (target.reviveProgress || 0) + safeDelta);

            io.to(roomCode).emit("reviveProgressUpdate", {
                targetId,
                progress: target.reviveProgress,
                required: REVIVE_TIME
            });

            if (target.reviveProgress >= REVIVE_TIME) {
                target.alive = true;
                target.hp = Math.max(10, target.maxHp);
                target.reviveProgress = 0;


                io.to(roomCode).emit("playerRevived", {
                    targetId,
                    targetName: target.name,
                    rescuerName: rescuer.name,
                    hp: target.hp,
                    maxHp: target.maxHp
                });
            }
        }
    });

    socket.on("reviveReset", ({ targetId }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;
        const target = room.players[targetId];
        if (target && !target.alive && target.reviveProgress > 0) {
            target.reviveProgress = 0;
            io.to(roomCode).emit("reviveProgressUpdate", {
                targetId,
                progress: 0,
                required: 10
            });
        }
    });

    socket.on("clientScoreSync", (rawScore) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;

        const incoming = Number(rawScore) || 0;
        if (incoming > room.score) {
            room.score = incoming;
            io.to(roomCode).emit("teamScoreUpdate", { score: room.score });
        }
    });


    socket.on("worldSync", (worldData) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || room.hostId !== socket.id) return;

        room.score = Math.max(room.score, Number(worldData.score) || 0);
        room.time = Number(worldData.time) || room.time;
        socket.to(roomCode).emit("worldStateUpdate", {
            score: room.score,
            time: room.time,
            enemies: worldData.enemies || [],
            bosses: worldData.bosses || [],
            enemyBullets: worldData.enemyBullets || [],
            chests: worldData.chests || [],
            groundCoins: worldData.groundCoins || [],
            witchMarks: worldData.witchMarks || [],
            enemyMeteors: worldData.enemyMeteors || [],
            fortressTurrets: worldData.fortressTurrets || [],
            fortressLasers: worldData.fortressLasers || [],
            lightningWalls: worldData.lightningWalls || [],
            ninjaClones: worldData.ninjaClones || [],
            bossSpawned: worldData.bossSpawned || null,
            sansBoss: worldData.sansBoss || null,
            sansArena: worldData.sansArena || null,
            babyDragons: worldData.babyDragons || [],
            dragonPortals: worldData.dragonPortals || [],
            dragonEffects: worldData.dragonEffects || [],
            dragonDeathCutscene: worldData.dragonDeathCutscene || null
        });

    });


    socket.on("clientDamageEnemy", (data) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;
        io.to(room.hostId).emit("hostApplyEnemyDamage", {
            fromId: socket.id,
            ...data
        });
    });

    socket.on("clientDamageBoss", (data) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;
        io.to(room.hostId).emit("hostApplyBossDamage", {
            fromId: socket.id,
            ...data
        });
    });

    socket.on("bossDefeatedReward", () => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || room.hostId !== socket.id) return;
        socket.to(roomCode).emit("openTeamBossReward");
    });


    socket.on("clientDamageSans", (data) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;
        io.to(room.hostId).emit("hostApplySansDamage", {
            fromId: socket.id,
            ...data
        });
    });
    socket.on("clientOpenChest", (chestId) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started) return;
        io.to(room.hostId).emit("hostCollectChest", {
            fromId: socket.id,
            chestId
        });
    });

    socket.on("coinPickedUp", ({ coinId }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !coinId) return;
        socket.to(roomCode).emit("coinRemoved", { coinId });
    });

    socket.on("clientPauseState", ({ paused, reason }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;

        if (!room.pausedPlayers) room.pausedPlayers = {};
        if (paused) {
            room.pausedPlayers[socket.id] = {
                id: socket.id,
                name: room.players[socket.id].name,
                reason: reason || "đang làm việc khác"
            };
        } else {
            delete room.pausedPlayers[socket.id];
        }

        // Gửi riêng cho từng người: chỉ tính những người KHÁC đang tạm dừng
        for (const pid of Object.keys(room.players)) {
            const otherPausers = Object.values(room.pausedPlayers).filter((p) => p.id !== pid);
            io.to(pid).emit("teamPauseUpdate", {
                isPaused: otherPausers.length > 0,
                pauserName: otherPausers[0]?.name || "",
                reason: otherPausers[0]?.reason || ""
            });
        }
    });

    socket.on("onlineVictory", (data) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || room.hostId !== socket.id) return;
        room.score = Math.max(room.score, Number(data?.score) || room.score);
        socket.to(roomCode).emit("onlineMatchVictory", {
            score: room.score
        });
    });

    socket.on("continueEndless", () => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || room.hostId !== socket.id) return;
        socket.to(roomCode).emit("onlineEndlessContinued");
    });


    socket.on("supportCardSync", ({ coins, supportCards }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;

        const p = room.players[socket.id];
        const safeCoins = Math.max(0, Math.floor(Number(coins) || 0));
        p.coins = safeCoins;
        if (supportCards && typeof supportCards === "object") {
            p.supportCards = { ...supportCards };
        }
    });

    socket.on("buySupportCard", ({ cardId, price, maxStacks }) => {
        const roomCode = socket.roomCode;
        const room = rooms[roomCode];
        if (!room || !room.started || !room.players[socket.id]) return;

        const p = room.players[socket.id];
        const cleanPrice = Math.max(1, Math.floor(Number(price) || 0));
        const currentCount = Number(p.supportCards?.[cardId] || 0);

        if (p.coins < cleanPrice) {
            socket.emit("supportCardPurchaseResult", {
                ok: false,
                reason: "Không đủ xu trên máy chủ!",
                coins: p.coins,
                supportCards: p.supportCards
            });
            return;
        }
        if (maxStacks && currentCount >= maxStacks) {
            socket.emit("supportCardPurchaseResult", {
                ok: false,
                reason: "Thẻ đã đạt giới hạn cộng dồn!",
                coins: p.coins,
                supportCards: p.supportCards
            });
            return;
        }

        p.coins -= cleanPrice;
        p.supportCards[cardId] = currentCount + 1;

        socket.emit("supportCardPurchaseResult", {
            ok: true,
            cardId,
            coins: p.coins,
            supportCards: p.supportCards
        });
    });

    socket.on("disconnect", () => {
        console.log("Người chơi thoát:", socket.id);
        handlePlayerLeaveRoom(socket);
    });

});

server.listen(PORT, () => {
    console.log("Server đang chạy tại cổng " + PORT);
});
