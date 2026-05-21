const mongoose = require("mongoose");

async function connectDB() {

    try {

        await mongoose.connect(process.env.DB_URI);

        console.log("MongoDB connected.");

    } catch (error) {

        console.error(error.message);

        process.exit(1);
    }
}

module.exports = connectDB;