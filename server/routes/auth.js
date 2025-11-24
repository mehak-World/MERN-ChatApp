const express = require("express")
const router = express.Router();
const jwt = require("jsonwebtoken")
const User = require("../models/User")
const bcrypt = require('bcrypt');
require("dotenv").config();

// Sign up route
router.post("/register", async (req, res)  => {
    const {fullName, email, password} = req.body;

    if(!email || !password) return;
    console.log(req.body)
    const saltRounds = 10;
    bcrypt.hash(password, saltRounds, async function(err, hash) {
        const user = new User({name: fullName, email: email, password: hash});
        await user.save();
        console.log(user)
        let token = jwt.sign({user: user}, process.env.JWT_SECRET);
        res.send({token: token, email, fullName, id: user._id});
    });
})

// Login route
router.post("/login", async (req, res) => {
    const {email, password} = req.body;
    console.log(req.body)
    if(!email || !password) return;

    // Find the user with that email
    const user = await User.findOne({email: email})
    console.log(user)
    if(!user){
        res.status(400).send("An error occured")
    }

    // See if the passwords match
    bcrypt.compare(password, user.password, (err, result) => {
        console.log(result)
        if(result){
            // Passwords match
            let token = jwt.sign({user: user}, process.env.JWT_SECRET);
            res.send({token: token, email, fullName: user?.fullName,  id: user._id});
        }
        else{
            res.status(400).send("An error occured during authentication")
        }
    })
})

module.exports = router