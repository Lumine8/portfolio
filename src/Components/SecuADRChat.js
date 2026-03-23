"use client";
import { useState } from "react";

export default function SecuADRChat() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Ask me anything about SecuADR." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input) return;

    const userMsg = { role: "user", text: input };

    // Simple mock logic (you can upgrade later with OpenAI)
    let botReply = "This is part of a secure adaptive authentication system.";

    if (input.toLowerCase().includes("rlfs")) {
      botReply =
        "RLFS detects abnormal failure patterns to distinguish real users from attackers.";
    }

    if (input.toLowerCase().includes("s-adr")) {
      botReply =
        "S-ADR dynamically adjusts fallback authentication instead of rejecting users outright.";
    }

    setMessages([...messages, userMsg, { role: "bot", text: botReply }]);
    setInput("");
  };

  return (
    <div className='mt-20'>
      <h2 className='text-2xl font-semibold mb-4'>Ask about SecuADR</h2>

      <div className='bg-zinc-900/70 p-6 rounded-2xl border border-white/5'>
        <div className='space-y-3 mb-4 max-h-60 overflow-y-auto'>
          {messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "user" ? "text-right text-cyan-400" : "text-gray-400"
              }
            >
              {m.text}
            </div>
          ))}
        </div>

        <div className='flex gap-2'>
          <input
            className='flex-1 bg-black border border-gray-700 px-3 py-2 rounded'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Ask about RLFS, S-ADR...'
          />

          <button
            onClick={handleSend}
            className='bg-white text-black px-4 py-2 rounded'
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
