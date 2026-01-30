const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log("✅🎉 Hey I have passed to the seccurity guard 😂😂😂");
    next();
});



app.listen(3000, () => {
    console.log("Running........");
});