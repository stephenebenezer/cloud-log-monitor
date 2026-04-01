const express = require("express");
const cors = require("cors");
const axios = require("axios"); // 🔥 NEW

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 In-memory storage
let logs = [];

// ✅ POST logs
app.post("/api/logs", (req, res) => {
  const log = {
    message: req.body.message,
    level: req.body.level,
    timestamp: new Date()
  };

  logs.push(log);
  res.json({ message: "Log added" });
});

// ✅ GET logs WITH anomaly detection
app.get("/api/logs", async (req, res) => {
  try {
    // 🔥 Send logs to Python ML server
    const response = await axios.post("http://127.0.0.1:5001/detect", {
      logs: logs
    });

    const anomalies = response.data;

    // 🔥 Merge anomaly result
    const result = logs.map((log, i) => ({
      ...log,
      anomaly: anomalies[i] === -1
    }));

    res.json(result);

  } catch (err) {
    console.log("ML Error:", err.message);

    // fallback (no anomaly)
    res.json(logs);
  }
});

// ✅ Test route
app.get("/", (req, res) => {
  res.send("Server running with AI 🚀");
});

// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 ✅ (AI Enabled)");
});