import React, { useState, useEffect } from "react";

const NAVY = "#1F3864";
const TEAL = "#2E75B6";
const AMBER = "#E8A33D";
const CORAL = "#C0504D";
const BG = "#F5F7FA";
const BORDER = "#E5E9F0";
const MUTED = "#6B7280";

const MODEL = "claude-sonnet-5";
const STORAGE_KEY = "pmpilot_demo_api_key";

const TABS = [
  {
    id: "status",
    label: "Status Report",
    icon: "\uD83D\uDCCB",
    placeholder: "Paste raw updates here (Jira changes, Slack messages, notes)...",
    example:
      "- Confluence connector delayed 2 days, vendor API rate limit\n- QA absorbed the delay, no critical path impact\n- 14 of 18 planned tasks closed this week\n- Budget burn at 42%\n- Pilot PM feedback sessions start next week",
    instructions:
      "You are PMPilot, an internal AI assistant that drafts weekly project status reports for project managers at NexCore Technologies. Draft a concise, professional weekly status report using ONLY the information given below. Structure it as:\nOverall status: On Track / At Risk / Off Track (pick one, with a one-line reason)\nKey updates: 3-5 bullet points\nBlockers/Risks: bullets, or \"None reported this week\"\nNext steps: 1-3 bullets\nKeep the whole thing under 180 words. Never invent specific numbers, names, dates, or facts that are not present in the input below \u2014 if something important is missing, say so plainly instead of making it up.",
  },
  {
    id: "risk",
    label: "Risk Summary",
    icon: "\u26A0\uFE0F",
    placeholder: "Paste project notes or ticket data here...",
    example:
      "3 of 5 QA tickets are overdue by 2+ days. Team is also short one QA engineer this sprint since Sam moved to the Beacon project. UAT is scheduled to start in 9 days.",
    instructions:
      "You are PMPilot's risk-flagging assistant for internal project management at NexCore Technologies. Identify up to 3 real risks that are evident in the text below (do not invent risks that aren't supported by the input). For each risk, give: a short title, a 1-2 sentence description grounded in the input, a severity rating (Low/Medium/High) with one-line reasoning, and one concrete suggested mitigation. If the input shows no real risk signal, say so honestly instead of fabricating one.",
  },
  {
    id: "meeting",
    label: "Meeting Notes",
    icon: "\uD83D\uDCDD",
    placeholder: "Paste meeting notes or a rough transcript here...",
    example:
      "Sprint planning - team agreed to prioritize the Slack connector fix before new module work given the pilot deadline. Priya will update the API rate-limit handling by Friday. Marcus needs to re-test the Slack connector once the vendor patches it, aiming for Monday. Jordan needs to confirm pilot PM availability by Wednesday.",
    instructions:
      "You are PMPilot's meeting assistant for internal project management at NexCore Technologies. Produce a 2-3 sentence summary of what was discussed in the text below, then a bulleted list of action items extracted from it. For each action item, include the owner and due date ONLY if mentioned in the input; write \"Owner not specified\" or \"No due date given\" rather than inventing one. Do not add action items that aren't supported by the text.",
  },
];

