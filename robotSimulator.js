const axios = require("axios");

let battery = 100;


function generateDust() {
    return Math.floor(Math.random() * 4000);
}


function generateWifi() {
    return -30 - Math.floor(Math.random() * 40);
}


async function sendData() {
    const dust = generateDust();
    const wifi = generateWifi();

    if (battery > 0) battery -= 1;
    else battery = 100; 

    const cleaner = dust > 2000 ? 1 : 0;
    const status = cleaner ? "CLEANING" : "SCANNING";

    const robotData = {
        dust,
        battery: Math.floor(battery),
        wifi,
        cleaner,
        status
    };

    try {
        
        const res = await axios.post(
            "http://localhost:3000/data",
            robotData,
            { headers: { "Content-Type": "application/json" } }
        );
        console.log("✅ Data sent:", robotData);
    } catch (err) {
        console.log("🚨 Server not reachable!");
        if (err.response) console.log("Response:", err.response.data);
        else if (err.code) console.log("Error code:", err.code);
        else console.log(err.message);
    }
}


setInterval(sendData, 2000);