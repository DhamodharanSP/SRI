// // server.js — Merged backend (Code1 + Code2 via Option A)
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const multer = require("multer");
// const cors = require("cors");
// const fs = require("fs");
// const path = require("path");
// const { spawn } = require("child_process");

// const app = express();
// const PORT = process.env.PORT || 5000;

// // -----------------------------
// // Middleware
// // -----------------------------
// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true
// }));
// app.use(express.json());

// // Serve uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // -----------------------------
// // Logging helper
// // -----------------------------
// function logDivider(title = "") {
//   console.log("\n" + "═".repeat(10) + " " + title + " " + "═".repeat(10));
// }

// // -----------------------------
// // MongoDB (Mongoose)
// // -----------------------------
// const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/video_analysis";

// mongoose.connect(MONGO_URI, {
//   // recommended mongoose options can be added here if needed
// })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.error("❌ MongoDB Connection Error:", err));

// // -----------------------------
// // Schemas & Models
// // -----------------------------
// const FolderSchema = new mongoose.Schema(
//   {
//     name: String,
//     description: String,
//     createdBy: String,
//     videos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }]
//   },
//   { timestamps: true }
// );

// const TimelineSchema = new mongoose.Schema(
//   {
//     time: String,
//     event: String
//   },
//   { _id: false }
// );

// const VideoSchema = new mongoose.Schema(
//   {
//     folderId: { type: mongoose.Schema.Types.ObjectId, ref: "Folder" },
//     originalName: String,
//     videoUrl: String,
//     duration: String,
//     shortSummary: String,
//     finalSummary: String,
//     threatLevel: {
//       type: String,
//       enum: ["low", "medium", "high"],
//       default: "low"
//     },
//     confidence: Number,
//     status: {
//       type: String,
//       default: "processing"
//     },
//     timeline: [TimelineSchema],
//     overallStats: {
//       totalWeapons: { type: Number, default: 0 },
//       totalAnomalies: { type: Number, default: 0 },
//       totalFaces: { type: Number, default: 0 },
//       highestSeverity: { type: Number, default: 0 }
//     }
//   },
//   { timestamps: true }
// );

// const FrameSchema = new mongoose.Schema(
//   {
//     videoId: { type: mongoose.Schema.Types.ObjectId, ref: "Video" },
//     folderId: { type: mongoose.Schema.Types.ObjectId, ref: "Folder" },
//     timestamp: String,
//     imageUrl: String,
//     shortSummary: String,
//     weapon: Object,
//     face: Object,
//     anomaly: Object
//   },
//   { timestamps: true }
// );

// // Suspect detection model (from Python backend)
// const SuspectDetectionSchema = new mongoose.Schema({
//   name: String,
//   camera_id: Number,
//   timestamp: String,
//   frame: String,
//   description: String
// }, { timestamps: true });

// const Folder = mongoose.model("Folder", FolderSchema);
// const Video = mongoose.model("Video", VideoSchema);
// const Frame = mongoose.model("Frame", FrameSchema);
// // const SuspectDetection = mongoose.model("SuspectDetection", SuspectDetectionSchema);
// const SuspectDetection = mongoose.model(
//   "SuspectDetection",
//   SuspectDetectionSchema,
//   "suspect_detections"   // ← exact collection name
// );


// // ==================== UPLOAD CONFIGURATION ====================

// // Ensure temp and uploads exist
// const TEMP_DIR = path.join(__dirname, "temp");
// const UPLOADS_ROOT = path.join(__dirname, "uploads");
// if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
// if (!fs.existsSync(UPLOADS_ROOT)) fs.mkdirSync(UPLOADS_ROOT, { recursive: true });

// // Multer using disk storage into temp dir
// const upload = multer({ dest: TEMP_DIR });

// // Auto folder generator for single file uploads
// function getNextFolderName(basePath = UPLOADS_ROOT) {
//   if (!fs.existsSync(basePath)) fs.mkdirSync(basePath);

//   const items = fs.readdirSync(basePath);
//   const folderNumbers = items
//     .filter((name) => name.startsWith("folder"))
//     .map((name) => Number(name.replace("folder", "")))
//     .filter((num) => !isNaN(num));

//   const nextNumber =
//     folderNumbers.length === 0 ? 1 : Math.max(...folderNumbers) + 1;

//   return `folder${nextNumber}`;
// }

// // Utility to move (rename) or copy file if rename fails
// function moveFileSafe(src, dest) {
//   try {
//     fs.renameSync(src, dest);
//   } catch (e) {
//     // fallback to copy + unlink (safer on some platforms)
//     fs.copyFileSync(src, dest);
//     fs.unlinkSync(src);
//   }
// }

// // -----------------------------
// // Root test route
// // -----------------------------
// app.get('/', (req, res) => {
//   res.json({ 
//     message: 'Video Analysis API is running',
//     endpoints: [
//       'POST /api/upload - Upload videos',
//       'GET /api/folders - Get all folders',
//       'GET /api/jobs/:jobId/analysis - Get analysis for folder',
//       'GET /api/videos/:videoId/frames - Get frames for video',
//       'GET /api/videos/:videoId - Get video details',
//       'GET /api/detections - Get suspect detections'
//     ]
//   });
// });

// // -----------------------------
// // Create folder (simple)
// // -----------------------------
// app.post("/api/folders", async (req, res) => {
//   try {
//     logDivider("NEW FOLDER REQUEST");

//     const folder = await Folder.create(req.body);

//     console.log("📁 Folder Created:");
//     console.log("ID:", folder._id);
//     console.log("Name:", folder.name);
//     console.log("Created By:", folder.createdBy);

//     res.status(201).json(folder);
//   } catch (err) {
//     console.error("❌ Folder Error:", err.message);
//     res.status(500).json({ message: err.message });
//   }
// });

// // -----------------------------
// // Upload endpoint (single unified implementation)
// // -----------------------------
// app.post("/api/upload", upload.array("files"), async (req, res) => {
//   try {
//     logDivider("UPLOAD REQUEST RECEIVED");
//     console.log("req.body:", req.body);
//     console.log("req.files (count):", (req.files || []).length);
//     (req.files || []).forEach((f, i) =>
//       console.log(`file[${i}] originalname=${f.originalname} path=${f.path}`)
//     );

//     if (!req.files || req.files.length === 0) {
//       return res.status(400).json({
//         success: false,
//         error: "No files received. Check frontend sending real File objects.",
//       });
//     }

//     // Determine target directory
//     const folderNameFromClient =
//       req.body && req.body.folderName && req.body.folderName.trim() !== ""
//         ? req.body.folderName.trim()
//         : null;

//     let targetFolderName;
//     if (folderNameFromClient) {
//       // sanitize folder name (no ../)
//       const safeName = path.basename(folderNameFromClient);
//       targetFolderName = safeName;
//     } else {
//       targetFolderName = getNextFolderName();
//     }

//     const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
//     fs.mkdirSync(targetDir, { recursive: true });

//     const savedFiles = [];

//     // Move each file from temp -> uploads/<targetFolder>/
//     req.files.forEach((file) => {
//       const originalName = file.originalname;
//       const destPath = path.join(targetDir, originalName);
//       moveFileSafe(file.path, destPath);
//       savedFiles.push(path.relative(process.cwd(), destPath));
//     });

//     // Create folder entry in MongoDB
//     const folder = new Folder({
//       name: targetFolderName,
//       description: req.body.requirements || "Video analysis folder",
//       createdBy: req.body.createdBy || "user",
//       videos: []
//     });

//     await folder.save();

//     // Create video entries for each uploaded file
//     const videoPromises = req.files.map(async (file) => {
//       const video = new Video({
//         folderId: folder._id,
//         originalName: file.originalname,
//         videoUrl: `/uploads/${targetFolderName}/${file.originalname}`,
//         duration: "00:00:00",
//         shortSummary: "Processing...",
//         finalSummary: "",
//         threatLevel: "low",
//         confidence: 0,
//         status: "uploaded",
//         timeline: [],
//         overallStats: {
//           totalWeapons: 0,
//           totalAnomalies: 0,
//           totalFaces: 0,
//           highestSeverity: 0
//         }
//       });

