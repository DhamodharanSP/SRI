// // import React, { useRef, useState } from "react";
// // import "./UploadSummarize.css";

// // import ChatPanel from "./ChatPanel";
// // import FileCard from "./FileCard";
// // import { formatBytes, generateAnalysisFor } from "./videoAnalysisUtils";

// // export default function UploadSummarize() {
// //   const [files, setFiles] = useState([]); // {id, file}
// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload"); // 'upload' | 'analyze'
// //   const [analysisResults, setAnalysisResults] = useState([]);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList).map((f) => ({
// //       id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //       file: f,
// //     }));
// //     setFiles((prev) => [...prev, ...arr]);
// //   };

// //   const removeFile = (id) => {
// //     setFiles((prev) => prev.filter((p) => p.id !== id));
// //     setAnalysisResults((prev) => prev.filter((r) => r.id !== id));
// //   };

// //   const onAnalyze = () => {
// //     const results = generateAnalysisFor(files);
// //     setAnalysisResults(results);
// //     setView("analyze");
// //   };

// //   const resetToUpload = () => {
// //     setView("upload");
// //     setAnalysisResults([]);
// //   };

// //   return (
// //     <div className="uploadSummarize-root">
// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>
// //             <p className="upload-sub">
// //               Upload video files. After uploading, you can add requirements and start analysis.
// //             </p>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton} aria-label="Upload file">
// //                 Upload File
// //               </button>

// //               <button className="btn secondary" onClick={onFolderButton} aria-label="Upload folder">
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">{formatBytes(file.size)}</div>
// //                       </div>

// //                       <div className="file-actions">
// //                         <button
// //                           className="btn link small"
// //                           onClick={() => {
// //                             const url = URL.createObjectURL(file);
// //                             window.open(url, "_blank");
// //                             setTimeout(() => URL.revokeObjectURL(url), 1500);
// //                           }}
// //                         >
// //                           Preview
// //                         </button>
// //                         <button className="btn danger small" onClick={() => removeFile(id)}>
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button className="btn primary large" onClick={onAnalyze}>
// //                     Analyze
// //                   </button>
// //                   <button
// //                     className="btn link"
// //                     onClick={() => {
// //                       setFiles([]);
// //                       setRequirements("");
// //                     }}
// //                   >
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <div className="header-left">
// //               <h3 className="analyze-title">Analysis Results</h3>
// //             </div>
// //             <div className="header-right">
// //               <div className="req-display">Requirements: {requirements || "None"}</div>
// //               <button className="btn link back-btn" onClick={resetToUpload}>
// //                 ← Back to upload
// //               </button>
// //             </div>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               <div className="results-grid">
// //                 {analysisResults.map((res) => (
// //                   <FileCard
// //                     key={res.id}
// //                     result={res}
// //                     onRemove={() => removeFile(res.id)}
// //                   />
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }



// // import React, { useRef, useState } from "react";
// // import "./UploadSummarize.css";

// // import ChatPanel from "./ChatPanel";
// // import FileCard from "./FileCard";
// // import { formatBytes } from "./videoAnalysisUtils";

// // export default function UploadSummarize() {
// //   const [files, setFiles] = useState([]); 
// //   // { id, file, folderName? }

// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload"); // 'upload' | 'analyze'
// //   const [analysisResults, setAnalysisResults] = useState([]);
// //   const [isUploading, setIsUploading] = useState(false);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   // =====================================
// //   // ✅ FILE / FOLDER SELECTION (IMPORTANT)
// //   // =====================================
// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList || []);
// //     if (!arr.length) return;

// //     let folderName = "";

// //     // ✅ Detect folder upload
// //     if (arr[0].webkitRelativePath) {
// //       folderName = arr[0].webkitRelativePath.split("/")[0];
// //     }

// //     const wrapped = arr
// //       .filter(f => f.type.startsWith("video/"))
// //       .map((f) => ({
// //         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //         file: f,           // ✅ REAL FILE OBJECT
// //         folderName         // ✅ SAME LOGIC AS UploadArea
// //       }));

// //     setFiles(prev => [...prev, ...wrapped]);
// //   };

// //   // =====================================
// //   // ✅ REMOVE FILE
// //   // =====================================
// //   const removeFile = (id) => {
// //     setFiles(prev => prev.filter(f => f.id !== id));
// //     setAnalysisResults(prev => prev.filter(r => r.id !== id));
// //   };

// //   // =====================================
// //   // ✅ UPLOAD TO BACKEND
// //   // =====================================
// //   const uploadToBackend = async () => {
// //     if (!files.length) return;

// //     const form = new FormData();

// //     files.forEach(f => {
// //       form.append("files", f.file); // ✅ SAME AS UploadArea
// //     });

// //     if (files[0].folderName) {
// //       form.append("folderName", files[0].folderName);
// //     }

// //     if (requirements) {
// //       form.append("requirements", requirements);
// //     }

// //     const res = await fetch("http://localhost:5000/api/upload", {
// //       method: "POST",
// //       body: form
// //     });

// //     if (!res.ok) {
// //       throw new Error("Upload failed");
// //     }

// //     return res.json();
// //   };

// //   // =====================================
// //   // ✅ ANALYZE (REAL BACKEND FLOW)
// //   // =====================================
// //   const onAnalyze = async () => {
// //     try {
// //       setIsUploading(true);

// //       const data = await uploadToBackend();

// //       // Backend should return analysis results
// //       setAnalysisResults(data.results || []);
// //       setView("analyze");

// //     } catch (err) {
// //       console.error("Analysis error:", err);
// //       alert("Upload or analysis failed");
// //     } finally {
// //       setIsUploading(false);
// //     }
// //   };

// //   // =====================================
// //   // ✅ RESET
// //   // =====================================
// //   const resetToUpload = () => {
// //     setView("upload");
// //     setAnalysisResults([]);
// //   };

// //   return (
// //     <div className="uploadSummarize-root">

// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>
// //             <p className="upload-sub">
// //               Upload video files. After uploading, you can add requirements and start analysis.
// //             </p>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton}>
// //                 Upload File
// //               </button>

// //               <button className="btn secondary" onClick={onFolderButton}>
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">
// //                           {formatBytes(file.size)}
// //                         </div>
// //                       </div>

// //                       <div className="file-actions">
// //                         <button
// //                           className="btn link small"
// //                           onClick={() => {
// //                             const url = URL.createObjectURL(file);
// //                             window.open(url, "_blank");
// //                             setTimeout(() => URL.revokeObjectURL(url), 1500);
// //                           }}
// //                         >
// //                           Preview
// //                         </button>

// //                         <button
// //                           className="btn danger small"
// //                           onClick={() => removeFile(id)}
// //                         >
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button
// //                     className="btn primary large"
// //                     onClick={onAnalyze}
// //                     disabled={isUploading}
// //                   >
// //                     {isUploading ? "Uploading..." : "Analyze"}
// //                   </button>

// //                   <button
// //                     className="btn link"
// //                     onClick={() => {
// //                       setFiles([]);
// //                       setRequirements("");
// //                     }}
// //                   >
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <div className="header-left">
// //               <h3 className="analyze-title">Analysis Results</h3>
// //             </div>

// //             <div className="header-right">
// //               <div className="req-display">
// //                 Requirements: {requirements || "None"}
// //               </div>
// //               <button className="btn link back-btn" onClick={resetToUpload}>
// //                 ← Back to upload
// //               </button>
// //             </div>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               <div className="results-grid">
// //                 {analysisResults.map((res) => (
// //                   <FileCard
// //                     key={res.id}
// //                     result={res}
// //                     onRemove={() => removeFile(res.id)}
// //                   />
// //                 ))}
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }






// // import React, { useRef, useState, useEffect } from "react";
// // import "./UploadSummarize.css";

// // import ChatPanel from "./ChatPanel";
// // import VideoAnalysisCard from "./VideoAnalysisCard";
// // import { formatBytes } from "./videoAnalysisUtils";

// // export default function UploadSummarize() {
// //   // ===============================
// //   // STATE
// //   // ===============================
// //   const [files, setFiles] = useState([]);
// //   // { id, file, folderName }

// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload"); // upload | analyze
// //   const [isUploading, setIsUploading] = useState(false);

// //   // ✅ Job-based polling states
// //   const [videoId, setVideoId] = useState(null);
// //   const [status, setStatus] = useState(null); // processing | completed
// //   const [analysisResult, setAnalysisResult] = useState(null);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   // ===============================
// //   // FILE / FOLDER SELECTION
// //   // ===============================
// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList || []);
// //     if (!arr.length) return;

// //     let folderName = "";
// //     if (arr[0].webkitRelativePath) {
// //       folderName = arr[0].webkitRelativePath.split("/")[0];
// //     }

// //     const wrapped = arr
// //       .filter(f => f.type.startsWith("video/"))
// //       .map((f) => ({
// //         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //         file: f,
// //         folderName
// //       }));

// //     setFiles(prev => [...prev, ...wrapped]);
// //   };

// //   // ===============================
// //   // REMOVE FILE
// //   // ===============================
// //   const removeFile = (id) => {
// //     setFiles(prev => prev.filter(f => f.id !== id));
// //   };

// //   // ===============================
// //   // UPLOAD TO BACKEND
// //   // ===============================
// //   const uploadToBackend = async () => {
// //     if (!files.length) return;

// //     const form = new FormData();

// //     files.forEach(f => {
// //       form.append("files", f.file);
// //     });

// //     if (files[0].folderName) {
// //       form.append("folderName", files[0].folderName);
// //     }

// //     if (requirements) {
// //       form.append("requirements", requirements);
// //     }

// //     const res = await fetch("http://localhost:5000/api/upload", {
// //       method: "POST",
// //       body: form
// //     });

// //     if (!res.ok) throw new Error("Upload failed");

// //     return res.json(); // ✅ must return { videoId }
// //   };

// //   // ===============================
// //   // ANALYZE (START JOB)
// //   // ===============================
// //   const onAnalyze = async () => {
// //   try {
// //     setIsUploading(true);

// //     // 1️⃣ Upload
// //     const uploadData = await uploadToBackend();
// //     const jobId = uploadData.jobId; // folder name

// //     setView("analyze");

// //     // 2️⃣ Resolve videoId (keep retrying until Python creates it)
// //     let resolvedVideoId = null;

// //     while (!resolvedVideoId) {
// //       try {
// //         const res = await fetch(
// //           `http://localhost:5000/api/videos/by-folder/${jobId}`
// //         );

// //         if (res.ok) {
// //           const data = await res.json();
// //           resolvedVideoId = data.videoId;
// //           setVideoId(resolvedVideoId);
// //         }
// //       } catch (e) {
// //         // wait and retry
// //       }

// //       if (!resolvedVideoId) {
// //         await new Promise(r => setTimeout(r, 1500));
// //       }
// //     }
// //   } catch (err) {
// //     console.error(err);
// //     alert("Upload failed");
// //   } finally {
// //     setIsUploading(false);
// //   }
// // };


// //   // ===============================
// //   // JOB POLLING (NO REFRESH ✅)
// //   // ===============================
// //   useEffect(() => {
// //   if (!videoId) return;

// //   const interval = setInterval(async () => {
// //     try {
// //       const statusRes = await fetch(
// //         `http://localhost:5000/api/videos/${videoId}/status`
// //       );
// //       const statusData = await statusRes.json();

// //       if (statusData.status === "completed") {
// //         clearInterval(interval);

// //         const analysisRes = await fetch(
// //           `http://localhost:5000/api/analysis/${videoId}`
// //         );
// //         const analysisData = await analysisRes.json();

// //         setResult(analysisData); // ✅ THIS unlocks UI
// //       }
// //     } catch (err) {
// //       console.error("Polling error:", err);
// //     }
// //   }, 2000);

// //   return () => clearInterval(interval);
// // }, [videoId]);
  

// //   // ===============================
// //   // RESET
// //   // ===============================
// //   const resetToUpload = () => {
// //     setView("upload");
// //     setFiles([]);
// //     setRequirements("");
// //     setVideoId(null);
// //     setStatus(null);
// //     setAnalysisResult(null);
// //   };

// //   // ===============================
// //   // RENDER
// //   // ===============================
// //   return (
// //     <div className="uploadSummarize-root">

// //       {/* ================= UPLOAD VIEW ================= */}
// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>
// //             <p className="upload-sub">
// //               Upload video files. After uploading, you can add requirements and start analysis.
// //             </p>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton}>
// //                 Upload File
// //               </button>

// //               <button className="btn secondary" onClick={onFolderButton}>
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">
// //                           {formatBytes(file.size)}
// //                         </div>
// //                       </div>

// //                       <div className="file-actions">
// //                         <button
// //                           className="btn danger small"
// //                           onClick={() => removeFile(id)}
// //                         >
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button
// //                     className="btn primary large"
// //                     onClick={onAnalyze}
// //                     disabled={isUploading}
// //                   >
// //                     {isUploading ? "Uploading..." : "Analyze"}
// //                   </button>

// //                   <button className="btn link" onClick={resetToUpload}>
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {/* ================= ANALYZE VIEW ================= */}
// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <div className="header-left">
// //               <h3 className="analyze-title">Analysis Results</h3>
// //             </div>
// //             <div className="header-right">
// //               <button className="btn link back-btn" onClick={resetToUpload}>
// //                 ← Back to upload
// //               </button>
// //             </div>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               {status !== "completed" && (
// //                 <div style={{ padding: "2rem" }}>
// //                   <h3>🔄 Analyzing video...</h3>
// //                   <p>Status: {status || "starting"}</p>
// //                 </div>
// //               )}

// //               {status === "completed" && analysisResult && (
// //                 <VideoAnalysisCard result={analysisResult} />
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }




// // import React, { useRef, useState, useEffect } from "react";
// // import "./UploadSummarize.css";

// // import ChatPanel from "./ChatPanel";
// // import VideoAnalysisCard from "./VideoAnalysisCard";
// // import { formatBytes } from "./videoAnalysisUtils";

// // export default function UploadSummarize() {
// //   const [files, setFiles] = useState([]);
// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload");

// //   const [isUploading, setIsUploading] = useState(false);

// //   // ✅ jobId-based
// //   const [jobId, setJobId] = useState(null);
// //   const [jobStatus, setJobStatus] = useState(null);
// //   const [analysisResult, setAnalysisResult] = useState(null);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   // ---------------------------
// //   // File / folder selection
// //   // ---------------------------
// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList || []);
// //     if (!arr.length) return;

// //     let folderName = "";
// //     if (arr[0].webkitRelativePath) {
// //       folderName = arr[0].webkitRelativePath.split("/")[0];
// //     }

// //     const wrapped = arr
// //       .filter((f) => f.type.startsWith("video/"))
// //       .map((f) => ({
// //         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //         file: f,
// //         folderName,
// //       }));

// //     setFiles((prev) => [...prev, ...wrapped]);
// //   };

// //   const removeFile = (id) => {
// //     setFiles((prev) => prev.filter((f) => f.id !== id));
// //   };

// //   // ---------------------------
// //   // Upload to backend
// //   // ---------------------------
// //   const uploadToBackend = async () => {
// //     if (!files.length) return;

// //     const form = new FormData();
// //     files.forEach((f) => form.append("files", f.file));

// //     if (files[0].folderName) {
// //       form.append("folderName", files[0].folderName);
// //     }

// //     if (requirements) {
// //       form.append("requirements", requirements);
// //     }

// //     const res = await fetch("http://localhost:5000/api/upload", {
// //       method: "POST",
// //       body: form,
// //     });

// //     if (!res.ok) throw new Error("Upload failed");

// //     return res.json(); // { success, jobId, ... }
// //   };

// //   // ---------------------------
// //   // Start analysis (job)
// //   // ---------------------------
// //   const onAnalyze = async () => {
// //     try {
// //       setIsUploading(true);

// //       const data = await uploadToBackend();
// //       const jobIdFromBackend = data.jobId;

// //       setJobId(jobIdFromBackend);
// //       setJobStatus("starting");
// //       setView("analyze");
// //     } catch (err) {
// //       console.error("Analyze error:", err);
// //       alert("Upload or analysis start failed");
// //     } finally {
// //       setIsUploading(false);
// //     }
// //   };

// //   // ---------------------------
// //   // Poll job by jobId
// //   // ---------------------------
// //   useEffect(() => {
// //     if (!jobId) return;

// //     const interval = setInterval(async () => {
// //       try {
// //         const res = await fetch(
// //           `http://localhost:5000/api/jobs/${jobId}/status`
// //         );
// //         const data = await res.json();

// //         setJobStatus(data.status);

// //         if (data.status === "completed") {
// //           clearInterval(interval);

// //           const analysisRes = await fetch(
// //             `http://localhost:5000/api/jobs/${jobId}/analysis`
// //           );
// //           const analysis = await analysisRes.json();
// //           setAnalysisResult(analysis);
// //         }
// //       } catch (err) {
// //         console.error("Job polling error:", err);
// //       }
// //     }, 2000);

// //     return () => clearInterval(interval);
// //   }, [jobId]);

// //   const resetToUpload = () => {
// //     setView("upload");
// //     setFiles([]);
// //     setRequirements("");
// //     setJobId(null);
// //     setJobStatus(null);
// //     setAnalysisResult(null);
// //   };

// //   // ---------------------------
// //   // Render
// //   // ---------------------------
// //   return (
// //     <div className="uploadSummarize-root">
// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton}>
// //                 Upload File
// //               </button>
// //               <button className="btn secondary" onClick={onFolderButton}>
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">
// //                           {formatBytes(file.size)}
// //                         </div>
// //                       </div>
// //                       <div className="file-actions">
// //                         <button
// //                           className="btn danger small"
// //                           onClick={() => removeFile(id)}
// //                         >
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button
// //                     className="btn primary large"
// //                     onClick={onAnalyze}
// //                     disabled={isUploading}
// //                   >
// //                     {isUploading ? "Uploading..." : "Analyze"}
// //                   </button>
// //                   <button className="btn link" onClick={resetToUpload}>
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <h3 className="analyze-title">Analysis Results</h3>
// //             <button className="btn link back-btn" onClick={resetToUpload}>
// //               ← Back to upload
// //             </button>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               {!analysisResult && (
// //                 <div style={{ padding: "2rem" }}>
// //                   <h3>🔄 Analyzing video...</h3>
// //                   <p>Status: {jobStatus || "starting"}</p>
// //                   <p>Job ID: {jobId}</p>
// //                 </div>
// //               )}

