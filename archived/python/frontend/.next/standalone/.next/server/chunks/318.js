((exports.id = 318),
  (exports.ids = [318]),
  (exports.modules = {
    7343: (e, t, r) => {
      (Promise.resolve().then(r.bind(r, 637)), Promise.resolve().then(r.t.bind(r, 9404, 23)));
    },
    1162: (e, t, r) => {
      (Promise.resolve().then(r.t.bind(r, 2994, 23)),
        Promise.resolve().then(r.t.bind(r, 6114, 23)),
        Promise.resolve().then(r.t.bind(r, 9727, 23)),
        Promise.resolve().then(r.t.bind(r, 9671, 23)),
        Promise.resolve().then(r.t.bind(r, 1868, 23)),
        Promise.resolve().then(r.t.bind(r, 4759, 23)));
    },
    1540: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => a });
      let a = (0, r(5709).Z)("download", [
        ["path", { d: "M12 15V3", key: "m9g1x1" }],
        ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
        ["path", { d: "m7 10 5 5 5-5", key: "brsn70" }],
      ]);
    },
    8932: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => a });
      let a = (0, r(5709).Z)("folder-open", [
        [
          "path",
          {
            d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
            key: "usdka0",
          },
        ],
      ]);
    },
    1405: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => a });
      let a = (0, r(5709).Z)("refresh-cw", [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }],
      ]);
    },
    165: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => a });
      let a = (0, r(5709).Z)("shield", [
        [
          "path",
          {
            d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
            key: "oel41y",
          },
        ],
      ]);
    },
    413: (e, t, r) => {
      "use strict";
      r.d(t, { Z: () => a });
      let a = (0, r(5709).Z)("square-terminal", [
        ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
        ["path", { d: "M11 13h4", key: "1p7l4v" }],
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
      ]);
    },
    8790: (e, t, r) => {
      "use strict";
      function a() {}
      async function n(e) {
        try {
          return await e.json();
        } catch {
          return {};
        }
      }
      async function s(e) {
        let t = await fetch(
            (function (e) {
              if (e.startsWith("http://") || e.startsWith("https://")) return e;
              let t = e.startsWith("/") ? e : `/${e}`;
              return `${(function () {
                let e = process.env.NEXT_PUBLIC_LADA_API_BASE_URL;
                return e && e.trim() ? e.trim().replace(/\/+$/, "") : "http://127.0.0.1:5000";
              })()}${t}`;
            })("/auth/login"),
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Request-ID": (function (e = "web") {
                  let t = e.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase() || "web",
                    r = Math.random().toString(36).slice(2, 10);
                  return `${t}-${Date.now()}-${r}`;
                })("http"),
              },
              body: JSON.stringify({ password: e }),
            },
          ),
          r = await n(t);
        if (!t.ok) throw Error(String(r.detail || r.error || "Login failed"));
        let a = String(r.token || "");
        if (!a) throw Error("Login succeeded but no token was returned.");
        return a;
      }
      async function i(e, t = {}) {
        throw Error("You are not authenticated. Please log in.");
      }
      r.d(t, { SH: () => i, YL: () => s, tp: () => a });
    },
    8666: (e, t, r) => {
      "use strict";
      r.d(t, { Bc: () => c, K4: () => d, Un: () => h, ii: () => l, re: () => n, wC: () => o });
      var a = r(8790);
      class n extends Error {
        constructor(e, t) {
          (super(e), (this.name = "RemoteApiError"), (this.status = t));
        }
      }
      async function s(e) {
        try {
          return await e.json();
        } catch {
          return {};
        }
      }
      function i(e, t, r) {
        return new n(String(e.detail || e.error || t), r);
      }
      async function o() {
        let e = await (0, a.SH)("/remote/status"),
          t = await s(e);
        if (!e.ok) throw i(t, "Could not load remote status", e.status);
        return {
          enabled: !!t.enabled,
          downloads_enabled: !!t.downloads_enabled,
          dangerous_enabled: !!t.dangerous_enabled,
          allowed_roots: Array.isArray(t.allowed_roots)
            ? t.allowed_roots.map((e) => String(e))
            : [],
          max_download_mb: Number(t.max_download_mb || 0),
          command_rpm: Number(t.command_rpm || 0),
          files_rpm: Number(t.files_rpm || 0),
          download_rpm: Number(t.download_rpm || 0),
          current_path: String(t.current_path || ""),
          request_id: String(t.request_id || ""),
        };
      }
      async function l(e = !1) {
        let t = new URLSearchParams({ deep_check: e ? "true" : "false" }),
          r = await (0, a.SH)(`/rollout/status?${t.toString()}`),
          n = await s(r);
        if (!r.ok) throw i(n, "Could not load rollout status", r.status);
        let o = n.remote || {},
          l = n.funnel || {},
          d = n.readiness || {};
        return {
          request_id: String(n.request_id || ""),
          env_name: String(n.env_name || ""),
          rollout_stage: String(n.rollout_stage || ""),
          remote: {
            control_enabled: !!o.control_enabled,
            downloads_enabled: !!o.downloads_enabled,
            dangerous_enabled: !!o.dangerous_enabled,
            allowlist_enforced: !!o.allowlist_enforced,
          },
          funnel: {
            enabled: !!l.enabled,
            binary_found: !!l.binary_found,
            deep_checked: !!l.deep_checked,
            status: String(l.status || "unknown"),
            connected: !!l.connected,
            dns_name: String(l.dns_name || ""),
            public_url: String(l.public_url || ""),
          },
          readiness: {
            ready: !!d.ready,
            blockers: Array.isArray(d.blockers) ? d.blockers.map((e) => String(e)) : [],
          },
        };
      }
      async function d(e, t = 1, r = 100) {
        let n = new URLSearchParams({ path: e, page: String(t), page_size: String(r) }),
          o = await (0, a.SH)(`/remote/files?${n.toString()}`),
          l = await s(o);
        if (!o.ok) throw i(l, "Could not load remote files", o.status);
        let d = Array.isArray(l.entries) ? l.entries : [],
          c = Array.isArray(l.breadcrumbs) ? l.breadcrumbs : [];
        return {
          path: String(l.path || e),
          parent: String(l.parent || ""),
          entries: d,
          breadcrumbs: c,
        };
      }
      async function c(e) {
        let t = await (0, a.SH)("/remote/command", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ command: e }),
          }),
          r = await s(t);
        if (!t.ok) throw i(r, "Remote command failed", t.status);
        return {
          response: String(r.response || "Command executed."),
          engine: String(r.engine || "unknown"),
          request_id: String(r.request_id || ""),
        };
      }
      async function h(e) {
        let t = await (0, a.SH)(`/remote/download?path=${encodeURIComponent(e)}`);
        if (!t.ok) throw i(await s(t), "Download failed", t.status);
        let r = (t.headers.get("content-disposition") || "").match(/filename="?([^";]+)"?/i);
        return {
          filename: r ? r[1] : e.split(/[\\/]/).pop() || "download.bin",
          blob: await t.blob(),
        };
      }
    },
    1223: (e, t, r) => {
      "use strict";
      r.d(t, { cn: () => s });
      var a = r(1135),
        n = r(1009);
      function s(...e) {
        return (0, n.m6)((0, a.W)(e));
      }
    },
    2029: (e, t, r) => {
      "use strict";
      (r.r(t), r.d(t, { default: () => p, metadata: () => f }));
      var a = r(9510),
        n = r(1322),
        s = r.n(n),
        i = r(9176),
        o = r.n(i),
        l = r(4056),
        d = r.n(l),
        c = r(7371),
        h = r(1242),
        u = r(3698),
        m = r(5535),
        x = r(7612);
      r(5023);
      let f = {
        title: "LADA - Language Agnostic Digital Assistant",
        description: "AI-powered desktop assistant with multi-provider support",
      };
      function p({ children: e }) {
        return a.jsx("html", {
          lang: "en",
          className: `${s().variable} ${o().variable} ${d().variable}`,
          children: (0, a.jsxs)("body", {
            className: "min-h-screen flex bg-[var(--bg)] text-[var(--text)]",
            children: [
              (0, a.jsxs)("aside", {
                className:
                  "hidden md:flex w-[72px] flex-col items-center py-4 gap-3 border-r border-[var(--border)]/70 bg-[linear-gradient(180deg,rgba(18,25,35,.96)_0%,rgba(15,21,30,.96)_100%)] shadow-[8px_0_24px_rgba(0,0,0,.28)]",
                children: [
                  a.jsx(c.default, {
                    href: "/",
                    className:
                      "mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] text-white font-bold text-sm shadow-[0_8px_18px_rgba(16,163,127,.3)]",
                    children: "L",
                  }),
                  a.jsx(c.default, {
                    href: "/",
                    className:
                      "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                    title: "Chat",
                    children: a.jsx(h.Z, { className: "w-5 h-5" }),
                  }),
                  a.jsx(c.default, {
                    href: "/models",
                    className:
                      "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                    title: "Models",
                    children: a.jsx(u.Z, { className: "w-5 h-5" }),
                  }),
                  a.jsx(c.default, {
                    href: "/remote",
                    className:
                      "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                    title: "Remote",
                    children: a.jsx(m.Z, { className: "w-5 h-5" }),
                  }),
                  a.jsx("div", { className: "flex-1" }),
                  a.jsx(c.default, {
                    href: "/settings",
                    className:
                      "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                    title: "Settings",
                    children: a.jsx(x.Z, { className: "w-5 h-5" }),
                  }),
                ],
              }),
              (0, a.jsxs)("div", {
                className:
                  "md:hidden fixed top-0 left-0 right-0 h-14 border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(18,25,35,.9)_0%,rgba(16,22,31,.84)_100%)] backdrop-blur flex items-center justify-between px-4 z-50",
                children: [
                  (0, a.jsxs)(c.default, {
                    href: "/",
                    className: "flex items-center gap-2 text-lg",
                    children: [
                      a.jsx("span", {
                        className:
                          "w-8 h-8 rounded-lg bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] flex items-center justify-center text-white text-sm shadow-[0_6px_16px_rgba(16,163,127,.25)]",
                        children: "L",
                      }),
                      a.jsx("span", {
                        className: "text-[var(--text)] font-semibold tracking-[0.01em]",
                        children: "LADA",
                      }),
                    ],
                  }),
                  (0, a.jsxs)("div", {
                    className: "flex items-center gap-2",
                    children: [
                      a.jsx(c.default, {
                        href: "/",
                        className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                        children: a.jsx(h.Z, { className: "w-5 h-5" }),
                      }),
                      a.jsx(c.default, {
                        href: "/models",
                        className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                        children: a.jsx(u.Z, { className: "w-5 h-5" }),
                      }),
                      a.jsx(c.default, {
                        href: "/remote",
                        className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                        children: a.jsx(m.Z, { className: "w-5 h-5" }),
                      }),
                      a.jsx(c.default, {
                        href: "/settings",
                        className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                        children: a.jsx(x.Z, { className: "w-5 h-5" }),
                      }),
                    ],
                  }),
                ],
              }),
              a.jsx("main", { className: "flex-1 flex flex-col md:pt-0 pt-14", children: e }),
            ],
          }),
        });
      }
    },
    5023: () => {},
  }));
