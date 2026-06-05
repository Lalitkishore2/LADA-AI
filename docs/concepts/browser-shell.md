---
summary: "Conceptual overview of LADA's Tauri-based agentic browser shell, WS IPC actions, and passive DOM context memory."
read_when:
  - Working on front-end browser integration or DOM automation
  - Implementing new agent interaction capabilities
title: "Agentic Browser Shell"
---

# Agentic Browser Shell

LADA integrates a Tauri-based desktop Webview container (`packages/browser-shell`) that functions as an active agentic browser. Unlike legacy headful browser automation setups that spawn a separate Chromium instance via Selenium or Playwright, LADA hosts child webviews natively within its window boundaries.

This architecture enables zero-overhead, sub-millisecond DOM automation, secure credential sharing, and passive session memory tracking.

```
+-------------------------------------------------------------+
| LADA Tauri App Window                                       |
|                                                             |
|  +-----------------------+  +----------------------------+  |
|  | Copilot Sidecar       |  | Active Tab Webview         |  |
|  |                       |  | (Tauri Child Webview)      |  |
|  | - React 18 Frontend   |  |                            |  |
|  | - Lucide Icons        |  | Heuristics:                |  |
|  | - WS Controller       |  | - Click target selection   |  |
|  |                       |  | - Form fill & submit       |  |
|  +-----------+-----------+  +-------------+--------------+  |
|              |                            ^                 |
|              | WS Connection              |                 |
|              v                            |                 |
|      +---------------+                    |                 |
|      | Python Daemon |                    |                 |
|      | (AI Engine)   +--------------------+                 |
|      +---------------+   Tauri IPC (eval_on_webview)        |
|                                                             |
+-------------------------------------------------------------+
```

---

## 1. Native webview architecture

The browser shell utilizes Tauri v2 child webviews to load client sites. The Copilot Sidecar is written in React 18 and controls the layout of these webviews:

- **Logical Bounds Mapping**: The React sidebar measures the available screen space dynamically using `ResizeObserver` and positions/resizes the Tauri child webviews (`LogicalPosition`, `LogicalSize`) to overlay the viewport container cleanly.
- **Split Screen support**: Multiple child webviews can be aligned side-by-side to facilitate comparison tasks, with focus shifting programmatically as tabs are activated.
- **Clean Aesthetic**: Adhering to standard product specifications, the interface uses clean Lucide vectors (`lucide-react`) for navigation controls, status alerts, and settings indicators. All emoji icons are avoided to maintain a high-quality visual standard.

---

## 2. WebSocket IPC & DOM automation

DOM automation commands are streamed from the Python daemon (or remote orchestrator) over WebSocket to the Copilot Sidecar frontend, which translates them into Tauri webview executions:

1. **Automation Packet Ingestion**: The frontend handles the `automation_command` WS event. A command payload typically contains:
   ```json
   {
     "type": "automation_command",
     "data": {
       "action": "click",
       "target": "a, button, [role='button']",
       "value": null
     }
   }
   ```
2. **IPC Translation**: The React frontend translates this action into a Javascript execution string (e.g. searching the DOM tree using selector heuristics or picking matched elements).
3. **Execution**: React invokes the native Rust layer via `eval_on_webview` on the target webview:
   ```typescript
   wv.eval("document.querySelector('...').click();");
   ```

Actions are classified and run with custom heuristics:

- **`click`**: Focuses the matching target element and triggers native pointer events.
- **`fill`**: Sets values on textareas/inputs and dispatches standard input/change events to trigger framework listeners (React/Vue/etc.).
- **`scroll`**: Handles smooth viewport offsets programmatically.

---

## 3. Passive context-aware memory

To give the AI "sight" over what the user is browsing, LADA implements a passive background extraction loop:

- **10-Second Passive Loop**: Every 10 seconds, the frontend sends a background request to the active tab webview to extract the page text:
  ```javascript
  const pageText = document.body.innerText;
  ```
- **Context Synchronization**: The page content is packed into a `lada_passive_context` payload and synchronized with the session memory state.
- **Chat Injection**: When a user posts a message to the Copilot, the sidecar automatically bundles the latest passive context cache alongside the prompt, ensuring the AI model has instant access to relevant page details.

---

## 4. Security & safety boundaries

Direct DOM control is protected by strict safety limits:

- **Domain restriction**: Sensitive domains (such as banking platforms or identity portals) require manual whitelisting before automation commands are accepted.
- **Action Confirmation**: Destructive actions (like submitting form data or clicking checkout paths) prompt the operator with a confirmation banner inside the Copilot panel.
