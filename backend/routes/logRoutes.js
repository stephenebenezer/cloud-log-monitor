const express = require("express");
const router = express.Router();
const Log = require("../models/logModel");

// Add log
router.post("/", async (req, res) => {
  try {
    const log = new Log(req.body);
    await log.save();
    res.json(log);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get logs
router.get("/", async (req, res) => {
  try {
    const logs = await Log.find().sort({ timestamp: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;