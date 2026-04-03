const express = require("express");
const cors = require("cors");
const http = require("http");
const mongoose = require("mongoose");
const { Server } = require("socket.io");

const authRoutes = require("./routes/auth");
const Note = require("./models/Note");

const app = express();
app.use(cors());
app.use(express.json());

// 👉 MongoDB (comment if not installed)
// mongoose.connect("mongodb://127.0.0.1:27017/codenconnect");

app.use("/api/auth", authRoutes);

// ✅ NOTES API
app.post("/notes", async (req, res) => {
  const note = new Note({ text: req.body.text });
  await note.save();
  res.send(note);
});

app.get("/notes", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// ✅ AI API (FAKE if no API key)
app.post("/ai", async (req, res) => {
  const msg = req.body.message;
  res.json({ reply: "AI Reply: " + msg });
});

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// ✅ CHAT
io.on("connection", (socket) => {
  socket.on("chat message", (msg) => {
    socket.broadcast.emit("chat message", msg);
  });
});

server.listen(5000, () => console.log("Server running on port 5000"));