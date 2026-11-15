import { useEffect, useRef, useState } from "react";
import { marked } from "marked";
import { site } from "../content/site";
import { asset } from "../lib/asset";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
};

const STORAGE_KEY = "aiChatHistory";
const STORAGE_TIME_KEY = "aiChatHistoryTimestamp";
const FIRST_VISIT_KEY = "aiChatFirstVisitTimestamp";
const SESSION_MS = 45 * 60 * 1000;

function formatTime(timestamp: number) {
  return new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function loadHistory(): ChatMessage[] {
  const saved = localStorage.getItem(STORAGE_KEY);
  const savedAt = localStorage.getItem(STORAGE_TIME_KEY);
  if (saved && savedAt && Date.now() - Number(savedAt) < SESSION_MS) {
    try {
      return JSON.parse(saved) as ChatMessage[];
    } catch {
      return [];
    }
  }
  const firstVisit = Date.now();
  localStorage.setItem(FIRST_VISIT_KEY, String(firstVisit));
  return [{ role: "assistant", content: site.chat.welcome, timestamp: firstVisit }];
}

export function AskChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [prompts, setPrompts] = useState(() => site.chat.prompts.filter((prompt) => !localStorage.getItem(prompt.key)));
  const listRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    localStorage.setItem(STORAGE_TIME_KEY, String(Date.now()));
  }, [messages]);

  useEffect(() => {
    document.body.classList.toggle("chat-open", open);
    if (open && window.innerWidth <= 768) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.classList.remove("chat-open");
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, busy, open]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!open) return;
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if ((target as Element).closest?.("#ai-button")) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  async function send(text: string) {
    const message = text.trim();
    if (!message || busy) return;
    const next: ChatMessage = { role: "user", content: message, timestamp: Date.now() };
    const history = [...messages, next];
    setMessages(history);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch(site.chat.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!response.ok) throw new Error(String(response.status));
      const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
      const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't get a response. Please try again.";
      setMessages((current) => [...current, { role: "assistant", content: reply, timestamp: Date.now() }]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: "An error occurred. Please try again later.", timestamp: Date.now() },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button id="ai-button" type="button" style={{ display: open ? "none" : "flex" }} onClick={() => setOpen(true)}>
        <span className="ai-button-text">{site.chat.buttonText}</span>
        <img src={asset("images/ai/AI_icon.svg")} alt="AI" className="ai-button-icon" />
      </button>
      <div id="ai-chat-overlay" />
      <div id="chatContainer" ref={panelRef}>
        <div id="chatHeader">
          <span className="chat-header-title">{site.chat.title}</span>
          <button id="closeChat" type="button" onClick={() => setOpen(false)} aria-label="Close chat">
            <img src={asset("images/ai/Close_X.png")} alt="Close" style={{ width: "0.9em", height: "0.9em" }} />
          </button>
        </div>
        <div id="chatBody">
          <div id="messages" ref={listRef}>
            {messages.map((message) => (
              <div key={`${message.timestamp}-${message.role}-${message.content.slice(0, 12)}`} className={`message ${message.role === "user" ? "user-message" : "ai-message"}`}>
                {message.role === "assistant" ? (
                  <div dangerouslySetInnerHTML={{ __html: marked.parse(message.content, { async: false }) }} />
                ) : (
                  <div>{message.content}</div>
                )}
                <div className="message-time">{formatTime(message.timestamp)}</div>
              </div>
            ))}
            {busy && (
              <div className="typing-indicator" id="typingIndicator">
                <div className="typing-dot" />
                <div className="typing-dot" />
                <div className="typing-dot" />
              </div>
            )}
          </div>
          <div id="ai-prompt-buttons">
            {prompts.map((prompt) => (
              <div className="ai-prompt-btn" key={prompt.key}>
                <span
                  className="ai-prompt-btn-text"
                  onClick={() => {
                    localStorage.setItem(prompt.key, "1");
                    setPrompts((current) => current.filter((item) => item.key !== prompt.key));
                    void send(prompt.text);
                  }}
                >
                  {prompt.text}
                </span>
                <button
                  className="ai-prompt-btn-close"
                  type="button"
                  title="Hide"
                  onClick={() => {
                    localStorage.setItem(prompt.key, "1");
                    setPrompts((current) => current.filter((item) => item.key !== prompt.key));
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="input-area">
            <input
              type="text"
              id="userInput"
              placeholder="Type a message..."
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") void send(draft);
              }}
            />
            <button id="sendBtn" type="button" onClick={() => void send(draft)} aria-label="Send">
              <img src={asset("images/ai/Paper_Plane.svg")} alt="Send" style={{ width: "1.5em", height: "1.5em" }} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
