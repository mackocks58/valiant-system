const express = require("express");
const app = express();
const cors = require("cors");

// 🔹 middleware
app.use(cors());       // ruhusu frontend yoyote ku-access
app.use(express.json()); // ruhusu req.body

app.get("/index", (req, res) => {
    res.send("Hello valiant you are loved by Michael 💖😊🔥✅");
} );

app.listen(3000, () => {
    console.log("server is running......");
});