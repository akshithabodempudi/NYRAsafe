const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const DB_PATH = "./database/db.json";

// ================= LOAD DB =================
function readDB() {
    return JSON.parse(fs.readFileSync(DB_PATH));
}

function writeDB(data) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// ================= CONTACTS =================

// Save Contact
app.post("/save-contact", (req, res) => {
    const { number } = req.body;

    let db = readDB();
    db.contacts.push({ number });

    writeDB(db);

    res.json({ message: "Contact Saved" });
});

// Get Contacts
app.get("/get-contacts", (req, res) => {
    let db = readDB();
    res.json(db.contacts);
});

// ================= SOS =================

app.post("/sos", (req, res) => {
    const { lat, lng } = req.body;

    let db = readDB();

    const sosData = {
        location: `${lat}, ${lng}`,
        time: new Date().toLocaleString()
    };

    db.sos.push(sosData);

    writeDB(db);

    console.log("🚨 SOS TRIGGERED");
    console.log("📍 Location:", sosData.location);

    db.contacts.forEach(c => {
        console.log(`📩 Sending alert to ${c.number}`);
    });

    console.log("📞 AI calling control room...");

    res.json({ message: "SOS Sent Successfully" });
});

// ================= FAKE CALL =================

app.post("/fake-call", (req, res) => {
    console.log("📞 Fake AI Call Triggered");
    res.json({ message: "Fake Call Started" });
});

// ================= START =================

app.listen(5000, () => {
    console.log("🚀 Server running at http://localhost:5000");
});