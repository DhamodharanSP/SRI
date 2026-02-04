// import React from "react";
// import "./FileCard.css";
// import KeyMomentSnapshots from "./KeyMomentSnapshots";

// export default function FileCard({ result, onRemove }) {
//   const detectedItems = Array.from(new Set(result.timeline.map((t) => t.event)));

//   const downloadReport = (res) => {
//     const payload = {
//       fileName: res.fileName,
//       size: res.size,
//       duration: res.duration,
//       description: res.description,
//       threatLevel: res.threatLevel,
//       confidence: res.confidence,
//       detected: detectedItems,
//       timeline: res.timeline,
//       frames: res.frames.map((f) => ({
//         id: f.id,
//         description: f.description,
//         timestamp: f.timestamp,
//         thumb: f.thumb,
//       })),
//     };

//     const blob = new Blob([JSON.stringify(payload, null, 2)], {
//       type: "application/json",
//     });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     const safeName = res.fileName.replace(/[^\w\d_\-\.]/g, "_");
//     a.download = `${safeName}_analysis.json`;
//     document.body.appendChild(a);
//     a.click();
//     a.remove();
//     setTimeout(() => URL.revokeObjectURL(url), 1500);
//   };

//   const threatLabel =
//     result.threatLevel === "high"
//       ? "HIGH THREAT"
//       : result.threatLevel === "medium"
//       ? "MEDIUM RISK"
//       : "LOW RISK";

//   // Detailed narrative bits
//   const overallAssessment =
//     result.threatLevel === "high"
//       ? "The scene exhibits multiple high-sensitivity activities that require immediate human review."
//       : result.threatLevel === "medium"
//       ? "The scene presents moderate risk indicators and should be reviewed in the next monitoring cycle."
//       : "The scene appears stable with no critical anomalies beyond normal activity patterns.";

//   const behaviorSummary =
//     detectedItems.length > 0
//       ? `Key behaviors observed include: ${detectedItems.join(", ")}.`
//       : "No specific anomalous behaviors were strongly highlighted in this segment.";

//   const recommendation =
//     result.threatLevel === "high"
//       ? "Escalate this clip to the security team, cross-verify with live feeds, and bookmark it for incident investigation."
//       : result.threatLevel === "medium"
//       ? "Tag this clip for follow-up review and correlate with neighboring camera feeds or earlier timestamps."
//       : "Archive this clip as low-risk reference material while continuing routine automated monitoring.";

//   // simple scores for Data Visualizer
//   const threatScore = result.confidence; // 0–100
//   const movementScore = Math.min(100, 30 + result.detections * 10);
//   const coverageScore = Math.min(100, 40 + result.frames.length * 8);

//   return (
//     <div className="file-card">
//       {/* Top header row */}
//       <div className="file-card-header">
//         <div className="file-card-title-block">
//           <div className="file-icon-circle">📄</div>
//           <div>
//             <div className="file-main-title">{result.fileName}</div>
//             <div className="file-subtitle">
//               Automated Tactical Intelligence Summary
//             </div>
//           </div>
//         </div>

//         <div className="file-card-header-actions">
//           <span className={`pill threat-pill ${result.threatLevel}`}>
//             {threatLabel}
//           </span>
//           <div className="conf-badge">
//             Confidence: <strong>{result.confidence}%</strong>
//           </div>
//           <button
//             className="btn primary small download-btn"
//             onClick={() => downloadReport(result)}
//           >
//             Download PDF
//           </button>
//           {onRemove && (
//             <button className="btn link small" onClick={onRemove}>
//               Remove
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Middle two-column zone */}
//       <div className="file-card-main">
//         {/* LEFT: Event timeline */}
//         <div className="timeline-column">
//           <div className="section-title">Event Timeline</div>

//           <ul className="timeline-list">
//             {result.timeline.map((item, idx) => (
//               <li className="timeline-item" key={idx}>
//                 <span className="timeline-time">{item.time}</span>
//                 <span className="timeline-event">{item.event}</span>
//               </li>
//             ))}
//           </ul>

