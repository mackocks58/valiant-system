const express = require("express");
const app = express();
const cors = require("cors");
const jwt = require("jsonwebtoken");

app.use(cors());
app.use(express.json());


app.post("/login", (req, res) => {
    const {username, password}= req.body;
    if(username==="MICHAEL66" && password==="habilu6") {
        const token = jwt.sign(
            {username: username},
            "SECRET_KEY",
            {expiresIn: "10s"}
        )
        res.json({
            success: true,
            message: `Login successful ✅🎊🎉💖👋. Welcome ${username} 😊😊 your token : ${token}`,
            token: token
        });
    }
    else if(!username||!password) {
        res.json({
            success: false,
            message: "❌ Please fill all fields"
        });
    }
    else {
        res.json({
            success: false,
            message: "❌ Login failed . Invalid Credentials"
        });
    }
})

app.listen(3000, ()=> {
    console.log("🔥🎉🎊💖 Your server is running.............");
});