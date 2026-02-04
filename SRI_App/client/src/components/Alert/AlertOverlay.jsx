//   // src/components/AlertOverlay.jsx
//   import React, { useState, useEffect } from "react";
//   import "./AlertOverlay.css";

//   const AlertOverlay = ({
//     alert,
//     onClose,
//     onProceed,
//     onManage,
//     onFalsePrediction
//   }) => {
//     if (!alert) return null;

//     const {
//       severity = "CRITICAL",
//       title = "Criminal Activity Alert",
//       name = "Unknown Suspect",
//       lastSeenLocation = "Not Available",
//       time = "-- : --",
//       details = "Not Available",
//       status = "Tracking",
//       assignedTo = "Response Unit – Alpha",
//       createdAgo = "Just now",
//       recommendations = [],
//       photoUrl = "https://via.placeholder.com/160x200.png?text=Suspect"
//     } = alert;

//     const [showTrackingCard, setShowTrackingCard] = useState(false);
//     const [hasSpoken, setHasSpoken] = useState(false); // prevent repeat speech

//     const recoList = recommendations.length
//       ? recommendations
//       : [
//           "Engage multi-camera tracking across all connected CCTV nodes.",
//           "Push silent alerts to nearby on-ground security units.",
//           "Lock sensitive entry/exit points while keeping emergency exits usable.",
//           "Stream suspect path live to control center and log all frames."
//         ];

//     // 🔹 Single tracking event (template) – you can append/override from parent
//     const trackingEvent =
//       alert.trackingEvent ||
//       {
//         id: 1,
//         cameraId: "CAM-07 • North Gate – Entry",
//         timestamp: "14:32:10 IST",
//         frameUrl: "https://via.placeholder.com/160x100.png?text=NG+F1",
//         description:
//           "[LIVE] Suspect enters through North Gate. Briefly pauses near the security post, adjusts hood, and avoids direct eye contact with camera."
//       };

//     const handleProceedClick = () => {
//       setShowTrackingCard(true);
//       setHasSpoken(false); // allow TTS to fire fresh
//       if (onProceed) onProceed();
//     };

//     // 🔊 Auto text-to-speech when tracking card opens
//     useEffect(() => {
//       if (
//         showTrackingCard &&
//         !hasSpoken &&
//         typeof window !== "undefined" &&
//         window.speechSynthesis &&
//         trackingEvent.description
//       ) {
//         // stop any previous speech
//         window.speechSynthesis.cancel();

//         const utterance = new SpeechSynthesisUtterance(
//           trackingEvent.description
//         );
//         utterance.rate = 1;
//         utterance.pitch = 1;

//         utterance.onend = () => setHasSpoken(true);
//         utterance.onerror = () => setHasSpoken(true);

//         window.speechSynthesis.speak(utterance);
//       }
//     }, [showTrackingCard, hasSpoken, trackingEvent.description]);

//     // stop speaking when closing overlay
//     const handleClose = () => {
//       if (typeof window !== "undefined" && window.speechSynthesis) {
//         window.speechSynthesis.cancel();
//       }
//       if (onClose) onClose();
//     };

//     return (
//       <div className="alert-overlay">
//         <div className="alert-backdrop" onClick={handleClose} />

//         <div className="alert-card">
//           <div className="alert-accent" />

//           <div className="alert-content">
//             {/* Header */}
//             <div className="alert-header-row">
//               <div className="alert-header-main">
//                 <span
//                   className={`alert-severity alert-severity-${severity.toLowerCase()}`}
//                 >
//                   {severity}
//                 </span>
//                 <h2 className="alert-title">{title}</h2>
//               </div>

//               <div className="alert-header-meta">
//                 <span className="alert-time-ago">{createdAgo}</span>
//                 {onClose && (
//                   <button
//                     className="alert-close-btn"
//                     onClick={handleClose}
//                     aria-label="Close alert"
//                   >
//                     ×
//                   </button>
//                 )}
//               </div>
//             </div>

//             {/* Body */}
//             <div className="alert-main-body">
//               <div className="alert-photo-wrapper">
//                 <img src={photoUrl} alt="Suspect" className="alert-photo" />
//               </div>

//               <div className="alert-details-wrapper">
//                 <div className="alert-details-grid">
//                   <div>
//                     <span className="label">Name:</span>
//                     <span className="value">{name}</span>
//                   </div>
//                   <div>
//                     <span className="label">Last Seen:</span>
//                     <span className="value">{lastSeenLocation}</span>
//                   </div>
//                   <div>
//                     <span className="label">Time:</span>
//                     <span className="value">{time}</span>
//                   </div>
//                   <div>
//                     <span className="label">Details:</span>
//                     <span className="value">{details}</span>
//                   </div>
//                 </div>

//                 <div className="alert-status-row">
//                   <span className="status-pill">
//                     <span className="status-dot" />
//                     {status}
//                   </span>
//                   <span className="assigned-text">
//                     Assigned to: <strong>{assignedTo}</strong>
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* Recommendations – hidden once tracking is shown */}
//             {!showTrackingCard && (
//               <div className="alert-reco-section">
//                 <h3 className="alert-reco-title">Recommended Immediate Actions</h3>
//                 <ul className="alert-reco-list">
//                   {recoList.map((item, idx) => (
//                     <li key={idx}>{item}</li>
//                   ))}
//                 </ul>
//               </div>
//             )}

//             {/* 🔥 Single Live Path Tracking block */}
//             {showTrackingCard && (
//               <div className="alert-tracking-card">
//                 <div className="tracking-header">
//                   <div>
//                     <h3 className="tracking-title">Live Path Tracking</h3>
//                     <p className="tracking-subtitle">
//                       Current camera hop with real-time narrative.
//                     </p>
//                   </div>
//                   <span className="tracking-pill">Simulated</span>
//                 </div>

//                 <div className="tracking-entry">
//                   {/* Left – Camera ID + Timestamp */}
//                   <div className="tracking-left">
//                     <div className="timeline-column">
//                       <div className="timeline-node">
//                         <span className="timeline-dot" />
//                       </div>
//                     </div>

//                     <div className="tracking-meta">
//                       <span className="tracking-label">CAMERA</span>
//                       <span className="tracking-camera-id">
//                         {trackingEvent.cameraId}
//                       </span>

//                       <span className="tracking-label">TIMESTAMP</span>
//                       <span className="tracking-timestamp">
//                         {trackingEvent.timestamp}
//                       </span>
//                     </div>
//                   </div>

//                   {/* Middle – Single Frame */}
//                   <div className="tracking-center">
//                     <span className="tracking-label">FRAME</span>
//                     <div className="tracking-frames-strip">
//                       {trackingEvent.frameUrl ? (
//                         <div className="tracking-frame-item">
//                           <img
//                             src={trackingEvent.frameUrl}
//                             alt="Frame"
//                             className="tracking-frame-image"
//                           />
//                           <span className="tracking-frame-tag">F1</span>
//                         </div>
//                       ) : (
//                         <span className="no-frames-text">
//                           No frame captured.
//                         </span>
//                       )}
//                     </div>
//                   </div>

//                   {/* Right – Description (auto spoken) */}
//                   <div className="tracking-right">
//                     <span className="tracking-label">DESCRIPTION</span>
//                     <div className="tracking-description-box">
//                       <span className="tracking-log-prefix">
//                         #1 · LIVE UPDATE
//                       </span>
//                       <p className="tracking-description-text">
//                         {trackingEvent.description}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Actions */}
//             <div className="alert-actions-row">
//               <button
//                 className="btn-ghost"
//                 type="button"
//                 onClick={onFalsePrediction}
//               >
//                 Mark as False Prediction
//               </button>

//               <div className="alert-actions-right">
//                 <button
//                   className="btn-secondary"
//                   type="button"
//                   onClick={onManage}
//                 >
//                   Manage Case
//                 </button>

//                 {/* Proceed → opens tracking card & auto voice */}
//                 <button
//                   className="btn-primary"
//                   type="button"
//                   onClick={handleProceedClick}
//                 >
//                   Proceed
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   export default AlertOverlay;






  




// //   import React, { useState, useEffect } from "react";
// // import "./AlertOverlay.css";

// // const AlertOverlay = ({ onClose, onProceed, onManage, onFalsePrediction }) => {
// //   const [alert, setAlert] = useState(null);
// //   const [showTrackingCard, setShowTrackingCard] = useState(false);
// //   const [hasSpoken, setHasSpoken] = useState(false);

// //   // =========================================
// //   // 🔥 ALWAYS SAFE — FETCH DATA FROM BACKEND
// //   // =========================================
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const res = await fetch("http://localhost:5000/detections");
// //         const json = await res.json();

// //         if (json.success && json.data.length > 0) {
// //           const latest = json.data[json.data.length - 1];

// //           console.log("🔥 Latest MongoDB Record:", latest);

// //           const photo =
// //             latest?.image_url ??
// //             latest?.frame ??
// //             latest?.image ??
// //             "https://via.placeholder.com/160x200.png?text=Suspect";

// //           setAlert({
// //             severity: latest?.severity ?? "CRITICAL",
// //             title: "Suspect Detected",
// //             name: latest?.suspect_name ?? "Unknown Suspect",
// //             lastSeenLocation: latest?.camera_id ?? "Camera Unknown",
// //             time: latest?.timestamp ?? "-- : --",
// //             details: latest?.description ?? "No details provided.",
// //             status: "Tracking",
// //             assignedTo: "Response Unit – Alpha",
// //             createdAgo: "Just now",
// //             photoUrl: photo,

// //             trackingEvent: {
// //               cameraId: latest?.camera_id ?? "Unknown Camera",
// //               timestamp: latest?.timestamp ?? "-- : --",
// //               frameUrl: photo,
// //               description:
// //                 latest?.description ??
// //                 "No description available for this movement."
// //             }
// //           });
// //         }
// //       } catch (err) {
// //         console.error("❌ Backend Fetch Error:", err);
// //       }
// //     };

// //     fetchData();
// //     const interval = setInterval(fetchData, 5000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   // =====================================================
// //   // 🔊 TTS HOOK MUST ALWAYS RUN — NEVER CONDITIONAL
// //   // =====================================================
// //   useEffect(() => {
// //     if (
// //       showTrackingCard &&
// //       !hasSpoken &&
// //       alert?.trackingEvent?.description &&
// //       window.speechSynthesis
// //     ) {
// //       window.speechSynthesis.cancel();

// //       const utter = new SpeechSynthesisUtterance(
// //         alert.trackingEvent.description
// //       );

// //       utter.rate = 1;
// //       utter.pitch = 1;

// //       utter.onend = () => setHasSpoken(true);
// //       utter.onerror = () => setHasSpoken(true);

// //       window.speechSynthesis.speak(utter);
// //     }
// //   }, [showTrackingCard, hasSpoken, alert]);

// //   // ===========================================
// //   // SAFE CLOSE HANDLER
// //   // ===========================================
// //   const handleClose = () => {
// //     window.speechSynthesis?.cancel();
// //     onClose && onClose();
// //   };

// //   // ===========================================
// //   // 🔹 NEW: CANCEL FUNCTION
// //   // ===========================================
// //   const handleCancel = () => {
// //     window.speechSynthesis?.cancel();
// //     setShowTrackingCard(false); // close tracking card
// //     setHasSpoken(false);        // allow future speech
// //     onClose && onClose();       // close overlay
// //   };

// //   const handleProceed = () => {
// //     setShowTrackingCard(true);
// //     setHasSpoken(false);
// //     onProceed && onProceed();
// //   };

// //   // If no alert yet → render nothing
// //   if (!alert) return null;

// //   const {
// //     severity,
// //     title,
// //     name,
// //     lastSeenLocation,
// //     time,
// //     details,
// //     status,
// //     assignedTo,
// //     createdAgo,
// //     photoUrl,
// //     trackingEvent
// //   } = alert;

// //   return (
// //     <div className="alert-overlay">
// //       <div className="alert-backdrop" onClick={handleClose} />

// //       <div className="alert-card">
// //         <div className="alert-accent" />

// //         <div className="alert-content">
// //           {/* HEADER */}
// //           <div className="alert-header-row">
// //             <div className="alert-header-main">
// //               <span className={`alert-severity alert-severity-${severity.toLowerCase()}`}>
// //                 {severity}
// //               </span>
// //               <h2 className="alert-title">{title}</h2>
// //             </div>
// //             <div className="alert-header-meta">
// //               <span className="alert-time-ago">{createdAgo}</span>
// //               <button className="alert-close-btn" onClick={handleClose}>
// //                 ×
// //               </button>
// //             </div>
// //           </div>

// //           {/* MAIN */}
// //           <div className="alert-main-body">
// //             <div className="alert-photo-wrapper">
// //               <img src={photoUrl} alt="Suspect" className="alert-photo" />
// //             </div>

// //             <div className="alert-details-wrapper">
// //               <div className="alert-details-grid">
// //                 <div>
// //                   <span className="label">Name:</span>
// //                   <span className="value">{name}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Last Seen:</span>
// //                   <span className="value">{lastSeenLocation}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Time:</span>
// //                   <span className="value">{time}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Details:</span>
// //                   <span className="value">{details}</span>
// //                 </div>
// //               </div>

