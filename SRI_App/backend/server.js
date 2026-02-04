

// const express = require("express");
// const cors = require("cors");
// const http = require("http");
// const path = require("path");
// // const folderRoutes = require("./routes/folderRoutes");
// const mongoose = require("mongoose");
// // const folRoutes = require("./routes/folder.routes");
// // const vRoutes = require("./routes/video.routes");
// // const fraRoutes = require("./routes/frame.routes");


// const uploadRoute = require("./routes/upload");
// // const liveEventRoute = require("./routes/liveEvent");
// // const videoRoutes = require("./routes/videos");
// // const analysisRoutes = require("./routes/analysis");


// const app = express();
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Create HTTP server
// const server = http.createServer(app);

// // Initialize Socket.io
// const io = require("socket.io")(server, {
//   cors: { origin: "*" }
// });

// // // Attach io to express app
// // app.set("io", io);

// // io.on("connection", (socket) => {
// //   console.log("🔥 Frontend connected:", socket.id);

// //   socket.on("disconnect", () => {
// //     console.log("❌ Frontend disconnected:", socket.id);
// //   });
// // });

// // Routes
// app.use("/api", uploadRoute);
// // app.use("/api/videos", videoRoutes);
// // app.use("/api/analysis", analysisRoutes);
// app.use("/api/folders", require("./routes/folder"));
// app.use("/api/videos", require("./routes/videos"));
// app.use("/api/frames", require("./routes/frames"));
// app.use("/api/analysis", require("./routes/analysis"));
// // // app.use("/api", liveEventRoute);
// // // app.use("/api/folders", folderRoutes);
// // app.use("/api/folders", folRoutes);
// // app.use("/api/videos", vRoutes);
// // app.use("/api/frames", fraRoutes);


// // DB connect
// mongoose.connect("mongodb://127.0.0.1:27017/video_analysis")
//   .then(() => console.log("MongoDB connected"))
//   .catch(err => console.log("DB error:", err));


// // START THE SERVER CORRECTLY!
// const PORT = 5000;
// server.listen(PORT, () => {
//   console.log(`🚀 Backend running at http://localhost:${PORT}`);
//   console.log("🟢 Socket.IO Server Ready");
// });















// const express = require("express");
// const mongoose = require("mongoose");
// const multer = require("multer");
// const path = require("path");
// const cors = require("cors");
// const fs = require("fs");
// require("dotenv").config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// // MongoDB Connection
// mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/video_analysis", {
// })
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch(err => console.error("❌ MongoDB Connection Error:", err));

// // Models
// const Folder = require("./models/Folder");
// const Video = require("./models/Video");
// const Frame = require("./models/Frame");

// // Ensure uploads directory exists
// if (!fs.existsSync('uploads')) {
//   fs.mkdirSync('uploads', { recursive: true });
// }

// // Multer Configuration
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/')
//   },
//   filename: function (req, file, cb) {
//     const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
//     cb(null, uniqueName);
//   }
// });

// const upload = multer({ 
//   storage: storage,
//   limits: { fileSize: 100 * 1024 * 1024 },
//   fileFilter: (req, file, cb) => {
//     if (file.mimetype.startsWith('video/')) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only video files are allowed!'), false);
//     }
//   }
// });

// // Routes

// // 1. Upload files
// app.post('/api/upload', upload.array('files'), async (req, res) => {
//   try {
//     const { folderName, requirements } = req.body;
//     const files = req.files;

//     if (!files || files.length === 0) {
//       return res.status(400).json({ error: 'No files uploaded' });
//     }

//     // Create folder
//     const folder = new Folder({
//       name: folderName || `Upload-${Date.now()}`,
//       description: requirements || "Video analysis folder",
//       createdBy: "user",
//       videos: []
//     });

//     await folder.save();

//     // Create video entries
//     const videoPromises = files.map(async (file) => {
//       const video = new Video({
//         folderId: folder._id,
//         originalName: file.originalname,
//         videoUrl: `/uploads/${file.filename}`,
//         duration: "00:00:00", // You'll need to extract this from video file
//         shortSummary: "",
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

//     // Return job ID (folder ID)
//     res.status(200).json({
//       success: true,
//       jobId: folder._id,
//       message: `Uploaded ${files.length} file(s) successfully`,
//       folderId: folder._id
//     });

//   } catch (error) {
//     console.error('Upload error:', error);
//     res.status(500).json({ error: 'Upload failed', details: error.message });
//   }
// });

// // 2. Check job status
// app.get('/api/jobs/:jobId/status', async (req, res) => {
//   try {
//     const { jobId } = req.params;
    
//     const folder = await Folder.findById(jobId).populate('videos');
//     if (!folder) {
//       return res.status(404).json({ error: 'Job not found' });
//     }

//     // Get status from videos
//     let status = "completed";
//     if (folder.videos.some(v => v.status === "uploaded")) {
//       status = "uploaded";
//     } else if (folder.videos.some(v => v.status === "processing")) {
//       status = "processing";
//     }

//     res.status(200).json({
//       status: status,
//       totalVideos: folder.videos.length,
//       completedVideos: folder.videos.filter(v => v.status === "completed").length,
//       folderName: folder.name
//     });
//   } catch (error) {
//     console.error('Status check error:', error);
//     res.status(500).json({ error: 'Failed to check status' });
//   }
// });

// // 3. Get analysis results for a job
// app.get('/api/jobs/:jobId/analysis', async (req, res) => {
//   try {
//     const { jobId } = req.params;
    
