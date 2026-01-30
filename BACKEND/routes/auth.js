const express = require("express");

const router = express.Router();

router.post("/login", (req, res)=> {
    const {username, password}=req.body;
    if(username==="MICHAEL" && password==="habilu6") {
        res.json({
            success: true,
            message: `Login successful ✅🎉🎊✅. Welcome ${username} 😊`,
            username: username
        });
        
    }
    else {
        res.json({
            success: false,
            message: "Login failed ❌. Invalid Credentials 😒"
        })
    }
})

module.exports = router;