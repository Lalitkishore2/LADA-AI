import React, { useState, useEffect } from "react";

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Settings {
  // API Keys
  geminiApiKey: string;
  openaiApiKey: string;
  ollamaEndpoint: string;
  // Voice
  voiceSpeed: number;
  voiceLanguage: string;
  autoDetectLanguage: boolean;
  // Appearance
  theme: "dark" | "light";
  fontSize: number;
  // Browser
  homepage: string;
  adblockEnabled: boolean;
  // Model
  preferredModel: string;
}

const DEFAULT_SETTINGS: Settings = {
  geminiApiKey: "",
  openaiApiKey: "",
  ollamaEndpoint: "http://127.0.0.1:11434",
  voiceSpeed: 175,
  voiceLanguage: "auto",
  autoDetectLanguage: true,
  theme: "dark",
  fontSize: 14,
  homepage: "https://docs.lada.ai",
  adblockEnabled: true,
  preferredModel: "auto",
};

function loadSettings(): Settings {
  try {
    const stored = localStorage.getItem("lada-settings");
    if (stored) return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
  } catch {
    // Corrupt storage, reset
  }
  return { ...DEFAULT_SETTINGS };
}

function saveSettings(settings: Settings) {
  localStorage.setItem("lada-settings", JSON.stringify(settings));
}

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [activeSection, setActiveSection] = useState<string>("api");

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const update = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  if (!isOpen) return null;

  const sections = [
    { id: "api", label: "🔑 API Keys", icon: "🔑" },
    { id: "voice", label: "🎤 Voice", icon: "🎤" },
    { id: "appearance", label: "🎨 Appearance", icon: "🎨" },
    { id: "browser", label: "🌐 Browser", icon: "🌐" },
    { id: "model", label: "🧠 Model", icon: "🧠" },
  ];

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.panel} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>⚙️ Settings</h2>
          <button onClick={onClose} style={styles.closeBtn}>
            ✕
          </button>
        </div>

        <div style={styles.body}>
          {/* Section Nav */}
          <div style={styles.sectionNav}>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                style={{
                  ...styles.sectionBtn,
                  background: activeSection === s.id ? "rgba(139, 92, 246, 0.15)" : "transparent",
                  borderLeft:
                    activeSection === s.id ? "2px solid #8b5cf6" : "2px solid transparent",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Section Content */}
          <div style={styles.sectionContent}>
            {activeSection === "api" && (
              <div style={styles.fields}>
                <FieldGroup label="Gemini API Key">
                  <input
                    type="password"
                    value={settings.geminiApiKey}
                    onChange={(e) => update("geminiApiKey", e.target.value)}
                    placeholder="AIza..."
                    style={styles.input}
                  />
                </FieldGroup>
                <FieldGroup label="OpenAI API Key">
                  <input
                    type="password"
                    value={settings.openaiApiKey}
                    onChange={(e) => update("openaiApiKey", e.target.value)}
                    placeholder="sk-..."
                    style={styles.input}
                  />
                </FieldGroup>
                <FieldGroup label="Ollama Endpoint">
                  <input
                    type="text"
                    value={settings.ollamaEndpoint}
                    onChange={(e) => update("ollamaEndpoint", e.target.value)}
                    style={styles.input}
                  />
                </FieldGroup>
              </div>
            )}

            {activeSection === "voice" && (
              <div style={styles.fields}>
                <FieldGroup label={`Voice Speed: ${settings.voiceSpeed} wpm`}>
                  <input
                    type="range"
                    min={100}
                    max={300}
                    value={settings.voiceSpeed}
                    onChange={(e) => update("voiceSpeed", parseInt(e.target.value))}
                    style={styles.slider}
                  />
                </FieldGroup>
                <FieldGroup label="Voice Language">
                  <select
                    value={settings.voiceLanguage}
                    onChange={(e) => update("voiceLanguage", e.target.value)}
                    style={styles.select}
                  >
                    <option value="auto">Auto-detect</option>
                    <option value="en">English</option>
                    <option value="ta">Tamil</option>
                  </select>
                </FieldGroup>
                <FieldGroup label="Auto-Detect Language">
                  <label style={styles.toggle}>
                    <input
                      type="checkbox"
                      checked={settings.autoDetectLanguage}
                      onChange={(e) => update("autoDetectLanguage", e.target.checked)}
                    />
                    <span style={styles.toggleText}>
                      {settings.autoDetectLanguage ? "Enabled" : "Disabled"}
                    </span>
                  </label>
                </FieldGroup>
              </div>
            )}

            {activeSection === "appearance" && (
              <div style={styles.fields}>
                <FieldGroup label="Theme">
                  <select
                    value={settings.theme}
                    onChange={(e) => update("theme", e.target.value as "dark" | "light")}
                    style={styles.select}
                  >
                    <option value="dark">Dark Mode</option>
                    <option value="light">Light Mode</option>
                  </select>
                </FieldGroup>
                <FieldGroup label={`Font Size: ${settings.fontSize}px`}>
                  <input
                    type="range"
                    min={10}
                    max={24}
                    value={settings.fontSize}
                    onChange={(e) => update("fontSize", parseInt(e.target.value))}
                    style={styles.slider}
                  />
                </FieldGroup>
              </div>
            )}

            {activeSection === "browser" && (
              <div style={styles.fields}>
                <FieldGroup label="Homepage">
                  <input
                    type="text"
                    value={settings.homepage}
                    onChange={(e) => update("homepage", e.target.value)}
                    style={styles.input}
                  />
                </FieldGroup>
                <FieldGroup label="Ad Blocker">
                  <label style={styles.toggle}>
                    <input
                      type="checkbox"
                      checked={settings.adblockEnabled}
                      onChange={(e) => update("adblockEnabled", e.target.checked)}
                    />
                    <span style={styles.toggleText}>
                      {settings.adblockEnabled ? "🛡️ Shield Active" : "Shield Off"}
                    </span>
                  </label>
                </FieldGroup>
              </div>
            )}

            {activeSection === "model" && (
              <div style={styles.fields}>
                <FieldGroup label="Preferred Model">
                  <select
                    value={settings.preferredModel}
                    onChange={(e) => update("preferredModel", e.target.value)}
                    style={styles.select}
                  >
                    <option value="auto">Auto (Best Available)</option>
                    <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                    <option value="gpt-4o">GPT-4o</option>
                    <option value="lada-coder">LADA Coder (Local)</option>
                    <option value="ollama">Ollama (Local)</option>
                  </select>
                </FieldGroup>
                <p style={styles.hint}>
                  Auto mode uses the fastest available model, falling back through Gemini → OpenAI →
                  Ollama.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={styles.fieldGroup}>
      <label style={styles.label}>{label}</label>
      {children}
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0, 0, 0, 0.6)",
    backdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  panel: {
    width: "640px",
    maxHeight: "80vh",
    background: "#151221",
    borderRadius: "16px",
    border: "1px solid rgba(255, 255, 255, 0.08)",
    boxShadow: "0 24px 64px rgba(0, 0, 0, 0.5)",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 24px 16px",
    borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
  },
  title: {
    margin: 0,
    fontSize: "18px",
    fontWeight: 600,
    color: "#f1f0f5",
  },
  closeBtn: {
    background: "rgba(255, 255, 255, 0.05)",
    border: "none",
    color: "#9c9ab0",
    borderRadius: "8px",
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: "14px",
  },
  body: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
  },
  sectionNav: {
    width: "160px",
    borderRight: "1px solid rgba(255, 255, 255, 0.06)",
    padding: "12px 0",
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  sectionBtn: {
    border: "none",
    color: "#e2e0eb",
    padding: "10px 16px",
    textAlign: "left" as const,
    cursor: "pointer",
    fontSize: "13px",
    transition: "background 0.15s",
  },
  sectionContent: {
    flex: 1,
    padding: "20px 24px",
    overflowY: "auto" as const,
  },
  fields: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "18px",
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
  },
  label: {
    fontSize: "12px",
    fontWeight: 600,
    color: "#9c9ab0",
    textTransform: "uppercase" as const,
    letterSpacing: "0.5px",
  },
  input: {
    background: "#0d0b13",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    color: "#f1f0f5",
    padding: "10px 14px",
    fontSize: "13px",
    outline: "none",
    width: "100%",
    boxSizing: "border-box" as const,
  },
  select: {
    background: "#0d0b13",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    borderRadius: "8px",
    color: "#f1f0f5",
    padding: "10px 14px",
    fontSize: "13px",
    outline: "none",
    cursor: "pointer",
  },
  slider: {
    width: "100%",
    accentColor: "#8b5cf6",
  },
  toggle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    cursor: "pointer",
  },
  toggleText: {
    fontSize: "13px",
    color: "#e2e0eb",
  },
  hint: {
    fontSize: "12px",
    color: "#6b6882",
    lineHeight: "1.5",
    margin: 0,
  },
};