//     const folder = await Folder.findById(jobId);
//     if (!folder) {
//       return res.status(404).json({ error: 'Job not found' });
//     }

//     // Get all videos for this folder
//     const videos = await Video.find({ folderId: jobId });
    
//     // Get all frames for these videos
//     const videoIds = videos.map(v => v._id);
//     const frames = await Frame.find({ videoId: { $in: videoIds } });

//     // Format response for frontend
//     const analysisResults = await Promise.all(videos.map(async (video) => {
//       const videoFrames = frames.filter(f => f.videoId.toString() === video._id.toString());
      
//       return {
//         fileName: video.originalName,
//         duration: video.duration,
//         summary: video.finalSummary || video.shortSummary || "Analysis in progress...",
//         shortSummary: video.shortSummary || "",
//         timeline: video.timeline || [],
//         threatLevel: video.threatLevel || "low",
//         confidence: video.confidence || 0,
//         keyFrames: videoFrames.map(frame => ({
//           imageUrl: frame.imageUrl,
//           timestamp: frame.timestamp,
//           shortSummary: frame.shortSummary,
//           weapon: frame.weapon,
//           face: frame.face,
//           anomaly: frame.anomaly
//         })),
//         overallStats: video.overallStats || {
//           totalWeapons: 0,
//           totalAnomalies: 0,
//           totalFaces: 0,
//           highestSeverity: 0
//         },
//         status: video.status || "uploaded"
//       };
//     }));

//     res.status(200).json(analysisResults);
//   } catch (error) {
//     console.error('Analysis fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch analysis results' });
//   }
// });

// // 4. Get all folders
// app.get('/api/folders', async (req, res) => {
//   try {
//     const folders = await Folder.find()
//       .populate({
//         path: 'videos',
//         select: 'status threatLevel originalName'
//       })
//       .sort({ createdAt: -1 });
    
//     res.status(200).json(folders);
//   } catch (error) {
//     console.error('Folders fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch folders' });
//   }
// });

// // 5. Get specific video with frames
// app.get('/api/videos/:videoId', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const video = await Video.findById(videoId);
//     if (!video) {
//       return res.status(404).json({ error: 'Video not found' });
//     }

//     const frames = await Frame.find({ videoId: videoId });
    
//     res.status(200).json({
//       video: video,
//       frames: frames
//     });
//   } catch (error) {
//     console.error('Video fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch video' });
//   }
// });

// // 6. Update video analysis (for your AI processing service)
// app.post('/api/videos/:videoId/analyze', async (req, res) => {
//   try {
//     const { videoId } = req.params;
//     const analysisData = req.body;

//     const video = await Video.findById(videoId);
//     if (!video) {
//       return res.status(404).json({ error: 'Video not found' });
//     }

//     // Update video with analysis data
//     video.status = analysisData.status || "completed";
//     video.threatLevel = analysisData.threatLevel || "low";
//     video.confidence = analysisData.confidence || 0;
//     video.duration = analysisData.duration || video.duration;
//     video.shortSummary = analysisData.shortSummary || "";
//     video.finalSummary = analysisData.finalSummary || "";
//     video.timeline = analysisData.timeline || [];
//     video.overallStats = analysisData.overallStats || video.overallStats;

//     await video.save();

//     // Save frames if provided
//     if (analysisData.frames && analysisData.frames.length > 0) {
//       const framePromises = analysisData.frames.map(async (frameData) => {
//         const frame = new Frame({
//           videoId: video._id,
//           folderId: video.folderId,
//           timestamp: frameData.timestamp,
//           imageUrl: frameData.imageUrl,
//           shortSummary: frameData.shortSummary,
//           weapon: frameData.weapon,
//           face: frameData.face,
//           anomaly: frameData.anomaly
//         });
//         await frame.save();
//       });

//       await Promise.all(framePromises);
//     }

//     res.status(200).json({ 
//       success: true, 
//       message: 'Analysis saved successfully' 
//     });
//   } catch (error) {
//     console.error('Analysis save error:', error);
//     res.status(500).json({ error: 'Failed to save analysis' });
//   }
// });

// // 7. Get frames for a video
// app.get('/api/videos/:videoId/frames', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const frames = await Frame.find({ videoId: videoId })
//       .sort({ timestamp: 1 });
    
//     res.status(200).json(frames);
//   } catch (error) {
//     console.error('Frames fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch frames' });
//   }
// });

// // 8. Search videos by threat level or status
// app.get('/api/videos/search', async (req, res) => {
//   try {
//     const { threatLevel, status, folderId } = req.query;
//     const query = {};

//     if (threatLevel) query.threatLevel = threatLevel;
//     if (status) query.status = status;
//     if (folderId) query.folderId = folderId;

//     const videos = await Video.find(query)
//       .populate('folderId')
//       .sort({ createdAt: -1 });
    
//     res.status(200).json(videos);
//   } catch (error) {
//     console.error('Search error:', error);
//     res.status(500).json({ error: 'Failed to search videos' });
//   }
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });


// const express = require("express");
// const mongoose = require("mongoose");
// const multer = require("multer");
// const path = require("path");
// const cors = require("cors");
// const fs = require("fs");
// require("dotenv").config();

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Middleware - CORS needs to be properly configured
// app.use(cors({
//   origin: 'http://localhost:5173', // Your Vite/React dev server
//   credentials: true
// }));
// app.use(express.json());
// app.use("/uploads", express.static("uploads"));

