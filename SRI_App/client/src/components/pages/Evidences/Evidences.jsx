import React, { useState, useEffect } from "react";
// import "../upload and summarize/uploadSummarize.css";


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
    // Fetch frames for this video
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
        setLiveFrames(data.slice(0, 6)); // Show only first 6 frames
      }
    } catch (error) {
      console.error('Error fetching frames:', error);
    } finally {
      setIsLoadingFrames(false);
    }
  };

  const handleDownloadPDF = () => {
    const pdfContent = `
NSG AI Video Analysis Report
Generated: ${new Date().toLocaleString()}

FILE: ${result.fileName}
Duration: ${result.duration}
Threat Level: ${result.threatLevel.toUpperCase()}
Confidence: ${result.confidence}%
Status: ${result.status}

TIMELINE:
${result.timeline && result.timeline.length > 0 
  ? result.timeline.map((item) => `${item.time} - ${item.event}`).join("\n")
  : "No timeline data available"}

SUMMARY:
${result.summary || "No summary available"}

STATISTICS:
- Weapons Detected: ${result.overallStats?.totalWeapons || 0}
- Anomalies Found: ${result.overallStats?.totalAnomalies || 0}
- Faces Detected: ${result.overallStats?.totalFaces || 0}
- Highest Severity: ${result.overallStats?.highestSeverity || 0}
`;

    const blob = new Blob([pdfContent], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `analysis-${result.fileName.replace(/\s+/g, '-')}-${Date.now()}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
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
                <span className="metadata-value">{result.confidence || 0}%</span>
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
                        src={frame.imageUrl || `https://picsum.photos/seed/${frame._id || i}/300/170`}
                        className="snapshot-frame-image"
                        alt={`Frame ${i + 1}`}
                        onError={(e) => {
                          e.target.src = `https://picsum.photos/seed/${frame._id || i}/300/170`;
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

export default function UploadSummarize() {
  const [folders, setFolders] = useState([]);
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [analysisResults, setAnalysisResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all folders on component mount
  useEffect(() => {
    fetchFolders();
  }, []);

  // Fetch analysis when folder is selected
  useEffect(() => {
    if (selectedFolder) {
      fetchAnalysis(selectedFolder);
    }
  }, [selectedFolder]);

  const fetchFolders = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('http://localhost:5000/api/folders');
      const data = await response.json();
      if (data && !data.error) {
        setFolders(data);
        // Select the first folder by default
        if (data.length > 0 && !selectedFolder) {
          setSelectedFolder(data[0]._id);
        }
      }
    } catch (err) {
      console.error('Error fetching folders:', err);
      setError('Failed to load folders from database');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchAnalysis = async (folderId) => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://localhost:5000/api/jobs/${folderId}/analysis`);
      const data = await response.json();
      if (data && !data.error) {
        setAnalysisResults(data);
      } else {
        setError(data?.error || 'Failed to load analysis results');
      }
    } catch (err) {
      console.error('Error fetching analysis:', err);
      setError('Failed to load analysis from database');
    } finally {
      setIsLoading(false);
    }
  };

  const getFolderStats = (folder) => {
    if (!folder.videos) return { total: 0, completed: 0, threats: { high: 0, medium: 0, low: 0 } };
    
    const threats = { high: 0, medium: 0, low: 0 };
    folder.videos.forEach(video => {
      if (video.threatLevel) {
        threats[video.threatLevel] = (threats[video.threatLevel] || 0) + 1;
      }
    });
    
    return {
      total: folder.videos.length,
      completed: folder.videos.filter(v => v.status === 'completed').length,
      threats
    };
  };

  if (isLoading && folders.length === 0) {
    return (
      <div className="uploadSummarize-root">
        <div className="analyze-area">
          <div className="analyze-header">
            <h3 className="analyze-title">Loading Analysis Data...</h3>
          </div>
          <div className="analyze-content">
            <div className="chat-side">
              <ChatPanel />
            </div>
            <div className="results-side" style={{ padding: "2rem", textAlign: "center" }}>
              <p>Fetching data from database...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="uploadSummarize-root">
        <div className="analyze-area">
          <div className="analyze-header">
            <h3 className="analyze-title">Error Loading Data</h3>
          </div>
          <div className="analyze-content">
            <div className="chat-side">
              <ChatPanel />
            </div>
            <div className="results-side" style={{ padding: "2rem", textAlign: "center", color: "#b91c1c" }}>
              <p>{error}</p>
              <button className="btn primary" onClick={fetchFolders}>
                Retry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="uploadSummarize-root">
      <div className="analyze-area">
        <div className="analyze-header">
          <h3 className="analyze-title">Video Analysis Dashboard</h3>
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
        </div>

        <div className="analyze-content">
          <div className="chat-side">
            <ChatPanel />
          </div>

          <div className="results-side">
            {selectedFolder ? (
              <>
                {folders.find(f => f._id === selectedFolder) && (
                  <div className="folder-info">
                    <h4>{folders.find(f => f._id === selectedFolder)?.name}</h4>
                    <p>{folders.find(f => f._id === selectedFolder)?.description}</p>
                    <div className="folder-stats">
                      {(() => {
                        const stats = getFolderStats(folders.find(f => f._id === selectedFolder));
                        return (
                          <>
                            <span className="stat-item">📁 {stats.total} videos</span>
                            <span className="stat-item">✅ {stats.completed} completed</span>
                            {stats.threats.high > 0 && <span className="stat-item danger">⚠️ {stats.threats.high} high threats</span>}
                            {stats.threats.medium > 0 && <span className="stat-item warning">⚠️ {stats.threats.medium} medium threats</span>}
                          </>
                        );
                      })()}
                    </div>
                  </div>
                )}

                {isLoading ? (
                  <div style={{ padding: "2rem", textAlign: "center" }}>
                    <p>Loading analysis results...</p>
                  </div>
                ) : analysisResults.length > 0 ? (
                  analysisResults.map((result, index) => (
                    <VideoAnalysisCard key={index} result={result} />
                  ))
                ) : (
                  <div style={{ padding: "2rem", textAlign: "center" }}>
                    <p>No analysis results found for this folder.</p>
                    <button className="btn primary" onClick={() => fetchAnalysis(selectedFolder)}>
                      Try Again
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div style={{ padding: "2rem", textAlign: "center" }}>
                <p>Please select a folder to view analysis results.</p>
                {folders.length === 0 && (
                  <p>No folders found in the database.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}