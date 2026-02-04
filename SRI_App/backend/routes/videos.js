const express = require("express");
const Video = require("../models/Video");

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { folderId, originalName, videoUrl, duration } = req.body;

    const video = await Video.create({
      folderId,
      originalName,
      videoUrl,
      duration,
      status: "processing"
    });

    // res.json({ _id: video._id });
    // res.status(201).json({ videoId: video._id });
    res.status(201).json({ _id: video._id });
  } catch (err) {
    console.error("VIDEO CREATE ERROR:", err);
    res.status(500).json({ error: "Failed to register video" });
  }
});




const Folder = require("../models/Folder");
// const Video = require("../models/Video");

router.get("/by-folder/:folderName", async (req, res) => {
  try {
    const folder = await Folder.findOne({ name: req.params.folderName });
    if (!folder) {
      return res.status(404).json({ error: "Folder not found" });
    }

    const video = await Video.findOne({ folderId: folder._id })
      .sort({ createdAt: -1 });

    if (!video) {
      return res.status(404).json({ error: "Video not created yet" });
    }

    res.json({ videoId: video._id });
  } catch (err) {
    console.error("VIDEO RESOLVE ERROR:", err);
    res.status(500).json({ error: "Failed to resolve videoId" });
  }
});




/**
 * ✅ Mark video analysis completed
 * POST /api/videos/:videoId/complete
 */
router.post("/:videoId/complete", async (req, res) => {
  try {
    const videoId = req.params.videoId;

    const video = await Video.findById(videoId);
    if (!video) {
      console.error("❌ Video not found:", videoId);
      return res.status(404).json({ error: "Video not found" });
    }

    video.status = "completed";
    video.finalSummary = req.body.finalSummary;
    video.shortSummary = req.body.shortSummary;
    video.threatLevel = req.body.threatLevel;
    video.confidence = req.body.confidence;
    video.duration = req.body.duration;

    await video.save();  // ✅ GUARANTEED WRITE

    console.log("✅ VIDEO STATUS UPDATED TO COMPLETED:", videoId);

    res.json({ success: true });
  } catch (err) {
    console.error("❌ VIDEO COMPLETE ERROR:", err);
    res.status(500).json({ error: "Failed to update video" });
  }
});




/**
 * ✅ POLLING API
 * Frontend keeps calling until status === "completed"
 */
router.get("/:videoId/status", async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);
    if (!video) return res.status(404).json({ error: "Video not found" });

    res.json({
      status: video.status,
      threatLevel: video.threatLevel,
    });

  } catch (err) {
    res.status(500).json({ error: "Failed to get status" });
  }
});

module.exports = router;
