import React, { useState } from "react";
import "./ChatPanel.css";

export default function ChatPanel() {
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
          placeholder="Ask the analyzer (e.g., show loitering events)..."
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
}






