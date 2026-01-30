const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const app = express();

app.use(cors());
app.use(express.json());

app.post("/cbr", (req, res) => {
    const {username, password} = req.body;
    if(username==="MICHAEL" && password==="HABILU66") {
        const token= jwt.sign(
            {username: username},
            "SECRET_KEY",
            {expiresIn:"20s"}

        )
        res.json({
            success: true,
            message: `Login successful ✅🎉🎊😊. Welcome ${username}
            Your token is ${token}`,
            token: token
        });
    }
    else {
        res.json({
            success: false,
            message: "❌ Login failed . Invalid Credentials"
        });
    }
});

app.listen(3000, ()=> {
    console.log("Your jwt 🔥🔥🔥🔥 server is Running..........");
});

