// import { useEffect, useState } from "react";

// const API_BASE = "http://localhost:5000/api";

// export default function App() {
//   const [folders, setFolders] = useState([]);
//   const [framesByVideo, setFramesByVideo] = useState({});
//   const [loadingVideoId, setLoadingVideoId] = useState(null);

//   // --------------------------------------------------
//   // Fetch folders + videos
//   // --------------------------------------------------
//   useEffect(() => {
//     fetch(`${API_BASE}/folders`)
//       .then(res => res.json())
//       .then(data => {
//         console.log("📂 Folders loaded:", data);
//         setFolders(data);
//       })
//       .catch(err => console.error("❌ Folder fetch error:", err));
//   }, []);

//   // --------------------------------------------------
//   // Fetch frames for a video
//   // --------------------------------------------------
//   const loadFrames = async (videoId) => {
//     setLoadingVideoId(videoId);

//     try {
//       const res = await fetch(`${API_BASE}/frames/${videoId}`);
//       const data = await res.json();

//       console.log(`🎞 Frames for video ${videoId}:`, data);

//       setFramesByVideo(prev => ({
//         ...prev,
//         [videoId]: Array.isArray(data) ? data : []
//       }));
//     } catch (err) {
//       console.error("❌ Frame fetch error:", err);
//     } finally {
//       setLoadingVideoId(null);
//     }
//   };

//   return (
//     <div style={{ padding: 20, fontFamily: "Arial", background: "#111", color: "#fff", minHeight: "100vh" }}>
//       <h1>📁 Video Analysis Dashboard</h1>

//       {folders.length === 0 && <p>No folders found</p>}

//       {folders.map(folder => (
//         <div key={folder._id} style={card}>
//           <h2>📂 {folder.name}</h2>
//           <p style={{ opacity: 0.8 }}>{folder.description}</p>

//           {folder.videos.length === 0 && (
//             <p style={{ opacity: 0.6 }}>No videos in this folder</p>
//           )}

//           {folder.videos.map(video => (
//             <div key={video._id} style={videoCard}>
//               <h3>🎥 {video.originalName}</h3>

//               <p>Status: <b>{video.status}</b></p>
//               <p>Threat: <b>{video.threatLevel}</b></p>
//               <p>Summary: {video.finalSummary || "—"}</p>

//               <button
//                 onClick={() => loadFrames(video._id)}
//                 disabled={loadingVideoId === video._id}
//                 style={button}
//               >
//                 {loadingVideoId === video._id ? "Loading Frames..." : "Load Frames"}
//               </button>

//               {/* ---------------- FRAMES ---------------- */}
//               {framesByVideo[video._id] && (
//                 <div style={{ marginTop: 15 }}>
//                   {framesByVideo[video._id].length === 0 ? (
//                     <p style={{ opacity: 0.6 }}>No frames found for this video</p>
//                   ) : (
//                     framesByVideo[video._id].map(frame => (
//                       <div key={frame._id} style={frameCard}>
//                         <img
//                           src={frame.imageUrl}
//                           alt="frame"
//                           style={frameImage}
//                           onError={(e) => {
//                             e.target.style.display = "none";
//                             console.error("❌ Image failed:", frame.imageUrl);
//                           }}
//                         />

//                         <div>
//                           <p><b>⏱ Time:</b> {frame.timestamp}</p>
//                           <p><b>📝 Summary:</b> {frame.shortSummary}</p>

//                           {frame.face?.person_id && (
//                             <p>
//                               👤 Face: <b>{frame.face.person_id}</b> 
//                               &nbsp;({frame.face.confidence})
//                             </p>
//                           )}

//                           {frame.weapon?.detected && (
//                             <p>
//                               🔪 Weapon: {frame.weapon.weapon_type} 
//                               &nbsp;({frame.weapon.confidence})
//                             </p>
//                           )}

//                           {frame.anomaly?.anomaly_type && (
//                             <p>
//                               ⚠ Anomaly: {frame.anomaly.anomaly_type} 
//                               &nbsp;(Severity {frame.anomaly.severity_score})
//                             </p>
//                           )}
//                         </div>
//                       </div>
//                     ))
//                   )}
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>
//       ))}
//     </div>
//   );
// }

// --------------------------------------------------
// STYLES
// // --------------------------------------------------
// const card = {
//   border: "1px solid #333",
//   padding: 20,
//   marginBottom: 25,
//   borderRadius: 10,
//   background: "#1a1a1a"
// };

// const videoCard = {
//   border: "1px solid #444",
//   padding: 15,
//   margin: "15px 0",
//   borderRadius: 8,
//   background: "#202020"
// };

// const frameCard = {
//   display: "flex",
//   gap: 15,
//   border: "1px solid #555",
//   padding: 12,
//   marginTop: 12,
//   borderRadius: 8,
//   background: "#2a2a2a"
// };

// const frameImage = {
//   width: 220,
//   borderRadius: 6,
//   objectFit: "cover"
// };

// const button = {
//   marginTop: 10,
//   padding: "8px 14px",
//   borderRadius: 6,
//   background: "#000",
//   color: "#fff",
//   border: "1px solid #555",
//   cursor: "pointer"
// };



import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./components/dashboard";
import Teams from "./components/pages/teams/Teams";
import Sidebar from "./components/sidebars/sidebar";
import UploadSummarize from "./components/pages/upload and summarize/uploadSummarize";
import CaseManagement from "./components/pages/cases/CaseManagement";
import Evidences from "./components/pages/Evidences/Evidences";
import Settings from "./components/pages/settings/Settings";
import "./App.css";

// Wrapper layout
function Layout() {
  return (
    <div className="app">
      {/* Sidebar always visible */}
      <Sidebar />

      {/* Main content only */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/upload" element={<UploadSummarize />} />
          {/* Case management page with Register New Case modal inside */}
          <Route path="/cases" element={<CaseManagement />} />
          <Route path="/live" element={<Evidences />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;



// import React, { useEffect, useState } from "react";
// import io from "socket.io-client";

// const socket = io("http://localhost:5000");

// export default function App() {
//   const [videoData, setVideoData] = useState(null);

//   useEffect(() => {
//     socket.on("videoAnalysisComplete", (data) => {
//       console.log("🔥 Received Final Data:", data);
//       setVideoData(data);
//     });
//   }, []);

//   if (!videoData) {
//     return (
//       <div style={{ padding: 20 }}>
//         <h2>Waiting for video analysis...</h2>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>📹 Video Analysis Result</h1>

//       <h2>Video Name: {videoData.videoName}</h2>
//       <h3>Total Duration: {videoData.totalDuration}</h3>

//       <h3>📝 Final Summary</h3>
//       <p style={{ background: "#eee", padding: 10, borderRadius: 5 }}>
//         {videoData.finalSummary}
//       </p>

//       <h3>🖼 Extracted Frames</h3>

//       {videoData.frames.length === 0 ? (
//         <p>No frames received.</p>
//       ) : (
//         <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
//           {videoData.frames.map((frame, index) => (
//             <div
//               key={index}
//               style={{
//                 border: "1px solid #ccc",
//                 borderRadius: 8,
//                 padding: 10,
//                 width: 250,
//               }}
//             >
//               <img
//                 src={frame.imageUrl}
//                 alt="frame"
//                 style={{
//                   width: "100%",
//                   borderRadius: 5,
//                   marginBottom: 10,
//                 }}
//               />
//               <p><strong>Timestamp:</strong> {frame.timestamp}</p>
//               <p><strong>Duration:</strong> {frame.duration}</p>
//               <p><strong>Summary:</strong> {frame.shortSummary}</p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
