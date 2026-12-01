
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const crypto = require("crypto");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

const rooms = {};

function createCode() {
    let code;

    do {
        code = crypto.randomBytes(3)
            .toString("hex")
            .toUpperCase();
    } while (rooms[code]);

    return code;
}

function sendPlayerList(code) {
    const room = rooms[code];
    if (!room) return;

    io.to(code).emit("playerList", {
        players: room.players.length,
        maxPlayers: 6,
        hostId: room.host,
        started: room.started
    });
}

io.on("connection", socket => {

    // TẠO PHÒNG
    socket.on("createRoom", () => {
        const code = createCode();

        rooms[code] = {
            host: socket.id,
            players: [socket.id],
            started: false
        };

        socket.join(code);

        socket.emit("roomCreated", {
            code,
            players: 1,
            maxPlayers: 6,
            isHost: true
        });

        sendPlayerList(code);
    });

    // THAM GIA PHÒNG
    socket.on("joinRoom", code => {
        code = String(code).trim().toUpperCase();

        const room = rooms[code];

        if (!room) {
            socket.emit("roomError", "Không tìm thấy phòng!");
            return;
        }

        if (room.started) {
            socket.emit("roomError", "Trận đấu đã bắt đầu!");
            return;
        }

        if (room.players.length >= 6) {
            socket.emit("roomError", "Phòng đã đủ 6 người!");
            return;
        }

        if (room.players.includes(socket.id)) {
            socket.emit("roomError", "Bạn đã ở trong phòng!");
            return;
        }

        room.players.push(socket.id);
        socket.join(code);

        socket.emit("roomJoined", {
            code,
            isHost: false
        });

        sendPlayerList(code);
    });

    // CHỦ PHÒNG BẮT ĐẦU TRẬN
    socket.on("startGame", () => {

        let roomCode = null;

        for (const code in rooms) {
            if (rooms[code].players.includes(socket.id)) {
                roomCode = code;
                break;
            }
        }

        if (!roomCode) {
            socket.emit("roomError", "Bạn chưa ở trong phòng!");
            return;
        }

        const room = rooms[roomCode];

        if (room.host !== socket.id) {
            socket.emit("roomError", "Chỉ chủ phòng mới được bắt đầu!");
            return;
        }

        if (room.started) return;

        room.started = true;

        io.to(roomCode).emit("gameStarted", {
            code: roomCode,
            players: room.players.length,
            maxPlayers: 6
        });

        sendPlayerList(roomCode);
    });

    // NGẮT KẾT NỐI
    socket.on("disconnect", () => {

        for (const code in rooms) {
            const room = rooms[code];

            room.players = room.players.filter(
                id => id !== socket.id
            );

            if (room.players.length === 0) {
                delete rooms[code];
                continue;
            }

            // Nếu chủ phòng thoát, chuyển quyền cho người còn lại
            if (room.host === socket.id) {
                room.host = room.players[0];

                io.to(room.host).emit(
                    "roomHost",
                    { isHost: true }
                );
            }

            sendPlayerList(code);
        }
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log("SURVIVAL SHOOTER SERVER");
    console.log("Server running on port " + PORT);
});