//       await video.save();
//       return video._id;
//     });

//     const videoIds = await Promise.all(videoPromises);
//     folder.videos = videoIds;
//     await folder.save();

//     console.log("📁 Created MongoDB folder:", folder._id);
//     console.log("📹 Created videos:", videoIds.length);

//     // Start Python analysis (pass folder name only)
//     try {
//       const pyScriptPath = path.join(__dirname, "python", "analyze_folder.py");
//       const py = spawn("python", [ pyScriptPath, targetFolderName ], { cwd: process.cwd() });

//       py.stdout.on("data", (d) => console.log("PYTHON:", d.toString().trim()));
//       py.stderr.on("data", (d) => console.log("PYTHON ERROR:", d.toString().trim()));

//       py.on("close", (code) => {
//         console.log(`Python analysis completed with code ${code}`);
//       });
//     } catch (pyError) {
//       console.error("Failed to start Python analysis:", pyError);
//     }

//     return res.json({
//       success: true,
//       jobId: targetFolderName,
//       folderId: folder._id,
//       folderName: targetFolderName,
//       storedAt: `uploads/${targetFolderName}/`,
//       filesSaved: savedFiles.length,
//       videos: videoIds.length,
//       message: "Files stored successfully. Python analysis started."
//     });

//   } catch (err) {
//     console.error("UPLOAD ERROR:", err);
//     return res.status(500).json({ 
//       success: false,
//       error: "Upload failed.", 
//       details: err.message 
//     });
//   }
// });

// // -----------------------------
// // Register new video (alternate route used by some clients)
// // -----------------------------
// app.post("/api/videos", async (req, res) => {
//   try {
//     logDivider("NEW VIDEO REQUEST");

//     const video = await Video.create(req.body);

//     console.log("🎬 New Video Registered:");
//     console.log("Video ID:", video._id);
//     console.log("Folder ID:", video.folderId);
//     console.log("Original Name:", video.originalName);
//     console.log("Duration:", video.duration);

//     // Link inside Folder
//     if (req.body.folderId) {
//       await Folder.updateOne(
//         { _id: req.body.folderId },
//         { $push: { videos: video._id } }
//       );
//       console.log("🔗 Video linked inside Folder.");
//     }

//     res.status(201).json(video);
//   } catch (err) {
//     console.error("❌ Video Creation Error:", err.message);
//     res.status(500).json({ message: err.message });
//   }
// });

// // -----------------------------
// // Frame event received
// // -----------------------------
// app.post("/api/frames", async (req, res) => {
//   try {
//     logDivider("FRAME RECEIVED");

//     const frame = await Frame.create(req.body);

//     console.log("🖼 Frame Stored:");
//     console.log("Frame ID:", frame._id);
//     console.log("Video ID:", frame.videoId);
//     console.log("Timestamp:", frame.timestamp);
//     console.log("Summary:", frame.shortSummary);

//     let inc = {};

//     if (req.body.weapon?.detected)
//       inc["overallStats.totalWeapons"] = 1;

//     if (req.body.face?.person_id)
//       inc["overallStats.totalFaces"] = 1;

//     if (req.body.anomaly?.anomaly_type)
//       inc["overallStats.totalAnomalies"] = 1;

//     let update = {};
//     if (Object.keys(inc).length > 0) {
//       update.$inc = inc;
//     }

//     if (req.body.anomaly?.severity_score) {
//       update.$max = {
//         "overallStats.highestSeverity": req.body.anomaly.severity_score
//       };
//     }

//     // Push timeline event only for meaningful frames
//     update.$push = {
//       timeline: {
//         time: req.body.timestamp,
//         event: req.body.shortSummary
//       }
//     };

//     await Video.updateOne({ _id: req.body.videoId }, update);

//     console.log("📈 Video Stats Updated:");

//     if (inc["overallStats.totalFaces"]) console.log(" + Face Detected");
//     if (inc["overallStats.totalWeapons"]) console.log(" + Weapon Detected");
//     if (inc["overallStats.totalAnomalies"]) console.log(" + Anomaly Event");

//     console.log("🕒 Timeline updated with new event.");

//     res.status(201).json(frame);
//   } catch (err) {
//     console.error("❌ Frame Error:", err.message);
//     res.status(500).json({ message: err.message });
//   }
// });

// // -----------------------------
// // Complete video
// // -----------------------------
// app.post("/api/videos/:id/complete", async (req, res) => {
//   try {
//     logDivider("VIDEO COMPLETION");

//     const videoId = req.params.id;

//     const updated = await Video.findByIdAndUpdate(
//       videoId,
//       { ...req.body, status: "completed" },
//       { new: true }
//     );

//     console.log("🏁 Video Marked as Completed");
//     console.log("Video ID:", videoId);
//     console.log("Final Summary:", updated.finalSummary);
//     console.log("Threat Level:", updated.threatLevel);
//     console.log("Confidence:", updated.confidence);
//     console.log("Status:", updated.status);

//     res.json(updated);
//   } catch (err) {
//     console.error("❌ Video Complete Error:", err.message);
//     res.status(500).json({ message: err.message });
//   }
// });

// // -----------------------------
// // Get all folders (with video summaries)
// // -----------------------------
// app.get('/api/folders', async (req, res) => {
//   try {
//     const folders = await Folder.find()
//       .populate({
//         path: 'videos',
//         select: 'originalName status threatLevel confidence duration'
//       })
//       .sort({ createdAt: -1 });
    
//     const formattedFolders = folders.map(folder => ({
//       _id: folder._id,
//       name: folder.name,
//       description: folder.description,
//       createdAt: folder.createdAt,
//       videoCount: folder.videos.length,
//       completedVideos: folder.videos.filter(v => v.status === "completed").length,
//       videos: folder.videos.map(video => ({
//         _id: video._id,
//         name: video.originalName,
//         status: video.status,
//         threatLevel: video.threatLevel,
//         confidence: video.confidence,
//         duration: video.duration
//       }))
//     }));
    
//     res.status(200).json(formattedFolders);
//   } catch (error) {
//     console.error('Folders fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch folders' });
//   }
// });

// // -----------------------------
// // Get analysis results for a folder
// // -----------------------------
// app.get('/api/jobs/:jobId/analysis', async (req, res) => {
//   try {
//     const { jobId } = req.params;
    
//     // First try to find folder by name (jobId is folder name from upload)
//     let folder = await Folder.findOne({ name: jobId });
    
//     // If not found by name, try by MongoDB ID
//     if (!folder) {
//       folder = await Folder.findById(jobId);
//     }
    
//     if (!folder) {
//       return res.status(404).json({ error: 'Folder not found' });
//     }

//     // Get all videos in this folder
//     const videos = await Video.find({ folderId: folder._id });
    
//     // Get frames for all videos in this folder
//     const videoIds = videos.map(v => v._id);
//     const frames = await Frame.find({ videoId: { $in: videoIds } });

//     // Format data for frontend
//     const analysisResults = await Promise.all(videos.map(async (video) => {
//       // Get frames for this specific video
//       const videoFrames = frames.filter(f => f.videoId.toString() === video._id.toString());
      
//       // Format keyFrames for frontend
//       const keyFrames = videoFrames.map(frame => ({
//         imageUrl: frame.imageUrl,
//         timestamp: frame.timestamp,
//         shortSummary: frame.shortSummary,
//         weapon: frame.weapon,
//         face: frame.face,
//         anomaly: frame.anomaly
//       }));

//       return {
//         fileName: video.originalName,
//         duration: video.duration,
//         summary: video.finalSummary || video.shortSummary || "Analysis in progress...",
//         shortSummary: video.shortSummary || "",
//         timeline: video.timeline || [],
//         threatLevel: video.threatLevel || "low",
//         confidence: video.confidence || 0,
//         keyFrames: keyFrames,
//         overallStats: video.overallStats || {
//           totalWeapons: 0,
//           totalAnomalies: 0,
//           totalFaces: 0,
//           highestSeverity: 0
//         },
//         status: video.status || "uploaded",
//         videoId: video._id,
//         folderId: video.folderId
//       };
//     }));

