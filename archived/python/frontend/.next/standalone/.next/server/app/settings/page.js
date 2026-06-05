(() => {
  var e = {};
  ((e.id = 938),
    (e.ids = [938]),
    (e.modules = {
      2934: (e) => {
        "use strict";
        e.exports = require("next/dist/client/components/action-async-storage.external.js");
      },
      4580: (e) => {
        "use strict";
        e.exports = require("next/dist/client/components/request-async-storage.external.js");
      },
      5869: (e) => {
        "use strict";
        e.exports = require("next/dist/client/components/static-generation-async-storage.external.js");
      },
      399: (e) => {
        "use strict";
        e.exports = require("next/dist/compiled/next-server/app-page.runtime.prod.js");
      },
      902: (e, t, a) => {
        "use strict";
        (a.r(t),
          a.d(t, {
            GlobalError: () => n.a,
            __next_app__: () => m,
            originalPathname: () => x,
            pages: () => c,
            routeModule: () => v,
            tree: () => o,
          }),
          a(5964),
          a(2029),
          a(5866));
        var r = a(3191),
          s = a(8716),
          l = a(7922),
          n = a.n(l),
          d = a(5231),
          i = {};
        for (let e in d)
          0 >
            [
              "default",
              "tree",
              "pages",
              "GlobalError",
              "originalPathname",
              "__next_app__",
              "routeModule",
            ].indexOf(e) && (i[e] = () => d[e]);
        a.d(t, i);
        let o = [
            "",
            {
              children: [
                "settings",
                {
                  children: [
                    "__PAGE__",
                    {},
                    {
                      page: [
                        () => Promise.resolve().then(a.bind(a, 5964)),
                        "c:\\lada ai\\frontend\\src\\app\\settings\\page.tsx",
                      ],
                    },
                  ],
                },
                {},
              ],
            },
            {
              layout: [
                () => Promise.resolve().then(a.bind(a, 2029)),
                "c:\\lada ai\\frontend\\src\\app\\layout.tsx",
              ],
              "not-found": [
                () => Promise.resolve().then(a.t.bind(a, 5866, 23)),
                "next/dist/client/components/not-found-error",
              ],
            },
          ],
          c = ["c:\\lada ai\\frontend\\src\\app\\settings\\page.tsx"],
          x = "/settings/page",
          m = { require: a, loadChunk: () => Promise.resolve() },
          v = new r.AppPageRouteModule({
            definition: {
              kind: s.x.APP_PAGE,
              page: "/settings/page",
              pathname: "/settings",
              bundlePath: "",
              filename: "",
              appPaths: [],
            },
            userland: { loaderTree: o },
          });
      },
      876: (e, t, a) => {
        Promise.resolve().then(a.bind(a, 6876));
      },
      9669: (e, t, a) => {
        "use strict";
        a.d(t, { Z: () => r });
        let r = (0, a(5709).Z)("circle-x", [
          ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
          ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
          ["path", { d: "m9 9 6 6", key: "z0biqf" }],
        ]);
      },
      3892: (e, t, a) => {
        "use strict";
        a.d(t, { Z: () => r });
        let r = (0, a(5709).Z)("server", [
          ["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2", key: "ngkwjq" }],
          ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2", key: "iecqi9" }],
          ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6", key: "16zg32" }],
          ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18", key: "nzw8ys" }],
        ]);
      },
      8091: (e, t, a) => {
        "use strict";
        a.d(t, { Z: () => r });
        let r = (0, a(5709).Z)("trash-2", [
          ["path", { d: "M10 11v6", key: "nco0om" }],
          ["path", { d: "M14 11v6", key: "outv1u" }],
          ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
          ["path", { d: "M3 6h18", key: "d0wm0j" }],
          ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
        ]);
      },
      6876: (e, t, a) => {
        "use strict";
        (a.r(t), a.d(t, { default: () => P }));
        var r = a(326),
          s = a(7577),
          l = a.n(s),
          n = a(9404),
          d = a.n(n);
        let i = 0;
        function o() {
          return ((i += 1), `${Date.now()}-${i}`);
        }
        var c = a(8790),
          x = a(8666),
          m = a(1223),
          v = a(5709);
        let h = (0, v.Z)("wifi", [
            ["path", { d: "M12 20h.01", key: "zekei9" }],
            ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
            ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
            ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
          ]),
          u = (0, v.Z)("wifi-off", [
            ["path", { d: "M12 20h.01", key: "zekei9" }],
            ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }],
            ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69", key: "1dl1wf" }],
            ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523", key: "4k23kn" }],
            ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643", key: "1grhjp" }],
            ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764", key: "z3jwby" }],
            ["path", { d: "m2 2 20 20", key: "1ooewy" }],
          ]);
        var p = a(3892),
          b = a(1405),
          g = a(6307),
          f = a(9669);
        let j = (0, v.Z)("gauge", [
            ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
            ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }],
          ]),
          y = (0, v.Z)("activity", [
            [
              "path",
              {
                d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
                key: "169zse",
              },
            ],
          ]),
          N = (0, v.Z)("settings-2", [
            ["path", { d: "M14 17H5", key: "gfn3mx" }],
            ["path", { d: "M19 7h-9", key: "6i9tg" }],
            ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
            ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }],
          ]);
        var w = a(8091),
          k = a(413),
          _ = a(8932),
          S = a(1540),
          C = a(165);
        function M({ title: e, icon: t, children: a, action: s }) {
          return (0, r.jsxs)("div", {
            className:
              "rounded-xl border border-[var(--border-color)] bg-[var(--surface)]/88 overflow-hidden",
            children: [
              (0, r.jsxs)("div", {
                className:
                  "flex items-center justify-between px-5 py-4 border-b border-[var(--border-color)]",
                children: [
                  (0, r.jsxs)("div", {
                    className: "flex items-center gap-3",
                    children: [
                      r.jsx("div", {
                        className:
                          "p-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border-color)]",
                        children: r.jsx(t, { className: "w-4 h-4 text-[var(--accent-hover)]" }),
                      }),
                      r.jsx("h2", { className: "font-semibold text-[var(--text)]", children: e }),
                    ],
                  }),
                  s,
                ],
              }),
              r.jsx("div", { className: "p-5", children: a }),
            ],
          });
        }
        function R({ label: e, value: t, subtext: a }) {
          return (0, r.jsxs)("div", {
            className:
              "p-4 rounded-lg bg-[var(--surface-2)]/65 border border-[var(--border-color)]",
            children: [
              r.jsx("div", { className: "text-xs text-[var(--text-faint)] mb-1", children: e }),
              r.jsx("div", { className: "text-lg font-mono text-[var(--text)]", children: t }),
              a &&
                r.jsx("div", { className: "text-xs text-[var(--text-dim)] mt-0.5", children: a }),
            ],
          });
        }
        function P() {
          let [e, t] = (0, s.useState)(!1),
            [a, n] = (0, s.useState)(),
            [i, v] = (0, s.useState)([]),
            [P, Z] = (0, s.useState)(null),
            [A, E] = (0, s.useState)(!1),
            [$, L] = (0, s.useState)(""),
            [q, D] = (0, s.useState)(!1),
            [z, O] = (0, s.useState)(!1),
            [F, U] = (0, s.useState)(""),
            [H, G] = (0, s.useState)(""),
            [B, T] = (0, s.useState)(!1),
            [I, K] = (0, s.useState)(0),
            [V, W] = (0, s.useState)(null),
            [X, Y] = (0, s.useState)(!1),
            [J, Q] = (0, s.useState)(""),
            [ee, et] = (0, s.useState)(!1),
            [ea, er] = (0, s.useState)("No remote command executed yet."),
            [es, el] = (0, s.useState)(""),
            [en, ed] = (0, s.useState)([]),
            [ei, eo] = (0, s.useState)([]),
            [ec, ex] = (0, s.useState)(""),
            [em, ev] = (0, s.useState)(!1),
            eh = l().useRef(null),
            eu = (0, s.useCallback)(async (e) => {
              let t = e.trim();
              if (!t) {
                (ed([]), eo([]));
                return;
              }
              ev(!0);
              try {
                let e = await (0, x.K4)(t);
                (ed(e.entries), eo(e.breadcrumbs), ex(e.parent), el(e.path));
              } catch (t) {
                if (t instanceof x.re && 401 === t.status) {
                  ((0, c.tp)(), O(!0), G("Session expired. Please log in again."));
                  return;
                }
                let e = t instanceof Error ? t.message : "Could not load remote files";
                (er(`Error: ${e}`), ed([]), eo([]));
              } finally {
                ev(!1);
              }
            }, []),
            ep = (0, s.useCallback)(async () => {
              Y(!0);
              try {
                let e = await (0, x.wC)();
                W(e);
                let t = e.current_path || e.allowed_roots[0] || "";
                (el(t), e.downloads_enabled && t ? await eu(t) : (ed([]), eo([])));
              } catch (t) {
                if (t instanceof x.re && 401 === t.status) {
                  ((0, c.tp)(), O(!0), G("Session expired. Please log in again."));
                  return;
                }
                let e = t instanceof Error ? t.message : "Could not load remote status";
                er(`Error: ${e}`);
              } finally {
                Y(!1);
              }
            }, [eu]),
            eb = (0, s.useCallback)(async () => {
              let e = J.trim();
              if (e && !ee) {
                (et(!0), er("Running command..."));
                try {
                  let t = await (0, x.Bc)(e);
                  er(`${t.response}

Engine: ${t.engine}`);
                } catch (t) {
                  if (t instanceof x.re && 401 === t.status) {
                    ((0, c.tp)(), O(!0), G("Session expired. Please log in again."));
                    return;
                  }
                  let e = t instanceof Error ? t.message : "Remote command failed";
                  er(`Error: ${e}`);
                } finally {
                  et(!1);
                }
              }
            }, [J, ee]),
            eg = (0, s.useCallback)(async (e) => {
              try {
                let t = await (0, x.Un)(e),
                  a = window.URL.createObjectURL(t.blob),
                  r = document.createElement("a");
                ((r.href = a),
                  (r.download = t.filename),
                  document.body.appendChild(r),
                  r.click(),
                  r.remove(),
                  window.URL.revokeObjectURL(a),
                  er(`Downloaded: ${t.filename}`));
              } catch (t) {
                if (t instanceof x.re && 401 === t.status) {
                  ((0, c.tp)(), O(!0), G("Session expired. Please log in again."));
                  return;
                }
                let e = t instanceof Error ? t.message : "Download failed";
                er(`Error: ${e}`);
              }
            }, []),
            ef = (0, s.useCallback)(() => {
              eh.current?.connected &&
                (D(!0), eh.current.send({ type: "system", id: o(), data: { action: "status" } }));
            }, []),
            ej = (0, s.useCallback)(async () => {
              let e = F.trim();
              if (e && !B) {
                (T(!0), G(""));
                try {
                  (await (0, c.YL)(e), O(!1), U(""), K((e) => e + 1));
                } catch (e) {
                  (G(e instanceof Error ? e.message : "Login failed"), O(!0));
                } finally {
                  T(!1);
                }
              }
            }, [B, F]),
            ey = (0, s.useCallback)(() => {
              eh.current?.connected &&
                (E(!0),
                L(""),
                eh.current.send({ type: "system", id: o(), data: { action: "clear_history" } }));
            }, []),
            eN = i.filter((e) => e.available).length,
            ew = i.length;
          return z
            ? r.jsx("div", {
                className: "flex min-h-screen items-center justify-center bg-[var(--bg)] px-4",
                children: (0, r.jsxs)("div", {
                  className:
                    "w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,.35)]",
                  children: [
                    r.jsx("h1", {
                      className: "text-xl font-semibold text-[var(--text)]",
                      children: "Sign in to LADA",
                    }),
                    r.jsx("p", {
                      className: "mt-2 text-sm text-[var(--text-dim)]",
                      children:
                        "Enter your LADA web password to access settings and remote controls.",
                    }),
                    r.jsx("input", {
                      type: "password",
                      value: F,
                      onChange: (e) => U(e.target.value),
                      onKeyDown: (e) => {
                        "Enter" === e.key && ej();
                      },
                      className:
                        "mt-4 w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                      placeholder: "LADA_WEB_PASSWORD",
                    }),
                    H && r.jsx("p", { className: "mt-3 text-sm text-red-300", children: H }),
                    r.jsx("button", {
                      onClick: () => {
                        ej();
                      },
                      disabled: B || !F.trim(),
                      className: (0, m.cn)(
                        "mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                        "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                      ),
                      children: B ? "Signing in..." : "Sign in",
                    }),
                  ],
                }),
              })
            : r.jsx("div", {
                className: "min-h-screen bg-[var(--bg)] p-6",
                children: (0, r.jsxs)("div", {
                  className: "max-w-4xl mx-auto",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "flex items-center justify-between mb-8",
                      children: [
                        (0, r.jsxs)("div", {
                          children: [
                            r.jsx("h1", {
                              className: "text-2xl font-bold text-[var(--text)] mb-2",
                              children: "Settings",
                            }),
                            r.jsx("p", {
                              className: "text-[var(--text-dim)]",
                              children: "System status, providers, and session management",
                            }),
                          ],
                        }),
                        r.jsx("div", {
                          className: (0, m.cn)(
                            "flex items-center gap-2 px-3 py-1.5 rounded-full text-sm",
                            e
                              ? "bg-[var(--accent-soft)] text-[var(--accent-hover)] border border-[var(--accent)]/30"
                              : "bg-red-500/10 text-red-400 border border-red-500/20",
                          ),
                          children: e
                            ? (0, r.jsxs)(r.Fragment, {
                                children: [
                                  r.jsx(h, { className: "w-4 h-4" }),
                                  r.jsx("span", { children: "Connected" }),
                                ],
                              })
                            : (0, r.jsxs)(r.Fragment, {
                                children: [
                                  r.jsx(u, { className: "w-4 h-4" }),
                                  r.jsx("span", { children: "Disconnected" }),
                                ],
                              }),
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className: "space-y-6",
                      children: [
                        (0, r.jsxs)(M, {
                          title: "Providers",
                          icon: p.Z,
                          action: (0, r.jsxs)("button", {
                            onClick: ef,
                            disabled: !e || q,
                            className: (0, m.cn)(
                              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all",
                              "text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]",
                              "disabled:opacity-50 disabled:cursor-not-allowed",
                            ),
                            children: [
                              r.jsx(b.Z, { className: (0, m.cn)("w-4 h-4", q && "animate-spin") }),
                              "Refresh",
                            ],
                          }),
                          children: [
                            (0, r.jsxs)("div", {
                              className:
                                "flex items-center gap-4 mb-4 pb-4 border-b border-[var(--border-color)]",
                              children: [
                                (0, r.jsxs)("div", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    r.jsx(g.Z, { className: "w-4 h-4 text-[var(--accent-hover)]" }),
                                    (0, r.jsxs)("span", {
                                      className: "text-sm text-[var(--text-dim)]",
                                      children: [
                                        r.jsx("span", { className: "font-medium", children: eN }),
                                        " available",
                                      ],
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)("div", {
                                  className: "flex items-center gap-2",
                                  children: [
                                    r.jsx(f.Z, { className: "w-4 h-4 text-red-400" }),
                                    (0, r.jsxs)("span", {
                                      className: "text-sm text-[var(--text-dim)]",
                                      children: [
                                        r.jsx("span", {
                                          className: "font-medium",
                                          children: ew - eN,
                                        }),
                                        " unavailable",
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            i.length > 0
                              ? r.jsx("div", {
                                  className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
                                  children: i.map((e) =>
                                    r.jsx(
                                      "div",
                                      {
                                        className: (0, m.cn)(
                                          "flex items-center justify-between p-3 rounded-lg border transition-colors",
                                          e.available
                                            ? "bg-[var(--surface-2)]/65 border-[var(--border-color)] hover:border-[var(--accent)]/45"
                                            : "bg-red-500/5 border-red-500/20",
                                        ),
                                        children: (0, r.jsxs)("div", {
                                          className: "flex items-center gap-2",
                                          children: [
                                            r.jsx("span", {
                                              className: (0, m.cn)(
                                                "w-2 h-2 rounded-full",
                                                e.available
                                                  ? "bg-[var(--accent-hover)] shadow-[0_0_8px_rgba(25,187,147,0.45)]"
                                                  : "bg-red-400 shadow-[0_0_8px_rgba(248,113,113,0.4)]",
                                              ),
                                            }),
                                            r.jsx("span", {
                                              className: "text-sm font-medium text-[var(--text)]",
                                              children: e.name,
                                            }),
                                          ],
                                        }),
                                      },
                                      e.name,
                                    ),
                                  ),
                                })
                              : r.jsx("p", {
                                  className: "text-sm text-[var(--text-faint)]",
                                  children: e
                                    ? "No provider data. Click Refresh."
                                    : "Connect to see providers.",
                                }),
                          ],
                        }),
                        r.jsx(M, {
                          title: "Rate Limits",
                          icon: j,
                          children: P?.rate_limiter
                            ? (0, r.jsxs)("div", {
                                className: "grid grid-cols-2 sm:grid-cols-4 gap-4",
                                children: [
                                  r.jsx(R, {
                                    label: "Requests",
                                    value: P.rate_limiter.requests_made ?? 0,
                                    subtext: P.rate_limiter.requests_limit
                                      ? `of ${P.rate_limiter.requests_limit}`
                                      : void 0,
                                  }),
                                  r.jsx(R, {
                                    label: "Tokens Used",
                                    value: (P.rate_limiter.tokens_used ?? 0).toLocaleString(),
                                  }),
                                  r.jsx(R, {
                                    label: "Token Limit",
                                    value: (P.rate_limiter.tokens_limit ?? 0).toLocaleString(),
                                  }),
                                  r.jsx(R, {
                                    label: "Resets At",
                                    value: P.rate_limiter.reset_at ?? "-",
                                  }),
                                ],
                              })
                            : r.jsx("p", {
                                className: "text-sm text-[var(--text-faint)]",
                                children: "No rate limit data available.",
                              }),
                        }),
                        r.jsx(M, {
                          title: "Session",
                          icon: y,
                          children: (0, r.jsxs)("div", {
                            className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
                            children: [
                              r.jsx(R, {
                                label: "Session ID",
                                value: a ? a.slice(0, 8) + "..." : "Not connected",
                              }),
                              r.jsx(R, {
                                label: "Uptime",
                                value: (function (e) {
                                  if (!e) return "-";
                                  let t = Math.floor(e / 3600),
                                    a = Math.floor((e % 3600) / 60),
                                    r = Math.floor(e % 60);
                                  return t > 0
                                    ? `${t}h ${a}m ${r}s`
                                    : a > 0
                                      ? `${a}m ${r}s`
                                      : `${r}s`;
                                })(P?.uptime),
                              }),
                              r.jsx(R, {
                                label: "Active Connections",
                                value: P?.ws_connections ?? "-",
                              }),
                            ],
                          }),
                        }),
                        (0, r.jsxs)(M, {
                          title: "Actions",
                          icon: N,
                          children: [
                            (0, r.jsxs)("div", {
                              className: "flex items-center justify-between",
                              children: [
                                (0, r.jsxs)("div", {
                                  children: [
                                    r.jsx("div", {
                                      className: "text-sm font-medium text-[var(--text)]",
                                      children: "Clear Conversation History",
                                    }),
                                    r.jsx("p", {
                                      className: "text-xs text-[var(--text-faint)] mt-0.5",
                                      children: "Remove all messages from the current session",
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)("button", {
                                  onClick: ey,
                                  disabled: !e || A,
                                  className: (0, m.cn)(
                                    "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                                    "bg-red-500/10 text-red-400 border border-red-500/20",
                                    "hover:bg-red-500/20 hover:border-red-500/30",
                                    "disabled:opacity-50 disabled:cursor-not-allowed",
                                  ),
                                  children: [
                                    r.jsx(w.Z, { className: "w-4 h-4" }),
                                    A ? "Clearing..." : "Clear History",
                                  ],
                                }),
                              ],
                            }),
                            $ &&
                              (0, r.jsxs)("div", {
                                className:
                                  "mt-4 flex items-center gap-2 text-sm text-[var(--accent-hover)]",
                                children: [r.jsx(g.Z, { className: "w-4 h-4" }), $],
                              }),
                          ],
                        }),
                        r.jsx(M, {
                          title: "Remote Access",
                          icon: k.Z,
                          action: (0, r.jsxs)("div", {
                            className: "flex items-center gap-2",
                            children: [
                              r.jsx(d(), {
                                href: "/remote",
                                className: (0, m.cn)(
                                  "rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-sm text-[var(--text-dim)] transition-all",
                                  "hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
                                ),
                                children: "Open page",
                              }),
                              (0, r.jsxs)("button", {
                                onClick: () => {
                                  ep();
                                },
                                disabled: !e || X,
                                className: (0, m.cn)(
                                  "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all",
                                  "text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]",
                                  "disabled:opacity-50 disabled:cursor-not-allowed",
                                ),
                                children: [
                                  r.jsx(b.Z, {
                                    className: (0, m.cn)("w-4 h-4", X && "animate-spin"),
                                  }),
                                  "Refresh",
                                ],
                              }),
                            ],
                          }),
                          children: (0, r.jsxs)("div", {
                            className: "space-y-4",
                            children: [
                              (0, r.jsxs)("div", {
                                className:
                                  "flex flex-wrap items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/60 p-3",
                                children: [
                                  r.jsx("span", {
                                    className: (0, m.cn)(
                                      "h-2.5 w-2.5 rounded-full",
                                      V?.enabled ? "bg-[var(--accent-hover)]" : "bg-red-400",
                                    ),
                                  }),
                                  (0, r.jsxs)("span", {
                                    className: "text-sm text-[var(--text-dim)]",
                                    children: [
                                      "Remote control: ",
                                      r.jsx("span", {
                                        className: "font-medium text-[var(--text)]",
                                        children: V?.enabled ? "ON" : "OFF",
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)("span", {
                                    className: "text-sm text-[var(--text-dim)]",
                                    children: [
                                      "Files: ",
                                      r.jsx("span", {
                                        className: "font-medium text-[var(--text)]",
                                        children: V?.downloads_enabled ? "ON" : "OFF",
                                      }),
                                    ],
                                  }),
                                  (0, r.jsxs)("span", {
                                    className: "text-xs text-[var(--text-faint)]",
                                    children: ["Max download: ", V?.max_download_mb ?? 0, " MB"],
                                  }),
                                ],
                              }),
                              (0, r.jsxs)("div", {
                                children: [
                                  r.jsx("div", {
                                    className: "mb-2 text-sm font-medium text-[var(--text)]",
                                    children: "Run Remote Command",
                                  }),
                                  (0, r.jsxs)("div", {
                                    className: "flex gap-2",
                                    children: [
                                      r.jsx("input", {
                                        value: J,
                                        onChange: (e) => Q(e.target.value),
                                        className:
                                          "flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                                        placeholder: "open notepad",
                                        disabled: !V?.enabled,
                                      }),
                                      r.jsx("button", {
                                        onClick: () => {
                                          eb();
                                        },
                                        disabled: !V?.enabled || ee || !J.trim(),
                                        className: (0, m.cn)(
                                          "rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                                          "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                                          "disabled:cursor-not-allowed disabled:opacity-60",
                                        ),
                                        children: ee ? "Running..." : "Run",
                                      }),
                                    ],
                                  }),
                                  r.jsx("pre", {
                                    className:
                                      "mt-2 max-h-40 overflow-auto rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/55 p-3 text-xs text-[var(--text-dim)] whitespace-pre-wrap",
                                    children: ea,
                                  }),
                                ],
                              }),
                              (0, r.jsxs)("div", {
                                children: [
                                  r.jsx("div", {
                                    className: "mb-2 text-sm font-medium text-[var(--text)]",
                                    children: "Remote Files",
                                  }),
                                  (0, r.jsxs)("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: [
                                      r.jsx("select", {
                                        value: es,
                                        onChange: (e) => {
                                          let t = e.target.value;
                                          (el(t), eu(t));
                                        },
                                        className:
                                          "min-w-[220px] rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)]",
                                        disabled:
                                          !V?.downloads_enabled || !V?.allowed_roots?.length,
                                        children: (V?.allowed_roots || []).map((e) =>
                                          r.jsx("option", { value: e, children: e }, e),
                                        ),
                                      }),
                                      r.jsx("button", {
                                        onClick: () => {
                                          ec && eu(ec);
                                        },
                                        disabled: !V?.downloads_enabled || !ec,
                                        className:
                                          "rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text-dim)] hover:text-[var(--text)] disabled:opacity-50",
                                        children: "Up",
                                      }),
                                      r.jsx("button", {
                                        onClick: () => {
                                          es && eu(es);
                                        },
                                        disabled: !V?.downloads_enabled || !es,
                                        className:
                                          "rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text-dim)] hover:text-[var(--text)] disabled:opacity-50",
                                        children: "Open",
                                      }),
                                    ],
                                  }),
                                  ei.length > 0 &&
                                    r.jsx("div", {
                                      className:
                                        "mt-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]",
                                      children: ei.map((e, t) =>
                                        r.jsx(
                                          "button",
                                          {
                                            onClick: () => {
                                              eu(e.path);
                                            },
                                            className: (0, m.cn)(
                                              "rounded-full border px-2 py-0.5",
                                              e.is_root
                                                ? "border-[var(--accent)] text-[var(--accent-hover)]"
                                                : "border-[var(--border-color)] text-[var(--text-dim)] hover:text-[var(--text)]",
                                            ),
                                            children: e.name,
                                          },
                                          `${e.path}-${t}`,
                                        ),
                                      ),
                                    }),
                                  r.jsx("div", {
                                    className:
                                      "mt-3 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/55",
                                    children: em
                                      ? r.jsx("div", {
                                          className: "p-3 text-sm text-[var(--text-dim)]",
                                          children: "Loading...",
                                        })
                                      : en.length > 0
                                        ? en.map((e) =>
                                            (0, r.jsxs)(
                                              "div",
                                              {
                                                className:
                                                  "flex items-center justify-between gap-3 border-b border-[var(--border-color)] p-3 last:border-b-0",
                                                children: [
                                                  (0, r.jsxs)("button", {
                                                    onClick: () => {
                                                      e.is_dir ? eu(e.path) : eg(e.path);
                                                    },
                                                    className:
                                                      "flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent-hover)]",
                                                    children: [
                                                      r.jsx(_.Z, { className: "h-4 w-4" }),
                                                      e.name,
                                                    ],
                                                  }),
                                                  !e.is_dir &&
                                                    (0, r.jsxs)("button", {
                                                      onClick: () => {
                                                        eg(e.path);
                                                      },
                                                      className:
                                                        "flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2 py-1 text-xs text-[var(--text-dim)] hover:text-[var(--text)]",
                                                      children: [
                                                        r.jsx(S.Z, { className: "h-3.5 w-3.5" }),
                                                        "Download",
                                                      ],
                                                    }),
                                                ],
                                              },
                                              e.path,
                                            ),
                                          )
                                        : r.jsx("div", {
                                            className: "p-3 text-sm text-[var(--text-faint)]",
                                            children: "No files loaded.",
                                          }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        (0, r.jsxs)("div", {
                          className:
                            "flex items-start gap-3 p-4 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent)]/30",
                          children: [
                            r.jsx(C.Z, {
                              className: "w-5 h-5 text-[var(--accent-hover)] flex-shrink-0 mt-0.5",
                            }),
                            (0, r.jsxs)("div", {
                              children: [
                                (0, r.jsxs)("p", {
                                  className: "text-sm text-[var(--text-dim)]",
                                  children: [
                                    "All API keys and credentials are stored locally in your ",
                                    r.jsx("code", {
                                      className:
                                        "text-xs bg-[var(--surface-2)] px-1.5 py-0.5 rounded border border-[var(--border-color)]",
                                      children: ".env",
                                    }),
                                    " file.",
                                  ],
                                }),
                                r.jsx("p", {
                                  className: "text-xs text-[var(--text-faint)] mt-1",
                                  children:
                                    "LADA never sends your credentials to external servers.",
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              });
        }
      },
      5964: (e, t, a) => {
        "use strict";
        (a.r(t), a.d(t, { default: () => r }));
        let r = (0, a(8570).createProxy)(
          String.raw`c:\lada ai\frontend\src\app\settings\page.tsx#default`,
        );
      },
    }));
  var t = require("../../webpack-runtime.js");
  t.C(e);
  var a = (e) => t((t.s = e)),
    r = t.X(0, [440, 14, 318], () => a(902));
  module.exports = r;
})();
