import express from "express";
import Frame from "../models/Frame.js";
import Video from "../models/Video.js";

const router = express.Router();

// /* POST /api/frames */
// router.post("/", async (req, res) => {
//   const frame = await Frame.create(req.body);

//   const { weapon, anomaly } = req.body;
//   const inc = {};

//   if (weapon?.detected) inc["overallStats.totalWeapons"] = 1;
//   if (anomaly?.anomaly_type) inc["overallStats.totalAnomalies"] = 1;

//   const update = { $inc: inc };

//   if (anomaly?.severity_score !== undefined) {
//     update.$max = {
//       "overallStats.highestSeverity": anomaly.severity_score
//     };
//   }

//   if (weapon?.detected || anomaly?.anomaly_type) {
//     update.$push = {
//       timeline: {
//         time: req.body.timestamp,
//         event: req.body.shortSummary || "Event detected"
//       }
//     };
//   }

//   await Video.updateOne({ _id: req.body.videoId }, update);

//   res.status(201).json(frame);
// });




export default router;