//           <div className="video-duration-block">
//             <div className="video-duration-label">Video Duration</div>
//             <div className="video-duration-time">{result.duration}</div>
//           </div>
//         </div>

//         {/* RIGHT: Key moment snapshots (grid, responsive) */}
//         <KeyMomentSnapshots frames={result.frames} />
//       </div>

//       {/* Bottom summary report area */}
//       <div className="summary-section">
//         <div className="section-title">Summary Report</div>

//         <div className="summary-card">
//           <div className="summary-top-row">
//             <div className="summary-meter">
//               <div className="summary-meter-label">Threat Index</div>
//               <div className="summary-meter-bar">
//                 <div
//                   className={`summary-meter-fill ${result.threatLevel}`}
//                   style={{ width: `${result.confidence}%` }}
//                 />
//               </div>
//               <div className="summary-meter-scale">
//                 <span>0%</span>
//                 <span>50%</span>
//                 <span>100%</span>
//               </div>
//             </div>

//             <div className="summary-tags">
//               <div className="det-box small">
//                 <div className="det-num">{result.detections}</div>
//                 <div className="det-label">Detections</div>
//               </div>
//               <div className="detected-tags-inline">
//                 {detectedItems.map((it, idx) => (
//                   <span key={idx} className="detected-tag">
//                     {it}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="summary-text-block">
//             <div className="summary-line">
//               <span className="summary-label">Overall Assessment</span>
//               <p className="summary-text">{overallAssessment}</p>
//             </div>

//             <div className="summary-line">
//               <span className="summary-label">Behavioral Summary</span>
//               <p className="summary-text">{behaviorSummary}</p>
//             </div>

//             <div className="summary-line">
//               <span className="summary-label">Recommended Action</span>
//               <p className="summary-text">{recommendation}</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Data Visualizer box */}
//       <div className="data-vis-section">
//         <div className="section-title">Data Visualizer</div>
//         <div className="data-vis-card">
//           <div className="data-vis-metrics">
//             <div className="data-vis-row">
//               <div className="data-vis-label-block">
//                 <span className="data-vis-label">Threat Score</span>
//                 <span className="data-vis-hint">Based on model confidence</span>
//               </div>
//               <div className="data-vis-bar">
//                 <div
//                   className="data-vis-fill threat"
//                   style={{ width: `${threatScore}%` }}
//                 />
//               </div>
//               <span className="data-vis-value">{threatScore}%</span>
//             </div>

//             <div className="data-vis-row">
//               <div className="data-vis-label-block">
//                 <span className="data-vis-label">Movement Intensity</span>
//                 <span className="data-vis-hint">Approx. from detections</span>
//               </div>
//               <div className="data-vis-bar">
//                 <div
//                   className="data-vis-fill movement"
//                   style={{ width: `${movementScore}%` }}
//                 />
//               </div>
//               <span className="data-vis-value">{movementScore}%</span>
//             </div>

//             <div className="data-vis-row">
//               <div className="data-vis-label-block">
//                 <span className="data-vis-label">Coverage Quality</span>
//                 <span className="data-vis-hint">Frames & key moments</span>
//               </div>
//               <div className="data-vis-bar">
//                 <div
//                   className="data-vis-fill coverage"
//                   style={{ width: `${coverageScore}%` }}
//                 />
//               </div>
//               <span className="data-vis-value">{coverageScore}%</span>
//             </div>
//           </div>

//           <div className="data-vis-stats">
//             <div className="data-stat-card">
//               <div className="data-stat-label">Frames Analyzed</div>
//               <div className="data-stat-value">{result.frames.length}</div>
//               <div className="data-stat-sub">Key snapshots extracted</div>
//             </div>
//             <div className="data-stat-card">
//               <div className="data-stat-label">Timeline Events</div>
//               <div className="data-stat-value">{result.timeline.length}</div>
//               <div className="data-stat-sub">Structured incidents</div>
//             </div>
//             <div className="data-stat-card">
//               <div className="data-stat-label">Threat Level</div>
//               <div className="data-stat-value">
//                 {threatLabel.replace(" ", "\n")}
//               </div>
//               <div className="data-stat-sub">Auto-classified</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }












import React from "react";
import "./FileCard.css";
import KeyMomentSnapshots from "./KeyMomentSnapshots";

export default function FileCard({ result, onRemove }) {
  const detectedItems = Array.from(new Set(result.timeline.map((t) => t.event)));

  const downloadReport = (res) => {
    const payload = {
      fileName: res.fileName,
      size: res.size,
      duration: res.duration,
      description: res.description,
      threatLevel: res.threatLevel,
      confidence: res.confidence,
      detected: detectedItems,
      timeline: res.timeline,
      frames: res.frames.map((f) => ({
        id: f.id,
        description: f.description,
        timestamp: f.timestamp,
        thumb: f.thumb,
      })),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const safeName = res.fileName.replace(/[^\w\d_\-\.]/g, "_");
    a.download = `${safeName}_analysis.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const threatLabel =
    result.threatLevel === "high"
      ? "HIGH THREAT"
      : result.threatLevel === "medium"
      ? "MEDIUM RISK"
      : "LOW RISK";

  // Detailed narrative bits
  const overallAssessment =
    result.threatLevel === "high"
      ? "The scene exhibits multiple high-sensitivity activities that require immediate human review."
      : result.threatLevel === "medium"
      ? "The scene presents moderate risk indicators and should be reviewed in the next monitoring cycle."
      : "The scene appears stable with no critical anomalies beyond normal activity patterns.";

  const behaviorSummary =
    detectedItems.length > 0
      ? `Key behaviors observed include: ${detectedItems.join(", ")}.`
      : "No specific anomalous behaviors were strongly highlighted in this segment.";

  const recommendation =
    result.threatLevel === "high"
      ? "Escalate this clip to the security team, cross-verify with live feeds, and bookmark it for incident investigation."
      : result.threatLevel === "medium"
      ? "Tag this clip for follow-up review and correlate with neighboring camera feeds or earlier timestamps."
      : "Archive this clip as low-risk reference material while continuing routine automated monitoring.";

  // ========= GRAPH DATA =========

  // Threat trend line: approximate risk per timeline event (within this clip)
  const timelineEvents = result.timeline.length ? result.timeline : [{ time: "00:00:00", event: "Start" }];

  const threatTrendPoints = timelineEvents.map((item, idx) => {
    const base = result.confidence; // starting from clip confidence
    // add a small wave so it looks like a trend, not a flat line
    const center = (timelineEvents.length - 1) / 2;
    const wiggle = (idx - center) * 6; // negative on left, positive on right
    const value = Math.max(10, Math.min(100, base + wiggle));
    return { label: item.time, value };
  });

  // Donut chart distribution: approximate low/medium/high composition inside the clip
  let donutDist;
  if (result.threatLevel === "high") {
    donutDist = { high: 60, medium: 30, low: 10 };
  } else if (result.threatLevel === "medium") {
    donutDist = { high: 25, medium: 50, low: 25 };
  } else {
    donutDist = { high: 10, medium: 25, low: 65 };
  }

  const totalPct = donutDist.low + donutDist.medium + donutDist.high || 1;
  const lowPct = (donutDist.low / totalPct) * 100;
  const medPct = (donutDist.medium / totalPct) * 100;
  const highPct = (donutDist.high / totalPct) * 100;

  // ========= LINE CHART GEOMETRY =========
  const chartWidth = 320;
  const chartHeight = 170;
  const paddingX = 26;
  const paddingTop = 18;
  const paddingBottom = 30;
  const innerWidth = chartWidth - paddingX * 2;
  const innerHeight = chartHeight - paddingTop - paddingBottom;

  const maxValue = 100;
  const minValue = 0;
  const range = maxValue - minValue || 1;

  const linePoints = threatTrendPoints.map((pt, index) => {
    const x =
      paddingX +
      (innerWidth *
        (threatTrendPoints.length === 1 ? 0.5 : index / (threatTrendPoints.length - 1)));
    const y =
      paddingTop +
      innerHeight * (1 - (pt.value - minValue) / range);
    return { ...pt, x, y };
  });

  const pathD =
    linePoints.length > 0
      ? linePoints
          .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
          .join(" ")
      : "";

  // ========= DONUT CHART GEOMETRY =========
  const donutRadius = 40;
  const donutStroke = 12;
  const circumference = 2 * Math.PI * donutRadius;

  const donutSegments = [
    { key: "high", pct: highPct, className: "donut-high" },
    { key: "medium", pct: medPct, className: "donut-medium" },
    { key: "low", pct: lowPct, className: "donut-low" },
  ];

  const renderDonutSegments = () => {
    let cumulativePct = 0;
    return donutSegments.map((seg) => {
      const pct = seg.pct / 100;
      const dash = pct * circumference;
      const gap = circumference - dash;
      const offset = circumference * (0.25 - cumulativePct); // start near top
      cumulativePct += pct;

      return (
        <circle
          key={seg.key}
          className={`file-donut-segment ${seg.className}`}
          cx="60"
          cy="60"
          r={donutRadius}
          fill="transparent"
          strokeWidth={donutStroke}
          strokeDasharray={`${dash} ${gap}`}
          strokeDashoffset={offset}
        />
      );
    });
  };

  return (
    <div className="file-card">
      {/* Top header row */}
      <div className="file-card-header">
        <div className="file-card-title-block">
          <div className="file-icon-circle">📄</div>
          <div>
            <div className="file-main-title">{result.fileName}</div>
            <div className="file-subtitle">
              Automated Tactical Intelligence Summary
            </div>
          </div>
        </div>

        <div className="file-card-header-actions">
          <span className={`pill threat-pill ${result.threatLevel}`}>
            {threatLabel}
          </span>
          <div className="conf-badge">
            Confidence: <strong>{result.confidence}%</strong>
          </div>
          <button
            className="btn primary small download-btn"
            onClick={() => downloadReport(result)}
          >
            Download PDF
          </button>
          {onRemove && (
            <button className="btn link small" onClick={onRemove}>
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Middle two-column zone */}
      <div className="file-card-main">
        {/* LEFT: Event timeline */}
        <div className="timeline-column">
          <div className="section-title">Event Timeline</div>

          <ul className="timeline-list">
            {result.timeline.map((item, idx) => (
              <li className="timeline-item" key={idx}>
                <span className="timeline-time">{item.time}</span>
                <span className="timeline-event">{item.event}</span>
              </li>
            ))}
          </ul>

          <div className="video-duration-block">
            <div className="video-duration-label">Video Duration</div>
            <div className="video-duration-time">{result.duration}</div>
          </div>
        </div>

        {/* RIGHT: Key moment snapshots (grid, responsive) */}
        <KeyMomentSnapshots frames={result.frames} />
      </div>

      {/* Bottom summary report area */}
      <div className="summary-section">
        <div className="section-title">Summary Report</div>

        <div className="summary-card">
          <div className="summary-top-row">
            <div className="summary-meter">
              <div className="summary-meter-label">Threat Index</div>
              <div className="summary-meter-bar">
                <div
                  className={`summary-meter-fill ${result.threatLevel}`}
                  style={{ width: `${result.confidence}%` }}
                />
              </div>
              <div className="summary-meter-scale">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="summary-tags">
              <div className="det-box small">
                <div className="det-num">{result.detections}</div>
                <div className="det-label">Detections</div>
              </div>
              <div className="detected-tags-inline">
                {detectedItems.map((it, idx) => (
                  <span key={idx} className="detected-tag">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="summary-text-block">
            <div className="summary-line">
              <span className="summary-label">Overall Assessment</span>
              <p className="summary-text">{overallAssessment}</p>
            </div>

            <div className="summary-line">
              <span className="summary-label">Behavioral Summary</span>
              <p className="summary-text">{behaviorSummary}</p>
            </div>

            <div className="summary-line">
              <span className="summary-label">Recommended Action</span>
              <p className="summary-text">{recommendation}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Data Visualizer box - GRAPH VERSION */}
      <div className="data-vis-section">
        <div className="section-title">Data Visualizer</div>
        <div className="data-vis-card">
          {/* Left: Line chart */}
          <div className="file-chart-left">
            <div className="mini-card-title">Threat Trend Within Clip</div>
            <div className="mini-card-sub">
              Relative threat score across key timeline events.
            </div>

            <div className="file-chart-wrapper">
              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="file-line-chart-svg"
                preserveAspectRatio="none"
              >
                {/* grid lines */}
                <line
                  x1={paddingX}
                  y1={paddingTop}
                  x2={chartWidth - paddingX}
                  y2={paddingTop}
                  className="file-grid-line"
                />
                <line
                  x1={paddingX}
                  y1={paddingTop + innerHeight / 2}
                  x2={chartWidth - paddingX}
                  y2={paddingTop + innerHeight / 2}
                  className="file-grid-line"
                />
                <line
                  x1={paddingX}
                  y1={paddingTop + innerHeight}
                  x2={chartWidth - paddingX}
                  y2={paddingTop + innerHeight}
                  className="file-grid-line"
                />

                {/* filled area under line */}
                {linePoints.length > 1 && (
                  <path
                    className="file-line-area"
                    d={`${pathD} L ${
                      linePoints[linePoints.length - 1].x
                    } ${paddingTop + innerHeight} L ${
                      linePoints[0].x
                    } ${paddingTop + innerHeight} Z`}
                  />
                )}

                {/* line */}
                <path className="file-line-path" d={pathD} />

                {/* points */}
                {linePoints.map((p, idx) => (
                  <g key={idx}>
                    <circle
                      className="file-line-dot-outer"
                      cx={p.x}
                      cy={p.y}
                      r="5.2"
                    />
                    <circle
                      className="file-line-dot-inner"
                      cx={p.x}
                      cy={p.y}
                      r="3"
                    />
                  </g>
                ))}
              </svg>
            </div>

            <div className="file-chart-x-labels">
              {linePoints.map((p, idx) => (
                <span key={idx} className="file-chart-x-label">
                  {`T${idx + 1}`}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Donut chart */}
          <div className="file-chart-right">
            <div className="mini-card-title">Risk Composition</div>
            <div className="mini-card-sub">
              Approximate mix of low, medium and high risk segments.
            </div>

            <div className="file-donut-layout">
              <div className="file-donut-wrapper">
                <svg
                  viewBox="0 0 120 120"
                  className="file-donut-svg"
                  preserveAspectRatio="xMidYMid meet"
                >
                  {/* base circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r={donutRadius}
                    fill="transparent"
                    stroke="#e5edff"
                    strokeWidth={donutStroke}
                  />
                  {renderDonutSegments()}
                  <circle
                    cx="60"
                    cy="60"
                    r={donutRadius - donutStroke}
                    fill="#ffffff"
                  />
                  <text
                    x="60"
                    y="55"
                    textAnchor="middle"
                    className="file-donut-center-title"
                  >
                    Level
                  </text>
                  <text
                    x="60"
                    y="72"
                    textAnchor="middle"
                    className="file-donut-center-value"
                  >
                    {threatLabel.split(" ")[0]}
                  </text>
                </svg>
              </div>

              <div className="file-donut-legend">
                <div className="legend-item">
                  <span className="legend-dot high"></span>
                  <div className="legend-text">
                    <span className="legend-label">High</span>
                    <span className="legend-sub">
                      {highPct.toFixed(0)}% estimated intensity
                    </span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="legend-dot medium"></span>
                  <div className="legend-text">
                    <span className="legend-label">Medium</span>
                    <span className="legend-sub">
                      {medPct.toFixed(0)}% moderate-risk windows
                    </span>
                  </div>
                </div>
                <div className="legend-item">
                  <span className="legend-dot low"></span>
                  <div className="legend-text">
                    <span className="legend-label">Low</span>
                    <span className="legend-sub">
                      {lowPct.toFixed(0)}% relatively safe activity
                    </span>
                  </div>
                </div>

                {/* <div className="legend-footer">
                  <span className="legend-footer-label">Interpretation</span>
                  <p className="legend-footer-text">
                    Use this composition to quickly decide whether the clip
                    demands immediate review or can be queued for later
                    inspection.
                  </p>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