//     res.status(200).json(analysisResults);
//   } catch (error) {
//     console.error('Analysis fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch analysis results' });
//   }
// });

// // -----------------------------
// // Get frames for a specific video
// // -----------------------------
// app.get('/api/videos/:videoId/frames', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const frames = await Frame.find({ videoId: videoId })
//       .sort({ timestamp: 1 })
//       .limit(200);
    
//     res.status(200).json(frames || []); 
//   } catch (error) {
//     console.error('Frames fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch frames' });
//   }
// });

// // -----------------------------
// // Get specific video details
// // -----------------------------
// app.get('/api/videos/:videoId', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const video = await Video.findById(videoId);
//     if (!video) {
//       return res.status(404).json({ error: 'Video not found' });
//     }

//     const frames = await Frame.find({ videoId: videoId }).sort({ timestamp: 1 });
    
//     res.status(200).json({
//       video: video,
//       frames: frames
//     });
//   } catch (error) {
//     console.error('Video fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch video' });
//   }
// });

// // -----------------------------
// // Detections endpoint (merged from Code 2 via Mongoose — Option A)
// // -----------------------------
// app.get('/api/detections', async (req, res) => {
//   try {
//     const detections = await SuspectDetection.find().sort({ createdAt: -1 }).limit(1000);
//     res.status(200).json({
//       success: true,
//       count: detections.length,
//       data: detections
//     });
//   } catch (err) {
//     console.error("❌ Detections fetch error:", err);
//     res.status(500).json({ success: false, error: "Failed to fetch data" });
//   }
// });

// // -----------------------------
// // Health check
// // -----------------------------
// app.get('/api/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'OK', 
//     timestamp: new Date().toISOString(),
//     database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
//   });
// });

// // -----------------------------
// // Error handling middleware & 404
// // -----------------------------
// app.use((err, req, res, next) => {
//   console.error('Server error:', err.stack);
//   res.status(500).json({ 
//     error: 'Something went wrong!',
//     message: err.message 
//   });
// });

// app.use((req, res) => {
//   res.status(404).json({ error: 'Endpoint not found' });
// });

// // -----------------------------
// // Start server
// // -----------------------------
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`🌐 API available at: http://localhost:${PORT}`);
//   console.log(`📁 Upload endpoint: POST http://localhost:${PORT}/api/upload`);
//   console.log(`📁 Get folders: GET http://localhost:${PORT}/api/folders`);
//   console.log(`📁 Get detections: GET http://localhost:${PORT}/api/detections`);
// });







// server.js — MERGED (SRI + NSG) - Option A
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const http = require('http');
const mongoose = require('mongoose');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const streamifier = require('streamifier');
const { v2: cloudinary } = require('cloudinary');
const socketIo = require('socket.io');
const { MongoClient } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });
app.set('io', io);

io.on('connection', (socket) => {
  console.log('🔥 Frontend connected:', socket.id);
  socket.on('disconnect', () => console.log('❌ Frontend disconnected:', socket.id));
});

// -------------------- Cloudinary --------------------
const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || 'ddg5ao8e7';
const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY || '282649857566918';
const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET || 'jpQvjZaCPHhf29KZE2-UM0NTm4U';

cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET
});

// -------------------- Filesystem folders --------------------
const BASE_DIR = __dirname;
const TEMP_DIR = path.join(BASE_DIR, 'temp');
const UPLOADS_ROOT = path.join(BASE_DIR, 'uploads');

if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_ROOT)) fs.mkdirSync(UPLOADS_ROOT, { recursive: true });

// Serve uploads statically
app.use('/uploads', express.static(UPLOADS_ROOT));

// -------------------- MongoDB Connections --------------------
// SRI DB (evidences, live_alerts, suspect_detections, folders, videos, frames)
const MONGODB_URI_SRI = process.env.MONGODB_URI_SRI ||
  'mongodb+srv://naveenkumart906_db_user:JrY0q4QoPtIhGRfz@nk.wpf1cvv.mongodb.net/SRI?retryWrites=true&w=majority&appName=NK';

// NSG DB (cases)
const MONGODB_URI_NSG = process.env.MONGODB_URI_NSG ||
  'mongodb+srv://naveenkumart906_db_user:JrY0q4QoPtIhGRfz@nk.wpf1cvv.mongodb.net/NSG?retryWrites=true&w=majority&appName=NK';

// create connections
const sriConn = mongoose.createConnection(MONGODB_URI_SRI, {
  serverSelectionTimeoutMS: 5000,
  family: 4
});
sriConn.on('connected', () => console.log('✅ Connected to MongoDB SRI database'));
sriConn.on('error', (err) => console.error('❌ SRI connection error:', err));
sriConn.on('disconnected', () => console.warn('⚠ SRI connection disconnected'));

const nsgConn = mongoose.createConnection(MONGODB_URI_NSG, {
  serverSelectionTimeoutMS: 5000,
  family: 4
});
nsgConn.on('connected', () => console.log('✅ Connected to MongoDB NSG database'));
nsgConn.on('error', (err) => console.error('❌ NSG connection error:', err));
nsgConn.on('disconnected', () => console.warn('⚠ NSG connection disconnected'));

// -------------------- Schemas & Models (SRI) --------------------
// Evidence (SRI)
const evidenceSchema = new mongoose.Schema({
  id: { type: String, required: true },
  fileName: { type: String, required: true },
  uploadedAt: { type: String, required: true },
  duration: { type: String, required: true },
  events: { type: Number, required: true },
  location: { type: String, required: true },
  status: { type: String, required: true },
  type: { type: String, enum: ['live', 'uploaded'], default: 'live' },
  streamUrl: { type: String },
  cameraId: { type: String },
  isActive: { type: Boolean, default: true },
  lastUpdated: { type: Date, default: Date.now }
}, { versionKey: false });

const Evidence = sriConn.model('Evidence', evidenceSchema, 'evidences');

// LiveAlert (SRI)
const alertSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  image_url: { type: String, required: true },
  category: { type: String, required: true },
  cam_id: { type: String, required: true },
  location: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  severity: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
  title: { type: String },
  name: { type: String, default: 'Unknown' },
  time: { type: String },
  clothing: { type: String, default: 'Not Available' },
  status: { type: String, enum: ['New', 'Searching', 'Under Investigation', 'Resolved', 'Closed'], default: 'New' },
  assignedTo: { type: String, default: 'Unassigned' },
  recommendations: [{ type: String }],
  createdAgo: { type: String },
  confidence_score: { type: Number, min: 0, max: 100 },
  description: { type: String },
  zone: { type: String },
  createdAt: { type: Date, default: Date.now }
}, { versionKey: false, timestamps: true });

alertSchema.index({ status: 1 });
alertSchema.index({ severity: 1 });
alertSchema.index({ timestamp: -1 });
alertSchema.index({ createdAt: -1 });

const LiveAlert = sriConn.model('LiveAlert', alertSchema, 'live_alerts');

// Suspect detections collection (SRI) — used by video pipeline and Python tracker
const SuspectDetectionSchema = new mongoose.Schema({
  name: String,
  suspectId: String,
  camera_id: String,
  cam_id: String, // support both naming conventions
  timestamp: Date,
  frame: String,
  description: String,
  location: String,
  confidence: Number,
  raw: mongoose.Schema.Types.Mixed
}, { timestamps: true });

const SuspectDetection = sriConn.model('SuspectDetection', SuspectDetectionSchema, 'suspect_detections');

// -------------------- Video Analysis Models (SRI DB) --------------------
// Folder
const FolderSchema = new mongoose.Schema({
  name: String,
  description: String,
  createdBy: String,
  videos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Video' }]
}, { timestamps: true });

const Folder = sriConn.model('Folder', FolderSchema, 'folders');

// Timeline subdocument
const TimelineSchema = new mongoose.Schema({
  time: String,
  event: String
}, { _id: false });