// //               <div className="alert-status-row">
// //                 <span className="status-pill">
// //                   <span className="status-dot" />
// //                   {status}
// //                 </span>
// //                 <span className="assigned-text">
// //                   Assigned To: <strong>{assignedTo}</strong>
// //                 </span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* TRACKING CARD */}
// //           {showTrackingCard && (
// //             <div className="alert-tracking-card">
// //               <h3 className="tracking-title">Live Path Tracking</h3>

// //               <div className="tracking-entry">
// //                 <div className="tracking-left">
// //                   <span className="tracking-label">CAMERA</span>
// //                   <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

// //                   <span className="tracking-label">TIME</span>
// //                   <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
// //                 </div>

// //                 <div className="tracking-center">
// //                   <img
// //                     src={trackingEvent.frameUrl}
// //                     alt="frame"
// //                     className="tracking-frame-image"
// //                   />
// //                 </div>

// //                 <div className="tracking-right">
// //                   <span className="tracking-label">DESCRIPTION</span>
// //                   <p className="tracking-description-text">
// //                     {trackingEvent.description}
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* ACTIONS */}
// //           <div className="alert-actions-row">

// //             {/* Left Side Buttons */}
// //             <button className="btn-ghost" onClick={onFalsePrediction}>
// //               Mark as False Prediction
// //             </button>

// //             <button className="btn-secondary" onClick={handleCancel}>
// //               Cancel
// //             </button>

// //             {/* Right Side Buttons */}
// //             <div className="alert-actions-right">
// //               <button className="btn-secondary" onClick={onManage}>
// //                 Manage Case
// //               </button>

// //               <button className="btn-primary" onClick={handleProceed}>
// //                 Proceed
// //               </button>
// //             </div>

// //           </div>

// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AlertOverlay;










// // import React, { useState, useEffect, useCallback } from "react";
// // import "./AlertOverlay.css";

// // const AlertOverlay = ({ onClose, onProceed, onManage, onFalsePrediction }) => {
// //   const [alert, setAlert] = useState(null);
// //   const [showTrackingCard, setShowTrackingCard] = useState(false);
// //   const [hasSpoken, setHasSpoken] = useState(false);
// //   const [isMobile, setIsMobile] = useState(false);

// //   // Check if mobile on mount and resize
// //   useEffect(() => {
// //     const checkMobile = () => {
// //       setIsMobile(window.innerWidth <= 768);
// //     };
    
// //     checkMobile();
// //     window.addEventListener('resize', checkMobile);
    
// //     return () => window.removeEventListener('resize', checkMobile);
// //   }, []);

// //   // Fetch data from backend
// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         const res = await fetch("http://localhost:5000/detections");
// //         const json = await res.json();

// //         if (json.success && json.data.length > 0) {
// //           const latest = json.data[json.data.length - 1];

// //           console.log("🔥 Latest MongoDB Record:", latest);

// //           const photo =
// //             latest?.image_url ??
// //             latest?.frame ??
// //             latest?.image ??
// //             "https://via.placeholder.com/160x200.png?text=Suspect";

// //           setAlert({
// //             severity: latest?.severity ?? "CRITICAL",
// //             title: "Suspect Detected",
// //             name: latest?.suspect_name ?? "Unknown Suspect",
// //             lastSeenLocation: latest?.camera_id ?? "Camera Unknown",
// //             time: latest?.timestamp ?? "-- : --",
// //             details: latest?.description ?? "No details provided.",
// //             status: "Tracking",
// //             assignedTo: "Response Unit – Alpha",
// //             createdAgo: "Just now",
// //             photoUrl: photo,

// //             trackingEvent: {
// //               cameraId: latest?.camera_id ?? "Unknown Camera",
// //               timestamp: latest?.timestamp ?? "-- : --",
// //               frameUrl: photo,
// //               description:
// //                 latest?.description ??
// //                 "No description available for this movement."
// //             }
// //           });
// //         }
// //       } catch (err) {
// //         console.error("❌ Backend Fetch Error:", err);
// //       }
// //     };

// //     fetchData();
// //     const interval = setInterval(fetchData, 5000);

// //     return () => clearInterval(interval);
// //   }, []);

// //   // TTS Hook
// //   useEffect(() => {
// //     if (
// //       showTrackingCard &&
// //       !hasSpoken &&
// //       alert?.trackingEvent?.description &&
// //       window.speechSynthesis
// //     ) {
// //       window.speechSynthesis.cancel();

// //       const utter = new SpeechSynthesisUtterance(
// //         alert.trackingEvent.description
// //       );

// //       utter.rate = 1;
// //       utter.pitch = 1;

// //       utter.onend = () => setHasSpoken(true);
// //       utter.onerror = () => setHasSpoken(true);

// //       window.speechSynthesis.speak(utter);
// //     }
// //   }, [showTrackingCard, hasSpoken, alert]);

// //   // Handle cancel function
// //   const handleCancel = useCallback(() => {
// //     if (window.speechSynthesis) {
// //       window.speechSynthesis.cancel();
// //     }
// //     setShowTrackingCard(false);
// //     setHasSpoken(false);
    
// //     // Call the onClose prop to close the overlay
// //     if (onClose) {
// //       onClose();
// //     }
// //   }, [onClose]);

// //   // Safe close handler
// //   const handleClose = useCallback(() => {
// //     if (window.speechSynthesis) {
// //       window.speechSynthesis.cancel();
// //     }
// //     if (onClose) {
// //       onClose();
// //     }
// //   }, [onClose]);

// //   const handleProceed = () => {
// //     setShowTrackingCard(true);
// //     setHasSpoken(false);
// //     onProceed && onProceed();
// //   };

// //   // If no alert yet → render nothing
// //   if (!alert) return null;

// //   const {
// //     severity,
// //     title,
// //     name,
// //     lastSeenLocation,
// //     time,
// //     details,
// //     status,
// //     assignedTo,
// //     createdAgo,
// //     photoUrl,
// //     trackingEvent
// //   } = alert;

// //   return (
// //     <div className="alert-overlay">
// //       <div className="alert-backdrop" onClick={handleClose} />

// //       <div className={`alert-card ${isMobile ? 'mobile-view' : ''}`}>
// //         <div className="alert-accent" />

// //         <div className="alert-content">
// //           {/* HEADER */}
// //           <div className="alert-header-row">
// //             <div className="alert-header-main">
// //               <span className={`alert-severity alert-severity-${severity.toLowerCase()}`}>
// //                 {severity}
// //               </span>
// //               <h2 className="alert-title">{title}</h2>
// //             </div>
// //             <div className="alert-header-meta">
// //               <span className="alert-time-ago">{createdAgo}</span>
// //               <button className="alert-close-btn" onClick={handleClose}>
// //                 ×
// //               </button>
// //             </div>
// //           </div>

// //           {/* MAIN CONTENT - Responsive layout */}
// //           <div className="alert-main-body">
// //             <div className="alert-photo-section">
// //               <div className="alert-photo-wrapper">
// //                 <img src={photoUrl} alt="Suspect" className="alert-photo" />
// //               </div>
              
// //               {/* Status section for mobile */}
// //               {isMobile && (
// //                 <div className="mobile-status-section">
// //                   <span className="status-pill">
// //                     <span className="status-dot" />
// //                     {status}
// //                   </span>
// //                   <span className="assigned-text">
// //                     Assigned To: <strong>{assignedTo}</strong>
// //                   </span>
// //                 </div>
// //               )}
// //             </div>

// //             <div className="alert-details-section">
// //               <div className="alert-details-grid">
// //                 <div className="detail-item">
// //                   <span className="label">Name:</span>
// //                   <span className="value">{name}</span>
// //                 </div>
// //                 <div className="detail-item">
// //                   <span className="label">Last Seen:</span>
// //                   <span className="value">{lastSeenLocation}</span>
// //                 </div>
// //                 <div className="detail-item">
// //                   <span className="label">Time:</span>
// //                   <span className="value">{time}</span>
// //                 </div>
// //                 <div className="detail-item">
// //                   <span className="label">Details:</span>
// //                   <span className="value details-text">{details}</span>
// //                 </div>
// //               </div>

// //               {/* Status section for desktop */}
// //               {!isMobile && (
// //                 <div className="alert-status-row">
// //                   <span className="status-pill">
// //                     <span className="status-dot" />
// //                     {status}
// //                   </span>
// //                   <span className="assigned-text">
// //                     Assigned To: <strong>{assignedTo}</strong>
// //                   </span>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           {/* TRACKING CARD */}
// //           {showTrackingCard && (
// //             <div className="alert-tracking-card">
// //               <h3 className="tracking-title">Live Path Tracking</h3>
              
// //               <div className="tracking-content">
// //                 <div className="tracking-left">
// //                   <span className="tracking-label">CAMERA</span>
// //                   <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

// //                   <span className="tracking-label">TIME</span>
// //                   <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
// //                 </div>

// //                 <div className="tracking-center">
// //                   <img
// //                     src={trackingEvent.frameUrl}
// //                     alt="frame"
// //                     className="tracking-frame-image"
// //                   />
// //                 </div>

// //                 <div className="tracking-right">
// //                   <span className="tracking-label">DESCRIPTION</span>
// //                   <p className="tracking-description-text">
// //                     {trackingEvent.description}
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* ACTIONS - Responsive layout */}
// //           <div className="alert-actions-row">
// //             <div className="action-buttons-left">
// //               <button className="btn-ghost" onClick={onFalsePrediction}>
// //                 {isMobile ? "False Alert" : "Mark as False Prediction"}
// //               </button>
// //               <button className="btn-secondary" onClick={handleCancel}>
// //                 Cancel
// //               </button>
// //             </div>

// //             <div className="action-buttons-right">
// //               <button className="btn-secondary" onClick={onManage}>
// //                 {isMobile ? "Manage" : "Manage Case"}
// //               </button>
// //               <button className="btn-primary" onClick={handleProceed}>
// //                 {showTrackingCard ? "Update" : "Proceed"}
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AlertOverlay;





// // // // // src/components/AlertOverlay.jsx
// // // // import React, { useState, useEffect, useRef } from "react";
// // // // import "./AlertOverlay.css";

// // // // /**
// // // //  * AlertOverlay
// // // //  *
// // // //  * - If parent passes `alert` prop, shows that single alert (no polling).
// // // //  * - Otherwise:
// // // //  *   • initial fetch of last 2 docs from BACKEND_ENDPOINT (older -> newer),
// // // //  *   • then polls BACKEND_ENDPOINT every POLL_INTERVAL_MS to fetch new docs,
// // // //  *     appending any new ones one-by-one (600ms gap).
// // // //  *
// // // //  * - Close (×) clears UI, stops polling, cancels TTS, and invokes onClose if provided.
// // // //  *
// // // //  * Field mapping (server -> UI) handled by mapServerDocToAlert.
// // // //  */

// // // // const BACKEND_ENDPOINT = "http://localhost:5000/api/suspect_detections?limit=10&page=1"; // fetch up to 10 in poll to find new items
// // // // const DEFAULT_PHOTO = "https://via.placeholder.com/160x200.png?text=Suspect";
// // // // const POLL_INTERVAL_MS = 5000; // poll every 5s
// // // // const APPEND_GAP_MS = 600; // gap between appended items

// // // // /* ---------- helpers ---------- */
// // // // const formatTime = (iso) => {
// // // //   if (!iso) return "-- : --";
// // // //   try {
// // // //     const d = new Date(iso);
// // // //     return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
// // // //   } catch {
// // // //     return String(iso).slice(0, 16);
// // // //   }
// // // // };

// // // // const relativeAgo = (iso) => {
// // // //   if (!iso) return "Just now";
// // // //   try {
// // // //     const d = new Date(iso);
// // // //     const diff = Date.now() - d.getTime();
// // // //     const s = Math.floor(diff / 1000);
// // // //     if (s < 10) return "Just now";
// // // //     if (s < 60) return `${s}s ago`;
// // // //     const m = Math.floor(s / 60);
// // // //     if (m < 60) return `${m}m ago`;
// // // //     const h = Math.floor(m / 60);
// // // //     if (h < 24) return `${h}h ago`;
// // // //     const days = Math.floor(h / 24);
// // // //     return `${days}d ago`;
// // // //   } catch {
// // // //     return "Just now";
// // // //   }
// // // // };

// // // // const safeParseResponse = (raw) => {
// // // //   if (!raw) return { data: [] };
// // // //   try {
// // // //     return JSON.parse(raw);
// // // //   } catch {
// // // //     // try to strip common anti-CSRF prefix
// // // //     try {
// // // //       const stripped = raw.replace(/^\)\]\}',?\n/, "");
// // // //       const parsed = JSON.parse(stripped);
// // // //       return Array.isArray(parsed) ? { data: parsed } : parsed;
// // // //     } catch (e) {
// // // //       console.warn("safeParseResponse: not JSON; returning empty data.", e);
// // // //       return { data: [], rawText: raw, parseError: String(e) };
// // // //     }
// // // //   }
// // // // };

