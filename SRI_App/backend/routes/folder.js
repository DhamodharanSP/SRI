const express = require("express");
const Folder = require("../models/Folder");

const router = express.Router();

/**
 * ✅ Create folder for analysis
 * POST /api/folders
 */
router.post("/", async (req, res) => {
  try {
    const { name, description, createdBy } = req.body;

    const folder = await Folder.create({
      name,
      description,
      createdBy
    });

    res.json(folder);
  } catch (err) {
    console.error("FOLDER CREATE ERROR:", err);
    res.status(500).json({ error: "Failed to create folder" });
  }
});

module.exports = router;