// //               {analysisResult && (
// //                 <VideoAnalysisCard result={analysisResult} detectedFrames={[]} />
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }




// // import React, { useRef, useState, useEffect } from "react";
// // import "./UploadSummarize.css";

// // const ChatPanel = () => {
// //   const [messages, setMessages] = useState([
// //     {
// //       id: 1,
// //       from: "assistant",
// //       text: "Analysis ready. Ask about detections, timelines or request highlights.",
// //     },
// //   ]);
// //   const [text, setText] = useState("");

// //   const send = () => {
// //     if (!text.trim()) return;
// //     const userMsg = { id: Date.now(), from: "user", text: text.trim() };
// //     setMessages((m) => [...m, userMsg]);
// //     setText("");

// //     setTimeout(() => {
// //       setMessages((m) => [
// //         ...m,
// //         {
// //           id: Date.now() + 1,
// //           from: "assistant",
// //           text: `Acknowledged: "${userMsg.text}". I will search across the analyzed videos.`,
// //         },
// //       ]);
// //     }, 600);
// //   };

// //   return (
// //     <div className="chat-panel">
// //       <div className="chat-messages" role="log" aria-live="polite">
// //         {messages.map((m) => (
// //           <div
// //             key={m.id}
// //             className={`chat-message ${
// //               m.from === "assistant" ? "assistant" : "user"
// //             }`}
// //           >
// //             <div className="msg-text">{m.text}</div>
// //           </div>
// //         ))}
// //       </div>

