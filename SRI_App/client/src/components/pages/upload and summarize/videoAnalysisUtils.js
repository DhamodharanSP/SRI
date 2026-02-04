/* Helper: format bytes nicely */
export function formatBytes(bytes) {
  if (!bytes) return "0 B";
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return Math.round((bytes / Math.pow(1024, i)) * 10) / 10 + " " + sizes[i];
}

/* Convert seconds to HH:MM:SS */
export function secondsToHMS(sec) {
  const s = Number(sec);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = Math.floor(s % 60);
  return [h, m, ss].map((v) => String(v).padStart(2, "0")).join(":");
}

function escapeXml(unsafe) {
  return unsafe.replace(/[<>&'"]/g, (c) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;",
  }[c]));
}

/* small SVG thumbnail generator for mock frames */
export const generateSVGDataUrl = (name, i) => {
  const bg = ["#E8F0FE", "#FFF4E6", "#FCE8F3", "#E8FFF2"][i % 4];
  const text = (name || "file").slice(0, 14);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='480' height='270'>
    <rect width='100%' height='100%' fill='${bg}' rx='12' />
    <g font-family='Segoe UI, Roboto, Arial' font-size='14' fill='#18324a'>
      <text x='18' y='34' font-weight='700'>${escapeXml(text)}</text>
      <text x='18' y='58' font-size='11' fill='#475569'>Frame ${i + 1}</text>
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

/* rough duration estimate from file size */
export const approxDuration = (size) => {
  const secs = Math.min(600, Math.max(8, Math.round(size / 200000)));
  return secondsToHMS(secs);
};

/* Simulated analysis generator (replace with real API) */
export const generateAnalysisFor = (fileEntries) => {
  return fileEntries.map(({ id, file }) => {
    const seed = file.name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
    const detections =
      Math.min(8, Math.abs(seed) % 6 + (file.size % 2 === 0 ? 1 : 0));

    const timeline = Array.from({ length: Math.max(1, detections) }).map(
      (_, i) => ({
        time: secondsToHMS(5 + i * 15),
        event:
          i === 0
            ? "Subject enters frame"
            : i === 1
            ? "Loitering detected near area"
            : "Object handling flagged",
      })
    );

    const frames = Array.from({ length: Math.max(1, detections) }).map(
      (_, i) => ({
        id: `${id}-frame-${i}`,
        label: `Frame ${i + 1}`,
        thumb: generateSVGDataUrl(file.name, i),
        timestamp: timeline[i]?.time ?? "00:00:00",
        description: timeline[i]?.event ?? "Key moment",
      })
    );

    return {
      id,
      fileName: file.name,
      size: formatBytes(file.size),
      duration: approxDuration(file.size),
      description: `Auto summary for ${file.name}.`,
      detections,
      timeline,
      frames,
      threatLevel:
        detections >= 5 ? "high" : detections >= 2 ? "medium" : "low",
      confidence: Math.min(99, 40 + detections * 9),
    };
  });
};
