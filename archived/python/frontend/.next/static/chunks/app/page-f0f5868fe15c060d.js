(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [931],
  {
    1760: function (e, t, r) {
      Promise.resolve().then(r.bind(r, 6264));
    },
    6264: function (e, t, r) {
      "use strict";
      (r.r(t),
        r.d(t, {
          default: function () {
            return eu;
          },
        }));
      var s = r(7437),
        a = r(2265),
        n = r(9973),
        o = r(236),
        i = r(5561),
        l = r(2369),
        c = r(2023),
        d = r(6362),
        u = r(401),
        x = r(8867),
        m = r(3448);
      function h(e) {
        let {
            role: t,
            content: r,
            model: n,
            sources: h,
            streaming: f = !1,
            onUseAsPrompt: v,
            onResend: p,
            onRegenerate: g,
          } = e,
          b = "user" === t,
          [w, j] = a.useState(!1),
          y = async () => {
            try {
              (await navigator.clipboard.writeText(r), j(!0), setTimeout(() => j(!1), 2e3));
            } catch (e) {
              j(!1);
            }
          };
        return (0, s.jsxs)("div", {
          className: (0, m.cn)(
            "group flex gap-3 py-2 animate-slide-up",
            b ? "flex-row-reverse" : "",
          ),
          children: [
            (0, s.jsx)("div", {
              className: (0, m.cn)(
                "flex-shrink-0 w-[26px] h-[26px] rounded-md flex items-center justify-center",
                b
                  ? "bg-[#233447] border border-white/10"
                  : "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] shadow-[0_6px_16px_rgba(16,163,127,.25)]",
              ),
              children: b
                ? (0, s.jsx)(l.Z, { className: "w-4 h-4 text-white" })
                : (0, s.jsx)(c.Z, { className: "w-4 h-4 text-white" }),
            }),
            (0, s.jsxs)("div", {
              className: (0, m.cn)("flex-1 min-w-0", b ? "text-right" : ""),
              children: [
                (0, s.jsxs)("div", {
                  className: (0, m.cn)(
                    "text-xs font-medium mb-1",
                    b ? "text-[#b8d6ff]" : "text-[var(--text-dim)]",
                  ),
                  children: [
                    b ? "You" : "LADA",
                    !b &&
                      n &&
                      (0, s.jsxs)("span", {
                        className: "text-[var(--text-faint)] font-normal ml-2",
                        children: ["via ", n],
                      }),
                  ],
                }),
                (0, s.jsx)("div", {
                  className: (0, m.cn)(
                    "rounded-2xl px-4 py-3 inline-block text-left leading-relaxed",
                    b
                      ? "bg-[#233447] border border-white/10 text-[#dce9ff] max-w-[78%] rounded-br-md"
                      : "bg-[rgba(17,25,35,.66)] border border-white/10 text-[var(--text)] w-full backdrop-blur rounded-bl-md",
                  ),
                  children: b
                    ? (0, s.jsx)("p", {
                        className: "whitespace-pre-wrap text-sm leading-relaxed",
                        children: r,
                      })
                    : (0, s.jsxs)("div", {
                        className: "prose prose-invert prose-sm max-w-none",
                        children: [
                          (0, s.jsx)(o.UG, {
                            remarkPlugins: [i.Z],
                            components: {
                              code(e) {
                                let { node: t, className: r, children: a, ...n } = e,
                                  o = /language-(\w+)/.exec(r || "");
                                return o || r
                                  ? (0, s.jsxs)("div", {
                                      className: "relative my-3 group/code",
                                      children: [
                                        o &&
                                          (0, s.jsx)("div", {
                                            className:
                                              "absolute top-0 left-0 px-3 py-1 text-[10px] text-[var(--text-faint)] uppercase tracking-wider bg-[var(--surface)] rounded-tl-lg rounded-br font-medium",
                                            children: o[1],
                                          }),
                                        (0, s.jsx)("pre", {
                                          className:
                                            "bg-[#0f1722] border border-[var(--border-color)] rounded-lg p-4 pt-8 overflow-x-auto",
                                          children: (0, s.jsx)("code", {
                                            className:
                                              "text-xs font-mono leading-relaxed text-[var(--text)] ".concat(
                                                r || "",
                                              ),
                                            ...n,
                                            children: a,
                                          }),
                                        }),
                                      ],
                                    })
                                  : (0, s.jsx)("code", {
                                      className:
                                        "bg-[var(--surface-3)] text-sky-300 px-1.5 py-0.5 rounded text-xs font-mono",
                                      ...n,
                                      children: a,
                                    });
                              },
                              p(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("p", {
                                  className:
                                    "mb-3 last:mb-0 leading-relaxed text-sm text-[var(--text)]",
                                  children: t,
                                });
                              },
                              ul(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("ul", {
                                  className:
                                    "list-disc list-inside mb-3 space-y-1.5 text-sm text-[var(--text)]",
                                  children: t,
                                });
                              },
                              ol(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("ol", {
                                  className:
                                    "list-decimal list-inside mb-3 space-y-1.5 text-sm text-[var(--text)]",
                                  children: t,
                                });
                              },
                              a(e) {
                                let { href: t, children: r } = e;
                                return (0, s.jsxs)("a", {
                                  href: t,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className:
                                    "text-[var(--accent-hover)] hover:text-[#7de5cb] underline underline-offset-2 inline-flex items-center gap-1",
                                  children: [r, (0, s.jsx)(d.Z, { className: "w-3 h-3" })],
                                });
                              },
                              blockquote(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("blockquote", {
                                  className:
                                    "border-l-2 border-[var(--accent)] pl-4 my-3 text-[var(--text-dim)] italic",
                                  children: t,
                                });
                              },
                              table(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("div", {
                                  className:
                                    "overflow-x-auto my-3 rounded-lg border border-[var(--border-color)]",
                                  children: (0, s.jsx)("table", {
                                    className: "min-w-full text-sm",
                                    children: t,
                                  }),
                                });
                              },
                              th(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("th", {
                                  className:
                                    "border-b border-[var(--border-color)] px-4 py-2 bg-[var(--surface-2)] text-left font-semibold text-[var(--text-dim)]",
                                  children: t,
                                });
                              },
                              td(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("td", {
                                  className:
                                    "border-b border-[var(--border-color)]/60 px-4 py-2 text-[var(--text-dim)]",
                                  children: t,
                                });
                              },
                              h1(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("h1", {
                                  className: "text-xl font-bold text-[var(--text)] mb-3 mt-4",
                                  children: t,
                                });
                              },
                              h2(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("h2", {
                                  className: "text-lg font-semibold text-[var(--text)] mb-2 mt-3",
                                  children: t,
                                });
                              },
                              h3(e) {
                                let { children: t } = e;
                                return (0, s.jsx)("h3", {
                                  className: "text-base font-semibold text-[var(--text)] mb-2 mt-3",
                                  children: t,
                                });
                              },
                            },
                          }),
                          f &&
                            (0, s.jsx)("span", {
                              className:
                                "inline-block w-2 h-4 ml-1 bg-[var(--accent-hover)] animate-pulse-soft rounded-sm",
                            }),
                        ],
                      }),
                }),
                !f &&
                  !!r &&
                  (0, s.jsxs)("div", {
                    className: (0, m.cn)(
                      "flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity",
                      b ? "justify-end" : "",
                    ),
                    children: [
                      (0, s.jsx)("button", {
                        onClick: y,
                        className:
                          "flex items-center gap-1 text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                        title: "Copy message",
                        children: w
                          ? (0, s.jsxs)(s.Fragment, {
                              children: [
                                (0, s.jsx)(u.Z, {
                                  className: "w-3 h-3 text-[var(--accent-hover)]",
                                }),
                                (0, s.jsx)("span", {
                                  className: "text-[var(--accent-hover)]",
                                  children: "Copied!",
                                }),
                              ],
                            })
                          : (0, s.jsxs)(s.Fragment, {
                              children: [
                                (0, s.jsx)(x.Z, { className: "w-3 h-3" }),
                                (0, s.jsx)("span", { children: "Copy" }),
                              ],
                            }),
                      }),
                      v &&
                        (0, s.jsx)("button", {
                          onClick: () => v(r, t),
                          className:
                            "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                          title: "Use this message in prompt",
                          children: "Use in prompt",
                        }),
                      b &&
                        p &&
                        (0, s.jsx)("button", {
                          onClick: () => p(r),
                          className:
                            "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                          title: "Resend this message",
                          children: "Resend",
                        }),
                      !b &&
                        g &&
                        (0, s.jsx)("button", {
                          onClick: g,
                          className:
                            "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                          title: "Regenerate this answer",
                          children: "Regenerate",
                        }),
                    ],
                  }),
                !b &&
                  h &&
                  h.length > 0 &&
                  (0, s.jsx)("div", {
                    className: "flex flex-wrap gap-2 mt-3",
                    children: h.map((e, t) =>
                      (0, s.jsxs)(
                        "a",
                        {
                          href: e.url,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: (0, m.cn)(
                            "inline-flex items-center gap-1.5 px-3 py-1.5",
                            "bg-[var(--surface-2)] hover:bg-[var(--surface-3)] border border-[var(--border-color)] hover:border-[var(--accent)]/60",
                            "rounded-full text-xs text-[var(--text-dim)] hover:text-[#c8f9eb] transition-all",
                          ),
                          title: e.title,
                          children: [
                            (0, s.jsx)("span", {
                              className:
                                "w-1.5 h-1.5 rounded-full bg-[var(--accent-hover)] flex-shrink-0",
                            }),
                            (0, s.jsx)("span", {
                              className: "truncate max-w-[150px]",
                              children: e.title,
                            }),
                            (0, s.jsxs)("span", {
                              className: "text-[var(--text-faint)]",
                              children: ["• ", e.domain],
                            }),
                          ],
                        },
                        t,
                      ),
                    ),
                  }),
              ],
            }),
          ],
        });
      }
      function f(e) {
        let { active: t } = e;
        return (0, s.jsx)("span", {
          className: "inline-block w-2 h-2 rounded-full flex-shrink-0 ".concat(
            t
              ? "bg-[var(--accent-hover)] shadow-[0_0_6px_rgba(25,187,147,0.5)]"
              : "bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.4)]",
          ),
        });
      }
      function v(e) {
        let { connected: t, sessionId: r, providers: a } = e,
          n = r ? (r.length > 8 ? r.slice(0, 8) : r) : null;
        return (0, s.jsxs)("div", {
          className: "flex items-center gap-3 text-xs",
          children: [
            (0, s.jsxs)("div", {
              className:
                "flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2.5 py-1",
              children: [
                (0, s.jsx)(f, { active: t }),
                (0, s.jsx)("span", {
                  className: "text-[var(--text-dim)] whitespace-nowrap",
                  children: t
                    ? (0, s.jsxs)(s.Fragment, {
                        children: [
                          "Connected",
                          n &&
                            (0, s.jsxs)("span", {
                              className: "text-[var(--text-faint)] ml-1",
                              title: r,
                              children: ["(", n, ")"],
                            }),
                        ],
                      })
                    : (0, s.jsx)("span", { className: "text-red-300", children: "Disconnected" }),
                }),
              ],
            }),
            a &&
              a.length > 0 &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)("div", { className: "w-px h-4 bg-[var(--border-color)]" }),
                  (0, s.jsx)("div", {
                    className: "flex items-center gap-2 overflow-x-auto",
                    children: a.map((e) =>
                      (0, s.jsxs)(
                        "div",
                        {
                          className:
                            "flex items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-color)] bg-[var(--surface)]/75 px-2.5 py-1",
                          title: "".concat(e.name, ": ").concat(e.status),
                          children: [
                            (0, s.jsx)(f, { active: e.available }),
                            (0, s.jsx)("span", {
                              className: "text-xs ".concat(
                                e.available ? "text-[var(--text-dim)]" : "text-[var(--text-faint)]",
                              ),
                              children: e.name,
                            }),
                          ],
                        },
                        e.name,
                      ),
                    ),
                  }),
                ],
              }),
          ],
        });
      }
      var p = r(2222),
        g = r(875),
        b = r(6980),
        w = r(730),
        j = r(8662),
        y = r(1094),
        N = r(265);
      let k = a.forwardRef((e, t) => {
        let { className: r, ...a } = e;
        return (0, s.jsx)("textarea", {
          className: (0, m.cn)(
            "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
            r,
          ),
          ref: t,
          ...a,
        });
      });
      k.displayName = "Textarea";
      var C = r(7053);
      let S = (0, r(535).j)(
          "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
          {
            variants: {
              variant: {
                default: "bg-primary text-primary-foreground hover:bg-primary/90",
                destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline:
                  "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
                secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
              },
              size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10",
              },
            },
            defaultVariants: { variant: "default", size: "default" },
          },
        ),
        _ = a.forwardRef((e, t) => {
          let { className: r, variant: a, size: n, asChild: o = !1, ...i } = e,
            l = o ? C.g7 : "button";
          return (0, s.jsx)(l, {
            className: (0, m.cn)(S({ variant: a, size: n, className: r })),
            ref: t,
            ...i,
          });
        });
      _.displayName = "Button";
      var E = r(8442),
        A = r(407),
        R = r(519);
      let T = E.fC,
        L = E.xz;
      (E.ZA,
        E.Uv,
        E.Tr,
        E.Ee,
        (a.forwardRef((e, t) => {
          let { className: r, inset: a, children: n, ...o } = e;
          return (0, s.jsxs)(E.fF, {
            ref: t,
            className: (0, m.cn)(
              "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent",
              a && "pl-8",
              r,
            ),
            ...o,
            children: [n, (0, s.jsx)(A.Z, { className: "ml-auto h-4 w-4" })],
          });
        }).displayName = E.fF.displayName),
        (a.forwardRef((e, t) => {
          let { className: r, ...a } = e;
          return (0, s.jsx)(E.tu, {
            ref: t,
            className: (0, m.cn)(
              "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
              r,
            ),
            ...a,
          });
        }).displayName = E.tu.displayName));
      let I = a.forwardRef((e, t) => {
        let { className: r, sideOffset: a = 4, ...n } = e;
        return (0, s.jsx)(E.Uv, {
          children: (0, s.jsx)(E.VY, {
            ref: t,
            sideOffset: a,
            className: (0, m.cn)(
              "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
              r,
            ),
            ...n,
          }),
        });
      });
      I.displayName = E.VY.displayName;
      let Z = a.forwardRef((e, t) => {
        let { className: r, inset: a, ...n } = e;
        return (0, s.jsx)(E.ck, {
          ref: t,
          className: (0, m.cn)(
            "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
            a && "pl-8",
            r,
          ),
          ...n,
        });
      });
      ((Z.displayName = E.ck.displayName),
        (a.forwardRef((e, t) => {
          let { className: r, children: a, checked: n, ...o } = e;
          return (0, s.jsxs)(E.oC, {
            ref: t,
            className: (0, m.cn)(
              "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
              r,
            ),
            checked: n,
            ...o,
            children: [
              (0, s.jsx)("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: (0, s.jsx)(E.wU, { children: (0, s.jsx)(u.Z, { className: "h-4 w-4" }) }),
              }),
              a,
            ],
          });
        }).displayName = E.oC.displayName),
        (a.forwardRef((e, t) => {
          let { className: r, children: a, ...n } = e;
          return (0, s.jsxs)(E.Rk, {
            ref: t,
            className: (0, m.cn)(
              "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
              r,
            ),
            ...n,
            children: [
              (0, s.jsx)("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: (0, s.jsx)(E.wU, {
                  children: (0, s.jsx)(R.Z, { className: "h-2 w-2 fill-current" }),
                }),
              }),
              a,
            ],
          });
        }).displayName = E.Rk.displayName));
      let D = a.forwardRef((e, t) => {
        let { className: r, inset: a, ...n } = e;
        return (0, s.jsx)(E.__, {
          ref: t,
          className: (0, m.cn)("px-2 py-1.5 text-sm font-semibold", a && "pl-8", r),
          ...n,
        });
      });
      D.displayName = E.__.displayName;
      let H = a.forwardRef((e, t) => {
        let { className: r, ...a } = e;
        return (0, s.jsx)(E.Z0, {
          ref: t,
          className: (0, m.cn)("-mx-1 my-1 h-px bg-muted", r),
          ...a,
        });
      });
      H.displayName = E.Z0.displayName;
      var P = r(7586),
        W = r(6247);
      let z = (0, s.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: "w-4 h-4",
          fill: "currentColor",
          children: (0, s.jsx)("path", {
            d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.0993 3.8558L12.6 8.3829l2.02-1.1638a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4066-.6567zm2.0107-3.0231l-.142-.0852-4.7783-2.7582a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.1408 1.6465 4.4708 4.4708 0 0 1 .5765 3.0137zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
          }),
        }),
        O = (0, s.jsxs)("svg", {
          viewBox: "0 0 24 24",
          className: "w-4 h-4",
          children: [
            (0, s.jsx)("defs", {
              children: (0, s.jsxs)("linearGradient", {
                id: "gemini-gradient",
                x1: "0%",
                y1: "100%",
                x2: "68.73%",
                y2: "30.395%",
                children: [
                  (0, s.jsx)("stop", { offset: "0%", stopColor: "#1C7DFF" }),
                  (0, s.jsx)("stop", { offset: "52.021%", stopColor: "#1C69FF" }),
                  (0, s.jsx)("stop", { offset: "100%", stopColor: "#F0DCD6" }),
                ],
              }),
            }),
            (0, s.jsx)("path", {
              d: "M12 24A14.304 14.304 0 000 12 14.304 14.304 0 0012 0a14.305 14.305 0 0012 12 14.305 14.305 0 00-12 12",
              fill: "url(#gemini-gradient)",
            }),
          ],
        }),
        M = (0, s.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: "w-4 h-4",
          fill: "currentColor",
          children: (0, s.jsx)("path", {
            d: "M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z",
          }),
        }),
        U = (0, s.jsxs)("svg", {
          viewBox: "0 0 24 24",
          className: "w-4 h-4",
          fill: "currentColor",
          children: [
            (0, s.jsx)("circle", {
              cx: "12",
              cy: "12",
              r: "10",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
            }),
            (0, s.jsx)("circle", { cx: "12", cy: "12", r: "4" }),
          ],
        }),
        F = (0, s.jsx)("svg", {
          viewBox: "0 0 24 24",
          className: "w-4 h-4",
          fill: "currentColor",
          children: (0, s.jsx)("path", {
            d: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
            stroke: "currentColor",
            fill: "none",
            strokeWidth: "2",
          }),
        }),
        q = (e) => {
          let t = e.toLowerCase();
          return t.includes("openai") || t.includes("gpt")
            ? z
            : t.includes("gemini") || t.includes("google")
              ? O
              : t.includes("claude") || t.includes("anthropic")
                ? M
                : t.includes("ollama")
                  ? U
                  : t.includes("groq")
                    ? F
                    : (0, s.jsx)(p.Z, { className: "w-4 h-4" });
        },
        B = (e) => {
          switch (null == e ? void 0 : e.toLowerCase()) {
            case "fast":
              return "text-emerald-300";
            case "balanced":
              return "text-sky-300";
            case "smart":
              return "text-teal-300";
            case "reasoning":
              return "text-amber-300";
            case "coding":
              return "text-cyan-300";
            default:
              return "text-[var(--text-dim)]";
          }
        };
      var K = function (e) {
          let {
              models: t,
              selectedModel: r,
              onModelChange: n,
              onSend: o,
              onStop: i,
              isStreaming: l = !1,
              disabled: d = !1,
              placeholder: x = "Ask LADA anything...",
              value: h,
              onValueChange: f,
            } = e,
            [v, p] = (0, a.useState)(""),
            [C, S] = (0, a.useState)(!1),
            { textareaRef: E, adjustHeight: A } = (function (e) {
              let { minHeight: t, maxHeight: r } = e,
                s = (0, a.useRef)(null),
                n = (0, a.useCallback)(
                  (e) => {
                    let a = s.current;
                    if (!a) return;
                    if (e) {
                      a.style.height = "".concat(t, "px");
                      return;
                    }
                    a.style.height = "".concat(t, "px");
                    let n = Math.max(
                      t,
                      Math.min(a.scrollHeight, null != r ? r : Number.POSITIVE_INFINITY),
                    );
                    a.style.height = "".concat(n, "px");
                  },
                  [t, r],
                );
              return (
                (0, a.useEffect)(() => {
                  let e = s.current;
                  e && (e.style.height = "".concat(t, "px"));
                }, [t]),
                (0, a.useEffect)(() => {
                  let e = () => n();
                  return (
                    window.addEventListener("resize", e),
                    () => window.removeEventListener("resize", e)
                  );
                }, [n]),
                { textareaRef: s, adjustHeight: n }
              );
            })({ minHeight: 56, maxHeight: 200 }),
            R = null != h ? h : v,
            z = (0, a.useCallback)(
              (e) => {
                (void 0 === h && p(e), null == f || f(e));
              },
              [h, f],
            );
          (0, a.useEffect)(() => {
            if (E.current) {
              if (!R.trim()) {
                A(!0);
                return;
              }
              A();
            }
          }, [A, E, R]);
          let O = t.find((e) => e.id === r) || { id: r, name: r, provider: "auto" },
            M = t.reduce((e, t) => {
              let r = t.provider || "Other";
              return (e[r] || (e[r] = []), e[r].push(t), e);
            }, {}),
            U = () => {
              !R.trim() || d || l || (o(R.trim()), z(""), A(!0));
            };
          return (0, s.jsxs)("div", {
            className: "w-full max-w-3xl mx-auto px-4",
            children: [
              (0, s.jsx)("div", {
                className:
                  "bg-[var(--surface-2)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-color)] shadow-[0_14px_30px_rgba(0,0,0,.28)] overflow-hidden",
                children: (0, s.jsxs)("div", {
                  className: "relative flex flex-col",
                  children: [
                    (0, s.jsx)("div", {
                      className: "overflow-y-auto",
                      style: { maxHeight: "200px" },
                      children: (0, s.jsx)(k, {
                        value: R,
                        placeholder: x,
                        className: (0, m.cn)(
                          "w-full rounded-2xl rounded-b-none px-4 py-4 bg-transparent border-none",
                          "text-[var(--text)] placeholder:text-[var(--text-faint)] resize-none",
                          "focus-visible:ring-0 focus-visible:ring-offset-0",
                          "min-h-[56px] text-base",
                        ),
                        ref: E,
                        onKeyDown: (e) => {
                          "Enter" === e.key &&
                            !e.shiftKey &&
                            R.trim() &&
                            !d &&
                            !l &&
                            (e.preventDefault(), U());
                        },
                        onChange: (e) => {
                          (z(e.target.value), A());
                        },
                        disabled: d,
                      }),
                    }),
                    (0, s.jsxs)("div", {
                      className:
                        "h-12 bg-[var(--surface)]/55 border-t border-[var(--border-color)]/70 flex items-center px-3 gap-2",
                      children: [
                        (0, s.jsxs)(T, {
                          children: [
                            (0, s.jsx)(L, {
                              asChild: !0,
                              children: (0, s.jsx)(_, {
                                variant: "ghost",
                                className: (0, m.cn)(
                                  "flex items-center gap-1.5 h-8 px-2 text-xs rounded-lg",
                                  "text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                                  "focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-[var(--accent)]",
                                ),
                                children: (0, s.jsx)(P.M, {
                                  mode: "wait",
                                  children: (0, s.jsxs)(
                                    W.E.div,
                                    {
                                      initial: { opacity: 0, y: -5 },
                                      animate: { opacity: 1, y: 0 },
                                      exit: { opacity: 0, y: 5 },
                                      transition: { duration: 0.15 },
                                      className: "flex items-center gap-1.5",
                                      children: [
                                        q(O.provider),
                                        (0, s.jsx)("span", {
                                          className: "max-w-[120px] truncate",
                                          children: O.name,
                                        }),
                                        (0, s.jsx)(g.Z, { className: "w-3 h-3 opacity-50" }),
                                      ],
                                    },
                                    r,
                                  ),
                                }),
                              }),
                            }),
                            (0, s.jsxs)(I, {
                              className: (0, m.cn)(
                                "min-w-[220px] max-h-[400px] overflow-y-auto",
                                "border-[var(--border-color)] bg-[var(--surface)]/95 backdrop-blur-xl",
                              ),
                              children: [
                                (0, s.jsxs)(Z, {
                                  onSelect: () => n("auto"),
                                  className:
                                    "flex items-center justify-between gap-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]/80",
                                  children: [
                                    (0, s.jsxs)("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        (0, s.jsx)(c.Z, {
                                          className: "w-4 h-4 text-[var(--accent-hover)]",
                                        }),
                                        (0, s.jsx)("span", { children: "Auto (Best Available)" }),
                                      ],
                                    }),
                                    "auto" === r &&
                                      (0, s.jsx)(u.Z, {
                                        className: "w-4 h-4 text-[var(--accent-hover)]",
                                      }),
                                  ],
                                }),
                                (0, s.jsx)(H, { className: "bg-[var(--border-color)]" }),
                                Object.entries(M).map((e) => {
                                  let [t, a] = e;
                                  return (0, s.jsxs)(
                                    "div",
                                    {
                                      children: [
                                        (0, s.jsx)(D, {
                                          className:
                                            "text-[var(--text-faint)] text-xs uppercase tracking-wider",
                                          children: t,
                                        }),
                                        a.map((e) =>
                                          (0, s.jsxs)(
                                            Z,
                                            {
                                              onSelect: () => n(e.id),
                                              className:
                                                "flex items-center justify-between gap-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]/80",
                                              children: [
                                                (0, s.jsxs)("div", {
                                                  className: "flex items-center gap-2",
                                                  children: [
                                                    q(e.provider),
                                                    (0, s.jsx)("span", {
                                                      className: "truncate",
                                                      children: e.name,
                                                    }),
                                                    e.tier &&
                                                      (0, s.jsx)("span", {
                                                        className: (0, m.cn)(
                                                          "text-[10px] uppercase",
                                                          B(e.tier),
                                                        ),
                                                        children: e.tier,
                                                      }),
                                                  ],
                                                }),
                                                r === e.id &&
                                                  (0, s.jsx)(u.Z, {
                                                    className: "w-4 h-4 text-[var(--accent-hover)]",
                                                  }),
                                              ],
                                            },
                                            e.id,
                                          ),
                                        ),
                                      ],
                                    },
                                    t,
                                  );
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsx)("div", { className: "h-4 w-px bg-[var(--border-color)]" }),
                        (0, s.jsxs)("label", {
                          className: (0, m.cn)(
                            "rounded-lg p-2 cursor-pointer transition-colors",
                            "text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                          ),
                          children: [
                            (0, s.jsx)("input", { type: "file", className: "hidden", disabled: d }),
                            (0, s.jsx)(b.Z, { className: "w-4 h-4" }),
                          ],
                        }),
                        (0, s.jsx)("button", {
                          type: "button",
                          onClick: () => {
                            S(!C);
                          },
                          className: (0, m.cn)(
                            "rounded-lg p-2 transition-colors",
                            C
                              ? "text-red-400 bg-red-500/20 hover:bg-red-500/30"
                              : "text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                          ),
                          disabled: d,
                          children: C
                            ? (0, s.jsx)(w.Z, { className: "w-4 h-4" })
                            : (0, s.jsx)(j.Z, { className: "w-4 h-4" }),
                        }),
                        (0, s.jsx)("div", { className: "flex-1" }),
                        l
                          ? (0, s.jsx)("button", {
                              type: "button",
                              onClick: i,
                              className: (0, m.cn)(
                                "rounded-lg p-2 transition-all",
                                "bg-red-500/20 text-red-400 hover:bg-red-500/30",
                              ),
                              children: (0, s.jsx)(y.Z, { className: "w-4 h-4" }),
                            })
                          : (0, s.jsx)("button", {
                              type: "button",
                              onClick: U,
                              disabled: !R.trim() || d,
                              className: (0, m.cn)(
                                "rounded-lg p-2 transition-all",
                                R.trim() && !d
                                  ? "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] text-white hover:brightness-110"
                                  : "bg-[var(--surface-3)] text-[var(--text-faint)] cursor-not-allowed",
                              ),
                              children: (0, s.jsx)(N.Z, { className: "w-4 h-4" }),
                            }),
                      ],
                    }),
                  ],
                }),
              }),
              (0, s.jsx)("div", {
                className: "flex justify-center mt-2",
                children: (0, s.jsxs)("span", {
                  className: "text-xs text-[var(--text-faint)]",
                  children: [
                    "Press ",
                    (0, s.jsx)("kbd", {
                      className:
                        "px-1.5 py-0.5 bg-[var(--surface-3)] rounded text-[var(--text-dim)]",
                      children: "Enter",
                    }),
                    " to send,",
                    " ",
                    (0, s.jsx)("kbd", {
                      className:
                        "px-1.5 py-0.5 bg-[var(--surface-3)] rounded text-[var(--text-dim)]",
                      children: "Shift+Enter",
                    }),
                    " for new line",
                  ],
                }),
              }),
            ],
          });
        },
        J = r(573),
        V = r(3417),
        Y = r(1239),
        X = r(4972),
        G = r(5330),
        $ = r(2934),
        Q = r(3245),
        ee = r(6865),
        et = r(2489),
        er = r(6475),
        es = r(9397),
        ea = r(3229),
        en = r(8930),
        eo = r(5621),
        ei = r(2431),
        el = r(9202);
      async function ec(e, t) {
        try {
          var r, s;
          let a = await e.json();
          return String(
            null !== (s = null !== (r = a.detail) && void 0 !== r ? r : a.message) && void 0 !== s
              ? s
              : t,
          );
        } catch (e) {
          return t;
        }
      }
      function ed() {
        let e = [
          { icon: V.Z, title: "Chat", desc: "Natural conversations with any AI model" },
          { icon: Y.Z, title: "Commands", desc: "Control your system with voice or text" },
          { icon: X.Z, title: "Research", desc: "Deep web research with citations" },
          { icon: G.Z, title: "Code", desc: "Write, debug, and explain code" },
        ];
        return (0, s.jsxs)("div", {
          className: "flex flex-col items-center justify-center h-full px-4",
          children: [
            (0, s.jsxs)("div", {
              className: "mb-9 text-center",
              children: [
                (0, s.jsx)("div", {
                  className:
                    "inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] mb-4 shadow-[0_10px_24px_rgba(16,163,127,.3)]",
                  children: (0, s.jsx)(c.Z, { className: "w-8 h-8 text-white" }),
                }),
                (0, s.jsx)("h1", {
                  className: "text-3xl font-semibold text-[var(--text)] mb-2 tracking-tight",
                  children: "Welcome to LADA",
                }),
                (0, s.jsx)("p", {
                  className: "text-[var(--text-dim)] max-w-md leading-relaxed",
                  children:
                    "Your local AI desktop assistant. Ask questions, run commands, browse the web, or write code.",
                }),
              ],
            }),
            (0, s.jsx)("div", {
              className: "grid grid-cols-2 gap-3 max-w-xl w-full",
              children: e.map((e, t) =>
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, m.cn)(
                      "flex items-start gap-3 p-4 rounded-xl border",
                      "bg-[var(--surface)]/80 border-[var(--border-color)]",
                      "hover:bg-[var(--surface-2)]/80 hover:border-[var(--accent)]/45 transition-colors",
                    ),
                    children: [
                      (0, s.jsx)("div", {
                        className:
                          "p-2 rounded-lg bg-[var(--surface-2)]/70 border border-[var(--border-color)]/70",
                        children: (0, s.jsx)(e.icon, {
                          className: "w-4 h-4 text-[var(--accent-hover)]",
                        }),
                      }),
                      (0, s.jsxs)("div", {
                        children: [
                          (0, s.jsx)("h3", {
                            className: "text-sm font-medium text-[var(--text)]",
                            children: e.title,
                          }),
                          (0, s.jsx)("p", {
                            className: "text-xs text-[var(--text-dim)]",
                            children: e.desc,
                          }),
                        ],
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
            (0, s.jsx)("div", {
              className: "mt-8 text-center",
              children: (0, s.jsx)("p", {
                className: "text-xs text-[var(--text-faint)]",
                children: "Type a message below to get started",
              }),
            }),
          ],
        });
      }
      function eu() {
        let [e, t] = (0, a.useState)([]),
          [r, o] = (0, a.useState)("auto"),
          [i, l] = (0, a.useState)([]),
          [c, d] = (0, a.useState)(!1),
          [u, x] = (0, a.useState)(),
          [f, p] = (0, a.useState)([]),
          [g, b] = (0, a.useState)(!1),
          [w, j] = (0, a.useState)(!1),
          [y, N] = (0, a.useState)(""),
          [k, C] = (0, a.useState)(""),
          [S, _] = (0, a.useState)(!1),
          [E, A] = (0, a.useState)(0),
          [R, T] = (0, a.useState)(!1),
          [L, I] = (0, a.useState)([]),
          [Z, D] = (0, a.useState)(""),
          [H, P] = (0, a.useState)([]),
          [W, z] = (0, a.useState)(""),
          [O, M] = (0, a.useState)(!1),
          [U, F] = (0, a.useState)(""),
          [q, B] = (0, a.useState)(""),
          [V, Y] = (0, a.useState)(""),
          [X, G] = (0, a.useState)(""),
          [eu, ex] = (0, a.useState)([]),
          em = (0, a.useRef)(null),
          eh = (0, a.useRef)(null),
          ef = (0, a.useRef)(null),
          ev = (0, a.useCallback)((e) => {
            ex((t) => t.filter((t) => t.id !== e));
          }, []),
          ep = (0, a.useCallback)((e, t) => {
            let r = "".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8));
            (ex((s) => [...s.slice(-2), { id: r, kind: e, message: t }]),
              window.setTimeout(() => {
                ex((e) => e.filter((e) => e.id !== r));
              }, 2800));
          }, []),
          eg = (0, a.useMemo)(() => {
            let e = V.trim().toLowerCase();
            return e ? L.filter((t) => t.toLowerCase().includes(e)) : L;
          }, [V, L]),
          eb = (0, a.useMemo)(() => {
            let e = X.trim().toLowerCase();
            return e
              ? H.filter((t) => t.title.toLowerCase().includes(e) || t.id.toLowerCase().includes(e))
              : H;
          }, [X, H]),
          ew = (0, a.useCallback)(() => {
            var e;
            null === (e = eh.current) || void 0 === e || e.scrollIntoView({ behavior: "smooth" });
          }, []);
        (0, a.useEffect)(() => {
          ew();
        }, [e, ew]);
        let ej = (0, a.useCallback)(function () {
            let e =
              arguments.length > 0 && void 0 !== arguments[0]
                ? arguments[0]
                : "Session expired. Please log in again.";
            ((0, J.tp)(), j(!0), C(e));
          }, []),
          ey = (0, a.useCallback)(
            (e) =>
              e
                .map((e) => {
                  var t, r;
                  let s = "user" === e.role ? "user" : "assistant",
                    a = String(
                      null !== (r = null !== (t = e.content) && void 0 !== t ? t : e.message) &&
                        void 0 !== r
                        ? r
                        : "",
                    ).trim();
                  return a ? { role: s, content: a, streaming: !1 } : null;
                })
                .filter((e) => !!e),
            [],
          ),
          eN = (0, a.useCallback)(async () => {
            try {
              let e = await (0, J.SH)("/sessions");
              if (401 === e.status) {
                ej();
                return;
              }
              if (!e.ok) throw Error(await ec(e, "Could not load sessions."));
              let t = await e.json();
              I(Array.isArray(t.sessions) ? t.sessions.map((e) => String(e)) : []);
            } catch (e) {
              F(e instanceof Error ? e.message : "Could not load sessions.");
            }
          }, [ej]),
          ek = (0, a.useCallback)(async () => {
            try {
              let e = await (0, J.SH)("/conversations");
              if (401 === e.status) {
                ej();
                return;
              }
              if (!e.ok) throw Error(await ec(e, "Could not load conversations."));
              let t = await e.json(),
                r = Array.isArray(t.conversations)
                  ? t.conversations.map((e) => {
                      var t, r, s, a, n;
                      return {
                        id: String(null !== (t = e.id) && void 0 !== t ? t : ""),
                        title: String(null !== (r = e.title) && void 0 !== r ? r : "Untitled"),
                        message_count: Number(
                          null !== (s = e.message_count) && void 0 !== s ? s : 0,
                        ),
                        created_at: String(null !== (a = e.created_at) && void 0 !== a ? a : ""),
                        updated_at: String(null !== (n = e.updated_at) && void 0 !== n ? n : ""),
                      };
                    })
                  : [];
              P(r.filter((e) => e.id.length > 0));
            } catch (e) {
              F(e instanceof Error ? e.message : "Could not load conversations.");
            }
          }, [ej]),
          eC = (0, a.useCallback)(async () => {
            (F(""), await Promise.all([eN(), ek()]));
          }, [ek, eN]),
          eS = (0, a.useCallback)(() => {
            T((e) => {
              let t = !e;
              return (ep("info", t ? "Web search enabled." : "Web search disabled."), t);
            });
          }, [ep]),
          e_ = (0, a.useCallback)(() => {
            (t([]), z(""), B(""), F(""), ep("info", "Started a fresh chat."));
          }, [ep]),
          eE = (0, a.useCallback)(
            async (e) => {
              let r = e.trim();
              if (!r) {
                D("");
                return;
              }
              (M(!0), F(""));
              try {
                let e = await (0, J.SH)("/sessions/switch", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name: r }),
                });
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not switch session."));
                let s = await e.json(),
                  a = Array.isArray(s.messages) ? ey(s.messages) : [];
                (t(a), D(r), z(""), B(""));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not switch session.");
              } finally {
                M(!1);
              }
            },
            [ej, ey],
          ),
          eA = (0, a.useCallback)(async () => {
            var e;
            let t = "session-".concat(new Date().toISOString().slice(0, 10)),
              r =
                null === (e = window.prompt("Enter a new session name:", t)) || void 0 === e
                  ? void 0
                  : e.trim();
            if (r) {
              (M(!0), F(""));
              try {
                let e = await (0, J.SH)("/sessions/new", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name: r }),
                });
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not create session."));
                (await eN(), await eE(r), ep("success", 'Session "'.concat(r, '" is ready.')));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not create session.");
              } finally {
                M(!1);
              }
            }
          }, [eN, ep, ej, eE]),
          eR = (0, a.useCallback)(async () => {
            if (Z && window.confirm('Delete session "'.concat(Z, '"?'))) {
              (M(!0), F(""));
              try {
                let e = await (0, J.SH)("/sessions/".concat(encodeURIComponent(Z)), {
                  method: "DELETE",
                });
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not delete session."));
                (D(""), t([]), await eN(), ep("success", 'Session "'.concat(Z, '" deleted.')));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not delete session.");
              } finally {
                M(!1);
              }
            }
          }, [Z, eN, ep, ej]),
          eT = (0, a.useCallback)(
            async (t) => {
              if (!Z) return;
              let r = !!(null == t ? void 0 : t.silent),
                s = e
                  .filter((e) => !e.streaming && e.content.trim().length > 0)
                  .map((e) => ({ role: e.role, content: e.content, model: e.model }));
              try {
                let e = await (0, J.SH)("/sessions/save", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ name: Z, messages: s }),
                });
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not save session."));
                r || ep("success", 'Saved session "'.concat(Z, '".'));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not save session.");
              }
            },
            [Z, e, ep, ej],
          ),
          eL = (0, a.useCallback)(
            async (e) => {
              let r = e.trim();
              if (!r) {
                z("");
                return;
              }
              (M(!0), F(""));
              try {
                let e = await (0, J.SH)("/conversations/".concat(encodeURIComponent(r)));
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not open conversation."));
                let s = await e.json(),
                  a = Array.isArray(s.messages) ? ey(s.messages) : [];
                (t(a), z(r), D(""), B(""), ep("info", "Conversation loaded."));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not open conversation.");
              } finally {
                M(!1);
              }
            },
            [ep, ej, ey],
          ),
          eI = (0, a.useCallback)(async () => {
            if (W && window.confirm("Delete this conversation?")) {
              (M(!0), F(""));
              try {
                let e = await (0, J.SH)("/conversations/".concat(encodeURIComponent(W)), {
                  method: "DELETE",
                });
                if (401 === e.status) {
                  ej();
                  return;
                }
                if (!e.ok) throw Error(await ec(e, "Could not delete conversation."));
                (z(""), t([]), await ek(), ep("success", "Conversation deleted."));
              } catch (e) {
                F(e instanceof Error ? e.message : "Could not delete conversation.");
              } finally {
                M(!1);
              }
            }
          }, [W, ek, ep, ej]);
        ((0, a.useEffect)(() => {
          if (!Z || g || !e.some((e) => !e.streaming && e.content.trim().length > 0)) return;
          let t = window.setTimeout(() => {
            eT({ silent: !0 });
          }, 800);
          return () => {
            window.clearTimeout(t);
          };
        }, [Z, e, eT, g]),
          (0, a.useEffect)(() => {
            let e = new n.s();
            em.current = e;
            let r = !1;
            return (
              e.onConnect(() => {
                var t;
                (d(!0),
                  x(null !== (t = e.sessionId) && void 0 !== t ? t : void 0),
                  j(!1),
                  C(""),
                  eC());
              }),
              e.onDisconnect((e) => {
                (d(!1), 4001 !== e.code || r || ej());
              }),
              e.onMessage((e) => {
                switch (e.type) {
                  case "system.connected":
                    x(e.data.session_id);
                    break;
                  case "system.models":
                    l(e.data.models);
                    break;
                  case "system.status": {
                    let t = e.data.providers;
                    t &&
                      "object" == typeof t &&
                      p(
                        Object.entries(t).map((e) => {
                          var t, r, s, a;
                          let [n, o] = e;
                          return {
                            name: null !== (t = o.name) && void 0 !== t ? t : n,
                            status: null !== (r = o.status) && void 0 !== r ? r : "unknown",
                            available: !!(
                              null !==
                                (a =
                                  null !== (s = o.available) && void 0 !== s ? s : o.configured) &&
                              void 0 !== a &&
                              a
                            ),
                          };
                        }),
                      );
                    break;
                  }
                  case "chat.start":
                    t((e) => [...e, { role: "assistant", content: "", streaming: !0 }]);
                    break;
                  case "chat.chunk":
                    t((t) => {
                      let r = [...t],
                        s = r[r.length - 1];
                      if (s && "assistant" === s.role && s.streaming) {
                        var a, n;
                        r[r.length - 1] = {
                          ...s,
                          content:
                            s.content +
                            (null !==
                              (n = null === (a = e.data) || void 0 === a ? void 0 : a.chunk) &&
                            void 0 !== n
                              ? n
                              : ""),
                        };
                      }
                      return r;
                    });
                    break;
                  case "chat.sources":
                    t((t) => {
                      let r = [...t],
                        s = r[r.length - 1];
                      if (s && "assistant" === s.role) {
                        var a, n;
                        r[r.length - 1] = {
                          ...s,
                          sources:
                            null !==
                              (n = null === (a = e.data) || void 0 === a ? void 0 : a.sources) &&
                            void 0 !== n
                              ? n
                              : [],
                        };
                      }
                      return r;
                    });
                    break;
                  case "chat.done":
                    (b(!1),
                      t((t) => {
                        let r = [...t],
                          s = r[r.length - 1];
                        if (s && "assistant" === s.role) {
                          var a;
                          r[r.length - 1] = {
                            ...s,
                            streaming: !1,
                            model: null === (a = e.data) || void 0 === a ? void 0 : a.model,
                          };
                        }
                        return r;
                      }));
                    break;
                  case "chat.response":
                    (b(!1),
                      t((t) => [
                        ...t,
                        {
                          role: "assistant",
                          content: e.data.content,
                          model: e.data.model,
                          streaming: !1,
                        },
                      ]));
                    break;
                  case "error":
                    (b(!1),
                      t((t) => {
                        var r, s;
                        return [
                          ...t,
                          {
                            role: "assistant",
                            content: "Error: ".concat(
                              null !==
                                (s = null === (r = e.data) || void 0 === r ? void 0 : r.message) &&
                                void 0 !== s
                                ? s
                                : "Unknown error",
                            ),
                            streaming: !1,
                          },
                        ];
                      }));
                }
              }),
              (async () => {
                let t = (0, J.oJ)();
                if (!t) {
                  r || j(!0);
                  return;
                }
                if (!(await (0, J.A5)(t))) {
                  r || (j(!0), C("Please log in to connect to LADA."));
                  return;
                }
                (await eC(), e.connect());
              })(),
              () => {
                ((r = !0), e.disconnect());
              }
            );
          }, [E, eC, ej]));
        let eZ = (0, a.useCallback)(
            function (e) {
              let s = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
              if (!e || !em.current || g || w) return !1;
              let a = e.trim();
              if (!a) return !1;
              (s && t((e) => [...e, { role: "user", content: a }]), b(!0), F(""));
              let n = "auto" === r ? void 0 : r,
                o = em.current.sendChat(a, !0, n, { useWebSearch: R });
              return ((ef.current = o), !0);
            },
            [w, r, g, R],
          ),
          eD = (0, a.useCallback)(
            (e) => {
              eZ(e, !0) && B("");
            },
            [eZ],
          ),
          eH = (0, a.useCallback)(
            (e, t) => {
              let r = e.trim();
              if (!r) return;
              let s = "assistant" === t ? "Context from previous answer:\n" : "";
              (B((e) =>
                e.trim() ? "".concat(e.trim(), "\n\n").concat(s).concat(r) : "".concat(s).concat(r),
              ),
                ep("info", "Added message content to prompt."));
            },
            [ep],
          ),
          eP = (0, a.useCallback)(
            (e) => {
              if (eZ(e, !0)) {
                ep("info", "Resent message.");
                return;
              }
              ep("error", "Could not resend right now.");
            },
            [ep, eZ],
          ),
          eW = (0, a.useCallback)(
            (t) => {
              for (let r = t - 1; r >= 0; r -= 1) {
                let t = e[r];
                if ((null == t ? void 0 : t.role) === "user" && t.content.trim().length > 0) {
                  if (!eZ(t.content, !1)) {
                    (F("Could not regenerate right now."),
                      ep("error", "Could not regenerate right now."));
                    return;
                  }
                  ep("info", "Regenerating answer...");
                  return;
                }
              }
              (F("No matching user prompt found for regeneration."),
                ep("error", "No matching user prompt found for regeneration."));
            },
            [e, ep, eZ],
          ),
          ez = (0, a.useCallback)(() => {
            (b(!1), ep("info", "Stopped response generation."));
          }, [ep]);
        (0, a.useEffect)(() => {
          let e = (e) => {
              if (!(e instanceof HTMLElement)) return !1;
              let t = e.tagName.toLowerCase();
              return "input" === t || "textarea" === t || "select" === t || e.isContentEditable;
            },
            t = (t) => {
              if (!w) {
                if ("Escape" === t.key) {
                  F("");
                  return;
                }
                if (!e(t.target)) {
                  if (t.altKey && !t.ctrlKey && !t.metaKey && !t.shiftKey) {
                    let e = t.key.toLowerCase();
                    if ("n" === e) {
                      (t.preventDefault(), e_());
                      return;
                    }
                    if ("w" === e) {
                      (t.preventDefault(), eS());
                      return;
                    }
                  }
                  (t.ctrlKey || t.metaKey) &&
                    t.shiftKey &&
                    "r" === t.key.toLowerCase() &&
                    (t.preventDefault(), eC(), ep("info", "Workspace refreshed."));
                }
              }
            };
          return (
            window.addEventListener("keydown", t),
            () => {
              window.removeEventListener("keydown", t);
            }
          );
        }, [w, ep, eC, e_, eS]);
        let eO = (0, a.useCallback)(async () => {
            let e = y.trim();
            if (e && !S) {
              (_(!0), C(""));
              try {
                (await (0, J.YL)(e), j(!1), N(""), A((e) => e + 1));
              } catch (e) {
                (C(e instanceof Error ? e.message : "Login failed"), j(!0));
              } finally {
                _(!1);
              }
            }
          }, [S, y]),
          eM = i.map((e) => ({
            id: e.id,
            name: e.name || e.id,
            provider: e.provider || "Unknown",
            tier: e.tier,
          }));
        return w
          ? (0, s.jsx)("div", {
              className: "flex min-h-screen items-center justify-center bg-[var(--bg)] px-4",
              children: (0, s.jsxs)("div", {
                className:
                  "w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,.35)]",
                children: [
                  (0, s.jsx)("h1", {
                    className: "text-xl font-semibold text-[var(--text)]",
                    children: "Sign in to LADA",
                  }),
                  (0, s.jsx)("p", {
                    className: "mt-2 text-sm text-[var(--text-dim)]",
                    children:
                      "Enter your LADA web password to open a session for the Next.js client.",
                  }),
                  (0, s.jsx)("input", {
                    type: "password",
                    value: y,
                    onChange: (e) => N(e.target.value),
                    onKeyDown: (e) => {
                      "Enter" === e.key && eO();
                    },
                    className:
                      "mt-4 w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                    placeholder: "LADA_WEB_PASSWORD",
                  }),
                  k && (0, s.jsx)("p", { className: "mt-3 text-sm text-red-300", children: k }),
                  (0, s.jsx)("button", {
                    onClick: () => {
                      eO();
                    },
                    disabled: S || !y.trim(),
                    className: (0, m.cn)(
                      "mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                      "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                      "disabled:cursor-not-allowed disabled:opacity-60",
                    ),
                    children: S ? "Signing in..." : "Sign in",
                  }),
                ],
              }),
            })
          : (0, s.jsxs)("div", {
              className: "flex flex-col h-screen bg-[var(--bg)]",
              children: [
                eu.length > 0 &&
                  (0, s.jsx)("div", {
                    className:
                      "pointer-events-none fixed right-4 top-4 z-50 flex w-[320px] flex-col gap-2",
                    children: eu.map((e) =>
                      (0, s.jsxs)(
                        "div",
                        {
                          className: (0, m.cn)(
                            "pointer-events-auto flex items-start gap-2 rounded-lg border px-3 py-2 text-xs shadow-[0_10px_30px_rgba(0,0,0,.28)] backdrop-blur",
                            "success" === e.kind &&
                              "border-emerald-400/35 bg-emerald-500/15 text-emerald-100",
                            "info" === e.kind && "border-sky-400/35 bg-sky-500/15 text-sky-100",
                            "error" === e.kind && "border-red-400/35 bg-red-500/15 text-red-100",
                          ),
                          children: [
                            "success" === e.kind &&
                              (0, s.jsx)($.Z, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                            "info" === e.kind &&
                              (0, s.jsx)(Q.Z, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                            "error" === e.kind &&
                              (0, s.jsx)(ee.Z, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                            (0, s.jsx)("span", {
                              className: "flex-1 leading-relaxed",
                              children: e.message,
                            }),
                            (0, s.jsx)("button", {
                              className:
                                "rounded p-0.5 text-current/70 transition-colors hover:bg-white/10 hover:text-current",
                              onClick: () => ev(e.id),
                              "aria-label": "Dismiss notice",
                              children: (0, s.jsx)(et.Z, { className: "h-3.5 w-3.5" }),
                            }),
                          ],
                        },
                        e.id,
                      ),
                    ),
                  }),
                (0, s.jsx)("div", {
                  className:
                    "flex items-center justify-end px-4 py-2 border-b border-[var(--border-color)] bg-[linear-gradient(180deg,rgba(18,25,35,.84)_0%,rgba(18,25,35,.74)_100%)] backdrop-blur",
                  children: (0, s.jsx)(v, { connected: c, sessionId: u, providers: f }),
                }),
                (0, s.jsxs)("div", {
                  className:
                    "border-b border-[var(--border-color)] bg-[var(--surface)]/80 backdrop-blur",
                  children: [
                    (0, s.jsxs)("div", {
                      className:
                        "mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-2 px-4 py-3",
                      children: [
                        (0, s.jsxs)("div", {
                          className:
                            "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2 py-1.5",
                          children: [
                            (0, s.jsx)(er.Z, { className: "h-3.5 w-3.5 text-[var(--text-faint)]" }),
                            (0, s.jsx)("input", {
                              value: V,
                              onChange: (e) => Y(e.target.value),
                              placeholder: "Filter sessions",
                              className:
                                "w-[120px] rounded border border-[var(--border-color)] bg-[var(--surface-3)] px-2 py-1 text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]",
                            }),
                            (0, s.jsxs)("select", {
                              value: Z,
                              onChange: (e) => {
                                eE(e.target.value);
                              },
                              className:
                                "min-w-[170px] bg-transparent text-xs text-[var(--text)] outline-none",
                              disabled: O,
                              children: [
                                (0, s.jsx)("option", { value: "", children: "No active session" }),
                                eg.map((e) => (0, s.jsx)("option", { value: e, children: e }, e)),
                              ],
                            }),
                            (0, s.jsx)("button", {
                              onClick: () => {
                                eA();
                              },
                              className:
                                "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]",
                              title: "New session",
                              disabled: O,
                              children: (0, s.jsx)(es.Z, { className: "h-3.5 w-3.5" }),
                            }),
                            (0, s.jsx)("button", {
                              onClick: () => {
                                eT();
                              },
                              className:
                                "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-50",
                              title: "Save active session",
                              disabled: O || !Z,
                              children: (0, s.jsx)(ea.Z, { className: "h-3.5 w-3.5" }),
                            }),
                            (0, s.jsx)("button", {
                              onClick: () => {
                                eR();
                              },
                              className:
                                "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50",
                              title: "Delete active session",
                              disabled: O || !Z,
                              children: (0, s.jsx)(en.Z, { className: "h-3.5 w-3.5" }),
                            }),
                            (0, s.jsxs)("span", {
                              className: "text-[10px] text-[var(--text-faint)]",
                              children: [eg.length, "/", L.length],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className:
                            "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2 py-1.5",
                          children: [
                            (0, s.jsx)(eo.Z, { className: "h-3.5 w-3.5 text-[var(--text-faint)]" }),
                            (0, s.jsx)("input", {
                              value: X,
                              onChange: (e) => G(e.target.value),
                              placeholder: "Filter conversations",
                              className:
                                "w-[140px] rounded border border-[var(--border-color)] bg-[var(--surface-3)] px-2 py-1 text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]",
                            }),
                            (0, s.jsxs)("select", {
                              value: W,
                              onChange: (e) => {
                                eL(e.target.value);
                              },
                              className:
                                "min-w-[190px] bg-transparent text-xs text-[var(--text)] outline-none",
                              disabled: O,
                              children: [
                                (0, s.jsx)("option", { value: "", children: "Load conversation" }),
                                eb.map((e) =>
                                  (0, s.jsxs)(
                                    "option",
                                    {
                                      value: e.id,
                                      children: [e.title, " (", e.message_count, ")"],
                                    },
                                    e.id,
                                  ),
                                ),
                              ],
                            }),
                            (0, s.jsx)("button", {
                              onClick: () => {
                                ek();
                              },
                              className:
                                "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]",
                              title: "Refresh conversations",
                              disabled: O,
                              children: (0, s.jsx)(ei.Z, { className: "h-3.5 w-3.5" }),
                            }),
                            (0, s.jsx)("button", {
                              onClick: () => {
                                eI();
                              },
                              className:
                                "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50",
                              title: "Delete selected conversation",
                              disabled: O || !W,
                              children: (0, s.jsx)(en.Z, { className: "h-3.5 w-3.5" }),
                            }),
                            (0, s.jsxs)("span", {
                              className: "text-[10px] text-[var(--text-faint)]",
                              children: [eb.length, "/", H.length],
                            }),
                          ],
                        }),
                        (0, s.jsxs)("div", {
                          className: "ml-auto flex items-center gap-2",
                          children: [
                            (0, s.jsxs)("button", {
                              onClick: e_,
                              className:
                                "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-3 py-2 text-xs font-medium text-[var(--text-dim)] transition-colors hover:text-[var(--text)]",
                              title: "Start a fresh chat view",
                              children: [
                                (0, s.jsx)(es.Z, { className: "h-3.5 w-3.5" }),
                                "New Chat",
                              ],
                            }),
                            (0, s.jsxs)("button", {
                              onClick: () => {
                                eS();
                              },
                              className: (0, m.cn)(
                                "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
                                R
                                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-hover)]"
                                  : "border-[var(--border-color)] bg-[var(--surface-2)]/70 text-[var(--text-dim)] hover:text-[var(--text)]",
                              ),
                              title: "Toggle web search for new messages",
                              children: [
                                (0, s.jsx)(el.Z, { className: "h-3.5 w-3.5" }),
                                R ? "Web Search ON" : "Web Search OFF",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    U &&
                      (0, s.jsx)("div", {
                        className: "mx-auto w-full max-w-[1120px] px-4 pb-3 text-xs text-red-300",
                        children: U,
                      }),
                    (0, s.jsx)("div", {
                      className:
                        "mx-auto w-full max-w-[1120px] px-4 pb-3 text-[10px] text-[var(--text-faint)]",
                      children:
                        "Shortcuts: Alt+N new chat, Alt+W toggle web search, Ctrl+Shift+R refresh workspace",
                    }),
                  ],
                }),
                (0, s.jsx)("div", {
                  className: "flex-1 overflow-y-auto",
                  children:
                    0 === e.length
                      ? (0, s.jsx)(ed, {})
                      : (0, s.jsx)("div", {
                          className: "max-w-[860px] mx-auto py-5 px-5",
                          children: (0, s.jsxs)("div", {
                            className: "space-y-4",
                            children: [
                              e.map((e, t) =>
                                (0, s.jsx)(
                                  h,
                                  {
                                    role: e.role,
                                    content: e.content,
                                    model: e.model,
                                    sources: e.sources,
                                    streaming: e.streaming,
                                    onUseAsPrompt: eH,
                                    onResend: "user" === e.role ? eP : void 0,
                                    onRegenerate: "assistant" === e.role ? () => eW(t) : void 0,
                                  },
                                  t,
                                ),
                              ),
                              (0, s.jsx)("div", { ref: eh }),
                            ],
                          }),
                        }),
                }),
                (0, s.jsx)("div", {
                  className:
                    "border-t border-[var(--border-color)] bg-[linear-gradient(180deg,rgba(18,25,35,.76)_0%,rgba(18,25,35,.92)_100%)] backdrop-blur py-3",
                  children: (0, s.jsx)(K, {
                    models: eM,
                    selectedModel: r,
                    onModelChange: o,
                    onSend: eD,
                    onStop: ez,
                    isStreaming: g,
                    disabled: !c,
                    placeholder: c ? "Ask LADA anything..." : "Connecting...",
                    value: q,
                    onValueChange: B,
                  }),
                }),
              ],
            });
      }
    },
    573: function (e, t, r) {
      "use strict";
      r.d(t, {
        A5: function () {
          return h;
        },
        AZ: function () {
          return l;
        },
        SH: function () {
          return f;
        },
        YL: function () {
          return m;
        },
        bR: function () {
          return i;
        },
        oJ: function () {
          return c;
        },
        tp: function () {
          return d;
        },
      });
      var s = r(257);
      let a = "lada_auth_token",
        n = "lada_token";
      function o(e) {
        return e.replace(/\/+$/, "");
      }
      function i() {
        let e = s.env.NEXT_PUBLIC_LADA_API_BASE_URL;
        return e && e.trim()
          ? o(e.trim())
          : "3000" === window.location.port
            ? "".concat(window.location.protocol, "//").concat(window.location.hostname, ":5000")
            : o(window.location.origin);
      }
      function l() {
        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "web",
          t = e.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase() || "web",
          r = Math.random().toString(36).slice(2, 10);
        return "".concat(t, "-").concat(Date.now(), "-").concat(r);
      }
      function c() {
        let e = window.localStorage.getItem(a);
        if (e) return e;
        let t = window.localStorage.getItem(n);
        return t ? (window.localStorage.setItem(a, t), window.localStorage.removeItem(n), t) : "";
      }
      function d() {
        (window.localStorage.removeItem(a), window.localStorage.removeItem(n));
      }
      function u(e) {
        if (e.startsWith("http://") || e.startsWith("https://")) return e;
        let t = e.startsWith("/") ? e : "/".concat(e);
        return "".concat(i()).concat(t);
      }
      async function x(e) {
        try {
          return await e.json();
        } catch (e) {
          return {};
        }
      }
      async function m(e) {
        let t = await fetch(u("/auth/login"), {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Request-ID": l("http") },
            body: JSON.stringify({ password: e }),
          }),
          r = await x(t);
        if (!t.ok) throw Error(String(r.detail || r.error || "Login failed"));
        let s = String(r.token || "");
        if (!s) throw Error("Login succeeded but no token was returned.");
        return (
          !(function (e) {
            if (!e) {
              d();
              return;
            }
            window.localStorage.setItem(a, e);
          })(s),
          s
        );
      }
      async function h(e) {
        let t = e || c();
        return (
          !!t &&
          (!!(
            await fetch(u("/auth/check"), {
              method: "GET",
              headers: { Authorization: "Bearer ".concat(t), "X-Request-ID": l("http") },
            })
          ).ok ||
            (d(), !1))
        );
      }
      async function f(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          r = c();
        if (!r) throw Error("You are not authenticated. Please log in.");
        let s = new Headers(t.headers || {});
        return (
          s.set("Authorization", "Bearer ".concat(r)),
          s.has("X-Request-ID") || s.set("X-Request-ID", l("http")),
          fetch(u(e), { ...t, headers: s })
        );
      }
    },
    3448: function (e, t, r) {
      "use strict";
      r.d(t, {
        cn: function () {
          return n;
        },
      });
      var s = r(1994),
        a = r(3335);
      function n() {
        for (var e = arguments.length, t = Array(e), r = 0; r < e; r++) t[r] = arguments[r];
        return (0, a.m6)((0, s.W)(t));
      }
    },
    9973: function (e, t, r) {
      "use strict";
      r.d(t, {
        O: function () {
          return o;
        },
        s: function () {
          return i;
        },
      });
      var s = r(573),
        a = r(257);
      let n = 0;
      function o() {
        return ((n += 1), "".concat(Date.now(), "-").concat(n));
      }
      class i {
        get sessionId() {
          return this._sessionId;
        }
        get connected() {
          return this._connected;
        }
        connect() {
          this.cleanup();
          let e = this.authTokenProvider(),
            t = this.withAuthToken(this.url, e);
          try {
            this.ws = new WebSocket(t);
          } catch (e) {
            this.scheduleReconnect();
            return;
          }
          ((this.ws.onopen = () => {
            ((this._connected = !0),
              this.startPing(),
              this.send({ type: "system", id: o(), data: { action: "models" } }),
              this.send({ type: "system", id: o(), data: { action: "status" } }),
              this.connectHandlers.forEach((e) => e()));
          }),
            (this.ws.onmessage = (e) => {
              let t;
              try {
                t = JSON.parse(e.data);
              } catch (e) {
                return;
              }
              ("system.connected" === t.type && (this._sessionId = t.data.session_id),
                this.messageHandlers.forEach((e) => e(t)));
            }),
            (this.ws.onclose = (e) => {
              ((this._connected = !1),
                this.stopPing(),
                this.disconnectHandlers.forEach((t) => t(e)),
                4001 === e.code && ((this._sessionId = null), (this.autoReconnect = !1)),
                this.scheduleReconnect());
            }),
            (this.ws.onerror = () => {}));
        }
        disconnect() {
          ((this.autoReconnect = !1), this.cleanup());
        }
        send(e) {
          var t;
          if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
            console.warn("[WSClient] Cannot send -- socket is not open");
            return;
          }
          let r = {
            ...e,
            request_id: null !== (t = e.request_id) && void 0 !== t ? t : this.nextRequestId(),
          };
          this.ws.send(JSON.stringify(r));
        }
        sendChat(e) {
          let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            r = arguments.length > 2 ? arguments[2] : void 0,
            s = arguments.length > 3 ? arguments[3] : void 0,
            a = o();
          return (
            this.send({
              type: "chat",
              id: a,
              data: {
                message: e,
                stream: t,
                model: r,
                use_web_search: null == s ? void 0 : s.useWebSearch,
              },
            }),
            a
          );
        }
        onMessage(e) {
          return (
            this.messageHandlers.add(e),
            () => {
              this.messageHandlers.delete(e);
            }
          );
        }
        onMessageType(e, t) {
          let r = (r) => {
            r.type === e && t(r);
          };
          return (
            this.messageHandlers.add(r),
            () => {
              this.messageHandlers.delete(r);
            }
          );
        }
        onConnect(e) {
          return (
            this.connectHandlers.add(e),
            () => {
              this.connectHandlers.delete(e);
            }
          );
        }
        onDisconnect(e) {
          return (
            this.disconnectHandlers.add(e),
            () => {
              this.disconnectHandlers.delete(e);
            }
          );
        }
        cleanup() {
          (this.stopPing(),
            this.clearReconnectTimer(),
            this.ws &&
              ((this.ws.onopen = null),
              (this.ws.onmessage = null),
              (this.ws.onclose = null),
              (this.ws.onerror = null),
              (this.ws.readyState === WebSocket.OPEN ||
                this.ws.readyState === WebSocket.CONNECTING) &&
                this.ws.close(),
              (this.ws = null)),
            (this._connected = !1));
        }
        withAuthToken(e, t) {
          return !t || e.includes("token=")
            ? e
            : ""
                .concat(e)
                .concat(e.includes("?") ? "&" : "?", "token=")
                .concat(encodeURIComponent(t));
        }
        nextRequestId() {
          return (0, s.AZ)(this.requestIdPrefix);
        }
        startPing() {
          (this.stopPing(),
            (this.pingTimer = setInterval(() => {
              this.send({ type: "ping" });
            }, this.pingInterval)));
        }
        stopPing() {
          null !== this.pingTimer && (clearInterval(this.pingTimer), (this.pingTimer = null));
        }
        scheduleReconnect() {
          this.autoReconnect &&
            (this.clearReconnectTimer(),
            (this.reconnectTimer = setTimeout(() => {
              this.connect();
            }, this.reconnectDelay)));
        }
        clearReconnectTimer() {
          null !== this.reconnectTimer &&
            (clearTimeout(this.reconnectTimer), (this.reconnectTimer = null));
        }
        constructor(e = {}) {
          var t, r, n, o, i;
          ((this.ws = null),
            (this.pingTimer = null),
            (this.reconnectTimer = null),
            (this._sessionId = null),
            (this._connected = !1),
            (this.messageHandlers = new Set()),
            (this.connectHandlers = new Set()),
            (this.disconnectHandlers = new Set()),
            (this.url =
              null !== (t = e.url) && void 0 !== t
                ? t
                : (function () {
                    let e = a.env.NEXT_PUBLIC_LADA_WS_URL;
                    if (e && e.trim()) return e.trim();
                    let t = (0, s.bR)();
                    return "".concat(
                      t.startsWith("ws://") || t.startsWith("wss://")
                        ? t
                        : t.startsWith("http://")
                          ? "ws://".concat(t.slice(7))
                          : t.startsWith("https://")
                            ? "wss://".concat(t.slice(8))
                            : t,
                      "/ws",
                    );
                  })()),
            (this.authTokenProvider =
              "function" == typeof e.authToken
                ? e.authToken
                : () => ("string" == typeof e.authToken ? e.authToken : (0, s.oJ)())),
            (this.reconnectDelay = null !== (r = e.reconnectDelay) && void 0 !== r ? r : 3e3),
            (this.pingInterval = null !== (n = e.pingInterval) && void 0 !== n ? n : 3e4),
            (this.autoReconnect = null === (o = e.autoReconnect) || void 0 === o || o),
            (this.requestIdPrefix = null !== (i = e.requestIdPrefix) && void 0 !== i ? i : "ws"));
        }
      }
    },
  },
  function (e) {
    (e.O(0, [407, 127, 971, 117, 744], function () {
      return e((e.s = 1760));
    }),
      (_N_E = e.O()));
  },
]);
