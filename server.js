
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
        code = crypto.randomBytes(3).toString("hex").toUpperCase();
    } while (rooms[code]);
    return code;
}

io.on("connection", socket => {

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
            maxPlayers: 6
        });
    });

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

        room.players.push(socket.id);
        socket.join(code);

        io.to(code).emit("playerList", {
            players: room.players.length,
            maxPlayers: 6
        });

        socket.emit("roomJoined", { code });
    });

    socket.on("disconnect", () => {
        for (const code in rooms) {
            const room = rooms[code];

            room.players = room.players.filter(id => id !== socket.id);

            if (room.players.length === 0) {
                delete rooms[code];
            } else {
                io.to(code).emit("playerList", {
                    players: room.players.length,
                    maxPlayers: 6
                });
            }
        }
    });
});

const PORT = process.env.PORT || 3000;  server.listen(PORT, () => {
    console.log("SURVIVAL SHOOTER SERVER");
    console.log("http://localhost:3000");
});
