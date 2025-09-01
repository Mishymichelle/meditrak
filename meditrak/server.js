const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // serve static files

// MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // change if needed
  password: "Shelly001!",       // change if needed
  database: "meditrak"
});

db.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL");
});

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Register
app.post("/register", (req, res) => {
  const { username, password, role, fullName } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ success: false, message: "Missing fields" });
  }

  db.query(
    "INSERT INTO users (username, password, role, fullName) VALUES (?, ?, ?, ?)",
    [username, password, role, fullName || null],
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res.json({ success: false, message: "Username already exists" });
        }
        return res.json({ success: false, message: "DB Error", error: err });
      }
      res.json({ success: true, message: "User registered successfully" });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE username = ? AND password = ?",
    [username, password],
    (err, results) => {
      if (err) return res.json({ success: false, message: "DB Error" });

      if (results.length > 0) {
        res.json({ success: true, user: results[0] });
      } else {
        res.json({ success: false, message: "Invalid username or password" });
      }
    }
  );
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
