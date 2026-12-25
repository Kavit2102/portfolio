"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Client as GradioClient } from "@gradio/client";
import ReactMarkdown from "react-markdown";

const chatbotUrl = "https://twin-m2be.onrender.com";
const examples = [
  "Tell me about your background and experience.",
  "What kinds of projects are you working on now?",
  "What are your strongest technical skills?",
  "How can I get in touch with you?",
];

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function DigitalTwin() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");
  const clientRef = useRef<GradioClient | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  function toggleChat() {
    setIsOpen((open) => !open);
    setHasOpened(true);
  }

  async function sendMessage(value: string) {
    const trimmedMessage = value.trim();
    if (!trimmedMessage || isSending) return;

    setMessages((current) => [...current, { role: "user", content: trimmedMessage }]);
    setMessage("");
    setError("");
    setIsSending(true);

    try {
      const { Client } = await import("@gradio/client");
      const client = clientRef.current ?? await Client.connect(chatbotUrl);
      clientRef.current = client;

      const result = await client.predict<unknown[]>("/chat", { message: trimmedMessage });
      const response = result.data[0];
      if (typeof response !== "string") {
        throw new Error("The chatbot returned an unexpected response.");
      }

      setMessages((current) => [...current, { role: "assistant", content: response }]);
    } catch (sendError) {
      setError(sendError instanceof Error ? sendError.message : "The chatbot could not be reached. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(message);
  }

  return (
    <div className="twin-widget">
      <div
        className="twin-panel"
        id="digital-twin"
        hidden={!isOpen}
        role="dialog"
        aria-modal="false"
        aria-label="Kavit Desai AI chatbot"
      >
        <div className="twin-head">
          <span className="dots"><i /><i /><i /></span>
          <span>ai-twin@kavit-desai</span>
          <a href={chatbotUrl} target="_blank" rel="noreferrer">open ↗</a>
          <button type="button" className="twin-close" onClick={toggleChat} aria-label="Close AI chatbot">×</button>
        </div>

        {hasOpened && (
          <div className="twin-chat">
            <div className="twin-messages" role="log" aria-live="polite" aria-busy={isSending}>
              {messages.length === 0 && (
                <div className="twin-welcome">
                  <p className="twin-prompt">$ ./meet_kavit --chat</p>
                  <h2>Heyy!! Meet my Digital Twin</h2>
                  <p>Ask me about my career, skills, projects, and professional experience.</p>
                  <div className="twin-examples">
                    {examples.map((example) => (
                      <button key={example} type="button" onClick={() => void sendMessage(example)} disabled={isSending}>
                        {example}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((chatMessage, index) => (
                <div className={`twin-message twin-message-${chatMessage.role}`} key={`${chatMessage.role}-${index}`}>
                  <span>{chatMessage.role === "user" ? "you" : "kavit.ai"}</span>
                  <ReactMarkdown>{chatMessage.content}</ReactMarkdown>
                </div>
              ))}
              {isSending && <p className="twin-thinking"><i /> thinking...</p>}
              {error && <p className="twin-error" role="alert">{error}</p>}
              <div ref={messagesEndRef} />
            </div>
            <form className="twin-composer" onSubmit={handleSubmit}>
              <input
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Ask me anything about my work..."
                aria-label="Message to the AI chatbot"
                disabled={isSending}
              />
              <button type="submit" disabled={isSending || !message.trim()} aria-label="Send message">
                <span aria-hidden="true">↗</span>
              </button>
            </form>
          </div>
        )}
      </div>
      <button
        type="button"
        className="twin-toggle"
        onClick={toggleChat}
        aria-expanded={isOpen}
        aria-controls="digital-twin"
      >
        <span aria-hidden="true">✦</span> {isOpen ? "Close AI" : "Ask my Twin"}
      </button>
    </div>
  );
}
