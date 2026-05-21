const express = require("express");
const router = express.Router();

const jwt = require("jsonwebtoken");
const User = require("../models/User");


// Create a POST route (e.g., /api/users/register).



// Create a POST route (e.g., /api/users/login).
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password."
            });
        }

        const correctPw = await user.isCorrectPassword(password);

        if (!correctPw) {
            return res.status(400).json({
                message: "Incorrect email or password."
            });
        }

        const token = jwt.sign(
            {
                _id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            token,
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error during login."
        });
    }
});

module.exports = router;