// Video
const VideoSchema = new mongoose.Schema({
  folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder' },
  originalName: String,
  videoUrl: String,
  duration: String,
  shortSummary: String,
  finalSummary: String,
  threatLevel: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
  confidence: Number,
  status: { type: String, default: 'processing' },
  timeline: [TimelineSchema],
  overallStats: {
    totalWeapons: { type: Number, default: 0 },
    totalAnomalies: { type: Number, default: 0 },
    totalFaces: { type: Number, default: 0 },
    highestSeverity: { type: Number, default: 0 }
  }
}, { timestamps: true });

const Video = sriConn.model('Video', VideoSchema, 'videos');

// Frame
const FrameSchema = new mongoose.Schema({
  videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
  folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder' },
  timestamp: String,
  imageUrl: String,
  shortSummary: String,
  weapon: mongoose.Schema.Types.Mixed,
  face: mongoose.Schema.Types.Mixed,
  anomaly: mongoose.Schema.Types.Mixed
}, { timestamps: true });

const Frame = sriConn.model('Frame', FrameSchema, 'frames');

// -------------------- NSG Models (cases + supporting schemas) --------------------
// FIR
const firSchema = new mongoose.Schema({
  number: { type: String },
  filedBy: { type: String },
  date: { type: String },
  witness: { type: String },
  note: { type: String }
}, { versionKey: false });

// Video analytics / face recognition nested schemas for case doc
const videoAnalyticsSchema = new mongoose.Schema({
  sourceCamera: String,
  systemAlertId: String,
  clipDuration: Number,
  videoSegmentTimeRange: String,
  primaryVideoClip: String
}, { versionKey: false });

const faceRecognitionSchema = new mongoose.Schema({
  watchlistName: String,
  matchConfidence: Number,
  watchlistCategory: String,
  cameraAngleZone: String,
  faceSnapshot: String
}, { versionKey: false });

const caseEvidenceSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  name: { type: String, required: true },
  thumb: { type: String },
  cloudinaryPublicId: { type: String },
  uploadedAt: { type: Date, default: Date.now }
}, { versionKey: false });

const otherCaseDetailsSchema = new mongoose.Schema({
  natureOfIncident: String,
  operationalNotes: String
}, { versionKey: false });

const caseSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  caseType: { 
    type: String, 
    enum: ['Face Recognition', 'Intrusion Detection', 'Object Detection', 'Vehicle Analytics', 'Other'],
    default: 'Other'
  },
  threatLevel: { type: String, enum: ['Low', 'Moderate', 'High', 'Critical'], default: 'Moderate' },
  priority: { type: String, enum: ['Routine', 'Elevated', 'Critical'], default: 'Routine' },
  status: { type: String, enum: ['New', 'Under Investigation', 'Ongoing', 'Completed', 'FIR Filed - Legal Action Started'], default: 'Under Investigation' },
  team: { type: String, required: true },
  nsgHub: { type: String, required: true },
  operationCategory: { type: String, enum: ['Counter-Terror', 'VIP Security', 'Critical Infrastructure', 'Airport Security', 'Urban Counter-Insurgency'], default: 'Counter-Terror' },
  location: { type: String, required: true },
  zoneClassification: { type: String, enum: ['Red', 'Amber', 'Green'], default: 'Amber' },
  incidentTime: { type: Date, required: true },
  firstDetectionTime: { type: Date },
  firstResponseTime: { type: Date },
  expectedClosureWindow: { type: String },
  groundCommander: { type: String },
  controlRoomContact: { type: String },
  engagementPhase: { type: String, enum: ['Pre-incident Intel', 'Live Incident', 'Post-incident Review'], default: 'Live Incident' },
  escalationLevel: { type: String, enum: ['Local Command', 'State Coordination', 'MHA / Central Stakeholder'], default: 'Local Command' },
  linkedOperationId: { type: String },
  assignedOfficer: { type: String, default: 'Unassigned NSG Operative' },
  videoAnalytics: videoAnalyticsSchema,
  faceRecognition: faceRecognitionSchema,
  otherCaseDetails: otherCaseDetailsSchema,
  evidence: [caseEvidenceSchema],
  evidenceCount: { type: Number, default: 0 },
  fir: firSchema,
  evidenceSummary: String,
  roeNotes: String,
  immediateDirectives: String,
  createdOn: { type: Date, default: Date.now },
  lastUpdated: { type: Date, default: Date.now }
}, { versionKey: false });

caseSchema.index({ status: 1 });
caseSchema.index({ threatLevel: 1 });
caseSchema.index({ team: 1 });
caseSchema.index({ createdOn: -1 });

const Case = nsgConn.model('Case', caseSchema, 'cases');

// -------------------- Multer setups --------------------
// Disk storage for video uploads (video-analysis pipeline)
const diskStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, TEMP_DIR);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  }
});
const uploadDisk = multer({ storage: diskStorage });

// Memory storage for Cloudinary uploads (cases / evidences)
const memStorage = multer.memoryStorage();
const uploadMemory = multer({
  storage: memStorage,
  limits: { fileSize: 100 * 1024 * 1024 } // 100MB for cloud uploads
});

// -------------------- Utilities --------------------
function getNextFolderName(basePath = UPLOADS_ROOT) {
  if (!fs.existsSync(basePath)) fs.mkdirSync(basePath);
  const items = fs.readdirSync(basePath);
  const folderNumbers = items
    .filter((name) => name.startsWith('folder'))
    .map((name) => Number(name.replace('folder', '')))
    .filter((n) => !isNaN(n));
  const next = folderNumbers.length === 0 ? 1 : Math.max(...folderNumbers) + 1;
  return `folder${next}`;
}

function moveFileSafe(src, dest) {
  try { fs.renameSync(src, dest); }
  catch (e) { fs.copyFileSync(src, dest); fs.unlinkSync(src); }
}

const uploadToCloudinary = (file, folder = 'cases') => {
  return new Promise((resolve, reject) => {
    let resourceType = 'auto';
    if (file.mimetype && file.mimetype.startsWith('image/')) resourceType = 'image';
    else if (file.mimetype && file.mimetype.startsWith('video/')) resourceType = 'video';
    else resourceType = 'raw';

    const uploadStream = cloudinary.uploader.upload_stream(
      { folder, resource_type: resourceType, quality: 'auto', fetch_format: 'auto' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(file.buffer).pipe(uploadStream);
  });
};

const generateCaseId = () => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.floor(1000 + Math.random() * 9000);
  return `CASE-${timestamp}${random}`;
};

const generateAlertId = () => {
  const timestamp = Date.now().toString().slice(-8);
  const random = Math.floor(100 + Math.random() * 900);
  return `ALERT-${timestamp}${random}`;
};

const generateAlertTitle = (category) => {
  const titleMap = {
    'fighting_detected': 'Violence Detected Alert',
    'person_missing': 'Missing Person Alert',
    'intrusion': 'Security Breach Alert',
    'suspicious_activity': 'Suspicious Activity Alert',
    'vehicle_alert': 'Unauthorized Vehicle Alert',
    'criminal_detected': 'Criminal Recognition Alert',
    'object_left_behind': 'Suspicious Object Alert',
    'fire_detected': 'Fire Detection Alert',
    'crowd_gathering': 'Crowd Gathering Alert'
  };
  return titleMap[category] || 'Security Alert';
};

const determineSeverity = (category) => {
  const severityMap = {
    'fighting_detected': 'CRITICAL',
    'fire_detected': 'CRITICAL',
    'criminal_detected': 'HIGH',
    'intrusion': 'HIGH',
    'person_missing': 'HIGH',
    'suspicious_activity': 'MEDIUM',
    'object_left_behind': 'MEDIUM',
    'crowd_gathering': 'MEDIUM',
    'vehicle_alert': 'LOW'
  };
  return severityMap[category] || 'MEDIUM';
};

const generateRecommendations = (category, location, cam_id) => {
  const baseRecommendations = [
    `Dispatch security team to ${location}`,
    `Check live feed from camera ${cam_id}`,
    'Review archived footage for related activity'
  ];
  
  const categorySpecific = {
    'fighting_detected': ['Deploy intervention team immediately', 'Secure perimeter around incident area'],
    'person_missing': ['Initiate search protocol', 'Check all exit points'],
    'criminal_detected': ['Alert all units with suspect description', 'Lock down adjacent zones'],
    'fire_detected': ['Activate fire suppression system', 'Evacuate affected area'],
    'intrusion': ['Secure all access points', 'Initiate lockdown procedure']
  };
  
  return [...(categorySpecific[category] || []), ...baseRecommendations];
};

const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
};

