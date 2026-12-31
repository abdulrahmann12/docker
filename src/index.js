const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");
const { Client } = require("pg");
const os = require("os");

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


// connect to PostgreSQL
const DB_USER = process.env.DB_USER || "root";
const DB_PASSWORD = process.env.DB_PASSWORD || "example";
const PG_HOST = process.env.PG_HOST || "postgres";
const PG_PORT = process.env.PG_PORT || "5432";
const DB_NAME = process.env.DB_NAME || "mydatabase";

const URI = `postgresql://${DB_USER}:${DB_PASSWORD}@${PG_HOST}:${PG_PORT}/${DB_NAME}`;
const pgClient = new Client({
    connectionString: URI,
});
pgClient.connect().then(() => {
    console.log("Connected to PostgreSQL");
}).catch((err) => {
    console.error("Error connecting to PostgreSQL:", err);
});



// connect to MongoDB
// const DB_USER = process.env.DB_USER || "root";
// const DB_PASSWORD = process.env.DB_PASSWORD || "example";
// const MONGO_HOST = process.env.MONGO_HOST || "mongo";
// const MONGO_PORT = process.env.MONGO_PORT || "27017";
// const DB_NAME = process.env.DB_NAME || "mydatabase";

// const URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${MONGO_HOST}:${MONGO_PORT}/${DB_NAME}?authSouccrce=admin`;

// mongoose.connect(URI).then(() => {
//     console.log("Connected to MongoDB");
// }).catch((err) => {
//     console.error("Error connecting to MongoDB:", err);
// });

app.get("/", (req, res) => {
    console.log(`Server is running on ${os.hostname()}`);
    client.set("products", "products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... products...... ");
    res.send('<h1>hello hello !! sdasdsdasdsdasdsdasdsdasdsdasd sdasdsdasdsdasdsdasdsdasdsdasd sdasdsdasdsdasdsdasdsdasd</h1>');

});


app.get("/data", async (req, res) =>{

    const products = await client.get("products");
    res.send(`<h1>hello Abdulrahman Abdulrahman AbdulrahmanAbdulrahman !!</h1> <h2> ${products} </h2>`);
});


app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`));