// // // // /* map server document into component's expected alert shape */
// // // // const mapServerDocToAlert = (doc) => {
// // // //   if (!doc || typeof doc !== "object") {
// // // //     return {
// // // //       severity: "CRITICAL",
// // // //       title: "Criminal Activity Alert",
// // // //       name: "Unknown Suspect",
// // // //       lastSeenLocation: "Not Available",
// // // //       time: "-- : --",
// // // //       details: "Not Available",
// // // //       status: "Tracking",
// // // //       assignedTo: "Response Unit – Alpha",
// // // //       createdAgo: "Just now",
// // // //       recommendations: [],
// // // //       photoUrl: DEFAULT_PHOTO,
// // // //       trackingEvent: {
// // // //         id: "0",
// // // //         cameraId: "CAM-UNKNOWN",
// // // //         timestamp: "--:--",
// // // //         frameUrl: null,
// // // //         description: "Not Available"
// // // //       },
// // // //       __raw: doc
// // // //     };
// // // //   }

// // // //   const suspectId = doc.suspectId || doc.id || doc._id || (doc._id && typeof doc._id === "object" ? (doc._id.$oid || String(doc._id)) : "UNKNOWN");
// // // //   const name = doc.name || doc.personName || doc.suspect_name || suspectId || "Unknown Suspect";
// // // //   const title = doc.title || doc.category || doc.eventType || "Criminal Activity Alert";
// // // //   const severity = (doc.severity && String(doc.severity).toUpperCase()) || "CRITICAL";
// // // //   const lastSeenLocation = doc.location || doc.lastSeenLocation || doc.place || "Not Available";
// // // //   const timeIso = doc.timestamp || doc.createdAt || doc.time || doc.detectedAt || null;
// // // //   const time = formatTime(timeIso);
// // // //   const createdAgo = doc.createdAt ? relativeAgo(doc.createdAt) : doc.createdAgo || "Just now";
// // // //   const details = doc.description || doc.details || doc.note || doc.info || "Not Available";
// // // //   const status = doc.status || "Tracking";
// // // //   const assignedTo = doc.assignedTo || doc.assignee || "Response Unit – Alpha";

// // // //   const recommendations = Array.isArray(doc.recommendations) && doc.recommendations.length > 0
// // // //     ? doc.recommendations
// // // //     : [
// // // //         "Engage multi-camera tracking across all connected CCTV nodes.",
// // // //         "Push silent alerts to nearby on-ground security units.",
// // // //         "Lock sensitive entry/exit points while keeping emergency exits usable.",
// // // //         "Stream suspect path live to control center and log all frames."
// // // //       ];

// // // //   const photoUrl = doc.image_url || doc.photoUrl || doc.photo || doc.thumb || doc.snapshot || DEFAULT_PHOTO;
// // // //   const cameraId = doc.cam_id || doc.cameraId || doc.camera || (doc.source && doc.source.cameraId) || "CAM-UNKNOWN";
// // // //   const frameUrl = doc.frameUrl || doc.frame || doc.snapshot || null;

// // // //   return {
// // // //     severity,
// // // //     title,
// // // //     name,
// // // //     lastSeenLocation,
// // // //     time,
// // // //     details,
// // // //     status,
// // // //     assignedTo,
// // // //     createdAgo,
// // // //     recommendations,
// // // //     photoUrl,
// // // //     trackingEvent: {
// // // //       id: suspectId,
// // // //       cameraId,
// // // //       timestamp: time,
// // // //       frameUrl,
// // // //       description: details
// // // //     },
// // // //     __raw: doc
// // // //   };
// // // // };

// // // // /* ---------- component ---------- */
// // // // const AlertOverlay = ({ alert: propAlert, onClose, onProceed, onManage, onFalsePrediction }) => {
// // // //   // state + refs (hooks always same order)
// // // //   const [alertsList, setAlertsList] = useState([]);
// // // //   const [visibleIndex, setVisibleIndex] = useState(-1);
// // // //   const [showTrackingCard, setShowTrackingCard] = useState(false);
// // // //   const [hasSpoken, setHasSpoken] = useState(false);

// // // //   const mountedRef = useRef(false);
// // // //   const appendTimerRef = useRef(null);
// // // //   const pollIntervalRef = useRef(null);
// // // //   const seenIdsRef = useRef(new Set());
// // // //   const isPollingActiveRef = useRef(false);

// // // //   useEffect(() => {
// // // //     mountedRef.current = true;
// // // //     return () => {
// // // //       mountedRef.current = false;
// // // //       // cleanup timers and interval
// // // //       if (appendTimerRef.current) clearTimeout(appendTimerRef.current);
// // // //       if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
// // // //     };
// // // //   }, []);

// // // //   // function to safely extract unique id string from doc
// // // //   const getDocId = (doc) => {
// // // //     if (!doc) return null;
// // // //     if (doc.suspectId) return String(doc.suspectId);
// // // //     if (doc.id) return String(doc.id);
// // // //     if (doc._id) {
// // // //       if (typeof doc._id === "string") return doc._id;
// // // //       if (typeof doc._id === "object" && (doc._id.$oid || doc._id.$id)) return doc._id.$oid || doc._id.$id;
// // // //       return JSON.stringify(doc._id);
// // // //     }
// // // //     // fallback: create composite key
// // // //     const t = doc.timestamp || doc.createdAt || doc.time || "";
// // // //     const nm = doc.name || doc.personName || "";
// // // //     return (nm + "|" + t) || JSON.stringify(doc).slice(0, 40);
// // // //   };

// // // //   // append a mapped alert (push to alertsList and update visibleIndex)
// // // //   const appendMappedAlert = (mappedAlert) => {
// // // //     setAlertsList((prev) => {
// // // //       const next = [...prev, mappedAlert];
// // // //       setVisibleIndex(next.length - 1);
// // // //       return next;
// // // //     });
// // // //   };

// // // //   // initial fetch + start polling (only when no propAlert)
// // // //   useEffect(() => {
// // // //     let cancelled = false;

// // // //     const fetchDocsRaw = async () => {
// // // //       try {
// // // //         const resp = await fetch(BACKEND_ENDPOINT, { credentials: "same-origin" });
// // // //         const raw = await resp.text();
// // // //         const parsed = safeParseResponse(raw);
// // // //         // prefer parsed.data (API wrapper) or an array directly
// // // //         const docs = Array.isArray(parsed && parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
// // // //         return docs;
// // // //       } catch (err) {
// // // //         console.error("AlertOverlay fetchDocsRaw error:", err);
// // // //         return [];
// // // //       }
// // // //     };

// // // //     const initialLoad = async () => {
// // // //       if (propAlert) {
// // // //         // If parent controls alert, map and show only that
// // // //         const mapped = mapServerDocToAlert(propAlert);
// // // //         if (!mountedRef.current) return;
// // // //         setAlertsList([mapped]);
// // // //         setVisibleIndex(0);
// // // //         // mark seen
// // // //         const id = getDocId(propAlert);
// // // //         if (id) seenIdsRef.current.add(id);
// // // //         return;
// // // //       }

// // // //       // fetch initial batch (we'll take last 2 for initial display)
// // // //       const docs = await fetchDocsRaw();
// // // //       if (cancelled || !mountedRef.current) return;

// // // //       // Sort ascending by timestamp (older -> newer)
// // // //       const sorted = docs.slice().sort((a, b) => {
// // // //         const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// // // //         const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// // // //         return ta - tb;
// // // //       });

// // // //       // mark all returned docs as seen (so we don't re-append them immediately)
// // // //       sorted.forEach((d) => {
// // // //         const id = getDocId(d);
// // // //         if (id) seenIdsRef.current.add(id);
// // // //       });

// // // //       // take the last two for initial display (older -> newer)
// // // //       const lastTwo = sorted.slice(-2);
// // // //       if (!lastTwo || lastTwo.length === 0) {
// // // //         setAlertsList([]);
// // // //         setVisibleIndex(-1);
// // // //       } else {
// // // //         const mapped = lastTwo.map(mapServerDocToAlert);
// // // //         if (!mountedRef.current) return;
// // // //         setAlertsList([mapped[0]]);
// // // //         setVisibleIndex(0);
// // // //         if (mapped.length > 1) {
// // // //           // append second after gap
// // // //           appendTimerRef.current = setTimeout(() => {
// // // //             if (!mountedRef.current) return;
// // // //             appendMappedAlert(mapped[1]);
// // // //           }, APPEND_GAP_MS);
// // // //         }
// // // //       }

// // // //       // start polling for new docs
// // // //       startPolling();
// // // //     };

// // // //     // polling function: fetch, find new docs (by id), append sequentially
// // // //     const pollOnce = async () => {
// // // //       try {
// // // //         const docs = await fetchDocsRaw();
// // // //         if (!mountedRef.current) return;
// // // //         // sort ascending
// // // //         const sorted = docs.slice().sort((a, b) => {
// // // //           const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// // // //           const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// // // //           return ta - tb;
// // // //         });

// // // //         // Find docs not in seenIds
// // // //         const newDocs = [];
// // // //         for (const d of sorted) {
// // // //           const id = getDocId(d);
// // // //           if (!id) continue;
// // // //           if (!seenIdsRef.current.has(id)) {
// // // //             seenIdsRef.current.add(id);
// // // //             newDocs.push(d);
// // // //           }
// // // //         }

// // // //         if (newDocs.length === 0) return;

// // // //         // Append them one by one with gap
// // // //         for (let i = 0; i < newDocs.length; i++) {
// // // //           if (!mountedRef.current) return;
// // // //           const mapped = mapServerDocToAlert(newDocs[i]);
// // // //           // append with gap
// // // //           await new Promise((resolve) => {
// // // //             appendMappedAlert(mapped);
// // // //             setTimeout(resolve, APPEND_GAP_MS);
// // // //           });
// // // //         }
// // // //       } catch (err) {
// // // //         console.error("AlertOverlay pollOnce error:", err);
// // // //       }
// // // //     };

// // // //     const startPolling = () => {
// // // //       if (isPollingActiveRef.current) return;
// // // //       isPollingActiveRef.current = true;
// // // //       pollIntervalRef.current = setInterval(() => {
// // // //         // only poll when there's no propAlert (we don't poll when parent controls the alert)
// // // //         if (propAlert) return;
// // // //         pollOnce();
// // // //       }, POLL_INTERVAL_MS);
// // // //     };

// // // //     const stopPolling = () => {
// // // //       if (pollIntervalRef.current) {
// // // //         clearInterval(pollIntervalRef.current);
// // // //         pollIntervalRef.current = null;
// // // //         isPollingActiveRef.current = false;
// // // //       }
// // // //     };

// // // //     // kick off initial load
// // // //     initialLoad();

// // // //     // cleanup
// // // //     return () => {
// // // //       cancelled = true;
// // // //       stopPolling();
// // // //       if (appendTimerRef.current) {
// // // //         clearTimeout(appendTimerRef.current);
// // // //         appendTimerRef.current = null;
// // // //       }
// // // //     };
// // // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // // //   }, [propAlert]); // re-run only when parent alert changes

// // // //   // TTS effect (always registered)
// // // //   useEffect(() => {
// // // //     const active = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// // // //     if (!showTrackingCard || hasSpoken || !active) return;
// // // //     const description = (active.trackingEvent && active.trackingEvent.description) || active.details || "";
// // // //     if (!description) return;

// // // //     if (typeof window !== "undefined" && window.speechSynthesis) {
// // // //       window.speechSynthesis.cancel();
// // // //       const utt = new SpeechSynthesisUtterance(description);
// // // //       utt.rate = 1;
// // // //       utt.pitch = 1;
// // // //       utt.onend = () => setHasSpoken(true);
// // // //       utt.onerror = () => setHasSpoken(true);
// // // //       window.speechSynthesis.speak(utt);
// // // //     }
// // // //   }, [showTrackingCard, hasSpoken, alertsList, visibleIndex, propAlert]);

// // // //   // derive active alert for render
// // // //   const activeAlert = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// // // //   // nothing to show
// // // //   if (!activeAlert) return null;

// // // //   const trackingEvent = activeAlert.trackingEvent || {
// // // //     id: 1,
// // // //     cameraId: "CAM-07 • North Gate – Entry",
// // // //     timestamp: activeAlert.time || "-- : --",
// // // //     frameUrl: activeAlert.photoUrl || null,
// // // //     description: activeAlert.details || "Not Available"
// // // //   };

// // // //   // handlers
// // // //   const handleProceedClick = () => {
// // // //     setShowTrackingCard(true);
// // // //     setHasSpoken(false);
// // // //     if (onProceed) onProceed();
// // // //   };

