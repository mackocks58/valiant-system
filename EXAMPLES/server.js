const express = require("express");
const app = express();
const cors = require("cors");

app.use(cors());
app.use(express.json());

app.post("/page", (req, res) => {
    res.json({message: "Welcome Michael 🔥🎊🎉✅✅✅✅"});
});

app.listen(3000, () => {
    console.log("🔥🔥🔥🔥🎉✅✅✅✅ Running............");
});