export default function App() {
  const [apiKey, setApiKey] = useState("");
  const [showKeyInput, setShowKeyInput] = useState(true);
  const [activeTab, setActiveTab] = useState("status");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setApiKey(saved);
      setShowKeyInput(false);
    }
  }, []);

  const saveKey = () => {
    if (!apiKey.trim()) return;
    localStorage.setItem(STORAGE_KEY, apiKey.trim());
    setShowKeyInput(false);
  };

  const clearKey = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey("");
    setShowKeyInput(true);
  };

  const tab = TABS.find((t) => t.id === activeTab);

  const handleTabChange = (id) => {
    setActiveTab(id);
    setInput("");
    setOutput("");
    setError("");
  };

  const loadExample = () => {
    setInput(tab.example);
    setOutput("");
    setError("");
  };

  const generate = async () => {
    if (!input.trim() || !apiKey.trim()) return;
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const prompt = `${tab.instructions}\n\n---\nInput:\n${input}`;
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey.trim(),
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error?.message || `Request failed (${response.status})`);
      }
      const text = (data.content || [])
        .filter((b) => b.type === "text")
        .map((b) => b.text)
        .join("\n");
      setOutput(text || "No response generated. Try again.");
    } catch (e) {
      setError(e.message || "Something went wrong generating this. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif',
        background: BG,
        minHeight: "100vh",
        padding: "32px 20px",
      }}
    >
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38, height: 38, borderRadius: 10, background: TEAL,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontWeight: 700, fontSize: 17, flexShrink: 0,
              }}
            >
              P
            </div>
            <div style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 26, fontWeight: 700, color: NAVY }}>
              PMPilot
            </div>
          </div>
          {!showKeyInput && (
            <button
              onClick={clearKey}
              style={{ background: "none", border: "none", color: MUTED, fontSize: 12, cursor: "pointer", textDecoration: "underline" }}
            >
              Change API key
            </button>
          )}
        </div>
        <div style={{ color: MUTED, fontSize: 14, marginBottom: 24, lineHeight: 1.5 }}>
          Working demo &mdash; paste real project data below and PMPilot drafts the report using Claude.
          Every output is a draft for you to review, never sent automatically.
        </div>

        {showKeyInput ? (
          <div style={{ background: "white", border: `1px solid ${BORDER}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 6 }}>Enter your Anthropic API key</div>
            <div style={{ fontSize: 12.5, color: MUTED, marginBottom: 12, lineHeight: 1.5 }}>
              Get one at{" "}
              <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noreferrer" style={{ color: TEAL }}>
                console.anthropic.com
              </a>
              . It's stored only in your browser's local storage &mdash; never sent anywhere except directly to Anthropic's API.
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="sk-ant-..."
                style={{ flex: 1, border: `1px solid ${BORDER}`, borderRadius: 8, padding: "10px 12px", fontSize: 13.5, outline: "none" }}
              />
              <button
                onClick={saveKey}
                disabled={!apiKey.trim()}
                style={{
                  background: apiKey.trim() ? NAVY : "#B9C4D6", color: "white", border: "none",
                  borderRadius: 8, padding: "10px 18px", fontSize: 13.5, fontWeight: 600,
                  cursor: apiKey.trim() ? "pointer" : "default",
                }}
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleTabChange(t.id)}
                  style={{
                    flex: 1, padding: "10px 14px", borderRadius: 10,
                    border: activeTab === t.id ? `1.5px solid ${TEAL}` : `1.5px solid ${BORDER}`,
                    background: activeTab === t.id ? "#E8F1FA" : "white",
                    color: activeTab === t.id ? TEAL : "#374151",
                    fontWeight: 600, fontSize: 13.5, cursor: "pointer",
                  }}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            <div style={{ background: "white", border: `1px solid ${BORDER}`, borderRadius: 14, padding: 18, marginBottom: 16 }}>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={tab.placeholder}
                rows={7}
                style={{
                  width: "100%", border: `1px solid ${BORDER}`, borderRadius: 10, padding: 12,
                  fontSize: 13.5, fontFamily: "inherit", resize: "vertical", outline: "none",
                  color: "#262626", boxSizing: "border-box",
                }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <button
                  onClick={loadExample}
                  style={{ background: "none", border: "none", color: TEAL, fontSize: 12.5, fontWeight: 600, cursor: "pointer", padding: 0 }}
                >
                  Try an example
                </button>
                <button
                  onClick={generate}
                  disabled={loading || !input.trim()}
                  style={{
                    background: loading || !input.trim() ? "#B9C4D6" : NAVY, color: "white", border: "none",
                    borderRadius: 8, padding: "10px 20px", fontSize: 13.5, fontWeight: 600,
                    cursor: loading || !input.trim() ? "default" : "pointer",
                  }}
                >
                  {loading ? "Generating..." : `Generate ${tab.label}`}
                </button>
              </div>
            </div>

            {error && (
              <div style={{ background: "#FBE0DE", color: CORAL, borderRadius: 10, padding: 14, fontSize: 13.5, marginBottom: 16 }}>
                {error}
              </div>
            )}

            {output && (
              <div style={{ background: "white", border: `1px solid ${BORDER}`, borderRadius: 14, boxShadow: "0 2px 10px rgba(31,56,100,0.06)", overflow: "hidden" }}>
                <div style={{ padding: "14px 20px", borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: AMBER }} />
                  <div style={{ fontSize: 12, fontWeight: 700, color: MUTED, letterSpacing: 0.3 }}>
                    AI-ASSISTED &middot; DRAFT FOR YOUR REVIEW
                  </div>
                </div>
                <div style={{ padding: 20, fontSize: 14, lineHeight: 1.6, color: "#262626", whiteSpace: "pre-wrap" }}>
                  {output}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
