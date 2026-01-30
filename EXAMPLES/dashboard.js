const express = require("express");
const app = express();
const cors = require("cors");


app.use(cors()); // 👈 HII NDIO FIX 🔥


app.use((req, res, next) => {
    console.log("✅🎉 Hey I have passed to the seccurity guard 😂😂😂");
    next();
});

app.get("/dashboard", (req, res ) => {

    const name = req.query.name; // 👈 data kutoka frontend
    if(name=="MICHAEL") {
        res.send("Hellow 👋 Valiant Your server is running very smooth 😊💖🔥✅💖💖💖🎊🎉");
    }
    else {
        res.send("failed Shame on you 😂😒😒");
    }
});

app.listen(3000, () => {
    console.log(" 🎊🎉💖😊 server is running..............");
});