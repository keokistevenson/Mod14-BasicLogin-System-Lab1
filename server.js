// DEPENDENCIES

const express = require("express");
const app = express();

require("dotenv").config();
const port = process.env.PORT || 3001;
const connectDB = require("./db/connection");
const basicRoutes =require("./routes/basicRoutes");

// MIDDLEWARE
app.use(express.json());  // Necessary to automatically parse JSON into JavaScript object and place it in req.body
app.use(express.urlencoded({ extended: true })); // Used for old school HTML form submissions. Content-Type: application/x-www-form-urlencoded

// DATABASE

connectDB();

// ROUTES
app.use("/api/users", basicRoutes);


app.get("/", (req, res)=>{
    res.send("Server is running!")
});


// PORT
app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}.`);
})