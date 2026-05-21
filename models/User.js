
// Import/load mongoose library
// import { Schema, model } from "mongoose";  // Same thing. Import only what you need.
// import bcrypt from "bcrypt";
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

// Define the User schema
const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, 'username is required.'],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required.'],
        match: [/.+@.+\..+/, "Must match an email address!"],
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, 'Password is required.'],
        minlength: [8, 'Password must be at least 8 characters.']
    },
});

// Set up pre-save middleware to create password
userSchema.pre("save", async function (next) {
    try {
        if (this.isNew || this.isModified("password")) {
            const saltRounds = 10;
            this.password = await bcrypt.hash(this.password, saltRounds);
        }

        next();
    } catch (error) {
        next(error);
    }
});

// Compare the incoming password with the hashed password
userSchema.methods.isCorrectPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

// Create the User model
const User = mongoose.model("User", userSchema);
module.exports = User;

// Mixing them can create weird issues unless you really understand Node module interoperability.
// if you start with require(), then end with  module.exports → CommonJS
// if you start with import, then end with export default → ES Modules (ESM)