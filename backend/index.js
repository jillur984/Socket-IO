const express = require('express');
const dotenv = require("dotenv");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const app = express();
const server = http.createServer(app);
app.use(cors());

const PORT = process.env.PORT;

const socketIO = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

let users = [];

socketIO.on("connection", (socket) => {
  console.log(`⚡: ${socket.id} user just connected!`);

  socket.on("message", (data) => {
    socketIO.emit("messageResponse", data);
  });

//   socket.on("newUser", (data) => {
//     users.push(data);
//     socketIO.emit("newUserResponse", users);
//   });

socket.on('newUser', (data) => {
  users.push({
    userName: data.userName,
    socketID: socket.id,
  });

  socketIO.emit('newUserResponse', users);
});

  socket.on("disconnect", () => {
    console.log("🔥: A user disconnected");
    users = users.filter((u) => u.socketID !== socket.id);
    socketIO.emit("newUserResponse", users);
  });
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello world" });
});

server.listen(PORT, () => {
  console.log(`Server listening on ${PORT}`);
});
