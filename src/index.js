const express = require("express");


const PORT = process.env.PORT || 4000;
const app = express();


app.get("/", (req, res) => {
    res.send('<h1>Welcome to my server</h1><p>This is a simple Express.js server.</p><p>Feel free to explore and modify the code as needed.</p> ');
});


app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`));

