(() => {
  var e = {};
  ((e.id = 571),
    (e.ids = [571]),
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
      6357: (e, t, a) => {
        "use strict";
        (a.r(t),
          a.d(t, {
            GlobalError: () => l.a,
            __next_app__: () => m,
            originalPathname: () => x,
            pages: () => c,
            routeModule: () => u,
            tree: () => i,
          }),
          a(3972),
          a(2029),
          a(5866));
        var r = a(3191),
          s = a(8716),
          n = a(7922),
          l = a.n(n),
          d = a(5231),
          o = {};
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
            ].indexOf(e) && (o[e] = () => d[e]);
        a.d(t, o);
        let i = [
            "",
            {
              children: [
                "remote",
                {
                  children: [
                    "__PAGE__",
                    {},
                    {
                      page: [
                        () => Promise.resolve().then(a.bind(a, 3972)),
                        "c:\\lada ai\\frontend\\src\\app\\remote\\page.tsx",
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
          c = ["c:\\lada ai\\frontend\\src\\app\\remote\\page.tsx"],
          x = "/remote/page",
          m = { require: a, loadChunk: () => Promise.resolve() },
          u = new r.AppPageRouteModule({
            definition: {
              kind: s.x.APP_PAGE,
              page: "/remote/page",
              pathname: "/remote",
              bundlePath: "",
              filename: "",
              appPaths: [],
            },
            userland: { loaderTree: i },
          });
      },
      1451: (e, t, a) => {
        Promise.resolve().then(a.bind(a, 6330));
      },
      949: (e, t, a) => {
        "use strict";
        a.d(t, { Z: () => r });
        let r = (0, a(5709).Z)("triangle-alert", [
          [
            "path",
            {
              d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
              key: "wmoenq",
            },
          ],
          ["path", { d: "M12 9v4", key: "juzpu7" }],
          ["path", { d: "M12 17h.01", key: "p32p05" }],
        ]);
      },
      6330: (e, t, a) => {
        "use strict";
        (a.r(t), a.d(t, { default: () => f }));
        var r = a(326),
          s = a(7577),
          n = a(8790),
          l = a(8666),
          d = a(1223),
          o = a(5709);
        let i = (0, o.Z)("key-round", [
          [
            "path",
            {
              d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
              key: "1s6t7t",
            },
          ],
          ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }],
        ]);
        var c = a(1405),
          x = a(6307),
          m = a(949),
          u = a(413),
          p = a(8932);
        let v = (0, o.Z)("arrow-left", [
          ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
          ["path", { d: "M19 12H5", key: "x3x0zl" }],
        ]);
        var b = a(1540),
          h = a(165);
        function f() {
          let [e, t] = (0, s.useState)(!1),
            [a, o] = (0, s.useState)(""),
            [f, g] = (0, s.useState)(""),
            [j, w] = (0, s.useState)(!1),
            [N, y] = (0, s.useState)(null),
            [_, k] = (0, s.useState)(null),
            [C, S] = (0, s.useState)(!1),
            [R, P] = (0, s.useState)(""),
            [E, q] = (0, s.useState)(!1),
            [$, Z] = (0, s.useState)("No remote command executed yet."),
            [A, D] = (0, s.useState)(""),
            [L, M] = (0, s.useState)([]),
            [O, F] = (0, s.useState)([]),
            [U, G] = (0, s.useState)(""),
            [z, B] = (0, s.useState)(!1),
            I = (0, s.useCallback)((e) => {
              ((0, n.tp)(), t(!0), g(e));
            }, []),
            K = (0, s.useCallback)(
              async (e) => {
                let t = e.trim();
                if (!t) {
                  (M([]), F([]));
                  return;
                }
                B(!0);
                try {
                  let e = await (0, l.K4)(t);
                  (M(e.entries), F(e.breadcrumbs), G(e.parent), D(e.path));
                } catch (t) {
                  if (t instanceof l.re && 401 === t.status) {
                    I("Session expired. Please sign in again.");
                    return;
                  }
                  let e = t instanceof Error ? t.message : "Could not load remote files";
                  (Z(`Error: ${e}`), M([]), F([]));
                } finally {
                  B(!1);
                }
              },
              [I],
            ),
            W = (0, s.useCallback)(
              async (e = !1) => {
                S(!0);
                try {
                  let [t, a] = await Promise.all([(0, l.wC)(), (0, l.ii)(e)]);
                  (y(t), k(a));
                  let r = t.current_path || t.allowed_roots[0] || "";
                  (D(r), t.downloads_enabled && r ? await K(r) : (M([]), F([])));
                } catch (t) {
                  if (t instanceof l.re && 401 === t.status) {
                    I("Session expired. Please sign in again.");
                    return;
                  }
                  let e = t instanceof Error ? t.message : "Could not load remote status";
                  Z(`Error: ${e}`);
                } finally {
                  S(!1);
                }
              },
              [K, I],
            ),
            H = (0, s.useCallback)(async () => {
              let e = R.trim();
              if (e && !E) {
                (q(!0), Z("Running command..."));
                try {
                  let t = await (0, l.Bc)(e),
                    a = t.request_id || N?.request_id || "";
                  Z(`${t.response}

Engine: ${t.engine}${
                    a
                      ? `
Request ID: ${a}`
                      : ""
                  }`);
                } catch (t) {
                  if (t instanceof l.re && 401 === t.status) {
                    I("Session expired. Please sign in again.");
                    return;
                  }
                  let e = t instanceof Error ? t.message : "Remote command failed";
                  Z(`Error: ${e}`);
                } finally {
                  q(!1);
                }
              }
            }, [R, E, N?.request_id, I]),
            T = (0, s.useCallback)(
              async (e) => {
                try {
                  let t = await (0, l.Un)(e),
                    a = window.URL.createObjectURL(t.blob),
                    r = document.createElement("a");
                  ((r.href = a),
                    (r.download = t.filename),
                    document.body.appendChild(r),
                    r.click(),
                    r.remove(),
                    window.URL.revokeObjectURL(a),
                    Z(`Downloaded: ${t.filename}`));
                } catch (t) {
                  if (t instanceof l.re && 401 === t.status) {
                    I("Session expired. Please sign in again.");
                    return;
                  }
                  let e = t instanceof Error ? t.message : "Download failed";
                  Z(`Error: ${e}`);
                }
              },
              [I],
            ),
            V = (0, s.useCallback)(async () => {
              let e = a.trim();
              if (e && !j) {
                (w(!0), g(""));
                try {
                  (await (0, n.YL)(e), t(!1), o(""), await W());
                } catch (e) {
                  (g(e instanceof Error ? e.message : "Login failed"), t(!0));
                } finally {
                  w(!1);
                }
              }
            }, [j, a, W]);
          return e
            ? r.jsx("div", {
                className: "flex min-h-screen items-center justify-center bg-[var(--bg)] px-4",
                children: (0, r.jsxs)("div", {
                  className:
                    "w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,.35)]",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "mb-3 flex items-center gap-2 text-[var(--text)]",
                      children: [
                        r.jsx(i, { className: "h-5 w-5 text-[var(--accent-hover)]" }),
                        r.jsx("h1", {
                          className: "text-xl font-semibold",
                          children: "Sign in to Remote Control",
                        }),
                      ],
                    }),
                    r.jsx("p", {
                      className: "text-sm text-[var(--text-dim)]",
                      children: "Enter your LADA web password to access remote commands and files.",
                    }),
                    r.jsx("input", {
                      type: "password",
                      value: a,
                      onChange: (e) => o(e.target.value),
                      onKeyDown: (e) => {
                        "Enter" === e.key && V();
                      },
                      className:
                        "mt-4 w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                      placeholder: "LADA_WEB_PASSWORD",
                    }),
                    f && r.jsx("p", { className: "mt-3 text-sm text-red-300", children: f }),
                    r.jsx("button", {
                      onClick: () => {
                        V();
                      },
                      disabled: j || !a.trim(),
                      className: (0, d.cn)(
                        "mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                        "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                      ),
                      children: j ? "Signing in..." : "Sign in",
                    }),
                  ],
                }),
              })
            : r.jsx("div", {
                className: "min-h-screen bg-[var(--bg)] p-6",
                children: (0, r.jsxs)("div", {
                  className: "mx-auto max-w-5xl",
                  children: [
                    (0, r.jsxs)("div", {
                      className: "mb-6 flex items-center justify-between gap-3",
                      children: [
                        (0, r.jsxs)("div", {
                          children: [
                            r.jsx("h1", {
                              className: "text-2xl font-bold text-[var(--text)]",
                              children: "Remote Control",
                            }),
                            r.jsx("p", {
                              className: "text-sm text-[var(--text-dim)]",
                              children:
                                "Run safe remote commands and browse/download allowed files.",
                            }),
                          ],
                        }),
                        (0, r.jsxs)("button", {
                          onClick: () => {
                            W(!1);
                          },
                          disabled: C,
                          className: (0, d.cn)(
                            "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all",
                            "text-[var(--text-dim)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
                            "disabled:cursor-not-allowed disabled:opacity-50",
                          ),
                          children: [
                            r.jsx(c.Z, { className: (0, d.cn)("h-4 w-4", C && "animate-spin") }),
                            "Refresh",
                          ],
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className:
                        "rounded-xl border border-[var(--border-color)] bg-[var(--surface)]/88 p-5",
                      children: [
                        (0, r.jsxs)("div", {
                          className:
                            "mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/60 p-3",
                          children: [
                            r.jsx("span", {
                              className: (0, d.cn)(
                                "h-2.5 w-2.5 rounded-full",
                                N?.enabled ? "bg-[var(--accent-hover)]" : "bg-red-400",
                              ),
                            }),
                            (0, r.jsxs)("span", {
                              className: "text-sm text-[var(--text-dim)]",
                              children: [
                                "Remote control:",
                                " ",
                                r.jsx("span", {
                                  className: "font-medium text-[var(--text)]",
                                  children: N?.enabled ? "ON" : "OFF",
                                }),
                              ],
                            }),
                            (0, r.jsxs)("span", {
                              className: "text-sm text-[var(--text-dim)]",
                              children: [
                                "Files:",
                                " ",
                                r.jsx("span", {
                                  className: "font-medium text-[var(--text)]",
                                  children: N?.downloads_enabled ? "ON" : "OFF",
                                }),
                              ],
                            }),
                            (0, r.jsxs)("span", {
                              className: "text-xs text-[var(--text-faint)]",
                              children: ["Max download: ", N?.max_download_mb ?? 0, " MB"],
                            }),
                            N?.request_id &&
                              r.jsx("span", {
                                className:
                                  "rounded-full border border-[var(--border-color)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-faint)]",
                                children: N.request_id,
                              }),
                          ],
                        }),
                        (0, r.jsxs)("div", {
                          className:
                            "mb-5 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/45 p-4",
                          children: [
                            (0, r.jsxs)("div", {
                              className: "mb-3 flex items-center justify-between gap-3",
                              children: [
                                (0, r.jsxs)("div", {
                                  children: [
                                    r.jsx("div", {
                                      className:
                                        "text-xs uppercase tracking-[0.08em] text-[var(--text-faint)]",
                                      children: "Rollout status",
                                    }),
                                    (0, r.jsxs)("div", {
                                      className:
                                        "mt-1 flex items-center gap-2 text-sm text-[var(--text-dim)]",
                                      children: [
                                        _?.readiness.ready
                                          ? r.jsx(x.Z, {
                                              className: "h-4 w-4 text-[var(--accent-hover)]",
                                            })
                                          : r.jsx(m.Z, { className: "h-4 w-4 text-amber-400" }),
                                        "Stage:",
                                        r.jsx("span", {
                                          className: "font-semibold text-[var(--text)]",
                                          children: _?.rollout_stage || "unknown",
                                        }),
                                        (0, r.jsxs)("span", {
                                          className: "text-[var(--text-faint)]",
                                          children: ["env: ", _?.env_name || "n/a"],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                r.jsx("button", {
                                  onClick: () => {
                                    W(!0);
                                  },
                                  disabled: C,
                                  className: (0, d.cn)(
                                    "rounded-lg border border-[var(--border-color)] px-3 py-1.5 text-xs transition-all",
                                    "text-[var(--text-dim)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]",
                                    "disabled:cursor-not-allowed disabled:opacity-50",
                                  ),
                                  children: "Deep check",
                                }),
                              ],
                            }),
                            (0, r.jsxs)("div", {
                              className: "grid gap-2 text-xs text-[var(--text-dim)] md:grid-cols-2",
                              children: [
                                (0, r.jsxs)("div", {
                                  children: [
                                    "Funnel status:",
                                    " ",
                                    r.jsx("span", {
                                      className: "font-medium text-[var(--text)]",
                                      children: _?.funnel.status || "unknown",
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)("div", {
                                  children: [
                                    "Connected:",
                                    " ",
                                    r.jsx("span", {
                                      className: "font-medium text-[var(--text)]",
                                      children: _?.funnel.connected ? "yes" : "no",
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)("div", {
                                  children: [
                                    "Remote policy:",
                                    " ",
                                    r.jsx("span", {
                                      className: "font-medium text-[var(--text)]",
                                      children: _?.remote.allowlist_enforced
                                        ? "allowlist"
                                        : "blocklist",
                                    }),
                                  ],
                                }),
                                (0, r.jsxs)("div", {
                                  children: [
                                    "Remote enabled:",
                                    " ",
                                    r.jsx("span", {
                                      className: "font-medium text-[var(--text)]",
                                      children:
                                        _?.remote.control_enabled || _?.remote.downloads_enabled
                                          ? "yes"
                                          : "no",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            _?.funnel.public_url &&
                              r.jsx("div", {
                                className:
                                  "mt-2 rounded-md border border-[var(--border-color)] bg-[var(--surface-2)] px-2 py-1 font-mono text-[11px] text-[var(--text-faint)]",
                                children: _.funnel.public_url,
                              }),
                            _ &&
                              !_.readiness.ready &&
                              _.readiness.blockers.length > 0 &&
                              r.jsx("ul", {
                                className:
                                  "mt-3 list-disc space-y-1 pl-5 text-xs text-amber-200/90",
                                children: _.readiness.blockers.map((e, t) =>
                                  r.jsx("li", { children: e }, `${e}-${t}`),
                                ),
                              }),
                          ],
                        }),
                        (0, r.jsxs)("div", {
                          className: "mb-5",
                          children: [
                            (0, r.jsxs)("div", {
                              className:
                                "mb-2 flex items-center gap-2 text-sm font-medium text-[var(--text)]",
                              children: [
                                r.jsx(u.Z, { className: "h-4 w-4 text-[var(--accent-hover)]" }),
                                "Run Remote Command",
                              ],
                            }),
                            (0, r.jsxs)("div", {
                              className: "flex gap-2",
                              children: [
                                r.jsx("input", {
                                  value: R,
                                  onChange: (e) => P(e.target.value),
                                  className:
                                    "flex-1 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                                  placeholder: "open notepad",
                                  disabled: !N?.enabled,
                                }),
                                r.jsx("button", {
                                  onClick: () => {
                                    H();
                                  },
                                  disabled: !N?.enabled || E || !R.trim(),
                                  className: (0, d.cn)(
                                    "rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                                    "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                                    "disabled:cursor-not-allowed disabled:opacity-60",
                                  ),
                                  children: E ? "Running..." : "Run",
                                }),
                              ],
                            }),
                            r.jsx("pre", {
                              className:
                                "mt-2 max-h-40 overflow-auto rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/55 p-3 text-xs whitespace-pre-wrap text-[var(--text-dim)]",
                              children: $,
                            }),
                          ],
                        }),
                        (0, r.jsxs)("div", {
                          children: [
                            (0, r.jsxs)("div", {
                              className:
                                "mb-2 flex items-center gap-2 text-sm font-medium text-[var(--text)]",
                              children: [
                                r.jsx(p.Z, { className: "h-4 w-4 text-[var(--accent-hover)]" }),
                                "Remote Files",
                              ],
                            }),
                            (0, r.jsxs)("div", {
                              className: "mb-2 flex flex-wrap gap-2",
                              children: [
                                r.jsx("select", {
                                  value: A,
                                  onChange: (e) => {
                                    let t = e.target.value;
                                    (D(t), K(t));
                                  },
                                  className:
                                    "min-w-[220px] rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)]",
                                  disabled: !N?.downloads_enabled || !N?.allowed_roots?.length,
                                  children: (N?.allowed_roots || []).map((e) =>
                                    r.jsx("option", { value: e, children: e }, e),
                                  ),
                                }),
                                (0, r.jsxs)("button", {
                                  onClick: () => {
                                    U && K(U);
                                  },
                                  disabled: !N?.downloads_enabled || !U,
                                  className:
                                    "flex items-center gap-1 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text-dim)] hover:text-[var(--text)] disabled:opacity-50",
                                  children: [r.jsx(v, { className: "h-4 w-4" }), "Up"],
                                }),
                                r.jsx("button", {
                                  onClick: () => {
                                    A && K(A);
                                  },
                                  disabled: !N?.downloads_enabled || !A,
                                  className:
                                    "rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text-dim)] hover:text-[var(--text)] disabled:opacity-50",
                                  children: "Open",
                                }),
                              ],
                            }),
                            O.length > 0 &&
                              r.jsx("div", {
                                className:
                                  "mb-2 flex flex-wrap items-center gap-2 text-xs text-[var(--text-faint)]",
                                children: O.map((e, t) =>
                                  r.jsx(
                                    "button",
                                    {
                                      onClick: () => {
                                        K(e.path);
                                      },
                                      className: (0, d.cn)(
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
                                "rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/55",
                              children: z
                                ? r.jsx("div", {
                                    className: "p-3 text-sm text-[var(--text-dim)]",
                                    children: "Loading...",
                                  })
                                : L.length > 0
                                  ? L.map((e) =>
                                      (0, r.jsxs)(
                                        "div",
                                        {
                                          className:
                                            "flex items-center justify-between gap-3 border-b border-[var(--border-color)] p-3 last:border-b-0",
                                          children: [
                                            (0, r.jsxs)("button", {
                                              onClick: () => {
                                                e.is_dir ? K(e.path) : T(e.path);
                                              },
                                              className:
                                                "flex items-center gap-2 text-sm text-[var(--text)] hover:text-[var(--accent-hover)]",
                                              children: [
                                                r.jsx(p.Z, { className: "h-4 w-4" }),
                                                e.name,
                                              ],
                                            }),
                                            !e.is_dir &&
                                              (0, r.jsxs)("button", {
                                                onClick: () => {
                                                  T(e.path);
                                                },
                                                className:
                                                  "flex items-center gap-1 rounded-lg border border-[var(--border-color)] px-2 py-1 text-xs text-[var(--text-dim)] hover:text-[var(--text)]",
                                                children: [
                                                  r.jsx(b.Z, { className: "h-3.5 w-3.5" }),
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
                    (0, r.jsxs)("div", {
                      className:
                        "mt-5 flex items-start gap-3 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-4",
                      children: [
                        r.jsx(h.Z, {
                          className: "mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--accent-hover)]",
                        }),
                        (0, r.jsxs)("div", {
                          children: [
                            r.jsx("p", {
                              className: "text-sm text-[var(--text-dim)]",
                              children:
                                "Remote endpoints are protected by session auth and rollout stage policy.",
                            }),
                            r.jsx("p", {
                              className: "mt-1 text-xs text-[var(--text-faint)]",
                              children:
                                "If commands are denied, check deployment stage and remote feature flags.",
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
      3972: (e, t, a) => {
        "use strict";
        (a.r(t), a.d(t, { default: () => r }));
        let r = (0, a(8570).createProxy)(
          String.raw`c:\lada ai\frontend\src\app\remote\page.tsx#default`,
        );
      },
    }));
  var t = require("../../webpack-runtime.js");
  t.C(e);
  var a = (e) => t((t.s = e)),
    r = t.X(0, [440, 14, 318], () => a(6357));
  module.exports = r;
})();