// // MongoDB Connection
// mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/video_analysis", {
// })
//   .then(() => {
//     console.log("✅ MongoDB Connected");
//     // Create sample data if database is empty
//     createSampleData();
//   })
//   .catch(err => console.error("❌ MongoDB Connection Error:", err));

// // Models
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

// const Folder = mongoose.model("Folder", FolderSchema);
// const Video = mongoose.model("Video", VideoSchema);
// const Frame = mongoose.model("Frame", FrameSchema);

// // Function to create sample data
// async function createSampleData() {
//   try {
//     // Check if we already have data
//     const folderCount = await Folder.countDocuments();
    
//     if (folderCount === 0) {
//       console.log("📊 Creating sample data...");
      
//       // Create sample folder
//       const sampleFolder = new Folder({
//         name: "Surveillance Footage - Industrial Zone",
//         description: "Drone surveillance footage from industrial perimeter",
//         createdBy: "system",
//         videos: []
//       });
      
//       await sampleFolder.save();
      
//       // Create sample videos
//       const sampleVideo1 = new Video({
//         folderId: sampleFolder._id,
//         originalName: "drone_surveillance_001.mp4",
//         videoUrl: "/uploads/sample1.mp4",
//         duration: "00:01:45",
//         shortSummary: "Suspicious activity detected near perimeter",
//         finalSummary: "Aerial surveillance detected unauthorized individual within restricted industrial perimeter. Subject exhibited suspicious loitering behavior near critical infrastructure for approximately 1 minute 45 seconds before approaching restricted zone.",
//         threatLevel: "high",
//         confidence: 92,
//         status: "completed",
//         timeline: [
//           { time: "00:00:12", event: "Subject enters frame" },
//           { time: "00:01:34", event: "Loitering detected near restricted zone" },
//           { time: "00:02:45", event: "Object handling flagged as unusual" }
//         ],
//         overallStats: {
//           totalWeapons: 1,
//           totalAnomalies: 3,
//           totalFaces: 2,
//           highestSeverity: 8
//         }
//       });
      
//       const sampleVideo2 = new Video({
//         folderId: sampleFolder._id,
//         originalName: "camera_entrance_002.mp4",
//         videoUrl: "/uploads/sample2.mp4",
//         duration: "00:02:30",
//         shortSummary: "Normal entrance activity",
//         finalSummary: "Standard entrance monitoring footage showing authorized personnel entering facility. No suspicious activity detected.",
//         threatLevel: "low",
//         confidence: 85,
//         status: "completed",
//         timeline: [
//           { time: "00:00:45", event: "Employee badge scan" },
//           { time: "00:01:20", event: "Normal entry procedure" },
//           { time: "00:02:10", event: "Gate closes normally" }
//         ],
//         overallStats: {
//           totalWeapons: 0,
//           totalAnomalies: 0,
//           totalFaces: 5,
//           highestSeverity: 1
//         }
//       });
      
//       await sampleVideo1.save();
//       await sampleVideo2.save();
      
//       // Update folder with video IDs
//       sampleFolder.videos = [sampleVideo1._id, sampleVideo2._id];
//       await sampleFolder.save();
      
//       // Create sample frames
//       const sampleFrame1 = new Frame({
//         videoId: sampleVideo1._id,
//         folderId: sampleFolder._id,
//         timestamp: "00:01:15",
//         imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=300&h=170&fit=crop",
//         shortSummary: "Suspicious movement detected",
//         weapon: { detected: true, type: "handgun", confidence: 0.85 },
//         face: { detected: true, confidence: 0.78 },
//         anomaly: { type: "loitering", confidence: 0.92 }
//       });
      
//       const sampleFrame2 = new Frame({
//         videoId: sampleVideo1._id,
//         folderId: sampleFolder._id,
//         timestamp: "00:02:30",
//         imageUrl: "https://images.unsplash.com/photo-1540206395-68808572332f?w=300&h=170&fit=crop",
//         shortSummary: "Object handling detected",
//         weapon: null,
//         face: { detected: true, confidence: 0.82 },
//         anomaly: { type: "object_handling", confidence: 0.88 }
//       });
      
//       const sampleFrame3 = new Frame({
//         videoId: sampleVideo2._id,
//         folderId: sampleFolder._id,
//         timestamp: "00:01:20",
//         imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=300&h=170&fit=crop",
//         shortSummary: "Normal entry procedure",
//         weapon: null,
//         face: { detected: true, confidence: 0.95 },
//         anomaly: null
//       });
      
//       await sampleFrame1.save();
//       await sampleFrame2.save();
//       await sampleFrame3.save();
      
//       console.log("✅ Sample data created successfully!");
//     } else {
//       console.log(`📁 Database already has ${folderCount} folder(s)`);
//     }
//   } catch (error) {
//     console.error("❌ Error creating sample data:", error);
//   }
// }

// // Ensure uploads directory exists
// if (!fs.existsSync('uploads')) {
//   fs.mkdirSync('uploads', { recursive: true });
// }

// // Multer Configuration for file upload
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, 'uploads/')
//   },
//   filename: function (req, file, cb) {
//     const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname);
//     cb(null, uniqueName);
//   }
// });

// const upload = multer({ 
//   storage: storage,
//   limits: { fileSize: 100 * 1024 * 1024 },
//   fileFilter: (req, file, cb) => {
//     if (file.mimetype.startsWith('video/')) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only video files are allowed!'), false);
//     }
//   }
// });