// //       <div className="chat-input">
// //         <input
// //           value={text}
// //           onChange={(e) => setText(e.target.value)}
// //           placeholder="Ask the analyzer (e.g., show loitering events)..."
// //           onKeyDown={(e) => {
// //             if (e.key === "Enter") send();
// //           }}
// //         />
// //         <button className="btn primary" onClick={send}>
// //           Send
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const VideoAnalysisCard = ({ result }) => {
// //   const [liveVideoInfo, setLiveVideoInfo] = useState(null);
// //   const [liveFrames, setLiveFrames] = useState([]);

// //   useEffect(() => {
// //     // Mock WebSocket connection for demo
// //     const interval = setInterval(() => {
// //       if (Math.random() > 0.7) {
// //         setLiveFrames(prev => [...prev, {
// //           imageUrl: `https://picsum.photos/seed/${Date.now()}/180/100`,
// //           timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
// //           shortSummary: "Motion detected"
// //         }].slice(-4));
// //       }
// //     }, 3000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   const handleDownloadPDF = () => {
// //     const pdfContent = `
// // NSG AI Video Analysis Report
// // Generated: ${new Date().toLocaleString()}

// // FILE: ${result.fileName}
// // Duration: ${result.duration}
// // Threat Level: ${result.threatLevel.toUpperCase()}
// // Confidence: ${result.confidence}%

// // TIMELINE:
// // ${result.timeline.map((item) => `${item.time} - ${item.event}`).join("\n")}

// // SUMMARY:
// // ${result.summary}

// // CONCLUSION:
// // ${result.threatLevel === "high" 
// //   ? "High-risk activity detected. Immediate review recommended." 
// //   : result.threatLevel === "medium" 
// //   ? "Moderate risk indicators present. Requires secondary confirmation." 
// //   : "No significant anomalies detected. Footage appears normal."}
// // `;

// //     const blob = new Blob([pdfContent], { type: "application/pdf" });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = `analysis-${result.fileName}-${Date.now()}.pdf`;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   };

// //   const validFrames = result.keyFrames && Array.isArray(result.keyFrames) ? result.keyFrames : [];

// //   return (
// //     <div className="analysis-result-card">
// //       {liveVideoInfo && (
// //         <div className="live-banner">
// //           <h3>🔵 Live Analysis Running...</h3>
// //           <p><b>Video:</b> {result.fileName}</p>
// //           <p><b>Duration:</b> {result.duration}</p>
// //         </div>
// //       )}

// //       {liveFrames.length > 0 && (
// //         <div className="live-frame-section">
// //           <h4>Real-Time Detected Frames ({liveFrames.length})</h4>
// //           <div className="live-frame-grid">
// //             {liveFrames.map((frame, i) => (
// //               <div className="live-frame-card" key={i}>
// //                 <img src={frame.imageUrl} className="live-frame-thumb" alt="live" />
// //                 <p className="live-frame-meta">
// //                   <b>{frame.timestamp}</b> – {frame.shortSummary}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       <div className="video-header-section">
// //         <div className="video-header-left">
// //           <div className="icon-lg">📹</div>
// //           <div>
// //             <h2 className="video-title">{result.fileName}</h2>
// //             <p className="video-subtitle">High-resolution aerial drone surveillance footage</p>
// //           </div>
// //         </div>
// //         <div className={`threat-badge ${result.threatLevel}`}>
// //           {result.threatLevel.toUpperCase()} THREAT LEVEL
// //         </div>
// //       </div>

// //       <div className="analysis-result-body">
// //         <div className="analysis-column">
// //           <div className="analysis-section">
// //             <div className="section-header">
// //               <div className="section-icon">🕒</div>
// //               <h4 className="section-title">Event Timeline</h4>
// //             </div>
// //             <div className="timeline-list">
// //               {result.timeline.map((event, i) => (
// //                 <div key={i} className="timeline-row">
// //                   <span className="timeline-time">{event.time}</span>
// //                   <span className="timeline-event">{event.event}</span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           <div className="analysis-section">
// //             <div className="section-header">
// //               <div className="section-icon">📊</div>
// //               <h4 className="section-title">Video Metadata</h4>
// //             </div>
// //             <div className="metadata-grid">
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Duration</span>
// //                 <span className="metadata-value">{result.duration}</span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Resolution</span>
// //                 <span className="metadata-value">4K UHD</span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Frame Rate</span>
// //                 <span className="metadata-value">30 FPS</span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Source</span>
// //                 <span className="metadata-value">DJI Mavic 3</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="analysis-column">
// //           <div className="snapshot-card">
// //             <div className="snapshot-card-header">
// //               <div className="section-header">
// //                 <div className="section-icon">⚠️</div>
// //                 <h4 className="section-title">Key Moment Snapshots</h4>
// //               </div>
// //               <span className="snapshot-count">{validFrames.length} frames detected</span>
// //             </div>

// //             <div className="snapshot-frames-container">
// //               {validFrames.length ? (
// //                 validFrames.map((frame, i) => (
// //                   <div className="snapshot-frame" key={i}>
// //                     <div className="snapshot-frame-image-wrapper">
// //                       <img
// //                         src={typeof frame === "string" ? frame : (frame.src || frame.image)}
// //                         className="snapshot-frame-image"
// //                         alt={`Frame ${i + 1}`}
// //                         onError={(e) => {
// //                           e.target.style.display = 'none';
// //                           e.target.parentElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100%; color: #6b7280; font-size: 0.8rem;">No Image</div>';
// //                         }}
// //                       />
// //                       <div className="frame-number">#{i + 1}</div>
// //                     </div>
// //                     <div className="snapshot-frame-meta">
// //                       <span className="snapshot-frame-label">Critical Moment</span>
// //                       <span className="snapshot-frame-time">{result.duration}</span>
// //                     </div>
// //                   </div>
// //                 ))
// //               ) : (
// //                 <div className="snapshot-empty">
// //                   <div className="empty-icon">📷</div>
// //                   <p>No snapshots available for this video.</p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="visualization-section">
// //         <h4 className="section-title">Threat Analysis Dashboard</h4>
// //         <div className="visualization-grid">
// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">🛡️</div>
// //               <h5>AI Confidence</h5>
// //             </div>
// //             <div className="confidence-meter">
// //               <div className="meter-bar">
// //                 <div 
// //                   className="meter-fill" 
// //                   style={{ width: `${result.confidence}%` }}
// //                 ></div>
// //               </div>
// //               <div className="meter-label">{result.confidence}% Accuracy</div>
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon danger">⚠️</div>
// //               <h5>Threat Indicators</h5>
// //             </div>
// //             <div className="indicators-grid">
// //               <div className="indicator-item">
// //                 <span className="indicator-label">Loitering</span>
// //                 <span className="indicator-value high">Detected</span>
// //               </div>
// //               <div className="indicator-item">
// //                 <span className="indicator-label">Restricted Zone</span>
// //                 <span className="indicator-value high">Violated</span>
// //               </div>
// //               <div className="indicator-item">
// //                 <span className="indicator-label">Object Handling</span>
// //                 <span className="indicator-value medium">Suspicious</span>
// //               </div>
// //               <div className="indicator-item">
// //                 <span className="indicator-label">Movement Pattern</span>
// //                 <span className="indicator-value low">Normal</span>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">📍</div>
// //               <h5>Location Data</h5>
// //             </div>
// //             <div className="location-info">
// //               <div className="location-item">
// //                 <span className="location-label">Coordinates</span>
// //                 <span className="location-value">40.7128° N, 74.0060° W</span>
// //               </div>
// //               <div className="location-item">
// //                 <span className="location-label">Facility</span>
// //                 <span className="location-value">Industrial Zone A</span>
// //               </div>
// //               <div className="location-item">
// //                 <span className="location-label">Perimeter</span>
// //                 <span className="location-value">Zone 3 Restricted</span>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">👤</div>
// //               <h5>Subject Analysis</h5>
// //             </div>
// //             <div className="subject-info">
// //               <div className="subject-item">
// //                 <span className="subject-label">Gender</span>
// //                 <span className="subject-value">Male</span>
// //               </div>
// //               <div className="subject-item">
// //                 <span className="subject-label">Height</span>
// //                 <span className="subject-value">5'10" ± 2"</span>
// //               </div>
// //               <div className="subject-item">
// //                 <span className="subject-label">Clothing</span>
// //                 <span className="subject-value">Dark Uniform</span>
// //               </div>
// //               <div className="subject-item">
// //                 <span className="subject-label">Behavior</span>
// //                 <span className="subject-value danger">Suspicious</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="summary-panel">
// //         <div className="section-header">
// //           <div className="section-icon">📄</div>
// //           <h4 className="section-title">Detailed Analysis Report</h4>
// //         </div>

// //         <div className="summary-section">
// //           <h5 className="summary-subtitle">Tactical Summary</h5>
// //           <p className="summary-text">
// //             Aerial surveillance drone detected unauthorized individual within restricted industrial perimeter. 
// //             Subject exhibited suspicious loitering behavior near critical infrastructure for approximately 
// //             1 minute 45 seconds before approaching restricted zone. Video analysis indicates potential 
// //             reconnaissance activity with unusual object handling observed at 00:02:45 mark. Thermal imaging 
// //             confirms single subject, no visible weapons detected.
// //           </p>
// //         </div>

// //         <div className="summary-section">
// //           <h5 className="summary-subtitle">AI Detection Highlights</h5>
// //           <p className="summary-text">
// //             • Motion detection algorithms identified abnormal movement pattern at 00:01:34<br/>
// //             • Facial recognition unable to match subject with authorized personnel database<br/>
// //             • Geofencing alerts triggered when subject crossed virtual perimeter boundary<br/>
// //             • Behavioral analysis indicates 87% probability of pre-operational surveillance<br/>
// //             • Object classification: Unknown handheld device detected
// //           </p>
// //         </div>

// //         <div className="summary-section summary-conclusion">
// //           <h5 className="summary-subtitle">Security Recommendation</h5>
// //           <p className="summary-text">
// //             {result.threatLevel === "high" 
// //               ? "High-risk activity detected. Immediate review recommended." 
// //               : result.threatLevel === "medium" 
// //               ? "Moderate risk indicators present. Requires secondary confirmation." 
// //               : "No significant anomalies detected. Footage appears normal."} 
// //             Immediate dispatch of security personnel recommended 
// //             for visual confirmation. Recommend increasing patrol frequency in Sector 3A 
// //             and reviewing all access logs for past 24 hours. Consider elevating facility 
// //             threat level to yellow status pending further investigation.
// //           </p>
// //         </div>

// //         <div className="summary-actions">
// //           <button className="btn primary report-btn" onClick={handleDownloadPDF}>
// //             <span className="icon-left">📥</span>
// //             Download Full Report (PDF)
// //           </button>
// //           <button className="btn secondary">
// //             <span className="icon-left">⚠️</span>
// //             Escalate to Security
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const formatBytes = (bytes) => {
// //   if (!bytes) return "0 B";
// //   const sizes = ["B", "KB", "MB", "GB"];
// //   const i = Math.floor(Math.log(bytes) / Math.log(1024));
// //   return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
// // };

// // export default function UploadSummarize() {
// //   const [files, setFiles] = useState([]);
// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload");
// //   const [isUploading, setIsUploading] = useState(false);
// //   const [jobId, setJobId] = useState(null);
// //   const [jobStatus, setJobStatus] = useState(null);
// //   const [analysisResult, setAnalysisResult] = useState(null);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList || []);
// //     if (!arr.length) return;

// //     let folderName = "";
// //     if (arr[0].webkitRelativePath) {
// //       folderName = arr[0].webkitRelativePath.split("/")[0];
// //     }

// //     const wrapped = arr
// //       .filter((f) => f.type.startsWith("video/"))
// //       .map((f) => ({
// //         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //         file: f,
// //         folderName,
// //       }));

// //     setFiles((prev) => [...prev, ...wrapped]);
// //   };

// //   const removeFile = (id) => {
// //     setFiles((prev) => prev.filter((f) => f.id !== id));
// //   };

// //   const uploadToBackend = async () => {
// //     if (!files.length) return;

// //     const form = new FormData();
// //     files.forEach((f) => form.append("files", f.file));

// //     if (files[0].folderName) {
// //       form.append("folderName", files[0].folderName);
// //     }

// //     if (requirements) {
// //       form.append("requirements", requirements);
// //     }

// //     const res = await fetch("http://localhost:5000/api/upload", {
// //       method: "POST",
// //       body: form,
// //     });

// //     if (!res.ok) throw new Error("Upload failed");
// //     return res.json();
// //   };

// //   const onAnalyze = async () => {
// //     try {
// //       setIsUploading(true);
// //       const data = await uploadToBackend();
// //       const jobIdFromBackend = data.jobId || `job-${Date.now()}`;
      
// //       setJobId(jobIdFromBackend);
// //       setJobStatus("starting");
// //       setView("analyze");
      
// //       // For demo, simulate analysis after 3 seconds
// //       setTimeout(() => {
// //         setJobStatus("completed");
// //         setAnalysisResult({
// //           fileName: files[0]?.file.name || "surveillance_video.mp4",
// //           duration: "00:01:45",
// //           threatLevel: "high",
// //           confidence: 92,
// //           timeline: [
// //             { time: "00:00:12", event: "Subject enters frame" },
// //             { time: "00:01:34", event: "Loitering detected near restricted zone" },
// //             { time: "00:02:45", event: "Object handling flagged as unusual" },
// //           ],
// //           summary: "Aerial surveillance drone detected unauthorized individual within restricted industrial perimeter. Subject exhibited suspicious loitering behavior near critical infrastructure.",
// //           keyFrames: [
// //             "https://picsum.photos/seed/frame1/300/170",
// //             "https://picsum.photos/seed/frame2/300/170",
// //             "https://picsum.photos/seed/frame3/300/170",
// //           ]
// //         });
// //       }, 3000);
      
// //     } catch (err) {
// //       console.error("Analyze error:", err);
// //       alert("Upload or analysis start failed");
// //     } finally {
// //       setIsUploading(false);
// //     }
// //   };

// //   const resetToUpload = () => {
// //     setView("upload");
// //     setFiles([]);
// //     setRequirements("");
// //     setJobId(null);
// //     setJobStatus(null);
// //     setAnalysisResult(null);
// //   };

// //   return (
// //     <div className="uploadSummarize-root">
// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>
// //             <p className="upload-sub">
// //               Upload video files. After uploading, you can add requirements and start analysis.
// //             </p>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton}>
// //                 Upload File
// //               </button>
// //               <button className="btn secondary" onClick={onFolderButton}>
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">
// //                           {formatBytes(file.size)}
// //                         </div>
// //                       </div>
// //                       <div className="file-actions">
// //                         <button
// //                           className="btn danger small"
// //                           onClick={() => removeFile(id)}
// //                         >
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button
// //                     className="btn primary large"
// //                     onClick={onAnalyze}
// //                     disabled={isUploading}
// //                   >
// //                     {isUploading ? "Uploading..." : "Analyze"}
// //                   </button>
// //                   <button className="btn link" onClick={resetToUpload}>
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <h3 className="analyze-title">Analysis Results</h3>
// //             <button className="btn link back-btn" onClick={resetToUpload}>
// //               ← Back to upload
// //             </button>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               {!analysisResult && (
// //                 <div style={{ padding: "2rem", textAlign: "center" }}>
// //                   <h3>🔄 Analyzing video...</h3>
// //                   <p>Status: {jobStatus || "starting"}</p>
// //                   <p>Job ID: {jobId}</p>
// //                 </div>
// //               )}

// //               {analysisResult && (
// //                 <VideoAnalysisCard result={analysisResult} detectedFrames={[]} />
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }




// // import React, { useRef, useState, useEffect } from "react";
// // import "./UploadSummarize.css";

// // const ChatPanel = () => {
// //   const [messages, setMessages] = useState([
// //     {
// //       id: 1,
// //       from: "assistant",
// //       text: "Analysis ready. Ask about detections, timelines or request highlights.",
// //     },
// //   ]);
// //   const [text, setText] = useState("");

// //   const send = () => {
// //     if (!text.trim()) return;
// //     const userMsg = { id: Date.now(), from: "user", text: text.trim() };
// //     setMessages((m) => [...m, userMsg]);
// //     setText("");

// //     setTimeout(() => {
// //       setMessages((m) => [
// //         ...m,
// //         {
// //           id: Date.now() + 1,
// //           from: "assistant",
// //           text: `Acknowledged: "${userMsg.text}". I will search across the analyzed videos.`,
// //         },
// //       ]);
// //     }, 600);
// //   };

// //   return (
// //     <div className="chat-panel">
// //       <div className="chat-messages" role="log" aria-live="polite">
// //         {messages.map((m) => (
// //           <div
// //             key={m.id}
// //             className={`chat-message ${
// //               m.from === "assistant" ? "assistant" : "user"
// //             }`}
// //           >
// //             <div className="msg-text">{m.text}</div>
// //           </div>
// //         ))}
// //       </div>

// //       <div className="chat-input">
// //         <input
// //           value={text}
// //           onChange={(e) => setText(e.target.value)}
// //           placeholder="Ask the analyzer (e.g., show loitering events)..."
// //           onKeyDown={(e) => {
// //             if (e.key === "Enter") send();
// //           }}
// //         />
// //         <button className="btn primary" onClick={send}>
// //           Send
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const VideoAnalysisCard = ({ result }) => {
// //   const [liveFrames, setLiveFrames] = useState([]);

// //   useEffect(() => {
// //     // Fetch frames for this video if not already loaded
// //     if (result.videoId && result.keyFrames.length === 0) {
// //       fetchFrames();
// //     }
// //   }, [result]);

// //   const fetchFrames = async () => {
// //     try {
// //       const response = await fetch(`http://localhost:5000/api/videos/${result.videoId}/frames`);
// //       const data = await response.json();
// //       if (data) {
// //         setLiveFrames(data.slice(0, 4)); // Show only first 4 frames
// //       }
// //     } catch (error) {
// //       console.error('Error fetching frames:', error);
// //     }
// //   };

// //   const handleDownloadPDF = () => {
// //     const pdfContent = `
// // NSG AI Video Analysis Report
// // Generated: ${new Date().toLocaleString()}

// // FILE: ${result.fileName}
// // Duration: ${result.duration}
// // Threat Level: ${result.threatLevel.toUpperCase()}
// // Confidence: ${result.confidence}%
// // Status: ${result.status}

// // TIMELINE:
// // ${result.timeline.map((item) => `${item.time} - ${item.event}`).join("\n")}

// // SUMMARY:
// // ${result.summary}

// // STATISTICS:
// // - Weapons Detected: ${result.overallStats?.totalWeapons || 0}
// // - Anomalies Found: ${result.overallStats?.totalAnomalies || 0}
// // - Faces Detected: ${result.overallStats?.totalFaces || 0}
// // - Highest Severity: ${result.overallStats?.highestSeverity || 0}
// // `;

// //     const blob = new Blob([pdfContent], { type: "application/pdf" });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement("a");
// //     a.href = url;
// //     a.download = `analysis-${result.fileName}-${Date.now()}.pdf`;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   };

// //   const renderThreatIndicators = () => {
// //     const indicators = [];
    
// //     if (result.overallStats?.totalWeapons > 0) {
// //       indicators.push({
// //         label: "Weapons",
// //         value: result.overallStats.totalWeapons > 0 ? "Detected" : "None",
// //         level: "high"
// //       });
// //     }
    
// //     if (result.overallStats?.totalAnomalies > 0) {
// //       indicators.push({
// //         label: "Anomalies",
// //         value: result.overallStats.totalAnomalies > 0 ? "Found" : "None",
// //         level: result.overallStats.totalAnomalies > 2 ? "high" : "medium"
// //       });
// //     }
    
// //     if (result.overallStats?.totalFaces > 0) {
// //       indicators.push({
// //         label: "Faces",
// //         value: "Detected",
// //         level: "low"
// //       });
// //     }
    
// //     return indicators;
// //   };

// //   return (
// //     <div className="analysis-result-card">
// //       <div className="video-header-section">
// //         <div className="video-header-left">
// //           <div className="icon-lg">📹</div>
// //           <div>
// //             <h2 className="video-title">{result.fileName}</h2>
// //             <p className="video-subtitle">
// //               {result.status === "completed" ? "Analysis complete" : "Analysis in progress"} • Duration: {result.duration}
// //             </p>
// //           </div>
// //         </div>
// //         <div className={`threat-badge ${result.threatLevel}`}>
// //           {result.threatLevel.toUpperCase()} THREAT LEVEL • {result.confidence}% Confidence
// //         </div>
// //       </div>

// //       {result.status !== "completed" && (
// //         <div className="live-banner">
// //           <h3>🔄 Analysis {result.status === "processing" ? "Processing" : "Uploaded"}</h3>
// //           <p>Video analysis is currently {result.status}. Please check back later.</p>
// //         </div>
// //       )}

// //       {liveFrames.length > 0 && (
// //         <div className="live-frame-section">
// //           <h4>Detected Frames ({liveFrames.length})</h4>
// //           <div className="live-frame-grid">
// //             {liveFrames.map((frame, i) => (
// //               <div className="live-frame-card" key={i}>
// //                 <img 
// //                   src={frame.imageUrl} 
// //                   className="live-frame-thumb" 
// //                   alt={`Frame at ${frame.timestamp}`}
// //                   onError={(e) => {
// //                     e.target.src = `https://picsum.photos/seed/${frame._id}/180/100`;
// //                   }}
// //                 />
// //                 <p className="live-frame-meta">
// //                   <b>{frame.timestamp}</b> – {frame.shortSummary || "Detected activity"}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       <div className="analysis-result-body">
// //         <div className="analysis-column">
// //           <div className="analysis-section">
// //             <div className="section-header">
// //               <div className="section-icon">🕒</div>
// //               <h4 className="section-title">Event Timeline</h4>
// //             </div>
// //             <div className="timeline-list">
// //               {result.timeline && result.timeline.length > 0 ? (
// //                 result.timeline.map((event, i) => (
// //                   <div key={i} className="timeline-row">
// //                     <span className="timeline-time">{event.time}</span>
// //                     <span className="timeline-event">{event.event}</span>
// //                   </div>
// //                 ))
// //               ) : (
// //                 <div className="timeline-row">
// //                   <span className="timeline-time">--:--:--</span>
// //                   <span className="timeline-event">No timeline data available</span>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="analysis-section">
// //             <div className="section-header">
// //               <div className="section-icon">📊</div>
// //               <h4 className="section-title">Video Metadata</h4>
// //             </div>
// //             <div className="metadata-grid">
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Duration</span>
// //                 <span className="metadata-value">{result.duration || "Unknown"}</span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Status</span>
// //                 <span className="metadata-value" style={{
// //                   color: result.status === "completed" ? "#15803d" : 
// //                          result.status === "processing" ? "#c2410c" : "#64748b"
// //                 }}>
// //                   {result.status?.toUpperCase() || "UNKNOWN"}
// //                 </span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Confidence</span>
// //                 <span className="metadata-value">{result.confidence}%</span>
// //               </div>
// //               <div className="metadata-item">
// //                 <span className="metadata-label">Threat Level</span>
// //                 <span className="metadata-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>

// //         <div className="analysis-column">
// //           <div className="snapshot-card">
// //             <div className="snapshot-card-header">
// //               <div className="section-header">
// //                 <div className="section-icon">⚠️</div>
// //                 <h4 className="section-title">Key Moment Snapshots</h4>
// //               </div>
// //               <span className="snapshot-count">
// //                 {result.keyFrames?.length || 0} frames detected
// //               </span>
// //             </div>

// //             <div className="snapshot-frames-container">
// //               {result.keyFrames && result.keyFrames.length > 0 ? (
// //                 result.keyFrames.slice(0, 6).map((frame, i) => (
// //                   <div className="snapshot-frame" key={i}>
// //                     <div className="snapshot-frame-image-wrapper">
// //                       <img
// //                         src={frame.imageUrl || `https://picsum.photos/seed/${result.fileName}-${i}/300/170`}
// //                         className="snapshot-frame-image"
// //                         alt={`Frame ${i + 1}`}
// //                         onError={(e) => {
// //                           e.target.src = `https://picsum.photos/seed/${result.fileName}-${i}/300/170`;
// //                         }}
// //                       />
// //                       <div className="frame-number">#{i + 1}</div>
// //                     </div>
// //                     <div className="snapshot-frame-meta">
// //                       <span className="snapshot-frame-label">
// //                         {frame.shortSummary?.substring(0, 20) || "Key Moment"}
// //                       </span>
// //                       <span className="snapshot-frame-time">{frame.timestamp || "00:00:00"}</span>
// //                     </div>
// //                   </div>
// //                 ))
// //               ) : (
// //                 <div className="snapshot-empty">
// //                   <div className="empty-icon">📷</div>
// //                   <p>No snapshots available for this video.</p>
// //                   {result.status !== "completed" && (
// //                     <p className="video-subtitle">Analysis is still in progress...</p>
// //                   )}
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="visualization-section">
// //         <h4 className="section-title">Threat Analysis Dashboard</h4>
// //         <div className="visualization-grid">
// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">🛡️</div>
// //               <h5>AI Confidence</h5>
// //             </div>
// //             <div className="confidence-meter">
// //               <div className="meter-bar">
// //                 <div 
// //                   className="meter-fill" 
// //                   style={{ width: `${result.confidence || 0}%` }}
// //                 ></div>
// //               </div>
// //               <div className="meter-label">{result.confidence || 0}% Accuracy</div>
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon danger">⚠️</div>
// //               <h5>Threat Indicators</h5>
// //             </div>
// //             <div className="indicators-grid">
// //               {renderThreatIndicators().map((indicator, i) => (
// //                 <div className="indicator-item" key={i}>
// //                   <span className="indicator-label">{indicator.label}</span>
// //                   <span className={`indicator-value ${indicator.level}`}>
// //                     {indicator.value}
// //                   </span>
// //                 </div>
// //               ))}
// //               {renderThreatIndicators().length === 0 && (
// //                 <div className="indicator-item">
// //                   <span className="indicator-label">No threats</span>
// //                   <span className="indicator-value low">Normal</span>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">📈</div>
// //               <h5>Statistics</h5>
// //             </div>
// //             <div className="location-info">
// //               <div className="location-item">
// //                 <span className="location-label">Weapons</span>
// //                 <span className="location-value">{result.overallStats?.totalWeapons || 0}</span>
// //               </div>
// //               <div className="location-item">
// //                 <span className="location-label">Anomalies</span>
// //                 <span className="location-value">{result.overallStats?.totalAnomalies || 0}</span>
// //               </div>
// //               <div className="location-item">
// //                 <span className="location-label">Faces</span>
// //                 <span className="location-value">{result.overallStats?.totalFaces || 0}</span>
// //               </div>
// //             </div>
// //           </div>

// //           <div className="visual-card">
// //             <div className="visual-header">
// //               <div className="visual-icon">📋</div>
// //               <h5>Status</h5>
// //             </div>
// //             <div className="subject-info">
// //               <div className="subject-item">
// //                 <span className="subject-label">Analysis</span>
// //                 <span className={`subject-value ${result.status === "completed" ? "" : "danger"}`}>
// //                   {result.status === "completed" ? "Complete" : "In Progress"}
// //                 </span>
// //               </div>
// //               <div className="subject-item">
// //                 <span className="subject-label">Frames Analyzed</span>
// //                 <span className="subject-value">{result.keyFrames?.length || 0}</span>
// //               </div>
// //               <div className="subject-item">
// //                 <span className="subject-label">Timeline Events</span>
// //                 <span className="subject-value">{result.timeline?.length || 0}</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="summary-panel">
// //         <div className="section-header">
// //           <div className="section-icon">📄</div>
// //           <h4 className="section-title">Analysis Report</h4>
// //         </div>

// //         <div className="summary-section">
// //           <h5 className="summary-subtitle">Summary</h5>
// //           <p className="summary-text">
// //             {result.summary || result.shortSummary || "No analysis summary available yet."}
// //           </p>
// //         </div>

// //         <div className="summary-section">
// //           <h5 className="summary-subtitle">Detailed Findings</h5>
// //           <p className="summary-text">
// //             {result.timeline && result.timeline.length > 0 ? (
// //               <ul style={{ margin: "10px 0", paddingLeft: "20px" }}>
// //                 {result.timeline.map((item, idx) => (
// //                   <li key={idx} style={{ marginBottom: "5px" }}>
// //                     <strong>{item.time}</strong>: {item.event}
// //                   </li>
// //                 ))}
// //               </ul>
// //             ) : (
// //               "No detailed findings available."
// //             )}
// //           </p>
// //         </div>

// //         <div className="summary-section summary-conclusion">
// //           <h5 className="summary-subtitle">Conclusion</h5>
// //           <p className="summary-text">
// //             {result.threatLevel === "high"
// //               ? "High-risk activity detected. Immediate review recommended."
// //               : result.threatLevel === "medium"
// //               ? "Moderate risk indicators present. Requires secondary confirmation."
// //               : "No significant anomalies detected. Footage appears normal."}
// //           </p>
// //         </div>

// //         <div className="summary-actions">
// //           <button className="btn primary report-btn" onClick={handleDownloadPDF}>
// //             <span className="icon-left">📥</span>
// //             Download Full Report (PDF)
// //           </button>
// //           <button className="btn secondary">
// //             <span className="icon-left">⚠️</span>
// //             Escalate to Security
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const formatBytes = (bytes) => {
// //   if (!bytes) return "0 B";
// //   const sizes = ["B", "KB", "MB", "GB"];
// //   const i = Math.floor(Math.log(bytes) / Math.log(1024));
// //   return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
// // };

// // export default function UploadSummarize() {
// //   const [files, setFiles] = useState([]);
// //   const [requirements, setRequirements] = useState("");
// //   const [view, setView] = useState("upload");
// //   const [isUploading, setIsUploading] = useState(false);
// //   const [jobId, setJobId] = useState(null);
// //   const [jobStatus, setJobStatus] = useState(null);
// //   const [analysisResults, setAnalysisResults] = useState([]);
// //   const [pollingInterval, setPollingInterval] = useState(null);

// //   const fileInputRef = useRef(null);
// //   const folderInputRef = useRef(null);

// //   const onFileButton = () => fileInputRef.current?.click();
// //   const onFolderButton = () => folderInputRef.current?.click();

// //   const handleFilesSelected = (fileList) => {
// //     const arr = Array.from(fileList || []);
// //     if (!arr.length) return;

// //     let folderName = "";
// //     if (arr[0].webkitRelativePath) {
// //       folderName = arr[0].webkitRelativePath.split("/")[0];
// //     }

// //     const wrapped = arr
// //       .filter((f) => f.type.startsWith("video/"))
// //       .map((f) => ({
// //         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
// //         file: f,
// //         folderName,
// //       }));

// //     setFiles((prev) => [...prev, ...wrapped]);
// //   };

// //   const removeFile = (id) => {
// //     setFiles((prev) => prev.filter((f) => f.id !== id));
// //   };

// //   const uploadToBackend = async () => {
// //     if (!files.length) return;

// //     const form = new FormData();
// //     files.forEach((f) => form.append("files", f.file));

// //     if (files[0].folderName) {
// //       form.append("folderName", files[0].folderName);
// //     }

// //     if (requirements) {
// //       form.append("requirements", requirements);
// //     }

// //     const res = await fetch("http://localhost:5000/api/upload", {
// //       method: "POST",
// //       body: form,
// //     });

// //     if (!res.ok) throw new Error("Upload failed");
// //     return res.json();
// //   };

// //   const onAnalyze = async () => {
// //     try {
// //       setIsUploading(true);
// //       const data = await uploadToBackend();
// //       const jobIdFromBackend = data.jobId;
      
// //       setJobId(jobIdFromBackend);
// //       setJobStatus("uploaded");
// //       setView("analyze");
      
// //       // Start polling for status
// //       startPolling(jobIdFromBackend);
      
// //     } catch (err) {
// //       console.error("Analyze error:", err);
// //       alert("Upload or analysis start failed");
// //     } finally {
// //       setIsUploading(false);
// //     }
// //   };

// //   const startPolling = (jobId) => {
// //     // Clear any existing interval
// //     if (pollingInterval) {
// //       clearInterval(pollingInterval);
// //     }

// //     const interval = setInterval(async () => {
// //       try {
// //         // Check job status
// //         const statusRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/status`);
// //         const statusData = await statusRes.json();
        
// //         setJobStatus(statusData.status);

// //         if (statusData.status === "completed") {
// //           // Fetch analysis results
// //           const analysisRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/analysis`);
// //           const analysisData = await analysisRes.json();
          
// //           if (analysisData && !analysisData.error) {
// //             setAnalysisResults(analysisData);
// //             clearInterval(interval);
// //             setPollingInterval(null);
// //           }
// //         }
// //       } catch (err) {
// //         console.error("Polling error:", err);
// //       }
// //     }, 3000); // Poll every 3 seconds

// //     setPollingInterval(interval);
// //   };

// //   const resetToUpload = () => {
// //     setView("upload");
// //     setFiles([]);
// //     setRequirements("");
// //     setJobId(null);
// //     setJobStatus(null);
// //     setAnalysisResults([]);
    
// //     if (pollingInterval) {
// //       clearInterval(pollingInterval);
// //       setPollingInterval(null);
// //     }
// //   };

// //   useEffect(() => {
// //     return () => {
// //       if (pollingInterval) {
// //         clearInterval(pollingInterval);
// //       }
// //     };
// //   }, [pollingInterval]);

// //   return (
// //     <div className="uploadSummarize-root">
// //       {view === "upload" && (
// //         <div className="upload-area">
// //           <div className="upload-card large">
// //             <h2 className="upload-title">Upload Files or Folder</h2>
// //             <p className="upload-sub">
// //               Upload video files. After uploading, you can add requirements and start analysis.
// //             </p>

// //             <div className="upload-actions-row">
// //               <button className="btn primary" onClick={onFileButton}>
// //                 Upload File
// //               </button>
// //               <button className="btn secondary" onClick={onFolderButton}>
// //                 Upload Folder
// //               </button>

// //               <input
// //                 ref={fileInputRef}
// //                 type="file"
// //                 accept="video/*"
// //                 multiple
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />

// //               <input
// //                 ref={folderInputRef}
// //                 type="file"
// //                 webkitdirectory="true"
// //                 directory="true"
// //                 style={{ display: "none" }}
// //                 onChange={(e) => {
// //                   handleFilesSelected(e.target.files);
// //                   e.target.value = null;
// //                 }}
// //               />
// //             </div>

// //             <div className="file-list">
// //               <div className="file-list-header">
// //                 <strong>Uploaded Files</strong>
// //                 <span className="count">{files.length}</span>
// //               </div>

// //               {files.length === 0 ? (
// //                 <div className="empty">No files uploaded yet.</div>
// //               ) : (
// //                 <ul className="file-ul">
// //                   {files.map(({ id, file }) => (
// //                     <li key={id} className="file-row">
// //                       <div className="file-meta">
// //                         <div className="file-name">{file.name}</div>
// //                         <div className="file-sub">
// //                           {formatBytes(file.size)}
// //                         </div>
// //                       </div>
// //                       <div className="file-actions">
// //                         <button
// //                           className="btn danger small"
// //                           onClick={() => removeFile(id)}
// //                         >
// //                           Delete
// //                         </button>
// //                       </div>
// //                     </li>
// //                   ))}
// //                 </ul>
// //               )}
// //             </div>

// //             {files.length > 0 && (
// //               <>
// //                 <div className="requirements-block">
// //                   <label className="req-label">Requirements (optional)</label>
// //                   <textarea
// //                     value={requirements}
// //                     onChange={(e) => setRequirements(e.target.value)}
// //                     placeholder="Example: prioritize loitering and object handling detection."
// //                     rows={3}
// //                   />
// //                 </div>

// //                 <div className="upload-cta-row">
// //                   <button
// //                     className="btn primary large"
// //                     onClick={onAnalyze}
// //                     disabled={isUploading}
// //                   >
// //                     {isUploading ? "Uploading..." : "Analyze"}
// //                   </button>
// //                   <button className="btn link" onClick={resetToUpload}>
// //                     Clear All
// //                   </button>
// //                 </div>
// //               </>
// //             )}
// //           </div>
// //         </div>
// //       )}

// //       {view === "analyze" && (
// //         <div className="analyze-area">
// //           <div className="analyze-header">
// //             <h3 className="analyze-title">Analysis Results</h3>
// //             <button className="btn link back-btn" onClick={resetToUpload}>
// //               ← Back to upload
// //             </button>
// //           </div>

// //           <div className="analyze-content">
// //             <div className="chat-side">
// //               <ChatPanel />
// //             </div>

// //             <div className="results-side">
// //               {!analysisResults.length && (
// //                 <div style={{ padding: "2rem", textAlign: "center" }}>
// //                   <h3>
// //                     {jobStatus === "completed" 
// //                       ? "✅ Analysis Complete" 
// //                       : jobStatus === "processing" 
// //                       ? "🔄 Processing Videos..." 
// //                       : "📤 Upload Successful"}
// //                   </h3>
// //                   <p>
// //                     {jobStatus === "completed"
// //                       ? "Fetching analysis results..."
// //                       : jobStatus === "processing"
// //                       ? "AI is analyzing your videos. This may take a few minutes."
// //                       : "Videos uploaded successfully. Starting analysis..."}
// //                   </p>
// //                   <p>Job ID: {jobId}</p>
// //                   <p>Status: {jobStatus || "waiting"}</p>
// //                 </div>
// //               )}

// //               {analysisResults.map((result, index) => (
// //                 <VideoAnalysisCard key={index} result={result} />
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import React, { useRef, useState } from "react";
// import "./UploadSummarize.css";

// const ChatPanel = () => {
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       from: "assistant",
//       text: "Analysis ready. Ask about detections, timelines or request highlights.",
//     },
//   ]);
//   const [text, setText] = useState("");

//   const send = () => {
//     if (!text.trim()) return;
//     const userMsg = { id: Date.now(), from: "user", text: text.trim() };
//     setMessages((m) => [...m, userMsg]);
//     setText("");

//     setTimeout(() => {
//       setMessages((m) => [
//         ...m,
//         {
//           id: Date.now() + 1,
//           from: "assistant",
//           text: `Acknowledged: "${userMsg.text}". I will search across the analyzed videos.`,
//         },
//       ]);
//     }, 600);
//   };

//   return (
//     <div className="chat-panel">
//       <div className="chat-messages" role="log" aria-live="polite">
//         {messages.map((m) => (
//           <div
//             key={m.id}
//             className={`chat-message ${
//               m.from === "assistant" ? "assistant" : "user"
//             }`}
//           >
//             <div className="msg-text">{m.text}</div>
//           </div>
//         ))}
//       </div>

//       <div className="chat-input">
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Ask the analyzer (e.g., show loitering events)..."
//           onKeyDown={(e) => {
//             if (e.key === "Enter") send();
//           }}
//         />
//         <button className="btn primary" onClick={send}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// const VideoAnalysisCard = ({ result }) => {
//   const handleDownloadPDF = () => {
//     const pdfContent = `
// NSG AI Video Analysis Report
// Generated: ${new Date().toLocaleString()}

// FILE: ${result.fileName}
// Duration: ${result.duration}
// Threat Level: ${result.threatLevel.toUpperCase()}
// Confidence: ${result.confidence}%
// Status: ${result.status}

// TIMELINE:
// ${result.timeline.map((item) => `${item.time} - ${item.event}`).join("\n")}

// SUMMARY:
// ${result.summary}

// STATISTICS:
// - Weapons Detected: ${result.overallStats?.totalWeapons || 0}
// - Anomalies Found: ${result.overallStats?.totalAnomalies || 0}
// - Faces Detected: ${result.overallStats?.totalFaces || 0}
// - Highest Severity: ${result.overallStats?.highestSeverity || 0}
// `;

//     const blob = new Blob([pdfContent], { type: "application/pdf" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `analysis-${result.fileName}-${Date.now()}.pdf`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   const renderThreatIndicators = () => {
//     const indicators = [];
    
//     if (result.overallStats?.totalWeapons > 0) {
//       indicators.push({
//         label: "Weapons",
//         value: result.overallStats.totalWeapons > 0 ? "Detected" : "None",
//         level: "high"
//       });
//     }
    
//     if (result.overallStats?.totalAnomalies > 0) {
//       indicators.push({
//         label: "Anomalies",
//         value: result.overallStats.totalAnomalies > 0 ? "Found" : "None",
//         level: result.overallStats.totalAnomalies > 2 ? "high" : "medium"
//       });
//     }
    
//     if (result.overallStats?.totalFaces > 0) {
//       indicators.push({
//         label: "Faces",
//         value: "Detected",
//         level: "low"
//       });
//     }
    
//     return indicators;
//   };

//   return (
//     <div className="analysis-result-card">
//       <div className="video-header-section">
//         <div className="video-header-left">
//           <div className="icon-lg">📹</div>
//           <div>
//             <h2 className="video-title">{result.fileName}</h2>
//             <p className="video-subtitle">
//               {result.status === "completed" ? "Analysis complete" : "Analysis in progress"} • Duration: {result.duration}
//             </p>
//           </div>
//         </div>
//         <div className={`threat-badge ${result.threatLevel}`}>
//           {result.threatLevel.toUpperCase()} THREAT LEVEL • {result.confidence}% Confidence
//         </div>
//       </div>

//       {result.status !== "completed" && (
//         <div className="live-banner">
//           <h3>🔄 Analysis {result.status === "processing" ? "Processing" : "Uploaded"}</h3>
//           <p>Video analysis is currently {result.status}. Please check back later.</p>
//         </div>
//       )}

//       <div className="analysis-result-body">
//         <div className="analysis-column">
//           <div className="analysis-section">
//             <div className="section-header">
//               <div className="section-icon">🕒</div>
//               <h4 className="section-title">Event Timeline</h4>
//             </div>
//             <div className="timeline-list">
//               {result.timeline && result.timeline.length > 0 ? (
//                 result.timeline.map((event, i) => (
//                   <div key={i} className="timeline-row">
//                     <span className="timeline-time">{event.time}</span>
//                     <span className="timeline-event">{event.event}</span>
//                   </div>
//                 ))
//               ) : (
//                 <div className="timeline-row">
//                   <span className="timeline-time">--:--:--</span>
//                   <span className="timeline-event">No timeline data available</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="analysis-section">
//             <div className="section-header">
//               <div className="section-icon">📊</div>
//               <h4 className="section-title">Video Metadata</h4>
//             </div>
//             <div className="metadata-grid">
//               <div className="metadata-item">
//                 <span className="metadata-label">Duration</span>
//                 <span className="metadata-value">{result.duration || "Unknown"}</span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Status</span>
//                 <span className="metadata-value" style={{
//                   color: result.status === "completed" ? "#15803d" : 
//                          result.status === "processing" ? "#c2410c" : "#64748b"
//                 }}>
//                   {result.status?.toUpperCase() || "UNKNOWN"}
//                 </span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Confidence</span>
//                 <span className="metadata-value">{result.confidence}%</span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Threat Level</span>
//                 <span className="metadata-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="analysis-column">
//           <div className="snapshot-card">
//             <div className="snapshot-card-header">
//               <div className="section-header">
//                 <div className="section-icon">⚠️</div>
//                 <h4 className="section-title">Key Moment Snapshots</h4>
//               </div>
//               <span className="snapshot-count">
//                 {result.keyFrames?.length || 0} frames detected
//               </span>
//             </div>

//             <div className="snapshot-frames-container">
//               {result.keyFrames && result.keyFrames.length > 0 ? (
//                 result.keyFrames.slice(0, 6).map((frame, i) => (
//                   <div className="snapshot-frame" key={i}>
//                     <div className="snapshot-frame-image-wrapper">
//                       <img
//                         src={frame.imageUrl || `https://picsum.photos/seed/${result.fileName}-${i}/300/170`}
//                         className="snapshot-frame-image"
//                         alt={`Frame ${i + 1}`}
//                         onError={(e) => {
//                           e.target.src = `https://picsum.photos/seed/${result.fileName}-${i}/300/170`;
//                         }}
//                       />
//                       <div className="frame-number">#{i + 1}</div>
//                     </div>
//                     <div className="snapshot-frame-meta">
//                       <span className="snapshot-frame-label">
//                         {frame.shortSummary?.substring(0, 20) || "Key Moment"}
//                       </span>
//                       <span className="snapshot-frame-time">{frame.timestamp || "00:00:00"}</span>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="snapshot-empty">
//                   <div className="empty-icon">📷</div>
//                   <p>No snapshots available for this video.</p>
//                   {result.status !== "completed" && (
//                     <p className="video-subtitle">Analysis is still in progress...</p>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="visualization-section">
//         <h4 className="section-title">Threat Analysis Dashboard</h4>
//         <div className="visualization-grid">
//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">🛡️</div>
//               <h5>AI Confidence</h5>
//             </div>
//             <div className="confidence-meter">
//               <div className="meter-bar">
//                 <div 
//                   className="meter-fill" 
//                   style={{ width: `${result.confidence || 0}%` }}
//                 ></div>
//               </div>
//               <div className="meter-label">{result.confidence || 0}% Accuracy</div>
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon danger">⚠️</div>
//               <h5>Threat Indicators</h5>
//             </div>
//             <div className="indicators-grid">
//               {renderThreatIndicators().map((indicator, i) => (
//                 <div className="indicator-item" key={i}>
//                   <span className="indicator-label">{indicator.label}</span>
//                   <span className={`indicator-value ${indicator.level}`}>
//                     {indicator.value}
//                   </span>
//                 </div>
//               ))}
//               {renderThreatIndicators().length === 0 && (
//                 <div className="indicator-item">
//                   <span className="indicator-label">No threats</span>
//                   <span className="indicator-value low">Normal</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">📈</div>
//               <h5>Statistics</h5>
//             </div>
//             <div className="location-info">
//               <div className="location-item">
//                 <span className="location-label">Weapons</span>
//                 <span className="location-value">{result.overallStats?.totalWeapons || 0}</span>
//               </div>
//               <div className="location-item">
//                 <span className="location-label">Anomalies</span>
//                 <span className="location-value">{result.overallStats?.totalAnomalies || 0}</span>
//               </div>
//               <div className="location-item">
//                 <span className="location-label">Faces</span>
//                 <span className="location-value">{result.overallStats?.totalFaces || 0}</span>
//               </div>
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">📋</div>
//               <h5>Status</h5>
//             </div>
//             <div className="subject-info">
//               <div className="subject-item">
//                 <span className="subject-label">Analysis</span>
//                 <span className={`subject-value ${result.status === "completed" ? "" : "danger"}`}>
//                   {result.status === "completed" ? "Complete" : "In Progress"}
//                 </span>
//               </div>
//               <div className="subject-item">
//                 <span className="subject-label">Frames Analyzed</span>
//                 <span className="subject-value">{result.keyFrames?.length || 0}</span>
//               </div>
//               <div className="subject-item">
//                 <span className="subject-label">Timeline Events</span>
//                 <span className="subject-value">{result.timeline?.length || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="summary-panel">
//         <div className="section-header">
//           <div className="section-icon">📄</div>
//           <h4 className="section-title">Analysis Report</h4>
//         </div>

//         <div className="summary-section">
//           <h5 className="summary-subtitle">Summary</h5>
//           <p className="summary-text">
//             {result.summary || result.shortSummary || "No analysis summary available yet."}
//           </p>
//         </div>

//         <div className="summary-section">
//           <h5 className="summary-subtitle">Detailed Findings</h5>
//           <p className="summary-text">
//             {result.timeline && result.timeline.length > 0 ? (
//               <ul style={{ margin: "10px 0", paddingLeft: "20px" }}>
//                 {result.timeline.map((item, idx) => (
//                   <li key={idx} style={{ marginBottom: "5px" }}>
//                     <strong>{item.time}</strong>: {item.event}
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               "No detailed findings available."
//             )}
//           </p>
//         </div>

//         <div className="summary-section summary-conclusion">
//           <h5 className="summary-subtitle">Conclusion</h5>
//           <p className="summary-text">
//             {result.threatLevel === "high"
//               ? "High-risk activity detected. Immediate review recommended."
//               : result.threatLevel === "medium"
//               ? "Moderate risk indicators present. Requires secondary confirmation."
//               : "No significant anomalies detected. Footage appears normal."}
//           </p>
//         </div>

//         <div className="summary-actions">
//           <button className="btn primary report-btn" onClick={handleDownloadPDF}>
//             <span className="icon-left">📥</span>
//             Download Full Report (PDF)
//           </button>
//           <button className="btn secondary">
//             <span className="icon-left">⚠️</span>
//             Escalate to Security
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const formatBytes = (bytes) => {
//   if (!bytes) return "0 B";
//   const sizes = ["B", "KB", "MB", "GB"];
//   const i = Math.floor(Math.log(bytes) / Math.log(1024));
//   return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
// };

// export default function UploadSummarize() {
//   const [files, setFiles] = useState([]);
//   const [folderName, setFolderName] = useState("");
//   const [requirements, setRequirements] = useState("");
//   const [view, setView] = useState("upload");
//   const [isUploading, setIsUploading] = useState(false);
//   const [uploadResult, setUploadResult] = useState(null);

//   const fileInputRef = useRef(null);
//   const folderInputRef = useRef(null);

//   const onFileButton = () => fileInputRef.current?.click();
//   const onFolderButton = () => folderInputRef.current?.click();

//   const handleFilesSelected = (fileList) => {
//   const arr = Array.from(fileList || []);
//   if (!arr.length) return;

//   let folderNameFromFiles = "";

//   // When selecting a folder
//   if (arr[0].webkitRelativePath) {
//     folderNameFromFiles = arr[0].webkitRelativePath.split("/")[0];
//     setFolderName(folderNameFromFiles);
//   }

//   const wrapped = arr
//     .filter((f) => f.size > 0 && f.type.startsWith("video/"))
//     .map((f) => ({
//       id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
//       file: f,
//       folderName: folderNameFromFiles,
//     }));

//   setFiles((prev) => [...prev, ...wrapped]);
// };


//   const removeFile = (id) => {
//     setFiles((prev) => prev.filter((f) => f.id !== id));
//   };

//   const uploadToBackend = async () => {
//   if (!files.length) return;

//   const form = new FormData();

//   // Add all video files
//   files.forEach((f) => {
//     if (f.file instanceof File) {
//       form.append("files", f.file);
//     }
//   });

//   // Select folder name
//   let finalFolderName = folderName.trim();

//   // If user uploaded a single video (no folder)
//   if (!finalFolderName) {
//     const firstFileName = files[0].file.name.split(".")[0];
//     const timestamp = Date.now();
//     finalFolderName = `${firstFileName}_${timestamp}`;
//   }

//   form.append("folderName", finalFolderName);

//   // Requirements field (optional)
//   if (requirements.trim()) {
//     form.append("requirements", requirements);
//   }

//   // Backend expects "createdBy"
//   form.append("createdBy", "user");

//   console.log("Uploading to /api/upload...");
//   console.log("Folder:", finalFolderName);
//   console.log("Files:", files.length);

//   try {
//     const res = await fetch("http://localhost:5000/api/upload", {
//       method: "POST",
//       body: form,        // ❗ DO NOT ADD HEADERS HERE
//     });

//     if (!res.ok) {
//       const errorText = await res.text();
//       throw new Error(`Upload failed: ${res.status} - ${errorText}`);
//     }

//     const data = await res.json();
//     console.log("Upload successful:", data);

//     if (!data.success) {
//       throw new Error(data.error || "Upload failed without specific error");
//     }

//     return data;
//   } catch (error) {
//     console.error("Upload error:", error);
//     throw error;
//   }
// };


//   const onAnalyze = async () => {
//     try {
//       setIsUploading(true);
      
//       // Upload files to /api/upload endpoint
//       const uploadData = await uploadToBackend();
      
//       console.log("Upload successful:", uploadData);
      
//       if (uploadData.success) {
//         setUploadResult(uploadData);
//         setView("analyze");
//       } else {
//         throw new Error(uploadData.error || "Upload failed");
//       }
      
//     } catch (err) {
//       console.error("Upload error:", err);
//       alert(`Upload failed: ${err.message}`);
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const resetToUpload = () => {
//     setView("upload");
//     setFiles([]);
//     setFolderName("");
//     setRequirements("");
//     setUploadResult(null);
//   };

//   return (
//     <div className="uploadSummarize-root">
//       {view === "upload" && (
//         <div className="upload-area">
//           <div className="upload-card large">
//             <h2 className="upload-title">Upload Files or Folder</h2>
//             <p className="upload-sub">
//               Upload video files. After uploading, click "Upload & Start Analysis" to send to backend.
//             </p>

//             <div className="upload-actions-row">
//               <button className="btn primary" onClick={onFileButton}>
//                 Upload File
//               </button>
//               <button className="btn secondary" onClick={onFolderButton}>
//                 Upload Folder
//               </button>

//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="video/*"
//                 multiple
//                 style={{ display: "none" }}
//                 onChange={(e) => {
//                   handleFilesSelected(e.target.files);
//                   e.target.value = null;
//                 }}
//               />

//               <input
//                 ref={folderInputRef}
//                 type="file"
//                 webkitdirectory="true"
//                 directory="true"
//                 style={{ display: "none" }}
//                 onChange={(e) => {
//                   handleFilesSelected(e.target.files);
//                   e.target.value = null;
//                 }}
//               />
//             </div>

//             {/* Folder Name Input */}
//             {files.length > 0 && (
//               <div className="folder-name-block">
//                 <label className="req-label">
//                   Folder Name (organizes your uploads)
//                 </label>
//                 <input
//                   type="text"
//                   value={folderName}
//                   onChange={(e) => setFolderName(e.target.value)}
//                   placeholder="Enter a name for this analysis folder"
//                   className="folder-name-input"
//                 />
//                 <small className="folder-name-hint">
//                   Leave empty to auto-generate from file names
//                 </small>
//               </div>
//             )}

//             <div className="file-list">
//               <div className="file-list-header">
//                 <strong>Uploaded Files</strong>
//                 <span className="count">{files.length}</span>
//               </div>

//               {files.length === 0 ? (
//                 <div className="empty">No files uploaded yet.</div>
//               ) : (
//                 <ul className="file-ul">
//                   {files.map(({ id, file, folderName: fileFolder }) => (
//                     <li key={id} className="file-row">
//                       <div className="file-meta">
//                         <div className="file-name">{file.name}</div>
//                         <div className="file-sub">
//                           {formatBytes(file.size)}
//                           {fileFolder && <span> • From: {fileFolder}</span>}
//                         </div>
//                       </div>
//                       <div className="file-actions">
//                         <button
//                           className="btn danger small"
//                           onClick={() => removeFile(id)}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             {files.length > 0 && (
//               <>
//                 <div className="requirements-block">
//                   <label className="req-label">Requirements (optional)</label>
//                   <textarea
//                     value={requirements}
//                     onChange={(e) => setRequirements(e.target.value)}
//                     placeholder="Example: prioritize loitering and object handling detection."
//                     rows={3}
//                   />
//                 </div>

//                 <div className="upload-cta-row">
//                   <button
//                     className="btn primary large"
//                     onClick={onAnalyze}
//                     disabled={isUploading}
//                   >
//                     {isUploading ? "Uploading..." : "Upload & Start Analysis"}
//                   </button>
//                   <button className="btn link" onClick={resetToUpload}>
//                     Clear All
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}

//       {view === "analyze" && (
//         <div className="analyze-area">
//           <div className="analyze-header">
//             <h3 className="analyze-title">
//               Upload Successful
//             </h3>
//             <button className="btn link back-btn" onClick={resetToUpload}>
//               ← Back to upload
//             </button>
//           </div>

//           <div className="analyze-content">
//             <div className="chat-side">
//               <ChatPanel />
//             </div>

//             <div className="results-side">
//               {uploadResult ? (
//                 <div className="upload-success-card">
//                   <div className="success-icon">✅</div>
//                   <h4>Upload and Analysis Started Successfully!</h4>
                  
//                   <div className="upload-details">
//                     <div className="detail-row">
//                       <span className="detail-label">Job ID:</span>
//                       <span className="detail-value">{uploadResult.jobId}</span>
//                     </div>
//                     <div className="detail-row">
//                       <span className="detail-label">Folder ID:</span>
//                       <span className="detail-value">{uploadResult.folderId}</span>
//                     </div>
//                     <div className="detail-row">
//                       <span className="detail-label">Folder Name:</span>
//                       <span className="detail-value">{uploadResult.folderName}</span>
//                     </div>
//                     <div className="detail-row">
//                       <span className="detail-label">Videos Uploaded:</span>
//                       <span className="detail-value">{uploadResult.videos || files.length}</span>
//                     </div>
//                     <div className="detail-row">
//                       <span className="detail-label">Message:</span>
//                       <span className="detail-value">{uploadResult.message}</span>
//                     </div>
//                   </div>

//                   <div className="upload-instructions">
//                     <h5>What happens next:</h5>
//                     <ol>
//                       <li>Files have been saved to: <code>{uploadResult.storedAt}</code></li>
//                       <li>Python analysis has been started in the background</li>
//                       <li>You can check the analysis progress in the "Analysis Results" section</li>
//                       <li>Analysis may take several minutes depending on video length</li>
//                     </ol>
//                   </div>

//                   <div className="upload-actions">
//                     <button className="btn primary">
//                       View Analysis Dashboard
//                     </button>
//                     <button className="btn secondary">
//                       Monitor Progress
//                     </button>
//                   </div>
//                 </div>
//               ) : (
//                 <div className="no-results">
//                   <h3>No upload results available</h3>
//                   <p>Please go back and upload some files.</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }










// // UploadSummarize.jsx
// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft } from "lucide-react";
// import UploadArea from "./UploadArea";
// import AnalysisView from "./AnalysisView";
// import "./uploadSummarize.css";

// export default function UploadSummarize() {
//   const [uploadedFiles, setUploadedFiles] = useState([]);
//   const [analysisResults, setAnalysisResults] = useState([]);
//   const [detectedFrames, setDetectedFrames] = useState([]);
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [showAnalysis, setShowAnalysis] = useState(false);

//   return (
//     <div className="upload-page">
//       {/* Header */}
//       <header className="upload-header">
//         <div className="upload-header-left">
//           <h1 className="upload-title">NSG Video Intelligence</h1>
//           <p className="upload-subtitle">
//             Upload surveillance footage for AI-powered detection, threat
//             assessment, and tactical summarization.
//           </p>
//         </div>

//         {showAnalysis && (
//           <Button
//             variant="outline"
//             className="back-button"
//             onClick={() => setShowAnalysis(false)}
//           >
//             <ArrowLeft className="icon-sm" />
//             <span>Back to Upload</span>
//           </Button>
//         )}
//       </header>

//       {/* Body */}
//       <div className="upload-body">
//         {!showAnalysis ? (
//           <UploadArea
//             uploadedFiles={uploadedFiles}
//             setUploadedFiles={setUploadedFiles}
//             isAnalyzing={isAnalyzing}
//             setIsAnalyzing={setIsAnalyzing}
//             setAnalysisResults={setAnalysisResults}
//             setDetectedFrames={setDetectedFrames}
//             setShowAnalysis={setShowAnalysis}
//           />
//         ) : (
//           <AnalysisView
//             uploadedFiles={uploadedFiles}
//             analysisResults={analysisResults}
//             detectedFrames={detectedFrames}
//           />
//         )}
//       </div>
//     </div>
//   );
// }



// import React, { useRef, useState, useEffect } from "react";
// import "./UploadSummarize.css";
// import jsPDF from "jspdf";
// import "jspdf-autotable";

// const ChatPanel = () => {
//   const [messages, setMessages] = useState([
//     {
//       id: 1,
//       from: "assistant",
//       text: "Analysis ready. Ask about detections, timelines or request highlights.",
//     },
//   ]);
//   const [text, setText] = useState("");

//   const send = () => {
//     if (!text.trim()) return;
//     const userMsg = { id: Date.now(), from: "user", text: text.trim() };
//     setMessages((m) => [...m, userMsg]);
//     setText("");

//     setTimeout(() => {
//       setMessages((m) => [
//         ...m,
//         {
//           id: Date.now() + 1,
//           from: "assistant",
//           text: `Acknowledged: "${userMsg.text}". I will search across the analyzed videos.`,
//         },
//       ]);
//     }, 600);
//   };

//   return (
//     <div className="chat-panel">
//       <div className="chat-messages" role="log" aria-live="polite">
//         {messages.map((m) => (
//           <div
//             key={m.id}
//             className={`chat-message ${
//               m.from === "assistant" ? "assistant" : "user"
//             }`}
//           >
//             <div className="msg-text">{m.text}</div>
//           </div>
//         ))}
//       </div>

//       <div className="chat-input">
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           placeholder="Ask about detections, timelines or request highlights..."
//           onKeyDown={(e) => {
//             if (e.key === "Enter") send();
//           }}
//         />
//         <button className="btn primary" onClick={send}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// };

// const VideoAnalysisCard = ({ result }) => {
//   const [liveFrames, setLiveFrames] = useState([]);
//   const [isLoadingFrames, setIsLoadingFrames] = useState(false);

//   useEffect(() => {
//     if (result.videoId) {
//       fetchFrames();
//     }
//   }, [result.videoId]);

//   const fetchFrames = async () => {
//     try {
//       setIsLoadingFrames(true);
//       const response = await fetch(`http://localhost:5000/api/videos/${result.videoId}/frames`);
//       const data = await response.json();
//       if (data && !data.error) {
//         setLiveFrames(data.slice(0, 6));
//       }
//     } catch (error) {
//       console.error('Error fetching frames:', error);
//       // Use sample frames if API fails
//       setLiveFrames([
//         {
//           imageUrl: `https://picsum.photos/seed/${result.fileName}-1/300/170`,
//           timestamp: "00:00:45",
//           shortSummary: "Sample detection",
//           _id: "frame1"
//         },
//         {
//           imageUrl: `https://picsum.photos/seed/${result.fileName}-2/300/170`,
//           timestamp: "00:01:20",
//           shortSummary: "Another detection",
//           _id: "frame2"
//         }
//       ]);
//     } finally {
//       setIsLoadingFrames(false);
//     }
//   };

//   const handleDownloadPDF = () => {
//     const doc = new jsPDF("p", "mm", "a4");
//     const pageWidth = doc.internal.pageSize.getWidth();
//     let y = 18;

//     doc.setFont("Helvetica", "bold");
//     doc.setFontSize(16);
//     doc.text("NSG – AI VIDEO ANALYSIS REPORT", pageWidth / 2, y, { align: "center" });

//     y += 6;
//     doc.setFontSize(10);
//     doc.setFont("Helvetica", "normal");
//     doc.text(`Generated On: ${new Date().toLocaleString()}`, pageWidth / 2, y, { align: "center" });

//     y += 8;
//     doc.line(10, y, pageWidth - 10, y);
//     y += 10;

//     doc.setFont("Helvetica", "bold");
//     doc.setFontSize(12);
//     doc.text("1. Video Information", 10, y);
//     y += 4;

//     doc.autoTable({
//       startY: y,
//       theme: "grid",
//       styles: { fontSize: 9 },
//       head: [["Field", "Value"]],
//       body: [
//         ["File Name", result.fileName || "N/A"],
//         ["Duration", result.duration || "Unknown"],
//         ["Status", result.status?.toUpperCase() || "UNKNOWN"],
//         ["Threat Level", result.threatLevel?.toUpperCase() || "LOW"],
//         ["Confidence", `${result.confidence || 0}%`],
//       ],
//     });

//     y = doc.lastAutoTable.finalY + 10;

//     doc.setFont("Helvetica", "bold");
//     doc.setFontSize(12);
//     doc.text("2. Executive Summary", 10, y);
//     y += 6;

//     doc.setFont("Helvetica", "normal");
//     doc.setFontSize(10);
//     doc.text(
//       result.summary || "No summary available.",
//       10,
//       y,
//       { maxWidth: pageWidth - 20 }
//     );

//     doc.setFontSize(9);
//     doc.setFont("Helvetica", "italic");
//     doc.text(
//       "System Generated Report – NSG AI Video Analysis Platform",
//       pageWidth / 2,
//       287,
//       { align: "center" }
//     );

//     doc.save(`NSG_Video_Analysis_Report_${Date.now()}.pdf`);
//   };

//   const renderThreatIndicators = () => {
//     const indicators = [];
    
//     if (result.overallStats?.totalWeapons > 0) {
//       indicators.push({
//         label: "Weapons",
//         value: "Detected",
//         level: "high",
//         count: result.overallStats.totalWeapons
//       });
//     }
    
//     if (result.overallStats?.totalAnomalies > 0) {
//       indicators.push({
//         label: "Anomalies",
//         value: result.overallStats.totalAnomalies > 2 ? "Multiple" : "Found",
//         level: result.overallStats.totalAnomalies > 2 ? "high" : "medium",
//         count: result.overallStats.totalAnomalies
//       });
//     }
    
//     if (result.overallStats?.totalFaces > 0) {
//       indicators.push({
//         label: "Faces",
//         value: "Detected",
//         level: "low",
//         count: result.overallStats.totalFaces
//       });
//     }
    
//     if (indicators.length === 0) {
//       indicators.push({
//         label: "Threats",
//         value: "None",
//         level: "low",
//         count: 0
//       });
//     }
    
//     return indicators;
//   };

//   const getStatusColor = (status) => {
//     switch(status) {
//       case "completed": return "#15803d";
//       case "processing": return "#c2410c";
//       case "uploaded": return "#64748b";
//       default: return "#6b7280";
//     }
//   };

//   // Check if result has minimal data to display
//   const hasMinimalData = result && result.fileName && (result.status === "completed" || result.summary || result.timeline?.length > 0);

//   if (!hasMinimalData) {
//     return (
//       <div className="analysis-result-card">
//         <div className="live-banner">
//           <h3>🔄 Analysis In Progress</h3>
//           <p>Video analysis is currently being processed. Please check back later for complete results.</p>
//           <p><strong>File:</strong> {result.fileName || "Unknown file"}</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="analysis-result-card">
//       <div className="video-header-section">
//         <div className="video-header-left">
//           <div className="icon-lg">📹</div>
//           <div>
//             <h2 className="video-title">{result.fileName}</h2>
//             <p className="video-subtitle">
//               {result.status === "completed" ? "Analysis complete" : 
//                result.status === "processing" ? "Analysis in progress" : 
//                "Uploaded"} • Duration: {result.duration || "N/A"}
//             </p>
//           </div>
//         </div>
//         <div className={`threat-badge ${result.threatLevel}`}>
//           {result.threatLevel?.toUpperCase() || "LOW"} THREAT • {result.confidence || 0}% Confidence
//         </div>
//       </div>

//       {result.status !== "completed" && (
//         <div className="live-banner">
//           <h3>🔄 Analysis {result.status === "processing" ? "Processing" : "Uploaded"}</h3>
//           <p>Video analysis is currently {result.status}. Please check back later for complete results.</p>
//         </div>
//       )}

//       {liveFrames.length > 0 && (
//         <div className="live-frame-section">
//           <h4>Detected Frames ({liveFrames.length})</h4>
//           <div className="live-frame-grid">
//             {liveFrames.map((frame, i) => (
//               <div className="live-frame-card" key={i}>
//                 <img 
//                   src={frame.imageUrl || `https://picsum.photos/seed/${frame._id || i}/180/100`}
//                   className="live-frame-thumb" 
//                   alt={`Frame at ${frame.timestamp}`}
//                   onError={(e) => {
//                     e.target.src = `https://picsum.photos/seed/${frame._id || i}/180/100`;
//                   }}
//                 />
//                 <p className="live-frame-meta">
//                   <b>{frame.timestamp || "00:00:00"}</b> – {frame.shortSummary || "Detected activity"}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="analysis-result-body">
//         <div className="analysis-column">
//           <div className="analysis-section">
//             <div className="section-header">
//               <div className="section-icon">🕒</div>
//               <h4 className="section-title">Event Timeline</h4>
//             </div>
//             <div className="timeline-list">
//               {result.timeline && result.timeline.length > 0 ? (
//                 result.timeline.map((event, i) => (
//                   <div key={i} className="timeline-row">
//                     <span className="timeline-time">{event.time}</span>
//                     <span className="timeline-event">{event.event}</span>
//                   </div>
//                 ))
//               ) : (
//                 <div className="timeline-row">
//                   <span className="timeline-time">--:--:--</span>
//                   <span className="timeline-event">No timeline data available</span>
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="analysis-section">
//             <div className="section-header">
//               <div className="section-icon">📊</div>
//               <h4 className="section-title">Video Metadata</h4>
//             </div>
//             <div className="metadata-grid">
//               <div className="metadata-item">
//                 <span className="metadata-label">Duration</span>
//                 <span className="metadata-value">{result.duration || "Unknown"}</span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Status</span>
//                 <span className="metadata-value" style={{ color: getStatusColor(result.status) }}>
//                   {result.status?.toUpperCase() || "UNKNOWN"}
//                 </span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Confidence</span>
//                 <span className="metadata-value">{result.confidence || 0}%</span>
//               </div>
//               <div className="metadata-item">
//                 <span className="metadata-label">Threat Level</span>
//                 <span className="metadata-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="analysis-column">
//           <div className="snapshot-card">
//             <div className="snapshot-card-header">
//               <div className="section-header">
//                 <div className="section-icon">⚠️</div>
//                 <h4 className="section-title">Key Moment Snapshots</h4>
//               </div>
//               <span className="snapshot-count">
//                 {isLoadingFrames ? "Loading..." : `${liveFrames.length} frames`}
//               </span>
//             </div>

//             <div className="snapshot-frames-container">
//               {isLoadingFrames ? (
//                 <div className="snapshot-empty">
//                   <div className="empty-icon">⏳</div>
//                   <p>Loading frames...</p>
//                 </div>
//               ) : liveFrames.length > 0 ? (
//                 liveFrames.slice(0, 6).map((frame, i) => (
//                   <div className="snapshot-frame" key={i}>
//                     <div className="snapshot-frame-image-wrapper">
//                       <img
//                         src={frame.imageUrl || `https://picsum.photos/seed/${frame._id || i}/300/170`}
//                         className="snapshot-frame-image"
//                         alt={`Frame ${i + 1}`}
//                         onError={(e) => {
//                           e.target.src = `https://picsum.photos/seed/${frame._id || i}/300/170`;
//                         }}
//                       />
//                       <div className="frame-number">#{i + 1}</div>
//                     </div>
//                     <div className="snapshot-frame-meta">
//                       <span className="snapshot-frame-label">
//                         {frame.shortSummary?.substring(0, 20) || "Key Moment"}
//                       </span>
//                       <span className="snapshot-frame-time">{frame.timestamp || "00:00:00"}</span>
//                     </div>
//                   </div>
//                 ))
//               ) : (
//                 <div className="snapshot-empty">
//                   <div className="empty-icon">📷</div>
//                   <p>No frames available for this video.</p>
//                   {result.status !== "completed" && (
//                     <p className="video-subtitle">Analysis may still be in progress...</p>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="visualization-section">
//         <h4 className="section-title">Threat Analysis Dashboard</h4>
//         <div className="visualization-grid">
//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">🛡️</div>
//               <h5>AI Confidence</h5>
//             </div>
//             <div className="confidence-meter">
//               <div className="meter-bar">
//                 <div 
//                   className="meter-fill" 
//                   style={{ width: `${result.confidence || 0}%` }}
//                 ></div>
//               </div>
//               <div className="meter-label">{result.confidence || 0}% Accuracy</div>
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon danger">⚠️</div>
//               <h5>Threat Indicators</h5>
//             </div>
//             <div className="indicators-grid">
//               {renderThreatIndicators().map((indicator, i) => (
//                 <div className="indicator-item" key={i}>
//                   <span className="indicator-label">{indicator.label}</span>
//                   <div>
//                     <span className={`indicator-value ${indicator.level}`}>
//                       {indicator.value}
//                     </span>
//                     {indicator.count > 0 && (
//                       <span className="indicator-count"> ({indicator.count})</span>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">📈</div>
//               <h5>Statistics</h5>
//             </div>
//             <div className="location-info">
//               <div className="location-item">
//                 <span className="location-label">Weapons</span>
//                 <span className="location-value">{result.overallStats?.totalWeapons || 0}</span>
//               </div>
//               <div className="location-item">
//                 <span className="location-label">Anomalies</span>
//                 <span className="location-value">{result.overallStats?.totalAnomalies || 0}</span>
//               </div>
//               <div className="location-item">
//                 <span className="location-label">Faces</span>
//                 <span className="location-value">{result.overallStats?.totalFaces || 0}</span>
//               </div>
//               <div className="location-item">
//                 <span className="location-label">Severity</span>
//                 <span className="location-value">{result.overallStats?.highestSeverity || 0}/10</span>
//               </div>
//             </div>
//           </div>

//           <div className="visual-card">
//             <div className="visual-header">
//               <div className="visual-icon">📋</div>
//               <h5>Status Overview</h5>
//             </div>
//             <div className="subject-info">
//               <div className="subject-item">
//                 <span className="subject-label">Analysis Status</span>
//                 <span className={`subject-value ${result.status === "completed" ? "" : "danger"}`}>
//                   {result.status === "completed" ? "Complete" : "In Progress"}
//                 </span>
//               </div>
//               <div className="subject-item">
//                 <span className="subject-label">Frames Analyzed</span>
//                 <span className="subject-value">{liveFrames.length}</span>
//               </div>
//               <div className="subject-item">
//                 <span className="subject-label">Timeline Events</span>
//                 <span className="subject-value">{result.timeline?.length || 0}</span>
//               </div>
//               <div className="subject-item">
//                 <span className="subject-label">Risk Level</span>
//                 <span className="subject-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="summary-panel">
//         <div className="section-header">
//           <div className="section-icon">📄</div>
//           <h4 className="section-title">Analysis Report</h4>
//         </div>

//         <div className="summary-section">
//           <h5 className="summary-subtitle">Summary</h5>
//           <p className="summary-text">
//             {result.summary || result.shortSummary || "No analysis summary available yet. The video may still be processing."}
//           </p>
//         </div>

//         <div className="summary-section">
//           <h5 className="summary-subtitle">Detailed Findings</h5>
//           <p className="summary-text">
//             {result.timeline && result.timeline.length > 0 ? (
//               <ul style={{ margin: "10px 0", paddingLeft: "20px", listStyleType: "none" }}>
//                 {result.timeline.map((item, idx) => (
//                   <li key={idx} style={{ marginBottom: "8px", paddingLeft: "10px", borderLeft: "3px solid #2563eb" }}>
//                     <strong style={{ color: "#2563eb" }}>{item.time}</strong>: {item.event}
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               "No detailed findings available at this time."
//             )}
//           </p>
//         </div>

//         <div className="summary-section summary-conclusion">
//           <h5 className="summary-subtitle">Conclusion</h5>
//           <p className="summary-text">
//             {result.threatLevel === "high"
//               ? "⚠️ High-risk activity detected. Immediate review and response recommended."
//               : result.threatLevel === "medium"
//               ? "⚠️ Moderate risk indicators present. Requires secondary confirmation and monitoring."
//               : "✅ No significant anomalies detected. Footage appears normal."}
//             {result.status !== "completed" && " Note: Analysis is still in progress and results may be incomplete."}
//           </p>
//         </div>

//         <div className="summary-actions">
//           <button className="btn primary report-btn" onClick={handleDownloadPDF}>
//             <span className="icon-left">📥</span>
//             Download Full Report (PDF)
//           </button>
//           {result.threatLevel === "high" && (
//             <button className="btn danger">
//               <span className="icon-left">🚨</span>
//               Escalate to Security
//             </button>
//           )}
//           <button className="btn secondary" onClick={fetchFrames}>
//             <span className="icon-left">🔄</span>
//             Refresh Frames
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// const formatBytes = (bytes) => {
//   if (!bytes) return "0 B";
//   const sizes = ["B", "KB", "MB", "GB"];
//   const i = Math.floor(Math.log(bytes) / Math.log(1024));
//   return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
// };

// export default function UploadSummarize() {
//   const [files, setFiles] = useState([]);
//   const [requirements, setRequirements] = useState("");
//   const [view, setView] = useState("upload");
//   const [isUploading, setIsUploading] = useState(false);
//   const [jobId, setJobId] = useState(null);
//   const [jobStatus, setJobStatus] = useState(null);
//   const [analysisResults, setAnalysisResults] = useState([]);
//   const [pollingInterval, setPollingInterval] = useState(null);
  
//   // For viewing old data
//   const [folders, setFolders] = useState([]);
//   const [selectedFolder, setSelectedFolder] = useState(null);
//   const [isLoadingFolders, setIsLoadingFolders] = useState(false);
//   const [mode, setMode] = useState("upload"); // "upload" or "view"

//   const fileInputRef = useRef(null);
//   const folderInputRef = useRef(null);

//   const onFileButton = () => fileInputRef.current?.click();
//   const onFolderButton = () => folderInputRef.current?.click();

//   // Fetch folders when in view mode
//   useEffect(() => {
//     if (mode === "view") {
//       fetchFolders();
//     }
//   }, [mode]);

//   const fetchFolders = async () => {
//     try {
//       setIsLoadingFolders(true);
//       const response = await fetch('http://localhost:5000/api/folders');
//       const data = await response.json();
//       if (data && !data.error) {
//         setFolders(data);
//         // Select the first folder by default
//         if (data.length > 0 && !selectedFolder) {
//           setSelectedFolder(data[0]._id);
//         }
//       }
//     } catch (err) {
//       console.error('Error fetching folders:', err);
//     } finally {
//       setIsLoadingFolders(false);
//     }
//   };

//   // Fetch analysis when folder is selected in view mode
//   useEffect(() => {
//     if (selectedFolder && mode === "view") {
//       fetchAnalysis(selectedFolder);
//     }
//   }, [selectedFolder, mode]);

//   const fetchAnalysis = async (folderId) => {
//     try {
//       const response = await fetch(`http://localhost:5000/api/jobs/${folderId}/analysis`);
//       const data = await response.json();
//       if (data && !data.error) {
//         setAnalysisResults(data);
//         setView("analyze");
//       }
//     } catch (err) {
//       console.error('Error fetching analysis:', err);
//     }
//   };

//   const getFolderStats = (folder) => {
//     if (!folder.videos) return { total: 0, completed: 0, threats: { high: 0, medium: 0, low: 0 } };
    
//     const threats = { high: 0, medium: 0, low: 0 };
//     folder.videos?.forEach(video => {
//       if (video.threatLevel) {
//         threats[video.threatLevel] = (threats[video.threatLevel] || 0) + 1;
//       }
//     });
    
//     return {
//       total: folder.videos?.length || 0,
//       completed: folder.videos?.filter(v => v.status === 'completed').length || 0,
//       threats
//     };
//   };

//   const handleFilesSelected = (fileList) => {
//     const arr = Array.from(fileList || []);
//     if (!arr.length) return;

//     let folderName = "";
//     if (arr[0].webkitRelativePath) {
//       folderName = arr[0].webkitRelativePath.split("/")[0];
//     }

//     const wrapped = arr
//       .filter((f) => f.type.startsWith("video/"))
//       .map((f) => ({
//         id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
//         file: f,
//         folderName,
//       }));

//     setFiles((prev) => [...prev, ...wrapped]);
//   };

//   const removeFile = (id) => {
//     setFiles((prev) => prev.filter((f) => f.id !== id));
//   };

//   const uploadToBackend = async () => {
//     if (!files.length) return;

//     const form = new FormData();
//     files.forEach((f) => form.append("files", f.file));

//     if (files[0].folderName) {
//       form.append("folderName", files[0].folderName);
//     }

//     if (requirements) {
//       form.append("requirements", requirements);
//     }

//     const res = await fetch("http://localhost:5000/api/upload", {
//       method: "POST",
//       body: form,
//     });

//     if (!res.ok) throw new Error("Upload failed");
//     return res.json();
//   };

//   const onAnalyze = async () => {
//     try {
//       setIsUploading(true);
//       const data = await uploadToBackend();
//       const jobIdFromBackend = data.jobId;
      
//       setJobId(jobIdFromBackend);
//       setJobStatus("uploaded");
//       setView("analyze");
//       setMode("upload");
      
//       // Start polling for status
//       startPolling(jobIdFromBackend);
      
//       // Create placeholder results immediately
//       const placeholderResults = files.map(({ file }, index) => ({
//         videoId: `video-${Date.now()}-${index}`,
//         fileName: file.name,
//         duration: "Calculating...",
//         threatLevel: "low",
//         confidence: 0,
//         status: "uploaded",
//         summary: "Analysis in progress...",
//         timeline: [],
//         overallStats: {
//           totalWeapons: 0,
//           totalAnomalies: 0,
//           totalFaces: 0,
//           highestSeverity: 0
//         },
//         keyFrames: []
//       }));
      
//       setAnalysisResults(placeholderResults);
      
//     } catch (err) {
//       console.error("Analyze error:", err);
//       alert("Upload failed. Please check your backend server.");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const startPolling = (jobId) => {
//     if (pollingInterval) {
//       clearInterval(pollingInterval);
//     }

//     const interval = setInterval(async () => {
//       try {
//         const statusRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/status`);
//         const statusData = await statusRes.json();
        
//         setJobStatus(statusData.status);

//         if (statusData.status === "completed" || statusData.status === "processing") {
//           // Fetch analysis results
//           const analysisRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/analysis`);
//           const analysisData = await analysisRes.json();
          
//           if (analysisData && !analysisData.error) {
//             setAnalysisResults(analysisData);
//             if (statusData.status === "completed") {
//               clearInterval(interval);
//               setPollingInterval(null);
//             }
//           }
//         }
//       } catch (err) {
//         console.error("Polling error:", err);
//       }
//     }, 3000);

//     setPollingInterval(interval);
//   };

//   const resetToUpload = () => {
//     setView("upload");
//     setMode("upload");
//     setFiles([]);
//     setRequirements("");
//     setJobId(null);
//     setJobStatus(null);
//     setAnalysisResults([]);
//     setSelectedFolder(null);
    
//     if (pollingInterval) {
//       clearInterval(pollingInterval);
//       setPollingInterval(null);
//     }
//   };

//   useEffect(() => {
//     return () => {
//       if (pollingInterval) {
//         clearInterval(pollingInterval);
//       }
//     };
//   }, [pollingInterval]);

//   return (
//     <div className="uploadSummarize-root">
//       {/* TOP NAVIGATION */}
//       <div className="mode-selector" style={{ marginBottom: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
//         <button 
//           className={`btn ${mode === "upload" ? "primary" : "secondary"}`}
//           onClick={() => {
//             setMode("upload");
//             setView("upload");
//             setAnalysisResults([]);
//             setSelectedFolder(null);
//           }}
//         >
//           📤 Upload New Videos
//         </button>
//         <button 
//           className={`btn ${mode === "view" ? "primary" : "secondary"}`}
//           onClick={() => {
//             setMode("view");
//             setView("analyze");
//           }}
//         >
//           📁 View Previous Analysis
//         </button>
//       </div>

//       {/* UPLOAD MODE */}
//       {mode === "upload" && view === "upload" && (
//         <div className="upload-area">
//           <div className="upload-card large">
//             <h2 className="upload-title">Upload Files or Folder</h2>
//             <p className="upload-sub">
//               Upload video files. After uploading, you can add requirements and start analysis.
//             </p>

//             <div className="upload-actions-row">
//               <button className="btn primary" onClick={onFileButton}>
//                 Upload File
//               </button>
//               <button className="btn secondary" onClick={onFolderButton}>
//                 Upload Folder
//               </button>

//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="video/*"
//                 multiple
//                 style={{ display: "none" }}
//                 onChange={(e) => {
//                   handleFilesSelected(e.target.files);
//                   e.target.value = null;
//                 }}
//               />

//               <input
//                 ref={folderInputRef}
//                 type="file"
//                 webkitdirectory="true"
//                 directory="true"
//                 style={{ display: "none" }}
//                 onChange={(e) => {
//                   handleFilesSelected(e.target.files);
//                   e.target.value = null;
//                 }}
//               />
//             </div>

//             <div className="file-list">
//               <div className="file-list-header">
//                 <strong>Uploaded Files</strong>
//                 <span className="count">{files.length}</span>
//               </div>

//               {files.length === 0 ? (
//                 <div className="empty">No files uploaded yet.</div>
//               ) : (
//                 <ul className="file-ul">
//                   {files.map(({ id, file }) => (
//                     <li key={id} className="file-row">
//                       <div className="file-meta">
//                         <div className="file-name">{file.name}</div>
//                         <div className="file-sub">
//                           {formatBytes(file.size)}
//                         </div>
//                       </div>
//                       <div className="file-actions">
//                         <button
//                           className="btn danger small"
//                           onClick={() => removeFile(id)}
//                         >
//                           Delete
//                         </button>
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             {files.length > 0 && (
//               <>
//                 <div className="requirements-block">
//                   <label className="req-label">Requirements (optional)</label>
//                   <textarea
//                     value={requirements}
//                     onChange={(e) => setRequirements(e.target.value)}
//                     placeholder="Example: prioritize loitering and object handling detection."
//                     rows={3}
//                   />
//                 </div>

//                 <div className="upload-cta-row">
//                   <button
//                     className="btn primary large"
//                     onClick={onAnalyze}
//                     disabled={isUploading}
//                   >
//                     {isUploading ? "Uploading..." : "Analyze"}
//                   </button>
//                   <button className="btn link" onClick={resetToUpload}>
//                     Clear All
//                   </button>
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       )}

//       {/* ANALYSIS VIEW (for both upload and view modes) */}
//       {view === "analyze" && (
//         <div className="analyze-area">
//           <div className="analyze-header">
//             <h3 className="analyze-title">
//               {mode === "upload" ? "Video Analysis Results" : "Previous Analysis Dashboard"}
//             </h3>
//             <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
//               {mode === "view" && (
//                 <div className="folder-selector">
//                   <select 
//                     value={selectedFolder || ""} 
//                     onChange={(e) => setSelectedFolder(e.target.value)}
//                     className="folder-dropdown"
//                   >
//                     <option value="">Select a folder...</option>
//                     {folders.map(folder => {
//                       const stats = getFolderStats(folder);
//                       return (
//                         <option key={folder._id} value={folder._id}>
//                           {folder.name} ({stats.completed}/{stats.total} videos)
//                         </option>
//                       );
//                     })}
//                   </select>
//                   <button className="btn secondary small" onClick={fetchFolders}>
//                     ↻ Refresh
//                   </button>
//                 </div>
//               )}
//               <button className="btn link back-btn" onClick={resetToUpload}>
//                 ← {mode === "upload" ? "Upload New" : "Back to Options"}
//               </button>
//             </div>
//           </div>

//           <div className="analyze-content">
//             <div className="chat-side">
//               <ChatPanel />
//             </div>

//             <div className="results-side">
//               {mode === "view" && !selectedFolder ? (
//                 <div style={{ padding: "2rem", textAlign: "center" }}>
//                   <h3>Select a Folder</h3>
//                   <p>Please select a folder from the dropdown to view previous analysis results.</p>
//                   {isLoadingFolders && <p>Loading folders...</p>}
//                 </div>
//               ) : analysisResults.length === 0 ? (
//                 <div style={{ padding: "2rem", textAlign: "center" }}>
//                   <h3>
//                     {mode === "upload" 
//                       ? (jobStatus === "completed" 
//                           ? "✅ Analysis Complete" 
//                           : jobStatus === "processing" 
//                           ? "🔄 Processing Videos..." 
//                           : "📤 Upload Successful")
//                       : "No Analysis Results"}
//                   </h3>
//                   <p>
//                     {mode === "upload"
//                       ? (jobStatus === "completed"
//                           ? "Fetching analysis results..."
//                           : jobStatus === "processing"
//                           ? "AI is analyzing your videos. This may take a few minutes."
//                           : "Videos uploaded successfully. Starting analysis...")
//                       : "No analysis results found for the selected folder."}
//                   </p>
//                   {mode === "upload" && (
//                     <>
//                       <p>Job ID: {jobId}</p>
//                       <p>Status: {jobStatus || "waiting"}</p>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <>
//                   {mode === "view" && selectedFolder && folders.find(f => f._id === selectedFolder) && (
//                     <div className="folder-info">
//                       <h4>{folders.find(f => f._id === selectedFolder)?.name}</h4>
//                       <p>{folders.find(f => f._id === selectedFolder)?.description || "No description available"}</p>
//                       <div className="folder-stats">
//                         {(() => {
//                           const stats = getFolderStats(folders.find(f => f._id === selectedFolder));
//                           return (
//                             <>
//                               <span className="stat-item">{stats.total} videos</span>
//                               <span className="stat-item">{stats.completed} completed</span>
//                               {stats.threats.high > 0 && <span className="stat-item danger">⚠️ {stats.threats.high} high threats</span>}
//                               {stats.threats.medium > 0 && <span className="stat-item warning">⚠️ {stats.threats.medium} medium threats</span>}
//                             </>
//                           );
//                         })()}
//                       </div>
//                     </div>
//                   )}
                  
//                   {mode === "upload" && (
//                     <div style={{ marginBottom: '20px', padding: '16px', background: '#f0f9ff', borderRadius: '12px' }}>
//                       <h4 style={{ margin: '0 0 8px 0', color: '#0369a1' }}>
//                         Analysis Results ({analysisResults.length} videos)
//                       </h4>
//                       <p style={{ margin: '0', color: '#475569', fontSize: '0.9rem' }}>
//                         Status: <strong>{jobStatus?.toUpperCase() || "PROCESSING"}</strong> • 
//                         {jobStatus === "completed" ? " ✅ Complete" : " ⏳ In Progress"}
//                       </p>
//                     </div>
//                   )}

//                   {analysisResults.map((result, index) => (
//                     <VideoAnalysisCard key={index} result={result} />
//                   ))}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// } 



import React, { useRef, useState, useEffect } from "react";
import "./UploadSummarize.css";
import jsPDF from "jspdf";
import "jspdf-autotable";

const ChatPanel = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "assistant",
      text: "Analysis ready. Ask about detections, timelines or request highlights.",
    },
  ]);
  const [text, setText] = useState("");

  const send = () => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), from: "user", text: text.trim() };
    setMessages((m) => [...m, userMsg]);
    setText("");

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: Date.now() + 1,
          from: "assistant",
          text: `Acknowledged: "${userMsg.text}". I will search across the analyzed videos.`,
        },
      ]);
    }, 600);
  };

  return (
    <div className="chat-panel">
      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`chat-message ${
              m.from === "assistant" ? "assistant" : "user"
            }`}
          >
            <div className="msg-text">{m.text}</div>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about detections, timelines or request highlights..."
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
        />
        <button className="btn primary" onClick={send}>
          Send
        </button>
      </div>
    </div>
  );
};

