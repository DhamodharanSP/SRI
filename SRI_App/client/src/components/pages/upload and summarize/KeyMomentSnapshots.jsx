// // KeyMomentSnapshots.jsx
// import React from "react";
// import "./KeyMomentSnapshots.css";

// export default function KeyMomentSnapshots({ frames = [] }) {
//   return (
//     <div className="snapshots-column">
//       <div className="snapshots-header">
//         <span className="section-title">Key Moment Snapshots</span>
//         <span className="frames-count">{frames.length} frames</span>
//       </div>

//       <div className="snapshots-grid">
//         {frames.map((f) => (
//           <div className="snapshot-card" key={f.id} title={f.description}>
//             <div className="snapshot-thumb-wrapper">
//               <img
//                 src={f.thumb}
//                 alt={f.description}
//                 className="snapshot-thumb"
//               />
//             </div>
//             <div className="snapshot-footer">
//               <span className="snapshot-label">{f.label}</span>
//               <span className="snapshot-time">{f.timestamp}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }










import React from "react";
import "./KeyMomentSnapshots.css";

export default function KeyMomentSnapshots({ frames = [] }) {
  return (
    <div className="snapshots-column">
      <div className="snapshots-header">
        <span className="section-title">Key Moment Snapshots</span>
        <span className="frames-count">{frames.length} frames</span>
      </div>

      <div className="snapshots-grid">
        {frames.map((f) => (
          <div className="snapshot-card" key={f.id} title={f.description}>
            <div className="snapshot-thumb-wrapper">
              <img
                src={f.image || f.frame || f.thumb}  /* ⭐ real image comes first */
                alt={f.description}
                className="snapshot-thumb"
              />
            </div>

            <div className="snapshot-footer">
              <span className="snapshot-label">
                Frame {f.label || f.id || ""}
              </span>

              <span className="snapshot-time">{f.timestamp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
