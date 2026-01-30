const express = require("express");

const app= express();

app.use((req, res, next) => {
    const username= "MICHAEL HABILU";
    next();
});

module.exports= app;