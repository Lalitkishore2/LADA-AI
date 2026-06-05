(() => {
  var e = {};
  ((e.id = 931),
    (e.ids = [931]),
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
      1032: (e, t, n) => {
        "use strict";
        (n.r(t),
          n.d(t, {
            GlobalError: () => a.a,
            __next_app__: () => h,
            originalPathname: () => d,
            pages: () => c,
            routeModule: () => f,
            tree: () => u,
          }),
          n(5480),
          n(2029),
          n(5866));
        var r = n(3191),
          i = n(8716),
          o = n(7922),
          a = n.n(o),
          s = n(5231),
          l = {};
        for (let e in s)
          0 >
            [
              "default",
              "tree",
              "pages",
              "GlobalError",
              "originalPathname",
              "__next_app__",
              "routeModule",
            ].indexOf(e) && (l[e] = () => s[e]);
        n.d(t, l);
        let u = [
            "",
            {
              children: [
                "__PAGE__",
                {},
                {
                  page: [
                    () => Promise.resolve().then(n.bind(n, 5480)),
                    "c:\\lada ai\\frontend\\src\\app\\page.tsx",
                  ],
                },
              ],
            },
            {
              layout: [
                () => Promise.resolve().then(n.bind(n, 2029)),
                "c:\\lada ai\\frontend\\src\\app\\layout.tsx",
              ],
              "not-found": [
                () => Promise.resolve().then(n.t.bind(n, 5866, 23)),
                "next/dist/client/components/not-found-error",
              ],
            },
          ],
          c = ["c:\\lada ai\\frontend\\src\\app\\page.tsx"],
          d = "/page",
          h = { require: n, loadChunk: () => Promise.resolve() },
          f = new r.AppPageRouteModule({
            definition: {
              kind: i.x.APP_PAGE,
              page: "/page",
              pathname: "/",
              bundlePath: "",
              filename: "",
              appPaths: [],
            },
            userland: { loaderTree: u },
          });
      },
      7343: (e, t, n) => {
        (Promise.resolve().then(n.bind(n, 637)), Promise.resolve().then(n.t.bind(n, 9404, 23)));
      },
      1162: (e, t, n) => {
        (Promise.resolve().then(n.t.bind(n, 2994, 23)),
          Promise.resolve().then(n.t.bind(n, 6114, 23)),
          Promise.resolve().then(n.t.bind(n, 9727, 23)),
          Promise.resolve().then(n.t.bind(n, 9671, 23)),
          Promise.resolve().then(n.t.bind(n, 1868, 23)),
          Promise.resolve().then(n.t.bind(n, 4759, 23)));
      },
      8164: (e, t, n) => {
        Promise.resolve().then(n.bind(n, 8074));
      },
      1771: (e) => {
        "use strict";
        var t = Object.prototype.hasOwnProperty,
          n = Object.prototype.toString,
          r = Object.defineProperty,
          i = Object.getOwnPropertyDescriptor,
          o = function (e) {
            return "function" == typeof Array.isArray
              ? Array.isArray(e)
              : "[object Array]" === n.call(e);
          },
          a = function (e) {
            if (!e || "[object Object]" !== n.call(e)) return !1;
            var r,
              i = t.call(e, "constructor"),
              o =
                e.constructor &&
                e.constructor.prototype &&
                t.call(e.constructor.prototype, "isPrototypeOf");
            if (e.constructor && !i && !o) return !1;
            for (r in e);
            return void 0 === r || t.call(e, r);
          },
          s = function (e, t) {
            r && "__proto__" === t.name
              ? r(e, t.name, { enumerable: !0, configurable: !0, value: t.newValue, writable: !0 })
              : (e[t.name] = t.newValue);
          },
          l = function (e, n) {
            if ("__proto__" === n) {
              if (!t.call(e, n)) return;
              if (i) return i(e, n).value;
            }
            return e[n];
          };
        e.exports = function e() {
          var t,
            n,
            r,
            i,
            u,
            c,
            d = arguments[0],
            h = 1,
            f = arguments.length,
            p = !1;
          for (
            "boolean" == typeof d && ((p = d), (d = arguments[1] || {}), (h = 2)),
              (null == d || ("object" != typeof d && "function" != typeof d)) && (d = {});
            h < f;
            ++h
          )
            if (((t = arguments[h]), null != t))
              for (n in t)
                ((r = l(d, n)),
                  d !== (i = l(t, n)) &&
                    (p && i && (a(i) || (u = o(i)))
                      ? (u ? ((u = !1), (c = r && o(r) ? r : [])) : (c = r && a(r) ? r : {}),
                        s(d, { name: n, newValue: e(p, c, i) }))
                      : void 0 !== i && s(d, { name: n, newValue: i })));
          return d;
        };
      },
      4201: (e) => {
        "use strict";
        var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
          n = /\n/g,
          r = /^\s*/,
          i = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
          o = /^:\s*/,
          a = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
          s = /^[;\s]*/,
          l = /^\s+|\s+$/g;
        function u(e) {
          return e ? e.replace(l, "") : "";
        }
        e.exports = function (e, l) {
          if ("string" != typeof e) throw TypeError("First argument must be a string");
          if (!e) return [];
          l = l || {};
          var c = 1,
            d = 1;
          function h(e) {
            var t = e.match(n);
            t && (c += t.length);
            var r = e.lastIndexOf("\n");
            d = ~r ? e.length - r : d + e.length;
          }
          function f() {
            var e = { line: c, column: d };
            return function (t) {
              return ((t.position = new p(e)), g(r), t);
            };
          }
          function p(e) {
            ((this.start = e), (this.end = { line: c, column: d }), (this.source = l.source));
          }
          function m(t) {
            var n = Error(l.source + ":" + c + ":" + d + ": " + t);
            if (
              ((n.reason = t),
              (n.filename = l.source),
              (n.line = c),
              (n.column = d),
              (n.source = e),
              l.silent)
            );
            else throw n;
          }
          function g(t) {
            var n = t.exec(e);
            if (n) {
              var r = n[0];
              return (h(r), (e = e.slice(r.length)), n);
            }
          }
          function y(e) {
            var t;
            for (e = e || []; (t = v()); ) !1 !== t && e.push(t);
            return e;
          }
          function v() {
            var t = f();
            if ("/" == e.charAt(0) && "*" == e.charAt(1)) {
              for (var n = 2; "" != e.charAt(n) && ("*" != e.charAt(n) || "/" != e.charAt(n + 1)); )
                ++n;
              if (((n += 2), "" === e.charAt(n - 1))) return m("End of comment missing");
              var r = e.slice(2, n - 2);
              return (
                (d += 2), h(r), (e = e.slice(n)), (d += 2), t({ type: "comment", comment: r })
              );
            }
          }
          return (
            (p.prototype.content = e),
            g(r),
            (function () {
              var e,
                n = [];
              for (
                y(n);
                (e = (function () {
                  var e = f(),
                    n = g(i);
                  if (n) {
                    if ((v(), !g(o))) return m("property missing ':'");
                    var r = g(a),
                      l = e({
                        type: "declaration",
                        property: u(n[0].replace(t, "")),
                        value: r ? u(r[0].replace(t, "")) : "",
                      });
                    return (g(s), l);
                  }
                })());
              )
                !1 !== e && (n.push(e), y(n));
              return n;
            })()
          );
        };
      },
      8360: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("brain", [
          ["path", { d: "M12 18V5", key: "adv99a" }],
          ["path", { d: "M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4", key: "1e3is1" }],
          ["path", { d: "M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5", key: "1gqd8o" }],
          ["path", { d: "M17.997 5.125a4 4 0 0 1 2.526 5.77", key: "iwvgf7" }],
          ["path", { d: "M18 18a4 4 0 0 0 2-7.464", key: "efp6ie" }],
          ["path", { d: "M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517", key: "1gq6am" }],
          ["path", { d: "M6 18a4 4 0 0 1-2-7.464", key: "k1g0md" }],
          ["path", { d: "M6.003 5.125a4 4 0 0 0-2.526 5.77", key: "q97ue3" }],
        ]);
      },
      4550: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("code-xml", [
          ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
          ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
          ["path", { d: "m14.5 4-5 16", key: "e7oirm" }],
        ]);
      },
      8932: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("folder-open", [
          [
            "path",
            {
              d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
              key: "usdka0",
            },
          ],
        ]);
      },
      1405: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("refresh-cw", [
          ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
          ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
          ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
          ["path", { d: "M8 16H3v5", key: "1cv678" }],
        ]);
      },
      1572: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("sparkles", [
          [
            "path",
            {
              d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
              key: "1s2grr",
            },
          ],
          ["path", { d: "M20 2v4", key: "1rf3ol" }],
          ["path", { d: "M22 4h-4", key: "gwowj6" }],
          ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
        ]);
      },
      8091: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("trash-2", [
          ["path", { d: "M10 11v6", key: "nco0om" }],
          ["path", { d: "M14 11v6", key: "outv1u" }],
          ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
          ["path", { d: "M3 6h18", key: "d0wm0j" }],
          ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
        ]);
      },
      949: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("triangle-alert", [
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
      3634: (e, t, n) => {
        "use strict";
        n.d(t, { Z: () => r });
        let r = (0, n(5709).Z)("zap", [
          [
            "path",
            {
              d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
              key: "1xq2db",
            },
          ],
        ]);
      },
      7855: function (e, t, n) {
        "use strict";
        var r = (
            (this && this.__importDefault) ||
            function (e) {
              return e && e.__esModule ? e : { default: e };
            }
          )(n(6773)),
          i = n(8787);
        function o(e, t) {
          var n = {};
          return (
            e &&
              "string" == typeof e &&
              (0, r.default)(e, function (e, r) {
                e && r && (n[(0, i.camelCase)(e, t)] = r);
              }),
            n
          );
        }
        ((o.default = o), (e.exports = o));
      },
      8787: (e, t) => {
        "use strict";
        (Object.defineProperty(t, "__esModule", { value: !0 }), (t.camelCase = void 0));
        var n = /^--[a-zA-Z0-9_-]+$/,
          r = /-([a-z])/g,
          i = /^[^-]+$/,
          o = /^-(webkit|moz|ms|o|khtml)-/,
          a = /^-(ms)-/,
          s = function (e, t) {
            return t.toUpperCase();
          },
          l = function (e, t) {
            return "".concat(t, "-");
          };
        t.camelCase = function (e, t) {
          var u;
          return (void 0 === t && (t = {}), !(u = e) || i.test(u) || n.test(u))
            ? e
            : ((e = e.toLowerCase()),
              (e = t.reactCompat ? e.replace(a, l) : e.replace(o, l)).replace(r, s));
        };
      },
      6773: function (e, t, n) {
        "use strict";
        var r =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
        (Object.defineProperty(t, "__esModule", { value: !0 }),
          (t.default = function (e, t) {
            let n = null;
            if (!e || "string" != typeof e) return n;
            let r = (0, i.default)(e),
              o = "function" == typeof t;
            return (
              r.forEach((e) => {
                if ("declaration" !== e.type) return;
                let { property: r, value: i } = e;
                o ? t(r, i, e) : i && ((n = n || {})[r] = i);
              }),
              n
            );
          }));
        let i = r(n(4201));
      },
      8074: (e, t, n) => {
        "use strict";
        let r, i, o, a, s, l;
        (n.r(t), n.d(t, { default: () => gt }));
        var u,
          c,
          d,
          h = {};
        (n.r(h),
          n.d(h, {
            boolean: () => D,
            booleanish: () => j,
            commaOrSpaceSeparated: () => I,
            commaSeparated: () => L,
            number: () => R,
            overloadedBoolean: () => M,
            spaceSeparated: () => N,
          }));
        var f = {};
        (n.r(f),
          n.d(f, {
            attentionMarkers: () => tz,
            contentInitial: () => tO,
            disable: () => tU,
            document: () => tI,
            flow: () => tV,
            flowInitial: () => tF,
            insideSpan: () => t_,
            string: () => tq,
            text: () => tB,
          }));
        var p = n(326),
          m = n(7577),
          g = n.t(m, 2),
          y = n.n(m);
        let v = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
          x = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
          b = {};
        function w(e, t) {
          return ((t || b).jsx ? x : v).test(e);
        }
        let k = /[ \t\n\f\r]/g;
        function S(e) {
          return "" === e.replace(k, "");
        }
        class E {
          constructor(e, t, n) {
            ((this.normal = t), (this.property = e), n && (this.space = n));
          }
        }
        function C(e, t) {
          let n = {},
            r = {};
          for (let t of e) (Object.assign(n, t.property), Object.assign(r, t.normal));
          return new E(n, r, t);
        }
        function T(e) {
          return e.toLowerCase();
        }
        ((E.prototype.normal = {}), (E.prototype.property = {}), (E.prototype.space = void 0));
        class A {
          constructor(e, t) {
            ((this.attribute = t), (this.property = e));
          }
        }
        ((A.prototype.attribute = ""),
          (A.prototype.booleanish = !1),
          (A.prototype.boolean = !1),
          (A.prototype.commaOrSpaceSeparated = !1),
          (A.prototype.commaSeparated = !1),
          (A.prototype.defined = !1),
          (A.prototype.mustUseProperty = !1),
          (A.prototype.number = !1),
          (A.prototype.overloadedBoolean = !1),
          (A.prototype.property = ""),
          (A.prototype.spaceSeparated = !1),
          (A.prototype.space = void 0));
        let P = 0,
          D = O(),
          j = O(),
          M = O(),
          R = O(),
          N = O(),
          L = O(),
          I = O();
        function O() {
          return 2 ** ++P;
        }
        let F = Object.keys(h);
        class V extends A {
          constructor(e, t, n, r) {
            let i = -1;
            if (
              (super(e, t),
              (function (e, t, n) {
                n && (e[t] = n);
              })(this, "space", r),
              "number" == typeof n)
            )
              for (; ++i < F.length; ) {
                let e = F[i];
                (function (e, t, n) {
                  n && (e[t] = n);
                })(this, F[i], (n & h[e]) === h[e]);
              }
          }
        }
        function q(e) {
          let t = {},
            n = {};
          for (let [r, i] of Object.entries(e.properties)) {
            let o = new V(r, e.transform(e.attributes || {}, r), i, e.space);
            (e.mustUseProperty && e.mustUseProperty.includes(r) && (o.mustUseProperty = !0),
              (t[r] = o),
              (n[T(r)] = r),
              (n[T(o.attribute)] = r));
          }
          return new E(t, n, e.space);
        }
        V.prototype.defined = !0;
        let B = q({
          properties: {
            ariaActiveDescendant: null,
            ariaAtomic: j,
            ariaAutoComplete: null,
            ariaBusy: j,
            ariaChecked: j,
            ariaColCount: R,
            ariaColIndex: R,
            ariaColSpan: R,
            ariaControls: N,
            ariaCurrent: null,
            ariaDescribedBy: N,
            ariaDetails: null,
            ariaDisabled: j,
            ariaDropEffect: N,
            ariaErrorMessage: null,
            ariaExpanded: j,
            ariaFlowTo: N,
            ariaGrabbed: j,
            ariaHasPopup: null,
            ariaHidden: j,
            ariaInvalid: null,
            ariaKeyShortcuts: null,
            ariaLabel: null,
            ariaLabelledBy: N,
            ariaLevel: R,
            ariaLive: null,
            ariaModal: j,
            ariaMultiLine: j,
            ariaMultiSelectable: j,
            ariaOrientation: null,
            ariaOwns: N,
            ariaPlaceholder: null,
            ariaPosInSet: R,
            ariaPressed: j,
            ariaReadOnly: j,
            ariaRelevant: null,
            ariaRequired: j,
            ariaRoleDescription: N,
            ariaRowCount: R,
            ariaRowIndex: R,
            ariaRowSpan: R,
            ariaSelected: j,
            ariaSetSize: R,
            ariaSort: null,
            ariaValueMax: R,
            ariaValueMin: R,
            ariaValueNow: R,
            ariaValueText: null,
            role: null,
          },
          transform: (e, t) => ("role" === t ? t : "aria-" + t.slice(4).toLowerCase()),
        });
        function _(e, t) {
          return t in e ? e[t] : t;
        }
        function z(e, t) {
          return _(e, t.toLowerCase());
        }
        let U = q({
            attributes: {
              acceptcharset: "accept-charset",
              classname: "class",
              htmlfor: "for",
              httpequiv: "http-equiv",
            },
            mustUseProperty: ["checked", "multiple", "muted", "selected"],
            properties: {
              abbr: null,
              accept: L,
              acceptCharset: N,
              accessKey: N,
              action: null,
              allow: null,
              allowFullScreen: D,
              allowPaymentRequest: D,
              allowUserMedia: D,
              alt: null,
              as: null,
              async: D,
              autoCapitalize: null,
              autoComplete: N,
              autoFocus: D,
              autoPlay: D,
              blocking: N,
              capture: null,
              charSet: null,
              checked: D,
              cite: null,
              className: N,
              cols: R,
              colSpan: null,
              content: null,
              contentEditable: j,
              controls: D,
              controlsList: N,
              coords: R | L,
              crossOrigin: null,
              data: null,
              dateTime: null,
              decoding: null,
              default: D,
              defer: D,
              dir: null,
              dirName: null,
              disabled: D,
              download: M,
              draggable: j,
              encType: null,
              enterKeyHint: null,
              fetchPriority: null,
              form: null,
              formAction: null,
              formEncType: null,
              formMethod: null,
              formNoValidate: D,
              formTarget: null,
              headers: N,
              height: R,
              hidden: M,
              high: R,
              href: null,
              hrefLang: null,
              htmlFor: N,
              httpEquiv: N,
              id: null,
              imageSizes: null,
              imageSrcSet: null,
              inert: D,
              inputMode: null,
              integrity: null,
              is: null,
              isMap: D,
              itemId: null,
              itemProp: N,
              itemRef: N,
              itemScope: D,
              itemType: N,
              kind: null,
              label: null,
              lang: null,
              language: null,
              list: null,
              loading: null,
              loop: D,
              low: R,
              manifest: null,
              max: null,
              maxLength: R,
              media: null,
              method: null,
              min: null,
              minLength: R,
              multiple: D,
              muted: D,
              name: null,
              nonce: null,
              noModule: D,
              noValidate: D,
              onAbort: null,
              onAfterPrint: null,
              onAuxClick: null,
              onBeforeMatch: null,
              onBeforePrint: null,
              onBeforeToggle: null,
              onBeforeUnload: null,
              onBlur: null,
              onCancel: null,
              onCanPlay: null,
              onCanPlayThrough: null,
              onChange: null,
              onClick: null,
              onClose: null,
              onContextLost: null,
              onContextMenu: null,
              onContextRestored: null,
              onCopy: null,
              onCueChange: null,
              onCut: null,
              onDblClick: null,
              onDrag: null,
              onDragEnd: null,
              onDragEnter: null,
              onDragExit: null,
              onDragLeave: null,
              onDragOver: null,
              onDragStart: null,
              onDrop: null,
              onDurationChange: null,
              onEmptied: null,
              onEnded: null,
              onError: null,
              onFocus: null,
              onFormData: null,
              onHashChange: null,
              onInput: null,
              onInvalid: null,
              onKeyDown: null,
              onKeyPress: null,
              onKeyUp: null,
              onLanguageChange: null,
              onLoad: null,
              onLoadedData: null,
              onLoadedMetadata: null,
              onLoadEnd: null,
              onLoadStart: null,
              onMessage: null,
              onMessageError: null,
              onMouseDown: null,
              onMouseEnter: null,
              onMouseLeave: null,
              onMouseMove: null,
              onMouseOut: null,
              onMouseOver: null,
              onMouseUp: null,
              onOffline: null,
              onOnline: null,
              onPageHide: null,
              onPageShow: null,
              onPaste: null,
              onPause: null,
              onPlay: null,
              onPlaying: null,
              onPopState: null,
              onProgress: null,
              onRateChange: null,
              onRejectionHandled: null,
              onReset: null,
              onResize: null,
              onScroll: null,
              onScrollEnd: null,
              onSecurityPolicyViolation: null,
              onSeeked: null,
              onSeeking: null,
              onSelect: null,
              onSlotChange: null,
              onStalled: null,
              onStorage: null,
              onSubmit: null,
              onSuspend: null,
              onTimeUpdate: null,
              onToggle: null,
              onUnhandledRejection: null,
              onUnload: null,
              onVolumeChange: null,
              onWaiting: null,
              onWheel: null,
              open: D,
              optimum: R,
              pattern: null,
              ping: N,
              placeholder: null,
              playsInline: D,
              popover: null,
              popoverTarget: null,
              popoverTargetAction: null,
              poster: null,
              preload: null,
              readOnly: D,
              referrerPolicy: null,
              rel: N,
              required: D,
              reversed: D,
              rows: R,
              rowSpan: R,
              sandbox: N,
              scope: null,
              scoped: D,
              seamless: D,
              selected: D,
              shadowRootClonable: D,
              shadowRootDelegatesFocus: D,
              shadowRootMode: null,
              shape: null,
              size: R,
              sizes: null,
              slot: null,
              span: R,
              spellCheck: j,
              src: null,
              srcDoc: null,
              srcLang: null,
              srcSet: null,
              start: R,
              step: null,
              style: null,
              tabIndex: R,
              target: null,
              title: null,
              translate: null,
              type: null,
              typeMustMatch: D,
              useMap: null,
              value: j,
              width: R,
              wrap: null,
              writingSuggestions: null,
              align: null,
              aLink: null,
              archive: N,
              axis: null,
              background: null,
              bgColor: null,
              border: R,
              borderColor: null,
              bottomMargin: R,
              cellPadding: null,
              cellSpacing: null,
              char: null,
              charOff: null,
              classId: null,
              clear: null,
              code: null,
              codeBase: null,
              codeType: null,
              color: null,
              compact: D,
              declare: D,
              event: null,
              face: null,
              frame: null,
              frameBorder: null,
              hSpace: R,
              leftMargin: R,
              link: null,
              longDesc: null,
              lowSrc: null,
              marginHeight: R,
              marginWidth: R,
              noResize: D,
              noHref: D,
              noShade: D,
              noWrap: D,
              object: null,
              profile: null,
              prompt: null,
              rev: null,
              rightMargin: R,
              rules: null,
              scheme: null,
              scrolling: j,
              standby: null,
              summary: null,
              text: null,
              topMargin: R,
              valueType: null,
              version: null,
              vAlign: null,
              vLink: null,
              vSpace: R,
              allowTransparency: null,
              autoCorrect: null,
              autoSave: null,
              disablePictureInPicture: D,
              disableRemotePlayback: D,
              prefix: null,
              property: null,
              results: R,
              security: null,
              unselectable: null,
            },
            space: "html",
            transform: z,
          }),
          H = q({
            attributes: {
              accentHeight: "accent-height",
              alignmentBaseline: "alignment-baseline",
              arabicForm: "arabic-form",
              baselineShift: "baseline-shift",
              capHeight: "cap-height",
              className: "class",
              clipPath: "clip-path",
              clipRule: "clip-rule",
              colorInterpolation: "color-interpolation",
              colorInterpolationFilters: "color-interpolation-filters",
              colorProfile: "color-profile",
              colorRendering: "color-rendering",
              crossOrigin: "crossorigin",
              dataType: "datatype",
              dominantBaseline: "dominant-baseline",
              enableBackground: "enable-background",
              fillOpacity: "fill-opacity",
              fillRule: "fill-rule",
              floodColor: "flood-color",
              floodOpacity: "flood-opacity",
              fontFamily: "font-family",
              fontSize: "font-size",
              fontSizeAdjust: "font-size-adjust",
              fontStretch: "font-stretch",
              fontStyle: "font-style",
              fontVariant: "font-variant",
              fontWeight: "font-weight",
              glyphName: "glyph-name",
              glyphOrientationHorizontal: "glyph-orientation-horizontal",
              glyphOrientationVertical: "glyph-orientation-vertical",
              hrefLang: "hreflang",
              horizAdvX: "horiz-adv-x",
              horizOriginX: "horiz-origin-x",
              horizOriginY: "horiz-origin-y",
              imageRendering: "image-rendering",
              letterSpacing: "letter-spacing",
              lightingColor: "lighting-color",
              markerEnd: "marker-end",
              markerMid: "marker-mid",
              markerStart: "marker-start",
              navDown: "nav-down",
              navDownLeft: "nav-down-left",
              navDownRight: "nav-down-right",
              navLeft: "nav-left",
              navNext: "nav-next",
              navPrev: "nav-prev",
              navRight: "nav-right",
              navUp: "nav-up",
              navUpLeft: "nav-up-left",
              navUpRight: "nav-up-right",
              onAbort: "onabort",
              onActivate: "onactivate",
              onAfterPrint: "onafterprint",
              onBeforePrint: "onbeforeprint",
              onBegin: "onbegin",
              onCancel: "oncancel",
              onCanPlay: "oncanplay",
              onCanPlayThrough: "oncanplaythrough",
              onChange: "onchange",
              onClick: "onclick",
              onClose: "onclose",
              onCopy: "oncopy",
              onCueChange: "oncuechange",
              onCut: "oncut",
              onDblClick: "ondblclick",
              onDrag: "ondrag",
              onDragEnd: "ondragend",
              onDragEnter: "ondragenter",
              onDragExit: "ondragexit",
              onDragLeave: "ondragleave",
              onDragOver: "ondragover",
              onDragStart: "ondragstart",
              onDrop: "ondrop",
              onDurationChange: "ondurationchange",
              onEmptied: "onemptied",
              onEnd: "onend",
              onEnded: "onended",
              onError: "onerror",
              onFocus: "onfocus",
              onFocusIn: "onfocusin",
              onFocusOut: "onfocusout",
              onHashChange: "onhashchange",
              onInput: "oninput",
              onInvalid: "oninvalid",
              onKeyDown: "onkeydown",
              onKeyPress: "onkeypress",
              onKeyUp: "onkeyup",
              onLoad: "onload",
              onLoadedData: "onloadeddata",
              onLoadedMetadata: "onloadedmetadata",
              onLoadStart: "onloadstart",
              onMessage: "onmessage",
              onMouseDown: "onmousedown",
              onMouseEnter: "onmouseenter",
              onMouseLeave: "onmouseleave",
              onMouseMove: "onmousemove",
              onMouseOut: "onmouseout",
              onMouseOver: "onmouseover",
              onMouseUp: "onmouseup",
              onMouseWheel: "onmousewheel",
              onOffline: "onoffline",
              onOnline: "ononline",
              onPageHide: "onpagehide",
              onPageShow: "onpageshow",
              onPaste: "onpaste",
              onPause: "onpause",
              onPlay: "onplay",
              onPlaying: "onplaying",
              onPopState: "onpopstate",
              onProgress: "onprogress",
              onRateChange: "onratechange",
              onRepeat: "onrepeat",
              onReset: "onreset",
              onResize: "onresize",
              onScroll: "onscroll",
              onSeeked: "onseeked",
              onSeeking: "onseeking",
              onSelect: "onselect",
              onShow: "onshow",
              onStalled: "onstalled",
              onStorage: "onstorage",
              onSubmit: "onsubmit",
              onSuspend: "onsuspend",
              onTimeUpdate: "ontimeupdate",
              onToggle: "ontoggle",
              onUnload: "onunload",
              onVolumeChange: "onvolumechange",
              onWaiting: "onwaiting",
              onZoom: "onzoom",
              overlinePosition: "overline-position",
              overlineThickness: "overline-thickness",
              paintOrder: "paint-order",
              panose1: "panose-1",
              pointerEvents: "pointer-events",
              referrerPolicy: "referrerpolicy",
              renderingIntent: "rendering-intent",
              shapeRendering: "shape-rendering",
              stopColor: "stop-color",
              stopOpacity: "stop-opacity",
              strikethroughPosition: "strikethrough-position",
              strikethroughThickness: "strikethrough-thickness",
              strokeDashArray: "stroke-dasharray",
              strokeDashOffset: "stroke-dashoffset",
              strokeLineCap: "stroke-linecap",
              strokeLineJoin: "stroke-linejoin",
              strokeMiterLimit: "stroke-miterlimit",
              strokeOpacity: "stroke-opacity",
              strokeWidth: "stroke-width",
              tabIndex: "tabindex",
              textAnchor: "text-anchor",
              textDecoration: "text-decoration",
              textRendering: "text-rendering",
              transformOrigin: "transform-origin",
              typeOf: "typeof",
              underlinePosition: "underline-position",
              underlineThickness: "underline-thickness",
              unicodeBidi: "unicode-bidi",
              unicodeRange: "unicode-range",
              unitsPerEm: "units-per-em",
              vAlphabetic: "v-alphabetic",
              vHanging: "v-hanging",
              vIdeographic: "v-ideographic",
              vMathematical: "v-mathematical",
              vectorEffect: "vector-effect",
              vertAdvY: "vert-adv-y",
              vertOriginX: "vert-origin-x",
              vertOriginY: "vert-origin-y",
              wordSpacing: "word-spacing",
              writingMode: "writing-mode",
              xHeight: "x-height",
              playbackOrder: "playbackorder",
              timelineBegin: "timelinebegin",
            },
            properties: {
              about: I,
              accentHeight: R,
              accumulate: null,
              additive: null,
              alignmentBaseline: null,
              alphabetic: R,
              amplitude: R,
              arabicForm: null,
              ascent: R,
              attributeName: null,
              attributeType: null,
              azimuth: R,
              bandwidth: null,
              baselineShift: null,
              baseFrequency: null,
              baseProfile: null,
              bbox: null,
              begin: null,
              bias: R,
              by: null,
              calcMode: null,
              capHeight: R,
              className: N,
              clip: null,
              clipPath: null,
              clipPathUnits: null,
              clipRule: null,
              color: null,
              colorInterpolation: null,
              colorInterpolationFilters: null,
              colorProfile: null,
              colorRendering: null,
              content: null,
              contentScriptType: null,
              contentStyleType: null,
              crossOrigin: null,
              cursor: null,
              cx: null,
              cy: null,
              d: null,
              dataType: null,
              defaultAction: null,
              descent: R,
              diffuseConstant: R,
              direction: null,
              display: null,
              dur: null,
              divisor: R,
              dominantBaseline: null,
              download: D,
              dx: null,
              dy: null,
              edgeMode: null,
              editable: null,
              elevation: R,
              enableBackground: null,
              end: null,
              event: null,
              exponent: R,
              externalResourcesRequired: null,
              fill: null,
              fillOpacity: R,
              fillRule: null,
              filter: null,
              filterRes: null,
              filterUnits: null,
              floodColor: null,
              floodOpacity: null,
              focusable: null,
              focusHighlight: null,
              fontFamily: null,
              fontSize: null,
              fontSizeAdjust: null,
              fontStretch: null,
              fontStyle: null,
              fontVariant: null,
              fontWeight: null,
              format: null,
              fr: null,
              from: null,
              fx: null,
              fy: null,
              g1: L,
              g2: L,
              glyphName: L,
              glyphOrientationHorizontal: null,
              glyphOrientationVertical: null,
              glyphRef: null,
              gradientTransform: null,
              gradientUnits: null,
              handler: null,
              hanging: R,
              hatchContentUnits: null,
              hatchUnits: null,
              height: null,
              href: null,
              hrefLang: null,
              horizAdvX: R,
              horizOriginX: R,
              horizOriginY: R,
              id: null,
              ideographic: R,
              imageRendering: null,
              initialVisibility: null,
              in: null,
              in2: null,
              intercept: R,
              k: R,
              k1: R,
              k2: R,
              k3: R,
              k4: R,
              kernelMatrix: I,
              kernelUnitLength: null,
              keyPoints: null,
              keySplines: null,
              keyTimes: null,
              kerning: null,
              lang: null,
              lengthAdjust: null,
              letterSpacing: null,
              lightingColor: null,
              limitingConeAngle: R,
              local: null,
              markerEnd: null,
              markerMid: null,
              markerStart: null,
              markerHeight: null,
              markerUnits: null,
              markerWidth: null,
              mask: null,
              maskContentUnits: null,
              maskUnits: null,
              mathematical: null,
              max: null,
              media: null,
              mediaCharacterEncoding: null,
              mediaContentEncodings: null,
              mediaSize: R,
              mediaTime: null,
              method: null,
              min: null,
              mode: null,
              name: null,
              navDown: null,
              navDownLeft: null,
              navDownRight: null,
              navLeft: null,
              navNext: null,
              navPrev: null,
              navRight: null,
              navUp: null,
              navUpLeft: null,
              navUpRight: null,
              numOctaves: null,
              observer: null,
              offset: null,
              onAbort: null,
              onActivate: null,
              onAfterPrint: null,
              onBeforePrint: null,
              onBegin: null,
              onCancel: null,
              onCanPlay: null,
              onCanPlayThrough: null,
              onChange: null,
              onClick: null,
              onClose: null,
              onCopy: null,
              onCueChange: null,
              onCut: null,
              onDblClick: null,
              onDrag: null,
              onDragEnd: null,
              onDragEnter: null,
              onDragExit: null,
              onDragLeave: null,
              onDragOver: null,
              onDragStart: null,
              onDrop: null,
              onDurationChange: null,
              onEmptied: null,
              onEnd: null,
              onEnded: null,
              onError: null,
              onFocus: null,
              onFocusIn: null,
              onFocusOut: null,
              onHashChange: null,
              onInput: null,
              onInvalid: null,
              onKeyDown: null,
              onKeyPress: null,
              onKeyUp: null,
              onLoad: null,
              onLoadedData: null,
              onLoadedMetadata: null,
              onLoadStart: null,
              onMessage: null,
              onMouseDown: null,
              onMouseEnter: null,
              onMouseLeave: null,
              onMouseMove: null,
              onMouseOut: null,
              onMouseOver: null,
              onMouseUp: null,
              onMouseWheel: null,
              onOffline: null,
              onOnline: null,
              onPageHide: null,
              onPageShow: null,
              onPaste: null,
              onPause: null,
              onPlay: null,
              onPlaying: null,
              onPopState: null,
              onProgress: null,
              onRateChange: null,
              onRepeat: null,
              onReset: null,
              onResize: null,
              onScroll: null,
              onSeeked: null,
              onSeeking: null,
              onSelect: null,
              onShow: null,
              onStalled: null,
              onStorage: null,
              onSubmit: null,
              onSuspend: null,
              onTimeUpdate: null,
              onToggle: null,
              onUnload: null,
              onVolumeChange: null,
              onWaiting: null,
              onZoom: null,
              opacity: null,
              operator: null,
              order: null,
              orient: null,
              orientation: null,
              origin: null,
              overflow: null,
              overlay: null,
              overlinePosition: R,
              overlineThickness: R,
              paintOrder: null,
              panose1: null,
              path: null,
              pathLength: R,
              patternContentUnits: null,
              patternTransform: null,
              patternUnits: null,
              phase: null,
              ping: N,
              pitch: null,
              playbackOrder: null,
              pointerEvents: null,
              points: null,
              pointsAtX: R,
              pointsAtY: R,
              pointsAtZ: R,
              preserveAlpha: null,
              preserveAspectRatio: null,
              primitiveUnits: null,
              propagate: null,
              property: I,
              r: null,
              radius: null,
              referrerPolicy: null,
              refX: null,
              refY: null,
              rel: I,
              rev: I,
              renderingIntent: null,
              repeatCount: null,
              repeatDur: null,
              requiredExtensions: I,
              requiredFeatures: I,
              requiredFonts: I,
              requiredFormats: I,
              resource: null,
              restart: null,
              result: null,
              rotate: null,
              rx: null,
              ry: null,
              scale: null,
              seed: null,
              shapeRendering: null,
              side: null,
              slope: null,
              snapshotTime: null,
              specularConstant: R,
              specularExponent: R,
              spreadMethod: null,
              spacing: null,
              startOffset: null,
              stdDeviation: null,
              stemh: null,
              stemv: null,
              stitchTiles: null,
              stopColor: null,
              stopOpacity: null,
              strikethroughPosition: R,
              strikethroughThickness: R,
              string: null,
              stroke: null,
              strokeDashArray: I,
              strokeDashOffset: null,
              strokeLineCap: null,
              strokeLineJoin: null,
              strokeMiterLimit: R,
              strokeOpacity: R,
              strokeWidth: null,
              style: null,
              surfaceScale: R,
              syncBehavior: null,
              syncBehaviorDefault: null,
              syncMaster: null,
              syncTolerance: null,
              syncToleranceDefault: null,
              systemLanguage: I,
              tabIndex: R,
              tableValues: null,
              target: null,
              targetX: R,
              targetY: R,
              textAnchor: null,
              textDecoration: null,
              textRendering: null,
              textLength: null,
              timelineBegin: null,
              title: null,
              transformBehavior: null,
              type: null,
              typeOf: I,
              to: null,
              transform: null,
              transformOrigin: null,
              u1: null,
              u2: null,
              underlinePosition: R,
              underlineThickness: R,
              unicode: null,
              unicodeBidi: null,
              unicodeRange: null,
              unitsPerEm: R,
              values: null,
              vAlphabetic: R,
              vMathematical: R,
              vectorEffect: null,
              vHanging: R,
              vIdeographic: R,
              version: null,
              vertAdvY: R,
              vertOriginX: R,
              vertOriginY: R,
              viewBox: null,
              viewTarget: null,
              visibility: null,
              width: null,
              widths: null,
              wordSpacing: null,
              writingMode: null,
              x: null,
              x1: null,
              x2: null,
              xChannelSelector: null,
              xHeight: R,
              y: null,
              y1: null,
              y2: null,
              yChannelSelector: null,
              z: null,
              zoomAndPan: null,
            },
            space: "svg",
            transform: _,
          }),
          W = q({
            properties: {
              xLinkActuate: null,
              xLinkArcRole: null,
              xLinkHref: null,
              xLinkRole: null,
              xLinkShow: null,
              xLinkTitle: null,
              xLinkType: null,
            },
            space: "xlink",
            transform: (e, t) => "xlink:" + t.slice(5).toLowerCase(),
          }),
          $ = q({
            attributes: { xmlnsxlink: "xmlns:xlink" },
            properties: { xmlnsXLink: null, xmlns: null },
            space: "xmlns",
            transform: z,
          }),
          Z = q({
            properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
            space: "xml",
            transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
          }),
          Y = C([B, U, W, $, Z], "html"),
          K = C([B, H, W, $, Z], "svg"),
          G = /[A-Z]/g,
          X = /-[a-z]/g,
          J = /^data[-\w.:]+$/i;
        function Q(e) {
          return "-" + e.toLowerCase();
        }
        function ee(e) {
          return e.charAt(1).toUpperCase();
        }
        let et = {
          classId: "classID",
          dataType: "datatype",
          itemId: "itemID",
          strokeDashArray: "strokeDasharray",
          strokeDashOffset: "strokeDashoffset",
          strokeLineCap: "strokeLinecap",
          strokeLineJoin: "strokeLinejoin",
          strokeMiterLimit: "strokeMiterlimit",
          typeOf: "typeof",
          xLinkActuate: "xlinkActuate",
          xLinkArcRole: "xlinkArcrole",
          xLinkHref: "xlinkHref",
          xLinkRole: "xlinkRole",
          xLinkShow: "xlinkShow",
          xLinkTitle: "xlinkTitle",
          xLinkType: "xlinkType",
          xmlnsXLink: "xmlnsXlink",
        };
        var en = n(7855);
        let er = eo("end"),
          ei = eo("start");
        function eo(e) {
          return function (t) {
            let n = (t && t.position && t.position[e]) || {};
            if (
              "number" == typeof n.line &&
              n.line > 0 &&
              "number" == typeof n.column &&
              n.column > 0
            )
              return {
                line: n.line,
                column: n.column,
                offset: "number" == typeof n.offset && n.offset > -1 ? n.offset : void 0,
              };
          };
        }
        function ea(e) {
          return e && "object" == typeof e
            ? "position" in e || "type" in e
              ? el(e.position)
              : "start" in e || "end" in e
                ? el(e)
                : "line" in e || "column" in e
                  ? es(e)
                  : ""
            : "";
        }
        function es(e) {
          return eu(e && e.line) + ":" + eu(e && e.column);
        }
        function el(e) {
          return es(e && e.start) + "-" + es(e && e.end);
        }
        function eu(e) {
          return e && "number" == typeof e ? e : 1;
        }
        class ec extends Error {
          constructor(e, t, n) {
            (super(), "string" == typeof t && ((n = t), (t = void 0)));
            let r = "",
              i = {},
              o = !1;
            if (
              (t &&
                (i =
                  "line" in t && "column" in t
                    ? { place: t }
                    : "start" in t && "end" in t
                      ? { place: t }
                      : "type" in t
                        ? { ancestors: [t], place: t.position }
                        : { ...t }),
              "string" == typeof e
                ? (r = e)
                : !i.cause && e && ((o = !0), (r = e.message), (i.cause = e)),
              !i.ruleId && !i.source && "string" == typeof n)
            ) {
              let e = n.indexOf(":");
              -1 === e ? (i.ruleId = n) : ((i.source = n.slice(0, e)), (i.ruleId = n.slice(e + 1)));
            }
            if (!i.place && i.ancestors && i.ancestors) {
              let e = i.ancestors[i.ancestors.length - 1];
              e && (i.place = e.position);
            }
            let a = i.place && "start" in i.place ? i.place.start : i.place;
            ((this.ancestors = i.ancestors || void 0),
              (this.cause = i.cause || void 0),
              (this.column = a ? a.column : void 0),
              (this.fatal = void 0),
              (this.file = ""),
              (this.message = r),
              (this.line = a ? a.line : void 0),
              (this.name = ea(i.place) || "1:1"),
              (this.place = i.place || void 0),
              (this.reason = this.message),
              (this.ruleId = i.ruleId || void 0),
              (this.source = i.source || void 0),
              (this.stack = o && i.cause && "string" == typeof i.cause.stack ? i.cause.stack : ""),
              (this.actual = void 0),
              (this.expected = void 0),
              (this.note = void 0),
              (this.url = void 0));
          }
        }
        ((ec.prototype.file = ""),
          (ec.prototype.name = ""),
          (ec.prototype.reason = ""),
          (ec.prototype.message = ""),
          (ec.prototype.stack = ""),
          (ec.prototype.column = void 0),
          (ec.prototype.line = void 0),
          (ec.prototype.ancestors = void 0),
          (ec.prototype.cause = void 0),
          (ec.prototype.fatal = void 0),
          (ec.prototype.place = void 0),
          (ec.prototype.ruleId = void 0),
          (ec.prototype.source = void 0));
        let ed = {}.hasOwnProperty,
          eh = new Map(),
          ef = /[A-Z]/g,
          ep = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
          em = new Set(["td", "th"]),
          eg = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
        function ey(e, t, n) {
          return "element" === t.type
            ? (function (e, t, n) {
                let r = e.schema,
                  i = r;
                ("svg" === t.tagName.toLowerCase() &&
                  "html" === r.space &&
                  ((i = K), (e.schema = i)),
                  e.ancestors.push(t));
                let o = ew(e, t.tagName, !1),
                  a = (function (e, t) {
                    let n, r;
                    let i = {};
                    for (r in t.properties)
                      if ("children" !== r && ed.call(t.properties, r)) {
                        let o = (function (e, t, n) {
                          let r = (function (e, t) {
                            let n = T(t),
                              r = t,
                              i = A;
                            if (n in e.normal) return e.property[e.normal[n]];
                            if (n.length > 4 && "data" === n.slice(0, 4) && J.test(t)) {
                              if ("-" === t.charAt(4)) {
                                let e = t.slice(5).replace(X, ee);
                                r = "data" + e.charAt(0).toUpperCase() + e.slice(1);
                              } else {
                                let e = t.slice(4);
                                if (!X.test(e)) {
                                  let n = e.replace(G, Q);
                                  ("-" !== n.charAt(0) && (n = "-" + n), (t = "data" + n));
                                }
                              }
                              i = V;
                            }
                            return new i(r, t);
                          })(e.schema, t);
                          if (!(null == n || ("number" == typeof n && Number.isNaN(n)))) {
                            if (
                              (Array.isArray(n) &&
                                (n = r.commaSeparated
                                  ? (function (e, t) {
                                      let n = {};
                                      return ("" === e[e.length - 1] ? [...e, ""] : e)
                                        .join(
                                          (n.padRight ? " " : "") +
                                            "," +
                                            (!1 === n.padLeft ? "" : " "),
                                        )
                                        .trim();
                                    })(n)
                                  : n.join(" ").trim()),
                              "style" === r.property)
                            ) {
                              let t =
                                "object" == typeof n
                                  ? n
                                  : (function (e, t) {
                                      try {
                                        return en(t, { reactCompat: !0 });
                                      } catch (n) {
                                        if (e.ignoreInvalidStyle) return {};
                                        let t = new ec("Cannot parse `style` attribute", {
                                          ancestors: e.ancestors,
                                          cause: n,
                                          ruleId: "style",
                                          source: "hast-util-to-jsx-runtime",
                                        });
                                        throw (
                                          (t.file = e.filePath || void 0),
                                          (t.url = eg + "#cannot-parse-style-attribute"),
                                          t
                                        );
                                      }
                                    })(e, String(n));
                              return (
                                "css" === e.stylePropertyNameCase &&
                                  (t = (function (e) {
                                    let t;
                                    let n = {};
                                    for (t in e)
                                      ed.call(e, t) &&
                                        (n[
                                          (function (e) {
                                            let t = e.replace(ef, eS);
                                            return ("ms-" === t.slice(0, 3) && (t = "-" + t), t);
                                          })(t)
                                        ] = e[t]);
                                    return n;
                                  })(t)),
                                ["style", t]
                              );
                            }
                            return [
                              "react" === e.elementAttributeNameCase && r.space
                                ? et[r.property] || r.property
                                : r.attribute,
                              n,
                            ];
                          }
                        })(e, r, t.properties[r]);
                        if (o) {
                          let [r, a] = o;
                          e.tableCellAlignToStyle &&
                          "align" === r &&
                          "string" == typeof a &&
                          em.has(t.tagName)
                            ? (n = a)
                            : (i[r] = a);
                        }
                      }
                    return (
                      n &&
                        ((i.style || (i.style = {}))[
                          "css" === e.stylePropertyNameCase ? "text-align" : "textAlign"
                        ] = n),
                      i
                    );
                  })(e, t),
                  s = eb(e, t);
                return (
                  ep.has(t.tagName) &&
                    (s = s.filter(function (e) {
                      return (
                        "string" != typeof e ||
                        !("object" == typeof e ? "text" === e.type && S(e.value) : S(e))
                      );
                    })),
                  ev(e, a, o, t),
                  ex(a, s),
                  e.ancestors.pop(),
                  (e.schema = r),
                  e.create(t, o, a, n)
                );
              })(e, t, n)
            : "mdxFlowExpression" === t.type || "mdxTextExpression" === t.type
              ? (function (e, t) {
                  if (t.data && t.data.estree && e.evaluater) {
                    let n = t.data.estree.body[0];
                    return (n.type, e.evaluater.evaluateExpression(n.expression));
                  }
                  ek(e, t.position);
                })(e, t)
              : "mdxJsxFlowElement" === t.type || "mdxJsxTextElement" === t.type
                ? (function (e, t, n) {
                    let r = e.schema,
                      i = r;
                    ("svg" === t.name && "html" === r.space && ((i = K), (e.schema = i)),
                      e.ancestors.push(t));
                    let o = null === t.name ? e.Fragment : ew(e, t.name, !0),
                      a = (function (e, t) {
                        let n = {};
                        for (let r of t.attributes)
                          if ("mdxJsxExpressionAttribute" === r.type) {
                            if (r.data && r.data.estree && e.evaluater) {
                              let t = r.data.estree.body[0];
                              t.type;
                              let i = t.expression;
                              i.type;
                              let o = i.properties[0];
                              (o.type,
                                Object.assign(n, e.evaluater.evaluateExpression(o.argument)));
                            } else ek(e, t.position);
                          } else {
                            let i;
                            let o = r.name;
                            if (r.value && "object" == typeof r.value) {
                              if (r.value.data && r.value.data.estree && e.evaluater) {
                                let t = r.value.data.estree.body[0];
                                (t.type, (i = e.evaluater.evaluateExpression(t.expression)));
                              } else ek(e, t.position);
                            } else i = null === r.value || r.value;
                            n[o] = i;
                          }
                        return n;
                      })(e, t),
                      s = eb(e, t);
                    return (
                      ev(e, a, o, t),
                      ex(a, s),
                      e.ancestors.pop(),
                      (e.schema = r),
                      e.create(t, o, a, n)
                    );
                  })(e, t, n)
                : "mdxjsEsm" === t.type
                  ? (function (e, t) {
                      if (t.data && t.data.estree && e.evaluater)
                        return e.evaluater.evaluateProgram(t.data.estree);
                      ek(e, t.position);
                    })(e, t)
                  : "root" === t.type
                    ? (function (e, t, n) {
                        let r = {};
                        return (ex(r, eb(e, t)), e.create(t, e.Fragment, r, n));
                      })(e, t, n)
                    : "text" === t.type
                      ? t.value
                      : void 0;
        }
        function ev(e, t, n, r) {
          "string" != typeof n && n !== e.Fragment && e.passNode && (t.node = r);
        }
        function ex(e, t) {
          if (t.length > 0) {
            let n = t.length > 1 ? t : t[0];
            n && (e.children = n);
          }
        }
        function eb(e, t) {
          let n = [],
            r = -1,
            i = e.passKeys ? new Map() : eh;
          for (; ++r < t.children.length; ) {
            let o;
            let a = t.children[r];
            if (e.passKeys) {
              let e =
                "element" === a.type
                  ? a.tagName
                  : "mdxJsxFlowElement" === a.type || "mdxJsxTextElement" === a.type
                    ? a.name
                    : void 0;
              if (e) {
                let t = i.get(e) || 0;
                ((o = e + "-" + t), i.set(e, t + 1));
              }
            }
            let s = ey(e, a, o);
            void 0 !== s && n.push(s);
          }
          return n;
        }
        function ew(e, t, n) {
          let r;
          if (n) {
            if (t.includes(".")) {
              let e;
              let n = t.split("."),
                i = -1;
              for (; ++i < n.length; ) {
                let t = w(n[i])
                  ? { type: "Identifier", name: n[i] }
                  : { type: "Literal", value: n[i] };
                e = e
                  ? {
                      type: "MemberExpression",
                      object: e,
                      property: t,
                      computed: !!(i && "Literal" === t.type),
                      optional: !1,
                    }
                  : t;
              }
              r = e;
            } else
              r =
                w(t) && !/^[a-z]/.test(t)
                  ? { type: "Identifier", name: t }
                  : { type: "Literal", value: t };
          } else r = { type: "Literal", value: t };
          if ("Literal" === r.type) {
            let t = r.value;
            return ed.call(e.components, t) ? e.components[t] : t;
          }
          if (e.evaluater) return e.evaluater.evaluateExpression(r);
          ek(e);
        }
        function ek(e, t) {
          let n = new ec("Cannot handle MDX estrees without `createEvaluater`", {
            ancestors: e.ancestors,
            place: t,
            ruleId: "mdx-estree",
            source: "hast-util-to-jsx-runtime",
          });
          throw (
            (n.file = e.filePath || void 0),
            (n.url = eg + "#cannot-handle-mdx-estrees-without-createevaluater"),
            n
          );
        }
        function eS(e) {
          return "-" + e.toLowerCase();
        }
        let eE = {
            action: ["form"],
            cite: ["blockquote", "del", "ins", "q"],
            data: ["object"],
            formAction: ["button", "input"],
            href: ["a", "area", "base", "link"],
            icon: ["menuitem"],
            itemId: null,
            manifest: ["html"],
            ping: ["a", "area"],
            poster: ["video"],
            src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"],
          },
          eC = {};
        function eT(e, t) {
          let n = t || eC;
          return eA(
            e,
            "boolean" != typeof n.includeImageAlt || n.includeImageAlt,
            "boolean" != typeof n.includeHtml || n.includeHtml,
          );
        }
        function eA(e, t, n) {
          if (e && "object" == typeof e) {
            if ("value" in e) return "html" !== e.type || n ? e.value : "";
            if (t && "alt" in e && e.alt) return e.alt;
            if ("children" in e) return eP(e.children, t, n);
          }
          return Array.isArray(e) ? eP(e, t, n) : "";
        }
        function eP(e, t, n) {
          let r = [],
            i = -1;
          for (; ++i < e.length; ) r[i] = eA(e[i], t, n);
          return r.join("");
        }
        function eD(e, t, n, r) {
          let i;
          let o = e.length,
            a = 0;
          if (
            ((t = t < 0 ? (-t > o ? 0 : o + t) : t > o ? o : t),
            (n = n > 0 ? n : 0),
            r.length < 1e4)
          )
            ((i = Array.from(r)).unshift(t, n), e.splice(...i));
          else
            for (n && e.splice(t, n); a < r.length; )
              ((i = r.slice(a, a + 1e4)).unshift(t, 0), e.splice(...i), (a += 1e4), (t += 1e4));
        }
        function ej(e, t) {
          return e.length > 0 ? (eD(e, e.length, 0, t), e) : t;
        }
        class eM {
          constructor(e) {
            ((this.left = e ? [...e] : []), (this.right = []));
          }
          get(e) {
            if (e < 0 || e >= this.left.length + this.right.length)
              throw RangeError(
                "Cannot access index `" +
                  e +
                  "` in a splice buffer of size `" +
                  (this.left.length + this.right.length) +
                  "`",
              );
            return e < this.left.length
              ? this.left[e]
              : this.right[this.right.length - e + this.left.length - 1];
          }
          get length() {
            return this.left.length + this.right.length;
          }
          shift() {
            return (this.setCursor(0), this.right.pop());
          }
          slice(e, t) {
            let n = null == t ? Number.POSITIVE_INFINITY : t;
            return n < this.left.length
              ? this.left.slice(e, n)
              : e > this.left.length
                ? this.right
                    .slice(
                      this.right.length - n + this.left.length,
                      this.right.length - e + this.left.length,
                    )
                    .reverse()
                : this.left
                    .slice(e)
                    .concat(this.right.slice(this.right.length - n + this.left.length).reverse());
          }
          splice(e, t, n) {
            this.setCursor(Math.trunc(e));
            let r = this.right.splice(this.right.length - (t || 0), Number.POSITIVE_INFINITY);
            return (n && eR(this.left, n), r.reverse());
          }
          pop() {
            return (this.setCursor(Number.POSITIVE_INFINITY), this.left.pop());
          }
          push(e) {
            (this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e));
          }
          pushMany(e) {
            (this.setCursor(Number.POSITIVE_INFINITY), eR(this.left, e));
          }
          unshift(e) {
            (this.setCursor(0), this.right.push(e));
          }
          unshiftMany(e) {
            (this.setCursor(0), eR(this.right, e.reverse()));
          }
          setCursor(e) {
            if (
              e !== this.left.length &&
              (!(e > this.left.length) || 0 !== this.right.length) &&
              (!(e < 0) || 0 !== this.left.length)
            ) {
              if (e < this.left.length) {
                let t = this.left.splice(e, Number.POSITIVE_INFINITY);
                eR(this.right, t.reverse());
              } else {
                let t = this.right.splice(
                  this.left.length + this.right.length - e,
                  Number.POSITIVE_INFINITY,
                );
                eR(this.left, t.reverse());
              }
            }
          }
        }
        function eR(e, t) {
          let n = 0;
          if (t.length < 1e4) e.push(...t);
          else for (; n < t.length; ) (e.push(...t.slice(n, n + 1e4)), (n += 1e4));
        }
        function eN(e) {
          let t, n, r, i, o, a, s;
          let l = {},
            u = -1,
            c = new eM(e);
          for (; ++u < c.length; ) {
            for (; u in l; ) u = l[u];
            if (
              ((t = c.get(u)),
              u &&
                "chunkFlow" === t[1].type &&
                "listItemPrefix" === c.get(u - 1)[1].type &&
                ((r = 0) < (a = t[1]._tokenizer.events).length &&
                  "lineEndingBlank" === a[r][1].type &&
                  (r += 2),
                r < a.length && "content" === a[r][1].type))
            )
              for (; ++r < a.length && "content" !== a[r][1].type; )
                "chunkText" === a[r][1].type && ((a[r][1]._isInFirstContentOfListItem = !0), r++);
            if ("enter" === t[0])
              t[1].contentType &&
                (Object.assign(
                  l,
                  (function (e, t) {
                    let n, r;
                    let i = e.get(t)[1],
                      o = e.get(t)[2],
                      a = t - 1,
                      s = [],
                      l = i._tokenizer;
                    !l &&
                      ((l = o.parser[i.contentType](i.start)),
                      i._contentTypeTextTrailing && (l._contentTypeTextTrailing = !0));
                    let u = l.events,
                      c = [],
                      d = {},
                      h = -1,
                      f = i,
                      p = 0,
                      m = 0,
                      g = [0];
                    for (; f; ) {
                      for (; e.get(++a)[1] !== f; );
                      (s.push(a),
                        !f._tokenizer &&
                          ((n = o.sliceStream(f)),
                          f.next || n.push(null),
                          r && l.defineSkip(f.start),
                          f._isInFirstContentOfListItem &&
                            (l._gfmTasklistFirstContentOfListItem = !0),
                          l.write(n),
                          f._isInFirstContentOfListItem &&
                            (l._gfmTasklistFirstContentOfListItem = void 0)),
                        (r = f),
                        (f = f.next));
                    }
                    for (f = i; ++h < u.length; )
                      "exit" === u[h][0] &&
                        "enter" === u[h - 1][0] &&
                        u[h][1].type === u[h - 1][1].type &&
                        u[h][1].start.line !== u[h][1].end.line &&
                        ((m = h + 1),
                        g.push(m),
                        (f._tokenizer = void 0),
                        (f.previous = void 0),
                        (f = f.next));
                    for (
                      l.events = [],
                        f ? ((f._tokenizer = void 0), (f.previous = void 0)) : g.pop(),
                        h = g.length;
                      h--;
                    ) {
                      let t = u.slice(g[h], g[h + 1]),
                        n = s.pop();
                      (c.push([n, n + t.length - 1]), e.splice(n, 2, t));
                    }
                    for (c.reverse(), h = -1; ++h < c.length; )
                      ((d[p + c[h][0]] = p + c[h][1]), (p += c[h][1] - c[h][0] - 1));
                    return d;
                  })(c, u),
                ),
                (u = l[u]),
                (s = !0));
            else if (t[1]._container) {
              for (r = u, n = void 0; r--; )
                if ("lineEnding" === (i = c.get(r))[1].type || "lineEndingBlank" === i[1].type)
                  "enter" === i[0] &&
                    (n && (c.get(n)[1].type = "lineEndingBlank"),
                    (i[1].type = "lineEnding"),
                    (n = r));
                else if ("linePrefix" === i[1].type || "listItemIndent" === i[1].type);
                else break;
              n &&
                ((t[1].end = { ...c.get(n)[1].start }),
                (o = c.slice(n, u)).unshift(t),
                c.splice(n, u - n + 1, o));
            }
          }
          return (eD(e, 0, Number.POSITIVE_INFINITY, c.slice(0)), !s);
        }
        let eL = {}.hasOwnProperty;
        function eI(e) {
          let t = {},
            n = -1;
          for (; ++n < e.length; )
            (function (e, t) {
              let n;
              for (n in t) {
                let r;
                let i = (eL.call(e, n) ? e[n] : void 0) || (e[n] = {}),
                  o = t[n];
                if (o)
                  for (r in o) {
                    eL.call(i, r) || (i[r] = []);
                    let e = o[r];
                    (function (e, t) {
                      let n = -1,
                        r = [];
                      for (; ++n < t.length; ) ("after" === t[n].add ? e : r).push(t[n]);
                      eD(e, 0, 0, r);
                    })(i[r], Array.isArray(e) ? e : e ? [e] : []);
                  }
              }
            })(t, e[n]);
          return t;
        }
        let eO = eY(/[A-Za-z]/),
          eF = eY(/[\dA-Za-z]/),
          eV = eY(/[#-'*+\--9=?A-Z^-~]/);
        function eq(e) {
          return null !== e && (e < 32 || 127 === e);
        }
        let eB = eY(/\d/),
          e_ = eY(/[\dA-Fa-f]/),
          ez = eY(/[!-/:-@[-`{-~]/);
        function eU(e) {
          return null !== e && e < -2;
        }
        function eH(e) {
          return null !== e && (e < 0 || 32 === e);
        }
        function eW(e) {
          return -2 === e || -1 === e || 32 === e;
        }
        let e$ = eY(/\p{P}|\p{S}/u),
          eZ = eY(/\s/);
        function eY(e) {
          return function (t) {
            return null !== t && t > -1 && e.test(String.fromCharCode(t));
          };
        }
        function eK(e, t, n, r) {
          let i = r ? r - 1 : Number.POSITIVE_INFINITY,
            o = 0;
          return function (r) {
            return eW(r)
              ? (e.enter(n),
                (function r(a) {
                  return eW(a) && o++ < i ? (e.consume(a), r) : (e.exit(n), t(a));
                })(r))
              : t(r);
          };
        }
        let eG = {
            tokenize: function (e) {
              let t;
              let n = e.attempt(
                this.parser.constructs.contentInitial,
                function (t) {
                  if (null === t) {
                    e.consume(t);
                    return;
                  }
                  return (
                    e.enter("lineEnding"),
                    e.consume(t),
                    e.exit("lineEnding"),
                    eK(e, n, "linePrefix")
                  );
                },
                function (n) {
                  return (
                    e.enter("paragraph"),
                    (function n(r) {
                      let i = e.enter("chunkText", { contentType: "text", previous: t });
                      return (
                        t && (t.next = i),
                        (t = i),
                        (function t(r) {
                          if (null === r) {
                            (e.exit("chunkText"), e.exit("paragraph"), e.consume(r));
                            return;
                          }
                          return eU(r) ? (e.consume(r), e.exit("chunkText"), n) : (e.consume(r), t);
                        })(r)
                      );
                    })(n)
                  );
                },
              );
              return n;
            },
          },
          eX = {
            tokenize: function (e) {
              let t, n, r;
              let i = this,
                o = [],
                a = 0;
              return s;
              function s(t) {
                if (a < o.length) {
                  let n = o[a];
                  return ((i.containerState = n[1]), e.attempt(n[0].continuation, l, u)(t));
                }
                return u(t);
              }
              function l(e) {
                if ((a++, i.containerState._closeFlow)) {
                  let n;
                  ((i.containerState._closeFlow = void 0), t && y());
                  let r = i.events.length,
                    o = r;
                  for (; o--; )
                    if ("exit" === i.events[o][0] && "chunkFlow" === i.events[o][1].type) {
                      n = i.events[o][1].end;
                      break;
                    }
                  g(a);
                  let s = r;
                  for (; s < i.events.length; ) ((i.events[s][1].end = { ...n }), s++);
                  return (eD(i.events, o + 1, 0, i.events.slice(r)), (i.events.length = s), u(e));
                }
                return s(e);
              }
              function u(n) {
                if (a === o.length) {
                  if (!t) return h(n);
                  if (t.currentConstruct && t.currentConstruct.concrete) return p(n);
                  i.interrupt = !!(t.currentConstruct && !t._gfmTableDynamicInterruptHack);
                }
                return ((i.containerState = {}), e.check(eJ, c, d)(n));
              }
              function c(e) {
                return (t && y(), g(a), h(e));
              }
              function d(e) {
                return ((i.parser.lazy[i.now().line] = a !== o.length), (r = i.now().offset), p(e));
              }
              function h(t) {
                return ((i.containerState = {}), e.attempt(eJ, f, p)(t));
              }
              function f(e) {
                return (a++, o.push([i.currentConstruct, i.containerState]), h(e));
              }
              function p(r) {
                if (null === r) {
                  (t && y(), g(0), e.consume(r));
                  return;
                }
                return (
                  (t = t || i.parser.flow(i.now())),
                  e.enter("chunkFlow", { _tokenizer: t, contentType: "flow", previous: n }),
                  (function t(n) {
                    if (null === n) {
                      (m(e.exit("chunkFlow"), !0), g(0), e.consume(n));
                      return;
                    }
                    return eU(n)
                      ? (e.consume(n), m(e.exit("chunkFlow")), (a = 0), (i.interrupt = void 0), s)
                      : (e.consume(n), t);
                  })(r)
                );
              }
              function m(e, o) {
                let s = i.sliceStream(e);
                if (
                  (o && s.push(null),
                  (e.previous = n),
                  n && (n.next = e),
                  (n = e),
                  t.defineSkip(e.start),
                  t.write(s),
                  i.parser.lazy[e.start.line])
                ) {
                  let e,
                    n,
                    o = t.events.length;
                  for (; o--; )
                    if (
                      t.events[o][1].start.offset < r &&
                      (!t.events[o][1].end || t.events[o][1].end.offset > r)
                    )
                      return;
                  let s = i.events.length,
                    l = s;
                  for (; l--; )
                    if ("exit" === i.events[l][0] && "chunkFlow" === i.events[l][1].type) {
                      if (e) {
                        n = i.events[l][1].end;
                        break;
                      }
                      e = !0;
                    }
                  for (g(a), o = s; o < i.events.length; ) ((i.events[o][1].end = { ...n }), o++);
                  (eD(i.events, l + 1, 0, i.events.slice(s)), (i.events.length = o));
                }
              }
              function g(t) {
                let n = o.length;
                for (; n-- > t; ) {
                  let t = o[n];
                  ((i.containerState = t[1]), t[0].exit.call(i, e));
                }
                o.length = t;
              }
              function y() {
                (t.write([null]),
                  (n = void 0),
                  (t = void 0),
                  (i.containerState._closeFlow = void 0));
              }
            },
          },
          eJ = {
            tokenize: function (e, t, n) {
              return eK(
                e,
                e.attempt(this.parser.constructs.document, t, n),
                "linePrefix",
                this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
              );
            },
          },
          eQ = {
            partial: !0,
            tokenize: function (e, t, n) {
              return function (t) {
                return eW(t) ? eK(e, r, "linePrefix")(t) : r(t);
              };
              function r(e) {
                return null === e || eU(e) ? t(e) : n(e);
              }
            },
          },
          e0 = {
            resolve: function (e) {
              return (eN(e), e);
            },
            tokenize: function (e, t) {
              let n;
              return function (t) {
                return (
                  e.enter("content"),
                  (n = e.enter("chunkContent", { contentType: "content" })),
                  r(t)
                );
              };
              function r(t) {
                return null === t ? i(t) : eU(t) ? e.check(e1, o, i)(t) : (e.consume(t), r);
              }
              function i(n) {
                return (e.exit("chunkContent"), e.exit("content"), t(n));
              }
              function o(t) {
                return (
                  e.consume(t),
                  e.exit("chunkContent"),
                  (n.next = e.enter("chunkContent", { contentType: "content", previous: n })),
                  (n = n.next),
                  r
                );
              }
            },
          },
          e1 = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (
                  e.exit("chunkContent"),
                  e.enter("lineEnding"),
                  e.consume(t),
                  e.exit("lineEnding"),
                  eK(e, i, "linePrefix")
                );
              };
              function i(i) {
                if (null === i || eU(i)) return n(i);
                let o = r.events[r.events.length - 1];
                return !r.parser.constructs.disable.null.includes("codeIndented") &&
                  o &&
                  "linePrefix" === o[1].type &&
                  o[2].sliceSerialize(o[1], !0).length >= 4
                  ? t(i)
                  : e.interrupt(r.parser.constructs.flow, n, t)(i);
              }
            },
          },
          e2 = {
            tokenize: function (e) {
              let t = this,
                n = e.attempt(
                  eQ,
                  function (r) {
                    if (null === r) {
                      e.consume(r);
                      return;
                    }
                    return (
                      e.enter("lineEndingBlank"),
                      e.consume(r),
                      e.exit("lineEndingBlank"),
                      (t.currentConstruct = void 0),
                      n
                    );
                  },
                  e.attempt(
                    this.parser.constructs.flowInitial,
                    r,
                    eK(
                      e,
                      e.attempt(this.parser.constructs.flow, r, e.attempt(e0, r)),
                      "linePrefix",
                    ),
                  ),
                );
              return n;
              function r(r) {
                if (null === r) {
                  e.consume(r);
                  return;
                }
                return (
                  e.enter("lineEnding"),
                  e.consume(r),
                  e.exit("lineEnding"),
                  (t.currentConstruct = void 0),
                  n
                );
              }
            },
          },
          e5 = { resolveAll: e6() },
          e4 = e9("string"),
          e3 = e9("text");
        function e9(e) {
          return {
            resolveAll: e6("text" === e ? e7 : void 0),
            tokenize: function (t) {
              let n = this,
                r = this.parser.constructs[e],
                i = t.attempt(r, o, a);
              return o;
              function o(e) {
                return l(e) ? i(e) : a(e);
              }
              function a(e) {
                if (null === e) {
                  t.consume(e);
                  return;
                }
                return (t.enter("data"), t.consume(e), s);
              }
              function s(e) {
                return l(e) ? (t.exit("data"), i(e)) : (t.consume(e), s);
              }
              function l(e) {
                if (null === e) return !0;
                let t = r[e],
                  i = -1;
                if (t)
                  for (; ++i < t.length; ) {
                    let e = t[i];
                    if (!e.previous || e.previous.call(n, n.previous)) return !0;
                  }
                return !1;
              }
            },
          };
        }
        function e6(e) {
          return function (t, n) {
            let r,
              i = -1;
            for (; ++i <= t.length; )
              void 0 === r
                ? t[i] && "data" === t[i][1].type && ((r = i), i++)
                : (t[i] && "data" === t[i][1].type) ||
                  (i !== r + 2 &&
                    ((t[r][1].end = t[i - 1][1].end), t.splice(r + 2, i - r - 2), (i = r + 2)),
                  (r = void 0));
            return e ? e(t, n) : t;
          };
        }
        function e7(e, t) {
          let n = 0;
          for (; ++n <= e.length; )
            if ((n === e.length || "lineEnding" === e[n][1].type) && "data" === e[n - 1][1].type) {
              let r;
              let i = e[n - 1][1],
                o = t.sliceStream(i),
                a = o.length,
                s = -1,
                l = 0;
              for (; a--; ) {
                let e = o[a];
                if ("string" == typeof e) {
                  for (s = e.length; 32 === e.charCodeAt(s - 1); ) (l++, s--);
                  if (s) break;
                  s = -1;
                } else if (-2 === e) ((r = !0), l++);
                else if (-1 === e);
                else {
                  a++;
                  break;
                }
              }
              if ((t._contentTypeTextTrailing && n === e.length && (l = 0), l)) {
                let o = {
                  type: n === e.length || r || l < 2 ? "lineSuffix" : "hardBreakTrailing",
                  start: {
                    _bufferIndex: a ? s : i.start._bufferIndex + s,
                    _index: i.start._index + a,
                    line: i.end.line,
                    column: i.end.column - l,
                    offset: i.end.offset - l,
                  },
                  end: { ...i.end },
                };
                ((i.end = { ...o.start }),
                  i.start.offset === i.end.offset
                    ? Object.assign(i, o)
                    : (e.splice(n, 0, ["enter", o, t], ["exit", o, t]), (n += 2)));
              }
              n++;
            }
          return e;
        }
        let e8 = {
            name: "thematicBreak",
            tokenize: function (e, t, n) {
              let r,
                i = 0;
              return function (o) {
                return (
                  e.enter("thematicBreak"),
                  (r = o),
                  (function o(a) {
                    return a === r
                      ? (e.enter("thematicBreakSequence"),
                        (function t(n) {
                          return n === r
                            ? (e.consume(n), i++, t)
                            : (e.exit("thematicBreakSequence"),
                              eW(n) ? eK(e, o, "whitespace")(n) : o(n));
                        })(a))
                      : i >= 3 && (null === a || eU(a))
                        ? (e.exit("thematicBreak"), t(a))
                        : n(a);
                  })(o)
                );
              };
            },
          },
          te = {
            continuation: {
              tokenize: function (e, t, n) {
                let r = this;
                return (
                  (r.containerState._closeFlow = void 0),
                  e.check(
                    eQ,
                    function (n) {
                      return (
                        (r.containerState.furtherBlankLines =
                          r.containerState.furtherBlankLines || r.containerState.initialBlankLine),
                        eK(e, t, "listItemIndent", r.containerState.size + 1)(n)
                      );
                    },
                    function (n) {
                      return r.containerState.furtherBlankLines || !eW(n)
                        ? ((r.containerState.furtherBlankLines = void 0),
                          (r.containerState.initialBlankLine = void 0),
                          i(n))
                        : ((r.containerState.furtherBlankLines = void 0),
                          (r.containerState.initialBlankLine = void 0),
                          e.attempt(tn, t, i)(n));
                    },
                  )
                );
                function i(i) {
                  return (
                    (r.containerState._closeFlow = !0),
                    (r.interrupt = void 0),
                    eK(
                      e,
                      e.attempt(te, t, n),
                      "linePrefix",
                      r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                    )(i)
                  );
                }
              },
            },
            exit: function (e) {
              e.exit(this.containerState.type);
            },
            name: "list",
            tokenize: function (e, t, n) {
              let r = this,
                i = r.events[r.events.length - 1],
                o = i && "linePrefix" === i[1].type ? i[2].sliceSerialize(i[1], !0).length : 0,
                a = 0;
              return function (t) {
                let i =
                  r.containerState.type ||
                  (42 === t || 43 === t || 45 === t ? "listUnordered" : "listOrdered");
                if (
                  "listUnordered" === i
                    ? !r.containerState.marker || t === r.containerState.marker
                    : eB(t)
                ) {
                  if (
                    (r.containerState.type ||
                      ((r.containerState.type = i), e.enter(i, { _container: !0 })),
                    "listUnordered" === i)
                  )
                    return (
                      e.enter("listItemPrefix"), 42 === t || 45 === t ? e.check(e8, n, s)(t) : s(t)
                    );
                  if (!r.interrupt || 49 === t)
                    return (
                      e.enter("listItemPrefix"),
                      e.enter("listItemValue"),
                      (function t(i) {
                        return eB(i) && ++a < 10
                          ? (e.consume(i), t)
                          : (!r.interrupt || a < 2) &&
                              (r.containerState.marker
                                ? i === r.containerState.marker
                                : 41 === i || 46 === i)
                            ? (e.exit("listItemValue"), s(i))
                            : n(i);
                      })(t)
                    );
                }
                return n(t);
              };
              function s(t) {
                return (
                  e.enter("listItemMarker"),
                  e.consume(t),
                  e.exit("listItemMarker"),
                  (r.containerState.marker = r.containerState.marker || t),
                  e.check(eQ, r.interrupt ? n : l, e.attempt(tt, c, u))
                );
              }
              function l(e) {
                return ((r.containerState.initialBlankLine = !0), o++, c(e));
              }
              function u(t) {
                return eW(t)
                  ? (e.enter("listItemPrefixWhitespace"),
                    e.consume(t),
                    e.exit("listItemPrefixWhitespace"),
                    c)
                  : n(t);
              }
              function c(n) {
                return (
                  (r.containerState.size =
                    o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length),
                  t(n)
                );
              }
            },
          },
          tt = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return eK(
                e,
                function (e) {
                  let i = r.events[r.events.length - 1];
                  return !eW(e) && i && "listItemPrefixWhitespace" === i[1].type ? t(e) : n(e);
                },
                "listItemPrefixWhitespace",
                r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5,
              );
            },
          },
          tn = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return eK(
                e,
                function (e) {
                  let i = r.events[r.events.length - 1];
                  return i &&
                    "listItemIndent" === i[1].type &&
                    i[2].sliceSerialize(i[1], !0).length === r.containerState.size
                    ? t(e)
                    : n(e);
                },
                "listItemIndent",
                r.containerState.size + 1,
              );
            },
          },
          tr = {
            continuation: {
              tokenize: function (e, t, n) {
                let r = this;
                return function (t) {
                  return eW(t)
                    ? eK(
                        e,
                        i,
                        "linePrefix",
                        r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                      )(t)
                    : i(t);
                };
                function i(r) {
                  return e.attempt(tr, t, n)(r);
                }
              },
            },
            exit: function (e) {
              e.exit("blockQuote");
            },
            name: "blockQuote",
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                if (62 === t) {
                  let n = r.containerState;
                  return (
                    n.open || (e.enter("blockQuote", { _container: !0 }), (n.open = !0)),
                    e.enter("blockQuotePrefix"),
                    e.enter("blockQuoteMarker"),
                    e.consume(t),
                    e.exit("blockQuoteMarker"),
                    i
                  );
                }
                return n(t);
              };
              function i(n) {
                return eW(n)
                  ? (e.enter("blockQuotePrefixWhitespace"),
                    e.consume(n),
                    e.exit("blockQuotePrefixWhitespace"),
                    e.exit("blockQuotePrefix"),
                    t)
                  : (e.exit("blockQuotePrefix"), t(n));
              }
            },
          };
        function ti(e, t, n, r, i, o, a, s, l) {
          let u = l || Number.POSITIVE_INFINITY,
            c = 0;
          return function (t) {
            return 60 === t
              ? (e.enter(r), e.enter(i), e.enter(o), e.consume(t), e.exit(o), d)
              : null === t || 32 === t || 41 === t || eq(t)
                ? n(t)
                : (e.enter(r),
                  e.enter(a),
                  e.enter(s),
                  e.enter("chunkString", { contentType: "string" }),
                  p(t));
          };
          function d(n) {
            return 62 === n
              ? (e.enter(o), e.consume(n), e.exit(o), e.exit(i), e.exit(r), t)
              : (e.enter(s), e.enter("chunkString", { contentType: "string" }), h(n));
          }
          function h(t) {
            return 62 === t
              ? (e.exit("chunkString"), e.exit(s), d(t))
              : null === t || 60 === t || eU(t)
                ? n(t)
                : (e.consume(t), 92 === t ? f : h);
          }
          function f(t) {
            return 60 === t || 62 === t || 92 === t ? (e.consume(t), h) : h(t);
          }
          function p(i) {
            return !c && (null === i || 41 === i || eH(i))
              ? (e.exit("chunkString"), e.exit(s), e.exit(a), e.exit(r), t(i))
              : c < u && 40 === i
                ? (e.consume(i), c++, p)
                : 41 === i
                  ? (e.consume(i), c--, p)
                  : null === i || 32 === i || 40 === i || eq(i)
                    ? n(i)
                    : (e.consume(i), 92 === i ? m : p);
          }
          function m(t) {
            return 40 === t || 41 === t || 92 === t ? (e.consume(t), p) : p(t);
          }
        }
        function to(e, t, n, r, i, o) {
          let a;
          let s = this,
            l = 0;
          return function (t) {
            return (e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(o), u);
          };
          function u(d) {
            return l > 999 ||
              null === d ||
              91 === d ||
              (93 === d && !a) ||
              (94 === d && !l && "_hiddenFootnoteSupport" in s.parser.constructs)
              ? n(d)
              : 93 === d
                ? (e.exit(o), e.enter(i), e.consume(d), e.exit(i), e.exit(r), t)
                : eU(d)
                  ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), u)
                  : (e.enter("chunkString", { contentType: "string" }), c(d));
          }
          function c(t) {
            return null === t || 91 === t || 93 === t || eU(t) || l++ > 999
              ? (e.exit("chunkString"), u(t))
              : (e.consume(t), a || (a = !eW(t)), 92 === t ? d : c);
          }
          function d(t) {
            return 91 === t || 92 === t || 93 === t ? (e.consume(t), l++, c) : c(t);
          }
        }
        function ta(e, t, n, r, i, o) {
          let a;
          return function (t) {
            return 34 === t || 39 === t || 40 === t
              ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), (a = 40 === t ? 41 : t), s)
              : n(t);
          };
          function s(n) {
            return n === a
              ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t)
              : (e.enter(o), l(n));
          }
          function l(t) {
            return t === a
              ? (e.exit(o), s(a))
              : null === t
                ? n(t)
                : eU(t)
                  ? (e.enter("lineEnding"),
                    e.consume(t),
                    e.exit("lineEnding"),
                    eK(e, l, "linePrefix"))
                  : (e.enter("chunkString", { contentType: "string" }), u(t));
          }
          function u(t) {
            return t === a || null === t || eU(t)
              ? (e.exit("chunkString"), l(t))
              : (e.consume(t), 92 === t ? c : u);
          }
          function c(t) {
            return t === a || 92 === t ? (e.consume(t), u) : u(t);
          }
        }
        function ts(e, t) {
          let n;
          return function r(i) {
            return eU(i)
              ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), (n = !0), r)
              : eW(i)
                ? eK(e, r, n ? "linePrefix" : "lineSuffix")(i)
                : t(i);
          };
        }
        function tl(e) {
          return e
            .replace(/[\t\n\r ]+/g, " ")
            .replace(/^ | $/g, "")
            .toLowerCase()
            .toUpperCase();
        }
        let tu = {
            partial: !0,
            tokenize: function (e, t, n) {
              return function (t) {
                return eH(t) ? ts(e, r)(t) : n(t);
              };
              function r(t) {
                return ta(
                  e,
                  i,
                  n,
                  "definitionTitle",
                  "definitionTitleMarker",
                  "definitionTitleString",
                )(t);
              }
              function i(t) {
                return eW(t) ? eK(e, o, "whitespace")(t) : o(t);
              }
              function o(e) {
                return null === e || eU(e) ? t(e) : n(e);
              }
            },
          },
          tc = {
            name: "codeIndented",
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (e.enter("codeIndented"), eK(e, i, "linePrefix", 5)(t));
              };
              function i(t) {
                let i = r.events[r.events.length - 1];
                return i && "linePrefix" === i[1].type && i[2].sliceSerialize(i[1], !0).length >= 4
                  ? (function t(n) {
                      return null === n
                        ? o(n)
                        : eU(n)
                          ? e.attempt(td, t, o)(n)
                          : (e.enter("codeFlowValue"),
                            (function n(r) {
                              return null === r || eU(r)
                                ? (e.exit("codeFlowValue"), t(r))
                                : (e.consume(r), n);
                            })(n));
                    })(t)
                  : n(t);
              }
              function o(n) {
                return (e.exit("codeIndented"), t(n));
              }
            },
          },
          td = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return i;
              function i(t) {
                return r.parser.lazy[r.now().line]
                  ? n(t)
                  : eU(t)
                    ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                    : eK(e, o, "linePrefix", 5)(t);
              }
              function o(e) {
                let o = r.events[r.events.length - 1];
                return o && "linePrefix" === o[1].type && o[2].sliceSerialize(o[1], !0).length >= 4
                  ? t(e)
                  : eU(e)
                    ? i(e)
                    : n(e);
              }
            },
          },
          th = {
            name: "setextUnderline",
            resolveTo: function (e, t) {
              let n,
                r,
                i,
                o = e.length;
              for (; o--; )
                if ("enter" === e[o][0]) {
                  if ("content" === e[o][1].type) {
                    n = o;
                    break;
                  }
                  "paragraph" === e[o][1].type && (r = o);
                } else
                  ("content" === e[o][1].type && e.splice(o, 1),
                    i || "definition" !== e[o][1].type || (i = o));
              let a = {
                type: "setextHeading",
                start: { ...e[n][1].start },
                end: { ...e[e.length - 1][1].end },
              };
              return (
                (e[r][1].type = "setextHeadingText"),
                i
                  ? (e.splice(r, 0, ["enter", a, t]),
                    e.splice(i + 1, 0, ["exit", e[n][1], t]),
                    (e[n][1].end = { ...e[i][1].end }))
                  : (e[n][1] = a),
                e.push(["exit", a, t]),
                e
              );
            },
            tokenize: function (e, t, n) {
              let r;
              let i = this;
              return function (t) {
                let a,
                  s = i.events.length;
                for (; s--; )
                  if (
                    "lineEnding" !== i.events[s][1].type &&
                    "linePrefix" !== i.events[s][1].type &&
                    "content" !== i.events[s][1].type
                  ) {
                    a = "paragraph" === i.events[s][1].type;
                    break;
                  }
                return !i.parser.lazy[i.now().line] && (i.interrupt || a)
                  ? (e.enter("setextHeadingLine"),
                    (r = t),
                    e.enter("setextHeadingLineSequence"),
                    (function t(n) {
                      return n === r
                        ? (e.consume(n), t)
                        : (e.exit("setextHeadingLineSequence"),
                          eW(n) ? eK(e, o, "lineSuffix")(n) : o(n));
                    })(t))
                  : n(t);
              };
              function o(r) {
                return null === r || eU(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r);
              }
            },
          },
          tf = [
            "address",
            "article",
            "aside",
            "base",
            "basefont",
            "blockquote",
            "body",
            "caption",
            "center",
            "col",
            "colgroup",
            "dd",
            "details",
            "dialog",
            "dir",
            "div",
            "dl",
            "dt",
            "fieldset",
            "figcaption",
            "figure",
            "footer",
            "form",
            "frame",
            "frameset",
            "h1",
            "h2",
            "h3",
            "h4",
            "h5",
            "h6",
            "head",
            "header",
            "hr",
            "html",
            "iframe",
            "legend",
            "li",
            "link",
            "main",
            "menu",
            "menuitem",
            "nav",
            "noframes",
            "ol",
            "optgroup",
            "option",
            "p",
            "param",
            "search",
            "section",
            "summary",
            "table",
            "tbody",
            "td",
            "tfoot",
            "th",
            "thead",
            "title",
            "tr",
            "track",
            "ul",
          ],
          tp = ["pre", "script", "style", "textarea"],
          tm = {
            partial: !0,
            tokenize: function (e, t, n) {
              return function (r) {
                return (
                  e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(eQ, t, n)
                );
              };
            },
          },
          tg = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return eU(t)
                  ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                  : n(t);
              };
              function i(e) {
                return r.parser.lazy[r.now().line] ? n(e) : t(e);
              }
            },
          },
          ty = {
            partial: !0,
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return null === t
                  ? n(t)
                  : (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i);
              };
              function i(e) {
                return r.parser.lazy[r.now().line] ? n(e) : t(e);
              }
            },
          },
          tv = {
            concrete: !0,
            name: "codeFenced",
            tokenize: function (e, t, n) {
              let r;
              let i = this,
                o = {
                  partial: !0,
                  tokenize: function (e, t, n) {
                    let o = 0;
                    return function (t) {
                      return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), a);
                    };
                    function a(t) {
                      return (
                        e.enter("codeFencedFence"),
                        eW(t)
                          ? eK(
                              e,
                              l,
                              "linePrefix",
                              i.parser.constructs.disable.null.includes("codeIndented")
                                ? void 0
                                : 4,
                            )(t)
                          : l(t)
                      );
                    }
                    function l(t) {
                      return t === r
                        ? (e.enter("codeFencedFenceSequence"),
                          (function t(i) {
                            return i === r
                              ? (o++, e.consume(i), t)
                              : o >= s
                                ? (e.exit("codeFencedFenceSequence"),
                                  eW(i) ? eK(e, u, "whitespace")(i) : u(i))
                                : n(i);
                          })(t))
                        : n(t);
                    }
                    function u(r) {
                      return null === r || eU(r) ? (e.exit("codeFencedFence"), t(r)) : n(r);
                    }
                  },
                },
                a = 0,
                s = 0;
              return function (t) {
                return (function (t) {
                  let o = i.events[i.events.length - 1];
                  return (
                    (a =
                      o && "linePrefix" === o[1].type ? o[2].sliceSerialize(o[1], !0).length : 0),
                    (r = t),
                    e.enter("codeFenced"),
                    e.enter("codeFencedFence"),
                    e.enter("codeFencedFenceSequence"),
                    (function t(i) {
                      return i === r
                        ? (s++, e.consume(i), t)
                        : s < 3
                          ? n(i)
                          : (e.exit("codeFencedFenceSequence"),
                            eW(i) ? eK(e, l, "whitespace")(i) : l(i));
                    })(t)
                  );
                })(t);
              };
              function l(o) {
                return null === o || eU(o)
                  ? (e.exit("codeFencedFence"), i.interrupt ? t(o) : e.check(ty, c, p)(o))
                  : (e.enter("codeFencedFenceInfo"),
                    e.enter("chunkString", { contentType: "string" }),
                    (function t(i) {
                      return null === i || eU(i)
                        ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), l(i))
                        : eW(i)
                          ? (e.exit("chunkString"),
                            e.exit("codeFencedFenceInfo"),
                            eK(e, u, "whitespace")(i))
                          : 96 === i && i === r
                            ? n(i)
                            : (e.consume(i), t);
                    })(o));
              }
              function u(t) {
                return null === t || eU(t)
                  ? l(t)
                  : (e.enter("codeFencedFenceMeta"),
                    e.enter("chunkString", { contentType: "string" }),
                    (function t(i) {
                      return null === i || eU(i)
                        ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), l(i))
                        : 96 === i && i === r
                          ? n(i)
                          : (e.consume(i), t);
                    })(t));
              }
              function c(t) {
                return e.attempt(o, p, d)(t);
              }
              function d(t) {
                return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), h);
              }
              function h(t) {
                return a > 0 && eW(t) ? eK(e, f, "linePrefix", a + 1)(t) : f(t);
              }
              function f(t) {
                return null === t || eU(t)
                  ? e.check(ty, c, p)(t)
                  : (e.enter("codeFlowValue"),
                    (function t(n) {
                      return null === n || eU(n)
                        ? (e.exit("codeFlowValue"), f(n))
                        : (e.consume(n), t);
                    })(t));
              }
              function p(n) {
                return (e.exit("codeFenced"), t(n));
              }
            },
          },
          tx = {
            AElig: "\xc6",
            AMP: "&",
            Aacute: "\xc1",
            Abreve: "Ă",
            Acirc: "\xc2",
            Acy: "А",
            Afr: "\uD835\uDD04",
            Agrave: "\xc0",
            Alpha: "Α",
            Amacr: "Ā",
            And: "⩓",
            Aogon: "Ą",
            Aopf: "\uD835\uDD38",
            ApplyFunction: "⁡",
            Aring: "\xc5",
            Ascr: "\uD835\uDC9C",
            Assign: "≔",
            Atilde: "\xc3",
            Auml: "\xc4",
            Backslash: "∖",
            Barv: "⫧",
            Barwed: "⌆",
            Bcy: "Б",
            Because: "∵",
            Bernoullis: "ℬ",
            Beta: "Β",
            Bfr: "\uD835\uDD05",
            Bopf: "\uD835\uDD39",
            Breve: "˘",
            Bscr: "ℬ",
            Bumpeq: "≎",
            CHcy: "Ч",
            COPY: "\xa9",
            Cacute: "Ć",
            Cap: "⋒",
            CapitalDifferentialD: "ⅅ",
            Cayleys: "ℭ",
            Ccaron: "Č",
            Ccedil: "\xc7",
            Ccirc: "Ĉ",
            Cconint: "∰",
            Cdot: "Ċ",
            Cedilla: "\xb8",
            CenterDot: "\xb7",
            Cfr: "ℭ",
            Chi: "Χ",
            CircleDot: "⊙",
            CircleMinus: "⊖",
            CirclePlus: "⊕",
            CircleTimes: "⊗",
            ClockwiseContourIntegral: "∲",
            CloseCurlyDoubleQuote: "”",
            CloseCurlyQuote: "’",
            Colon: "∷",
            Colone: "⩴",
            Congruent: "≡",
            Conint: "∯",
            ContourIntegral: "∮",
            Copf: "ℂ",
            Coproduct: "∐",
            CounterClockwiseContourIntegral: "∳",
            Cross: "⨯",
            Cscr: "\uD835\uDC9E",
            Cup: "⋓",
            CupCap: "≍",
            DD: "ⅅ",
            DDotrahd: "⤑",
            DJcy: "Ђ",
            DScy: "Ѕ",
            DZcy: "Џ",
            Dagger: "‡",
            Darr: "↡",
            Dashv: "⫤",
            Dcaron: "Ď",
            Dcy: "Д",
            Del: "∇",
            Delta: "Δ",
            Dfr: "\uD835\uDD07",
            DiacriticalAcute: "\xb4",
            DiacriticalDot: "˙",
            DiacriticalDoubleAcute: "˝",
            DiacriticalGrave: "`",
            DiacriticalTilde: "˜",
            Diamond: "⋄",
            DifferentialD: "ⅆ",
            Dopf: "\uD835\uDD3B",
            Dot: "\xa8",
            DotDot: "⃜",
            DotEqual: "≐",
            DoubleContourIntegral: "∯",
            DoubleDot: "\xa8",
            DoubleDownArrow: "⇓",
            DoubleLeftArrow: "⇐",
            DoubleLeftRightArrow: "⇔",
            DoubleLeftTee: "⫤",
            DoubleLongLeftArrow: "⟸",
            DoubleLongLeftRightArrow: "⟺",
            DoubleLongRightArrow: "⟹",
            DoubleRightArrow: "⇒",
            DoubleRightTee: "⊨",
            DoubleUpArrow: "⇑",
            DoubleUpDownArrow: "⇕",
            DoubleVerticalBar: "∥",
            DownArrow: "↓",
            DownArrowBar: "⤓",
            DownArrowUpArrow: "⇵",
            DownBreve: "̑",
            DownLeftRightVector: "⥐",
            DownLeftTeeVector: "⥞",
            DownLeftVector: "↽",
            DownLeftVectorBar: "⥖",
            DownRightTeeVector: "⥟",
            DownRightVector: "⇁",
            DownRightVectorBar: "⥗",
            DownTee: "⊤",
            DownTeeArrow: "↧",
            Downarrow: "⇓",
            Dscr: "\uD835\uDC9F",
            Dstrok: "Đ",
            ENG: "Ŋ",
            ETH: "\xd0",
            Eacute: "\xc9",
            Ecaron: "Ě",
            Ecirc: "\xca",
            Ecy: "Э",
            Edot: "Ė",
            Efr: "\uD835\uDD08",
            Egrave: "\xc8",
            Element: "∈",
            Emacr: "Ē",
            EmptySmallSquare: "◻",
            EmptyVerySmallSquare: "▫",
            Eogon: "Ę",
            Eopf: "\uD835\uDD3C",
            Epsilon: "Ε",
            Equal: "⩵",
            EqualTilde: "≂",
            Equilibrium: "⇌",
            Escr: "ℰ",
            Esim: "⩳",
            Eta: "Η",
            Euml: "\xcb",
            Exists: "∃",
            ExponentialE: "ⅇ",
            Fcy: "Ф",
            Ffr: "\uD835\uDD09",
            FilledSmallSquare: "◼",
            FilledVerySmallSquare: "▪",
            Fopf: "\uD835\uDD3D",
            ForAll: "∀",
            Fouriertrf: "ℱ",
            Fscr: "ℱ",
            GJcy: "Ѓ",
            GT: ">",
            Gamma: "Γ",
            Gammad: "Ϝ",
            Gbreve: "Ğ",
            Gcedil: "Ģ",
            Gcirc: "Ĝ",
            Gcy: "Г",
            Gdot: "Ġ",
            Gfr: "\uD835\uDD0A",
            Gg: "⋙",
            Gopf: "\uD835\uDD3E",
            GreaterEqual: "≥",
            GreaterEqualLess: "⋛",
            GreaterFullEqual: "≧",
            GreaterGreater: "⪢",
            GreaterLess: "≷",
            GreaterSlantEqual: "⩾",
            GreaterTilde: "≳",
            Gscr: "\uD835\uDCA2",
            Gt: "≫",
            HARDcy: "Ъ",
            Hacek: "ˇ",
            Hat: "^",
            Hcirc: "Ĥ",
            Hfr: "ℌ",
            HilbertSpace: "ℋ",
            Hopf: "ℍ",
            HorizontalLine: "─",
            Hscr: "ℋ",
            Hstrok: "Ħ",
            HumpDownHump: "≎",
            HumpEqual: "≏",
            IEcy: "Е",
            IJlig: "Ĳ",
            IOcy: "Ё",
            Iacute: "\xcd",
            Icirc: "\xce",
            Icy: "И",
            Idot: "İ",
            Ifr: "ℑ",
            Igrave: "\xcc",
            Im: "ℑ",
            Imacr: "Ī",
            ImaginaryI: "ⅈ",
            Implies: "⇒",
            Int: "∬",
            Integral: "∫",
            Intersection: "⋂",
            InvisibleComma: "⁣",
            InvisibleTimes: "⁢",
            Iogon: "Į",
            Iopf: "\uD835\uDD40",
            Iota: "Ι",
            Iscr: "ℐ",
            Itilde: "Ĩ",
            Iukcy: "І",
            Iuml: "\xcf",
            Jcirc: "Ĵ",
            Jcy: "Й",
            Jfr: "\uD835\uDD0D",
            Jopf: "\uD835\uDD41",
            Jscr: "\uD835\uDCA5",
            Jsercy: "Ј",
            Jukcy: "Є",
            KHcy: "Х",
            KJcy: "Ќ",
            Kappa: "Κ",
            Kcedil: "Ķ",
            Kcy: "К",
            Kfr: "\uD835\uDD0E",
            Kopf: "\uD835\uDD42",
            Kscr: "\uD835\uDCA6",
            LJcy: "Љ",
            LT: "<",
            Lacute: "Ĺ",
            Lambda: "Λ",
            Lang: "⟪",
            Laplacetrf: "ℒ",
            Larr: "↞",
            Lcaron: "Ľ",
            Lcedil: "Ļ",
            Lcy: "Л",
            LeftAngleBracket: "⟨",
            LeftArrow: "←",
            LeftArrowBar: "⇤",
            LeftArrowRightArrow: "⇆",
            LeftCeiling: "⌈",
            LeftDoubleBracket: "⟦",
            LeftDownTeeVector: "⥡",
            LeftDownVector: "⇃",
            LeftDownVectorBar: "⥙",
            LeftFloor: "⌊",
            LeftRightArrow: "↔",
            LeftRightVector: "⥎",
            LeftTee: "⊣",
            LeftTeeArrow: "↤",
            LeftTeeVector: "⥚",
            LeftTriangle: "⊲",
            LeftTriangleBar: "⧏",
            LeftTriangleEqual: "⊴",
            LeftUpDownVector: "⥑",
            LeftUpTeeVector: "⥠",
            LeftUpVector: "↿",
            LeftUpVectorBar: "⥘",
            LeftVector: "↼",
            LeftVectorBar: "⥒",
            Leftarrow: "⇐",
            Leftrightarrow: "⇔",
            LessEqualGreater: "⋚",
            LessFullEqual: "≦",
            LessGreater: "≶",
            LessLess: "⪡",
            LessSlantEqual: "⩽",
            LessTilde: "≲",
            Lfr: "\uD835\uDD0F",
            Ll: "⋘",
            Lleftarrow: "⇚",
            Lmidot: "Ŀ",
            LongLeftArrow: "⟵",
            LongLeftRightArrow: "⟷",
            LongRightArrow: "⟶",
            Longleftarrow: "⟸",
            Longleftrightarrow: "⟺",
            Longrightarrow: "⟹",
            Lopf: "\uD835\uDD43",
            LowerLeftArrow: "↙",
            LowerRightArrow: "↘",
            Lscr: "ℒ",
            Lsh: "↰",
            Lstrok: "Ł",
            Lt: "≪",
            Map: "⤅",
            Mcy: "М",
            MediumSpace: " ",
            Mellintrf: "ℳ",
            Mfr: "\uD835\uDD10",
            MinusPlus: "∓",
            Mopf: "\uD835\uDD44",
            Mscr: "ℳ",
            Mu: "Μ",
            NJcy: "Њ",
            Nacute: "Ń",
            Ncaron: "Ň",
            Ncedil: "Ņ",
            Ncy: "Н",
            NegativeMediumSpace: "​",
            NegativeThickSpace: "​",
            NegativeThinSpace: "​",
            NegativeVeryThinSpace: "​",
            NestedGreaterGreater: "≫",
            NestedLessLess: "≪",
            NewLine: "\n",
            Nfr: "\uD835\uDD11",
            NoBreak: "⁠",
            NonBreakingSpace: "\xa0",
            Nopf: "ℕ",
            Not: "⫬",
            NotCongruent: "≢",
            NotCupCap: "≭",
            NotDoubleVerticalBar: "∦",
            NotElement: "∉",
            NotEqual: "≠",
            NotEqualTilde: "≂̸",
            NotExists: "∄",
            NotGreater: "≯",
            NotGreaterEqual: "≱",
            NotGreaterFullEqual: "≧̸",
            NotGreaterGreater: "≫̸",
            NotGreaterLess: "≹",
            NotGreaterSlantEqual: "⩾̸",
            NotGreaterTilde: "≵",
            NotHumpDownHump: "≎̸",
            NotHumpEqual: "≏̸",
            NotLeftTriangle: "⋪",
            NotLeftTriangleBar: "⧏̸",
            NotLeftTriangleEqual: "⋬",
            NotLess: "≮",
            NotLessEqual: "≰",
            NotLessGreater: "≸",
            NotLessLess: "≪̸",
            NotLessSlantEqual: "⩽̸",
            NotLessTilde: "≴",
            NotNestedGreaterGreater: "⪢̸",
            NotNestedLessLess: "⪡̸",
            NotPrecedes: "⊀",
            NotPrecedesEqual: "⪯̸",
            NotPrecedesSlantEqual: "⋠",
            NotReverseElement: "∌",
            NotRightTriangle: "⋫",
            NotRightTriangleBar: "⧐̸",
            NotRightTriangleEqual: "⋭",
            NotSquareSubset: "⊏̸",
            NotSquareSubsetEqual: "⋢",
            NotSquareSuperset: "⊐̸",
            NotSquareSupersetEqual: "⋣",
            NotSubset: "⊂⃒",
            NotSubsetEqual: "⊈",
            NotSucceeds: "⊁",
            NotSucceedsEqual: "⪰̸",
            NotSucceedsSlantEqual: "⋡",
            NotSucceedsTilde: "≿̸",
            NotSuperset: "⊃⃒",
            NotSupersetEqual: "⊉",
            NotTilde: "≁",
            NotTildeEqual: "≄",
            NotTildeFullEqual: "≇",
            NotTildeTilde: "≉",
            NotVerticalBar: "∤",
            Nscr: "\uD835\uDCA9",
            Ntilde: "\xd1",
            Nu: "Ν",
            OElig: "Œ",
            Oacute: "\xd3",
            Ocirc: "\xd4",
            Ocy: "О",
            Odblac: "Ő",
            Ofr: "\uD835\uDD12",
            Ograve: "\xd2",
            Omacr: "Ō",
            Omega: "Ω",
            Omicron: "Ο",
            Oopf: "\uD835\uDD46",
            OpenCurlyDoubleQuote: "“",
            OpenCurlyQuote: "‘",
            Or: "⩔",
            Oscr: "\uD835\uDCAA",
            Oslash: "\xd8",
            Otilde: "\xd5",
            Otimes: "⨷",
            Ouml: "\xd6",
            OverBar: "‾",
            OverBrace: "⏞",
            OverBracket: "⎴",
            OverParenthesis: "⏜",
            PartialD: "∂",
            Pcy: "П",
            Pfr: "\uD835\uDD13",
            Phi: "Φ",
            Pi: "Π",
            PlusMinus: "\xb1",
            Poincareplane: "ℌ",
            Popf: "ℙ",
            Pr: "⪻",
            Precedes: "≺",
            PrecedesEqual: "⪯",
            PrecedesSlantEqual: "≼",
            PrecedesTilde: "≾",
            Prime: "″",
            Product: "∏",
            Proportion: "∷",
            Proportional: "∝",
            Pscr: "\uD835\uDCAB",
            Psi: "Ψ",
            QUOT: '"',
            Qfr: "\uD835\uDD14",
            Qopf: "ℚ",
            Qscr: "\uD835\uDCAC",
            RBarr: "⤐",
            REG: "\xae",
            Racute: "Ŕ",
            Rang: "⟫",
            Rarr: "↠",
            Rarrtl: "⤖",
            Rcaron: "Ř",
            Rcedil: "Ŗ",
            Rcy: "Р",
            Re: "ℜ",
            ReverseElement: "∋",
            ReverseEquilibrium: "⇋",
            ReverseUpEquilibrium: "⥯",
            Rfr: "ℜ",
            Rho: "Ρ",
            RightAngleBracket: "⟩",
            RightArrow: "→",
            RightArrowBar: "⇥",
            RightArrowLeftArrow: "⇄",
            RightCeiling: "⌉",
            RightDoubleBracket: "⟧",
            RightDownTeeVector: "⥝",
            RightDownVector: "⇂",
            RightDownVectorBar: "⥕",
            RightFloor: "⌋",
            RightTee: "⊢",
            RightTeeArrow: "↦",
            RightTeeVector: "⥛",
            RightTriangle: "⊳",
            RightTriangleBar: "⧐",
            RightTriangleEqual: "⊵",
            RightUpDownVector: "⥏",
            RightUpTeeVector: "⥜",
            RightUpVector: "↾",
            RightUpVectorBar: "⥔",
            RightVector: "⇀",
            RightVectorBar: "⥓",
            Rightarrow: "⇒",
            Ropf: "ℝ",
            RoundImplies: "⥰",
            Rrightarrow: "⇛",
            Rscr: "ℛ",
            Rsh: "↱",
            RuleDelayed: "⧴",
            SHCHcy: "Щ",
            SHcy: "Ш",
            SOFTcy: "Ь",
            Sacute: "Ś",
            Sc: "⪼",
            Scaron: "Š",
            Scedil: "Ş",
            Scirc: "Ŝ",
            Scy: "С",
            Sfr: "\uD835\uDD16",
            ShortDownArrow: "↓",
            ShortLeftArrow: "←",
            ShortRightArrow: "→",
            ShortUpArrow: "↑",
            Sigma: "Σ",
            SmallCircle: "∘",
            Sopf: "\uD835\uDD4A",
            Sqrt: "√",
            Square: "□",
            SquareIntersection: "⊓",
            SquareSubset: "⊏",
            SquareSubsetEqual: "⊑",
            SquareSuperset: "⊐",
            SquareSupersetEqual: "⊒",
            SquareUnion: "⊔",
            Sscr: "\uD835\uDCAE",
            Star: "⋆",
            Sub: "⋐",
            Subset: "⋐",
            SubsetEqual: "⊆",
            Succeeds: "≻",
            SucceedsEqual: "⪰",
            SucceedsSlantEqual: "≽",
            SucceedsTilde: "≿",
            SuchThat: "∋",
            Sum: "∑",
            Sup: "⋑",
            Superset: "⊃",
            SupersetEqual: "⊇",
            Supset: "⋑",
            THORN: "\xde",
            TRADE: "™",
            TSHcy: "Ћ",
            TScy: "Ц",
            Tab: "	",
            Tau: "Τ",
            Tcaron: "Ť",
            Tcedil: "Ţ",
            Tcy: "Т",
            Tfr: "\uD835\uDD17",
            Therefore: "∴",
            Theta: "Θ",
            ThickSpace: "  ",
            ThinSpace: " ",
            Tilde: "∼",
            TildeEqual: "≃",
            TildeFullEqual: "≅",
            TildeTilde: "≈",
            Topf: "\uD835\uDD4B",
            TripleDot: "⃛",
            Tscr: "\uD835\uDCAF",
            Tstrok: "Ŧ",
            Uacute: "\xda",
            Uarr: "↟",
            Uarrocir: "⥉",
            Ubrcy: "Ў",
            Ubreve: "Ŭ",
            Ucirc: "\xdb",
            Ucy: "У",
            Udblac: "Ű",
            Ufr: "\uD835\uDD18",
            Ugrave: "\xd9",
            Umacr: "Ū",
            UnderBar: "_",
            UnderBrace: "⏟",
            UnderBracket: "⎵",
            UnderParenthesis: "⏝",
            Union: "⋃",
            UnionPlus: "⊎",
            Uogon: "Ų",
            Uopf: "\uD835\uDD4C",
            UpArrow: "↑",
            UpArrowBar: "⤒",
            UpArrowDownArrow: "⇅",
            UpDownArrow: "↕",
            UpEquilibrium: "⥮",
            UpTee: "⊥",
            UpTeeArrow: "↥",
            Uparrow: "⇑",
            Updownarrow: "⇕",
            UpperLeftArrow: "↖",
            UpperRightArrow: "↗",
            Upsi: "ϒ",
            Upsilon: "Υ",
            Uring: "Ů",
            Uscr: "\uD835\uDCB0",
            Utilde: "Ũ",
            Uuml: "\xdc",
            VDash: "⊫",
            Vbar: "⫫",
            Vcy: "В",
            Vdash: "⊩",
            Vdashl: "⫦",
            Vee: "⋁",
            Verbar: "‖",
            Vert: "‖",
            VerticalBar: "∣",
            VerticalLine: "|",
            VerticalSeparator: "❘",
            VerticalTilde: "≀",
            VeryThinSpace: " ",
            Vfr: "\uD835\uDD19",
            Vopf: "\uD835\uDD4D",
            Vscr: "\uD835\uDCB1",
            Vvdash: "⊪",
            Wcirc: "Ŵ",
            Wedge: "⋀",
            Wfr: "\uD835\uDD1A",
            Wopf: "\uD835\uDD4E",
            Wscr: "\uD835\uDCB2",
            Xfr: "\uD835\uDD1B",
            Xi: "Ξ",
            Xopf: "\uD835\uDD4F",
            Xscr: "\uD835\uDCB3",
            YAcy: "Я",
            YIcy: "Ї",
            YUcy: "Ю",
            Yacute: "\xdd",
            Ycirc: "Ŷ",
            Ycy: "Ы",
            Yfr: "\uD835\uDD1C",
            Yopf: "\uD835\uDD50",
            Yscr: "\uD835\uDCB4",
            Yuml: "Ÿ",
            ZHcy: "Ж",
            Zacute: "Ź",
            Zcaron: "Ž",
            Zcy: "З",
            Zdot: "Ż",
            ZeroWidthSpace: "​",
            Zeta: "Ζ",
            Zfr: "ℨ",
            Zopf: "ℤ",
            Zscr: "\uD835\uDCB5",
            aacute: "\xe1",
            abreve: "ă",
            ac: "∾",
            acE: "∾̳",
            acd: "∿",
            acirc: "\xe2",
            acute: "\xb4",
            acy: "а",
            aelig: "\xe6",
            af: "⁡",
            afr: "\uD835\uDD1E",
            agrave: "\xe0",
            alefsym: "ℵ",
            aleph: "ℵ",
            alpha: "α",
            amacr: "ā",
            amalg: "⨿",
            amp: "&",
            and: "∧",
            andand: "⩕",
            andd: "⩜",
            andslope: "⩘",
            andv: "⩚",
            ang: "∠",
            ange: "⦤",
            angle: "∠",
            angmsd: "∡",
            angmsdaa: "⦨",
            angmsdab: "⦩",
            angmsdac: "⦪",
            angmsdad: "⦫",
            angmsdae: "⦬",
            angmsdaf: "⦭",
            angmsdag: "⦮",
            angmsdah: "⦯",
            angrt: "∟",
            angrtvb: "⊾",
            angrtvbd: "⦝",
            angsph: "∢",
            angst: "\xc5",
            angzarr: "⍼",
            aogon: "ą",
            aopf: "\uD835\uDD52",
            ap: "≈",
            apE: "⩰",
            apacir: "⩯",
            ape: "≊",
            apid: "≋",
            apos: "'",
            approx: "≈",
            approxeq: "≊",
            aring: "\xe5",
            ascr: "\uD835\uDCB6",
            ast: "*",
            asymp: "≈",
            asympeq: "≍",
            atilde: "\xe3",
            auml: "\xe4",
            awconint: "∳",
            awint: "⨑",
            bNot: "⫭",
            backcong: "≌",
            backepsilon: "϶",
            backprime: "‵",
            backsim: "∽",
            backsimeq: "⋍",
            barvee: "⊽",
            barwed: "⌅",
            barwedge: "⌅",
            bbrk: "⎵",
            bbrktbrk: "⎶",
            bcong: "≌",
            bcy: "б",
            bdquo: "„",
            becaus: "∵",
            because: "∵",
            bemptyv: "⦰",
            bepsi: "϶",
            bernou: "ℬ",
            beta: "β",
            beth: "ℶ",
            between: "≬",
            bfr: "\uD835\uDD1F",
            bigcap: "⋂",
            bigcirc: "◯",
            bigcup: "⋃",
            bigodot: "⨀",
            bigoplus: "⨁",
            bigotimes: "⨂",
            bigsqcup: "⨆",
            bigstar: "★",
            bigtriangledown: "▽",
            bigtriangleup: "△",
            biguplus: "⨄",
            bigvee: "⋁",
            bigwedge: "⋀",
            bkarow: "⤍",
            blacklozenge: "⧫",
            blacksquare: "▪",
            blacktriangle: "▴",
            blacktriangledown: "▾",
            blacktriangleleft: "◂",
            blacktriangleright: "▸",
            blank: "␣",
            blk12: "▒",
            blk14: "░",
            blk34: "▓",
            block: "█",
            bne: "=⃥",
            bnequiv: "≡⃥",
            bnot: "⌐",
            bopf: "\uD835\uDD53",
            bot: "⊥",
            bottom: "⊥",
            bowtie: "⋈",
            boxDL: "╗",
            boxDR: "╔",
            boxDl: "╖",
            boxDr: "╓",
            boxH: "═",
            boxHD: "╦",
            boxHU: "╩",
            boxHd: "╤",
            boxHu: "╧",
            boxUL: "╝",
            boxUR: "╚",
            boxUl: "╜",
            boxUr: "╙",
            boxV: "║",
            boxVH: "╬",
            boxVL: "╣",
            boxVR: "╠",
            boxVh: "╫",
            boxVl: "╢",
            boxVr: "╟",
            boxbox: "⧉",
            boxdL: "╕",
            boxdR: "╒",
            boxdl: "┐",
            boxdr: "┌",
            boxh: "─",
            boxhD: "╥",
            boxhU: "╨",
            boxhd: "┬",
            boxhu: "┴",
            boxminus: "⊟",
            boxplus: "⊞",
            boxtimes: "⊠",
            boxuL: "╛",
            boxuR: "╘",
            boxul: "┘",
            boxur: "└",
            boxv: "│",
            boxvH: "╪",
            boxvL: "╡",
            boxvR: "╞",
            boxvh: "┼",
            boxvl: "┤",
            boxvr: "├",
            bprime: "‵",
            breve: "˘",
            brvbar: "\xa6",
            bscr: "\uD835\uDCB7",
            bsemi: "⁏",
            bsim: "∽",
            bsime: "⋍",
            bsol: "\\",
            bsolb: "⧅",
            bsolhsub: "⟈",
            bull: "•",
            bullet: "•",
            bump: "≎",
            bumpE: "⪮",
            bumpe: "≏",
            bumpeq: "≏",
            cacute: "ć",
            cap: "∩",
            capand: "⩄",
            capbrcup: "⩉",
            capcap: "⩋",
            capcup: "⩇",
            capdot: "⩀",
            caps: "∩︀",
            caret: "⁁",
            caron: "ˇ",
            ccaps: "⩍",
            ccaron: "č",
            ccedil: "\xe7",
            ccirc: "ĉ",
            ccups: "⩌",
            ccupssm: "⩐",
            cdot: "ċ",
            cedil: "\xb8",
            cemptyv: "⦲",
            cent: "\xa2",
            centerdot: "\xb7",
            cfr: "\uD835\uDD20",
            chcy: "ч",
            check: "✓",
            checkmark: "✓",
            chi: "χ",
            cir: "○",
            cirE: "⧃",
            circ: "ˆ",
            circeq: "≗",
            circlearrowleft: "↺",
            circlearrowright: "↻",
            circledR: "\xae",
            circledS: "Ⓢ",
            circledast: "⊛",
            circledcirc: "⊚",
            circleddash: "⊝",
            cire: "≗",
            cirfnint: "⨐",
            cirmid: "⫯",
            cirscir: "⧂",
            clubs: "♣",
            clubsuit: "♣",
            colon: ":",
            colone: "≔",
            coloneq: "≔",
            comma: ",",
            commat: "@",
            comp: "∁",
            compfn: "∘",
            complement: "∁",
            complexes: "ℂ",
            cong: "≅",
            congdot: "⩭",
            conint: "∮",
            copf: "\uD835\uDD54",
            coprod: "∐",
            copy: "\xa9",
            copysr: "℗",
            crarr: "↵",
            cross: "✗",
            cscr: "\uD835\uDCB8",
            csub: "⫏",
            csube: "⫑",
            csup: "⫐",
            csupe: "⫒",
            ctdot: "⋯",
            cudarrl: "⤸",
            cudarrr: "⤵",
            cuepr: "⋞",
            cuesc: "⋟",
            cularr: "↶",
            cularrp: "⤽",
            cup: "∪",
            cupbrcap: "⩈",
            cupcap: "⩆",
            cupcup: "⩊",
            cupdot: "⊍",
            cupor: "⩅",
            cups: "∪︀",
            curarr: "↷",
            curarrm: "⤼",
            curlyeqprec: "⋞",
            curlyeqsucc: "⋟",
            curlyvee: "⋎",
            curlywedge: "⋏",
            curren: "\xa4",
            curvearrowleft: "↶",
            curvearrowright: "↷",
            cuvee: "⋎",
            cuwed: "⋏",
            cwconint: "∲",
            cwint: "∱",
            cylcty: "⌭",
            dArr: "⇓",
            dHar: "⥥",
            dagger: "†",
            daleth: "ℸ",
            darr: "↓",
            dash: "‐",
            dashv: "⊣",
            dbkarow: "⤏",
            dblac: "˝",
            dcaron: "ď",
            dcy: "д",
            dd: "ⅆ",
            ddagger: "‡",
            ddarr: "⇊",
            ddotseq: "⩷",
            deg: "\xb0",
            delta: "δ",
            demptyv: "⦱",
            dfisht: "⥿",
            dfr: "\uD835\uDD21",
            dharl: "⇃",
            dharr: "⇂",
            diam: "⋄",
            diamond: "⋄",
            diamondsuit: "♦",
            diams: "♦",
            die: "\xa8",
            digamma: "ϝ",
            disin: "⋲",
            div: "\xf7",
            divide: "\xf7",
            divideontimes: "⋇",
            divonx: "⋇",
            djcy: "ђ",
            dlcorn: "⌞",
            dlcrop: "⌍",
            dollar: "$",
            dopf: "\uD835\uDD55",
            dot: "˙",
            doteq: "≐",
            doteqdot: "≑",
            dotminus: "∸",
            dotplus: "∔",
            dotsquare: "⊡",
            doublebarwedge: "⌆",
            downarrow: "↓",
            downdownarrows: "⇊",
            downharpoonleft: "⇃",
            downharpoonright: "⇂",
            drbkarow: "⤐",
            drcorn: "⌟",
            drcrop: "⌌",
            dscr: "\uD835\uDCB9",
            dscy: "ѕ",
            dsol: "⧶",
            dstrok: "đ",
            dtdot: "⋱",
            dtri: "▿",
            dtrif: "▾",
            duarr: "⇵",
            duhar: "⥯",
            dwangle: "⦦",
            dzcy: "џ",
            dzigrarr: "⟿",
            eDDot: "⩷",
            eDot: "≑",
            eacute: "\xe9",
            easter: "⩮",
            ecaron: "ě",
            ecir: "≖",
            ecirc: "\xea",
            ecolon: "≕",
            ecy: "э",
            edot: "ė",
            ee: "ⅇ",
            efDot: "≒",
            efr: "\uD835\uDD22",
            eg: "⪚",
            egrave: "\xe8",
            egs: "⪖",
            egsdot: "⪘",
            el: "⪙",
            elinters: "⏧",
            ell: "ℓ",
            els: "⪕",
            elsdot: "⪗",
            emacr: "ē",
            empty: "∅",
            emptyset: "∅",
            emptyv: "∅",
            emsp13: " ",
            emsp14: " ",
            emsp: " ",
            eng: "ŋ",
            ensp: " ",
            eogon: "ę",
            eopf: "\uD835\uDD56",
            epar: "⋕",
            eparsl: "⧣",
            eplus: "⩱",
            epsi: "ε",
            epsilon: "ε",
            epsiv: "ϵ",
            eqcirc: "≖",
            eqcolon: "≕",
            eqsim: "≂",
            eqslantgtr: "⪖",
            eqslantless: "⪕",
            equals: "=",
            equest: "≟",
            equiv: "≡",
            equivDD: "⩸",
            eqvparsl: "⧥",
            erDot: "≓",
            erarr: "⥱",
            escr: "ℯ",
            esdot: "≐",
            esim: "≂",
            eta: "η",
            eth: "\xf0",
            euml: "\xeb",
            euro: "€",
            excl: "!",
            exist: "∃",
            expectation: "ℰ",
            exponentiale: "ⅇ",
            fallingdotseq: "≒",
            fcy: "ф",
            female: "♀",
            ffilig: "ﬃ",
            fflig: "ﬀ",
            ffllig: "ﬄ",
            ffr: "\uD835\uDD23",
            filig: "ﬁ",
            fjlig: "fj",
            flat: "♭",
            fllig: "ﬂ",
            fltns: "▱",
            fnof: "ƒ",
            fopf: "\uD835\uDD57",
            forall: "∀",
            fork: "⋔",
            forkv: "⫙",
            fpartint: "⨍",
            frac12: "\xbd",
            frac13: "⅓",
            frac14: "\xbc",
            frac15: "⅕",
            frac16: "⅙",
            frac18: "⅛",
            frac23: "⅔",
            frac25: "⅖",
            frac34: "\xbe",
            frac35: "⅗",
            frac38: "⅜",
            frac45: "⅘",
            frac56: "⅚",
            frac58: "⅝",
            frac78: "⅞",
            frasl: "⁄",
            frown: "⌢",
            fscr: "\uD835\uDCBB",
            gE: "≧",
            gEl: "⪌",
            gacute: "ǵ",
            gamma: "γ",
            gammad: "ϝ",
            gap: "⪆",
            gbreve: "ğ",
            gcirc: "ĝ",
            gcy: "г",
            gdot: "ġ",
            ge: "≥",
            gel: "⋛",
            geq: "≥",
            geqq: "≧",
            geqslant: "⩾",
            ges: "⩾",
            gescc: "⪩",
            gesdot: "⪀",
            gesdoto: "⪂",
            gesdotol: "⪄",
            gesl: "⋛︀",
            gesles: "⪔",
            gfr: "\uD835\uDD24",
            gg: "≫",
            ggg: "⋙",
            gimel: "ℷ",
            gjcy: "ѓ",
            gl: "≷",
            glE: "⪒",
            gla: "⪥",
            glj: "⪤",
            gnE: "≩",
            gnap: "⪊",
            gnapprox: "⪊",
            gne: "⪈",
            gneq: "⪈",
            gneqq: "≩",
            gnsim: "⋧",
            gopf: "\uD835\uDD58",
            grave: "`",
            gscr: "ℊ",
            gsim: "≳",
            gsime: "⪎",
            gsiml: "⪐",
            gt: ">",
            gtcc: "⪧",
            gtcir: "⩺",
            gtdot: "⋗",
            gtlPar: "⦕",
            gtquest: "⩼",
            gtrapprox: "⪆",
            gtrarr: "⥸",
            gtrdot: "⋗",
            gtreqless: "⋛",
            gtreqqless: "⪌",
            gtrless: "≷",
            gtrsim: "≳",
            gvertneqq: "≩︀",
            gvnE: "≩︀",
            hArr: "⇔",
            hairsp: " ",
            half: "\xbd",
            hamilt: "ℋ",
            hardcy: "ъ",
            harr: "↔",
            harrcir: "⥈",
            harrw: "↭",
            hbar: "ℏ",
            hcirc: "ĥ",
            hearts: "♥",
            heartsuit: "♥",
            hellip: "…",
            hercon: "⊹",
            hfr: "\uD835\uDD25",
            hksearow: "⤥",
            hkswarow: "⤦",
            hoarr: "⇿",
            homtht: "∻",
            hookleftarrow: "↩",
            hookrightarrow: "↪",
            hopf: "\uD835\uDD59",
            horbar: "―",
            hscr: "\uD835\uDCBD",
            hslash: "ℏ",
            hstrok: "ħ",
            hybull: "⁃",
            hyphen: "‐",
            iacute: "\xed",
            ic: "⁣",
            icirc: "\xee",
            icy: "и",
            iecy: "е",
            iexcl: "\xa1",
            iff: "⇔",
            ifr: "\uD835\uDD26",
            igrave: "\xec",
            ii: "ⅈ",
            iiiint: "⨌",
            iiint: "∭",
            iinfin: "⧜",
            iiota: "℩",
            ijlig: "ĳ",
            imacr: "ī",
            image: "ℑ",
            imagline: "ℐ",
            imagpart: "ℑ",
            imath: "ı",
            imof: "⊷",
            imped: "Ƶ",
            in: "∈",
            incare: "℅",
            infin: "∞",
            infintie: "⧝",
            inodot: "ı",
            int: "∫",
            intcal: "⊺",
            integers: "ℤ",
            intercal: "⊺",
            intlarhk: "⨗",
            intprod: "⨼",
            iocy: "ё",
            iogon: "į",
            iopf: "\uD835\uDD5A",
            iota: "ι",
            iprod: "⨼",
            iquest: "\xbf",
            iscr: "\uD835\uDCBE",
            isin: "∈",
            isinE: "⋹",
            isindot: "⋵",
            isins: "⋴",
            isinsv: "⋳",
            isinv: "∈",
            it: "⁢",
            itilde: "ĩ",
            iukcy: "і",
            iuml: "\xef",
            jcirc: "ĵ",
            jcy: "й",
            jfr: "\uD835\uDD27",
            jmath: "ȷ",
            jopf: "\uD835\uDD5B",
            jscr: "\uD835\uDCBF",
            jsercy: "ј",
            jukcy: "є",
            kappa: "κ",
            kappav: "ϰ",
            kcedil: "ķ",
            kcy: "к",
            kfr: "\uD835\uDD28",
            kgreen: "ĸ",
            khcy: "х",
            kjcy: "ќ",
            kopf: "\uD835\uDD5C",
            kscr: "\uD835\uDCC0",
            lAarr: "⇚",
            lArr: "⇐",
            lAtail: "⤛",
            lBarr: "⤎",
            lE: "≦",
            lEg: "⪋",
            lHar: "⥢",
            lacute: "ĺ",
            laemptyv: "⦴",
            lagran: "ℒ",
            lambda: "λ",
            lang: "⟨",
            langd: "⦑",
            langle: "⟨",
            lap: "⪅",
            laquo: "\xab",
            larr: "←",
            larrb: "⇤",
            larrbfs: "⤟",
            larrfs: "⤝",
            larrhk: "↩",
            larrlp: "↫",
            larrpl: "⤹",
            larrsim: "⥳",
            larrtl: "↢",
            lat: "⪫",
            latail: "⤙",
            late: "⪭",
            lates: "⪭︀",
            lbarr: "⤌",
            lbbrk: "❲",
            lbrace: "{",
            lbrack: "[",
            lbrke: "⦋",
            lbrksld: "⦏",
            lbrkslu: "⦍",
            lcaron: "ľ",
            lcedil: "ļ",
            lceil: "⌈",
            lcub: "{",
            lcy: "л",
            ldca: "⤶",
            ldquo: "“",
            ldquor: "„",
            ldrdhar: "⥧",
            ldrushar: "⥋",
            ldsh: "↲",
            le: "≤",
            leftarrow: "←",
            leftarrowtail: "↢",
            leftharpoondown: "↽",
            leftharpoonup: "↼",
            leftleftarrows: "⇇",
            leftrightarrow: "↔",
            leftrightarrows: "⇆",
            leftrightharpoons: "⇋",
            leftrightsquigarrow: "↭",
            leftthreetimes: "⋋",
            leg: "⋚",
            leq: "≤",
            leqq: "≦",
            leqslant: "⩽",
            les: "⩽",
            lescc: "⪨",
            lesdot: "⩿",
            lesdoto: "⪁",
            lesdotor: "⪃",
            lesg: "⋚︀",
            lesges: "⪓",
            lessapprox: "⪅",
            lessdot: "⋖",
            lesseqgtr: "⋚",
            lesseqqgtr: "⪋",
            lessgtr: "≶",
            lesssim: "≲",
            lfisht: "⥼",
            lfloor: "⌊",
            lfr: "\uD835\uDD29",
            lg: "≶",
            lgE: "⪑",
            lhard: "↽",
            lharu: "↼",
            lharul: "⥪",
            lhblk: "▄",
            ljcy: "љ",
            ll: "≪",
            llarr: "⇇",
            llcorner: "⌞",
            llhard: "⥫",
            lltri: "◺",
            lmidot: "ŀ",
            lmoust: "⎰",
            lmoustache: "⎰",
            lnE: "≨",
            lnap: "⪉",
            lnapprox: "⪉",
            lne: "⪇",
            lneq: "⪇",
            lneqq: "≨",
            lnsim: "⋦",
            loang: "⟬",
            loarr: "⇽",
            lobrk: "⟦",
            longleftarrow: "⟵",
            longleftrightarrow: "⟷",
            longmapsto: "⟼",
            longrightarrow: "⟶",
            looparrowleft: "↫",
            looparrowright: "↬",
            lopar: "⦅",
            lopf: "\uD835\uDD5D",
            loplus: "⨭",
            lotimes: "⨴",
            lowast: "∗",
            lowbar: "_",
            loz: "◊",
            lozenge: "◊",
            lozf: "⧫",
            lpar: "(",
            lparlt: "⦓",
            lrarr: "⇆",
            lrcorner: "⌟",
            lrhar: "⇋",
            lrhard: "⥭",
            lrm: "‎",
            lrtri: "⊿",
            lsaquo: "‹",
            lscr: "\uD835\uDCC1",
            lsh: "↰",
            lsim: "≲",
            lsime: "⪍",
            lsimg: "⪏",
            lsqb: "[",
            lsquo: "‘",
            lsquor: "‚",
            lstrok: "ł",
            lt: "<",
            ltcc: "⪦",
            ltcir: "⩹",
            ltdot: "⋖",
            lthree: "⋋",
            ltimes: "⋉",
            ltlarr: "⥶",
            ltquest: "⩻",
            ltrPar: "⦖",
            ltri: "◃",
            ltrie: "⊴",
            ltrif: "◂",
            lurdshar: "⥊",
            luruhar: "⥦",
            lvertneqq: "≨︀",
            lvnE: "≨︀",
            mDDot: "∺",
            macr: "\xaf",
            male: "♂",
            malt: "✠",
            maltese: "✠",
            map: "↦",
            mapsto: "↦",
            mapstodown: "↧",
            mapstoleft: "↤",
            mapstoup: "↥",
            marker: "▮",
            mcomma: "⨩",
            mcy: "м",
            mdash: "—",
            measuredangle: "∡",
            mfr: "\uD835\uDD2A",
            mho: "℧",
            micro: "\xb5",
            mid: "∣",
            midast: "*",
            midcir: "⫰",
            middot: "\xb7",
            minus: "−",
            minusb: "⊟",
            minusd: "∸",
            minusdu: "⨪",
            mlcp: "⫛",
            mldr: "…",
            mnplus: "∓",
            models: "⊧",
            mopf: "\uD835\uDD5E",
            mp: "∓",
            mscr: "\uD835\uDCC2",
            mstpos: "∾",
            mu: "μ",
            multimap: "⊸",
            mumap: "⊸",
            nGg: "⋙̸",
            nGt: "≫⃒",
            nGtv: "≫̸",
            nLeftarrow: "⇍",
            nLeftrightarrow: "⇎",
            nLl: "⋘̸",
            nLt: "≪⃒",
            nLtv: "≪̸",
            nRightarrow: "⇏",
            nVDash: "⊯",
            nVdash: "⊮",
            nabla: "∇",
            nacute: "ń",
            nang: "∠⃒",
            nap: "≉",
            napE: "⩰̸",
            napid: "≋̸",
            napos: "ŉ",
            napprox: "≉",
            natur: "♮",
            natural: "♮",
            naturals: "ℕ",
            nbsp: "\xa0",
            nbump: "≎̸",
            nbumpe: "≏̸",
            ncap: "⩃",
            ncaron: "ň",
            ncedil: "ņ",
            ncong: "≇",
            ncongdot: "⩭̸",
            ncup: "⩂",
            ncy: "н",
            ndash: "–",
            ne: "≠",
            neArr: "⇗",
            nearhk: "⤤",
            nearr: "↗",
            nearrow: "↗",
            nedot: "≐̸",
            nequiv: "≢",
            nesear: "⤨",
            nesim: "≂̸",
            nexist: "∄",
            nexists: "∄",
            nfr: "\uD835\uDD2B",
            ngE: "≧̸",
            nge: "≱",
            ngeq: "≱",
            ngeqq: "≧̸",
            ngeqslant: "⩾̸",
            nges: "⩾̸",
            ngsim: "≵",
            ngt: "≯",
            ngtr: "≯",
            nhArr: "⇎",
            nharr: "↮",
            nhpar: "⫲",
            ni: "∋",
            nis: "⋼",
            nisd: "⋺",
            niv: "∋",
            njcy: "њ",
            nlArr: "⇍",
            nlE: "≦̸",
            nlarr: "↚",
            nldr: "‥",
            nle: "≰",
            nleftarrow: "↚",
            nleftrightarrow: "↮",
            nleq: "≰",
            nleqq: "≦̸",
            nleqslant: "⩽̸",
            nles: "⩽̸",
            nless: "≮",
            nlsim: "≴",
            nlt: "≮",
            nltri: "⋪",
            nltrie: "⋬",
            nmid: "∤",
            nopf: "\uD835\uDD5F",
            not: "\xac",
            notin: "∉",
            notinE: "⋹̸",
            notindot: "⋵̸",
            notinva: "∉",
            notinvb: "⋷",
            notinvc: "⋶",
            notni: "∌",
            notniva: "∌",
            notnivb: "⋾",
            notnivc: "⋽",
            npar: "∦",
            nparallel: "∦",
            nparsl: "⫽⃥",
            npart: "∂̸",
            npolint: "⨔",
            npr: "⊀",
            nprcue: "⋠",
            npre: "⪯̸",
            nprec: "⊀",
            npreceq: "⪯̸",
            nrArr: "⇏",
            nrarr: "↛",
            nrarrc: "⤳̸",
            nrarrw: "↝̸",
            nrightarrow: "↛",
            nrtri: "⋫",
            nrtrie: "⋭",
            nsc: "⊁",
            nsccue: "⋡",
            nsce: "⪰̸",
            nscr: "\uD835\uDCC3",
            nshortmid: "∤",
            nshortparallel: "∦",
            nsim: "≁",
            nsime: "≄",
            nsimeq: "≄",
            nsmid: "∤",
            nspar: "∦",
            nsqsube: "⋢",
            nsqsupe: "⋣",
            nsub: "⊄",
            nsubE: "⫅̸",
            nsube: "⊈",
            nsubset: "⊂⃒",
            nsubseteq: "⊈",
            nsubseteqq: "⫅̸",
            nsucc: "⊁",
            nsucceq: "⪰̸",
            nsup: "⊅",
            nsupE: "⫆̸",
            nsupe: "⊉",
            nsupset: "⊃⃒",
            nsupseteq: "⊉",
            nsupseteqq: "⫆̸",
            ntgl: "≹",
            ntilde: "\xf1",
            ntlg: "≸",
            ntriangleleft: "⋪",
            ntrianglelefteq: "⋬",
            ntriangleright: "⋫",
            ntrianglerighteq: "⋭",
            nu: "ν",
            num: "#",
            numero: "№",
            numsp: " ",
            nvDash: "⊭",
            nvHarr: "⤄",
            nvap: "≍⃒",
            nvdash: "⊬",
            nvge: "≥⃒",
            nvgt: ">⃒",
            nvinfin: "⧞",
            nvlArr: "⤂",
            nvle: "≤⃒",
            nvlt: "<⃒",
            nvltrie: "⊴⃒",
            nvrArr: "⤃",
            nvrtrie: "⊵⃒",
            nvsim: "∼⃒",
            nwArr: "⇖",
            nwarhk: "⤣",
            nwarr: "↖",
            nwarrow: "↖",
            nwnear: "⤧",
            oS: "Ⓢ",
            oacute: "\xf3",
            oast: "⊛",
            ocir: "⊚",
            ocirc: "\xf4",
            ocy: "о",
            odash: "⊝",
            odblac: "ő",
            odiv: "⨸",
            odot: "⊙",
            odsold: "⦼",
            oelig: "œ",
            ofcir: "⦿",
            ofr: "\uD835\uDD2C",
            ogon: "˛",
            ograve: "\xf2",
            ogt: "⧁",
            ohbar: "⦵",
            ohm: "Ω",
            oint: "∮",
            olarr: "↺",
            olcir: "⦾",
            olcross: "⦻",
            oline: "‾",
            olt: "⧀",
            omacr: "ō",
            omega: "ω",
            omicron: "ο",
            omid: "⦶",
            ominus: "⊖",
            oopf: "\uD835\uDD60",
            opar: "⦷",
            operp: "⦹",
            oplus: "⊕",
            or: "∨",
            orarr: "↻",
            ord: "⩝",
            order: "ℴ",
            orderof: "ℴ",
            ordf: "\xaa",
            ordm: "\xba",
            origof: "⊶",
            oror: "⩖",
            orslope: "⩗",
            orv: "⩛",
            oscr: "ℴ",
            oslash: "\xf8",
            osol: "⊘",
            otilde: "\xf5",
            otimes: "⊗",
            otimesas: "⨶",
            ouml: "\xf6",
            ovbar: "⌽",
            par: "∥",
            para: "\xb6",
            parallel: "∥",
            parsim: "⫳",
            parsl: "⫽",
            part: "∂",
            pcy: "п",
            percnt: "%",
            period: ".",
            permil: "‰",
            perp: "⊥",
            pertenk: "‱",
            pfr: "\uD835\uDD2D",
            phi: "φ",
            phiv: "ϕ",
            phmmat: "ℳ",
            phone: "☎",
            pi: "π",
            pitchfork: "⋔",
            piv: "ϖ",
            planck: "ℏ",
            planckh: "ℎ",
            plankv: "ℏ",
            plus: "+",
            plusacir: "⨣",
            plusb: "⊞",
            pluscir: "⨢",
            plusdo: "∔",
            plusdu: "⨥",
            pluse: "⩲",
            plusmn: "\xb1",
            plussim: "⨦",
            plustwo: "⨧",
            pm: "\xb1",
            pointint: "⨕",
            popf: "\uD835\uDD61",
            pound: "\xa3",
            pr: "≺",
            prE: "⪳",
            prap: "⪷",
            prcue: "≼",
            pre: "⪯",
            prec: "≺",
            precapprox: "⪷",
            preccurlyeq: "≼",
            preceq: "⪯",
            precnapprox: "⪹",
            precneqq: "⪵",
            precnsim: "⋨",
            precsim: "≾",
            prime: "′",
            primes: "ℙ",
            prnE: "⪵",
            prnap: "⪹",
            prnsim: "⋨",
            prod: "∏",
            profalar: "⌮",
            profline: "⌒",
            profsurf: "⌓",
            prop: "∝",
            propto: "∝",
            prsim: "≾",
            prurel: "⊰",
            pscr: "\uD835\uDCC5",
            psi: "ψ",
            puncsp: " ",
            qfr: "\uD835\uDD2E",
            qint: "⨌",
            qopf: "\uD835\uDD62",
            qprime: "⁗",
            qscr: "\uD835\uDCC6",
            quaternions: "ℍ",
            quatint: "⨖",
            quest: "?",
            questeq: "≟",
            quot: '"',
            rAarr: "⇛",
            rArr: "⇒",
            rAtail: "⤜",
            rBarr: "⤏",
            rHar: "⥤",
            race: "∽̱",
            racute: "ŕ",
            radic: "√",
            raemptyv: "⦳",
            rang: "⟩",
            rangd: "⦒",
            range: "⦥",
            rangle: "⟩",
            raquo: "\xbb",
            rarr: "→",
            rarrap: "⥵",
            rarrb: "⇥",
            rarrbfs: "⤠",
            rarrc: "⤳",
            rarrfs: "⤞",
            rarrhk: "↪",
            rarrlp: "↬",
            rarrpl: "⥅",
            rarrsim: "⥴",
            rarrtl: "↣",
            rarrw: "↝",
            ratail: "⤚",
            ratio: "∶",
            rationals: "ℚ",
            rbarr: "⤍",
            rbbrk: "❳",
            rbrace: "}",
            rbrack: "]",
            rbrke: "⦌",
            rbrksld: "⦎",
            rbrkslu: "⦐",
            rcaron: "ř",
            rcedil: "ŗ",
            rceil: "⌉",
            rcub: "}",
            rcy: "р",
            rdca: "⤷",
            rdldhar: "⥩",
            rdquo: "”",
            rdquor: "”",
            rdsh: "↳",
            real: "ℜ",
            realine: "ℛ",
            realpart: "ℜ",
            reals: "ℝ",
            rect: "▭",
            reg: "\xae",
            rfisht: "⥽",
            rfloor: "⌋",
            rfr: "\uD835\uDD2F",
            rhard: "⇁",
            rharu: "⇀",
            rharul: "⥬",
            rho: "ρ",
            rhov: "ϱ",
            rightarrow: "→",
            rightarrowtail: "↣",
            rightharpoondown: "⇁",
            rightharpoonup: "⇀",
            rightleftarrows: "⇄",
            rightleftharpoons: "⇌",
            rightrightarrows: "⇉",
            rightsquigarrow: "↝",
            rightthreetimes: "⋌",
            ring: "˚",
            risingdotseq: "≓",
            rlarr: "⇄",
            rlhar: "⇌",
            rlm: "‏",
            rmoust: "⎱",
            rmoustache: "⎱",
            rnmid: "⫮",
            roang: "⟭",
            roarr: "⇾",
            robrk: "⟧",
            ropar: "⦆",
            ropf: "\uD835\uDD63",
            roplus: "⨮",
            rotimes: "⨵",
            rpar: ")",
            rpargt: "⦔",
            rppolint: "⨒",
            rrarr: "⇉",
            rsaquo: "›",
            rscr: "\uD835\uDCC7",
            rsh: "↱",
            rsqb: "]",
            rsquo: "’",
            rsquor: "’",
            rthree: "⋌",
            rtimes: "⋊",
            rtri: "▹",
            rtrie: "⊵",
            rtrif: "▸",
            rtriltri: "⧎",
            ruluhar: "⥨",
            rx: "℞",
            sacute: "ś",
            sbquo: "‚",
            sc: "≻",
            scE: "⪴",
            scap: "⪸",
            scaron: "š",
            sccue: "≽",
            sce: "⪰",
            scedil: "ş",
            scirc: "ŝ",
            scnE: "⪶",
            scnap: "⪺",
            scnsim: "⋩",
            scpolint: "⨓",
            scsim: "≿",
            scy: "с",
            sdot: "⋅",
            sdotb: "⊡",
            sdote: "⩦",
            seArr: "⇘",
            searhk: "⤥",
            searr: "↘",
            searrow: "↘",
            sect: "\xa7",
            semi: ";",
            seswar: "⤩",
            setminus: "∖",
            setmn: "∖",
            sext: "✶",
            sfr: "\uD835\uDD30",
            sfrown: "⌢",
            sharp: "♯",
            shchcy: "щ",
            shcy: "ш",
            shortmid: "∣",
            shortparallel: "∥",
            shy: "\xad",
            sigma: "σ",
            sigmaf: "ς",
            sigmav: "ς",
            sim: "∼",
            simdot: "⩪",
            sime: "≃",
            simeq: "≃",
            simg: "⪞",
            simgE: "⪠",
            siml: "⪝",
            simlE: "⪟",
            simne: "≆",
            simplus: "⨤",
            simrarr: "⥲",
            slarr: "←",
            smallsetminus: "∖",
            smashp: "⨳",
            smeparsl: "⧤",
            smid: "∣",
            smile: "⌣",
            smt: "⪪",
            smte: "⪬",
            smtes: "⪬︀",
            softcy: "ь",
            sol: "/",
            solb: "⧄",
            solbar: "⌿",
            sopf: "\uD835\uDD64",
            spades: "♠",
            spadesuit: "♠",
            spar: "∥",
            sqcap: "⊓",
            sqcaps: "⊓︀",
            sqcup: "⊔",
            sqcups: "⊔︀",
            sqsub: "⊏",
            sqsube: "⊑",
            sqsubset: "⊏",
            sqsubseteq: "⊑",
            sqsup: "⊐",
            sqsupe: "⊒",
            sqsupset: "⊐",
            sqsupseteq: "⊒",
            squ: "□",
            square: "□",
            squarf: "▪",
            squf: "▪",
            srarr: "→",
            sscr: "\uD835\uDCC8",
            ssetmn: "∖",
            ssmile: "⌣",
            sstarf: "⋆",
            star: "☆",
            starf: "★",
            straightepsilon: "ϵ",
            straightphi: "ϕ",
            strns: "\xaf",
            sub: "⊂",
            subE: "⫅",
            subdot: "⪽",
            sube: "⊆",
            subedot: "⫃",
            submult: "⫁",
            subnE: "⫋",
            subne: "⊊",
            subplus: "⪿",
            subrarr: "⥹",
            subset: "⊂",
            subseteq: "⊆",
            subseteqq: "⫅",
            subsetneq: "⊊",
            subsetneqq: "⫋",
            subsim: "⫇",
            subsub: "⫕",
            subsup: "⫓",
            succ: "≻",
            succapprox: "⪸",
            succcurlyeq: "≽",
            succeq: "⪰",
            succnapprox: "⪺",
            succneqq: "⪶",
            succnsim: "⋩",
            succsim: "≿",
            sum: "∑",
            sung: "♪",
            sup1: "\xb9",
            sup2: "\xb2",
            sup3: "\xb3",
            sup: "⊃",
            supE: "⫆",
            supdot: "⪾",
            supdsub: "⫘",
            supe: "⊇",
            supedot: "⫄",
            suphsol: "⟉",
            suphsub: "⫗",
            suplarr: "⥻",
            supmult: "⫂",
            supnE: "⫌",
            supne: "⊋",
            supplus: "⫀",
            supset: "⊃",
            supseteq: "⊇",
            supseteqq: "⫆",
            supsetneq: "⊋",
            supsetneqq: "⫌",
            supsim: "⫈",
            supsub: "⫔",
            supsup: "⫖",
            swArr: "⇙",
            swarhk: "⤦",
            swarr: "↙",
            swarrow: "↙",
            swnwar: "⤪",
            szlig: "\xdf",
            target: "⌖",
            tau: "τ",
            tbrk: "⎴",
            tcaron: "ť",
            tcedil: "ţ",
            tcy: "т",
            tdot: "⃛",
            telrec: "⌕",
            tfr: "\uD835\uDD31",
            there4: "∴",
            therefore: "∴",
            theta: "θ",
            thetasym: "ϑ",
            thetav: "ϑ",
            thickapprox: "≈",
            thicksim: "∼",
            thinsp: " ",
            thkap: "≈",
            thksim: "∼",
            thorn: "\xfe",
            tilde: "˜",
            times: "\xd7",
            timesb: "⊠",
            timesbar: "⨱",
            timesd: "⨰",
            tint: "∭",
            toea: "⤨",
            top: "⊤",
            topbot: "⌶",
            topcir: "⫱",
            topf: "\uD835\uDD65",
            topfork: "⫚",
            tosa: "⤩",
            tprime: "‴",
            trade: "™",
            triangle: "▵",
            triangledown: "▿",
            triangleleft: "◃",
            trianglelefteq: "⊴",
            triangleq: "≜",
            triangleright: "▹",
            trianglerighteq: "⊵",
            tridot: "◬",
            trie: "≜",
            triminus: "⨺",
            triplus: "⨹",
            trisb: "⧍",
            tritime: "⨻",
            trpezium: "⏢",
            tscr: "\uD835\uDCC9",
            tscy: "ц",
            tshcy: "ћ",
            tstrok: "ŧ",
            twixt: "≬",
            twoheadleftarrow: "↞",
            twoheadrightarrow: "↠",
            uArr: "⇑",
            uHar: "⥣",
            uacute: "\xfa",
            uarr: "↑",
            ubrcy: "ў",
            ubreve: "ŭ",
            ucirc: "\xfb",
            ucy: "у",
            udarr: "⇅",
            udblac: "ű",
            udhar: "⥮",
            ufisht: "⥾",
            ufr: "\uD835\uDD32",
            ugrave: "\xf9",
            uharl: "↿",
            uharr: "↾",
            uhblk: "▀",
            ulcorn: "⌜",
            ulcorner: "⌜",
            ulcrop: "⌏",
            ultri: "◸",
            umacr: "ū",
            uml: "\xa8",
            uogon: "ų",
            uopf: "\uD835\uDD66",
            uparrow: "↑",
            updownarrow: "↕",
            upharpoonleft: "↿",
            upharpoonright: "↾",
            uplus: "⊎",
            upsi: "υ",
            upsih: "ϒ",
            upsilon: "υ",
            upuparrows: "⇈",
            urcorn: "⌝",
            urcorner: "⌝",
            urcrop: "⌎",
            uring: "ů",
            urtri: "◹",
            uscr: "\uD835\uDCCA",
            utdot: "⋰",
            utilde: "ũ",
            utri: "▵",
            utrif: "▴",
            uuarr: "⇈",
            uuml: "\xfc",
            uwangle: "⦧",
            vArr: "⇕",
            vBar: "⫨",
            vBarv: "⫩",
            vDash: "⊨",
            vangrt: "⦜",
            varepsilon: "ϵ",
            varkappa: "ϰ",
            varnothing: "∅",
            varphi: "ϕ",
            varpi: "ϖ",
            varpropto: "∝",
            varr: "↕",
            varrho: "ϱ",
            varsigma: "ς",
            varsubsetneq: "⊊︀",
            varsubsetneqq: "⫋︀",
            varsupsetneq: "⊋︀",
            varsupsetneqq: "⫌︀",
            vartheta: "ϑ",
            vartriangleleft: "⊲",
            vartriangleright: "⊳",
            vcy: "в",
            vdash: "⊢",
            vee: "∨",
            veebar: "⊻",
            veeeq: "≚",
            vellip: "⋮",
            verbar: "|",
            vert: "|",
            vfr: "\uD835\uDD33",
            vltri: "⊲",
            vnsub: "⊂⃒",
            vnsup: "⊃⃒",
            vopf: "\uD835\uDD67",
            vprop: "∝",
            vrtri: "⊳",
            vscr: "\uD835\uDCCB",
            vsubnE: "⫋︀",
            vsubne: "⊊︀",
            vsupnE: "⫌︀",
            vsupne: "⊋︀",
            vzigzag: "⦚",
            wcirc: "ŵ",
            wedbar: "⩟",
            wedge: "∧",
            wedgeq: "≙",
            weierp: "℘",
            wfr: "\uD835\uDD34",
            wopf: "\uD835\uDD68",
            wp: "℘",
            wr: "≀",
            wreath: "≀",
            wscr: "\uD835\uDCCC",
            xcap: "⋂",
            xcirc: "◯",
            xcup: "⋃",
            xdtri: "▽",
            xfr: "\uD835\uDD35",
            xhArr: "⟺",
            xharr: "⟷",
            xi: "ξ",
            xlArr: "⟸",
            xlarr: "⟵",
            xmap: "⟼",
            xnis: "⋻",
            xodot: "⨀",
            xopf: "\uD835\uDD69",
            xoplus: "⨁",
            xotime: "⨂",
            xrArr: "⟹",
            xrarr: "⟶",
            xscr: "\uD835\uDCCD",
            xsqcup: "⨆",
            xuplus: "⨄",
            xutri: "△",
            xvee: "⋁",
            xwedge: "⋀",
            yacute: "\xfd",
            yacy: "я",
            ycirc: "ŷ",
            ycy: "ы",
            yen: "\xa5",
            yfr: "\uD835\uDD36",
            yicy: "ї",
            yopf: "\uD835\uDD6A",
            yscr: "\uD835\uDCCE",
            yucy: "ю",
            yuml: "\xff",
            zacute: "ź",
            zcaron: "ž",
            zcy: "з",
            zdot: "ż",
            zeetrf: "ℨ",
            zeta: "ζ",
            zfr: "\uD835\uDD37",
            zhcy: "ж",
            zigrarr: "⇝",
            zopf: "\uD835\uDD6B",
            zscr: "\uD835\uDCCF",
            zwj: "‍",
            zwnj: "‌",
          },
          tb = {}.hasOwnProperty;
        function tw(e) {
          return !!tb.call(tx, e) && tx[e];
        }
        let tk = {
            name: "characterReference",
            tokenize: function (e, t, n) {
              let r, i;
              let o = this,
                a = 0;
              return function (t) {
                return (
                  e.enter("characterReference"),
                  e.enter("characterReferenceMarker"),
                  e.consume(t),
                  e.exit("characterReferenceMarker"),
                  s
                );
              };
              function s(t) {
                return 35 === t
                  ? (e.enter("characterReferenceMarkerNumeric"),
                    e.consume(t),
                    e.exit("characterReferenceMarkerNumeric"),
                    l)
                  : (e.enter("characterReferenceValue"), (r = 31), (i = eF), u(t));
              }
              function l(t) {
                return 88 === t || 120 === t
                  ? (e.enter("characterReferenceMarkerHexadecimal"),
                    e.consume(t),
                    e.exit("characterReferenceMarkerHexadecimal"),
                    e.enter("characterReferenceValue"),
                    (r = 6),
                    (i = e_),
                    u)
                  : (e.enter("characterReferenceValue"), (r = 7), (i = eB), u(t));
              }
              function u(s) {
                if (59 === s && a) {
                  let r = e.exit("characterReferenceValue");
                  return i !== eF || tw(o.sliceSerialize(r))
                    ? (e.enter("characterReferenceMarker"),
                      e.consume(s),
                      e.exit("characterReferenceMarker"),
                      e.exit("characterReference"),
                      t)
                    : n(s);
                }
                return i(s) && a++ < r ? (e.consume(s), u) : n(s);
              }
            },
          },
          tS = {
            name: "characterEscape",
            tokenize: function (e, t, n) {
              return function (t) {
                return (
                  e.enter("characterEscape"),
                  e.enter("escapeMarker"),
                  e.consume(t),
                  e.exit("escapeMarker"),
                  r
                );
              };
              function r(r) {
                return ez(r)
                  ? (e.enter("characterEscapeValue"),
                    e.consume(r),
                    e.exit("characterEscapeValue"),
                    e.exit("characterEscape"),
                    t)
                  : n(r);
              }
            },
          },
          tE = {
            name: "lineEnding",
            tokenize: function (e, t) {
              return function (n) {
                return (
                  e.enter("lineEnding"), e.consume(n), e.exit("lineEnding"), eK(e, t, "linePrefix")
                );
              };
            },
          };
        function tC(e, t, n) {
          let r = [],
            i = -1;
          for (; ++i < e.length; ) {
            let o = e[i].resolveAll;
            o && !r.includes(o) && ((t = o(t, n)), r.push(o));
          }
          return t;
        }
        let tT = {
            name: "labelEnd",
            resolveAll: function (e) {
              let t = -1,
                n = [];
              for (; ++t < e.length; ) {
                let r = e[t][1];
                if (
                  (n.push(e[t]),
                  "labelImage" === r.type || "labelLink" === r.type || "labelEnd" === r.type)
                ) {
                  let e = "labelImage" === r.type ? 4 : 2;
                  ((r.type = "data"), (t += e));
                }
              }
              return (e.length !== n.length && eD(e, 0, e.length, n), e);
            },
            resolveTo: function (e, t) {
              let n,
                r,
                i,
                o,
                a = e.length,
                s = 0;
              for (; a--; )
                if (((n = e[a][1]), r)) {
                  if ("link" === n.type || ("labelLink" === n.type && n._inactive)) break;
                  "enter" === e[a][0] && "labelLink" === n.type && (n._inactive = !0);
                } else if (i) {
                  if (
                    "enter" === e[a][0] &&
                    ("labelImage" === n.type || "labelLink" === n.type) &&
                    !n._balanced &&
                    ((r = a), "labelLink" !== n.type)
                  ) {
                    s = 2;
                    break;
                  }
                } else "labelEnd" === n.type && (i = a);
              let l = {
                  type: "labelLink" === e[r][1].type ? "link" : "image",
                  start: { ...e[r][1].start },
                  end: { ...e[e.length - 1][1].end },
                },
                u = { type: "label", start: { ...e[r][1].start }, end: { ...e[i][1].end } },
                c = {
                  type: "labelText",
                  start: { ...e[r + s + 2][1].end },
                  end: { ...e[i - 2][1].start },
                };
              return (
                (o = ej(
                  (o = [
                    ["enter", l, t],
                    ["enter", u, t],
                  ]),
                  e.slice(r + 1, r + s + 3),
                )),
                (o = ej(o, [["enter", c, t]])),
                (o = ej(o, tC(t.parser.constructs.insideSpan.null, e.slice(r + s + 4, i - 3), t))),
                (o = ej(o, [["exit", c, t], e[i - 2], e[i - 1], ["exit", u, t]])),
                (o = ej(o, e.slice(i + 1))),
                (o = ej(o, [["exit", l, t]])),
                eD(e, r, e.length, o),
                e
              );
            },
            tokenize: function (e, t, n) {
              let r, i;
              let o = this,
                a = o.events.length;
              for (; a--; )
                if (
                  ("labelImage" === o.events[a][1].type || "labelLink" === o.events[a][1].type) &&
                  !o.events[a][1]._balanced
                ) {
                  r = o.events[a][1];
                  break;
                }
              return function (t) {
                return r
                  ? r._inactive
                    ? c(t)
                    : ((i = o.parser.defined.includes(
                        tl(o.sliceSerialize({ start: r.end, end: o.now() })),
                      )),
                      e.enter("labelEnd"),
                      e.enter("labelMarker"),
                      e.consume(t),
                      e.exit("labelMarker"),
                      e.exit("labelEnd"),
                      s)
                  : n(t);
              };
              function s(t) {
                return 40 === t
                  ? e.attempt(tA, u, i ? u : c)(t)
                  : 91 === t
                    ? e.attempt(tP, u, i ? l : c)(t)
                    : i
                      ? u(t)
                      : c(t);
              }
              function l(t) {
                return e.attempt(tD, u, c)(t);
              }
              function u(e) {
                return t(e);
              }
              function c(e) {
                return ((r._balanced = !0), n(e));
              }
            },
          },
          tA = {
            tokenize: function (e, t, n) {
              return function (t) {
                return (
                  e.enter("resource"),
                  e.enter("resourceMarker"),
                  e.consume(t),
                  e.exit("resourceMarker"),
                  r
                );
              };
              function r(t) {
                return eH(t) ? ts(e, i)(t) : i(t);
              }
              function i(t) {
                return 41 === t
                  ? u(t)
                  : ti(
                      e,
                      o,
                      a,
                      "resourceDestination",
                      "resourceDestinationLiteral",
                      "resourceDestinationLiteralMarker",
                      "resourceDestinationRaw",
                      "resourceDestinationString",
                      32,
                    )(t);
              }
              function o(t) {
                return eH(t) ? ts(e, s)(t) : u(t);
              }
              function a(e) {
                return n(e);
              }
              function s(t) {
                return 34 === t || 39 === t || 40 === t
                  ? ta(e, l, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t)
                  : u(t);
              }
              function l(t) {
                return eH(t) ? ts(e, u)(t) : u(t);
              }
              function u(r) {
                return 41 === r
                  ? (e.enter("resourceMarker"),
                    e.consume(r),
                    e.exit("resourceMarker"),
                    e.exit("resource"),
                    t)
                  : n(r);
              }
            },
          },
          tP = {
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return to.call(r, e, i, o, "reference", "referenceMarker", "referenceString")(t);
              };
              function i(e) {
                return r.parser.defined.includes(
                  tl(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)),
                )
                  ? t(e)
                  : n(e);
              }
              function o(e) {
                return n(e);
              }
            },
          },
          tD = {
            tokenize: function (e, t, n) {
              return function (t) {
                return (
                  e.enter("reference"),
                  e.enter("referenceMarker"),
                  e.consume(t),
                  e.exit("referenceMarker"),
                  r
                );
              };
              function r(r) {
                return 93 === r
                  ? (e.enter("referenceMarker"),
                    e.consume(r),
                    e.exit("referenceMarker"),
                    e.exit("reference"),
                    t)
                  : n(r);
              }
            },
          },
          tj = {
            name: "labelStartImage",
            resolveAll: tT.resolveAll,
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (
                  e.enter("labelImage"),
                  e.enter("labelImageMarker"),
                  e.consume(t),
                  e.exit("labelImageMarker"),
                  i
                );
              };
              function i(t) {
                return 91 === t
                  ? (e.enter("labelMarker"),
                    e.consume(t),
                    e.exit("labelMarker"),
                    e.exit("labelImage"),
                    o)
                  : n(t);
              }
              function o(e) {
                return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
              }
            },
          };
        function tM(e) {
          return null === e || eH(e) || eZ(e) ? 1 : e$(e) ? 2 : void 0;
        }
        let tR = {
          name: "attention",
          resolveAll: function (e, t) {
            let n,
              r,
              i,
              o,
              a,
              s,
              l,
              u,
              c = -1;
            for (; ++c < e.length; )
              if ("enter" === e[c][0] && "attentionSequence" === e[c][1].type && e[c][1]._close) {
                for (n = c; n--; )
                  if (
                    "exit" === e[n][0] &&
                    "attentionSequence" === e[n][1].type &&
                    e[n][1]._open &&
                    t.sliceSerialize(e[n][1]).charCodeAt(0) ===
                      t.sliceSerialize(e[c][1]).charCodeAt(0)
                  ) {
                    if (
                      (e[n][1]._close || e[c][1]._open) &&
                      (e[c][1].end.offset - e[c][1].start.offset) % 3 &&
                      !(
                        (e[n][1].end.offset -
                          e[n][1].start.offset +
                          e[c][1].end.offset -
                          e[c][1].start.offset) %
                        3
                      )
                    )
                      continue;
                    s =
                      e[n][1].end.offset - e[n][1].start.offset > 1 &&
                      e[c][1].end.offset - e[c][1].start.offset > 1
                        ? 2
                        : 1;
                    let d = { ...e[n][1].end },
                      h = { ...e[c][1].start };
                    (tN(d, -s),
                      tN(h, s),
                      (o = {
                        type: s > 1 ? "strongSequence" : "emphasisSequence",
                        start: d,
                        end: { ...e[n][1].end },
                      }),
                      (a = {
                        type: s > 1 ? "strongSequence" : "emphasisSequence",
                        start: { ...e[c][1].start },
                        end: h,
                      }),
                      (i = {
                        type: s > 1 ? "strongText" : "emphasisText",
                        start: { ...e[n][1].end },
                        end: { ...e[c][1].start },
                      }),
                      (r = {
                        type: s > 1 ? "strong" : "emphasis",
                        start: { ...o.start },
                        end: { ...a.end },
                      }),
                      (e[n][1].end = { ...o.start }),
                      (e[c][1].start = { ...a.end }),
                      (l = []),
                      e[n][1].end.offset - e[n][1].start.offset &&
                        (l = ej(l, [
                          ["enter", e[n][1], t],
                          ["exit", e[n][1], t],
                        ])),
                      (l = ej(l, [
                        ["enter", r, t],
                        ["enter", o, t],
                        ["exit", o, t],
                        ["enter", i, t],
                      ])),
                      (l = ej(l, tC(t.parser.constructs.insideSpan.null, e.slice(n + 1, c), t))),
                      (l = ej(l, [
                        ["exit", i, t],
                        ["enter", a, t],
                        ["exit", a, t],
                        ["exit", r, t],
                      ])),
                      e[c][1].end.offset - e[c][1].start.offset
                        ? ((u = 2),
                          (l = ej(l, [
                            ["enter", e[c][1], t],
                            ["exit", e[c][1], t],
                          ])))
                        : (u = 0),
                      eD(e, n - 1, c - n + 3, l),
                      (c = n + l.length - u - 2));
                    break;
                  }
              }
            for (c = -1; ++c < e.length; )
              "attentionSequence" === e[c][1].type && (e[c][1].type = "data");
            return e;
          },
          tokenize: function (e, t) {
            let n;
            let r = this.parser.constructs.attentionMarkers.null,
              i = this.previous,
              o = tM(i);
            return function (a) {
              return (
                (n = a),
                e.enter("attentionSequence"),
                (function a(s) {
                  if (s === n) return (e.consume(s), a);
                  let l = e.exit("attentionSequence"),
                    u = tM(s),
                    c = !u || (2 === u && o) || r.includes(s),
                    d = !o || (2 === o && u) || r.includes(i);
                  return (
                    (l._open = !!(42 === n ? c : c && (o || !d))),
                    (l._close = !!(42 === n ? d : d && (u || !c))),
                    t(s)
                  );
                })(a)
              );
            };
          },
        };
        function tN(e, t) {
          ((e.column += t), (e.offset += t), (e._bufferIndex += t));
        }
        let tL = {
            name: "labelStartLink",
            resolveAll: tT.resolveAll,
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (
                  e.enter("labelLink"),
                  e.enter("labelMarker"),
                  e.consume(t),
                  e.exit("labelMarker"),
                  e.exit("labelLink"),
                  i
                );
              };
              function i(e) {
                return 94 === e && "_hiddenFootnoteSupport" in r.parser.constructs ? n(e) : t(e);
              }
            },
          },
          tI = {
            42: te,
            43: te,
            45: te,
            48: te,
            49: te,
            50: te,
            51: te,
            52: te,
            53: te,
            54: te,
            55: te,
            56: te,
            57: te,
            62: tr,
          },
          tO = {
            91: {
              name: "definition",
              tokenize: function (e, t, n) {
                let r;
                let i = this;
                return function (t) {
                  return (
                    e.enter("definition"),
                    to.call(
                      i,
                      e,
                      o,
                      n,
                      "definitionLabel",
                      "definitionLabelMarker",
                      "definitionLabelString",
                    )(t)
                  );
                };
                function o(t) {
                  return ((r = tl(i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1))),
                  58 === t)
                    ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), a)
                    : n(t);
                }
                function a(t) {
                  return eH(t) ? ts(e, s)(t) : s(t);
                }
                function s(t) {
                  return ti(
                    e,
                    l,
                    n,
                    "definitionDestination",
                    "definitionDestinationLiteral",
                    "definitionDestinationLiteralMarker",
                    "definitionDestinationRaw",
                    "definitionDestinationString",
                  )(t);
                }
                function l(t) {
                  return e.attempt(tu, u, u)(t);
                }
                function u(t) {
                  return eW(t) ? eK(e, c, "whitespace")(t) : c(t);
                }
                function c(o) {
                  return null === o || eU(o)
                    ? (e.exit("definition"), i.parser.defined.push(r), t(o))
                    : n(o);
                }
              },
            },
          },
          tF = { [-2]: tc, [-1]: tc, 32: tc },
          tV = {
            35: {
              name: "headingAtx",
              resolve: function (e, t) {
                let n,
                  r,
                  i = e.length - 2,
                  o = 3;
                return (
                  "whitespace" === e[3][1].type && (o += 2),
                  i - 2 > o && "whitespace" === e[i][1].type && (i -= 2),
                  "atxHeadingSequence" === e[i][1].type &&
                    (o === i - 1 || (i - 4 > o && "whitespace" === e[i - 2][1].type)) &&
                    (i -= o + 1 === i ? 2 : 4),
                  i > o &&
                    ((n = { type: "atxHeadingText", start: e[o][1].start, end: e[i][1].end }),
                    (r = {
                      type: "chunkText",
                      start: e[o][1].start,
                      end: e[i][1].end,
                      contentType: "text",
                    }),
                    eD(e, o, i - o + 1, [
                      ["enter", n, t],
                      ["enter", r, t],
                      ["exit", r, t],
                      ["exit", n, t],
                    ])),
                  e
                );
              },
              tokenize: function (e, t, n) {
                let r = 0;
                return function (i) {
                  return (
                    e.enter("atxHeading"),
                    e.enter("atxHeadingSequence"),
                    (function i(o) {
                      return 35 === o && r++ < 6
                        ? (e.consume(o), i)
                        : null === o || eH(o)
                          ? (e.exit("atxHeadingSequence"),
                            (function n(r) {
                              return 35 === r
                                ? (e.enter("atxHeadingSequence"),
                                  (function t(r) {
                                    return 35 === r
                                      ? (e.consume(r), t)
                                      : (e.exit("atxHeadingSequence"), n(r));
                                  })(r))
                                : null === r || eU(r)
                                  ? (e.exit("atxHeading"), t(r))
                                  : eW(r)
                                    ? eK(e, n, "whitespace")(r)
                                    : (e.enter("atxHeadingText"),
                                      (function t(r) {
                                        return null === r || 35 === r || eH(r)
                                          ? (e.exit("atxHeadingText"), n(r))
                                          : (e.consume(r), t);
                                      })(r));
                            })(o))
                          : n(o);
                    })(i)
                  );
                };
              },
            },
            42: e8,
            45: [th, e8],
            60: {
              concrete: !0,
              name: "htmlFlow",
              resolveTo: function (e) {
                let t = e.length;
                for (; t-- && ("enter" !== e[t][0] || "htmlFlow" !== e[t][1].type); );
                return (
                  t > 1 &&
                    "linePrefix" === e[t - 2][1].type &&
                    ((e[t][1].start = e[t - 2][1].start),
                    (e[t + 1][1].start = e[t - 2][1].start),
                    e.splice(t - 2, 2)),
                  e
                );
              },
              tokenize: function (e, t, n) {
                let r, i, o, a, s;
                let l = this;
                return function (t) {
                  return (e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), u);
                };
                function u(a) {
                  return 33 === a
                    ? (e.consume(a), c)
                    : 47 === a
                      ? (e.consume(a), (i = !0), f)
                      : 63 === a
                        ? (e.consume(a), (r = 3), l.interrupt ? t : R)
                        : eO(a)
                          ? (e.consume(a), (o = String.fromCharCode(a)), p)
                          : n(a);
                }
                function c(i) {
                  return 45 === i
                    ? (e.consume(i), (r = 2), d)
                    : 91 === i
                      ? (e.consume(i), (r = 5), (a = 0), h)
                      : eO(i)
                        ? (e.consume(i), (r = 4), l.interrupt ? t : R)
                        : n(i);
                }
                function d(r) {
                  return 45 === r ? (e.consume(r), l.interrupt ? t : R) : n(r);
                }
                function h(r) {
                  let i = "CDATA[";
                  return r === i.charCodeAt(a++)
                    ? (e.consume(r), a === i.length)
                      ? l.interrupt
                        ? t
                        : E
                      : h
                    : n(r);
                }
                function f(t) {
                  return eO(t) ? (e.consume(t), (o = String.fromCharCode(t)), p) : n(t);
                }
                function p(a) {
                  if (null === a || 47 === a || 62 === a || eH(a)) {
                    let s = 47 === a,
                      u = o.toLowerCase();
                    return !s && !i && tp.includes(u)
                      ? ((r = 1), l.interrupt ? t(a) : E(a))
                      : tf.includes(o.toLowerCase())
                        ? ((r = 6), s)
                          ? (e.consume(a), m)
                          : l.interrupt
                            ? t(a)
                            : E(a)
                        : ((r = 7),
                          l.interrupt && !l.parser.lazy[l.now().line]
                            ? n(a)
                            : i
                              ? (function t(n) {
                                  return eW(n) ? (e.consume(n), t) : k(n);
                                })(a)
                              : g(a));
                  }
                  return 45 === a || eF(a)
                    ? (e.consume(a), (o += String.fromCharCode(a)), p)
                    : n(a);
                }
                function m(r) {
                  return 62 === r ? (e.consume(r), l.interrupt ? t : E) : n(r);
                }
                function g(t) {
                  return 47 === t
                    ? (e.consume(t), k)
                    : 58 === t || 95 === t || eO(t)
                      ? (e.consume(t), y)
                      : eW(t)
                        ? (e.consume(t), g)
                        : k(t);
                }
                function y(t) {
                  return 45 === t || 46 === t || 58 === t || 95 === t || eF(t)
                    ? (e.consume(t), y)
                    : v(t);
                }
                function v(t) {
                  return 61 === t ? (e.consume(t), x) : eW(t) ? (e.consume(t), v) : g(t);
                }
                function x(t) {
                  return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                    ? n(t)
                    : 34 === t || 39 === t
                      ? (e.consume(t), (s = t), b)
                      : eW(t)
                        ? (e.consume(t), x)
                        : (function t(n) {
                            return null === n ||
                              34 === n ||
                              39 === n ||
                              47 === n ||
                              60 === n ||
                              61 === n ||
                              62 === n ||
                              96 === n ||
                              eH(n)
                              ? v(n)
                              : (e.consume(n), t);
                          })(t);
                }
                function b(t) {
                  return t === s
                    ? (e.consume(t), (s = null), w)
                    : null === t || eU(t)
                      ? n(t)
                      : (e.consume(t), b);
                }
                function w(e) {
                  return 47 === e || 62 === e || eW(e) ? g(e) : n(e);
                }
                function k(t) {
                  return 62 === t ? (e.consume(t), S) : n(t);
                }
                function S(t) {
                  return null === t || eU(t) ? E(t) : eW(t) ? (e.consume(t), S) : n(t);
                }
                function E(t) {
                  return 45 === t && 2 === r
                    ? (e.consume(t), P)
                    : 60 === t && 1 === r
                      ? (e.consume(t), D)
                      : 62 === t && 4 === r
                        ? (e.consume(t), N)
                        : 63 === t && 3 === r
                          ? (e.consume(t), R)
                          : 93 === t && 5 === r
                            ? (e.consume(t), M)
                            : eU(t) && (6 === r || 7 === r)
                              ? (e.exit("htmlFlowData"), e.check(tm, L, C)(t))
                              : null === t || eU(t)
                                ? (e.exit("htmlFlowData"), C(t))
                                : (e.consume(t), E);
                }
                function C(t) {
                  return e.check(tg, T, L)(t);
                }
                function T(t) {
                  return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), A);
                }
                function A(t) {
                  return null === t || eU(t) ? C(t) : (e.enter("htmlFlowData"), E(t));
                }
                function P(t) {
                  return 45 === t ? (e.consume(t), R) : E(t);
                }
                function D(t) {
                  return 47 === t ? (e.consume(t), (o = ""), j) : E(t);
                }
                function j(t) {
                  if (62 === t) {
                    let n = o.toLowerCase();
                    return tp.includes(n) ? (e.consume(t), N) : E(t);
                  }
                  return eO(t) && o.length < 8
                    ? (e.consume(t), (o += String.fromCharCode(t)), j)
                    : E(t);
                }
                function M(t) {
                  return 93 === t ? (e.consume(t), R) : E(t);
                }
                function R(t) {
                  return 62 === t
                    ? (e.consume(t), N)
                    : 45 === t && 2 === r
                      ? (e.consume(t), R)
                      : E(t);
                }
                function N(t) {
                  return null === t || eU(t) ? (e.exit("htmlFlowData"), L(t)) : (e.consume(t), N);
                }
                function L(n) {
                  return (e.exit("htmlFlow"), t(n));
                }
              },
            },
            61: th,
            95: e8,
            96: tv,
            126: tv,
          },
          tq = { 38: tk, 92: tS },
          tB = {
            [-5]: tE,
            [-4]: tE,
            [-3]: tE,
            33: tj,
            38: tk,
            42: tR,
            60: [
              {
                name: "autolink",
                tokenize: function (e, t, n) {
                  let r = 0;
                  return function (t) {
                    return (
                      e.enter("autolink"),
                      e.enter("autolinkMarker"),
                      e.consume(t),
                      e.exit("autolinkMarker"),
                      e.enter("autolinkProtocol"),
                      i
                    );
                  };
                  function i(t) {
                    return eO(t) ? (e.consume(t), o) : 64 === t ? n(t) : s(t);
                  }
                  function o(t) {
                    return 43 === t || 45 === t || 46 === t || eF(t)
                      ? ((r = 1),
                        (function t(n) {
                          return 58 === n
                            ? (e.consume(n), (r = 0), a)
                            : (43 === n || 45 === n || 46 === n || eF(n)) && r++ < 32
                              ? (e.consume(n), t)
                              : ((r = 0), s(n));
                        })(t))
                      : s(t);
                  }
                  function a(r) {
                    return 62 === r
                      ? (e.exit("autolinkProtocol"),
                        e.enter("autolinkMarker"),
                        e.consume(r),
                        e.exit("autolinkMarker"),
                        e.exit("autolink"),
                        t)
                      : null === r || 32 === r || 60 === r || eq(r)
                        ? n(r)
                        : (e.consume(r), a);
                  }
                  function s(t) {
                    return 64 === t ? (e.consume(t), l) : eV(t) ? (e.consume(t), s) : n(t);
                  }
                  function l(i) {
                    return eF(i)
                      ? (function i(o) {
                          return 46 === o
                            ? (e.consume(o), (r = 0), l)
                            : 62 === o
                              ? ((e.exit("autolinkProtocol").type = "autolinkEmail"),
                                e.enter("autolinkMarker"),
                                e.consume(o),
                                e.exit("autolinkMarker"),
                                e.exit("autolink"),
                                t)
                              : (function t(o) {
                                  if ((45 === o || eF(o)) && r++ < 63) {
                                    let n = 45 === o ? t : i;
                                    return (e.consume(o), n);
                                  }
                                  return n(o);
                                })(o);
                        })(i)
                      : n(i);
                  }
                },
              },
              {
                name: "htmlText",
                tokenize: function (e, t, n) {
                  let r, i, o;
                  let a = this;
                  return function (t) {
                    return (e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), s);
                  };
                  function s(t) {
                    return 33 === t
                      ? (e.consume(t), l)
                      : 47 === t
                        ? (e.consume(t), b)
                        : 63 === t
                          ? (e.consume(t), v)
                          : eO(t)
                            ? (e.consume(t), k)
                            : n(t);
                  }
                  function l(t) {
                    return 45 === t
                      ? (e.consume(t), u)
                      : 91 === t
                        ? (e.consume(t), (i = 0), f)
                        : eO(t)
                          ? (e.consume(t), y)
                          : n(t);
                  }
                  function u(t) {
                    return 45 === t ? (e.consume(t), h) : n(t);
                  }
                  function c(t) {
                    return null === t
                      ? n(t)
                      : 45 === t
                        ? (e.consume(t), d)
                        : eU(t)
                          ? ((o = c), j(t))
                          : (e.consume(t), c);
                  }
                  function d(t) {
                    return 45 === t ? (e.consume(t), h) : c(t);
                  }
                  function h(e) {
                    return 62 === e ? D(e) : 45 === e ? d(e) : c(e);
                  }
                  function f(t) {
                    let r = "CDATA[";
                    return t === r.charCodeAt(i++) ? (e.consume(t), i === r.length ? p : f) : n(t);
                  }
                  function p(t) {
                    return null === t
                      ? n(t)
                      : 93 === t
                        ? (e.consume(t), m)
                        : eU(t)
                          ? ((o = p), j(t))
                          : (e.consume(t), p);
                  }
                  function m(t) {
                    return 93 === t ? (e.consume(t), g) : p(t);
                  }
                  function g(t) {
                    return 62 === t ? D(t) : 93 === t ? (e.consume(t), g) : p(t);
                  }
                  function y(t) {
                    return null === t || 62 === t
                      ? D(t)
                      : eU(t)
                        ? ((o = y), j(t))
                        : (e.consume(t), y);
                  }
                  function v(t) {
                    return null === t
                      ? n(t)
                      : 63 === t
                        ? (e.consume(t), x)
                        : eU(t)
                          ? ((o = v), j(t))
                          : (e.consume(t), v);
                  }
                  function x(e) {
                    return 62 === e ? D(e) : v(e);
                  }
                  function b(t) {
                    return eO(t) ? (e.consume(t), w) : n(t);
                  }
                  function w(t) {
                    return 45 === t || eF(t)
                      ? (e.consume(t), w)
                      : (function t(n) {
                          return eU(n) ? ((o = t), j(n)) : eW(n) ? (e.consume(n), t) : D(n);
                        })(t);
                  }
                  function k(t) {
                    return 45 === t || eF(t)
                      ? (e.consume(t), k)
                      : 47 === t || 62 === t || eH(t)
                        ? S(t)
                        : n(t);
                  }
                  function S(t) {
                    return 47 === t
                      ? (e.consume(t), D)
                      : 58 === t || 95 === t || eO(t)
                        ? (e.consume(t), E)
                        : eU(t)
                          ? ((o = S), j(t))
                          : eW(t)
                            ? (e.consume(t), S)
                            : D(t);
                  }
                  function E(t) {
                    return 45 === t || 46 === t || 58 === t || 95 === t || eF(t)
                      ? (e.consume(t), E)
                      : (function t(n) {
                          return 61 === n
                            ? (e.consume(n), C)
                            : eU(n)
                              ? ((o = t), j(n))
                              : eW(n)
                                ? (e.consume(n), t)
                                : S(n);
                        })(t);
                  }
                  function C(t) {
                    return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                      ? n(t)
                      : 34 === t || 39 === t
                        ? (e.consume(t), (r = t), T)
                        : eU(t)
                          ? ((o = C), j(t))
                          : eW(t)
                            ? (e.consume(t), C)
                            : (e.consume(t), A);
                  }
                  function T(t) {
                    return t === r
                      ? (e.consume(t), (r = void 0), P)
                      : null === t
                        ? n(t)
                        : eU(t)
                          ? ((o = T), j(t))
                          : (e.consume(t), T);
                  }
                  function A(t) {
                    return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 96 === t
                      ? n(t)
                      : 47 === t || 62 === t || eH(t)
                        ? S(t)
                        : (e.consume(t), A);
                  }
                  function P(e) {
                    return 47 === e || 62 === e || eH(e) ? S(e) : n(e);
                  }
                  function D(r) {
                    return 62 === r
                      ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t)
                      : n(r);
                  }
                  function j(t) {
                    return (
                      e.exit("htmlTextData"),
                      e.enter("lineEnding"),
                      e.consume(t),
                      e.exit("lineEnding"),
                      M
                    );
                  }
                  function M(t) {
                    return eW(t)
                      ? eK(
                          e,
                          R,
                          "linePrefix",
                          a.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                        )(t)
                      : R(t);
                  }
                  function R(t) {
                    return (e.enter("htmlTextData"), o(t));
                  }
                },
              },
            ],
            91: tL,
            92: [
              {
                name: "hardBreakEscape",
                tokenize: function (e, t, n) {
                  return function (t) {
                    return (e.enter("hardBreakEscape"), e.consume(t), r);
                  };
                  function r(r) {
                    return eU(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r);
                  }
                },
              },
              tS,
            ],
            93: tT,
            95: tR,
            96: {
              name: "codeText",
              previous: function (e) {
                return (
                  96 !== e || "characterEscape" === this.events[this.events.length - 1][1].type
                );
              },
              resolve: function (e) {
                let t,
                  n,
                  r = e.length - 4,
                  i = 3;
                if (
                  ("lineEnding" === e[3][1].type || "space" === e[i][1].type) &&
                  ("lineEnding" === e[r][1].type || "space" === e[r][1].type)
                ) {
                  for (t = i; ++t < r; )
                    if ("codeTextData" === e[t][1].type) {
                      ((e[i][1].type = "codeTextPadding"),
                        (e[r][1].type = "codeTextPadding"),
                        (i += 2),
                        (r -= 2));
                      break;
                    }
                }
                for (t = i - 1, r++; ++t <= r; )
                  void 0 === n
                    ? t !== r && "lineEnding" !== e[t][1].type && (n = t)
                    : (t === r || "lineEnding" === e[t][1].type) &&
                      ((e[n][1].type = "codeTextData"),
                      t !== n + 2 &&
                        ((e[n][1].end = e[t - 1][1].end),
                        e.splice(n + 2, t - n - 2),
                        (r -= t - n - 2),
                        (t = n + 2)),
                      (n = void 0));
                return e;
              },
              tokenize: function (e, t, n) {
                let r,
                  i,
                  o = 0;
                return function (t) {
                  return (
                    e.enter("codeText"),
                    e.enter("codeTextSequence"),
                    (function t(n) {
                      return 96 === n ? (e.consume(n), o++, t) : (e.exit("codeTextSequence"), a(n));
                    })(t)
                  );
                };
                function a(l) {
                  return null === l
                    ? n(l)
                    : 32 === l
                      ? (e.enter("space"), e.consume(l), e.exit("space"), a)
                      : 96 === l
                        ? ((i = e.enter("codeTextSequence")),
                          (r = 0),
                          (function n(a) {
                            return 96 === a
                              ? (e.consume(a), r++, n)
                              : r === o
                                ? (e.exit("codeTextSequence"), e.exit("codeText"), t(a))
                                : ((i.type = "codeTextData"), s(a));
                          })(l))
                        : eU(l)
                          ? (e.enter("lineEnding"), e.consume(l), e.exit("lineEnding"), a)
                          : (e.enter("codeTextData"), s(l));
                }
                function s(t) {
                  return null === t || 32 === t || 96 === t || eU(t)
                    ? (e.exit("codeTextData"), a(t))
                    : (e.consume(t), s);
                }
              },
            },
          },
          t_ = { null: [tR, e5] },
          tz = { null: [42, 95] },
          tU = { null: [] },
          tH = /[\0\t\n\r]/g;
        function tW(e, t) {
          let n = Number.parseInt(e, t);
          return n < 9 ||
            11 === n ||
            (n > 13 && n < 32) ||
            (n > 126 && n < 160) ||
            (n > 55295 && n < 57344) ||
            (n > 64975 && n < 65008) ||
            (65535 & n) == 65535 ||
            (65535 & n) == 65534 ||
            n > 1114111
            ? "�"
            : String.fromCodePoint(n);
        }
        let t$ = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
        function tZ(e, t, n) {
          if (t) return t;
          if (35 === n.charCodeAt(0)) {
            let e = n.charCodeAt(1),
              t = 120 === e || 88 === e;
            return tW(n.slice(t ? 2 : 1), t ? 16 : 10);
          }
          return tw(n) || e;
        }
        let tY = {}.hasOwnProperty;
        function tK(e) {
          return { line: e.line, column: e.column, offset: e.offset };
        }
        function tG(e, t) {
          if (e)
            throw Error(
              "Cannot close `" +
                e.type +
                "` (" +
                ea({ start: e.start, end: e.end }) +
                "): a different token (`" +
                t.type +
                "`, " +
                ea({ start: t.start, end: t.end }) +
                ") is open",
            );
          throw Error(
            "Cannot close document, a token (`" +
              t.type +
              "`, " +
              ea({ start: t.start, end: t.end }) +
              ") is still open",
          );
        }
        function tX(e) {
          let t = this;
          t.parser = function (n) {
            var r, i;
            let o, a, s, l;
            return (
              "object" ==
                typeof (r = {
                  ...t.data("settings"),
                  ...e,
                  extensions: t.data("micromarkExtensions") || [],
                  mdastExtensions: t.data("fromMarkdownExtensions") || [],
                }) && ((i = r), (r = void 0)),
              (function (e) {
                let t = {
                  transforms: [],
                  canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
                  enter: {
                    autolink: r(y),
                    autolinkProtocol: u,
                    autolinkEmail: u,
                    atxHeading: r(p),
                    blockQuote: r(function () {
                      return { type: "blockquote", children: [] };
                    }),
                    characterEscape: u,
                    characterReference: u,
                    codeFenced: r(f),
                    codeFencedFenceInfo: i,
                    codeFencedFenceMeta: i,
                    codeIndented: r(f, i),
                    codeText: r(function () {
                      return { type: "inlineCode", value: "" };
                    }, i),
                    codeTextData: u,
                    data: u,
                    codeFlowValue: u,
                    definition: r(function () {
                      return {
                        type: "definition",
                        identifier: "",
                        label: null,
                        title: null,
                        url: "",
                      };
                    }),
                    definitionDestinationString: i,
                    definitionLabelString: i,
                    definitionTitleString: i,
                    emphasis: r(function () {
                      return { type: "emphasis", children: [] };
                    }),
                    hardBreakEscape: r(m),
                    hardBreakTrailing: r(m),
                    htmlFlow: r(g, i),
                    htmlFlowData: u,
                    htmlText: r(g, i),
                    htmlTextData: u,
                    image: r(function () {
                      return { type: "image", title: null, url: "", alt: null };
                    }),
                    label: i,
                    link: r(y),
                    listItem: r(function (e) {
                      return { type: "listItem", spread: e._spread, checked: null, children: [] };
                    }),
                    listItemValue: function (e) {
                      this.data.expectingFirstListItemValue &&
                        ((this.stack[this.stack.length - 2].start = Number.parseInt(
                          this.sliceSerialize(e),
                          10,
                        )),
                        (this.data.expectingFirstListItemValue = void 0));
                    },
                    listOrdered: r(v, function () {
                      this.data.expectingFirstListItemValue = !0;
                    }),
                    listUnordered: r(v),
                    paragraph: r(function () {
                      return { type: "paragraph", children: [] };
                    }),
                    reference: function () {
                      this.data.referenceType = "collapsed";
                    },
                    referenceString: i,
                    resourceDestinationString: i,
                    resourceTitleString: i,
                    setextHeading: r(p),
                    strong: r(function () {
                      return { type: "strong", children: [] };
                    }),
                    thematicBreak: r(function () {
                      return { type: "thematicBreak" };
                    }),
                  },
                  exit: {
                    atxHeading: a(),
                    atxHeadingSequence: function (e) {
                      let t = this.stack[this.stack.length - 1];
                      if (!t.depth) {
                        let n = this.sliceSerialize(e).length;
                        t.depth = n;
                      }
                    },
                    autolink: a(),
                    autolinkEmail: function (e) {
                      (c.call(this, e),
                        (this.stack[this.stack.length - 1].url =
                          "mailto:" + this.sliceSerialize(e)));
                    },
                    autolinkProtocol: function (e) {
                      (c.call(this, e),
                        (this.stack[this.stack.length - 1].url = this.sliceSerialize(e)));
                    },
                    blockQuote: a(),
                    characterEscapeValue: c,
                    characterReferenceMarkerHexadecimal: h,
                    characterReferenceMarkerNumeric: h,
                    characterReferenceValue: function (e) {
                      let t;
                      let n = this.sliceSerialize(e),
                        r = this.data.characterReferenceType;
                      r
                        ? ((t = tW(n, "characterReferenceMarkerNumeric" === r ? 10 : 16)),
                          (this.data.characterReferenceType = void 0))
                        : (t = tw(n));
                      let i = this.stack[this.stack.length - 1];
                      i.value += t;
                    },
                    characterReference: function (e) {
                      this.stack.pop().position.end = tK(e.end);
                    },
                    codeFenced: a(function () {
                      let e = this.resume();
                      ((this.stack[this.stack.length - 1].value = e.replace(
                        /^(\r?\n|\r)|(\r?\n|\r)$/g,
                        "",
                      )),
                        (this.data.flowCodeInside = void 0));
                    }),
                    codeFencedFence: function () {
                      this.data.flowCodeInside || (this.buffer(), (this.data.flowCodeInside = !0));
                    },
                    codeFencedFenceInfo: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].lang = e;
                    },
                    codeFencedFenceMeta: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].meta = e;
                    },
                    codeFlowValue: c,
                    codeIndented: a(function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].value = e.replace(/(\r?\n|\r)$/g, "");
                    }),
                    codeText: a(function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].value = e;
                    }),
                    codeTextData: c,
                    data: c,
                    definition: a(),
                    definitionDestinationString: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].url = e;
                    },
                    definitionLabelString: function (e) {
                      let t = this.resume(),
                        n = this.stack[this.stack.length - 1];
                      ((n.label = t), (n.identifier = tl(this.sliceSerialize(e)).toLowerCase()));
                    },
                    definitionTitleString: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].title = e;
                    },
                    emphasis: a(),
                    hardBreakEscape: a(d),
                    hardBreakTrailing: a(d),
                    htmlFlow: a(function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].value = e;
                    }),
                    htmlFlowData: c,
                    htmlText: a(function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].value = e;
                    }),
                    htmlTextData: c,
                    image: a(function () {
                      let e = this.stack[this.stack.length - 1];
                      if (this.data.inReference) {
                        let t = this.data.referenceType || "shortcut";
                        ((e.type += "Reference"),
                          (e.referenceType = t),
                          delete e.url,
                          delete e.title);
                      } else (delete e.identifier, delete e.label);
                      this.data.referenceType = void 0;
                    }),
                    label: function () {
                      let e = this.stack[this.stack.length - 1],
                        t = this.resume(),
                        n = this.stack[this.stack.length - 1];
                      if (((this.data.inReference = !0), "link" === n.type)) {
                        let t = e.children;
                        n.children = t;
                      } else n.alt = t;
                    },
                    labelText: function (e) {
                      let t = this.sliceSerialize(e),
                        n = this.stack[this.stack.length - 2];
                      ((n.label = t.replace(t$, tZ)), (n.identifier = tl(t).toLowerCase()));
                    },
                    lineEnding: function (e) {
                      let n = this.stack[this.stack.length - 1];
                      if (this.data.atHardBreak) {
                        ((n.children[n.children.length - 1].position.end = tK(e.end)),
                          (this.data.atHardBreak = void 0));
                        return;
                      }
                      !this.data.setextHeadingSlurpLineEnding &&
                        t.canContainEols.includes(n.type) &&
                        (u.call(this, e), c.call(this, e));
                    },
                    link: a(function () {
                      let e = this.stack[this.stack.length - 1];
                      if (this.data.inReference) {
                        let t = this.data.referenceType || "shortcut";
                        ((e.type += "Reference"),
                          (e.referenceType = t),
                          delete e.url,
                          delete e.title);
                      } else (delete e.identifier, delete e.label);
                      this.data.referenceType = void 0;
                    }),
                    listItem: a(),
                    listOrdered: a(),
                    listUnordered: a(),
                    paragraph: a(),
                    referenceString: function (e) {
                      let t = this.resume(),
                        n = this.stack[this.stack.length - 1];
                      ((n.label = t),
                        (n.identifier = tl(this.sliceSerialize(e)).toLowerCase()),
                        (this.data.referenceType = "full"));
                    },
                    resourceDestinationString: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].url = e;
                    },
                    resourceTitleString: function () {
                      let e = this.resume();
                      this.stack[this.stack.length - 1].title = e;
                    },
                    resource: function () {
                      this.data.inReference = void 0;
                    },
                    setextHeading: a(function () {
                      this.data.setextHeadingSlurpLineEnding = void 0;
                    }),
                    setextHeadingLineSequence: function (e) {
                      this.stack[this.stack.length - 1].depth =
                        61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2;
                    },
                    setextHeadingText: function () {
                      this.data.setextHeadingSlurpLineEnding = !0;
                    },
                    strong: a(),
                    thematicBreak: a(),
                  },
                };
                (function e(t, n) {
                  let r = -1;
                  for (; ++r < n.length; ) {
                    let i = n[r];
                    Array.isArray(i)
                      ? e(t, i)
                      : (function (e, t) {
                          let n;
                          for (n in t)
                            if (tY.call(t, n))
                              switch (n) {
                                case "canContainEols": {
                                  let r = t[n];
                                  r && e[n].push(...r);
                                  break;
                                }
                                case "transforms": {
                                  let r = t[n];
                                  r && e[n].push(...r);
                                  break;
                                }
                                case "enter":
                                case "exit": {
                                  let r = t[n];
                                  r && Object.assign(e[n], r);
                                }
                              }
                        })(t, i);
                  }
                })(t, (e || {}).mdastExtensions || []);
                let n = {};
                return function (e) {
                  let r = { type: "root", children: [] },
                    a = {
                      stack: [r],
                      tokenStack: [],
                      config: t,
                      enter: o,
                      exit: s,
                      buffer: i,
                      resume: l,
                      data: n,
                    },
                    u = [],
                    c = -1;
                  for (; ++c < e.length; )
                    ("listOrdered" === e[c][1].type || "listUnordered" === e[c][1].type) &&
                      ("enter" === e[c][0]
                        ? u.push(c)
                        : (c = (function (e, t, n) {
                            let r,
                              i,
                              o,
                              a,
                              s = t - 1,
                              l = -1,
                              u = !1;
                            for (; ++s <= n; ) {
                              let t = e[s];
                              switch (t[1].type) {
                                case "listUnordered":
                                case "listOrdered":
                                case "blockQuote":
                                  ("enter" === t[0] ? l++ : l--, (a = void 0));
                                  break;
                                case "lineEndingBlank":
                                  "enter" === t[0] && (!r || a || l || o || (o = s), (a = void 0));
                                  break;
                                case "linePrefix":
                                case "listItemValue":
                                case "listItemMarker":
                                case "listItemPrefix":
                                case "listItemPrefixWhitespace":
                                  break;
                                default:
                                  a = void 0;
                              }
                              if (
                                (!l && "enter" === t[0] && "listItemPrefix" === t[1].type) ||
                                (-1 === l &&
                                  "exit" === t[0] &&
                                  ("listUnordered" === t[1].type || "listOrdered" === t[1].type))
                              ) {
                                if (r) {
                                  let a = s;
                                  for (i = void 0; a--; ) {
                                    let t = e[a];
                                    if (
                                      "lineEnding" === t[1].type ||
                                      "lineEndingBlank" === t[1].type
                                    ) {
                                      if ("exit" === t[0]) continue;
                                      (i && ((e[i][1].type = "lineEndingBlank"), (u = !0)),
                                        (t[1].type = "lineEnding"),
                                        (i = a));
                                    } else if (
                                      "linePrefix" === t[1].type ||
                                      "blockQuotePrefix" === t[1].type ||
                                      "blockQuotePrefixWhitespace" === t[1].type ||
                                      "blockQuoteMarker" === t[1].type ||
                                      "listItemIndent" === t[1].type
                                    );
                                    else break;
                                  }
                                  (o && (!i || o < i) && (r._spread = !0),
                                    (r.end = Object.assign({}, i ? e[i][1].start : t[1].end)),
                                    e.splice(i || s, 0, ["exit", r, t[2]]),
                                    s++,
                                    n++);
                                }
                                if ("listItemPrefix" === t[1].type) {
                                  let i = {
                                    type: "listItem",
                                    _spread: !1,
                                    start: Object.assign({}, t[1].start),
                                    end: void 0,
                                  };
                                  ((r = i),
                                    e.splice(s, 0, ["enter", i, t[2]]),
                                    s++,
                                    n++,
                                    (o = void 0),
                                    (a = !0));
                                }
                              }
                            }
                            return ((e[t][1]._spread = u), n);
                          })(e, u.pop(), c)));
                  for (c = -1; ++c < e.length; ) {
                    let n = t[e[c][0]];
                    tY.call(n, e[c][1].type) &&
                      n[e[c][1].type].call(
                        Object.assign({ sliceSerialize: e[c][2].sliceSerialize }, a),
                        e[c][1],
                      );
                  }
                  if (a.tokenStack.length > 0) {
                    let e = a.tokenStack[a.tokenStack.length - 1];
                    (e[1] || tG).call(a, void 0, e[0]);
                  }
                  for (
                    r.position = {
                      start: tK(e.length > 0 ? e[0][1].start : { line: 1, column: 1, offset: 0 }),
                      end: tK(
                        e.length > 0 ? e[e.length - 2][1].end : { line: 1, column: 1, offset: 0 },
                      ),
                    },
                      c = -1;
                    ++c < t.transforms.length;
                  )
                    r = t.transforms[c](r) || r;
                  return r;
                };
                function r(e, t) {
                  return function (n) {
                    (o.call(this, e(n), n), t && t.call(this, n));
                  };
                }
                function i() {
                  this.stack.push({ type: "fragment", children: [] });
                }
                function o(e, t, n) {
                  (this.stack[this.stack.length - 1].children.push(e),
                    this.stack.push(e),
                    this.tokenStack.push([t, n || void 0]),
                    (e.position = { start: tK(t.start), end: void 0 }));
                }
                function a(e) {
                  return function (t) {
                    (e && e.call(this, t), s.call(this, t));
                  };
                }
                function s(e, t) {
                  let n = this.stack.pop(),
                    r = this.tokenStack.pop();
                  if (r)
                    r[0].type !== e.type &&
                      (t ? t.call(this, e, r[0]) : (r[1] || tG).call(this, e, r[0]));
                  else
                    throw Error(
                      "Cannot close `" +
                        e.type +
                        "` (" +
                        ea({ start: e.start, end: e.end }) +
                        "): it’s not open",
                    );
                  n.position.end = tK(e.end);
                }
                function l() {
                  return eT(this.stack.pop());
                }
                function u(e) {
                  let t = this.stack[this.stack.length - 1].children,
                    n = t[t.length - 1];
                  ((n && "text" === n.type) ||
                    (((n = { type: "text", value: "" }).position = {
                      start: tK(e.start),
                      end: void 0,
                    }),
                    t.push(n)),
                    this.stack.push(n));
                }
                function c(e) {
                  let t = this.stack.pop();
                  ((t.value += this.sliceSerialize(e)), (t.position.end = tK(e.end)));
                }
                function d() {
                  this.data.atHardBreak = !0;
                }
                function h(e) {
                  this.data.characterReferenceType = e.type;
                }
                function f() {
                  return { type: "code", lang: null, meta: null, value: "" };
                }
                function p() {
                  return { type: "heading", depth: 0, children: [] };
                }
                function m() {
                  return { type: "break" };
                }
                function g() {
                  return { type: "html", value: "" };
                }
                function y() {
                  return { type: "link", title: null, url: "", children: [] };
                }
                function v(e) {
                  return {
                    type: "list",
                    ordered: "listOrdered" === e.type,
                    start: null,
                    spread: e._spread,
                    children: [],
                  };
                }
              })(i)(
                (function (e) {
                  for (; !eN(e); );
                  return e;
                })(
                  (function (e) {
                    let t = {
                      constructs: eI([f, ...((e || {}).extensions || [])]),
                      content: n(eG),
                      defined: [],
                      document: n(eX),
                      flow: n(e2),
                      lazy: {},
                      string: n(e4),
                      text: n(e3),
                    };
                    return t;
                    function n(e) {
                      return function (n) {
                        return (function (e, t, n) {
                          let r = {
                              _bufferIndex: -1,
                              _index: 0,
                              line: (n && n.line) || 1,
                              column: (n && n.column) || 1,
                              offset: (n && n.offset) || 0,
                            },
                            i = {},
                            o = [],
                            a = [],
                            s = [],
                            l = {
                              attempt: p(function (e, t) {
                                m(e, t.from);
                              }),
                              check: p(f),
                              consume: function (e) {
                                (eU(e)
                                  ? (r.line++, (r.column = 1), (r.offset += -3 === e ? 2 : 1), g())
                                  : -1 !== e && (r.column++, r.offset++),
                                  r._bufferIndex < 0
                                    ? r._index++
                                    : (r._bufferIndex++,
                                      r._bufferIndex === a[r._index].length &&
                                        ((r._bufferIndex = -1), r._index++)),
                                  (u.previous = e));
                              },
                              enter: function (e, t) {
                                let n = t || {};
                                return (
                                  (n.type = e),
                                  (n.start = h()),
                                  u.events.push(["enter", n, u]),
                                  s.push(n),
                                  n
                                );
                              },
                              exit: function (e) {
                                let t = s.pop();
                                return ((t.end = h()), u.events.push(["exit", t, u]), t);
                              },
                              interrupt: p(f, { interrupt: !0 }),
                            },
                            u = {
                              code: null,
                              containerState: {},
                              defineSkip: function (e) {
                                ((i[e.line] = e.column), g());
                              },
                              events: [],
                              now: h,
                              parser: e,
                              previous: null,
                              sliceSerialize: function (e, t) {
                                return (function (e, t) {
                                  let n,
                                    r = -1,
                                    i = [];
                                  for (; ++r < e.length; ) {
                                    let o;
                                    let a = e[r];
                                    if ("string" == typeof a) o = a;
                                    else
                                      switch (a) {
                                        case -5:
                                          o = "\r";
                                          break;
                                        case -4:
                                          o = "\n";
                                          break;
                                        case -3:
                                          o = "\r\n";
                                          break;
                                        case -2:
                                          o = t ? " " : "	";
                                          break;
                                        case -1:
                                          if (!t && n) continue;
                                          o = " ";
                                          break;
                                        default:
                                          o = String.fromCharCode(a);
                                      }
                                    ((n = -2 === a), i.push(o));
                                  }
                                  return i.join("");
                                })(d(e), t);
                              },
                              sliceStream: d,
                              write: function (e) {
                                return ((a = ej(a, e)),
                                (function () {
                                  let e;
                                  for (; r._index < a.length; ) {
                                    let n = a[r._index];
                                    if ("string" == typeof n)
                                      for (
                                        e = r._index, r._bufferIndex < 0 && (r._bufferIndex = 0);
                                        r._index === e && r._bufferIndex < n.length;
                                      ) {
                                        var t;
                                        ((t = n.charCodeAt(r._bufferIndex)), (c = c(t)));
                                      }
                                    else c = c(n);
                                  }
                                })(),
                                null !== a[a.length - 1])
                                  ? []
                                  : (m(t, 0), (u.events = tC(o, u.events, u)), u.events);
                              },
                            },
                            c = t.tokenize.call(u, l);
                          return (t.resolveAll && o.push(t), u);
                          function d(e) {
                            return (function (e, t) {
                              let n;
                              let r = t.start._index,
                                i = t.start._bufferIndex,
                                o = t.end._index,
                                a = t.end._bufferIndex;
                              if (r === o) n = [e[r].slice(i, a)];
                              else {
                                if (((n = e.slice(r, o)), i > -1)) {
                                  let e = n[0];
                                  "string" == typeof e ? (n[0] = e.slice(i)) : n.shift();
                                }
                                a > 0 && n.push(e[o].slice(0, a));
                              }
                              return n;
                            })(a, e);
                          }
                          function h() {
                            let { _bufferIndex: e, _index: t, line: n, column: i, offset: o } = r;
                            return { _bufferIndex: e, _index: t, line: n, column: i, offset: o };
                          }
                          function f(e, t) {
                            t.restore();
                          }
                          function p(e, t) {
                            return function (n, i, o) {
                              let a, c, d, f;
                              return Array.isArray(n)
                                ? p(n)
                                : "tokenize" in n
                                  ? p([n])
                                  : function (e) {
                                      let t = null !== e && n[e],
                                        r = null !== e && n.null;
                                      return p([
                                        ...(Array.isArray(t) ? t : t ? [t] : []),
                                        ...(Array.isArray(r) ? r : r ? [r] : []),
                                      ])(e);
                                    };
                              function p(e) {
                                return ((a = e), (c = 0), 0 === e.length) ? o : m(e[c]);
                              }
                              function m(e) {
                                return function (n) {
                                  return ((f = (function () {
                                    let e = h(),
                                      t = u.previous,
                                      n = u.currentConstruct,
                                      i = u.events.length,
                                      o = Array.from(s);
                                    return {
                                      from: i,
                                      restore: function () {
                                        ((r = e),
                                          (u.previous = t),
                                          (u.currentConstruct = n),
                                          (u.events.length = i),
                                          (s = o),
                                          g());
                                      },
                                    };
                                  })()),
                                  (d = e),
                                  e.partial || (u.currentConstruct = e),
                                  e.name && u.parser.constructs.disable.null.includes(e.name))
                                    ? v(n)
                                    : e.tokenize.call(
                                        t ? Object.assign(Object.create(u), t) : u,
                                        l,
                                        y,
                                        v,
                                      )(n);
                                };
                              }
                              function y(t) {
                                return (e(d, f), i);
                              }
                              function v(e) {
                                return (f.restore(), ++c < a.length) ? m(a[c]) : o;
                              }
                            };
                          }
                          function m(e, t) {
                            (e.resolveAll && !o.includes(e) && o.push(e),
                              e.resolve &&
                                eD(
                                  u.events,
                                  t,
                                  u.events.length - t,
                                  e.resolve(u.events.slice(t), u),
                                ),
                              e.resolveTo && (u.events = e.resolveTo(u.events, u)));
                          }
                          function g() {
                            r.line in i &&
                              r.column < 2 &&
                              ((r.column = i[r.line]), (r.offset += i[r.line] - 1));
                          }
                        })(t, e, n);
                      };
                    }
                  })(i)
                    .document()
                    .write(
                      ((a = 1),
                      (s = ""),
                      (l = !0),
                      function (e, t, n) {
                        let r, i, u, c, d;
                        let h = [];
                        for (
                          e =
                            s +
                            ("string" == typeof e
                              ? e.toString()
                              : new TextDecoder(t || void 0).decode(e)),
                            u = 0,
                            s = "",
                            l && (65279 === e.charCodeAt(0) && u++, (l = void 0));
                          u < e.length;
                        ) {
                          if (
                            ((tH.lastIndex = u),
                            (c = (r = tH.exec(e)) && void 0 !== r.index ? r.index : e.length),
                            (d = e.charCodeAt(c)),
                            !r)
                          ) {
                            s = e.slice(u);
                            break;
                          }
                          if (10 === d && u === c && o) (h.push(-3), (o = void 0));
                          else
                            switch (
                              (o && (h.push(-5), (o = void 0)),
                              u < c && (h.push(e.slice(u, c)), (a += c - u)),
                              d)
                            ) {
                              case 0:
                                (h.push(65533), a++);
                                break;
                              case 9:
                                for (i = 4 * Math.ceil(a / 4), h.push(-2); a++ < i; ) h.push(-1);
                                break;
                              case 10:
                                (h.push(-4), (a = 1));
                                break;
                              default:
                                ((o = !0), (a = 1));
                            }
                          u = c + 1;
                        }
                        return (n && (o && h.push(-5), s && h.push(s), h.push(null)), h);
                      })(n, r, !0),
                    ),
                ),
              )
            );
          };
        }
        let tJ = "object" == typeof self ? self : globalThis,
          tQ = (e, t) => {
            let n = (t, n) => (e.set(n, t), t),
              r = (i) => {
                if (e.has(i)) return e.get(i);
                let [o, a] = t[i];
                switch (o) {
                  case 0:
                  case -1:
                    return n(a, i);
                  case 1: {
                    let e = n([], i);
                    for (let t of a) e.push(r(t));
                    return e;
                  }
                  case 2: {
                    let e = n({}, i);
                    for (let [t, n] of a) e[r(t)] = r(n);
                    return e;
                  }
                  case 3:
                    return n(new Date(a), i);
                  case 4: {
                    let { source: e, flags: t } = a;
                    return n(new RegExp(e, t), i);
                  }
                  case 5: {
                    let e = n(new Map(), i);
                    for (let [t, n] of a) e.set(r(t), r(n));
                    return e;
                  }
                  case 6: {
                    let e = n(new Set(), i);
                    for (let t of a) e.add(r(t));
                    return e;
                  }
                  case 7: {
                    let { name: e, message: t } = a;
                    return n(new tJ[e](t), i);
                  }
                  case 8:
                    return n(BigInt(a), i);
                  case "BigInt":
                    return n(Object(BigInt(a)), i);
                  case "ArrayBuffer":
                    return n(new Uint8Array(a).buffer, a);
                  case "DataView": {
                    let { buffer: e } = new Uint8Array(a);
                    return n(new DataView(e), a);
                  }
                }
                return n(new tJ[o](a), i);
              };
            return r;
          },
          t0 = (e) => tQ(new Map(), e)(0),
          { toString: t1 } = {},
          { keys: t2 } = Object,
          t5 = (e) => {
            let t = typeof e;
            if ("object" !== t || !e) return [0, t];
            let n = t1.call(e).slice(8, -1);
            switch (n) {
              case "Array":
                return [1, ""];
              case "Object":
                return [2, ""];
              case "Date":
                return [3, ""];
              case "RegExp":
                return [4, ""];
              case "Map":
                return [5, ""];
              case "Set":
                return [6, ""];
              case "DataView":
                return [1, n];
            }
            return n.includes("Array") ? [1, n] : n.includes("Error") ? [7, n] : [2, n];
          },
          t4 = ([e, t]) => 0 === e && ("function" === t || "symbol" === t),
          t3 = (e, t, n, r) => {
            let i = (e, t) => {
                let i = r.push(e) - 1;
                return (n.set(t, i), i);
              },
              o = (r) => {
                if (n.has(r)) return n.get(r);
                let [a, s] = t5(r);
                switch (a) {
                  case 0: {
                    let t = r;
                    switch (s) {
                      case "bigint":
                        ((a = 8), (t = r.toString()));
                        break;
                      case "function":
                      case "symbol":
                        if (e) throw TypeError("unable to serialize " + s);
                        t = null;
                        break;
                      case "undefined":
                        return i([-1], r);
                    }
                    return i([a, t], r);
                  }
                  case 1: {
                    if (s) {
                      let e = r;
                      return (
                        "DataView" === s
                          ? (e = new Uint8Array(r.buffer))
                          : "ArrayBuffer" === s && (e = new Uint8Array(r)),
                        i([s, [...e]], r)
                      );
                    }
                    let e = [],
                      t = i([a, e], r);
                    for (let t of r) e.push(o(t));
                    return t;
                  }
                  case 2: {
                    if (s)
                      switch (s) {
                        case "BigInt":
                          return i([s, r.toString()], r);
                        case "Boolean":
                        case "Number":
                        case "String":
                          return i([s, r.valueOf()], r);
                      }
                    if (t && "toJSON" in r) return o(r.toJSON());
                    let n = [],
                      l = i([a, n], r);
                    for (let t of t2(r)) (e || !t4(t5(r[t]))) && n.push([o(t), o(r[t])]);
                    return l;
                  }
                  case 3:
                    return i([a, r.toISOString()], r);
                  case 4: {
                    let { source: e, flags: t } = r;
                    return i([a, { source: e, flags: t }], r);
                  }
                  case 5: {
                    let t = [],
                      n = i([a, t], r);
                    for (let [n, i] of r) (e || !(t4(t5(n)) || t4(t5(i)))) && t.push([o(n), o(i)]);
                    return n;
                  }
                  case 6: {
                    let t = [],
                      n = i([a, t], r);
                    for (let n of r) (e || !t4(t5(n))) && t.push(o(n));
                    return n;
                  }
                }
                let { message: l } = r;
                return i([a, { name: s, message: l }], r);
              };
            return o;
          },
          t9 = (e, { json: t, lossy: n } = {}) => {
            let r = [];
            return (t3(!(t || n), !!t, new Map(), r)(e), r);
          },
          t6 =
            "function" == typeof structuredClone
              ? (e, t) => (t && ("json" in t || "lossy" in t) ? t0(t9(e, t)) : structuredClone(e))
              : (e, t) => t0(t9(e, t));
        function t7(e) {
          let t = [],
            n = -1,
            r = 0,
            i = 0;
          for (; ++n < e.length; ) {
            let o = e.charCodeAt(n),
              a = "";
            if (37 === o && eF(e.charCodeAt(n + 1)) && eF(e.charCodeAt(n + 2))) i = 2;
            else if (o < 128)
              /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (a = String.fromCharCode(o));
            else if (o > 55295 && o < 57344) {
              let t = e.charCodeAt(n + 1);
              o < 56320 && t > 56319 && t < 57344
                ? ((a = String.fromCharCode(o, t)), (i = 1))
                : (a = "�");
            } else a = String.fromCharCode(o);
            (a && (t.push(e.slice(r, n), encodeURIComponent(a)), (r = n + i + 1), (a = "")),
              i && ((n += i), (i = 0)));
          }
          return t.join("") + e.slice(r);
        }
        function t8(e, t) {
          let n = [{ type: "text", value: "↩" }];
          return (
            t > 1 &&
              n.push({
                type: "element",
                tagName: "sup",
                properties: {},
                children: [{ type: "text", value: String(t) }],
              }),
            n
          );
        }
        function ne(e, t) {
          return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
        }
        let nt = function (e) {
          if (null == e) return nr;
          if ("function" == typeof e) return nn(e);
          if ("object" == typeof e)
            return Array.isArray(e)
              ? (function (e) {
                  let t = [],
                    n = -1;
                  for (; ++n < e.length; ) t[n] = nt(e[n]);
                  return nn(function (...e) {
                    let n = -1;
                    for (; ++n < t.length; ) if (t[n].apply(this, e)) return !0;
                    return !1;
                  });
                })(e)
              : nn(function (t) {
                  let n;
                  for (n in e) if (t[n] !== e[n]) return !1;
                  return !0;
                });
          if ("string" == typeof e)
            return nn(function (t) {
              return t && t.type === e;
            });
          throw Error("Expected function, string, or object as test");
        };
        function nn(e) {
          return function (t, n, r) {
            var i;
            return !!(
              null !== (i = t) &&
              "object" == typeof i &&
              "type" in i &&
              e.call(this, t, "number" == typeof n ? n : void 0, r || void 0)
            );
          };
        }
        function nr() {
          return !0;
        }
        let ni = [];
        function no(e, t, n, r) {
          let i;
          "function" == typeof t && "function" != typeof n ? ((r = n), (n = t)) : (i = t);
          let o = nt(i),
            a = r ? -1 : 1;
          (function e(i, s, l) {
            let u = i && "object" == typeof i ? i : {};
            if ("string" == typeof u.type) {
              let e =
                "string" == typeof u.tagName
                  ? u.tagName
                  : "string" == typeof u.name
                    ? u.name
                    : void 0;
              Object.defineProperty(c, "name", {
                value: "node (\x1b[33m" + i.type + (e ? "<" + e + ">" : "") + "\x1b[39m)",
              });
            }
            return c;
            function c() {
              var u;
              let c,
                d,
                h,
                f = ni;
              if (
                (!t || o(i, s, l[l.length - 1] || void 0)) &&
                !1 ===
                  (f = Array.isArray((u = n(i, l)))
                    ? u
                    : "number" == typeof u
                      ? [!0, u]
                      : null == u
                        ? ni
                        : [u])[0]
              )
                return f;
              if ("children" in i && i.children && i.children && "skip" !== f[0])
                for (
                  d = (r ? i.children.length : -1) + a, h = l.concat(i);
                  d > -1 && d < i.children.length;
                ) {
                  if (!1 === (c = e(i.children[d], d, h)())[0]) return c;
                  d = "number" == typeof c[1] ? c[1] : d + a;
                }
              return f;
            }
          })(e, void 0, [])();
        }
        function na(e, t, n, r) {
          let i, o, a;
          ("function" == typeof t && "function" != typeof n
            ? ((o = void 0), (a = t), (i = n))
            : ((o = t), (a = n), (i = r)),
            no(
              e,
              o,
              function (e, t) {
                let n = t[t.length - 1],
                  r = n ? n.children.indexOf(e) : void 0;
                return a(e, r, n);
              },
              i,
            ));
        }
        function ns(e, t) {
          let n = t.referenceType,
            r = "]";
          if (
            ("collapsed" === n
              ? (r += "[]")
              : "full" === n && (r += "[" + (t.label || t.identifier) + "]"),
            "imageReference" === t.type)
          )
            return [{ type: "text", value: "![" + t.alt + r }];
          let i = e.all(t),
            o = i[0];
          o && "text" === o.type
            ? (o.value = "[" + o.value)
            : i.unshift({ type: "text", value: "[" });
          let a = i[i.length - 1];
          return (a && "text" === a.type ? (a.value += r) : i.push({ type: "text", value: r }), i);
        }
        function nl(e) {
          let t = e.spread;
          return null == t ? e.children.length > 1 : t;
        }
        function nu(e, t, n) {
          let r = 0,
            i = e.length;
          if (t) {
            let t = e.codePointAt(r);
            for (; 9 === t || 32 === t; ) (r++, (t = e.codePointAt(r)));
          }
          if (n) {
            let t = e.codePointAt(i - 1);
            for (; 9 === t || 32 === t; ) (i--, (t = e.codePointAt(i - 1)));
          }
          return i > r ? e.slice(r, i) : "";
        }
        let nc = {
          blockquote: function (e, t) {
            let n = {
              type: "element",
              tagName: "blockquote",
              properties: {},
              children: e.wrap(e.all(t), !0),
            };
            return (e.patch(t, n), e.applyData(t, n));
          },
          break: function (e, t) {
            let n = { type: "element", tagName: "br", properties: {}, children: [] };
            return (e.patch(t, n), [e.applyData(t, n), { type: "text", value: "\n" }]);
          },
          code: function (e, t) {
            let n = t.value ? t.value + "\n" : "",
              r = {},
              i = t.lang ? t.lang.split(/\s+/) : [];
            i.length > 0 && (r.className = ["language-" + i[0]]);
            let o = {
              type: "element",
              tagName: "code",
              properties: r,
              children: [{ type: "text", value: n }],
            };
            return (
              t.meta && (o.data = { meta: t.meta }),
              e.patch(t, o),
              (o = {
                type: "element",
                tagName: "pre",
                properties: {},
                children: [(o = e.applyData(t, o))],
              }),
              e.patch(t, o),
              o
            );
          },
          delete: function (e, t) {
            let n = { type: "element", tagName: "del", properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          emphasis: function (e, t) {
            let n = { type: "element", tagName: "em", properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          footnoteReference: function (e, t) {
            let n;
            let r =
                "string" == typeof e.options.clobberPrefix
                  ? e.options.clobberPrefix
                  : "user-content-",
              i = String(t.identifier).toUpperCase(),
              o = t7(i.toLowerCase()),
              a = e.footnoteOrder.indexOf(i),
              s = e.footnoteCounts.get(i);
            (void 0 === s
              ? ((s = 0), e.footnoteOrder.push(i), (n = e.footnoteOrder.length))
              : (n = a + 1),
              (s += 1),
              e.footnoteCounts.set(i, s));
            let l = {
              type: "element",
              tagName: "a",
              properties: {
                href: "#" + r + "fn-" + o,
                id: r + "fnref-" + o + (s > 1 ? "-" + s : ""),
                dataFootnoteRef: !0,
                ariaDescribedBy: ["footnote-label"],
              },
              children: [{ type: "text", value: String(n) }],
            };
            e.patch(t, l);
            let u = { type: "element", tagName: "sup", properties: {}, children: [l] };
            return (e.patch(t, u), e.applyData(t, u));
          },
          heading: function (e, t) {
            let n = { type: "element", tagName: "h" + t.depth, properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          html: function (e, t) {
            if (e.options.allowDangerousHtml) {
              let n = { type: "raw", value: t.value };
              return (e.patch(t, n), e.applyData(t, n));
            }
          },
          imageReference: function (e, t) {
            let n = String(t.identifier).toUpperCase(),
              r = e.definitionById.get(n);
            if (!r) return ns(e, t);
            let i = { src: t7(r.url || ""), alt: t.alt };
            null !== r.title && void 0 !== r.title && (i.title = r.title);
            let o = { type: "element", tagName: "img", properties: i, children: [] };
            return (e.patch(t, o), e.applyData(t, o));
          },
          image: function (e, t) {
            let n = { src: t7(t.url) };
            (null !== t.alt && void 0 !== t.alt && (n.alt = t.alt),
              null !== t.title && void 0 !== t.title && (n.title = t.title));
            let r = { type: "element", tagName: "img", properties: n, children: [] };
            return (e.patch(t, r), e.applyData(t, r));
          },
          inlineCode: function (e, t) {
            let n = { type: "text", value: t.value.replace(/\r?\n|\r/g, " ") };
            e.patch(t, n);
            let r = { type: "element", tagName: "code", properties: {}, children: [n] };
            return (e.patch(t, r), e.applyData(t, r));
          },
          linkReference: function (e, t) {
            let n = String(t.identifier).toUpperCase(),
              r = e.definitionById.get(n);
            if (!r) return ns(e, t);
            let i = { href: t7(r.url || "") };
            null !== r.title && void 0 !== r.title && (i.title = r.title);
            let o = { type: "element", tagName: "a", properties: i, children: e.all(t) };
            return (e.patch(t, o), e.applyData(t, o));
          },
          link: function (e, t) {
            let n = { href: t7(t.url) };
            null !== t.title && void 0 !== t.title && (n.title = t.title);
            let r = { type: "element", tagName: "a", properties: n, children: e.all(t) };
            return (e.patch(t, r), e.applyData(t, r));
          },
          listItem: function (e, t, n) {
            let r = e.all(t),
              i = n
                ? (function (e) {
                    let t = !1;
                    if ("list" === e.type) {
                      t = e.spread || !1;
                      let n = e.children,
                        r = -1;
                      for (; !t && ++r < n.length; ) t = nl(n[r]);
                    }
                    return t;
                  })(n)
                : nl(t),
              o = {},
              a = [];
            if ("boolean" == typeof t.checked) {
              let e;
              let n = r[0];
              (n && "element" === n.type && "p" === n.tagName
                ? (e = n)
                : ((e = { type: "element", tagName: "p", properties: {}, children: [] }),
                  r.unshift(e)),
                e.children.length > 0 && e.children.unshift({ type: "text", value: " " }),
                e.children.unshift({
                  type: "element",
                  tagName: "input",
                  properties: { type: "checkbox", checked: t.checked, disabled: !0 },
                  children: [],
                }),
                (o.className = ["task-list-item"]));
            }
            let s = -1;
            for (; ++s < r.length; ) {
              let e = r[s];
              ((i || 0 !== s || "element" !== e.type || "p" !== e.tagName) &&
                a.push({ type: "text", value: "\n" }),
                "element" !== e.type || "p" !== e.tagName || i ? a.push(e) : a.push(...e.children));
            }
            let l = r[r.length - 1];
            l &&
              (i || "element" !== l.type || "p" !== l.tagName) &&
              a.push({ type: "text", value: "\n" });
            let u = { type: "element", tagName: "li", properties: o, children: a };
            return (e.patch(t, u), e.applyData(t, u));
          },
          list: function (e, t) {
            let n = {},
              r = e.all(t),
              i = -1;
            for (
              "number" == typeof t.start && 1 !== t.start && (n.start = t.start);
              ++i < r.length;
            ) {
              let e = r[i];
              if (
                "element" === e.type &&
                "li" === e.tagName &&
                e.properties &&
                Array.isArray(e.properties.className) &&
                e.properties.className.includes("task-list-item")
              ) {
                n.className = ["contains-task-list"];
                break;
              }
            }
            let o = {
              type: "element",
              tagName: t.ordered ? "ol" : "ul",
              properties: n,
              children: e.wrap(r, !0),
            };
            return (e.patch(t, o), e.applyData(t, o));
          },
          paragraph: function (e, t) {
            let n = { type: "element", tagName: "p", properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          root: function (e, t) {
            let n = { type: "root", children: e.wrap(e.all(t)) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          strong: function (e, t) {
            let n = { type: "element", tagName: "strong", properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          table: function (e, t) {
            let n = e.all(t),
              r = n.shift(),
              i = [];
            if (r) {
              let n = {
                type: "element",
                tagName: "thead",
                properties: {},
                children: e.wrap([r], !0),
              };
              (e.patch(t.children[0], n), i.push(n));
            }
            if (n.length > 0) {
              let r = {
                  type: "element",
                  tagName: "tbody",
                  properties: {},
                  children: e.wrap(n, !0),
                },
                o = ei(t.children[1]),
                a = er(t.children[t.children.length - 1]);
              (o && a && (r.position = { start: o, end: a }), i.push(r));
            }
            let o = { type: "element", tagName: "table", properties: {}, children: e.wrap(i, !0) };
            return (e.patch(t, o), e.applyData(t, o));
          },
          tableCell: function (e, t) {
            let n = { type: "element", tagName: "td", properties: {}, children: e.all(t) };
            return (e.patch(t, n), e.applyData(t, n));
          },
          tableRow: function (e, t, n) {
            let r = n ? n.children : void 0,
              i = 0 === (r ? r.indexOf(t) : 1) ? "th" : "td",
              o = n && "table" === n.type ? n.align : void 0,
              a = o ? o.length : t.children.length,
              s = -1,
              l = [];
            for (; ++s < a; ) {
              let n = t.children[s],
                r = {},
                a = o ? o[s] : void 0;
              a && (r.align = a);
              let u = { type: "element", tagName: i, properties: r, children: [] };
              (n && ((u.children = e.all(n)), e.patch(n, u), (u = e.applyData(n, u))), l.push(u));
            }
            let u = { type: "element", tagName: "tr", properties: {}, children: e.wrap(l, !0) };
            return (e.patch(t, u), e.applyData(t, u));
          },
          text: function (e, t) {
            let n = {
              type: "text",
              value: (function (e) {
                let t = String(e),
                  n = /\r?\n|\r/g,
                  r = n.exec(t),
                  i = 0,
                  o = [];
                for (; r; )
                  (o.push(nu(t.slice(i, r.index), i > 0, !0), r[0]),
                    (i = r.index + r[0].length),
                    (r = n.exec(t)));
                return (o.push(nu(t.slice(i), i > 0, !1)), o.join(""));
              })(String(t.value)),
            };
            return (e.patch(t, n), e.applyData(t, n));
          },
          thematicBreak: function (e, t) {
            let n = { type: "element", tagName: "hr", properties: {}, children: [] };
            return (e.patch(t, n), e.applyData(t, n));
          },
          toml: nd,
          yaml: nd,
          definition: nd,
          footnoteDefinition: nd,
        };
        function nd() {}
        let nh = {}.hasOwnProperty,
          nf = {};
        function np(e, t) {
          e.position &&
            (t.position = (function (e) {
              let t = ei(e),
                n = er(e);
              if (t && n) return { start: t, end: n };
            })(e));
        }
        function nm(e, t) {
          let n = t;
          if (e && e.data) {
            let t = e.data.hName,
              r = e.data.hChildren,
              i = e.data.hProperties;
            ("string" == typeof t &&
              ("element" === n.type
                ? (n.tagName = t)
                : (n = {
                    type: "element",
                    tagName: t,
                    properties: {},
                    children: "children" in n ? n.children : [n],
                  })),
              "element" === n.type && i && Object.assign(n.properties, t6(i)),
              "children" in n && n.children && null != r && (n.children = r));
          }
          return n;
        }
        function ng(e, t) {
          let n = [],
            r = -1;
          for (t && n.push({ type: "text", value: "\n" }); ++r < e.length; )
            (r && n.push({ type: "text", value: "\n" }), n.push(e[r]));
          return (t && e.length > 0 && n.push({ type: "text", value: "\n" }), n);
        }
        function ny(e) {
          let t = 0,
            n = e.charCodeAt(t);
          for (; 9 === n || 32 === n; ) (t++, (n = e.charCodeAt(t)));
          return e.slice(t);
        }
        function nv(e, t) {
          let n = (function (e, t) {
              let n = t || nf,
                r = new Map(),
                i = new Map(),
                o = {
                  all: function (e) {
                    let t = [];
                    if ("children" in e) {
                      let n = e.children,
                        r = -1;
                      for (; ++r < n.length; ) {
                        let i = o.one(n[r], e);
                        if (i) {
                          if (
                            r &&
                            "break" === n[r - 1].type &&
                            (Array.isArray(i) || "text" !== i.type || (i.value = ny(i.value)),
                            !Array.isArray(i) && "element" === i.type)
                          ) {
                            let e = i.children[0];
                            e && "text" === e.type && (e.value = ny(e.value));
                          }
                          Array.isArray(i) ? t.push(...i) : t.push(i);
                        }
                      }
                    }
                    return t;
                  },
                  applyData: nm,
                  definitionById: r,
                  footnoteById: i,
                  footnoteCounts: new Map(),
                  footnoteOrder: [],
                  handlers: { ...nc, ...n.handlers },
                  one: function (e, t) {
                    let n = e.type,
                      r = o.handlers[n];
                    if (nh.call(o.handlers, n) && r) return r(o, e, t);
                    if (o.options.passThrough && o.options.passThrough.includes(n)) {
                      if ("children" in e) {
                        let { children: t, ...n } = e,
                          r = t6(n);
                        return ((r.children = o.all(e)), r);
                      }
                      return t6(e);
                    }
                    return (
                      o.options.unknownHandler ||
                      function (e, t) {
                        let n = t.data || {},
                          r =
                            "value" in t && !(nh.call(n, "hProperties") || nh.call(n, "hChildren"))
                              ? { type: "text", value: t.value }
                              : {
                                  type: "element",
                                  tagName: "div",
                                  properties: {},
                                  children: e.all(t),
                                };
                        return (e.patch(t, r), e.applyData(t, r));
                      }
                    )(o, e, t);
                  },
                  options: n,
                  patch: np,
                  wrap: ng,
                };
              return (
                na(e, function (e) {
                  if ("definition" === e.type || "footnoteDefinition" === e.type) {
                    let t = "definition" === e.type ? r : i,
                      n = String(e.identifier).toUpperCase();
                    t.has(n) || t.set(n, e);
                  }
                }),
                o
              );
            })(e, t),
            r = n.one(e, void 0),
            i = (function (e) {
              let t =
                  "string" == typeof e.options.clobberPrefix
                    ? e.options.clobberPrefix
                    : "user-content-",
                n = e.options.footnoteBackContent || t8,
                r = e.options.footnoteBackLabel || ne,
                i = e.options.footnoteLabel || "Footnotes",
                o = e.options.footnoteLabelTagName || "h2",
                a = e.options.footnoteLabelProperties || { className: ["sr-only"] },
                s = [],
                l = -1;
              for (; ++l < e.footnoteOrder.length; ) {
                let i = e.footnoteById.get(e.footnoteOrder[l]);
                if (!i) continue;
                let o = e.all(i),
                  a = String(i.identifier).toUpperCase(),
                  u = t7(a.toLowerCase()),
                  c = 0,
                  d = [],
                  h = e.footnoteCounts.get(a);
                for (; void 0 !== h && ++c <= h; ) {
                  d.length > 0 && d.push({ type: "text", value: " " });
                  let e = "string" == typeof n ? n : n(l, c);
                  ("string" == typeof e && (e = { type: "text", value: e }),
                    d.push({
                      type: "element",
                      tagName: "a",
                      properties: {
                        href: "#" + t + "fnref-" + u + (c > 1 ? "-" + c : ""),
                        dataFootnoteBackref: "",
                        ariaLabel: "string" == typeof r ? r : r(l, c),
                        className: ["data-footnote-backref"],
                      },
                      children: Array.isArray(e) ? e : [e],
                    }));
                }
                let f = o[o.length - 1];
                if (f && "element" === f.type && "p" === f.tagName) {
                  let e = f.children[f.children.length - 1];
                  (e && "text" === e.type
                    ? (e.value += " ")
                    : f.children.push({ type: "text", value: " " }),
                    f.children.push(...d));
                } else o.push(...d);
                let p = {
                  type: "element",
                  tagName: "li",
                  properties: { id: t + "fn-" + u },
                  children: e.wrap(o, !0),
                };
                (e.patch(i, p), s.push(p));
              }
              if (0 !== s.length)
                return {
                  type: "element",
                  tagName: "section",
                  properties: { dataFootnotes: !0, className: ["footnotes"] },
                  children: [
                    {
                      type: "element",
                      tagName: o,
                      properties: { ...t6(a), id: "footnote-label" },
                      children: [{ type: "text", value: i }],
                    },
                    { type: "text", value: "\n" },
                    { type: "element", tagName: "ol", properties: {}, children: e.wrap(s, !0) },
                    { type: "text", value: "\n" },
                  ],
                };
            })(n),
            o = Array.isArray(r)
              ? { type: "root", children: r }
              : r || { type: "root", children: [] };
          return (i && o.children.push({ type: "text", value: "\n" }, i), o);
        }
        function nx(e, t) {
          return e && "run" in e
            ? async function (n, r) {
                let i = nv(n, { file: r, ...t });
                await e.run(i, r);
              }
            : function (n, r) {
                return nv(n, { file: r, ...(e || t) });
              };
        }
        function nb(e) {
          if (e) throw e;
        }
        var nw = n(1771);
        function nk(e) {
          if ("object" != typeof e || null === e) return !1;
          let t = Object.getPrototypeOf(e);
          return (
            (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) &&
            !(Symbol.toStringTag in e) &&
            !(Symbol.iterator in e)
          );
        }
        let nS = require("node:path"),
          nE = require("node:process");
        function nC(e) {
          return !!(
            null !== e &&
            "object" == typeof e &&
            "href" in e &&
            e.href &&
            "protocol" in e &&
            e.protocol &&
            void 0 === e.auth
          );
        }
        let nT = require("node:url"),
          nA = ["history", "path", "basename", "stem", "extname", "dirname"];
        class nP {
          constructor(e) {
            let t, n;
            ((t = e
              ? nC(e)
                ? { path: e }
                : "string" == typeof e ||
                    (function (e) {
                      return !!(
                        e &&
                        "object" == typeof e &&
                        "byteLength" in e &&
                        "byteOffset" in e
                      );
                    })(e)
                  ? { value: e }
                  : e
              : {}),
              (this.cwd = "cwd" in t ? "" : nE.cwd()),
              (this.data = {}),
              (this.history = []),
              (this.messages = []),
              this.value,
              this.map,
              this.result,
              this.stored);
            let r = -1;
            for (; ++r < nA.length; ) {
              let e = nA[r];
              e in t &&
                void 0 !== t[e] &&
                null !== t[e] &&
                (this[e] = "history" === e ? [...t[e]] : t[e]);
            }
            for (n in t) nA.includes(n) || (this[n] = t[n]);
          }
          get basename() {
            return "string" == typeof this.path ? nS.basename(this.path) : void 0;
          }
          set basename(e) {
            (nj(e, "basename"), nD(e, "basename"), (this.path = nS.join(this.dirname || "", e)));
          }
          get dirname() {
            return "string" == typeof this.path ? nS.dirname(this.path) : void 0;
          }
          set dirname(e) {
            (nM(this.basename, "dirname"), (this.path = nS.join(e || "", this.basename)));
          }
          get extname() {
            return "string" == typeof this.path ? nS.extname(this.path) : void 0;
          }
          set extname(e) {
            if ((nD(e, "extname"), nM(this.dirname, "extname"), e)) {
              if (46 !== e.codePointAt(0)) throw Error("`extname` must start with `.`");
              if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots");
            }
            this.path = nS.join(this.dirname, this.stem + (e || ""));
          }
          get path() {
            return this.history[this.history.length - 1];
          }
          set path(e) {
            (nC(e) && (e = (0, nT.fileURLToPath)(e)),
              nj(e, "path"),
              this.path !== e && this.history.push(e));
          }
          get stem() {
            return "string" == typeof this.path ? nS.basename(this.path, this.extname) : void 0;
          }
          set stem(e) {
            (nj(e, "stem"),
              nD(e, "stem"),
              (this.path = nS.join(this.dirname || "", e + (this.extname || ""))));
          }
          fail(e, t, n) {
            let r = this.message(e, t, n);
            throw ((r.fatal = !0), r);
          }
          info(e, t, n) {
            let r = this.message(e, t, n);
            return ((r.fatal = void 0), r);
          }
          message(e, t, n) {
            let r = new ec(e, t, n);
            return (
              this.path && ((r.name = this.path + ":" + r.name), (r.file = this.path)),
              (r.fatal = !1),
              this.messages.push(r),
              r
            );
          }
          toString(e) {
            return void 0 === this.value
              ? ""
              : "string" == typeof this.value
                ? this.value
                : new TextDecoder(e || void 0).decode(this.value);
          }
        }
        function nD(e, t) {
          if (e && e.includes(nS.sep))
            throw Error("`" + t + "` cannot be a path: did not expect `" + nS.sep + "`");
        }
        function nj(e, t) {
          if (!e) throw Error("`" + t + "` cannot be empty");
        }
        function nM(e, t) {
          if (!e) throw Error("Setting `" + t + "` requires `path` to be set too");
        }
        let nR = function (e) {
            let t = this.constructor.prototype,
              n = t[e],
              r = function () {
                return n.apply(r, arguments);
              };
            return (Object.setPrototypeOf(r, t), r);
          },
          nN = {}.hasOwnProperty;
        class nL extends nR {
          constructor() {
            (super("copy"),
              (this.Compiler = void 0),
              (this.Parser = void 0),
              (this.attachers = []),
              (this.compiler = void 0),
              (this.freezeIndex = -1),
              (this.frozen = void 0),
              (this.namespace = {}),
              (this.parser = void 0),
              (this.transformers = (function () {
                let e = [],
                  t = {
                    run: function (...t) {
                      let n = -1,
                        r = t.pop();
                      if ("function" != typeof r)
                        throw TypeError("Expected function as last argument, not " + r);
                      (function i(o, ...a) {
                        let s = e[++n],
                          l = -1;
                        if (o) {
                          r(o);
                          return;
                        }
                        for (; ++l < t.length; )
                          (null === a[l] || void 0 === a[l]) && (a[l] = t[l]);
                        ((t = a),
                          s
                            ? (function (e, t) {
                                let n;
                                return function (...t) {
                                  let o;
                                  let a = e.length > t.length;
                                  a && t.push(r);
                                  try {
                                    o = e.apply(this, t);
                                  } catch (e) {
                                    if (a && n) throw e;
                                    return r(e);
                                  }
                                  a ||
                                    (o && o.then && "function" == typeof o.then
                                      ? o.then(i, r)
                                      : o instanceof Error
                                        ? r(o)
                                        : i(o));
                                };
                                function r(e, ...i) {
                                  n || ((n = !0), t(e, ...i));
                                }
                                function i(e) {
                                  r(null, e);
                                }
                              })(
                                s,
                                i,
                              )(...a)
                            : r(null, ...a));
                      })(null, ...t);
                    },
                    use: function (n) {
                      if ("function" != typeof n)
                        throw TypeError("Expected `middelware` to be a function, not " + n);
                      return (e.push(n), t);
                    },
                  };
                return t;
              })()));
          }
          copy() {
            let e = new nL(),
              t = -1;
            for (; ++t < this.attachers.length; ) {
              let n = this.attachers[t];
              e.use(...n);
            }
            return (e.data(nw(!0, {}, this.namespace)), e);
          }
          data(e, t) {
            return "string" == typeof e
              ? 2 == arguments.length
                ? (nV("data", this.frozen), (this.namespace[e] = t), this)
                : (nN.call(this.namespace, e) && this.namespace[e]) || void 0
              : e
                ? (nV("data", this.frozen), (this.namespace = e), this)
                : this.namespace;
          }
          freeze() {
            if (this.frozen) return this;
            for (; ++this.freezeIndex < this.attachers.length; ) {
              let [e, ...t] = this.attachers[this.freezeIndex];
              if (!1 === t[0]) continue;
              !0 === t[0] && (t[0] = void 0);
              let n = e.call(this, ...t);
              "function" == typeof n && this.transformers.use(n);
            }
            return ((this.frozen = !0), (this.freezeIndex = Number.POSITIVE_INFINITY), this);
          }
          parse(e) {
            this.freeze();
            let t = n_(e),
              n = this.parser || this.Parser;
            return (nO("parse", n), n(String(t), t));
          }
          process(e, t) {
            let n = this;
            return (
              this.freeze(),
              nO("process", this.parser || this.Parser),
              nF("process", this.compiler || this.Compiler),
              t ? r(void 0, t) : new Promise(r)
            );
            function r(r, i) {
              let o = n_(e),
                a = n.parse(o);
              function s(e, n) {
                e || !n ? i(e) : r ? r(n) : t(void 0, n);
              }
              n.run(a, o, function (e, t, r) {
                if (e || !t || !r) return s(e);
                let i = n.stringify(t, r);
                ("string" == typeof i ||
                (i && "object" == typeof i && "byteLength" in i && "byteOffset" in i)
                  ? (r.value = i)
                  : (r.result = i),
                  s(e, r));
              });
            }
          }
          processSync(e) {
            let t,
              n = !1;
            return (
              this.freeze(),
              nO("processSync", this.parser || this.Parser),
              nF("processSync", this.compiler || this.Compiler),
              this.process(e, function (e, r) {
                ((n = !0), nb(e), (t = r));
              }),
              nB("processSync", "process", n),
              t
            );
          }
          run(e, t, n) {
            (nq(e), this.freeze());
            let r = this.transformers;
            return (
              n || "function" != typeof t || ((n = t), (t = void 0)),
              n ? i(void 0, n) : new Promise(i)
            );
            function i(i, o) {
              let a = n_(t);
              r.run(e, a, function (t, r, a) {
                let s = r || e;
                t ? o(t) : i ? i(s) : n(void 0, s, a);
              });
            }
          }
          runSync(e, t) {
            let n,
              r = !1;
            return (
              this.run(e, t, function (e, t) {
                (nb(e), (n = t), (r = !0));
              }),
              nB("runSync", "run", r),
              n
            );
          }
          stringify(e, t) {
            this.freeze();
            let n = n_(t),
              r = this.compiler || this.Compiler;
            return (nF("stringify", r), nq(e), r(e, n));
          }
          use(e, ...t) {
            let n = this.attachers,
              r = this.namespace;
            if ((nV("use", this.frozen), null == e));
            else if ("function" == typeof e) a(e, t);
            else if ("object" == typeof e) Array.isArray(e) ? o(e) : i(e);
            else throw TypeError("Expected usable value, not `" + e + "`");
            return this;
            function i(e) {
              if (!("plugins" in e) && !("settings" in e))
                throw Error(
                  "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither",
                );
              (o(e.plugins), e.settings && (r.settings = nw(!0, r.settings, e.settings)));
            }
            function o(e) {
              let t = -1;
              if (null == e);
              else if (Array.isArray(e))
                for (; ++t < e.length; )
                  !(function (e) {
                    if ("function" == typeof e) a(e, []);
                    else if ("object" == typeof e) {
                      if (Array.isArray(e)) {
                        let [t, ...n] = e;
                        a(t, n);
                      } else i(e);
                    } else throw TypeError("Expected usable value, not `" + e + "`");
                  })(e[t]);
              else throw TypeError("Expected a list of plugins, not `" + e + "`");
            }
            function a(e, t) {
              let r = -1,
                i = -1;
              for (; ++r < n.length; )
                if (n[r][0] === e) {
                  i = r;
                  break;
                }
              if (-1 === i) n.push([e, ...t]);
              else if (t.length > 0) {
                let [r, ...o] = t,
                  a = n[i][1];
                (nk(a) && nk(r) && (r = nw(!0, a, r)), (n[i] = [e, r, ...o]));
              }
            }
          }
        }
        let nI = new nL().freeze();
        function nO(e, t) {
          if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `parser`");
        }
        function nF(e, t) {
          if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `compiler`");
        }
        function nV(e, t) {
          if (t)
            throw Error(
              "Cannot call `" +
                e +
                "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.",
            );
        }
        function nq(e) {
          if (!nk(e) || "string" != typeof e.type)
            throw TypeError("Expected node, got `" + e + "`");
        }
        function nB(e, t, n) {
          if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead");
        }
        function n_(e) {
          return e && "object" == typeof e && "message" in e && "messages" in e ? e : new nP(e);
        }
        let nz = [],
          nU = { allowDangerousHtml: !0 },
          nH = /^(https?|ircs?|mailto|xmpp)$/i,
          nW = [
            { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
            { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
            {
              from: "allowNode",
              id: "replace-allownode-allowedtypes-and-disallowedtypes",
              to: "allowElement",
            },
            {
              from: "allowedTypes",
              id: "replace-allownode-allowedtypes-and-disallowedtypes",
              to: "allowedElements",
            },
            {
              from: "disallowedTypes",
              id: "replace-allownode-allowedtypes-and-disallowedtypes",
              to: "disallowedElements",
            },
            { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
            { from: "includeElementIndex", id: "#remove-includeelementindex" },
            { from: "includeNodeIndex", id: "change-includenodeindex-to-includeelementindex" },
            { from: "linkTarget", id: "remove-linktarget" },
            { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
            { from: "rawSourcePos", id: "#remove-rawsourcepos" },
            { from: "renderers", id: "change-renderers-to-components", to: "components" },
            { from: "source", id: "change-source-to-children", to: "children" },
            { from: "sourcePos", id: "#remove-sourcepos" },
            { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
            { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" },
          ];
        function n$(e) {
          let t = (function (e) {
              let t = e.rehypePlugins || nz,
                n = e.remarkPlugins || nz,
                r = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...nU } : nU;
              return nI().use(tX).use(n).use(nx, r).use(t);
            })(e),
            n = (function (e) {
              let t = e.children || "",
                n = new nP();
              return ("string" == typeof t && (n.value = t), n);
            })(e);
          return (function (e, t) {
            let n = t.allowedElements,
              r = t.allowElement,
              i = t.components,
              o = t.disallowedElements,
              a = t.skipHtml,
              s = t.unwrapDisallowed,
              l = t.urlTransform || nZ;
            for (let e of nW) Object.hasOwn(t, e.from) && (e.from, e.to && e.to, e.id);
            return (
              t.className &&
                (e = {
                  type: "element",
                  tagName: "div",
                  properties: { className: t.className },
                  children: "root" === e.type ? e.children : [e],
                }),
              na(e, function (e, t, i) {
                if ("raw" === e.type && i && "number" == typeof t)
                  return (
                    a
                      ? i.children.splice(t, 1)
                      : (i.children[t] = { type: "text", value: e.value }),
                    t
                  );
                if ("element" === e.type) {
                  let t;
                  for (t in eE)
                    if (Object.hasOwn(eE, t) && Object.hasOwn(e.properties, t)) {
                      let n = e.properties[t],
                        r = eE[t];
                      (null === r || r.includes(e.tagName)) &&
                        (e.properties[t] = l(String(n || ""), t, e));
                    }
                }
                if ("element" === e.type) {
                  let a = n ? !n.includes(e.tagName) : !!o && o.includes(e.tagName);
                  if (
                    (!a && r && "number" == typeof t && (a = !r(e, t, i)),
                    a && i && "number" == typeof t)
                  )
                    return (
                      s && e.children
                        ? i.children.splice(t, 1, ...e.children)
                        : i.children.splice(t, 1),
                      t
                    );
                }
              }),
              (function (e, t) {
                var n, r, i;
                let o;
                if (!t || void 0 === t.Fragment) throw TypeError("Expected `Fragment` in options");
                let a = t.filePath || void 0;
                if (t.development) {
                  if ("function" != typeof t.jsxDEV)
                    throw TypeError("Expected `jsxDEV` in options when `development: true`");
                  ((n = t.jsxDEV),
                    (o = function (e, t, r, i) {
                      let o = Array.isArray(r.children),
                        s = ei(e);
                      return n(
                        t,
                        r,
                        i,
                        o,
                        {
                          columnNumber: s ? s.column - 1 : void 0,
                          fileName: a,
                          lineNumber: s ? s.line : void 0,
                        },
                        void 0,
                      );
                    }));
                } else {
                  if ("function" != typeof t.jsx)
                    throw TypeError("Expected `jsx` in production options");
                  if ("function" != typeof t.jsxs)
                    throw TypeError("Expected `jsxs` in production options");
                  ((r = t.jsx),
                    (i = t.jsxs),
                    (o = function (e, t, n, o) {
                      let a = Array.isArray(n.children) ? i : r;
                      return o ? a(t, n, o) : a(t, n);
                    }));
                }
                let s = {
                    Fragment: t.Fragment,
                    ancestors: [],
                    components: t.components || {},
                    create: o,
                    elementAttributeNameCase: t.elementAttributeNameCase || "react",
                    evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
                    filePath: a,
                    ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
                    passKeys: !1 !== t.passKeys,
                    passNode: t.passNode || !1,
                    schema: "svg" === t.space ? K : Y,
                    stylePropertyNameCase: t.stylePropertyNameCase || "dom",
                    tableCellAlignToStyle: !1 !== t.tableCellAlignToStyle,
                  },
                  l = ey(s, e, void 0);
                return l && "string" != typeof l
                  ? l
                  : s.create(e, s.Fragment, { children: l || void 0 }, void 0);
              })(e, {
                Fragment: p.Fragment,
                components: i,
                ignoreInvalidStyle: !0,
                jsx: p.jsx,
                jsxs: p.jsxs,
                passKeys: !0,
                passNode: !0,
              })
            );
          })(t.runSync(t.parse(n), n), e);
        }
        function nZ(e) {
          let t = e.indexOf(":"),
            n = e.indexOf("?"),
            r = e.indexOf("#"),
            i = e.indexOf("/");
          return -1 === t ||
            (-1 !== i && t > i) ||
            (-1 !== n && t > n) ||
            (-1 !== r && t > r) ||
            nH.test(e.slice(0, t))
            ? e
            : "";
        }
        function nY(e, t) {
          let n = String(e);
          if ("string" != typeof t) throw TypeError("Expected character");
          let r = 0,
            i = n.indexOf(t);
          for (; -1 !== i; ) (r++, (i = n.indexOf(t, i + t.length)));
          return r;
        }
        let nK = "phrasing",
          nG = ["autolink", "link", "image", "label"];
        function nX(e) {
          this.enter({ type: "link", title: null, url: "", children: [] }, e);
        }
        function nJ(e) {
          this.config.enter.autolinkProtocol.call(this, e);
        }
        function nQ(e) {
          this.config.exit.autolinkProtocol.call(this, e);
        }
        function n0(e) {
          this.config.exit.data.call(this, e);
          let t = this.stack[this.stack.length - 1];
          (t.type, (t.url = "http://" + this.sliceSerialize(e)));
        }
        function n1(e) {
          this.config.exit.autolinkEmail.call(this, e);
        }
        function n2(e) {
          this.exit(e);
        }
        function n5(e) {
          !(function (e, t, n) {
            let r = nt((n || {}).ignore || []),
              i = (function (e) {
                let t = [];
                if (!Array.isArray(e))
                  throw TypeError("Expected find and replace tuple or list of tuples");
                let n = !e[0] || Array.isArray(e[0]) ? e : [e],
                  r = -1;
                for (; ++r < n.length; ) {
                  var i;
                  let e = n[r];
                  t.push([
                    "string" == typeof (i = e[0])
                      ? RegExp(
                          (function (e) {
                            if ("string" != typeof e) throw TypeError("Expected a string");
                            return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
                          })(i),
                          "g",
                        )
                      : i,
                    (function (e) {
                      return "function" == typeof e
                        ? e
                        : function () {
                            return e;
                          };
                    })(e[1]),
                  ]);
                }
                return t;
              })(t),
              o = -1;
            for (; ++o < i.length; ) no(e, "text", a);
            function a(e, t) {
              let n,
                a = -1;
              for (; ++a < t.length; ) {
                let e = t[a],
                  i = n ? n.children : void 0;
                if (r(e, i ? i.indexOf(e) : void 0, n)) return;
                n = e;
              }
              if (n)
                return (function (e, t) {
                  let n = t[t.length - 1],
                    r = i[o][0],
                    a = i[o][1],
                    s = 0,
                    l = n.children.indexOf(e),
                    u = !1,
                    c = [];
                  r.lastIndex = 0;
                  let d = r.exec(e.value);
                  for (; d; ) {
                    let n = d.index,
                      i = { index: d.index, input: d.input, stack: [...t, e] },
                      o = a(...d, i);
                    if (
                      ("string" == typeof o &&
                        (o = o.length > 0 ? { type: "text", value: o } : void 0),
                      !1 === o
                        ? (r.lastIndex = n + 1)
                        : (s !== n && c.push({ type: "text", value: e.value.slice(s, n) }),
                          Array.isArray(o) ? c.push(...o) : o && c.push(o),
                          (s = n + d[0].length),
                          (u = !0)),
                      !r.global)
                    )
                      break;
                    d = r.exec(e.value);
                  }
                  return (
                    u
                      ? (s < e.value.length && c.push({ type: "text", value: e.value.slice(s) }),
                        n.children.splice(l, 1, ...c))
                      : (c = [e]),
                    l + c.length
                  );
                })(e, t);
            }
          })(
            e,
            [
              [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, n4],
              [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, n3],
            ],
            { ignore: ["link", "linkReference"] },
          );
        }
        function n4(e, t, n, r, i) {
          let o = "";
          if (
            !n9(i) ||
            (/^w/i.test(t) && ((n = t + n), (t = ""), (o = "http://")),
            !(function (e) {
              let t = e.split(".");
              return !(
                t.length < 2 ||
                (t[t.length - 1] &&
                  (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1]))) ||
                (t[t.length - 2] &&
                  (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])))
              );
            })(n))
          )
            return !1;
          let a = (function (e) {
            let t = /[!"&'),.:;<>?\]}]+$/.exec(e);
            if (!t) return [e, void 0];
            e = e.slice(0, t.index);
            let n = t[0],
              r = n.indexOf(")"),
              i = nY(e, "("),
              o = nY(e, ")");
            for (; -1 !== r && i > o; )
              ((e += n.slice(0, r + 1)), (r = (n = n.slice(r + 1)).indexOf(")")), o++);
            return [e, n];
          })(n + r);
          if (!a[0]) return !1;
          let s = {
            type: "link",
            title: null,
            url: o + t + a[0],
            children: [{ type: "text", value: t + a[0] }],
          };
          return a[1] ? [s, { type: "text", value: a[1] }] : s;
        }
        function n3(e, t, n, r) {
          return (
            !(!n9(r, !0) || /[-\d_]$/.test(n)) && {
              type: "link",
              title: null,
              url: "mailto:" + t + "@" + n,
              children: [{ type: "text", value: t + "@" + n }],
            }
          );
        }
        function n9(e, t) {
          let n = e.input.charCodeAt(e.index - 1);
          return (0 === e.index || eZ(n) || e$(n)) && (!t || 47 !== n);
        }
        function n6() {
          this.buffer();
        }
        function n7(e) {
          this.enter({ type: "footnoteReference", identifier: "", label: "" }, e);
        }
        function n8() {
          this.buffer();
        }
        function re(e) {
          this.enter({ type: "footnoteDefinition", identifier: "", label: "", children: [] }, e);
        }
        function rt(e) {
          let t = this.resume(),
            n = this.stack[this.stack.length - 1];
          (n.type, (n.identifier = tl(this.sliceSerialize(e)).toLowerCase()), (n.label = t));
        }
        function rn(e) {
          this.exit(e);
        }
        function rr(e) {
          let t = this.resume(),
            n = this.stack[this.stack.length - 1];
          (n.type, (n.identifier = tl(this.sliceSerialize(e)).toLowerCase()), (n.label = t));
        }
        function ri(e) {
          this.exit(e);
        }
        function ro(e, t, n, r) {
          let i = n.createTracker(r),
            o = i.move("[^"),
            a = n.enter("footnoteReference"),
            s = n.enter("reference");
          return (
            (o += i.move(n.safe(n.associationId(e), { after: "]", before: o }))),
            s(),
            a(),
            (o += i.move("]"))
          );
        }
        function ra(e, t, n) {
          return 0 === t ? e : rs(e, t, n);
        }
        function rs(e, t, n) {
          return (n ? "" : "    ") + e;
        }
        ro.peek = function () {
          return "[";
        };
        let rl = [
          "autolink",
          "destinationLiteral",
          "destinationRaw",
          "reference",
          "titleQuote",
          "titleApostrophe",
        ];
        function ru(e) {
          this.enter({ type: "delete", children: [] }, e);
        }
        function rc(e) {
          this.exit(e);
        }
        function rd(e, t, n, r) {
          let i = n.createTracker(r),
            o = n.enter("strikethrough"),
            a = i.move("~~");
          return (
            (a += n.containerPhrasing(e, { ...i.current(), before: a, after: "~" }) + i.move("~~")),
            o(),
            a
          );
        }
        function rh(e) {
          return e.length;
        }
        function rf(e) {
          let t = "string" == typeof e ? e.codePointAt(0) : 0;
          return 67 === t || 99 === t
            ? 99
            : 76 === t || 108 === t
              ? 108
              : 82 === t || 114 === t
                ? 114
                : 0;
        }
        rd.peek = function () {
          return "~";
        };
        function rp(e, t, n) {
          let r = e.value || "",
            i = "`",
            o = -1;
          for (; RegExp("(^|[^`])" + i + "([^`]|$)").test(r); ) i += "`";
          for (
            /[^ \r\n]/.test(r) &&
            ((/^[ \r\n]/.test(r) && /[ \r\n]$/.test(r)) || /^`|`$/.test(r)) &&
            (r = " " + r + " ");
            ++o < n.unsafe.length;
          ) {
            let e;
            let t = n.unsafe[o],
              i = n.compilePattern(t);
            if (t.atBreak)
              for (; (e = i.exec(r)); ) {
                let t = e.index;
                (10 === r.charCodeAt(t) && 13 === r.charCodeAt(t - 1) && t--,
                  (r = r.slice(0, t) + " " + r.slice(e.index + 1)));
              }
          }
          return i + r + i;
        }
        ((rp.peek = function () {
          return "`";
        }),
          nt([
            "break",
            "delete",
            "emphasis",
            "footnote",
            "footnoteReference",
            "image",
            "imageReference",
            "inlineCode",
            "inlineMath",
            "link",
            "linkReference",
            "mdxJsxTextElement",
            "mdxTextExpression",
            "strong",
            "text",
            "textDirective",
          ]));
        let rm = {
          inlineCode: rp,
          listItem: function (e, t, n, r) {
            let i = (function (e) {
                let t = e.options.listItemIndent || "one";
                if ("tab" !== t && "one" !== t && "mixed" !== t)
                  throw Error(
                    "Cannot serialize items with `" +
                      t +
                      "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`",
                  );
                return t;
              })(n),
              o =
                n.bulletCurrent ||
                (function (e) {
                  let t = e.options.bullet || "*";
                  if ("*" !== t && "+" !== t && "-" !== t)
                    throw Error(
                      "Cannot serialize items with `" +
                        t +
                        "` for `options.bullet`, expected `*`, `+`, or `-`",
                    );
                  return t;
                })(n);
            t &&
              "list" === t.type &&
              t.ordered &&
              (o =
                ("number" == typeof t.start && t.start > -1 ? t.start : 1) +
                (!1 === n.options.incrementListMarker ? 0 : t.children.indexOf(e)) +
                o);
            let a = o.length + 1;
            ("tab" === i ||
              ("mixed" === i && ((t && "list" === t.type && t.spread) || e.spread))) &&
              (a = 4 * Math.ceil(a / 4));
            let s = n.createTracker(r);
            (s.move(o + " ".repeat(a - o.length)), s.shift(a));
            let l = n.enter("listItem"),
              u = n.indentLines(n.containerFlow(e, s.current()), function (e, t, n) {
                return t
                  ? (n ? "" : " ".repeat(a)) + e
                  : (n ? o : o + " ".repeat(a - o.length)) + e;
              });
            return (l(), u);
          },
        };
        function rg(e) {
          let t = e._align;
          (this.enter(
            {
              type: "table",
              align: t.map(function (e) {
                return "none" === e ? null : e;
              }),
              children: [],
            },
            e,
          ),
            (this.data.inTable = !0));
        }
        function ry(e) {
          (this.exit(e), (this.data.inTable = void 0));
        }
        function rv(e) {
          this.enter({ type: "tableRow", children: [] }, e);
        }
        function rx(e) {
          this.exit(e);
        }
        function rb(e) {
          this.enter({ type: "tableCell", children: [] }, e);
        }
        function rw(e) {
          let t = this.resume();
          this.data.inTable && (t = t.replace(/\\([\\|])/g, rk));
          let n = this.stack[this.stack.length - 1];
          (n.type, (n.value = t), this.exit(e));
        }
        function rk(e, t) {
          return "|" === t ? t : e;
        }
        function rS(e) {
          let t = this.stack[this.stack.length - 2];
          (t.type, (t.checked = "taskListCheckValueChecked" === e.type));
        }
        function rE(e) {
          let t = this.stack[this.stack.length - 2];
          if (t && "listItem" === t.type && "boolean" == typeof t.checked) {
            let e = this.stack[this.stack.length - 1];
            e.type;
            let n = e.children[0];
            if (n && "text" === n.type) {
              let r;
              let i = t.children,
                o = -1;
              for (; ++o < i.length; ) {
                let e = i[o];
                if ("paragraph" === e.type) {
                  r = e;
                  break;
                }
              }
              r === e &&
                ((n.value = n.value.slice(1)),
                0 === n.value.length
                  ? e.children.shift()
                  : e.position &&
                    n.position &&
                    "number" == typeof n.position.start.offset &&
                    (n.position.start.column++,
                    n.position.start.offset++,
                    (e.position.start = Object.assign({}, n.position.start))));
            }
          }
          this.exit(e);
        }
        function rC(e, t, n, r) {
          let i = e.children[0],
            o = "boolean" == typeof e.checked && i && "paragraph" === i.type,
            a = "[" + (e.checked ? "x" : " ") + "] ",
            s = n.createTracker(r);
          o && s.move(a);
          let l = rm.listItem(e, t, n, { ...r, ...s.current() });
          return (
            o &&
              (l = l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function (e) {
                return e + a;
              })),
            l
          );
        }
        let rT = {
            tokenize: function (e, t, n) {
              let r = 0;
              return function t(o) {
                return (87 === o || 119 === o) && r < 3
                  ? (r++, e.consume(o), t)
                  : 46 === o && 3 === r
                    ? (e.consume(o), i)
                    : n(o);
              };
              function i(e) {
                return null === e ? n(e) : t(e);
              }
            },
            partial: !0,
          },
          rA = {
            tokenize: function (e, t, n) {
              let r, i, o;
              return a;
              function a(t) {
                return 46 === t || 95 === t
                  ? e.check(rD, l, s)(t)
                  : null === t || eH(t) || eZ(t) || (45 !== t && e$(t))
                    ? l(t)
                    : ((o = !0), e.consume(t), a);
              }
              function s(t) {
                return (95 === t ? (r = !0) : ((i = r), (r = void 0)), e.consume(t), a);
              }
              function l(e) {
                return i || r || !o ? n(e) : t(e);
              }
            },
            partial: !0,
          },
          rP = {
            tokenize: function (e, t) {
              let n = 0,
                r = 0;
              return i;
              function i(a) {
                return 40 === a
                  ? (n++, e.consume(a), i)
                  : 41 === a && r < n
                    ? o(a)
                    : 33 === a ||
                        34 === a ||
                        38 === a ||
                        39 === a ||
                        41 === a ||
                        42 === a ||
                        44 === a ||
                        46 === a ||
                        58 === a ||
                        59 === a ||
                        60 === a ||
                        63 === a ||
                        93 === a ||
                        95 === a ||
                        126 === a
                      ? e.check(rD, t, o)(a)
                      : null === a || eH(a) || eZ(a)
                        ? t(a)
                        : (e.consume(a), i);
              }
              function o(t) {
                return (41 === t && r++, e.consume(t), i);
              }
            },
            partial: !0,
          },
          rD = {
            tokenize: function (e, t, n) {
              return r;
              function r(a) {
                return 33 === a ||
                  34 === a ||
                  39 === a ||
                  41 === a ||
                  42 === a ||
                  44 === a ||
                  46 === a ||
                  58 === a ||
                  59 === a ||
                  63 === a ||
                  95 === a ||
                  126 === a
                  ? (e.consume(a), r)
                  : 38 === a
                    ? (e.consume(a), o)
                    : 93 === a
                      ? (e.consume(a), i)
                      : 60 === a || null === a || eH(a) || eZ(a)
                        ? t(a)
                        : n(a);
              }
              function i(e) {
                return null === e || 40 === e || 91 === e || eH(e) || eZ(e) ? t(e) : r(e);
              }
              function o(t) {
                return eO(t)
                  ? (function t(i) {
                      return 59 === i ? (e.consume(i), r) : eO(i) ? (e.consume(i), t) : n(i);
                    })(t)
                  : n(t);
              }
            },
            partial: !0,
          },
          rj = {
            tokenize: function (e, t, n) {
              return function (t) {
                return (e.consume(t), r);
              };
              function r(e) {
                return eF(e) ? n(e) : t(e);
              }
            },
            partial: !0,
          },
          rM = {
            name: "wwwAutolink",
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (87 !== t && 119 !== t) || !rO.call(r, r.previous) || rB(r.events)
                  ? n(t)
                  : (e.enter("literalAutolink"),
                    e.enter("literalAutolinkWww"),
                    e.check(rT, e.attempt(rA, e.attempt(rP, i), n), n)(t));
              };
              function i(n) {
                return (e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n));
              }
            },
            previous: rO,
          },
          rR = {
            name: "protocolAutolink",
            tokenize: function (e, t, n) {
              let r = this,
                i = "",
                o = !1;
              return function (t) {
                return (72 === t || 104 === t) && rF.call(r, r.previous) && !rB(r.events)
                  ? (e.enter("literalAutolink"),
                    e.enter("literalAutolinkHttp"),
                    (i += String.fromCodePoint(t)),
                    e.consume(t),
                    a)
                  : n(t);
              };
              function a(t) {
                if (eO(t) && i.length < 5) return ((i += String.fromCodePoint(t)), e.consume(t), a);
                if (58 === t) {
                  let n = i.toLowerCase();
                  if ("http" === n || "https" === n) return (e.consume(t), s);
                }
                return n(t);
              }
              function s(t) {
                return 47 === t ? ((e.consume(t), o) ? l : ((o = !0), s)) : n(t);
              }
              function l(t) {
                return null === t || eq(t) || eH(t) || eZ(t) || e$(t)
                  ? n(t)
                  : e.attempt(rA, e.attempt(rP, u), n)(t);
              }
              function u(n) {
                return (e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n));
              }
            },
            previous: rF,
          },
          rN = {
            name: "emailAutolink",
            tokenize: function (e, t, n) {
              let r, i;
              let o = this;
              return function (t) {
                return !rq(t) || !rV.call(o, o.previous) || rB(o.events)
                  ? n(t)
                  : (e.enter("literalAutolink"),
                    e.enter("literalAutolinkEmail"),
                    (function t(r) {
                      return rq(r) ? (e.consume(r), t) : 64 === r ? (e.consume(r), a) : n(r);
                    })(t));
              };
              function a(t) {
                return 46 === t
                  ? e.check(rj, l, s)(t)
                  : 45 === t || 95 === t || eF(t)
                    ? ((i = !0), e.consume(t), a)
                    : l(t);
              }
              function s(t) {
                return (e.consume(t), (r = !0), a);
              }
              function l(a) {
                return i && r && eO(o.previous)
                  ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(a))
                  : n(a);
              }
            },
            previous: rV,
          },
          rL = {},
          rI = 48;
        for (; rI < 123; ) ((rL[rI] = rN), 58 == ++rI ? (rI = 65) : 91 === rI && (rI = 97));
        function rO(e) {
          return (
            null === e ||
            40 === e ||
            42 === e ||
            95 === e ||
            91 === e ||
            93 === e ||
            126 === e ||
            eH(e)
          );
        }
        function rF(e) {
          return !eO(e);
        }
        function rV(e) {
          return !(47 === e || rq(e));
        }
        function rq(e) {
          return 43 === e || 45 === e || 46 === e || 95 === e || eF(e);
        }
        function rB(e) {
          let t = e.length,
            n = !1;
          for (; t--; ) {
            let r = e[t][1];
            if (("labelLink" === r.type || "labelImage" === r.type) && !r._balanced) {
              n = !0;
              break;
            }
            if (r._gfmAutolinkLiteralWalkedInto) {
              n = !1;
              break;
            }
          }
          return (e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n);
        }
        ((rL[43] = rN),
          (rL[45] = rN),
          (rL[46] = rN),
          (rL[95] = rN),
          (rL[72] = [rN, rR]),
          (rL[104] = [rN, rR]),
          (rL[87] = [rN, rM]),
          (rL[119] = [rN, rM]));
        let r_ = {
          tokenize: function (e, t, n) {
            let r = this;
            return eK(
              e,
              function (e) {
                let i = r.events[r.events.length - 1];
                return i &&
                  "gfmFootnoteDefinitionIndent" === i[1].type &&
                  4 === i[2].sliceSerialize(i[1], !0).length
                  ? t(e)
                  : n(e);
              },
              "gfmFootnoteDefinitionIndent",
              5,
            );
          },
          partial: !0,
        };
        function rz(e, t, n) {
          let r;
          let i = this,
            o = i.events.length,
            a = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
          for (; o--; ) {
            let e = i.events[o][1];
            if ("labelImage" === e.type) {
              r = e;
              break;
            }
            if (
              "gfmFootnoteCall" === e.type ||
              "labelLink" === e.type ||
              "label" === e.type ||
              "image" === e.type ||
              "link" === e.type
            )
              break;
          }
          return function (o) {
            if (!r || !r._balanced) return n(o);
            let s = tl(i.sliceSerialize({ start: r.end, end: i.now() }));
            return 94 === s.codePointAt(0) && a.includes(s.slice(1))
              ? (e.enter("gfmFootnoteCallLabelMarker"),
                e.consume(o),
                e.exit("gfmFootnoteCallLabelMarker"),
                t(o))
              : n(o);
          };
        }
        function rU(e, t) {
          let n = e.length;
          for (; n--; )
            if ("labelImage" === e[n][1].type && "enter" === e[n][0]) {
              e[n][1];
              break;
            }
          ((e[n + 1][1].type = "data"), (e[n + 3][1].type = "gfmFootnoteCallLabelMarker"));
          let r = {
              type: "gfmFootnoteCall",
              start: Object.assign({}, e[n + 3][1].start),
              end: Object.assign({}, e[e.length - 1][1].end),
            },
            i = {
              type: "gfmFootnoteCallMarker",
              start: Object.assign({}, e[n + 3][1].end),
              end: Object.assign({}, e[n + 3][1].end),
            };
          (i.end.column++, i.end.offset++, i.end._bufferIndex++);
          let o = {
              type: "gfmFootnoteCallString",
              start: Object.assign({}, i.end),
              end: Object.assign({}, e[e.length - 1][1].start),
            },
            a = {
              type: "chunkString",
              contentType: "string",
              start: Object.assign({}, o.start),
              end: Object.assign({}, o.end),
            },
            s = [
              e[n + 1],
              e[n + 2],
              ["enter", r, t],
              e[n + 3],
              e[n + 4],
              ["enter", i, t],
              ["exit", i, t],
              ["enter", o, t],
              ["enter", a, t],
              ["exit", a, t],
              ["exit", o, t],
              e[e.length - 2],
              e[e.length - 1],
              ["exit", r, t],
            ];
          return (e.splice(n, e.length - n + 1, ...s), e);
        }
        function rH(e, t, n) {
          let r;
          let i = this,
            o = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []),
            a = 0;
          return function (t) {
            return (
              e.enter("gfmFootnoteCall"),
              e.enter("gfmFootnoteCallLabelMarker"),
              e.consume(t),
              e.exit("gfmFootnoteCallLabelMarker"),
              s
            );
          };
          function s(t) {
            return 94 !== t
              ? n(t)
              : (e.enter("gfmFootnoteCallMarker"),
                e.consume(t),
                e.exit("gfmFootnoteCallMarker"),
                e.enter("gfmFootnoteCallString"),
                (e.enter("chunkString").contentType = "string"),
                l);
          }
          function l(s) {
            if (a > 999 || (93 === s && !r) || null === s || 91 === s || eH(s)) return n(s);
            if (93 === s) {
              e.exit("chunkString");
              let r = e.exit("gfmFootnoteCallString");
              return o.includes(tl(i.sliceSerialize(r)))
                ? (e.enter("gfmFootnoteCallLabelMarker"),
                  e.consume(s),
                  e.exit("gfmFootnoteCallLabelMarker"),
                  e.exit("gfmFootnoteCall"),
                  t)
                : n(s);
            }
            return (eH(s) || (r = !0), a++, e.consume(s), 92 === s ? u : l);
          }
          function u(t) {
            return 91 === t || 92 === t || 93 === t ? (e.consume(t), a++, l) : l(t);
          }
        }
        function rW(e, t, n) {
          let r, i;
          let o = this,
            a = o.parser.gfmFootnotes || (o.parser.gfmFootnotes = []),
            s = 0;
          return function (t) {
            return (
              (e.enter("gfmFootnoteDefinition")._container = !0),
              e.enter("gfmFootnoteDefinitionLabel"),
              e.enter("gfmFootnoteDefinitionLabelMarker"),
              e.consume(t),
              e.exit("gfmFootnoteDefinitionLabelMarker"),
              l
            );
          };
          function l(t) {
            return 94 === t
              ? (e.enter("gfmFootnoteDefinitionMarker"),
                e.consume(t),
                e.exit("gfmFootnoteDefinitionMarker"),
                e.enter("gfmFootnoteDefinitionLabelString"),
                (e.enter("chunkString").contentType = "string"),
                u)
              : n(t);
          }
          function u(t) {
            if (s > 999 || (93 === t && !i) || null === t || 91 === t || eH(t)) return n(t);
            if (93 === t) {
              e.exit("chunkString");
              let n = e.exit("gfmFootnoteDefinitionLabelString");
              return (
                (r = tl(o.sliceSerialize(n))),
                e.enter("gfmFootnoteDefinitionLabelMarker"),
                e.consume(t),
                e.exit("gfmFootnoteDefinitionLabelMarker"),
                e.exit("gfmFootnoteDefinitionLabel"),
                d
              );
            }
            return (eH(t) || (i = !0), s++, e.consume(t), 92 === t ? c : u);
          }
          function c(t) {
            return 91 === t || 92 === t || 93 === t ? (e.consume(t), s++, u) : u(t);
          }
          function d(t) {
            return 58 === t
              ? (e.enter("definitionMarker"),
                e.consume(t),
                e.exit("definitionMarker"),
                a.includes(r) || a.push(r),
                eK(e, h, "gfmFootnoteDefinitionWhitespace"))
              : n(t);
          }
          function h(e) {
            return t(e);
          }
        }
        function r$(e, t, n) {
          return e.check(eQ, t, e.attempt(r_, t, n));
        }
        function rZ(e) {
          e.exit("gfmFootnoteDefinition");
        }
        class rY {
          constructor() {
            this.map = [];
          }
          add(e, t, n) {
            (function (e, t, n, r) {
              let i = 0;
              if (0 !== n || 0 !== r.length) {
                for (; i < e.map.length; ) {
                  if (e.map[i][0] === t) {
                    ((e.map[i][1] += n), e.map[i][2].push(...r));
                    return;
                  }
                  i += 1;
                }
                e.map.push([t, n, r]);
              }
            })(this, e, t, n);
          }
          consume(e) {
            if (
              (this.map.sort(function (e, t) {
                return e[0] - t[0];
              }),
              0 === this.map.length)
            )
              return;
            let t = this.map.length,
              n = [];
            for (; t > 0; )
              ((t -= 1),
                n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]),
                (e.length = this.map[t][0]));
            (n.push(e.slice()), (e.length = 0));
            let r = n.pop();
            for (; r; ) {
              for (let t of r) e.push(t);
              r = n.pop();
            }
            this.map.length = 0;
          }
        }
        function rK(e, t, n) {
          let r;
          let i = this,
            o = 0,
            a = 0;
          return function (e) {
            let t = i.events.length - 1;
            for (; t > -1; ) {
              let e = i.events[t][1].type;
              if ("lineEnding" === e || "linePrefix" === e) t--;
              else break;
            }
            let r = t > -1 ? i.events[t][1].type : null,
              o = "tableHead" === r || "tableRow" === r ? v : s;
            return o === v && i.parser.lazy[i.now().line] ? n(e) : o(e);
          };
          function s(t) {
            return (
              e.enter("tableHead"), e.enter("tableRow"), 124 === t || ((r = !0), (a += 1)), l(t)
            );
          }
          function l(t) {
            return null === t
              ? n(t)
              : eU(t)
                ? a > 1
                  ? ((a = 0),
                    (i.interrupt = !0),
                    e.exit("tableRow"),
                    e.enter("lineEnding"),
                    e.consume(t),
                    e.exit("lineEnding"),
                    d)
                  : n(t)
                : eW(t)
                  ? eK(e, l, "whitespace")(t)
                  : ((a += 1), r && ((r = !1), (o += 1)), 124 === t)
                    ? (e.enter("tableCellDivider"),
                      e.consume(t),
                      e.exit("tableCellDivider"),
                      (r = !0),
                      l)
                    : (e.enter("data"), u(t));
          }
          function u(t) {
            return null === t || 124 === t || eH(t)
              ? (e.exit("data"), l(t))
              : (e.consume(t), 92 === t ? c : u);
          }
          function c(t) {
            return 92 === t || 124 === t ? (e.consume(t), u) : u(t);
          }
          function d(t) {
            return ((i.interrupt = !1), i.parser.lazy[i.now().line])
              ? n(t)
              : (e.enter("tableDelimiterRow"), (r = !1), eW(t))
                ? eK(
                    e,
                    h,
                    "linePrefix",
                    i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                  )(t)
                : h(t);
          }
          function h(t) {
            return 45 === t || 58 === t
              ? p(t)
              : 124 === t
                ? ((r = !0),
                  e.enter("tableCellDivider"),
                  e.consume(t),
                  e.exit("tableCellDivider"),
                  f)
                : n(t);
          }
          function f(t) {
            return eW(t) ? eK(e, p, "whitespace")(t) : p(t);
          }
          function p(t) {
            return 58 === t
              ? ((a += 1),
                (r = !0),
                e.enter("tableDelimiterMarker"),
                e.consume(t),
                e.exit("tableDelimiterMarker"),
                m)
              : 45 === t
                ? ((a += 1), m(t))
                : null === t || eU(t)
                  ? y(t)
                  : n(t);
          }
          function m(t) {
            return 45 === t
              ? (e.enter("tableDelimiterFiller"),
                (function t(n) {
                  return 45 === n
                    ? (e.consume(n), t)
                    : 58 === n
                      ? ((r = !0),
                        e.exit("tableDelimiterFiller"),
                        e.enter("tableDelimiterMarker"),
                        e.consume(n),
                        e.exit("tableDelimiterMarker"),
                        g)
                      : (e.exit("tableDelimiterFiller"), g(n));
                })(t))
              : n(t);
          }
          function g(t) {
            return eW(t) ? eK(e, y, "whitespace")(t) : y(t);
          }
          function y(i) {
            return 124 === i
              ? h(i)
              : null === i || eU(i)
                ? r && o === a
                  ? (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(i))
                  : n(i)
                : n(i);
          }
          function v(t) {
            return (e.enter("tableRow"), x(t));
          }
          function x(n) {
            return 124 === n
              ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), x)
              : null === n || eU(n)
                ? (e.exit("tableRow"), t(n))
                : eW(n)
                  ? eK(e, x, "whitespace")(n)
                  : (e.enter("data"), b(n));
          }
          function b(t) {
            return null === t || 124 === t || eH(t)
              ? (e.exit("data"), x(t))
              : (e.consume(t), 92 === t ? w : b);
          }
          function w(t) {
            return 92 === t || 124 === t ? (e.consume(t), b) : b(t);
          }
        }
        function rG(e, t) {
          let n,
            r,
            i,
            o = -1,
            a = !0,
            s = 0,
            l = [0, 0, 0, 0],
            u = [0, 0, 0, 0],
            c = !1,
            d = 0,
            h = new rY();
          for (; ++o < e.length; ) {
            let f = e[o],
              p = f[1];
            "enter" === f[0]
              ? "tableHead" === p.type
                ? ((c = !1),
                  0 !== d && (rJ(h, t, d, n, r), (r = void 0), (d = 0)),
                  (n = {
                    type: "table",
                    start: Object.assign({}, p.start),
                    end: Object.assign({}, p.end),
                  }),
                  h.add(o, 0, [["enter", n, t]]))
                : "tableRow" === p.type || "tableDelimiterRow" === p.type
                  ? ((a = !0),
                    (i = void 0),
                    (l = [0, 0, 0, 0]),
                    (u = [0, o + 1, 0, 0]),
                    c &&
                      ((c = !1),
                      (r = {
                        type: "tableBody",
                        start: Object.assign({}, p.start),
                        end: Object.assign({}, p.end),
                      }),
                      h.add(o, 0, [["enter", r, t]])),
                    (s = "tableDelimiterRow" === p.type ? 2 : r ? 3 : 1))
                  : s &&
                      ("data" === p.type ||
                        "tableDelimiterMarker" === p.type ||
                        "tableDelimiterFiller" === p.type)
                    ? ((a = !1),
                      0 === u[2] &&
                        (0 !== l[1] &&
                          ((u[0] = u[1]), (i = rX(h, t, l, s, void 0, i)), (l = [0, 0, 0, 0])),
                        (u[2] = o)))
                    : "tableCellDivider" === p.type &&
                      (a
                        ? (a = !1)
                        : (0 !== l[1] && ((u[0] = u[1]), (i = rX(h, t, l, s, void 0, i))),
                          (u = [(l = u)[1], o, 0, 0])))
              : "tableHead" === p.type
                ? ((c = !0), (d = o))
                : "tableRow" === p.type || "tableDelimiterRow" === p.type
                  ? ((d = o),
                    0 !== l[1]
                      ? ((u[0] = u[1]), (i = rX(h, t, l, s, o, i)))
                      : 0 !== u[1] && (i = rX(h, t, u, s, o, i)),
                    (s = 0))
                  : s &&
                    ("data" === p.type ||
                      "tableDelimiterMarker" === p.type ||
                      "tableDelimiterFiller" === p.type) &&
                    (u[3] = o);
          }
          for (0 !== d && rJ(h, t, d, n, r), h.consume(t.events), o = -1; ++o < t.events.length; ) {
            let e = t.events[o];
            "enter" === e[0] &&
              "table" === e[1].type &&
              (e[1]._align = (function (e, t) {
                let n = !1,
                  r = [];
                for (; t < e.length; ) {
                  let i = e[t];
                  if (n) {
                    if ("enter" === i[0])
                      "tableContent" === i[1].type &&
                        r.push("tableDelimiterMarker" === e[t + 1][1].type ? "left" : "none");
                    else if ("tableContent" === i[1].type) {
                      if ("tableDelimiterMarker" === e[t - 1][1].type) {
                        let e = r.length - 1;
                        r[e] = "left" === r[e] ? "center" : "right";
                      }
                    } else if ("tableDelimiterRow" === i[1].type) break;
                  } else "enter" === i[0] && "tableDelimiterRow" === i[1].type && (n = !0);
                  t += 1;
                }
                return r;
              })(t.events, o));
          }
          return e;
        }
        function rX(e, t, n, r, i, o) {
          0 !== n[0] &&
            ((o.end = Object.assign({}, rQ(t.events, n[0]))), e.add(n[0], 0, [["exit", o, t]]));
          let a = rQ(t.events, n[1]);
          if (
            ((o = {
              type: 1 === r ? "tableHeader" : 2 === r ? "tableDelimiter" : "tableData",
              start: Object.assign({}, a),
              end: Object.assign({}, a),
            }),
            e.add(n[1], 0, [["enter", o, t]]),
            0 !== n[2])
          ) {
            let i = rQ(t.events, n[2]),
              o = rQ(t.events, n[3]),
              a = { type: "tableContent", start: Object.assign({}, i), end: Object.assign({}, o) };
            if ((e.add(n[2], 0, [["enter", a, t]]), 2 !== r)) {
              let r = t.events[n[2]],
                i = t.events[n[3]];
              if (
                ((r[1].end = Object.assign({}, i[1].end)),
                (r[1].type = "chunkText"),
                (r[1].contentType = "text"),
                n[3] > n[2] + 1)
              ) {
                let t = n[2] + 1,
                  r = n[3] - n[2] - 1;
                e.add(t, r, []);
              }
            }
            e.add(n[3] + 1, 0, [["exit", a, t]]);
          }
          return (
            void 0 !== i &&
              ((o.end = Object.assign({}, rQ(t.events, i))),
              e.add(i, 0, [["exit", o, t]]),
              (o = void 0)),
            o
          );
        }
        function rJ(e, t, n, r, i) {
          let o = [],
            a = rQ(t.events, n);
          (i && ((i.end = Object.assign({}, a)), o.push(["exit", i, t])),
            (r.end = Object.assign({}, a)),
            o.push(["exit", r, t]),
            e.add(n + 1, 0, o));
        }
        function rQ(e, t) {
          let n = e[t],
            r = "enter" === n[0] ? "start" : "end";
          return n[1][r];
        }
        let r0 = {
          name: "tasklistCheck",
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return null === r.previous && r._gfmTasklistFirstContentOfListItem
                ? (e.enter("taskListCheck"),
                  e.enter("taskListCheckMarker"),
                  e.consume(t),
                  e.exit("taskListCheckMarker"),
                  i)
                : n(t);
            };
            function i(t) {
              return eH(t)
                ? (e.enter("taskListCheckValueUnchecked"),
                  e.consume(t),
                  e.exit("taskListCheckValueUnchecked"),
                  o)
                : 88 === t || 120 === t
                  ? (e.enter("taskListCheckValueChecked"),
                    e.consume(t),
                    e.exit("taskListCheckValueChecked"),
                    o)
                  : n(t);
            }
            function o(t) {
              return 93 === t
                ? (e.enter("taskListCheckMarker"),
                  e.consume(t),
                  e.exit("taskListCheckMarker"),
                  e.exit("taskListCheck"),
                  a)
                : n(t);
            }
            function a(r) {
              return eU(r) ? t(r) : eW(r) ? e.check({ tokenize: r1 }, t, n)(r) : n(r);
            }
          },
        };
        function r1(e, t, n) {
          return eK(
            e,
            function (e) {
              return null === e ? n(e) : t(e);
            },
            "whitespace",
          );
        }
        let r2 = {};
        function r5(e) {
          let t;
          let n = e || r2,
            r = this.data(),
            i = r.micromarkExtensions || (r.micromarkExtensions = []),
            o = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []),
            a = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
          (i.push(
            eI([
              { text: rL },
              {
                document: {
                  91: {
                    name: "gfmFootnoteDefinition",
                    tokenize: rW,
                    continuation: { tokenize: r$ },
                    exit: rZ,
                  },
                },
                text: {
                  91: { name: "gfmFootnoteCall", tokenize: rH },
                  93: {
                    name: "gfmPotentialFootnoteCall",
                    add: "after",
                    tokenize: rz,
                    resolveTo: rU,
                  },
                },
              },
              (function (e) {
                let t = (e || {}).singleTilde,
                  n = {
                    name: "strikethrough",
                    tokenize: function (e, n, r) {
                      let i = this.previous,
                        o = this.events,
                        a = 0;
                      return function (s) {
                        return 126 === i && "characterEscape" !== o[o.length - 1][1].type
                          ? r(s)
                          : (e.enter("strikethroughSequenceTemporary"),
                            (function o(s) {
                              let l = tM(i);
                              if (126 === s) return a > 1 ? r(s) : (e.consume(s), a++, o);
                              if (a < 2 && !t) return r(s);
                              let u = e.exit("strikethroughSequenceTemporary"),
                                c = tM(s);
                              return (
                                (u._open = !c || (2 === c && !!l)),
                                (u._close = !l || (2 === l && !!c)),
                                n(s)
                              );
                            })(s));
                      };
                    },
                    resolveAll: function (e, t) {
                      let n = -1;
                      for (; ++n < e.length; )
                        if (
                          "enter" === e[n][0] &&
                          "strikethroughSequenceTemporary" === e[n][1].type &&
                          e[n][1]._close
                        ) {
                          let r = n;
                          for (; r--; )
                            if (
                              "exit" === e[r][0] &&
                              "strikethroughSequenceTemporary" === e[r][1].type &&
                              e[r][1]._open &&
                              e[n][1].end.offset - e[n][1].start.offset ==
                                e[r][1].end.offset - e[r][1].start.offset
                            ) {
                              ((e[n][1].type = "strikethroughSequence"),
                                (e[r][1].type = "strikethroughSequence"));
                              let i = {
                                  type: "strikethrough",
                                  start: Object.assign({}, e[r][1].start),
                                  end: Object.assign({}, e[n][1].end),
                                },
                                o = {
                                  type: "strikethroughText",
                                  start: Object.assign({}, e[r][1].end),
                                  end: Object.assign({}, e[n][1].start),
                                },
                                a = [
                                  ["enter", i, t],
                                  ["enter", e[r][1], t],
                                  ["exit", e[r][1], t],
                                  ["enter", o, t],
                                ],
                                s = t.parser.constructs.insideSpan.null;
                              (s && eD(a, a.length, 0, tC(s, e.slice(r + 1, n), t)),
                                eD(a, a.length, 0, [
                                  ["exit", o, t],
                                  ["enter", e[n][1], t],
                                  ["exit", e[n][1], t],
                                  ["exit", i, t],
                                ]),
                                eD(e, r - 1, n - r + 3, a),
                                (n = r + a.length - 2));
                              break;
                            }
                        }
                      for (n = -1; ++n < e.length; )
                        "strikethroughSequenceTemporary" === e[n][1].type &&
                          (e[n][1].type = "data");
                      return e;
                    },
                  };
                return (
                  null == t && (t = !0),
                  { text: { 126: n }, insideSpan: { null: [n] }, attentionMarkers: { null: [126] } }
                );
              })(n),
              { flow: { null: { name: "table", tokenize: rK, resolveAll: rG } } },
              { text: { 91: r0 } },
            ]),
          ),
            o.push([
              {
                transforms: [n5],
                enter: {
                  literalAutolink: nX,
                  literalAutolinkEmail: nJ,
                  literalAutolinkHttp: nJ,
                  literalAutolinkWww: nJ,
                },
                exit: {
                  literalAutolink: n2,
                  literalAutolinkEmail: n1,
                  literalAutolinkHttp: nQ,
                  literalAutolinkWww: n0,
                },
              },
              {
                enter: {
                  gfmFootnoteCallString: n6,
                  gfmFootnoteCall: n7,
                  gfmFootnoteDefinitionLabelString: n8,
                  gfmFootnoteDefinition: re,
                },
                exit: {
                  gfmFootnoteCallString: rt,
                  gfmFootnoteCall: rn,
                  gfmFootnoteDefinitionLabelString: rr,
                  gfmFootnoteDefinition: ri,
                },
              },
              {
                canContainEols: ["delete"],
                enter: { strikethrough: ru },
                exit: { strikethrough: rc },
              },
              {
                enter: { table: rg, tableData: rb, tableHeader: rb, tableRow: rv },
                exit: { codeText: rw, table: ry, tableData: rx, tableHeader: rx, tableRow: rx },
              },
              {
                exit: {
                  taskListCheckValueChecked: rS,
                  taskListCheckValueUnchecked: rS,
                  paragraph: rE,
                },
              },
            ]),
            a.push({
              extensions: [
                {
                  unsafe: [
                    {
                      character: "@",
                      before: "[+\\-.\\w]",
                      after: "[\\-.\\w]",
                      inConstruct: nK,
                      notInConstruct: nG,
                    },
                    {
                      character: ".",
                      before: "[Ww]",
                      after: "[\\-.\\w]",
                      inConstruct: nK,
                      notInConstruct: nG,
                    },
                    {
                      character: ":",
                      before: "[ps]",
                      after: "\\/",
                      inConstruct: nK,
                      notInConstruct: nG,
                    },
                  ],
                },
                ((t = !1),
                n && n.firstLineBlank && (t = !0),
                {
                  handlers: {
                    footnoteDefinition: function (e, n, r, i) {
                      let o = r.createTracker(i),
                        a = o.move("[^"),
                        s = r.enter("footnoteDefinition"),
                        l = r.enter("label");
                      return (
                        (a += o.move(r.safe(r.associationId(e), { before: a, after: "]" }))),
                        l(),
                        (a += o.move("]:")),
                        e.children &&
                          e.children.length > 0 &&
                          (o.shift(4),
                          (a += o.move(
                            (t ? "\n" : " ") +
                              r.indentLines(r.containerFlow(e, o.current()), t ? rs : ra),
                          ))),
                        s(),
                        a
                      );
                    },
                    footnoteReference: ro,
                  },
                  unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }],
                }),
                {
                  unsafe: [{ character: "~", inConstruct: "phrasing", notInConstruct: rl }],
                  handlers: { delete: rd },
                },
                (function (e) {
                  let t = e || {},
                    n = t.tableCellPadding,
                    r = t.tablePipeAlign,
                    i = t.stringLength,
                    o = n ? " " : "|";
                  return {
                    unsafe: [
                      { character: "\r", inConstruct: "tableCell" },
                      { character: "\n", inConstruct: "tableCell" },
                      { atBreak: !0, character: "|", after: "[	 :-]" },
                      { character: "|", inConstruct: "tableCell" },
                      { atBreak: !0, character: ":", after: "-" },
                      { atBreak: !0, character: "-", after: "[:|-]" },
                    ],
                    handlers: {
                      inlineCode: function (e, t, n) {
                        let r = rm.inlineCode(e, t, n);
                        return (n.stack.includes("tableCell") && (r = r.replace(/\|/g, "\\$&")), r);
                      },
                      table: function (e, t, n, r) {
                        return s(
                          (function (e, t, n) {
                            let r = e.children,
                              i = -1,
                              o = [],
                              a = t.enter("table");
                            for (; ++i < r.length; ) o[i] = l(r[i], t, n);
                            return (a(), o);
                          })(e, n, r),
                          e.align,
                        );
                      },
                      tableCell: a,
                      tableRow: function (e, t, n, r) {
                        let i = s([l(e, n, r)]);
                        return i.slice(0, i.indexOf("\n"));
                      },
                    },
                  };
                  function a(e, t, n, r) {
                    let i = n.enter("tableCell"),
                      a = n.enter("phrasing"),
                      s = n.containerPhrasing(e, { ...r, before: o, after: o });
                    return (a(), i(), s);
                  }
                  function s(e, t) {
                    return (function (e, t) {
                      let n = t || {},
                        r = (n.align || []).concat(),
                        i = n.stringLength || rh,
                        o = [],
                        a = [],
                        s = [],
                        l = [],
                        u = 0,
                        c = -1;
                      for (; ++c < e.length; ) {
                        let t = [],
                          r = [],
                          o = -1;
                        for (e[c].length > u && (u = e[c].length); ++o < e[c].length; ) {
                          var d;
                          let a = null == (d = e[c][o]) ? "" : String(d);
                          if (!1 !== n.alignDelimiters) {
                            let e = i(a);
                            ((r[o] = e), (void 0 === l[o] || e > l[o]) && (l[o] = e));
                          }
                          t.push(a);
                        }
                        ((a[c] = t), (s[c] = r));
                      }
                      let h = -1;
                      if ("object" == typeof r && "length" in r) for (; ++h < u; ) o[h] = rf(r[h]);
                      else {
                        let e = rf(r);
                        for (; ++h < u; ) o[h] = e;
                      }
                      h = -1;
                      let f = [],
                        p = [];
                      for (; ++h < u; ) {
                        let e = o[h],
                          t = "",
                          r = "";
                        99 === e
                          ? ((t = ":"), (r = ":"))
                          : 108 === e
                            ? (t = ":")
                            : 114 === e && (r = ":");
                        let i =
                            !1 === n.alignDelimiters ? 1 : Math.max(1, l[h] - t.length - r.length),
                          a = t + "-".repeat(i) + r;
                        (!1 !== n.alignDelimiters &&
                          ((i = t.length + i + r.length) > l[h] && (l[h] = i), (p[h] = i)),
                          (f[h] = a));
                      }
                      (a.splice(1, 0, f), s.splice(1, 0, p), (c = -1));
                      let m = [];
                      for (; ++c < a.length; ) {
                        let e = a[c],
                          t = s[c];
                        h = -1;
                        let r = [];
                        for (; ++h < u; ) {
                          let i = e[h] || "",
                            a = "",
                            s = "";
                          if (!1 !== n.alignDelimiters) {
                            let e = l[h] - (t[h] || 0),
                              n = o[h];
                            114 === n
                              ? (a = " ".repeat(e))
                              : 99 === n
                                ? e % 2
                                  ? ((a = " ".repeat(e / 2 + 0.5)), (s = " ".repeat(e / 2 - 0.5)))
                                  : (s = a = " ".repeat(e / 2))
                                : (s = " ".repeat(e));
                          }
                          (!1 === n.delimiterStart || h || r.push("|"),
                            !1 !== n.padding &&
                              !(!1 === n.alignDelimiters && "" === i) &&
                              (!1 !== n.delimiterStart || h) &&
                              r.push(" "),
                            !1 !== n.alignDelimiters && r.push(a),
                            r.push(i),
                            !1 !== n.alignDelimiters && r.push(s),
                            !1 !== n.padding && r.push(" "),
                            (!1 !== n.delimiterEnd || h !== u - 1) && r.push("|"));
                        }
                        m.push(!1 === n.delimiterEnd ? r.join("").replace(/ +$/, "") : r.join(""));
                      }
                      return m.join("\n");
                    })(e, { align: t, alignDelimiters: r, padding: n, stringLength: i });
                  }
                  function l(e, t, n) {
                    let r = e.children,
                      i = -1,
                      o = [],
                      s = t.enter("tableRow");
                    for (; ++i < r.length; ) o[i] = a(r[i], e, t, n);
                    return (s(), o);
                  }
                })(n),
                {
                  unsafe: [{ atBreak: !0, character: "-", after: "[:|-]" }],
                  handlers: { listItem: rC },
                },
              ],
            }));
        }
        var r4 = n(5709);
        let r3 = (0, r4.Z)("user", [
          ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
          ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
        ]);
        var r9 = n(1572);
        let r6 = (0, r4.Z)("external-link", [
            ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
            ["path", { d: "M10 14 21 3", key: "gplh6r" }],
            [
              "path",
              { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" },
            ],
          ]),
          r7 = (0, r4.Z)("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]),
          r8 = (0, r4.Z)("copy", [
            [
              "rect",
              { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" },
            ],
            [
              "path",
              { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" },
            ],
          ]);
        var ie = n(1223);
        function it({
          role: e,
          content: t,
          model: n,
          sources: r,
          streaming: i = !1,
          onUseAsPrompt: o,
          onResend: a,
          onRegenerate: s,
        }) {
          let l = "user" === e,
            [u, c] = y().useState(!1),
            d = async () => {
              try {
                (await navigator.clipboard.writeText(t), c(!0), setTimeout(() => c(!1), 2e3));
              } catch {
                c(!1);
              }
            };
          return (0, p.jsxs)("div", {
            className: (0, ie.cn)(
              "group flex gap-3 py-2 animate-slide-up",
              l ? "flex-row-reverse" : "",
            ),
            children: [
              p.jsx("div", {
                className: (0, ie.cn)(
                  "flex-shrink-0 w-[26px] h-[26px] rounded-md flex items-center justify-center",
                  l
                    ? "bg-[#233447] border border-white/10"
                    : "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] shadow-[0_6px_16px_rgba(16,163,127,.25)]",
                ),
                children: l
                  ? p.jsx(r3, { className: "w-4 h-4 text-white" })
                  : p.jsx(r9.Z, { className: "w-4 h-4 text-white" }),
              }),
              (0, p.jsxs)("div", {
                className: (0, ie.cn)("flex-1 min-w-0", l ? "text-right" : ""),
                children: [
                  (0, p.jsxs)("div", {
                    className: (0, ie.cn)(
                      "text-xs font-medium mb-1",
                      l ? "text-[#b8d6ff]" : "text-[var(--text-dim)]",
                    ),
                    children: [
                      l ? "You" : "LADA",
                      !l &&
                        n &&
                        (0, p.jsxs)("span", {
                          className: "text-[var(--text-faint)] font-normal ml-2",
                          children: ["via ", n],
                        }),
                    ],
                  }),
                  p.jsx("div", {
                    className: (0, ie.cn)(
                      "rounded-2xl px-4 py-3 inline-block text-left leading-relaxed",
                      l
                        ? "bg-[#233447] border border-white/10 text-[#dce9ff] max-w-[78%] rounded-br-md"
                        : "bg-[rgba(17,25,35,.66)] border border-white/10 text-[var(--text)] w-full backdrop-blur rounded-bl-md",
                    ),
                    children: l
                      ? p.jsx("p", {
                          className: "whitespace-pre-wrap text-sm leading-relaxed",
                          children: t,
                        })
                      : (0, p.jsxs)("div", {
                          className: "prose prose-invert prose-sm max-w-none",
                          children: [
                            p.jsx(n$, {
                              remarkPlugins: [r5],
                              components: {
                                code({ node: e, className: t, children: n, ...r }) {
                                  let i = /language-(\w+)/.exec(t || "");
                                  return i || t
                                    ? (0, p.jsxs)("div", {
                                        className: "relative my-3 group/code",
                                        children: [
                                          i &&
                                            p.jsx("div", {
                                              className:
                                                "absolute top-0 left-0 px-3 py-1 text-[10px] text-[var(--text-faint)] uppercase tracking-wider bg-[var(--surface)] rounded-tl-lg rounded-br font-medium",
                                              children: i[1],
                                            }),
                                          p.jsx("pre", {
                                            className:
                                              "bg-[#0f1722] border border-[var(--border-color)] rounded-lg p-4 pt-8 overflow-x-auto",
                                            children: p.jsx("code", {
                                              className: `text-xs font-mono leading-relaxed text-[var(--text)] ${t || ""}`,
                                              ...r,
                                              children: n,
                                            }),
                                          }),
                                        ],
                                      })
                                    : p.jsx("code", {
                                        className:
                                          "bg-[var(--surface-3)] text-sky-300 px-1.5 py-0.5 rounded text-xs font-mono",
                                        ...r,
                                        children: n,
                                      });
                                },
                                p: ({ children: e }) =>
                                  p.jsx("p", {
                                    className:
                                      "mb-3 last:mb-0 leading-relaxed text-sm text-[var(--text)]",
                                    children: e,
                                  }),
                                ul: ({ children: e }) =>
                                  p.jsx("ul", {
                                    className:
                                      "list-disc list-inside mb-3 space-y-1.5 text-sm text-[var(--text)]",
                                    children: e,
                                  }),
                                ol: ({ children: e }) =>
                                  p.jsx("ol", {
                                    className:
                                      "list-decimal list-inside mb-3 space-y-1.5 text-sm text-[var(--text)]",
                                    children: e,
                                  }),
                                a: ({ href: e, children: t }) =>
                                  (0, p.jsxs)("a", {
                                    href: e,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className:
                                      "text-[var(--accent-hover)] hover:text-[#7de5cb] underline underline-offset-2 inline-flex items-center gap-1",
                                    children: [t, p.jsx(r6, { className: "w-3 h-3" })],
                                  }),
                                blockquote: ({ children: e }) =>
                                  p.jsx("blockquote", {
                                    className:
                                      "border-l-2 border-[var(--accent)] pl-4 my-3 text-[var(--text-dim)] italic",
                                    children: e,
                                  }),
                                table: ({ children: e }) =>
                                  p.jsx("div", {
                                    className:
                                      "overflow-x-auto my-3 rounded-lg border border-[var(--border-color)]",
                                    children: p.jsx("table", {
                                      className: "min-w-full text-sm",
                                      children: e,
                                    }),
                                  }),
                                th: ({ children: e }) =>
                                  p.jsx("th", {
                                    className:
                                      "border-b border-[var(--border-color)] px-4 py-2 bg-[var(--surface-2)] text-left font-semibold text-[var(--text-dim)]",
                                    children: e,
                                  }),
                                td: ({ children: e }) =>
                                  p.jsx("td", {
                                    className:
                                      "border-b border-[var(--border-color)]/60 px-4 py-2 text-[var(--text-dim)]",
                                    children: e,
                                  }),
                                h1: ({ children: e }) =>
                                  p.jsx("h1", {
                                    className: "text-xl font-bold text-[var(--text)] mb-3 mt-4",
                                    children: e,
                                  }),
                                h2: ({ children: e }) =>
                                  p.jsx("h2", {
                                    className: "text-lg font-semibold text-[var(--text)] mb-2 mt-3",
                                    children: e,
                                  }),
                                h3: ({ children: e }) =>
                                  p.jsx("h3", {
                                    className:
                                      "text-base font-semibold text-[var(--text)] mb-2 mt-3",
                                    children: e,
                                  }),
                              },
                            }),
                            i &&
                              p.jsx("span", {
                                className:
                                  "inline-block w-2 h-4 ml-1 bg-[var(--accent-hover)] animate-pulse-soft rounded-sm",
                              }),
                          ],
                        }),
                  }),
                  !i &&
                    !!t &&
                    (0, p.jsxs)("div", {
                      className: (0, ie.cn)(
                        "flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity",
                        l ? "justify-end" : "",
                      ),
                      children: [
                        p.jsx("button", {
                          onClick: d,
                          className:
                            "flex items-center gap-1 text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                          title: "Copy message",
                          children: u
                            ? (0, p.jsxs)(p.Fragment, {
                                children: [
                                  p.jsx(r7, { className: "w-3 h-3 text-[var(--accent-hover)]" }),
                                  p.jsx("span", {
                                    className: "text-[var(--accent-hover)]",
                                    children: "Copied!",
                                  }),
                                ],
                              })
                            : (0, p.jsxs)(p.Fragment, {
                                children: [
                                  p.jsx(r8, { className: "w-3 h-3" }),
                                  p.jsx("span", { children: "Copy" }),
                                ],
                              }),
                        }),
                        o &&
                          p.jsx("button", {
                            onClick: () => o(t, e),
                            className:
                              "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                            title: "Use this message in prompt",
                            children: "Use in prompt",
                          }),
                        l &&
                          a &&
                          p.jsx("button", {
                            onClick: () => a(t),
                            className:
                              "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                            title: "Resend this message",
                            children: "Resend",
                          }),
                        !l &&
                          s &&
                          p.jsx("button", {
                            onClick: s,
                            className:
                              "text-xs text-[var(--text-faint)] hover:text-[var(--text-dim)] transition-colors",
                            title: "Regenerate this answer",
                            children: "Regenerate",
                          }),
                      ],
                    }),
                  !l &&
                    r &&
                    r.length > 0 &&
                    p.jsx("div", {
                      className: "flex flex-wrap gap-2 mt-3",
                      children: r.map((e, t) =>
                        (0, p.jsxs)(
                          "a",
                          {
                            href: e.url,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: (0, ie.cn)(
                              "inline-flex items-center gap-1.5 px-3 py-1.5",
                              "bg-[var(--surface-2)] hover:bg-[var(--surface-3)] border border-[var(--border-color)] hover:border-[var(--accent)]/60",
                              "rounded-full text-xs text-[var(--text-dim)] hover:text-[#c8f9eb] transition-all",
                            ),
                            title: e.title,
                            children: [
                              p.jsx("span", {
                                className:
                                  "w-1.5 h-1.5 rounded-full bg-[var(--accent-hover)] flex-shrink-0",
                              }),
                              p.jsx("span", {
                                className: "truncate max-w-[150px]",
                                children: e.title,
                              }),
                              (0, p.jsxs)("span", {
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
        function ir({ active: e }) {
          return p.jsx("span", {
            className: `inline-block w-2 h-2 rounded-full flex-shrink-0 ${e ? "bg-[var(--accent-hover)] shadow-[0_0_6px_rgba(25,187,147,0.5)]" : "bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.4)]"}`,
          });
        }
        function ii({ connected: e, sessionId: t, providers: n }) {
          let r = t ? (t.length > 8 ? t.slice(0, 8) : t) : null;
          return (0, p.jsxs)("div", {
            className: "flex items-center gap-3 text-xs",
            children: [
              (0, p.jsxs)("div", {
                className:
                  "flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2.5 py-1",
                children: [
                  p.jsx(ir, { active: e }),
                  p.jsx("span", {
                    className: "text-[var(--text-dim)] whitespace-nowrap",
                    children: e
                      ? (0, p.jsxs)(p.Fragment, {
                          children: [
                            "Connected",
                            r &&
                              (0, p.jsxs)("span", {
                                className: "text-[var(--text-faint)] ml-1",
                                title: t,
                                children: ["(", r, ")"],
                              }),
                          ],
                        })
                      : p.jsx("span", { className: "text-red-300", children: "Disconnected" }),
                  }),
                ],
              }),
              n &&
                n.length > 0 &&
                (0, p.jsxs)(p.Fragment, {
                  children: [
                    p.jsx("div", { className: "w-px h-4 bg-[var(--border-color)]" }),
                    p.jsx("div", {
                      className: "flex items-center gap-2 overflow-x-auto",
                      children: n.map((e) =>
                        (0, p.jsxs)(
                          "div",
                          {
                            className:
                              "flex items-center gap-1 whitespace-nowrap rounded-full border border-[var(--border-color)] bg-[var(--surface)]/75 px-2.5 py-1",
                            title: `${e.name}: ${e.status}`,
                            children: [
                              p.jsx(ir, { active: e.available }),
                              p.jsx("span", {
                                className: `text-xs ${e.available ? "text-[var(--text-dim)]" : "text-[var(--text-faint)]"}`,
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
        let io = (0, r4.Z)("bot", [
            ["path", { d: "M12 8V4H8", key: "hb8ula" }],
            ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
            ["path", { d: "M2 14h2", key: "vft8re" }],
            ["path", { d: "M20 14h2", key: "4cs60a" }],
            ["path", { d: "M15 13v2", key: "1xurst" }],
            ["path", { d: "M9 13v2", key: "rq6x2g" }],
          ]),
          ia = (0, r4.Z)("chevron-down", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]),
          is = (0, r4.Z)("paperclip", [
            [
              "path",
              {
                d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
                key: "1miecu",
              },
            ],
          ]),
          il = (0, r4.Z)("mic-off", [
            ["path", { d: "M12 19v3", key: "npa21l" }],
            ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
            ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2", key: "cqa7eg" }],
            ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2", key: "16hl24" }],
            ["path", { d: "m2 2 20 20", key: "1ooewy" }],
            ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
          ]),
          iu = (0, r4.Z)("mic", [
            ["path", { d: "M12 19v3", key: "npa21l" }],
            ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
            ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }],
          ]),
          ic = (0, r4.Z)("square", [
            ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
          ]),
          id = (0, r4.Z)("arrow-up", [
            ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
            ["path", { d: "M12 19V5", key: "x0mq9r" }],
          ]),
          ih = m.forwardRef(({ className: e, ...t }, n) =>
            p.jsx("textarea", {
              className: (0, ie.cn)(
                "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                e,
              ),
              ref: n,
              ...t,
            }),
          );
        function ip(e, t) {
          if ("function" == typeof e) return e(t);
          null != e && (e.current = t);
        }
        function im(...e) {
          return (t) => {
            let n = !1,
              r = e.map((e) => {
                let r = ip(e, t);
                return (n || "function" != typeof r || (n = !0), r);
              });
            if (n)
              return () => {
                for (let t = 0; t < r.length; t++) {
                  let n = r[t];
                  "function" == typeof n ? n() : ip(e[t], null);
                }
              };
          };
        }
        function ig(...e) {
          return m.useCallback(im(...e), e);
        }
        ih.displayName = "Textarea";
        var iy = Symbol.for("react.lazy"),
          iv = g[" use ".trim().toString()];
        function ix(e) {
          var t;
          return (
            null != e &&
            "object" == typeof e &&
            "$$typeof" in e &&
            e.$$typeof === iy &&
            "_payload" in e &&
            "object" == typeof (t = e._payload) &&
            null !== t &&
            "then" in t
          );
        }
        var ib = (function (e) {
            let t = (function (e) {
                let t = m.forwardRef((e, t) => {
                  let { children: n, ...r } = e;
                  if (
                    (ix(n) && "function" == typeof iv && (n = iv(n._payload)), m.isValidElement(n))
                  ) {
                    var i;
                    let e, o;
                    let a =
                        ((i = n),
                        (e = Object.getOwnPropertyDescriptor(i.props, "ref")?.get) &&
                        "isReactWarning" in e &&
                        e.isReactWarning
                          ? i.ref
                          : (e = Object.getOwnPropertyDescriptor(i, "ref")?.get) &&
                              "isReactWarning" in e &&
                              e.isReactWarning
                            ? i.props.ref
                            : i.props.ref || i.ref),
                      s = (function (e, t) {
                        let n = { ...t };
                        for (let r in t) {
                          let i = e[r],
                            o = t[r];
                          /^on[A-Z]/.test(r)
                            ? i && o
                              ? (n[r] = (...e) => {
                                  let t = o(...e);
                                  return (i(...e), t);
                                })
                              : i && (n[r] = i)
                            : "style" === r
                              ? (n[r] = { ...i, ...o })
                              : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "));
                        }
                        return { ...e, ...n };
                      })(r, n.props);
                    return (
                      n.type !== m.Fragment && (s.ref = t ? im(t, a) : a), m.cloneElement(n, s)
                    );
                  }
                  return m.Children.count(n) > 1 ? m.Children.only(null) : null;
                });
                return ((t.displayName = `${e}.SlotClone`), t);
              })(e),
              n = m.forwardRef((e, n) => {
                let { children: r, ...i } = e;
                ix(r) && "function" == typeof iv && (r = iv(r._payload));
                let o = m.Children.toArray(r),
                  a = o.find(ik);
                if (a) {
                  let e = a.props.children,
                    r = o.map((t) =>
                      t !== a
                        ? t
                        : m.Children.count(e) > 1
                          ? m.Children.only(null)
                          : m.isValidElement(e)
                            ? e.props.children
                            : null,
                    );
                  return (0, p.jsx)(t, {
                    ...i,
                    ref: n,
                    children: m.isValidElement(e) ? m.cloneElement(e, void 0, r) : null,
                  });
                }
                return (0, p.jsx)(t, { ...i, ref: n, children: r });
              });
            return ((n.displayName = `${e}.Slot`), n);
          })("Slot"),
          iw = Symbol("radix.slottable");
        function ik(e) {
          return (
            m.isValidElement(e) &&
            "function" == typeof e.type &&
            "__radixId" in e.type &&
            e.type.__radixId === iw
          );
        }
        var iS = n(1135);
        let iE = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
          iC = iS.W,
          iT =
            ((s =
              "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"),
            (l = {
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
            }),
            (e) => {
              var t;
              if ((null == l ? void 0 : l.variants) == null)
                return iC(s, null == e ? void 0 : e.class, null == e ? void 0 : e.className);
              let { variants: n, defaultVariants: r } = l,
                i = Object.keys(n).map((t) => {
                  let i = null == e ? void 0 : e[t],
                    o = null == r ? void 0 : r[t];
                  if (null === i) return null;
                  let a = iE(i) || iE(o);
                  return n[t][a];
                }),
                o =
                  e &&
                  Object.entries(e).reduce((e, t) => {
                    let [n, r] = t;
                    return (void 0 === r || (e[n] = r), e);
                  }, {});
              return iC(
                s,
                i,
                null == l
                  ? void 0
                  : null === (t = l.compoundVariants) || void 0 === t
                    ? void 0
                    : t.reduce((e, t) => {
                        let { class: n, className: i, ...a } = t;
                        return Object.entries(a).every((e) => {
                          let [t, n] = e;
                          return Array.isArray(n)
                            ? n.includes({ ...r, ...o }[t])
                            : { ...r, ...o }[t] === n;
                        })
                          ? [...e, n, i]
                          : e;
                      }, []),
                null == e ? void 0 : e.class,
                null == e ? void 0 : e.className,
              );
            }),
          iA = m.forwardRef(({ className: e, variant: t, size: n, asChild: r = !1, ...i }, o) => {
            let a = r ? ib : "button";
            return p.jsx(a, {
              className: (0, ie.cn)(iT({ variant: t, size: n, className: e })),
              ref: o,
              ...i,
            });
          });
        function iP(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
          return function (r) {
            if ((e?.(r), !1 === n || !r.defaultPrevented)) return t?.(r);
          };
        }
        function iD(e, t = []) {
          let n = [],
            r = () => {
              let t = n.map((e) => m.createContext(e));
              return function (n) {
                let r = n?.[e] || t;
                return m.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
              };
            };
          return (
            (r.scopeName = e),
            [
              function (t, r) {
                let i = m.createContext(r),
                  o = n.length;
                n = [...n, r];
                let a = (t) => {
                  let { scope: n, children: r, ...a } = t,
                    s = n?.[e]?.[o] || i,
                    l = m.useMemo(() => a, Object.values(a));
                  return (0, p.jsx)(s.Provider, { value: l, children: r });
                };
                return (
                  (a.displayName = t + "Provider"),
                  [
                    a,
                    function (n, a) {
                      let s = a?.[e]?.[o] || i,
                        l = m.useContext(s);
                      if (l) return l;
                      if (void 0 !== r) return r;
                      throw Error(`\`${n}\` must be used within \`${t}\``);
                    },
                  ]
                );
              },
              (function (...e) {
                let t = e[0];
                if (1 === e.length) return t;
                let n = () => {
                  let n = e.map((e) => ({ useScope: e(), scopeName: e.scopeName }));
                  return function (e) {
                    let r = n.reduce((t, { useScope: n, scopeName: r }) => {
                      let i = n(e)[`__scope${r}`];
                      return { ...t, ...i };
                    }, {});
                    return m.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
                  };
                };
                return ((n.scopeName = t.scopeName), n);
              })(r, ...t),
            ]
          );
        }
        ((iA.displayName = "Button"),
          "undefined" != typeof window && window.document && window.document.createElement);
        var ij = globalThis?.document ? m.useLayoutEffect : () => {},
          iM = g[" useInsertionEffect ".trim().toString()] || ij;
        function iR({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
          let [i, o, a] = (function ({ defaultProp: e, onChange: t }) {
              let [n, r] = m.useState(e),
                i = m.useRef(n),
                o = m.useRef(t);
              return (
                iM(() => {
                  o.current = t;
                }, [t]),
                m.useEffect(() => {
                  i.current !== n && (o.current?.(n), (i.current = n));
                }, [n, i]),
                [n, r, o]
              );
            })({ defaultProp: t, onChange: n }),
            s = void 0 !== e,
            l = s ? e : i;
          {
            let t = m.useRef(void 0 !== e);
            m.useEffect(() => {
              let e = t.current;
              if (e !== s) {
                let t = s ? "controlled" : "uncontrolled";
                console.warn(
                  `${r} is changing from ${e ? "controlled" : "uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
                );
              }
              t.current = s;
            }, [s, r]);
          }
          return [
            l,
            m.useCallback(
              (t) => {
                if (s) {
                  let n = "function" == typeof t ? t(e) : t;
                  n !== e && a.current?.(n);
                } else o(t);
              },
              [s, e, o, a],
            ),
          ];
        }
        Symbol("RADIX:SYNC_STATE");
        var iN = n(962),
          iL = Symbol("radix.slottable");
        function iI(e) {
          return (
            m.isValidElement(e) &&
            "function" == typeof e.type &&
            "__radixId" in e.type &&
            e.type.__radixId === iL
          );
        }
        var iO = [
          "a",
          "button",
          "div",
          "form",
          "h2",
          "h3",
          "img",
          "input",
          "label",
          "li",
          "nav",
          "ol",
          "p",
          "select",
          "span",
          "svg",
          "ul",
        ].reduce((e, t) => {
          let n = (function (e) {
              let t = (function (e) {
                  let t = m.forwardRef((e, t) => {
                    let { children: n, ...r } = e;
                    if (m.isValidElement(n)) {
                      let e, i;
                      let o =
                          (e = Object.getOwnPropertyDescriptor(n.props, "ref")?.get) &&
                          "isReactWarning" in e &&
                          e.isReactWarning
                            ? n.ref
                            : (e = Object.getOwnPropertyDescriptor(n, "ref")?.get) &&
                                "isReactWarning" in e &&
                                e.isReactWarning
                              ? n.props.ref
                              : n.props.ref || n.ref,
                        a = (function (e, t) {
                          let n = { ...t };
                          for (let r in t) {
                            let i = e[r],
                              o = t[r];
                            /^on[A-Z]/.test(r)
                              ? i && o
                                ? (n[r] = (...e) => {
                                    let t = o(...e);
                                    return (i(...e), t);
                                  })
                                : i && (n[r] = i)
                              : "style" === r
                                ? (n[r] = { ...i, ...o })
                                : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "));
                          }
                          return { ...e, ...n };
                        })(r, n.props);
                      return (
                        n.type !== m.Fragment && (a.ref = t ? im(t, o) : o), m.cloneElement(n, a)
                      );
                    }
                    return m.Children.count(n) > 1 ? m.Children.only(null) : null;
                  });
                  return ((t.displayName = `${e}.SlotClone`), t);
                })(e),
                n = m.forwardRef((e, n) => {
                  let { children: r, ...i } = e,
                    o = m.Children.toArray(r),
                    a = o.find(iI);
                  if (a) {
                    let e = a.props.children,
                      r = o.map((t) =>
                        t !== a
                          ? t
                          : m.Children.count(e) > 1
                            ? m.Children.only(null)
                            : m.isValidElement(e)
                              ? e.props.children
                              : null,
                      );
                    return (0, p.jsx)(t, {
                      ...i,
                      ref: n,
                      children: m.isValidElement(e) ? m.cloneElement(e, void 0, r) : null,
                    });
                  }
                  return (0, p.jsx)(t, { ...i, ref: n, children: r });
                });
              return ((n.displayName = `${e}.Slot`), n);
            })(`Primitive.${t}`),
            r = m.forwardRef((e, r) => {
              let { asChild: i, ...o } = e,
                a = i ? n : t;
              return (
                "undefined" != typeof window && (window[Symbol.for("radix-ui")] = !0),
                (0, p.jsx)(a, { ...o, ref: r })
              );
            });
          return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
        }, {});
        function iF(e, t) {
          e && iN.flushSync(() => e.dispatchEvent(t));
        }
        function iV(e) {
          let t = (function (e) {
              let t = m.forwardRef((e, t) => {
                let { children: n, ...r } = e;
                if (m.isValidElement(n)) {
                  let e, i;
                  let o =
                      (e = Object.getOwnPropertyDescriptor(n.props, "ref")?.get) &&
                      "isReactWarning" in e &&
                      e.isReactWarning
                        ? n.ref
                        : (e = Object.getOwnPropertyDescriptor(n, "ref")?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning
                          ? n.props.ref
                          : n.props.ref || n.ref,
                    a = (function (e, t) {
                      let n = { ...t };
                      for (let r in t) {
                        let i = e[r],
                          o = t[r];
                        /^on[A-Z]/.test(r)
                          ? i && o
                            ? (n[r] = (...e) => {
                                let t = o(...e);
                                return (i(...e), t);
                              })
                            : i && (n[r] = i)
                          : "style" === r
                            ? (n[r] = { ...i, ...o })
                            : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "));
                      }
                      return { ...e, ...n };
                    })(r, n.props);
                  return (
                    n.type !== m.Fragment && (a.ref = t ? im(t, o) : o), m.cloneElement(n, a)
                  );
                }
                return m.Children.count(n) > 1 ? m.Children.only(null) : null;
              });
              return ((t.displayName = `${e}.SlotClone`), t);
            })(e),
            n = m.forwardRef((e, n) => {
              let { children: r, ...i } = e,
                o = m.Children.toArray(r),
                a = o.find(iB);
              if (a) {
                let e = a.props.children,
                  r = o.map((t) =>
                    t !== a
                      ? t
                      : m.Children.count(e) > 1
                        ? m.Children.only(null)
                        : m.isValidElement(e)
                          ? e.props.children
                          : null,
                  );
                return (0, p.jsx)(t, {
                  ...i,
                  ref: n,
                  children: m.isValidElement(e) ? m.cloneElement(e, void 0, r) : null,
                });
              }
              return (0, p.jsx)(t, { ...i, ref: n, children: r });
            });
          return ((n.displayName = `${e}.Slot`), n);
        }
        var iq = Symbol("radix.slottable");
        function iB(e) {
          return (
            m.isValidElement(e) &&
            "function" == typeof e.type &&
            "__radixId" in e.type &&
            e.type.__radixId === iq
          );
        }
        function i_(e) {
          let t = e + "CollectionProvider",
            [n, r] = iD(t),
            [i, o] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
            a = (e) => {
              let { scope: t, children: n } = e,
                r = m.useRef(null),
                o = m.useRef(new Map()).current;
              return (0, p.jsx)(i, { scope: t, itemMap: o, collectionRef: r, children: n });
            };
          a.displayName = t;
          let s = e + "CollectionSlot",
            l = iV(s),
            u = m.forwardRef((e, t) => {
              let { scope: n, children: r } = e,
                i = ig(t, o(s, n).collectionRef);
              return (0, p.jsx)(l, { ref: i, children: r });
            });
          u.displayName = s;
          let c = e + "CollectionItemSlot",
            d = "data-radix-collection-item",
            h = iV(c),
            f = m.forwardRef((e, t) => {
              let { scope: n, children: r, ...i } = e,
                a = m.useRef(null),
                s = ig(t, a),
                l = o(c, n);
              return (
                m.useEffect(
                  () => (l.itemMap.set(a, { ref: a, ...i }), () => void l.itemMap.delete(a)),
                ),
                (0, p.jsx)(h, { [d]: "", ref: s, children: r })
              );
            });
          return (
            (f.displayName = c),
            [
              { Provider: a, Slot: u, ItemSlot: f },
              function (t) {
                let n = o(e + "CollectionConsumer", t);
                return m.useCallback(() => {
                  let e = n.collectionRef.current;
                  if (!e) return [];
                  let t = Array.from(e.querySelectorAll(`[${d}]`));
                  return Array.from(n.itemMap.values()).sort(
                    (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
                  );
                }, [n.collectionRef, n.itemMap]);
              },
              r,
            ]
          );
        }
        var iz = m.createContext(void 0);
        function iU(e) {
          let t = m.useContext(iz);
          return e || t || "ltr";
        }
        function iH(e) {
          let t = m.useRef(e);
          return (
            m.useEffect(() => {
              t.current = e;
            }),
            m.useMemo(
              () =>
                (...e) =>
                  t.current?.(...e),
              [],
            )
          );
        }
        var iW = "dismissableLayer.update",
          i$ = m.createContext({
            layers: new Set(),
            layersWithOutsidePointerEventsDisabled: new Set(),
            branches: new Set(),
          }),
          iZ = m.forwardRef((e, t) => {
            let {
                disableOutsidePointerEvents: n = !1,
                onEscapeKeyDown: r,
                onPointerDownOutside: i,
                onFocusOutside: o,
                onInteractOutside: a,
                onDismiss: s,
                ...l
              } = e,
              u = m.useContext(i$),
              [d, h] = m.useState(null),
              f = d?.ownerDocument ?? globalThis?.document,
              [, g] = m.useState({}),
              y = ig(t, (e) => h(e)),
              v = Array.from(u.layers),
              [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
              b = v.indexOf(x),
              w = d ? v.indexOf(d) : -1,
              k = u.layersWithOutsidePointerEventsDisabled.size > 0,
              S = w >= b,
              E = (function (e, t = globalThis?.document) {
                let n = iH(e),
                  r = m.useRef(!1),
                  i = m.useRef(() => {});
                return (
                  m.useEffect(() => {
                    let e = (e) => {
                        if (e.target && !r.current) {
                          let r = function () {
                              iK("dismissableLayer.pointerDownOutside", n, o, { discrete: !0 });
                            },
                            o = { originalEvent: e };
                          "touch" === e.pointerType
                            ? (t.removeEventListener("click", i.current),
                              (i.current = r),
                              t.addEventListener("click", i.current, { once: !0 }))
                            : r();
                        } else t.removeEventListener("click", i.current);
                        r.current = !1;
                      },
                      o = window.setTimeout(() => {
                        t.addEventListener("pointerdown", e);
                      }, 0);
                    return () => {
                      (window.clearTimeout(o),
                        t.removeEventListener("pointerdown", e),
                        t.removeEventListener("click", i.current));
                    };
                  }, [t, n]),
                  { onPointerDownCapture: () => (r.current = !0) }
                );
              })((e) => {
                let t = e.target,
                  n = [...u.branches].some((e) => e.contains(t));
                !S || n || (i?.(e), a?.(e), e.defaultPrevented || s?.());
              }, f),
              C = (function (e, t = globalThis?.document) {
                let n = iH(e),
                  r = m.useRef(!1);
                return (
                  m.useEffect(() => {
                    let e = (e) => {
                      e.target &&
                        !r.current &&
                        iK(
                          "dismissableLayer.focusOutside",
                          n,
                          { originalEvent: e },
                          { discrete: !1 },
                        );
                    };
                    return (
                      t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                    );
                  }, [t, n]),
                  { onFocusCapture: () => (r.current = !0), onBlurCapture: () => (r.current = !1) }
                );
              })((e) => {
                let t = e.target;
                [...u.branches].some((e) => e.contains(t)) ||
                  (o?.(e), a?.(e), e.defaultPrevented || s?.());
              }, f);
            return (
              (function (e, t = globalThis?.document) {
                let n = iH(e);
                m.useEffect(() => {
                  let e = (e) => {
                    "Escape" === e.key && n(e);
                  };
                  return (
                    t.addEventListener("keydown", e, { capture: !0 }),
                    () => t.removeEventListener("keydown", e, { capture: !0 })
                  );
                }, [n, t]);
              })((e) => {
                w !== u.layers.size - 1 ||
                  (r?.(e), !e.defaultPrevented && s && (e.preventDefault(), s()));
              }, f),
              m.useEffect(() => {
                if (d)
                  return (
                    n &&
                      (0 === u.layersWithOutsidePointerEventsDisabled.size &&
                        ((c = f.body.style.pointerEvents), (f.body.style.pointerEvents = "none")),
                      u.layersWithOutsidePointerEventsDisabled.add(d)),
                    u.layers.add(d),
                    iY(),
                    () => {
                      n &&
                        1 === u.layersWithOutsidePointerEventsDisabled.size &&
                        (f.body.style.pointerEvents = c);
                    }
                  );
              }, [d, f, n, u]),
              m.useEffect(
                () => () => {
                  d &&
                    (u.layers.delete(d), u.layersWithOutsidePointerEventsDisabled.delete(d), iY());
                },
                [d, u],
              ),
              m.useEffect(() => {
                let e = () => g({});
                return (
                  document.addEventListener(iW, e), () => document.removeEventListener(iW, e)
                );
              }, []),
              (0, p.jsx)(iO.div, {
                ...l,
                ref: y,
                style: { pointerEvents: k ? (S ? "auto" : "none") : void 0, ...e.style },
                onFocusCapture: iP(e.onFocusCapture, C.onFocusCapture),
                onBlurCapture: iP(e.onBlurCapture, C.onBlurCapture),
                onPointerDownCapture: iP(e.onPointerDownCapture, E.onPointerDownCapture),
              })
            );
          });
        function iY() {
          let e = new CustomEvent(iW);
          document.dispatchEvent(e);
        }
        function iK(e, t, n, { discrete: r }) {
          let i = n.originalEvent.target,
            o = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
          (t && i.addEventListener(e, t, { once: !0 }), r ? iF(i, o) : i.dispatchEvent(o));
        }
        ((iZ.displayName = "DismissableLayer"),
          (m.forwardRef((e, t) => {
            let n = m.useContext(i$),
              r = m.useRef(null),
              i = ig(t, r);
            return (
              m.useEffect(() => {
                let e = r.current;
                if (e)
                  return (
                    n.branches.add(e),
                    () => {
                      n.branches.delete(e);
                    }
                  );
              }, [n.branches]),
              (0, p.jsx)(iO.div, { ...e, ref: i })
            );
          }).displayName = "DismissableLayerBranch"));
        var iG = 0;
        function iX() {
          let e = document.createElement("span");
          return (
            e.setAttribute("data-radix-focus-guard", ""),
            (e.tabIndex = 0),
            (e.style.outline = "none"),
            (e.style.opacity = "0"),
            (e.style.position = "fixed"),
            (e.style.pointerEvents = "none"),
            e
          );
        }
        var iJ = "focusScope.autoFocusOnMount",
          iQ = "focusScope.autoFocusOnUnmount",
          i0 = { bubbles: !1, cancelable: !0 },
          i1 = m.forwardRef((e, t) => {
            let {
                loop: n = !1,
                trapped: r = !1,
                onMountAutoFocus: i,
                onUnmountAutoFocus: o,
                ...a
              } = e,
              [s, l] = m.useState(null),
              u = iH(i),
              c = iH(o),
              d = m.useRef(null),
              h = ig(t, (e) => l(e)),
              f = m.useRef({
                paused: !1,
                pause() {
                  this.paused = !0;
                },
                resume() {
                  this.paused = !1;
                },
              }).current;
            (m.useEffect(() => {
              if (r) {
                let e = function (e) {
                    if (f.paused || !s) return;
                    let t = e.target;
                    s.contains(t) ? (d.current = t) : i4(d.current, { select: !0 });
                  },
                  t = function (e) {
                    if (f.paused || !s) return;
                    let t = e.relatedTarget;
                    null === t || s.contains(t) || i4(d.current, { select: !0 });
                  };
                (document.addEventListener("focusin", e), document.addEventListener("focusout", t));
                let n = new MutationObserver(function (e) {
                  if (document.activeElement === document.body)
                    for (let t of e) t.removedNodes.length > 0 && i4(s);
                });
                return (
                  s && n.observe(s, { childList: !0, subtree: !0 }),
                  () => {
                    (document.removeEventListener("focusin", e),
                      document.removeEventListener("focusout", t),
                      n.disconnect());
                  }
                );
              }
            }, [r, s, f.paused]),
              m.useEffect(() => {
                if (s) {
                  i3.add(f);
                  let e = document.activeElement;
                  if (!s.contains(e)) {
                    let t = new CustomEvent(iJ, i0);
                    (s.addEventListener(iJ, u),
                      s.dispatchEvent(t),
                      t.defaultPrevented ||
                        ((function (e, { select: t = !1 } = {}) {
                          let n = document.activeElement;
                          for (let r of e)
                            if ((i4(r, { select: t }), document.activeElement !== n)) return;
                        })(
                          i2(s).filter((e) => "A" !== e.tagName),
                          { select: !0 },
                        ),
                        document.activeElement === e && i4(s)));
                  }
                  return () => {
                    (s.removeEventListener(iJ, u),
                      setTimeout(() => {
                        let t = new CustomEvent(iQ, i0);
                        (s.addEventListener(iQ, c),
                          s.dispatchEvent(t),
                          t.defaultPrevented || i4(e ?? document.body, { select: !0 }),
                          s.removeEventListener(iQ, c),
                          i3.remove(f));
                      }, 0));
                  };
                }
              }, [s, u, c, f]));
            let g = m.useCallback(
              (e) => {
                if ((!n && !r) || f.paused) return;
                let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
                  i = document.activeElement;
                if (t && i) {
                  let t = e.currentTarget,
                    [r, o] = (function (e) {
                      let t = i2(e);
                      return [i5(t, e), i5(t.reverse(), e)];
                    })(t);
                  r && o
                    ? e.shiftKey || i !== o
                      ? e.shiftKey && i === r && (e.preventDefault(), n && i4(o, { select: !0 }))
                      : (e.preventDefault(), n && i4(r, { select: !0 }))
                    : i === t && e.preventDefault();
                }
              },
              [n, r, f.paused],
            );
            return (0, p.jsx)(iO.div, { tabIndex: -1, ...a, ref: h, onKeyDown: g });
          });
        function i2(e) {
          let t = [],
            n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
              acceptNode: (e) => {
                let t = "INPUT" === e.tagName && "hidden" === e.type;
                return e.disabled || e.hidden || t
                  ? NodeFilter.FILTER_SKIP
                  : e.tabIndex >= 0
                    ? NodeFilter.FILTER_ACCEPT
                    : NodeFilter.FILTER_SKIP;
              },
            });
          for (; n.nextNode(); ) t.push(n.currentNode);
          return t;
        }
        function i5(e, t) {
          for (let n of e)
            if (
              !(function (e, { upTo: t }) {
                if ("hidden" === getComputedStyle(e).visibility) return !0;
                for (; e && (void 0 === t || e !== t); ) {
                  if ("none" === getComputedStyle(e).display) return !0;
                  e = e.parentElement;
                }
                return !1;
              })(n, { upTo: t })
            )
              return n;
        }
        function i4(e, { select: t = !1 } = {}) {
          if (e && e.focus) {
            var n;
            let r = document.activeElement;
            (e.focus({ preventScroll: !0 }),
              e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select());
          }
        }
        i1.displayName = "FocusScope";
        var i3 = (function () {
          let e = [];
          return {
            add(t) {
              let n = e[0];
              (t !== n && n?.pause(), (e = i9(e, t)).unshift(t));
            },
            remove(t) {
              ((e = i9(e, t)), e[0]?.resume());
            },
          };
        })();
        function i9(e, t) {
          let n = [...e],
            r = n.indexOf(t);
          return (-1 !== r && n.splice(r, 1), n);
        }
        var i6 = g[" useId ".trim().toString()] || (() => void 0),
          i7 = 0;
        function i8(e) {
          let [t, n] = m.useState(i6());
          return (
            ij(() => {
              e || n((e) => e ?? String(i7++));
            }, [e]),
            e || (t ? `radix-${t}` : "")
          );
        }
        let oe = ["top", "right", "bottom", "left"],
          ot = Math.min,
          on = Math.max,
          or = Math.round,
          oi = Math.floor,
          oo = (e) => ({ x: e, y: e }),
          oa = { left: "right", right: "left", bottom: "top", top: "bottom" };
        function os(e, t) {
          return "function" == typeof e ? e(t) : e;
        }
        function ol(e) {
          return e.split("-")[0];
        }
        function ou(e) {
          return e.split("-")[1];
        }
        function oc(e) {
          return "x" === e ? "y" : "x";
        }
        function od(e) {
          return "y" === e ? "height" : "width";
        }
        function oh(e) {
          let t = e[0];
          return "t" === t || "b" === t ? "y" : "x";
        }
        function of(e) {
          return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
        }
        let op = ["left", "right"],
          om = ["right", "left"],
          og = ["top", "bottom"],
          oy = ["bottom", "top"];
        function ov(e) {
          let t = ol(e);
          return oa[t] + e.slice(t.length);
        }
        function ox(e) {
          return "number" != typeof e
            ? { top: 0, right: 0, bottom: 0, left: 0, ...e }
            : { top: e, right: e, bottom: e, left: e };
        }
        function ob(e) {
          let { x: t, y: n, width: r, height: i } = e;
          return { width: r, height: i, top: n, left: t, right: t + r, bottom: n + i, x: t, y: n };
        }
        function ow(e, t, n) {
          let r,
            { reference: i, floating: o } = e,
            a = oh(t),
            s = oc(oh(t)),
            l = od(s),
            u = ol(t),
            c = "y" === a,
            d = i.x + i.width / 2 - o.width / 2,
            h = i.y + i.height / 2 - o.height / 2,
            f = i[l] / 2 - o[l] / 2;
          switch (u) {
            case "top":
              r = { x: d, y: i.y - o.height };
              break;
            case "bottom":
              r = { x: d, y: i.y + i.height };
              break;
            case "right":
              r = { x: i.x + i.width, y: h };
              break;
            case "left":
              r = { x: i.x - o.width, y: h };
              break;
            default:
              r = { x: i.x, y: i.y };
          }
          switch (ou(t)) {
            case "start":
              r[s] -= f * (n && c ? -1 : 1);
              break;
            case "end":
              r[s] += f * (n && c ? -1 : 1);
          }
          return r;
        }
        async function ok(e, t) {
          var n;
          void 0 === t && (t = {});
          let { x: r, y: i, platform: o, rects: a, elements: s, strategy: l } = e,
            {
              boundary: u = "clippingAncestors",
              rootBoundary: c = "viewport",
              elementContext: d = "floating",
              altBoundary: h = !1,
              padding: f = 0,
            } = os(t, e),
            p = ox(f),
            m = s[h ? ("floating" === d ? "reference" : "floating") : d],
            g = ob(
              await o.getClippingRect({
                element:
                  null == (n = await (null == o.isElement ? void 0 : o.isElement(m))) || n
                    ? m
                    : m.contextElement ||
                      (await (null == o.getDocumentElement
                        ? void 0
                        : o.getDocumentElement(s.floating))),
                boundary: u,
                rootBoundary: c,
                strategy: l,
              }),
            ),
            y =
              "floating" === d
                ? { x: r, y: i, width: a.floating.width, height: a.floating.height }
                : a.reference,
            v = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(s.floating)),
            x = ((await (null == o.isElement ? void 0 : o.isElement(v))) &&
              (await (null == o.getScale ? void 0 : o.getScale(v)))) || { x: 1, y: 1 },
            b = ob(
              o.convertOffsetParentRelativeRectToViewportRelativeRect
                ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
                    elements: s,
                    rect: y,
                    offsetParent: v,
                    strategy: l,
                  })
                : y,
            );
          return {
            top: (g.top - b.top + p.top) / x.y,
            bottom: (b.bottom - g.bottom + p.bottom) / x.y,
            left: (g.left - b.left + p.left) / x.x,
            right: (b.right - g.right + p.right) / x.x,
          };
        }
        let oS = async (e, t, n) => {
          let {
              placement: r = "bottom",
              strategy: i = "absolute",
              middleware: o = [],
              platform: a,
            } = n,
            s = a.detectOverflow ? a : { ...a, detectOverflow: ok },
            l = await (null == a.isRTL ? void 0 : a.isRTL(t)),
            u = await a.getElementRects({ reference: e, floating: t, strategy: i }),
            { x: c, y: d } = ow(u, r, l),
            h = r,
            f = 0,
            p = {};
          for (let n = 0; n < o.length; n++) {
            let m = o[n];
            if (!m) continue;
            let { name: g, fn: y } = m,
              {
                x: v,
                y: x,
                data: b,
                reset: w,
              } = await y({
                x: c,
                y: d,
                initialPlacement: r,
                placement: h,
                strategy: i,
                middlewareData: p,
                rects: u,
                platform: s,
                elements: { reference: e, floating: t },
              });
            ((c = null != v ? v : c),
              (d = null != x ? x : d),
              (p[g] = { ...p[g], ...b }),
              w &&
                f < 50 &&
                (f++,
                "object" == typeof w &&
                  (w.placement && (h = w.placement),
                  w.rects &&
                    (u =
                      !0 === w.rects
                        ? await a.getElementRects({ reference: e, floating: t, strategy: i })
                        : w.rects),
                  ({ x: c, y: d } = ow(u, h, l))),
                (n = -1)));
          }
          return { x: c, y: d, placement: h, strategy: i, middlewareData: p };
        };
        function oE(e, t) {
          return {
            top: e.top - t.height,
            right: e.right - t.width,
            bottom: e.bottom - t.height,
            left: e.left - t.width,
          };
        }
        function oC(e) {
          return oe.some((t) => e[t] >= 0);
        }
        let oT = new Set(["left", "top"]);
        async function oA(e, t) {
          let { placement: n, platform: r, elements: i } = e,
            o = await (null == r.isRTL ? void 0 : r.isRTL(i.floating)),
            a = ol(n),
            s = ou(n),
            l = "y" === oh(n),
            u = oT.has(a) ? -1 : 1,
            c = o && l ? -1 : 1,
            d = os(t, e),
            {
              mainAxis: h,
              crossAxis: f,
              alignmentAxis: p,
            } = "number" == typeof d
              ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
              : {
                  mainAxis: d.mainAxis || 0,
                  crossAxis: d.crossAxis || 0,
                  alignmentAxis: d.alignmentAxis,
                };
          return (
            s && "number" == typeof p && (f = "end" === s ? -1 * p : p),
            l ? { x: f * c, y: h * u } : { x: h * u, y: f * c }
          );
        }
        function oP() {
          return "undefined" != typeof window;
        }
        function oD(e) {
          return oR(e) ? (e.nodeName || "").toLowerCase() : "#document";
        }
        function oj(e) {
          var t;
          return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
        }
        function oM(e) {
          var t;
          return null == (t = (oR(e) ? e.ownerDocument : e.document) || window.document)
            ? void 0
            : t.documentElement;
        }
        function oR(e) {
          return !!oP() && (e instanceof Node || e instanceof oj(e).Node);
        }
        function oN(e) {
          return !!oP() && (e instanceof Element || e instanceof oj(e).Element);
        }
        function oL(e) {
          return !!oP() && (e instanceof HTMLElement || e instanceof oj(e).HTMLElement);
        }
        function oI(e) {
          return (
            !!oP() &&
            "undefined" != typeof ShadowRoot &&
            (e instanceof ShadowRoot || e instanceof oj(e).ShadowRoot)
          );
        }
        function oO(e) {
          let { overflow: t, overflowX: n, overflowY: r, display: i } = oH(e);
          return (
            /auto|scroll|overlay|hidden|clip/.test(t + r + n) && "inline" !== i && "contents" !== i
          );
        }
        function oF(e) {
          try {
            if (e.matches(":popover-open")) return !0;
          } catch (e) {}
          try {
            return e.matches(":modal");
          } catch (e) {
            return !1;
          }
        }
        let oV = /transform|translate|scale|rotate|perspective|filter/,
          oq = /paint|layout|strict|content/,
          oB = (e) => !!e && "none" !== e;
        function o_(e) {
          let t = oN(e) ? oH(e) : e;
          return (
            oB(t.transform) ||
            oB(t.translate) ||
            oB(t.scale) ||
            oB(t.rotate) ||
            oB(t.perspective) ||
            (!oz() && (oB(t.backdropFilter) || oB(t.filter))) ||
            oV.test(t.willChange || "") ||
            oq.test(t.contain || "")
          );
        }
        function oz() {
          return (
            null == r &&
              (r =
                "undefined" != typeof CSS &&
                CSS.supports &&
                CSS.supports("-webkit-backdrop-filter", "none")),
            r
          );
        }
        function oU(e) {
          return /^(html|body|#document)$/.test(oD(e));
        }
        function oH(e) {
          return oj(e).getComputedStyle(e);
        }
        function oW(e) {
          return oN(e)
            ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
            : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
        }
        function o$(e) {
          if ("html" === oD(e)) return e;
          let t = e.assignedSlot || e.parentNode || (oI(e) && e.host) || oM(e);
          return oI(t) ? t.host : t;
        }
        function oZ(e, t, n) {
          var r;
          (void 0 === t && (t = []), void 0 === n && (n = !0));
          let i = (function e(t) {
              let n = o$(t);
              return oU(n)
                ? t.ownerDocument
                  ? t.ownerDocument.body
                  : t.body
                : oL(n) && oO(n)
                  ? n
                  : e(n);
            })(e),
            o = i === (null == (r = e.ownerDocument) ? void 0 : r.body),
            a = oj(i);
          if (!o) return t.concat(i, oZ(i, [], n));
          {
            let e = oY(a);
            return t.concat(a, a.visualViewport || [], oO(i) ? i : [], e && n ? oZ(e) : []);
          }
        }
        function oY(e) {
          return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
        }
        function oK(e) {
          let t = oH(e),
            n = parseFloat(t.width) || 0,
            r = parseFloat(t.height) || 0,
            i = oL(e),
            o = i ? e.offsetWidth : n,
            a = i ? e.offsetHeight : r,
            s = or(n) !== o || or(r) !== a;
          return (s && ((n = o), (r = a)), { width: n, height: r, $: s });
        }
        function oG(e) {
          return oN(e) ? e : e.contextElement;
        }
        function oX(e) {
          let t = oG(e);
          if (!oL(t)) return oo(1);
          let n = t.getBoundingClientRect(),
            { width: r, height: i, $: o } = oK(t),
            a = (o ? or(n.width) : n.width) / r,
            s = (o ? or(n.height) : n.height) / i;
          return (
            (a && Number.isFinite(a)) || (a = 1),
            (s && Number.isFinite(s)) || (s = 1),
            { x: a, y: s }
          );
        }
        let oJ = oo(0);
        function oQ(e) {
          let t = oj(e);
          return oz() && t.visualViewport
            ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }
            : oJ;
        }
        function o0(e, t, n, r) {
          var i;
          (void 0 === t && (t = !1), void 0 === n && (n = !1));
          let o = e.getBoundingClientRect(),
            a = oG(e),
            s = oo(1);
          t && (r ? oN(r) && (s = oX(r)) : (s = oX(e)));
          let l = (void 0 === (i = n) && (i = !1), r && (!i || r === oj(a)) && i) ? oQ(a) : oo(0),
            u = (o.left + l.x) / s.x,
            c = (o.top + l.y) / s.y,
            d = o.width / s.x,
            h = o.height / s.y;
          if (a) {
            let e = oj(a),
              t = r && oN(r) ? oj(r) : r,
              n = e,
              i = oY(n);
            for (; i && r && t !== n; ) {
              let e = oX(i),
                t = i.getBoundingClientRect(),
                r = oH(i),
                o = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
                a = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
              ((u *= e.x),
                (c *= e.y),
                (d *= e.x),
                (h *= e.y),
                (u += o),
                (c += a),
                (i = oY((n = oj(i)))));
            }
          }
          return ob({ width: d, height: h, x: u, y: c });
        }
        function o1(e, t) {
          let n = oW(e).scrollLeft;
          return t ? t.left + n : o0(oM(e)).left + n;
        }
        function o2(e, t) {
          let n = e.getBoundingClientRect();
          return { x: n.left + t.scrollLeft - o1(e, n), y: n.top + t.scrollTop };
        }
        function o5(e, t, n) {
          let r;
          if ("viewport" === t)
            r = (function (e, t) {
              let n = oj(e),
                r = oM(e),
                i = n.visualViewport,
                o = r.clientWidth,
                a = r.clientHeight,
                s = 0,
                l = 0;
              if (i) {
                ((o = i.width), (a = i.height));
                let e = oz();
                (!e || (e && "fixed" === t)) && ((s = i.offsetLeft), (l = i.offsetTop));
              }
              let u = o1(r);
              if (u <= 0) {
                let e = r.ownerDocument,
                  t = e.body,
                  n = getComputedStyle(t),
                  i =
                    ("CSS1Compat" === e.compatMode &&
                      parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
                    0,
                  a = Math.abs(r.clientWidth - t.clientWidth - i);
                a <= 25 && (o -= a);
              } else u <= 25 && (o += u);
              return { width: o, height: a, x: s, y: l };
            })(e, n);
          else if ("document" === t)
            r = (function (e) {
              let t = oM(e),
                n = oW(e),
                r = e.ownerDocument.body,
                i = on(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
                o = on(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight),
                a = -n.scrollLeft + o1(e),
                s = -n.scrollTop;
              return (
                "rtl" === oH(r).direction && (a += on(t.clientWidth, r.clientWidth) - i),
                { width: i, height: o, x: a, y: s }
              );
            })(oM(e));
          else if (oN(t))
            r = (function (e, t) {
              let n = o0(e, !0, "fixed" === t),
                r = n.top + e.clientTop,
                i = n.left + e.clientLeft,
                o = oL(e) ? oX(e) : oo(1),
                a = e.clientWidth * o.x;
              return { width: a, height: e.clientHeight * o.y, x: i * o.x, y: r * o.y };
            })(t, n);
          else {
            let n = oQ(e);
            r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
          }
          return ob(r);
        }
        function o4(e) {
          return "static" === oH(e).position;
        }
        function o3(e, t) {
          if (!oL(e) || "fixed" === oH(e).position) return null;
          if (t) return t(e);
          let n = e.offsetParent;
          return (oM(e) === n && (n = n.ownerDocument.body), n);
        }
        function o9(e, t) {
          var n;
          let r = oj(e);
          if (oF(e)) return r;
          if (!oL(e)) {
            let t = o$(e);
            for (; t && !oU(t); ) {
              if (oN(t) && !o4(t)) return t;
              t = o$(t);
            }
            return r;
          }
          let i = o3(e, t);
          for (; i && ((n = i), /^(table|td|th)$/.test(oD(n))) && o4(i); ) i = o3(i, t);
          return i && oU(i) && o4(i) && !o_(i)
            ? r
            : i ||
                (function (e) {
                  let t = o$(e);
                  for (; oL(t) && !oU(t); ) {
                    if (o_(t)) return t;
                    if (oF(t)) break;
                    t = o$(t);
                  }
                  return null;
                })(e) ||
                r;
        }
        let o6 = async function (e) {
            let t = this.getOffsetParent || o9,
              n = this.getDimensions,
              r = await n(e.floating);
            return {
              reference: (function (e, t, n) {
                let r = oL(t),
                  i = oM(t),
                  o = "fixed" === n,
                  a = o0(e, !0, o, t),
                  s = { scrollLeft: 0, scrollTop: 0 },
                  l = oo(0);
                if (r || (!r && !o)) {
                  if ((("body" !== oD(t) || oO(i)) && (s = oW(t)), r)) {
                    let e = o0(t, !0, o, t);
                    ((l.x = e.x + t.clientLeft), (l.y = e.y + t.clientTop));
                  } else i && (l.x = o1(i));
                }
                o && !r && i && (l.x = o1(i));
                let u = !i || r || o ? oo(0) : o2(i, s);
                return {
                  x: a.left + s.scrollLeft - l.x - u.x,
                  y: a.top + s.scrollTop - l.y - u.y,
                  width: a.width,
                  height: a.height,
                };
              })(e.reference, await t(e.floating), e.strategy),
              floating: { x: 0, y: 0, width: r.width, height: r.height },
            };
          },
          o7 = {
            convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
              let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
                o = "fixed" === i,
                a = oM(r),
                s = !!t && oF(t.floating);
              if (r === a || (s && o)) return n;
              let l = { scrollLeft: 0, scrollTop: 0 },
                u = oo(1),
                c = oo(0),
                d = oL(r);
              if ((d || (!d && !o)) && (("body" !== oD(r) || oO(a)) && (l = oW(r)), d)) {
                let e = o0(r);
                ((u = oX(r)), (c.x = e.x + r.clientLeft), (c.y = e.y + r.clientTop));
              }
              let h = !a || d || o ? oo(0) : o2(a, l);
              return {
                width: n.width * u.x,
                height: n.height * u.y,
                x: n.x * u.x - l.scrollLeft * u.x + c.x + h.x,
                y: n.y * u.y - l.scrollTop * u.y + c.y + h.y,
              };
            },
            getDocumentElement: oM,
            getClippingRect: function (e) {
              let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
                o = [
                  ...("clippingAncestors" === n
                    ? oF(t)
                      ? []
                      : (function (e, t) {
                          let n = t.get(e);
                          if (n) return n;
                          let r = oZ(e, [], !1).filter((e) => oN(e) && "body" !== oD(e)),
                            i = null,
                            o = "fixed" === oH(e).position,
                            a = o ? o$(e) : e;
                          for (; oN(a) && !oU(a); ) {
                            let t = oH(a),
                              n = o_(a);
                            (n || "fixed" !== t.position || (i = null),
                              (
                                o
                                  ? n || i
                                  : !(
                                      (!n &&
                                        "static" === t.position &&
                                        i &&
                                        ("absolute" === i.position || "fixed" === i.position)) ||
                                      (oO(a) &&
                                        !n &&
                                        (function e(t, n) {
                                          let r = o$(t);
                                          return (
                                            !(r === n || !oN(r) || oU(r)) &&
                                            ("fixed" === oH(r).position || e(r, n))
                                          );
                                        })(e, a))
                                    )
                              )
                                ? (i = t)
                                : (r = r.filter((e) => e !== a)),
                              (a = o$(a)));
                          }
                          return (t.set(e, r), r);
                        })(t, this._c)
                    : [].concat(n)),
                  r,
                ],
                a = o5(t, o[0], i),
                s = a.top,
                l = a.right,
                u = a.bottom,
                c = a.left;
              for (let e = 1; e < o.length; e++) {
                let n = o5(t, o[e], i);
                ((s = on(n.top, s)),
                  (l = ot(n.right, l)),
                  (u = ot(n.bottom, u)),
                  (c = on(n.left, c)));
              }
              return { width: l - c, height: u - s, x: c, y: s };
            },
            getOffsetParent: o9,
            getElementRects: o6,
            getClientRects: function (e) {
              return Array.from(e.getClientRects());
            },
            getDimensions: function (e) {
              let { width: t, height: n } = oK(e);
              return { width: t, height: n };
            },
            getScale: oX,
            isElement: oN,
            isRTL: function (e) {
              return "rtl" === oH(e).direction;
            },
          };
        function o8(e, t) {
          return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
        }
        let ae = (e) => ({
            name: "arrow",
            options: e,
            async fn(t) {
              let {
                  x: n,
                  y: r,
                  placement: i,
                  rects: o,
                  platform: a,
                  elements: s,
                  middlewareData: l,
                } = t,
                { element: u, padding: c = 0 } = os(e, t) || {};
              if (null == u) return {};
              let d = ox(c),
                h = { x: n, y: r },
                f = oc(oh(i)),
                p = od(f),
                m = await a.getDimensions(u),
                g = "y" === f,
                y = g ? "clientHeight" : "clientWidth",
                v = o.reference[p] + o.reference[f] - h[f] - o.floating[p],
                x = h[f] - o.reference[f],
                b = await (null == a.getOffsetParent ? void 0 : a.getOffsetParent(u)),
                w = b ? b[y] : 0;
              (w && (await (null == a.isElement ? void 0 : a.isElement(b)))) ||
                (w = s.floating[y] || o.floating[p]);
              let k = w / 2 - m[p] / 2 - 1,
                S = ot(d[g ? "top" : "left"], k),
                E = ot(d[g ? "bottom" : "right"], k),
                C = w - m[p] - E,
                T = w / 2 - m[p] / 2 + (v / 2 - x / 2),
                A = on(S, ot(T, C)),
                P =
                  !l.arrow &&
                  null != ou(i) &&
                  T !== A &&
                  o.reference[p] / 2 - (T < S ? S : E) - m[p] / 2 < 0,
                D = P ? (T < S ? T - S : T - C) : 0;
              return {
                [f]: h[f] + D,
                data: { [f]: A, centerOffset: T - A - D, ...(P && { alignmentOffset: D }) },
                reset: P,
              };
            },
          }),
          at = (e, t, n) => {
            let r = new Map(),
              i = { platform: o7, ...n },
              o = { ...i.platform, _c: r };
            return oS(e, t, { ...i, platform: o });
          };
        var an = "undefined" != typeof document ? m.useLayoutEffect : function () {};
        function ar(e, t) {
          let n, r, i;
          if (e === t) return !0;
          if (typeof e != typeof t) return !1;
          if ("function" == typeof e && e.toString() === t.toString()) return !0;
          if (e && t && "object" == typeof e) {
            if (Array.isArray(e)) {
              if ((n = e.length) !== t.length) return !1;
              for (r = n; 0 != r--; ) if (!ar(e[r], t[r])) return !1;
              return !0;
            }
            if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
            for (r = n; 0 != r--; ) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
            for (r = n; 0 != r--; ) {
              let n = i[r];
              if (("_owner" !== n || !e.$$typeof) && !ar(e[n], t[n])) return !1;
            }
            return !0;
          }
          return e != e && t != t;
        }
        function ai(e) {
          return "undefined" == typeof window
            ? 1
            : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
        }
        function ao(e, t) {
          let n = ai(e);
          return Math.round(t * n) / n;
        }
        function aa(e) {
          let t = m.useRef(e);
          return (
            an(() => {
              t.current = e;
            }),
            t
          );
        }
        let as = (e) => ({
            name: "arrow",
            options: e,
            fn(t) {
              let { element: n, padding: r } = "function" == typeof e ? e(t) : e;
              return n && {}.hasOwnProperty.call(n, "current")
                ? null != n.current
                  ? ae({ element: n.current, padding: r }).fn(t)
                  : {}
                : n
                  ? ae({ element: n, padding: r }).fn(t)
                  : {};
            },
          }),
          al = (e, t) => {
            let n = (function (e) {
              return (
                void 0 === e && (e = 0),
                {
                  name: "offset",
                  options: e,
                  async fn(t) {
                    var n, r;
                    let { x: i, y: o, placement: a, middlewareData: s } = t,
                      l = await oA(t, e);
                    return a === (null == (n = s.offset) ? void 0 : n.placement) &&
                      null != (r = s.arrow) &&
                      r.alignmentOffset
                      ? {}
                      : { x: i + l.x, y: o + l.y, data: { ...l, placement: a } };
                  },
                }
              );
            })(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          },
          au = (e, t) => {
            let n = (function (e) {
              return (
                void 0 === e && (e = {}),
                {
                  name: "shift",
                  options: e,
                  async fn(t) {
                    let { x: n, y: r, placement: i, platform: o } = t,
                      {
                        mainAxis: a = !0,
                        crossAxis: s = !1,
                        limiter: l = {
                          fn: (e) => {
                            let { x: t, y: n } = e;
                            return { x: t, y: n };
                          },
                        },
                        ...u
                      } = os(e, t),
                      c = { x: n, y: r },
                      d = await o.detectOverflow(t, u),
                      h = oh(ol(i)),
                      f = oc(h),
                      p = c[f],
                      m = c[h];
                    if (a) {
                      let e = "y" === f ? "top" : "left",
                        t = "y" === f ? "bottom" : "right",
                        n = p + d[e],
                        r = p - d[t];
                      p = on(n, ot(p, r));
                    }
                    if (s) {
                      let e = "y" === h ? "top" : "left",
                        t = "y" === h ? "bottom" : "right",
                        n = m + d[e],
                        r = m - d[t];
                      m = on(n, ot(m, r));
                    }
                    let g = l.fn({ ...t, [f]: p, [h]: m });
                    return { ...g, data: { x: g.x - n, y: g.y - r, enabled: { [f]: a, [h]: s } } };
                  },
                }
              );
            })(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          },
          ac = (e, t) => ({
            fn: (function (e) {
              return (
                void 0 === e && (e = {}),
                {
                  options: e,
                  fn(t) {
                    let { x: n, y: r, placement: i, rects: o, middlewareData: a } = t,
                      { offset: s = 0, mainAxis: l = !0, crossAxis: u = !0 } = os(e, t),
                      c = { x: n, y: r },
                      d = oh(i),
                      h = oc(d),
                      f = c[h],
                      p = c[d],
                      m = os(s, t),
                      g =
                        "number" == typeof m
                          ? { mainAxis: m, crossAxis: 0 }
                          : { mainAxis: 0, crossAxis: 0, ...m };
                    if (l) {
                      let e = "y" === h ? "height" : "width",
                        t = o.reference[h] - o.floating[e] + g.mainAxis,
                        n = o.reference[h] + o.reference[e] - g.mainAxis;
                      f < t ? (f = t) : f > n && (f = n);
                    }
                    if (u) {
                      var y, v;
                      let e = "y" === h ? "width" : "height",
                        t = oT.has(ol(i)),
                        n =
                          o.reference[d] -
                          o.floating[e] +
                          ((t && (null == (y = a.offset) ? void 0 : y[d])) || 0) +
                          (t ? 0 : g.crossAxis),
                        r =
                          o.reference[d] +
                          o.reference[e] +
                          (t ? 0 : (null == (v = a.offset) ? void 0 : v[d]) || 0) -
                          (t ? g.crossAxis : 0);
                      p < n ? (p = n) : p > r && (p = r);
                    }
                    return { [h]: f, [d]: p };
                  },
                }
              );
            })(e).fn,
            options: [e, t],
          }),
          ad = (e, t) => {
            let n = (function (e) {
              return (
                void 0 === e && (e = {}),
                {
                  name: "flip",
                  options: e,
                  async fn(t) {
                    var n, r, i, o, a;
                    let {
                        placement: s,
                        middlewareData: l,
                        rects: u,
                        initialPlacement: c,
                        platform: d,
                        elements: h,
                      } = t,
                      {
                        mainAxis: f = !0,
                        crossAxis: p = !0,
                        fallbackPlacements: m,
                        fallbackStrategy: g = "bestFit",
                        fallbackAxisSideDirection: y = "none",
                        flipAlignment: v = !0,
                        ...x
                      } = os(e, t);
                    if (null != (n = l.arrow) && n.alignmentOffset) return {};
                    let b = ol(s),
                      w = oh(c),
                      k = ol(c) === c,
                      S = await (null == d.isRTL ? void 0 : d.isRTL(h.floating)),
                      E =
                        m ||
                        (k || !v
                          ? [ov(c)]
                          : (function (e) {
                              let t = ov(e);
                              return [of(e), t, of(t)];
                            })(c)),
                      C = "none" !== y;
                    !m &&
                      C &&
                      E.push(
                        ...(function (e, t, n, r) {
                          let i = ou(e),
                            o = (function (e, t, n) {
                              switch (e) {
                                case "top":
                                case "bottom":
                                  if (n) return t ? om : op;
                                  return t ? op : om;
                                case "left":
                                case "right":
                                  return t ? og : oy;
                                default:
                                  return [];
                              }
                            })(ol(e), "start" === n, r);
                          return (
                            i && ((o = o.map((e) => e + "-" + i)), t && (o = o.concat(o.map(of)))),
                            o
                          );
                        })(c, v, y, S),
                      );
                    let T = [c, ...E],
                      A = await d.detectOverflow(t, x),
                      P = [],
                      D = (null == (r = l.flip) ? void 0 : r.overflows) || [];
                    if ((f && P.push(A[b]), p)) {
                      let e = (function (e, t, n) {
                        void 0 === n && (n = !1);
                        let r = ou(e),
                          i = oc(oh(e)),
                          o = od(i),
                          a =
                            "x" === i
                              ? r === (n ? "end" : "start")
                                ? "right"
                                : "left"
                              : "start" === r
                                ? "bottom"
                                : "top";
                        return (t.reference[o] > t.floating[o] && (a = ov(a)), [a, ov(a)]);
                      })(s, u, S);
                      P.push(A[e[0]], A[e[1]]);
                    }
                    if (((D = [...D, { placement: s, overflows: P }]), !P.every((e) => e <= 0))) {
                      let e = ((null == (i = l.flip) ? void 0 : i.index) || 0) + 1,
                        t = T[e];
                      if (
                        t &&
                        (!("alignment" === p && w !== oh(t)) ||
                          D.every((e) => oh(e.placement) !== w || e.overflows[0] > 0))
                      )
                        return { data: { index: e, overflows: D }, reset: { placement: t } };
                      let n =
                        null ==
                        (o = D.filter((e) => e.overflows[0] <= 0).sort(
                          (e, t) => e.overflows[1] - t.overflows[1],
                        )[0])
                          ? void 0
                          : o.placement;
                      if (!n)
                        switch (g) {
                          case "bestFit": {
                            let e =
                              null ==
                              (a = D.filter((e) => {
                                if (C) {
                                  let t = oh(e.placement);
                                  return t === w || "y" === t;
                                }
                                return !0;
                              })
                                .map((e) => [
                                  e.placement,
                                  e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0),
                                ])
                                .sort((e, t) => e[1] - t[1])[0])
                                ? void 0
                                : a[0];
                            e && (n = e);
                            break;
                          }
                          case "initialPlacement":
                            n = c;
                        }
                      if (s !== n) return { reset: { placement: n } };
                    }
                    return {};
                  },
                }
              );
            })(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          },
          ah = (e, t) => {
            let n = (function (e) {
              return (
                void 0 === e && (e = {}),
                {
                  name: "size",
                  options: e,
                  async fn(t) {
                    var n, r;
                    let i, o;
                    let { placement: a, rects: s, platform: l, elements: u } = t,
                      { apply: c = () => {}, ...d } = os(e, t),
                      h = await l.detectOverflow(t, d),
                      f = ol(a),
                      p = ou(a),
                      m = "y" === oh(a),
                      { width: g, height: y } = s.floating;
                    "top" === f || "bottom" === f
                      ? ((i = f),
                        (o =
                          p ===
                          ((await (null == l.isRTL ? void 0 : l.isRTL(u.floating)))
                            ? "start"
                            : "end")
                            ? "left"
                            : "right"))
                      : ((o = f), (i = "end" === p ? "top" : "bottom"));
                    let v = y - h.top - h.bottom,
                      x = g - h.left - h.right,
                      b = ot(y - h[i], v),
                      w = ot(g - h[o], x),
                      k = !t.middlewareData.shift,
                      S = b,
                      E = w;
                    if (
                      (null != (n = t.middlewareData.shift) && n.enabled.x && (E = x),
                      null != (r = t.middlewareData.shift) && r.enabled.y && (S = v),
                      k && !p)
                    ) {
                      let e = on(h.left, 0),
                        t = on(h.right, 0),
                        n = on(h.top, 0),
                        r = on(h.bottom, 0);
                      m
                        ? (E = g - 2 * (0 !== e || 0 !== t ? e + t : on(h.left, h.right)))
                        : (S = y - 2 * (0 !== n || 0 !== r ? n + r : on(h.top, h.bottom)));
                    }
                    await c({ ...t, availableWidth: E, availableHeight: S });
                    let C = await l.getDimensions(u.floating);
                    return g !== C.width || y !== C.height ? { reset: { rects: !0 } } : {};
                  },
                }
              );
            })(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          },
          af = (e, t) => {
            let n = (function (e) {
              return (
                void 0 === e && (e = {}),
                {
                  name: "hide",
                  options: e,
                  async fn(t) {
                    let { rects: n, platform: r } = t,
                      { strategy: i = "referenceHidden", ...o } = os(e, t);
                    switch (i) {
                      case "referenceHidden": {
                        let e = oE(
                          await r.detectOverflow(t, { ...o, elementContext: "reference" }),
                          n.reference,
                        );
                        return { data: { referenceHiddenOffsets: e, referenceHidden: oC(e) } };
                      }
                      case "escaped": {
                        let e = oE(
                          await r.detectOverflow(t, { ...o, altBoundary: !0 }),
                          n.floating,
                        );
                        return { data: { escapedOffsets: e, escaped: oC(e) } };
                      }
                      default:
                        return {};
                    }
                  },
                }
              );
            })(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          },
          ap = (e, t) => {
            let n = as(e);
            return { name: n.name, fn: n.fn, options: [e, t] };
          };
        var am = m.forwardRef((e, t) => {
          let { children: n, width: r = 10, height: i = 5, ...o } = e;
          return (0, p.jsx)(iO.svg, {
            ...o,
            ref: t,
            width: r,
            height: i,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? n : (0, p.jsx)("polygon", { points: "0,0 30,0 15,10" }),
          });
        });
        am.displayName = "Arrow";
        var ag = "Popper",
          [ay, av] = iD(ag),
          [ax, ab] = ay(ag),
          aw = (e) => {
            let { __scopePopper: t, children: n } = e,
              [r, i] = m.useState(null);
            return (0, p.jsx)(ax, { scope: t, anchor: r, onAnchorChange: i, children: n });
          };
        aw.displayName = ag;
        var ak = "PopperAnchor",
          aS = m.forwardRef((e, t) => {
            let { __scopePopper: n, virtualRef: r, ...i } = e,
              o = ab(ak, n),
              a = m.useRef(null),
              s = ig(t, a),
              l = m.useRef(null);
            return (
              m.useEffect(() => {
                let e = l.current;
                ((l.current = r?.current || a.current),
                  e !== l.current && o.onAnchorChange(l.current));
              }),
              r ? null : (0, p.jsx)(iO.div, { ...i, ref: s })
            );
          });
        aS.displayName = ak;
        var aE = "PopperContent",
          [aC, aT] = ay(aE),
          aA = m.forwardRef((e, t) => {
            let {
                __scopePopper: n,
                side: r = "bottom",
                sideOffset: i = 0,
                align: o = "center",
                alignOffset: a = 0,
                arrowPadding: s = 0,
                avoidCollisions: l = !0,
                collisionBoundary: u = [],
                collisionPadding: c = 0,
                sticky: d = "partial",
                hideWhenDetached: h = !1,
                updatePositionStrategy: f = "optimized",
                onPlaced: g,
                ...y
              } = e,
              v = ab(aE, n),
              [x, b] = m.useState(null),
              w = ig(t, (e) => b(e)),
              [k, S] = m.useState(null),
              E = (function (e) {
                let [t, n] = m.useState(void 0);
                return (
                  ij(() => {
                    if (e) {
                      n({ width: e.offsetWidth, height: e.offsetHeight });
                      let t = new ResizeObserver((t) => {
                        let r, i;
                        if (!Array.isArray(t) || !t.length) return;
                        let o = t[0];
                        if ("borderBoxSize" in o) {
                          let e = o.borderBoxSize,
                            t = Array.isArray(e) ? e[0] : e;
                          ((r = t.inlineSize), (i = t.blockSize));
                        } else ((r = e.offsetWidth), (i = e.offsetHeight));
                        n({ width: r, height: i });
                      });
                      return (t.observe(e, { box: "border-box" }), () => t.unobserve(e));
                    }
                    n(void 0);
                  }, [e]),
                  t
                );
              })(k),
              C = E?.width ?? 0,
              T = E?.height ?? 0,
              A = "number" == typeof c ? c : { top: 0, right: 0, bottom: 0, left: 0, ...c },
              P = Array.isArray(u) ? u : [u],
              D = P.length > 0,
              j = { padding: A, boundary: P.filter(aM), altBoundary: D },
              {
                refs: M,
                floatingStyles: R,
                placement: N,
                isPositioned: L,
                middlewareData: I,
              } = (function (e) {
                void 0 === e && (e = {});
                let {
                    placement: t = "bottom",
                    strategy: n = "absolute",
                    middleware: r = [],
                    platform: i,
                    elements: { reference: o, floating: a } = {},
                    transform: s = !0,
                    whileElementsMounted: l,
                    open: u,
                  } = e,
                  [c, d] = m.useState({
                    x: 0,
                    y: 0,
                    strategy: n,
                    placement: t,
                    middlewareData: {},
                    isPositioned: !1,
                  }),
                  [h, f] = m.useState(r);
                ar(h, r) || f(r);
                let [p, g] = m.useState(null),
                  [y, v] = m.useState(null),
                  x = m.useCallback((e) => {
                    e !== S.current && ((S.current = e), g(e));
                  }, []),
                  b = m.useCallback((e) => {
                    e !== E.current && ((E.current = e), v(e));
                  }, []),
                  w = o || p,
                  k = a || y,
                  S = m.useRef(null),
                  E = m.useRef(null),
                  C = m.useRef(c),
                  T = null != l,
                  A = aa(l),
                  P = aa(i),
                  D = aa(u),
                  j = m.useCallback(() => {
                    if (!S.current || !E.current) return;
                    let e = { placement: t, strategy: n, middleware: h };
                    (P.current && (e.platform = P.current),
                      at(S.current, E.current, e).then((e) => {
                        let t = { ...e, isPositioned: !1 !== D.current };
                        M.current &&
                          !ar(C.current, t) &&
                          ((C.current = t),
                          iN.flushSync(() => {
                            d(t);
                          }));
                      }));
                  }, [h, t, n, P, D]);
                an(() => {
                  !1 === u &&
                    C.current.isPositioned &&
                    ((C.current.isPositioned = !1), d((e) => ({ ...e, isPositioned: !1 })));
                }, [u]);
                let M = m.useRef(!1);
                (an(
                  () => (
                    (M.current = !0),
                    () => {
                      M.current = !1;
                    }
                  ),
                  [],
                ),
                  an(() => {
                    if ((w && (S.current = w), k && (E.current = k), w && k)) {
                      if (A.current) return A.current(w, k, j);
                      j();
                    }
                  }, [w, k, j, A, T]));
                let R = m.useMemo(
                    () => ({ reference: S, floating: E, setReference: x, setFloating: b }),
                    [x, b],
                  ),
                  N = m.useMemo(() => ({ reference: w, floating: k }), [w, k]),
                  L = m.useMemo(() => {
                    let e = { position: n, left: 0, top: 0 };
                    if (!N.floating) return e;
                    let t = ao(N.floating, c.x),
                      r = ao(N.floating, c.y);
                    return s
                      ? {
                          ...e,
                          transform: "translate(" + t + "px, " + r + "px)",
                          ...(ai(N.floating) >= 1.5 && { willChange: "transform" }),
                        }
                      : { position: n, left: t, top: r };
                  }, [n, s, N.floating, c.x, c.y]);
                return m.useMemo(
                  () => ({ ...c, update: j, refs: R, elements: N, floatingStyles: L }),
                  [c, j, R, N, L],
                );
              })({
                strategy: "fixed",
                placement: r + ("center" !== o ? "-" + o : ""),
                whileElementsMounted: (...e) =>
                  (function (e, t, n, r) {
                    let i;
                    void 0 === r && (r = {});
                    let {
                        ancestorScroll: o = !0,
                        ancestorResize: a = !0,
                        elementResize: s = "function" == typeof ResizeObserver,
                        layoutShift: l = "function" == typeof IntersectionObserver,
                        animationFrame: u = !1,
                      } = r,
                      c = oG(e),
                      d = o || a ? [...(c ? oZ(c) : []), ...(t ? oZ(t) : [])] : [];
                    d.forEach((e) => {
                      (o && e.addEventListener("scroll", n, { passive: !0 }),
                        a && e.addEventListener("resize", n));
                    });
                    let h =
                        c && l
                          ? (function (e, t) {
                              let n,
                                r = null,
                                i = oM(e);
                              function o() {
                                var e;
                                (clearTimeout(n), null == (e = r) || e.disconnect(), (r = null));
                              }
                              return (
                                (function a(s, l) {
                                  (void 0 === s && (s = !1), void 0 === l && (l = 1), o());
                                  let u = e.getBoundingClientRect(),
                                    { left: c, top: d, width: h, height: f } = u;
                                  if ((s || t(), !h || !f)) return;
                                  let p = oi(d),
                                    m = oi(i.clientWidth - (c + h)),
                                    g = {
                                      rootMargin:
                                        -p +
                                        "px " +
                                        -m +
                                        "px " +
                                        -oi(i.clientHeight - (d + f)) +
                                        "px " +
                                        -oi(c) +
                                        "px",
                                      threshold: on(0, ot(1, l)) || 1,
                                    },
                                    y = !0;
                                  function v(t) {
                                    let r = t[0].intersectionRatio;
                                    if (r !== l) {
                                      if (!y) return a();
                                      r
                                        ? a(!1, r)
                                        : (n = setTimeout(() => {
                                            a(!1, 1e-7);
                                          }, 1e3));
                                    }
                                    (1 !== r || o8(u, e.getBoundingClientRect()) || a(), (y = !1));
                                  }
                                  try {
                                    r = new IntersectionObserver(v, {
                                      ...g,
                                      root: i.ownerDocument,
                                    });
                                  } catch (e) {
                                    r = new IntersectionObserver(v, g);
                                  }
                                  r.observe(e);
                                })(!0),
                                o
                              );
                            })(c, n)
                          : null,
                      f = -1,
                      p = null;
                    s &&
                      ((p = new ResizeObserver((e) => {
                        let [r] = e;
                        (r &&
                          r.target === c &&
                          p &&
                          t &&
                          (p.unobserve(t),
                          cancelAnimationFrame(f),
                          (f = requestAnimationFrame(() => {
                            var e;
                            null == (e = p) || e.observe(t);
                          }))),
                          n());
                      })),
                      c && !u && p.observe(c),
                      t && p.observe(t));
                    let m = u ? o0(e) : null;
                    return (
                      u &&
                        (function t() {
                          let r = o0(e);
                          (m && !o8(m, r) && n(), (m = r), (i = requestAnimationFrame(t)));
                        })(),
                      n(),
                      () => {
                        var e;
                        (d.forEach((e) => {
                          (o && e.removeEventListener("scroll", n),
                            a && e.removeEventListener("resize", n));
                        }),
                          null == h || h(),
                          null == (e = p) || e.disconnect(),
                          (p = null),
                          u && cancelAnimationFrame(i));
                      }
                    );
                  })(...e, { animationFrame: "always" === f }),
                elements: { reference: v.anchor },
                middleware: [
                  al({ mainAxis: i + T, alignmentAxis: a }),
                  l &&
                    au({
                      mainAxis: !0,
                      crossAxis: !1,
                      limiter: "partial" === d ? ac() : void 0,
                      ...j,
                    }),
                  l && ad({ ...j }),
                  ah({
                    ...j,
                    apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
                      let { width: i, height: o } = t.reference,
                        a = e.floating.style;
                      (a.setProperty("--radix-popper-available-width", `${n}px`),
                        a.setProperty("--radix-popper-available-height", `${r}px`),
                        a.setProperty("--radix-popper-anchor-width", `${i}px`),
                        a.setProperty("--radix-popper-anchor-height", `${o}px`));
                    },
                  }),
                  k && ap({ element: k, padding: s }),
                  aR({ arrowWidth: C, arrowHeight: T }),
                  h && af({ strategy: "referenceHidden", ...j }),
                ],
              }),
              [O, F] = aN(N),
              V = iH(g);
            ij(() => {
              L && V?.();
            }, [L, V]);
            let q = I.arrow?.x,
              B = I.arrow?.y,
              _ = I.arrow?.centerOffset !== 0,
              [z, U] = m.useState();
            return (
              ij(() => {
                x && U(window.getComputedStyle(x).zIndex);
              }, [x]),
              (0, p.jsx)("div", {
                ref: M.setFloating,
                "data-radix-popper-content-wrapper": "",
                style: {
                  ...R,
                  transform: L ? R.transform : "translate(0, -200%)",
                  minWidth: "max-content",
                  zIndex: z,
                  "--radix-popper-transform-origin": [
                    I.transformOrigin?.x,
                    I.transformOrigin?.y,
                  ].join(" "),
                  ...(I.hide?.referenceHidden && { visibility: "hidden", pointerEvents: "none" }),
                },
                dir: e.dir,
                children: (0, p.jsx)(aC, {
                  scope: n,
                  placedSide: O,
                  onArrowChange: S,
                  arrowX: q,
                  arrowY: B,
                  shouldHideArrow: _,
                  children: (0, p.jsx)(iO.div, {
                    "data-side": O,
                    "data-align": F,
                    ...y,
                    ref: w,
                    style: { ...y.style, animation: L ? void 0 : "none" },
                  }),
                }),
              })
            );
          });
        aA.displayName = aE;
        var aP = "PopperArrow",
          aD = { top: "bottom", right: "left", bottom: "top", left: "right" },
          aj = m.forwardRef(function (e, t) {
            let { __scopePopper: n, ...r } = e,
              i = aT(aP, n),
              o = aD[i.placedSide];
            return (0, p.jsx)("span", {
              ref: i.onArrowChange,
              style: {
                position: "absolute",
                left: i.arrowX,
                top: i.arrowY,
                [o]: 0,
                transformOrigin: { top: "", right: "0 0", bottom: "center 0", left: "100% 0" }[
                  i.placedSide
                ],
                transform: {
                  top: "translateY(100%)",
                  right: "translateY(50%) rotate(90deg) translateX(-50%)",
                  bottom: "rotate(180deg)",
                  left: "translateY(50%) rotate(-90deg) translateX(50%)",
                }[i.placedSide],
                visibility: i.shouldHideArrow ? "hidden" : void 0,
              },
              children: (0, p.jsx)(am, { ...r, ref: t, style: { ...r.style, display: "block" } }),
            });
          });
        function aM(e) {
          return null !== e;
        }
        aj.displayName = aP;
        var aR = (e) => ({
          name: "transformOrigin",
          options: e,
          fn(t) {
            let { placement: n, rects: r, middlewareData: i } = t,
              o = i.arrow?.centerOffset !== 0,
              a = o ? 0 : e.arrowWidth,
              s = o ? 0 : e.arrowHeight,
              [l, u] = aN(n),
              c = { start: "0%", center: "50%", end: "100%" }[u],
              d = (i.arrow?.x ?? 0) + a / 2,
              h = (i.arrow?.y ?? 0) + s / 2,
              f = "",
              p = "";
            return (
              "bottom" === l
                ? ((f = o ? c : `${d}px`), (p = `${-s}px`))
                : "top" === l
                  ? ((f = o ? c : `${d}px`), (p = `${r.floating.height + s}px`))
                  : "right" === l
                    ? ((f = `${-s}px`), (p = o ? c : `${h}px`))
                    : "left" === l && ((f = `${r.floating.width + s}px`), (p = o ? c : `${h}px`)),
              { data: { x: f, y: p } }
            );
          },
        });
        function aN(e) {
          let [t, n = "center"] = e.split("-");
          return [t, n];
        }
        var aL = m.forwardRef((e, t) => {
          let { container: n, ...r } = e,
            [i, o] = m.useState(!1);
          ij(() => o(!0), []);
          let a = n || (i && globalThis?.document?.body);
          return a ? iN.createPortal((0, p.jsx)(iO.div, { ...r, ref: t }), a) : null;
        });
        aL.displayName = "Portal";
        var aI = (e) => {
          let { present: t, children: n } = e,
            r = (function (e) {
              var t, n;
              let [r, i] = m.useState(),
                o = m.useRef(null),
                a = m.useRef(e),
                s = m.useRef("none"),
                [l, u] =
                  ((t = e ? "mounted" : "unmounted"),
                  (n = {
                    mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
                    unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
                    unmounted: { MOUNT: "mounted" },
                  }),
                  m.useReducer((e, t) => n[e][t] ?? e, t));
              return (
                m.useEffect(() => {
                  let e = aO(o.current);
                  s.current = "mounted" === l ? e : "none";
                }, [l]),
                ij(() => {
                  let t = o.current,
                    n = a.current;
                  if (n !== e) {
                    let r = s.current,
                      i = aO(t);
                    (e
                      ? u("MOUNT")
                      : "none" === i || t?.display === "none"
                        ? u("UNMOUNT")
                        : n && r !== i
                          ? u("ANIMATION_OUT")
                          : u("UNMOUNT"),
                      (a.current = e));
                  }
                }, [e, u]),
                ij(() => {
                  if (r) {
                    let e;
                    let t = r.ownerDocument.defaultView ?? window,
                      n = (n) => {
                        let i = aO(o.current).includes(CSS.escape(n.animationName));
                        if (n.target === r && i && (u("ANIMATION_END"), !a.current)) {
                          let n = r.style.animationFillMode;
                          ((r.style.animationFillMode = "forwards"),
                            (e = t.setTimeout(() => {
                              "forwards" === r.style.animationFillMode &&
                                (r.style.animationFillMode = n);
                            })));
                        }
                      },
                      i = (e) => {
                        e.target === r && (s.current = aO(o.current));
                      };
                    return (
                      r.addEventListener("animationstart", i),
                      r.addEventListener("animationcancel", n),
                      r.addEventListener("animationend", n),
                      () => {
                        (t.clearTimeout(e),
                          r.removeEventListener("animationstart", i),
                          r.removeEventListener("animationcancel", n),
                          r.removeEventListener("animationend", n));
                      }
                    );
                  }
                  u("ANIMATION_END");
                }, [r, u]),
                {
                  isPresent: ["mounted", "unmountSuspended"].includes(l),
                  ref: m.useCallback((e) => {
                    ((o.current = e ? getComputedStyle(e) : null), i(e));
                  }, []),
                }
              );
            })(t),
            i = "function" == typeof n ? n({ present: r.isPresent }) : m.Children.only(n),
            o = ig(
              r.ref,
              (function (e) {
                let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get,
                  n = t && "isReactWarning" in t && t.isReactWarning;
                return n
                  ? e.ref
                  : (n =
                        (t = Object.getOwnPropertyDescriptor(e, "ref")?.get) &&
                        "isReactWarning" in t &&
                        t.isReactWarning)
                    ? e.props.ref
                    : e.props.ref || e.ref;
              })(i),
            );
          return "function" == typeof n || r.isPresent ? m.cloneElement(i, { ref: o }) : null;
        };
        function aO(e) {
          return e?.animationName || "none";
        }
        aI.displayName = "Presence";
        var aF = "rovingFocusGroup.onEntryFocus",
          aV = { bubbles: !1, cancelable: !0 },
          aq = "RovingFocusGroup",
          [aB, a_, az] = i_(aq),
          [aU, aH] = iD(aq, [az]),
          [aW, a$] = aU(aq),
          aZ = m.forwardRef((e, t) =>
            (0, p.jsx)(aB.Provider, {
              scope: e.__scopeRovingFocusGroup,
              children: (0, p.jsx)(aB.Slot, {
                scope: e.__scopeRovingFocusGroup,
                children: (0, p.jsx)(aY, { ...e, ref: t }),
              }),
            }),
          );
        aZ.displayName = aq;
        var aY = m.forwardRef((e, t) => {
            let {
                __scopeRovingFocusGroup: n,
                orientation: r,
                loop: i = !1,
                dir: o,
                currentTabStopId: a,
                defaultCurrentTabStopId: s,
                onCurrentTabStopIdChange: l,
                onEntryFocus: u,
                preventScrollOnEntryFocus: c = !1,
                ...d
              } = e,
              h = m.useRef(null),
              f = ig(t, h),
              g = iU(o),
              [y, v] = iR({ prop: a, defaultProp: s ?? null, onChange: l, caller: aq }),
              [x, b] = m.useState(!1),
              w = iH(u),
              k = a_(n),
              S = m.useRef(!1),
              [E, C] = m.useState(0);
            return (
              m.useEffect(() => {
                let e = h.current;
                if (e) return (e.addEventListener(aF, w), () => e.removeEventListener(aF, w));
              }, [w]),
              (0, p.jsx)(aW, {
                scope: n,
                orientation: r,
                dir: g,
                loop: i,
                currentTabStopId: y,
                onItemFocus: m.useCallback((e) => v(e), [v]),
                onItemShiftTab: m.useCallback(() => b(!0), []),
                onFocusableItemAdd: m.useCallback(() => C((e) => e + 1), []),
                onFocusableItemRemove: m.useCallback(() => C((e) => e - 1), []),
                children: (0, p.jsx)(iO.div, {
                  tabIndex: x || 0 === E ? -1 : 0,
                  "data-orientation": r,
                  ...d,
                  ref: f,
                  style: { outline: "none", ...e.style },
                  onMouseDown: iP(e.onMouseDown, () => {
                    S.current = !0;
                  }),
                  onFocus: iP(e.onFocus, (e) => {
                    let t = !S.current;
                    if (e.target === e.currentTarget && t && !x) {
                      let t = new CustomEvent(aF, aV);
                      if ((e.currentTarget.dispatchEvent(t), !t.defaultPrevented)) {
                        let e = k().filter((e) => e.focusable);
                        aJ(
                          [e.find((e) => e.active), e.find((e) => e.id === y), ...e]
                            .filter(Boolean)
                            .map((e) => e.ref.current),
                          c,
                        );
                      }
                    }
                    S.current = !1;
                  }),
                  onBlur: iP(e.onBlur, () => b(!1)),
                }),
              })
            );
          }),
          aK = "RovingFocusGroupItem",
          aG = m.forwardRef((e, t) => {
            let {
                __scopeRovingFocusGroup: n,
                focusable: r = !0,
                active: i = !1,
                tabStopId: o,
                children: a,
                ...s
              } = e,
              l = i8(),
              u = o || l,
              c = a$(aK, n),
              d = c.currentTabStopId === u,
              h = a_(n),
              { onFocusableItemAdd: f, onFocusableItemRemove: g, currentTabStopId: y } = c;
            return (
              m.useEffect(() => {
                if (r) return (f(), () => g());
              }, [r, f, g]),
              (0, p.jsx)(aB.ItemSlot, {
                scope: n,
                id: u,
                focusable: r,
                active: i,
                children: (0, p.jsx)(iO.span, {
                  tabIndex: d ? 0 : -1,
                  "data-orientation": c.orientation,
                  ...s,
                  ref: t,
                  onMouseDown: iP(e.onMouseDown, (e) => {
                    r ? c.onItemFocus(u) : e.preventDefault();
                  }),
                  onFocus: iP(e.onFocus, () => c.onItemFocus(u)),
                  onKeyDown: iP(e.onKeyDown, (e) => {
                    if ("Tab" === e.key && e.shiftKey) {
                      c.onItemShiftTab();
                      return;
                    }
                    if (e.target !== e.currentTarget) return;
                    let t = (function (e, t, n) {
                      var r;
                      let i =
                        ((r = e.key),
                        "rtl" !== n
                          ? r
                          : "ArrowLeft" === r
                            ? "ArrowRight"
                            : "ArrowRight" === r
                              ? "ArrowLeft"
                              : r);
                      if (
                        !("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(i)) &&
                        !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(i))
                      )
                        return aX[i];
                    })(e, c.orientation, c.dir);
                    if (void 0 !== t) {
                      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                      e.preventDefault();
                      let n = h()
                        .filter((e) => e.focusable)
                        .map((e) => e.ref.current);
                      if ("last" === t) n.reverse();
                      else if ("prev" === t || "next" === t) {
                        "prev" === t && n.reverse();
                        let r = n.indexOf(e.currentTarget);
                        n = c.loop
                          ? (function (e, t) {
                              return e.map((n, r) => e[(t + r) % e.length]);
                            })(n, r + 1)
                          : n.slice(r + 1);
                      }
                      setTimeout(() => aJ(n));
                    }
                  }),
                  children:
                    "function" == typeof a ? a({ isCurrentTabStop: d, hasTabStop: null != y }) : a,
                }),
              })
            );
          });
        aG.displayName = aK;
        var aX = {
          ArrowLeft: "prev",
          ArrowUp: "prev",
          ArrowRight: "next",
          ArrowDown: "next",
          PageUp: "first",
          Home: "first",
          PageDown: "last",
          End: "last",
        };
        function aJ(e, t = !1) {
          let n = document.activeElement;
          for (let r of e)
            if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
        }
        var aQ = Symbol("radix.slottable");
        function a0(e) {
          return (
            m.isValidElement(e) &&
            "function" == typeof e.type &&
            "__radixId" in e.type &&
            e.type.__radixId === aQ
          );
        }
        var a1 = new WeakMap(),
          a2 = new WeakMap(),
          a5 = {},
          a4 = 0,
          a3 = function (e) {
            return e && (e.host || a3(e.parentNode));
          },
          a9 = function (e, t, n, r) {
            var i = (Array.isArray(e) ? e : [e])
              .map(function (e) {
                if (t.contains(e)) return e;
                var n = a3(e);
                return n && t.contains(n)
                  ? n
                  : (console.error(
                      "aria-hidden",
                      e,
                      "in not contained inside",
                      t,
                      ". Doing nothing",
                    ),
                    null);
              })
              .filter(function (e) {
                return !!e;
              });
            a5[n] || (a5[n] = new WeakMap());
            var o = a5[n],
              a = [],
              s = new Set(),
              l = new Set(i),
              u = function (e) {
                !e || s.has(e) || (s.add(e), u(e.parentNode));
              };
            i.forEach(u);
            var c = function (e) {
              !e ||
                l.has(e) ||
                Array.prototype.forEach.call(e.children, function (e) {
                  if (s.has(e)) c(e);
                  else
                    try {
                      var t = e.getAttribute(r),
                        i = null !== t && "false" !== t,
                        l = (a1.get(e) || 0) + 1,
                        u = (o.get(e) || 0) + 1;
                      (a1.set(e, l),
                        o.set(e, u),
                        a.push(e),
                        1 === l && i && a2.set(e, !0),
                        1 === u && e.setAttribute(n, "true"),
                        i || e.setAttribute(r, "true"));
                    } catch (t) {
                      console.error("aria-hidden: cannot operate on ", e, t);
                    }
                });
            };
            return (
              c(t),
              s.clear(),
              a4++,
              function () {
                (a.forEach(function (e) {
                  var t = a1.get(e) - 1,
                    i = o.get(e) - 1;
                  (a1.set(e, t),
                    o.set(e, i),
                    t || (a2.has(e) || e.removeAttribute(r), a2.delete(e)),
                    i || e.removeAttribute(n));
                }),
                  --a4 ||
                    ((a1 = new WeakMap()), (a1 = new WeakMap()), (a2 = new WeakMap()), (a5 = {})));
              }
            );
          },
          a6 = function (e, t, n) {
            void 0 === n && (n = "data-aria-hidden");
            var r,
              i = Array.from(Array.isArray(e) ? e : [e]),
              o =
                t ||
                ((r = e),
                "undefined" == typeof document
                  ? null
                  : (Array.isArray(r) ? r[0] : r).ownerDocument.body);
            return o
              ? (i.push.apply(i, Array.from(o.querySelectorAll("[aria-live], script"))),
                a9(i, o, n, "aria-hidden"))
              : function () {
                  return null;
                };
          },
          a7 = function () {
            return (a7 =
              Object.assign ||
              function (e) {
                for (var t, n = 1, r = arguments.length; n < r; n++)
                  for (var i in (t = arguments[n]))
                    Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
                return e;
              }).apply(this, arguments);
          };
        function a8(e, t) {
          var n = {};
          for (var r in e)
            Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
          if (null != e && "function" == typeof Object.getOwnPropertySymbols)
            for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
              0 > t.indexOf(r[i]) &&
                Object.prototype.propertyIsEnumerable.call(e, r[i]) &&
                (n[r[i]] = e[r[i]]);
          return n;
        }
        (Object.create, Object.create);
        var se =
            ("function" == typeof SuppressedError && SuppressedError, "right-scroll-bar-position"),
          st = "width-before-scroll-bar";
        function sn(e, t) {
          return ("function" == typeof e ? e(t) : e && (e.current = t), e);
        }
        var sr = "undefined" != typeof window ? m.useLayoutEffect : m.useEffect,
          si = new WeakMap();
        function so(e) {
          return e;
        }
        var sa = (function (e) {
            void 0 === e && (e = {});
            var t,
              n,
              r,
              i =
                (void 0 === t && (t = so),
                (n = []),
                (r = !1),
                {
                  read: function () {
                    if (r)
                      throw Error(
                        "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
                      );
                    return n.length ? n[n.length - 1] : null;
                  },
                  useMedium: function (e) {
                    var i = t(e, r);
                    return (
                      n.push(i),
                      function () {
                        n = n.filter(function (e) {
                          return e !== i;
                        });
                      }
                    );
                  },
                  assignSyncMedium: function (e) {
                    for (r = !0; n.length; ) {
                      var t = n;
                      ((n = []), t.forEach(e));
                    }
                    n = {
                      push: function (t) {
                        return e(t);
                      },
                      filter: function () {
                        return n;
                      },
                    };
                  },
                  assignMedium: function (e) {
                    r = !0;
                    var t = [];
                    if (n.length) {
                      var i = n;
                      ((n = []), i.forEach(e), (t = n));
                    }
                    var o = function () {
                        var n = t;
                        ((t = []), n.forEach(e));
                      },
                      a = function () {
                        return Promise.resolve().then(o);
                      };
                    (a(),
                      (n = {
                        push: function (e) {
                          (t.push(e), a());
                        },
                        filter: function (e) {
                          return ((t = t.filter(e)), n);
                        },
                      }));
                  },
                });
            return ((i.options = a7({ async: !0, ssr: !1 }, e)), i);
          })(),
          ss = function () {},
          sl = m.forwardRef(function (e, t) {
            var n,
              r,
              i,
              o,
              a = m.useRef(null),
              s = m.useState({ onScrollCapture: ss, onWheelCapture: ss, onTouchMoveCapture: ss }),
              l = s[0],
              u = s[1],
              c = e.forwardProps,
              d = e.children,
              h = e.className,
              f = e.removeScrollBar,
              p = e.enabled,
              g = e.shards,
              y = e.sideCar,
              v = e.noRelative,
              x = e.noIsolation,
              b = e.inert,
              w = e.allowPinchZoom,
              k = e.as,
              S = e.gapMode,
              E = a8(e, [
                "forwardProps",
                "children",
                "className",
                "removeScrollBar",
                "enabled",
                "shards",
                "sideCar",
                "noRelative",
                "noIsolation",
                "inert",
                "allowPinchZoom",
                "as",
                "gapMode",
              ]),
              C =
                ((n = [a, t]),
                (r = function (e) {
                  return n.forEach(function (t) {
                    return sn(t, e);
                  });
                }),
                ((i = (0, m.useState)(function () {
                  return {
                    value: null,
                    callback: r,
                    facade: {
                      get current() {
                        return i.value;
                      },
                      set current(value) {
                        var e = i.value;
                        e !== value && ((i.value = value), i.callback(value, e));
                      },
                    },
                  };
                })[0]).callback = r),
                (o = i.facade),
                sr(
                  function () {
                    var e = si.get(o);
                    if (e) {
                      var t = new Set(e),
                        r = new Set(n),
                        i = o.current;
                      (t.forEach(function (e) {
                        r.has(e) || sn(e, null);
                      }),
                        r.forEach(function (e) {
                          t.has(e) || sn(e, i);
                        }));
                    }
                    si.set(o, n);
                  },
                  [n],
                ),
                o),
              T = a7(a7({}, E), l);
            return m.createElement(
              m.Fragment,
              null,
              p &&
                m.createElement(y, {
                  sideCar: sa,
                  removeScrollBar: f,
                  shards: g,
                  noRelative: v,
                  noIsolation: x,
                  inert: b,
                  setCallbacks: u,
                  allowPinchZoom: !!w,
                  lockRef: a,
                  gapMode: S,
                }),
              c
                ? m.cloneElement(m.Children.only(d), a7(a7({}, T), { ref: C }))
                : m.createElement(void 0 === k ? "div" : k, a7({}, T, { className: h, ref: C }), d),
            );
          });
        ((sl.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
          (sl.classNames = { fullWidth: st, zeroRight: se }));
        var su = function (e) {
          var t = e.sideCar,
            n = a8(e, ["sideCar"]);
          if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
          var r = t.read();
          if (!r) throw Error("Sidecar medium not found");
          return m.createElement(r, a7({}, n));
        };
        su.isSideCarExport = !0;
        var sc = function () {
            var e = 0,
              t = null;
            return {
              add: function (r) {
                if (
                  0 == e &&
                  (t = (function () {
                    if (!document) return null;
                    var e = document.createElement("style");
                    e.type = "text/css";
                    var t = d || n.nc;
                    return (t && e.setAttribute("nonce", t), e);
                  })())
                ) {
                  var i, o;
                  ((i = t).styleSheet
                    ? (i.styleSheet.cssText = r)
                    : i.appendChild(document.createTextNode(r)),
                    (o = t),
                    (document.head || document.getElementsByTagName("head")[0]).appendChild(o));
                }
                e++;
              },
              remove: function () {
                --e || !t || (t.parentNode && t.parentNode.removeChild(t), (t = null));
              },
            };
          },
          sd = function () {
            var e = sc();
            return function (t, n) {
              m.useEffect(
                function () {
                  return (
                    e.add(t),
                    function () {
                      e.remove();
                    }
                  );
                },
                [t && n],
              );
            };
          },
          sh = function () {
            var e = sd();
            return function (t) {
              return (e(t.styles, t.dynamic), null);
            };
          },
          sf = { left: 0, top: 0, right: 0, gap: 0 },
          sp = function (e) {
            return parseInt(e || "", 10) || 0;
          },
          sm = function (e) {
            var t = window.getComputedStyle(document.body),
              n = t["padding" === e ? "paddingLeft" : "marginLeft"],
              r = t["padding" === e ? "paddingTop" : "marginTop"],
              i = t["padding" === e ? "paddingRight" : "marginRight"];
            return [sp(n), sp(r), sp(i)];
          },
          sg = function (e) {
            if ((void 0 === e && (e = "margin"), "undefined" == typeof window)) return sf;
            var t = sm(e),
              n = document.documentElement.clientWidth,
              r = window.innerWidth;
            return { left: t[0], top: t[1], right: t[2], gap: Math.max(0, r - n + t[2] - t[0]) };
          },
          sy = sh(),
          sv = "data-scroll-locked",
          sx = function (e, t, n, r) {
            var i = e.left,
              o = e.top,
              a = e.right,
              s = e.gap;
            return (
              void 0 === n && (n = "margin"),
              "\n  ."
                .concat("with-scroll-bars-hidden", " {\n   overflow: hidden ")
                .concat(r, ";\n   padding-right: ")
                .concat(s, "px ")
                .concat(r, ";\n  }\n  body[")
                .concat(sv, "] {\n    overflow: hidden ")
                .concat(r, ";\n    overscroll-behavior: contain;\n    ")
                .concat(
                  [
                    t && "position: relative ".concat(r, ";"),
                    "margin" === n &&
                      "\n    padding-left: "
                        .concat(i, "px;\n    padding-top: ")
                        .concat(o, "px;\n    padding-right: ")
                        .concat(a, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ")
                        .concat(s, "px ")
                        .concat(r, ";\n    "),
                    "padding" === n && "padding-right: ".concat(s, "px ").concat(r, ";"),
                  ]
                    .filter(Boolean)
                    .join(""),
                  "\n  }\n  \n  .",
                )
                .concat(se, " {\n    right: ")
                .concat(s, "px ")
                .concat(r, ";\n  }\n  \n  .")
                .concat(st, " {\n    margin-right: ")
                .concat(s, "px ")
                .concat(r, ";\n  }\n  \n  .")
                .concat(se, " .")
                .concat(se, " {\n    right: 0 ")
                .concat(r, ";\n  }\n  \n  .")
                .concat(st, " .")
                .concat(st, " {\n    margin-right: 0 ")
                .concat(r, ";\n  }\n  \n  body[")
                .concat(sv, "] {\n    ")
                .concat("--removed-body-scroll-bar-size", ": ")
                .concat(s, "px;\n  }\n")
            );
          },
          sb = function () {
            var e = parseInt(document.body.getAttribute(sv) || "0", 10);
            return isFinite(e) ? e : 0;
          },
          sw = function () {
            m.useEffect(function () {
              return (
                document.body.setAttribute(sv, (sb() + 1).toString()),
                function () {
                  var e = sb() - 1;
                  e <= 0
                    ? document.body.removeAttribute(sv)
                    : document.body.setAttribute(sv, e.toString());
                }
              );
            }, []);
          },
          sk = function (e) {
            var t = e.noRelative,
              n = e.noImportant,
              r = e.gapMode,
              i = void 0 === r ? "margin" : r;
            sw();
            var o = m.useMemo(
              function () {
                return sg(i);
              },
              [i],
            );
            return m.createElement(sy, { styles: sx(o, !t, i, n ? "" : "!important") });
          },
          sS = !1;
        if ("undefined" != typeof window)
          try {
            var sE = Object.defineProperty({}, "passive", {
              get: function () {
                return ((sS = !0), !0);
              },
            });
            (window.addEventListener("test", sE, sE), window.removeEventListener("test", sE, sE));
          } catch (e) {
            sS = !1;
          }
        var sC = !!sS && { passive: !1 },
          sT = function (e, t) {
            if (!(e instanceof Element)) return !1;
            var n = window.getComputedStyle(e);
            return (
              "hidden" !== n[t] &&
              !(n.overflowY === n.overflowX && "TEXTAREA" !== e.tagName && "visible" === n[t])
            );
          },
          sA = function (e, t) {
            var n = t.ownerDocument,
              r = t;
            do {
              if (
                ("undefined" != typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host),
                sP(e, r))
              ) {
                var i = sD(e, r);
                if (i[1] > i[2]) return !0;
              }
              r = r.parentNode;
            } while (r && r !== n.body);
            return !1;
          },
          sP = function (e, t) {
            return "v" === e ? sT(t, "overflowY") : sT(t, "overflowX");
          },
          sD = function (e, t) {
            return "v" === e
              ? [t.scrollTop, t.scrollHeight, t.clientHeight]
              : [t.scrollLeft, t.scrollWidth, t.clientWidth];
          },
          sj = function (e, t, n, r, i) {
            var o,
              a = ((o = window.getComputedStyle(t).direction), "h" === e && "rtl" === o ? -1 : 1),
              s = a * r,
              l = n.target,
              u = t.contains(l),
              c = !1,
              d = s > 0,
              h = 0,
              f = 0;
            do {
              if (!l) break;
              var p = sD(e, l),
                m = p[0],
                g = p[1] - p[2] - a * m;
              (m || g) && sP(e, l) && ((h += g), (f += m));
              var y = l.parentNode;
              l = y && y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? y.host : y;
            } while ((!u && l !== document.body) || (u && (t.contains(l) || t === l)));
            return (
              d && ((i && 1 > Math.abs(h)) || (!i && s > h))
                ? (c = !0)
                : !d && ((i && 1 > Math.abs(f)) || (!i && -s > f)) && (c = !0),
              c
            );
          },
          sM = function (e) {
            return "changedTouches" in e
              ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
              : [0, 0];
          },
          sR = function (e) {
            return [e.deltaX, e.deltaY];
          },
          sN = function (e) {
            return e && "current" in e ? e.current : e;
          },
          sL = 0,
          sI = [];
        let sO =
          ((u = function (e) {
            var t = m.useRef([]),
              n = m.useRef([0, 0]),
              r = m.useRef(),
              i = m.useState(sL++)[0],
              o = m.useState(sh)[0],
              a = m.useRef(e);
            (m.useEffect(
              function () {
                a.current = e;
              },
              [e],
            ),
              m.useEffect(
                function () {
                  if (e.inert) {
                    document.body.classList.add("block-interactivity-".concat(i));
                    var t = (function (e, t, n) {
                      if (n || 2 == arguments.length)
                        for (var r, i = 0, o = t.length; i < o; i++)
                          (!r && i in t) ||
                            (r || (r = Array.prototype.slice.call(t, 0, i)), (r[i] = t[i]));
                      return e.concat(r || Array.prototype.slice.call(t));
                    })([e.lockRef.current], (e.shards || []).map(sN), !0).filter(Boolean);
                    return (
                      t.forEach(function (e) {
                        return e.classList.add("allow-interactivity-".concat(i));
                      }),
                      function () {
                        (document.body.classList.remove("block-interactivity-".concat(i)),
                          t.forEach(function (e) {
                            return e.classList.remove("allow-interactivity-".concat(i));
                          }));
                      }
                    );
                  }
                },
                [e.inert, e.lockRef.current, e.shards],
              ));
            var s = m.useCallback(function (e, t) {
                if (("touches" in e && 2 === e.touches.length) || ("wheel" === e.type && e.ctrlKey))
                  return !a.current.allowPinchZoom;
                var i,
                  o = sM(e),
                  s = n.current,
                  l = "deltaX" in e ? e.deltaX : s[0] - o[0],
                  u = "deltaY" in e ? e.deltaY : s[1] - o[1],
                  c = e.target,
                  d = Math.abs(l) > Math.abs(u) ? "h" : "v";
                if ("touches" in e && "h" === d && "range" === c.type) return !1;
                var h = window.getSelection(),
                  f = h && h.anchorNode;
                if (f && (f === c || f.contains(c))) return !1;
                var p = sA(d, c);
                if (!p) return !0;
                if ((p ? (i = d) : ((i = "v" === d ? "h" : "v"), (p = sA(d, c))), !p)) return !1;
                if ((!r.current && "changedTouches" in e && (l || u) && (r.current = i), !i))
                  return !0;
                var m = r.current || i;
                return sj(m, t, e, "h" === m ? l : u, !0);
              }, []),
              l = m.useCallback(function (e) {
                if (sI.length && sI[sI.length - 1] === o) {
                  var n = "deltaY" in e ? sR(e) : sM(e),
                    r = t.current.filter(function (t) {
                      var r;
                      return (
                        t.name === e.type &&
                        (t.target === e.target || e.target === t.shadowParent) &&
                        (r = t.delta)[0] === n[0] &&
                        r[1] === n[1]
                      );
                    })[0];
                  if (r && r.should) {
                    e.cancelable && e.preventDefault();
                    return;
                  }
                  if (!r) {
                    var i = (a.current.shards || [])
                      .map(sN)
                      .filter(Boolean)
                      .filter(function (t) {
                        return t.contains(e.target);
                      });
                    (i.length > 0 ? s(e, i[0]) : !a.current.noIsolation) &&
                      e.cancelable &&
                      e.preventDefault();
                  }
                }
              }, []),
              u = m.useCallback(function (e, n, r, i) {
                var o = {
                  name: e,
                  delta: n,
                  target: r,
                  should: i,
                  shadowParent: (function (e) {
                    for (var t = null; null !== e; )
                      (e instanceof ShadowRoot && ((t = e.host), (e = e.host)), (e = e.parentNode));
                    return t;
                  })(r),
                };
                (t.current.push(o),
                  setTimeout(function () {
                    t.current = t.current.filter(function (e) {
                      return e !== o;
                    });
                  }, 1));
              }, []),
              c = m.useCallback(function (e) {
                ((n.current = sM(e)), (r.current = void 0));
              }, []),
              d = m.useCallback(function (t) {
                u(t.type, sR(t), t.target, s(t, e.lockRef.current));
              }, []),
              h = m.useCallback(function (t) {
                u(t.type, sM(t), t.target, s(t, e.lockRef.current));
              }, []);
            m.useEffect(function () {
              return (
                sI.push(o),
                e.setCallbacks({ onScrollCapture: d, onWheelCapture: d, onTouchMoveCapture: h }),
                document.addEventListener("wheel", l, sC),
                document.addEventListener("touchmove", l, sC),
                document.addEventListener("touchstart", c, sC),
                function () {
                  ((sI = sI.filter(function (e) {
                    return e !== o;
                  })),
                    document.removeEventListener("wheel", l, sC),
                    document.removeEventListener("touchmove", l, sC),
                    document.removeEventListener("touchstart", c, sC));
                }
              );
            }, []);
            var f = e.removeScrollBar,
              p = e.inert;
            return m.createElement(
              m.Fragment,
              null,
              p
                ? m.createElement(o, {
                    styles: "\n  .block-interactivity-"
                      .concat(i, " {pointer-events: none;}\n  .allow-interactivity-")
                      .concat(i, " {pointer-events: all;}\n"),
                  })
                : null,
              f ? m.createElement(sk, { noRelative: e.noRelative, gapMode: e.gapMode }) : null,
            );
          }),
          sa.useMedium(u),
          su);
        var sF = m.forwardRef(function (e, t) {
          return m.createElement(sl, a7({}, e, { ref: t, sideCar: sO }));
        });
        sF.classNames = sl.classNames;
        var sV = ["Enter", " "],
          sq = ["ArrowUp", "PageDown", "End"],
          sB = ["ArrowDown", "PageUp", "Home", ...sq],
          s_ = { ltr: [...sV, "ArrowRight"], rtl: [...sV, "ArrowLeft"] },
          sz = { ltr: ["ArrowLeft"], rtl: ["ArrowRight"] },
          sU = "Menu",
          [sH, sW, s$] = i_(sU),
          [sZ, sY] = iD(sU, [s$, av, aH]),
          sK = av(),
          sG = aH(),
          [sX, sJ] = sZ(sU),
          [sQ, s0] = sZ(sU),
          s1 = (e) => {
            let {
                __scopeMenu: t,
                open: n = !1,
                children: r,
                dir: i,
                onOpenChange: o,
                modal: a = !0,
              } = e,
              s = sK(t),
              [l, u] = m.useState(null),
              c = m.useRef(!1),
              d = iH(o),
              h = iU(i);
            return (
              m.useEffect(() => {
                let e = () => {
                    ((c.current = !0),
                      document.addEventListener("pointerdown", t, { capture: !0, once: !0 }),
                      document.addEventListener("pointermove", t, { capture: !0, once: !0 }));
                  },
                  t = () => (c.current = !1);
                return (
                  document.addEventListener("keydown", e, { capture: !0 }),
                  () => {
                    (document.removeEventListener("keydown", e, { capture: !0 }),
                      document.removeEventListener("pointerdown", t, { capture: !0 }),
                      document.removeEventListener("pointermove", t, { capture: !0 }));
                  }
                );
              }, []),
              (0, p.jsx)(aw, {
                ...s,
                children: (0, p.jsx)(sX, {
                  scope: t,
                  open: n,
                  onOpenChange: d,
                  content: l,
                  onContentChange: u,
                  children: (0, p.jsx)(sQ, {
                    scope: t,
                    onClose: m.useCallback(() => d(!1), [d]),
                    isUsingKeyboardRef: c,
                    dir: h,
                    modal: a,
                    children: r,
                  }),
                }),
              })
            );
          };
        s1.displayName = sU;
        var s2 = m.forwardRef((e, t) => {
          let { __scopeMenu: n, ...r } = e,
            i = sK(n);
          return (0, p.jsx)(aS, { ...i, ...r, ref: t });
        });
        s2.displayName = "MenuAnchor";
        var s5 = "MenuPortal",
          [s4, s3] = sZ(s5, { forceMount: void 0 }),
          s9 = (e) => {
            let { __scopeMenu: t, forceMount: n, children: r, container: i } = e,
              o = sJ(s5, t);
            return (0, p.jsx)(s4, {
              scope: t,
              forceMount: n,
              children: (0, p.jsx)(aI, {
                present: n || o.open,
                children: (0, p.jsx)(aL, { asChild: !0, container: i, children: r }),
              }),
            });
          };
        s9.displayName = s5;
        var s6 = "MenuContent",
          [s7, s8] = sZ(s6),
          le = m.forwardRef((e, t) => {
            let n = s3(s6, e.__scopeMenu),
              { forceMount: r = n.forceMount, ...i } = e,
              o = sJ(s6, e.__scopeMenu),
              a = s0(s6, e.__scopeMenu);
            return (0, p.jsx)(sH.Provider, {
              scope: e.__scopeMenu,
              children: (0, p.jsx)(aI, {
                present: r || o.open,
                children: (0, p.jsx)(sH.Slot, {
                  scope: e.__scopeMenu,
                  children: a.modal
                    ? (0, p.jsx)(lt, { ...i, ref: t })
                    : (0, p.jsx)(ln, { ...i, ref: t }),
                }),
              }),
            });
          }),
          lt = m.forwardRef((e, t) => {
            let n = sJ(s6, e.__scopeMenu),
              r = m.useRef(null),
              i = ig(t, r);
            return (
              m.useEffect(() => {
                let e = r.current;
                if (e) return a6(e);
              }, []),
              (0, p.jsx)(li, {
                ...e,
                ref: i,
                trapFocus: n.open,
                disableOutsidePointerEvents: n.open,
                disableOutsideScroll: !0,
                onFocusOutside: iP(e.onFocusOutside, (e) => e.preventDefault(), {
                  checkForDefaultPrevented: !1,
                }),
                onDismiss: () => n.onOpenChange(!1),
              })
            );
          }),
          ln = m.forwardRef((e, t) => {
            let n = sJ(s6, e.__scopeMenu);
            return (0, p.jsx)(li, {
              ...e,
              ref: t,
              trapFocus: !1,
              disableOutsidePointerEvents: !1,
              disableOutsideScroll: !1,
              onDismiss: () => n.onOpenChange(!1),
            });
          }),
          lr = (function (e) {
            let t = (function (e) {
                let t = m.forwardRef((e, t) => {
                  let { children: n, ...r } = e;
                  if (m.isValidElement(n)) {
                    let e, i;
                    let o =
                        (e = Object.getOwnPropertyDescriptor(n.props, "ref")?.get) &&
                        "isReactWarning" in e &&
                        e.isReactWarning
                          ? n.ref
                          : (e = Object.getOwnPropertyDescriptor(n, "ref")?.get) &&
                              "isReactWarning" in e &&
                              e.isReactWarning
                            ? n.props.ref
                            : n.props.ref || n.ref,
                      a = (function (e, t) {
                        let n = { ...t };
                        for (let r in t) {
                          let i = e[r],
                            o = t[r];
                          /^on[A-Z]/.test(r)
                            ? i && o
                              ? (n[r] = (...e) => {
                                  let t = o(...e);
                                  return (i(...e), t);
                                })
                              : i && (n[r] = i)
                            : "style" === r
                              ? (n[r] = { ...i, ...o })
                              : "className" === r && (n[r] = [i, o].filter(Boolean).join(" "));
                        }
                        return { ...e, ...n };
                      })(r, n.props);
                    return (
                      n.type !== m.Fragment && (a.ref = t ? im(t, o) : o), m.cloneElement(n, a)
                    );
                  }
                  return m.Children.count(n) > 1 ? m.Children.only(null) : null;
                });
                return ((t.displayName = `${e}.SlotClone`), t);
              })(e),
              n = m.forwardRef((e, n) => {
                let { children: r, ...i } = e,
                  o = m.Children.toArray(r),
                  a = o.find(a0);
                if (a) {
                  let e = a.props.children,
                    r = o.map((t) =>
                      t !== a
                        ? t
                        : m.Children.count(e) > 1
                          ? m.Children.only(null)
                          : m.isValidElement(e)
                            ? e.props.children
                            : null,
                    );
                  return (0, p.jsx)(t, {
                    ...i,
                    ref: n,
                    children: m.isValidElement(e) ? m.cloneElement(e, void 0, r) : null,
                  });
                }
                return (0, p.jsx)(t, { ...i, ref: n, children: r });
              });
            return ((n.displayName = `${e}.Slot`), n);
          })("MenuContent.ScrollLock"),
          li = m.forwardRef((e, t) => {
            let {
                __scopeMenu: n,
                loop: r = !1,
                trapFocus: i,
                onOpenAutoFocus: o,
                onCloseAutoFocus: a,
                disableOutsidePointerEvents: s,
                onEntryFocus: l,
                onEscapeKeyDown: u,
                onPointerDownOutside: c,
                onFocusOutside: d,
                onInteractOutside: h,
                onDismiss: f,
                disableOutsideScroll: g,
                ...y
              } = e,
              v = sJ(s6, n),
              x = s0(s6, n),
              b = sK(n),
              w = sG(n),
              k = sW(n),
              [S, E] = m.useState(null),
              C = m.useRef(null),
              T = ig(t, C, v.onContentChange),
              A = m.useRef(0),
              P = m.useRef(""),
              D = m.useRef(0),
              j = m.useRef(null),
              M = m.useRef("right"),
              R = m.useRef(0),
              N = g ? sF : m.Fragment,
              L = (e) => {
                let t = P.current + e,
                  n = k().filter((e) => !e.disabled),
                  r = document.activeElement,
                  i = n.find((e) => e.ref.current === r)?.textValue,
                  o = (function (e, t, n) {
                    var r;
                    let i = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
                      o =
                        ((r = Math.max(n ? e.indexOf(n) : -1, 0)),
                        e.map((t, n) => e[(r + n) % e.length]));
                    1 === i.length && (o = o.filter((e) => e !== n));
                    let a = o.find((e) => e.toLowerCase().startsWith(i.toLowerCase()));
                    return a !== n ? a : void 0;
                  })(
                    n.map((e) => e.textValue),
                    t,
                    i,
                  ),
                  a = n.find((e) => e.textValue === o)?.ref.current;
                ((function e(t) {
                  ((P.current = t),
                    window.clearTimeout(A.current),
                    "" !== t && (A.current = window.setTimeout(() => e(""), 1e3)));
                })(t),
                  a && setTimeout(() => a.focus()));
              };
            (m.useEffect(() => () => window.clearTimeout(A.current), []),
              m.useEffect(() => {
                let e = document.querySelectorAll("[data-radix-focus-guard]");
                return (
                  document.body.insertAdjacentElement("afterbegin", e[0] ?? iX()),
                  document.body.insertAdjacentElement("beforeend", e[1] ?? iX()),
                  iG++,
                  () => {
                    (1 === iG &&
                      document
                        .querySelectorAll("[data-radix-focus-guard]")
                        .forEach((e) => e.remove()),
                      iG--);
                  }
                );
              }, []));
            let I = m.useCallback(
              (e) =>
                M.current === j.current?.side &&
                (function (e, t) {
                  return (
                    !!t &&
                    (function (e, t) {
                      let { x: n, y: r } = e,
                        i = !1;
                      for (let e = 0, o = t.length - 1; e < t.length; o = e++) {
                        let a = t[e],
                          s = t[o],
                          l = a.x,
                          u = a.y,
                          c = s.x,
                          d = s.y;
                        u > r != d > r && n < ((c - l) * (r - u)) / (d - u) + l && (i = !i);
                      }
                      return i;
                    })({ x: e.clientX, y: e.clientY }, t)
                  );
                })(e, j.current?.area),
              [],
            );
            return (0, p.jsx)(s7, {
              scope: n,
              searchRef: P,
              onItemEnter: m.useCallback(
                (e) => {
                  I(e) && e.preventDefault();
                },
                [I],
              ),
              onItemLeave: m.useCallback(
                (e) => {
                  I(e) || (C.current?.focus(), E(null));
                },
                [I],
              ),
              onTriggerLeave: m.useCallback(
                (e) => {
                  I(e) && e.preventDefault();
                },
                [I],
              ),
              pointerGraceTimerRef: D,
              onPointerGraceIntentChange: m.useCallback((e) => {
                j.current = e;
              }, []),
              children: (0, p.jsx)(N, {
                ...(g ? { as: lr, allowPinchZoom: !0 } : void 0),
                children: (0, p.jsx)(i1, {
                  asChild: !0,
                  trapped: i,
                  onMountAutoFocus: iP(o, (e) => {
                    (e.preventDefault(), C.current?.focus({ preventScroll: !0 }));
                  }),
                  onUnmountAutoFocus: a,
                  children: (0, p.jsx)(iZ, {
                    asChild: !0,
                    disableOutsidePointerEvents: s,
                    onEscapeKeyDown: u,
                    onPointerDownOutside: c,
                    onFocusOutside: d,
                    onInteractOutside: h,
                    onDismiss: f,
                    children: (0, p.jsx)(aZ, {
                      asChild: !0,
                      ...w,
                      dir: x.dir,
                      orientation: "vertical",
                      loop: r,
                      currentTabStopId: S,
                      onCurrentTabStopIdChange: E,
                      onEntryFocus: iP(l, (e) => {
                        x.isUsingKeyboardRef.current || e.preventDefault();
                      }),
                      preventScrollOnEntryFocus: !0,
                      children: (0, p.jsx)(aA, {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": lj(v.open),
                        "data-radix-menu-content": "",
                        dir: x.dir,
                        ...b,
                        ...y,
                        ref: T,
                        style: { outline: "none", ...y.style },
                        onKeyDown: iP(y.onKeyDown, (e) => {
                          let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget,
                            n = e.ctrlKey || e.altKey || e.metaKey,
                            r = 1 === e.key.length;
                          t && ("Tab" === e.key && e.preventDefault(), !n && r && L(e.key));
                          let i = C.current;
                          if (e.target !== i || !sB.includes(e.key)) return;
                          e.preventDefault();
                          let o = k()
                            .filter((e) => !e.disabled)
                            .map((e) => e.ref.current);
                          (sq.includes(e.key) && o.reverse(),
                            (function (e) {
                              let t = document.activeElement;
                              for (let n of e)
                                if (n === t || (n.focus(), document.activeElement !== t)) return;
                            })(o));
                        }),
                        onBlur: iP(e.onBlur, (e) => {
                          e.currentTarget.contains(e.target) ||
                            (window.clearTimeout(A.current), (P.current = ""));
                        }),
                        onPointerMove: iP(
                          e.onPointerMove,
                          lN((e) => {
                            let t = e.target,
                              n = R.current !== e.clientX;
                            if (e.currentTarget.contains(t) && n) {
                              let t = e.clientX > R.current ? "right" : "left";
                              ((M.current = t), (R.current = e.clientX));
                            }
                          }),
                        ),
                      }),
                    }),
                  }),
                }),
              }),
            });
          });
        le.displayName = s6;
        var lo = m.forwardRef((e, t) => {
          let { __scopeMenu: n, ...r } = e;
          return (0, p.jsx)(iO.div, { role: "group", ...r, ref: t });
        });
        lo.displayName = "MenuGroup";
        var la = m.forwardRef((e, t) => {
          let { __scopeMenu: n, ...r } = e;
          return (0, p.jsx)(iO.div, { ...r, ref: t });
        });
        la.displayName = "MenuLabel";
        var ls = "MenuItem",
          ll = "menu.itemSelect",
          lu = m.forwardRef((e, t) => {
            let { disabled: n = !1, onSelect: r, ...i } = e,
              o = m.useRef(null),
              a = s0(ls, e.__scopeMenu),
              s = s8(ls, e.__scopeMenu),
              l = ig(t, o),
              u = m.useRef(!1);
            return (0, p.jsx)(lc, {
              ...i,
              ref: l,
              disabled: n,
              onClick: iP(e.onClick, () => {
                let e = o.current;
                if (!n && e) {
                  let t = new CustomEvent(ll, { bubbles: !0, cancelable: !0 });
                  (e.addEventListener(ll, (e) => r?.(e), { once: !0 }),
                    iF(e, t),
                    t.defaultPrevented ? (u.current = !1) : a.onClose());
                }
              }),
              onPointerDown: (t) => {
                (e.onPointerDown?.(t), (u.current = !0));
              },
              onPointerUp: iP(e.onPointerUp, (e) => {
                u.current || e.currentTarget?.click();
              }),
              onKeyDown: iP(e.onKeyDown, (e) => {
                let t = "" !== s.searchRef.current;
                !n &&
                  (!t || " " !== e.key) &&
                  sV.includes(e.key) &&
                  (e.currentTarget.click(), e.preventDefault());
              }),
            });
          });
        lu.displayName = ls;
        var lc = m.forwardRef((e, t) => {
            let { __scopeMenu: n, disabled: r = !1, textValue: i, ...o } = e,
              a = s8(ls, n),
              s = sG(n),
              l = m.useRef(null),
              u = ig(t, l),
              [c, d] = m.useState(!1),
              [h, f] = m.useState("");
            return (
              m.useEffect(() => {
                let e = l.current;
                e && f((e.textContent ?? "").trim());
              }, [o.children]),
              (0, p.jsx)(sH.ItemSlot, {
                scope: n,
                disabled: r,
                textValue: i ?? h,
                children: (0, p.jsx)(aG, {
                  asChild: !0,
                  ...s,
                  focusable: !r,
                  children: (0, p.jsx)(iO.div, {
                    role: "menuitem",
                    "data-highlighted": c ? "" : void 0,
                    "aria-disabled": r || void 0,
                    "data-disabled": r ? "" : void 0,
                    ...o,
                    ref: u,
                    onPointerMove: iP(
                      e.onPointerMove,
                      lN((e) => {
                        r
                          ? a.onItemLeave(e)
                          : (a.onItemEnter(e),
                            e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
                      }),
                    ),
                    onPointerLeave: iP(
                      e.onPointerLeave,
                      lN((e) => a.onItemLeave(e)),
                    ),
                    onFocus: iP(e.onFocus, () => d(!0)),
                    onBlur: iP(e.onBlur, () => d(!1)),
                  }),
                }),
              })
            );
          }),
          ld = m.forwardRef((e, t) => {
            let { checked: n = !1, onCheckedChange: r, ...i } = e;
            return (0, p.jsx)(lx, {
              scope: e.__scopeMenu,
              checked: n,
              children: (0, p.jsx)(lu, {
                role: "menuitemcheckbox",
                "aria-checked": lM(n) ? "mixed" : n,
                ...i,
                ref: t,
                "data-state": lR(n),
                onSelect: iP(i.onSelect, () => r?.(!!lM(n) || !n), {
                  checkForDefaultPrevented: !1,
                }),
              }),
            });
          });
        ld.displayName = "MenuCheckboxItem";
        var lh = "MenuRadioGroup",
          [lf, lp] = sZ(lh, { value: void 0, onValueChange: () => {} }),
          lm = m.forwardRef((e, t) => {
            let { value: n, onValueChange: r, ...i } = e,
              o = iH(r);
            return (0, p.jsx)(lf, {
              scope: e.__scopeMenu,
              value: n,
              onValueChange: o,
              children: (0, p.jsx)(lo, { ...i, ref: t }),
            });
          });
        lm.displayName = lh;
        var lg = "MenuRadioItem",
          ly = m.forwardRef((e, t) => {
            let { value: n, ...r } = e,
              i = lp(lg, e.__scopeMenu),
              o = n === i.value;
            return (0, p.jsx)(lx, {
              scope: e.__scopeMenu,
              checked: o,
              children: (0, p.jsx)(lu, {
                role: "menuitemradio",
                "aria-checked": o,
                ...r,
                ref: t,
                "data-state": lR(o),
                onSelect: iP(r.onSelect, () => i.onValueChange?.(n), {
                  checkForDefaultPrevented: !1,
                }),
              }),
            });
          });
        ly.displayName = lg;
        var lv = "MenuItemIndicator",
          [lx, lb] = sZ(lv, { checked: !1 }),
          lw = m.forwardRef((e, t) => {
            let { __scopeMenu: n, forceMount: r, ...i } = e,
              o = lb(lv, n);
            return (0, p.jsx)(aI, {
              present: r || lM(o.checked) || !0 === o.checked,
              children: (0, p.jsx)(iO.span, { ...i, ref: t, "data-state": lR(o.checked) }),
            });
          });
        lw.displayName = lv;
        var lk = m.forwardRef((e, t) => {
          let { __scopeMenu: n, ...r } = e;
          return (0, p.jsx)(iO.div, {
            role: "separator",
            "aria-orientation": "horizontal",
            ...r,
            ref: t,
          });
        });
        lk.displayName = "MenuSeparator";
        var lS = m.forwardRef((e, t) => {
          let { __scopeMenu: n, ...r } = e,
            i = sK(n);
          return (0, p.jsx)(aj, { ...i, ...r, ref: t });
        });
        lS.displayName = "MenuArrow";
        var [lE, lC] = sZ("MenuSub"),
          lT = "MenuSubTrigger",
          lA = m.forwardRef((e, t) => {
            let n = sJ(lT, e.__scopeMenu),
              r = s0(lT, e.__scopeMenu),
              i = lC(lT, e.__scopeMenu),
              o = s8(lT, e.__scopeMenu),
              a = m.useRef(null),
              { pointerGraceTimerRef: s, onPointerGraceIntentChange: l } = o,
              u = { __scopeMenu: e.__scopeMenu },
              c = m.useCallback(() => {
                (a.current && window.clearTimeout(a.current), (a.current = null));
              }, []);
            return (
              m.useEffect(() => c, [c]),
              m.useEffect(() => {
                let e = s.current;
                return () => {
                  (window.clearTimeout(e), l(null));
                };
              }, [s, l]),
              (0, p.jsx)(s2, {
                asChild: !0,
                ...u,
                children: (0, p.jsx)(lc, {
                  id: i.triggerId,
                  "aria-haspopup": "menu",
                  "aria-expanded": n.open,
                  "aria-controls": i.contentId,
                  "data-state": lj(n.open),
                  ...e,
                  ref: im(t, i.onTriggerChange),
                  onClick: (t) => {
                    (e.onClick?.(t),
                      e.disabled ||
                        t.defaultPrevented ||
                        (t.currentTarget.focus(), n.open || n.onOpenChange(!0)));
                  },
                  onPointerMove: iP(
                    e.onPointerMove,
                    lN((t) => {
                      (o.onItemEnter(t),
                        t.defaultPrevented ||
                          e.disabled ||
                          n.open ||
                          a.current ||
                          (o.onPointerGraceIntentChange(null),
                          (a.current = window.setTimeout(() => {
                            (n.onOpenChange(!0), c());
                          }, 100))));
                    }),
                  ),
                  onPointerLeave: iP(
                    e.onPointerLeave,
                    lN((e) => {
                      c();
                      let t = n.content?.getBoundingClientRect();
                      if (t) {
                        let r = n.content?.dataset.side,
                          i = "right" === r,
                          a = t[i ? "left" : "right"],
                          l = t[i ? "right" : "left"];
                        (o.onPointerGraceIntentChange({
                          area: [
                            { x: e.clientX + (i ? -5 : 5), y: e.clientY },
                            { x: a, y: t.top },
                            { x: l, y: t.top },
                            { x: l, y: t.bottom },
                            { x: a, y: t.bottom },
                          ],
                          side: r,
                        }),
                          window.clearTimeout(s.current),
                          (s.current = window.setTimeout(
                            () => o.onPointerGraceIntentChange(null),
                            300,
                          )));
                      } else {
                        if ((o.onTriggerLeave(e), e.defaultPrevented)) return;
                        o.onPointerGraceIntentChange(null);
                      }
                    }),
                  ),
                  onKeyDown: iP(e.onKeyDown, (t) => {
                    let i = "" !== o.searchRef.current;
                    !e.disabled &&
                      (!i || " " !== t.key) &&
                      s_[r.dir].includes(t.key) &&
                      (n.onOpenChange(!0), n.content?.focus(), t.preventDefault());
                  }),
                }),
              })
            );
          });
        lA.displayName = lT;
        var lP = "MenuSubContent",
          lD = m.forwardRef((e, t) => {
            let n = s3(s6, e.__scopeMenu),
              { forceMount: r = n.forceMount, ...i } = e,
              o = sJ(s6, e.__scopeMenu),
              a = s0(s6, e.__scopeMenu),
              s = lC(lP, e.__scopeMenu),
              l = m.useRef(null),
              u = ig(t, l);
            return (0, p.jsx)(sH.Provider, {
              scope: e.__scopeMenu,
              children: (0, p.jsx)(aI, {
                present: r || o.open,
                children: (0, p.jsx)(sH.Slot, {
                  scope: e.__scopeMenu,
                  children: (0, p.jsx)(li, {
                    id: s.contentId,
                    "aria-labelledby": s.triggerId,
                    ...i,
                    ref: u,
                    align: "start",
                    side: "rtl" === a.dir ? "left" : "right",
                    disableOutsidePointerEvents: !1,
                    disableOutsideScroll: !1,
                    trapFocus: !1,
                    onOpenAutoFocus: (e) => {
                      (a.isUsingKeyboardRef.current && l.current?.focus(), e.preventDefault());
                    },
                    onCloseAutoFocus: (e) => e.preventDefault(),
                    onFocusOutside: iP(e.onFocusOutside, (e) => {
                      e.target !== s.trigger && o.onOpenChange(!1);
                    }),
                    onEscapeKeyDown: iP(e.onEscapeKeyDown, (e) => {
                      (a.onClose(), e.preventDefault());
                    }),
                    onKeyDown: iP(e.onKeyDown, (e) => {
                      let t = e.currentTarget.contains(e.target),
                        n = sz[a.dir].includes(e.key);
                      t && n && (o.onOpenChange(!1), s.trigger?.focus(), e.preventDefault());
                    }),
                  }),
                }),
              }),
            });
          });
        function lj(e) {
          return e ? "open" : "closed";
        }
        function lM(e) {
          return "indeterminate" === e;
        }
        function lR(e) {
          return lM(e) ? "indeterminate" : e ? "checked" : "unchecked";
        }
        function lN(e) {
          return (t) => ("mouse" === t.pointerType ? e(t) : void 0);
        }
        lD.displayName = lP;
        var lL = "DropdownMenu",
          [lI, lO] = iD(lL, [sY]),
          lF = sY(),
          [lV, lq] = lI(lL),
          lB = (e) => {
            let {
                __scopeDropdownMenu: t,
                children: n,
                dir: r,
                open: i,
                defaultOpen: o,
                onOpenChange: a,
                modal: s = !0,
              } = e,
              l = lF(t),
              u = m.useRef(null),
              [c, d] = iR({ prop: i, defaultProp: o ?? !1, onChange: a, caller: lL });
            return (0, p.jsx)(lV, {
              scope: t,
              triggerId: i8(),
              triggerRef: u,
              contentId: i8(),
              open: c,
              onOpenChange: d,
              onOpenToggle: m.useCallback(() => d((e) => !e), [d]),
              modal: s,
              children: (0, p.jsx)(s1, {
                ...l,
                open: c,
                onOpenChange: d,
                dir: r,
                modal: s,
                children: n,
              }),
            });
          };
        lB.displayName = lL;
        var l_ = "DropdownMenuTrigger",
          lz = m.forwardRef((e, t) => {
            let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e,
              o = lq(l_, n),
              a = lF(n);
            return (0, p.jsx)(s2, {
              asChild: !0,
              ...a,
              children: (0, p.jsx)(iO.button, {
                type: "button",
                id: o.triggerId,
                "aria-haspopup": "menu",
                "aria-expanded": o.open,
                "aria-controls": o.open ? o.contentId : void 0,
                "data-state": o.open ? "open" : "closed",
                "data-disabled": r ? "" : void 0,
                disabled: r,
                ...i,
                ref: im(t, o.triggerRef),
                onPointerDown: iP(e.onPointerDown, (e) => {
                  r ||
                    0 !== e.button ||
                    !1 !== e.ctrlKey ||
                    (o.onOpenToggle(), o.open || e.preventDefault());
                }),
                onKeyDown: iP(e.onKeyDown, (e) => {
                  !r &&
                    (["Enter", " "].includes(e.key) && o.onOpenToggle(),
                    "ArrowDown" === e.key && o.onOpenChange(!0),
                    ["Enter", " ", "ArrowDown"].includes(e.key) && e.preventDefault());
                }),
              }),
            });
          });
        lz.displayName = l_;
        var lU = (e) => {
          let { __scopeDropdownMenu: t, ...n } = e,
            r = lF(t);
          return (0, p.jsx)(s9, { ...r, ...n });
        };
        lU.displayName = "DropdownMenuPortal";
        var lH = "DropdownMenuContent",
          lW = m.forwardRef((e, t) => {
            let { __scopeDropdownMenu: n, ...r } = e,
              i = lq(lH, n),
              o = lF(n),
              a = m.useRef(!1);
            return (0, p.jsx)(le, {
              id: i.contentId,
              "aria-labelledby": i.triggerId,
              ...o,
              ...r,
              ref: t,
              onCloseAutoFocus: iP(e.onCloseAutoFocus, (e) => {
                (a.current || i.triggerRef.current?.focus(), (a.current = !1), e.preventDefault());
              }),
              onInteractOutside: iP(e.onInteractOutside, (e) => {
                let t = e.detail.originalEvent,
                  n = 0 === t.button && !0 === t.ctrlKey,
                  r = 2 === t.button || n;
                (!i.modal || r) && (a.current = !0);
              }),
              style: {
                ...e.style,
                "--radix-dropdown-menu-content-transform-origin":
                  "var(--radix-popper-transform-origin)",
                "--radix-dropdown-menu-content-available-width":
                  "var(--radix-popper-available-width)",
                "--radix-dropdown-menu-content-available-height":
                  "var(--radix-popper-available-height)",
                "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)",
              },
            });
          });
        ((lW.displayName = lH),
          (m.forwardRef((e, t) => {
            let { __scopeDropdownMenu: n, ...r } = e,
              i = lF(n);
            return (0, p.jsx)(lo, { ...i, ...r, ref: t });
          }).displayName = "DropdownMenuGroup"));
        var l$ = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(la, { ...i, ...r, ref: t });
        });
        l$.displayName = "DropdownMenuLabel";
        var lZ = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(lu, { ...i, ...r, ref: t });
        });
        lZ.displayName = "DropdownMenuItem";
        var lY = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(ld, { ...i, ...r, ref: t });
        });
        ((lY.displayName = "DropdownMenuCheckboxItem"),
          (m.forwardRef((e, t) => {
            let { __scopeDropdownMenu: n, ...r } = e,
              i = lF(n);
            return (0, p.jsx)(lm, { ...i, ...r, ref: t });
          }).displayName = "DropdownMenuRadioGroup"));
        var lK = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(ly, { ...i, ...r, ref: t });
        });
        lK.displayName = "DropdownMenuRadioItem";
        var lG = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(lw, { ...i, ...r, ref: t });
        });
        lG.displayName = "DropdownMenuItemIndicator";
        var lX = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(lk, { ...i, ...r, ref: t });
        });
        ((lX.displayName = "DropdownMenuSeparator"),
          (m.forwardRef((e, t) => {
            let { __scopeDropdownMenu: n, ...r } = e,
              i = lF(n);
            return (0, p.jsx)(lS, { ...i, ...r, ref: t });
          }).displayName = "DropdownMenuArrow"));
        var lJ = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(lA, { ...i, ...r, ref: t });
        });
        lJ.displayName = "DropdownMenuSubTrigger";
        var lQ = m.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = lF(n);
          return (0, p.jsx)(lD, {
            ...i,
            ...r,
            ref: t,
            style: {
              ...e.style,
              "--radix-dropdown-menu-content-transform-origin":
                "var(--radix-popper-transform-origin)",
              "--radix-dropdown-menu-content-available-width":
                "var(--radix-popper-available-width)",
              "--radix-dropdown-menu-content-available-height":
                "var(--radix-popper-available-height)",
              "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
              "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)",
            },
          });
        });
        lQ.displayName = "DropdownMenuSubContent";
        let l0 = (0, r4.Z)("chevron-right", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]),
          l1 = (0, r4.Z)("circle", [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]]);
        ((m.forwardRef(({ className: e, inset: t, children: n, ...r }, i) =>
          (0, p.jsxs)(lJ, {
            ref: i,
            className: (0, ie.cn)(
              "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent",
              t && "pl-8",
              e,
            ),
            ...r,
            children: [n, p.jsx(l0, { className: "ml-auto h-4 w-4" })],
          }),
        ).displayName = lJ.displayName),
          (m.forwardRef(({ className: e, ...t }, n) =>
            p.jsx(lQ, {
              ref: n,
              className: (0, ie.cn)(
                "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                e,
              ),
              ...t,
            }),
          ).displayName = lQ.displayName));
        let l2 = m.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) =>
          p.jsx(lU, {
            children: p.jsx(lW, {
              ref: r,
              sideOffset: t,
              className: (0, ie.cn)(
                "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                e,
              ),
              ...n,
            }),
          }),
        );
        l2.displayName = lW.displayName;
        let l5 = m.forwardRef(({ className: e, inset: t, ...n }, r) =>
          p.jsx(lZ, {
            ref: r,
            className: (0, ie.cn)(
              "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
              t && "pl-8",
              e,
            ),
            ...n,
          }),
        );
        ((l5.displayName = lZ.displayName),
          (m.forwardRef(({ className: e, children: t, checked: n, ...r }, i) =>
            (0, p.jsxs)(lY, {
              ref: i,
              className: (0, ie.cn)(
                "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
                e,
              ),
              checked: n,
              ...r,
              children: [
                p.jsx("span", {
                  className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                  children: p.jsx(lG, { children: p.jsx(r7, { className: "h-4 w-4" }) }),
                }),
                t,
              ],
            }),
          ).displayName = lY.displayName),
          (m.forwardRef(({ className: e, children: t, ...n }, r) =>
            (0, p.jsxs)(lK, {
              ref: r,
              className: (0, ie.cn)(
                "relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
                e,
              ),
              ...n,
              children: [
                p.jsx("span", {
                  className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                  children: p.jsx(lG, {
                    children: p.jsx(l1, { className: "h-2 w-2 fill-current" }),
                  }),
                }),
                t,
              ],
            }),
          ).displayName = lK.displayName));
        let l4 = m.forwardRef(({ className: e, inset: t, ...n }, r) =>
          p.jsx(l$, {
            ref: r,
            className: (0, ie.cn)("px-2 py-1.5 text-sm font-semibold", t && "pl-8", e),
            ...n,
          }),
        );
        l4.displayName = l$.displayName;
        let l3 = m.forwardRef(({ className: e, ...t }, n) =>
          p.jsx(lX, { ref: n, className: (0, ie.cn)("-mx-1 my-1 h-px bg-muted", e), ...t }),
        );
        l3.displayName = lX.displayName;
        let l9 = (0, m.createContext)({});
        function l6(e) {
          let t = (0, m.useRef)(null);
          return (null === t.current && (t.current = e()), t.current);
        }
        let l7 = "undefined" != typeof window ? m.useLayoutEffect : m.useEffect,
          l8 = (0, m.createContext)(null);
        function ue(e) {
          return "object" == typeof e && null !== e;
        }
        function ut(e) {
          return ue(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
        }
        let un = (0, m.createContext)({
          transformPagePoint: (e) => e,
          isStatic: !1,
          reducedMotion: "never",
        });
        function ur(e, t) {
          if ("function" == typeof e) return e(t);
          null != e && (e.current = t);
        }
        class ui extends m.Component {
          getSnapshotBeforeUpdate(e) {
            let t = this.props.childRef.current;
            if (ut(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
              let e = t.offsetParent,
                n = (ut(e) && e.offsetWidth) || 0,
                r = (ut(e) && e.offsetHeight) || 0,
                i = getComputedStyle(t),
                o = this.props.sizeRef.current;
              ((o.height = parseFloat(i.height)),
                (o.width = parseFloat(i.width)),
                (o.top = t.offsetTop),
                (o.left = t.offsetLeft),
                (o.right = n - o.width - o.left),
                (o.bottom = r - o.height - o.top));
            }
            return null;
          }
          componentDidUpdate() {}
          render() {
            return this.props.children;
          }
        }
        function uo({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i, pop: o }) {
          let a = (0, m.useId)(),
            s = (0, m.useRef)(null),
            l = (0, m.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
            { nonce: u } = (0, m.useContext)(un),
            c = (function (...e) {
              return m.useCallback(
                (function (...e) {
                  return (t) => {
                    let n = !1,
                      r = e.map((e) => {
                        let r = ur(e, t);
                        return (n || "function" != typeof r || (n = !0), r);
                      });
                    if (n)
                      return () => {
                        for (let t = 0; t < r.length; t++) {
                          let n = r[t];
                          "function" == typeof n ? n() : ur(e[t], null);
                        }
                      };
                  };
                })(...e),
                e,
              );
            })(s, e.props?.ref ?? e?.ref);
          return (
            (0, m.useInsertionEffect)(() => {
              let { width: e, height: c, top: d, left: h, right: f, bottom: p } = l.current;
              if (t || !1 === o || !s.current || !e || !c) return;
              let m = "left" === n ? `left: ${h}` : `right: ${f}`,
                g = "bottom" === r ? `bottom: ${p}` : `top: ${d}`;
              s.current.dataset.motionPopId = a;
              let y = document.createElement("style");
              u && (y.nonce = u);
              let v = i ?? document.head;
              return (
                v.appendChild(y),
                y.sheet &&
                  y.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${c}px !important;
            ${m}px !important;
            ${g}px !important;
          }
        `),
                () => {
                  (s.current?.removeAttribute("data-motion-pop-id"),
                    v.contains(y) && v.removeChild(y));
                }
              );
            }, [t]),
            (0, p.jsx)(ui, {
              isPresent: t,
              childRef: s,
              sizeRef: l,
              pop: o,
              children: !1 === o ? e : m.cloneElement(e, { ref: c }),
            })
          );
        }
        let ua = ({
          children: e,
          initial: t,
          isPresent: n,
          onExitComplete: r,
          custom: i,
          presenceAffectsLayout: o,
          mode: a,
          anchorX: s,
          anchorY: l,
          root: u,
        }) => {
          let c = l6(us),
            d = (0, m.useId)(),
            h = !0,
            f = (0, m.useMemo)(
              () => (
                (h = !1),
                {
                  id: d,
                  initial: t,
                  isPresent: n,
                  custom: i,
                  onExitComplete: (e) => {
                    for (let t of (c.set(e, !0), c.values())) if (!t) return;
                    r && r();
                  },
                  register: (e) => (c.set(e, !1), () => c.delete(e)),
                }
              ),
              [n, c, r],
            );
          return (
            o && h && (f = { ...f }),
            (0, m.useMemo)(() => {
              c.forEach((e, t) => c.set(t, !1));
            }, [n]),
            m.useEffect(() => {
              n || c.size || !r || r();
            }, [n]),
            (e = (0, p.jsx)(uo, {
              pop: "popLayout" === a,
              isPresent: n,
              anchorX: s,
              anchorY: l,
              root: u,
              children: e,
            })),
            (0, p.jsx)(l8.Provider, { value: f, children: e })
          );
        };
        function us() {
          return new Map();
        }
        function ul(e = !0) {
          let t = (0, m.useContext)(l8);
          if (null === t) return [!0, null];
          let { isPresent: n, onExitComplete: r, register: i } = t,
            o = (0, m.useId)(),
            a = (0, m.useCallback)(() => e && r && r(o), [o, r, e]);
          return !n && r ? [!1, a] : [!0];
        }
        let uu = (e) => e.key || "";
        function uc(e) {
          let t = [];
          return (
            m.Children.forEach(e, (e) => {
              (0, m.isValidElement)(e) && t.push(e);
            }),
            t
          );
        }
        let ud = ({
            children: e,
            custom: t,
            initial: n = !0,
            onExitComplete: r,
            presenceAffectsLayout: i = !0,
            mode: o = "sync",
            propagate: a = !1,
            anchorX: s = "left",
            anchorY: l = "top",
            root: u,
          }) => {
            let [c, d] = ul(a),
              h = (0, m.useMemo)(() => uc(e), [e]),
              f = a && !c ? [] : h.map(uu),
              g = (0, m.useRef)(!0),
              y = (0, m.useRef)(h),
              v = l6(() => new Map()),
              x = (0, m.useRef)(new Set()),
              [b, w] = (0, m.useState)(h),
              [k, S] = (0, m.useState)(h);
            l7(() => {
              ((g.current = !1), (y.current = h));
              for (let e = 0; e < k.length; e++) {
                let t = uu(k[e]);
                f.includes(t)
                  ? (v.delete(t), x.current.delete(t))
                  : !0 !== v.get(t) && v.set(t, !1);
              }
            }, [k, f.length, f.join("-")]);
            let E = [];
            if (h !== b) {
              let e = [...h];
              for (let t = 0; t < k.length; t++) {
                let n = k[t],
                  r = uu(n);
                f.includes(r) || (e.splice(t, 0, n), E.push(n));
              }
              return ("wait" === o && E.length && (e = E), S(uc(e)), w(h), null);
            }
            let { forceRender: C } = (0, m.useContext)(l9);
            return (0, p.jsx)(p.Fragment, {
              children: k.map((e) => {
                let m = uu(e),
                  b = (!a || !!c) && (h === k || f.includes(m));
                return (0, p.jsx)(
                  ua,
                  {
                    isPresent: b,
                    initial: (!g.current || !!n) && void 0,
                    custom: t,
                    presenceAffectsLayout: i,
                    mode: o,
                    root: u,
                    onExitComplete: b
                      ? void 0
                      : () => {
                          if (x.current.has(m) || !v.has(m)) return;
                          (x.current.add(m), v.set(m, !0));
                          let e = !0;
                          (v.forEach((t) => {
                            t || (e = !1);
                          }),
                            e && (C?.(), S(y.current), a && d?.(), r && r()));
                        },
                    anchorX: s,
                    anchorY: l,
                    children: e,
                  },
                  m,
                );
              }),
            });
          },
          uh = [
            "transformPerspective",
            "x",
            "y",
            "z",
            "translateX",
            "translateY",
            "translateZ",
            "scale",
            "scaleX",
            "scaleY",
            "rotate",
            "rotateX",
            "rotateY",
            "rotateZ",
            "skew",
            "skewX",
            "skewY",
          ],
          uf = new Set(uh),
          up = (e, t, n) => (n > t ? t : n < e ? e : n),
          um = { test: (e) => "number" == typeof e, parse: parseFloat, transform: (e) => e },
          ug = { ...um, transform: (e) => up(0, 1, e) },
          uy = { ...um, default: 1 },
          uv = (e) => Math.round(1e5 * e) / 1e5,
          ux = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
          ub =
            /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
          uw = (e, t) => (n) =>
            !!(
              ("string" == typeof n && ub.test(n) && n.startsWith(e)) ||
              (t && null != n && Object.prototype.hasOwnProperty.call(n, t))
            ),
          uk = (e, t, n) => (r) => {
            if ("string" != typeof r) return r;
            let [i, o, a, s] = r.match(ux);
            return {
              [e]: parseFloat(i),
              [t]: parseFloat(o),
              [n]: parseFloat(a),
              alpha: void 0 !== s ? parseFloat(s) : 1,
            };
          },
          uS = (e) => up(0, 255, e),
          uE = { ...um, transform: (e) => Math.round(uS(e)) },
          uC = {
            test: uw("rgb", "red"),
            parse: uk("red", "green", "blue"),
            transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
              "rgba(" +
              uE.transform(e) +
              ", " +
              uE.transform(t) +
              ", " +
              uE.transform(n) +
              ", " +
              uv(ug.transform(r)) +
              ")",
          },
          uT = {
            test: uw("#"),
            parse: function (e) {
              let t = "",
                n = "",
                r = "",
                i = "";
              return (
                e.length > 5
                  ? ((t = e.substring(1, 3)),
                    (n = e.substring(3, 5)),
                    (r = e.substring(5, 7)),
                    (i = e.substring(7, 9)))
                  : ((t = e.substring(1, 2)),
                    (n = e.substring(2, 3)),
                    (r = e.substring(3, 4)),
                    (i = e.substring(4, 5)),
                    (t += t),
                    (n += n),
                    (r += r),
                    (i += i)),
                {
                  red: parseInt(t, 16),
                  green: parseInt(n, 16),
                  blue: parseInt(r, 16),
                  alpha: i ? parseInt(i, 16) / 255 : 1,
                }
              );
            },
            transform: uC.transform,
          },
          uA = (e) => ({
            test: (t) => "string" == typeof t && t.endsWith(e) && 1 === t.split(" ").length,
            parse: parseFloat,
            transform: (t) => `${t}${e}`,
          }),
          uP = uA("deg"),
          uD = uA("%"),
          uj = uA("px"),
          uM = uA("vh"),
          uR = uA("vw"),
          uN = { ...uD, parse: (e) => uD.parse(e) / 100, transform: (e) => uD.transform(100 * e) },
          uL = {
            test: uw("hsl", "hue"),
            parse: uk("hue", "saturation", "lightness"),
            transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
              "hsla(" +
              Math.round(e) +
              ", " +
              uD.transform(uv(t)) +
              ", " +
              uD.transform(uv(n)) +
              ", " +
              uv(ug.transform(r)) +
              ")",
          },
          uI = {
            test: (e) => uC.test(e) || uT.test(e) || uL.test(e),
            parse: (e) => (uC.test(e) ? uC.parse(e) : uL.test(e) ? uL.parse(e) : uT.parse(e)),
            transform: (e) =>
              "string" == typeof e
                ? e
                : e.hasOwnProperty("red")
                  ? uC.transform(e)
                  : uL.transform(e),
            getAnimatableNone: (e) => {
              let t = uI.parse(e);
              return ((t.alpha = 0), uI.transform(t));
            },
          },
          uO =
            /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
          uF = "number",
          uV = "color",
          uq =
            /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
        function uB(e) {
          let t = e.toString(),
            n = [],
            r = { color: [], number: [], var: [] },
            i = [],
            o = 0,
            a = t
              .replace(
                uq,
                (e) => (
                  uI.test(e)
                    ? (r.color.push(o), i.push(uV), n.push(uI.parse(e)))
                    : e.startsWith("var(")
                      ? (r.var.push(o), i.push("var"), n.push(e))
                      : (r.number.push(o), i.push(uF), n.push(parseFloat(e))),
                  ++o,
                  "${}"
                ),
              )
              .split("${}");
          return { values: n, split: a, indexes: r, types: i };
        }
        function u_({ split: e, types: t }) {
          let n = e.length;
          return (r) => {
            let i = "";
            for (let o = 0; o < n; o++)
              if (((i += e[o]), void 0 !== r[o])) {
                let e = t[o];
                e === uF ? (i += uv(r[o])) : e === uV ? (i += uI.transform(r[o])) : (i += r[o]);
              }
            return i;
          };
        }
        let uz = (e) => ("number" == typeof e ? 0 : uI.test(e) ? uI.getAnimatableNone(e) : e),
          uU = (e, t) => ("number" == typeof e ? (t?.trim().endsWith("/") ? e : 0) : uz(e)),
          uH = {
            test: function (e) {
              return (
                isNaN(e) &&
                "string" == typeof e &&
                (e.match(ux)?.length || 0) + (e.match(uO)?.length || 0) > 0
              );
            },
            parse: function (e) {
              return uB(e).values;
            },
            createTransformer: function (e) {
              return u_(uB(e));
            },
            getAnimatableNone: function (e) {
              let t = uB(e);
              return u_(t)(t.values.map((e, n) => uU(e, t.split[n])));
            },
          },
          uW = new Set(["brightness", "contrast", "saturate", "opacity"]);
        function u$(e) {
          let [t, n] = e.slice(0, -1).split("(");
          if ("drop-shadow" === t) return e;
          let [r] = n.match(ux) || [];
          if (!r) return e;
          let i = n.replace(r, ""),
            o = uW.has(t) ? 1 : 0;
          return (r !== n && (o *= 100), t + "(" + o + i + ")");
        }
        let uZ = /\b([a-z-]*)\(.*?\)/gu,
          uY = {
            ...uH,
            getAnimatableNone: (e) => {
              let t = e.match(uZ);
              return t ? t.map(u$).join(" ") : e;
            },
          },
          uK = {
            ...uH,
            getAnimatableNone: (e) => {
              let t = uH.parse(e);
              return uH.createTransformer(e)(
                t.map((e) =>
                  "number" == typeof e ? 0 : "object" == typeof e ? { ...e, alpha: 1 } : e,
                ),
              );
            },
          },
          uG = { ...um, transform: Math.round },
          uX = {
            borderWidth: uj,
            borderTopWidth: uj,
            borderRightWidth: uj,
            borderBottomWidth: uj,
            borderLeftWidth: uj,
            borderRadius: uj,
            borderTopLeftRadius: uj,
            borderTopRightRadius: uj,
            borderBottomRightRadius: uj,
            borderBottomLeftRadius: uj,
            width: uj,
            maxWidth: uj,
            height: uj,
            maxHeight: uj,
            top: uj,
            right: uj,
            bottom: uj,
            left: uj,
            inset: uj,
            insetBlock: uj,
            insetBlockStart: uj,
            insetBlockEnd: uj,
            insetInline: uj,
            insetInlineStart: uj,
            insetInlineEnd: uj,
            padding: uj,
            paddingTop: uj,
            paddingRight: uj,
            paddingBottom: uj,
            paddingLeft: uj,
            paddingBlock: uj,
            paddingBlockStart: uj,
            paddingBlockEnd: uj,
            paddingInline: uj,
            paddingInlineStart: uj,
            paddingInlineEnd: uj,
            margin: uj,
            marginTop: uj,
            marginRight: uj,
            marginBottom: uj,
            marginLeft: uj,
            marginBlock: uj,
            marginBlockStart: uj,
            marginBlockEnd: uj,
            marginInline: uj,
            marginInlineStart: uj,
            marginInlineEnd: uj,
            fontSize: uj,
            backgroundPositionX: uj,
            backgroundPositionY: uj,
            rotate: uP,
            rotateX: uP,
            rotateY: uP,
            rotateZ: uP,
            scale: uy,
            scaleX: uy,
            scaleY: uy,
            scaleZ: uy,
            skew: uP,
            skewX: uP,
            skewY: uP,
            distance: uj,
            translateX: uj,
            translateY: uj,
            translateZ: uj,
            x: uj,
            y: uj,
            z: uj,
            perspective: uj,
            transformPerspective: uj,
            opacity: ug,
            originX: uN,
            originY: uN,
            originZ: uj,
            zIndex: uG,
            fillOpacity: ug,
            strokeOpacity: ug,
            numOctaves: uG,
          },
          uJ = {
            ...uX,
            color: uI,
            backgroundColor: uI,
            outlineColor: uI,
            fill: uI,
            stroke: uI,
            borderColor: uI,
            borderTopColor: uI,
            borderRightColor: uI,
            borderBottomColor: uI,
            borderLeftColor: uI,
            filter: uY,
            WebkitFilter: uY,
            mask: uK,
            WebkitMask: uK,
          },
          uQ = (e) => uJ[e],
          u0 = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
          u1 = () => ({ x: u0(), y: u0() }),
          u2 = () => ({ min: 0, max: 0 }),
          u5 = () => ({ x: u2(), y: u2() }),
          u4 = (e) => !!(e && e.getVelocity),
          u3 = new Set(["width", "height", "top", "left", "right", "bottom", ...uh]),
          u9 = (e) => (t) => t.test(e),
          u6 = [um, uj, uD, uP, uR, uM, { test: (e) => "auto" === e, parse: (e) => e }],
          u7 = (e) => u6.find(u9(e)),
          u8 = () => {},
          ce = () => {},
          ct = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
          cn = (e) => (t) => "string" == typeof t && t.startsWith(e),
          cr = cn("--"),
          ci = cn("var(--"),
          co = (e) => !!ci(e) && ca.test(e.split("/*")[0].trim()),
          ca =
            /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
        function cs(e) {
          return "string" == typeof e && e.split("/*")[0].includes("var(--");
        }
        let cl = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
          cu = (e) => (180 * e) / Math.PI,
          cc = (e) => ch(cu(Math.atan2(e[1], e[0]))),
          cd = {
            x: 4,
            y: 5,
            translateX: 4,
            translateY: 5,
            scaleX: 0,
            scaleY: 3,
            scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
            rotate: cc,
            rotateZ: cc,
            skewX: (e) => cu(Math.atan(e[1])),
            skewY: (e) => cu(Math.atan(e[2])),
            skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
          },
          ch = (e) => ((e %= 360) < 0 && (e += 360), e),
          cf = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
          cp = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
          cm = {
            x: 12,
            y: 13,
            z: 14,
            translateX: 12,
            translateY: 13,
            translateZ: 14,
            scaleX: cf,
            scaleY: cp,
            scale: (e) => (cf(e) + cp(e)) / 2,
            rotateX: (e) => ch(cu(Math.atan2(e[6], e[5]))),
            rotateY: (e) => ch(cu(Math.atan2(-e[2], e[0]))),
            rotateZ: cc,
            rotate: cc,
            skewX: (e) => cu(Math.atan(e[4])),
            skewY: (e) => cu(Math.atan(e[1])),
            skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
          };
        function cg(e) {
          return e.includes("scale") ? 1 : 0;
        }
        function cy(e, t) {
          let n, r;
          if (!e || "none" === e) return cg(t);
          let i = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
          if (i) ((n = cm), (r = i));
          else {
            let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
            ((n = cd), (r = t));
          }
          if (!r) return cg(t);
          let o = n[t],
            a = r[1].split(",").map(cx);
          return "function" == typeof o ? o(a) : a[o];
        }
        let cv = (e, t) => {
          let { transform: n = "none" } = getComputedStyle(e);
          return cy(n, t);
        };
        function cx(e) {
          return parseFloat(e.trim());
        }
        let cb = (e) => e === um || e === uj,
          cw = new Set(["x", "y", "z"]),
          ck = uh.filter((e) => !cw.has(e)),
          cS = {
            width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0", boxSizing: r }) => {
              let i = e.max - e.min;
              return "border-box" === r ? i : i - parseFloat(t) - parseFloat(n);
            },
            height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0", boxSizing: r }) => {
              let i = e.max - e.min;
              return "border-box" === r ? i : i - parseFloat(t) - parseFloat(n);
            },
            top: (e, { top: t }) => parseFloat(t),
            left: (e, { left: t }) => parseFloat(t),
            bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
            right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
            x: (e, { transform: t }) => cy(t, "x"),
            y: (e, { transform: t }) => cy(t, "y"),
          };
        ((cS.translateX = cS.x), (cS.translateY = cS.y));
        let cE = (e) => e,
          cC = {},
          cT = [
            "setup",
            "read",
            "resolveKeyframes",
            "preUpdate",
            "update",
            "preRender",
            "render",
            "postRender",
          ],
          cA = { value: null, addProjectionMetrics: null };
        function cP(e, t) {
          let n = !1,
            r = !0,
            i = { delta: 0, timestamp: 0, isProcessing: !1 },
            o = () => (n = !0),
            a = cT.reduce(
              (e, n) => (
                (e[n] = (function (e, t) {
                  let n = new Set(),
                    r = new Set(),
                    i = !1,
                    o = !1,
                    a = new WeakSet(),
                    s = { delta: 0, timestamp: 0, isProcessing: !1 },
                    l = 0;
                  function u(t) {
                    (a.has(t) && (c.schedule(t), e()), l++, t(s));
                  }
                  let c = {
                    schedule: (e, t = !1, o = !1) => {
                      let s = o && i ? n : r;
                      return (t && a.add(e), s.add(e), e);
                    },
                    cancel: (e) => {
                      (r.delete(e), a.delete(e));
                    },
                    process: (e) => {
                      if (((s = e), i)) {
                        o = !0;
                        return;
                      }
                      i = !0;
                      let a = n;
                      ((n = r),
                        (r = a),
                        n.forEach(u),
                        t && cA.value && cA.value.frameloop[t].push(l),
                        (l = 0),
                        n.clear(),
                        (i = !1),
                        o && ((o = !1), c.process(e)));
                    },
                  };
                  return c;
                })(o, t ? n : void 0)),
                e
              ),
              {},
            ),
            {
              setup: s,
              read: l,
              resolveKeyframes: u,
              preUpdate: c,
              update: d,
              preRender: h,
              render: f,
              postRender: p,
            } = a,
            m = () => {
              let o = cC.useManualTiming,
                a = o ? i.timestamp : performance.now();
              ((n = !1),
                o || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(a - i.timestamp, 40), 1)),
                (i.timestamp = a),
                (i.isProcessing = !0),
                s.process(i),
                l.process(i),
                u.process(i),
                c.process(i),
                d.process(i),
                h.process(i),
                f.process(i),
                p.process(i),
                (i.isProcessing = !1),
                n && t && ((r = !1), e(m)));
            },
            g = () => {
              ((n = !0), (r = !0), i.isProcessing || e(m));
            };
          return {
            schedule: cT.reduce((e, t) => {
              let r = a[t];
              return ((e[t] = (e, t = !1, i = !1) => (n || g(), r.schedule(e, t, i))), e);
            }, {}),
            cancel: (e) => {
              for (let t = 0; t < cT.length; t++) a[cT[t]].cancel(e);
            },
            state: i,
            steps: a,
          };
        }
        let {
            schedule: cD,
            cancel: cj,
            state: cM,
            steps: cR,
          } = cP("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : cE, !0),
          cN = new Set(),
          cL = !1,
          cI = !1,
          cO = !1;
        function cF() {
          if (cI) {
            let e = Array.from(cN).filter((e) => e.needsMeasurement),
              t = new Set(e.map((e) => e.element)),
              n = new Map();
            (t.forEach((e) => {
              let t = (function (e) {
                let t = [];
                return (
                  ck.forEach((n) => {
                    let r = e.getValue(n);
                    void 0 !== r && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
                  }),
                  t
                );
              })(e);
              t.length && (n.set(e, t), e.render());
            }),
              e.forEach((e) => e.measureInitialState()),
              t.forEach((e) => {
                e.render();
                let t = n.get(e);
                t &&
                  t.forEach(([t, n]) => {
                    e.getValue(t)?.set(n);
                  });
              }),
              e.forEach((e) => e.measureEndState()),
              e.forEach((e) => {
                void 0 !== e.suspendedScrollY && window.scrollTo(0, e.suspendedScrollY);
              }));
          }
          ((cI = !1), (cL = !1), cN.forEach((e) => e.complete(cO)), cN.clear());
        }
        function cV() {
          cN.forEach((e) => {
            (e.readKeyframes(), e.needsMeasurement && (cI = !0));
          });
        }
        class cq {
          constructor(e, t, n, r, i, o = !1) {
            ((this.state = "pending"),
              (this.isAsync = !1),
              (this.needsMeasurement = !1),
              (this.unresolvedKeyframes = [...e]),
              (this.onComplete = t),
              (this.name = n),
              (this.motionValue = r),
              (this.element = i),
              (this.isAsync = o));
          }
          scheduleResolve() {
            ((this.state = "scheduled"),
              this.isAsync
                ? (cN.add(this), cL || ((cL = !0), cD.read(cV), cD.resolveKeyframes(cF)))
                : (this.readKeyframes(), this.complete()));
          }
          readKeyframes() {
            let { unresolvedKeyframes: e, name: t, element: n, motionValue: r } = this;
            if (null === e[0]) {
              let i = r?.get(),
                o = e[e.length - 1];
              if (void 0 !== i) e[0] = i;
              else if (n && t) {
                let r = n.readValue(t, o);
                null != r && (e[0] = r);
              }
              (void 0 === e[0] && (e[0] = o), r && void 0 === i && r.set(e[0]));
            }
            !(function (e) {
              for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
            })(e);
          }
          setFinalKeyframe() {}
          measureInitialState() {}
          renderEndStyles() {}
          measureEndState() {}
          complete(e = !1) {
            ((this.state = "complete"),
              this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e),
              cN.delete(this));
          }
          cancel() {
            "scheduled" === this.state && (cN.delete(this), (this.state = "pending"));
          }
          resume() {
            "pending" === this.state && this.scheduleResolve();
          }
        }
        let cB = (e) => /^0[^.\s]+$/u.test(e),
          c_ = new Set([uY, uK]);
        function cz(e, t) {
          let n = uQ(e);
          return (c_.has(n) || (n = uH), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0);
        }
        let cU = new Set(["auto", "none", "0"]);
        class cH extends cq {
          constructor(e, t, n, r, i) {
            super(e, t, n, r, i, !0);
          }
          readKeyframes() {
            let { unresolvedKeyframes: e, element: t, name: n } = this;
            if (!t || !t.current) return;
            super.readKeyframes();
            for (let n = 0; n < e.length; n++) {
              let r = e[n];
              if ("string" == typeof r && co((r = r.trim()))) {
                let i = (function e(t, n, r = 1) {
                  ce(
                    r <= 4,
                    `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`,
                    "max-css-var-depth",
                  );
                  let [i, o] = (function (e) {
                    let t = cl.exec(e);
                    if (!t) return [,];
                    let [, n, r, i] = t;
                    return [`--${n ?? r}`, i];
                  })(t);
                  if (!i) return;
                  let a = window.getComputedStyle(n).getPropertyValue(i);
                  if (a) {
                    let e = a.trim();
                    return ct(e) ? parseFloat(e) : e;
                  }
                  return co(o) ? e(o, n, r + 1) : o;
                })(r, t.current);
                (void 0 !== i && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r));
              }
            }
            if ((this.resolveNoneKeyframes(), !u3.has(n) || 2 !== e.length)) return;
            let [r, i] = e,
              o = u7(r),
              a = u7(i);
            if (cs(r) !== cs(i) && cS[n]) {
              this.needsMeasurement = !0;
              return;
            }
            if (o !== a) {
              if (cb(o) && cb(a))
                for (let t = 0; t < e.length; t++) {
                  let n = e[t];
                  "string" == typeof n && (e[t] = parseFloat(n));
                }
              else cS[n] && (this.needsMeasurement = !0);
            }
          }
          resolveNoneKeyframes() {
            let { unresolvedKeyframes: e, name: t } = this,
              n = [];
            for (let t = 0; t < e.length; t++) {
              var r;
              (null === e[t] ||
                ("number" == typeof (r = e[t])
                  ? 0 === r
                  : null === r || "none" === r || "0" === r || cB(r))) &&
                n.push(t);
            }
            n.length &&
              (function (e, t, n) {
                let r,
                  i = 0;
                for (; i < e.length && !r; ) {
                  let t = e[i];
                  ("string" == typeof t && !cU.has(t) && uB(t).values.length && (r = e[i]), i++);
                }
                if (r && n) for (let i of t) e[i] = cz(n, r);
              })(e, n, t);
          }
          measureInitialState() {
            let { element: e, unresolvedKeyframes: t, name: n } = this;
            if (!e || !e.current) return;
            ("height" === n && (this.suspendedScrollY = window.pageYOffset),
              (this.measuredOrigin = cS[n](
                e.measureViewportBox(),
                window.getComputedStyle(e.current),
              )),
              (t[0] = this.measuredOrigin));
            let r = t[t.length - 1];
            void 0 !== r && e.getValue(n, r).jump(r, !1);
          }
          measureEndState() {
            let { element: e, name: t, unresolvedKeyframes: n } = this;
            if (!e || !e.current) return;
            let r = e.getValue(t);
            r && r.jump(this.measuredOrigin, !1);
            let i = n.length - 1,
              o = n[i];
            ((n[i] = cS[t](e.measureViewportBox(), window.getComputedStyle(e.current))),
              null !== o && void 0 === this.finalKeyframe && (this.finalKeyframe = o),
              this.removedTransforms?.length &&
                this.removedTransforms.forEach(([t, n]) => {
                  e.getValue(t).set(n);
                }),
              this.resolveNoneKeyframes());
          }
        }
        let cW = (e) => 1e3 * e,
          c$ = (e) => e / 1e3;
        function cZ(e, t) {
          -1 === e.indexOf(t) && e.push(t);
        }
        function cY(e, t) {
          let n = e.indexOf(t);
          n > -1 && e.splice(n, 1);
        }
        class cK {
          constructor() {
            this.subscriptions = [];
          }
          add(e) {
            return (cZ(this.subscriptions, e), () => cY(this.subscriptions, e));
          }
          notify(e, t, n) {
            let r = this.subscriptions.length;
            if (r) {
              if (1 === r) this.subscriptions[0](e, t, n);
              else
                for (let i = 0; i < r; i++) {
                  let r = this.subscriptions[i];
                  r && r(e, t, n);
                }
            }
          }
          getSize() {
            return this.subscriptions.length;
          }
          clear() {
            this.subscriptions.length = 0;
          }
        }
        let cG = (e) => e.startsWith("--");
        function cX(e, t, n) {
          cG(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
        }
        function cJ(e) {
          let t;
          return () => (void 0 === t && (t = e()), t);
        }
        let cQ = {};
        function c0(e, t) {
          let n = cJ(e);
          return () => cQ[t] ?? n();
        }
        let c1 = c0(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
          c2 = (e) => null !== e;
        function c5(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
          let o = e.filter(c2),
            a = i < 0 || (t && "loop" !== n && t % 2 == 1) ? 0 : o.length - 1;
          return a && void 0 !== r ? r : o[a];
        }
        class c4 {
          constructor() {
            this.updateFinished();
          }
          get finished() {
            return this._finished;
          }
          updateFinished() {
            this._finished = new Promise((e) => {
              this.resolve = e;
            });
          }
          notifyFinished() {
            this.resolve();
          }
          then(e, t) {
            return this.finished.then(e, t);
          }
        }
        let c3 = { layout: 0, mainThread: 0, waapi: 0 },
          c9 = (e) => Array.isArray(e) && "number" == typeof e[0],
          c6 = c0(() => {
            try {
              document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
            } catch (e) {
              return !1;
            }
            return !0;
          }, "linearEasing"),
          c7 = (e, t, n = 10) => {
            let r = "",
              i = Math.max(Math.round(t / n), 2);
            for (let t = 0; t < i; t++) r += Math.round(1e4 * e(t / (i - 1))) / 1e4 + ", ";
            return `linear(${r.substring(0, r.length - 2)})`;
          },
          c8 = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
          de = {
            linear: "linear",
            ease: "ease",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
            circIn: c8([0, 0.65, 0.55, 1]),
            circOut: c8([0.55, 0, 1, 0.45]),
            backIn: c8([0.31, 0.01, 0.66, -0.59]),
            backOut: c8([0.33, 1.53, 0.69, 0.99]),
          };
        function dt(e) {
          return "function" == typeof e && "applyToOptions" in e;
        }
        class dn extends c4 {
          constructor(e) {
            if (
              (super(),
              (this.finishedTime = null),
              (this.isStopped = !1),
              (this.manualStartTime = null),
              !e)
            )
              return;
            let {
              element: t,
              name: n,
              keyframes: r,
              pseudoElement: i,
              allowFlatten: o = !1,
              finalKeyframe: a,
              onComplete: s,
            } = e;
            ((this.isPseudoElement = !!i),
              (this.allowFlatten = o),
              (this.options = e),
              ce(
                "string" != typeof e.type,
                'Mini animate() doesn\'t support "type" as a string.',
                "mini-spring",
              ));
            let l = (function ({ type: e, ...t }) {
              return dt(e) && c6()
                ? e.applyToOptions(t)
                : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
            })(e);
            ((this.animation = (function (
              e,
              t,
              n,
              {
                delay: r = 0,
                duration: i = 300,
                repeat: o = 0,
                repeatType: a = "loop",
                ease: s = "easeOut",
                times: l,
              } = {},
              u,
            ) {
              let c = { [t]: n };
              l && (c.offset = l);
              let d = (function e(t, n) {
                if (t)
                  return "function" == typeof t
                    ? c6()
                      ? c7(t, n)
                      : "ease-out"
                    : c9(t)
                      ? c8(t)
                      : Array.isArray(t)
                        ? t.map((t) => e(t, n) || de.easeOut)
                        : de[t];
              })(s, i);
              (Array.isArray(d) && (c.easing = d), cA.value && c3.waapi++);
              let h = {
                delay: r,
                duration: i,
                easing: Array.isArray(d) ? "linear" : d,
                fill: "both",
                iterations: o + 1,
                direction: "reverse" === a ? "alternate" : "normal",
              };
              u && (h.pseudoElement = u);
              let f = e.animate(c, h);
              return (
                cA.value &&
                  f.finished.finally(() => {
                    c3.waapi--;
                  }),
                f
              );
            })(t, n, r, l, i)),
              !1 === l.autoplay && this.animation.pause(),
              (this.animation.onfinish = () => {
                if (((this.finishedTime = this.time), !i)) {
                  let e = c5(r, this.options, a, this.speed);
                  (this.updateMotionValue && this.updateMotionValue(e),
                    cX(t, n, e),
                    this.animation.cancel());
                }
                (s?.(), this.notifyFinished());
              }));
          }
          play() {
            this.isStopped ||
              ((this.manualStartTime = null),
              this.animation.play(),
              "finished" === this.state && this.updateFinished());
          }
          pause() {
            this.animation.pause();
          }
          complete() {
            this.animation.finish?.();
          }
          cancel() {
            try {
              this.animation.cancel();
            } catch (e) {}
          }
          stop() {
            if (this.isStopped) return;
            this.isStopped = !0;
            let { state: e } = this;
            "idle" !== e &&
              "finished" !== e &&
              (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
              this.isPseudoElement || this.cancel());
          }
          commitStyles() {
            let e = this.options?.element;
            !this.isPseudoElement && e?.isConnected && this.animation.commitStyles?.();
          }
          get duration() {
            return c$(Number(this.animation.effect?.getComputedTiming?.().duration || 0));
          }
          get iterationDuration() {
            let { delay: e = 0 } = this.options || {};
            return this.duration + c$(e);
          }
          get time() {
            return c$(Number(this.animation.currentTime) || 0);
          }
          set time(e) {
            let t = null !== this.finishedTime;
            ((this.manualStartTime = null),
              (this.finishedTime = null),
              (this.animation.currentTime = cW(e)),
              t && this.animation.pause());
          }
          get speed() {
            return this.animation.playbackRate;
          }
          set speed(e) {
            (e < 0 && (this.finishedTime = null), (this.animation.playbackRate = e));
          }
          get state() {
            return null !== this.finishedTime ? "finished" : this.animation.playState;
          }
          get startTime() {
            return this.manualStartTime ?? Number(this.animation.startTime);
          }
          set startTime(e) {
            this.manualStartTime = this.animation.startTime = e;
          }
          attachTimeline({ timeline: e, rangeStart: t, rangeEnd: n, observe: r }) {
            return (this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }),
            (this.animation.onfinish = null),
            e && c1())
              ? ((this.animation.timeline = e),
                t && (this.animation.rangeStart = t),
                n && (this.animation.rangeEnd = n),
                cE)
              : r(this);
          }
        }
        let dr = new Set(["opacity", "clipPath", "filter", "transform"]),
          { schedule: di, cancel: da } = cP(queueMicrotask, !1);
        function ds() {
          i = void 0;
        }
        let dl = {
            now: () => (
              void 0 === i &&
                dl.set(cM.isProcessing || cC.useManualTiming ? cM.timestamp : performance.now()),
              i
            ),
            set: (e) => {
              ((i = e), queueMicrotask(ds));
            },
          },
          du = (e) => !isNaN(parseFloat(e)),
          dc = { current: void 0 };
        class dd {
          constructor(e, t = {}) {
            ((this.canTrackVelocity = null),
              (this.events = {}),
              (this.updateAndNotify = (e) => {
                let t = dl.now();
                if (
                  (this.updatedAt !== t && this.setPrevFrameValue(),
                  (this.prev = this.current),
                  this.setCurrent(e),
                  this.current !== this.prev &&
                    (this.events.change?.notify(this.current), this.dependents))
                )
                  for (let e of this.dependents) e.dirty();
              }),
              (this.hasAnimated = !1),
              this.setCurrent(e),
              (this.owner = t.owner));
          }
          setCurrent(e) {
            ((this.current = e),
              (this.updatedAt = dl.now()),
              null === this.canTrackVelocity &&
                void 0 !== e &&
                (this.canTrackVelocity = du(this.current)));
          }
          setPrevFrameValue(e = this.current) {
            ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
          }
          onChange(e) {
            return this.on("change", e);
          }
          on(e, t) {
            this.events[e] || (this.events[e] = new cK());
            let n = this.events[e].add(t);
            return "change" === e
              ? () => {
                  (n(),
                    cD.read(() => {
                      this.events.change.getSize() || this.stop();
                    }));
                }
              : n;
          }
          clearListeners() {
            for (let e in this.events) this.events[e].clear();
          }
          attach(e, t) {
            ((this.passiveEffect = e), (this.stopPassiveEffect = t));
          }
          set(e) {
            this.passiveEffect
              ? this.passiveEffect(e, this.updateAndNotify)
              : this.updateAndNotify(e);
          }
          setWithVelocity(e, t, n) {
            (this.set(t),
              (this.prev = void 0),
              (this.prevFrameValue = e),
              (this.prevUpdatedAt = this.updatedAt - n));
          }
          jump(e, t = !0) {
            (this.updateAndNotify(e),
              (this.prev = e),
              (this.prevUpdatedAt = this.prevFrameValue = void 0),
              t && this.stop(),
              this.stopPassiveEffect && this.stopPassiveEffect());
          }
          dirty() {
            this.events.change?.notify(this.current);
          }
          addDependent(e) {
            (this.dependents || (this.dependents = new Set()), this.dependents.add(e));
          }
          removeDependent(e) {
            this.dependents && this.dependents.delete(e);
          }
          get() {
            return (dc.current && dc.current.push(this), this.current);
          }
          getPrevious() {
            return this.prev;
          }
          getVelocity() {
            var e;
            let t = dl.now();
            if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30)
              return 0;
            let n = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
            return (
              (e = parseFloat(this.current) - parseFloat(this.prevFrameValue)),
              n ? (1e3 / n) * e : 0
            );
          }
          start(e) {
            return (
              this.stop(),
              new Promise((t) => {
                ((this.hasAnimated = !0),
                  (this.animation = e(t)),
                  this.events.animationStart && this.events.animationStart.notify());
              }).then(() => {
                (this.events.animationComplete && this.events.animationComplete.notify(),
                  this.clearAnimation());
              })
            );
          }
          stop() {
            (this.animation &&
              (this.animation.stop(),
              this.events.animationCancel && this.events.animationCancel.notify()),
              this.clearAnimation());
          }
          isAnimating() {
            return !!this.animation;
          }
          clearAnimation() {
            delete this.animation;
          }
          destroy() {
            (this.dependents?.clear(),
              this.events.destroy?.notify(),
              this.clearListeners(),
              this.stop(),
              this.stopPassiveEffect && this.stopPassiveEffect());
          }
        }
        function dh(e, t) {
          return new dd(e, t);
        }
        let df = [...u6, uI, uH],
          dp = (e) => df.find(u9(e)),
          dm = new WeakMap();
        function dg(e) {
          return null !== e && "object" == typeof e && "function" == typeof e.start;
        }
        function dy(e) {
          return "string" == typeof e || Array.isArray(e);
        }
        let dv = [
            "animate",
            "whileInView",
            "whileFocus",
            "whileHover",
            "whileTap",
            "whileDrag",
            "exit",
          ],
          dx = ["initial", ...dv];
        function db(e) {
          return dg(e.animate) || dx.some((t) => dy(e[t]));
        }
        function dw(e) {
          return !!(db(e) || e.variants);
        }
        let dk = { current: null },
          dS = { current: !1 },
          dE = "undefined" != typeof window;
        function dC(e) {
          let t = [{}, {}];
          return (
            e?.values.forEach((e, n) => {
              ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
            }),
            t
          );
        }
        function dT(e, t, n, r) {
          if ("function" == typeof t) {
            let [i, o] = dC(r);
            t = t(void 0 !== n ? n : e.custom, i, o);
          }
          if (("string" == typeof t && (t = e.variants && e.variants[t]), "function" == typeof t)) {
            let [i, o] = dC(r);
            t = t(void 0 !== n ? n : e.custom, i, o);
          }
          return t;
        }
        let dA = [
            "AnimationStart",
            "AnimationComplete",
            "Update",
            "BeforeLayoutMeasure",
            "LayoutMeasure",
            "LayoutAnimationStart",
            "LayoutAnimationComplete",
          ],
          dP = {};
        class dD {
          scrapeMotionValuesFromProps(e, t, n) {
            return {};
          }
          constructor(
            {
              parent: e,
              props: t,
              presenceContext: n,
              reducedMotionConfig: r,
              skipAnimations: i,
              blockInitialAnimation: o,
              visualState: a,
            },
            s = {},
          ) {
            ((this.current = null),
              (this.children = new Set()),
              (this.isVariantNode = !1),
              (this.isControllingVariants = !1),
              (this.shouldReduceMotion = null),
              (this.shouldSkipAnimations = !1),
              (this.values = new Map()),
              (this.KeyframeResolver = cq),
              (this.features = {}),
              (this.valueSubscriptions = new Map()),
              (this.prevMotionValues = {}),
              (this.hasBeenMounted = !1),
              (this.events = {}),
              (this.propEventSubscriptions = {}),
              (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
              (this.render = () => {
                this.current &&
                  (this.triggerBuild(),
                  this.renderInstance(
                    this.current,
                    this.renderState,
                    this.props.style,
                    this.projection,
                  ));
              }),
              (this.renderScheduledAt = 0),
              (this.scheduleRender = () => {
                let e = dl.now();
                this.renderScheduledAt < e &&
                  ((this.renderScheduledAt = e), cD.render(this.render, !1, !0));
              }));
            let { latestValues: l, renderState: u } = a;
            ((this.latestValues = l),
              (this.baseTarget = { ...l }),
              (this.initialValues = t.initial ? { ...l } : {}),
              (this.renderState = u),
              (this.parent = e),
              (this.props = t),
              (this.presenceContext = n),
              (this.depth = e ? e.depth + 1 : 0),
              (this.reducedMotionConfig = r),
              (this.skipAnimationsConfig = i),
              (this.options = s),
              (this.blockInitialAnimation = !!o),
              (this.isControllingVariants = db(t)),
              (this.isVariantNode = dw(t)),
              this.isVariantNode && (this.variantChildren = new Set()),
              (this.manuallyAnimateOnMount = !!(e && e.current)));
            let { willChange: c, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
            for (let e in d) {
              let t = d[e];
              void 0 !== l[e] && u4(t) && t.set(l[e]);
            }
          }
          mount(e) {
            if (this.hasBeenMounted)
              for (let e in this.initialValues)
                (this.values.get(e)?.jump(this.initialValues[e]),
                  (this.latestValues[e] = this.initialValues[e]));
            ((this.current = e),
              dm.set(e, this),
              this.projection && !this.projection.instance && this.projection.mount(e),
              this.parent &&
                this.isVariantNode &&
                !this.isControllingVariants &&
                (this.removeFromVariantTree = this.parent.addVariantChild(this)),
              this.values.forEach((e, t) => this.bindToMotionValue(t, e)),
              "never" === this.reducedMotionConfig
                ? (this.shouldReduceMotion = !1)
                : "always" === this.reducedMotionConfig
                  ? (this.shouldReduceMotion = !0)
                  : (dS.current ||
                      (function () {
                        if (((dS.current = !0), dE)) {
                          if (window.matchMedia) {
                            let e = window.matchMedia("(prefers-reduced-motion)"),
                              t = () => (dk.current = e.matches);
                            (e.addEventListener("change", t), t());
                          } else dk.current = !1;
                        }
                      })(),
                    (this.shouldReduceMotion = dk.current)),
              (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
              this.parent?.addChild(this),
              this.update(this.props, this.presenceContext),
              (this.hasBeenMounted = !0));
          }
          unmount() {
            for (let e in (this.projection && this.projection.unmount(),
            cj(this.notifyUpdate),
            cj(this.render),
            this.valueSubscriptions.forEach((e) => e()),
            this.valueSubscriptions.clear(),
            this.removeFromVariantTree && this.removeFromVariantTree(),
            this.parent?.removeChild(this),
            this.events))
              this.events[e].clear();
            for (let e in this.features) {
              let t = this.features[e];
              t && (t.unmount(), (t.isMounted = !1));
            }
            this.current = null;
          }
          addChild(e) {
            (this.children.add(e),
              this.enteringChildren ?? (this.enteringChildren = new Set()),
              this.enteringChildren.add(e));
          }
          removeChild(e) {
            (this.children.delete(e), this.enteringChildren && this.enteringChildren.delete(e));
          }
          bindToMotionValue(e, t) {
            let n;
            if (
              (this.valueSubscriptions.has(e) && this.valueSubscriptions.get(e)(),
              t.accelerate && dr.has(e) && this.current instanceof HTMLElement)
            ) {
              let { factory: n, keyframes: r, times: i, ease: o, duration: a } = t.accelerate,
                s = new dn({
                  element: this.current,
                  name: e,
                  keyframes: r,
                  times: i,
                  ease: o,
                  duration: cW(a),
                }),
                l = n(s);
              this.valueSubscriptions.set(e, () => {
                (l(), s.cancel());
              });
              return;
            }
            let r = uf.has(e);
            r && this.onBindTransform && this.onBindTransform();
            let i = t.on("change", (t) => {
              ((this.latestValues[e] = t),
                this.props.onUpdate && cD.preRender(this.notifyUpdate),
                r && this.projection && (this.projection.isTransformDirty = !0),
                this.scheduleRender());
            });
            ("undefined" != typeof window &&
              window.MotionCheckAppearSync &&
              (n = window.MotionCheckAppearSync(this, e, t)),
              this.valueSubscriptions.set(e, () => {
                (i(), n && n(), t.owner && t.stop());
              }));
          }
          sortNodePosition(e) {
            return this.current && this.sortInstanceNodePosition && this.type === e.type
              ? this.sortInstanceNodePosition(this.current, e.current)
              : 0;
          }
          updateFeatures() {
            let e = "animation";
            for (e in dP) {
              let t = dP[e];
              if (!t) continue;
              let { isEnabled: n, Feature: r } = t;
              if (
                (!this.features[e] && r && n(this.props) && (this.features[e] = new r(this)),
                this.features[e])
              ) {
                let t = this.features[e];
                t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
              }
            }
          }
          triggerBuild() {
            this.build(this.renderState, this.latestValues, this.props);
          }
          measureViewportBox() {
            return this.current ? this.measureInstanceViewportBox(this.current, this.props) : u5();
          }
          getStaticValue(e) {
            return this.latestValues[e];
          }
          setStaticValue(e, t) {
            this.latestValues[e] = t;
          }
          update(e, t) {
            ((e.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
              (this.prevProps = this.props),
              (this.props = e),
              (this.prevPresenceContext = this.presenceContext),
              (this.presenceContext = t));
            for (let t = 0; t < dA.length; t++) {
              let n = dA[t];
              this.propEventSubscriptions[n] &&
                (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
              let r = e["on" + n];
              r && (this.propEventSubscriptions[n] = this.on(n, r));
            }
            ((this.prevMotionValues = (function (e, t, n) {
              for (let r in t) {
                let i = t[r],
                  o = n[r];
                if (u4(i)) e.addValue(r, i);
                else if (u4(o)) e.addValue(r, dh(i, { owner: e }));
                else if (o !== i) {
                  if (e.hasValue(r)) {
                    let t = e.getValue(r);
                    !0 === t.liveStyle ? t.jump(i) : t.hasAnimated || t.set(i);
                  } else {
                    let t = e.getStaticValue(r);
                    e.addValue(r, dh(void 0 !== t ? t : i, { owner: e }));
                  }
                }
              }
              for (let r in n) void 0 === t[r] && e.removeValue(r);
              return t;
            })(
              this,
              this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
              this.prevMotionValues,
            )),
              this.handleChildMotionValue && this.handleChildMotionValue());
          }
          getProps() {
            return this.props;
          }
          getVariant(e) {
            return this.props.variants ? this.props.variants[e] : void 0;
          }
          getDefaultTransition() {
            return this.props.transition;
          }
          getTransformPagePoint() {
            return this.props.transformPagePoint;
          }
          getClosestVariantNode() {
            return this.isVariantNode
              ? this
              : this.parent
                ? this.parent.getClosestVariantNode()
                : void 0;
          }
          addVariantChild(e) {
            let t = this.getClosestVariantNode();
            if (t)
              return (
                t.variantChildren && t.variantChildren.add(e), () => t.variantChildren.delete(e)
              );
          }
          addValue(e, t) {
            let n = this.values.get(e);
            t !== n &&
              (n && this.removeValue(e),
              this.bindToMotionValue(e, t),
              this.values.set(e, t),
              (this.latestValues[e] = t.get()));
          }
          removeValue(e) {
            this.values.delete(e);
            let t = this.valueSubscriptions.get(e);
            (t && (t(), this.valueSubscriptions.delete(e)),
              delete this.latestValues[e],
              this.removeValueFromRenderState(e, this.renderState));
          }
          hasValue(e) {
            return this.values.has(e);
          }
          getValue(e, t) {
            if (this.props.values && this.props.values[e]) return this.props.values[e];
            let n = this.values.get(e);
            return (
              void 0 === n &&
                void 0 !== t &&
                ((n = dh(null === t ? void 0 : t, { owner: this })), this.addValue(e, n)),
              n
            );
          }
          readValue(e, t) {
            let n =
              void 0 === this.latestValues[e] && this.current
                ? (this.getBaseTargetFromProps(this.props, e) ??
                  this.readValueFromInstance(this.current, e, this.options))
                : this.latestValues[e];
            return (
              null != n &&
                ("string" == typeof n && (ct(n) || cB(n))
                  ? (n = parseFloat(n))
                  : !dp(n) && uH.test(t) && (n = cz(e, t)),
                this.setBaseTarget(e, u4(n) ? n.get() : n)),
              u4(n) ? n.get() : n
            );
          }
          setBaseTarget(e, t) {
            this.baseTarget[e] = t;
          }
          getBaseTarget(e) {
            let t;
            let { initial: n } = this.props;
            if ("string" == typeof n || "object" == typeof n) {
              let r = dT(this.props, n, this.presenceContext?.custom);
              r && (t = r[e]);
            }
            if (n && void 0 !== t) return t;
            let r = this.getBaseTargetFromProps(this.props, e);
            return void 0 === r || u4(r)
              ? void 0 !== this.initialValues[e] && void 0 === t
                ? void 0
                : this.baseTarget[e]
              : r;
          }
          on(e, t) {
            return (this.events[e] || (this.events[e] = new cK()), this.events[e].add(t));
          }
          notify(e, ...t) {
            this.events[e] && this.events[e].notify(...t);
          }
          scheduleRenderMicrotask() {
            di.render(this.render);
          }
        }
        class dj extends dD {
          constructor() {
            (super(...arguments), (this.KeyframeResolver = cH));
          }
          sortInstanceNodePosition(e, t) {
            return 2 & e.compareDocumentPosition(t) ? 1 : -1;
          }
          getBaseTargetFromProps(e, t) {
            let n = e.style;
            return n ? n[t] : void 0;
          }
          removeValueFromRenderState(e, { vars: t, style: n }) {
            (delete t[e], delete n[e]);
          }
          handleChildMotionValue() {
            this.childSubscription && (this.childSubscription(), delete this.childSubscription);
            let { children: e } = this.props;
            u4(e) &&
              (this.childSubscription = e.on("change", (e) => {
                this.current && (this.current.textContent = `${e}`);
              }));
          }
        }
        function dM(e) {
          return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
        }
        let dR = (e, t) => (t && "number" == typeof e ? t.transform(e) : e),
          dN = {
            x: "translateX",
            y: "translateY",
            z: "translateZ",
            transformPerspective: "perspective",
          },
          dL = uh.length;
        function dI(e, t, n) {
          let { style: r, vars: i, transformOrigin: o } = e,
            a = !1,
            s = !1;
          for (let e in t) {
            let n = t[e];
            if (uf.has(e)) {
              a = !0;
              continue;
            }
            if (cr(e)) {
              i[e] = n;
              continue;
            }
            {
              let t = dR(n, uX[e]);
              e.startsWith("origin") ? ((s = !0), (o[e] = t)) : (r[e] = t);
            }
          }
          if (
            (!t.transform &&
              (a || n
                ? (r.transform = (function (e, t, n) {
                    let r = "",
                      i = !0;
                    for (let o = 0; o < dL; o++) {
                      let a = uh[o],
                        s = e[a];
                      if (void 0 === s) continue;
                      let l = !0;
                      if ("number" == typeof s) l = s === (a.startsWith("scale") ? 1 : 0);
                      else {
                        let e = parseFloat(s);
                        l = a.startsWith("scale") ? 1 === e : 0 === e;
                      }
                      if (!l || n) {
                        let e = dR(s, uX[a]);
                        if (!l) {
                          i = !1;
                          let t = dN[a] || a;
                          r += `${t}(${e}) `;
                        }
                        n && (t[a] = e);
                      }
                    }
                    return ((r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r);
                  })(t, e.transform, n))
                : r.transform && (r.transform = "none")),
            s)
          ) {
            let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = o;
            r.transformOrigin = `${e} ${t} ${n}`;
          }
        }
        let dO = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
          dF = { offset: "strokeDashoffset", array: "strokeDasharray" },
          dV = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
        function dq(
          e,
          {
            attrX: t,
            attrY: n,
            attrScale: r,
            pathLength: i,
            pathSpacing: o = 1,
            pathOffset: a = 0,
            ...s
          },
          l,
          u,
          c,
        ) {
          if ((dI(e, s, u), l)) {
            e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
            return;
          }
          ((e.attrs = e.style), (e.style = {}));
          let { attrs: d, style: h } = e;
          for (let e of (d.transform && ((h.transform = d.transform), delete d.transform),
          (h.transform || d.transformOrigin) &&
            ((h.transformOrigin = d.transformOrigin ?? "50% 50%"), delete d.transformOrigin),
          h.transform && ((h.transformBox = c?.transformBox ?? "fill-box"), delete d.transformBox),
          dV))
            void 0 !== d[e] && ((h[e] = d[e]), delete d[e]);
          (void 0 !== t && (d.x = t),
            void 0 !== n && (d.y = n),
            void 0 !== r && (d.scale = r),
            void 0 !== i &&
              (function (e, t, n = 1, r = 0, i = !0) {
                e.pathLength = 1;
                let o = i ? dO : dF;
                ((e[o.offset] = `${-r}`), (e[o.array] = `${t} ${n}`));
              })(d, i, o, a, !1));
        }
        let dB = new Set([
            "baseFrequency",
            "diffuseConstant",
            "kernelMatrix",
            "kernelUnitLength",
            "keySplines",
            "keyTimes",
            "limitingConeAngle",
            "markerHeight",
            "markerWidth",
            "numOctaves",
            "targetX",
            "targetY",
            "surfaceScale",
            "specularConstant",
            "specularExponent",
            "stdDeviation",
            "tableValues",
            "viewBox",
            "gradientTransform",
            "pathLength",
            "startOffset",
            "textLength",
            "lengthAdjust",
          ]),
          d_ = (e) => "string" == typeof e && "svg" === e.toLowerCase();
        function dz(e, { style: t, vars: n }, r, i) {
          let o;
          let a = e.style;
          for (o in t) a[o] = t[o];
          for (o in (i?.applyProjectionStyles(a, r), n)) a.setProperty(o, n[o]);
        }
        function dU(e, t) {
          return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
        }
        let dH = {
            correct: (e, t) => {
              if (!t.target) return e;
              if ("string" == typeof e) {
                if (!uj.test(e)) return e;
                e = parseFloat(e);
              }
              let n = dU(e, t.target.x),
                r = dU(e, t.target.y);
              return `${n}% ${r}%`;
            },
          },
          dW = (e, t, n) => e + (t - e) * n,
          d$ = {
            borderRadius: {
              ...dH,
              applyTo: [
                "borderTopLeftRadius",
                "borderTopRightRadius",
                "borderBottomLeftRadius",
                "borderBottomRightRadius",
              ],
            },
            borderTopLeftRadius: dH,
            borderTopRightRadius: dH,
            borderBottomLeftRadius: dH,
            borderBottomRightRadius: dH,
            boxShadow: {
              correct: (e, { treeScale: t, projectionDelta: n }) => {
                let r = uH.parse(e);
                if (r.length > 5) return e;
                let i = uH.createTransformer(e),
                  o = "number" != typeof r[0] ? 1 : 0,
                  a = n.x.scale * t.x,
                  s = n.y.scale * t.y;
                ((r[0 + o] /= a), (r[1 + o] /= s));
                let l = dW(a, s, 0.5);
                return (
                  "number" == typeof r[2 + o] && (r[2 + o] /= l),
                  "number" == typeof r[3 + o] && (r[3 + o] /= l),
                  i(r)
                );
              },
            },
          };
        function dZ(e, { layout: t, layoutId: n }) {
          return (
            uf.has(e) ||
            e.startsWith("origin") ||
            ((t || void 0 !== n) && (!!d$[e] || "opacity" === e))
          );
        }
        function dY(e, t, n) {
          let r = e.style,
            i = t?.style,
            o = {};
          if (!r) return o;
          for (let t in r)
            (u4(r[t]) || (i && u4(i[t])) || dZ(t, e) || n?.getValue(t)?.liveStyle !== void 0) &&
              (o[t] = r[t]);
          return o;
        }
        function dK(e, t, n) {
          let r = dY(e, t, n);
          for (let n in e)
            (u4(e[n]) || u4(t[n])) &&
              (r[-1 !== uh.indexOf(n) ? "attr" + n.charAt(0).toUpperCase() + n.substring(1) : n] =
                e[n]);
          return r;
        }
        class dG extends dj {
          constructor() {
            (super(...arguments),
              (this.type = "svg"),
              (this.isSVGTag = !1),
              (this.measureInstanceViewportBox = u5));
          }
          getBaseTargetFromProps(e, t) {
            return e[t];
          }
          readValueFromInstance(e, t) {
            if (uf.has(t)) {
              let e = uQ(t);
              return (e && e.default) || 0;
            }
            return ((t = dB.has(t) ? t : dM(t)), e.getAttribute(t));
          }
          scrapeMotionValuesFromProps(e, t, n) {
            return dK(e, t, n);
          }
          build(e, t, n) {
            dq(e, t, this.isSVGTag, n.transformTemplate, n.style);
          }
          renderInstance(e, t, n, r) {
            !(function (e, t, n, r) {
              for (let n in (dz(e, t, void 0, r), t.attrs))
                e.setAttribute(dB.has(n) ? n : dM(n), t.attrs[n]);
            })(e, t, 0, r);
          }
          mount(e) {
            ((this.isSVGTag = d_(e.tagName)), super.mount(e));
          }
        }
        function dX({ top: e, left: t, right: n, bottom: r }) {
          return { x: { min: t, max: n }, y: { min: e, max: r } };
        }
        function dJ(e) {
          return void 0 === e || 1 === e;
        }
        function dQ({ scale: e, scaleX: t, scaleY: n }) {
          return !dJ(e) || !dJ(t) || !dJ(n);
        }
        function d0(e) {
          return dQ(e) || d1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
        }
        function d1(e) {
          var t, n;
          return ((t = e.x) && "0%" !== t) || ((n = e.y) && "0%" !== n);
        }
        function d2(e, t, n, r, i) {
          return (void 0 !== i && (e = r + i * (e - r)), r + n * (e - r) + t);
        }
        function d5(e, t = 0, n = 1, r, i) {
          ((e.min = d2(e.min, t, n, r, i)), (e.max = d2(e.max, t, n, r, i)));
        }
        function d4(e, { x: t, y: n }) {
          (d5(e.x, t.translate, t.scale, t.originPoint),
            d5(e.y, n.translate, n.scale, n.originPoint));
        }
        function d3(e, t) {
          ((e.min += t), (e.max += t));
        }
        function d9(e, t, n, r, i = 0.5) {
          let o = dW(e.min, e.max, i);
          d5(e, t, n, o, r);
        }
        function d6(e, t) {
          return "string" == typeof e ? (parseFloat(e) / 100) * (t.max - t.min) : e;
        }
        function d7(e, t, n) {
          let r = n ?? e;
          (d9(e.x, d6(t.x, r.x), t.scaleX, t.scale, t.originX),
            d9(e.y, d6(t.y, r.y), t.scaleY, t.scale, t.originY));
        }
        function d8(e, t) {
          return dX(
            (function (e, t) {
              if (!t) return e;
              let n = t({ x: e.left, y: e.top }),
                r = t({ x: e.right, y: e.bottom });
              return { top: n.y, left: n.x, bottom: r.y, right: r.x };
            })(e.getBoundingClientRect(), t),
          );
        }
        class he extends dj {
          constructor() {
            (super(...arguments), (this.type = "html"), (this.renderInstance = dz));
          }
          readValueFromInstance(e, t) {
            if (uf.has(t)) return this.projection?.isProjecting ? cg(t) : cv(e, t);
            {
              let n = window.getComputedStyle(e),
                r = (cr(t) ? n.getPropertyValue(t) : n[t]) || 0;
              return "string" == typeof r ? r.trim() : r;
            }
          }
          measureInstanceViewportBox(e, { transformPagePoint: t }) {
            return d8(e, t);
          }
          build(e, t, n) {
            dI(e, t, n.transformTemplate);
          }
          scrapeMotionValuesFromProps(e, t, n) {
            return dY(e, t, n);
          }
        }
        let ht = [
          "animate",
          "circle",
          "defs",
          "desc",
          "ellipse",
          "g",
          "image",
          "line",
          "filter",
          "marker",
          "mask",
          "metadata",
          "path",
          "pattern",
          "polygon",
          "polyline",
          "rect",
          "stop",
          "switch",
          "symbol",
          "svg",
          "text",
          "tspan",
          "use",
          "view",
        ];
        function hn(e) {
          if ("string" != typeof e || e.includes("-"));
          else if (ht.indexOf(e) > -1 || /[A-Z]/u.test(e)) return !0;
          return !1;
        }
        let hr = (0, m.createContext)({});
        function hi(e) {
          return Array.isArray(e) ? e.join(" ") : e;
        }
        let ho = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
        function ha(e, t, n) {
          for (let r in t) u4(t[r]) || dZ(r, n) || (e[r] = t[r]);
        }
        let hs = () => ({ ...ho(), attrs: {} }),
          hl = new Set([
            "animate",
            "exit",
            "variants",
            "initial",
            "style",
            "values",
            "variants",
            "transition",
            "transformTemplate",
            "custom",
            "inherit",
            "onBeforeLayoutMeasure",
            "onAnimationStart",
            "onAnimationComplete",
            "onUpdate",
            "onDragStart",
            "onDrag",
            "onDragEnd",
            "onMeasureDragConstraints",
            "onDirectionLock",
            "onDragTransitionEnd",
            "_dragX",
            "_dragY",
            "onHoverStart",
            "onHoverEnd",
            "onViewportEnter",
            "onViewportLeave",
            "globalTapTarget",
            "propagate",
            "ignoreStrict",
            "viewport",
          ]);
        function hu(e) {
          return (
            e.startsWith("while") ||
            (e.startsWith("drag") && "draggable" !== e) ||
            e.startsWith("layout") ||
            e.startsWith("onTap") ||
            e.startsWith("onPan") ||
            e.startsWith("onLayout") ||
            hl.has(e)
          );
        }
        let hc = (e) => !hu(e);
        try {
          !(function (e) {
            "function" == typeof e && (hc = (t) => (t.startsWith("on") ? !hu(t) : e(t)));
          })(require("@emotion/is-prop-valid").default);
        } catch {}
        function hd(e) {
          return u4(e) ? e.get() : e;
        }
        let hh = (e) => (t, n) => {
            let r = (0, m.useContext)(hr),
              i = (0, m.useContext)(l8),
              o = () =>
                (function ({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
                  return {
                    latestValues: (function (e, t, n, r) {
                      let i = {},
                        o = r(e, {});
                      for (let e in o) i[e] = hd(o[e]);
                      let { initial: a, animate: s } = e,
                        l = db(e),
                        u = dw(e);
                      t &&
                        u &&
                        !l &&
                        !1 !== e.inherit &&
                        (void 0 === a && (a = t.initial), void 0 === s && (s = t.animate));
                      let c = !!n && !1 === n.initial,
                        d = (c = c || !1 === a) ? s : a;
                      if (d && "boolean" != typeof d && !dg(d)) {
                        let t = Array.isArray(d) ? d : [d];
                        for (let n = 0; n < t.length; n++) {
                          let r = dT(e, t[n]);
                          if (r) {
                            let { transitionEnd: e, transition: t, ...n } = r;
                            for (let e in n) {
                              let t = n[e];
                              if (Array.isArray(t)) {
                                let e = c ? t.length - 1 : 0;
                                t = t[e];
                              }
                              null !== t && (i[e] = t);
                            }
                            for (let t in e) i[t] = e[t];
                          }
                        }
                      }
                      return i;
                    })(n, r, i, e),
                    renderState: t(),
                  };
                })(e, t, r, i);
            return n ? o() : l6(o);
          },
          hf = hh({ scrapeMotionValuesFromProps: dY, createRenderState: ho }),
          hp = hh({ scrapeMotionValuesFromProps: dK, createRenderState: hs }),
          hm = {
            animation: [
              "animate",
              "variants",
              "whileHover",
              "whileTap",
              "exit",
              "whileInView",
              "whileFocus",
              "whileDrag",
            ],
            exit: ["exit"],
            drag: ["drag", "dragControls"],
            focus: ["whileFocus"],
            hover: ["whileHover", "onHoverStart", "onHoverEnd"],
            tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
            pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
            inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
            layout: ["layout", "layoutId"],
          },
          hg = !1,
          hy = Symbol.for("motionComponentSymbol");
        function hv(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
          r &&
            (function (e) {
              let t =
                ((function () {
                  if (hg) return;
                  let e = {};
                  for (let t in hm) e[t] = { isEnabled: (e) => hm[t].some((t) => !!e[t]) };
                  ((dP = e), (hg = !0));
                })(),
                dP);
              for (let n in e) t[n] = { ...t[n], ...e[n] };
              dP = t;
            })(r);
          let o = n ? "svg" === n : hn(e),
            a = o ? hp : hf;
          function s(n, r) {
            let i;
            let s = {
                ...(0, m.useContext)(un),
                ...n,
                layoutId: (function ({ layoutId: e }) {
                  let t = (0, m.useContext)(l9).id;
                  return t && void 0 !== e ? t + "-" + e : e;
                })(n),
              },
              { isStatic: l } = s,
              u = (function (e) {
                let { initial: t, animate: n } = (function (e, t) {
                  if (db(e)) {
                    let { initial: t, animate: n } = e;
                    return { initial: !1 === t || dy(t) ? t : void 0, animate: dy(n) ? n : void 0 };
                  }
                  return !1 !== e.inherit ? t : {};
                })(e, (0, m.useContext)(hr));
                return (0, m.useMemo)(() => ({ initial: t, animate: n }), [hi(t), hi(n)]);
              })(n),
              c = a(n, l);
            return (0, p.jsxs)(hr.Provider, {
              value: u,
              children: [
                i && u.visualElement
                  ? (0, p.jsx)(i, { visualElement: u.visualElement, ...s })
                  : null,
                (function (e, t, n, { latestValues: r }, i, o = !1, a) {
                  let s = (
                      (a ?? hn(e))
                        ? function (e, t, n, r) {
                            let i = (0, m.useMemo)(() => {
                              let n = hs();
                              return (
                                dq(n, t, d_(r), e.transformTemplate, e.style),
                                { ...n.attrs, style: { ...n.style } }
                              );
                            }, [t]);
                            if (e.style) {
                              let t = {};
                              (ha(t, e.style, e), (i.style = { ...t, ...i.style }));
                            }
                            return i;
                          }
                        : function (e, t) {
                            let n = {},
                              r = (function (e, t) {
                                let n = e.style || {},
                                  r = {};
                                return (
                                  ha(r, n, e),
                                  Object.assign(
                                    r,
                                    (function ({ transformTemplate: e }, t) {
                                      return (0, m.useMemo)(() => {
                                        let n = ho();
                                        return (dI(n, t, e), Object.assign({}, n.vars, n.style));
                                      }, [t]);
                                    })(e, t),
                                  ),
                                  r
                                );
                              })(e, t);
                            return (
                              e.drag &&
                                !1 !== e.dragListener &&
                                ((n.draggable = !1),
                                (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
                                (r.touchAction =
                                  !0 === e.drag ? "none" : `pan-${"x" === e.drag ? "y" : "x"}`)),
                              void 0 === e.tabIndex &&
                                (e.onTap || e.onTapStart || e.whileTap) &&
                                (n.tabIndex = 0),
                              (n.style = r),
                              n
                            );
                          }
                    )(t, r, i, e),
                    l = (function (e, t, n) {
                      let r = {};
                      for (let i in e)
                        ("values" !== i || "object" != typeof e.values) &&
                          !u4(e[i]) &&
                          (hc(i) ||
                            (!0 === n && hu(i)) ||
                            (!t && !hu(i)) ||
                            (e.draggable && i.startsWith("onDrag"))) &&
                          (r[i] = e[i]);
                      return r;
                    })(t, "string" == typeof e, o),
                    u = e !== m.Fragment ? { ...l, ...s, ref: n } : {},
                    { children: c } = t,
                    d = (0, m.useMemo)(() => (u4(c) ? c.get() : c), [c]);
                  return (0, m.createElement)(e, { ...u, children: d });
                })(
                  e,
                  n,
                  (function (e, t, n) {
                    let r = (0, m.useRef)(n);
                    (0, m.useInsertionEffect)(() => {
                      r.current = n;
                    });
                    let i = (0, m.useRef)(null);
                    return (0, m.useCallback)(
                      (n) => {
                        n && e.onMount?.(n);
                        let o = r.current;
                        if ("function" == typeof o) {
                          if (n) {
                            let e = o(n);
                            "function" == typeof e && (i.current = e);
                          } else i.current ? (i.current(), (i.current = null)) : o(n);
                        } else o && (o.current = n);
                        t && (n ? t.mount(n) : t.unmount());
                      },
                      [t],
                    );
                  })(c, u.visualElement, r),
                  c,
                  l,
                  t,
                  o,
                ),
              ],
            });
          }
          s.displayName = `motion.${"string" == typeof e ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
          let l = (0, m.forwardRef)(s);
          return ((l[hy] = e), l);
        }
        class hx {
          constructor(e) {
            ((this.isMounted = !1), (this.node = e));
          }
          update() {}
        }
        function hb(e, t, n) {
          let r = e.getProps();
          return dT(r, t, void 0 !== n ? n : r.custom, e);
        }
        function hw(e, t) {
          if (e?.inherit && t) {
            let { inherit: n, ...r } = e;
            return { ...t, ...r };
          }
          return e;
        }
        function hk(e, t) {
          let n = e?.[t] ?? e?.default ?? e;
          return n !== e ? hw(n, e) : n;
        }
        let hS = (e) => Array.isArray(e);
        function hE(e, t) {
          let n = e.getValue("willChange");
          if (u4(n) && n.add) return n.add(t);
          if (!n && cC.WillChange) {
            let n = new cC.WillChange("auto");
            (e.addValue("willChange", n), n.add(t));
          }
        }
        let hC = "data-" + dM("framerAppearId"),
          hT = (e, t) => (n) => t(e(n)),
          hA = (...e) => e.reduce(hT);
        function hP(e, t, n) {
          return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6)
            ? e + (t - e) * 6 * n
            : n < 0.5
              ? t
              : n < 2 / 3
                ? e + (t - e) * (2 / 3 - n) * 6
                : e;
        }
        function hD(e, t) {
          return (n) => (n > 0 ? t : e);
        }
        let hj = (e, t, n) => {
            let r = e * e,
              i = n * (t * t - r) + r;
            return i < 0 ? 0 : Math.sqrt(i);
          },
          hM = [uT, uC, uL],
          hR = (e) => hM.find((t) => t.test(e));
        function hN(e) {
          let t = hR(e);
          if (
            (u8(
              !!t,
              `'${e}' is not an animatable color. Use the equivalent color code instead.`,
              "color-not-animatable",
            ),
            !t)
          )
            return !1;
          let n = t.parse(e);
          return (
            t === uL &&
              (n = (function ({ hue: e, saturation: t, lightness: n, alpha: r }) {
                ((e /= 360), (n /= 100));
                let i = 0,
                  o = 0,
                  a = 0;
                if ((t /= 100)) {
                  let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
                    s = 2 * n - r;
                  ((i = hP(s, r, e + 1 / 3)), (o = hP(s, r, e)), (a = hP(s, r, e - 1 / 3)));
                } else i = o = a = n;
                return {
                  red: Math.round(255 * i),
                  green: Math.round(255 * o),
                  blue: Math.round(255 * a),
                  alpha: r,
                };
              })(n)),
            n
          );
        }
        let hL = (e, t) => {
            let n = hN(e),
              r = hN(t);
            if (!n || !r) return hD(e, t);
            let i = { ...n };
            return (e) => (
              (i.red = hj(n.red, r.red, e)),
              (i.green = hj(n.green, r.green, e)),
              (i.blue = hj(n.blue, r.blue, e)),
              (i.alpha = dW(n.alpha, r.alpha, e)),
              uC.transform(i)
            );
          },
          hI = new Set(["none", "hidden"]);
        function hO(e, t) {
          return (n) => dW(e, t, n);
        }
        function hF(e) {
          return "number" == typeof e
            ? hO
            : "string" == typeof e
              ? co(e)
                ? hD
                : uI.test(e)
                  ? hL
                  : hB
              : Array.isArray(e)
                ? hV
                : "object" == typeof e
                  ? uI.test(e)
                    ? hL
                    : hq
                  : hD;
        }
        function hV(e, t) {
          let n = [...e],
            r = n.length,
            i = e.map((e, n) => hF(e)(e, t[n]));
          return (e) => {
            for (let t = 0; t < r; t++) n[t] = i[t](e);
            return n;
          };
        }
        function hq(e, t) {
          let n = { ...e, ...t },
            r = {};
          for (let i in n) void 0 !== e[i] && void 0 !== t[i] && (r[i] = hF(e[i])(e[i], t[i]));
          return (e) => {
            for (let t in r) n[t] = r[t](e);
            return n;
          };
        }
        let hB = (e, t) => {
          let n = uH.createTransformer(t),
            r = uB(e),
            i = uB(t);
          return r.indexes.var.length === i.indexes.var.length &&
            r.indexes.color.length === i.indexes.color.length &&
            r.indexes.number.length >= i.indexes.number.length
            ? (hI.has(e) && !i.values.length) || (hI.has(t) && !r.values.length)
              ? (function (e, t) {
                  return hI.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
                })(e, t)
              : hA(
                  hV(
                    (function (e, t) {
                      let n = [],
                        r = { color: 0, var: 0, number: 0 };
                      for (let i = 0; i < t.values.length; i++) {
                        let o = t.types[i],
                          a = e.indexes[o][r[o]],
                          s = e.values[a] ?? 0;
                        ((n[i] = s), r[o]++);
                      }
                      return n;
                    })(r, i),
                    i.values,
                  ),
                  n,
                )
            : (u8(
                !0,
                `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
                "complex-values-different",
              ),
              hD(e, t));
        };
        function h_(e, t, n) {
          return "number" == typeof e && "number" == typeof t && "number" == typeof n
            ? dW(e, t, n)
            : hF(e)(e, t);
        }
        let hz = (e) => {
          let t = ({ timestamp: t }) => e(t);
          return {
            start: (e = !0) => cD.update(t, e),
            stop: () => cj(t),
            now: () => (cM.isProcessing ? cM.timestamp : dl.now()),
          };
        };
        function hU(e) {
          let t = 0,
            n = e.next(t);
          for (; !n.done && t < 2e4; ) ((t += 50), (n = e.next(t)));
          return t >= 2e4 ? 1 / 0 : t;
        }
        let hH = {
          stiffness: 100,
          damping: 10,
          mass: 1,
          velocity: 0,
          duration: 800,
          bounce: 0.3,
          visualDuration: 0.3,
          restSpeed: { granular: 0.01, default: 2 },
          restDelta: { granular: 0.005, default: 0.5 },
          minDuration: 0.01,
          maxDuration: 10,
          minDamping: 0.05,
          maxDamping: 1,
        };
        function hW(e, t) {
          return e * Math.sqrt(1 - t * t);
        }
        let h$ = ["duration", "bounce"],
          hZ = ["stiffness", "damping", "mass"];
        function hY(e, t) {
          return t.some((t) => void 0 !== e[t]);
        }
        function hK(e = hH.visualDuration, t = hH.bounce) {
          let n, r, i, o, a, s;
          let l = "object" != typeof e ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e,
            { restSpeed: u, restDelta: c } = l,
            d = l.keyframes[0],
            h = l.keyframes[l.keyframes.length - 1],
            f = { done: !1, value: d },
            {
              stiffness: p,
              damping: m,
              mass: g,
              duration: y,
              velocity: v,
              isResolvedFromDuration: x,
            } = (function (e) {
              let t = {
                velocity: hH.velocity,
                stiffness: hH.stiffness,
                damping: hH.damping,
                mass: hH.mass,
                isResolvedFromDuration: !1,
                ...e,
              };
              if (!hY(e, hZ) && hY(e, h$)) {
                if (((t.velocity = 0), e.visualDuration)) {
                  let n = (2 * Math.PI) / (1.2 * e.visualDuration),
                    r = n * n,
                    i = 2 * up(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(r);
                  t = { ...t, mass: hH.mass, stiffness: r, damping: i };
                } else {
                  let n = (function ({
                    duration: e = hH.duration,
                    bounce: t = hH.bounce,
                    velocity: n = hH.velocity,
                    mass: r = hH.mass,
                  }) {
                    let i, o;
                    u8(
                      e <= cW(hH.maxDuration),
                      "Spring duration must be 10 seconds or less",
                      "spring-duration-limit",
                    );
                    let a = 1 - t;
                    ((a = up(hH.minDamping, hH.maxDamping, a)),
                      (e = up(hH.minDuration, hH.maxDuration, c$(e))),
                      a < 1
                        ? ((i = (t) => {
                            let r = t * a,
                              i = r * e;
                            return 0.001 - ((r - n) / hW(t, a)) * Math.exp(-i);
                          }),
                          (o = (t) => {
                            let r = t * a * e,
                              o = Math.pow(a, 2) * Math.pow(t, 2) * e,
                              s = hW(Math.pow(t, 2), a);
                            return (
                              ((r * n + n - o) * Math.exp(-r) * (-i(t) + 0.001 > 0 ? -1 : 1)) / s
                            );
                          }))
                        : ((i = (t) => -0.001 + Math.exp(-t * e) * ((t - n) * e + 1)),
                          (o = (t) => e * e * (n - t) * Math.exp(-t * e))));
                    let s = (function (e, t, n) {
                      let r = n;
                      for (let n = 1; n < 12; n++) r -= e(r) / t(r);
                      return r;
                    })(i, o, 5 / e);
                    if (((e = cW(e)), isNaN(s)))
                      return { stiffness: hH.stiffness, damping: hH.damping, duration: e };
                    {
                      let t = Math.pow(s, 2) * r;
                      return { stiffness: t, damping: 2 * a * Math.sqrt(r * t), duration: e };
                    }
                  })({ ...e, velocity: 0 });
                  (t = { ...t, ...n, mass: hH.mass }).isResolvedFromDuration = !0;
                }
              }
              return t;
            })({ ...l, velocity: -c$(l.velocity || 0) }),
            b = v || 0,
            w = m / (2 * Math.sqrt(p * g)),
            k = h - d,
            S = c$(Math.sqrt(p / g)),
            E = 5 > Math.abs(k);
          if (
            (u || (u = E ? hH.restSpeed.granular : hH.restSpeed.default),
            c || (c = E ? hH.restDelta.granular : hH.restDelta.default),
            w < 1)
          )
            ((i = hW(S, w)),
              (o = (b + w * S * k) / i),
              (n = (e) => h - Math.exp(-w * S * e) * (o * Math.sin(i * e) + k * Math.cos(i * e))),
              (a = w * S * o + k * i),
              (s = w * S * k - o * i),
              (r = (e) => Math.exp(-w * S * e) * (a * Math.sin(i * e) + s * Math.cos(i * e))));
          else if (1 === w) {
            n = (e) => h - Math.exp(-S * e) * (k + (b + S * k) * e);
            let e = b + S * k;
            r = (t) => Math.exp(-S * t) * (S * e * t - b);
          } else {
            let e = S * Math.sqrt(w * w - 1);
            n = (t) => {
              let n = Math.exp(-w * S * t),
                r = Math.min(e * t, 300);
              return h - (n * ((b + w * S * k) * Math.sinh(r) + e * k * Math.cosh(r))) / e;
            };
            let t = (b + w * S * k) / e,
              i = w * S * t - k * e,
              o = w * S * k - t * e;
            r = (t) => {
              let n = Math.exp(-w * S * t),
                r = Math.min(e * t, 300);
              return n * (i * Math.sinh(r) + o * Math.cosh(r));
            };
          }
          let C = {
            calculatedDuration: (x && y) || null,
            velocity: (e) => cW(r(e)),
            next: (e) => {
              if (!x && w < 1) {
                let t = Math.exp(-w * S * e),
                  n = Math.sin(i * e),
                  r = Math.cos(i * e),
                  l = h - t * (o * n + k * r),
                  d = cW(t * (a * n + s * r));
                return (
                  (f.done = Math.abs(d) <= u && Math.abs(h - l) <= c), (f.value = f.done ? h : l), f
                );
              }
              let t = n(e);
              if (x) f.done = e >= y;
              else {
                let n = cW(r(e));
                f.done = Math.abs(n) <= u && Math.abs(h - t) <= c;
              }
              return ((f.value = f.done ? h : t), f);
            },
            toString: () => {
              let e = Math.min(hU(C), 2e4),
                t = c7((t) => C.next(e * t).value, e, 30);
              return e + "ms " + t;
            },
            toTransition: () => {},
          };
          return C;
        }
        function hG(e, t, n) {
          var r, i;
          let o = Math.max(t - 5, 0);
          return ((r = n - e(o)), (i = t - o) ? (1e3 / i) * r : 0);
        }
        function hX({
          keyframes: e,
          velocity: t = 0,
          power: n = 0.8,
          timeConstant: r = 325,
          bounceDamping: i = 10,
          bounceStiffness: o = 500,
          modifyTarget: a,
          min: s,
          max: l,
          restDelta: u = 0.5,
          restSpeed: c,
        }) {
          let d, h;
          let f = e[0],
            p = { done: !1, value: f },
            m = (e) => (void 0 !== s && e < s) || (void 0 !== l && e > l),
            g = (e) =>
              void 0 === s ? l : void 0 === l ? s : Math.abs(s - e) < Math.abs(l - e) ? s : l,
            y = n * t,
            v = f + y,
            x = void 0 === a ? v : a(v);
          x !== v && (y = x - f);
          let b = (e) => -y * Math.exp(-e / r),
            w = (e) => x + b(e),
            k = (e) => {
              let t = b(e),
                n = w(e);
              ((p.done = Math.abs(t) <= u), (p.value = p.done ? x : n));
            },
            S = (e) => {
              m(p.value) &&
                ((d = e),
                (h = hK({
                  keyframes: [p.value, g(p.value)],
                  velocity: hG(w, e, p.value),
                  damping: i,
                  stiffness: o,
                  restDelta: u,
                  restSpeed: c,
                })));
            };
          return (
            S(0),
            {
              calculatedDuration: null,
              next: (e) => {
                let t = !1;
                return (h || void 0 !== d || ((t = !0), k(e), S(e)), void 0 !== d && e >= d)
                  ? h.next(e - d)
                  : (t || k(e), p);
              },
            }
          );
        }
        hK.applyToOptions = (e) => {
          let t = (function (e, t = 100, n) {
            let r = n({ ...e, keyframes: [0, t] }),
              i = Math.min(hU(r), 2e4);
            return { type: "keyframes", ease: (e) => r.next(i * e).value / t, duration: c$(i) };
          })(e, 100, hK);
          return ((e.ease = t.ease), (e.duration = cW(t.duration)), (e.type = "keyframes"), e);
        };
        let hJ = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e;
        function hQ(e, t, n, r) {
          if (e === t && n === r) return cE;
          let i = (t) =>
            (function (e, t, n, r, i) {
              let o, a;
              let s = 0;
              do (o = hJ((a = t + (n - t) / 2), r, i) - e) > 0 ? (n = a) : (t = a);
              while (Math.abs(o) > 1e-7 && ++s < 12);
              return a;
            })(t, 0, 1, e, n);
          return (e) => (0 === e || 1 === e ? e : hJ(i(e), t, r));
        }
        let h0 = hQ(0.42, 0, 1, 1),
          h1 = hQ(0, 0, 0.58, 1),
          h2 = hQ(0.42, 0, 0.58, 1),
          h5 = (e) => Array.isArray(e) && "number" != typeof e[0],
          h4 = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
          h3 = (e) => (t) => 1 - e(1 - t),
          h9 = hQ(0.33, 1.53, 0.69, 0.99),
          h6 = h3(h9),
          h7 = h4(h6),
          h8 = (e) =>
            e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * h6(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
          fe = (e) => 1 - Math.sin(Math.acos(e)),
          ft = h3(fe),
          fn = h4(fe),
          fr = {
            linear: cE,
            easeIn: h0,
            easeInOut: h2,
            easeOut: h1,
            circIn: fe,
            circInOut: fn,
            circOut: ft,
            backIn: h6,
            backInOut: h7,
            backOut: h9,
            anticipate: h8,
          },
          fi = (e) => "string" == typeof e,
          fo = (e) => {
            if (c9(e)) {
              ce(
                4 === e.length,
                "Cubic bezier arrays must contain four numerical values.",
                "cubic-bezier-length",
              );
              let [t, n, r, i] = e;
              return hQ(t, n, r, i);
            }
            return fi(e)
              ? (ce(void 0 !== fr[e], `Invalid easing type '${e}'`, "invalid-easing-type"), fr[e])
              : e;
          },
          fa = (e, t, n) => {
            let r = t - e;
            return 0 === r ? 1 : (n - e) / r;
          };
        function fs({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
          let i = h5(r) ? r.map(fo) : fo(r),
            o = { done: !1, value: t[0] },
            a = (function (e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
              let o = e.length;
              if (
                (ce(
                  o === t.length,
                  "Both input and output ranges must be the same length",
                  "range-length",
                ),
                1 === o)
              )
                return () => t[0];
              if (2 === o && t[0] === t[1]) return () => t[1];
              let a = e[0] === e[1];
              e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
              let s = (function (e, t, n) {
                  let r = [],
                    i = n || cC.mix || h_,
                    o = e.length - 1;
                  for (let n = 0; n < o; n++) {
                    let o = i(e[n], e[n + 1]);
                    (t && (o = hA(Array.isArray(t) ? t[n] || cE : t, o)), r.push(o));
                  }
                  return r;
                })(t, r, i),
                l = s.length,
                u = (n) => {
                  if (a && n < e[0]) return t[0];
                  let r = 0;
                  if (l > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
                  let i = fa(e[r], e[r + 1], n);
                  return s[r](i);
                };
              return n ? (t) => u(up(e[0], e[o - 1], t)) : u;
            })(
              (n && n.length === t.length
                ? n
                : (function (e) {
                    let t = [0];
                    return (
                      (function (e, t) {
                        let n = e[e.length - 1];
                        for (let r = 1; r <= t; r++) {
                          let i = fa(0, t, r);
                          e.push(dW(n, 1, i));
                        }
                      })(t, e.length - 1),
                      t
                    );
                  })(t)
              ).map((t) => t * e),
              t,
              { ease: Array.isArray(i) ? i : t.map(() => i || h2).splice(0, t.length - 1) },
            );
          return { calculatedDuration: e, next: (t) => ((o.value = a(t)), (o.done = t >= e), o) };
        }
        let fl = { decay: hX, inertia: hX, tween: fs, keyframes: fs, spring: hK };
        function fu(e) {
          "string" == typeof e.type && (e.type = fl[e.type]);
        }
        let fc = (e) => e / 100;
        class fd extends c4 {
          constructor(e) {
            (super(),
              (this.state = "idle"),
              (this.startTime = null),
              (this.isStopped = !1),
              (this.currentTime = 0),
              (this.holdTime = null),
              (this.playbackSpeed = 1),
              (this.delayState = { done: !1, value: void 0 }),
              (this.stop = () => {
                let { motionValue: e } = this.options;
                (e && e.updatedAt !== dl.now() && this.tick(dl.now()),
                  (this.isStopped = !0),
                  "idle" !== this.state && (this.teardown(), this.options.onStop?.()));
              }),
              c3.mainThread++,
              (this.options = e),
              this.initAnimation(),
              this.play(),
              !1 === e.autoplay && this.pause());
          }
          initAnimation() {
            let { options: e } = this;
            fu(e);
            let {
                type: t = fs,
                repeat: n = 0,
                repeatDelay: r = 0,
                repeatType: i,
                velocity: o = 0,
              } = e,
              { keyframes: a } = e,
              s = t || fs;
            s !== fs &&
              "number" != typeof a[0] &&
              ((this.mixKeyframes = hA(fc, h_(a[0], a[1]))), (a = [0, 100]));
            let l = s({ ...e, keyframes: a });
            ("mirror" === i &&
              (this.mirroredGenerator = s({ ...e, keyframes: [...a].reverse(), velocity: -o })),
              null === l.calculatedDuration && (l.calculatedDuration = hU(l)));
            let { calculatedDuration: u } = l;
            ((this.calculatedDuration = u),
              (this.resolvedDuration = u + r),
              (this.totalDuration = this.resolvedDuration * (n + 1) - r),
              (this.generator = l));
          }
          updateTime(e) {
            let t = Math.round(e - this.startTime) * this.playbackSpeed;
            null !== this.holdTime ? (this.currentTime = this.holdTime) : (this.currentTime = t);
          }
          tick(e, t = !1) {
            let n;
            let {
              generator: r,
              totalDuration: i,
              mixKeyframes: o,
              mirroredGenerator: a,
              resolvedDuration: s,
              calculatedDuration: l,
            } = this;
            if (null === this.startTime) return r.next(0);
            let {
              delay: u = 0,
              keyframes: c,
              repeat: d,
              repeatType: h,
              repeatDelay: f,
              type: p,
              onUpdate: m,
              finalKeyframe: g,
            } = this.options;
            (this.speed > 0
              ? (this.startTime = Math.min(this.startTime, e))
              : this.speed < 0 && (this.startTime = Math.min(e - i / this.speed, this.startTime)),
              t ? (this.currentTime = e) : this.updateTime(e));
            let y = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
              v = this.playbackSpeed >= 0 ? y < 0 : y > i;
            ((this.currentTime = Math.max(y, 0)),
              "finished" === this.state && null === this.holdTime && (this.currentTime = i));
            let x = this.currentTime,
              b = r;
            if (d) {
              let e = Math.min(this.currentTime, i) / s,
                t = Math.floor(e),
                n = e % 1;
              (!n && e >= 1 && (n = 1),
                1 === n && t--,
                (t = Math.min(t, d + 1)) % 2 &&
                  ("reverse" === h ? ((n = 1 - n), f && (n -= f / s)) : "mirror" === h && (b = a)),
                (x = up(0, 1, n) * s));
            }
            (v ? ((this.delayState.value = c[0]), (n = this.delayState)) : (n = b.next(x)),
              o && !v && (n.value = o(n.value)));
            let { done: w } = n;
            v ||
              null === l ||
              (w = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
            let k =
              null === this.holdTime &&
              ("finished" === this.state || ("running" === this.state && w));
            return (
              k && p !== hX && (n.value = c5(c, this.options, g, this.speed)),
              m && m(n.value),
              k && this.finish(),
              n
            );
          }
          then(e, t) {
            return this.finished.then(e, t);
          }
          get duration() {
            return c$(this.calculatedDuration);
          }
          get iterationDuration() {
            let { delay: e = 0 } = this.options || {};
            return this.duration + c$(e);
          }
          get time() {
            return c$(this.currentTime);
          }
          set time(e) {
            ((e = cW(e)),
              (this.currentTime = e),
              null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed
                ? (this.holdTime = e)
                : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed),
              this.driver
                ? this.driver.start(!1)
                : ((this.startTime = 0),
                  (this.state = "paused"),
                  (this.holdTime = e),
                  this.tick(e)));
          }
          getGeneratorVelocity() {
            let e = this.currentTime;
            if (e <= 0) return this.options.velocity || 0;
            if (this.generator.velocity) return this.generator.velocity(e);
            let t = this.generator.next(e).value;
            return hG((e) => this.generator.next(e).value, e, t);
          }
          get speed() {
            return this.playbackSpeed;
          }
          set speed(e) {
            let t = this.playbackSpeed !== e;
            (t && this.driver && this.updateTime(dl.now()),
              (this.playbackSpeed = e),
              t && this.driver && (this.time = c$(this.currentTime)));
          }
          play() {
            if (this.isStopped) return;
            let { driver: e = hz, startTime: t } = this.options;
            (this.driver || (this.driver = e((e) => this.tick(e))), this.options.onPlay?.());
            let n = this.driver.now();
            ("finished" === this.state
              ? (this.updateFinished(), (this.startTime = n))
              : null !== this.holdTime
                ? (this.startTime = n - this.holdTime)
                : this.startTime || (this.startTime = t ?? n),
              "finished" === this.state &&
                this.speed < 0 &&
                (this.startTime += this.calculatedDuration),
              (this.holdTime = null),
              (this.state = "running"),
              this.driver.start());
          }
          pause() {
            ((this.state = "paused"),
              this.updateTime(dl.now()),
              (this.holdTime = this.currentTime));
          }
          complete() {
            ("running" !== this.state && this.play(),
              (this.state = "finished"),
              (this.holdTime = null));
          }
          finish() {
            (this.notifyFinished(),
              this.teardown(),
              (this.state = "finished"),
              this.options.onComplete?.());
          }
          cancel() {
            ((this.holdTime = null),
              (this.startTime = 0),
              this.tick(0),
              this.teardown(),
              this.options.onCancel?.());
          }
          teardown() {
            ((this.state = "idle"),
              this.stopDriver(),
              (this.startTime = this.holdTime = null),
              c3.mainThread--);
          }
          stopDriver() {
            this.driver && (this.driver.stop(), (this.driver = void 0));
          }
          sample(e) {
            return ((this.startTime = 0), this.tick(e, !0));
          }
          attachTimeline(e) {
            return (
              this.options.allowFlatten &&
                ((this.options.type = "keyframes"),
                (this.options.ease = "linear"),
                this.initAnimation()),
              this.driver?.stop(),
              e.observe(this)
            );
          }
        }
        let fh = { anticipate: h8, backInOut: h7, circInOut: fn };
        class ff extends dn {
          constructor(e) {
            ((function (e) {
              "string" == typeof e.ease && e.ease in fh && (e.ease = fh[e.ease]);
            })(e),
              fu(e),
              super(e),
              void 0 !== e.startTime && !1 !== e.autoplay && (this.startTime = e.startTime),
              (this.options = e));
          }
          updateMotionValue(e) {
            let { motionValue: t, onUpdate: n, onComplete: r, element: i, ...o } = this.options;
            if (!t) return;
            if (void 0 !== e) {
              t.set(e);
              return;
            }
            let a = new fd({ ...o, autoplay: !1 }),
              s = Math.max(10, dl.now() - this.startTime),
              l = up(0, 10, s - 10),
              u = a.sample(s).value,
              { name: c } = this.options;
            (i && c && cX(i, c, u),
              t.setWithVelocity(a.sample(Math.max(0, s - l)).value, u, l),
              a.stop());
          }
        }
        let fp = (e, t) =>
          "zIndex" !== t &&
          !!(
            "number" == typeof e ||
            Array.isArray(e) ||
            ("string" == typeof e && (uH.test(e) || "0" === e) && !e.startsWith("url("))
          );
        function fm(e) {
          ((e.duration = 0), (e.type = "keyframes"));
        }
        let fg = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
          fy = new Set([
            "color",
            "backgroundColor",
            "outlineColor",
            "fill",
            "stroke",
            "borderColor",
            "borderTopColor",
            "borderRightColor",
            "borderBottomColor",
            "borderLeftColor",
          ]),
          fv = cJ(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
        class fx extends c4 {
          constructor({
            autoplay: e = !0,
            delay: t = 0,
            type: n = "keyframes",
            repeat: r = 0,
            repeatDelay: i = 0,
            repeatType: o = "loop",
            keyframes: a,
            name: s,
            motionValue: l,
            element: u,
            ...c
          }) {
            (super(),
              (this.stop = () => {
                (this._animation && (this._animation.stop(), this.stopTimeline?.()),
                  this.keyframeResolver?.cancel());
              }),
              (this.createdAt = dl.now()));
            let d = {
                autoplay: e,
                delay: t,
                type: n,
                repeat: r,
                repeatDelay: i,
                repeatType: o,
                name: s,
                motionValue: l,
                element: u,
                ...c,
              },
              h = u?.KeyframeResolver || cq;
            ((this.keyframeResolver = new h(
              a,
              (e, t, n) => this.onKeyframesResolved(e, t, d, !n),
              s,
              l,
              u,
            )),
              this.keyframeResolver?.scheduleResolve());
          }
          onKeyframesResolved(e, t, n, r) {
            let i;
            this.keyframeResolver = void 0;
            let { name: o, type: a, velocity: s, delay: l, isHandoff: u, onUpdate: c } = n;
            this.resolvedAt = dl.now();
            let d = !0;
            !(function (e, t, n, r) {
              let i = e[0];
              if (null === i) return !1;
              if ("display" === t || "visibility" === t) return !0;
              let o = e[e.length - 1],
                a = fp(i, t),
                s = fp(o, t);
              return (
                u8(
                  a === s,
                  `You are trying to animate ${t} from "${i}" to "${o}". "${a ? o : i}" is not an animatable value.`,
                  "value-not-animatable",
                ),
                !!a &&
                  !!s &&
                  ((function (e) {
                    let t = e[0];
                    if (1 === e.length) return !0;
                    for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
                  })(e) ||
                    (("spring" === n || dt(n)) && r))
              );
            })(e, o, a, s) &&
              ((d = !1),
              (cC.instantAnimations || !l) && c?.(c5(e, n, t)),
              (e[0] = e[e.length - 1]),
              fm(n),
              (n.repeat = 0));
            let h = {
                startTime: r
                  ? this.resolvedAt && this.resolvedAt - this.createdAt > 40
                    ? this.resolvedAt
                    : this.createdAt
                  : void 0,
                finalKeyframe: t,
                ...n,
                keyframes: e,
              },
              f =
                d &&
                !u &&
                (function (e) {
                  let {
                    motionValue: t,
                    name: n,
                    repeatDelay: r,
                    repeatType: i,
                    damping: o,
                    type: a,
                    keyframes: s,
                  } = e;
                  if (!(t?.owner?.current instanceof HTMLElement)) return !1;
                  let { onUpdate: l, transformTemplate: u } = t.owner.getProps();
                  return (
                    fv() &&
                    n &&
                    (dr.has(n) ||
                      (fy.has(n) &&
                        (function (e) {
                          for (let t = 0; t < e.length; t++)
                            if ("string" == typeof e[t] && fg.test(e[t])) return !0;
                          return !1;
                        })(s))) &&
                    ("transform" !== n || !u) &&
                    !l &&
                    !r &&
                    "mirror" !== i &&
                    0 !== o &&
                    "inertia" !== a
                  );
                })(h),
              p = h.motionValue?.owner?.current;
            if (f)
              try {
                i = new ff({ ...h, element: p });
              } catch {
                i = new fd(h);
              }
            else i = new fd(h);
            (i.finished
              .then(() => {
                this.notifyFinished();
              })
              .catch(cE),
              this.pendingTimeline &&
                ((this.stopTimeline = i.attachTimeline(this.pendingTimeline)),
                (this.pendingTimeline = void 0)),
              (this._animation = i));
          }
          get finished() {
            return this._animation ? this.animation.finished : this._finished;
          }
          then(e, t) {
            return this.finished.finally(e).then(() => {});
          }
          get animation() {
            return (
              this._animation ||
                (this.keyframeResolver?.resume(), (cO = !0), cV(), cF(), (cO = !1)),
              this._animation
            );
          }
          get duration() {
            return this.animation.duration;
          }
          get iterationDuration() {
            return this.animation.iterationDuration;
          }
          get time() {
            return this.animation.time;
          }
          set time(e) {
            this.animation.time = e;
          }
          get speed() {
            return this.animation.speed;
          }
          get state() {
            return this.animation.state;
          }
          set speed(e) {
            this.animation.speed = e;
          }
          get startTime() {
            return this.animation.startTime;
          }
          attachTimeline(e) {
            return (
              this._animation
                ? (this.stopTimeline = this.animation.attachTimeline(e))
                : (this.pendingTimeline = e),
              () => this.stop()
            );
          }
          play() {
            this.animation.play();
          }
          pause() {
            this.animation.pause();
          }
          complete() {
            this.animation.complete();
          }
          cancel() {
            (this._animation && this.animation.cancel(), this.keyframeResolver?.cancel());
          }
        }
        let fb = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
          fw = (e) => ({
            type: "spring",
            stiffness: 550,
            damping: 0 === e ? 2 * Math.sqrt(550) : 30,
            restSpeed: 10,
          }),
          fk = { type: "keyframes", duration: 0.8 },
          fS = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
          fE = (e, { keyframes: t }) =>
            t.length > 2 ? fk : uf.has(e) ? (e.startsWith("scale") ? fw(t[1]) : fb) : fS,
          fC = new Set([
            "when",
            "delay",
            "delayChildren",
            "staggerChildren",
            "staggerDirection",
            "repeat",
            "repeatType",
            "repeatDelay",
            "from",
            "elapsed",
          ]),
          fT =
            (e, t, n, r = {}, i, o) =>
            (a) => {
              let s = hk(r, e) || {},
                l = s.delay || r.delay || 0,
                { elapsed: u = 0 } = r;
              u -= cW(l);
              let c = {
                keyframes: Array.isArray(n) ? n : [null, n],
                ease: "easeOut",
                velocity: t.getVelocity(),
                ...s,
                delay: -u,
                onUpdate: (e) => {
                  (t.set(e), s.onUpdate && s.onUpdate(e));
                },
                onComplete: () => {
                  (a(), s.onComplete && s.onComplete());
                },
                name: e,
                motionValue: t,
                element: o ? void 0 : i,
              };
              (!(function (e) {
                for (let t in e) if (!fC.has(t)) return !0;
                return !1;
              })(s) && Object.assign(c, fE(e, c)),
                c.duration && (c.duration = cW(c.duration)),
                c.repeatDelay && (c.repeatDelay = cW(c.repeatDelay)),
                void 0 !== c.from && (c.keyframes[0] = c.from));
              let d = !1;
              if (
                ((!1 !== c.type && (0 !== c.duration || c.repeatDelay)) ||
                  (fm(c), 0 !== c.delay || (d = !0)),
                (cC.instantAnimations || cC.skipAnimations || i?.shouldSkipAnimations) &&
                  ((d = !0), fm(c), (c.delay = 0)),
                (c.allowFlatten = !s.type && !s.ease),
                d && !o && void 0 !== t.get())
              ) {
                let e = c5(c.keyframes, s);
                if (void 0 !== e) {
                  cD.update(() => {
                    (c.onUpdate(e), c.onComplete());
                  });
                  return;
                }
              }
              return s.isSync ? new fd(c) : new fx(c);
            };
        function fA(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
          let { transition: o, transitionEnd: a, ...s } = t,
            l = e.getDefaultTransition();
          o = o ? hw(o, l) : l;
          let u = o?.reduceMotion;
          r && (o = r);
          let c = [],
            d = i && e.animationState && e.animationState.getState()[i];
          for (let t in s) {
            let r = e.getValue(t, e.latestValues[t] ?? null),
              i = s[t];
            if (
              void 0 === i ||
              (d &&
                (function ({ protectedKeys: e, needsAnimating: t }, n) {
                  let r = e.hasOwnProperty(n) && !0 !== t[n];
                  return ((t[n] = !1), r);
                })(d, t))
            )
              continue;
            let a = { delay: n, ...hk(o || {}, t) },
              l = r.get();
            if (void 0 !== l && !r.isAnimating() && !Array.isArray(i) && i === l && !a.velocity) {
              cD.update(() => r.set(i));
              continue;
            }
            let h = !1;
            if (window.MotionHandoffAnimation) {
              let n = e.props[hC];
              if (n) {
                let e = window.MotionHandoffAnimation(n, t, cD);
                null !== e && ((a.startTime = e), (h = !0));
              }
            }
            hE(e, t);
            let f = u ?? e.shouldReduceMotion;
            r.start(fT(t, r, i, f && u3.has(t) ? { type: !1 } : a, e, h));
            let p = r.animation;
            p && c.push(p);
          }
          if (a) {
            let t = () =>
              cD.update(() => {
                a &&
                  (function (e, t) {
                    let { transitionEnd: n = {}, transition: r = {}, ...i } = hb(e, t) || {};
                    for (let t in (i = { ...i, ...n })) {
                      var o;
                      let n = hS((o = i[t])) ? o[o.length - 1] || 0 : o;
                      e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, dh(n));
                    }
                  })(e, a);
              });
            c.length ? Promise.all(c).then(t) : t();
          }
          return c;
        }
        function fP(e, t, n, r = 0, i = 1) {
          let o = Array.from(e)
              .sort((e, t) => e.sortNodePosition(t))
              .indexOf(t),
            a = e.size,
            s = (a - 1) * r;
          return "function" == typeof n ? n(o, a) : 1 === i ? o * r : s - o * r;
        }
        function fD(e, t, n = {}) {
          let r = hb(e, t, "exit" === n.type ? e.presenceContext?.custom : void 0),
            { transition: i = e.getDefaultTransition() || {} } = r || {};
          n.transitionOverride && (i = n.transitionOverride);
          let o = r ? () => Promise.all(fA(e, r, n)) : () => Promise.resolve(),
            a =
              e.variantChildren && e.variantChildren.size
                ? (r = 0) => {
                    let { delayChildren: o = 0, staggerChildren: a, staggerDirection: s } = i;
                    return (function (e, t, n = 0, r = 0, i = 0, o = 1, a) {
                      let s = [];
                      for (let l of e.variantChildren)
                        (l.notify("AnimationStart", t),
                          s.push(
                            fD(l, t, {
                              ...a,
                              delay:
                                n +
                                ("function" == typeof r ? 0 : r) +
                                fP(e.variantChildren, l, r, i, o),
                            }).then(() => l.notify("AnimationComplete", t)),
                          ));
                      return Promise.all(s);
                    })(e, t, r, o, a, s, n);
                  }
                : () => Promise.resolve(),
            { when: s } = i;
          if (!s) return Promise.all([o(), a(n.delay)]);
          {
            let [e, t] = "beforeChildren" === s ? [o, a] : [a, o];
            return e().then(() => t());
          }
        }
        let fj = dx.length;
        function fM(e, t) {
          if (!Array.isArray(t)) return !1;
          let n = t.length;
          if (n !== e.length) return !1;
          for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
          return !0;
        }
        let fR = [...dv].reverse(),
          fN = dv.length;
        function fL(e = !1) {
          return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
        }
        function fI() {
          return {
            animate: fL(!0),
            whileInView: fL(),
            whileHover: fL(),
            whileTap: fL(),
            whileDrag: fL(),
            whileFocus: fL(),
            exit: fL(),
          };
        }
        class fO extends hx {
          constructor(e) {
            (super(e),
              e.animationState ||
                (e.animationState = (function (e) {
                  let t = (t) =>
                      Promise.all(
                        t.map(({ animation: t, options: n }) =>
                          (function (e, t, n = {}) {
                            let r;
                            if ((e.notify("AnimationStart", t), Array.isArray(t)))
                              r = Promise.all(t.map((t) => fD(e, t, n)));
                            else if ("string" == typeof t) r = fD(e, t, n);
                            else {
                              let i = "function" == typeof t ? hb(e, t, n.custom) : t;
                              r = Promise.all(fA(e, i, n));
                            }
                            return r.then(() => {
                              e.notify("AnimationComplete", t);
                            });
                          })(e, t, n),
                        ),
                      ),
                    n = fI(),
                    r = !0,
                    i = !1,
                    o = (t) => (n, r) => {
                      let i = hb(e, r, "exit" === t ? e.presenceContext?.custom : void 0);
                      if (i) {
                        let { transition: e, transitionEnd: t, ...r } = i;
                        n = { ...n, ...r, ...t };
                      }
                      return n;
                    };
                  function a(a) {
                    let { props: s } = e,
                      l =
                        (function e(t) {
                          if (!t) return;
                          if (!t.isControllingVariants) {
                            let n = (t.parent && e(t.parent)) || {};
                            return (void 0 !== t.props.initial && (n.initial = t.props.initial), n);
                          }
                          let n = {};
                          for (let e = 0; e < fj; e++) {
                            let r = dx[e],
                              i = t.props[r];
                            (dy(i) || !1 === i) && (n[r] = i);
                          }
                          return n;
                        })(e.parent) || {},
                      u = [],
                      c = new Set(),
                      d = {},
                      h = 1 / 0;
                    for (let t = 0; t < fN; t++) {
                      var f;
                      let p = fR[t],
                        m = n[p],
                        g = void 0 !== s[p] ? s[p] : l[p],
                        y = dy(g),
                        v = p === a ? m.isActive : null;
                      !1 === v && (h = t);
                      let x = g === l[p] && g !== s[p] && y;
                      if (
                        (x && (r || i) && e.manuallyAnimateOnMount && (x = !1),
                        (m.protectedKeys = { ...d }),
                        (!m.isActive && null === v) ||
                          (!g && !m.prevProp) ||
                          dg(g) ||
                          "boolean" == typeof g)
                      )
                        continue;
                      if ("exit" === p && m.isActive && !0 !== v) {
                        m.prevResolvedValues && (d = { ...d, ...m.prevResolvedValues });
                        continue;
                      }
                      let b =
                          ((f = m.prevProp),
                          "string" == typeof g ? g !== f : !!Array.isArray(g) && !fM(g, f)),
                        w = b || (p === a && m.isActive && !x && y) || (t > h && y),
                        k = !1,
                        S = Array.isArray(g) ? g : [g],
                        E = S.reduce(o(p), {});
                      !1 === v && (E = {});
                      let { prevResolvedValues: C = {} } = m,
                        T = { ...C, ...E },
                        A = (t) => {
                          ((w = !0),
                            c.has(t) && ((k = !0), c.delete(t)),
                            (m.needsAnimating[t] = !0));
                          let n = e.getValue(t);
                          n && (n.liveStyle = !1);
                        };
                      for (let e in T) {
                        let t = E[e],
                          n = C[e];
                        if (!d.hasOwnProperty(e))
                          (hS(t) && hS(n) ? fM(t, n) : t === n)
                            ? void 0 !== t && c.has(e)
                              ? A(e)
                              : (m.protectedKeys[e] = !0)
                            : null != t
                              ? A(e)
                              : c.add(e);
                      }
                      ((m.prevProp = g),
                        (m.prevResolvedValues = E),
                        m.isActive && (d = { ...d, ...E }),
                        (r || i) && e.blockInitialAnimation && (w = !1));
                      let P = x && b,
                        D = !P || k;
                      w &&
                        D &&
                        u.push(
                          ...S.map((t) => {
                            let n = { type: p };
                            if (
                              "string" == typeof t &&
                              (r || i) &&
                              !P &&
                              e.manuallyAnimateOnMount &&
                              e.parent
                            ) {
                              let { parent: r } = e,
                                i = hb(r, t);
                              if (r.enteringChildren && i) {
                                let { delayChildren: t } = i.transition || {};
                                n.delay = fP(r.enteringChildren, e, t);
                              }
                            }
                            return { animation: t, options: n };
                          }),
                        );
                    }
                    if (c.size) {
                      let t = {};
                      if ("boolean" != typeof s.initial) {
                        let n = hb(e, Array.isArray(s.initial) ? s.initial[0] : s.initial);
                        n && n.transition && (t.transition = n.transition);
                      }
                      (c.forEach((n) => {
                        let r = e.getBaseTarget(n),
                          i = e.getValue(n);
                        (i && (i.liveStyle = !0), (t[n] = r ?? null));
                      }),
                        u.push({ animation: t }));
                    }
                    let p = !!u.length;
                    return (
                      r &&
                        (!1 === s.initial || s.initial === s.animate) &&
                        !e.manuallyAnimateOnMount &&
                        (p = !1),
                      (r = !1),
                      (i = !1),
                      p ? t(u) : Promise.resolve()
                    );
                  }
                  return {
                    animateChanges: a,
                    setActive: function (t, r) {
                      if (n[t].isActive === r) return Promise.resolve();
                      (e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
                        (n[t].isActive = r));
                      let i = a(t);
                      for (let e in n) n[e].protectedKeys = {};
                      return i;
                    },
                    setAnimateFunction: function (n) {
                      t = n(e);
                    },
                    getState: () => n,
                    reset: () => {
                      ((n = fI()), (i = !0));
                    },
                  };
                })(e)));
          }
          updateAnimationControlsSubscription() {
            let { animate: e } = this.node.getProps();
            dg(e) && (this.unmountControls = e.subscribe(this.node));
          }
          mount() {
            this.updateAnimationControlsSubscription();
          }
          update() {
            let { animate: e } = this.node.getProps(),
              { animate: t } = this.node.prevProps || {};
            e !== t && this.updateAnimationControlsSubscription();
          }
          unmount() {
            (this.node.animationState.reset(), this.unmountControls?.());
          }
        }
        let fF = 0;
        class fV extends hx {
          constructor() {
            (super(...arguments), (this.id = fF++), (this.isExitComplete = !1));
          }
          update() {
            if (!this.node.presenceContext) return;
            let { isPresent: e, onExitComplete: t } = this.node.presenceContext,
              { isPresent: n } = this.node.prevPresenceContext || {};
            if (!this.node.animationState || e === n) return;
            if (e && !1 === n) {
              if (this.isExitComplete) {
                let { initial: e, custom: t } = this.node.getProps();
                if ("string" == typeof e) {
                  let n = hb(this.node, e, t);
                  if (n) {
                    let { transition: e, transitionEnd: t, ...r } = n;
                    for (let e in r) this.node.getValue(e)?.jump(r[e]);
                  }
                }
                (this.node.animationState.reset(), this.node.animationState.animateChanges());
              } else this.node.animationState.setActive("exit", !1);
              this.isExitComplete = !1;
              return;
            }
            let r = this.node.animationState.setActive("exit", !e);
            t &&
              !e &&
              r.then(() => {
                ((this.isExitComplete = !0), t(this.id));
              });
          }
          mount() {
            let { register: e, onExitComplete: t } = this.node.presenceContext || {};
            (t && t(this.id), e && (this.unmount = e(this.id)));
          }
          unmount() {}
        }
        let fq = { x: !1, y: !1 };
        function fB(e) {
          return [e("x"), e("y")];
        }
        function f_(e) {
          return e.max - e.min;
        }
        function fz(e, t, n, r = 0.5) {
          ((e.origin = r),
            (e.originPoint = dW(t.min, t.max, e.origin)),
            (e.scale = f_(n) / f_(t)),
            (e.translate = dW(n.min, n.max, e.origin) - e.originPoint),
            ((e.scale >= 0.9999 && e.scale <= 1.0001) || isNaN(e.scale)) && (e.scale = 1),
            ((e.translate >= -0.01 && e.translate <= 0.01) || isNaN(e.translate)) &&
              (e.translate = 0));
        }
        function fU(e, t, n, r) {
          (fz(e.x, t.x, n.x, r ? r.originX : void 0), fz(e.y, t.y, n.y, r ? r.originY : void 0));
        }
        function fH(e, t, n, r = 0) {
          let i = r ? dW(n.min, n.max, r) : n.min;
          ((e.min = i + t.min), (e.max = e.min + f_(t)));
        }
        function fW(e, t, n, r = 0) {
          let i = r ? dW(n.min, n.max, r) : n.min;
          ((e.min = t.min - i), (e.max = e.min + f_(t)));
        }
        function f$(e, t, n, r) {
          (fW(e.x, t.x, n.x, r?.x), fW(e.y, t.y, n.y, r?.y));
        }
        let fZ = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
          fY = new Set(["INPUT", "SELECT", "TEXTAREA"]);
        function fK(e, t, n, r = { passive: !0 }) {
          return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
        }
        function fG(e) {
          return ue(e) && "ownerSVGElement" in e;
        }
        function fX(e, t, n) {
          if (null == e) return [];
          if (e instanceof EventTarget) return [e];
          if ("string" == typeof e) {
            let r = document;
            t && (r = t.current);
            let i = n?.[e] ?? r.querySelectorAll(e);
            return i ? Array.from(i) : [];
          }
          return Array.from(e).filter((e) => null != e);
        }
        let fJ = new WeakMap(),
          fQ = (e, t, n) => (r, i) =>
            i && i[0] ? i[0][e + "Size"] : fG(r) && "getBBox" in r ? r.getBBox()[t] : r[n],
          f0 = fQ("inline", "width", "offsetWidth"),
          f1 = fQ("block", "height", "offsetHeight");
        function f2({ target: e, borderBoxSize: t }) {
          fJ.get(e)?.forEach((n) => {
            n(e, {
              get width() {
                return f0(e, t);
              },
              get height() {
                return f1(e, t);
              },
            });
          });
        }
        function f5(e) {
          e.forEach(f2);
        }
        let f4 = new Set();
        function f3(e, t) {
          return "function" == typeof e
            ? (f4.add(e),
              a ||
                ((a = () => {
                  let e = {
                    get width() {
                      return window.innerWidth;
                    },
                    get height() {
                      return window.innerHeight;
                    },
                  };
                  f4.forEach((t) => t(e));
                }),
                window.addEventListener("resize", a)),
              () => {
                (f4.delete(e),
                  f4.size ||
                    "function" != typeof a ||
                    (window.removeEventListener("resize", a), (a = void 0)));
              })
            : (function (e, t) {
                o || "undefined" == typeof ResizeObserver || (o = new ResizeObserver(f5));
                let n = fX(e);
                return (
                  n.forEach((e) => {
                    let n = fJ.get(e);
                    (n || ((n = new Set()), fJ.set(e, n)), n.add(t), o?.observe(e));
                  }),
                  () => {
                    n.forEach((e) => {
                      let n = fJ.get(e);
                      (n?.delete(t), n?.size || o?.unobserve(e));
                    });
                  }
                );
              })(e, t);
        }
        let f9 = (e) =>
          "mouse" === e.pointerType
            ? "number" != typeof e.button || e.button <= 0
            : !1 !== e.isPrimary;
        function f6(e) {
          return { point: { x: e.pageX, y: e.pageY } };
        }
        let f7 = (e) => (t) => f9(t) && e(t, f6(t));
        function f8(e, t, n, r) {
          return fK(e, t, f7(n), r);
        }
        let pe = ({ current: e }) => (e ? e.ownerDocument.defaultView : null);
        function pt(e) {
          return e && "object" == typeof e && Object.prototype.hasOwnProperty.call(e, "current");
        }
        let pn = (e, t) => Math.abs(e - t),
          pr = new Set(["auto", "scroll"]);
        class pi {
          constructor(
            e,
            t,
            {
              transformPagePoint: n,
              contextWindow: r = window,
              dragSnapToOrigin: i = !1,
              distanceThreshold: o = 3,
              element: a,
            } = {},
          ) {
            if (
              ((this.startEvent = null),
              (this.lastMoveEvent = null),
              (this.lastMoveEventInfo = null),
              (this.lastRawMoveEventInfo = null),
              (this.handlers = {}),
              (this.contextWindow = window),
              (this.scrollPositions = new Map()),
              (this.removeScrollListeners = null),
              (this.onElementScroll = (e) => {
                this.handleScroll(e.target);
              }),
              (this.onWindowScroll = () => {
                this.handleScroll(window);
              }),
              (this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                this.lastRawMoveEventInfo &&
                  (this.lastMoveEventInfo = po(this.lastRawMoveEventInfo, this.transformPagePoint));
                let e = ps(this.lastMoveEventInfo, this.history),
                  t = null !== this.startEvent,
                  n =
                    (function (e, t) {
                      return Math.sqrt(pn(e.x, t.x) ** 2 + pn(e.y, t.y) ** 2);
                    })(e.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
                if (!t && !n) return;
                let { point: r } = e,
                  { timestamp: i } = cM;
                this.history.push({ ...r, timestamp: i });
                let { onStart: o, onMove: a } = this.handlers;
                (t || (o && o(this.lastMoveEvent, e), (this.startEvent = this.lastMoveEvent)),
                  a && a(this.lastMoveEvent, e));
              }),
              (this.handlePointerMove = (e, t) => {
                ((this.lastMoveEvent = e),
                  (this.lastRawMoveEventInfo = t),
                  (this.lastMoveEventInfo = po(t, this.transformPagePoint)),
                  cD.update(this.updatePoint, !0));
              }),
              (this.handlePointerUp = (e, t) => {
                this.end();
                let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
                if (
                  ((this.dragSnapToOrigin || !this.startEvent) && i && i(),
                  !(this.lastMoveEvent && this.lastMoveEventInfo))
                )
                  return;
                let o = ps(
                  "pointercancel" === e.type
                    ? this.lastMoveEventInfo
                    : po(t, this.transformPagePoint),
                  this.history,
                );
                (this.startEvent && n && n(e, o), r && r(e, o));
              }),
              !f9(e))
            )
              return;
            ((this.dragSnapToOrigin = i),
              (this.handlers = t),
              (this.transformPagePoint = n),
              (this.distanceThreshold = o),
              (this.contextWindow = r || window));
            let s = po(f6(e), this.transformPagePoint),
              { point: l } = s,
              { timestamp: u } = cM;
            this.history = [{ ...l, timestamp: u }];
            let { onSessionStart: c } = t;
            (c && c(e, ps(s, this.history)),
              (this.removeListeners = hA(
                f8(this.contextWindow, "pointermove", this.handlePointerMove),
                f8(this.contextWindow, "pointerup", this.handlePointerUp),
                f8(this.contextWindow, "pointercancel", this.handlePointerUp),
              )),
              a && this.startScrollTracking(a));
          }
          startScrollTracking(e) {
            let t = e.parentElement;
            for (; t; ) {
              let e = getComputedStyle(t);
              ((pr.has(e.overflowX) || pr.has(e.overflowY)) &&
                this.scrollPositions.set(t, { x: t.scrollLeft, y: t.scrollTop }),
                (t = t.parentElement));
            }
            (this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
              window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
              window.addEventListener("scroll", this.onWindowScroll),
              (this.removeScrollListeners = () => {
                (window.removeEventListener("scroll", this.onElementScroll, { capture: !0 }),
                  window.removeEventListener("scroll", this.onWindowScroll));
              }));
          }
          handleScroll(e) {
            let t = this.scrollPositions.get(e);
            if (!t) return;
            let n = e === window,
              r = n
                ? { x: window.scrollX, y: window.scrollY }
                : { x: e.scrollLeft, y: e.scrollTop },
              i = { x: r.x - t.x, y: r.y - t.y };
            (0 !== i.x || 0 !== i.y) &&
              (n
                ? this.lastMoveEventInfo &&
                  ((this.lastMoveEventInfo.point.x += i.x), (this.lastMoveEventInfo.point.y += i.y))
                : this.history.length > 0 &&
                  ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
              this.scrollPositions.set(e, r),
              cD.update(this.updatePoint, !0));
          }
          updateHandlers(e) {
            this.handlers = e;
          }
          end() {
            (this.removeListeners && this.removeListeners(),
              this.removeScrollListeners && this.removeScrollListeners(),
              this.scrollPositions.clear(),
              cj(this.updatePoint));
          }
        }
        function po(e, t) {
          return t ? { point: t(e.point) } : e;
        }
        function pa(e, t) {
          return { x: e.x - t.x, y: e.y - t.y };
        }
        function ps({ point: e }, t) {
          return {
            point: e,
            delta: pa(e, pl(t)),
            offset: pa(e, t[0]),
            velocity: (function (e, t) {
              if (e.length < 2) return { x: 0, y: 0 };
              let n = e.length - 1,
                r = null,
                i = pl(e);
              for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > cW(0.1))); ) n--;
              if (!r) return { x: 0, y: 0 };
              r === e[0] && e.length > 2 && i.timestamp - r.timestamp > 2 * cW(0.1) && (r = e[1]);
              let o = c$(i.timestamp - r.timestamp);
              if (0 === o) return { x: 0, y: 0 };
              let a = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
              return (a.x === 1 / 0 && (a.x = 0), a.y === 1 / 0 && (a.y = 0), a);
            })(t, 0.1),
          };
        }
        function pl(e) {
          return e[e.length - 1];
        }
        function pu(e, t, n) {
          return {
            min: void 0 !== t ? e.min + t : void 0,
            max: void 0 !== n ? e.max + n - (e.max - e.min) : void 0,
          };
        }
        function pc(e, t) {
          let n = t.min - e.min,
            r = t.max - e.max;
          return (t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r });
        }
        function pd(e, t, n) {
          return { min: ph(e, t), max: ph(e, n) };
        }
        function ph(e, t) {
          return "number" == typeof e ? e : e[t] || 0;
        }
        let pf = new WeakMap();
        class pp {
          constructor(e) {
            ((this.openDragLock = null),
              (this.isDragging = !1),
              (this.currentDirection = null),
              (this.originPoint = { x: 0, y: 0 }),
              (this.constraints = !1),
              (this.hasMutatedConstraints = !1),
              (this.elastic = u5()),
              (this.latestPointerEvent = null),
              (this.latestPanInfo = null),
              (this.visualElement = e));
          }
          start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
            let { presenceContext: r } = this.visualElement;
            if (r && !1 === r.isPresent) return;
            let { dragSnapToOrigin: i } = this.getProps();
            this.panSession = new pi(
              e,
              {
                onSessionStart: (e) => {
                  (t && this.snapToCursor(f6(e).point), this.stopAnimation());
                },
                onStart: (e, t) => {
                  let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
                  if (
                    n &&
                    !r &&
                    (this.openDragLock && this.openDragLock(),
                    (this.openDragLock =
                      "x" === n || "y" === n
                        ? fq[n]
                          ? null
                          : ((fq[n] = !0),
                            () => {
                              fq[n] = !1;
                            })
                        : fq.x || fq.y
                          ? null
                          : ((fq.x = fq.y = !0),
                            () => {
                              fq.x = fq.y = !1;
                            })),
                    !this.openDragLock)
                  )
                    return;
                  ((this.latestPointerEvent = e),
                    (this.latestPanInfo = t),
                    (this.isDragging = !0),
                    (this.currentDirection = null),
                    this.resolveConstraints(),
                    this.visualElement.projection &&
                      ((this.visualElement.projection.isAnimationBlocked = !0),
                      (this.visualElement.projection.target = void 0)),
                    fB((e) => {
                      let t = this.getAxisMotionValue(e).get() || 0;
                      if (uD.test(t)) {
                        let { projection: n } = this.visualElement;
                        if (n && n.layout) {
                          let r = n.layout.layoutBox[e];
                          if (r) {
                            let e = f_(r);
                            t = (parseFloat(t) / 100) * e;
                          }
                        }
                      }
                      this.originPoint[e] = t;
                    }),
                    i && cD.update(() => i(e, t), !1, !0),
                    hE(this.visualElement, "transform"));
                  let { animationState: o } = this.visualElement;
                  o && o.setActive("whileDrag", !0);
                },
                onMove: (e, t) => {
                  ((this.latestPointerEvent = e), (this.latestPanInfo = t));
                  let {
                    dragPropagation: n,
                    dragDirectionLock: r,
                    onDirectionLock: i,
                    onDrag: o,
                  } = this.getProps();
                  if (!n && !this.openDragLock) return;
                  let { offset: a } = t;
                  if (r && null === this.currentDirection) {
                    ((this.currentDirection = (function (e, t = 10) {
                      let n = null;
                      return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
                    })(a)),
                      null !== this.currentDirection && i && i(this.currentDirection));
                    return;
                  }
                  (this.updateAxis("x", t.point, a),
                    this.updateAxis("y", t.point, a),
                    this.visualElement.render(),
                    o && cD.update(() => o(e, t), !1, !0));
                },
                onSessionEnd: (e, t) => {
                  ((this.latestPointerEvent = e),
                    (this.latestPanInfo = t),
                    this.stop(e, t),
                    (this.latestPointerEvent = null),
                    (this.latestPanInfo = null));
                },
                resumeAnimation: () => {
                  let { dragSnapToOrigin: e } = this.getProps();
                  (e || this.constraints) && this.startAnimation({ x: 0, y: 0 });
                },
              },
              {
                transformPagePoint: this.visualElement.getTransformPagePoint(),
                dragSnapToOrigin: i,
                distanceThreshold: n,
                contextWindow: pe(this.visualElement),
                element: this.visualElement.current,
              },
            );
          }
          stop(e, t) {
            let n = e || this.latestPointerEvent,
              r = t || this.latestPanInfo,
              i = this.isDragging;
            if ((this.cancel(), !i || !r || !n)) return;
            let { velocity: o } = r;
            this.startAnimation(o);
            let { onDragEnd: a } = this.getProps();
            a && cD.postRender(() => a(n, r));
          }
          cancel() {
            this.isDragging = !1;
            let { projection: e, animationState: t } = this.visualElement;
            (e && (e.isAnimationBlocked = !1), this.endPanSession());
            let { dragPropagation: n } = this.getProps();
            (!n && this.openDragLock && (this.openDragLock(), (this.openDragLock = null)),
              t && t.setActive("whileDrag", !1));
          }
          endPanSession() {
            (this.panSession && this.panSession.end(), (this.panSession = void 0));
          }
          updateAxis(e, t, n) {
            let { drag: r } = this.getProps();
            if (!n || !pg(e, r, this.currentDirection)) return;
            let i = this.getAxisMotionValue(e),
              o = this.originPoint[e] + n[e];
            (this.constraints &&
              this.constraints[e] &&
              (o = (function (e, { min: t, max: n }, r) {
                return (
                  void 0 !== t && e < t
                    ? (e = r ? dW(t, e, r.min) : Math.max(e, t))
                    : void 0 !== n && e > n && (e = r ? dW(n, e, r.max) : Math.min(e, n)),
                  e
                );
              })(o, this.constraints[e], this.elastic[e])),
              i.set(o));
          }
          resolveConstraints() {
            let { dragConstraints: e, dragElastic: t } = this.getProps(),
              n =
                this.visualElement.projection && !this.visualElement.projection.layout
                  ? this.visualElement.projection.measure(!1)
                  : this.visualElement.projection?.layout,
              r = this.constraints;
            (e && pt(e)
              ? this.constraints || (this.constraints = this.resolveRefConstraints())
              : e && n
                ? (this.constraints = (function (e, { top: t, left: n, bottom: r, right: i }) {
                    return { x: pu(e.x, n, i), y: pu(e.y, t, r) };
                  })(n.layoutBox, e))
                : (this.constraints = !1),
              (this.elastic = (function (e = 0.35) {
                return (
                  !1 === e ? (e = 0) : !0 === e && (e = 0.35),
                  { x: pd(e, "left", "right"), y: pd(e, "top", "bottom") }
                );
              })(t)),
              r !== this.constraints &&
                !pt(e) &&
                n &&
                this.constraints &&
                !this.hasMutatedConstraints &&
                fB((e) => {
                  !1 !== this.constraints &&
                    this.getAxisMotionValue(e) &&
                    (this.constraints[e] = (function (e, t) {
                      let n = {};
                      return (
                        void 0 !== t.min && (n.min = t.min - e.min),
                        void 0 !== t.max && (n.max = t.max - e.min),
                        n
                      );
                    })(n.layoutBox[e], this.constraints[e]));
                }));
          }
          resolveRefConstraints() {
            var e;
            let { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
            if (!t || !pt(t)) return !1;
            let r = t.current;
            ce(
              null !== r,
              "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
              "drag-constraints-ref",
            );
            let { projection: i } = this.visualElement;
            if (!i || !i.layout) return !1;
            let o = (function (e, t, n) {
                let r = d8(e, n),
                  { scroll: i } = t;
                return (i && (d3(r.x, i.offset.x), d3(r.y, i.offset.y)), r);
              })(r, i.root, this.visualElement.getTransformPagePoint()),
              a = { x: pc((e = i.layout.layoutBox).x, o.x), y: pc(e.y, o.y) };
            if (n) {
              let e = n(
                (function ({ x: e, y: t }) {
                  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
                })(a),
              );
              ((this.hasMutatedConstraints = !!e), e && (a = dX(e)));
            }
            return a;
          }
          startAnimation(e) {
            let {
                drag: t,
                dragMomentum: n,
                dragElastic: r,
                dragTransition: i,
                dragSnapToOrigin: o,
                onDragTransitionEnd: a,
              } = this.getProps(),
              s = this.constraints || {};
            return Promise.all(
              fB((a) => {
                if (!pg(a, t, this.currentDirection)) return;
                let l = (s && s[a]) || {};
                (!0 === o || o === a) && (l = { min: 0, max: 0 });
                let u = {
                  type: "inertia",
                  velocity: n ? e[a] : 0,
                  bounceStiffness: r ? 200 : 1e6,
                  bounceDamping: r ? 40 : 1e7,
                  timeConstant: 750,
                  restDelta: 1,
                  restSpeed: 10,
                  ...i,
                  ...l,
                };
                return this.startAxisValueAnimation(a, u);
              }),
            ).then(a);
          }
          startAxisValueAnimation(e, t) {
            let n = this.getAxisMotionValue(e);
            return (hE(this.visualElement, e), n.start(fT(e, n, 0, t, this.visualElement, !1)));
          }
          stopAnimation() {
            fB((e) => this.getAxisMotionValue(e).stop());
          }
          getAxisMotionValue(e) {
            let t = `_drag${e.toUpperCase()}`,
              n = this.visualElement.getProps();
            return n[t] || this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0);
          }
          snapToCursor(e) {
            fB((t) => {
              let { drag: n } = this.getProps();
              if (!pg(t, n, this.currentDirection)) return;
              let { projection: r } = this.visualElement,
                i = this.getAxisMotionValue(t);
              if (r && r.layout) {
                let { min: n, max: o } = r.layout.layoutBox[t],
                  a = i.get() || 0;
                i.set(e[t] - dW(n, o, 0.5) + a);
              }
            });
          }
          scalePositionWithinConstraints() {
            if (!this.visualElement.current) return;
            let { drag: e, dragConstraints: t } = this.getProps(),
              { projection: n } = this.visualElement;
            if (!pt(t) || !n || !this.constraints) return;
            this.stopAnimation();
            let r = { x: 0, y: 0 };
            fB((e) => {
              let t = this.getAxisMotionValue(e);
              if (t && !1 !== this.constraints) {
                let n = t.get();
                r[e] = (function (e, t) {
                  let n = 0.5,
                    r = f_(e),
                    i = f_(t);
                  return (
                    i > r
                      ? (n = fa(t.min, t.max - r, e.min))
                      : r > i && (n = fa(e.min, e.max - i, t.min)),
                    up(0, 1, n)
                  );
                })({ min: n, max: n }, this.constraints[e]);
              }
            });
            let { transformTemplate: i } = this.visualElement.getProps();
            ((this.visualElement.current.style.transform = i ? i({}, "") : "none"),
              n.root && n.root.updateScroll(),
              n.updateLayout(),
              (this.constraints = !1),
              this.resolveConstraints(),
              fB((t) => {
                if (!pg(t, e, null)) return;
                let n = this.getAxisMotionValue(t),
                  { min: i, max: o } = this.constraints[t];
                n.set(dW(i, o, r[t]));
              }),
              this.visualElement.render());
          }
          addListeners() {
            let e;
            if (!this.visualElement.current) return;
            pf.set(this.visualElement, this);
            let t = this.visualElement.current,
              n = f8(t, "pointerdown", (e) => {
                let { drag: n, dragListener: r = !0 } = this.getProps(),
                  i = e.target,
                  o = i !== t && (fY.has(i.tagName) || !0 === i.isContentEditable);
                n && r && !o && this.start(e);
              }),
              r = () => {
                let { dragConstraints: n } = this.getProps();
                pt(n) &&
                  n.current &&
                  ((this.constraints = this.resolveRefConstraints()),
                  e ||
                    (e = (function (e, t, n) {
                      let r = f3(e, pm(n)),
                        i = f3(t, pm(n));
                      return () => {
                        (r(), i());
                      };
                    })(t, n.current, () => this.scalePositionWithinConstraints())));
              },
              { projection: i } = this.visualElement,
              o = i.addEventListener("measure", r);
            (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), cD.read(r));
            let a = fK(window, "resize", () => this.scalePositionWithinConstraints()),
              s = i.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t }) => {
                this.isDragging &&
                  t &&
                  (fB((t) => {
                    let n = this.getAxisMotionValue(t);
                    n && ((this.originPoint[t] += e[t].translate), n.set(n.get() + e[t].translate));
                  }),
                  this.visualElement.render());
              });
            return () => {
              (a(), n(), o(), s && s(), e && e());
            };
          }
          getProps() {
            let e = this.visualElement.getProps(),
              {
                drag: t = !1,
                dragDirectionLock: n = !1,
                dragPropagation: r = !1,
                dragConstraints: i = !1,
                dragElastic: o = 0.35,
                dragMomentum: a = !0,
              } = e;
            return {
              ...e,
              drag: t,
              dragDirectionLock: n,
              dragPropagation: r,
              dragConstraints: i,
              dragElastic: o,
              dragMomentum: a,
            };
          }
        }
        function pm(e) {
          let t = !0;
          return () => {
            if (t) {
              t = !1;
              return;
            }
            e();
          };
        }
        function pg(e, t, n) {
          return (!0 === t || t === e) && (null === n || n === e);
        }
        class py extends hx {
          constructor(e) {
            (super(e),
              (this.removeGroupControls = cE),
              (this.removeListeners = cE),
              (this.controls = new pp(e)));
          }
          mount() {
            let { dragControls: e } = this.node.getProps();
            (e && (this.removeGroupControls = e.subscribe(this.controls)),
              (this.removeListeners = this.controls.addListeners() || cE));
          }
          update() {
            let { dragControls: e } = this.node.getProps(),
              { dragControls: t } = this.node.prevProps || {};
            e !== t &&
              (this.removeGroupControls(),
              e && (this.removeGroupControls = e.subscribe(this.controls)));
          }
          unmount() {
            (this.removeGroupControls(),
              this.removeListeners(),
              this.controls.isDragging || this.controls.endPanSession());
          }
        }
        let pv = (e) => (t, n) => {
          e && cD.update(() => e(t, n), !1, !0);
        };
        class px extends hx {
          constructor() {
            (super(...arguments), (this.removePointerDownListener = cE));
          }
          onPointerDown(e) {
            this.session = new pi(e, this.createPanHandlers(), {
              transformPagePoint: this.node.getTransformPagePoint(),
              contextWindow: pe(this.node),
            });
          }
          createPanHandlers() {
            let {
              onPanSessionStart: e,
              onPanStart: t,
              onPan: n,
              onPanEnd: r,
            } = this.node.getProps();
            return {
              onSessionStart: pv(e),
              onStart: pv(t),
              onMove: pv(n),
              onEnd: (e, t) => {
                (delete this.session, r && cD.postRender(() => r(e, t)));
              },
            };
          }
          mount() {
            this.removePointerDownListener = f8(this.node.current, "pointerdown", (e) =>
              this.onPointerDown(e),
            );
          }
          update() {
            this.session && this.session.updateHandlers(this.createPanHandlers());
          }
          unmount() {
            (this.removePointerDownListener(), this.session && this.session.end());
          }
        }
        let pb = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
          pw = (0, m.createContext)({}),
          pk = !1;
        class pS extends m.Component {
          componentDidMount() {
            let {
                visualElement: e,
                layoutGroup: t,
                switchLayoutGroup: n,
                layoutId: r,
              } = this.props,
              { projection: i } = e;
            (i &&
              (t.group && t.group.add(i),
              n && n.register && r && n.register(i),
              pk && i.root.didUpdate(),
              i.addEventListener("animationComplete", () => {
                this.safeToRemove();
              }),
              i.setOptions({
                ...i.options,
                layoutDependency: this.props.layoutDependency,
                onExitComplete: () => this.safeToRemove(),
              })),
              (pb.hasEverUpdated = !0));
          }
          getSnapshotBeforeUpdate(e) {
            let { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props,
              { projection: o } = n;
            return (
              o &&
                ((o.isPresent = i),
                e.layoutDependency !== t && o.setOptions({ ...o.options, layoutDependency: t }),
                (pk = !0),
                r || e.layoutDependency !== t || void 0 === t || e.isPresent !== i
                  ? o.willUpdate()
                  : this.safeToRemove(),
                e.isPresent === i ||
                  (i
                    ? o.promote()
                    : o.relegate() ||
                      cD.postRender(() => {
                        let e = o.getStack();
                        (e && e.members.length) || this.safeToRemove();
                      }))),
              null
            );
          }
          componentDidUpdate() {
            let { visualElement: e, layoutAnchor: t } = this.props,
              { projection: n } = e;
            n &&
              ((n.options.layoutAnchor = t),
              n.root.didUpdate(),
              di.postRender(() => {
                !n.currentAnimation && n.isLead() && this.safeToRemove();
              }));
          }
          componentWillUnmount() {
            let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props,
              { projection: r } = e;
            ((pk = !0),
              r &&
                (r.scheduleCheckAfterUnmount(),
                t && t.group && t.group.remove(r),
                n && n.deregister && n.deregister(r)));
          }
          safeToRemove() {
            let { safeToRemove: e } = this.props;
            e && e();
          }
          render() {
            return null;
          }
        }
        function pE(e) {
          let [t, n] = ul(),
            r = (0, m.useContext)(l9);
          return (0, p.jsx)(pS, {
            ...e,
            layoutGroup: r,
            switchLayoutGroup: (0, m.useContext)(pw),
            isPresent: t,
            safeToRemove: n,
          });
        }
        let pC = [
            "borderTopLeftRadius",
            "borderTopRightRadius",
            "borderBottomLeftRadius",
            "borderBottomRightRadius",
          ],
          pT = pC.length,
          pA = (e) => ("string" == typeof e ? parseFloat(e) : e),
          pP = (e) => "number" == typeof e || uj.test(e);
        function pD(e, t) {
          return void 0 !== e[t] ? e[t] : e.borderRadius;
        }
        let pj = pR(0, 0.5, ft),
          pM = pR(0.5, 0.95, cE);
        function pR(e, t, n) {
          return (r) => (r < e ? 0 : r > t ? 1 : n(fa(e, t, r)));
        }
        function pN(e, t) {
          ((e.min = t.min), (e.max = t.max));
        }
        function pL(e, t) {
          (pN(e.x, t.x), pN(e.y, t.y));
        }
        function pI(e, t) {
          ((e.translate = t.translate),
            (e.scale = t.scale),
            (e.originPoint = t.originPoint),
            (e.origin = t.origin));
        }
        function pO(e, t, n, r, i) {
          return (
            (e -= t), (e = r + (1 / n) * (e - r)), void 0 !== i && (e = r + (1 / i) * (e - r)), e
          );
        }
        function pF(e, t, [n, r, i], o, a) {
          !(function (e, t = 0, n = 1, r = 0.5, i, o = e, a = e) {
            if (
              (uD.test(t) && ((t = parseFloat(t)), (t = dW(a.min, a.max, t / 100) - a.min)),
              "number" != typeof t)
            )
              return;
            let s = dW(o.min, o.max, r);
            (e === o && (s -= t), (e.min = pO(e.min, t, n, s, i)), (e.max = pO(e.max, t, n, s, i)));
          })(e, t[n], t[r], t[i], t.scale, o, a);
        }
        let pV = ["x", "scaleX", "originX"],
          pq = ["y", "scaleY", "originY"];
        function pB(e, t, n, r) {
          (pF(e.x, t, pV, n ? n.x : void 0, r ? r.x : void 0),
            pF(e.y, t, pq, n ? n.y : void 0, r ? r.y : void 0));
        }
        function p_(e) {
          return 0 === e.translate && 1 === e.scale;
        }
        function pz(e) {
          return p_(e.x) && p_(e.y);
        }
        function pU(e, t) {
          return e.min === t.min && e.max === t.max;
        }
        function pH(e, t) {
          return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
        }
        function pW(e, t) {
          return pH(e.x, t.x) && pH(e.y, t.y);
        }
        function p$(e) {
          return f_(e.x) / f_(e.y);
        }
        function pZ(e, t) {
          return (
            e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
          );
        }
        class pY {
          constructor() {
            this.members = [];
          }
          add(e) {
            cZ(this.members, e);
            for (let t = this.members.length - 1; t >= 0; t--) {
              let n = this.members[t];
              if (n === e || n === this.lead || n === this.prevLead) continue;
              let r = n.instance;
              (r && !1 !== r.isConnected) || n.snapshot || (cY(this.members, n), n.unmount());
            }
            e.scheduleRender();
          }
          remove(e) {
            if (
              (cY(this.members, e),
              e === this.prevLead && (this.prevLead = void 0),
              e === this.lead)
            ) {
              let e = this.members[this.members.length - 1];
              e && this.promote(e);
            }
          }
          relegate(e) {
            for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
              let e = this.members[t];
              if (!1 !== e.isPresent && e.instance?.isConnected !== !1)
                return (this.promote(e), !0);
            }
            return !1;
          }
          promote(e, t) {
            let n = this.lead;
            if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
              (n.updateSnapshot(), e.scheduleRender());
              let { layoutDependency: r } = n.options,
                { layoutDependency: i } = e.options;
              ((void 0 === r || r !== i) &&
                ((e.resumeFrom = n),
                t && (n.preserveOpacity = !0),
                n.snapshot &&
                  ((e.snapshot = n.snapshot),
                  (e.snapshot.latestValues = n.animationValues || n.latestValues)),
                e.root?.isUpdating && (e.isLayoutDirty = !0)),
                !1 === e.options.crossfade && n.hide());
            }
          }
          exitAnimationComplete() {
            this.members.forEach((e) => {
              (e.options.onExitComplete?.(), e.resumingFrom?.options.onExitComplete?.());
            });
          }
          scheduleRender() {
            this.members.forEach((e) => e.instance && e.scheduleRender(!1));
          }
          removeLeadSnapshot() {
            this.lead?.snapshot && (this.lead.snapshot = void 0);
          }
        }
        let pK = (e, t) => e.depth - t.depth;
        class pG {
          constructor() {
            ((this.children = []), (this.isDirty = !1));
          }
          add(e) {
            (cZ(this.children, e), (this.isDirty = !0));
          }
          remove(e) {
            (cY(this.children, e), (this.isDirty = !0));
          }
          forEach(e) {
            (this.isDirty && this.children.sort(pK), (this.isDirty = !1), this.children.forEach(e));
          }
        }
        let pX = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
          pJ = ["", "X", "Y", "Z"],
          pQ = 0;
        function p0(e, t, n, r) {
          let { latestValues: i } = t;
          i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
        }
        function p1({
          attachResizeListener: e,
          defaultParent: t,
          measureScroll: n,
          checkIsScrollRoot: r,
          resetTransform: i,
        }) {
          return class {
            constructor(e = {}, n = t?.()) {
              ((this.id = pQ++),
                (this.animationId = 0),
                (this.animationCommitId = 0),
                (this.children = new Set()),
                (this.options = {}),
                (this.isTreeAnimating = !1),
                (this.isAnimationBlocked = !1),
                (this.isLayoutDirty = !1),
                (this.isProjectionDirty = !1),
                (this.isSharedProjectionDirty = !1),
                (this.isTransformDirty = !1),
                (this.updateManuallyBlocked = !1),
                (this.updateBlockedByResize = !1),
                (this.isUpdating = !1),
                (this.isSVG = !1),
                (this.needsReset = !1),
                (this.shouldResetTransform = !1),
                (this.hasCheckedOptimisedAppear = !1),
                (this.treeScale = { x: 1, y: 1 }),
                (this.eventHandlers = new Map()),
                (this.hasTreeAnimated = !1),
                (this.layoutVersion = 0),
                (this.updateScheduled = !1),
                (this.scheduleUpdate = () => this.update()),
                (this.projectionUpdateScheduled = !1),
                (this.checkUpdateFailed = () => {
                  this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
                }),
                (this.updateProjection = () => {
                  ((this.projectionUpdateScheduled = !1),
                    cA.value &&
                      (pX.nodes = pX.calculatedTargetDeltas = pX.calculatedProjections = 0),
                    this.nodes.forEach(p4),
                    this.nodes.forEach(mr),
                    this.nodes.forEach(mi),
                    this.nodes.forEach(p3),
                    cA.addProjectionMetrics && cA.addProjectionMetrics(pX));
                }),
                (this.resolvedRelativeTargetAt = 0),
                (this.linkedParentVersion = 0),
                (this.hasProjected = !1),
                (this.isVisible = !0),
                (this.animationProgress = 0),
                (this.sharedNodes = new Map()),
                (this.latestValues = e),
                (this.root = n ? n.root || n : this),
                (this.path = n ? [...n.path, n] : []),
                (this.parent = n),
                (this.depth = n ? n.depth + 1 : 0));
              for (let e = 0; e < this.path.length; e++) this.path[e].shouldResetTransform = !0;
              this.root === this && (this.nodes = new pG());
            }
            addEventListener(e, t) {
              return (
                this.eventHandlers.has(e) || this.eventHandlers.set(e, new cK()),
                this.eventHandlers.get(e).add(t)
              );
            }
            notifyListeners(e, ...t) {
              let n = this.eventHandlers.get(e);
              n && n.notify(...t);
            }
            hasListeners(e) {
              return this.eventHandlers.has(e);
            }
            mount(t) {
              if (this.instance) return;
              ((this.isSVG = fG(t) && !(fG(t) && "svg" === t.tagName)), (this.instance = t));
              let { layoutId: n, layout: r, visualElement: i } = this.options;
              if (
                (i && !i.current && i.mount(t),
                this.root.nodes.add(this),
                this.parent && this.parent.children.add(this),
                this.root.hasTreeAnimated && (r || n) && (this.isLayoutDirty = !0),
                e)
              ) {
                let n;
                let r = 0,
                  i = () => (this.root.updateBlockedByResize = !1);
                (cD.read(() => {
                  r = window.innerWidth;
                }),
                  e(t, () => {
                    let e = window.innerWidth;
                    e !== r &&
                      ((r = e),
                      (this.root.updateBlockedByResize = !0),
                      n && n(),
                      (n = (function (e, t) {
                        let n = dl.now(),
                          r = ({ timestamp: t }) => {
                            let i = t - n;
                            i >= 250 && (cj(r), e(i - 250));
                          };
                        return (cD.setup(r, !0), () => cj(r));
                      })(i, 250)),
                      pb.hasAnimatedSinceResize &&
                        ((pb.hasAnimatedSinceResize = !1), this.nodes.forEach(mn)));
                  }));
              }
              (n && this.root.registerSharedNode(n, this),
                !1 !== this.options.animate &&
                  i &&
                  (n || r) &&
                  this.addEventListener(
                    "didUpdate",
                    ({ delta: e, hasLayoutChanged: t, hasRelativeLayoutChanged: n, layout: r }) => {
                      if (this.isTreeAnimationBlocked()) {
                        ((this.target = void 0), (this.relativeTarget = void 0));
                        return;
                      }
                      let o = this.options.transition || i.getDefaultTransition() || mc,
                        { onLayoutAnimationStart: a, onLayoutAnimationComplete: s } = i.getProps(),
                        l = !this.targetLayout || !pW(this.targetLayout, r),
                        u = !t && n;
                      if (
                        this.options.layoutRoot ||
                        this.resumeFrom ||
                        u ||
                        (t && (l || !this.currentAnimation))
                      ) {
                        this.resumeFrom &&
                          ((this.resumingFrom = this.resumeFrom),
                          (this.resumingFrom.resumingFrom = void 0));
                        let t = { ...hk(o, "layout"), onPlay: a, onComplete: s };
                        ((i.shouldReduceMotion || this.options.layoutRoot) &&
                          ((t.delay = 0), (t.type = !1)),
                          this.startAnimation(t),
                          this.setAnimationOrigin(e, u));
                      } else
                        (t || mn(this),
                          this.isLead() &&
                            this.options.onExitComplete &&
                            this.options.onExitComplete());
                      this.targetLayout = r;
                    },
                  ));
            }
            unmount() {
              (this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this));
              let e = this.getStack();
              (e && e.remove(this),
                this.parent && this.parent.children.delete(this),
                (this.instance = void 0),
                this.eventHandlers.clear(),
                cj(this.updateProjection));
            }
            blockUpdate() {
              this.updateManuallyBlocked = !0;
            }
            unblockUpdate() {
              this.updateManuallyBlocked = !1;
            }
            isUpdateBlocked() {
              return this.updateManuallyBlocked || this.updateBlockedByResize;
            }
            isTreeAnimationBlocked() {
              return (
                this.isAnimationBlocked ||
                (this.parent && this.parent.isTreeAnimationBlocked()) ||
                !1
              );
            }
            startUpdate() {
              !this.isUpdateBlocked() &&
                ((this.isUpdating = !0), this.nodes && this.nodes.forEach(mo), this.animationId++);
            }
            getTransformTemplate() {
              let { visualElement: e } = this.options;
              return e && e.getProps().transformTemplate;
            }
            willUpdate(e = !0) {
              if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
                this.options.onExitComplete && this.options.onExitComplete();
                return;
              }
              if (
                (window.MotionCancelOptimisedAnimation &&
                  !this.hasCheckedOptimisedAppear &&
                  (function e(t) {
                    if (((t.hasCheckedOptimisedAppear = !0), t.root === t)) return;
                    let { visualElement: n } = t.options;
                    if (!n) return;
                    let r = n.props[hC];
                    if (window.MotionHasOptimisedAnimation(r, "transform")) {
                      let { layout: e, layoutId: n } = t.options;
                      window.MotionCancelOptimisedAnimation(r, "transform", cD, !(e || n));
                    }
                    let { parent: i } = t;
                    i && !i.hasCheckedOptimisedAppear && e(i);
                  })(this),
                this.root.isUpdating || this.root.startUpdate(),
                this.isLayoutDirty)
              )
                return;
              this.isLayoutDirty = !0;
              for (let e = 0; e < this.path.length; e++) {
                let t = this.path[e];
                ((t.shouldResetTransform = !0),
                  ("string" == typeof t.latestValues.x || "string" == typeof t.latestValues.y) &&
                    (t.isLayoutDirty = !0),
                  t.updateScroll("snapshot"),
                  t.options.layoutRoot && t.willUpdate(!1));
              }
              let { layoutId: t, layout: n } = this.options;
              if (void 0 === t && !n) return;
              let r = this.getTransformTemplate();
              ((this.prevTransformTemplateValue = r ? r(this.latestValues, "") : void 0),
                this.updateSnapshot(),
                e && this.notifyListeners("willUpdate"));
            }
            update() {
              if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
                let e = this.updateBlockedByResize;
                (this.unblockUpdate(),
                  (this.updateBlockedByResize = !1),
                  this.clearAllSnapshots(),
                  e && this.nodes.forEach(p7),
                  this.nodes.forEach(p6));
                return;
              }
              if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(p8);
                return;
              }
              ((this.animationCommitId = this.animationId),
                this.isUpdating
                  ? ((this.isUpdating = !1),
                    this.nodes.forEach(me),
                    this.nodes.forEach(mt),
                    this.nodes.forEach(p2),
                    this.nodes.forEach(p5))
                  : this.nodes.forEach(p8),
                this.clearAllSnapshots());
              let e = dl.now();
              ((cM.delta = up(0, 1e3 / 60, e - cM.timestamp)),
                (cM.timestamp = e),
                (cM.isProcessing = !0),
                cR.update.process(cM),
                cR.preRender.process(cM),
                cR.render.process(cM),
                (cM.isProcessing = !1));
            }
            didUpdate() {
              this.updateScheduled || ((this.updateScheduled = !0), di.read(this.scheduleUpdate));
            }
            clearAllSnapshots() {
              (this.nodes.forEach(p9), this.sharedNodes.forEach(ma));
            }
            scheduleUpdateProjection() {
              this.projectionUpdateScheduled ||
                ((this.projectionUpdateScheduled = !0),
                cD.preRender(this.updateProjection, !1, !0));
            }
            scheduleCheckAfterUnmount() {
              cD.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
              });
            }
            updateSnapshot() {
              this.snapshot ||
                !this.instance ||
                ((this.snapshot = this.measure()),
                !this.snapshot ||
                  f_(this.snapshot.measuredBox.x) ||
                  f_(this.snapshot.measuredBox.y) ||
                  (this.snapshot = void 0));
            }
            updateLayout() {
              if (
                !this.instance ||
                (this.updateScroll(),
                !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)
              )
                return;
              if (this.resumeFrom && !this.resumeFrom.instance)
                for (let e = 0; e < this.path.length; e++) this.path[e].updateScroll();
              let e = this.layout;
              ((this.layout = this.measure(!1)),
                this.layoutVersion++,
                this.layoutCorrected || (this.layoutCorrected = u5()),
                (this.isLayoutDirty = !1),
                (this.projectionDelta = void 0),
                this.notifyListeners("measure", this.layout.layoutBox));
              let { visualElement: t } = this.options;
              t && t.notify("LayoutMeasure", this.layout.layoutBox, e ? e.layoutBox : void 0);
            }
            updateScroll(e = "measure") {
              let t = !!(this.options.layoutScroll && this.instance);
              if (
                (this.scroll &&
                  this.scroll.animationId === this.root.animationId &&
                  this.scroll.phase === e &&
                  (t = !1),
                t && this.instance)
              ) {
                let t = r(this.instance);
                this.scroll = {
                  animationId: this.root.animationId,
                  phase: e,
                  isRoot: t,
                  offset: n(this.instance),
                  wasRoot: this.scroll ? this.scroll.isRoot : t,
                };
              }
            }
            resetTransform() {
              if (!i) return;
              let e =
                  this.isLayoutDirty ||
                  this.shouldResetTransform ||
                  this.options.alwaysMeasureLayout,
                t = this.projectionDelta && !pz(this.projectionDelta),
                n = this.getTransformTemplate(),
                r = n ? n(this.latestValues, "") : void 0,
                o = r !== this.prevTransformTemplateValue;
              e &&
                this.instance &&
                (t || d0(this.latestValues) || o) &&
                (i(this.instance, r), (this.shouldResetTransform = !1), this.scheduleRender());
            }
            measure(e = !0) {
              var t;
              let n = this.measurePageBox(),
                r = this.removeElementScroll(n);
              return (
                e && (r = this.removeTransform(r)),
                mf((t = r).x),
                mf(t.y),
                {
                  animationId: this.root.animationId,
                  measuredBox: n,
                  layoutBox: r,
                  latestValues: {},
                  source: this.id,
                }
              );
            }
            measurePageBox() {
              let { visualElement: e } = this.options;
              if (!e) return u5();
              let t = e.measureViewportBox();
              if (!(this.scroll?.wasRoot || this.path.some(mm))) {
                let { scroll: e } = this.root;
                e && (d3(t.x, e.offset.x), d3(t.y, e.offset.y));
              }
              return t;
            }
            removeElementScroll(e) {
              let t = u5();
              if ((pL(t, e), this.scroll?.wasRoot)) return t;
              for (let n = 0; n < this.path.length; n++) {
                let r = this.path[n],
                  { scroll: i, options: o } = r;
                r !== this.root &&
                  i &&
                  o.layoutScroll &&
                  (i.wasRoot && pL(t, e), d3(t.x, i.offset.x), d3(t.y, i.offset.y));
              }
              return t;
            }
            applyTransform(e, t = !1, n) {
              let r = n || u5();
              pL(r, e);
              for (let e = 0; e < this.path.length; e++) {
                let n = this.path[e];
                (!t &&
                  n.options.layoutScroll &&
                  n.scroll &&
                  n !== n.root &&
                  (d3(r.x, -n.scroll.offset.x), d3(r.y, -n.scroll.offset.y)),
                  d0(n.latestValues) && d7(r, n.latestValues, n.layout?.layoutBox));
              }
              return (d0(this.latestValues) && d7(r, this.latestValues, this.layout?.layoutBox), r);
            }
            removeTransform(e) {
              let t = u5();
              pL(t, e);
              for (let e = 0; e < this.path.length; e++) {
                let n;
                let r = this.path[e];
                d0(r.latestValues) &&
                  (r.instance &&
                    (dQ(r.latestValues) && r.updateSnapshot(), pL((n = u5()), r.measurePageBox())),
                  pB(t, r.latestValues, r.snapshot?.layoutBox, n));
              }
              return (d0(this.latestValues) && pB(t, this.latestValues), t);
            }
            setTargetDelta(e) {
              ((this.targetDelta = e),
                this.root.scheduleUpdateProjection(),
                (this.isProjectionDirty = !0));
            }
            setOptions(e) {
              this.options = {
                ...this.options,
                ...e,
                crossfade: void 0 === e.crossfade || e.crossfade,
              };
            }
            clearMeasurements() {
              ((this.scroll = void 0),
                (this.layout = void 0),
                (this.snapshot = void 0),
                (this.prevTransformTemplateValue = void 0),
                (this.targetDelta = void 0),
                (this.target = void 0),
                (this.isLayoutDirty = !1));
            }
            forceRelativeParentToResolveTarget() {
              this.relativeParent &&
                this.relativeParent.resolvedRelativeTargetAt !== cM.timestamp &&
                this.relativeParent.resolveTargetDelta(!0);
            }
            resolveTargetDelta(e = !1) {
              let t = this.getLead();
              (this.isProjectionDirty || (this.isProjectionDirty = t.isProjectionDirty),
                this.isTransformDirty || (this.isTransformDirty = t.isTransformDirty),
                this.isSharedProjectionDirty ||
                  (this.isSharedProjectionDirty = t.isSharedProjectionDirty));
              let n = !!this.resumingFrom || this !== t;
              if (
                !(
                  e ||
                  (n && this.isSharedProjectionDirty) ||
                  this.isProjectionDirty ||
                  this.parent?.isProjectionDirty ||
                  this.attemptToResolveRelativeTarget ||
                  this.root.updateBlockedByResize
                )
              )
                return;
              let { layout: r, layoutId: i } = this.options;
              if (!this.layout || !(r || i)) return;
              this.resolvedRelativeTargetAt = cM.timestamp;
              let o = this.getClosestProjectingParent();
              if (
                (o &&
                  this.linkedParentVersion !== o.layoutVersion &&
                  !o.options.layoutRoot &&
                  this.removeRelativeTarget(),
                this.targetDelta ||
                  this.relativeTarget ||
                  (!1 !== this.options.layoutAnchor && o && o.layout
                    ? this.createRelativeTarget(o, this.layout.layoutBox, o.layout.layoutBox)
                    : this.removeRelativeTarget()),
                this.relativeTarget || this.targetDelta)
              ) {
                if (
                  (this.target || ((this.target = u5()), (this.targetWithTransforms = u5())),
                  this.relativeTarget &&
                    this.relativeTargetOrigin &&
                    this.relativeParent &&
                    this.relativeParent.target)
                ) {
                  var a, s, l, u;
                  (this.forceRelativeParentToResolveTarget(),
                    (a = this.target),
                    (s = this.relativeTarget),
                    (l = this.relativeParent.target),
                    (u = this.options.layoutAnchor || void 0),
                    fH(a.x, s.x, l.x, u?.x),
                    fH(a.y, s.y, l.y, u?.y));
                } else
                  this.targetDelta
                    ? (this.resumingFrom
                        ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                        : pL(this.target, this.layout.layoutBox),
                      d4(this.target, this.targetDelta))
                    : pL(this.target, this.layout.layoutBox);
                (this.attemptToResolveRelativeTarget &&
                  ((this.attemptToResolveRelativeTarget = !1),
                  !1 !== this.options.layoutAnchor &&
                  o &&
                  !!o.resumingFrom == !!this.resumingFrom &&
                  !o.options.layoutScroll &&
                  o.target &&
                  1 !== this.animationProgress
                    ? this.createRelativeTarget(o, this.target, o.target)
                    : (this.relativeParent = this.relativeTarget = void 0)),
                  cA.value && pX.calculatedTargetDeltas++);
              }
            }
            getClosestProjectingParent() {
              return !this.parent || dQ(this.parent.latestValues) || d1(this.parent.latestValues)
                ? void 0
                : this.parent.isProjecting()
                  ? this.parent
                  : this.parent.getClosestProjectingParent();
            }
            isProjecting() {
              return !!(
                (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
                this.layout
              );
            }
            createRelativeTarget(e, t, n) {
              ((this.relativeParent = e),
                (this.linkedParentVersion = e.layoutVersion),
                this.forceRelativeParentToResolveTarget(),
                (this.relativeTarget = u5()),
                (this.relativeTargetOrigin = u5()),
                f$(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0),
                pL(this.relativeTarget, this.relativeTargetOrigin));
            }
            removeRelativeTarget() {
              this.relativeParent = this.relativeTarget = void 0;
            }
            calcProjection() {
              let e = this.getLead(),
                t = !!this.resumingFrom || this !== e,
                n = !0;
              if (
                ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (n = !1),
                t && (this.isSharedProjectionDirty || this.isTransformDirty) && (n = !1),
                this.resolvedRelativeTargetAt === cM.timestamp && (n = !1),
                n)
              )
                return;
              let { layout: r, layoutId: i } = this.options;
              if (
                ((this.isTreeAnimating = !!(
                  (this.parent && this.parent.isTreeAnimating) ||
                  this.currentAnimation ||
                  this.pendingAnimation
                )),
                this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
                !this.layout || !(r || i))
              )
                return;
              pL(this.layoutCorrected, this.layout.layoutBox);
              let o = this.treeScale.x,
                a = this.treeScale.y;
              ((function (e, t, n, r = !1) {
                let i, o;
                let a = n.length;
                if (a) {
                  t.x = t.y = 1;
                  for (let s = 0; s < a; s++) {
                    o = (i = n[s]).projectionDelta;
                    let { visualElement: a } = i.options;
                    (!a || !a.props.style || "contents" !== a.props.style.display) &&
                      (r &&
                        i.options.layoutScroll &&
                        i.scroll &&
                        i !== i.root &&
                        (d3(e.x, -i.scroll.offset.x), d3(e.y, -i.scroll.offset.y)),
                      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), d4(e, o)),
                      r && d0(i.latestValues) && d7(e, i.latestValues, i.layout?.layoutBox));
                  }
                  (t.x < 1.0000000000001 && t.x > 0.999999999999 && (t.x = 1),
                    t.y < 1.0000000000001 && t.y > 0.999999999999 && (t.y = 1));
                }
              })(this.layoutCorrected, this.treeScale, this.path, t),
                e.layout &&
                  !e.target &&
                  (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
                  ((e.target = e.layout.layoutBox), (e.targetWithTransforms = u5())));
              let { target: s } = e;
              if (!s) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return;
              }
              (this.projectionDelta && this.prevProjectionDelta
                ? (pI(this.prevProjectionDelta.x, this.projectionDelta.x),
                  pI(this.prevProjectionDelta.y, this.projectionDelta.y))
                : this.createProjectionDeltas(),
                fU(this.projectionDelta, this.layoutCorrected, s, this.latestValues),
                (this.treeScale.x === o &&
                  this.treeScale.y === a &&
                  pZ(this.projectionDelta.x, this.prevProjectionDelta.x) &&
                  pZ(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
                  ((this.hasProjected = !0),
                  this.scheduleRender(),
                  this.notifyListeners("projectionUpdate", s)),
                cA.value && pX.calculatedProjections++);
            }
            hide() {
              this.isVisible = !1;
            }
            show() {
              this.isVisible = !0;
            }
            scheduleRender(e = !0) {
              if ((this.options.visualElement?.scheduleRender(), e)) {
                let e = this.getStack();
                e && e.scheduleRender();
              }
              this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
            }
            createProjectionDeltas() {
              ((this.prevProjectionDelta = u1()),
                (this.projectionDelta = u1()),
                (this.projectionDeltaWithTransform = u1()));
            }
            setAnimationOrigin(e, t = !1) {
              let n;
              let r = this.snapshot,
                i = r ? r.latestValues : {},
                o = { ...this.latestValues },
                a = u1();
              ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
                (this.relativeTarget = this.relativeTargetOrigin = void 0),
                (this.attemptToResolveRelativeTarget = !t));
              let s = u5(),
                l = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
                u = this.getStack(),
                c = !u || u.members.length <= 1,
                d = !!(l && !c && !0 === this.options.crossfade && !this.path.some(mu));
              ((this.animationProgress = 0),
                (this.mixTargetDelta = (t) => {
                  let r = t / 1e3;
                  if (
                    (ms(a.x, e.x, r),
                    ms(a.y, e.y, r),
                    this.setTargetDelta(a),
                    this.relativeTarget &&
                      this.relativeTargetOrigin &&
                      this.layout &&
                      this.relativeParent &&
                      this.relativeParent.layout)
                  ) {
                    var u, h, f, p;
                    (f$(
                      s,
                      this.layout.layoutBox,
                      this.relativeParent.layout.layoutBox,
                      this.options.layoutAnchor || void 0,
                    ),
                      (f = this.relativeTarget),
                      (p = this.relativeTargetOrigin),
                      ml(f.x, p.x, s.x, r),
                      ml(f.y, p.y, s.y, r),
                      n &&
                        ((u = this.relativeTarget), (h = n), pU(u.x, h.x) && pU(u.y, h.y)) &&
                        (this.isProjectionDirty = !1),
                      n || (n = u5()),
                      pL(n, this.relativeTarget));
                  }
                  (l &&
                    ((this.animationValues = o),
                    (function (e, t, n, r, i, o) {
                      i
                        ? ((e.opacity = dW(0, n.opacity ?? 1, pj(r))),
                          (e.opacityExit = dW(t.opacity ?? 1, 0, pM(r))))
                        : o && (e.opacity = dW(t.opacity ?? 1, n.opacity ?? 1, r));
                      for (let i = 0; i < pT; i++) {
                        let o = pC[i],
                          a = pD(t, o),
                          s = pD(n, o);
                        (void 0 !== a || void 0 !== s) &&
                          (a || (a = 0),
                          s || (s = 0),
                          0 === a || 0 === s || pP(a) === pP(s)
                            ? ((e[o] = Math.max(dW(pA(a), pA(s), r), 0)),
                              (uD.test(s) || uD.test(a)) && (e[o] += "%"))
                            : (e[o] = s));
                      }
                      (t.rotate || n.rotate) && (e.rotate = dW(t.rotate || 0, n.rotate || 0, r));
                    })(o, i, this.latestValues, r, d, c)),
                    this.root.scheduleUpdateProjection(),
                    this.scheduleRender(),
                    (this.animationProgress = r));
                }),
                this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
            }
            startAnimation(e) {
              (this.notifyListeners("animationStart"),
                this.currentAnimation?.stop(),
                this.resumingFrom?.currentAnimation?.stop(),
                this.pendingAnimation &&
                  (cj(this.pendingAnimation), (this.pendingAnimation = void 0)),
                (this.pendingAnimation = cD.update(() => {
                  ((pb.hasAnimatedSinceResize = !0),
                    c3.layout++,
                    this.motionValue || (this.motionValue = dh(0)),
                    this.motionValue.jump(0, !1),
                    (this.currentAnimation = (function (e, t, n) {
                      let r = u4(e) ? e : dh(e);
                      return (r.start(fT("", r, t, n)), r.animation);
                    })(this.motionValue, [0, 1e3], {
                      ...e,
                      velocity: 0,
                      isSync: !0,
                      onUpdate: (t) => {
                        (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
                      },
                      onStop: () => {
                        c3.layout--;
                      },
                      onComplete: () => {
                        (c3.layout--, e.onComplete && e.onComplete(), this.completeAnimation());
                      },
                    })),
                    this.resumingFrom &&
                      (this.resumingFrom.currentAnimation = this.currentAnimation),
                    (this.pendingAnimation = void 0));
                })));
            }
            completeAnimation() {
              this.resumingFrom &&
                ((this.resumingFrom.currentAnimation = void 0),
                (this.resumingFrom.preserveOpacity = void 0));
              let e = this.getStack();
              (e && e.exitAnimationComplete(),
                (this.resumingFrom = this.currentAnimation = this.animationValues = void 0),
                this.notifyListeners("animationComplete"));
            }
            finishAnimation() {
              (this.currentAnimation &&
                (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()),
                this.completeAnimation());
            }
            applyTransformsToTarget() {
              let e = this.getLead(),
                { targetWithTransforms: t, target: n, layout: r, latestValues: i } = e;
              if (t && n && r) {
                if (
                  this !== e &&
                  this.layout &&
                  r &&
                  mp(this.options.animationType, this.layout.layoutBox, r.layoutBox)
                ) {
                  n = this.target || u5();
                  let t = f_(this.layout.layoutBox.x);
                  ((n.x.min = e.target.x.min), (n.x.max = n.x.min + t));
                  let r = f_(this.layout.layoutBox.y);
                  ((n.y.min = e.target.y.min), (n.y.max = n.y.min + r));
                }
                (pL(t, n),
                  d7(t, i),
                  fU(this.projectionDeltaWithTransform, this.layoutCorrected, t, i));
              }
            }
            registerSharedNode(e, t) {
              (this.sharedNodes.has(e) || this.sharedNodes.set(e, new pY()),
                this.sharedNodes.get(e).add(t));
              let n = t.options.initialPromotionConfig;
              t.promote({
                transition: n ? n.transition : void 0,
                preserveFollowOpacity:
                  n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : void 0,
              });
            }
            isLead() {
              let e = this.getStack();
              return !e || e.lead === this;
            }
            getLead() {
              let { layoutId: e } = this.options;
              return (e && this.getStack()?.lead) || this;
            }
            getPrevLead() {
              let { layoutId: e } = this.options;
              return e ? this.getStack()?.prevLead : void 0;
            }
            getStack() {
              let { layoutId: e } = this.options;
              if (e) return this.root.sharedNodes.get(e);
            }
            promote({ needsReset: e, transition: t, preserveFollowOpacity: n } = {}) {
              let r = this.getStack();
              (r && r.promote(this, n),
                e && ((this.projectionDelta = void 0), (this.needsReset = !0)),
                t && this.setOptions({ transition: t }));
            }
            relegate() {
              let e = this.getStack();
              return !!e && e.relegate(this);
            }
            resetSkewAndRotation() {
              let { visualElement: e } = this.options;
              if (!e) return;
              let t = !1,
                { latestValues: n } = e;
              if (
                ((n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) &&
                  (t = !0),
                !t)
              )
                return;
              let r = {};
              n.z && p0("z", e, r, this.animationValues);
              for (let t = 0; t < pJ.length; t++)
                (p0(`rotate${pJ[t]}`, e, r, this.animationValues),
                  p0(`skew${pJ[t]}`, e, r, this.animationValues));
              for (let t in (e.render(), r))
                (e.setStaticValue(t, r[t]),
                  this.animationValues && (this.animationValues[t] = r[t]));
              e.scheduleRender();
            }
            applyProjectionStyles(e, t) {
              if (!this.instance || this.isSVG) return;
              if (!this.isVisible) {
                e.visibility = "hidden";
                return;
              }
              let n = this.getTransformTemplate();
              if (this.needsReset) {
                ((this.needsReset = !1),
                  (e.visibility = ""),
                  (e.opacity = ""),
                  (e.pointerEvents = hd(t?.pointerEvents) || ""),
                  (e.transform = n ? n(this.latestValues, "") : "none"));
                return;
              }
              let r = this.getLead();
              if (!this.projectionDelta || !this.layout || !r.target) {
                (this.options.layoutId &&
                  ((e.opacity =
                    void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1),
                  (e.pointerEvents = hd(t?.pointerEvents) || "")),
                  this.hasProjected &&
                    !d0(this.latestValues) &&
                    ((e.transform = n ? n({}, "") : "none"), (this.hasProjected = !1)));
                return;
              }
              e.visibility = "";
              let i = r.animationValues || r.latestValues;
              this.applyTransformsToTarget();
              let o = (function (e, t, n) {
                let r = "",
                  i = e.x.translate / t.x,
                  o = e.y.translate / t.y,
                  a = n?.z || 0;
                if (
                  ((i || o || a) && (r = `translate3d(${i}px, ${o}px, ${a}px) `),
                  (1 !== t.x || 1 !== t.y) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
                  n)
                ) {
                  let {
                    transformPerspective: e,
                    rotate: t,
                    rotateX: i,
                    rotateY: o,
                    skewX: a,
                    skewY: s,
                  } = n;
                  (e && (r = `perspective(${e}px) ${r}`),
                    t && (r += `rotate(${t}deg) `),
                    i && (r += `rotateX(${i}deg) `),
                    o && (r += `rotateY(${o}deg) `),
                    a && (r += `skewX(${a}deg) `),
                    s && (r += `skewY(${s}deg) `));
                }
                let s = e.x.scale * t.x,
                  l = e.y.scale * t.y;
                return ((1 !== s || 1 !== l) && (r += `scale(${s}, ${l})`), r || "none");
              })(this.projectionDeltaWithTransform, this.treeScale, i);
              (n && (o = n(i, o)), (e.transform = o));
              let { x: a, y: s } = this.projectionDelta;
              for (let t in ((e.transformOrigin = `${100 * a.origin}% ${100 * s.origin}% 0`),
              r.animationValues
                ? (e.opacity =
                    r === this
                      ? (i.opacity ?? this.latestValues.opacity ?? 1)
                      : this.preserveOpacity
                        ? this.latestValues.opacity
                        : i.opacityExit)
                : (e.opacity =
                    r === this
                      ? void 0 !== i.opacity
                        ? i.opacity
                        : ""
                      : void 0 !== i.opacityExit
                        ? i.opacityExit
                        : 0),
              d$)) {
                if (void 0 === i[t]) continue;
                let { correct: n, applyTo: a, isCSSVariable: s } = d$[t],
                  l = "none" === o ? i[t] : n(i[t], r);
                if (a) {
                  let t = a.length;
                  for (let n = 0; n < t; n++) e[a[n]] = l;
                } else s ? (this.options.visualElement.renderState.vars[t] = l) : (e[t] = l);
              }
              this.options.layoutId &&
                (e.pointerEvents = r === this ? hd(t?.pointerEvents) || "" : "none");
            }
            clearSnapshot() {
              this.resumeFrom = this.snapshot = void 0;
            }
            resetTree() {
              (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
                this.root.nodes.forEach(p6),
                this.root.sharedNodes.clear());
            }
          };
        }
        function p2(e) {
          e.updateLayout();
        }
        function p5(e) {
          let t = e.resumeFrom?.snapshot || e.snapshot;
          if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
            let { layoutBox: n, measuredBox: r } = e.layout,
              { animationType: i } = e.options,
              o = t.source !== e.layout.source;
            if ("size" === i)
              fB((e) => {
                let r = o ? t.measuredBox[e] : t.layoutBox[e],
                  i = f_(r);
                ((r.min = n[e].min), (r.max = r.min + i));
              });
            else if ("x" === i || "y" === i) {
              let e = "x" === i ? "y" : "x";
              pN(o ? t.measuredBox[e] : t.layoutBox[e], n[e]);
            } else
              mp(i, t.layoutBox, n) &&
                fB((r) => {
                  let i = o ? t.measuredBox[r] : t.layoutBox[r],
                    a = f_(n[r]);
                  ((i.max = i.min + a),
                    e.relativeTarget &&
                      !e.currentAnimation &&
                      ((e.isProjectionDirty = !0),
                      (e.relativeTarget[r].max = e.relativeTarget[r].min + a)));
                });
            let a = u1();
            fU(a, n, t.layoutBox);
            let s = u1();
            o ? fU(s, e.applyTransform(r, !0), t.measuredBox) : fU(s, n, t.layoutBox);
            let l = !pz(a),
              u = !1;
            if (!e.resumeFrom) {
              let r = e.getClosestProjectingParent();
              if (r && !r.resumeFrom) {
                let { snapshot: i, layout: o } = r;
                if (i && o) {
                  let a = e.options.layoutAnchor || void 0,
                    s = u5();
                  f$(s, t.layoutBox, i.layoutBox, a);
                  let l = u5();
                  (f$(l, n, o.layoutBox, a),
                    pW(s, l) || (u = !0),
                    r.options.layoutRoot &&
                      ((e.relativeTarget = l),
                      (e.relativeTargetOrigin = s),
                      (e.relativeParent = r)));
                }
              }
            }
            e.notifyListeners("didUpdate", {
              layout: n,
              snapshot: t,
              delta: s,
              layoutDelta: a,
              hasLayoutChanged: l,
              hasRelativeLayoutChanged: u,
            });
          } else if (e.isLead()) {
            let { onExitComplete: t } = e.options;
            t && t();
          }
          e.options.transition = void 0;
        }
        function p4(e) {
          (cA.value && pX.nodes++,
            e.parent &&
              (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
              e.isSharedProjectionDirty ||
                (e.isSharedProjectionDirty = !!(
                  e.isProjectionDirty ||
                  e.parent.isProjectionDirty ||
                  e.parent.isSharedProjectionDirty
                )),
              e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty)));
        }
        function p3(e) {
          e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
        }
        function p9(e) {
          e.clearSnapshot();
        }
        function p6(e) {
          e.clearMeasurements();
        }
        function p7(e) {
          ((e.isLayoutDirty = !0), e.updateLayout());
        }
        function p8(e) {
          e.isLayoutDirty = !1;
        }
        function me(e) {
          e.isAnimationBlocked &&
            e.layout &&
            !e.isLayoutDirty &&
            ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
        }
        function mt(e) {
          let { visualElement: t } = e.options;
          (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
            e.resetTransform());
        }
        function mn(e) {
          (e.finishAnimation(),
            (e.targetDelta = e.relativeTarget = e.target = void 0),
            (e.isProjectionDirty = !0));
        }
        function mr(e) {
          e.resolveTargetDelta();
        }
        function mi(e) {
          e.calcProjection();
        }
        function mo(e) {
          e.resetSkewAndRotation();
        }
        function ma(e) {
          e.removeLeadSnapshot();
        }
        function ms(e, t, n) {
          ((e.translate = dW(t.translate, 0, n)),
            (e.scale = dW(t.scale, 1, n)),
            (e.origin = t.origin),
            (e.originPoint = t.originPoint));
        }
        function ml(e, t, n, r) {
          ((e.min = dW(t.min, n.min, r)), (e.max = dW(t.max, n.max, r)));
        }
        function mu(e) {
          return e.animationValues && void 0 !== e.animationValues.opacityExit;
        }
        let mc = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
          md = (e) =>
            "undefined" != typeof navigator &&
            navigator.userAgent &&
            navigator.userAgent.toLowerCase().includes(e),
          mh = md("applewebkit/") && !md("chrome/") ? Math.round : cE;
        function mf(e) {
          ((e.min = mh(e.min)), (e.max = mh(e.max)));
        }
        function mp(e, t, n) {
          return "position" === e || ("preserve-aspect" === e && !(0.2 >= Math.abs(p$(t) - p$(n))));
        }
        function mm(e) {
          return e !== e.root && e.scroll?.wasRoot;
        }
        let mg = p1({
            attachResizeListener: (e, t) => fK(e, "resize", t),
            measureScroll: () => ({
              x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
              y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
            }),
            checkIsScrollRoot: () => !0,
          }),
          my = { current: void 0 },
          mv = p1({
            measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
            defaultParent: () => {
              if (!my.current) {
                let e = new mg({});
                (e.mount(window), e.setOptions({ layoutScroll: !0 }), (my.current = e));
              }
              return my.current;
            },
            resetTransform: (e, t) => {
              e.style.transform = void 0 !== t ? t : "none";
            },
            checkIsScrollRoot: (e) => "fixed" === window.getComputedStyle(e).position,
          });
        function mx(e, t) {
          let n = fX(e),
            r = new AbortController();
          return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
        }
        function mb(e, t, n) {
          let { props: r } = e;
          e.animationState &&
            r.whileHover &&
            e.animationState.setActive("whileHover", "Start" === n);
          let i = r["onHover" + n];
          i && cD.postRender(() => i(t, f6(t)));
        }
        class mw extends hx {
          mount() {
            let { current: e } = this.node;
            e &&
              (this.unmount = (function (e, t, n = {}) {
                let [r, i, o] = mx(e, n);
                return (
                  r.forEach((e) => {
                    let n,
                      r = !1,
                      o = !1,
                      a = () => {
                        e.removeEventListener("pointerleave", u);
                      },
                      s = (e) => {
                        (n && (n(e), (n = void 0)), a());
                      },
                      l = (e) => {
                        ((r = !1),
                          window.removeEventListener("pointerup", l),
                          window.removeEventListener("pointercancel", l),
                          o && ((o = !1), s(e)));
                      },
                      u = (e) => {
                        if ("touch" !== e.pointerType) {
                          if (r) {
                            o = !0;
                            return;
                          }
                          s(e);
                        }
                      };
                    (e.addEventListener(
                      "pointerenter",
                      (r) => {
                        if ("touch" === r.pointerType || fq.x || fq.y) return;
                        o = !1;
                        let a = t(e, r);
                        "function" == typeof a &&
                          ((n = a), e.addEventListener("pointerleave", u, i));
                      },
                      i,
                    ),
                      e.addEventListener(
                        "pointerdown",
                        () => {
                          ((r = !0),
                            window.addEventListener("pointerup", l, i),
                            window.addEventListener("pointercancel", l, i));
                        },
                        i,
                      ));
                  }),
                  o
                );
              })(e, (e, t) => (mb(this.node, t, "Start"), (e) => mb(this.node, e, "End"))));
          }
          unmount() {}
        }
        class mk extends hx {
          constructor() {
            (super(...arguments), (this.isActive = !1));
          }
          onFocus() {
            let e = !1;
            try {
              e = this.node.current.matches(":focus-visible");
            } catch (t) {
              e = !0;
            }
            e &&
              this.node.animationState &&
              (this.node.animationState.setActive("whileFocus", !0), (this.isActive = !0));
          }
          onBlur() {
            this.isActive &&
              this.node.animationState &&
              (this.node.animationState.setActive("whileFocus", !1), (this.isActive = !1));
          }
          mount() {
            this.unmount = hA(
              fK(this.node.current, "focus", () => this.onFocus()),
              fK(this.node.current, "blur", () => this.onBlur()),
            );
          }
          unmount() {}
        }
        let mS = (e, t) => !!t && (e === t || mS(e, t.parentElement)),
          mE = new WeakSet();
        function mC(e) {
          return (t) => {
            "Enter" === t.key && e(t);
          };
        }
        function mT(e, t) {
          e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
        }
        let mA = (e, t) => {
          let n = e.currentTarget;
          if (!n) return;
          let r = mC(() => {
            if (mE.has(n)) return;
            mT(n, "down");
            let e = mC(() => {
              mT(n, "up");
            });
            (n.addEventListener("keyup", e, t),
              n.addEventListener("blur", () => mT(n, "cancel"), t));
          });
          (n.addEventListener("keydown", r, t),
            n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
        };
        function mP(e) {
          return f9(e) && !(fq.x || fq.y);
        }
        let mD = new WeakSet();
        function mj(e, t, n) {
          let { props: r } = e;
          if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
          e.animationState && r.whileTap && e.animationState.setActive("whileTap", "Start" === n);
          let i = r["onTap" + ("End" === n ? "" : n)];
          i && cD.postRender(() => i(t, f6(t)));
        }
        class mM extends hx {
          mount() {
            let { current: e } = this.node;
            if (!e) return;
            let { globalTapTarget: t, propagate: n } = this.node.props;
            this.unmount = (function (e, t, n = {}) {
              let [r, i, o] = mx(e, n),
                a = (e) => {
                  let r = e.currentTarget;
                  if (!mP(e) || mD.has(e)) return;
                  (mE.add(r), n.stopPropagation && mD.add(e));
                  let o = t(r, e),
                    a = (e, t) => {
                      (window.removeEventListener("pointerup", s),
                        window.removeEventListener("pointercancel", l),
                        mE.has(r) && mE.delete(r),
                        mP(e) && "function" == typeof o && o(e, { success: t }));
                    },
                    s = (e) => {
                      a(e, r === window || r === document || n.useGlobalTarget || mS(r, e.target));
                    },
                    l = (e) => {
                      a(e, !1);
                    };
                  (window.addEventListener("pointerup", s, i),
                    window.addEventListener("pointercancel", l, i));
                };
              return (
                r.forEach((e) => {
                  ((n.useGlobalTarget ? window : e).addEventListener("pointerdown", a, i),
                    ut(e) &&
                      (e.addEventListener("focus", (e) => mA(e, i)),
                      fZ.has(e.tagName) ||
                        !0 === e.isContentEditable ||
                        e.hasAttribute("tabindex") ||
                        (e.tabIndex = 0)));
                }),
                o
              );
            })(
              e,
              (e, t) => (
                mj(this.node, t, "Start"),
                (e, { success: t }) => mj(this.node, e, t ? "End" : "Cancel")
              ),
              { useGlobalTarget: t, stopPropagation: n?.tap === !1 },
            );
          }
          unmount() {}
        }
        let mR = new WeakMap(),
          mN = new WeakMap(),
          mL = (e) => {
            let t = mR.get(e.target);
            t && t(e);
          },
          mI = (e) => {
            e.forEach(mL);
          },
          mO = { some: 0, all: 1 };
        class mF extends hx {
          constructor() {
            (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
          }
          startObserver() {
            this.stopObserver?.();
            let { viewport: e = {} } = this.node.getProps(),
              { root: t, margin: n, amount: r = "some", once: i } = e,
              o = {
                root: t ? t.current : void 0,
                rootMargin: n,
                threshold: "number" == typeof r ? r : mO[r],
              };
            this.stopObserver = (function (e, t, n) {
              let r = (function ({ root: e, ...t }) {
                let n = e || document;
                mN.has(n) || mN.set(n, {});
                let r = mN.get(n),
                  i = JSON.stringify(t);
                return (r[i] || (r[i] = new IntersectionObserver(mI, { root: e, ...t })), r[i]);
              })(t);
              return (
                mR.set(e, n),
                r.observe(e),
                () => {
                  (mR.delete(e), r.unobserve(e));
                }
              );
            })(this.node.current, o, (e) => {
              let { isIntersecting: t } = e;
              if (this.isInView === t || ((this.isInView = t), i && !t && this.hasEnteredView))
                return;
              (t && (this.hasEnteredView = !0),
                this.node.animationState && this.node.animationState.setActive("whileInView", t));
              let { onViewportEnter: n, onViewportLeave: r } = this.node.getProps(),
                o = t ? n : r;
              o && o(e);
            });
          }
          mount() {
            this.startObserver();
          }
          update() {
            if ("undefined" == typeof IntersectionObserver) return;
            let { props: e, prevProps: t } = this.node;
            ["amount", "margin", "root"].some(
              (function ({ viewport: e = {} }, { viewport: t = {} } = {}) {
                return (n) => e[n] !== t[n];
              })(e, t),
            ) && this.startObserver();
          }
          unmount() {
            (this.stopObserver?.(), (this.hasEnteredView = !1), (this.isInView = !1));
          }
        }
        let mV = (function (e, t) {
            if ("undefined" == typeof Proxy) return hv;
            let n = new Map(),
              r = (n, r) => hv(n, r, e, t);
            return new Proxy((e, t) => r(e, t), {
              get: (i, o) =>
                "create" === o ? r : (n.has(o) || n.set(o, hv(o, void 0, e, t)), n.get(o)),
            });
          })(
            {
              animation: { Feature: fO },
              exit: { Feature: fV },
              inView: { Feature: mF },
              tap: { Feature: mM },
              focus: { Feature: mk },
              hover: { Feature: mw },
              pan: { Feature: px },
              drag: { Feature: py, ProjectionNode: mv, MeasureLayout: pE },
              layout: { ProjectionNode: mv, MeasureLayout: pE },
            },
            (e, t) =>
              (t.isSVG ?? hn(e)) ? new dG(t) : new he(t, { allowProjection: e !== m.Fragment }),
          ),
          mq = p.jsx("svg", {
            viewBox: "0 0 24 24",
            className: "w-4 h-4",
            fill: "currentColor",
            children: p.jsx("path", {
              d: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.8956zm16.0993 3.8558L12.6 8.3829l2.02-1.1638a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4066-.6567zm2.0107-3.0231l-.142-.0852-4.7783-2.7582a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.1408 1.6465 4.4708 4.4708 0 0 1 .5765 3.0137zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
            }),
          }),
          mB = (0, p.jsxs)("svg", {
            viewBox: "0 0 24 24",
            className: "w-4 h-4",
            children: [
              p.jsx("defs", {
                children: (0, p.jsxs)("linearGradient", {
                  id: "gemini-gradient",
                  x1: "0%",
                  y1: "100%",
                  x2: "68.73%",
                  y2: "30.395%",
                  children: [
                    p.jsx("stop", { offset: "0%", stopColor: "#1C7DFF" }),
                    p.jsx("stop", { offset: "52.021%", stopColor: "#1C69FF" }),
                    p.jsx("stop", { offset: "100%", stopColor: "#F0DCD6" }),
                  ],
                }),
              }),
              p.jsx("path", {
                d: "M12 24A14.304 14.304 0 000 12 14.304 14.304 0 0012 0a14.305 14.305 0 0012 12 14.305 14.305 0 00-12 12",
                fill: "url(#gemini-gradient)",
              }),
            ],
          }),
          m_ = p.jsx("svg", {
            viewBox: "0 0 24 24",
            className: "w-4 h-4",
            fill: "currentColor",
            children: p.jsx("path", {
              d: "M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z",
            }),
          }),
          mz = (0, p.jsxs)("svg", {
            viewBox: "0 0 24 24",
            className: "w-4 h-4",
            fill: "currentColor",
            children: [
              p.jsx("circle", {
                cx: "12",
                cy: "12",
                r: "10",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
              }),
              p.jsx("circle", { cx: "12", cy: "12", r: "4" }),
            ],
          }),
          mU = p.jsx("svg", {
            viewBox: "0 0 24 24",
            className: "w-4 h-4",
            fill: "currentColor",
            children: p.jsx("path", {
              d: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
              stroke: "currentColor",
              fill: "none",
              strokeWidth: "2",
            }),
          }),
          mH = (e) => {
            let t = e.toLowerCase();
            return t.includes("openai") || t.includes("gpt")
              ? mq
              : t.includes("gemini") || t.includes("google")
                ? mB
                : t.includes("claude") || t.includes("anthropic")
                  ? m_
                  : t.includes("ollama")
                    ? mz
                    : t.includes("groq")
                      ? mU
                      : p.jsx(io, { className: "w-4 h-4" });
          },
          mW = (e) => {
            switch (e?.toLowerCase()) {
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
          },
          m$ = function ({
            models: e,
            selectedModel: t,
            onModelChange: n,
            onSend: r,
            onStop: i,
            isStreaming: o = !1,
            disabled: a = !1,
            placeholder: s = "Ask LADA anything...",
            value: l,
            onValueChange: u,
          }) {
            let [c, d] = (0, m.useState)(""),
              [h, f] = (0, m.useState)(!1),
              { textareaRef: g, adjustHeight: y } = (function ({ minHeight: e, maxHeight: t }) {
                let n = (0, m.useRef)(null),
                  r = (0, m.useCallback)(
                    (r) => {
                      let i = n.current;
                      if (!i) return;
                      if (r) {
                        i.style.height = `${e}px`;
                        return;
                      }
                      i.style.height = `${e}px`;
                      let o = Math.max(e, Math.min(i.scrollHeight, t ?? Number.POSITIVE_INFINITY));
                      i.style.height = `${o}px`;
                    },
                    [e, t],
                  );
                return { textareaRef: n, adjustHeight: r };
              })({ minHeight: 56, maxHeight: 200 }),
              v = l ?? c,
              x = (0, m.useCallback)(
                (e) => {
                  (void 0 === l && d(e), u?.(e));
                },
                [l, u],
              ),
              b = e.find((e) => e.id === t) || { id: t, name: t, provider: "auto" },
              w = e.reduce((e, t) => {
                let n = t.provider || "Other";
                return (e[n] || (e[n] = []), e[n].push(t), e);
              }, {}),
              k = () => {
                !v.trim() || a || o || (r(v.trim()), x(""), y(!0));
              };
            return (0, p.jsxs)("div", {
              className: "w-full max-w-3xl mx-auto px-4",
              children: [
                p.jsx("div", {
                  className:
                    "bg-[var(--surface-2)]/80 backdrop-blur-xl rounded-2xl border border-[var(--border-color)] shadow-[0_14px_30px_rgba(0,0,0,.28)] overflow-hidden",
                  children: (0, p.jsxs)("div", {
                    className: "relative flex flex-col",
                    children: [
                      p.jsx("div", {
                        className: "overflow-y-auto",
                        style: { maxHeight: "200px" },
                        children: p.jsx(ih, {
                          value: v,
                          placeholder: s,
                          className: (0, ie.cn)(
                            "w-full rounded-2xl rounded-b-none px-4 py-4 bg-transparent border-none",
                            "text-[var(--text)] placeholder:text-[var(--text-faint)] resize-none",
                            "focus-visible:ring-0 focus-visible:ring-offset-0",
                            "min-h-[56px] text-base",
                          ),
                          ref: g,
                          onKeyDown: (e) => {
                            "Enter" === e.key &&
                              !e.shiftKey &&
                              v.trim() &&
                              !a &&
                              !o &&
                              (e.preventDefault(), k());
                          },
                          onChange: (e) => {
                            (x(e.target.value), y());
                          },
                          disabled: a,
                        }),
                      }),
                      (0, p.jsxs)("div", {
                        className:
                          "h-12 bg-[var(--surface)]/55 border-t border-[var(--border-color)]/70 flex items-center px-3 gap-2",
                        children: [
                          (0, p.jsxs)(lB, {
                            children: [
                              p.jsx(lz, {
                                asChild: !0,
                                children: p.jsx(iA, {
                                  variant: "ghost",
                                  className: (0, ie.cn)(
                                    "flex items-center gap-1.5 h-8 px-2 text-xs rounded-lg",
                                    "text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                                    "focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:ring-[var(--accent)]",
                                  ),
                                  children: p.jsx(ud, {
                                    mode: "wait",
                                    children: (0, p.jsxs)(
                                      mV.div,
                                      {
                                        initial: { opacity: 0, y: -5 },
                                        animate: { opacity: 1, y: 0 },
                                        exit: { opacity: 0, y: 5 },
                                        transition: { duration: 0.15 },
                                        className: "flex items-center gap-1.5",
                                        children: [
                                          mH(b.provider),
                                          p.jsx("span", {
                                            className: "max-w-[120px] truncate",
                                            children: b.name,
                                          }),
                                          p.jsx(ia, { className: "w-3 h-3 opacity-50" }),
                                        ],
                                      },
                                      t,
                                    ),
                                  }),
                                }),
                              }),
                              (0, p.jsxs)(l2, {
                                className: (0, ie.cn)(
                                  "min-w-[220px] max-h-[400px] overflow-y-auto",
                                  "border-[var(--border-color)] bg-[var(--surface)]/95 backdrop-blur-xl",
                                ),
                                children: [
                                  (0, p.jsxs)(l5, {
                                    onSelect: () => n("auto"),
                                    className:
                                      "flex items-center justify-between gap-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]/80",
                                    children: [
                                      (0, p.jsxs)("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                          p.jsx(r9.Z, {
                                            className: "w-4 h-4 text-[var(--accent-hover)]",
                                          }),
                                          p.jsx("span", { children: "Auto (Best Available)" }),
                                        ],
                                      }),
                                      "auto" === t &&
                                        p.jsx(r7, {
                                          className: "w-4 h-4 text-[var(--accent-hover)]",
                                        }),
                                    ],
                                  }),
                                  p.jsx(l3, { className: "bg-[var(--border-color)]" }),
                                  Object.entries(w).map(([e, r]) =>
                                    (0, p.jsxs)(
                                      "div",
                                      {
                                        children: [
                                          p.jsx(l4, {
                                            className:
                                              "text-[var(--text-faint)] text-xs uppercase tracking-wider",
                                            children: e,
                                          }),
                                          r.map((e) =>
                                            (0, p.jsxs)(
                                              l5,
                                              {
                                                onSelect: () => n(e.id),
                                                className:
                                                  "flex items-center justify-between gap-2 text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)]/80",
                                                children: [
                                                  (0, p.jsxs)("div", {
                                                    className: "flex items-center gap-2",
                                                    children: [
                                                      mH(e.provider),
                                                      p.jsx("span", {
                                                        className: "truncate",
                                                        children: e.name,
                                                      }),
                                                      e.tier &&
                                                        p.jsx("span", {
                                                          className: (0, ie.cn)(
                                                            "text-[10px] uppercase",
                                                            mW(e.tier),
                                                          ),
                                                          children: e.tier,
                                                        }),
                                                    ],
                                                  }),
                                                  t === e.id &&
                                                    p.jsx(r7, {
                                                      className:
                                                        "w-4 h-4 text-[var(--accent-hover)]",
                                                    }),
                                                ],
                                              },
                                              e.id,
                                            ),
                                          ),
                                        ],
                                      },
                                      e,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                          p.jsx("div", { className: "h-4 w-px bg-[var(--border-color)]" }),
                          (0, p.jsxs)("label", {
                            className: (0, ie.cn)(
                              "rounded-lg p-2 cursor-pointer transition-colors",
                              "text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                            ),
                            children: [
                              p.jsx("input", { type: "file", className: "hidden", disabled: a }),
                              p.jsx(is, { className: "w-4 h-4" }),
                            ],
                          }),
                          p.jsx("button", {
                            type: "button",
                            onClick: () => {
                              f(!h);
                            },
                            className: (0, ie.cn)(
                              "rounded-lg p-2 transition-colors",
                              h
                                ? "text-red-400 bg-red-500/20 hover:bg-red-500/30"
                                : "text-[var(--text-faint)] hover:text-[var(--text)] hover:bg-[var(--surface-3)]/75",
                            ),
                            disabled: a,
                            children: h
                              ? p.jsx(il, { className: "w-4 h-4" })
                              : p.jsx(iu, { className: "w-4 h-4" }),
                          }),
                          p.jsx("div", { className: "flex-1" }),
                          o
                            ? p.jsx("button", {
                                type: "button",
                                onClick: i,
                                className: (0, ie.cn)(
                                  "rounded-lg p-2 transition-all",
                                  "bg-red-500/20 text-red-400 hover:bg-red-500/30",
                                ),
                                children: p.jsx(ic, { className: "w-4 h-4" }),
                              })
                            : p.jsx("button", {
                                type: "button",
                                onClick: k,
                                disabled: !v.trim() || a,
                                className: (0, ie.cn)(
                                  "rounded-lg p-2 transition-all",
                                  v.trim() && !a
                                    ? "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] text-white hover:brightness-110"
                                    : "bg-[var(--surface-3)] text-[var(--text-faint)] cursor-not-allowed",
                                ),
                                children: p.jsx(id, { className: "w-4 h-4" }),
                              }),
                        ],
                      }),
                    ],
                  }),
                }),
                p.jsx("div", {
                  className: "flex justify-center mt-2",
                  children: (0, p.jsxs)("span", {
                    className: "text-xs text-[var(--text-faint)]",
                    children: [
                      "Press ",
                      p.jsx("kbd", {
                        className:
                          "px-1.5 py-0.5 bg-[var(--surface-3)] rounded text-[var(--text-dim)]",
                        children: "Enter",
                      }),
                      " to send,",
                      " ",
                      p.jsx("kbd", {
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
          };
        var mZ = n(8790);
        let mY = (0, r4.Z)("message-square", [
          [
            "path",
            {
              d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
              key: "18887p",
            },
          ],
        ]);
        var mK = n(3634),
          mG = n(8360),
          mX = n(4550),
          mJ = n(6307);
        let mQ = (0, r4.Z)("info", [
          ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
          ["path", { d: "M12 16v-4", key: "1dtifu" }],
          ["path", { d: "M12 8h.01", key: "e9boi3" }],
        ]);
        var m0 = n(949);
        let m1 = (0, r4.Z)("x", [
          ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
          ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
        ]);
        var m2 = n(8932);
        let m5 = (0, r4.Z)("plus", [
            ["path", { d: "M5 12h14", key: "1ays0h" }],
            ["path", { d: "M12 5v14", key: "s699le" }],
          ]),
          m4 = (0, r4.Z)("save", [
            [
              "path",
              {
                d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
                key: "1c8476",
              },
            ],
            ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
            ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }],
          ]);
        var m3 = n(8091);
        let m9 = (0, r4.Z)("history", [
          ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
          ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
          ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
        ]);
        var m6 = n(1405);
        let m7 = (0, r4.Z)("globe", [
          ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
          ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
          ["path", { d: "M2 12h20", key: "9i4pu4" }],
        ]);
        async function m8(e, t) {
          try {
            let n = await e.json();
            return String(n.detail ?? n.message ?? t);
          } catch {
            return t;
          }
        }
        function ge() {
          let e = [
            { icon: mY, title: "Chat", desc: "Natural conversations with any AI model" },
            { icon: mK.Z, title: "Commands", desc: "Control your system with voice or text" },
            { icon: mG.Z, title: "Research", desc: "Deep web research with citations" },
            { icon: mX.Z, title: "Code", desc: "Write, debug, and explain code" },
          ];
          return (0, p.jsxs)("div", {
            className: "flex flex-col items-center justify-center h-full px-4",
            children: [
              (0, p.jsxs)("div", {
                className: "mb-9 text-center",
                children: [
                  p.jsx("div", {
                    className:
                      "inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] mb-4 shadow-[0_10px_24px_rgba(16,163,127,.3)]",
                    children: p.jsx(r9.Z, { className: "w-8 h-8 text-white" }),
                  }),
                  p.jsx("h1", {
                    className: "text-3xl font-semibold text-[var(--text)] mb-2 tracking-tight",
                    children: "Welcome to LADA",
                  }),
                  p.jsx("p", {
                    className: "text-[var(--text-dim)] max-w-md leading-relaxed",
                    children:
                      "Your local AI desktop assistant. Ask questions, run commands, browse the web, or write code.",
                  }),
                ],
              }),
              p.jsx("div", {
                className: "grid grid-cols-2 gap-3 max-w-xl w-full",
                children: e.map((e, t) =>
                  (0, p.jsxs)(
                    "div",
                    {
                      className: (0, ie.cn)(
                        "flex items-start gap-3 p-4 rounded-xl border",
                        "bg-[var(--surface)]/80 border-[var(--border-color)]",
                        "hover:bg-[var(--surface-2)]/80 hover:border-[var(--accent)]/45 transition-colors",
                      ),
                      children: [
                        p.jsx("div", {
                          className:
                            "p-2 rounded-lg bg-[var(--surface-2)]/70 border border-[var(--border-color)]/70",
                          children: p.jsx(e.icon, {
                            className: "w-4 h-4 text-[var(--accent-hover)]",
                          }),
                        }),
                        (0, p.jsxs)("div", {
                          children: [
                            p.jsx("h3", {
                              className: "text-sm font-medium text-[var(--text)]",
                              children: e.title,
                            }),
                            p.jsx("p", {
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
              p.jsx("div", {
                className: "mt-8 text-center",
                children: p.jsx("p", {
                  className: "text-xs text-[var(--text-faint)]",
                  children: "Type a message below to get started",
                }),
              }),
            ],
          });
        }
        function gt() {
          let [e, t] = (0, m.useState)([]),
            [n, r] = (0, m.useState)("auto"),
            [i, o] = (0, m.useState)([]),
            [a, s] = (0, m.useState)(!1),
            [l, u] = (0, m.useState)(),
            [c, d] = (0, m.useState)([]),
            [h, f] = (0, m.useState)(!1),
            [g, y] = (0, m.useState)(!1),
            [v, x] = (0, m.useState)(""),
            [b, w] = (0, m.useState)(""),
            [k, S] = (0, m.useState)(!1),
            [E, C] = (0, m.useState)(0),
            [T, A] = (0, m.useState)(!1),
            [P, D] = (0, m.useState)([]),
            [j, M] = (0, m.useState)(""),
            [R, N] = (0, m.useState)([]),
            [L, I] = (0, m.useState)(""),
            [O, F] = (0, m.useState)(!1),
            [V, q] = (0, m.useState)(""),
            [B, _] = (0, m.useState)(""),
            [z, U] = (0, m.useState)(""),
            [H, W] = (0, m.useState)(""),
            [$, Z] = (0, m.useState)([]),
            Y = (0, m.useRef)(null),
            K = (0, m.useRef)(null),
            G = (0, m.useRef)(null),
            X = (0, m.useCallback)((e) => {
              Z((t) => t.filter((t) => t.id !== e));
            }, []),
            J = (0, m.useCallback)((e, t) => {
              let n = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
              (Z((r) => [...r.slice(-2), { id: n, kind: e, message: t }]),
                window.setTimeout(() => {
                  Z((e) => e.filter((e) => e.id !== n));
                }, 2800));
            }, []),
            Q = (0, m.useMemo)(() => {
              let e = z.trim().toLowerCase();
              return e ? P.filter((t) => t.toLowerCase().includes(e)) : P;
            }, [z, P]),
            ee = (0, m.useMemo)(() => {
              let e = H.trim().toLowerCase();
              return e
                ? R.filter(
                    (t) => t.title.toLowerCase().includes(e) || t.id.toLowerCase().includes(e),
                  )
                : R;
            }, [H, R]);
          (0, m.useCallback)(() => {
            K.current?.scrollIntoView({ behavior: "smooth" });
          }, []);
          let et = (0, m.useCallback)((e = "Session expired. Please log in again.") => {
              ((0, mZ.tp)(), y(!0), w(e));
            }, []),
            en = (0, m.useCallback)(
              (e) =>
                e
                  .map((e) => {
                    let t = "user" === e.role ? "user" : "assistant",
                      n = String(e.content ?? e.message ?? "").trim();
                    return n ? { role: t, content: n, streaming: !1 } : null;
                  })
                  .filter((e) => !!e),
              [],
            ),
            er = (0, m.useCallback)(async () => {
              try {
                let e = await (0, mZ.SH)("/sessions");
                if (401 === e.status) {
                  et();
                  return;
                }
                if (!e.ok) throw Error(await m8(e, "Could not load sessions."));
                let t = await e.json();
                D(Array.isArray(t.sessions) ? t.sessions.map((e) => String(e)) : []);
              } catch (e) {
                q(e instanceof Error ? e.message : "Could not load sessions.");
              }
            }, [et]),
            ei = (0, m.useCallback)(async () => {
              try {
                let e = await (0, mZ.SH)("/conversations");
                if (401 === e.status) {
                  et();
                  return;
                }
                if (!e.ok) throw Error(await m8(e, "Could not load conversations."));
                let t = await e.json(),
                  n = Array.isArray(t.conversations)
                    ? t.conversations.map((e) => ({
                        id: String(e.id ?? ""),
                        title: String(e.title ?? "Untitled"),
                        message_count: Number(e.message_count ?? 0),
                        created_at: String(e.created_at ?? ""),
                        updated_at: String(e.updated_at ?? ""),
                      }))
                    : [];
                N(n.filter((e) => e.id.length > 0));
              } catch (e) {
                q(e instanceof Error ? e.message : "Could not load conversations.");
              }
            }, [et]);
          (0, m.useCallback)(async () => {
            (q(""), await Promise.all([er(), ei()]));
          }, [ei, er]);
          let eo = (0, m.useCallback)(() => {
              A((e) => {
                let t = !e;
                return (J("info", t ? "Web search enabled." : "Web search disabled."), t);
              });
            }, [J]),
            ea = (0, m.useCallback)(() => {
              (t([]), I(""), _(""), q(""), J("info", "Started a fresh chat."));
            }, [J]),
            es = (0, m.useCallback)(
              async (e) => {
                let n = e.trim();
                if (!n) {
                  M("");
                  return;
                }
                (F(!0), q(""));
                try {
                  let e = await (0, mZ.SH)("/sessions/switch", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: n }),
                  });
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not switch session."));
                  let r = await e.json(),
                    i = Array.isArray(r.messages) ? en(r.messages) : [];
                  (t(i), M(n), I(""), _(""));
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not switch session.");
                } finally {
                  F(!1);
                }
              },
              [et, en],
            ),
            el = (0, m.useCallback)(async () => {
              let e = `session-${new Date().toISOString().slice(0, 10)}`,
                t = window.prompt("Enter a new session name:", e)?.trim();
              if (t) {
                (F(!0), q(""));
                try {
                  let e = await (0, mZ.SH)("/sessions/new", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: t }),
                  });
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not create session."));
                  (await er(), await es(t), J("success", `Session "${t}" is ready.`));
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not create session.");
                } finally {
                  F(!1);
                }
              }
            }, [er, J, et, es]),
            eu = (0, m.useCallback)(async () => {
              if (j && window.confirm(`Delete session "${j}"?`)) {
                (F(!0), q(""));
                try {
                  let e = await (0, mZ.SH)(`/sessions/${encodeURIComponent(j)}`, {
                    method: "DELETE",
                  });
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not delete session."));
                  (M(""), t([]), await er(), J("success", `Session "${j}" deleted.`));
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not delete session.");
                } finally {
                  F(!1);
                }
              }
            }, [j, er, J, et]),
            ec = (0, m.useCallback)(
              async (t) => {
                if (!j) return;
                let n = !!t?.silent,
                  r = e
                    .filter((e) => !e.streaming && e.content.trim().length > 0)
                    .map((e) => ({ role: e.role, content: e.content, model: e.model }));
                try {
                  let e = await (0, mZ.SH)("/sessions/save", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ name: j, messages: r }),
                  });
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not save session."));
                  n || J("success", `Saved session "${j}".`);
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not save session.");
                }
              },
              [j, e, J, et],
            ),
            ed = (0, m.useCallback)(
              async (e) => {
                let n = e.trim();
                if (!n) {
                  I("");
                  return;
                }
                (F(!0), q(""));
                try {
                  let e = await (0, mZ.SH)(`/conversations/${encodeURIComponent(n)}`);
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not open conversation."));
                  let r = await e.json(),
                    i = Array.isArray(r.messages) ? en(r.messages) : [];
                  (t(i), I(n), M(""), _(""), J("info", "Conversation loaded."));
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not open conversation.");
                } finally {
                  F(!1);
                }
              },
              [J, et, en],
            ),
            eh = (0, m.useCallback)(async () => {
              if (L && window.confirm("Delete this conversation?")) {
                (F(!0), q(""));
                try {
                  let e = await (0, mZ.SH)(`/conversations/${encodeURIComponent(L)}`, {
                    method: "DELETE",
                  });
                  if (401 === e.status) {
                    et();
                    return;
                  }
                  if (!e.ok) throw Error(await m8(e, "Could not delete conversation."));
                  (I(""), t([]), await ei(), J("success", "Conversation deleted."));
                } catch (e) {
                  q(e instanceof Error ? e.message : "Could not delete conversation.");
                } finally {
                  F(!1);
                }
              }
            }, [L, ei, J, et]),
            ef = (0, m.useCallback)(
              (e, r = !0) => {
                if (!e || !Y.current || h || g) return !1;
                let i = e.trim();
                if (!i) return !1;
                (r && t((e) => [...e, { role: "user", content: i }]), f(!0), q(""));
                let o = "auto" === n ? void 0 : n,
                  a = Y.current.sendChat(i, !0, o, { useWebSearch: T });
                return ((G.current = a), !0);
              },
              [g, n, h, T],
            ),
            ep = (0, m.useCallback)(
              (e) => {
                ef(e, !0) && _("");
              },
              [ef],
            ),
            em = (0, m.useCallback)(
              (e, t) => {
                let n = e.trim();
                if (!n) return;
                let r = "assistant" === t ? "Context from previous answer:\n" : "";
                (_((e) =>
                  e.trim()
                    ? `${e.trim()}

${r}${n}`
                    : `${r}${n}`,
                ),
                  J("info", "Added message content to prompt."));
              },
              [J],
            ),
            eg = (0, m.useCallback)(
              (e) => {
                if (ef(e, !0)) {
                  J("info", "Resent message.");
                  return;
                }
                J("error", "Could not resend right now.");
              },
              [J, ef],
            ),
            ey = (0, m.useCallback)(
              (t) => {
                for (let n = t - 1; n >= 0; n -= 1) {
                  let t = e[n];
                  if (t?.role === "user" && t.content.trim().length > 0) {
                    if (!ef(t.content, !1)) {
                      (q("Could not regenerate right now."),
                        J("error", "Could not regenerate right now."));
                      return;
                    }
                    J("info", "Regenerating answer...");
                    return;
                  }
                }
                (q("No matching user prompt found for regeneration."),
                  J("error", "No matching user prompt found for regeneration."));
              },
              [e, J, ef],
            ),
            ev = (0, m.useCallback)(() => {
              (f(!1), J("info", "Stopped response generation."));
            }, [J]),
            ex = (0, m.useCallback)(async () => {
              let e = v.trim();
              if (e && !k) {
                (S(!0), w(""));
                try {
                  (await (0, mZ.YL)(e), y(!1), x(""), C((e) => e + 1));
                } catch (e) {
                  (w(e instanceof Error ? e.message : "Login failed"), y(!0));
                } finally {
                  S(!1);
                }
              }
            }, [k, v]),
            eb = i.map((e) => ({
              id: e.id,
              name: e.name || e.id,
              provider: e.provider || "Unknown",
              tier: e.tier,
            }));
          return g
            ? p.jsx("div", {
                className: "flex min-h-screen items-center justify-center bg-[var(--bg)] px-4",
                children: (0, p.jsxs)("div", {
                  className:
                    "w-full max-w-md rounded-2xl border border-[var(--border-color)] bg-[var(--surface)]/92 p-6 shadow-[0_20px_50px_rgba(0,0,0,.35)]",
                  children: [
                    p.jsx("h1", {
                      className: "text-xl font-semibold text-[var(--text)]",
                      children: "Sign in to LADA",
                    }),
                    p.jsx("p", {
                      className: "mt-2 text-sm text-[var(--text-dim)]",
                      children:
                        "Enter your LADA web password to open a session for the Next.js client.",
                    }),
                    p.jsx("input", {
                      type: "password",
                      value: v,
                      onChange: (e) => x(e.target.value),
                      onKeyDown: (e) => {
                        "Enter" === e.key && ex();
                      },
                      className:
                        "mt-4 w-full rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)] px-3 py-2 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]",
                      placeholder: "LADA_WEB_PASSWORD",
                    }),
                    b && p.jsx("p", { className: "mt-3 text-sm text-red-300", children: b }),
                    p.jsx("button", {
                      onClick: () => {
                        ex();
                      },
                      disabled: k || !v.trim(),
                      className: (0, ie.cn)(
                        "mt-5 w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-all",
                        "bg-[linear-gradient(145deg,var(--accent),var(--accent-dark))] hover:brightness-105",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                      ),
                      children: k ? "Signing in..." : "Sign in",
                    }),
                  ],
                }),
              })
            : (0, p.jsxs)("div", {
                className: "flex flex-col h-screen bg-[var(--bg)]",
                children: [
                  $.length > 0 &&
                    p.jsx("div", {
                      className:
                        "pointer-events-none fixed right-4 top-4 z-50 flex w-[320px] flex-col gap-2",
                      children: $.map((e) =>
                        (0, p.jsxs)(
                          "div",
                          {
                            className: (0, ie.cn)(
                              "pointer-events-auto flex items-start gap-2 rounded-lg border px-3 py-2 text-xs shadow-[0_10px_30px_rgba(0,0,0,.28)] backdrop-blur",
                              "success" === e.kind &&
                                "border-emerald-400/35 bg-emerald-500/15 text-emerald-100",
                              "info" === e.kind && "border-sky-400/35 bg-sky-500/15 text-sky-100",
                              "error" === e.kind && "border-red-400/35 bg-red-500/15 text-red-100",
                            ),
                            children: [
                              "success" === e.kind &&
                                p.jsx(mJ.Z, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                              "info" === e.kind &&
                                p.jsx(mQ, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                              "error" === e.kind &&
                                p.jsx(m0.Z, { className: "mt-0.5 h-3.5 w-3.5 flex-shrink-0" }),
                              p.jsx("span", {
                                className: "flex-1 leading-relaxed",
                                children: e.message,
                              }),
                              p.jsx("button", {
                                className:
                                  "rounded p-0.5 text-current/70 transition-colors hover:bg-white/10 hover:text-current",
                                onClick: () => X(e.id),
                                "aria-label": "Dismiss notice",
                                children: p.jsx(m1, { className: "h-3.5 w-3.5" }),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                  p.jsx("div", {
                    className:
                      "flex items-center justify-end px-4 py-2 border-b border-[var(--border-color)] bg-[linear-gradient(180deg,rgba(18,25,35,.84)_0%,rgba(18,25,35,.74)_100%)] backdrop-blur",
                    children: p.jsx(ii, { connected: a, sessionId: l, providers: c }),
                  }),
                  (0, p.jsxs)("div", {
                    className:
                      "border-b border-[var(--border-color)] bg-[var(--surface)]/80 backdrop-blur",
                    children: [
                      (0, p.jsxs)("div", {
                        className:
                          "mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-2 px-4 py-3",
                        children: [
                          (0, p.jsxs)("div", {
                            className:
                              "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2 py-1.5",
                            children: [
                              p.jsx(m2.Z, { className: "h-3.5 w-3.5 text-[var(--text-faint)]" }),
                              p.jsx("input", {
                                value: z,
                                onChange: (e) => U(e.target.value),
                                placeholder: "Filter sessions",
                                className:
                                  "w-[120px] rounded border border-[var(--border-color)] bg-[var(--surface-3)] px-2 py-1 text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]",
                              }),
                              (0, p.jsxs)("select", {
                                value: j,
                                onChange: (e) => {
                                  es(e.target.value);
                                },
                                className:
                                  "min-w-[170px] bg-transparent text-xs text-[var(--text)] outline-none",
                                disabled: O,
                                children: [
                                  p.jsx("option", { value: "", children: "No active session" }),
                                  Q.map((e) => p.jsx("option", { value: e, children: e }, e)),
                                ],
                              }),
                              p.jsx("button", {
                                onClick: () => {
                                  el();
                                },
                                className:
                                  "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]",
                                title: "New session",
                                disabled: O,
                                children: p.jsx(m5, { className: "h-3.5 w-3.5" }),
                              }),
                              p.jsx("button", {
                                onClick: () => {
                                  ec();
                                },
                                className:
                                  "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)] disabled:cursor-not-allowed disabled:opacity-50",
                                title: "Save active session",
                                disabled: O || !j,
                                children: p.jsx(m4, { className: "h-3.5 w-3.5" }),
                              }),
                              p.jsx("button", {
                                onClick: () => {
                                  eu();
                                },
                                className:
                                  "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50",
                                title: "Delete active session",
                                disabled: O || !j,
                                children: p.jsx(m3.Z, { className: "h-3.5 w-3.5" }),
                              }),
                              (0, p.jsxs)("span", {
                                className: "text-[10px] text-[var(--text-faint)]",
                                children: [Q.length, "/", P.length],
                              }),
                            ],
                          }),
                          (0, p.jsxs)("div", {
                            className:
                              "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-2 py-1.5",
                            children: [
                              p.jsx(m9, { className: "h-3.5 w-3.5 text-[var(--text-faint)]" }),
                              p.jsx("input", {
                                value: H,
                                onChange: (e) => W(e.target.value),
                                placeholder: "Filter conversations",
                                className:
                                  "w-[140px] rounded border border-[var(--border-color)] bg-[var(--surface-3)] px-2 py-1 text-xs text-[var(--text)] outline-none focus:border-[var(--accent)]",
                              }),
                              (0, p.jsxs)("select", {
                                value: L,
                                onChange: (e) => {
                                  ed(e.target.value);
                                },
                                className:
                                  "min-w-[190px] bg-transparent text-xs text-[var(--text)] outline-none",
                                disabled: O,
                                children: [
                                  p.jsx("option", { value: "", children: "Load conversation" }),
                                  ee.map((e) =>
                                    (0, p.jsxs)(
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
                              p.jsx("button", {
                                onClick: () => {
                                  ei();
                                },
                                className:
                                  "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-[var(--text)]",
                                title: "Refresh conversations",
                                disabled: O,
                                children: p.jsx(m6.Z, { className: "h-3.5 w-3.5" }),
                              }),
                              p.jsx("button", {
                                onClick: () => {
                                  eh();
                                },
                                className:
                                  "rounded-md p-1 text-[var(--text-dim)] transition-colors hover:bg-[var(--surface-3)] hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50",
                                title: "Delete selected conversation",
                                disabled: O || !L,
                                children: p.jsx(m3.Z, { className: "h-3.5 w-3.5" }),
                              }),
                              (0, p.jsxs)("span", {
                                className: "text-[10px] text-[var(--text-faint)]",
                                children: [ee.length, "/", R.length],
                              }),
                            ],
                          }),
                          (0, p.jsxs)("div", {
                            className: "ml-auto flex items-center gap-2",
                            children: [
                              (0, p.jsxs)("button", {
                                onClick: ea,
                                className:
                                  "flex items-center gap-2 rounded-lg border border-[var(--border-color)] bg-[var(--surface-2)]/70 px-3 py-2 text-xs font-medium text-[var(--text-dim)] transition-colors hover:text-[var(--text)]",
                                title: "Start a fresh chat view",
                                children: [p.jsx(m5, { className: "h-3.5 w-3.5" }), "New Chat"],
                              }),
                              (0, p.jsxs)("button", {
                                onClick: () => {
                                  eo();
                                },
                                className: (0, ie.cn)(
                                  "flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
                                  T
                                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-hover)]"
                                    : "border-[var(--border-color)] bg-[var(--surface-2)]/70 text-[var(--text-dim)] hover:text-[var(--text)]",
                                ),
                                title: "Toggle web search for new messages",
                                children: [
                                  p.jsx(m7, { className: "h-3.5 w-3.5" }),
                                  T ? "Web Search ON" : "Web Search OFF",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      V &&
                        p.jsx("div", {
                          className: "mx-auto w-full max-w-[1120px] px-4 pb-3 text-xs text-red-300",
                          children: V,
                        }),
                      p.jsx("div", {
                        className:
                          "mx-auto w-full max-w-[1120px] px-4 pb-3 text-[10px] text-[var(--text-faint)]",
                        children:
                          "Shortcuts: Alt+N new chat, Alt+W toggle web search, Ctrl+Shift+R refresh workspace",
                      }),
                    ],
                  }),
                  p.jsx("div", {
                    className: "flex-1 overflow-y-auto",
                    children:
                      0 === e.length
                        ? p.jsx(ge, {})
                        : p.jsx("div", {
                            className: "max-w-[860px] mx-auto py-5 px-5",
                            children: (0, p.jsxs)("div", {
                              className: "space-y-4",
                              children: [
                                e.map((e, t) =>
                                  p.jsx(
                                    it,
                                    {
                                      role: e.role,
                                      content: e.content,
                                      model: e.model,
                                      sources: e.sources,
                                      streaming: e.streaming,
                                      onUseAsPrompt: em,
                                      onResend: "user" === e.role ? eg : void 0,
                                      onRegenerate: "assistant" === e.role ? () => ey(t) : void 0,
                                    },
                                    t,
                                  ),
                                ),
                                p.jsx("div", { ref: K }),
                              ],
                            }),
                          }),
                  }),
                  p.jsx("div", {
                    className:
                      "border-t border-[var(--border-color)] bg-[linear-gradient(180deg,rgba(18,25,35,.76)_0%,rgba(18,25,35,.92)_100%)] backdrop-blur py-3",
                    children: p.jsx(m$, {
                      models: eb,
                      selectedModel: n,
                      onModelChange: r,
                      onSend: ep,
                      onStop: ev,
                      isStreaming: h,
                      disabled: !a,
                      placeholder: a ? "Ask LADA anything..." : "Connecting...",
                      value: B,
                      onValueChange: _,
                    }),
                  }),
                ],
              });
        }
      },
      8790: (e, t, n) => {
        "use strict";
        function r() {}
        async function i(e) {
          try {
            return await e.json();
          } catch {
            return {};
          }
        }
        async function o(e) {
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
                      n = Math.random().toString(36).slice(2, 10);
                    return `${t}-${Date.now()}-${n}`;
                  })("http"),
                },
                body: JSON.stringify({ password: e }),
              },
            ),
            n = await i(t);
          if (!t.ok) throw Error(String(n.detail || n.error || "Login failed"));
          let r = String(n.token || "");
          if (!r) throw Error("Login succeeded but no token was returned.");
          return r;
        }
        async function a(e, t = {}) {
          throw Error("You are not authenticated. Please log in.");
        }
        n.d(t, { SH: () => a, YL: () => o, tp: () => r });
      },
      1223: (e, t, n) => {
        "use strict";
        n.d(t, { cn: () => o });
        var r = n(1135),
          i = n(1009);
        function o(...e) {
          return (0, i.m6)((0, r.W)(e));
        }
      },
      2029: (e, t, n) => {
        "use strict";
        (n.r(t), n.d(t, { default: () => g, metadata: () => m }));
        var r = n(9510),
          i = n(1322),
          o = n.n(i),
          a = n(9176),
          s = n.n(a),
          l = n(4056),
          u = n.n(l),
          c = n(7371),
          d = n(1242),
          h = n(3698),
          f = n(5535),
          p = n(7612);
        n(5023);
        let m = {
          title: "LADA - Language Agnostic Digital Assistant",
          description: "AI-powered desktop assistant with multi-provider support",
        };
        function g({ children: e }) {
          return r.jsx("html", {
            lang: "en",
            className: `${o().variable} ${s().variable} ${u().variable}`,
            children: (0, r.jsxs)("body", {
              className: "min-h-screen flex bg-[var(--bg)] text-[var(--text)]",
              children: [
                (0, r.jsxs)("aside", {
                  className:
                    "hidden md:flex w-[72px] flex-col items-center py-4 gap-3 border-r border-[var(--border)]/70 bg-[linear-gradient(180deg,rgba(18,25,35,.96)_0%,rgba(15,21,30,.96)_100%)] shadow-[8px_0_24px_rgba(0,0,0,.28)]",
                  children: [
                    r.jsx(c.default, {
                      href: "/",
                      className:
                        "mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] text-white font-bold text-sm shadow-[0_8px_18px_rgba(16,163,127,.3)]",
                      children: "L",
                    }),
                    r.jsx(c.default, {
                      href: "/",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Chat",
                      children: r.jsx(d.Z, { className: "w-5 h-5" }),
                    }),
                    r.jsx(c.default, {
                      href: "/models",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Models",
                      children: r.jsx(h.Z, { className: "w-5 h-5" }),
                    }),
                    r.jsx(c.default, {
                      href: "/remote",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Remote",
                      children: r.jsx(f.Z, { className: "w-5 h-5" }),
                    }),
                    r.jsx("div", { className: "flex-1" }),
                    r.jsx(c.default, {
                      href: "/settings",
                      className:
                        "flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface-2)] transition-colors",
                      title: "Settings",
                      children: r.jsx(p.Z, { className: "w-5 h-5" }),
                    }),
                  ],
                }),
                (0, r.jsxs)("div", {
                  className:
                    "md:hidden fixed top-0 left-0 right-0 h-14 border-b border-[var(--border)] bg-[linear-gradient(180deg,rgba(18,25,35,.9)_0%,rgba(16,22,31,.84)_100%)] backdrop-blur flex items-center justify-between px-4 z-50",
                  children: [
                    (0, r.jsxs)(c.default, {
                      href: "/",
                      className: "flex items-center gap-2 text-lg",
                      children: [
                        r.jsx("span", {
                          className:
                            "w-8 h-8 rounded-lg bg-[linear-gradient(140deg,var(--accent)_0%,var(--accent-dark)_100%)] flex items-center justify-center text-white text-sm shadow-[0_6px_16px_rgba(16,163,127,.25)]",
                          children: "L",
                        }),
                        r.jsx("span", {
                          className: "text-[var(--text)] font-semibold tracking-[0.01em]",
                          children: "LADA",
                        }),
                      ],
                    }),
                    (0, r.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        r.jsx(c.default, {
                          href: "/",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: r.jsx(d.Z, { className: "w-5 h-5" }),
                        }),
                        r.jsx(c.default, {
                          href: "/models",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: r.jsx(h.Z, { className: "w-5 h-5" }),
                        }),
                        r.jsx(c.default, {
                          href: "/remote",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: r.jsx(f.Z, { className: "w-5 h-5" }),
                        }),
                        r.jsx(c.default, {
                          href: "/settings",
                          className: "p-2 text-[var(--text-dim)] hover:text-[var(--text)]",
                          children: r.jsx(p.Z, { className: "w-5 h-5" }),
                        }),
                      ],
                    }),
                  ],
                }),
                r.jsx("main", { className: "flex-1 flex flex-col md:pt-0 pt-14", children: e }),
              ],
            }),
          });
        }
      },
      5480: (e, t, n) => {
        "use strict";
        (n.r(t), n.d(t, { default: () => r }));
        let r = (0, n(8570).createProxy)(String.raw`c:\lada ai\frontend\src\app\page.tsx#default`);
      },
      5023: () => {},
    }));
  var t = require("../webpack-runtime.js");
  t.C(e);
  var n = (e) => t((t.s = e)),
    r = t.X(0, [440, 14], () => n(1032));
  module.exports = r;
})();
