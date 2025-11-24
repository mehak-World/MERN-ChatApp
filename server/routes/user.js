const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Fetch all the users from the database
router.get("/", async (req, res) => {
  const users = await User.find();
  res.send(users);
});

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log(authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    console.log(token);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded.user; // attach user info to request
    next(); // move to next middleware/route
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

// Get profile info
router.get("/getProfileInfo", verifyToken, async (req, res) => {
  const user = await User.findById(req.user._id);
  res.send({ bio: user.bio, name: user.name });
});

// Route to update profile
router.post("/update", verifyToken, async (req, res) => {
  try {
    const { name, bio } = req.body;
    const user = req.user;

    // Update the user
    const newUser = await User.findByIdAndUpdate(
      user._id,
      { name, bio },
      { new: true }
    );
    res.status(200).send(newUser);
  } catch (err) {
    res.status(500).send("Error occured while updating profile");
  }
});

module.exports = router;
