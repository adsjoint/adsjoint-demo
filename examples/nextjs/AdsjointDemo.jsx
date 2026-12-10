"use client";

import { useEffect, useState } from "react";
import { initAdsjoint, initAdLogic, InlineAdBanner } from "@adsjoint/sdk";

// Render from a Next.js page with your assigned publisher name and ID.
export default function AdsjointDemo({ publisherName, publisherId }) {
  const [ready, setReady] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    initAdsjoint({ publisherName, publisherId, mode: "test" });
    initAdLogic(true);
    setReady(true);
  }, [publisherName, publisherId]);

  function addReply() {
    const text = input.trim();
    if (!text || !ready) return;
    setMessages((previous) => [...previous, { sender: "ai", text }]);
    setInput("");
  }

  return (
    <main>
      <h1>Adsjoint demo</h1>
      <p>Enter ADSJOINT_DEMO_TRAVEL or ADSJOINT_DEMO_GAME to simulate an AI reply.</p>
      <input aria-label="AI reply" value={input} onChange={(event) => setInput(event.target.value)} />
      <button disabled={!ready} onClick={addReply}>Add AI reply</button>
      {messages.map((message, index) => (
        <section key={index}>
          <p>{message.text}</p>
          <InlineAdBanner message={message} />
        </section>
      ))}
    </main>
  );
}
