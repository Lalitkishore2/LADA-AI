(() => {
  var e = {};
  ((e.id = 409),
    (e.ids = [409]),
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
      1617: (e, t, r) => {
        "use strict";
        (r.r(t),
          r.d(t, {
            GlobalError: () => i.a,
            __next_app__: () => x,
            originalPathname: () => u,
            pages: () => c,
            routeModule: () => f,
            tree: () => d,
          }),
          r(7352),
          r(5866),
          r(2029));
        var s = r(3191),
          a = r(8716),
          n = r(7922),
          i = r.n(n),
          l = r(5231),
          o = {};
        for (let e in l)
          0 >
            [
              "default",
              "tree",
              "pages",
              "GlobalError",
              "originalPathname",
              "__next_app__",
              "routeModule",
            ].indexOf(e) && (o[e] = () => l[e]);
        r.d(t, o);
        let d = [
            "",
            {
              children: [
                "/_not-found",
                {
                  children: [
                    "__PAGE__",
                    {},
                    {
                      page: [
                        () => Promise.resolve().then(r.t.bind(r, 5866, 23)),
                        "next/dist/client/components/not-found-error",
                      ],
                    },
                  ],
                },
                {},
              ],
            },
            {
              layout: [
                () => Promise.resolve().then(r.bind(r, 2029)),
                "c:\\lada ai\\frontend\\src\\app\\layout.tsx",
              ],
              "not-found": [
                () => Promise.resolve().then(r.t.bind(r, 5866, 23)),
                "next/dist/client/components/not-found-error",
              ],
            },
          ],
          c = [],
          u = "/_not-found/page",
          x = { require: r, loadChunk: () => Promise.resolve() },
          f = new s.AppPageRouteModule({
            definition: {
              kind: a.x.APP_PAGE,
              page: "/_not-found/page",
              pathname: "/_not-found",
              bundlePath: "",
              filename: "",
              appPaths: [],
            },
            userland: { loaderTree: d },
          });
      },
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
      6399: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (function (e, t) {
            for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
          })(t, {
            isNotFoundError: function () {
              return a;
            },
            notFound: function () {
              return s;
            },
          }));
        let r = "NEXT_NOT_FOUND";
        function s() {
          let e = Error(r);
          throw ((e.digest = r), e);
        }
        function a(e) {
          return "object" == typeof e && null !== e && "digest" in e && e.digest === r;
        }
        ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
          void 0 === t.default.__esModule &&
          (Object.defineProperty(t.default, "__esModule", { value: !0 }),
          Object.assign(t.default, t),
          (e.exports = t.default));
      },
      7352: (e, t, r) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (function (e, t) {
            for (var r in t) Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
          })(t, {
            PARALLEL_ROUTE_DEFAULT_PATH: function () {
              return a;
            },
            default: function () {
              return n;
            },
          }));
        let s = r(6399),
          a = "next/dist/client/components/parallel-route-default.js";
        function n() {
          (0, s.notFound)();
        }
        ("function" == typeof t.default || ("object" == typeof t.default && null !== t.default)) &&
          void 0 === t.default.__esModule &&
          (Object.defineProperty(t.default, "__esModule", { value: !0 }),
          Object.assign(t.default, t),
          (e.exports = t.default));
      },
      2029: (e, t, r) => {
        "use strict";
        (r.r(t), r.d(t, { default: () => p, metadata: () => h }));
        var s = r(9510),
          a = r(1322),
          n = r.n(a),
          i = r(9176),
          l = r.n(i),
          o = r(4056),
          d = r.n(o),
          c = r(7371),
          u = r(1242),
          x = r(3698),
          f = r(5535),
          m = r(7612);
        r(5023);
        let h = {
          title: "LADA - Language Agnostic Digital Assistant",
          description: "AI-powered desktop assistant with multi-provider support",
        };
        function p({ children: e }) {
          return s.jsx("html", {
            lang: "en",
            className: `${n().variable} ${l().variable} ${d().variable}`,
            children: (0, s.jsxs)("body", {
              className: "min-h-screen flex bg-[var(--bg)] text-[var(--text)]",
              children: [
                (0, s.jsxs)("aside", {
                  className:
                    "hidden md:flex w-[72px] flex-col items-center py-4 gap-3 border-r border-[var(--border)]/70 bg-[linear-gradient(180deg,rgba(18,25,35,.96)_0%,rgba(15,21,30,.96)_100%)] shadow-[8px_0_24px_rgba(0,0,0,.28)]",
                  children: [
                    s.jsx(c.default, {
                      href: "/",
                      className:
                        "mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] text-white font-bold text-sm shadow-[0_8px_18px_rgba(16,163,127,.3)]",
                      children: "L",
                    }),
                    s.jsx(c.default, {
                      href: "/",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Chat",
                      children: s.jsx(u.Z, { className: "w-5 h-5" }),
                    }),
                    s.jsx(c.default, {
                      href: "/models",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Models",
                      children: s.jsx(x.Z, { className: "w-5 h-5" }),
                    }),
                    s.jsx(c.default, {
                      href: "/remote",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Remote",
                      children: s.jsx(f.Z, { className: "w-5 h-5" }),
                    }),
                    s.jsx("div", { className: "flex-1" }),
                    s.jsx(c.default, {
                      href: "/settings",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Settings",
                      children: s.jsx(m.Z, { className: "w-5 h-5" }),
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className:
                    "md:hidden fixed top-0 left-0 right-0 h-14 border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(18,25,35,.9)_0%,rgba(16,22,31,.84)_100%)] backdrop-blur flex items-center justify-between px-4 z-50",
                  children: [
                    (0, s.jsxs)(c.default, {
                      href: "/",
                      className: "flex items-center gap-2 text-lg",
                      children: [
                        s.jsx("span", {
                          className:
                            "w-8 h-8 rounded-lg bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] flex items-center justify-center text-white text-sm shadow-[0_6px_16px_rgba(16,163,127,.25)]",
                          children: "L",
                        }),
                        s.jsx("span", {
                          className: "text-[var(--text)] font-semibold tracking-[0.01em]",
                          children: "LADA",
                        }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        s.jsx(c.default, {
                          href: "/",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: s.jsx(u.Z, { className: "w-5 h-5" }),
                        }),
                        s.jsx(c.default, {
                          href: "/models",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: s.jsx(x.Z, { className: "w-5 h-5" }),
                        }),
                        s.jsx(c.default, {
                          href: "/remote",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: s.jsx(f.Z, { className: "w-5 h-5" }),
                        }),
                        s.jsx(c.default, {
                          href: "/settings",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: s.jsx(m.Z, { className: "w-5 h-5" }),
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsx("main", { className: "flex-1 flex flex-col md:pt-0 pt-14", children: e }),
              ],
            }),
          });
        }
      },
      5023: () => {},
    }));
  var t = require("../../webpack-runtime.js");
  t.C(e);
  var r = (e) => t((t.s = e)),
    s = t.X(0, [440], () => r(1617));
  module.exports = s;
})();
