import { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { role: "user", content: input }
    ];

    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: newMessages
        })
      });

      const data = await res.json();

      const reply =
        data?.content?.[0]?.text || "No response";

      setMessages([
        ...newMessages,
        { role: "assistant", content: reply }
      ]);
    } catch (err) {
      console.error(err);
      alert("Error conectando con Claude");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40, maxWidth: 600, margin: "auto" }}>
      <h1>SpeakUp AI</h1>

      <div style={{ minHeight: 300 }}>
        {messages.map((m, i) => (
          <p key={i}>
            <b>{m.role}:</b> {m.content}
          </p>
        ))}
      </div>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Escribe aquí..."
        style={{ width: "100%", padding: 10 }}
      />

      <button onClick={sendMessage} disabled={loading}>
        {loading ? "..." : "Enviar"}
      </button>
    </div>
  );
}