import express from "express";
import Video from "../models/Video.js";
import Folder from "../models/Folder.js";

const router = express.Router();

/* POST /api/videos */
router.post("/", async (req, res) => {
  const video = await Video.create(req.body);

  await Folder.updateOne(
    { _id: req.body.folderId },
    { $push: { videos: video._id } }
  );

  res.status(201).json(video);
});

/* POST /api/videos/:id/complete */
router.post("/:id/complete", async (req, res) => {
  const video = await Video.findByIdAndUpdate(
    req.params.id,
    { ...req.body, status: "completed" },
    { new: true }
  );

  res.json(video);
});

/* GET /api/videos/:id */
router.get("/:id", async (req, res) => {
  const video = await Video.findById(req.params.id);
  res.json(video);
});

export default router;
