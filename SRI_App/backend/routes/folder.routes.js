import express from "express";
import Folder from "../models/Folder.js";

const router = express.Router();

/* POST /api/folders */
router.post("/", async (req, res) => {
  const folder = await Folder.create(req.body);
  res.status(201).json(folder);
});


router.get("/", async (req, res) => {
  const folders = await Folder.find().populate("videos");
  res.json(folders);
});

export default router;