// // ==================== ROUTES ====================

// // Test route
// app.get('/', (req, res) => {
//   res.json({ 
//     message: 'Video Analysis API is running',
//     endpoints: [
//       'GET /api/folders - Get all folders',
//       'GET /api/jobs/:jobId/analysis - Get analysis for folder',
//       'GET /api/videos/:videoId/frames - Get frames for video',
//       'POST /api/upload - Upload videos'
//     ]
//   });
// });

// // 1. Get all folders
// app.get('/api/folders', async (req, res) => {
//   try {
//     console.log('📥 Request received for /api/folders');
    
//     const folders = await Folder.find()
//       .populate({
//         path: 'videos',
//         select: 'originalName status threatLevel confidence duration'
//       })
//       .sort({ createdAt: -1 });
    
//     console.log(`📁 Found ${folders.length} folder(s)`);
    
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
//     console.error('❌ Folders fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch folders', details: error.message });
//   }
// });

// // 2. Get analysis results for a folder
// app.get('/api/jobs/:jobId/analysis', async (req, res) => {
//   try {
//     const { jobId } = req.params;
//     console.log(`📥 Request for analysis of folder: ${jobId}`);
    
//     // Get folder
//     const folder = await Folder.findById(jobId);
//     if (!folder) {
//       return res.status(404).json({ error: 'Folder not found' });
//     }

//     // Get all videos in this folder
//     const videos = await Video.find({ folderId: jobId });
//     console.log(`📹 Found ${videos.length} video(s) in folder`);
    
//     // Get frames for all videos in this folder
//     const videoIds = videos.map(v => v._id);
//     const frames = await Frame.find({ videoId: { $in: videoIds } });
//     console.log(`🖼️ Found ${frames.length} frame(s) for videos`);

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

//     console.log(`✅ Returning ${analysisResults.length} analysis result(s)`);
//     res.status(200).json(analysisResults);
//   } catch (error) {
//     console.error('❌ Analysis fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch analysis results', details: error.message });
//   }
// });

// // 3. Get frames for a specific video
// app.get('/api/videos/:videoId/frames', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const frames = await Frame.find({ videoId: videoId })
//       .sort({ timestamp: 1 })
//       .limit(20);
    
//     if (!frames || frames.length === 0) {
//       return res.status(200).json([]); // Return empty array instead of error
//     }

//     res.status(200).json(frames);
//   } catch (error) {
//     console.error('Frames fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch frames' });
//   }
// });

// // 4. Get specific video details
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

// // 5. Health check
// app.get('/api/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'OK', 
//     timestamp: new Date().toISOString(),
//     database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
//     sampleData: 'Available at /api/folders'
//   });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error('❌ Server error:', err.stack);
//   res.status(500).json({ 
//     error: 'Something went wrong!',
//     message: err.message 
//   });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`🌐 API available at: http://localhost:${PORT}`);
//   console.log(`📁 Folders endpoint: http://localhost:${PORT}/api/folders`);
//   console.log(`❤️  Health check: http://localhost:${PORT}/api/health`);
// });






const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/video_analysis", {

})
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// Models
const FolderSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    createdBy: String,
    videos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Video" }]
  },
  { timestamps: true }
);

const TimelineSchema = new mongoose.Schema(
  {
    time: String,
    event: String
  },
  { _id: false }
);

const VideoSchema = new mongoose.Schema(
  {
    folderId: { type: mongoose.Schema.Types.ObjectId, ref: "Folder" },
    originalName: String,
    videoUrl: String,
    duration: String,
    shortSummary: String,
    finalSummary: String,
    threatLevel: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "low"
    },
    confidence: Number,
    status: {
      type: String,
      default: "processing"
    },
    timeline: [TimelineSchema],
    overallStats: {
      totalWeapons: { type: Number, default: 0 },
      totalAnomalies: { type: Number, default: 0 },
      totalFaces: { type: Number, default: 0 },
      highestSeverity: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

const FrameSchema = new mongoose.Schema(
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

const Folder = mongoose.model("Folder", FolderSchema);
const Video = mongoose.model("Video", VideoSchema);
const Frame = mongoose.model("Frame", FrameSchema);

// ==================== UPLOAD CONFIGURATION ====================

// Ensure temp and uploads exist
const TEMP_DIR = path.join(__dirname, "temp");
const UPLOADS_ROOT = path.join(__dirname, "uploads");
if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });
if (!fs.existsSync(UPLOADS_ROOT)) fs.mkdirSync(UPLOADS_ROOT, { recursive: true });

// Multer using disk storage into temp dir
const upload = multer({ dest: TEMP_DIR });

// Auto folder generator for single file uploads
function getNextFolderName(basePath = UPLOADS_ROOT) {
  if (!fs.existsSync(basePath)) fs.mkdirSync(basePath);

  const items = fs.readdirSync(basePath);
  const folderNumbers = items
    .filter((name) => name.startsWith("folder"))
    .map((name) => Number(name.replace("folder", "")))
    .filter((num) => !isNaN(num));

  const nextNumber =
    folderNumbers.length === 0 ? 1 : Math.max(...folderNumbers) + 1;

  return `folder${nextNumber}`;
}

// Utility to move (rename) or copy file if rename fails
function moveFileSafe(src, dest) {
  try {
    fs.renameSync(src, dest);
  } catch (e) {
    // fallback to copy + unlink (safer on some platforms)
    fs.copyFileSync(src, dest);
    fs.unlinkSync(src);
  }
}

// ==================== API ROUTES ====================

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Video Analysis API is running',
    endpoints: [
      'POST /api/upload - Upload videos',
      'GET /api/folders - Get all folders',
      'GET /api/jobs/:jobId/analysis - Get analysis for folder',
      'GET /api/videos/:videoId/frames - Get frames for video',
      'GET /api/videos/:videoId - Get video details'
    ]
  });
});