// // // //   const handleClose = () => {
// // // //     // cancel speech
// // // //     if (typeof window !== "undefined" && window.speechSynthesis) {
// // // //       window.speechSynthesis.cancel();
// // // //     }
// // // //     // stop polling/append timers
// // // //     if (appendTimerRef.current) {
// // // //       clearTimeout(appendTimerRef.current);
// // // //       appendTimerRef.current = null;
// // // //     }
// // // //     if (pollIntervalRef.current) {
// // // //       clearInterval(pollIntervalRef.current);
// // // //       pollIntervalRef.current = null;
// // // //       isPollingActiveRef.current = false;
// // // //     }
// // // //     // clear UI state
// // // //     setShowTrackingCard(false);
// // // //     setHasSpoken(false);
// // // //     setAlertsList([]);
// // // //     setVisibleIndex(-1);
// // // //     seenIdsRef.current.clear();

// // // //     if (onClose) onClose();
// // // //   };

// // // //   // render (keeps original markup and classes)
// // // //   return (
// // // //     <div className="alert-overlay" aria-live="polite">
// // // //       <div className="alert-backdrop" onClick={handleClose} />

// // // //       <div className="alert-card">
// // // //         <div className="alert-accent" />

// // // //         <div className="alert-content">
// // // //           {/* Header */}
// // // //           <div className="alert-header-row">
// // // //             <div className="alert-header-main">
// // // //               <span className={`alert-severity alert-severity-${(activeAlert.severity || "CRITICAL").toLowerCase()}`}>
// // // //                 {activeAlert.severity}
// // // //               </span>
// // // //               <h2 className="alert-title">{activeAlert.title}</h2>
// // // //             </div>

// // // //             <div className="alert-header-meta">
// // // //               <span className="alert-time-ago">{activeAlert.createdAgo}</span>
// // // //               { /* CLOSE (cancel) ICON: clears overlay, stops polling, cancels TTS */ }
// // // //               <button
// // // //                 className="alert-close-btn"
// // // //                 onClick={handleClose}
// // // //                 aria-label="Close alert"
// // // //                 style={{ marginLeft: 8 }}
// // // //               >
// // // //                 ×
// // // //               </button>
// // // //             </div>
// // // //           </div>

// // // //           {/* Body */}
// // // //           <div className="alert-main-body">
// // // //             <div className="alert-photo-wrapper">
// // // //               <img src={activeAlert.photoUrl || DEFAULT_PHOTO} alt="Suspect" className="alert-photo" />
// // // //             </div>

// // // //             <div className="alert-details-wrapper">
// // // //               <div className="alert-details-grid">
// // // //                 <div>
// // // //                   <span className="label">Name:</span>
// // // //                   <span className="value">{activeAlert.name}</span>
// // // //                 </div>
// // // //                 <div>
// // // //                   <span className="label">Last Seen:</span>
// // // //                   <span className="value">{activeAlert.lastSeenLocation}</span>
// // // //                 </div>
// // // //                 <div>
// // // //                   <span className="label">Time:</span>
// // // //                   <span className="value">{activeAlert.time}</span>
// // // //                 </div>
// // // //                 <div>
// // // //                   <span className="label">Details:</span>
// // // //                   <span className="value">{activeAlert.details}</span>
// // // //                 </div>
// // // //               </div>

// // // //               <div className="alert-status-row">
// // // //                 <span className="status-pill">
// // // //                   <span className="status-dot" />
// // // //                   {activeAlert.status}
// // // //                 </span>
// // // //                 <span className="assigned-text">
// // // //                   Assigned to: <strong>{activeAlert.assignedTo}</strong>
// // // //                 </span>
// // // //               </div>
// // // //             </div>
// // // //           </div>

// // // //           {/* Recommendations – hidden once tracking is shown */}
// // // //           {!showTrackingCard && (
// // // //             <div className="alert-reco-section">
// // // //               <h3 className="alert-reco-title">Recommended Immediate Actions</h3>
// // // //               <ul className="alert-reco-list">
// // // //                 {activeAlert.recommendations.map((r, i) => (
// // // //                   <li key={i}>{r}</li>
// // // //                 ))}
// // // //               </ul>
// // // //             </div>
// // // //           )}

// // // //           {/* Tracking card */}
// // // //           {showTrackingCard && (
// // // //             <div className="alert-tracking-card">
// // // //               <div className="tracking-header">
// // // //                 <div>
// // // //                   <h3 className="tracking-title">Live Path Tracking</h3>
// // // //                   <p className="tracking-subtitle">Current camera hop with real-time narrative.</p>
// // // //                 </div>
// // // //                 <span className="tracking-pill">Simulated</span>
// // // //               </div>

// // // //               <div className="tracking-entry">
// // // //                 {/* Left */}
// // // //                 <div className="tracking-left">
// // // //                   <div className="timeline-column">
// // // //                     <div className="timeline-node"><span className="timeline-dot" /></div>
// // // //                   </div>

// // // //                   <div className="tracking-meta">
// // // //                     <span className="tracking-label">CAMERA</span>
// // // //                     <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

// // // //                     <span className="tracking-label">TIMESTAMP</span>
// // // //                     <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* Middle */}
// // // //                 <div className="tracking-center">
// // // //                   <span className="tracking-label">FRAME</span>
// // // //                   <div className="tracking-frames-strip">
// // // //                     {trackingEvent.frameUrl ? (
// // // //                       <div className="tracking-frame-item">
// // // //                         <img src={trackingEvent.frameUrl} alt="Frame" className="tracking-frame-image" />
// // // //                         <span className="tracking-frame-tag">F1</span>
// // // //                       </div>
// // // //                     ) : (
// // // //                       <span className="no-frames-text">No frame captured.</span>
// // // //                     )}
// // // //                   </div>
// // // //                 </div>

// // // //                 {/* Right */}
// // // //                 <div className="tracking-right">
// // // //                   <span className="tracking-label">DESCRIPTION</span>
// // // //                   <div className="tracking-description-box">
// // // //                     <span className="tracking-log-prefix">#1 · LIVE UPDATE</span>
// // // //                     <p className="tracking-description-text">{trackingEvent.description}</p>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           )}

// // // //           {/* Actions */}
// // // //           <div className="alert-actions-row">
// // // //             <button className="btn-ghost" type="button" onClick={onFalsePrediction}>Mark as False Prediction</button>

// // // //             <div className="alert-actions-right">
// // // //               <button className="btn-secondary" type="button" onClick={onManage}>Manage Case</button>
// // // //               <button className="btn-primary" type="button" onClick={handleProceedClick}>Proceed</button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default AlertOverlay;






// // // // src/components/AlertOverlay.jsx
// // // import React, { useState, useEffect, useRef } from "react";
// // // import "./AlertOverlay.css";

// // // /**
// // //  * AlertOverlay
// // //  *
// // //  * - If prop `alert` provided: shows that single alert (no polling).
// // //  * - Otherwise: initial fetch of last two docs, then polls backend and appends new docs one-by-one.
// // //  * - Adds a small fade+slide animation whenever a new alert is shown.
// // //  *
// // //  * Backend endpoint (poll & fetch):
// // //  *   http://localhost:5000/api/suspect_detections
// // //  *
// // //  * Mapping is done in mapServerDocToAlert to match your UI fields.
// // //  */

// // // const BACKEND_ENDPOINT = "http://localhost:5000/api/suspect_detections?limit=10&page=1";
// // // const DEFAULT_PHOTO = "https://via.placeholder.com/160x200.png?text=Suspect";
// // // const POLL_INTERVAL_MS = 5000;
// // // const APPEND_GAP_MS = 600;
// // // const ANIMATION_DURATION_MS = 420; // matches CSS animation length

// // // /* ---------- helpers ---------- */
// // // const formatTime = (iso) => {
// // //   if (!iso) return "-- : --";
// // //   try {
// // //     const d = new Date(iso);
// // //     return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
// // //   } catch {
// // //     return String(iso).slice(0, 16);
// // //   }
// // // };

// // // const relativeAgo = (iso) => {
// // //   if (!iso) return "Just now";
// // //   try {
// // //     const d = new Date(iso);
// // //     const diff = Date.now() - d.getTime();
// // //     const s = Math.floor(diff / 1000);
// // //     if (s < 10) return "Just now";
// // //     if (s < 60) return `${s}s ago`;
// // //     const m = Math.floor(s / 60);
// // //     if (m < 60) return `${m}m ago`;
// // //     const h = Math.floor(m / 60);
// // //     if (h < 24) return `${h}h ago`;
// // //     const days = Math.floor(h / 24);
// // //     return `${days}d ago`;
// // //   } catch {
// // //     return "Just now";
// // //   }
// // // };

// // // const safeParseResponse = (raw) => {
// // //   if (!raw) return { data: [] };
// // //   try {
// // //     return JSON.parse(raw);
// // //   } catch {
// // //     try {
// // //       const stripped = raw.replace(/^\)\]\}',?\n/, "");
// // //       const parsed = JSON.parse(stripped);
// // //       return Array.isArray(parsed) ? { data: parsed } : parsed;
// // //     } catch (e) {
// // //       console.warn("safeParseResponse: not JSON; returning empty data.", e);
// // //       return { data: [], rawText: raw, parseError: String(e) };
// // //     }
// // //   }
// // // };

// // // const mapServerDocToAlert = (doc) => {
// // //   if (!doc || typeof doc !== "object") {
// // //     return {
// // //       severity: "CRITICAL",
// // //       title: "Criminal Activity Alert",
// // //       name: "Unknown Suspect",
// // //       lastSeenLocation: "Not Available",
// // //       time: "-- : --",
// // //       details: "Not Available",
// // //       status: "Tracking",
// // //       assignedTo: "Response Unit – Alpha",
// // //       createdAgo: "Just now",
// // //       recommendations: [],
// // //       photoUrl: DEFAULT_PHOTO,
// // //       trackingEvent: {
// // //         id: "0",
// // //         cameraId: "CAM-UNKNOWN",
// // //         timestamp: "--:--",
// // //         frameUrl: null,
// // //         description: "Not Available"
// // //       },
// // //       __raw: doc
// // //     };
// // //   }

// // //   const suspectId = doc.suspectId || doc.id || doc._id || (doc._id && typeof doc._id === "object" ? (doc._id.$oid || String(doc._id)) : "UNKNOWN");
// // //   const name = doc.name || doc.personName || doc.suspect_name || suspectId || "Unknown Suspect";
// // //   const title = doc.title || doc.category || doc.eventType || "Criminal Activity Alert";
// // //   const severity = (doc.severity && String(doc.severity).toUpperCase()) || "CRITICAL";
// // //   const lastSeenLocation = doc.location || doc.lastSeenLocation || doc.place || "Not Available";
// // //   const timeIso = doc.timestamp || doc.createdAt || doc.time || doc.detectedAt || null;
// // //   const time = formatTime(timeIso);
// // //   const createdAgo = doc.createdAt ? relativeAgo(doc.createdAt) : doc.createdAgo || "Just now";
// // //   const details = doc.description || doc.details || doc.note || doc.info || "Not Available";
// // //   const status = doc.status || "Tracking";
// // //   const assignedTo = doc.assignedTo || doc.assignee || "Response Unit – Alpha";

// // //   const recommendations = Array.isArray(doc.recommendations) && doc.recommendations.length > 0
// // //     ? doc.recommendations
// // //     : [
// // //         "Engage multi-camera tracking across all connected CCTV nodes.",
// // //         "Push silent alerts to nearby on-ground security units.",
// // //         "Lock sensitive entry/exit points while keeping emergency exits usable.",
// // //         "Stream suspect path live to control center and log all frames."
// // //       ];

// // //   const photoUrl = doc.image_url || doc.photoUrl || doc.photo || doc.thumb || doc.snapshot || DEFAULT_PHOTO;
// // //   const cameraId = doc.cam_id || doc.cameraId || doc.camera || (doc.source && doc.source.cameraId) || "CAM-UNKNOWN";
// // //   const frameUrl = doc.frameUrl || doc.frame || doc.snapshot || null;

// // //   return {
// // //     severity,
// // //     title,
// // //     name,
// // //     lastSeenLocation,
// // //     time,
// // //     details,
// // //     status,
// // //     assignedTo,
// // //     createdAgo,
// // //     recommendations,
// // //     photoUrl,
// // //     trackingEvent: {
// // //       id: suspectId,
// // //       cameraId,
// // //       timestamp: time,
// // //       frameUrl,
// // //       description: details
// // //     },
// // //     __raw: doc
// // //   };
// // // };

// // // /* ---------- component ---------- */
// // // const AlertOverlay = ({ alert: propAlert, onClose, onProceed, onManage, onFalsePrediction }) => {
// // //   // states + refs (hooks in fixed order)
// // //   const [alertsList, setAlertsList] = useState([]);
// // //   const [visibleIndex, setVisibleIndex] = useState(-1);
// // //   const [showTrackingCard, setShowTrackingCard] = useState(false);
// // //   const [hasSpoken, setHasSpoken] = useState(false);
// // //   const [animateIn, setAnimateIn] = useState(false); // triggers CSS animation

// // //   const mountedRef = useRef(false);
// // //   const appendTimerRef = useRef(null);
// // //   const pollIntervalRef = useRef(null);
// // //   const seenIdsRef = useRef(new Set());
// // //   const isPollingActiveRef = useRef(false);

// // //   useEffect(() => {
// // //     mountedRef.current = true;
// // //     return () => {
// // //       mountedRef.current = false;
// // //       if (appendTimerRef.current) clearTimeout(appendTimerRef.current);
// // //       if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
// // //     };
// // //   }, []);

