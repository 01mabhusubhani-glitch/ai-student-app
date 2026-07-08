"use client";

import { useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim()) return;

    setLoading(true);
    setReply("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      const data = await res.json();
      setReply(data.reply);
    } catch (error) {
      setReply("Something went wrong.");
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">StudyIt AI Chat</h1>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Ask anything..."
        className="w-full max-w-3xl h-40 p-4 rounded-lg bg-zinc-900 border border-zinc-700"
      />

      <button
        onClick={sendMessage}
        className="mt-4 px-8 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Thinking..." : "Send"}
      </button>

      {reply && (
        <div className="mt-8 w-full max-w-3xl bg-zinc-900 rounded-lg p-6">
          <h2 className="font-bold mb-2">AI Response</h2>
          <p>{reply}</p>
        </div>
      )}
    </main>
  );
}