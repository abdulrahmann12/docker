const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");

const PORT = process.env.PORT || 4000;
const app = express();

// connect to Redis

const R_HOST = process.env.REDIS_HOST || "redis";
const R_PORT = process.env.REDIS_PORT || 6379;
const client  = redis.createClient({
    url: `redis://${R_HOST}:${R_PORT}`
});

client.on("error", (err) => {
    console.error("Redis connection error:", err);
});
client.on("connect", () => {
    console.log("Connected to Redis");
});

client.connect();


// connect to MongoDB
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
    
    client.set("products", "products......");
    res.send('<h1>hello hello !! sdasd</h1>');

});


app.get("/data", async (req, res) =>{

    const products = await client.get("products");
    res.send(`<h1>hello hello !!</h1> <h2> ${products} </h2>`);
});


app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`));