// // //   // helper: get unique id string for a doc
// // //   const getDocId = (doc) => {
// // //     if (!doc) return null;
// // //     if (doc.suspectId) return String(doc.suspectId);
// // //     if (doc.id) return String(doc.id);
// // //     if (doc._id) {
// // //       if (typeof doc._id === "string") return doc._id;
// // //       if (typeof doc._id === "object" && (doc._id.$oid || doc._id.$id)) return doc._id.$oid || doc._id.$id;
// // //       return JSON.stringify(doc._id);
// // //     }
// // //     const t = doc.timestamp || doc.createdAt || doc.time || "";
// // //     const nm = doc.name || doc.personName || "";
// // //     return (nm + "|" + t) || JSON.stringify(doc).slice(0, 40);
// // //   };

// // //   // append mapped alert and trigger animation
// // //   const appendMappedAlert = (mappedAlert) => {
// // //     setAlertsList((prev) => {
// // //       const next = [...prev, mappedAlert];
// // //       setVisibleIndex(next.length - 1);
// // //       return next;
// // //     });
// // //   };

// // //   // animate whenever visibleIndex changes
// // //   useEffect(() => {
// // //     // don't animate on initial mount where there's no visible alert
// // //     if (visibleIndex < 0) return;
// // //     setAnimateIn(true);
// // //     const t = setTimeout(() => setAnimateIn(false), ANIMATION_DURATION_MS);
// // //     return () => clearTimeout(t);
// // //   }, [visibleIndex]);

// // //   // initial load + polling
// // //   useEffect(() => {
// // //     let cancelled = false;

// // //     const fetchDocsRaw = async () => {
// // //       try {
// // //         const resp = await fetch(BACKEND_ENDPOINT, { credentials: "same-origin" });
// // //         const raw = await resp.text();
// // //         const parsed = safeParseResponse(raw);
// // //         const docs = Array.isArray(parsed && parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
// // //         return docs;
// // //       } catch (err) {
// // //         console.error("AlertOverlay fetchDocsRaw error:", err);
// // //         return [];
// // //       }
// // //     };

// // //     const initialLoad = async () => {
// // //       if (propAlert) {
// // //         const mapped = mapServerDocToAlert(propAlert);
// // //         if (!mountedRef.current) return;
// // //         setAlertsList([mapped]);
// // //         setVisibleIndex(0);
// // //         const id = getDocId(propAlert);
// // //         if (id) seenIdsRef.current.add(id);
// // //         return;
// // //       }

// // //       const docs = await fetchDocsRaw();
// // //       if (cancelled || !mountedRef.current) return;

// // //       const sorted = docs.slice().sort((a, b) => {
// // //         const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// // //         const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// // //         return ta - tb;
// // //       });

// // //       sorted.forEach((d) => {
// // //         const id = getDocId(d);
// // //         if (id) seenIdsRef.current.add(id);
// // //       });

// // //       const lastTwo = sorted.slice(-2);
// // //       if (!lastTwo || lastTwo.length === 0) {
// // //         setAlertsList([]);
// // //         setVisibleIndex(-1);
// // //       } else {
// // //         const mapped = lastTwo.map(mapServerDocToAlert);
// // //         if (!mountedRef.current) return;
// // //         setAlertsList([mapped[0]]);
// // //         setVisibleIndex(0);
// // //         if (mapped.length > 1) {
// // //           appendTimerRef.current = setTimeout(() => {
// // //             if (!mountedRef.current) return;
// // //             appendMappedAlert(mapped[1]);
// // //           }, APPEND_GAP_MS);
// // //         }
// // //       }

// // //       startPolling();
// // //     };

// // //     const pollOnce = async () => {
// // //       try {
// // //         const docs = await fetchDocsRaw();
// // //         if (!mountedRef.current) return;
// // //         const sorted = docs.slice().sort((a, b) => {
// // //           const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// // //           const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// // //           return ta - tb;
// // //         });

// // //         const newDocs = [];
// // //         for (const d of sorted) {
// // //           const id = getDocId(d);
// // //           if (!id) continue;
// // //           if (!seenIdsRef.current.has(id)) {
// // //             seenIdsRef.current.add(id);
// // //             newDocs.push(d);
// // //           }
// // //         }

// // //         if (newDocs.length === 0) return;

// // //         for (let i = 0; i < newDocs.length; i++) {
// // //           if (!mountedRef.current) return;
// // //           const mapped = mapServerDocToAlert(newDocs[i]);
// // //           await new Promise((resolve) => {
// // //             appendMappedAlert(mapped);
// // //             setTimeout(resolve, APPEND_GAP_MS);
// // //           });
// // //         }
// // //       } catch (err) {
// // //         console.error("AlertOverlay pollOnce error:", err);
// // //       }
// // //     };

// // //     const startPolling = () => {
// // //       if (isPollingActiveRef.current) return;
// // //       isPollingActiveRef.current = true;
// // //       pollIntervalRef.current = setInterval(() => {
// // //         if (propAlert) return;
// // //         pollOnce();
// // //       }, POLL_INTERVAL_MS);
// // //     };

// // //     const stopPolling = () => {
// // //       if (pollIntervalRef.current) {
// // //         clearInterval(pollIntervalRef.current);
// // //         pollIntervalRef.current = null;
// // //         isPollingActiveRef.current = false;
// // //       }
// // //     };

// // //     initialLoad();
// // //     return () => {
// // //       cancelled = true;
// // //       stopPolling();
// // //       if (appendTimerRef.current) {
// // //         clearTimeout(appendTimerRef.current);
// // //         appendTimerRef.current = null;
// // //       }
// // //     };
// // //     // eslint-disable-next-line react-hooks/exhaustive-deps
// // //   }, [propAlert]);

// // //   // TTS effect for tracking
// // //   useEffect(() => {
// // //     const active = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// // //     if (!showTrackingCard || hasSpoken || !active) return;
// // //     const description = (active.trackingEvent && active.trackingEvent.description) || active.details || "";
// // //     if (!description) return;
// // //     if (typeof window !== "undefined" && window.speechSynthesis) {
// // //       window.speechSynthesis.cancel();
// // //       const utt = new SpeechSynthesisUtterance(description);
// // //       utt.rate = 1;
// // //       utt.pitch = 1;
// // //       utt.onend = () => setHasSpoken(true);
// // //       utt.onerror = () => setHasSpoken(true);
// // //       window.speechSynthesis.speak(utt);
// // //     }
// // //   }, [showTrackingCard, hasSpoken, alertsList, visibleIndex, propAlert]);

// // //   const activeAlert = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// // //   if (!activeAlert) return null;

// // //   const trackingEvent = activeAlert.trackingEvent || {
// // //     id: 1,
// // //     cameraId: "CAM-07 • North Gate – Entry",
// // //     timestamp: activeAlert.time || "-- : --",
// // //     frameUrl: activeAlert.photoUrl || null,
// // //     description: activeAlert.details || "Not Available"
// // //   };

// // //   const handleProceedClick = () => {
// // //     setShowTrackingCard(true);
// // //     setHasSpoken(false);
// // //     if (onProceed) onProceed();
// // //   };

// // //   const handleClose = () => {
// // //     if (typeof window !== "undefined" && window.speechSynthesis) {
// // //       window.speechSynthesis.cancel();
// // //     }
// // //     if (appendTimerRef.current) {
// // //       clearTimeout(appendTimerRef.current);
// // //       appendTimerRef.current = null;
// // //     }
// // //     if (pollIntervalRef.current) {
// // //       clearInterval(pollIntervalRef.current);
// // //       pollIntervalRef.current = null;
// // //       isPollingActiveRef.current = false;
// // //     }
// // //     setShowTrackingCard(false);
// // //     setHasSpoken(false);
// // //     setAlertsList([]);
// // //     setVisibleIndex(-1);
// // //     seenIdsRef.current.clear();
// // //     if (onClose) onClose();
// // //   };

// // //   return (
// // //     <div className="alert-overlay" aria-live="polite">
// // //       <div className="alert-backdrop" onClick={handleClose} />

// // //       <div className={`alert-card ${animateIn ? "animate-in" : ""}`}>
// // //         <div className="alert-accent" />

// // //         <div className="alert-content">
// // //           {/* Header */}
// // //           <div className="alert-header-row">
// // //             <div className="alert-header-main">
// // //               <span className={`alert-severity alert-severity-${(activeAlert.severity || "CRITICAL").toLowerCase()}`}>
// // //                 {activeAlert.severity}
// // //               </span>
// // //               <h2 className="alert-title">{activeAlert.title}</h2>
// // //             </div>

// // //             <div className="alert-header-meta">
// // //               <span className="alert-time-ago">{activeAlert.createdAgo}</span>
// // //               <button
// // //                 className="alert-close-btn"
// // //                 onClick={handleClose}
// // //                 aria-label="Close alert"
// // //               >
// // //                 ×
// // //               </button>
// // //             </div>
// // //           </div>

// // //           {/* Body */}
// // //           <div className="alert-main-body">
// // //             <div className="alert-photo-wrapper">
// // //               <img src={activeAlert.photoUrl || DEFAULT_PHOTO} alt="Suspect" className="alert-photo" />
// // //             </div>

// // //             <div className="alert-details-wrapper">
// // //               <div className="alert-details-grid">
// // //                 <div>
// // //                   <span className="label">Name:</span>
// // //                   <span className="value">{activeAlert.name}</span>
// // //                 </div>
// // //                 <div>
// // //                   <span className="label">Last Seen:</span>
// // //                   <span className="value">{activeAlert.lastSeenLocation}</span>
// // //                 </div>
// // //                 <div>
// // //                   <span className="label">Time:</span>
// // //                   <span className="value">{activeAlert.time}</span>
// // //                 </div>
// // //                 <div>
// // //                   <span className="label">Details:</span>
// // //                   <span className="value">{activeAlert.details}</span>
// // //                 </div>
// // //               </div>

// // //               <div className="alert-status-row">
// // //                 <span className="status-pill">
// // //                   <span className="status-dot" />
// // //                   {activeAlert.status}
// // //                 </span>
// // //                 <span className="assigned-text">
// // //                   Assigned to: <strong>{activeAlert.assignedTo}</strong>
// // //                 </span>
// // //               </div>
// // //             </div>
// // //           </div>

// // //           {/* Recommendations */}
// // //           {!showTrackingCard && (
// // //             <div className="alert-reco-section">
// // //               <h3 className="alert-reco-title">Recommended Immediate Actions</h3>
// // //               <ul className="alert-reco-list">
// // //                 {activeAlert.recommendations.map((r, i) => (
// // //                   <li key={i}>{r}</li>
// // //                 ))}
// // //               </ul>
// // //             </div>
// // //           )}

// // //           {/* Tracking */}
// // //           {showTrackingCard && (
// // //             <div className="alert-tracking-card">
// // //               <div className="tracking-header">
// // //                 <div>
// // //                   <h3 className="tracking-title">Live Path Tracking</h3>
// // //                   <p className="tracking-subtitle">Current camera hop with real-time narrative.</p>
// // //                 </div>
// // //                 <span className="tracking-pill">Simulated</span>
// // //               </div>

// // //               <div className="tracking-entry">
// // //                 <div className="tracking-left">
// // //                   <div className="timeline-column">
// // //                     <div className="timeline-node"><span className="timeline-dot" /></div>
// // //                   </div>

// // //                   <div className="tracking-meta">
// // //                     <span className="tracking-label">CAMERA</span>
// // //                     <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

// // //                     <span className="tracking-label">TIMESTAMP</span>
// // //                     <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
// // //                   </div>
// // //                 </div>

// // //                 <div className="tracking-center">
// // //                   <span className="tracking-label">FRAME</span>
// // //                   <div className="tracking-frames-strip">
// // //                     {trackingEvent.frameUrl ? (
// // //                       <div className="tracking-frame-item">
// // //                         <img src={trackingEvent.frameUrl} alt="Frame" className="tracking-frame-image" />
// // //                         <span className="tracking-frame-tag">F1</span>
// // //                       </div>
// // //                     ) : (
// // //                       <span className="no-frames-text">No frame captured.</span>
// // //                     )}
// // //                   </div>
// // //                 </div>

// // //                 <div className="tracking-right">
// // //                   <span className="tracking-label">DESCRIPTION</span>
// // //                   <div className="tracking-description-box">
// // //                     <span className="tracking-log-prefix">#1 · LIVE UPDATE</span>
// // //                     <p className="tracking-description-text">{trackingEvent.description}</p>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           )}

// // //           {/* Actions */}
// // //           <div className="alert-actions-row">
// // //             <button className="btn-ghost" type="button" onClick={onFalsePrediction}>Mark as False Prediction</button>

// // //             <div className="alert-actions-right">
// // //               <button className="btn-secondary" type="button" onClick={onManage}>Manage Case</button>
// // //               <button className="btn-primary" type="button" onClick={handleProceedClick}>Proceed</button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default AlertOverlay;







