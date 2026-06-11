const express = require("express");
const cors = require("cors");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "collegeHackathonSecretKey";
const USERS_FILE = path.join(__dirname, "users.json");


if (!fs.existsSync(USERS_FILE)) fs.writeFileSync(USERS_FILE, JSON.stringify([]));


let robotData = {
    dust: 500,
    battery: 100,
    wifi: -45,
    cleaner: 0,
    status: "SCANNING"
};


setInterval(() => {
    robotData.dust = Math.floor(Math.random() * 4000);
    robotData.wifi = -40 - Math.floor(Math.random() * 40);

    if (robotData.dust > 2000) robotData.status = "CLEANING";
    else robotData.status = "SCANNING";

    if (robotData.status === "CLEANING") {
        robotData.battery -= 1;
        robotData.cleaner = 1;
    } else {
        robotData.battery -= 0.3;
        robotData.cleaner = 0;
    }

    if (robotData.battery < 0) {
        robotData.battery = 0;
        robotData.status = "SHUTDOWN";
    }
}, 2000);


app.post("/signup", async (req, res) => {
    const { username, password, phone } = req.body;
    if (!username || !password || !phone) return res.status(400).json({ message: "All fields required" });

    let users = JSON.parse(fs.readFileSync(USERS_FILE));
    if (users.find(u => u.username === username)) return res.status(400).json({ message: "User exists" });

    const hashedPassword = await bcrypt.hash(password, 8);
    const otp = Math.floor(100000 + Math.random() * 900000);

    users.push({ username, password: hashedPassword, phone, verified: false, otp });
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

    console.log("OTP for", username, ":", otp);
    res.json({ message: "OTP generated. Check terminal." });
});

app.post("/verify-otp", (req, res) => {
    const { username, otp } = req.body;
    let users = JSON.parse(fs.readFileSync(USERS_FILE));
    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).json({ message: "User not found" });

    if (user.otp == otp) {
        user.verified = true;
        user.otp = null;
        fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
        return res.json({ message: "Verified" });
    }
    res.status(400).json({ message: "Invalid OTP" });
});

app.post("/login", async (req, res) => {
    const { username, password } = req.body;
    let users = JSON.parse(fs.readFileSync(USERS_FILE));
    const user = users.find(u => u.username === username);

    if (!user) return res.status(400).json({ message: "User not found" });
    if (!user.verified) return res.status(400).json({ message: "Not verified" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign({ username }, SECRET, { expiresIn: "2h" });
    res.json({ token });
});


function authenticateToken(req, res, next) {
    const header = req.headers["authorization"];
    const token = header && header.split(" ")[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}


app.get("/data", authenticateToken, (req, res) => {
    res.json(robotData);
});

app.post("/data", (req, res) => {
    const data = req.body;
    robotData = { ...robotData, ...data }; 
    res.json({ message: "Data received" });
});


app.get("/ai-monitor", authenticateToken, (req, res) => {
    let insights = [];
    let healthScore = 100;
    let status = "Optimal";

    if (robotData.battery < 20) { insights.push("Battery critically low"); healthScore -= 40; status = "Critical"; }
    else if (robotData.battery < 50) { insights.push("Battery below optimal"); healthScore -= 20; status = "Warning"; }

    if (robotData.dust > 3000) { insights.push("Extreme dust level"); healthScore -= 30; }
    else if (robotData.dust > 2000) { insights.push("High dust detected"); healthScore -= 15; }

    if (robotData.wifi < -70) { insights.push("Weak WiFi signal"); healthScore -= 20; }

    if (robotData.status === "SHUTDOWN") { insights.push("Robot shutdown"); healthScore -= 50; status = "Offline"; }

    if (healthScore < 0) healthScore = 0;

    res.json({ healthScore, status, insights });
});

app.get("/", (req, res) => res.sendFile(path.join(__dirname, "../Dashboard/login.html")));


app.use(express.static(path.join(__dirname, "../Dashboard")));


app.listen(3000, "0.0.0.0", () => {
    console.log("🚀 Server running at http://0.0.0.0:3000");
});