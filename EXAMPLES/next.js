const express = require("express");
const server = express();
const cors = require("cors");

server.use(cors());
server.use(express.json());

server.get("/next", (req, res) => {
    const name = req.query.name;
    const phone = req.query.phone;
    if((phone=="0787088410") && name=="MICHAEL") {
        res.send("Success ✅✅✅🎉🎊💖😊🔥💗");
    }
    else if(!name || !phone) {
        res.send("❌ Please fill all fields");
    }
    else if((phone=="0787088410") && (name!="MICHAEL")) {
        res.send("❌ Access Denied Incorrect Name");
    }
    else if((phone!="0787088410") && (name=="MICHAEL")) {
        res.send("❌ Access Denied Invalid Phone");
    }
    else {
        res.send("❌ Access Denied Invalid credentials Phone and Name");
    }
});

server.listen(3000, () => {
    console.log("🔥🔥🔥 Server is running..................");
});

