const express = require("express");
const middlewareVerify= require("../middleware/auth");

const router= express.Router();


router.get("/dashboard", middlewareVerify, (req, res) => {
    res.json({message:`Logged In successful . Your name is your Id that assisted you to pass throught our Middleware 😊🎊🎉✅`});
});

module.exports= router;