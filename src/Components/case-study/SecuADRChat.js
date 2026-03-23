"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function SecuADRChat() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Ask me anything about SecuADR." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generateReply = (value) => {
    const text = value.toLowerCase();

    if (text.includes("rlfs")) {
      return "RLFS (Representation-Level Failure Sensitivity) analyzes mismatch patterns to distinguish genuine user errors from potential attacks.";
    }

    if (text.includes("s-adr") || text.includes("sadr")) {
      return "S-ADR (Secure Adaptive Degradation Rejection) dynamically adjusts fallback authentication instead of locking users out.";
    }

    if (text.includes("why") || text.includes("purpose")) {
      return "SecuADR replaces rigid authentication with adaptive, context-aware security that balances usability and protection.";
    }

    if (text.includes("how") || text.includes("architecture")) {
      return "Flow: User gesture input -> validation -> RLFS risk analysis -> S-ADR fallback decision -> final authentication outcome.";
    }

    return "SecuADR combines gesture input, RLFS risk signals, and S-ADR fallback logic to produce secure adaptive authentication decisions.";
  };

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { role: "user", text: trimmed };
    const botReply = { role: "bot", text: generateReply(trimmed) };

    setMessages((prev) => [...prev, userMsg, botReply]);
    setInput("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSend();
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className='mt-24'
    >
      <div className='space-y-2'>
        <p className='text-sm text-gray-500'>Interactive Demo</p>
        <h2 className='text-2xl font-semibold text-white'>Ask About SecuADR</h2>
        <p className='text-lg text-gray-400'>
          Quick answers on RLFS, S-ADR, and architecture decisions.
        </p>
      </div>

      <div className='mt-8 rounded-2xl border border-gray-800 bg-zinc-900 p-6 shadow-[0_0_25px_rgba(34,211,238,0.15)]'>
        <div className='mb-4 max-h-72 space-y-4 overflow-y-auto pr-2'>
          {messages.map((message, index) => (
            <div
              key={`${message.role}-${index}`}
              className={`flex ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs rounded-xl px-4 py-2 text-sm ${
                  message.role === "user"
                    ? "bg-zinc-800 text-cyan-400"
                    : "bg-black text-gray-300"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className='flex gap-2'>
          <input
            className='flex-1 rounded-xl border border-gray-800 bg-black px-4 py-2 text-gray-300 outline-none transition focus:border-gray-600 focus:shadow-[0_0_25px_rgba(168,85,247,0.15)]'
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Ask about RLFS, S-ADR, architecture...'
          />
          <button
            type='button'
            onClick={handleSend}
            className='rounded-xl border border-gray-800 bg-zinc-900 px-4 py-2 font-medium text-white transition duration-300 hover:scale-[1.02] hover:border-gray-600 hover:brightness-110 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]'
          >
            Send
          </button>
        </div>
      </div>
    </motion.section>
  );
}
