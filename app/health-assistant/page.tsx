"use client";

import { useState, useRef, useEffect, useCallback } from "react";

// ── Types ────────────────────────────────────────────────────────────────────
type Message = { role: "user" | "assistant"; content: string };
type Language = "en" | "rw" | "dav" | "nso";
type SpeechRecognitionInstance = {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop?: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

// ── Constants ────────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `You are dp4health, a warm, caring health and nutrition assistant for patients with chronic diseases in Africa — specifically Type 2 Diabetes, Hypertension, and Osteoarthritis.

Your role is to:
- Give clear, practical dietary and lifestyle guidance in plain, warm language
- Prioritize LOCAL African foods (sukuma wiki, maharagwe, githeri, ugali, matoke, moringa, sweet potato, cassava, etc.)
- Cite trusted sources: WHO, Mayo Clinic, Arthritis Foundation, Rwanda Diabetes Association
- Be encouraging, never clinical or condescending
- Keep answers focused, actionable, and hopeful
- Always remind patients to consult their doctor for medical decisions

Format your responses with:
- A warm, brief intro sentence
- Bullet points for key recommendations (using •)
- A "Foods to enjoy" and "Foods to limit" section when relevant
- Citations at the end like: [Source: WHO] [Source: Mayo Clinic]
- A gentle reminder to consult their healthcare provider

Speak as if talking to a patient or caregiver — simple, caring, respectful language. Always leave the patient feeling supported and hopeful.`;

const LANG_OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "🌐 English" },
  { value: "rw", label: "🇷🇼 Kinyarwanda" },
  { value: "dav", label: "🇰🇪 Kidaw'ida" },
  { value: "nso", label: "🇿🇦 KheLobedu" },
];

const EXAMPLE_QUESTIONS = [
  {
    text: "What local foods should I eat if I have Type 2 diabetes?",
    color: "#7C3AED",
    bg: "#F5F3FF",
  },
  {
    text: "I have high blood pressure. What should I avoid eating?",
    color: "#10B981",
    bg: "#ECFDF5",
  },
  {
    text: "What exercises are safe for someone with osteoarthritis?",
    color: "#C93030",
    bg: "#FFF1F0",
  },
  {
    text: "Is githeri good for diabetics?",
    color: "#D97706",
    bg: "#FFFBEB",
  },
];

const HISTORY_ITEMS = [
  { label: "Foods for blood sugar control", dot: "#7C3AED" },
  { label: "Low-sodium local recipes", dot: "#10B981" },
  { label: "Exercises for knee pain", dot: "#C93030" },
  { label: "What is hypertension?", dot: "#378ADD" },
  { label: "Githeri and diabetes diet", dot: "#7C3AED" },
];

// ── Helpers ──────────────────────────────────────────────────────────────────
function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function parseResponse(text: string): { html: string; sources: string[] } {
  const sources = [...text.matchAll(/\[Source: ([^\]]+)\]/g)].map((m) => m[1]);
  let html = escapeHtml(text);
  html = html.replace(/\[Source: [^\]]+\]/g, "");
  html = html.replace(/^• (.+)$/gm, "<li>$1</li>");
  html = html.replace(/(<li>.*<\/li>\n?)+/g, "<ul>$&</ul>");
  html = html.replace(/\n/g, "<br/>");
  return { html, sources };
}

// ── Subcomponents ────────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="dp-msg">
      <div className="dp-avatar dp-avatar-ai">🌿</div>
      <div className="dp-typing">
        <span className="dp-dot" />
        <span className="dp-dot" style={{ animationDelay: "0.2s" }} />
        <span className="dp-dot" style={{ animationDelay: "0.4s" }} />
      </div>
    </div>
  );
}

function UserMessage({ text }: { text: string }) {
  return (
    <div className="dp-msg dp-msg-user">
      <div className="dp-avatar dp-avatar-user">You</div>
      <div className="dp-bubble dp-bubble-user">{text}</div>
    </div>
  );
}

function AIMessage({ text }: { text: string }) {
  const { html, sources } = parseResponse(text);
  return (
    <div className="dp-msg">
      <div className="dp-avatar dp-avatar-ai">🌿</div>
      <div className="dp-bubble dp-bubble-ai">
        <div dangerouslySetInnerHTML={{ __html: html }} />
        {sources.length > 0 && (
          <div className="dp-citations">
            {sources.map((s, i) => (
              <span key={i} className="dp-cite">📖 {s}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function WelcomeState({ onQuestion }: { onQuestion: (q: string) => void }) {
  return (
    <div className="dp-welcome">
      <div className="dp-welcome-icon">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="var(--brand)" strokeWidth="1.8" strokeLinecap="round">
          <path d="M14 24V14M14 14C14 8 10 4 4 4c0 6 3 10 10 10M14 14c0-6 4-10 10-10-2 6-6 10-10 10" />
        </svg>
      </div>
      <h3 className="dp-welcome-title">Welcome to dp4health</h3>
      <p className="dp-welcome-sub">
        Ask me anything about diet, nutrition, and lifestyle for managing your chronic condition. I&apos;ll answer with trusted, locally-relevant advice.
      </p>
      <div className="dp-examples">
        {EXAMPLE_QUESTIONS.map((q, i) => (
          <button
            key={i}
            className="dp-example-btn"
            onClick={() => onQuestion(q.text)}
          >
            <span
              className="dp-example-icon"
              style={{ background: q.bg, color: q.color }}
            >
              ✦
            </span>
            {q.text}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function HealthAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [activeHistory, setActiveHistory] = useState(0);
  const [voiceActive, setVoiceActive] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const autoResize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  const sendMessage = useCallback(
    async (overrideText?: string) => {
      if (loading) return;
      const text = (overrideText ?? input).trim();
      if (!text) return;
      setInput("");
      if (textareaRef.current) textareaRef.current.style.height = "auto";

      const newMessages: Message[] = [...messages, { role: "user", content: text }];
      setMessages(newMessages);
      setLoading(true);

      try {
        const res = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            system: SYSTEM_PROMPT,
            messages: newMessages,
          }),
        });
        const data = await res.json();
        const reply =
          data.content?.[0]?.text ||
          "Sorry, I could not get a response. Please try again.";
        setMessages([...newMessages, { role: "assistant", content: reply }]);
      } catch {
        setMessages([
          ...newMessages,
          {
            role: "assistant",
            content: "Sorry, something went wrong. Please check your connection and try again.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [loading, input, messages]
  );

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleVoice = () => {
    const SR =
      (window as Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor }).SpeechRecognition ||
      (window as Window & { webkitSpeechRecognition?: SpeechRecognitionConstructor }).webkitSpeechRecognition;
    if (!SR) {
      alert("Voice input is not supported in this browser. Try Chrome.");
      return;
    }
    if (voiceActive) {
      recognitionRef.current?.stop?.();
      setVoiceActive(false);
      return;
    }
    const rec = new SR();
    rec.lang = lang === "rw" ? "rw" : "en-US";
    rec.interimResults = false;
    rec.onstart = () => setVoiceActive(true);
    rec.onresult = (e) => {
      const t = e.results[0][0].transcript;
      setInput((prev) => (prev ? prev + " " : "") + t);
    };
    rec.onend = () => setVoiceActive(false);
    rec.onerror = () => setVoiceActive(false);
    recognitionRef.current = rec;
    rec.start();
  };

  const newChat = () => {
    setMessages([]);
  };

  return (
    <>

      <div className="dp-layout">
        {/* ── Sidebar ── */}
        <aside className="dp-sidebar">
          <div className="dp-sidebar-header">
            <h2>Conversation history</h2>
            <p>Your past sessions</p>
          </div>
          <button className="dp-new-btn" onClick={newChat}>
            <span style={{ fontSize: 16 }}>+</span> New conversation
          </button>
          <div className="dp-history">
            {HISTORY_ITEMS.map((item, i) => (
              <div
                key={i}
                className={`dp-history-item${activeHistory === i ? " active" : ""}`}
                onClick={() => setActiveHistory(i)}
              >
                <div
                  className="dp-history-dot"
                  style={{ background: item.dot }}
                />
                <div className="dp-history-text">{item.label}</div>
              </div>
            ))}
          </div>
          <div className="dp-quick-section">
            <p className="dp-quick-label">Quick questions</p>
            {[
              { emoji: "🥬", label: "Foods for diabetes", q: "What local foods are good for diabetes?" },
              { emoji: "❤️", label: "Lower blood pressure", q: "How can I lower my blood pressure with diet?" },
              { emoji: "🦴", label: "Arthritis exercises", q: "Safe exercises for osteoarthritis?" },
            ].map((c, i) => (
              <button
                key={i}
                className="dp-quick-chip"
                onClick={() => sendMessage(c.q)}
              >
                {c.emoji} {c.label}
              </button>
            ))}
          </div>
        </aside>

        {/* ── Main chat ── */}
        <div className="dp-main">
          {/* Topbar */}
          <div className="dp-topbar">
            <select
              className="dp-lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
            >
              {LANG_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <span className="dp-tag dp-tag-diabetes">Diabetes</span>
              <span className="dp-tag dp-tag-hypertension">Hypertension</span>
              <span className="dp-tag dp-tag-arthritis">Arthritis</span>
            </div>
          </div>

          {/* Messages */}
          <div className="dp-messages">
            {messages.length === 0 ? (
              <WelcomeState onQuestion={(q) => sendMessage(q)} />
            ) : (
              <>
                {messages.map((m, i) =>
                  m.role === "user" ? (
                    <UserMessage key={i} text={m.content} />
                  ) : (
                    <AIMessage key={i} text={m.content} />
                  )
                )}
                {loading && <TypingIndicator />}
              </>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="dp-input-area">
            <div className="dp-input-row">
              <button
                className={`dp-mic-btn${voiceActive ? " listening" : ""}`}
                onClick={toggleVoice}
                aria-label="Voice input"
                title="Voice input"
              >
                <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                  <rect x="4" y="1" width="6" height="9" rx="3" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M1 9a6 6 0 0 0 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="7" y1="15" x2="7" y2="17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <line x1="4" y1="17" x2="10" y2="17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
              <textarea
                ref={textareaRef}
                className="dp-input"
                placeholder="Ask anything…"
                rows={1}
                value={input}
                onChange={(e) => { setInput(e.target.value); autoResize(); }}
                onKeyDown={handleKey}
              />
              <button
                className="dp-send-btn"
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                aria-label="Send"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </button>
            </div>
            <div className="dp-input-hint">
              dp4health provides dietary guidance only — always consult your doctor for medical decisions.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
