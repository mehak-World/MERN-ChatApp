const express = require("express");
const app = express();
require("dotenv").config();
const port = process.env.PORT;
const dbConnect = require("./config/dbConfig");
const authRouter = require("./routes/auth.js");
const userRouter = require("./routes/user.js");
const cors = require("cors");
const http = require("http");
const Message = require("./models/Message.js")
const User = require("./models/User.js")
const messageRouter = require("./routes/message.js")

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST"]
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routers
app.use("/auth", authRouter);
app.use("/users", userRouter);
app.use("/messages", messageRouter)

// Create HTTP Server
const server = http.createServer(app);

// Proper socket.io initialization WITH CORS
const io = require("socket.io")(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Connect to DB
dbConnect()
  .then(() => console.log("DB connected"))
  .catch(err => console.log(err?.message));

// SOCKET LOGIC
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room 
  socket.on("join", (userId) => {
    socket.join(userId);
  });

  // Send message
  socket.on("sendMessage",async (msg) => {
    // Save the msg in the database

    const newMsg = new Message(msg);
    newMsg.save();

    // Get the receiver id
    const recId = msg.receiverId;
    const senderId = msg.senderId;

    // Find the users with the recId and the senderId
    const sender = await User.findById(senderId);
    const receiver = await User.findById(recId);

    // Add this msg to their messages
    sender.messages.push(newMsg);
    receiver.messages.push(newMsg);

    await sender.save();
    await receiver.save();

    io.to(msg.receiverId).emit("newMessage", msg);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Start server
server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
