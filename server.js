// DEPENDENCIES

const express = require("express");
app = express();

require("dotenv").config();
const port = process.env.PORT;

// MIDDLEWARE


// ROUTES
app.get("/", (req, res)=>{
    res.send("Server is running!")
});


// PORT
app.listen(port, ()=>{
    console.log(`Server is running on http://localhost:${port}.`);
})