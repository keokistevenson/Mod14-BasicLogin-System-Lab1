const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function registerUser(req, res) {
    try {
        const { username, email, password } = req.body;

        const user = await User.create({
            username,
            email,
            password
        });

        res.status(201).json({
            message: "User created successfully.",
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "Username or email already exists."
            });
        }

        res.status(400).json({
            message: error.message
        });
    }
}

async function loginUser(req, res) {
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
}

module.exports = {
    registerUser,
    loginUser
};