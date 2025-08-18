import React, { useState } from "react";

export default function ChatAssistant() {
  const [messages, setMessages] = useState([
    {role: "system", text: "Hi, I am your Ai assistant, how can i help you today?"},
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const sendPrompt = async () => {
    const prompt = input.trim();
    if (!prompt) return;

    setMessages((m) => [...m, { role: "user", text: prompt }]);
    setInput("");

    try {
      setThinking(true);
      const res = await fetch("http://localhost:8000/helpUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const text = await res.text();
        setMessages((m) => [
          ...m,
          { role: "system", text: `Server error: ${res.status} ${text}` },
        ]);
        return;
      }

      const payload = await res.json(); // { type: "answer" | "error", data/message: string }
      if (payload.type === "answer") {
        setMessages((m) => [...m, { role: "assistant", text: payload.data }]);
      } else {
        setMessages((m) => [
          ...m,
          { role: "system", text: `Error: ${payload.message}` },
        ]);
      }
    } catch (err) {
      setMessages((m) => [
        ...m,
        { role: "system", text: `Network error: ${err?.message || err}` },
      ]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div
      style={{ maxWidth: 640, margin: "2rem auto", padding: "20px" }}
    >
      <h2 style={{color: "var(--app-font-color)"}}>Assistant Chat (HTTP)</h2>

      <div
        style={{
          borderRadius: 8,
          padding: 12,
          height: 360,
          overflowY: "auto",
        }}
        className="element"
      >
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <b style={{ textTransform: "capitalize" }}>{m.role}</b>: {m.text}
          </div>
        ))}
        {
          thinking && <div key={"thinking"} style={{ marginBottom: 10 }}>
            Thinking...
          </div>
        }
      </div>

      <div style={{ display: "flex", gap: 8, marginTop: 12 }} >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendPrompt()}
          placeholder="Type a prompt…"
          className="element"
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
          }}
        />
        <button
          onClick={sendPrompt}
          className="element"
          style={{ padding: "10px 16px", borderRadius: 6 }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
