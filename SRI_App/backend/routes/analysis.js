const express = require("express");
const Video = require("../models/Video");
const Frame = require("../models/Frame");

const router = express.Router();

/**
 * ✅ FRONTEND CALLS THIS ONCE VIDEO.status === "completed"
 * GET /api/analysis/:videoId
 */
router.get("/:videoId", async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);
    if (!video) return res.status(404).json({ error: "Video not found" });

    if (video.status !== "completed") {
      return res.status(400).json({ error: "Analysis not completed" });
    }

    const frames = await Frame.find({ videoId: video._id })
      .sort({ createdAt: 1 });

    // ✅ BUILD RESPONSE FOR VideoAnalysisCard
    res.json({
      fileName: video.originalName,
      duration: video.duration,
      threatLevel: video.threatLevel,
      confidence: video.confidence,
      timeline: video.timeline,
      summary: video.finalSummary || video.shortSummary,
      keyFrames: frames.map(f => f.imageUrl)
    });

  } catch (err) {
    console.error("ANALYSIS FETCH ERROR:", err);
    res.status(500).json({ error: "Failed to fetch analysis" });
  }
});

module.exports = router;
