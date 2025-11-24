const express = require("express");
const router = express.Router();
const User = require("../models/User")
const Message = require("../models/Message")

router.get("/:senderId/:receiverId", async (req, res) => {
    const {senderId, receiverId} = req.params;

    // Find the user with sender id
    const sender = await User.findById(senderId).populate("messages");
 
    const messages = sender.messages.filter((msg) => (msg.senderId == senderId && msg.receiverId == receiverId) || (msg.senderId == receiverId && msg.receiverId == senderId));
    console.log(messages)
    messages.sort((a, b) => a.createdAt - b.createdAt)
    res.send(messages);
})

module.exports = router