const express = require("express");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 4000;
const app = express();

const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "example";
const DB_HOST = process.env.DB_HOST || "mongo";
const DB_PORT = process.env.DB_PORT || "27017";
const DB_NAME = process.env.DB_NAME || "mydatabase";

const URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}?authSouccrce=admin`;

mongoose.connect(URI).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Error connecting to MongoDB:", err);
});


app.get("/", (req, res) => {
    res.send('<h1>Welcome to my server</h1><p>This is a simple Express.js server.</p><p>Feel free to explore and modify the code as needed.</p> ');
});

app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`));

