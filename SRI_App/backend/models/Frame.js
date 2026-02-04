const mongoose = require("mongoose");

const frameSchema = new mongoose.Schema(
  {
    videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
    folderId: { type: mongoose.Schema.Types.ObjectId, ref: "Folder" },

    timestamp: String,
    imageUrl: String,
    shortSummary: String,

    weapon: Object,
    face: Object,
    anomaly: Object
  },
  { timestamps: true }
);

module.exports = mongoose.model("Frame", frameSchema);