// -------------------- Upload endpoint (disk-based) - Video analysis pipeline --------------------
app.post('/api/upload', uploadDisk.array('files'), async (req, res) => {
  try {
    const folderNameFromClient = req.body.folderName && req.body.folderName.trim() !== '' ? req.body.folderName.trim() : null;
    const targetFolderName = folderNameFromClient ? path.basename(folderNameFromClient) : getNextFolderName();
    const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
    fs.mkdirSync(targetDir, { recursive: true });

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, error: 'No files uploaded' });
    }

    const savedFiles = [];
    for (const file of req.files) {
      const dest = path.join(targetDir, file.originalname);
      moveFileSafe(file.path, dest);
      savedFiles.push(dest);
    }

    // Create Folder entry
    const folderDoc = new Folder({
      name: targetFolderName,
      description: req.body.description || 'Video analysis folder',
      createdBy: req.body.createdBy || 'user',
      videos: []
    });
    await folderDoc.save();

    // Create Video documents
    const videoPromises = req.files.map(async (file) => {
      const video = new Video({
        folderId: folderDoc._id,
        originalName: file.originalname,
        videoUrl: `/uploads/${targetFolderName}/${file.originalname}`,
        duration: '00:00:00',
        shortSummary: 'Processing...',
        finalSummary: '',
        threatLevel: 'low',
        confidence: 0,
        status: 'uploaded',
        timeline: [],
        overallStats: {}
      });
      await video.save();
      return video._id;
    });

    const videoIds = await Promise.all(videoPromises);
    folderDoc.videos = videoIds;
    await folderDoc.save();

    // Start Python analysis (non-blocking)
    try {
      const pyScriptPath = path.join(BASE_DIR, 'python', 'analyze_folder.py'); // ensure this exists
      const py = spawn('python', [pyScriptPath, targetFolderName], { cwd: BASE_DIR });

      py.stdout.on('data', (d) => console.log('PYTHON:', d.toString().trim()));
      py.stderr.on('data', (d) => console.log('PYTHON ERROR:', d.toString().trim()));
      py.on('close', (code) => {
        console.log(`Python analysis completed with code ${code}`);
      });
    } catch (pyError) {
      console.error('Failed to start Python analysis:', pyError);
    }

    res.json({
      success: true,
      jobId: targetFolderName,
      folderId: folderDoc._id,
      folderName: targetFolderName,
      storedAt: `uploads/${targetFolderName}/`,
      filesSaved: savedFiles.length,
      videos: videoIds.length,
      message: 'Files stored successfully. Python analysis started.'
    });

  } catch (err) {
    console.error('UPLOAD ERROR:', err);
    res.status(500).json({ success: false, error: 'Upload failed', details: err.message });
  }
});

// -------------------- Simple filesystem upload endpoint (legacy) --------------------
app.post('/api/upload_local', multer({ dest: TEMP_DIR }).array('files'), (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ success: false, error: 'No files uploaded' });
    }
    const folderNameFromClient = req.body.folderName && req.body.folderName.trim() !== '' ? req.body.folderName.trim() : null;
    const targetFolderName = folderNameFromClient ? path.basename(folderNameFromClient) : getNextFolderName();
    const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
    fs.mkdirSync(targetDir, { recursive: true });

    const savedFiles = [];
    req.files.forEach((file) => {
      const dest = path.join(targetDir, file.originalname);
      moveFileSafe(file.path, dest);
      savedFiles.push(dest);
    });

    // Spawn python analysis script (non-blocking)
    const py = spawn('python', [path.join(BASE_DIR, 'analyze_folder.py'), targetFolderName], { cwd: BASE_DIR });
    py.stdout.on('data', (d) => console.log('PYTHON:', d.toString().trim()));
    py.stderr.on('data', (d) => console.log('PYTHON ERROR:', d.toString().trim()));
    py.on('close', (code) => console.log('Python analysis finished with code', code));

    res.json({
      success: true,
      storedAt: `uploads/${targetFolderName}/`,
      processedFolder: targetFolderName,
      filesSaved: savedFiles,
      message: 'Files stored. Python analysis started.'
    });
  } catch (err) {
    console.error('UPLOAD ERROR:', err);
    res.status(500).json({ error: 'Upload failed', details: err.message });
  }
});

// -------------------- Evidence routes (SRI DB) - Cloudinary uploads supported --------------------
app.get('/api/evidences', async (req, res) => {
  try {
    const { type, search, status } = req.query;
    const filter = {};
    if (type && type !== 'all') filter.type = type;
    if (status && status !== 'all') filter.status = { $regex: status, $options: 'i' };
    if (search) filter.$or = [
      { fileName: { $regex: search, $options: 'i' } },
      { location: { $regex: search, $options: 'i' } },
      { status: { $regex: search, $options: 'i' } }
    ];

    const evidences = await Evidence.find(filter).sort({ lastUpdated: -1 });
    res.json(evidences);
  } catch (error) {
    console.error('Error fetching evidences:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch evidences' });
  }
});

app.get('/api/evidences/live', async (req, res) => {
  try {
    const liveEvidences = await Evidence.find({ type: 'live' }).sort({ lastUpdated: -1 });
    res.json(liveEvidences);
  } catch (error) {
    console.error('Error fetching live evidences:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch live evidences' });
  }
});

app.get('/api/evidences/:id', async (req, res) => {
  try {
    const evidence = await Evidence.findOne({ id: req.params.id });
    if (!evidence) return res.status(404).json({ success: false, error: 'Evidence not found' });
    res.json({ success: true, data: evidence });
  } catch (error) {
    console.error('Error fetching evidence:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch evidence' });
  }
});

// Create evidence (accepts Cloudinary file upload via memory storage + multipart)
app.post('/api/evidences', uploadMemory.any(), async (req, res) => {
  try {
    const files = req.files || [];
    let created = null;
    // Try JSON body merge
    const evidenceData = req.body || {};

    // If files uploaded -> push to cloudinary
    let savedFiles = [];
    for (const file of files) {
      try {
        const result = await uploadToCloudinary(file, 'evidences');
        savedFiles.push(result);
      } catch (e) {
        console.error('Cloudinary upload error for evidence:', e);
      }
    }

    const evidenceDoc = new Evidence({
      id: `EVID-${Date.now().toString().slice(-6)}`,
      fileName: evidenceData.fileName || (savedFiles[0] && savedFiles[0].secure_url) || 'unknown',
      uploadedAt: new Date().toISOString(),
      duration: evidenceData.duration || '0',
      events: evidenceData.events || 0,
      location: evidenceData.location || 'Unknown',
      status: evidenceData.status || 'Uploaded',
      type: evidenceData.type || 'uploaded',
      streamUrl: evidenceData.streamUrl || (savedFiles[0] && savedFiles[0].secure_url) || '',
      cameraId: evidenceData.cameraId || '',
      lastUpdated: new Date()
    });

    created = await evidenceDoc.save();
    res.status(201).json({ success: true, message: 'Evidence created successfully', data: created });
  } catch (error) {
    console.error('Error creating evidence:', error);
    res.status(500).json({ success: false, error: 'Failed to create evidence: ' + error.message });
  }
});