// // // src/components/AlertOverlay.jsx
// // import React, { useState, useEffect, useRef } from "react";
// // import "./AlertOverlay.css";

// // /**
// //  * AlertOverlay (fixed append-loop issue)
// //  *
// //  * - Initial load: fetch last 5 docs (limit=5) and enqueue them oldest->newest.
// //  * - Polling: fetch up to limit docs and enqueue only truly new docs:
// //  *     • doc id not in seenIds AND
// //  *     • doc timestamp > latestTimestampRef.current (if timestamp exists)
// //  * - Append queue is processed sequentially (await gap between each append).
// //  * - Closing overlay stops polling and clears queue.
// //  *
// //  * Keep your CSS animation file (AlertOverlay.css) from previous messages.
// //  */

// // const BACKEND_ENDPOINT = "http://localhost:5000/api/suspect_detections?limit=5&page=1";
// // const DEFAULT_PHOTO = "https://via.placeholder.com/160x200.png?text=Suspect";
// // const POLL_INTERVAL_MS = 5000;
// // const APPEND_GAP_MS = 600;
// // const ANIMATION_DURATION_MS = 420;

// // const formatTime = (iso) => {
// //   if (!iso) return "-- : --";
// //   try {
// //     const d = new Date(iso);
// //     return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
// //   } catch {
// //     return String(iso).slice(0, 16);
// //   }
// // };

// // const relativeAgo = (iso) => {
// //   if (!iso) return "Just now";
// //   try {
// //     const d = new Date(iso);
// //     const diff = Date.now() - d.getTime();
// //     const s = Math.floor(diff / 1000);
// //     if (s < 10) return "Just now";
// //     if (s < 60) return `${s}s ago`;
// //     const m = Math.floor(s / 60);
// //     if (m < 60) return `${m}m ago`;
// //     const h = Math.floor(m / 60);
// //     if (h < 24) return `${h}h ago`;
// //     const days = Math.floor(h / 24);
// //     return `${days}d ago`;
// //   } catch {
// //     return "Just now";
// //   }
// // };

// // const safeParseResponse = (raw) => {
// //   if (!raw) return { data: [] };
// //   try {
// //     return JSON.parse(raw);
// //   } catch {
// //     try {
// //       const stripped = raw.replace(/^\)\]\}',?\n/, "");
// //       const parsed = JSON.parse(stripped);
// //       return Array.isArray(parsed) ? { data: parsed } : parsed;
// //     } catch (e) {
// //       console.warn("safeParseResponse: not JSON; returning empty data.", e);
// //       return { data: [], rawText: raw, parseError: String(e) };
// //     }
// //   }
// // };

// // const mapServerDocToAlert = (doc) => {
// //   if (!doc || typeof doc !== "object") {
// //     return {
// //       severity: "CRITICAL",
// //       title: "Criminal Activity Alert",
// //       name: "Unknown Suspect",
// //       lastSeenLocation: "Not Available",
// //       time: "-- : --",
// //       details: "Not Available",
// //       status: "Tracking",
// //       assignedTo: "Response Unit – Alpha",
// //       createdAgo: "Just now",
// //       recommendations: [],
// //       photoUrl: DEFAULT_PHOTO,
// //       trackingEvent: {
// //         id: "0",
// //         cameraId: "CAM-UNKNOWN",
// //         timestamp: "--:--",
// //         frameUrl: null,
// //         description: "Not Available"
// //       },
// //       __raw: doc
// //     };
// //   }

// //   const suspectId = doc.suspectId || doc.id || doc._id || (doc._id && typeof doc._id === "object" ? (doc._id.$oid || String(doc._id)) : "UNKNOWN");
// //   const name = doc.name || doc.personName || doc.suspect_name || suspectId || "Unknown Suspect";
// //   const title = doc.title || doc.category || doc.eventType || "Criminal Activity Alert";
// //   const severity = (doc.severity && String(doc.severity).toUpperCase()) || "CRITICAL";
// //   const lastSeenLocation = doc.location || doc.lastSeenLocation || doc.place || "Not Available";
// //   const timeIso = doc.timestamp || doc.createdAt || doc.time || doc.detectedAt || null;
// //   const time = formatTime(timeIso);
// //   const createdAgo = doc.createdAt ? relativeAgo(doc.createdAt) : doc.createdAgo || "Just now";
// //   const details = doc.description || doc.details || doc.note || doc.info || "Not Available";
// //   const status = doc.status || "Tracking";
// //   const assignedTo = doc.assignedTo || doc.assignee || "Response Unit – Alpha";

// //   const recommendations = Array.isArray(doc.recommendations) && doc.recommendations.length > 0
// //     ? doc.recommendations
// //     : [
// //         "Engage multi-camera tracking across all connected CCTV nodes.",
// //         "Push silent alerts to nearby on-ground security units.",
// //         "Lock sensitive entry/exit points while keeping emergency exits usable.",
// //         "Stream suspect path live to control center and log all frames."
// //       ];

// //   const photoUrl = doc.image_url || doc.photoUrl || doc.photo || doc.thumb || doc.snapshot || DEFAULT_PHOTO;
// //   const cameraId = doc.cam_id || doc.cameraId || doc.camera || (doc.source && doc.source.cameraId) || "CAM-UNKNOWN";
// //   const frameUrl = doc.frameUrl || doc.frame || doc.snapshot || null;

// //   return {
// //     severity,
// //     title,
// //     name,
// //     lastSeenLocation,
// //     time,
// //     details,
// //     status,
// //     assignedTo,
// //     createdAgo,
// //     recommendations,
// //     photoUrl,
// //     trackingEvent: {
// //       id: suspectId,
// //       cameraId,
// //       timestamp: time,
// //       frameUrl,
// //       description: details
// //     },
// //     __raw: doc
// //   };
// // };

// // const AlertOverlay = ({ alert: propAlert, onClose, onProceed, onManage, onFalsePrediction }) => {
// //   // state & refs (hooks in fixed order)
// //   const [alertsList, setAlertsList] = useState([]);
// //   const [visibleIndex, setVisibleIndex] = useState(-1);
// //   const [showTrackingCard, setShowTrackingCard] = useState(false);
// //   const [hasSpoken, setHasSpoken] = useState(false);
// //   const [animateIn, setAnimateIn] = useState(false);

// //   const mountedRef = useRef(false);
// //   const appendTimerRef = useRef(null);
// //   const pollIntervalRef = useRef(null);

// //   // seen IDs to avoid duplicates
// //   const seenIdsRef = useRef(new Set());
// //   // latest timestamp (ms since epoch) seen — used to further filter polling results
// //   const latestTimestampRef = useRef(0);

// //   // append queue to process sequentially
// //   const queueRef = useRef([]);
// //   const processingQueueRef = useRef(false);

// //   useEffect(() => {
// //     mountedRef.current = true;
// //     return () => {
// //       mountedRef.current = false;
// //       if (appendTimerRef.current) clearTimeout(appendTimerRef.current);
// //       if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
// //       // clear queue
// //       queueRef.current = [];
// //       processingQueueRef.current = false;
// //     };
// //   }, []);

// //   const getDocId = (doc) => {
// //     if (!doc) return null;
// //     if (doc.suspectId) return String(doc.suspectId);
// //     if (doc.id) return String(doc.id);
// //     if (doc._id) {
// //       if (typeof doc._id === "string") return doc._id;
// //       if (typeof doc._id === "object" && (doc._id.$oid || doc._id.$id)) return doc._id.$oid || doc._id.$id;
// //       return JSON.stringify(doc._id);
// //     }
// //     const t = doc.timestamp || doc.createdAt || doc.time || "";
// //     const nm = doc.name || doc.personName || "";
// //     return (nm + "|" + t) || JSON.stringify(doc).slice(0, 40);
// //   };

// //   // push docs into queue (in order) — don't push duplicates
// //   const enqueueDocs = (docs) => {
// //     for (const d of docs) {
// //       const id = getDocId(d);
// //       if (!id) continue;
// //       if (seenIdsRef.current.has(id)) continue;
// //       // mark seen to avoid later duplicates
// //       seenIdsRef.current.add(id);
// //       queueRef.current.push(d);
// //       // update latestTimestampRef if doc has a timestamp
// //       const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
// //       if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
// //     }
// //     // start processing queue if not already
// //     processQueue();
// //   };

// //   // sequentially process queue: map each doc and append with gap
// //   const processQueue = async () => {
// //     if (processingQueueRef.current) return;
// //     processingQueueRef.current = true;
// //     try {
// //       while (queueRef.current.length > 0 && mountedRef.current) {
// //         const doc = queueRef.current.shift();
// //         const mapped = mapServerDocToAlert(doc);
// //         setAlertsList((prev) => {
// //           const next = [...prev, mapped];
// //           setVisibleIndex(next.length - 1);
// //           return next;
// //         });
// //         // trigger animation per item: handled by visibleIndex effect below
// //         await new Promise((res) => {
// //           appendTimerRef.current = setTimeout(res, APPEND_GAP_MS);
// //         });
// //       }
// //     } catch (err) {
// //       console.error("processQueue error:", err);
// //     } finally {
// //       processingQueueRef.current = false;
// //     }
// //   };

// //   // animate when visibleIndex changes
// //   useEffect(() => {
// //     if (visibleIndex < 0) return;
// //     setAnimateIn(true);
// //     const t = setTimeout(() => setAnimateIn(false), ANIMATION_DURATION_MS);
// //     return () => clearTimeout(t);
// //   }, [visibleIndex]);

// //   // fetch helper (returns docs array)
// //   const fetchDocs = async () => {
// //     try {
// //       const resp = await fetch(BACKEND_ENDPOINT, { credentials: "same-origin" });
// //       const raw = await resp.text();
// //       const parsed = safeParseResponse(raw);
// //       const docs = Array.isArray(parsed && parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
// //       return docs;
// //     } catch (err) {
// //       console.error("fetchDocs error:", err);
// //       return [];
// //     }
// //   };

// //   // initial load & polling setup
// //   useEffect(() => {
// //     let cancelled = false;

// //     const initialLoad = async () => {
// //       if (propAlert) {
// //         // if parent supplied alert, just show that single mapped alert
// //         const mapped = mapServerDocToAlert(propAlert);
// //         if (!mountedRef.current) return;
// //         setAlertsList([mapped]);
// //         setVisibleIndex(0);
// //         const id = getDocId(propAlert);
// //         if (id) seenIdsRef.current.add(id);
// //         // set latestTimestampRef if timestamp exists
// //         const ts = new Date(propAlert.timestamp || propAlert.createdAt || propAlert.time || 0).getTime();
// //         if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
// //         return;
// //       }

// //       // fetch last 5 docs
// //       const docs = await fetchDocs();
// //       if (cancelled || !mountedRef.current) return;

// //       // sort ascending (oldest -> newest)
// //       const sorted = docs.slice().sort((a, b) => {
// //         const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// //         const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// //         return ta - tb;
// //       });

// //       // take last 5 (already limit=5 but being explicit)
// //       const lastFive = sorted.slice(-5);

// //       // mark all returned ones as seen and update latestTimestampRef
// //       for (const d of lastFive) {
// //         const id = getDocId(d);
// //         if (id) seenIdsRef.current.add(id);
// //         const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
// //         if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
// //       }

// //       // enqueue lastFive in order (oldest -> newest)
// //       enqueueDocs(lastFive);

// //       // start polling afterwards
// //       startPolling();
// //     };

// //     const pollOnce = async () => {
// //       try {
// //         const docs = await fetchDocs();
// //         if (!mountedRef.current) return;

// //         // sort ascending
// //         const sorted = docs.slice().sort((a, b) => {
// //           const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
// //           const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
// //           return ta - tb;
// //         });

// //         // Determine new docs:
// //         const newDocs = [];
// //         for (const d of sorted) {
// //           const id = getDocId(d);
// //           const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
// //           // If id not seen AND timestamp > latestTimestampRef (or latestTimestampRef===0), treat as new.
// //           // This avoids re-adding older items if the server returns the same window repeatedly.
// //           if ((!id || !seenIdsRef.current.has(id)) && (Number.isNaN(ts) ? true : ts > latestTimestampRef.current)) {
// //             newDocs.push(d);
// //           }
// //           // If id not seen but timestamp not greater (rare), still consider it new (safety)
// //           if (id && !seenIdsRef.current.has(id) && (Number.isNaN(ts) || ts <= latestTimestampRef.current)) {
// //             newDocs.push(d);
// //           }
// //         }

// //         if (newDocs.length === 0) return;

// //         // enqueue new docs (already sorted oldest->newest)
// //         enqueueDocs(newDocs);
// //       } catch (err) {
// //         console.error("pollOnce error:", err);
// //       }
// //     };

// //     const startPolling = () => {
// //       if (pollIntervalRef.current) return;
// //       pollIntervalRef.current = setInterval(() => {
// //         if (propAlert) return;
// //         pollOnce();
// //       }, POLL_INTERVAL_MS);
// //     };

// //     const stopPolling = () => {
// //       if (pollIntervalRef.current) {
// //         clearInterval(pollIntervalRef.current);
// //         pollIntervalRef.current = null;
// //       }
// //     };

