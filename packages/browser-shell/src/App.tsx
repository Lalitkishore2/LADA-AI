import { invoke } from "@tauri-apps/api/core";
import { LogicalPosition, LogicalSize } from "@tauri-apps/api/dpi";
import { listen } from "@tauri-apps/api/event";
import { Webview } from "@tauri-apps/api/webview";
import { getCurrentWindow } from "@tauri-apps/api/window";
import {
  Settings as _Settings,
  Shield as _Shield,
  Search as _Search,
  Plus as _Plus,
  PanelRight as _PanelRight,
  PanelRightOpen as _PanelRightOpen,
  PanelRightClose as _PanelRightClose,
  ArrowLeft as _ArrowLeft,
  ArrowRight as _ArrowRight,
  RotateCw as _RotateCw,
  X as _X,
  Mic as _Mic,
  Send as _Send,
  ShieldAlert as _ShieldAlert,
} from "lucide-react";
import React, { useState, useEffect, useRef, useCallback } from "react";

// Local type cast to bypass global ReactNode type incompatibility in TS
const Settings = _Settings as React.ElementType;
const Shield = _Shield as React.ElementType;
const Search = _Search as React.ElementType;
const Plus = _Plus as React.ElementType;
const PanelRight = _PanelRight as React.ElementType;
const PanelRightOpen = _PanelRightOpen as React.ElementType;
const PanelRightClose = _PanelRightClose as React.ElementType;
const ArrowLeft = _ArrowLeft as React.ElementType;
const ArrowRight = _ArrowRight as React.ElementType;
const RotateCw = _RotateCw as React.ElementType;
const X = _X as React.ElementType;
const Mic = _Mic as React.ElementType;
const Send = _Send as React.ElementType;
const ShieldAlert = _ShieldAlert as React.ElementType;
import SettingsPanel from "./components/SettingsPanel";
import { useWebSocket } from "./hooks/useWebSocket";

/* ─── Types ─── */
interface Tab {
  id: string;
  url: string;
  title: string;
  pinned?: boolean;
}

interface ChatMessage {
  sender: "user" | "assistant" | "system";
  text: string;
  timestamp: number;
}

/* ─── Helpers ─── */
let _tabCounter = 2;
function nextTabId() {
  return String(++_tabCounter);
}

function getHomepage(): string {
  try {
    const s = localStorage.getItem("lada-settings");
    if (s) {
      return JSON.parse(s).homepage || "https://docs.lada.ai";
    }
  } catch {}
  return "https://docs.lada.ai";
}