app.put('/api/evidences/:id', async (req, res) => {
  try {
    const updated = await Evidence.findOneAndUpdate({ id: req.params.id }, { ...req.body, lastUpdated: new Date() }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ success: false, error: 'Evidence not found' });
    res.json({ success: true, message: 'Evidence updated', data: updated });
  } catch (error) {
    console.error('Error updating evidence:', error);
    res.status(500).json({ success: false, error: 'Failed to update evidence: ' + error.message });
  }
});

app.delete('/api/evidences/:id', async (req, res) => {
  try {
    const ev = await Evidence.findOneAndDelete({ id: req.params.id });
    if (!ev) return res.status(404).json({ success: false, error: 'Evidence not found' });
    res.json({ success: true, message: 'Evidence deleted successfully' });
  } catch (error) {
    console.error('Error deleting evidence:', error);
    res.status(500).json({ success: false, error: 'Failed to delete evidence: ' + error.message });
  }
});

app.get('/api/evidences-stats', async (req, res) => {
  try {
    const totalEvidences = await Evidence.countDocuments();
    const liveEvidences = await Evidence.countDocuments({ type: 'live' });
    const uploadedEvidences = await Evidence.countDocuments({ type: 'uploaded' });
    const activeStreams = await Evidence.countDocuments({ type: 'live', status: 'Active Stream' });
    const evidencesWithEvents = await Evidence.countDocuments({ events: { $gt: 0 } });

    res.json({ success: true, stats: { totalEvidences, liveEvidences, uploadedEvidences, activeStreams, evidencesWithEvents } });
  } catch (error) {
    console.error('Error fetching evidence statistics:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch statistics' });
  }
});

// -------------------- Case routes (NSG DB) --------------------
app.get('/api/cases', async (req, res) => {
  try {
    const { search, status, threatLevel, caseType } = req.query;
    const filter = {};

    if (search) {
      filter.$or = [
        { id: { $regex: search, $options: 'i' } },
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { team: { $regex: search, $options: 'i' } }
      ];
    }

    if (status && status !== 'All') filter.status = status;
    if (threatLevel && threatLevel !== 'All') filter.threatLevel = threatLevel;
    if (caseType && caseType !== 'All') filter.caseType = caseType;

    const cases = await Case.find(filter).sort({ createdOn: -1 });
    res.json(cases);
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch cases' });
  }
});

app.get('/api/cases/:id', async (req, res) => {
  try {
    const caseData = await Case.findOne({ id: req.params.id });
    if (!caseData) return res.status(404).json({ success: false, error: 'Case not found' });
    res.json(caseData);
  } catch (error) {
    console.error('Error fetching case:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch case' });
  }
});

// Create case (supports memory uploads -> Cloudinary)
app.post('/api/cases', uploadMemory.any(), async (req, res) => {
  try {
    let caseData = {};
    if (req.body.data) {
      caseData = JSON.parse(req.body.data);
    } else {
      caseData = { ...req.body };
      if (caseData.incidentTime) caseData.incidentTime = new Date(caseData.incidentTime);
      if (caseData.firstDetectionTime) caseData.firstDetectionTime = new Date(caseData.firstDetectionTime);
      if (caseData.firstResponseTime) caseData.firstResponseTime = new Date(caseData.firstResponseTime);
    }

    const files = req.files || [];
    const caseId = generateCaseId();

    const evidenceItems = [];
    let faceSnapshotUrl = null;
    let primaryVideoUrl = null;

    for (const file of files) {
      try {
        const uploadResult = await uploadToCloudinary(file, 'cases');

        if (file.fieldname === 'faceSnapshot') {
          faceSnapshotUrl = uploadResult.secure_url;
        } else if (file.fieldname === 'primaryVideoClip') {
          primaryVideoUrl = uploadResult.secure_url;
        } else {
          evidenceItems.push({
            id: `E${Math.floor(100 + Math.random() * 900)}`,
            type: file.mimetype && file.mimetype.startsWith('image/') ? 'image' :
                  file.mimetype && file.mimetype.startsWith('video/') ? 'video' :
                  file.mimetype && file.mimetype.includes('log') ? 'log' : 'document',
            name: file.originalname,
            thumb: uploadResult.secure_url,
            cloudinaryPublicId: uploadResult.public_id
          });
        }
      } catch (uploadError) {
        console.error('Cloudinary upload error for file', file.originalname, uploadError);
      }
    }

    const casePayload = {
      id: caseId,
      ...caseData,
      evidence: evidenceItems,
      evidenceCount: evidenceItems.length,
      createdOn: new Date(),
      lastUpdated: new Date()
    };

    if (caseData.caseType === 'Face Recognition' && faceSnapshotUrl) {
      casePayload.faceRecognition = { ...caseData.faceRecognition, faceSnapshot: faceSnapshotUrl };
    }
    if (primaryVideoUrl) {
      casePayload.videoAnalytics = { ...caseData.videoAnalytics, primaryVideoClip: primaryVideoUrl };
    }

    const newCase = new Case(casePayload);
    const savedCase = await newCase.save();

    res.status(201).json({ success: true, message: 'Case created successfully', case: savedCase });
  } catch (error) {
    console.error('Error creating case:', error);
    res.status(500).json({ success: false, error: 'Failed to create case: ' + error.message });
  }
});

app.put('/api/cases/:id', async (req, res) => {
  try {
    const updatedCase = await Case.findOneAndUpdate(
      { id: req.params.id },
      { ...req.body, lastUpdated: new Date() },
      { new: true, runValidators: true }
    );
    if (!updatedCase) return res.status(404).json({ success: false, error: 'Case not found' });
    res.json({ success: true, message: 'Case updated successfully', case: updatedCase });
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ success: false, error: 'Failed to update case: ' + error.message });
  }
});

app.post('/api/cases/:id/evidence', uploadMemory.any(), async (req, res) => {
  try {
    const files = req.files || [];
    const caseData = await Case.findOne({ id: req.params.id });
    if (!caseData) return res.status(404).json({ success: false, error: 'Case not found' });

    for (const file of files) {
      try {
        const uploadResult = await uploadToCloudinary(file, 'cases');
        caseData.evidence.push({
          id: `E${Math.floor(100 + Math.random() * 900)}`,
          type: file.mimetype && file.mimetype.startsWith('image/') ? 'image' :
                file.mimetype && file.mimetype.startsWith('video/') ? 'video' :
                file.mimetype && file.mimetype.includes('log') ? 'log' : 'document',
          name: file.originalname,
          thumb: uploadResult.secure_url,
          cloudinaryPublicId: uploadResult.public_id
        });
      } catch (uploadError) {
        console.error('Cloudinary upload error while adding evidence:', uploadError);
      }
    }

    caseData.evidenceCount = caseData.evidence.length;
    caseData.lastUpdated = new Date();
    const updatedCase = await caseData.save();

    res.json({ success: true, message: 'Evidence added successfully', case: updatedCase });
  } catch (error) {
    console.error('Error adding evidence to case:', error);
    res.status(500).json({ success: false, error: 'Failed to add evidence: ' + error.message });
  }
});

app.delete('/api/cases/:id', async (req, res) => {
  try {
    const caseData = await Case.findOne({ id: req.params.id });
    if (!caseData) return res.status(404).json({ success: false, error: 'Case not found' });

    for (const evidence of caseData.evidence) {
      if (evidence.cloudinaryPublicId) {
        try {
          await cloudinary.uploader.destroy(evidence.cloudinaryPublicId, { resource_type: 'auto' });
        } catch (cloudErr) {
          console.error('Error deleting Cloudinary asset:', cloudErr);
        }
      }
    }

    await Case.findOneAndDelete({ id: req.params.id });
    res.json({ success: true, message: 'Case deleted successfully' });
  } catch (error) {
    console.error('Error deleting case:', error);
    res.status(500).json({ success: false, error: 'Failed to delete case: ' + error.message });
  }
});

app.get('/api/cases-stats', async (req, res) => {
  try {
    const totalCases = await Case.countDocuments();
    const criticalCases = await Case.countDocuments({ threatLevel: { $in: ['Critical', 'High'] } });
    const activeCases = await Case.countDocuments({ status: { $in: ['Ongoing', 'Under Investigation'] } });
    const casesWithFIR = await Case.countDocuments({ 'fir.number': { $exists: true, $ne: null } });

    res.json({ success: true, stats: { totalCases, criticalCases, activeCases, casesWithFIR } });
  } catch (error) {
    console.error('Error fetching cases stats:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch statistics' });
  }
});