// //     initialLoad();

// //     return () => {
// //       cancelled = true;
// //       stopPolling();
// //       queueRef.current = [];
// //       processingQueueRef.current = false;
// //     };
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [propAlert]); // re-run only when parent changes

// //   // TTS for tracking
// //   useEffect(() => {
// //     const active = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// //     if (!showTrackingCard || hasSpoken || !active) return;
// //     const description = (active.trackingEvent && active.trackingEvent.description) || active.details || "";
// //     if (!description) return;
// //     if (typeof window !== "undefined" && window.speechSynthesis) {
// //       window.speechSynthesis.cancel();
// //       const utt = new SpeechSynthesisUtterance(description);
// //       utt.rate = 1;
// //       utt.pitch = 1;
// //       utt.onend = () => setHasSpoken(true);
// //       utt.onerror = () => setHasSpoken(true);
// //       window.speechSynthesis.speak(utt);
// //     }
// //   }, [showTrackingCard, hasSpoken, alertsList, visibleIndex, propAlert]);

// //   const activeAlert = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
// //   if (!activeAlert) return null;

// //   const trackingEvent = activeAlert.trackingEvent || {
// //     id: 1,
// //     cameraId: "CAM-07 • North Gate – Entry",
// //     timestamp: activeAlert.time || "-- : --",
// //     frameUrl: activeAlert.photoUrl || null,
// //     description: activeAlert.details || "Not Available"
// //   };

// //   const handleProceedClick = () => {
// //     setShowTrackingCard(true);
// //     setHasSpoken(false);
// //     if (onProceed) onProceed();
// //   };

// //   const handleClose = () => {
// //     // cancel TTS
// //     if (typeof window !== "undefined" && window.speechSynthesis) {
// //       window.speechSynthesis.cancel();
// //     }
// //     // stop polling and clear queue
// //     if (pollIntervalRef.current) {
// //       clearInterval(pollIntervalRef.current);
// //       pollIntervalRef.current = null;
// //     }
// //     queueRef.current = [];
// //     processingQueueRef.current = false;
// //     // reset UI & seenIds
// //     setShowTrackingCard(false);
// //     setHasSpoken(false);
// //     setAlertsList([]);
// //     setVisibleIndex(-1);
// //     seenIdsRef.current.clear();
// //     latestTimestampRef.current = 0;
// //     if (onClose) onClose();
// //   };

// //   return (
// //     <div className="alert-overlay" aria-live="polite">
// //       <div className="alert-backdrop" onClick={handleClose} />

// //       <div className={`alert-card ${animateIn ? "animate-in" : ""}`}>
// //         <div className="alert-accent" />

// //         <div className="alert-content">
// //           {/* Header */}
// //           <div className="alert-header-row">
// //             <div className="alert-header-main">
// //               <span className={`alert-severity alert-severity-${(activeAlert.severity || "CRITICAL").toLowerCase()}`}>
// //                 {activeAlert.severity}
// //               </span>
// //               <h2 className="alert-title">{activeAlert.title}</h2>
// //             </div>

// //             <div className="alert-header-meta">
// //               <span className="alert-time-ago">{activeAlert.createdAgo}</span>
// //               <button className="alert-close-btn" onClick={handleClose} aria-label="Close alert">×</button>
// //             </div>
// //           </div>

// //           {/* Body */}
// //           <div className="alert-main-body">
// //             <div className="alert-photo-wrapper">
// //               <img src={activeAlert.photoUrl || DEFAULT_PHOTO} alt="Suspect" className="alert-photo" />
// //             </div>

// //             <div className="alert-details-wrapper">
// //               <div className="alert-details-grid">
// //                 <div>
// //                   <span className="label">Name:</span>
// //                   <span className="value">{activeAlert.name}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Last Seen:</span>
// //                   <span className="value">{activeAlert.lastSeenLocation}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Time:</span>
// //                   <span className="value">{activeAlert.time}</span>
// //                 </div>
// //                 <div>
// //                   <span className="label">Details:</span>
// //                   <span className="value">{activeAlert.details}</span>
// //                 </div>
// //               </div>

// //               <div className="alert-status-row">
// //                 <span className="status-pill">
// //                   <span className="status-dot" />
// //                   {activeAlert.status}
// //                 </span>
// //                 <span className="assigned-text">
// //                   Assigned to: <strong>{activeAlert.assignedTo}</strong>
// //                 </span>
// //               </div>
// //             </div>
// //           </div>

// //           {/* Recommendations */}
// //           {!showTrackingCard && (
// //             <div className="alert-reco-section">
// //               <h3 className="alert-reco-title">Recommended Immediate Actions</h3>
// //               <ul className="alert-reco-list">
// //                 {activeAlert.recommendations.map((r, i) => <li key={i}>{r}</li>)}
// //               </ul>
// //             </div>
// //           )}

// //           {/* Tracking */}
// //           {showTrackingCard && (
// //             <div className="alert-tracking-card">
// //               <div className="tracking-header">
// //                 <div>
// //                   <h3 className="tracking-title">Live Path Tracking</h3>
// //                   <p className="tracking-subtitle">Current camera hop with real-time narrative.</p>
// //                 </div>
// //                 <span className="tracking-pill">Simulated</span>
// //               </div>

// //               <div className="tracking-entry">
// //                 <div className="tracking-left">
// //                   <div className="timeline-column">
// //                     <div className="timeline-node"><span className="timeline-dot" /></div>
// //                   </div>

// //                   <div className="tracking-meta">
// //                     <span className="tracking-label">CAMERA</span>
// //                     <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

// //                     <span className="tracking-label">TIMESTAMP</span>
// //                     <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
// //                   </div>
// //                 </div>

// //                 <div className="tracking-center">
// //                   <span className="tracking-label">FRAME</span>
// //                   <div className="tracking-frames-strip">
// //                     {trackingEvent.frameUrl ? (
// //                       <div className="tracking-frame-item">
// //                         <img src={trackingEvent.frameUrl} alt="Frame" className="tracking-frame-image" />
// //                         <span className="tracking-frame-tag">F1</span>
// //                       </div>
// //                     ) : <span className="no-frames-text">No frame captured.</span>}
// //                   </div>
// //                 </div>

// //                 <div className="tracking-right">
// //                   <span className="tracking-label">DESCRIPTION</span>
// //                   <div className="tracking-description-box">
// //                     <span className="tracking-log-prefix">#1 · LIVE UPDATE</span>
// //                     <p className="tracking-description-text">{trackingEvent.description}</p>
// //                   </div>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           {/* Actions */}
// //           <div className="alert-actions-row">
// //             <button className="btn-ghost" type="button" onClick={onFalsePrediction}>Mark as False Prediction</button>

// //             <div className="alert-actions-right">
// //               <button className="btn-secondary" type="button" onClick={onManage}>Manage Case</button>
// //               <button className="btn-primary" type="button" onClick={handleProceedClick}>Proceed</button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default AlertOverlay;









import React, { useState, useEffect, useRef } from "react";
import "./AlertOverlay.css";

/**
 * AlertOverlay (fixed append-loop issue)
 *
 * - Initial load: fetch last 5 docs (limit=5) and enqueue them oldest->newest.
 * - Polling: fetch up to limit docs and enqueue only truly new docs:
 *     • doc id not in seenIds AND
 *     • doc timestamp > latestTimestampRef.current (if timestamp exists)
 * - Append queue is processed sequentially (await gap between each append).
 * - Closing overlay stops polling and clears queue.
 *
 * Keep your CSS animation file (AlertOverlay.css) from previous messages.
 */

const BACKEND_ENDPOINT = "http://localhost:5000/api/suspect_detections?limit=5&page=1";
const DEFAULT_PHOTO = "https://via.placeholder.com/160x200.png?text=Suspect";
const POLL_INTERVAL_MS = 5000;
const APPEND_GAP_MS = 600;
const ANIMATION_DURATION_MS = 420;

const formatTime = (iso) => {
  if (!iso) return "-- : --";
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  } catch {
    return String(iso).slice(0, 16);
  }
};

const relativeAgo = (iso) => {
  if (!iso) return "Just now";
  try {
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const s = Math.floor(diff / 1000);
    if (s < 10) return "Just now";
    if (s < 60) return `${s}s ago`;
    const m = Math.floor(s / 60);
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    if (h < 24) return `${h}h ago`;
    const days = Math.floor(h / 24);
    return `${days}d ago`;
  } catch {
    return "Just now";
  }
};

const safeParseResponse = (raw) => {
  if (!raw) return { data: [] };
  try {
    return JSON.parse(raw);
  } catch {
    try {
      const stripped = raw.replace(/^\)\]\}',?\n/, "");
      const parsed = JSON.parse(stripped);
      return Array.isArray(parsed) ? { data: parsed } : parsed;
    } catch (e) {
      console.warn("safeParseResponse: not JSON; returning empty data.", e);
      return { data: [], rawText: raw, parseError: String(e) };
    }
  }
};

const mapServerDocToAlert = (doc) => {
  if (!doc || typeof doc !== "object") {
    return {
      severity: "CRITICAL",
      title: "Criminal Activity Alert",
      name: "Unknown Suspect",
      lastSeenLocation: "Not Available",
      time: "-- : --",
      details: "Not Available",
      status: "Tracking",
      assignedTo: "Response Unit – Alpha",
      createdAgo: "Just now",
      recommendations: [],
      photoUrl: DEFAULT_PHOTO,
      trackingEvent: {
        id: "0",
        cameraId: "CAM-UNKNOWN",
        timestamp: "--:--",
        frameUrl: null,
        description: "Not Available"
      },
      __raw: doc
    };
  }

  const suspectId = doc.suspectId || doc.id || doc._id || (doc._id && typeof doc._id === "object" ? (doc._id.$oid || String(doc._id)) : "UNKNOWN");
  const name = doc.name || doc.personName || doc.suspect_name || suspectId || "Unknown Suspect";
  const title = doc.title || doc.category || doc.eventType || "Criminal Activity Alert";
  const severity = (doc.severity && String(doc.severity).toUpperCase()) || "CRITICAL";
  const lastSeenLocation = doc.location || doc.lastSeenLocation || doc.place || "Not Available";
  const timeIso = doc.timestamp || doc.createdAt || doc.time || doc.detectedAt || null;
  const time = formatTime(timeIso);
  const createdAgo = doc.createdAt ? relativeAgo(doc.createdAt) : doc.createdAgo || "Just now";
  const details = doc.description || doc.details || doc.note || doc.info || "Not Available";
  const status = doc.status || "Tracking";
  const assignedTo = doc.assignedTo || doc.assignee || "Response Unit – Alpha";

  const recommendations = Array.isArray(doc.recommendations) && doc.recommendations.length > 0
    ? doc.recommendations
    : [
        "Engage multi-camera tracking across all connected CCTV nodes.",
        "Push silent alerts to nearby on-ground security units.",
        "Lock sensitive entry/exit points while keeping emergency exits usable.",
        "Stream suspect path live to control center and log all frames."
      ];

  const photoUrl = doc.image_url || doc.photoUrl || doc.photo || doc.thumb || doc.snapshot || DEFAULT_PHOTO;
  const cameraId = doc.cam_id || doc.cameraId || doc.camera || (doc.source && doc.source.cameraId) || "CAM-UNKNOWN";
  const frameUrl = doc.frameUrl || doc.frame || doc.snapshot || null;

  return {
    severity,
    title,
    name,
    lastSeenLocation,
    time,
    details,
    status,
    assignedTo,
    createdAgo,
    recommendations,
    photoUrl,
    trackingEvent: {
      id: suspectId,
      cameraId,
      timestamp: time,
      frameUrl,
      description: details
    },
    __raw: doc
  };
};