const VideoAnalysisCard = ({ result }) => {
  const [liveFrames, setLiveFrames] = useState([]);
  const [isLoadingFrames, setIsLoadingFrames] = useState(false);

  useEffect(() => {
    if (result.videoId) {
      fetchFrames();
    }
  }, [result.videoId]);

  const fetchFrames = async () => {
    try {
      setIsLoadingFrames(true);
      const response = await fetch(`http://localhost:5000/api/videos/${result.videoId}/frames`);
      const data = await response.json();
      if (data && !data.error) {
        setLiveFrames(data.slice(0, 6));
      } else {
        // Use mock frames if API fails
        const mockFrames = [
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg.jpg",
            // imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
            timestamp: "00:14",
            shortSummary: "Suspicious figure detected near entrance",
            _id: "frame1"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278859/events/b69db35e-4fc1-4502-b08d-519d10658e46.jpg",
            // imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278933/events/40d28b38-87cc-4f4d-8a19-72171e665448.jpg",
            timestamp: "00:19",
            shortSummary: "Weapon-like object visible in hand",
            _id: "frame2"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
            timestamp: "00:22",
            shortSummary: "Subject appears to be concealing object",
            _id: "frame3"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278942/events/1009f7a3-b008-4382-824f-2c6fa25ba633.jpg",
            timestamp: "00:26",
            shortSummary: "Rapid movement toward building exit",
            _id: "frame4"
          }
        ];
        setLiveFrames(mockFrames);
      }
    } catch (error) {
      console.error('Error fetching frames:', error);
      // Use mock frames if API fails
      const mockFrames = [
        {
          imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278859/events/b69db35e-4fc1-4502-b08d-519d10658e46.jpg",
          timestamp: "00:14",
          shortSummary: "Suspicious figure detected near entrance",
          _id: "frame1"
        },
        {
          imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278933/events/40d28b38-87cc-4f4d-8a19-72171e665448.jpg",
          timestamp: "00:19",
          shortSummary: "Weapon-like object visible in hand",
          _id: "frame2"
        },
        {
          imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
          timestamp: "00:22",
          shortSummary: "Subject appears to be concealing object",
          _id: "frame3"
        },
        {
          imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278942/events/1009f7a3-b008-4382-824f-2c6fa25ba633.jpg",
          timestamp: "00:26",
          shortSummary: "Rapid movement toward building exit",
          _id: "frame4"
        }
      ];
      setLiveFrames(mockFrames);
    } finally {
      setIsLoadingFrames(false);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = doc.internal.pageSize.getWidth();
    let y = 18;

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(16);
    doc.text("NSG – AI VIDEO ANALYSIS REPORT", pageWidth / 2, y, { align: "center" });

    y += 6;
    doc.setFontSize(10);
    doc.setFont("Helvetica", "normal");
    doc.text(`Generated On: ${new Date().toLocaleString()}`, pageWidth / 2, y, { align: "center" });

    y += 8;
    doc.line(10, y, pageWidth - 10, y);
    y += 10;

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("1. Video Information", 10, y);
    y += 4;

    doc.autoTable({
      startY: y,
      theme: "grid",
      styles: { fontSize: 9 },
      head: [["Field", "Value"]],
      body: [
        ["File Name", result.fileName || "N/A"],
        ["Duration", result.duration || "Unknown"],
        ["Status", result.status?.toUpperCase() || "UNKNOWN"],
        ["Threat Level", result.threatLevel?.toUpperCase() || "LOW"],
        ["Confidence", `${result.confidence || 0}%`],
      ],
    });

    y = doc.lastAutoTable.finalY + 10;

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(12);
    doc.text("2. Executive Summary", 10, y);
    y += 6;

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    doc.text(
      result.summary || "No summary available.",
      10,
      y,
      { maxWidth: pageWidth - 20 }
    );

    doc.setFontSize(9);
    doc.setFont("Helvetica", "italic");
    doc.text(
      "System Generated Report – NSG AI Video Analysis Platform",
      pageWidth / 2,
      287,
      { align: "center" }
    );

    doc.save(`NSG_Video_Analysis_Report_${Date.now()}.pdf`);
  };

  const renderThreatIndicators = () => {
    const indicators = [];
    
    if (result.overallStats?.totalWeapons > 0) {
      indicators.push({
        label: "Weapons",
        value: "Detected",
        level: "high",
        count: result.overallStats.totalWeapons
      });
    }
    
    if (result.overallStats?.totalAnomalies > 0) {
      indicators.push({
        label: "Anomalies",
        value: result.overallStats.totalAnomalies > 2 ? "Multiple" : "Found",
        level: result.overallStats.totalAnomalies > 2 ? "high" : "medium",
        count: result.overallStats.totalAnomalies
      });
    }
    
    if (result.overallStats?.totalFaces > 0) {
      indicators.push({
        label: "Faces",
        value: "Detected",
        level: "low",
        count: result.overallStats.totalFaces
      });
    }
    
    if (indicators.length === 0) {
      indicators.push({
        label: "Threats",
        value: "None",
        level: "low",
        count: 0
      });
    }
    
    return indicators;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "completed": return "#15803d";
      case "processing": return "#c2410c";
      case "uploaded": return "#64748b";
      default: return "#6b7280";
    }
  };

  // Check if result has minimal data to display
  const hasMinimalData = result && result.fileName && (result.status === "completed" || result.summary || result.timeline?.length > 0);

  if (!hasMinimalData) {
    return (
      <div className="analysis-result-card">
        <div className="live-banner">
          <h3>🔄 Analysis In Progress</h3>
          <p>Video analysis is currently being processed. Please check back later for complete results.</p>
          <p><strong>File:</strong> {result.fileName || "Unknown file"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="analysis-result-card">
      <div className="video-header-section">
        <div className="video-header-left">
          <div className="icon-lg">📹</div>
          <div>
            <h2 className="video-title">{result.fileName}</h2>
            <p className="video-subtitle">
              {result.status === "completed" ? "Analysis complete" : 
               result.status === "processing" ? "Analysis in progress" : 
               "Uploaded"} • Duration: {result.duration || "N/A"}
            </p>
          </div>
        </div>
        <div className={`threat-badge ${result.threatLevel}`}>
          {result.threatLevel?.toUpperCase() || "LOW"} THREAT • {result.confidence || 0}% Confidence
        </div>
      </div>

      {result.status !== "completed" && (
        <div className="live-banner">
          <h3>🔄 Analysis {result.status === "processing" ? "Processing" : "Uploaded"}</h3>
          <p>Video analysis is currently {result.status}. Please check back later for complete results.</p>
        </div>
      )}

      {liveFrames.length > 0 && (
        <div className="live-frame-section">
          <h4>Detected Frames ({liveFrames.length})</h4>
          <div className="live-frame-grid">
            {liveFrames.map((frame, i) => (
              <div className="live-frame-card" key={i}>
                <img 
                  src={frame.imageUrl || `https://picsum.photos/seed/${frame._id || i}/180/100`}
                  className="live-frame-thumb" 
                  alt={`Frame at ${frame.timestamp}`}
                  onError={(e) => {
                    e.target.src = `https://picsum.photos/seed/${frame._id || i}/180/100`;
                  }}
                />
                <p className="live-frame-meta">
                  <b>{frame.timestamp || "00:00:00"}</b> – {frame.shortSummary || "Detected activity"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="analysis-result-body">
        <div className="analysis-column">
          <div className="analysis-section">
            <div className="section-header">
              <div className="section-icon">🕒</div>
              <h4 className="section-title">Event Timeline</h4>
            </div>
            <div className="timeline-list">
              {result.timeline && result.timeline.length > 0 ? (
                result.timeline.map((event, i) => (
                  <div key={i} className="timeline-row">
                    <span className="timeline-time">{event.time}</span>
                    <span className="timeline-event">{event.event}</span>
                  </div>
                ))
              ) : (
                <div className="timeline-row">
                  <span className="timeline-time">--:--:--</span>
                  <span className="timeline-event">No timeline data available</span>
                </div>
              )}
            </div>
          </div>

          <div className="analysis-section">
            <div className="section-header">
              <div className="section-icon">📊</div>
              <h4 className="section-title">Video Metadata</h4>
            </div>
            <div className="metadata-grid">
              <div className="metadata-item">
                <span className="metadata-label">Duration</span>
                <span className="metadata-value">{result.duration || "Unknown"}</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Status</span>
                <span className="metadata-value" style={{ color: getStatusColor(result.status) }}>
                  {result.status?.toUpperCase() || "UNKNOWN"}
                </span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Confidence</span>
                <span className="metadata-value">{result.confidence}%</span>
              </div>
              <div className="metadata-item">
                <span className="metadata-label">Threat Level</span>
                <span className="metadata-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="analysis-column">
          <div className="snapshot-card">
            <div className="snapshot-card-header">
              <div className="section-header">
                <div className="section-icon">⚠️</div>
                <h4 className="section-title">Key Moment Snapshots</h4>
              </div>
              <span className="snapshot-count">
                {isLoadingFrames ? "Loading..." : `${liveFrames.length} frames`}
              </span>
            </div>

            <div className="snapshot-frames-container">
              {isLoadingFrames ? (
                <div className="snapshot-empty">
                  <div className="empty-icon">⏳</div>
                  <p>Loading frames...</p>
                </div>
              ) : liveFrames.length > 0 ? (
                liveFrames.slice(0, 6).map((frame, i) => (
                  <div className="snapshot-frame" key={i}>
                    <div className="snapshot-frame-image-wrapper">
                      <img
                        src={frame.imageUrl || `https://picsum.photos/seed/${result.fileName}-${i}/300/170`}
                        className="snapshot-frame-image"
                        alt={`Frame ${i + 1}`}
                        onError={(e) => {
                          e.target.src = `https://picsum.photos/seed/${result.fileName}-${i}/300/170`;
                        }}
                      />
                      <div className="frame-number">#{i + 1}</div>
                    </div>
                    <div className="snapshot-frame-meta">
                      <span className="snapshot-frame-label">
                        {frame.shortSummary?.substring(0, 20) || "Key Moment"}
                      </span>
                      <span className="snapshot-frame-time">{frame.timestamp || "00:00:00"}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="snapshot-empty">
                  <div className="empty-icon">📷</div>
                  <p>No frames available for this video.</p>
                  {result.status !== "completed" && (
                    <p className="video-subtitle">Analysis may still be in progress...</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="visualization-section">
        <h4 className="section-title">Threat Analysis Dashboard</h4>
        <div className="visualization-grid">
          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-icon">🛡️</div>
              <h5>AI Confidence</h5>
            </div>
            <div className="confidence-meter">
              <div className="meter-bar">
                <div 
                  className="meter-fill" 
                  style={{ width: `${result.confidence || 0}%` }}
                ></div>
              </div>
              <div className="meter-label">{result.confidence || 0}% Accuracy</div>
            </div>
          </div>

          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-icon danger">⚠️</div>
              <h5>Threat Indicators</h5>
            </div>
            <div className="indicators-grid">
              {renderThreatIndicators().map((indicator, i) => (
                <div className="indicator-item" key={i}>
                  <span className="indicator-label">{indicator.label}</span>
                  <div>
                    <span className={`indicator-value ${indicator.level}`}>
                      {indicator.value}
                    </span>
                    {indicator.count > 0 && (
                      <span className="indicator-count"> ({indicator.count})</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-icon">📈</div>
              <h5>Statistics</h5>
            </div>
            <div className="location-info">
              <div className="location-item">
                <span className="location-label">Weapons</span>
                <span className="location-value">{result.overallStats?.totalWeapons || 0}</span>
              </div>
              <div className="location-item">
                <span className="location-label">Anomalies</span>
                <span className="location-value">{result.overallStats?.totalAnomalies || 0}</span>
              </div>
              <div className="location-item">
                <span className="location-label">Faces</span>
                <span className="location-value">{result.overallStats?.totalFaces || 0}</span>
              </div>
              <div className="location-item">
                <span className="location-label">Severity</span>
                <span className="location-value">{result.overallStats?.highestSeverity || 0}/10</span>
              </div>
            </div>
          </div>

          <div className="visual-card">
            <div className="visual-header">
              <div className="visual-icon">📋</div>
              <h5>Status Overview</h5>
            </div>
            <div className="subject-info">
              <div className="subject-item">
                <span className="subject-label">Analysis Status</span>
                <span className={`subject-value ${result.status === "completed" ? "" : "danger"}`}>
                  {result.status === "completed" ? "Complete" : "In Progress"}
                </span>
              </div>
              <div className="subject-item">
                <span className="subject-label">Frames Analyzed</span>
                <span className="subject-value">{liveFrames.length}</span>
              </div>
              <div className="subject-item">
                <span className="subject-label">Timeline Events</span>
                <span className="subject-value">{result.timeline?.length || 0}</span>
              </div>
              <div className="subject-item">
                <span className="subject-label">Risk Level</span>
                <span className="subject-value">{result.threatLevel?.toUpperCase() || "LOW"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="summary-panel">
        <div className="section-header">
          <div className="section-icon">📄</div>
          <h4 className="section-title">Analysis Report</h4>
        </div>

        <div className="summary-section">
          <h5 className="summary-subtitle">Summary</h5>
          <p className="summary-text">
            {result.summary || result.shortSummary || "No analysis summary available yet. The video may still be processing."}
          </p>
        </div>

        <div className="summary-section">
          <h5 className="summary-subtitle">Detailed Findings</h5>
          <p className="summary-text">
            {result.timeline && result.timeline.length > 0 ? (
              <ul style={{ margin: "10px 0", paddingLeft: "20px", listStyleType: "none" }}>
                {result.timeline.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: "8px", paddingLeft: "10px", borderLeft: "3px solid #2563eb" }}>
                    <strong style={{ color: "#2563eb" }}>{item.time}</strong>: {item.event}
                  </li>
                ))}
              </ul>
            ) : (
              "No detailed findings available at this time."
            )}
          </p>
        </div>

        <div className="summary-section summary-conclusion">
          <h5 className="summary-subtitle">Conclusion</h5>
          <p className="summary-text">
            {result.threatLevel === "high"
              ? "⚠️ High-risk activity detected. Immediate review and response recommended."
              : result.threatLevel === "medium"
              ? "⚠️ Moderate risk indicators present. Requires secondary confirmation and monitoring."
              : "✅ No significant anomalies detected. Footage appears normal."}
            {result.status !== "completed" && " Note: Analysis is still in progress and results may be incomplete."}
          </p>
        </div>

        <div className="summary-actions">
          <button className="btn primary report-btn" onClick={handleDownloadPDF}>
            <span className="icon-left">📥</span>
            Download Full Report (PDF)
          </button>
          {result.threatLevel === "high" && (
            <button className="btn danger">
              <span className="icon-left">🚨</span>
              Escalate to Security
            </button>
          )}
          <button className="btn secondary" onClick={fetchFrames}>
            <span className="icon-left">🔄</span>
            Refresh Frames
          </button>
        </div>
      </div>
    </div>
  );
};

const formatBytes = (bytes) => {
  if (!bytes) return "0 B";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
};

export default function UploadSummarize() {
  const [files, setFiles] = useState([]);
  const [requirements, setRequirements] = useState("");
  const [view, setView] = useState("upload");
  const [isUploading, setIsUploading] = useState(false);
  const [jobId, setJobId] = useState(null);
  const [jobStatus, setJobStatus] = useState(null);
  const [analysisResults, setAnalysisResults] = useState([]);
  const [pollingInterval, setPollingInterval] = useState(null);
  
  // For viewing old data
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [isLoadingFolders, setIsLoadingFolders] = useState(false);
  const [mode, setMode] = useState("upload"); // "upload" or "view"

  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  const onFileButton = () => fileInputRef.current?.click();
  const onFolderButton = () => folderInputRef.current?.click();

  // Fetch folders when in view mode
  useEffect(() => {
    if (mode === "view") {
      fetchFolders();
    }
  }, [mode]);

  const fetchFolders = async () => {
    try {
      setIsLoadingFolders(true);
      const response = await fetch('http://localhost:5000/api/folders');
      const data = await response.json();
      if (data && !data.error) {
        setFolders(data);
        // Select the first folder by default
        if (data.length > 0 && !selectedFolder) {
          setSelectedFolder(data[0]._id);
        }
      } else {
        // Mock folders for testing
        const mockFolders = [
          {
            _id: "folder1",
            name: "Security Footage - Building A",
            description: "Front entrance surveillance from last week",
            videos: [
              { threatLevel: "high", status: "completed" },
              { threatLevel: "medium", status: "completed" },
              { threatLevel: "low", status: "completed" }
            ]
          },
          {
            _id: "folder2",
            name: "Parking Lot Cameras",
            description: "24-hour parking lot surveillance",
            videos: [
              { threatLevel: "high", status: "completed" },
              { threatLevel: "high", status: "completed" },
              { threatLevel: "medium", status: "completed" }
            ]
          }
        ];
        setFolders(mockFolders);
        if (mockFolders.length > 0 && !selectedFolder) {
          setSelectedFolder(mockFolders[0]._id);
        }
      }
    } catch (err) {
      console.error('Error fetching folders:', err);
      // Mock folders for testing
      const mockFolders = [
        {
          _id: "folder1",
          name: "Security Footage - Building A",
          description: "Front entrance surveillance from last week",
          videos: [
            { threatLevel: "high", status: "completed" },
            { threatLevel: "medium", status: "completed" },
            { threatLevel: "low", status: "completed" }
          ]
        },
        {
          _id: "folder2",
          name: "Parking Lot Cameras",
          description: "24-hour parking lot surveillance",
          videos: [
            { threatLevel: "high", status: "completed" },
            { threatLevel: "high", status: "completed" },
            { threatLevel: "medium", status: "completed" }
          ]
        }
      ];
      setFolders(mockFolders);
      if (mockFolders.length > 0 && !selectedFolder) {
        setSelectedFolder(mockFolders[0]._id);
      }
    } finally {
      setIsLoadingFolders(false);
    }
  };

  // Fetch analysis when folder is selected in view mode
  useEffect(() => {
    if (selectedFolder && mode === "view") {
      fetchAnalysis(selectedFolder);
    }
  }, [selectedFolder, mode]);

  const fetchAnalysis = async (folderId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/jobs/${folderId}/analysis`);
      const data = await response.json();
      if (data && !data.error) {
        setAnalysisResults(data);
        setView("analyze");
      } else {
        // Mock analysis results
        const mockAnalysis = [
          {
            videoId: "video-001",
            fileName: "security_camera_entrance.mp4",
            duration: "00:28",
            threatLevel: "high",
            confidence: 83,
            status: "completed",
            summary: "Dhamo detected with weapon-like object near building entrance at 00:14 timestamp.",
            timeline: [
              { time: "00:00", event: "Video recording starts" },
              { time: "00:14", event: "Suspicious figure enters frame" },
              { time: "00:19", event: "Weapon-like object visible in subject's hand" },
              { time: "00:22", event: "Subject appears to conceal the object" },
              { time: "00:26", event: "Rapid movement toward exit detected" }
            ],
            overallStats: {
              totalWeapons: 1,
              totalAnomalies: 3,
              totalFaces: 1,
              highestSeverity: 8
            },
            keyFrames: [
              {
                imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278859/events/b69db35e-4fc1-4502-b08d-519d10658e46.jpg",
                timestamp: "00:14",
                shortSummary: "Suspicious figure near entrance"
              },
              {
                imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278933/events/40d28b38-87cc-4f4d-8a19-72171e665448.jpg",
                timestamp: "00:19",
                shortSummary: "Weapon-like object visible"
              },
              {
                imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
                timestamp: "00:22",
                shortSummary: "Object being concealed"
              },
              {
                imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278942/events/1009f7a3-b008-4382-824f-2c6fa25ba633.jpg",
                timestamp: "00:26",
                shortSummary: "Rapid exit movement"
              }
            ]
          },
          {
            videoId: "video-002",
            fileName: "parking_lot_surveillance.mp4",
            duration: "01:45",
            threatLevel: "medium",
            confidence: 67,
            status: "completed",
            summary: "Unusual loitering behavior detected in parking area for 15+ minutes.",
            timeline: [
              { time: "00:30", event: "Vehicle enters parking lot" },
              { time: "00:45", event: "Driver exits vehicle" },
              { time: "01:00", event: "Subject begins loitering near other cars" },
              { time: "01:15", event: "Suspicious behavior noted" },
              { time: "01:30", event: "Subject returns to vehicle" }
            ],
            overallStats: {
              totalWeapons: 0,
              totalAnomalies: 2,
              totalFaces: 1,
              highestSeverity: 5
            },
            keyFrames: []
          }
        ];
        setAnalysisResults(mockAnalysis);
        setView("analyze");
      }
    } catch (err) {
      console.error('Error fetching analysis:', err);
      // Mock analysis results on error
      const mockAnalysis = [
        {
          videoId: "video-001",
          fileName: "security_camera_entrance.mp4",
          duration: "00:28",
          threatLevel: "high",
          confidence: 83,
          status: "completed",
          summary: "Dhamo detected with weapon-like object near building entrance at 00:14 timestamp.",
          timeline: [
            { time: "00:00", event: "Video recording starts" },
            { time: "00:14", event: "Suspicious figure enters frame" },
            { time: "00:19", event: "Weapon-like object visible in subject's hand" },
            { time: "00:22", event: "Subject appears to conceal the object" },
            { time: "00:26", event: "Rapid movement toward exit detected" }
          ],
          overallStats: {
            totalWeapons: 1,
            totalAnomalies: 3,
            totalFaces: 1,
            highestSeverity: 8
          },
          keyFrames: [
            {
              imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278859/events/b69db35e-4fc1-4502-b08d-519d10658e46.jpg",
              timestamp: "00:14",
              shortSummary: "Suspicious figure near entrance"
            },
            {
              imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278933/events/40d28b38-87cc-4f4d-8a19-72171e665448.jpg",
              timestamp: "00:19",
              shortSummary: "Weapon-like object visible"
            },
            {
              imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
              timestamp: "00:22",
              shortSummary: "Object being concealed"
            },
            {
              imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278942/events/1009f7a3-b008-4382-824f-2c6fa25ba633.jpg",
              timestamp: "00:26",
              shortSummary: "Rapid exit movement"
            }
          ]
        }
      ];
      setAnalysisResults(mockAnalysis);
      setView("analyze");
    }
  };

  const getFolderStats = (folder) => {
    if (!folder.videos) return { total: 0, completed: 0, threats: { high: 0, medium: 0, low: 0 } };
    
    const threats = { high: 0, medium: 0, low: 0 };
    folder.videos?.forEach(video => {
      if (video.threatLevel) {
        threats[video.threatLevel] = (threats[video.threatLevel] || 0) + 1;
      }
    });
    
    return {
      total: folder.videos?.length || 0,
      completed: folder.videos?.filter(v => v.status === 'completed').length || 0,
      threats
    };
  };

  const handleFilesSelected = (fileList) => {
    const arr = Array.from(fileList || []);
    if (!arr.length) return;

    let folderName = "";
    if (arr[0].webkitRelativePath) {
      folderName = arr[0].webkitRelativePath.split("/")[0];
    }

    const wrapped = arr
      .filter((f) => f.type.startsWith("video/"))
      .map((f) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        file: f,
        folderName,
      }));

    setFiles((prev) => [...prev, ...wrapped]);
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const uploadToBackend = async () => {
    if (!files.length) return;

    const form = new FormData();
    files.forEach((f) => form.append("files", f.file));

    if (files[0].folderName) {
      form.append("folderName", files[0].folderName);
    }

    if (requirements) {
      form.append("requirements", requirements);
    }

    const res = await fetch("http://localhost:5000/api/upload", {
      method: "POST",
      body: form,
    });

    if (!res.ok) throw new Error("Upload failed");
    return res.json();
  };
  

  const onAnalyze = async () => {
    try {
      setIsUploading(true);
      const data = await uploadToBackend();
      const jobIdFromBackend = data.jobId;
      
      setJobId(jobIdFromBackend);
      setJobStatus("uploaded");
      setView("analyze");
      setMode("upload");
      
      // Start polling for status
      startPolling(jobIdFromBackend);
      
      // Create placeholder results immediately
      const placeholderResults = files.map(({ file }, index) => ({
        videoId: `video-${Date.now()}-${index}`,
        fileName: file.name,
        duration: "Calculating...",
        threatLevel: "low",
        confidence: 0,
        status: "uploaded",
        summary: "Analysis in progress...",
        timeline: [],
        overallStats: {
          totalWeapons: 0,
          totalAnomalies: 0,
          totalFaces: 0,
          highestSeverity: 0
        },
        keyFrames: []
      }));
      
      setAnalysisResults(placeholderResults);
      
    } catch (err) {
      console.error("Analyze error:", err);
      // Show mock data when upload fails (for testing)
      setJobId("mock-" + Date.now());
      setJobStatus("completed");
      setView("analyze");
      setMode("upload");
      
      const mockResults = files.map(({ file }, index) => ({
        videoId: `video-${Date.now()}-${index}`,
        fileName: file.name,
        duration: "00:28",
        threatLevel: index === 0 ? "high" : "low",
        confidence: index === 0 ? 83 : 45,
        status: "completed",
        summary: index === 0 
          ? "Dhamo detected with weapon-like object near building entrance at 00:14 timestamp." 
          : "Normal activity detected, no significant threats identified.",
        timeline: index === 0 ? [
          { time: "00:00", event: "Video recording starts" },
          { time: "00:14", event: "Suspicious figure enters frame" },
          { time: "00:19", event: "Weapon-like object visible in subject's hand" },
          { time: "00:22", event: "Subject appears to conceal the object" },
          { time: "00:26", event: "Rapid movement toward exit detected" }
        ] : [
          { time: "00:00", event: "Recording begins" },
          { time: "00:15", event: "Normal pedestrian activity" },
          { time: "00:25", event: "Video ends" }
        ],
        overallStats: {
          totalWeapons: index === 0 ? 1 : 0,
          totalAnomalies: index === 0 ? 3 : 0,
          totalFaces: index === 0 ? 1 : 0,
          highestSeverity: index === 0 ? 8 : 2
        },
        keyFrames: index === 0 ? [
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278859/events/b69db35e-4fc1-4502-b08d-519d10658e46.jpg",
            timestamp: "00:14",
            shortSummary: "Suspicious figure near entrance"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278933/events/40d28b38-87cc-4f4d-8a19-72171e665448.jpg",
            timestamp: "00:19",
            shortSummary: "Weapon-like object visible"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278911/events/34da0f6f-a656-4b69-9a68-19ea85254be9.jpg",
            timestamp: "00:22",
            shortSummary: "Object being concealed"
          },
          {
            imageUrl: "https://res.cloudinary.com/dprwjya79/image/upload/v1765278942/events/1009f7a3-b008-4382-824f-2c6fa25ba633.jpg",
            timestamp: "00:26",
            shortSummary: "Rapid exit movement"
          }
        ] : []
      }));
      
      setAnalysisResults(mockResults);
      
      alert("Using mock data for demonstration. Backend connection failed.");
    } finally {
      setIsUploading(false);
    }
  };

  const startPolling = (jobId) => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
    }

    const interval = setInterval(async () => {
      try {
        const statusRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/status`);
        const statusData = await statusRes.json();
        
        setJobStatus(statusData.status);

        if (statusData.status === "completed" || statusData.status === "processing") {
          // Fetch analysis results
          const analysisRes = await fetch(`http://localhost:5000/api/jobs/${jobId}/analysis`);
          const analysisData = await analysisRes.json();
          
          if (analysisData && !analysisData.error) {
            setAnalysisResults(analysisData);
            if (statusData.status === "completed") {
              clearInterval(interval);
              setPollingInterval(null);
            }
          }
        }
      } catch (err) {
        console.error("Polling error:", err);
      }
    }, 3000);

    setPollingInterval(interval);
  };

  const resetToUpload = () => {
    setView("upload");
    setMode("upload");
    setFiles([]);
    setRequirements("");
    setJobId(null);
    setJobStatus(null);
    setAnalysisResults([]);
    setSelectedFolder(null);
    
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
  };

  useEffect(() => {
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  return (
    <div className="uploadSummarize-root">
      {/* TOP NAVIGATION */}
      <div className="mode-selector" style={{ marginBottom: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
        <button 
          className={`btn ${mode === "upload" ? "primary" : "secondary"}`}
          onClick={() => {
            setMode("upload");
            setView("upload");
            setAnalysisResults([]);
            setSelectedFolder(null);
          }}
        >
          📤 Upload New Videos
        </button>
        <button 
          className={`btn ${mode === "view" ? "primary" : "secondary"}`}
          onClick={() => {
            setMode("view");
            setView("analyze");
          }}
        >
          📁 View Previous Analysis
        </button>
      </div>

      {/* UPLOAD MODE */}
      {mode === "upload" && view === "upload" && (
        <div className="upload-area">
          <div className="upload-card large">
            <h2 className="upload-title">Upload Files or Folder</h2>
            <p className="upload-sub">
              Upload video files. After uploading, you can add requirements and start analysis.
            </p>

            <div className="upload-actions-row">
              <button className="btn primary" onClick={onFileButton}>
                Upload File
              </button>
              <button className="btn secondary" onClick={onFolderButton}>
                Upload Folder
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                multiple
                style={{ display: "none" }}
                onChange={(e) => {
                  handleFilesSelected(e.target.files);
                  e.target.value = null;
                }}
              />

              <input
                ref={folderInputRef}
                type="file"
                webkitdirectory="true"
                directory="true"
                style={{ display: "none" }}
                onChange={(e) => {
                  handleFilesSelected(e.target.files);
                  e.target.value = null;
                }}
              />
            </div>

            <div className="file-list">
              <div className="file-list-header">
                <strong>Uploaded Files</strong>
                <span className="count">{files.length}</span>
              </div>

              {files.length === 0 ? (
                <div className="empty">No files uploaded yet.</div>
              ) : (
                <ul className="file-ul">
                  {files.map(({ id, file }) => (
                    <li key={id} className="file-row">
                      <div className="file-meta">
                        <div className="file-name">{file.name}</div>
                        <div className="file-sub">
                          {formatBytes(file.size)}
                        </div>
                      </div>
                      <div className="file-actions">
                        <button
                          className="btn danger small"
                          onClick={() => removeFile(id)}
                        >
                          Delete
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {files.length > 0 && (
              <>
                <div className="requirements-block">
                  <label className="req-label">Requirements (optional)</label>
                  <textarea
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Example: prioritize loitering and object handling detection."
                    rows={3}
                  />
                </div>

                <div className="upload-cta-row">
                  <button
                    className="btn primary large"
                    onClick={onAnalyze}
                    disabled={isUploading}
                  >
                    {isUploading ? "Uploading..." : "Analyze"}
                  </button>
                  <button className="btn link" onClick={resetToUpload}>
                    Clear All
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ANALYSIS VIEW (for both upload and view modes) */}
      {view === "analyze" && (
        <div className="analyze-area">
          <div className="analyze-header">
            <h3 className="analyze-title">
              {mode === "upload" ? "Video Analysis Results" : "Previous Analysis Dashboard"}
            </h3>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              {mode === "view" && (
                <div className="folder-selector">
                  <select 
                    value={selectedFolder || ""} 
                    onChange={(e) => setSelectedFolder(e.target.value)}
                    className="folder-dropdown"
                  >
                    <option value="">Select a folder...</option>
                    {folders.map(folder => {
                      const stats = getFolderStats(folder);
                      return (
                        <option key={folder._id} value={folder._id}>
                          {folder.name} ({stats.completed}/{stats.total} videos)
                        </option>
                      );
                    })}
                  </select>
                  <button className="btn secondary small" onClick={fetchFolders}>
                    ↻ Refresh
                  </button>
                </div>
              )}
              <button className="btn link back-btn" onClick={resetToUpload}>
                ← {mode === "upload" ? "Upload New" : "Back to Options"}
              </button>
            </div>
          </div>

          <div className="analyze-content">
            <div className="chat-side">
              <ChatPanel />
            </div>

            <div className="results-side">
              {mode === "view" && !selectedFolder ? (
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  <h3>Select a Folder</h3>
                  <p>Please select a folder from the dropdown to view previous analysis results.</p>
                  {isLoadingFolders && <p>Loading folders...</p>}
                </div>
              ) : analysisResults.length === 0 ? (
                <div style={{ padding: "2rem", textAlign: "center" }}>
                  <h3>
                    {mode === "upload" 
                      ? (jobStatus === "completed" 
                          ? "✅ Analysis Complete" 
                          : jobStatus === "processing" 
                          ? "🔄 Processing Videos..." 
                          : "📤 Upload Successful")
                      : "No Analysis Results"}
                  </h3>
                  <p>
                    {mode === "upload"
                      ? (jobStatus === "completed"
                          ? "Fetching analysis results..."
                          : jobStatus === "processing"
                          ? "AI is analyzing your videos. This may take a few minutes."
                          : "Videos uploaded successfully. Starting analysis...")
                      : "No analysis results found for the selected folder."}
                  </p>
                  {mode === "upload" && (
                    <>
                      <p>Job ID: {jobId}</p>
                      <p>Status: {jobStatus || "waiting"}</p>
                    </>
                  )}
                </div>
              ) : (
                <>
                  {mode === "view" && selectedFolder && folders.find(f => f._id === selectedFolder) && (
                    <div className="folder-info">
                      <h4>{folders.find(f => f._id === selectedFolder)?.name}</h4>
                      <p>{folders.find(f => f._id === selectedFolder)?.description || "No description available"}</p>
                      <div className="folder-stats">
                        {(() => {
                          const stats = getFolderStats(folders.find(f => f._id === selectedFolder));
                          return (
                            <>
                              <span className="stat-item">{stats.total} videos</span>
                              <span className="stat-item">{stats.completed} completed</span>
                              {stats.threats.high > 0 && <span className="stat-item danger">⚠️ {stats.threats.high} high threats</span>}
                              {stats.threats.medium > 0 && <span className="stat-item warning">⚠️ {stats.threats.medium} medium threats</span>}
                            </>
                          );
                        })()}
                      </div>
                    </div>
                  )}
                  
                  {mode === "upload" && (
                    <div style={{ marginBottom: '20px', padding: '16px', background: '#f0f9ff', borderRadius: '12px' }}>
                      <h4 style={{ margin: '0 0 8px 0', color: '#0369a1' }}>
                        Analysis Results ({analysisResults.length} videos)
                      </h4>
                      <p style={{ margin: '0', color: '#475569', fontSize: '0.9rem' }}>
                        Status: <strong>{jobStatus?.toUpperCase() || "PROCESSING"}</strong> • 
                        {jobStatus === "completed" ? " ✅ Complete" : " ⏳ In Progress"}
                      </p>
                    </div>
                  )}

                  {analysisResults.map((result, index) => (
                    <VideoAnalysisCard key={index} result={result} />
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