app.patch('/api/cases/:id/quick-update', async (req, res) => {
  try {
    const { status, priority } = req.body;
    const updateData = { lastUpdated: new Date() };
    if (status) updateData.status = status;
    if (priority) updateData.priority = priority;

    const updatedCase = await Case.findOneAndUpdate({ id: req.params.id }, updateData, { new: true });
    if (!updatedCase) return res.status(404).json({ success: false, error: 'Case not found' });

    res.json({ success: true, message: 'Case updated successfully', case: updatedCase });
  } catch (error) {
    console.error('Error in quick update:', error);
    res.status(500).json({ success: false, error: 'Failed to update case' });
  }
});

// -------------------- Live alerts (SRI DB) --------------------
app.get('/api/live_alerts', async (req, res) => {
  try {
    const { category, cam_id, status, zone, limit = 100, page = 1 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (cam_id) filter.cam_id = cam_id;
    if (status) filter.status = status;
    if (zone) filter.zone = zone;

    const lim = Math.min(parseInt(limit, 10) || 100, 1000);
    const skip = (Math.max(parseInt(page, 10) || 1, 1) - 1) * lim;

    const alerts = await LiveAlert.find(filter).sort({ timestamp: -1 }).skip(skip).limit(lim);
    res.json(alerts);
  } catch (error) {
    console.error('Error fetching live alerts:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch live alerts: ' + (error.message || error) });
  }
});

app.get('/api/live_alerts/latest', async (req, res) => {
  try {
    const alerts = await LiveAlert.find().sort({ createdAt: -1 }).limit(2);
    res.json(alerts);
  } catch (error) {
    console.error('Error fetching latest alerts:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch latest alerts' });
  }
});

app.get('/api/live_alerts/:id', async (req, res) => {
  try {
    const alert = await LiveAlert.findOne({ id: req.params.id });
    if (!alert) return res.status(404).json({ success: false, error: 'Alert not found' });
    res.json(alert);
  } catch (error) {
    console.error('Error fetching alert:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch alert' });
  }
});

app.post('/api/live_alerts', async (req, res) => {
  try {
    const data = req.body || {};
    const timestamp = data.timestamp ? new Date(data.timestamp) : new Date();
    const alertId = data.id || generateAlertId();

    const newAlert = {
      id: alertId,
      image_url: data.image_url || 'https://via.placeholder.com/400x500?text=No+Image',
      category: data.category || 'suspicious_activity',
      cam_id: data.cam_id || 'UNKNOWN',
      location: data.location || 'Unknown Location',
      timestamp,
      title: data.title || generateAlertTitle(data.category),
      severity: data.severity || determineSeverity(data.category),
      name: data.name || 'Unknown',
      time: data.time || formatTime(timestamp),
      clothing: data.clothing || 'Not Available',
      status: data.status || 'New',
      assignedTo: data.assignedTo || 'Unassigned',
      recommendations: data.recommendations || generateRecommendations(data.category, data.location || 'Unknown Location', data.cam_id || 'UNKNOWN'),
      createdAgo: data.createdAgo || 'Just now',
      confidence_score: typeof data.confidence_score === 'number' ? data.confidence_score : 85,
      description: data.description || '',
      zone: data.zone || '',
      createdAt: timestamp
    };

    const alertDoc = new LiveAlert(newAlert);
    const saved = await alertDoc.save();

    // emit via socket
    try { app.get('io').emit('liveEvent', saved); } catch (e) { /* ignore */ }

    res.status(201).json(saved);
  } catch (error) {
    console.error('Error creating live alert:', error);
    if (error && error.code === 11000) {
      return res.status(409).json({ success: false, error: 'Alert with this id already exists' });
    }
    res.status(500).json({ success: false, error: 'Failed to create live alert: ' + (error.message || error) });
  }
});

app.post('/api/live_alerts/add', async (req, res) => {
  try {
    const data = req.body || {};
    const timestamp = new Date();
    if (!data.id) data.id = generateAlertId();

    const alertData = {
      id: data.id,
      image_url: data.image_url || 'https://via.placeholder.com/400x500?text=No+Image',
      category: data.category || 'suspicious_activity',
      cam_id: data.cam_id || 'UNKNOWN',
      location: data.location || 'Unknown Location',
      timestamp: data.timestamp ? new Date(data.timestamp) : timestamp,
      title: data.title || generateAlertTitle(data.category),
      severity: data.severity || determineSeverity(data.category),
      name: data.name || 'Unknown',
      time: data.time || formatTime(timestamp),
      clothing: data.clothing || 'Not Available',
      status: data.status || 'New',
      assignedTo: data.assignedTo || 'Unassigned',
      recommendations: data.recommendations || generateRecommendations(data.category, data.location || 'Unknown Location', data.cam_id || 'UNKNOWN'),
      createdAgo: data.createdAgo || 'Just now',
      confidence_score: typeof data.confidence_score === 'number' ? data.confidence_score : 85,
      description: data.description || '',
      zone: data.zone || '',
      createdAt: timestamp
    };

    const alert = new LiveAlert(alertData);
    await alert.save();

    try { app.get('io').emit('liveEvent', alert); } catch (e) {}

    res.json({ message: 'Alert added successfully', alert });
  } catch (error) {
    console.error('Error adding alert:', error);
    res.status(500).json({ error: 'Failed to create alert', details: error.message });
  }
});

app.delete('/api/live_alerts/:id', async (req, res) => {
  try {
    const deleted = await LiveAlert.findOneAndDelete({ id: req.params.id });
    if (!deleted) return res.status(404).json({ success: false, error: 'Alert not found' });
    res.json({ success: true, message: 'Alert deleted successfully', deleted });
  } catch (error) {
    console.error('Error deleting alert:', error);
    res.status(500).json({ success: false, error: 'Failed to delete alert: ' + (error.message || error) });
  }
});

app.post('/api/live_alerts/reset', async (req, res) => {
  try {
    await LiveAlert.deleteMany({});
    res.json({ success: true, message: 'All alerts have been deleted' });
  } catch (error) {
    console.error('Error resetting live alerts:', error);
    res.status(500).json({ success: false, error: error.message || error });
  }
});