/* ─── App ─── */
export default function App() {
  /* ── State ── */
  const [tabs, setTabs] = useState<Tab[]>(() => {
    try {
      const saved = sessionStorage.getItem("lada-tabs");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return [
      { id: "1", url: getHomepage(), title: "LADA Docs" },
      { id: "2", url: "https://www.google.com", title: "Google" },
    ];
  });
  const [activeTabId, setActiveTabId] = useState<string>(() => {
    return sessionStorage.getItem("lada-active-tab") || "1";
  });
  const [splitTabId, setSplitTabId] = useState<string | null>(null);
  const [addressInput, setAddressInput] = useState("");
  const [adblockEnabled, setAdblockEnabled] = useState(true);
  const [chatInput, setChatInput] = useState("");
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    {
      sender: "assistant",
      text: "Hello! I'm LADA, your AI browser copilot. Ask me anything or let me help with the current page.",
      timestamp: Date.now(),
    },
  ]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [sessionContext, setSessionContext] = useState("");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [copilotCollapsed, setCopilotCollapsed] = useState(false);

  /* ── Refs ── */
  const addressRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  /* ── Native Webviews ── */
  const viewportRef = useRef<HTMLDivElement>(null);
  const splitViewportRef = useRef<HTMLDivElement>(null);
  const webviewsRef = useRef<Record<string, Webview>>({});
  const [bounds, setBounds] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [splitBounds, setSplitBounds] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const rect = entry.target.getBoundingClientRect();
        if (entry.target === viewportRef.current) {
          setBounds({
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
          });
        } else if (entry.target === splitViewportRef.current) {
          setSplitBounds({
            x: rect.x,
            y: rect.y,
            width: rect.width,
            height: rect.height,
          });
        }
      }
    });
    if (viewportRef.current) {
      observer.observe(viewportRef.current);
    }
    if (splitViewportRef.current) {
      observer.observe(splitViewportRef.current);
    }
    return () => observer.disconnect();
  }, [splitTabId]);

  useEffect(() => {
    if (bounds.width === 0 || bounds.height === 0) {
      return;
    }

    let appWindow;
    try {
      appWindow = getCurrentWindow();
    } catch {
      return; // Not in tauri environment (e.g. normal browser)
    }

    const currentTabIds = new Set(tabs.map((t) => t.id));

    tabs.forEach((tab) => {
      let wv = webviewsRef.current[tab.id];
      if (!wv) {
        try {
          wv = new Webview(appWindow, `wv-${tab.id}`, {
            url: tab.url,
            x: Math.round(bounds.x),
            y: Math.round(bounds.y),
            width: Math.round(bounds.width),
            height: Math.round(bounds.height),
          });
          webviewsRef.current[tab.id] = wv;
        } catch (err) {
          console.error("Failed to create webview:", err);
        }
      }
    });

    Object.keys(webviewsRef.current).forEach((id) => {
      if (!currentTabIds.has(id)) {
        webviewsRef.current[id].close().catch(() => {});
        delete webviewsRef.current[id];
      }
    });

    Object.keys(webviewsRef.current).forEach((id) => {
      const wv = webviewsRef.current[id];
      if (id === activeTabId) {
        wv.setPosition(new LogicalPosition(Math.round(bounds.x), Math.round(bounds.y))).catch(
          () => {},
        );
        wv.setSize(new LogicalSize(Math.round(bounds.width), Math.round(bounds.height))).catch(
          () => {},
        );
        wv.show().catch(() => {});
        if (!splitTabId) {
          wv.setFocus().catch(() => {});
        }
      } else if (id === splitTabId) {
        wv.setPosition(
          new LogicalPosition(Math.round(splitBounds.x), Math.round(splitBounds.y)),
        ).catch(() => {});
        wv.setSize(
          new LogicalSize(Math.round(splitBounds.width), Math.round(splitBounds.height)),
        ).catch(() => {});
        wv.show().catch(() => {});
      } else {
        wv.hide().catch(() => {});
      }
    });
  }, [tabs, activeTabId, splitTabId, bounds, splitBounds]);

  /* ── WebSocket ── */
  const wsPort = 5000;
  const {
    status: wsStatus,
    lastMessage,
    sendChat,
  } = useWebSocket({
    url: `ws://localhost:${wsPort}/ws`,
  });

  /* ── Derived ── */
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  /* ── Effects ── */
  // Sync address bar to active tab
  useEffect(() => {
    if (activeTab) {
      setAddressInput(activeTab.url);
    }
  }, [activeTab]);

  // Persist tabs to session
  useEffect(() => {
    sessionStorage.setItem("lada-tabs", JSON.stringify(tabs));
  }, [tabs]);
  useEffect(() => {
    sessionStorage.setItem("lada-active-tab", activeTabId);
  }, [activeTabId]);

  // Scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  // Handle incoming WebSocket messages
  useEffect(() => {
    if (!lastMessage) {
      return;
    }
    const { type, data } = lastMessage;

    if (type === "stream_chunk") {
      const delta = (data as { delta?: string })?.delta;
      if (delta) {
        setChatLog((prev) => {
          const last = prev[prev.length - 1];
          if (last?.sender === "assistant" && Date.now() - last.timestamp < 30000) {
            return [...prev.slice(0, -1), { ...last, text: last.text + delta }];
          }
          return [...prev, { sender: "assistant", text: delta, timestamp: Date.now() }];
        });
      }
    } else if (type === "stream_end") {
      // Stream completed, nothing to do
    } else if (type === "automation_command") {
      const cmdData = data as Record<string, unknown>;
      const action = cmdData?.action as string | undefined;
      const target = cmdData?.target as string | undefined;
      const value = cmdData?.value as string | number | undefined;
      const wv = webviewsRef.current[activeTabId];
      if (!wv) {
        return;
      }

      let script = "";
      if (action === "scroll") {
        script = `window.scrollBy({ top: ${value || 500}, behavior: "smooth" });`;
      } else if (action === "click") {
        script = `
           const el = Array.from(document.querySelectorAll('a, button, [role="button"]')).find(e => e.innerText.toLowerCase().includes("${(target || "").toLowerCase()}"));
           if (el) el.click();
         `;
      } else if (action === "fill") {
        script = `
           const input = document.querySelector('input[name="${target}"], input[placeholder*="${target}" i]');
           if (input) { input.value = "${value}"; input.dispatchEvent(new Event('input', { bubbles: true })); }
         `;
      }

      if (script) {
        invoke("eval_on_webview", { label: wv.label, script }).catch(console.error);
        setChatLog((prev) => [
          ...prev,
          {
            sender: "system",
            text: `Agentic Action: ${action} ${target || value || ""}`,
            timestamp: Date.now(),
          },
        ]);
      }
    } else if (type === "error" || type === "auth_error") {
      const msg = (data as { message?: string })?.message || "Unknown error";
      setChatLog((prev) => [
        ...prev,
        { sender: "system", text: `Error: ${msg}`, timestamp: Date.now() },
      ]);
    }
  }, [lastMessage]);

  /* ── Keyboard Shortcuts ── */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const ctrl = e.ctrlKey || e.metaKey;

      // Ctrl+T → New tab
      if (ctrl && e.key === "t") {
        e.preventDefault();
        handleNewTab();
      }
      // Ctrl+W → Close tab
      if (ctrl && e.key === "w") {
        e.preventDefault();
        handleCloseTab(activeTabId);
      }
      // Ctrl+L → Focus address bar
      if (ctrl && e.key === "l") {
        e.preventDefault();
        addressRef.current?.focus();
        addressRef.current?.select();
      }
      // Ctrl+Shift+P → Settings
      if (ctrl && e.shiftKey && e.key === "P") {
        e.preventDefault();
        setSettingsOpen((v) => !v);
      }
      // Ctrl+B → Toggle copilot
      if (ctrl && e.key === "b") {
        e.preventDefault();
        setCopilotCollapsed((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeTabId, tabs]);

  /* ── Handlers ── */
  // Background Context Extraction (Passive Session Memory)
  useEffect(() => {
    const interval = setInterval(() => {
      const wv = webviewsRef.current[activeTabId];
      if (!wv) {
        return;
      }
      invoke("eval_on_webview", {
        label: wv.label,
        script: `
          (function() {
            if (!window.__TAURI__) return;
            const text = document.body.innerText || "";
            if (text.trim().length > 0) {
              window.__TAURI__.event.emit("lada_passive_context", { text: text.substring(0, 1000) });
            }
          })();
        `,
      }).catch(() => {});
    }, 10000);
    return () => clearInterval(interval);
  }, [activeTabId]);

  useEffect(() => {
    const unlisten = listen<{ text?: string }>("lada_passive_context", (event) => {
      const text = event.payload?.text;
      if (text) {
        setSessionContext(text);
      }
    });
    return () => {
      unlisten.then((f) => f());
    };
  }, []);

  const handleNavigate = (e: React.FormEvent) => {
    e.preventDefault();
    let url = addressInput.trim();
    if (!url) {
      return;
    }

    // Smart URL detection
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      if (url.includes(".") && !url.includes(" ")) {
        url = "https://" + url;
      } else {
        url = `https://www.google.com/search?q=${encodeURIComponent(url)}`;
      }
    }

    setTabs((prev) =>
      prev.map((t) => (t.id === activeTabId ? { ...t, url, title: new URL(url).hostname } : t)),
    );
    setAddressInput(url);
  };

  const handleNewTab = useCallback(() => {
    const id = nextTabId();
    const homepage = getHomepage();
    setTabs((prev) => [...prev, { id, url: homepage, title: "New Tab" }]);
    setActiveTabId(id);
  }, []);

  const handleCloseTab = useCallback(
    (id: string) => {
      if (tabs.length <= 1) {
        return;
      }
      const idx = tabs.findIndex((t) => t.id === id);
      const remaining = tabs.filter((t) => t.id !== id);
      setTabs(remaining);
      if (activeTabId === id) {
        const newIdx = Math.min(idx, remaining.length - 1);
        setActiveTabId(remaining[newIdx].id);
      }
    },
    [tabs, activeTabId],
  );

  const handleSendMessage = (e?: React.FormEvent, customText?: string) => {
    if (e) {
      e.preventDefault();
    }
    const text = customText || chatInput.trim();
    if (!text) {
      return;
    }

    setChatLog((prev) => [...prev, { sender: "user", text, timestamp: Date.now() }]);
    if (!customText) {
      setChatInput("");
    }

    const activeTab = tabs.find((t) => t.id === activeTabId);

    // Send via WebSocket if connected, otherwise mock response
    const sent = sendChat(text, sessionContext);
    if (!sent) {
      setTimeout(() => {
        setChatLog((prev) => [
          ...prev,
          {
            sender: "assistant",
            text: `I'm currently offline. Once the LADA daemon is running, I'll be able to help you with: ${activeTab?.url}`,
            timestamp: Date.now(),
          },
        ]);
      }, 800);
    }
  };

  const handleAnalyzePage = () => {
    const wv = webviewsRef.current[activeTabId];
    if (!wv) {
      return;
    }

    // In Tauri, inject a script that grabs the page text and emits it back
    invoke("eval_on_webview", {
      label: wv.label,
      script: `
        (function() {
          if (!window.__TAURI__) return;
          const text = document.body.innerText || "";
          window.__TAURI__.event.emit("lada_page_context", { text: text.substring(0, 5000) });
        })();
      `,
    }).catch((err) => {
      setChatLog((prev) => [
        ...prev,
        {
          sender: "system",
          text: "Error: Could not read page context: " + err,
          timestamp: Date.now(),
        },
      ]);
    });
  };

  useEffect(() => {
    const unlisten = listen<{ text: string }>("lada_page_context", (event) => {
      const text = event.payload.text;
      const prompt = `Please summarize or analyze this page context:\n\n${text}`;
      handleSendMessage(undefined, prompt);
    });
    return () => {
      unlisten.then((f) => f());
    };
  }, [handleSendMessage]);

  /* ── Render ── */
  return (
    <div style={styles.container}>
      {/* ─ 1. Zen-Style Vertical Tabs Sidebar ─ */}
      <div className="glass-panel" style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <span className="glow-text" style={styles.logoText}>
            LADA
          </span>
          <div style={styles.headerActions}>
            <button
              onClick={() => setSettingsOpen(true)}
              style={{
                ...styles.iconBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Settings (Ctrl+Shift+P)"
            >
              <Settings size={16} />
            </button>
            <button
              onClick={handleNewTab}
              style={{
                ...styles.newTabBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="New Tab (Ctrl+T)"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div style={styles.tabList}>
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className="tab-enter"
              onClick={() => setActiveTabId(tab.id)}
              style={{
                ...styles.tabItem,
                background: tab.id === activeTabId ? "var(--bg-hover)" : "transparent",
                borderLeft:
                  tab.id === activeTabId ? "3px solid var(--accent)" : "3px solid transparent",
              }}
            >
              <span style={styles.tabTitle}>{tab.title}</span>
              {tabs.length > 1 && (
                <div style={{ display: "flex", gap: "2px" }}>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (splitTabId === tab.id) {
                        setSplitTabId(null);
                      } else {
                        setSplitTabId(tab.id);
                      }
                    }}
                    style={{
                      ...styles.closeTabBtn,
                      color: splitTabId === tab.id ? "var(--accent)" : "inherit",
                      marginRight: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    title={splitTabId === tab.id ? "Close Split" : "Split View"}
                  >
                    <PanelRight size={14} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (splitTabId === tab.id) {
                        setSplitTabId(null);
                      }
                      handleCloseTab(tab.id);
                    }}
                    style={{
                      ...styles.closeTabBtn,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    title="Close Tab (Ctrl+W)"
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Sidebar Footer — WS Status */}
        <div style={styles.sidebarFooter}>
          <div className={`status-dot ${wsStatus}`} title={`Daemon: ${wsStatus}`} />
          <span style={styles.statusText}>
            {wsStatus === "connected"
              ? "LADA Online"
              : wsStatus === "connecting"
                ? "Connecting..."
                : "Offline"}
          </span>
        </div>
      </div>

      {/* ─ 2. Main Browser Workspace ─ */}
      <div style={styles.mainWorkspace}>
        {/* Toolbar */}
        <div className="glass-panel" style={styles.toolbar}>
          <div style={styles.navControls}>
            <button
              style={{
                ...styles.navBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Back"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              style={{
                ...styles.navBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Forward"
            >
              <ArrowRight size={16} />
            </button>
            <button
              style={{
                ...styles.navBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Reload"
            >
              <RotateCw size={16} />
            </button>
          </div>
          <form onSubmit={handleNavigate} style={styles.addressBarForm}>
            <input
              ref={addressRef}
              type="text"
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
              placeholder="Search or enter URL..."
              style={styles.addressInput}
            />
          </form>
          <div style={styles.toolbarActions}>
            <button
              onClick={() => setAdblockEnabled(!adblockEnabled)}
              style={{
                ...styles.shieldBtn,
                color: adblockEnabled ? "var(--danger)" : "var(--text-muted)",
                display: "flex",
                alignItems: "center",
                gap: "6px",
              }}
              title={adblockEnabled ? "Shield Active" : "Shield Off"}
            >
              {adblockEnabled ? <ShieldAlert size={16} /> : <Shield size={16} />}
              <span>{adblockEnabled ? "On" : "Off"}</span>
            </button>
            <button
              onClick={() => setCopilotCollapsed((v) => !v)}
              style={{
                ...styles.iconBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Toggle Copilot (Ctrl+B)"
            >
              {copilotCollapsed ? <PanelRightClose size={16} /> : <PanelRightOpen size={16} />}
            </button>
          </div>
        </div>

        {/* Browser Viewports (Split View enabled) */}
        <div
          style={{
            display: "flex",
            flex: 1,
            flexDirection: "row",
            width: "100%",
            height: "100%",
            position: "relative",
          }}
        >
          <div style={{ flex: 1, height: "100%" }} ref={viewportRef} />
          {splitTabId && (
            <div
              style={{ flex: 1, height: "100%", borderLeft: "1px solid var(--border)" }}
              ref={splitViewportRef}
            />
          )}
        </div>
      </div>

      {/* ─ 3. Copilot Panel ─ */}
      {!copilotCollapsed && (
        <div className="glass-panel fade-in" style={styles.copilotPanel}>
          <div style={styles.copilotHeader}>
            <div style={styles.copilotTitle}>
              <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>LADA Copilot</h3>
              <div className={`status-dot ${wsStatus}`} style={{ marginLeft: "8px" }} />
            </div>
            <div className="orb" style={styles.orbOuter}>
              <div style={styles.orbInner} />
            </div>
          </div>

          <div style={{ padding: "0 12px 12px" }}>
            <button
              onClick={handleAnalyzePage}
              style={{
                ...styles.controlBtn,
                width: "100%",
                background: "rgba(56, 189, 248, 0.1)",
                color: "#38bdf8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
              }}
            >
              <Search size={16} />
              <span>Analyze Page Context</span>
            </button>
          </div>

          {/* Chat Log */}
          <div style={styles.chatLog}>
            {chatLog.map((msg, i) => (
              <div
                key={i}
                className="fade-in"
                style={{
                  ...styles.messageWrapper,
                  justifyContent: msg.sender === "user" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    ...styles.messageBubble,
                    background:
                      msg.sender === "user"
                        ? "var(--accent)"
                        : msg.sender === "system"
                          ? "rgba(244, 63, 94, 0.1)"
                          : "rgba(255, 255, 255, 0.04)",
                    borderColor: msg.sender === "system" ? "rgba(244, 63, 94, 0.2)" : "transparent",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendMessage} style={styles.chatForm}>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask LADA..."
              style={styles.chatInput}
            />
            <button
              type="submit"
              style={{
                ...styles.sendBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Send size={14} />
            </button>
          </form>

          {/* Controls */}
          <div style={styles.systemControls}>
            <button
              onClick={() => setIsVoiceActive(!isVoiceActive)}
              style={{
                ...styles.controlBtn,
                background: isVoiceActive ? "rgba(34, 197, 94, 0.15)" : "rgba(255, 255, 255, 0.04)",
                color: isVoiceActive ? "var(--success)" : "var(--text-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              }}
            >
              <Mic size={16} /> Voice
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              style={{
                ...styles.controlBtn,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "6px",
              }}
            >
              <Settings size={16} /> Settings
            </button>
          </div>
        </div>
      )}

      {/* ─ Settings Modal ─ */}
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

/* ─── Styles ─── */
const styles: Record<string, React.CSSProperties> = {
  container: {
    display: "flex",
    width: "100%",
    height: "100%",
    background: "var(--bg-root)",
    color: "var(--text-primary)",
    fontFamily: "var(--font-sans)",
  },

  /* Sidebar */
  sidebar: {
    width: "var(--sidebar-width)",
    display: "flex",
    flexDirection: "column",
    padding: "12px",
    gap: "12px",
    borderRight: "1px solid var(--border)",
  },
  sidebarHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "10px",
    borderBottom: "1px solid var(--border)",
  },
  logoText: {
    fontSize: "17px",
    fontWeight: 700,
    letterSpacing: "2px",
    color: "var(--accent)",
  },
  headerActions: {
    display: "flex",
    gap: "4px",
  },
  iconBtn: {
    background: "rgba(255,255,255,0.04)",
    border: "none",
    color: "var(--text-secondary)",
    borderRadius: "var(--radius-sm)",
    padding: "4px 7px",
    cursor: "pointer",
    fontSize: "12px",
  },
  newTabBtn: {
    background: "rgba(255,255,255,0.04)",
    border: "none",
    color: "var(--text-primary)",
    borderRadius: "var(--radius-sm)",
    padding: "4px 9px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: 600,
  },
  tabList: {
    display: "flex",
    flexDirection: "column",
    gap: "3px",
    flex: 1,
    overflowY: "auto",
  },
  tabItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 10px",
    borderRadius: "var(--radius-sm)",
    cursor: "pointer",
    fontSize: "12px",
    transition: "background var(--transition-fast)",
  },
  tabTitle: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    maxWidth: "140px",
    color: "var(--text-secondary)",
    fontWeight: 500,
  },
  closeTabBtn: {
    background: "none",
    border: "none",
    color: "var(--text-muted)",
    fontSize: "15px",
    cursor: "pointer",
    padding: "0 2px",
    lineHeight: 1,
    opacity: 0.6,
  },
  sidebarFooter: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    paddingTop: "8px",
    borderTop: "1px solid var(--border)",
  },
  statusText: {
    fontSize: "11px",
    color: "var(--text-muted)",
    fontWeight: 500,
  },

  /* Main Workspace */
  mainWorkspace: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    minWidth: 0,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    padding: "6px 12px",
    gap: "10px",
    height: "var(--toolbar-height)",
    borderBottom: "1px solid var(--border)",
  },
  navControls: {
    display: "flex",
    gap: "2px",
  },
  navBtn: {
    background: "none",
    border: "none",
    color: "var(--text-secondary)",
    fontSize: "15px",
    cursor: "pointer",
    padding: "4px 7px",
    borderRadius: "var(--radius-sm)",
  },
  addressBarForm: {
    flex: 1,
    display: "flex",
  },
  addressInput: {
    width: "100%",
    background: "var(--bg-input)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    color: "var(--text-primary)",
    padding: "7px 14px",
    fontSize: "12.5px",
    outline: "none",
    fontFamily: "var(--font-sans)",
    transition: "border-color var(--transition-fast)",
  },
  toolbarActions: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  shieldBtn: {
    background: "rgba(255,255,255,0.04)",
    border: "none",
    borderRadius: "var(--radius-sm)",
    padding: "5px 10px",
    cursor: "pointer",
    fontSize: "11px",
    fontWeight: 600,
  },
  pageViewport: {
    flex: 1,
    background: "#ffffff",
    position: "relative",
  },
  iframe: {
    width: "100%",
    height: "100%",
    border: "none",
  },

  /* Copilot Panel */
  copilotPanel: {
    width: "var(--copilot-width)",
    display: "flex",
    flexDirection: "column",
    padding: "14px",
    gap: "10px",
    borderLeft: "1px solid var(--border)",
  },
  copilotHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: "8px",
    borderBottom: "1px solid var(--border)",
  },
  copilotTitle: {
    display: "flex",
    alignItems: "center",
  },
  orbOuter: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(217,70,239,0) 70%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  orbInner: {
    width: "14px",
    height: "14px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #8b5cf6, #d946ef)",
  },
  chatLog: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    overflowY: "auto",
    paddingRight: "4px",
  },
  messageWrapper: {
    display: "flex",
  },
  messageBubble: {
    maxWidth: "85%",
    padding: "9px 13px",
    borderRadius: "var(--radius-md)",
    fontSize: "12.5px",
    lineHeight: "1.5",
    border: "1px solid transparent",
    wordBreak: "break-word",
  },
  chatForm: {
    display: "flex",
    gap: "6px",
  },
  chatInput: {
    flex: 1,
    background: "var(--bg-input)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius-md)",
    color: "var(--text-primary)",
    padding: "9px 12px",
    fontSize: "12.5px",
    outline: "none",
    fontFamily: "var(--font-sans)",
  },
  sendBtn: {
    background: "var(--accent)",
    border: "none",
    borderRadius: "var(--radius-md)",
    color: "white",
    padding: "0 12px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: 600,
  },
  systemControls: {
    display: "flex",
    gap: "6px",
    paddingTop: "8px",
    borderTop: "1px solid var(--border)",
  },
  controlBtn: {
    flex: 1,
    border: "none",
    borderRadius: "var(--radius-sm)",
    padding: "7px 10px",
    fontSize: "11px",
    cursor: "pointer",
    fontWeight: 600,
    background: "rgba(255, 255, 255, 0.04)",
    color: "var(--text-primary)",
  },
};
