"use client";

import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [status, setStatus] = useState("");

  return (
    <main style={{
      maxWidth: 700,
      margin: "auto",
      padding: 24
    }}>
      <h2>Kwaku AI Agent</h2>

      <p style={{ color: "#999" }}>
        Your personal AI browser assistant
      </p>

      <h1 style={{ marginTop: 80 }}>
        What can I do for you today?
      </h1>

      <textarea
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Give Kwaku a task..."
        style={{
          width: "100%",
          minHeight: 140,
          padding: 16,
          boxSizing: "border-box",
          background: "#202126",
          color: "white",
          border: "1px solid #444",
          borderRadius: 16,
          fontSize: 16
        }}
      />

      <button
        disabled={!task.trim()}
        onClick={() => setStatus(
          "Task entered. AI engine not connected yet."
        )}
        style={{
          width: "100%",
          padding: 16,
          marginTop: 12,
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 12,
          fontSize: 16
        }}
      >
        Start Agent
      </button>

      <p>{status}</p>

      <h3>Capabilities planned</h3>

      <p>🌐 Browse websites</p>
      <p>🚗 Compare insurance</p>
      <p>📝 Complete online forms</p>
      <p>📄 Analyse documents</p>
      <p>🖥️ Control cloud browser</p>
    </main>
  );
}
