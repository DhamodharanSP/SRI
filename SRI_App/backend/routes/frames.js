const express = require("express");
const Frame = require("../models/Frame");

const router = express.Router();

/**
 * ✅ Store detected frame
 * POST /api/frames
 */
router.post("/", async (req, res) => {
  try {
    const {
      folderId,
      videoId,
      timestamp,
      duration,
      imageUrl,
      shortSummary,
      weapon,
      face,
      anomaly
    } = req.body;

    await Frame.create({
      folderId,
      videoId,
      timestamp,
      duration,
      imageUrl,
      shortSummary,
      weapon,
      face,
      anomaly
    });

    res.json({ success: true });
  } catch (err) {
    console.error("FRAME STORE ERROR:", err);
    res.status(500).json({ error: "Failed to save frame" });
  }
});

module.exports = router;