// -------------------- Suspect detections (SRI DB) --------------------
// Uses collection: suspect_detections (in SRI DB)
// Route: GET /api/suspect_detections  (alias: /detections)
async function getSRICollection(collectionName = 'suspect_detections') {
  // Return mongoose collection wrapper for direct queries if needed
  try {
    if (sriConn && sriConn.db) {
      const coll = sriConn.db.collection(collectionName);
      if (coll) return { collection: coll, client: null };
    }
  } catch (e) {
    // fallback
  }

  // Fallback: native MongoClient connection to SRI
  const client = new MongoClient(MONGODB_URI_SRI, { useNewUrlParser: true, useUnifiedTopology: true, serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const db = client.db(); // default DB from URI (SRI)
  const collection = db.collection(collectionName);
  return { collection, client };
}

app.get(['/api/suspect_detections', '/detections'], async (req, res) => {
  let clientToClose = null;
  try {
    const { limit = 100, page = 1, search } = req.query;
    const lim = Math.min(parseInt(limit, 10) || 100, 1000);
    const pg = Math.max(parseInt(page, 10) || 1, 1);
    const skip = (pg - 1) * lim;

    const { collection, client } = await getSRICollection('suspect_detections');
    clientToClose = client;

    const filter = {};
    if (search && typeof search === 'string' && search.trim() !== '') {
      const s = search.trim();
      filter.$or = [
        { suspectId: { $regex: s, $options: 'i' } },
        { name: { $regex: s, $options: 'i' } },
        { description: { $regex: s, $options: 'i' } },
        { location: { $regex: s, $options: 'i' } },
        { cam_id: { $regex: s, $options: 'i' } }
      ];
    }

    const cursor = collection.find(filter).sort({ timestamp: -1 }).skip(skip).limit(lim);
    const data = await cursor.toArray();
    const count = await collection.countDocuments(filter);

    res.json({ success: true, count, page: pg, limit: lim, data });
  } catch (error) {
    console.error('❌ Fetch suspect_detections error (SRI):', error);
    res.status(500).json({ success: false, error: 'Failed to fetch suspect detections', details: error.message || error });
  } finally {
    if (clientToClose) {
      try { await clientToClose.close(); } catch (e) { /* ignore */ }
    }
  }
});

// Optional quick POST test route to add a document (useful while debugging)
app.post('/api/suspect_detections/add', express.json(), async (req, res) => {
  let clientToClose = null;
  try {
    const doc = req.body || {};
    if (!doc.timestamp) doc.timestamp = new Date();

    const { collection, client } = await getSRICollection('suspect_detections');
    clientToClose = client;

    const inserted = await collection.insertOne(doc);
    res.json({ success: true, insertedId: inserted.insertedId });
  } catch (err) {
    console.error('Error adding doc to suspect_detections:', err);
    res.status(500).json({ success: false, error: err.message || err });
  } finally {
    if (clientToClose) try { await clientToClose.close(); } catch(e){ /* ignore */ }
  }
});

// -------------------- Video & Frame endpoints --------------------
app.get('/api/folders', async (req, res) => {
  try {
    const folders = await Folder.find()
      .populate({
        path: 'videos',
        select: 'originalName status threatLevel confidence duration'
      })
      .sort({ createdAt: -1 });
    
    const formattedFolders = folders.map(folder => ({
      _id: folder._id,
      name: folder.name,
      description: folder.description,
      createdAt: folder.createdAt,
      videoCount: folder.videos.length,
      completedVideos: folder.videos.filter(v => v.status === 'completed').length,
      videos: folder.videos.map(video => ({
        _id: video._id,
        name: video.originalName,
        status: video.status,
        threatLevel: video.threatLevel,
        confidence: video.confidence,
        duration: video.duration
      }))
    }));
    
    res.status(200).json(formattedFolders);
  } catch (error) {
    console.error('Folders fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch folders' });
  }
});

app.get('/api/jobs/:jobId/analysis', async (req, res) => {
  try {
    const { jobId } = req.params;
    let folder = await Folder.findOne({ name: jobId });
    if (!folder) folder = await Folder.findById(jobId);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });

    const videos = await Video.find({ folderId: folder._id });
    const videoIds = videos.map(v => v._id);
    const frames = await Frame.find({ videoId: { $in: videoIds } });

    const analysisResults = await Promise.all(videos.map(async (video) => {
      const videoFrames = frames.filter(f => f.videoId.toString() === video._id.toString());
      const keyFrames = videoFrames.map(frame => ({
        imageUrl: frame.imageUrl,
        timestamp: frame.timestamp,
        shortSummary: frame.shortSummary,
        weapon: frame.weapon,
        face: frame.face,
        anomaly: frame.anomaly
      }));

      return {
        fileName: video.originalName,
        duration: video.duration,
        summary: video.finalSummary || video.shortSummary || "Analysis in progress...",
        shortSummary: video.shortSummary || "",
        timeline: video.timeline || [],
        threatLevel: video.threatLevel || "low",
        confidence: video.confidence || 0,
        keyFrames,
        overallStats: video.overallStats || {
          totalWeapons: 0,
          totalAnomalies: 0,
          totalFaces: 0,
          highestSeverity: 0
        },
        status: video.status || "uploaded",
        videoId: video._id,
        folderId: video.folderId
      };
    }));

    res.status(200).json(analysisResults);
  } catch (error) {
    console.error('Analysis fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch analysis results' });
  }
});

app.get('/api/videos/:videoId/frames', async (req, res) => {
  try {
    const { videoId } = req.params;
    const frames = await Frame.find({ videoId: videoId })
      .sort({ timestamp: 1 })
      .limit(200);
    res.status(200).json(frames || []);
  } catch (error) {
    console.error('Frames fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch frames' });
  }
});

app.get('/api/videos/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    const video = await Video.findById(videoId);
    if (!video) return res.status(404).json({ error: 'Video not found' });

    const frames = await Frame.find({ videoId: videoId }).sort({ timestamp: 1 });
    res.status(200).json({ video, frames });
  } catch (error) {
    console.error('Video fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch video' });
  }
});

app.post('/api/frames', async (req, res) => {
  try {
    const frame = await Frame.create(req.body);

    // update video stats
    let update = { $push: { timeline: { time: req.body.timestamp, event: req.body.shortSummary } } };
    const inc = {};
    if (req.body.weapon?.detected) inc['overallStats.totalWeapons'] = 1;
    if (req.body.face?.person_id) inc['overallStats.totalFaces'] = 1;
    if (req.body.anomaly?.anomaly_type) inc['overallStats.totalAnomalies'] = 1;
    if (Object.keys(inc).length > 0) update.$inc = inc;
    if (req.body.anomaly?.severity_score) update.$max = { 'overallStats.highestSeverity': req.body.anomaly.severity_score };

    await Video.updateOne({ _id: req.body.videoId }, update);

    res.status(201).json(frame);
  } catch (err) {
    console.error('Frame Error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

app.post('/api/videos/:id/complete', async (req, res) => {
  try {
    const videoId = req.params.id;
    const updated = await Video.findByIdAndUpdate(videoId, { ...req.body, status: 'completed' }, { new: true });
    if (!updated) return res.status(404).json({ error: 'Video not found' });
    res.json(updated);
  } catch (err) {
    console.error('Video Complete Error:', err.message);
    res.status(500).json({ message: err.message });
  }
});

// -------------------- Root & Health --------------------
app.get('/api/health', (req, res) => {
  const sriState = sriConn.readyState === 1 ? 'Connected' : sriConn.readyState === 2 ? 'Connecting' : 'Disconnected';
  const nsgState = nsgConn.readyState === 1 ? 'Connected' : nsgConn.readyState === 2 ? 'Connecting' : 'Disconnected';
  res.json({
    status: 'OK',
    databases: { SRI: sriState, NSG: nsgState },
    cloudinary: CLOUDINARY_CLOUD_NAME ? 'Configured' : 'Not configured',
    timestamp: new Date().toISOString(),
    endpoints: {
      evidences: '/api/evidences',
      cases: '/api/cases',
      liveAlerts: '/api/live_alerts',
      evidencesStats: '/api/evidences-stats',
      casesStats: '/api/cases-stats',
      suspectDetections: '/api/suspect_detections',
      upload: '/api/upload'
    }
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'SRI / NSG Evidence, Cases & Live Alerts API is running.',
    timestamp: new Date().toISOString()
  });
});

// Debug - list collections (SRI + NSG)
app.get('/api/debug/connections', async (req, res) => {
  try {
    const sriCollections = await sriConn.db.listCollections().toArray();
    const nsgCollections = await nsgConn.db.listCollections().toArray();
    res.json({
      success: true,
      SRI_collections: sriCollections.map(c => c.name),
      NSG_collections: nsgCollections.map(c => c.name)
    });
  } catch (err) {
    console.error('Debug error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// -------------------- Error handling & 404 --------------------
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ success: false, error: 'File too large.' });
    }
  }
  console.error('Server error:', error && error.message ? error.message : error);
  res.status(500).json({ success: false, error: error && error.message ? error.message : 'Internal server error' });
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// -------------------- Start server --------------------
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}/api/health`);
  console.log(`📁 Evidence API (SRI DB): http://localhost:${PORT}/api/evidences`);
  console.log(`📁 Cases API (NSG DB): http://localhost:${PORT}/api/cases`);
  console.log(`📁 Live Alerts API (SRI DB): http://localhost:${PORT}/api/live_alerts`);
  console.log(`📁 Suspect Detections: http://localhost:${PORT}/api/suspect_detections`);
});

module.exports = app;