app.post("/", async (req, res) => {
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


// 1. Upload endpoint
app.post("/api/upload", upload.array("files"), async (req, res) => {
  try {
    console.log("---- UPLOAD REQUEST RECEIVED ----");
    console.log("req.body:", req.body);
    console.log("req.files (count):", (req.files || []).length);
    (req.files || []).forEach((f, i) =>
      console.log(`file[${i}] originalname=${f.originalname} path=${f.path}`)
    );

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No files received. Check frontend sending real File objects.",
      });
    }

    // Determine target directory
    const folderNameFromClient =
      req.body && req.body.folderName && req.body.folderName.trim() !== ""
        ? req.body.folderName.trim()
        : null;

    let targetFolderName;
    if (folderNameFromClient) {
      // sanitize folder name (no ../)
      const safeName = path.basename(folderNameFromClient);
      targetFolderName = safeName;
    } else {
      targetFolderName = getNextFolderName();
    }

    const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
    fs.mkdirSync(targetDir, { recursive: true });

    const savedFiles = [];

    // Move each file from temp -> uploads/<targetFolder>/
    req.files.forEach((file) => {
      const originalName = file.originalname;
      const destPath = path.join(targetDir, originalName);
      moveFileSafe(file.path, destPath);
      savedFiles.push(path.relative(process.cwd(), destPath));
    });

    // Create folder entry in MongoDB
    const folder = new Folder({
      name: targetFolderName,
      description: req.body.requirements || "Video analysis folder",
      createdBy: "user",
      videos: []
    });

    await folder.save();

    // Create video entries for each uploaded file
    const videoPromises = req.files.map(async (file) => {
      const video = new Video({
        folderId: folder._id,
        originalName: file.originalname,
        videoUrl: `/uploads/${targetFolderName}/${file.originalname}`,
        duration: "00:00:00",
        shortSummary: "Processing...",
        finalSummary: "",
        threatLevel: "low",
        confidence: 0,
        status: "uploaded",
        timeline: [],
        overallStats: {
          totalWeapons: 0,
          totalAnomalies: 0,
          totalFaces: 0,
          highestSeverity: 0
        }
      });

      await video.save();
      return video._id;
    });

    const videoIds = await Promise.all(videoPromises);
    folder.videos = videoIds;
    await folder.save();

    console.log("📁 Created MongoDB folder:", folder._id);

    // Start Python analysis (pass folder name only)
    try {
      const py = spawn("python", [
        path.join(__dirname, "python", "analyze_folder.py"),
        targetFolderName,
      ], { cwd: process.cwd() });

      py.stdout.on("data", (d) =>
        console.log("PYTHON:", d.toString().trim())
      );
      py.stderr.on("data", (d) =>
        console.log("PYTHON ERROR:", d.toString().trim())
      );

      py.on("close", (code) => {
        console.log(`Python analysis completed with code ${code}`);
      });
    } catch (pyError) {
      console.error("Failed to start Python analysis:", pyError);
    }

    return res.json({
      success: true,
      jobId: targetFolderName,
      folderId: folder._id, // Also return MongoDB folder ID
      storedAt: `uploads/${targetFolderName}/`,
      filesSaved: savedFiles,
      message: "Files stored successfully. Python analysis started."
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return res.status(500).json({ 
      error: "Upload failed.", 
      details: err.message 
    });
  }
});

// 2. Get all folders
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
      completedVideos: folder.videos.filter(v => v.status === "completed").length,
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



app.post("/api/videos", async (req, res) => {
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



// 3. Get analysis results for a folder
app.get('/api/jobs/:jobId/analysis', async (req, res) => {
  try {
    const { jobId } = req.params;
    
    // First try to find folder by name (jobId is folder name from upload)
    let folder = await Folder.findOne({ name: jobId });
    
    // If not found by name, try by MongoDB ID
    if (!folder) {
      folder = await Folder.findById(jobId);
    }
    
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }

    // Get all videos in this folder
    const videos = await Video.find({ folderId: folder._id });
    
    // Get frames for all videos in this folder
    const videoIds = videos.map(v => v._id);
    const frames = await Frame.find({ videoId: { $in: videoIds } });

    // Format data for frontend
    const analysisResults = await Promise.all(videos.map(async (video) => {
      // Get frames for this specific video
      const videoFrames = frames.filter(f => f.videoId.toString() === video._id.toString());
      
      // Format keyFrames for frontend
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
        keyFrames: keyFrames,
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

// 4. Get frames for a specific video
app.get('/api/videos/:videoId/frames', async (req, res) => {
  try {
    const { videoId } = req.params;
    
    const frames = await Frame.find({ videoId: videoId })
      .sort({ timestamp: 1 })
      .limit(20);
    
    res.status(200).json(frames || []); 
  } catch (error) {
    console.error('Frames fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch frames' });
  }
});

// 5. Get specific video details
app.get('/api/videos/:videoId', async (req, res) => {
  try {
    const { videoId } = req.params;
    
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ error: 'Video not found' });
    }

    const frames = await Frame.find({ videoId: videoId }).sort({ timestamp: 1 });
    
    res.status(200).json({
      video: video,
      frames: frames
    });
  } catch (error) {
    console.error('Video fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch video' });
  }
});

// 6. Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🌐 API available at: http://localhost:${PORT}`);
  console.log(`📁 Upload endpoint: POST http://localhost:${PORT}/api/upload`);
  console.log(`📁 Get folders: GET http://localhost:${PORT}/api/folders`);
});



// const express = require("express");
// const cors = require("cors");
// const mongoose = require("mongoose");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const { spawn } = require("child_process");

// const app = express();
// app.use(cors());
// app.use(express.json({ limit: "20mb" }));

// // --------------------------------------------------
// // CONNECT MONGO
// // --------------------------------------------------
// mongoose
//   .connect("mongodb://127.0.0.1:27017/video_analysis")
//   .then(() => console.log("✅ MongoDB Connected"))
//   .catch((err) => {
//     console.error("❌ MongoDB Error:", err.message);
//     process.exit(1);
//   });


// // --------------------------------------------------
// // IMPORT MODELS
// // --------------------------------------------------
// const Folder = require("./models/Folder");
// const Video = require("./models/Video");
// const Frame = require("./models/Frame");


// // --------------------------------------------------
// // LOGGING UTILITIES
// // --------------------------------------------------
// function logDivider(title) {
//   console.log("\n------------------------------------------------------------");
//   console.log(`${title}`);
//   console.log("------------------------------------------------------------");
// }

// // --------------------------------------------------
// // UPLOAD CONFIGURATION
// // --------------------------------------------------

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

// // --------------------------------------------------
// // UPLOAD ROUTE
// // --------------------------------------------------
// // app.post("/api/upload", upload.array("files"), async (req, res) => {
// //   try {
// //     logDivider("UPLOAD REQUEST RECEIVED");
// //     console.log("req.body:", req.body);
// //     console.log("req.files (count):", (req.files || []).length);
    
// //     if (!req.files || req.files.length === 0) {
// //       return res.status(400).json({
// //         success: false,
// //         error: "No files received in req.files. Check frontend sending real File objects.",
// //       });
// //     }

// //     // Determine target directory
// //     const folderNameFromClient =
// //       req.body && req.body.folderName && req.body.folderName.trim() !== ""
// //         ? req.body.folderName.trim()
// //         : null;

// //     let targetFolderName;
// //     if (folderNameFromClient) {
// //       // sanitize folder name (no ../)
// //       const safeName = path.basename(folderNameFromClient);
// //       targetFolderName = safeName;
// //     } else {
// //       targetFolderName = getNextFolderName();
// //     }

// //     const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
// //     fs.mkdirSync(targetDir, { recursive: true });

// //     const savedFiles = [];

// //     // Move each file from temp -> uploads/<targetFolder>/
// //     req.files.forEach((file) => {
// //       const originalName = file.originalname;
// //       const destPath = path.join(targetDir, originalName);
// //       moveFileSafe(file.path, destPath);
// //       savedFiles.push(path.relative(process.cwd(), destPath));
// //     });

// //     // Create folder entry in MongoDB
// //     const folder = new Folder({
// //       name: targetFolderName,
// //       description: req.body.requirements || "Video analysis folder",
// //       createdBy: "user",
// //       videos: []
// //     });

// //     await folder.save();

// //     // Create video entries for each uploaded file
// //     const videoPromises = req.files.map(async (file) => {
// //       const video = new Video({
// //         folderId: folder._id,
// //         originalName: file.originalname,
// //         videoUrl: `/uploads/${targetFolderName}/${file.originalname}`,
// //         duration: "00:00:00",
// //         shortSummary: "Processing...",
// //         finalSummary: "",
// //         threatLevel: "low",
// //         confidence: 0,
// //         status: "uploaded",
// //         timeline: [],
// //         overallStats: {
// //           totalWeapons: 0,
// //           totalAnomalies: 0,
// //           totalFaces: 0,
// //           highestSeverity: 0
// //         }
// //       });

// //       await video.save();
// //       return video._id;
// //     });

// //     const videoIds = await Promise.all(videoPromises);
// //     folder.videos = videoIds;
// //     await folder.save();

// //     console.log("📁 Created MongoDB folder:", folder._id);
// //     console.log("📹 Created videos:", videoIds.length);

// //     // Start Python analysis (pass folder name only)
// //     try {
// //       const py = spawn("python", [
// //         path.join(__dirname, "python", "analyze_folder.py"),
// //         targetFolderName,
// //       ], { cwd: process.cwd() });

// //       py.stdout.on("data", (d) =>
// //         console.log("PYTHON:", d.toString().trim())
// //       );
// //       py.stderr.on("data", (d) =>
// //         console.log("PYTHON ERROR:", d.toString().trim())
// //       );

// //       py.on("close", (code) => {
// //         console.log(`Python analysis completed with code ${code}`);
// //       });
// //     } catch (pyError) {
// //       console.error("Failed to start Python analysis:", pyError);
// //     }

// //     return res.json({
// //       success: true,
// //       jobId: targetFolderName,
// //       folderId: folder._id,
// //       storedAt: `uploads/${targetFolderName}/`,
// //       filesSaved: savedFiles,
// //       message: "Files stored successfully. Python analysis started."
// //     });

// //   } catch (err) {
// //     console.error("UPLOAD ERROR:", err);
// //     return res.status(500).json({ 
// //       error: "Upload failed.", 
// //       details: err.message 
// //     });
// //   }
// // });


app.post("/api/upload", upload.array("files"), async (req, res) => {
  try {
    logDivider("UPLOAD REQUEST RECEIVED");
    console.log("req.body:", req.body);
    console.log("req.files (count):", (req.files || []).length);
    
    // IMPORTANT: When using multer with multipart/form-data,
    // req.body contains the form fields, not req.body.fields
    const { folderName, requirements, createdBy } = req.body;
    
    console.log("Form fields:", { folderName, requirements, createdBy });
    
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No files received in req.files. Check frontend sending real File objects.",
      });
    }

    // Determine target directory
    const folderNameFromClient = folderName && folderName.trim() !== ""
      ? folderName.trim()
      : null;

    let targetFolderName;
    if (folderNameFromClient) {
      // sanitize folder name (no ../)
      const safeName = path.basename(folderNameFromClient);
      targetFolderName = safeName;
    } else {
      targetFolderName = getNextFolderName();
    }

    const targetDir = path.join(UPLOADS_ROOT, targetFolderName);
    fs.mkdirSync(targetDir, { recursive: true });

    const savedFiles = [];

    // Move each file from temp -> uploads/<targetFolder>/
    req.files.forEach((file) => {
      const originalName = file.originalname;
      const destPath = path.join(targetDir, originalName);
      moveFileSafe(file.path, destPath);
      savedFiles.push(path.relative(process.cwd(), destPath));
    });

    // Create folder entry in MongoDB
    const folder = new Folder({
      name: targetFolderName,
      description: requirements || "Video analysis folder",
      createdBy: createdBy || "user",  // Use createdBy from req.body
      videos: []
    });

    await folder.save();

    // Create video entries for each uploaded file
    const videoPromises = req.files.map(async (file) => {
      const video = new Video({
        folderId: folder._id,
        originalName: file.originalname,
        videoUrl: `/uploads/${targetFolderName}/${file.originalname}`,
        duration: "00:00:00",
        shortSummary: "Processing...",
        finalSummary: "",
        threatLevel: "low",
        confidence: 0,
        status: "uploaded",
        timeline: [],
        overallStats: {
          totalWeapons: 0,
          totalAnomalies: 0,
          totalFaces: 0,
          highestSeverity: 0
        }
      });

      await video.save();
      return video._id;
    });

    const videoIds = await Promise.all(videoPromises);
    folder.videos = videoIds;
    await folder.save();

    console.log("📁 Created MongoDB folder:", folder._id);
    console.log("📹 Created videos:", videoIds.length);

    // Start Python analysis (pass folder name only)
    try {
      const py = spawn("python", [
        path.join(__dirname, "python", "analyze_folder.py"),
        targetFolderName,
      ], { cwd: process.cwd() });

      py.stdout.on("data", (d) =>
        console.log("PYTHON:", d.toString().trim())
      );
      py.stderr.on("data", (d) =>
        console.log("PYTHON ERROR:", d.toString().trim())
      );

      py.on("close", (code) => {
        console.log(`Python analysis completed with code ${code}`);
      });
    } catch (pyError) {
      console.error("Failed to start Python analysis:", pyError);
    }

    return res.json({
      success: true,
      jobId: targetFolderName,
      folderId: folder._id,
      folderName: targetFolderName,  // Add this
      storedAt: `uploads/${targetFolderName}/`,
      filesSaved: savedFiles.length,  // Return count instead of array
      videos: videoIds.length,  // Add video count
      message: "Files stored successfully. Python analysis started."
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    return res.status(500).json({ 
      success: false,  // Add success: false
      error: "Upload failed.", 
      details: err.message 
    });
  }
});
// // --------------------------------------------------
// // CREATE FOLDER
// // --------------------------------------------------
app.post("/api/folders", async (req, res) => {
  try {
    logDivider("NEW FOLDER REQUEST");

    const folder = await Folder.create(req.body);

    console.log("📁 Folder Created:");
    console.log("ID:", folder._id);
    console.log("Name:", folder.name);
    console.log("Created By:", folder.createdBy);

    res.status(201).json(folder);
  } catch (err) {
    console.error("❌ Folder Error:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// --------------------------------------------------
// REGISTER NEW VIDEO
// --------------------------------------------------
app.post("/api/videos", async (req, res) => {
  try {
    logDivider("NEW VIDEO REQUEST");

    const video = await Video.create(req.body);

    console.log("🎬 New Video Registered:");
    console.log("Video ID:", video._id);
    console.log("Folder ID:", video.folderId);
    console.log("Original Name:", video.originalName);
    console.log("Duration:", video.duration);

    // Link inside Folder
    await Folder.updateOne(
      { _id: req.body.folderId },
      { $push: { videos: video._id } }
    );

    console.log("🔗 Video linked inside Folder.");

    res.status(201).json(video);
  } catch (err) {
    console.error("❌ Video Creation Error:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// // --------------------------------------------------
// // GET ALL FOLDERS  (Required by Python analyzer)
// // --------------------------------------------------
// app.get("/api/folders", async (req, res) => {
//   try {
//     const folders = await Folder.find().lean();
//     return res.json({ folders });
//   } catch (err) {
//     console.error("❌ GET /folders Error:", err.message);
//     return res.status(500).json({ message: err.message });
//   }
// });

// // --------------------------------------------------
// // GET FOLDER BY NAME (Python uses /api/jobs/:folderName/analysis)
// // --------------------------------------------------
// app.get("/api/jobs/:folderName/analysis", async (req, res) => {
//   try {
//     const folderName = req.params.folderName;

//     const folder = await Folder.findOne({ name: folderName }).lean();

//     if (!folder) {
//       return res.status(404).json({ message: "Folder not found" });
//     }

//     return res.json({
//       folderId: folder._id,
//       name: folder.name,
//       createdBy: folder.createdBy,
//     });

//   } catch (err) {
//     console.error("❌ GET /jobs/:name/analysis Error:", err.message);
//     return res.status(500).json({ message: err.message });
//   }
// });



// --------------------------------------------------
// FRAME EVENT RECEIVED
// --------------------------------------------------
app.post("/api/frames", async (req, res) => {
  try {
    logDivider("FRAME RECEIVED");

    const frame = await Frame.create(req.body);

    console.log("🖼 Frame Stored:");
    console.log("Frame ID:", frame._id);
    console.log("Video ID:", frame.videoId);
    console.log("Timestamp:", frame.timestamp);
    console.log("Summary:", frame.shortSummary);

    let inc = {};

    if (req.body.weapon?.detected)
      inc["overallStats.totalWeapons"] = 1;

    if (req.body.face?.person_id)
      inc["overallStats.totalFaces"] = 1;

    if (req.body.anomaly?.anomaly_type)
      inc["overallStats.totalAnomalies"] = 1;

    let update = {};
    if (Object.keys(inc).length > 0) {
      update.$inc = inc;
    }

    if (req.body.anomaly?.severity_score) {
      update.$max = {
        "overallStats.highestSeverity": req.body.anomaly.severity_score
      };
    }

    // Push timeline event only for meaningful frames
    update.$push = {
      timeline: {
        time: req.body.timestamp,
        event: req.body.shortSummary
      }
    };

    await Video.updateOne({ _id: req.body.videoId }, update);

    console.log("📈 Video Stats Updated:");

    if (inc["overallStats.totalFaces"]) console.log(" + Face Detected");
    if (inc["overallStats.totalWeapons"]) console.log(" + Weapon Detected");
    if (inc["overallStats.totalAnomalies"]) console.log(" + Anomaly Event");

    console.log("🕒 Timeline updated with new event.");

    res.status(201).json(frame);
  } catch (err) {
    console.error("❌ Frame Error:", err.message);
    res.status(500).json({ message: err.message });
  }
});


// --------------------------------------------------
// COMPLETE VIDEO
// --------------------------------------------------
app.post("/api/videos/:id/complete", async (req, res) => {
  try {
    logDivider("VIDEO COMPLETION");

    const videoId = req.params.id;

    const updated = await Video.findByIdAndUpdate(
      videoId,
      { ...req.body, status: "completed" },
      { new: true }
    );

    console.log("🏁 Video Marked as Completed");
    console.log("Video ID:", videoId);
    console.log("Final Summary:", updated.finalSummary);
    console.log("Threat Level:", updated.threatLevel);
    console.log("Confidence:", updated.confidence);
    console.log("Status:", updated.status);

    res.json(updated);
  } catch (err) {
    console.error("❌ Video Complete Error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

// app.get('/', (req, res) => {
//   res.json({ 
//     message: 'Video Analysis API is running',
//     endpoints: [
//       'POST /api/upload - Upload videos',
//       'GET /api/folders - Get all folders',
//       'GET /api/jobs/:jobId/analysis - Get analysis for folder',
//       'GET /api/videos/:videoId/frames - Get frames for video',
//       'GET /api/videos/:videoId - Get video details'
//     ]
//   });
// });



// // 2. Get all folders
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




// app.get('/api/jobs/:jobId/analysis', async (req, res) => {
//   try {
//     const { jobId } = req.params;
    
//     let folder = await Folder.findOne({ name: jobId });
//     if (!folder) folder = await Folder.findById(jobId);
//     if (!folder) return res.status(404).json({ error: 'Folder not found' });

//     const videos = await Video.find({ folderId: folder._id });
    
//     const videoIds = videos.map(v => v._id);
//     const frames = await Frame.find({ videoId: { $in: videoIds } });

//     const analysisResults = await Promise.all(videos.map(async (video) => {
//       const videoFrames = frames.filter(f => f.videoId.toString() === video._id.toString());
      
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


// app.get('/api/videos/:videoId/frames', async (req, res) => {
//   try {
//     const { videoId } = req.params;
    
//     const frames = await Frame.find({ videoId: videoId })
//       .sort({ timestamp: 1 })
//       .limit(20);
    
//     res.status(200).json(frames || []);
//   } catch (error) {
//     console.error('Frames fetch error:', error);
//     res.status(500).json({ error: 'Failed to fetch frames' });
//   }
// });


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


// app.get('/api/health', (req, res) => {
//   res.status(200).json({ 
//     status: 'OK', 
//     timestamp: new Date().toISOString(),
//     database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
//   });
// });



// // --------------------------------------------------
// // START SERVER
// // --------------------------------------------------
// const PORT = 5000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
//   console.log(`📁 Upload endpoint: POST http://localhost:${PORT}/api/upload`);
//   console.log(`📁 Get folders: GET http://localhost:${PORT}/api/folders`);
// });







