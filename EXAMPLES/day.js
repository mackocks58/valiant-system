const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());


app.get("/day", (req, res) => {
    let name = req.query.name;
    if(!name) {
        res.send("❌ Please fill this field ");
    }
    else {
        res.send(`Hellow ${name} Your code is awesome 😊😊🔥💗💖🎉🎊✅👋`);
    }
});

app.listen(3000, () => {
    console.log("🔥🔥 Your server is running.............");
});