const AlertOverlay = ({ alert: propAlert, onClose, onProceed, onManage, onFalsePrediction }) => {
  // state & refs (hooks in fixed order)
  const [alertsList, setAlertsList] = useState([]);
  const [visibleIndex, setVisibleIndex] = useState(-1);
  const [showTrackingCard, setShowTrackingCard] = useState(false);
  const [hasSpoken, setHasSpoken] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [activeAlertList, setActiveAlertList] = useState([]); // New state for all active alerts

  const mountedRef = useRef(false);
  const appendTimerRef = useRef(null);
  const pollIntervalRef = useRef(null);

  // seen IDs to avoid duplicates
  const seenIdsRef = useRef(new Set());
  // latest timestamp (ms since epoch) seen — used to further filter polling results
  const latestTimestampRef = useRef(0);

  // append queue to process sequentially
  const queueRef = useRef([]);
  const processingQueueRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (appendTimerRef.current) clearTimeout(appendTimerRef.current);
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
      // clear queue
      queueRef.current = [];
      processingQueueRef.current = false;
    };
  }, []);

  const getDocId = (doc) => {
    if (!doc) return null;
    if (doc.suspectId) return String(doc.suspectId);
    if (doc.id) return String(doc.id);
    if (doc._id) {
      if (typeof doc._id === "string") return doc._id;
      if (typeof doc._id === "object" && (doc._id.$oid || doc._id.$id)) return doc._id.$oid || doc._id.$id;
      return JSON.stringify(doc._id);
    }
    const t = doc.timestamp || doc.createdAt || doc.time || "";
    const nm = doc.name || doc.personName || "";
    return (nm + "|" + t) || JSON.stringify(doc).slice(0, 40);
  };

  // push docs into queue (in order) — don't push duplicates
  const enqueueDocs = (docs) => {
    for (const d of docs) {
      const id = getDocId(d);
      if (!id) continue;
      if (seenIdsRef.current.has(id)) continue;
      // mark seen to avoid later duplicates
      seenIdsRef.current.add(id);
      queueRef.current.push(d);
      // update latestTimestampRef if doc has a timestamp
      const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
      if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
    }
    // start processing queue if not already
    processQueue();
  };

  // sequentially process queue: map each doc and append with gap
  const processQueue = async () => {
    if (processingQueueRef.current) return;
    processingQueueRef.current = true;
    try {
      while (queueRef.current.length > 0 && mountedRef.current) {
        const doc = queueRef.current.shift();
        const mapped = mapServerDocToAlert(doc);
        setAlertsList((prev) => {
          const next = [...prev, mapped];
          setVisibleIndex(next.length - 1);
          return next;
        });
        // Update active alert list with all alerts
        setActiveAlertList((prev) => [...prev, mapped]);
        // trigger animation per item: handled by visibleIndex effect below
        await new Promise((res) => {
          appendTimerRef.current = setTimeout(res, APPEND_GAP_MS);
        });
      }
    } catch (err) {
      console.error("processQueue error:", err);
    } finally {
      processingQueueRef.current = false;
    }
  };

  // animate when visibleIndex changes
  useEffect(() => {
    if (visibleIndex < 0) return;
    setAnimateIn(true);
    const t = setTimeout(() => setAnimateIn(false), ANIMATION_DURATION_MS);
    return () => clearTimeout(t);
  }, [visibleIndex]);

  // fetch helper (returns docs array)
  const fetchDocs = async () => {
    try {
      const resp = await fetch(BACKEND_ENDPOINT, { credentials: "same-origin" });
      const raw = await resp.text();
      const parsed = safeParseResponse(raw);
      const docs = Array.isArray(parsed && parsed.data) ? parsed.data : (Array.isArray(parsed) ? parsed : []);
      return docs;
    } catch (err) {
      console.error("fetchDocs error:", err);
      return [];
    }
  };

  // initial load & polling setup
  useEffect(() => {
    let cancelled = false;

    const initialLoad = async () => {
      if (propAlert) {
        // if parent supplied alert, just show that single mapped alert
        const mapped = mapServerDocToAlert(propAlert);
        if (!mountedRef.current) return;
        setAlertsList([mapped]);
        setVisibleIndex(0);
        setActiveAlertList([mapped]); // Initialize active alert list
        const id = getDocId(propAlert);
        if (id) seenIdsRef.current.add(id);
        // set latestTimestampRef if timestamp exists
        const ts = new Date(propAlert.timestamp || propAlert.createdAt || propAlert.time || 0).getTime();
        if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
        return;
      }

      // fetch last 5 docs
      const docs = await fetchDocs();
      if (cancelled || !mountedRef.current) return;

      // sort ascending (oldest -> newest)
      const sorted = docs.slice().sort((a, b) => {
        const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
        const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
        return ta - tb;
      });

      // take last 5 (already limit=5 but being explicit)
      const lastFive = sorted.slice(-5);

      // mark all returned ones as seen and update latestTimestampRef
      for (const d of lastFive) {
        const id = getDocId(d);
        if (id) seenIdsRef.current.add(id);
        const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
        if (!Number.isNaN(ts) && ts > latestTimestampRef.current) latestTimestampRef.current = ts;
      }

      // enqueue lastFive in order (oldest -> newest)
      enqueueDocs(lastFive);
      
      // Initialize active alert list with initial alerts
      const initialAlerts = lastFive.map(mapServerDocToAlert);
      setActiveAlertList(initialAlerts);

      // start polling afterwards
      startPolling();
    };

    const pollOnce = async () => {
      try {
        const docs = await fetchDocs();
        if (!mountedRef.current) return;

        // sort ascending
        const sorted = docs.slice().sort((a, b) => {
          const ta = (a.timestamp || a.createdAt || a.time) ? new Date(a.timestamp || a.createdAt || a.time).getTime() : 0;
          const tb = (b.timestamp || b.createdAt || b.time) ? new Date(b.timestamp || b.createdAt || b.time).getTime() : 0;
          return ta - tb;
        });

        // Determine new docs:
        const newDocs = [];
        for (const d of sorted) {
          const id = getDocId(d);
          const ts = new Date(d.timestamp || d.createdAt || d.time || 0).getTime();
          // If id not seen AND timestamp > latestTimestampRef (or latestTimestampRef===0), treat as new.
          // This avoids re-adding older items if the server returns the same window repeatedly.
          if ((!id || !seenIdsRef.current.has(id)) && (Number.isNaN(ts) ? true : ts > latestTimestampRef.current)) {
            newDocs.push(d);
          }
          // If id not seen but timestamp not greater (rare), still consider it new (safety)
          if (id && !seenIdsRef.current.has(id) && (Number.isNaN(ts) || ts <= latestTimestampRef.current)) {
            newDocs.push(d);
          }
        }

        if (newDocs.length === 0) return;

        // enqueue new docs (already sorted oldest->newest)
        enqueueDocs(newDocs);
      } catch (err) {
        console.error("pollOnce error:", err);
      }
    };

    const startPolling = () => {
      if (pollIntervalRef.current) return;
      pollIntervalRef.current = setInterval(() => {
        if (propAlert) return;
        pollOnce();
      }, POLL_INTERVAL_MS);
    };

    const stopPolling = () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
    };

    initialLoad();

    return () => {
      cancelled = true;
      stopPolling();
      queueRef.current = [];
      processingQueueRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propAlert]); // re-run only when parent changes

  // TTS for tracking
  useEffect(() => {
    const active = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
    if (!showTrackingCard || hasSpoken || !active) return;
    const description = (active.trackingEvent && active.trackingEvent.description) || active.details || "";
    if (!description) return;
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(description);
      utt.rate = 1;
      utt.pitch = 1;
      utt.onend = () => setHasSpoken(true);
      utt.onerror = () => setHasSpoken(true);
      window.speechSynthesis.speak(utt);
    }
  }, [showTrackingCard, hasSpoken, alertsList, visibleIndex, propAlert]);

  const activeAlert = propAlert ? (alertsList[0] || mapServerDocToAlert(propAlert)) : (alertsList[visibleIndex] || null);
  if (!activeAlert) return null;

  const trackingEvent = activeAlert.trackingEvent || {
    id: 1,
    cameraId: "CAM-07 • North Gate – Entry",
    timestamp: activeAlert.time || "-- : --",
    frameUrl: activeAlert.photoUrl || null,
    description: activeAlert.details || "Not Available"
  };

  const handleProceedClick = () => {
    setShowTrackingCard(true);
    setHasSpoken(false);
    if (onProceed) onProceed();
  };

  const handleClose = () => {
    // cancel TTS
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    // stop polling and clear queue
    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
      pollIntervalRef.current = null;
    }
    queueRef.current = [];
    processingQueueRef.current = false;
    // reset UI & seenIds
    setShowTrackingCard(false);
    setHasSpoken(false);
    setAlertsList([]);
    setVisibleIndex(-1);
    setActiveAlertList([]); // Clear active alert list
    seenIdsRef.current.clear();
    latestTimestampRef.current = 0;
    if (onClose) onClose();
  };

  const handleSwitchAlert = (index) => {
    setVisibleIndex(index);
    setShowTrackingCard(false);
    setHasSpoken(false);
    setAnimateIn(true);
    setTimeout(() => setAnimateIn(false), ANIMATION_DURATION_MS);
  };

  return (
    <div className="alert-overlay" aria-live="polite">
      <div className="alert-backdrop" onClick={handleClose} />

      <div className={`alert-card ${animateIn ? "animate-in" : ""}`}>
        <div className="alert-accent" />

        <div className="alert-content">
          {/* Header */}
          <div className="alert-header-row">
            <div className="alert-header-main">
              <span className={`alert-severity alert-severity-${(activeAlert.severity || "CRITICAL").toLowerCase()}`}>
                {activeAlert.severity}
              </span>
              <h2 className="alert-title">{activeAlert.title}</h2>
            </div>

            <div className="alert-header-meta">
              <span className="alert-time-ago">{activeAlert.createdAgo}</span>
              <button className="alert-close-btn" onClick={handleClose} aria-label="Close alert">×</button>
            </div>
          </div>

          {/* Body */}
          <div className="alert-main-body">
            <div className="alert-photo-wrapper">
              <img src={activeAlert.photoUrl || DEFAULT_PHOTO} alt="Suspect" className="alert-photo" />
            </div>

            <div className="alert-details-wrapper">
              <div className="alert-details-grid">
                <div>
                  <span className="label">Name:</span>
                  <span className="value">{activeAlert.name}</span>
                </div>
                <div>
                  <span className="label">Last Seen:</span>
                  <span className="value">{activeAlert.lastSeenLocation}</span>
                </div>
                <div>
                  <span className="label">Time:</span>
                  <span className="value">{activeAlert.time}</span>
                </div>
                <div>
                  <span className="label">Details:</span>
                  <span className="value">{activeAlert.details}</span>
                </div>
              </div>

              <div className="alert-status-row">
                <span className="status-pill">
                  <span className="status-dot" />
                  {activeAlert.status}
                </span>
                <span className="assigned-text">
                  Assigned to: <strong>{activeAlert.assignedTo}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          {!showTrackingCard && (
            <div className="alert-reco-section">
              <h3 className="alert-reco-title">Recommended Immediate Actions</h3>
              <ul className="alert-reco-list">
                {activeAlert.recommendations.map((r, i) => <li key={i}>{r}</li>)}
              </ul>
            </div>
          )}

          {/* Tracking */}
          {showTrackingCard && (
            <div className="alert-tracking-card">
              <div className="tracking-header">
                <div>
                  <h3 className="tracking-title">Live Path Tracking</h3>
                  <p className="tracking-subtitle">Current camera hop with real-time narrative.</p>
                </div>
                <span className="tracking-pill">Simulated</span>
              </div>

              <div className="tracking-entry">
                <div className="tracking-left">
                  <div className="timeline-column">
                    <div className="timeline-node"><span className="timeline-dot" /></div>
                  </div>

                  <div className="tracking-meta">
                    <span className="tracking-label">CAMERA</span>
                    <span className="tracking-camera-id">{trackingEvent.cameraId}</span>

                    <span className="tracking-label">TIMESTAMP</span>
                    <span className="tracking-timestamp">{trackingEvent.timestamp}</span>
                  </div>
                </div>

                <div className="tracking-center">
                  <span className="tracking-label">FRAME</span>
                  <div className="tracking-frames-strip">
                    {trackingEvent.frameUrl ? (
                      <div className="tracking-frame-item">
                        <img src={trackingEvent.frameUrl} alt="Frame" className="tracking-frame-image" />
                        <span className="tracking-frame-tag">F1</span>
                      </div>
                    ) : <span className="no-frames-text">No frame captured.</span>}
                  </div>
                </div>

                <div className="tracking-right">
                  <span className="tracking-label">DESCRIPTION</span>
                  <div className="tracking-description-box">
                    <span className="tracking-log-prefix">#1 · LIVE UPDATE</span>
                    <p className="tracking-description-text">{trackingEvent.description}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Active Alerts List */}
          {activeAlertList.length > 1 && (
            <div className="active-alerts-list">
              <h3 className="active-alerts-title">
                <span className="active-alerts-badge">{activeAlertList.length}</span>
                Active Missing Persons
              </h3>
              <div className="alerts-scroll-container">
                {activeAlertList.map((alert, index) => (
                  <div 
                    key={index}
                    className={`alert-list-item ${index === visibleIndex ? 'active' : ''}`}
                    onClick={() => handleSwitchAlert(index)}
                  >
                    <div className="alert-item-left">
                      <img 
                        src={alert.photoUrl || DEFAULT_PHOTO} 
                        alt={alert.name} 
                        className="alert-item-photo" 
                      />
                      <div className="alert-item-info">
                        <span className="alert-item-name">{alert.name}</span>
                        <span className="alert-item-time">{alert.time}</span>
                      </div>
                    </div>
                    <div className="alert-item-right">
                      <span className={`alert-item-severity alert-severity-${(alert.severity || "CRITICAL").toLowerCase()}`}>
                        {alert.severity}
                      </span>
                      <span className="alert-item-status">{alert.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="alert-actions-row">
            <button className="btn-ghost" type="button" onClick={onFalsePrediction}>Mark as False Prediction</button>

            <div className="alert-actions-right">
              <button className="btn-secondary" type="button" onClick={onManage}>Manage Case</button>
              <button className="btn-primary" type="button" onClick={handleProceedClick}>Proceed</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertOverlay;





