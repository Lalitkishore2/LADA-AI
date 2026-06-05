"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [127],
  {
    6500: function (e) {
      var t = Object.prototype.hasOwnProperty,
        n = Object.prototype.toString,
        r = Object.defineProperty,
        i = Object.getOwnPropertyDescriptor,
        o = function (e) {
          return "function" == typeof Array.isArray
            ? Array.isArray(e)
            : "[object Array]" === n.call(e);
        },
        l = function (e) {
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
        a = function (e, t) {
          r && "__proto__" === t.name
            ? r(e, t.name, { enumerable: !0, configurable: !0, value: t.newValue, writable: !0 })
            : (e[t.name] = t.newValue);
        },
        s = function (e, n) {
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
              ((r = s(d, n)),
                d !== (i = s(t, n)) &&
                  (p && i && (l(i) || (u = o(i)))
                    ? (u ? ((u = !1), (c = r && o(r) ? r : [])) : (c = r && l(r) ? r : {}),
                      a(d, { name: n, newValue: e(p, c, i) }))
                    : void 0 !== i && a(d, { name: n, newValue: i })));
        return d;
      };
    },
    537: function (e) {
      var t = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
        n = /\n/g,
        r = /^\s*/,
        i = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
        o = /^:\s*/,
        l = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
        a = /^[;\s]*/,
        s = /^\s+|\s+$/g;
      function u(e) {
        return e ? e.replace(s, "") : "";
      }
      e.exports = function (e, s) {
        if ("string" != typeof e) throw TypeError("First argument must be a string");
        if (!e) return [];
        s = s || {};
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
          ((this.start = e), (this.end = { line: c, column: d }), (this.source = s.source));
        }
        function m(t) {
          var n = Error(s.source + ":" + c + ":" + d + ": " + t);
          if (
            ((n.reason = t),
            (n.filename = s.source),
            (n.line = c),
            (n.column = d),
            (n.source = e),
            s.silent)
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
            return ((d += 2), h(r), (e = e.slice(n)), (d += 2), t({ type: "comment", comment: r }));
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
                  var r = g(l),
                    s = e({
                      type: "declaration",
                      property: u(n[0].replace(t, "")),
                      value: r ? u(r[0].replace(t, "")) : "",
                    });
                  return (g(a), s);
                }
              })());
            )
              !1 !== e && (n.push(e), y(n));
            return n;
          })()
        );
      };
    },
    265: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("arrow-up", [
        ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
        ["path", { d: "M12 19V5", key: "x0mq9r" }],
      ]);
    },
    2222: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("bot", [
        ["path", { d: "M12 8V4H8", key: "hb8ula" }],
        ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
        ["path", { d: "M2 14h2", key: "vft8re" }],
        ["path", { d: "M20 14h2", key: "4cs60a" }],
        ["path", { d: "M15 13v2", key: "1xurst" }],
        ["path", { d: "M9 13v2", key: "rq6x2g" }],
      ]);
    },
    4972: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("brain", [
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
    401: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
    },
    875: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("chevron-down", [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]]);
    },
    407: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("chevron-right", [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]]);
    },
    519: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("circle", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ]);
    },
    5330: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("code-xml", [
        ["path", { d: "m18 16 4-4-4-4", key: "1inbqp" }],
        ["path", { d: "m6 8-4 4 4 4", key: "15zrgr" }],
        ["path", { d: "m14.5 4-5 16", key: "e7oirm" }],
      ]);
    },
    8867: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("copy", [
        ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
        ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }],
      ]);
    },
    6362: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("external-link", [
        ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
        ["path", { d: "M10 14 21 3", key: "gplh6r" }],
        ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }],
      ]);
    },
    6475: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("folder-open", [
        [
          "path",
          {
            d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
            key: "usdka0",
          },
        ],
      ]);
    },
    9202: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("globe", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
        ["path", { d: "M2 12h20", key: "9i4pu4" }],
      ]);
    },
    5621: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("history", [
        ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
        ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
        ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
      ]);
    },
    3245: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("info", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["path", { d: "M12 16v-4", key: "1dtifu" }],
        ["path", { d: "M12 8h.01", key: "e9boi3" }],
      ]);
    },
    3417: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("message-square", [
        [
          "path",
          {
            d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
            key: "18887p",
          },
        ],
      ]);
    },
    730: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("mic-off", [
        ["path", { d: "M12 19v3", key: "npa21l" }],
        ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33", key: "1gzdoj" }],
        ["path", { d: "M16.95 16.95A7 7 0 0 1 5 12v-2", key: "cqa7eg" }],
        ["path", { d: "M18.89 13.23A7 7 0 0 0 19 12v-2", key: "16hl24" }],
        ["path", { d: "m2 2 20 20", key: "1ooewy" }],
        ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12", key: "r2i35w" }],
      ]);
    },
    8662: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("mic", [
        ["path", { d: "M12 19v3", key: "npa21l" }],
        ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2", key: "1vc78b" }],
        ["rect", { x: "9", y: "2", width: "6", height: "13", rx: "3", key: "s6n7sd" }],
      ]);
    },
    6980: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("paperclip", [
        [
          "path",
          {
            d: "m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",
            key: "1miecu",
          },
        ],
      ]);
    },
    9397: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("plus", [
        ["path", { d: "M5 12h14", key: "1ays0h" }],
        ["path", { d: "M12 5v14", key: "s699le" }],
      ]);
    },
    2431: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("refresh-cw", [
        ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
        ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
        ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
        ["path", { d: "M8 16H3v5", key: "1cv678" }],
      ]);
    },
    3229: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("save", [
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
    },
    2023: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("sparkles", [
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
    1094: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("square", [
        ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
      ]);
    },
    8930: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("trash-2", [
        ["path", { d: "M10 11v6", key: "nco0om" }],
        ["path", { d: "M14 11v6", key: "outv1u" }],
        ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
        ["path", { d: "M3 6h18", key: "d0wm0j" }],
        ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }],
      ]);
    },
    6865: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("triangle-alert", [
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
    2369: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("user", [
        ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
        ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
      ]);
    },
    2489: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("x", [
        ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
        ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
      ]);
    },
    1239: function (e, t, n) {
      n.d(t, {
        Z: function () {
          return r;
        },
      });
      let r = (0, n(7411).Z)("zap", [
        [
          "path",
          {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db",
          },
        ],
      ]);
    },
    5693: function (e, t, n) {
      var r = (
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          }
        )(n(2744)),
        i = n(6172);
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
    6172: function (e, t) {
      (Object.defineProperty(t, "__esModule", { value: !0 }), (t.camelCase = void 0));
      var n = /^--[a-zA-Z0-9_-]+$/,
        r = /-([a-z])/g,
        i = /^[^-]+$/,
        o = /^-(webkit|moz|ms|o|khtml)-/,
        l = /^-(ms)-/,
        a = function (e, t) {
          return t.toUpperCase();
        },
        s = function (e, t) {
          return "".concat(t, "-");
        };
      t.camelCase = function (e, t) {
        var u;
        return (void 0 === t && (t = {}), !(u = e) || i.test(u) || n.test(u))
          ? e
          : ((e = e.toLowerCase()),
            (e = t.reactCompat ? e.replace(l, s) : e.replace(o, s)).replace(r, a));
      };
    },
    2744: function (e, t, n) {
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
      let i = r(n(537));
    },
    8575: function (e, t, n) {
      n.d(t, {
        F: function () {
          return o;
        },
        e: function () {
          return l;
        },
      });
      var r = n(2265);
      function i(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t);
      }
      function o(...e) {
        return (t) => {
          let n = !1,
            r = e.map((e) => {
              let r = i(e, t);
              return (n || "function" != typeof r || (n = !0), r);
            });
          if (n)
            return () => {
              for (let t = 0; t < r.length; t++) {
                let n = r[t];
                "function" == typeof n ? n() : i(e[t], null);
              }
            };
        };
      }
      function l(...e) {
        return r.useCallback(o(...e), e);
      }
    },
    8442: function (e, t, n) {
      let r, i;
      n.d(t, {
        oC: function () {
          return r8;
        },
        VY: function () {
          return r3;
        },
        ZA: function () {
          return r9;
        },
        ck: function () {
          return r7;
        },
        wU: function () {
          return ir;
        },
        __: function () {
          return r6;
        },
        Uv: function () {
          return r5;
        },
        Ee: function () {
          return ie;
        },
        Rk: function () {
          return it;
        },
        fC: function () {
          return r2;
        },
        Z0: function () {
          return ii;
        },
        Tr: function () {
          return io;
        },
        tu: function () {
          return ia;
        },
        fF: function () {
          return il;
        },
        xz: function () {
          return r4;
        },
      });
      var o,
        l,
        a,
        s,
        u,
        c,
        d,
        h,
        f = n(2265),
        p = n.t(f, 2);
      function m(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
        return function (r) {
          if ((e?.(r), !1 === n || !r.defaultPrevented)) return t?.(r);
        };
      }
      "undefined" != typeof window && window.document && window.document.createElement;
      var g = n(8575),
        y = n(7437);
      function v(e, t = []) {
        let n = [],
          r = () => {
            let t = n.map((e) => f.createContext(e));
            return function (n) {
              let r = n?.[e] || t;
              return f.useMemo(() => ({ [`__scope${e}`]: { ...n, [e]: r } }), [n, r]);
            };
          };
        return (
          (r.scopeName = e),
          [
            function (t, r) {
              let i = f.createContext(r),
                o = n.length;
              n = [...n, r];
              let l = (t) => {
                let { scope: n, children: r, ...l } = t,
                  a = n?.[e]?.[o] || i,
                  s = f.useMemo(() => l, Object.values(l));
                return (0, y.jsx)(a.Provider, { value: s, children: r });
              };
              return (
                (l.displayName = t + "Provider"),
                [
                  l,
                  function (n, l) {
                    let a = l?.[e]?.[o] || i,
                      s = f.useContext(a);
                    if (s) return s;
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
                  return f.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
                };
              };
              return ((n.scopeName = t.scopeName), n);
            })(r, ...t),
          ]
        );
      }
      var x = globalThis?.document ? f.useLayoutEffect : () => {},
        b = p[" useInsertionEffect ".trim().toString()] || x;
      function w({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
        let [i, o, l] = (function ({ defaultProp: e, onChange: t }) {
            let [n, r] = f.useState(e),
              i = f.useRef(n),
              o = f.useRef(t);
            return (
              b(() => {
                o.current = t;
              }, [t]),
              f.useEffect(() => {
                i.current !== n && (o.current?.(n), (i.current = n));
              }, [n, i]),
              [n, r, o]
            );
          })({ defaultProp: t, onChange: n }),
          a = void 0 !== e,
          s = a ? e : i;
        {
          let t = f.useRef(void 0 !== e);
          f.useEffect(() => {
            let e = t.current;
            if (e !== a) {
              let t = a ? "controlled" : "uncontrolled";
              console.warn(
                `${r} is changing from ${e ? "controlled" : "uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`,
              );
            }
            t.current = a;
          }, [a, r]);
        }
        return [
          s,
          f.useCallback(
            (t) => {
              if (a) {
                let n = "function" == typeof t ? t(e) : t;
                n !== e && l.current?.(n);
              } else o(t);
            },
            [a, e, o, l],
          ),
        ];
      }
      Symbol("RADIX:SYNC_STATE");
      var k = n(4887),
        S = Symbol("radix.slottable");
      function C(e) {
        return (
          f.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === S
        );
      }
      var E = [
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
                let t = f.forwardRef((e, t) => {
                  let { children: n, ...r } = e;
                  if (f.isValidElement(n)) {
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
                      l = (function (e, t) {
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
                      n.type !== f.Fragment && (l.ref = t ? (0, g.F)(t, o) : o),
                      f.cloneElement(n, l)
                    );
                  }
                  return f.Children.count(n) > 1 ? f.Children.only(null) : null;
                });
                return ((t.displayName = `${e}.SlotClone`), t);
              })(e),
              n = f.forwardRef((e, n) => {
                let { children: r, ...i } = e,
                  o = f.Children.toArray(r),
                  l = o.find(C);
                if (l) {
                  let e = l.props.children,
                    r = o.map((t) =>
                      t !== l
                        ? t
                        : f.Children.count(e) > 1
                          ? f.Children.only(null)
                          : f.isValidElement(e)
                            ? e.props.children
                            : null,
                    );
                  return (0, y.jsx)(t, {
                    ...i,
                    ref: n,
                    children: f.isValidElement(e) ? f.cloneElement(e, void 0, r) : null,
                  });
                }
                return (0, y.jsx)(t, { ...i, ref: n, children: r });
              });
            return ((n.displayName = `${e}.Slot`), n);
          })(`Primitive.${t}`),
          r = f.forwardRef((e, r) => {
            let { asChild: i, ...o } = e,
              l = i ? n : t;
            return (
              "undefined" != typeof window && (window[Symbol.for("radix-ui")] = !0),
              (0, y.jsx)(l, { ...o, ref: r })
            );
          });
        return ((r.displayName = `Primitive.${t}`), { ...e, [t]: r });
      }, {});
      function T(e, t) {
        e && k.flushSync(() => e.dispatchEvent(t));
      }
      function P(e) {
        let t = (function (e) {
            let t = f.forwardRef((e, t) => {
              let { children: n, ...r } = e;
              if (f.isValidElement(n)) {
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
                  l = (function (e, t) {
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
                  n.type !== f.Fragment && (l.ref = t ? (0, g.F)(t, o) : o), f.cloneElement(n, l)
                );
              }
              return f.Children.count(n) > 1 ? f.Children.only(null) : null;
            });
            return ((t.displayName = `${e}.SlotClone`), t);
          })(e),
          n = f.forwardRef((e, n) => {
            let { children: r, ...i } = e,
              o = f.Children.toArray(r),
              l = o.find(M);
            if (l) {
              let e = l.props.children,
                r = o.map((t) =>
                  t !== l
                    ? t
                    : f.Children.count(e) > 1
                      ? f.Children.only(null)
                      : f.isValidElement(e)
                        ? e.props.children
                        : null,
                );
              return (0, y.jsx)(t, {
                ...i,
                ref: n,
                children: f.isValidElement(e) ? f.cloneElement(e, void 0, r) : null,
              });
            }
            return (0, y.jsx)(t, { ...i, ref: n, children: r });
          });
        return ((n.displayName = `${e}.Slot`), n);
      }
      var A = Symbol("radix.slottable");
      function M(e) {
        return (
          f.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === A
        );
      }
      function D(e) {
        let t = e + "CollectionProvider",
          [n, r] = v(t),
          [i, o] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
          l = (e) => {
            let { scope: t, children: n } = e,
              r = f.useRef(null),
              o = f.useRef(new Map()).current;
            return (0, y.jsx)(i, { scope: t, itemMap: o, collectionRef: r, children: n });
          };
        l.displayName = t;
        let a = e + "CollectionSlot",
          s = P(a),
          u = f.forwardRef((e, t) => {
            let { scope: n, children: r } = e,
              i = o(a, n),
              l = (0, g.e)(t, i.collectionRef);
            return (0, y.jsx)(s, { ref: l, children: r });
          });
        u.displayName = a;
        let c = e + "CollectionItemSlot",
          d = "data-radix-collection-item",
          h = P(c),
          p = f.forwardRef((e, t) => {
            let { scope: n, children: r, ...i } = e,
              l = f.useRef(null),
              a = (0, g.e)(t, l),
              s = o(c, n);
            return (
              f.useEffect(
                () => (s.itemMap.set(l, { ref: l, ...i }), () => void s.itemMap.delete(l)),
              ),
              (0, y.jsx)(h, { [d]: "", ref: a, children: r })
            );
          });
        return (
          (p.displayName = c),
          [
            { Provider: l, Slot: u, ItemSlot: p },
            function (t) {
              let n = o(e + "CollectionConsumer", t);
              return f.useCallback(() => {
                let e = n.collectionRef.current;
                if (!e) return [];
                let t = Array.from(e.querySelectorAll("[".concat(d, "]")));
                return Array.from(n.itemMap.values()).sort(
                  (e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current),
                );
              }, [n.collectionRef, n.itemMap]);
            },
            r,
          ]
        );
      }
      var R = f.createContext(void 0);
      function L(e) {
        let t = f.useContext(R);
        return e || t || "ltr";
      }
      function I(e) {
        let t = f.useRef(e);
        return (
          f.useEffect(() => {
            t.current = e;
          }),
          f.useMemo(
            () =>
              (...e) =>
                t.current?.(...e),
            [],
          )
        );
      }
      var O = "dismissableLayer.update",
        j = f.createContext({
          layers: new Set(),
          layersWithOutsidePointerEventsDisabled: new Set(),
          branches: new Set(),
        }),
        F = f.forwardRef((e, t) => {
          var n, r;
          let {
              disableOutsidePointerEvents: i = !1,
              onEscapeKeyDown: o,
              onPointerDownOutside: l,
              onFocusOutside: a,
              onInteractOutside: s,
              onDismiss: u,
              ...c
            } = e,
            h = f.useContext(j),
            [p, v] = f.useState(null),
            x =
              null !== (r = null == p ? void 0 : p.ownerDocument) && void 0 !== r
                ? r
                : null === (n = globalThis) || void 0 === n
                  ? void 0
                  : n.document,
            [, b] = f.useState({}),
            w = (0, g.e)(t, (e) => v(e)),
            k = Array.from(h.layers),
            [S] = [...h.layersWithOutsidePointerEventsDisabled].slice(-1),
            C = k.indexOf(S),
            T = p ? k.indexOf(p) : -1,
            P = h.layersWithOutsidePointerEventsDisabled.size > 0,
            A = T >= C,
            M = (function (e) {
              var t;
              let n =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : null === (t = globalThis) || void 0 === t
                      ? void 0
                      : t.document,
                r = I(e),
                i = f.useRef(!1),
                o = f.useRef(() => {});
              return (
                f.useEffect(() => {
                  let e = (e) => {
                      if (e.target && !i.current) {
                        let t = function () {
                            N("dismissableLayer.pointerDownOutside", r, i, { discrete: !0 });
                          },
                          i = { originalEvent: e };
                        "touch" === e.pointerType
                          ? (n.removeEventListener("click", o.current),
                            (o.current = t),
                            n.addEventListener("click", o.current, { once: !0 }))
                          : t();
                      } else n.removeEventListener("click", o.current);
                      i.current = !1;
                    },
                    t = window.setTimeout(() => {
                      n.addEventListener("pointerdown", e);
                    }, 0);
                  return () => {
                    (window.clearTimeout(t),
                      n.removeEventListener("pointerdown", e),
                      n.removeEventListener("click", o.current));
                  };
                }, [n, r]),
                { onPointerDownCapture: () => (i.current = !0) }
              );
            })((e) => {
              let t = e.target,
                n = [...h.branches].some((e) => e.contains(t));
              !A ||
                n ||
                (null == l || l(e), null == s || s(e), e.defaultPrevented || null == u || u());
            }, x),
            D = (function (e) {
              var t;
              let n =
                  arguments.length > 1 && void 0 !== arguments[1]
                    ? arguments[1]
                    : null === (t = globalThis) || void 0 === t
                      ? void 0
                      : t.document,
                r = I(e),
                i = f.useRef(!1);
              return (
                f.useEffect(() => {
                  let e = (e) => {
                    e.target &&
                      !i.current &&
                      N("dismissableLayer.focusOutside", r, { originalEvent: e }, { discrete: !1 });
                  };
                  return (
                    n.addEventListener("focusin", e), () => n.removeEventListener("focusin", e)
                  );
                }, [n, r]),
                { onFocusCapture: () => (i.current = !0), onBlurCapture: () => (i.current = !1) }
              );
            })((e) => {
              let t = e.target;
              [...h.branches].some((e) => e.contains(t)) ||
                (null == a || a(e), null == s || s(e), e.defaultPrevented || null == u || u());
            }, x);
          return (
            !(function (e, t = globalThis?.document) {
              let n = I(e);
              f.useEffect(() => {
                let e = (e) => {
                  "Escape" === e.key && n(e);
                };
                return (
                  t.addEventListener("keydown", e, { capture: !0 }),
                  () => t.removeEventListener("keydown", e, { capture: !0 })
                );
              }, [n, t]);
            })((e) => {
              T !== h.layers.size - 1 ||
                (null == o || o(e), !e.defaultPrevented && u && (e.preventDefault(), u()));
            }, x),
            f.useEffect(() => {
              if (p)
                return (
                  i &&
                    (0 === h.layersWithOutsidePointerEventsDisabled.size &&
                      ((d = x.body.style.pointerEvents), (x.body.style.pointerEvents = "none")),
                    h.layersWithOutsidePointerEventsDisabled.add(p)),
                  h.layers.add(p),
                  V(),
                  () => {
                    i &&
                      1 === h.layersWithOutsidePointerEventsDisabled.size &&
                      (x.body.style.pointerEvents = d);
                  }
                );
            }, [p, x, i, h]),
            f.useEffect(
              () => () => {
                p && (h.layers.delete(p), h.layersWithOutsidePointerEventsDisabled.delete(p), V());
              },
              [p, h],
            ),
            f.useEffect(() => {
              let e = () => b({});
              return (document.addEventListener(O, e), () => document.removeEventListener(O, e));
            }, []),
            (0, y.jsx)(E.div, {
              ...c,
              ref: w,
              style: { pointerEvents: P ? (A ? "auto" : "none") : void 0, ...e.style },
              onFocusCapture: m(e.onFocusCapture, D.onFocusCapture),
              onBlurCapture: m(e.onBlurCapture, D.onBlurCapture),
              onPointerDownCapture: m(e.onPointerDownCapture, M.onPointerDownCapture),
            })
          );
        });
      function V() {
        let e = new CustomEvent(O);
        document.dispatchEvent(e);
      }
      function N(e, t, n, r) {
        let { discrete: i } = r,
          o = n.originalEvent.target,
          l = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
        (t && o.addEventListener(e, t, { once: !0 }), i ? T(o, l) : o.dispatchEvent(l));
      }
      ((F.displayName = "DismissableLayer"),
        (f.forwardRef((e, t) => {
          let n = f.useContext(j),
            r = f.useRef(null),
            i = (0, g.e)(t, r);
          return (
            f.useEffect(() => {
              let e = r.current;
              if (e)
                return (
                  n.branches.add(e),
                  () => {
                    n.branches.delete(e);
                  }
                );
            }, [n.branches]),
            (0, y.jsx)(E.div, { ...e, ref: i })
          );
        }).displayName = "DismissableLayerBranch"));
      var z = 0;
      function B() {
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
      var _ = "focusScope.autoFocusOnMount",
        U = "focusScope.autoFocusOnUnmount",
        H = { bubbles: !1, cancelable: !0 },
        W = f.forwardRef((e, t) => {
          let {
              loop: n = !1,
              trapped: r = !1,
              onMountAutoFocus: i,
              onUnmountAutoFocus: o,
              ...l
            } = e,
            [a, s] = f.useState(null),
            u = I(i),
            c = I(o),
            d = f.useRef(null),
            h = (0, g.e)(t, (e) => s(e)),
            p = f.useRef({
              paused: !1,
              pause() {
                this.paused = !0;
              },
              resume() {
                this.paused = !1;
              },
            }).current;
          (f.useEffect(() => {
            if (r) {
              let e = function (e) {
                  if (p.paused || !a) return;
                  let t = e.target;
                  a.contains(t) ? (d.current = t) : Z(d.current, { select: !0 });
                },
                t = function (e) {
                  if (p.paused || !a) return;
                  let t = e.relatedTarget;
                  null === t || a.contains(t) || Z(d.current, { select: !0 });
                };
              (document.addEventListener("focusin", e), document.addEventListener("focusout", t));
              let n = new MutationObserver(function (e) {
                if (document.activeElement === document.body)
                  for (let t of e) t.removedNodes.length > 0 && Z(a);
              });
              return (
                a && n.observe(a, { childList: !0, subtree: !0 }),
                () => {
                  (document.removeEventListener("focusin", e),
                    document.removeEventListener("focusout", t),
                    n.disconnect());
                }
              );
            }
          }, [r, a, p.paused]),
            f.useEffect(() => {
              if (a) {
                Y.add(p);
                let e = document.activeElement;
                if (!a.contains(e)) {
                  let t = new CustomEvent(_, H);
                  (a.addEventListener(_, u),
                    a.dispatchEvent(t),
                    t.defaultPrevented ||
                      ((function (e) {
                        let { select: t = !1 } =
                            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                          n = document.activeElement;
                        for (let r of e)
                          if ((Z(r, { select: t }), document.activeElement !== n)) return;
                      })(
                        $(a).filter((e) => "A" !== e.tagName),
                        { select: !0 },
                      ),
                      document.activeElement === e && Z(a)));
                }
                return () => {
                  (a.removeEventListener(_, u),
                    setTimeout(() => {
                      let t = new CustomEvent(U, H);
                      (a.addEventListener(U, c),
                        a.dispatchEvent(t),
                        t.defaultPrevented || Z(null != e ? e : document.body, { select: !0 }),
                        a.removeEventListener(U, c),
                        Y.remove(p));
                    }, 0));
                };
              }
            }, [a, u, c, p]));
          let m = f.useCallback(
            (e) => {
              if ((!n && !r) || p.paused) return;
              let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
                i = document.activeElement;
              if (t && i) {
                let t = e.currentTarget,
                  [r, o] = (function (e) {
                    let t = $(e);
                    return [q(t, e), q(t.reverse(), e)];
                  })(t);
                r && o
                  ? e.shiftKey || i !== o
                    ? e.shiftKey && i === r && (e.preventDefault(), n && Z(o, { select: !0 }))
                    : (e.preventDefault(), n && Z(r, { select: !0 }))
                  : i === t && e.preventDefault();
              }
            },
            [n, r, p.paused],
          );
          return (0, y.jsx)(E.div, { tabIndex: -1, ...l, ref: h, onKeyDown: m });
        });
      function $(e) {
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
      function q(e, t) {
        for (let n of e)
          if (
            !(function (e, t) {
              let { upTo: n } = t;
              if ("hidden" === getComputedStyle(e).visibility) return !0;
              for (; e && (void 0 === n || e !== n); ) {
                if ("none" === getComputedStyle(e).display) return !0;
                e = e.parentElement;
              }
              return !1;
            })(n, { upTo: t })
          )
            return n;
      }
      function Z(e) {
        let { select: t = !1 } =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (e && e.focus) {
          var n;
          let r = document.activeElement;
          (e.focus({ preventScroll: !0 }),
            e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select());
        }
      }
      W.displayName = "FocusScope";
      var Y =
        ((i = []),
        {
          add(e) {
            let t = i[0];
            (e !== t && (null == t || t.pause()), (i = K(i, e)).unshift(e));
          },
          remove(e) {
            var t;
            null === (t = (i = K(i, e))[0]) || void 0 === t || t.resume();
          },
        });
      function K(e, t) {
        let n = [...e],
          r = n.indexOf(t);
        return (-1 !== r && n.splice(r, 1), n);
      }
      var X = p[" useId ".trim().toString()] || (() => void 0),
        G = 0;
      function Q(e) {
        let [t, n] = f.useState(X());
        return (
          x(() => {
            e || n((e) => e ?? String(G++));
          }, [e]),
          e || (t ? `radix-${t}` : "")
        );
      }
      let J = ["top", "right", "bottom", "left"],
        ee = Math.min,
        et = Math.max,
        en = Math.round,
        er = Math.floor,
        ei = (e) => ({ x: e, y: e }),
        eo = { left: "right", right: "left", bottom: "top", top: "bottom" };
      function el(e, t) {
        return "function" == typeof e ? e(t) : e;
      }
      function ea(e) {
        return e.split("-")[0];
      }
      function es(e) {
        return e.split("-")[1];
      }
      function eu(e) {
        return "x" === e ? "y" : "x";
      }
      function ec(e) {
        return "y" === e ? "height" : "width";
      }
      function ed(e) {
        let t = e[0];
        return "t" === t || "b" === t ? "y" : "x";
      }
      function eh(e) {
        return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
      }
      let ef = ["left", "right"],
        ep = ["right", "left"],
        em = ["top", "bottom"],
        eg = ["bottom", "top"];
      function ey(e) {
        let t = ea(e);
        return eo[t] + e.slice(t.length);
      }
      function ev(e) {
        return "number" != typeof e
          ? { top: 0, right: 0, bottom: 0, left: 0, ...e }
          : { top: e, right: e, bottom: e, left: e };
      }
      function ex(e) {
        let { x: t, y: n, width: r, height: i } = e;
        return { width: r, height: i, top: n, left: t, right: t + r, bottom: n + i, x: t, y: n };
      }
      function eb(e, t, n) {
        let r,
          { reference: i, floating: o } = e,
          l = ed(t),
          a = eu(ed(t)),
          s = ec(a),
          u = ea(t),
          c = "y" === l,
          d = i.x + i.width / 2 - o.width / 2,
          h = i.y + i.height / 2 - o.height / 2,
          f = i[s] / 2 - o[s] / 2;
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
        switch (es(t)) {
          case "start":
            r[a] -= f * (n && c ? -1 : 1);
            break;
          case "end":
            r[a] += f * (n && c ? -1 : 1);
        }
        return r;
      }
      async function ew(e, t) {
        var n;
        void 0 === t && (t = {});
        let { x: r, y: i, platform: o, rects: l, elements: a, strategy: s } = e,
          {
            boundary: u = "clippingAncestors",
            rootBoundary: c = "viewport",
            elementContext: d = "floating",
            altBoundary: h = !1,
            padding: f = 0,
          } = el(t, e),
          p = ev(f),
          m = a[h ? ("floating" === d ? "reference" : "floating") : d],
          g = ex(
            await o.getClippingRect({
              element:
                null == (n = await (null == o.isElement ? void 0 : o.isElement(m))) || n
                  ? m
                  : m.contextElement ||
                    (await (null == o.getDocumentElement
                      ? void 0
                      : o.getDocumentElement(a.floating))),
              boundary: u,
              rootBoundary: c,
              strategy: s,
            }),
          ),
          y =
            "floating" === d
              ? { x: r, y: i, width: l.floating.width, height: l.floating.height }
              : l.reference,
          v = await (null == o.getOffsetParent ? void 0 : o.getOffsetParent(a.floating)),
          x = ((await (null == o.isElement ? void 0 : o.isElement(v))) &&
            (await (null == o.getScale ? void 0 : o.getScale(v)))) || { x: 1, y: 1 },
          b = ex(
            o.convertOffsetParentRelativeRectToViewportRelativeRect
              ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
                  elements: a,
                  rect: y,
                  offsetParent: v,
                  strategy: s,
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
      let ek = async (e, t, n) => {
        let {
            placement: r = "bottom",
            strategy: i = "absolute",
            middleware: o = [],
            platform: l,
          } = n,
          a = l.detectOverflow ? l : { ...l, detectOverflow: ew },
          s = await (null == l.isRTL ? void 0 : l.isRTL(t)),
          u = await l.getElementRects({ reference: e, floating: t, strategy: i }),
          { x: c, y: d } = eb(u, r, s),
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
              platform: a,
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
                      ? await l.getElementRects({ reference: e, floating: t, strategy: i })
                      : w.rects),
                ({ x: c, y: d } = eb(u, h, s))),
              (n = -1)));
        }
        return { x: c, y: d, placement: h, strategy: i, middlewareData: p };
      };
      function eS(e, t) {
        return {
          top: e.top - t.height,
          right: e.right - t.width,
          bottom: e.bottom - t.height,
          left: e.left - t.width,
        };
      }
      function eC(e) {
        return J.some((t) => e[t] >= 0);
      }
      let eE = new Set(["left", "top"]);
      async function eT(e, t) {
        let { placement: n, platform: r, elements: i } = e,
          o = await (null == r.isRTL ? void 0 : r.isRTL(i.floating)),
          l = ea(n),
          a = es(n),
          s = "y" === ed(n),
          u = eE.has(l) ? -1 : 1,
          c = o && s ? -1 : 1,
          d = el(t, e),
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
          a && "number" == typeof p && (f = "end" === a ? -1 * p : p),
          s ? { x: f * c, y: h * u } : { x: h * u, y: f * c }
        );
      }
      function eP() {
        return "undefined" != typeof window;
      }
      function eA(e) {
        return eR(e) ? (e.nodeName || "").toLowerCase() : "#document";
      }
      function eM(e) {
        var t;
        return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
      }
      function eD(e) {
        var t;
        return null == (t = (eR(e) ? e.ownerDocument : e.document) || window.document)
          ? void 0
          : t.documentElement;
      }
      function eR(e) {
        return !!eP() && (e instanceof Node || e instanceof eM(e).Node);
      }
      function eL(e) {
        return !!eP() && (e instanceof Element || e instanceof eM(e).Element);
      }
      function eI(e) {
        return !!eP() && (e instanceof HTMLElement || e instanceof eM(e).HTMLElement);
      }
      function eO(e) {
        return (
          !!eP() &&
          "undefined" != typeof ShadowRoot &&
          (e instanceof ShadowRoot || e instanceof eM(e).ShadowRoot)
        );
      }
      function ej(e) {
        let { overflow: t, overflowX: n, overflowY: r, display: i } = eH(e);
        return (
          /auto|scroll|overlay|hidden|clip/.test(t + r + n) && "inline" !== i && "contents" !== i
        );
      }
      function eF(e) {
        try {
          if (e.matches(":popover-open")) return !0;
        } catch (e) {}
        try {
          return e.matches(":modal");
        } catch (e) {
          return !1;
        }
      }
      let eV = /transform|translate|scale|rotate|perspective|filter/,
        eN = /paint|layout|strict|content/,
        ez = (e) => !!e && "none" !== e;
      function eB(e) {
        let t = eL(e) ? eH(e) : e;
        return (
          ez(t.transform) ||
          ez(t.translate) ||
          ez(t.scale) ||
          ez(t.rotate) ||
          ez(t.perspective) ||
          (!e_() && (ez(t.backdropFilter) || ez(t.filter))) ||
          eV.test(t.willChange || "") ||
          eN.test(t.contain || "")
        );
      }
      function e_() {
        return (
          null == r &&
            (r =
              "undefined" != typeof CSS &&
              CSS.supports &&
              CSS.supports("-webkit-backdrop-filter", "none")),
          r
        );
      }
      function eU(e) {
        return /^(html|body|#document)$/.test(eA(e));
      }
      function eH(e) {
        return eM(e).getComputedStyle(e);
      }
      function eW(e) {
        return eL(e)
          ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
          : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
      }
      function e$(e) {
        if ("html" === eA(e)) return e;
        let t = e.assignedSlot || e.parentNode || (eO(e) && e.host) || eD(e);
        return eO(t) ? t.host : t;
      }
      function eq(e, t, n) {
        var r;
        (void 0 === t && (t = []), void 0 === n && (n = !0));
        let i = (function e(t) {
            let n = e$(t);
            return eU(n)
              ? t.ownerDocument
                ? t.ownerDocument.body
                : t.body
              : eI(n) && ej(n)
                ? n
                : e(n);
          })(e),
          o = i === (null == (r = e.ownerDocument) ? void 0 : r.body),
          l = eM(i);
        if (!o) return t.concat(i, eq(i, [], n));
        {
          let e = eZ(l);
          return t.concat(l, l.visualViewport || [], ej(i) ? i : [], e && n ? eq(e) : []);
        }
      }
      function eZ(e) {
        return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
      }
      function eY(e) {
        let t = eH(e),
          n = parseFloat(t.width) || 0,
          r = parseFloat(t.height) || 0,
          i = eI(e),
          o = i ? e.offsetWidth : n,
          l = i ? e.offsetHeight : r,
          a = en(n) !== o || en(r) !== l;
        return (a && ((n = o), (r = l)), { width: n, height: r, $: a });
      }
      function eK(e) {
        return eL(e) ? e : e.contextElement;
      }
      function eX(e) {
        let t = eK(e);
        if (!eI(t)) return ei(1);
        let n = t.getBoundingClientRect(),
          { width: r, height: i, $: o } = eY(t),
          l = (o ? en(n.width) : n.width) / r,
          a = (o ? en(n.height) : n.height) / i;
        return (
          (l && Number.isFinite(l)) || (l = 1), (a && Number.isFinite(a)) || (a = 1), { x: l, y: a }
        );
      }
      let eG = ei(0);
      function eQ(e) {
        let t = eM(e);
        return e_() && t.visualViewport
          ? { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop }
          : eG;
      }
      function eJ(e, t, n, r) {
        var i;
        (void 0 === t && (t = !1), void 0 === n && (n = !1));
        let o = e.getBoundingClientRect(),
          l = eK(e),
          a = ei(1);
        t && (r ? eL(r) && (a = eX(r)) : (a = eX(e)));
        let s = (void 0 === (i = n) && (i = !1), r && (!i || r === eM(l)) && i) ? eQ(l) : ei(0),
          u = (o.left + s.x) / a.x,
          c = (o.top + s.y) / a.y,
          d = o.width / a.x,
          h = o.height / a.y;
        if (l) {
          let e = eM(l),
            t = r && eL(r) ? eM(r) : r,
            n = e,
            i = eZ(n);
          for (; i && r && t !== n; ) {
            let e = eX(i),
              t = i.getBoundingClientRect(),
              r = eH(i),
              o = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x,
              l = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
            ((u *= e.x),
              (c *= e.y),
              (d *= e.x),
              (h *= e.y),
              (u += o),
              (c += l),
              (i = eZ((n = eM(i)))));
          }
        }
        return ex({ width: d, height: h, x: u, y: c });
      }
      function e0(e, t) {
        let n = eW(e).scrollLeft;
        return t ? t.left + n : eJ(eD(e)).left + n;
      }
      function e1(e, t) {
        let n = e.getBoundingClientRect();
        return { x: n.left + t.scrollLeft - e0(e, n), y: n.top + t.scrollTop };
      }
      function e2(e, t, n) {
        let r;
        if ("viewport" === t)
          r = (function (e, t) {
            let n = eM(e),
              r = eD(e),
              i = n.visualViewport,
              o = r.clientWidth,
              l = r.clientHeight,
              a = 0,
              s = 0;
            if (i) {
              ((o = i.width), (l = i.height));
              let e = e_();
              (!e || (e && "fixed" === t)) && ((a = i.offsetLeft), (s = i.offsetTop));
            }
            let u = e0(r);
            if (u <= 0) {
              let e = r.ownerDocument,
                t = e.body,
                n = getComputedStyle(t),
                i =
                  ("CSS1Compat" === e.compatMode &&
                    parseFloat(n.marginLeft) + parseFloat(n.marginRight)) ||
                  0,
                l = Math.abs(r.clientWidth - t.clientWidth - i);
              l <= 25 && (o -= l);
            } else u <= 25 && (o += u);
            return { width: o, height: l, x: a, y: s };
          })(e, n);
        else if ("document" === t)
          r = (function (e) {
            let t = eD(e),
              n = eW(e),
              r = e.ownerDocument.body,
              i = et(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
              o = et(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight),
              l = -n.scrollLeft + e0(e),
              a = -n.scrollTop;
            return (
              "rtl" === eH(r).direction && (l += et(t.clientWidth, r.clientWidth) - i),
              { width: i, height: o, x: l, y: a }
            );
          })(eD(e));
        else if (eL(t))
          r = (function (e, t) {
            let n = eJ(e, !0, "fixed" === t),
              r = n.top + e.clientTop,
              i = n.left + e.clientLeft,
              o = eI(e) ? eX(e) : ei(1),
              l = e.clientWidth * o.x;
            return { width: l, height: e.clientHeight * o.y, x: i * o.x, y: r * o.y };
          })(t, n);
        else {
          let n = eQ(e);
          r = { x: t.x - n.x, y: t.y - n.y, width: t.width, height: t.height };
        }
        return ex(r);
      }
      function e4(e) {
        return "static" === eH(e).position;
      }
      function e5(e, t) {
        if (!eI(e) || "fixed" === eH(e).position) return null;
        if (t) return t(e);
        let n = e.offsetParent;
        return (eD(e) === n && (n = n.ownerDocument.body), n);
      }
      function e3(e, t) {
        var n;
        let r = eM(e);
        if (eF(e)) return r;
        if (!eI(e)) {
          let t = e$(e);
          for (; t && !eU(t); ) {
            if (eL(t) && !e4(t)) return t;
            t = e$(t);
          }
          return r;
        }
        let i = e5(e, t);
        for (; i && ((n = i), /^(table|td|th)$/.test(eA(n))) && e4(i); ) i = e5(i, t);
        return i && eU(i) && e4(i) && !eB(i)
          ? r
          : i ||
              (function (e) {
                let t = e$(e);
                for (; eI(t) && !eU(t); ) {
                  if (eB(t)) return t;
                  if (eF(t)) break;
                  t = e$(t);
                }
                return null;
              })(e) ||
              r;
      }
      let e9 = async function (e) {
          let t = this.getOffsetParent || e3,
            n = this.getDimensions,
            r = await n(e.floating);
          return {
            reference: (function (e, t, n) {
              let r = eI(t),
                i = eD(t),
                o = "fixed" === n,
                l = eJ(e, !0, o, t),
                a = { scrollLeft: 0, scrollTop: 0 },
                s = ei(0);
              if (r || (!r && !o)) {
                if ((("body" !== eA(t) || ej(i)) && (a = eW(t)), r)) {
                  let e = eJ(t, !0, o, t);
                  ((s.x = e.x + t.clientLeft), (s.y = e.y + t.clientTop));
                } else i && (s.x = e0(i));
              }
              o && !r && i && (s.x = e0(i));
              let u = !i || r || o ? ei(0) : e1(i, a);
              return {
                x: l.left + a.scrollLeft - s.x - u.x,
                y: l.top + a.scrollTop - s.y - u.y,
                width: l.width,
                height: l.height,
              };
            })(e.reference, await t(e.floating), e.strategy),
            floating: { x: 0, y: 0, width: r.width, height: r.height },
          };
        },
        e6 = {
          convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
            let { elements: t, rect: n, offsetParent: r, strategy: i } = e,
              o = "fixed" === i,
              l = eD(r),
              a = !!t && eF(t.floating);
            if (r === l || (a && o)) return n;
            let s = { scrollLeft: 0, scrollTop: 0 },
              u = ei(1),
              c = ei(0),
              d = eI(r);
            if ((d || (!d && !o)) && (("body" !== eA(r) || ej(l)) && (s = eW(r)), d)) {
              let e = eJ(r);
              ((u = eX(r)), (c.x = e.x + r.clientLeft), (c.y = e.y + r.clientTop));
            }
            let h = !l || d || o ? ei(0) : e1(l, s);
            return {
              width: n.width * u.x,
              height: n.height * u.y,
              x: n.x * u.x - s.scrollLeft * u.x + c.x + h.x,
              y: n.y * u.y - s.scrollTop * u.y + c.y + h.y,
            };
          },
          getDocumentElement: eD,
          getClippingRect: function (e) {
            let { element: t, boundary: n, rootBoundary: r, strategy: i } = e,
              o = [
                ...("clippingAncestors" === n
                  ? eF(t)
                    ? []
                    : (function (e, t) {
                        let n = t.get(e);
                        if (n) return n;
                        let r = eq(e, [], !1).filter((e) => eL(e) && "body" !== eA(e)),
                          i = null,
                          o = "fixed" === eH(e).position,
                          l = o ? e$(e) : e;
                        for (; eL(l) && !eU(l); ) {
                          let t = eH(l),
                            n = eB(l);
                          (n || "fixed" !== t.position || (i = null),
                            (
                              o
                                ? n || i
                                : !(
                                    (!n &&
                                      "static" === t.position &&
                                      i &&
                                      ("absolute" === i.position || "fixed" === i.position)) ||
                                    (ej(l) &&
                                      !n &&
                                      (function e(t, n) {
                                        let r = e$(t);
                                        return (
                                          !(r === n || !eL(r) || eU(r)) &&
                                          ("fixed" === eH(r).position || e(r, n))
                                        );
                                      })(e, l))
                                  )
                            )
                              ? (i = t)
                              : (r = r.filter((e) => e !== l)),
                            (l = e$(l)));
                        }
                        return (t.set(e, r), r);
                      })(t, this._c)
                  : [].concat(n)),
                r,
              ],
              l = e2(t, o[0], i),
              a = l.top,
              s = l.right,
              u = l.bottom,
              c = l.left;
            for (let e = 1; e < o.length; e++) {
              let n = e2(t, o[e], i);
              ((a = et(n.top, a)),
                (s = ee(n.right, s)),
                (u = ee(n.bottom, u)),
                (c = et(n.left, c)));
            }
            return { width: s - c, height: u - a, x: c, y: a };
          },
          getOffsetParent: e3,
          getElementRects: e9,
          getClientRects: function (e) {
            return Array.from(e.getClientRects());
          },
          getDimensions: function (e) {
            let { width: t, height: n } = eY(e);
            return { width: t, height: n };
          },
          getScale: eX,
          isElement: eL,
          isRTL: function (e) {
            return "rtl" === eH(e).direction;
          },
        };
      function e7(e, t) {
        return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
      }
      let e8 = (e) => ({
          name: "arrow",
          options: e,
          async fn(t) {
            let {
                x: n,
                y: r,
                placement: i,
                rects: o,
                platform: l,
                elements: a,
                middlewareData: s,
              } = t,
              { element: u, padding: c = 0 } = el(e, t) || {};
            if (null == u) return {};
            let d = ev(c),
              h = { x: n, y: r },
              f = eu(ed(i)),
              p = ec(f),
              m = await l.getDimensions(u),
              g = "y" === f,
              y = g ? "clientHeight" : "clientWidth",
              v = o.reference[p] + o.reference[f] - h[f] - o.floating[p],
              x = h[f] - o.reference[f],
              b = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(u)),
              w = b ? b[y] : 0;
            (w && (await (null == l.isElement ? void 0 : l.isElement(b)))) ||
              (w = a.floating[y] || o.floating[p]);
            let k = w / 2 - m[p] / 2 - 1,
              S = ee(d[g ? "top" : "left"], k),
              C = ee(d[g ? "bottom" : "right"], k),
              E = w - m[p] - C,
              T = w / 2 - m[p] / 2 + (v / 2 - x / 2),
              P = et(S, ee(T, E)),
              A =
                !s.arrow &&
                null != es(i) &&
                T !== P &&
                o.reference[p] / 2 - (T < S ? S : C) - m[p] / 2 < 0,
              M = A ? (T < S ? T - S : T - E) : 0;
            return {
              [f]: h[f] + M,
              data: { [f]: P, centerOffset: T - P - M, ...(A && { alignmentOffset: M }) },
              reset: A,
            };
          },
        }),
        te = (e, t, n) => {
          let r = new Map(),
            i = { platform: e6, ...n },
            o = { ...i.platform, _c: r };
          return ek(e, t, { ...i, platform: o });
        };
      var tt = "undefined" != typeof document ? f.useLayoutEffect : function () {};
      function tn(e, t) {
        let n, r, i;
        if (e === t) return !0;
        if (typeof e != typeof t) return !1;
        if ("function" == typeof e && e.toString() === t.toString()) return !0;
        if (e && t && "object" == typeof e) {
          if (Array.isArray(e)) {
            if ((n = e.length) !== t.length) return !1;
            for (r = n; 0 != r--; ) if (!tn(e[r], t[r])) return !1;
            return !0;
          }
          if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
          for (r = n; 0 != r--; ) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
          for (r = n; 0 != r--; ) {
            let n = i[r];
            if (("_owner" !== n || !e.$$typeof) && !tn(e[n], t[n])) return !1;
          }
          return !0;
        }
        return e != e && t != t;
      }
      function tr(e) {
        return "undefined" == typeof window
          ? 1
          : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
      }
      function ti(e, t) {
        let n = tr(e);
        return Math.round(t * n) / n;
      }
      function to(e) {
        let t = f.useRef(e);
        return (
          tt(() => {
            t.current = e;
          }),
          t
        );
      }
      let tl = (e) => ({
          name: "arrow",
          options: e,
          fn(t) {
            let { element: n, padding: r } = "function" == typeof e ? e(t) : e;
            return n && {}.hasOwnProperty.call(n, "current")
              ? null != n.current
                ? e8({ element: n.current, padding: r }).fn(t)
                : {}
              : n
                ? e8({ element: n, padding: r }).fn(t)
                : {};
          },
        }),
        ta = (e, t) => {
          var n;
          let r =
            (void 0 === (n = e) && (n = 0),
            {
              name: "offset",
              options: n,
              async fn(e) {
                var t, r;
                let { x: i, y: o, placement: l, middlewareData: a } = e,
                  s = await eT(e, n);
                return l === (null == (t = a.offset) ? void 0 : t.placement) &&
                  null != (r = a.arrow) &&
                  r.alignmentOffset
                  ? {}
                  : { x: i + s.x, y: o + s.y, data: { ...s, placement: l } };
              },
            });
          return { name: r.name, fn: r.fn, options: [e, t] };
        },
        ts = (e, t) => {
          var n;
          let r =
            (void 0 === (n = e) && (n = {}),
            {
              name: "shift",
              options: n,
              async fn(e) {
                let { x: t, y: r, placement: i, platform: o } = e,
                  {
                    mainAxis: l = !0,
                    crossAxis: a = !1,
                    limiter: s = {
                      fn: (e) => {
                        let { x: t, y: n } = e;
                        return { x: t, y: n };
                      },
                    },
                    ...u
                  } = el(n, e),
                  c = { x: t, y: r },
                  d = await o.detectOverflow(e, u),
                  h = ed(ea(i)),
                  f = eu(h),
                  p = c[f],
                  m = c[h];
                if (l) {
                  let e = "y" === f ? "top" : "left",
                    t = "y" === f ? "bottom" : "right",
                    n = p + d[e],
                    r = p - d[t];
                  p = et(n, ee(p, r));
                }
                if (a) {
                  let e = "y" === h ? "top" : "left",
                    t = "y" === h ? "bottom" : "right",
                    n = m + d[e],
                    r = m - d[t];
                  m = et(n, ee(m, r));
                }
                let g = s.fn({ ...e, [f]: p, [h]: m });
                return { ...g, data: { x: g.x - t, y: g.y - r, enabled: { [f]: l, [h]: a } } };
              },
            });
          return { name: r.name, fn: r.fn, options: [e, t] };
        },
        tu = (e, t) => {
          var n;
          return {
            fn: (void 0 === (n = e) && (n = {}),
            {
              options: n,
              fn(e) {
                let { x: t, y: r, placement: i, rects: o, middlewareData: l } = e,
                  { offset: a = 0, mainAxis: s = !0, crossAxis: u = !0 } = el(n, e),
                  c = { x: t, y: r },
                  d = ed(i),
                  h = eu(d),
                  f = c[h],
                  p = c[d],
                  m = el(a, e),
                  g =
                    "number" == typeof m
                      ? { mainAxis: m, crossAxis: 0 }
                      : { mainAxis: 0, crossAxis: 0, ...m };
                if (s) {
                  let e = "y" === h ? "height" : "width",
                    t = o.reference[h] - o.floating[e] + g.mainAxis,
                    n = o.reference[h] + o.reference[e] - g.mainAxis;
                  f < t ? (f = t) : f > n && (f = n);
                }
                if (u) {
                  var y, v;
                  let e = "y" === h ? "width" : "height",
                    t = eE.has(ea(i)),
                    n =
                      o.reference[d] -
                      o.floating[e] +
                      ((t && (null == (y = l.offset) ? void 0 : y[d])) || 0) +
                      (t ? 0 : g.crossAxis),
                    r =
                      o.reference[d] +
                      o.reference[e] +
                      (t ? 0 : (null == (v = l.offset) ? void 0 : v[d]) || 0) -
                      (t ? g.crossAxis : 0);
                  p < n ? (p = n) : p > r && (p = r);
                }
                return { [h]: f, [d]: p };
              },
            }).fn,
            options: [e, t],
          };
        },
        tc = (e, t) => {
          var n;
          let r =
            (void 0 === (n = e) && (n = {}),
            {
              name: "flip",
              options: n,
              async fn(e) {
                var t, r, i, o, l;
                let {
                    placement: a,
                    middlewareData: s,
                    rects: u,
                    initialPlacement: c,
                    platform: d,
                    elements: h,
                  } = e,
                  {
                    mainAxis: f = !0,
                    crossAxis: p = !0,
                    fallbackPlacements: m,
                    fallbackStrategy: g = "bestFit",
                    fallbackAxisSideDirection: y = "none",
                    flipAlignment: v = !0,
                    ...x
                  } = el(n, e);
                if (null != (t = s.arrow) && t.alignmentOffset) return {};
                let b = ea(a),
                  w = ed(c),
                  k = ea(c) === c,
                  S = await (null == d.isRTL ? void 0 : d.isRTL(h.floating)),
                  C =
                    m ||
                    (k || !v
                      ? [ey(c)]
                      : (function (e) {
                          let t = ey(e);
                          return [eh(e), t, eh(t)];
                        })(c)),
                  E = "none" !== y;
                !m &&
                  E &&
                  C.push(
                    ...(function (e, t, n, r) {
                      let i = es(e),
                        o = (function (e, t, n) {
                          switch (e) {
                            case "top":
                            case "bottom":
                              if (n) return t ? ep : ef;
                              return t ? ef : ep;
                            case "left":
                            case "right":
                              return t ? em : eg;
                            default:
                              return [];
                          }
                        })(ea(e), "start" === n, r);
                      return (
                        i && ((o = o.map((e) => e + "-" + i)), t && (o = o.concat(o.map(eh)))), o
                      );
                    })(c, v, y, S),
                  );
                let T = [c, ...C],
                  P = await d.detectOverflow(e, x),
                  A = [],
                  M = (null == (r = s.flip) ? void 0 : r.overflows) || [];
                if ((f && A.push(P[b]), p)) {
                  let e = (function (e, t, n) {
                    void 0 === n && (n = !1);
                    let r = es(e),
                      i = eu(ed(e)),
                      o = ec(i),
                      l =
                        "x" === i
                          ? r === (n ? "end" : "start")
                            ? "right"
                            : "left"
                          : "start" === r
                            ? "bottom"
                            : "top";
                    return (t.reference[o] > t.floating[o] && (l = ey(l)), [l, ey(l)]);
                  })(a, u, S);
                  A.push(P[e[0]], P[e[1]]);
                }
                if (((M = [...M, { placement: a, overflows: A }]), !A.every((e) => e <= 0))) {
                  let e = ((null == (i = s.flip) ? void 0 : i.index) || 0) + 1,
                    t = T[e];
                  if (
                    t &&
                    (!("alignment" === p && w !== ed(t)) ||
                      M.every((e) => ed(e.placement) !== w || e.overflows[0] > 0))
                  )
                    return { data: { index: e, overflows: M }, reset: { placement: t } };
                  let n =
                    null ==
                    (o = M.filter((e) => e.overflows[0] <= 0).sort(
                      (e, t) => e.overflows[1] - t.overflows[1],
                    )[0])
                      ? void 0
                      : o.placement;
                  if (!n)
                    switch (g) {
                      case "bestFit": {
                        let e =
                          null ==
                          (l = M.filter((e) => {
                            if (E) {
                              let t = ed(e.placement);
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
                            : l[0];
                        e && (n = e);
                        break;
                      }
                      case "initialPlacement":
                        n = c;
                    }
                  if (a !== n) return { reset: { placement: n } };
                }
                return {};
              },
            });
          return { name: r.name, fn: r.fn, options: [e, t] };
        },
        td = (e, t) => {
          var n;
          let r =
            (void 0 === (n = e) && (n = {}),
            {
              name: "size",
              options: n,
              async fn(e) {
                var t, r;
                let i, o;
                let { placement: l, rects: a, platform: s, elements: u } = e,
                  { apply: c = () => {}, ...d } = el(n, e),
                  h = await s.detectOverflow(e, d),
                  f = ea(l),
                  p = es(l),
                  m = "y" === ed(l),
                  { width: g, height: y } = a.floating;
                "top" === f || "bottom" === f
                  ? ((i = f),
                    (o =
                      p ===
                      ((await (null == s.isRTL ? void 0 : s.isRTL(u.floating))) ? "start" : "end")
                        ? "left"
                        : "right"))
                  : ((o = f), (i = "end" === p ? "top" : "bottom"));
                let v = y - h.top - h.bottom,
                  x = g - h.left - h.right,
                  b = ee(y - h[i], v),
                  w = ee(g - h[o], x),
                  k = !e.middlewareData.shift,
                  S = b,
                  C = w;
                if (
                  (null != (t = e.middlewareData.shift) && t.enabled.x && (C = x),
                  null != (r = e.middlewareData.shift) && r.enabled.y && (S = v),
                  k && !p)
                ) {
                  let e = et(h.left, 0),
                    t = et(h.right, 0),
                    n = et(h.top, 0),
                    r = et(h.bottom, 0);
                  m
                    ? (C = g - 2 * (0 !== e || 0 !== t ? e + t : et(h.left, h.right)))
                    : (S = y - 2 * (0 !== n || 0 !== r ? n + r : et(h.top, h.bottom)));
                }
                await c({ ...e, availableWidth: C, availableHeight: S });
                let E = await s.getDimensions(u.floating);
                return g !== E.width || y !== E.height ? { reset: { rects: !0 } } : {};
              },
            });
          return { name: r.name, fn: r.fn, options: [e, t] };
        },
        th = (e, t) => {
          var n;
          let r =
            (void 0 === (n = e) && (n = {}),
            {
              name: "hide",
              options: n,
              async fn(e) {
                let { rects: t, platform: r } = e,
                  { strategy: i = "referenceHidden", ...o } = el(n, e);
                switch (i) {
                  case "referenceHidden": {
                    let n = eS(
                      await r.detectOverflow(e, { ...o, elementContext: "reference" }),
                      t.reference,
                    );
                    return { data: { referenceHiddenOffsets: n, referenceHidden: eC(n) } };
                  }
                  case "escaped": {
                    let n = eS(await r.detectOverflow(e, { ...o, altBoundary: !0 }), t.floating);
                    return { data: { escapedOffsets: n, escaped: eC(n) } };
                  }
                  default:
                    return {};
                }
              },
            });
          return { name: r.name, fn: r.fn, options: [e, t] };
        },
        tf = (e, t) => {
          let n = tl(e);
          return { name: n.name, fn: n.fn, options: [e, t] };
        };
      var tp = f.forwardRef((e, t) => {
        let { children: n, width: r = 10, height: i = 5, ...o } = e;
        return (0, y.jsx)(E.svg, {
          ...o,
          ref: t,
          width: r,
          height: i,
          viewBox: "0 0 30 10",
          preserveAspectRatio: "none",
          children: e.asChild ? n : (0, y.jsx)("polygon", { points: "0,0 30,0 15,10" }),
        });
      });
      tp.displayName = "Arrow";
      var tm = "Popper",
        [tg, ty] = v(tm),
        [tv, tx] = tg(tm),
        tb = (e) => {
          let { __scopePopper: t, children: n } = e,
            [r, i] = f.useState(null);
          return (0, y.jsx)(tv, { scope: t, anchor: r, onAnchorChange: i, children: n });
        };
      tb.displayName = tm;
      var tw = "PopperAnchor",
        tk = f.forwardRef((e, t) => {
          let { __scopePopper: n, virtualRef: r, ...i } = e,
            o = tx(tw, n),
            l = f.useRef(null),
            a = (0, g.e)(t, l),
            s = f.useRef(null);
          return (
            f.useEffect(() => {
              let e = s.current;
              ((s.current = (null == r ? void 0 : r.current) || l.current),
                e !== s.current && o.onAnchorChange(s.current));
            }),
            r ? null : (0, y.jsx)(E.div, { ...i, ref: a })
          );
        });
      tk.displayName = tw;
      var tS = "PopperContent",
        [tC, tE] = tg(tS),
        tT = f.forwardRef((e, t) => {
          var n, r, i, o, l, a, s, u;
          let {
              __scopePopper: c,
              side: d = "bottom",
              sideOffset: h = 0,
              align: p = "center",
              alignOffset: m = 0,
              arrowPadding: v = 0,
              avoidCollisions: b = !0,
              collisionBoundary: w = [],
              collisionPadding: S = 0,
              sticky: C = "partial",
              hideWhenDetached: T = !1,
              updatePositionStrategy: P = "optimized",
              onPlaced: A,
              ...M
            } = e,
            D = tx(tS, c),
            [R, L] = f.useState(null),
            O = (0, g.e)(t, (e) => L(e)),
            [j, F] = f.useState(null),
            V = (function (e) {
              let [t, n] = f.useState(void 0);
              return (
                x(() => {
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
            })(j),
            N = null !== (s = null == V ? void 0 : V.width) && void 0 !== s ? s : 0,
            z = null !== (u = null == V ? void 0 : V.height) && void 0 !== u ? u : 0,
            B = "number" == typeof S ? S : { top: 0, right: 0, bottom: 0, left: 0, ...S },
            _ = Array.isArray(w) ? w : [w],
            U = _.length > 0,
            H = { padding: B, boundary: _.filter(tD), altBoundary: U },
            {
              refs: W,
              floatingStyles: $,
              placement: q,
              isPositioned: Z,
              middlewareData: Y,
            } = (function (e) {
              void 0 === e && (e = {});
              let {
                  placement: t = "bottom",
                  strategy: n = "absolute",
                  middleware: r = [],
                  platform: i,
                  elements: { reference: o, floating: l } = {},
                  transform: a = !0,
                  whileElementsMounted: s,
                  open: u,
                } = e,
                [c, d] = f.useState({
                  x: 0,
                  y: 0,
                  strategy: n,
                  placement: t,
                  middlewareData: {},
                  isPositioned: !1,
                }),
                [h, p] = f.useState(r);
              tn(h, r) || p(r);
              let [m, g] = f.useState(null),
                [y, v] = f.useState(null),
                x = f.useCallback((e) => {
                  e !== C.current && ((C.current = e), g(e));
                }, []),
                b = f.useCallback((e) => {
                  e !== E.current && ((E.current = e), v(e));
                }, []),
                w = o || m,
                S = l || y,
                C = f.useRef(null),
                E = f.useRef(null),
                T = f.useRef(c),
                P = null != s,
                A = to(s),
                M = to(i),
                D = to(u),
                R = f.useCallback(() => {
                  if (!C.current || !E.current) return;
                  let e = { placement: t, strategy: n, middleware: h };
                  (M.current && (e.platform = M.current),
                    te(C.current, E.current, e).then((e) => {
                      let t = { ...e, isPositioned: !1 !== D.current };
                      L.current &&
                        !tn(T.current, t) &&
                        ((T.current = t),
                        k.flushSync(() => {
                          d(t);
                        }));
                    }));
                }, [h, t, n, M, D]);
              tt(() => {
                !1 === u &&
                  T.current.isPositioned &&
                  ((T.current.isPositioned = !1), d((e) => ({ ...e, isPositioned: !1 })));
              }, [u]);
              let L = f.useRef(!1);
              (tt(
                () => (
                  (L.current = !0),
                  () => {
                    L.current = !1;
                  }
                ),
                [],
              ),
                tt(() => {
                  if ((w && (C.current = w), S && (E.current = S), w && S)) {
                    if (A.current) return A.current(w, S, R);
                    R();
                  }
                }, [w, S, R, A, P]));
              let I = f.useMemo(
                  () => ({ reference: C, floating: E, setReference: x, setFloating: b }),
                  [x, b],
                ),
                O = f.useMemo(() => ({ reference: w, floating: S }), [w, S]),
                j = f.useMemo(() => {
                  let e = { position: n, left: 0, top: 0 };
                  if (!O.floating) return e;
                  let t = ti(O.floating, c.x),
                    r = ti(O.floating, c.y);
                  return a
                    ? {
                        ...e,
                        transform: "translate(" + t + "px, " + r + "px)",
                        ...(tr(O.floating) >= 1.5 && { willChange: "transform" }),
                      }
                    : { position: n, left: t, top: r };
                }, [n, a, O.floating, c.x, c.y]);
              return f.useMemo(
                () => ({ ...c, update: R, refs: I, elements: O, floatingStyles: j }),
                [c, R, I, O, j],
              );
            })({
              strategy: "fixed",
              placement: d + ("center" !== p ? "-" + p : ""),
              whileElementsMounted: function () {
                for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                return (function (e, t, n, r) {
                  let i;
                  void 0 === r && (r = {});
                  let {
                      ancestorScroll: o = !0,
                      ancestorResize: l = !0,
                      elementResize: a = "function" == typeof ResizeObserver,
                      layoutShift: s = "function" == typeof IntersectionObserver,
                      animationFrame: u = !1,
                    } = r,
                    c = eK(e),
                    d = o || l ? [...(c ? eq(c) : []), ...(t ? eq(t) : [])] : [];
                  d.forEach((e) => {
                    (o && e.addEventListener("scroll", n, { passive: !0 }),
                      l && e.addEventListener("resize", n));
                  });
                  let h =
                      c && s
                        ? (function (e, t) {
                            let n,
                              r = null,
                              i = eD(e);
                            function o() {
                              var e;
                              (clearTimeout(n), null == (e = r) || e.disconnect(), (r = null));
                            }
                            return (
                              !(function l(a, s) {
                                (void 0 === a && (a = !1), void 0 === s && (s = 1), o());
                                let u = e.getBoundingClientRect(),
                                  { left: c, top: d, width: h, height: f } = u;
                                if ((a || t(), !h || !f)) return;
                                let p = er(d),
                                  m = er(i.clientWidth - (c + h)),
                                  g = {
                                    rootMargin:
                                      -p +
                                      "px " +
                                      -m +
                                      "px " +
                                      -er(i.clientHeight - (d + f)) +
                                      "px " +
                                      -er(c) +
                                      "px",
                                    threshold: et(0, ee(1, s)) || 1,
                                  },
                                  y = !0;
                                function v(t) {
                                  let r = t[0].intersectionRatio;
                                  if (r !== s) {
                                    if (!y) return l();
                                    r
                                      ? l(!1, r)
                                      : (n = setTimeout(() => {
                                          l(!1, 1e-7);
                                        }, 1e3));
                                  }
                                  (1 !== r || e7(u, e.getBoundingClientRect()) || l(), (y = !1));
                                }
                                try {
                                  r = new IntersectionObserver(v, { ...g, root: i.ownerDocument });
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
                  a &&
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
                  let m = u ? eJ(e) : null;
                  return (
                    u &&
                      (function t() {
                        let r = eJ(e);
                        (m && !e7(m, r) && n(), (m = r), (i = requestAnimationFrame(t)));
                      })(),
                    n(),
                    () => {
                      var e;
                      (d.forEach((e) => {
                        (o && e.removeEventListener("scroll", n),
                          l && e.removeEventListener("resize", n));
                      }),
                        null == h || h(),
                        null == (e = p) || e.disconnect(),
                        (p = null),
                        u && cancelAnimationFrame(i));
                    }
                  );
                })(...t, { animationFrame: "always" === P });
              },
              elements: { reference: D.anchor },
              middleware: [
                ta({ mainAxis: h + z, alignmentAxis: m }),
                b &&
                  ts({
                    mainAxis: !0,
                    crossAxis: !1,
                    limiter: "partial" === C ? tu() : void 0,
                    ...H,
                  }),
                b && tc({ ...H }),
                td({
                  ...H,
                  apply: (e) => {
                    let { elements: t, rects: n, availableWidth: r, availableHeight: i } = e,
                      { width: o, height: l } = n.reference,
                      a = t.floating.style;
                    (a.setProperty("--radix-popper-available-width", "".concat(r, "px")),
                      a.setProperty("--radix-popper-available-height", "".concat(i, "px")),
                      a.setProperty("--radix-popper-anchor-width", "".concat(o, "px")),
                      a.setProperty("--radix-popper-anchor-height", "".concat(l, "px")));
                  },
                }),
                j && tf({ element: j, padding: v }),
                tR({ arrowWidth: N, arrowHeight: z }),
                T && th({ strategy: "referenceHidden", ...H }),
              ],
            }),
            [K, X] = tL(q),
            G = I(A);
          x(() => {
            Z && (null == G || G());
          }, [Z, G]);
          let Q = null === (n = Y.arrow) || void 0 === n ? void 0 : n.x,
            J = null === (r = Y.arrow) || void 0 === r ? void 0 : r.y,
            en = (null === (i = Y.arrow) || void 0 === i ? void 0 : i.centerOffset) !== 0,
            [ei, eo] = f.useState();
          return (
            x(() => {
              R && eo(window.getComputedStyle(R).zIndex);
            }, [R]),
            (0, y.jsx)("div", {
              ref: W.setFloating,
              "data-radix-popper-content-wrapper": "",
              style: {
                ...$,
                transform: Z ? $.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: ei,
                "--radix-popper-transform-origin": [
                  null === (o = Y.transformOrigin) || void 0 === o ? void 0 : o.x,
                  null === (l = Y.transformOrigin) || void 0 === l ? void 0 : l.y,
                ].join(" "),
                ...((null === (a = Y.hide) || void 0 === a ? void 0 : a.referenceHidden) && {
                  visibility: "hidden",
                  pointerEvents: "none",
                }),
              },
              dir: e.dir,
              children: (0, y.jsx)(tC, {
                scope: c,
                placedSide: K,
                onArrowChange: F,
                arrowX: Q,
                arrowY: J,
                shouldHideArrow: en,
                children: (0, y.jsx)(E.div, {
                  "data-side": K,
                  "data-align": X,
                  ...M,
                  ref: O,
                  style: { ...M.style, animation: Z ? void 0 : "none" },
                }),
              }),
            })
          );
        });
      tT.displayName = tS;
      var tP = "PopperArrow",
        tA = { top: "bottom", right: "left", bottom: "top", left: "right" },
        tM = f.forwardRef(function (e, t) {
          let { __scopePopper: n, ...r } = e,
            i = tE(tP, n),
            o = tA[i.placedSide];
          return (0, y.jsx)("span", {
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
            children: (0, y.jsx)(tp, { ...r, ref: t, style: { ...r.style, display: "block" } }),
          });
        });
      function tD(e) {
        return null !== e;
      }
      tM.displayName = tP;
      var tR = (e) => ({
        name: "transformOrigin",
        options: e,
        fn(t) {
          var n, r, i, o, l;
          let { placement: a, rects: s, middlewareData: u } = t,
            c = (null === (n = u.arrow) || void 0 === n ? void 0 : n.centerOffset) !== 0,
            d = c ? 0 : e.arrowWidth,
            h = c ? 0 : e.arrowHeight,
            [f, p] = tL(a),
            m = { start: "0%", center: "50%", end: "100%" }[p],
            g =
              (null !== (o = null === (r = u.arrow) || void 0 === r ? void 0 : r.x) && void 0 !== o
                ? o
                : 0) +
              d / 2,
            y =
              (null !== (l = null === (i = u.arrow) || void 0 === i ? void 0 : i.y) && void 0 !== l
                ? l
                : 0) +
              h / 2,
            v = "",
            x = "";
          return (
            "bottom" === f
              ? ((v = c ? m : "".concat(g, "px")), (x = "".concat(-h, "px")))
              : "top" === f
                ? ((v = c ? m : "".concat(g, "px")), (x = "".concat(s.floating.height + h, "px")))
                : "right" === f
                  ? ((v = "".concat(-h, "px")), (x = c ? m : "".concat(y, "px")))
                  : "left" === f &&
                    ((v = "".concat(s.floating.width + h, "px")), (x = c ? m : "".concat(y, "px"))),
            { data: { x: v, y: x } }
          );
        },
      });
      function tL(e) {
        let [t, n = "center"] = e.split("-");
        return [t, n];
      }
      var tI = f.forwardRef((e, t) => {
        var n, r;
        let { container: i, ...o } = e,
          [l, a] = f.useState(!1);
        x(() => a(!0), []);
        let s =
          i ||
          (l &&
            (null === (r = globalThis) || void 0 === r
              ? void 0
              : null === (n = r.document) || void 0 === n
                ? void 0
                : n.body));
        return s ? k.createPortal((0, y.jsx)(E.div, { ...o, ref: t }), s) : null;
      });
      tI.displayName = "Portal";
      var tO = (e) => {
        var t, n;
        let r, i;
        let { present: o, children: l } = e,
          a = (function (e) {
            var t, n;
            let [r, i] = f.useState(),
              o = f.useRef(null),
              l = f.useRef(e),
              a = f.useRef("none"),
              [s, u] =
                ((t = e ? "mounted" : "unmounted"),
                (n = {
                  mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
                  unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
                  unmounted: { MOUNT: "mounted" },
                }),
                f.useReducer((e, t) => {
                  let r = n[e][t];
                  return null != r ? r : e;
                }, t));
            return (
              f.useEffect(() => {
                let e = tj(o.current);
                a.current = "mounted" === s ? e : "none";
              }, [s]),
              x(() => {
                let t = o.current,
                  n = l.current;
                if (n !== e) {
                  let r = a.current,
                    i = tj(t);
                  (e
                    ? u("MOUNT")
                    : "none" === i || (null == t ? void 0 : t.display) === "none"
                      ? u("UNMOUNT")
                      : n && r !== i
                        ? u("ANIMATION_OUT")
                        : u("UNMOUNT"),
                    (l.current = e));
                }
              }, [e, u]),
              x(() => {
                if (r) {
                  var e;
                  let t;
                  let n = null !== (e = r.ownerDocument.defaultView) && void 0 !== e ? e : window,
                    i = (e) => {
                      let i = tj(o.current).includes(CSS.escape(e.animationName));
                      if (e.target === r && i && (u("ANIMATION_END"), !l.current)) {
                        let e = r.style.animationFillMode;
                        ((r.style.animationFillMode = "forwards"),
                          (t = n.setTimeout(() => {
                            "forwards" === r.style.animationFillMode &&
                              (r.style.animationFillMode = e);
                          })));
                      }
                    },
                    s = (e) => {
                      e.target === r && (a.current = tj(o.current));
                    };
                  return (
                    r.addEventListener("animationstart", s),
                    r.addEventListener("animationcancel", i),
                    r.addEventListener("animationend", i),
                    () => {
                      (n.clearTimeout(t),
                        r.removeEventListener("animationstart", s),
                        r.removeEventListener("animationcancel", i),
                        r.removeEventListener("animationend", i));
                    }
                  );
                }
                u("ANIMATION_END");
              }, [r, u]),
              {
                isPresent: ["mounted", "unmountSuspended"].includes(s),
                ref: f.useCallback((e) => {
                  ((o.current = e ? getComputedStyle(e) : null), i(e));
                }, []),
              }
            );
          })(o),
          s = "function" == typeof l ? l({ present: a.isPresent }) : f.Children.only(l),
          u = (0, g.e)(
            a.ref,
            (r =
              null === (t = Object.getOwnPropertyDescriptor(s.props, "ref")) || void 0 === t
                ? void 0
                : t.get) &&
              "isReactWarning" in r &&
              r.isReactWarning
              ? s.ref
              : (r =
                    null === (n = Object.getOwnPropertyDescriptor(s, "ref")) || void 0 === n
                      ? void 0
                      : n.get) &&
                  "isReactWarning" in r &&
                  r.isReactWarning
                ? s.props.ref
                : s.props.ref || s.ref,
          );
        return "function" == typeof l || a.isPresent ? f.cloneElement(s, { ref: u }) : null;
      };
      function tj(e) {
        return (null == e ? void 0 : e.animationName) || "none";
      }
      tO.displayName = "Presence";
      var tF = "rovingFocusGroup.onEntryFocus",
        tV = { bubbles: !1, cancelable: !0 },
        tN = "RovingFocusGroup",
        [tz, tB, t_] = D(tN),
        [tU, tH] = v(tN, [t_]),
        [tW, t$] = tU(tN),
        tq = f.forwardRef((e, t) =>
          (0, y.jsx)(tz.Provider, {
            scope: e.__scopeRovingFocusGroup,
            children: (0, y.jsx)(tz.Slot, {
              scope: e.__scopeRovingFocusGroup,
              children: (0, y.jsx)(tZ, { ...e, ref: t }),
            }),
          }),
        );
      tq.displayName = tN;
      var tZ = f.forwardRef((e, t) => {
          let {
              __scopeRovingFocusGroup: n,
              orientation: r,
              loop: i = !1,
              dir: o,
              currentTabStopId: l,
              defaultCurrentTabStopId: a,
              onCurrentTabStopIdChange: s,
              onEntryFocus: u,
              preventScrollOnEntryFocus: c = !1,
              ...d
            } = e,
            h = f.useRef(null),
            p = (0, g.e)(t, h),
            v = L(o),
            [x, b] = w({ prop: l, defaultProp: null != a ? a : null, onChange: s, caller: tN }),
            [k, S] = f.useState(!1),
            C = I(u),
            T = tB(n),
            P = f.useRef(!1),
            [A, M] = f.useState(0);
          return (
            f.useEffect(() => {
              let e = h.current;
              if (e) return (e.addEventListener(tF, C), () => e.removeEventListener(tF, C));
            }, [C]),
            (0, y.jsx)(tW, {
              scope: n,
              orientation: r,
              dir: v,
              loop: i,
              currentTabStopId: x,
              onItemFocus: f.useCallback((e) => b(e), [b]),
              onItemShiftTab: f.useCallback(() => S(!0), []),
              onFocusableItemAdd: f.useCallback(() => M((e) => e + 1), []),
              onFocusableItemRemove: f.useCallback(() => M((e) => e - 1), []),
              children: (0, y.jsx)(E.div, {
                tabIndex: k || 0 === A ? -1 : 0,
                "data-orientation": r,
                ...d,
                ref: p,
                style: { outline: "none", ...e.style },
                onMouseDown: m(e.onMouseDown, () => {
                  P.current = !0;
                }),
                onFocus: m(e.onFocus, (e) => {
                  let t = !P.current;
                  if (e.target === e.currentTarget && t && !k) {
                    let t = new CustomEvent(tF, tV);
                    if ((e.currentTarget.dispatchEvent(t), !t.defaultPrevented)) {
                      let e = T().filter((e) => e.focusable);
                      tG(
                        [e.find((e) => e.active), e.find((e) => e.id === x), ...e]
                          .filter(Boolean)
                          .map((e) => e.ref.current),
                        c,
                      );
                    }
                  }
                  P.current = !1;
                }),
                onBlur: m(e.onBlur, () => S(!1)),
              }),
            })
          );
        }),
        tY = "RovingFocusGroupItem",
        tK = f.forwardRef((e, t) => {
          let {
              __scopeRovingFocusGroup: n,
              focusable: r = !0,
              active: i = !1,
              tabStopId: o,
              children: l,
              ...a
            } = e,
            s = Q(),
            u = o || s,
            c = t$(tY, n),
            d = c.currentTabStopId === u,
            h = tB(n),
            { onFocusableItemAdd: p, onFocusableItemRemove: g, currentTabStopId: v } = c;
          return (
            f.useEffect(() => {
              if (r) return (p(), () => g());
            }, [r, p, g]),
            (0, y.jsx)(tz.ItemSlot, {
              scope: n,
              id: u,
              focusable: r,
              active: i,
              children: (0, y.jsx)(E.span, {
                tabIndex: d ? 0 : -1,
                "data-orientation": c.orientation,
                ...a,
                ref: t,
                onMouseDown: m(e.onMouseDown, (e) => {
                  r ? c.onItemFocus(u) : e.preventDefault();
                }),
                onFocus: m(e.onFocus, () => c.onItemFocus(u)),
                onKeyDown: m(e.onKeyDown, (e) => {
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
                      return tX[i];
                  })(e, c.orientation, c.dir);
                  if (void 0 !== t) {
                    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
                    e.preventDefault();
                    let i = h()
                      .filter((e) => e.focusable)
                      .map((e) => e.ref.current);
                    if ("last" === t) i.reverse();
                    else if ("prev" === t || "next" === t) {
                      var n, r;
                      "prev" === t && i.reverse();
                      let o = i.indexOf(e.currentTarget);
                      i = c.loop
                        ? ((n = i), (r = o + 1), n.map((e, t) => n[(r + t) % n.length]))
                        : i.slice(o + 1);
                    }
                    setTimeout(() => tG(i));
                  }
                }),
                children:
                  "function" == typeof l ? l({ isCurrentTabStop: d, hasTabStop: null != v }) : l,
              }),
            })
          );
        });
      tK.displayName = tY;
      var tX = {
        ArrowLeft: "prev",
        ArrowUp: "prev",
        ArrowRight: "next",
        ArrowDown: "next",
        PageUp: "first",
        Home: "first",
        PageDown: "last",
        End: "last",
      };
      function tG(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          n = document.activeElement;
        for (let r of e)
          if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
      }
      var tQ = Symbol("radix.slottable");
      function tJ(e) {
        return (
          f.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === tQ
        );
      }
      var t0 = new WeakMap(),
        t1 = new WeakMap(),
        t2 = {},
        t4 = 0,
        t5 = function (e) {
          return e && (e.host || t5(e.parentNode));
        },
        t3 = function (e, t, n, r) {
          var i = (Array.isArray(e) ? e : [e])
            .map(function (e) {
              if (t.contains(e)) return e;
              var n = t5(e);
              return n && t.contains(n)
                ? n
                : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"),
                  null);
            })
            .filter(function (e) {
              return !!e;
            });
          t2[n] || (t2[n] = new WeakMap());
          var o = t2[n],
            l = [],
            a = new Set(),
            s = new Set(i),
            u = function (e) {
              !e || a.has(e) || (a.add(e), u(e.parentNode));
            };
          i.forEach(u);
          var c = function (e) {
            !e ||
              s.has(e) ||
              Array.prototype.forEach.call(e.children, function (e) {
                if (a.has(e)) c(e);
                else
                  try {
                    var t = e.getAttribute(r),
                      i = null !== t && "false" !== t,
                      s = (t0.get(e) || 0) + 1,
                      u = (o.get(e) || 0) + 1;
                    (t0.set(e, s),
                      o.set(e, u),
                      l.push(e),
                      1 === s && i && t1.set(e, !0),
                      1 === u && e.setAttribute(n, "true"),
                      i || e.setAttribute(r, "true"));
                  } catch (t) {
                    console.error("aria-hidden: cannot operate on ", e, t);
                  }
              });
          };
          return (
            c(t),
            a.clear(),
            t4++,
            function () {
              (l.forEach(function (e) {
                var t = t0.get(e) - 1,
                  i = o.get(e) - 1;
                (t0.set(e, t),
                  o.set(e, i),
                  t || (t1.has(e) || e.removeAttribute(r), t1.delete(e)),
                  i || e.removeAttribute(n));
              }),
                --t4 ||
                  ((t0 = new WeakMap()), (t0 = new WeakMap()), (t1 = new WeakMap()), (t2 = {})));
            }
          );
        },
        t9 = function (e, t, n) {
          void 0 === n && (n = "data-aria-hidden");
          var r = Array.from(Array.isArray(e) ? e : [e]),
            i =
              t ||
              ("undefined" == typeof document
                ? null
                : (Array.isArray(e) ? e[0] : e).ownerDocument.body);
          return i
            ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))),
              t3(r, i, n, "aria-hidden"))
            : function () {
                return null;
              };
        },
        t6 = function () {
          return (t6 =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in (t = arguments[n]))
                  Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
              return e;
            }).apply(this, arguments);
        };
      function t7(e, t) {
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
      "function" == typeof SuppressedError && SuppressedError;
      var t8 = "right-scroll-bar-position",
        ne = "width-before-scroll-bar";
      function nt(e, t) {
        return ("function" == typeof e ? e(t) : e && (e.current = t), e);
      }
      var nn = "undefined" != typeof window ? f.useLayoutEffect : f.useEffect,
        nr = new WeakMap(),
        ni =
          (void 0 === o && (o = {}),
          ((void 0 === l &&
            (l = function (e) {
              return e;
            }),
          (a = []),
          (s = !1),
          (u = {
            read: function () {
              if (s)
                throw Error(
                  "Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.",
                );
              return a.length ? a[a.length - 1] : null;
            },
            useMedium: function (e) {
              var t = l(e, s);
              return (
                a.push(t),
                function () {
                  a = a.filter(function (e) {
                    return e !== t;
                  });
                }
              );
            },
            assignSyncMedium: function (e) {
              for (s = !0; a.length; ) {
                var t = a;
                ((a = []), t.forEach(e));
              }
              a = {
                push: function (t) {
                  return e(t);
                },
                filter: function () {
                  return a;
                },
              };
            },
            assignMedium: function (e) {
              s = !0;
              var t = [];
              if (a.length) {
                var n = a;
                ((a = []), n.forEach(e), (t = a));
              }
              var r = function () {
                  var n = t;
                  ((t = []), n.forEach(e));
                },
                i = function () {
                  return Promise.resolve().then(r);
                };
              (i(),
                (a = {
                  push: function (e) {
                    (t.push(e), i());
                  },
                  filter: function (e) {
                    return ((t = t.filter(e)), a);
                  },
                }));
            },
          })).options = t6({ async: !0, ssr: !1 }, o)),
          u),
        no = function () {},
        nl = f.forwardRef(function (e, t) {
          var n,
            r,
            i,
            o,
            l = f.useRef(null),
            a = f.useState({ onScrollCapture: no, onWheelCapture: no, onTouchMoveCapture: no }),
            s = a[0],
            u = a[1],
            c = e.forwardProps,
            d = e.children,
            h = e.className,
            p = e.removeScrollBar,
            m = e.enabled,
            g = e.shards,
            y = e.sideCar,
            v = e.noRelative,
            x = e.noIsolation,
            b = e.inert,
            w = e.allowPinchZoom,
            k = e.as,
            S = e.gapMode,
            C = t7(e, [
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
            E =
              ((n = [l, t]),
              (r = function (e) {
                return n.forEach(function (t) {
                  return nt(t, e);
                });
              }),
              ((i = (0, f.useState)(function () {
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
              nn(
                function () {
                  var e = nr.get(o);
                  if (e) {
                    var t = new Set(e),
                      r = new Set(n),
                      i = o.current;
                    (t.forEach(function (e) {
                      r.has(e) || nt(e, null);
                    }),
                      r.forEach(function (e) {
                        t.has(e) || nt(e, i);
                      }));
                  }
                  nr.set(o, n);
                },
                [n],
              ),
              o),
            T = t6(t6({}, C), s);
          return f.createElement(
            f.Fragment,
            null,
            m &&
              f.createElement(y, {
                sideCar: ni,
                removeScrollBar: p,
                shards: g,
                noRelative: v,
                noIsolation: x,
                inert: b,
                setCallbacks: u,
                allowPinchZoom: !!w,
                lockRef: l,
                gapMode: S,
              }),
            c
              ? f.cloneElement(f.Children.only(d), t6(t6({}, T), { ref: E }))
              : f.createElement(void 0 === k ? "div" : k, t6({}, T, { className: h, ref: E }), d),
          );
        });
      ((nl.defaultProps = { enabled: !0, removeScrollBar: !0, inert: !1 }),
        (nl.classNames = { fullWidth: ne, zeroRight: t8 }));
      var na = function (e) {
        var t = e.sideCar,
          n = t7(e, ["sideCar"]);
        if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
        var r = t.read();
        if (!r) throw Error("Sidecar medium not found");
        return f.createElement(r, t6({}, n));
      };
      na.isSideCarExport = !0;
      var ns = function () {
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
                  var t = h || n.nc;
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
        nu = function () {
          var e = ns();
          return function (t, n) {
            f.useEffect(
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
        nc = function () {
          var e = nu();
          return function (t) {
            return (e(t.styles, t.dynamic), null);
          };
        },
        nd = { left: 0, top: 0, right: 0, gap: 0 },
        nh = function (e) {
          return parseInt(e || "", 10) || 0;
        },
        nf = function (e) {
          var t = window.getComputedStyle(document.body),
            n = t["padding" === e ? "paddingLeft" : "marginLeft"],
            r = t["padding" === e ? "paddingTop" : "marginTop"],
            i = t["padding" === e ? "paddingRight" : "marginRight"];
          return [nh(n), nh(r), nh(i)];
        },
        np = function (e) {
          if ((void 0 === e && (e = "margin"), "undefined" == typeof window)) return nd;
          var t = nf(e),
            n = document.documentElement.clientWidth,
            r = window.innerWidth;
          return { left: t[0], top: t[1], right: t[2], gap: Math.max(0, r - n + t[2] - t[0]) };
        },
        nm = nc(),
        ng = "data-scroll-locked",
        ny = function (e, t, n, r) {
          var i = e.left,
            o = e.top,
            l = e.right,
            a = e.gap;
          return (
            void 0 === n && (n = "margin"),
            "\n  ."
              .concat("with-scroll-bars-hidden", " {\n   overflow: hidden ")
              .concat(r, ";\n   padding-right: ")
              .concat(a, "px ")
              .concat(r, ";\n  }\n  body[")
              .concat(ng, "] {\n    overflow: hidden ")
              .concat(r, ";\n    overscroll-behavior: contain;\n    ")
              .concat(
                [
                  t && "position: relative ".concat(r, ";"),
                  "margin" === n &&
                    "\n    padding-left: "
                      .concat(i, "px;\n    padding-top: ")
                      .concat(o, "px;\n    padding-right: ")
                      .concat(l, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ")
                      .concat(a, "px ")
                      .concat(r, ";\n    "),
                  "padding" === n && "padding-right: ".concat(a, "px ").concat(r, ";"),
                ]
                  .filter(Boolean)
                  .join(""),
                "\n  }\n  \n  .",
              )
              .concat(t8, " {\n    right: ")
              .concat(a, "px ")
              .concat(r, ";\n  }\n  \n  .")
              .concat(ne, " {\n    margin-right: ")
              .concat(a, "px ")
              .concat(r, ";\n  }\n  \n  .")
              .concat(t8, " .")
              .concat(t8, " {\n    right: 0 ")
              .concat(r, ";\n  }\n  \n  .")
              .concat(ne, " .")
              .concat(ne, " {\n    margin-right: 0 ")
              .concat(r, ";\n  }\n  \n  body[")
              .concat(ng, "] {\n    ")
              .concat("--removed-body-scroll-bar-size", ": ")
              .concat(a, "px;\n  }\n")
          );
        },
        nv = function () {
          var e = parseInt(document.body.getAttribute(ng) || "0", 10);
          return isFinite(e) ? e : 0;
        },
        nx = function () {
          f.useEffect(function () {
            return (
              document.body.setAttribute(ng, (nv() + 1).toString()),
              function () {
                var e = nv() - 1;
                e <= 0
                  ? document.body.removeAttribute(ng)
                  : document.body.setAttribute(ng, e.toString());
              }
            );
          }, []);
        },
        nb = function (e) {
          var t = e.noRelative,
            n = e.noImportant,
            r = e.gapMode,
            i = void 0 === r ? "margin" : r;
          nx();
          var o = f.useMemo(
            function () {
              return np(i);
            },
            [i],
          );
          return f.createElement(nm, { styles: ny(o, !t, i, n ? "" : "!important") });
        },
        nw = !1;
      if ("undefined" != typeof window)
        try {
          var nk = Object.defineProperty({}, "passive", {
            get: function () {
              return ((nw = !0), !0);
            },
          });
          (window.addEventListener("test", nk, nk), window.removeEventListener("test", nk, nk));
        } catch (e) {
          nw = !1;
        }
      var nS = !!nw && { passive: !1 },
        nC = function (e, t) {
          if (!(e instanceof Element)) return !1;
          var n = window.getComputedStyle(e);
          return (
            "hidden" !== n[t] &&
            !(n.overflowY === n.overflowX && "TEXTAREA" !== e.tagName && "visible" === n[t])
          );
        },
        nE = function (e, t) {
          var n = t.ownerDocument,
            r = t;
          do {
            if (
              ("undefined" != typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host),
              nT(e, r))
            ) {
              var i = nP(e, r);
              if (i[1] > i[2]) return !0;
            }
            r = r.parentNode;
          } while (r && r !== n.body);
          return !1;
        },
        nT = function (e, t) {
          return "v" === e ? nC(t, "overflowY") : nC(t, "overflowX");
        },
        nP = function (e, t) {
          return "v" === e
            ? [t.scrollTop, t.scrollHeight, t.clientHeight]
            : [t.scrollLeft, t.scrollWidth, t.clientWidth];
        },
        nA = function (e, t, n, r, i) {
          var o,
            l = ((o = window.getComputedStyle(t).direction), "h" === e && "rtl" === o ? -1 : 1),
            a = l * r,
            s = n.target,
            u = t.contains(s),
            c = !1,
            d = a > 0,
            h = 0,
            f = 0;
          do {
            if (!s) break;
            var p = nP(e, s),
              m = p[0],
              g = p[1] - p[2] - l * m;
            (m || g) && nT(e, s) && ((h += g), (f += m));
            var y = s.parentNode;
            s = y && y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? y.host : y;
          } while ((!u && s !== document.body) || (u && (t.contains(s) || t === s)));
          return (
            d && ((i && 1 > Math.abs(h)) || (!i && a > h))
              ? (c = !0)
              : !d && ((i && 1 > Math.abs(f)) || (!i && -a > f)) && (c = !0),
            c
          );
        },
        nM = function (e) {
          return "changedTouches" in e
            ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY]
            : [0, 0];
        },
        nD = function (e) {
          return [e.deltaX, e.deltaY];
        },
        nR = function (e) {
          return e && "current" in e ? e.current : e;
        },
        nL = 0,
        nI = [],
        nO =
          ((c = function (e) {
            var t = f.useRef([]),
              n = f.useRef([0, 0]),
              r = f.useRef(),
              i = f.useState(nL++)[0],
              o = f.useState(nc)[0],
              l = f.useRef(e);
            (f.useEffect(
              function () {
                l.current = e;
              },
              [e],
            ),
              f.useEffect(
                function () {
                  if (e.inert) {
                    document.body.classList.add("block-interactivity-".concat(i));
                    var t = (function (e, t, n) {
                      if (n || 2 == arguments.length)
                        for (var r, i = 0, o = t.length; i < o; i++)
                          (!r && i in t) ||
                            (r || (r = Array.prototype.slice.call(t, 0, i)), (r[i] = t[i]));
                      return e.concat(r || Array.prototype.slice.call(t));
                    })([e.lockRef.current], (e.shards || []).map(nR), !0).filter(Boolean);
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
            var a = f.useCallback(function (e, t) {
                if (("touches" in e && 2 === e.touches.length) || ("wheel" === e.type && e.ctrlKey))
                  return !l.current.allowPinchZoom;
                var i,
                  o = nM(e),
                  a = n.current,
                  s = "deltaX" in e ? e.deltaX : a[0] - o[0],
                  u = "deltaY" in e ? e.deltaY : a[1] - o[1],
                  c = e.target,
                  d = Math.abs(s) > Math.abs(u) ? "h" : "v";
                if ("touches" in e && "h" === d && "range" === c.type) return !1;
                var h = window.getSelection(),
                  f = h && h.anchorNode;
                if (f && (f === c || f.contains(c))) return !1;
                var p = nE(d, c);
                if (!p) return !0;
                if ((p ? (i = d) : ((i = "v" === d ? "h" : "v"), (p = nE(d, c))), !p)) return !1;
                if ((!r.current && "changedTouches" in e && (s || u) && (r.current = i), !i))
                  return !0;
                var m = r.current || i;
                return nA(m, t, e, "h" === m ? s : u, !0);
              }, []),
              s = f.useCallback(function (e) {
                if (nI.length && nI[nI.length - 1] === o) {
                  var n = "deltaY" in e ? nD(e) : nM(e),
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
                    var i = (l.current.shards || [])
                      .map(nR)
                      .filter(Boolean)
                      .filter(function (t) {
                        return t.contains(e.target);
                      });
                    (i.length > 0 ? a(e, i[0]) : !l.current.noIsolation) &&
                      e.cancelable &&
                      e.preventDefault();
                  }
                }
              }, []),
              u = f.useCallback(function (e, n, r, i) {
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
              c = f.useCallback(function (e) {
                ((n.current = nM(e)), (r.current = void 0));
              }, []),
              d = f.useCallback(function (t) {
                u(t.type, nD(t), t.target, a(t, e.lockRef.current));
              }, []),
              h = f.useCallback(function (t) {
                u(t.type, nM(t), t.target, a(t, e.lockRef.current));
              }, []);
            f.useEffect(function () {
              return (
                nI.push(o),
                e.setCallbacks({ onScrollCapture: d, onWheelCapture: d, onTouchMoveCapture: h }),
                document.addEventListener("wheel", s, nS),
                document.addEventListener("touchmove", s, nS),
                document.addEventListener("touchstart", c, nS),
                function () {
                  ((nI = nI.filter(function (e) {
                    return e !== o;
                  })),
                    document.removeEventListener("wheel", s, nS),
                    document.removeEventListener("touchmove", s, nS),
                    document.removeEventListener("touchstart", c, nS));
                }
              );
            }, []);
            var p = e.removeScrollBar,
              m = e.inert;
            return f.createElement(
              f.Fragment,
              null,
              m
                ? f.createElement(o, {
                    styles: "\n  .block-interactivity-"
                      .concat(i, " {pointer-events: none;}\n  .allow-interactivity-")
                      .concat(i, " {pointer-events: all;}\n"),
                  })
                : null,
              p ? f.createElement(nb, { noRelative: e.noRelative, gapMode: e.gapMode }) : null,
            );
          }),
          ni.useMedium(c),
          na),
        nj = f.forwardRef(function (e, t) {
          return f.createElement(nl, t6({}, e, { ref: t, sideCar: nO }));
        });
      nj.classNames = nl.classNames;
      var nF = ["Enter", " "],
        nV = ["ArrowUp", "PageDown", "End"],
        nN = ["ArrowDown", "PageUp", "Home", ...nV],
        nz = { ltr: [...nF, "ArrowRight"], rtl: [...nF, "ArrowLeft"] },
        nB = { ltr: ["ArrowLeft"], rtl: ["ArrowRight"] },
        n_ = "Menu",
        [nU, nH, nW] = D(n_),
        [n$, nq] = v(n_, [nW, ty, tH]),
        nZ = ty(),
        nY = tH(),
        [nK, nX] = n$(n_),
        [nG, nQ] = n$(n_),
        nJ = (e) => {
          let {
              __scopeMenu: t,
              open: n = !1,
              children: r,
              dir: i,
              onOpenChange: o,
              modal: l = !0,
            } = e,
            a = nZ(t),
            [s, u] = f.useState(null),
            c = f.useRef(!1),
            d = I(o),
            h = L(i);
          return (
            f.useEffect(() => {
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
            (0, y.jsx)(tb, {
              ...a,
              children: (0, y.jsx)(nK, {
                scope: t,
                open: n,
                onOpenChange: d,
                content: s,
                onContentChange: u,
                children: (0, y.jsx)(nG, {
                  scope: t,
                  onClose: f.useCallback(() => d(!1), [d]),
                  isUsingKeyboardRef: c,
                  dir: h,
                  modal: l,
                  children: r,
                }),
              }),
            })
          );
        };
      nJ.displayName = n_;
      var n0 = f.forwardRef((e, t) => {
        let { __scopeMenu: n, ...r } = e,
          i = nZ(n);
        return (0, y.jsx)(tk, { ...i, ...r, ref: t });
      });
      n0.displayName = "MenuAnchor";
      var n1 = "MenuPortal",
        [n2, n4] = n$(n1, { forceMount: void 0 }),
        n5 = (e) => {
          let { __scopeMenu: t, forceMount: n, children: r, container: i } = e,
            o = nX(n1, t);
          return (0, y.jsx)(n2, {
            scope: t,
            forceMount: n,
            children: (0, y.jsx)(tO, {
              present: n || o.open,
              children: (0, y.jsx)(tI, { asChild: !0, container: i, children: r }),
            }),
          });
        };
      n5.displayName = n1;
      var n3 = "MenuContent",
        [n9, n6] = n$(n3),
        n7 = f.forwardRef((e, t) => {
          let n = n4(n3, e.__scopeMenu),
            { forceMount: r = n.forceMount, ...i } = e,
            o = nX(n3, e.__scopeMenu),
            l = nQ(n3, e.__scopeMenu);
          return (0, y.jsx)(nU.Provider, {
            scope: e.__scopeMenu,
            children: (0, y.jsx)(tO, {
              present: r || o.open,
              children: (0, y.jsx)(nU.Slot, {
                scope: e.__scopeMenu,
                children: l.modal
                  ? (0, y.jsx)(n8, { ...i, ref: t })
                  : (0, y.jsx)(re, { ...i, ref: t }),
              }),
            }),
          });
        }),
        n8 = f.forwardRef((e, t) => {
          let n = nX(n3, e.__scopeMenu),
            r = f.useRef(null),
            i = (0, g.e)(t, r);
          return (
            f.useEffect(() => {
              let e = r.current;
              if (e) return t9(e);
            }, []),
            (0, y.jsx)(rn, {
              ...e,
              ref: i,
              trapFocus: n.open,
              disableOutsidePointerEvents: n.open,
              disableOutsideScroll: !0,
              onFocusOutside: m(e.onFocusOutside, (e) => e.preventDefault(), {
                checkForDefaultPrevented: !1,
              }),
              onDismiss: () => n.onOpenChange(!1),
            })
          );
        }),
        re = f.forwardRef((e, t) => {
          let n = nX(n3, e.__scopeMenu);
          return (0, y.jsx)(rn, {
            ...e,
            ref: t,
            trapFocus: !1,
            disableOutsidePointerEvents: !1,
            disableOutsideScroll: !1,
            onDismiss: () => n.onOpenChange(!1),
          });
        }),
        rt = (function (e) {
          let t = (function (e) {
              let t = f.forwardRef((e, t) => {
                let { children: n, ...r } = e;
                if (f.isValidElement(n)) {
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
                    l = (function (e, t) {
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
                    n.type !== f.Fragment && (l.ref = t ? (0, g.F)(t, o) : o), f.cloneElement(n, l)
                  );
                }
                return f.Children.count(n) > 1 ? f.Children.only(null) : null;
              });
              return ((t.displayName = `${e}.SlotClone`), t);
            })(e),
            n = f.forwardRef((e, n) => {
              let { children: r, ...i } = e,
                o = f.Children.toArray(r),
                l = o.find(tJ);
              if (l) {
                let e = l.props.children,
                  r = o.map((t) =>
                    t !== l
                      ? t
                      : f.Children.count(e) > 1
                        ? f.Children.only(null)
                        : f.isValidElement(e)
                          ? e.props.children
                          : null,
                  );
                return (0, y.jsx)(t, {
                  ...i,
                  ref: n,
                  children: f.isValidElement(e) ? f.cloneElement(e, void 0, r) : null,
                });
              }
              return (0, y.jsx)(t, { ...i, ref: n, children: r });
            });
          return ((n.displayName = `${e}.Slot`), n);
        })("MenuContent.ScrollLock"),
        rn = f.forwardRef((e, t) => {
          let {
              __scopeMenu: n,
              loop: r = !1,
              trapFocus: i,
              onOpenAutoFocus: o,
              onCloseAutoFocus: l,
              disableOutsidePointerEvents: a,
              onEntryFocus: s,
              onEscapeKeyDown: u,
              onPointerDownOutside: c,
              onFocusOutside: d,
              onInteractOutside: h,
              onDismiss: p,
              disableOutsideScroll: v,
              ...x
            } = e,
            b = nX(n3, n),
            w = nQ(n3, n),
            k = nZ(n),
            S = nY(n),
            C = nH(n),
            [E, T] = f.useState(null),
            P = f.useRef(null),
            A = (0, g.e)(t, P, b.onContentChange),
            M = f.useRef(0),
            D = f.useRef(""),
            R = f.useRef(0),
            L = f.useRef(null),
            I = f.useRef("right"),
            O = f.useRef(0),
            j = v ? nj : f.Fragment,
            V = (e) => {
              var t, n;
              let r = D.current + e,
                i = C().filter((e) => !e.disabled),
                o = document.activeElement,
                l =
                  null === (t = i.find((e) => e.ref.current === o)) || void 0 === t
                    ? void 0
                    : t.textValue,
                a = (function (e, t, n) {
                  var r;
                  let i = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t,
                    o =
                      ((r = Math.max(n ? e.indexOf(n) : -1, 0)),
                      e.map((t, n) => e[(r + n) % e.length]));
                  1 === i.length && (o = o.filter((e) => e !== n));
                  let l = o.find((e) => e.toLowerCase().startsWith(i.toLowerCase()));
                  return l !== n ? l : void 0;
                })(
                  i.map((e) => e.textValue),
                  r,
                  l,
                ),
                s =
                  null === (n = i.find((e) => e.textValue === a)) || void 0 === n
                    ? void 0
                    : n.ref.current;
              (!(function e(t) {
                ((D.current = t),
                  window.clearTimeout(M.current),
                  "" !== t && (M.current = window.setTimeout(() => e(""), 1e3)));
              })(r),
                s && setTimeout(() => s.focus()));
            };
          (f.useEffect(() => () => window.clearTimeout(M.current), []),
            f.useEffect(() => {
              var e, t;
              let n = document.querySelectorAll("[data-radix-focus-guard]");
              return (
                document.body.insertAdjacentElement(
                  "afterbegin",
                  null !== (e = n[0]) && void 0 !== e ? e : B(),
                ),
                document.body.insertAdjacentElement(
                  "beforeend",
                  null !== (t = n[1]) && void 0 !== t ? t : B(),
                ),
                z++,
                () => {
                  (1 === z &&
                    document
                      .querySelectorAll("[data-radix-focus-guard]")
                      .forEach((e) => e.remove()),
                    z--);
                }
              );
            }, []));
          let N = f.useCallback((e) => {
            var t, n, r;
            return (
              I.current === (null === (t = L.current) || void 0 === t ? void 0 : t.side) &&
              !!(r = null === (n = L.current) || void 0 === n ? void 0 : n.area) &&
              (function (e, t) {
                let { x: n, y: r } = e,
                  i = !1;
                for (let e = 0, o = t.length - 1; e < t.length; o = e++) {
                  let l = t[e],
                    a = t[o],
                    s = l.x,
                    u = l.y,
                    c = a.x,
                    d = a.y;
                  u > r != d > r && n < ((c - s) * (r - u)) / (d - u) + s && (i = !i);
                }
                return i;
              })({ x: e.clientX, y: e.clientY }, r)
            );
          }, []);
          return (0, y.jsx)(n9, {
            scope: n,
            searchRef: D,
            onItemEnter: f.useCallback(
              (e) => {
                N(e) && e.preventDefault();
              },
              [N],
            ),
            onItemLeave: f.useCallback(
              (e) => {
                var t;
                N(e) || (null === (t = P.current) || void 0 === t || t.focus(), T(null));
              },
              [N],
            ),
            onTriggerLeave: f.useCallback(
              (e) => {
                N(e) && e.preventDefault();
              },
              [N],
            ),
            pointerGraceTimerRef: R,
            onPointerGraceIntentChange: f.useCallback((e) => {
              L.current = e;
            }, []),
            children: (0, y.jsx)(j, {
              ...(v ? { as: rt, allowPinchZoom: !0 } : void 0),
              children: (0, y.jsx)(W, {
                asChild: !0,
                trapped: i,
                onMountAutoFocus: m(o, (e) => {
                  var t;
                  (e.preventDefault(),
                    null === (t = P.current) || void 0 === t || t.focus({ preventScroll: !0 }));
                }),
                onUnmountAutoFocus: l,
                children: (0, y.jsx)(F, {
                  asChild: !0,
                  disableOutsidePointerEvents: a,
                  onEscapeKeyDown: u,
                  onPointerDownOutside: c,
                  onFocusOutside: d,
                  onInteractOutside: h,
                  onDismiss: p,
                  children: (0, y.jsx)(tq, {
                    asChild: !0,
                    ...S,
                    dir: w.dir,
                    orientation: "vertical",
                    loop: r,
                    currentTabStopId: E,
                    onCurrentTabStopIdChange: T,
                    onEntryFocus: m(s, (e) => {
                      w.isUsingKeyboardRef.current || e.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: (0, y.jsx)(tT, {
                      role: "menu",
                      "aria-orientation": "vertical",
                      "data-state": rD(b.open),
                      "data-radix-menu-content": "",
                      dir: w.dir,
                      ...k,
                      ...x,
                      ref: A,
                      style: { outline: "none", ...x.style },
                      onKeyDown: m(x.onKeyDown, (e) => {
                        let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget,
                          n = e.ctrlKey || e.altKey || e.metaKey,
                          r = 1 === e.key.length;
                        t && ("Tab" === e.key && e.preventDefault(), !n && r && V(e.key));
                        let i = P.current;
                        if (e.target !== i || !nN.includes(e.key)) return;
                        e.preventDefault();
                        let o = C()
                          .filter((e) => !e.disabled)
                          .map((e) => e.ref.current);
                        (nV.includes(e.key) && o.reverse(),
                          (function (e) {
                            let t = document.activeElement;
                            for (let n of e)
                              if (n === t || (n.focus(), document.activeElement !== t)) return;
                          })(o));
                      }),
                      onBlur: m(e.onBlur, (e) => {
                        e.currentTarget.contains(e.target) ||
                          (window.clearTimeout(M.current), (D.current = ""));
                      }),
                      onPointerMove: m(
                        e.onPointerMove,
                        rI((e) => {
                          let t = e.target,
                            n = O.current !== e.clientX;
                          if (e.currentTarget.contains(t) && n) {
                            let t = e.clientX > O.current ? "right" : "left";
                            ((I.current = t), (O.current = e.clientX));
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
      n7.displayName = n3;
      var rr = f.forwardRef((e, t) => {
        let { __scopeMenu: n, ...r } = e;
        return (0, y.jsx)(E.div, { role: "group", ...r, ref: t });
      });
      rr.displayName = "MenuGroup";
      var ri = f.forwardRef((e, t) => {
        let { __scopeMenu: n, ...r } = e;
        return (0, y.jsx)(E.div, { ...r, ref: t });
      });
      ri.displayName = "MenuLabel";
      var ro = "MenuItem",
        rl = "menu.itemSelect",
        ra = f.forwardRef((e, t) => {
          let { disabled: n = !1, onSelect: r, ...i } = e,
            o = f.useRef(null),
            l = nQ(ro, e.__scopeMenu),
            a = n6(ro, e.__scopeMenu),
            s = (0, g.e)(t, o),
            u = f.useRef(!1);
          return (0, y.jsx)(rs, {
            ...i,
            ref: s,
            disabled: n,
            onClick: m(e.onClick, () => {
              let e = o.current;
              if (!n && e) {
                let t = new CustomEvent(rl, { bubbles: !0, cancelable: !0 });
                (e.addEventListener(rl, (e) => (null == r ? void 0 : r(e)), { once: !0 }),
                  T(e, t),
                  t.defaultPrevented ? (u.current = !1) : l.onClose());
              }
            }),
            onPointerDown: (t) => {
              var n;
              (null === (n = e.onPointerDown) || void 0 === n || n.call(e, t), (u.current = !0));
            },
            onPointerUp: m(e.onPointerUp, (e) => {
              var t;
              u.current || null === (t = e.currentTarget) || void 0 === t || t.click();
            }),
            onKeyDown: m(e.onKeyDown, (e) => {
              let t = "" !== a.searchRef.current;
              !n &&
                (!t || " " !== e.key) &&
                nF.includes(e.key) &&
                (e.currentTarget.click(), e.preventDefault());
            }),
          });
        });
      ra.displayName = ro;
      var rs = f.forwardRef((e, t) => {
          let { __scopeMenu: n, disabled: r = !1, textValue: i, ...o } = e,
            l = n6(ro, n),
            a = nY(n),
            s = f.useRef(null),
            u = (0, g.e)(t, s),
            [c, d] = f.useState(!1),
            [h, p] = f.useState("");
          return (
            f.useEffect(() => {
              let e = s.current;
              if (e) {
                var t;
                p((null !== (t = e.textContent) && void 0 !== t ? t : "").trim());
              }
            }, [o.children]),
            (0, y.jsx)(nU.ItemSlot, {
              scope: n,
              disabled: r,
              textValue: null != i ? i : h,
              children: (0, y.jsx)(tK, {
                asChild: !0,
                ...a,
                focusable: !r,
                children: (0, y.jsx)(E.div, {
                  role: "menuitem",
                  "data-highlighted": c ? "" : void 0,
                  "aria-disabled": r || void 0,
                  "data-disabled": r ? "" : void 0,
                  ...o,
                  ref: u,
                  onPointerMove: m(
                    e.onPointerMove,
                    rI((e) => {
                      r
                        ? l.onItemLeave(e)
                        : (l.onItemEnter(e),
                          e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
                    }),
                  ),
                  onPointerLeave: m(
                    e.onPointerLeave,
                    rI((e) => l.onItemLeave(e)),
                  ),
                  onFocus: m(e.onFocus, () => d(!0)),
                  onBlur: m(e.onBlur, () => d(!1)),
                }),
              }),
            })
          );
        }),
        ru = f.forwardRef((e, t) => {
          let { checked: n = !1, onCheckedChange: r, ...i } = e;
          return (0, y.jsx)(ry, {
            scope: e.__scopeMenu,
            checked: n,
            children: (0, y.jsx)(ra, {
              role: "menuitemcheckbox",
              "aria-checked": rR(n) ? "mixed" : n,
              ...i,
              ref: t,
              "data-state": rL(n),
              onSelect: m(i.onSelect, () => (null == r ? void 0 : r(!!rR(n) || !n)), {
                checkForDefaultPrevented: !1,
              }),
            }),
          });
        });
      ru.displayName = "MenuCheckboxItem";
      var rc = "MenuRadioGroup",
        [rd, rh] = n$(rc, { value: void 0, onValueChange: () => {} }),
        rf = f.forwardRef((e, t) => {
          let { value: n, onValueChange: r, ...i } = e,
            o = I(r);
          return (0, y.jsx)(rd, {
            scope: e.__scopeMenu,
            value: n,
            onValueChange: o,
            children: (0, y.jsx)(rr, { ...i, ref: t }),
          });
        });
      rf.displayName = rc;
      var rp = "MenuRadioItem",
        rm = f.forwardRef((e, t) => {
          let { value: n, ...r } = e,
            i = rh(rp, e.__scopeMenu),
            o = n === i.value;
          return (0, y.jsx)(ry, {
            scope: e.__scopeMenu,
            checked: o,
            children: (0, y.jsx)(ra, {
              role: "menuitemradio",
              "aria-checked": o,
              ...r,
              ref: t,
              "data-state": rL(o),
              onSelect: m(
                r.onSelect,
                () => {
                  var e;
                  return null === (e = i.onValueChange) || void 0 === e ? void 0 : e.call(i, n);
                },
                { checkForDefaultPrevented: !1 },
              ),
            }),
          });
        });
      rm.displayName = rp;
      var rg = "MenuItemIndicator",
        [ry, rv] = n$(rg, { checked: !1 }),
        rx = f.forwardRef((e, t) => {
          let { __scopeMenu: n, forceMount: r, ...i } = e,
            o = rv(rg, n);
          return (0, y.jsx)(tO, {
            present: r || rR(o.checked) || !0 === o.checked,
            children: (0, y.jsx)(E.span, { ...i, ref: t, "data-state": rL(o.checked) }),
          });
        });
      rx.displayName = rg;
      var rb = f.forwardRef((e, t) => {
        let { __scopeMenu: n, ...r } = e;
        return (0, y.jsx)(E.div, {
          role: "separator",
          "aria-orientation": "horizontal",
          ...r,
          ref: t,
        });
      });
      rb.displayName = "MenuSeparator";
      var rw = f.forwardRef((e, t) => {
        let { __scopeMenu: n, ...r } = e,
          i = nZ(n);
        return (0, y.jsx)(tM, { ...i, ...r, ref: t });
      });
      rw.displayName = "MenuArrow";
      var rk = "MenuSub",
        [rS, rC] = n$(rk),
        rE = (e) => {
          let { __scopeMenu: t, children: n, open: r = !1, onOpenChange: i } = e,
            o = nX(rk, t),
            l = nZ(t),
            [a, s] = f.useState(null),
            [u, c] = f.useState(null),
            d = I(i);
          return (
            f.useEffect(() => (!1 === o.open && d(!1), () => d(!1)), [o.open, d]),
            (0, y.jsx)(tb, {
              ...l,
              children: (0, y.jsx)(nK, {
                scope: t,
                open: r,
                onOpenChange: d,
                content: u,
                onContentChange: c,
                children: (0, y.jsx)(rS, {
                  scope: t,
                  contentId: Q(),
                  triggerId: Q(),
                  trigger: a,
                  onTriggerChange: s,
                  children: n,
                }),
              }),
            })
          );
        };
      rE.displayName = rk;
      var rT = "MenuSubTrigger",
        rP = f.forwardRef((e, t) => {
          let n = nX(rT, e.__scopeMenu),
            r = nQ(rT, e.__scopeMenu),
            i = rC(rT, e.__scopeMenu),
            o = n6(rT, e.__scopeMenu),
            l = f.useRef(null),
            { pointerGraceTimerRef: a, onPointerGraceIntentChange: s } = o,
            u = { __scopeMenu: e.__scopeMenu },
            c = f.useCallback(() => {
              (l.current && window.clearTimeout(l.current), (l.current = null));
            }, []);
          return (
            f.useEffect(() => c, [c]),
            f.useEffect(() => {
              let e = a.current;
              return () => {
                (window.clearTimeout(e), s(null));
              };
            }, [a, s]),
            (0, y.jsx)(n0, {
              asChild: !0,
              ...u,
              children: (0, y.jsx)(rs, {
                id: i.triggerId,
                "aria-haspopup": "menu",
                "aria-expanded": n.open,
                "aria-controls": i.contentId,
                "data-state": rD(n.open),
                ...e,
                ref: (0, g.F)(t, i.onTriggerChange),
                onClick: (t) => {
                  var r;
                  (null === (r = e.onClick) || void 0 === r || r.call(e, t),
                    e.disabled ||
                      t.defaultPrevented ||
                      (t.currentTarget.focus(), n.open || n.onOpenChange(!0)));
                },
                onPointerMove: m(
                  e.onPointerMove,
                  rI((t) => {
                    (o.onItemEnter(t),
                      t.defaultPrevented ||
                        e.disabled ||
                        n.open ||
                        l.current ||
                        (o.onPointerGraceIntentChange(null),
                        (l.current = window.setTimeout(() => {
                          (n.onOpenChange(!0), c());
                        }, 100))));
                  }),
                ),
                onPointerLeave: m(
                  e.onPointerLeave,
                  rI((e) => {
                    var t, r;
                    c();
                    let i =
                      null === (t = n.content) || void 0 === t ? void 0 : t.getBoundingClientRect();
                    if (i) {
                      let t = null === (r = n.content) || void 0 === r ? void 0 : r.dataset.side,
                        l = "right" === t,
                        s = i[l ? "left" : "right"],
                        u = i[l ? "right" : "left"];
                      (o.onPointerGraceIntentChange({
                        area: [
                          { x: e.clientX + (l ? -5 : 5), y: e.clientY },
                          { x: s, y: i.top },
                          { x: u, y: i.top },
                          { x: u, y: i.bottom },
                          { x: s, y: i.bottom },
                        ],
                        side: t,
                      }),
                        window.clearTimeout(a.current),
                        (a.current = window.setTimeout(
                          () => o.onPointerGraceIntentChange(null),
                          300,
                        )));
                    } else {
                      if ((o.onTriggerLeave(e), e.defaultPrevented)) return;
                      o.onPointerGraceIntentChange(null);
                    }
                  }),
                ),
                onKeyDown: m(e.onKeyDown, (t) => {
                  let i = "" !== o.searchRef.current;
                  if (!e.disabled && (!i || " " !== t.key) && nz[r.dir].includes(t.key)) {
                    var l;
                    (n.onOpenChange(!0),
                      null === (l = n.content) || void 0 === l || l.focus(),
                      t.preventDefault());
                  }
                }),
              }),
            })
          );
        });
      rP.displayName = rT;
      var rA = "MenuSubContent",
        rM = f.forwardRef((e, t) => {
          let n = n4(n3, e.__scopeMenu),
            { forceMount: r = n.forceMount, ...i } = e,
            o = nX(n3, e.__scopeMenu),
            l = nQ(n3, e.__scopeMenu),
            a = rC(rA, e.__scopeMenu),
            s = f.useRef(null),
            u = (0, g.e)(t, s);
          return (0, y.jsx)(nU.Provider, {
            scope: e.__scopeMenu,
            children: (0, y.jsx)(tO, {
              present: r || o.open,
              children: (0, y.jsx)(nU.Slot, {
                scope: e.__scopeMenu,
                children: (0, y.jsx)(rn, {
                  id: a.contentId,
                  "aria-labelledby": a.triggerId,
                  ...i,
                  ref: u,
                  align: "start",
                  side: "rtl" === l.dir ? "left" : "right",
                  disableOutsidePointerEvents: !1,
                  disableOutsideScroll: !1,
                  trapFocus: !1,
                  onOpenAutoFocus: (e) => {
                    var t;
                    (l.isUsingKeyboardRef.current &&
                      (null === (t = s.current) || void 0 === t || t.focus()),
                      e.preventDefault());
                  },
                  onCloseAutoFocus: (e) => e.preventDefault(),
                  onFocusOutside: m(e.onFocusOutside, (e) => {
                    e.target !== a.trigger && o.onOpenChange(!1);
                  }),
                  onEscapeKeyDown: m(e.onEscapeKeyDown, (e) => {
                    (l.onClose(), e.preventDefault());
                  }),
                  onKeyDown: m(e.onKeyDown, (e) => {
                    let t = e.currentTarget.contains(e.target),
                      n = nB[l.dir].includes(e.key);
                    if (t && n) {
                      var r;
                      (o.onOpenChange(!1),
                        null === (r = a.trigger) || void 0 === r || r.focus(),
                        e.preventDefault());
                    }
                  }),
                }),
              }),
            }),
          });
        });
      function rD(e) {
        return e ? "open" : "closed";
      }
      function rR(e) {
        return "indeterminate" === e;
      }
      function rL(e) {
        return rR(e) ? "indeterminate" : e ? "checked" : "unchecked";
      }
      function rI(e) {
        return (t) => ("mouse" === t.pointerType ? e(t) : void 0);
      }
      rM.displayName = rA;
      var rO = "DropdownMenu",
        [rj, rF] = v(rO, [nq]),
        rV = nq(),
        [rN, rz] = rj(rO),
        rB = (e) => {
          let {
              __scopeDropdownMenu: t,
              children: n,
              dir: r,
              open: i,
              defaultOpen: o,
              onOpenChange: l,
              modal: a = !0,
            } = e,
            s = rV(t),
            u = f.useRef(null),
            [c, d] = w({ prop: i, defaultProp: null != o && o, onChange: l, caller: rO });
          return (0, y.jsx)(rN, {
            scope: t,
            triggerId: Q(),
            triggerRef: u,
            contentId: Q(),
            open: c,
            onOpenChange: d,
            onOpenToggle: f.useCallback(() => d((e) => !e), [d]),
            modal: a,
            children: (0, y.jsx)(nJ, {
              ...s,
              open: c,
              onOpenChange: d,
              dir: r,
              modal: a,
              children: n,
            }),
          });
        };
      rB.displayName = rO;
      var r_ = "DropdownMenuTrigger",
        rU = f.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e,
            o = rz(r_, n),
            l = rV(n);
          return (0, y.jsx)(n0, {
            asChild: !0,
            ...l,
            children: (0, y.jsx)(E.button, {
              type: "button",
              id: o.triggerId,
              "aria-haspopup": "menu",
              "aria-expanded": o.open,
              "aria-controls": o.open ? o.contentId : void 0,
              "data-state": o.open ? "open" : "closed",
              "data-disabled": r ? "" : void 0,
              disabled: r,
              ...i,
              ref: (0, g.F)(t, o.triggerRef),
              onPointerDown: m(e.onPointerDown, (e) => {
                r ||
                  0 !== e.button ||
                  !1 !== e.ctrlKey ||
                  (o.onOpenToggle(), o.open || e.preventDefault());
              }),
              onKeyDown: m(e.onKeyDown, (e) => {
                !r &&
                  (["Enter", " "].includes(e.key) && o.onOpenToggle(),
                  "ArrowDown" === e.key && o.onOpenChange(!0),
                  ["Enter", " ", "ArrowDown"].includes(e.key) && e.preventDefault());
              }),
            }),
          });
        });
      rU.displayName = r_;
      var rH = (e) => {
        let { __scopeDropdownMenu: t, ...n } = e,
          r = rV(t);
        return (0, y.jsx)(n5, { ...r, ...n });
      };
      rH.displayName = "DropdownMenuPortal";
      var rW = "DropdownMenuContent",
        r$ = f.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = rz(rW, n),
            o = rV(n),
            l = f.useRef(!1);
          return (0, y.jsx)(n7, {
            id: i.contentId,
            "aria-labelledby": i.triggerId,
            ...o,
            ...r,
            ref: t,
            onCloseAutoFocus: m(e.onCloseAutoFocus, (e) => {
              var t;
              (l.current || null === (t = i.triggerRef.current) || void 0 === t || t.focus(),
                (l.current = !1),
                e.preventDefault());
            }),
            onInteractOutside: m(e.onInteractOutside, (e) => {
              let t = e.detail.originalEvent,
                n = 0 === t.button && !0 === t.ctrlKey,
                r = 2 === t.button || n;
              (!i.modal || r) && (l.current = !0);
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
      r$.displayName = rW;
      var rq = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rr, { ...i, ...r, ref: t });
      });
      rq.displayName = "DropdownMenuGroup";
      var rZ = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(ri, { ...i, ...r, ref: t });
      });
      rZ.displayName = "DropdownMenuLabel";
      var rY = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(ra, { ...i, ...r, ref: t });
      });
      rY.displayName = "DropdownMenuItem";
      var rK = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(ru, { ...i, ...r, ref: t });
      });
      rK.displayName = "DropdownMenuCheckboxItem";
      var rX = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rf, { ...i, ...r, ref: t });
      });
      rX.displayName = "DropdownMenuRadioGroup";
      var rG = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rm, { ...i, ...r, ref: t });
      });
      rG.displayName = "DropdownMenuRadioItem";
      var rQ = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rx, { ...i, ...r, ref: t });
      });
      rQ.displayName = "DropdownMenuItemIndicator";
      var rJ = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rb, { ...i, ...r, ref: t });
      });
      ((rJ.displayName = "DropdownMenuSeparator"),
        (f.forwardRef((e, t) => {
          let { __scopeDropdownMenu: n, ...r } = e,
            i = rV(n);
          return (0, y.jsx)(rw, { ...i, ...r, ref: t });
        }).displayName = "DropdownMenuArrow"));
      var r0 = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rP, { ...i, ...r, ref: t });
      });
      r0.displayName = "DropdownMenuSubTrigger";
      var r1 = f.forwardRef((e, t) => {
        let { __scopeDropdownMenu: n, ...r } = e,
          i = rV(n);
        return (0, y.jsx)(rM, {
          ...i,
          ...r,
          ref: t,
          style: {
            ...e.style,
            "--radix-dropdown-menu-content-transform-origin":
              "var(--radix-popper-transform-origin)",
            "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
            "--radix-dropdown-menu-content-available-height":
              "var(--radix-popper-available-height)",
            "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)",
          },
        });
      });
      r1.displayName = "DropdownMenuSubContent";
      var r2 = rB,
        r4 = rU,
        r5 = rH,
        r3 = r$,
        r9 = rq,
        r6 = rZ,
        r7 = rY,
        r8 = rK,
        ie = rX,
        it = rG,
        ir = rQ,
        ii = rJ,
        io = (e) => {
          let { __scopeDropdownMenu: t, children: n, open: r, onOpenChange: i, defaultOpen: o } = e,
            l = rV(t),
            [a, s] = w({
              prop: r,
              defaultProp: null != o && o,
              onChange: i,
              caller: "DropdownMenuSub",
            });
          return (0, y.jsx)(rE, { ...l, open: a, onOpenChange: s, children: n });
        },
        il = r0,
        ia = r1;
    },
    7053: function (e, t, n) {
      n.d(t, {
        g7: function () {
          return c;
        },
      });
      var r,
        i = n(2265),
        o = n(8575),
        l = n(7437),
        a = Symbol.for("react.lazy"),
        s = (r || (r = n.t(i, 2)))[" use ".trim().toString()];
      function u(e) {
        var t;
        return (
          null != e &&
          "object" == typeof e &&
          "$$typeof" in e &&
          e.$$typeof === a &&
          "_payload" in e &&
          "object" == typeof (t = e._payload) &&
          null !== t &&
          "then" in t
        );
      }
      var c = (function (e) {
          let t = (function (e) {
              let t = i.forwardRef((e, t) => {
                let { children: n, ...r } = e;
                if ((u(n) && "function" == typeof s && (n = s(n._payload)), i.isValidElement(n))) {
                  var l;
                  let e, a;
                  let s =
                      ((l = n),
                      (e = Object.getOwnPropertyDescriptor(l.props, "ref")?.get) &&
                      "isReactWarning" in e &&
                      e.isReactWarning
                        ? l.ref
                        : (e = Object.getOwnPropertyDescriptor(l, "ref")?.get) &&
                            "isReactWarning" in e &&
                            e.isReactWarning
                          ? l.props.ref
                          : l.props.ref || l.ref),
                    u = (function (e, t) {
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
                    n.type !== i.Fragment && (u.ref = t ? (0, o.F)(t, s) : s), i.cloneElement(n, u)
                  );
                }
                return i.Children.count(n) > 1 ? i.Children.only(null) : null;
              });
              return ((t.displayName = `${e}.SlotClone`), t);
            })(e),
            n = i.forwardRef((e, n) => {
              let { children: r, ...o } = e;
              u(r) && "function" == typeof s && (r = s(r._payload));
              let a = i.Children.toArray(r),
                c = a.find(h);
              if (c) {
                let e = c.props.children,
                  r = a.map((t) =>
                    t !== c
                      ? t
                      : i.Children.count(e) > 1
                        ? i.Children.only(null)
                        : i.isValidElement(e)
                          ? e.props.children
                          : null,
                  );
                return (0, l.jsx)(t, {
                  ...o,
                  ref: n,
                  children: i.isValidElement(e) ? i.cloneElement(e, void 0, r) : null,
                });
              }
              return (0, l.jsx)(t, { ...o, ref: n, children: r });
            });
          return ((n.displayName = `${e}.Slot`), n);
        })("Slot"),
        d = Symbol("radix.slottable");
      function h(e) {
        return (
          i.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === d
        );
      }
    },
    535: function (e, t, n) {
      n.d(t, {
        j: function () {
          return l;
        },
      });
      var r = n(1994);
      let i = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
        o = r.W,
        l = (e, t) => (n) => {
          var r;
          if ((null == t ? void 0 : t.variants) == null)
            return o(e, null == n ? void 0 : n.class, null == n ? void 0 : n.className);
          let { variants: l, defaultVariants: a } = t,
            s = Object.keys(l).map((e) => {
              let t = null == n ? void 0 : n[e],
                r = null == a ? void 0 : a[e];
              if (null === t) return null;
              let o = i(t) || i(r);
              return l[e][o];
            }),
            u =
              n &&
              Object.entries(n).reduce((e, t) => {
                let [n, r] = t;
                return (void 0 === r || (e[n] = r), e);
              }, {});
          return o(
            e,
            s,
            null == t
              ? void 0
              : null === (r = t.compoundVariants) || void 0 === r
                ? void 0
                : r.reduce((e, t) => {
                    let { class: n, className: r, ...i } = t;
                    return Object.entries(i).every((e) => {
                      let [t, n] = e;
                      return Array.isArray(n)
                        ? n.includes({ ...a, ...u }[t])
                        : { ...a, ...u }[t] === n;
                    })
                      ? [...e, n, r]
                      : e;
                  }, []),
            null == n ? void 0 : n.class,
            null == n ? void 0 : n.className,
          );
        };
    },
    6843: function (e, t, n) {
      function r() {}
      function i() {}
      n.d(t, {
        ok: function () {
          return r;
        },
        t1: function () {
          return i;
        },
      });
    },
    7586: function (e, t, n) {
      n.d(t, {
        M: function () {
          return x;
        },
      });
      var r = n(7437),
        i = n(2265),
        o = n(8881),
        l = n(3576),
        a = n(2014),
        s = n(4252),
        u = n(3537),
        c = n(5750);
      function d(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t);
      }
      class h extends i.Component {
        getSnapshotBeforeUpdate(e) {
          let t = this.props.childRef.current;
          if ((0, u.R)(t) && e.isPresent && !this.props.isPresent && !1 !== this.props.pop) {
            let e = t.offsetParent,
              n = ((0, u.R)(e) && e.offsetWidth) || 0,
              r = ((0, u.R)(e) && e.offsetHeight) || 0,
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
      function f(e) {
        var t, n;
        let { children: o, isPresent: l, anchorX: a, anchorY: s, root: u, pop: f } = e,
          p = (0, i.useId)(),
          m = (0, i.useRef)(null),
          g = (0, i.useRef)({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
          { nonce: y } = (0, i.useContext)(c._),
          v = (function (...e) {
            return i.useCallback(
              (function (...e) {
                return (t) => {
                  let n = !1,
                    r = e.map((e) => {
                      let r = d(e, t);
                      return (n || "function" != typeof r || (n = !0), r);
                    });
                  if (n)
                    return () => {
                      for (let t = 0; t < r.length; t++) {
                        let n = r[t];
                        "function" == typeof n ? n() : d(e[t], null);
                      }
                    };
                };
              })(...e),
              e,
            );
          })(
            m,
            null !== (n = null === (t = o.props) || void 0 === t ? void 0 : t.ref) && void 0 !== n
              ? n
              : null == o
                ? void 0
                : o.ref,
          );
        return (
          (0, i.useInsertionEffect)(() => {
            let { width: e, height: t, top: n, left: r, right: i, bottom: o } = g.current;
            if (l || !1 === f || !m.current || !e || !t) return;
            m.current.dataset.motionPopId = p;
            let c = document.createElement("style");
            y && (c.nonce = y);
            let d = null != u ? u : document.head;
            return (
              d.appendChild(c),
              c.sheet &&
                c.sheet.insertRule(
                  '\n          [data-motion-pop-id="'
                    .concat(
                      p,
                      '"] {\n            position: absolute !important;\n            width: ',
                    )
                    .concat(e, "px !important;\n            height: ")
                    .concat(t, "px !important;\n            ")
                    .concat(
                      "left" === a ? "left: ".concat(r) : "right: ".concat(i),
                      "px !important;\n            ",
                    )
                    .concat(
                      "bottom" === s ? "bottom: ".concat(o) : "top: ".concat(n),
                      "px !important;\n          }\n        ",
                    ),
                ),
              () => {
                var e;
                (null === (e = m.current) ||
                  void 0 === e ||
                  e.removeAttribute("data-motion-pop-id"),
                  d.contains(c) && d.removeChild(c));
              }
            );
          }, [l]),
          (0, r.jsx)(h, {
            isPresent: l,
            childRef: m,
            sizeRef: g,
            pop: f,
            children: !1 === f ? o : i.cloneElement(o, { ref: v }),
          })
        );
      }
      let p = (e) => {
        let {
            children: t,
            initial: n,
            isPresent: o,
            onExitComplete: a,
            custom: u,
            presenceAffectsLayout: c,
            mode: d,
            anchorX: h,
            anchorY: p,
            root: g,
          } = e,
          y = (0, l.h)(m),
          v = (0, i.useId)(),
          x = !0,
          b = (0, i.useMemo)(
            () => (
              (x = !1),
              {
                id: v,
                initial: n,
                isPresent: o,
                custom: u,
                onExitComplete: (e) => {
                  for (let t of (y.set(e, !0), y.values())) if (!t) return;
                  a && a();
                },
                register: (e) => (y.set(e, !1), () => y.delete(e)),
              }
            ),
            [o, y, a],
          );
        return (
          c && x && (b = { ...b }),
          (0, i.useMemo)(() => {
            y.forEach((e, t) => y.set(t, !1));
          }, [o]),
          i.useEffect(() => {
            o || y.size || !a || a();
          }, [o]),
          (t = (0, r.jsx)(f, {
            pop: "popLayout" === d,
            isPresent: o,
            anchorX: h,
            anchorY: p,
            root: g,
            children: t,
          })),
          (0, r.jsx)(s.O.Provider, { value: b, children: t })
        );
      };
      function m() {
        return new Map();
      }
      var g = n(9637);
      let y = (e) => e.key || "";
      function v(e) {
        let t = [];
        return (
          i.Children.forEach(e, (e) => {
            (0, i.isValidElement)(e) && t.push(e);
          }),
          t
        );
      }
      let x = (e) => {
        let {
            children: t,
            custom: n,
            initial: s = !0,
            onExitComplete: u,
            presenceAffectsLayout: c = !0,
            mode: d = "sync",
            propagate: h = !1,
            anchorX: f = "left",
            anchorY: m = "top",
            root: x,
          } = e,
          [b, w] = (0, g.oO)(h),
          k = (0, i.useMemo)(() => v(t), [t]),
          S = h && !b ? [] : k.map(y),
          C = (0, i.useRef)(!0),
          E = (0, i.useRef)(k),
          T = (0, l.h)(() => new Map()),
          P = (0, i.useRef)(new Set()),
          [A, M] = (0, i.useState)(k),
          [D, R] = (0, i.useState)(k);
        (0, a.L)(() => {
          ((C.current = !1), (E.current = k));
          for (let e = 0; e < D.length; e++) {
            let t = y(D[e]);
            S.includes(t) ? (T.delete(t), P.current.delete(t)) : !0 !== T.get(t) && T.set(t, !1);
          }
        }, [D, S.length, S.join("-")]);
        let L = [];
        if (k !== A) {
          let e = [...k];
          for (let t = 0; t < D.length; t++) {
            let n = D[t],
              r = y(n);
            S.includes(r) || (e.splice(t, 0, n), L.push(n));
          }
          return ("wait" === d && L.length && (e = L), R(v(e)), M(k), null);
        }
        let { forceRender: I } = (0, i.useContext)(o.p);
        return (0, r.jsx)(r.Fragment, {
          children: D.map((e) => {
            let t = y(e),
              i = (!h || !!b) && (k === D || S.includes(t));
            return (0, r.jsx)(
              p,
              {
                isPresent: i,
                initial: (!C.current || !!s) && void 0,
                custom: n,
                presenceAffectsLayout: c,
                mode: d,
                root: x,
                onExitComplete: i
                  ? void 0
                  : () => {
                      if (P.current.has(t) || !T.has(t)) return;
                      (P.current.add(t), T.set(t, !0));
                      let e = !0;
                      (T.forEach((t) => {
                        t || (e = !1);
                      }),
                        e && (null == I || I(), R(E.current), h && (null == w || w()), u && u()));
                    },
                anchorX: f,
                anchorY: m,
                children: e,
              },
              t,
            );
          }),
        });
      };
    },
    9637: function (e, t, n) {
      n.d(t, {
        oO: function () {
          return o;
        },
      });
      var r = n(2265),
        i = n(4252);
      function o() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
          t = (0, r.useContext)(i.O);
        if (null === t) return [!0, null];
        let { isPresent: n, onExitComplete: o, register: l } = t,
          a = (0, r.useId)();
        (0, r.useEffect)(() => {
          if (e) return l(a);
        }, [e]);
        let s = (0, r.useCallback)(() => e && o && o(a), [a, o, e]);
        return !n && o ? [!1, s] : [!0];
      }
    },
    8881: function (e, t, n) {
      n.d(t, {
        p: function () {
          return r;
        },
      });
      let r = (0, n(2265).createContext)({});
    },
    5750: function (e, t, n) {
      n.d(t, {
        _: function () {
          return r;
        },
      });
      let r = (0, n(2265).createContext)({
        transformPagePoint: (e) => e,
        isStatic: !1,
        reducedMotion: "never",
      });
    },
    4252: function (e, t, n) {
      n.d(t, {
        O: function () {
          return r;
        },
      });
      let r = (0, n(2265).createContext)(null);
    },
    6247: function (e, t, n) {
      let r, i, o;
      n.d(t, {
        E: function () {
          return o2;
        },
      });
      let l = [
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
        a = new Set(l),
        s = (e, t, n) => (n > t ? t : n < e ? e : n),
        u = { test: (e) => "number" == typeof e, parse: parseFloat, transform: (e) => e },
        c = { ...u, transform: (e) => s(0, 1, e) },
        d = { ...u, default: 1 },
        h = (e) => Math.round(1e5 * e) / 1e5,
        f = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
        p =
          /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
        m = (e, t) => (n) =>
          !!(
            ("string" == typeof n && p.test(n) && n.startsWith(e)) ||
            (t && null != n && Object.prototype.hasOwnProperty.call(n, t))
          ),
        g = (e, t, n) => (r) => {
          if ("string" != typeof r) return r;
          let [i, o, l, a] = r.match(f);
          return {
            [e]: parseFloat(i),
            [t]: parseFloat(o),
            [n]: parseFloat(l),
            alpha: void 0 !== a ? parseFloat(a) : 1,
          };
        },
        y = (e) => s(0, 255, e),
        v = { ...u, transform: (e) => Math.round(y(e)) },
        x = {
          test: m("rgb", "red"),
          parse: g("red", "green", "blue"),
          transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
            "rgba(" +
            v.transform(e) +
            ", " +
            v.transform(t) +
            ", " +
            v.transform(n) +
            ", " +
            h(c.transform(r)) +
            ")",
        },
        b = {
          test: m("#"),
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
          transform: x.transform,
        },
        w = (e) => ({
          test: (t) => "string" == typeof t && t.endsWith(e) && 1 === t.split(" ").length,
          parse: parseFloat,
          transform: (t) => `${t}${e}`,
        }),
        k = w("deg"),
        S = w("%"),
        C = w("px"),
        E = w("vh"),
        T = w("vw"),
        P = { ...S, parse: (e) => S.parse(e) / 100, transform: (e) => S.transform(100 * e) },
        A = {
          test: m("hsl", "hue"),
          parse: g("hue", "saturation", "lightness"),
          transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
            "hsla(" +
            Math.round(e) +
            ", " +
            S.transform(h(t)) +
            ", " +
            S.transform(h(n)) +
            ", " +
            h(c.transform(r)) +
            ")",
        },
        M = {
          test: (e) => x.test(e) || b.test(e) || A.test(e),
          parse: (e) => (x.test(e) ? x.parse(e) : A.test(e) ? A.parse(e) : b.parse(e)),
          transform: (e) =>
            "string" == typeof e ? e : e.hasOwnProperty("red") ? x.transform(e) : A.transform(e),
          getAnimatableNone: (e) => {
            let t = M.parse(e);
            return ((t.alpha = 0), M.transform(t));
          },
        },
        D =
          /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
        R = "number",
        L = "color",
        I =
          /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
      function O(e) {
        let t = e.toString(),
          n = [],
          r = { color: [], number: [], var: [] },
          i = [],
          o = 0,
          l = t
            .replace(
              I,
              (e) => (
                M.test(e)
                  ? (r.color.push(o), i.push(L), n.push(M.parse(e)))
                  : e.startsWith("var(")
                    ? (r.var.push(o), i.push("var"), n.push(e))
                    : (r.number.push(o), i.push(R), n.push(parseFloat(e))),
                ++o,
                "${}"
              ),
            )
            .split("${}");
        return { values: n, split: l, indexes: r, types: i };
      }
      function j({ split: e, types: t }) {
        let n = e.length;
        return (r) => {
          let i = "";
          for (let o = 0; o < n; o++)
            if (((i += e[o]), void 0 !== r[o])) {
              let e = t[o];
              e === R ? (i += h(r[o])) : e === L ? (i += M.transform(r[o])) : (i += r[o]);
            }
          return i;
        };
      }
      let F = (e) => ("number" == typeof e ? 0 : M.test(e) ? M.getAnimatableNone(e) : e),
        V = (e, t) => ("number" == typeof e ? (t?.trim().endsWith("/") ? e : 0) : F(e)),
        N = {
          test: function (e) {
            return (
              isNaN(e) &&
              "string" == typeof e &&
              (e.match(f)?.length || 0) + (e.match(D)?.length || 0) > 0
            );
          },
          parse: function (e) {
            return O(e).values;
          },
          createTransformer: function (e) {
            return j(O(e));
          },
          getAnimatableNone: function (e) {
            let t = O(e);
            return j(t)(t.values.map((e, n) => V(e, t.split[n])));
          },
        },
        z = new Set(["brightness", "contrast", "saturate", "opacity"]);
      function B(e) {
        let [t, n] = e.slice(0, -1).split("(");
        if ("drop-shadow" === t) return e;
        let [r] = n.match(f) || [];
        if (!r) return e;
        let i = n.replace(r, ""),
          o = z.has(t) ? 1 : 0;
        return (r !== n && (o *= 100), t + "(" + o + i + ")");
      }
      let _ = /\b([a-z-]*)\(.*?\)/gu,
        U = {
          ...N,
          getAnimatableNone: (e) => {
            let t = e.match(_);
            return t ? t.map(B).join(" ") : e;
          },
        },
        H = {
          ...N,
          getAnimatableNone: (e) => {
            let t = N.parse(e);
            return N.createTransformer(e)(
              t.map((e) =>
                "number" == typeof e ? 0 : "object" == typeof e ? { ...e, alpha: 1 } : e,
              ),
            );
          },
        },
        W = { ...u, transform: Math.round },
        $ = {
          borderWidth: C,
          borderTopWidth: C,
          borderRightWidth: C,
          borderBottomWidth: C,
          borderLeftWidth: C,
          borderRadius: C,
          borderTopLeftRadius: C,
          borderTopRightRadius: C,
          borderBottomRightRadius: C,
          borderBottomLeftRadius: C,
          width: C,
          maxWidth: C,
          height: C,
          maxHeight: C,
          top: C,
          right: C,
          bottom: C,
          left: C,
          inset: C,
          insetBlock: C,
          insetBlockStart: C,
          insetBlockEnd: C,
          insetInline: C,
          insetInlineStart: C,
          insetInlineEnd: C,
          padding: C,
          paddingTop: C,
          paddingRight: C,
          paddingBottom: C,
          paddingLeft: C,
          paddingBlock: C,
          paddingBlockStart: C,
          paddingBlockEnd: C,
          paddingInline: C,
          paddingInlineStart: C,
          paddingInlineEnd: C,
          margin: C,
          marginTop: C,
          marginRight: C,
          marginBottom: C,
          marginLeft: C,
          marginBlock: C,
          marginBlockStart: C,
          marginBlockEnd: C,
          marginInline: C,
          marginInlineStart: C,
          marginInlineEnd: C,
          fontSize: C,
          backgroundPositionX: C,
          backgroundPositionY: C,
          rotate: k,
          rotateX: k,
          rotateY: k,
          rotateZ: k,
          scale: d,
          scaleX: d,
          scaleY: d,
          scaleZ: d,
          skew: k,
          skewX: k,
          skewY: k,
          distance: C,
          translateX: C,
          translateY: C,
          translateZ: C,
          x: C,
          y: C,
          z: C,
          perspective: C,
          transformPerspective: C,
          opacity: c,
          originX: P,
          originY: P,
          originZ: C,
          zIndex: W,
          fillOpacity: c,
          strokeOpacity: c,
          numOctaves: W,
        },
        q = {
          ...$,
          color: M,
          backgroundColor: M,
          outlineColor: M,
          fill: M,
          stroke: M,
          borderColor: M,
          borderTopColor: M,
          borderRightColor: M,
          borderBottomColor: M,
          borderLeftColor: M,
          filter: U,
          WebkitFilter: U,
          mask: H,
          WebkitMask: H,
        },
        Z = (e) => q[e],
        Y = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
        K = () => ({ x: Y(), y: Y() }),
        X = () => ({ min: 0, max: 0 }),
        G = () => ({ x: X(), y: X() }),
        Q = (e) => !!(e && e.getVelocity),
        J = new Set(["width", "height", "top", "left", "right", "bottom", ...l]),
        ee = (e) => (t) => t.test(e),
        et = [u, C, S, k, T, E, { test: (e) => "auto" === e, parse: (e) => e }],
        en = (e) => et.find(ee(e));
      n(257);
      let er = () => {},
        ei = () => {},
        eo = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
        el = (e) => (t) => "string" == typeof t && t.startsWith(e),
        ea = el("--"),
        es = el("var(--"),
        eu = (e) => !!es(e) && ec.test(e.split("/*")[0].trim()),
        ec = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
      function ed(e) {
        return "string" == typeof e && e.split("/*")[0].includes("var(--");
      }
      let eh = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
        ef = (e) => (180 * e) / Math.PI,
        ep = (e) => eg(ef(Math.atan2(e[1], e[0]))),
        em = {
          x: 4,
          y: 5,
          translateX: 4,
          translateY: 5,
          scaleX: 0,
          scaleY: 3,
          scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
          rotate: ep,
          rotateZ: ep,
          skewX: (e) => ef(Math.atan(e[1])),
          skewY: (e) => ef(Math.atan(e[2])),
          skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
        },
        eg = (e) => ((e %= 360) < 0 && (e += 360), e),
        ey = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
        ev = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
        ex = {
          x: 12,
          y: 13,
          z: 14,
          translateX: 12,
          translateY: 13,
          translateZ: 14,
          scaleX: ey,
          scaleY: ev,
          scale: (e) => (ey(e) + ev(e)) / 2,
          rotateX: (e) => eg(ef(Math.atan2(e[6], e[5]))),
          rotateY: (e) => eg(ef(Math.atan2(-e[2], e[0]))),
          rotateZ: ep,
          rotate: ep,
          skewX: (e) => ef(Math.atan(e[4])),
          skewY: (e) => ef(Math.atan(e[1])),
          skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
        };
      function eb(e) {
        return e.includes("scale") ? 1 : 0;
      }
      function ew(e, t) {
        let n, r;
        if (!e || "none" === e) return eb(t);
        let i = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
        if (i) ((n = ex), (r = i));
        else {
          let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
          ((n = em), (r = t));
        }
        if (!r) return eb(t);
        let o = n[t],
          l = r[1].split(",").map(eS);
        return "function" == typeof o ? o(l) : l[o];
      }
      let ek = (e, t) => {
        let { transform: n = "none" } = getComputedStyle(e);
        return ew(n, t);
      };
      function eS(e) {
        return parseFloat(e.trim());
      }
      let eC = (e) => e === u || e === C,
        eE = new Set(["x", "y", "z"]),
        eT = l.filter((e) => !eE.has(e)),
        eP = {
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
          x: (e, { transform: t }) => ew(t, "x"),
          y: (e, { transform: t }) => ew(t, "y"),
        };
      ((eP.translateX = eP.x), (eP.translateY = eP.y));
      let eA = (e) => e,
        eM = {},
        eD = [
          "setup",
          "read",
          "resolveKeyframes",
          "preUpdate",
          "update",
          "preRender",
          "render",
          "postRender",
        ],
        eR = { value: null, addProjectionMetrics: null };
      function eL(e, t) {
        let n = !1,
          r = !0,
          i = { delta: 0, timestamp: 0, isProcessing: !1 },
          o = () => (n = !0),
          l = eD.reduce(
            (e, n) => (
              (e[n] = (function (e, t) {
                let n = new Set(),
                  r = new Set(),
                  i = !1,
                  o = !1,
                  l = new WeakSet(),
                  a = { delta: 0, timestamp: 0, isProcessing: !1 },
                  s = 0;
                function u(t) {
                  (l.has(t) && (c.schedule(t), e()), s++, t(a));
                }
                let c = {
                  schedule: (e, t = !1, o = !1) => {
                    let a = o && i ? n : r;
                    return (t && l.add(e), a.add(e), e);
                  },
                  cancel: (e) => {
                    (r.delete(e), l.delete(e));
                  },
                  process: (e) => {
                    if (((a = e), i)) {
                      o = !0;
                      return;
                    }
                    i = !0;
                    let l = n;
                    ((n = r),
                      (r = l),
                      n.forEach(u),
                      t && eR.value && eR.value.frameloop[t].push(s),
                      (s = 0),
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
            setup: a,
            read: s,
            resolveKeyframes: u,
            preUpdate: c,
            update: d,
            preRender: h,
            render: f,
            postRender: p,
          } = l,
          m = () => {
            let o = eM.useManualTiming,
              l = o ? i.timestamp : performance.now();
            ((n = !1),
              o || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(l - i.timestamp, 40), 1)),
              (i.timestamp = l),
              (i.isProcessing = !0),
              a.process(i),
              s.process(i),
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
          schedule: eD.reduce((e, t) => {
            let r = l[t];
            return ((e[t] = (e, t = !1, i = !1) => (n || g(), r.schedule(e, t, i))), e);
          }, {}),
          cancel: (e) => {
            for (let t = 0; t < eD.length; t++) l[eD[t]].cancel(e);
          },
          state: i,
          steps: l,
        };
      }
      let {
          schedule: eI,
          cancel: eO,
          state: ej,
          steps: eF,
        } = eL("undefined" != typeof requestAnimationFrame ? requestAnimationFrame : eA, !0),
        eV = new Set(),
        eN = !1,
        ez = !1,
        eB = !1;
      function e_() {
        if (ez) {
          let e = Array.from(eV).filter((e) => e.needsMeasurement),
            t = new Set(e.map((e) => e.element)),
            n = new Map();
          (t.forEach((e) => {
            let t = (function (e) {
              let t = [];
              return (
                eT.forEach((n) => {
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
        ((ez = !1), (eN = !1), eV.forEach((e) => e.complete(eB)), eV.clear());
      }
      function eU() {
        eV.forEach((e) => {
          (e.readKeyframes(), e.needsMeasurement && (ez = !0));
        });
      }
      class eH {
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
              ? (eV.add(this), eN || ((eN = !0), eI.read(eU), eI.resolveKeyframes(e_)))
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
            eV.delete(this));
        }
        cancel() {
          "scheduled" === this.state && (eV.delete(this), (this.state = "pending"));
        }
        resume() {
          "pending" === this.state && this.scheduleResolve();
        }
      }
      let eW = (e) => /^0[^.\s]+$/u.test(e),
        e$ = new Set([U, H]);
      function eq(e, t) {
        let n = Z(e);
        return (e$.has(n) || (n = N), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0);
      }
      let eZ = new Set(["auto", "none", "0"]);
      class eY extends eH {
        constructor(e, t, n, r, i) {
          super(e, t, n, r, i, !0);
        }
        readKeyframes() {
          let { unresolvedKeyframes: e, element: t, name: n } = this;
          if (!t || !t.current) return;
          super.readKeyframes();
          for (let n = 0; n < e.length; n++) {
            let r = e[n];
            if ("string" == typeof r && eu((r = r.trim()))) {
              let i = (function e(t, n, r = 1) {
                ei(
                  r <= 4,
                  `Max CSS variable fallback depth detected in property "${t}". This may indicate a circular fallback dependency.`,
                  "max-css-var-depth",
                );
                let [i, o] = (function (e) {
                  let t = eh.exec(e);
                  if (!t) return [,];
                  let [, n, r, i] = t;
                  return [`--${n ?? r}`, i];
                })(t);
                if (!i) return;
                let l = window.getComputedStyle(n).getPropertyValue(i);
                if (l) {
                  let e = l.trim();
                  return eo(e) ? parseFloat(e) : e;
                }
                return eu(o) ? e(o, n, r + 1) : o;
              })(r, t.current);
              (void 0 !== i && (e[n] = i), n === e.length - 1 && (this.finalKeyframe = r));
            }
          }
          if ((this.resolveNoneKeyframes(), !J.has(n) || 2 !== e.length)) return;
          let [r, i] = e,
            o = en(r),
            l = en(i);
          if (ed(r) !== ed(i) && eP[n]) {
            this.needsMeasurement = !0;
            return;
          }
          if (o !== l) {
            if (eC(o) && eC(l))
              for (let t = 0; t < e.length; t++) {
                let n = e[t];
                "string" == typeof n && (e[t] = parseFloat(n));
              }
            else eP[n] && (this.needsMeasurement = !0);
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
                : null === r || "none" === r || "0" === r || eW(r))) &&
              n.push(t);
          }
          n.length &&
            (function (e, t, n) {
              let r,
                i = 0;
              for (; i < e.length && !r; ) {
                let t = e[i];
                ("string" == typeof t && !eZ.has(t) && O(t).values.length && (r = e[i]), i++);
              }
              if (r && n) for (let i of t) e[i] = eq(n, r);
            })(e, n, t);
        }
        measureInitialState() {
          let { element: e, unresolvedKeyframes: t, name: n } = this;
          if (!e || !e.current) return;
          ("height" === n && (this.suspendedScrollY = window.pageYOffset),
            (this.measuredOrigin = eP[n](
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
          ((n[i] = eP[t](e.measureViewportBox(), window.getComputedStyle(e.current))),
            null !== o && void 0 === this.finalKeyframe && (this.finalKeyframe = o),
            this.removedTransforms?.length &&
              this.removedTransforms.forEach(([t, n]) => {
                e.getValue(t).set(n);
              }),
            this.resolveNoneKeyframes());
        }
      }
      let eK = (e) => 1e3 * e,
        eX = (e) => e / 1e3;
      function eG(e, t) {
        -1 === e.indexOf(t) && e.push(t);
      }
      function eQ(e, t) {
        let n = e.indexOf(t);
        n > -1 && e.splice(n, 1);
      }
      class eJ {
        constructor() {
          this.subscriptions = [];
        }
        add(e) {
          return (eG(this.subscriptions, e), () => eQ(this.subscriptions, e));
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
      let e0 = (e) => e.startsWith("--");
      function e1(e, t, n) {
        e0(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
      }
      function e2(e) {
        let t;
        return () => (void 0 === t && (t = e()), t);
      }
      let e4 = {};
      function e5(e, t) {
        let n = e2(e);
        return () => e4[t] ?? n();
      }
      let e3 = e5(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
        e9 = (e) => null !== e;
      function e6(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
        let o = e.filter(e9),
          l = i < 0 || (t && "loop" !== n && t % 2 == 1) ? 0 : o.length - 1;
        return l && void 0 !== r ? r : o[l];
      }
      class e7 {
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
      let e8 = { layout: 0, mainThread: 0, waapi: 0 },
        te = (e) => Array.isArray(e) && "number" == typeof e[0],
        tt = e5(() => {
          try {
            document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
          } catch (e) {
            return !1;
          }
          return !0;
        }, "linearEasing"),
        tn = (e, t, n = 10) => {
          let r = "",
            i = Math.max(Math.round(t / n), 2);
          for (let t = 0; t < i; t++) r += Math.round(1e4 * e(t / (i - 1))) / 1e4 + ", ";
          return `linear(${r.substring(0, r.length - 2)})`;
        },
        tr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
        ti = {
          linear: "linear",
          ease: "ease",
          easeIn: "ease-in",
          easeOut: "ease-out",
          easeInOut: "ease-in-out",
          circIn: tr([0, 0.65, 0.55, 1]),
          circOut: tr([0.55, 0, 1, 0.45]),
          backIn: tr([0.31, 0.01, 0.66, -0.59]),
          backOut: tr([0.33, 1.53, 0.69, 0.99]),
        };
      function to(e) {
        return "function" == typeof e && "applyToOptions" in e;
      }
      class tl extends e7 {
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
            finalKeyframe: l,
            onComplete: a,
          } = e;
          ((this.isPseudoElement = !!i),
            (this.allowFlatten = o),
            (this.options = e),
            ei(
              "string" != typeof e.type,
              'Mini animate() doesn\'t support "type" as a string.',
              "mini-spring",
            ));
          let s = (function ({ type: e, ...t }) {
            return to(e) && tt()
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
              repeatType: l = "loop",
              ease: a = "easeOut",
              times: s,
            } = {},
            u,
          ) {
            let c = { [t]: n };
            s && (c.offset = s);
            let d = (function e(t, n) {
              if (t)
                return "function" == typeof t
                  ? tt()
                    ? tn(t, n)
                    : "ease-out"
                  : te(t)
                    ? tr(t)
                    : Array.isArray(t)
                      ? t.map((t) => e(t, n) || ti.easeOut)
                      : ti[t];
            })(a, i);
            (Array.isArray(d) && (c.easing = d), eR.value && e8.waapi++);
            let h = {
              delay: r,
              duration: i,
              easing: Array.isArray(d) ? "linear" : d,
              fill: "both",
              iterations: o + 1,
              direction: "reverse" === l ? "alternate" : "normal",
            };
            u && (h.pseudoElement = u);
            let f = e.animate(c, h);
            return (
              eR.value &&
                f.finished.finally(() => {
                  e8.waapi--;
                }),
              f
            );
          })(t, n, r, s, i)),
            !1 === s.autoplay && this.animation.pause(),
            (this.animation.onfinish = () => {
              if (((this.finishedTime = this.time), !i)) {
                let e = e6(r, this.options, l, this.speed);
                (this.updateMotionValue && this.updateMotionValue(e),
                  e1(t, n, e),
                  this.animation.cancel());
              }
              (a?.(), this.notifyFinished());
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
          return eX(Number(this.animation.effect?.getComputedTiming?.().duration || 0));
        }
        get iterationDuration() {
          let { delay: e = 0 } = this.options || {};
          return this.duration + eX(e);
        }
        get time() {
          return eX(Number(this.animation.currentTime) || 0);
        }
        set time(e) {
          let t = null !== this.finishedTime;
          ((this.manualStartTime = null),
            (this.finishedTime = null),
            (this.animation.currentTime = eK(e)),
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
          e && e3())
            ? ((this.animation.timeline = e),
              t && (this.animation.rangeStart = t),
              n && (this.animation.rangeEnd = n),
              eA)
            : r(this);
        }
      }
      let ta = new Set(["opacity", "clipPath", "filter", "transform"]),
        { schedule: ts, cancel: tu } = eL(queueMicrotask, !1);
      function tc() {
        r = void 0;
      }
      let td = {
          now: () => (
            void 0 === r &&
              td.set(ej.isProcessing || eM.useManualTiming ? ej.timestamp : performance.now()),
            r
          ),
          set: (e) => {
            ((r = e), queueMicrotask(tc));
          },
        },
        th = (e) => !isNaN(parseFloat(e)),
        tf = { current: void 0 };
      class tp {
        constructor(e, t = {}) {
          ((this.canTrackVelocity = null),
            (this.events = {}),
            (this.updateAndNotify = (e) => {
              let t = td.now();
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
            (this.updatedAt = td.now()),
            null === this.canTrackVelocity &&
              void 0 !== e &&
              (this.canTrackVelocity = th(this.current)));
        }
        setPrevFrameValue(e = this.current) {
          ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
        }
        onChange(e) {
          return this.on("change", e);
        }
        on(e, t) {
          this.events[e] || (this.events[e] = new eJ());
          let n = this.events[e].add(t);
          return "change" === e
            ? () => {
                (n(),
                  eI.read(() => {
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
          return (tf.current && tf.current.push(this), this.current);
        }
        getPrevious() {
          return this.prev;
        }
        getVelocity() {
          var e;
          let t = td.now();
          if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30)
            return 0;
          let n = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
          return (
            (e = parseFloat(this.current) - parseFloat(this.prevFrameValue)), n ? (1e3 / n) * e : 0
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
      function tm(e, t) {
        return new tp(e, t);
      }
      let tg = [...et, M, N],
        ty = (e) => tg.find(ee(e)),
        tv = new WeakMap();
      function tx(e) {
        return null !== e && "object" == typeof e && "function" == typeof e.start;
      }
      function tb(e) {
        return "string" == typeof e || Array.isArray(e);
      }
      let tw = [
          "animate",
          "whileInView",
          "whileFocus",
          "whileHover",
          "whileTap",
          "whileDrag",
          "exit",
        ],
        tk = ["initial", ...tw];
      function tS(e) {
        return tx(e.animate) || tk.some((t) => tb(e[t]));
      }
      function tC(e) {
        return !!(tS(e) || e.variants);
      }
      let tE = { current: null },
        tT = { current: !1 },
        tP = "undefined" != typeof window;
      function tA(e) {
        let t = [{}, {}];
        return (
          e?.values.forEach((e, n) => {
            ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
          }),
          t
        );
      }
      function tM(e, t, n, r) {
        if ("function" == typeof t) {
          let [i, o] = tA(r);
          t = t(void 0 !== n ? n : e.custom, i, o);
        }
        if (("string" == typeof t && (t = e.variants && e.variants[t]), "function" == typeof t)) {
          let [i, o] = tA(r);
          t = t(void 0 !== n ? n : e.custom, i, o);
        }
        return t;
      }
      let tD = [
          "AnimationStart",
          "AnimationComplete",
          "Update",
          "BeforeLayoutMeasure",
          "LayoutMeasure",
          "LayoutAnimationStart",
          "LayoutAnimationComplete",
        ],
        tR = {};
      class tL {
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
            visualState: l,
          },
          a = {},
        ) {
          ((this.current = null),
            (this.children = new Set()),
            (this.isVariantNode = !1),
            (this.isControllingVariants = !1),
            (this.shouldReduceMotion = null),
            (this.shouldSkipAnimations = !1),
            (this.values = new Map()),
            (this.KeyframeResolver = eH),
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
              let e = td.now();
              this.renderScheduledAt < e &&
                ((this.renderScheduledAt = e), eI.render(this.render, !1, !0));
            }));
          let { latestValues: s, renderState: u } = l;
          ((this.latestValues = s),
            (this.baseTarget = { ...s }),
            (this.initialValues = t.initial ? { ...s } : {}),
            (this.renderState = u),
            (this.parent = e),
            (this.props = t),
            (this.presenceContext = n),
            (this.depth = e ? e.depth + 1 : 0),
            (this.reducedMotionConfig = r),
            (this.skipAnimationsConfig = i),
            (this.options = a),
            (this.blockInitialAnimation = !!o),
            (this.isControllingVariants = tS(t)),
            (this.isVariantNode = tC(t)),
            this.isVariantNode && (this.variantChildren = new Set()),
            (this.manuallyAnimateOnMount = !!(e && e.current)));
          let { willChange: c, ...d } = this.scrapeMotionValuesFromProps(t, {}, this);
          for (let e in d) {
            let t = d[e];
            void 0 !== s[e] && Q(t) && t.set(s[e]);
          }
        }
        mount(e) {
          if (this.hasBeenMounted)
            for (let e in this.initialValues)
              (this.values.get(e)?.jump(this.initialValues[e]),
                (this.latestValues[e] = this.initialValues[e]));
          ((this.current = e),
            tv.set(e, this),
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
                : (tT.current ||
                    (function () {
                      if (((tT.current = !0), tP)) {
                        if (window.matchMedia) {
                          let e = window.matchMedia("(prefers-reduced-motion)"),
                            t = () => (tE.current = e.matches);
                          (e.addEventListener("change", t), t());
                        } else tE.current = !1;
                      }
                    })(),
                  (this.shouldReduceMotion = tE.current)),
            (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
            this.parent?.addChild(this),
            this.update(this.props, this.presenceContext),
            (this.hasBeenMounted = !0));
        }
        unmount() {
          for (let e in (this.projection && this.projection.unmount(),
          eO(this.notifyUpdate),
          eO(this.render),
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
            t.accelerate && ta.has(e) && this.current instanceof HTMLElement)
          ) {
            let { factory: n, keyframes: r, times: i, ease: o, duration: l } = t.accelerate,
              a = new tl({
                element: this.current,
                name: e,
                keyframes: r,
                times: i,
                ease: o,
                duration: eK(l),
              }),
              s = n(a);
            this.valueSubscriptions.set(e, () => {
              (s(), a.cancel());
            });
            return;
          }
          let r = a.has(e);
          r && this.onBindTransform && this.onBindTransform();
          let i = t.on("change", (t) => {
            ((this.latestValues[e] = t),
              this.props.onUpdate && eI.preRender(this.notifyUpdate),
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
          for (e in tR) {
            let t = tR[e];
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
          return this.current ? this.measureInstanceViewportBox(this.current, this.props) : G();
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
          for (let t = 0; t < tD.length; t++) {
            let n = tD[t];
            this.propEventSubscriptions[n] &&
              (this.propEventSubscriptions[n](), delete this.propEventSubscriptions[n]);
            let r = e["on" + n];
            r && (this.propEventSubscriptions[n] = this.on(n, r));
          }
          ((this.prevMotionValues = (function (e, t, n) {
            for (let r in t) {
              let i = t[r],
                o = n[r];
              if (Q(i)) e.addValue(r, i);
              else if (Q(o)) e.addValue(r, tm(i, { owner: e }));
              else if (o !== i) {
                if (e.hasValue(r)) {
                  let t = e.getValue(r);
                  !0 === t.liveStyle ? t.jump(i) : t.hasAnimated || t.set(i);
                } else {
                  let t = e.getStaticValue(r);
                  e.addValue(r, tm(void 0 !== t ? t : i, { owner: e }));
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
              ((n = tm(null === t ? void 0 : t, { owner: this })), this.addValue(e, n)),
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
              ("string" == typeof n && (eo(n) || eW(n))
                ? (n = parseFloat(n))
                : !ty(n) && N.test(t) && (n = eq(e, t)),
              this.setBaseTarget(e, Q(n) ? n.get() : n)),
            Q(n) ? n.get() : n
          );
        }
        setBaseTarget(e, t) {
          this.baseTarget[e] = t;
        }
        getBaseTarget(e) {
          let t;
          let { initial: n } = this.props;
          if ("string" == typeof n || "object" == typeof n) {
            let r = tM(this.props, n, this.presenceContext?.custom);
            r && (t = r[e]);
          }
          if (n && void 0 !== t) return t;
          let r = this.getBaseTargetFromProps(this.props, e);
          return void 0 === r || Q(r)
            ? void 0 !== this.initialValues[e] && void 0 === t
              ? void 0
              : this.baseTarget[e]
            : r;
        }
        on(e, t) {
          return (this.events[e] || (this.events[e] = new eJ()), this.events[e].add(t));
        }
        notify(e, ...t) {
          this.events[e] && this.events[e].notify(...t);
        }
        scheduleRenderMicrotask() {
          ts.render(this.render);
        }
      }
      class tI extends tL {
        constructor() {
          (super(...arguments), (this.KeyframeResolver = eY));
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
          Q(e) &&
            (this.childSubscription = e.on("change", (e) => {
              this.current && (this.current.textContent = `${e}`);
            }));
        }
      }
      function tO(e) {
        return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
      }
      let tj = (e, t) => (t && "number" == typeof e ? t.transform(e) : e),
        tF = {
          x: "translateX",
          y: "translateY",
          z: "translateZ",
          transformPerspective: "perspective",
        },
        tV = l.length;
      function tN(e, t, n) {
        let { style: r, vars: i, transformOrigin: o } = e,
          s = !1,
          u = !1;
        for (let e in t) {
          let n = t[e];
          if (a.has(e)) {
            s = !0;
            continue;
          }
          if (ea(e)) {
            i[e] = n;
            continue;
          }
          {
            let t = tj(n, $[e]);
            e.startsWith("origin") ? ((u = !0), (o[e] = t)) : (r[e] = t);
          }
        }
        if (
          (!t.transform &&
            (s || n
              ? (r.transform = (function (e, t, n) {
                  let r = "",
                    i = !0;
                  for (let o = 0; o < tV; o++) {
                    let a = l[o],
                      s = e[a];
                    if (void 0 === s) continue;
                    let u = !0;
                    if ("number" == typeof s) u = s === (a.startsWith("scale") ? 1 : 0);
                    else {
                      let e = parseFloat(s);
                      u = a.startsWith("scale") ? 1 === e : 0 === e;
                    }
                    if (!u || n) {
                      let e = tj(s, $[a]);
                      if (!u) {
                        i = !1;
                        let t = tF[a] || a;
                        r += `${t}(${e}) `;
                      }
                      n && (t[a] = e);
                    }
                  }
                  return ((r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r);
                })(t, e.transform, n))
              : r.transform && (r.transform = "none")),
          u)
        ) {
          let { originX: e = "50%", originY: t = "50%", originZ: n = 0 } = o;
          r.transformOrigin = `${e} ${t} ${n}`;
        }
      }
      let tz = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
        tB = { offset: "strokeDashoffset", array: "strokeDasharray" },
        t_ = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
      function tU(
        e,
        {
          attrX: t,
          attrY: n,
          attrScale: r,
          pathLength: i,
          pathSpacing: o = 1,
          pathOffset: l = 0,
          ...a
        },
        s,
        u,
        c,
      ) {
        if ((tN(e, a, u), s)) {
          e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
          return;
        }
        ((e.attrs = e.style), (e.style = {}));
        let { attrs: d, style: h } = e;
        for (let e of (d.transform && ((h.transform = d.transform), delete d.transform),
        (h.transform || d.transformOrigin) &&
          ((h.transformOrigin = d.transformOrigin ?? "50% 50%"), delete d.transformOrigin),
        h.transform && ((h.transformBox = c?.transformBox ?? "fill-box"), delete d.transformBox),
        t_))
          void 0 !== d[e] && ((h[e] = d[e]), delete d[e]);
        (void 0 !== t && (d.x = t),
          void 0 !== n && (d.y = n),
          void 0 !== r && (d.scale = r),
          void 0 !== i &&
            (function (e, t, n = 1, r = 0, i = !0) {
              e.pathLength = 1;
              let o = i ? tz : tB;
              ((e[o.offset] = `${-r}`), (e[o.array] = `${t} ${n}`));
            })(d, i, o, l, !1));
      }
      let tH = new Set([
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
        tW = (e) => "string" == typeof e && "svg" === e.toLowerCase();
      function t$(e, { style: t, vars: n }, r, i) {
        let o;
        let l = e.style;
        for (o in t) l[o] = t[o];
        for (o in (i?.applyProjectionStyles(l, r), n)) l.setProperty(o, n[o]);
      }
      function tq(e, t) {
        return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
      }
      let tZ = {
          correct: (e, t) => {
            if (!t.target) return e;
            if ("string" == typeof e) {
              if (!C.test(e)) return e;
              e = parseFloat(e);
            }
            let n = tq(e, t.target.x),
              r = tq(e, t.target.y);
            return `${n}% ${r}%`;
          },
        },
        tY = (e, t, n) => e + (t - e) * n,
        tK = {
          borderRadius: {
            ...tZ,
            applyTo: [
              "borderTopLeftRadius",
              "borderTopRightRadius",
              "borderBottomLeftRadius",
              "borderBottomRightRadius",
            ],
          },
          borderTopLeftRadius: tZ,
          borderTopRightRadius: tZ,
          borderBottomLeftRadius: tZ,
          borderBottomRightRadius: tZ,
          boxShadow: {
            correct: (e, { treeScale: t, projectionDelta: n }) => {
              let r = N.parse(e);
              if (r.length > 5) return e;
              let i = N.createTransformer(e),
                o = "number" != typeof r[0] ? 1 : 0,
                l = n.x.scale * t.x,
                a = n.y.scale * t.y;
              ((r[0 + o] /= l), (r[1 + o] /= a));
              let s = tY(l, a, 0.5);
              return (
                "number" == typeof r[2 + o] && (r[2 + o] /= s),
                "number" == typeof r[3 + o] && (r[3 + o] /= s),
                i(r)
              );
            },
          },
        };
      function tX(e, { layout: t, layoutId: n }) {
        return (
          a.has(e) ||
          e.startsWith("origin") ||
          ((t || void 0 !== n) && (!!tK[e] || "opacity" === e))
        );
      }
      function tG(e, t, n) {
        let r = e.style,
          i = t?.style,
          o = {};
        if (!r) return o;
        for (let t in r)
          (Q(r[t]) || (i && Q(i[t])) || tX(t, e) || n?.getValue(t)?.liveStyle !== void 0) &&
            (o[t] = r[t]);
        return o;
      }
      function tQ(e, t, n) {
        let r = tG(e, t, n);
        for (let n in e)
          (Q(e[n]) || Q(t[n])) &&
            (r[-1 !== l.indexOf(n) ? "attr" + n.charAt(0).toUpperCase() + n.substring(1) : n] =
              e[n]);
        return r;
      }
      class tJ extends tI {
        constructor() {
          (super(...arguments),
            (this.type = "svg"),
            (this.isSVGTag = !1),
            (this.measureInstanceViewportBox = G));
        }
        getBaseTargetFromProps(e, t) {
          return e[t];
        }
        readValueFromInstance(e, t) {
          if (a.has(t)) {
            let e = Z(t);
            return (e && e.default) || 0;
          }
          return ((t = tH.has(t) ? t : tO(t)), e.getAttribute(t));
        }
        scrapeMotionValuesFromProps(e, t, n) {
          return tQ(e, t, n);
        }
        build(e, t, n) {
          tU(e, t, this.isSVGTag, n.transformTemplate, n.style);
        }
        renderInstance(e, t, n, r) {
          !(function (e, t, n, r) {
            for (let n in (t$(e, t, void 0, r), t.attrs))
              e.setAttribute(tH.has(n) ? n : tO(n), t.attrs[n]);
          })(e, t, 0, r);
        }
        mount(e) {
          ((this.isSVGTag = tW(e.tagName)), super.mount(e));
        }
      }
      function t0({ top: e, left: t, right: n, bottom: r }) {
        return { x: { min: t, max: n }, y: { min: e, max: r } };
      }
      function t1(e) {
        return void 0 === e || 1 === e;
      }
      function t2({ scale: e, scaleX: t, scaleY: n }) {
        return !t1(e) || !t1(t) || !t1(n);
      }
      function t4(e) {
        return t2(e) || t5(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
      }
      function t5(e) {
        var t, n;
        return ((t = e.x) && "0%" !== t) || ((n = e.y) && "0%" !== n);
      }
      function t3(e, t, n, r, i) {
        return (void 0 !== i && (e = r + i * (e - r)), r + n * (e - r) + t);
      }
      function t9(e, t = 0, n = 1, r, i) {
        ((e.min = t3(e.min, t, n, r, i)), (e.max = t3(e.max, t, n, r, i)));
      }
      function t6(e, { x: t, y: n }) {
        (t9(e.x, t.translate, t.scale, t.originPoint),
          t9(e.y, n.translate, n.scale, n.originPoint));
      }
      function t7(e, t) {
        ((e.min += t), (e.max += t));
      }
      function t8(e, t, n, r, i = 0.5) {
        let o = tY(e.min, e.max, i);
        t9(e, t, n, o, r);
      }
      function ne(e, t) {
        return "string" == typeof e ? (parseFloat(e) / 100) * (t.max - t.min) : e;
      }
      function nt(e, t, n) {
        let r = n ?? e;
        (t8(e.x, ne(t.x, r.x), t.scaleX, t.scale, t.originX),
          t8(e.y, ne(t.y, r.y), t.scaleY, t.scale, t.originY));
      }
      function nn(e, t) {
        return t0(
          (function (e, t) {
            if (!t) return e;
            let n = t({ x: e.left, y: e.top }),
              r = t({ x: e.right, y: e.bottom });
            return { top: n.y, left: n.x, bottom: r.y, right: r.x };
          })(e.getBoundingClientRect(), t),
        );
      }
      class nr extends tI {
        constructor() {
          (super(...arguments), (this.type = "html"), (this.renderInstance = t$));
        }
        readValueFromInstance(e, t) {
          if (a.has(t)) return this.projection?.isProjecting ? eb(t) : ek(e, t);
          {
            let n = window.getComputedStyle(e),
              r = (ea(t) ? n.getPropertyValue(t) : n[t]) || 0;
            return "string" == typeof r ? r.trim() : r;
          }
        }
        measureInstanceViewportBox(e, { transformPagePoint: t }) {
          return nn(e, t);
        }
        build(e, t, n) {
          tN(e, t, n.transformTemplate);
        }
        scrapeMotionValuesFromProps(e, t, n) {
          return tG(e, t, n);
        }
      }
      var ni,
        no = n(2265);
      let nl = [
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
      function na(e) {
        if ("string" != typeof e || e.includes("-"));
        else if (nl.indexOf(e) > -1 || /[A-Z]/u.test(e)) return !0;
        return !1;
      }
      var ns = n(7437),
        nu = n(8881);
      let nc = (0, no.createContext)({ strict: !1 });
      var nd = n(5750);
      let nh = (0, no.createContext)({});
      function nf(e) {
        return Array.isArray(e) ? e.join(" ") : e;
      }
      let np = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
      function nm(e, t, n) {
        for (let r in t) Q(t[r]) || tX(r, n) || (e[r] = t[r]);
      }
      let ng = () => ({ ...np(), attrs: {} }),
        ny = new Set([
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
      function nv(e) {
        return (
          e.startsWith("while") ||
          (e.startsWith("drag") && "draggable" !== e) ||
          e.startsWith("layout") ||
          e.startsWith("onTap") ||
          e.startsWith("onPan") ||
          e.startsWith("onLayout") ||
          ny.has(e)
        );
      }
      let nx = (e) => !nv(e);
      try {
        ((ni = require("@emotion/is-prop-valid").default),
          "function" == typeof ni && (nx = (e) => (e.startsWith("on") ? !nv(e) : ni(e))));
      } catch {}
      function nb(e) {
        return Q(e) ? e.get() : e;
      }
      var nw = n(4252),
        nk = n(3576);
      let nS = (e) => (t, n) => {
          let r = (0, no.useContext)(nh),
            i = (0, no.useContext)(nw.O),
            o = () =>
              (function (e, t, n, r) {
                let { scrapeMotionValuesFromProps: i, createRenderState: o } = e;
                return {
                  latestValues: (function (e, t, n, r) {
                    let i = {},
                      o = r(e, {});
                    for (let e in o) i[e] = nb(o[e]);
                    let { initial: l, animate: a } = e,
                      s = tS(e),
                      u = tC(e);
                    t &&
                      u &&
                      !s &&
                      !1 !== e.inherit &&
                      (void 0 === l && (l = t.initial), void 0 === a && (a = t.animate));
                    let c = !!n && !1 === n.initial,
                      d = (c = c || !1 === l) ? a : l;
                    if (d && "boolean" != typeof d && !tx(d)) {
                      let t = Array.isArray(d) ? d : [d];
                      for (let n = 0; n < t.length; n++) {
                        let r = tM(e, t[n]);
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
                  })(t, n, r, i),
                  renderState: o(),
                };
              })(e, t, r, i);
          return n ? o() : (0, nk.h)(o);
        },
        nC = nS({ scrapeMotionValuesFromProps: tG, createRenderState: np }),
        nE = nS({ scrapeMotionValuesFromProps: tQ, createRenderState: ng }),
        nT = {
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
        nP = !1;
      function nA() {
        return (
          !(function () {
            if (nP) return;
            let e = {};
            for (let t in nT) e[t] = { isEnabled: (e) => nT[t].some((t) => !!e[t]) };
            ((tR = e), (nP = !0));
          })(),
          tR
        );
      }
      let nM = Symbol.for("motionComponentSymbol"),
        nD = "data-" + tO("framerAppearId"),
        nR = (0, no.createContext)({});
      function nL(e) {
        return e && "object" == typeof e && Object.prototype.hasOwnProperty.call(e, "current");
      }
      var nI = n(2014);
      function nO(e) {
        var t, n;
        let { forwardMotionProps: r = !1, type: i } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          o = arguments.length > 2 ? arguments[2] : void 0,
          l = arguments.length > 3 ? arguments[3] : void 0;
        o &&
          (function (e) {
            let t = nA();
            for (let n in e) t[n] = { ...t[n], ...e[n] };
            tR = t;
          })(o);
        let a = i ? "svg" === i : na(e),
          s = a ? nE : nC;
        function u(t, n) {
          let i;
          let o = {
              ...(0, no.useContext)(nd._),
              ...t,
              layoutId: (function (e) {
                let { layoutId: t } = e,
                  n = (0, no.useContext)(nu.p).id;
                return n && void 0 !== t ? n + "-" + t : t;
              })(t),
            },
            { isStatic: u } = o,
            c = (function (e) {
              let { initial: t, animate: n } = (function (e, t) {
                if (tS(e)) {
                  let { initial: t, animate: n } = e;
                  return { initial: !1 === t || tb(t) ? t : void 0, animate: tb(n) ? n : void 0 };
                }
                return !1 !== e.inherit ? t : {};
              })(e, (0, no.useContext)(nh));
              return (0, no.useMemo)(() => ({ initial: t, animate: n }), [nf(t), nf(n)]);
            })(t),
            d = s(t, u);
          if (!u && "undefined" != typeof window) {
            (0, no.useContext)(nc).strict;
            let t = (function (e) {
              let { drag: t, layout: n } = nA();
              if (!t && !n) return {};
              let r = { ...t, ...n };
              return {
                MeasureLayout:
                  (null == t ? void 0 : t.isEnabled(e)) || (null == n ? void 0 : n.isEnabled(e))
                    ? r.MeasureLayout
                    : void 0,
                ProjectionNode: r.ProjectionNode,
              };
            })(o);
            ((i = t.MeasureLayout),
              (c.visualElement = (function (e, t, n, r, i, o) {
                var l, a, s, u;
                let { visualElement: c } = (0, no.useContext)(nh),
                  d = (0, no.useContext)(nc),
                  h = (0, no.useContext)(nw.O),
                  f = (0, no.useContext)(nd._),
                  p = f.reducedMotion,
                  m = f.skipAnimations,
                  g = (0, no.useRef)(null),
                  y = (0, no.useRef)(!1);
                ((r = r || d.renderer),
                  !g.current &&
                    r &&
                    ((g.current = r(e, {
                      visualState: t,
                      parent: c,
                      props: n,
                      presenceContext: h,
                      blockInitialAnimation: !!h && !1 === h.initial,
                      reducedMotionConfig: p,
                      skipAnimations: m,
                      isSVG: o,
                    })),
                    y.current && g.current && (g.current.manuallyAnimateOnMount = !0)));
                let v = g.current,
                  x = (0, no.useContext)(nR);
                v &&
                  !v.projection &&
                  i &&
                  ("html" === v.type || "svg" === v.type) &&
                  (function (e, t, n, r) {
                    let {
                      layoutId: i,
                      layout: o,
                      drag: l,
                      dragConstraints: a,
                      layoutScroll: s,
                      layoutRoot: u,
                      layoutAnchor: c,
                      layoutCrossfade: d,
                    } = t;
                    ((e.projection = new n(
                      e.latestValues,
                      t["data-framer-portal-id"]
                        ? void 0
                        : (function e(t) {
                            if (t)
                              return !1 !== t.options.allowProjection ? t.projection : e(t.parent);
                          })(e.parent),
                    )),
                      e.projection.setOptions({
                        layoutId: i,
                        layout: o,
                        alwaysMeasureLayout: !!l || (a && nL(a)),
                        visualElement: e,
                        animationType: "string" == typeof o ? o : "both",
                        initialPromotionConfig: r,
                        crossfade: d,
                        layoutScroll: s,
                        layoutRoot: u,
                        layoutAnchor: c,
                      }));
                  })(g.current, n, i, x);
                let b = (0, no.useRef)(!1);
                (0, no.useInsertionEffect)(() => {
                  v && b.current && v.update(n, h);
                });
                let w = n[nD],
                  k = (0, no.useRef)(
                    !!w &&
                      "undefined" != typeof window &&
                      !(null === (l = (a = window).MotionHandoffIsComplete) || void 0 === l
                        ? void 0
                        : l.call(a, w)) &&
                      (null === (s = (u = window).MotionHasOptimisedAnimation) || void 0 === s
                        ? void 0
                        : s.call(u, w)),
                  );
                return (
                  (0, nI.L)(() => {
                    ((y.current = !0),
                      v &&
                        ((b.current = !0),
                        (window.MotionIsMounted = !0),
                        v.updateFeatures(),
                        v.scheduleRenderMicrotask(),
                        k.current && v.animationState && v.animationState.animateChanges()));
                  }),
                  (0, no.useEffect)(() => {
                    v &&
                      (!k.current && v.animationState && v.animationState.animateChanges(),
                      k.current &&
                        (queueMicrotask(() => {
                          var e, t;
                          null === (e = (t = window).MotionHandoffMarkAsComplete) ||
                            void 0 === e ||
                            e.call(t, w);
                        }),
                        (k.current = !1)),
                      (v.enteringChildren = void 0));
                  }),
                  v
                );
              })(e, d, o, l, t.ProjectionNode, a)));
          }
          return (0, ns.jsxs)(nh.Provider, {
            value: c,
            children: [
              i && c.visualElement
                ? (0, ns.jsx)(i, { visualElement: c.visualElement, ...o })
                : null,
              (function (e, t, n, r, i) {
                let { latestValues: o } = r,
                  l = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
                  a = arguments.length > 6 ? arguments[6] : void 0,
                  s = (
                    (null != a ? a : na(e))
                      ? function (e, t, n, r) {
                          let i = (0, no.useMemo)(() => {
                            let n = ng();
                            return (
                              tU(n, t, tW(r), e.transformTemplate, e.style),
                              { ...n.attrs, style: { ...n.style } }
                            );
                          }, [t]);
                          if (e.style) {
                            let t = {};
                            (nm(t, e.style, e), (i.style = { ...t, ...i.style }));
                          }
                          return i;
                        }
                      : function (e, t) {
                          let n = {},
                            r = (function (e, t) {
                              let n = e.style || {},
                                r = {};
                              return (
                                nm(r, n, e),
                                Object.assign(
                                  r,
                                  (function (e, t) {
                                    let { transformTemplate: n } = e;
                                    return (0, no.useMemo)(() => {
                                      let e = np();
                                      return (tN(e, t, n), Object.assign({}, e.vars, e.style));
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
                                !0 === e.drag
                                  ? "none"
                                  : "pan-".concat("x" === e.drag ? "y" : "x"))),
                            void 0 === e.tabIndex &&
                              (e.onTap || e.onTapStart || e.whileTap) &&
                              (n.tabIndex = 0),
                            (n.style = r),
                            n
                          );
                        }
                  )(t, o, i, e),
                  u = (function (e, t, n) {
                    let r = {};
                    for (let i in e)
                      ("values" !== i || "object" != typeof e.values) &&
                        !Q(e[i]) &&
                        (nx(i) ||
                          (!0 === n && nv(i)) ||
                          (!t && !nv(i)) ||
                          (e.draggable && i.startsWith("onDrag"))) &&
                        (r[i] = e[i]);
                    return r;
                  })(t, "string" == typeof e, l),
                  c = e !== no.Fragment ? { ...u, ...s, ref: n } : {},
                  { children: d } = t,
                  h = (0, no.useMemo)(() => (Q(d) ? d.get() : d), [d]);
                return (0, no.createElement)(e, { ...c, children: h });
              })(
                e,
                t,
                (function (e, t, n) {
                  let r = (0, no.useRef)(n);
                  (0, no.useInsertionEffect)(() => {
                    r.current = n;
                  });
                  let i = (0, no.useRef)(null);
                  return (0, no.useCallback)(
                    (n) => {
                      if (n) {
                        var o;
                        null === (o = e.onMount) || void 0 === o || o.call(e, n);
                      }
                      let l = r.current;
                      if ("function" == typeof l) {
                        if (n) {
                          let e = l(n);
                          "function" == typeof e && (i.current = e);
                        } else i.current ? (i.current(), (i.current = null)) : l(n);
                      } else l && (l.current = n);
                      t && (n ? t.mount(n) : t.unmount());
                    },
                    [t],
                  );
                })(d, c.visualElement, n),
                d,
                u,
                r,
                a,
              ),
            ],
          });
        }
        u.displayName = "motion.".concat(
          "string" == typeof e
            ? e
            : "create(".concat(
                null !== (n = null !== (t = e.displayName) && void 0 !== t ? t : e.name) &&
                  void 0 !== n
                  ? n
                  : "",
                ")",
              ),
        );
        let c = (0, no.forwardRef)(u);
        return ((c[nM] = e), c);
      }
      class nj {
        constructor(e) {
          ((this.isMounted = !1), (this.node = e));
        }
        update() {}
      }
      function nF(e, t, n) {
        let r = e.getProps();
        return tM(r, t, void 0 !== n ? n : r.custom, e);
      }
      function nV(e, t) {
        if (e?.inherit && t) {
          let { inherit: n, ...r } = e;
          return { ...t, ...r };
        }
        return e;
      }
      function nN(e, t) {
        let n = e?.[t] ?? e?.default ?? e;
        return n !== e ? nV(n, e) : n;
      }
      let nz = (e) => Array.isArray(e);
      function nB(e, t) {
        let n = e.getValue("willChange");
        if (Q(n) && n.add) return n.add(t);
        if (!n && eM.WillChange) {
          let n = new eM.WillChange("auto");
          (e.addValue("willChange", n), n.add(t));
        }
      }
      let n_ = (e, t) => (n) => t(e(n)),
        nU = (...e) => e.reduce(n_);
      function nH(e, t, n) {
        return (n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6)
          ? e + (t - e) * 6 * n
          : n < 0.5
            ? t
            : n < 2 / 3
              ? e + (t - e) * (2 / 3 - n) * 6
              : e;
      }
      function nW(e, t) {
        return (n) => (n > 0 ? t : e);
      }
      let n$ = (e, t, n) => {
          let r = e * e,
            i = n * (t * t - r) + r;
          return i < 0 ? 0 : Math.sqrt(i);
        },
        nq = [b, x, A],
        nZ = (e) => nq.find((t) => t.test(e));
      function nY(e) {
        let t = nZ(e);
        if (
          (er(
            !!t,
            `'${e}' is not an animatable color. Use the equivalent color code instead.`,
            "color-not-animatable",
          ),
          !t)
        )
          return !1;
        let n = t.parse(e);
        return (
          t === A &&
            (n = (function ({ hue: e, saturation: t, lightness: n, alpha: r }) {
              ((e /= 360), (n /= 100));
              let i = 0,
                o = 0,
                l = 0;
              if ((t /= 100)) {
                let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
                  a = 2 * n - r;
                ((i = nH(a, r, e + 1 / 3)), (o = nH(a, r, e)), (l = nH(a, r, e - 1 / 3)));
              } else i = o = l = n;
              return {
                red: Math.round(255 * i),
                green: Math.round(255 * o),
                blue: Math.round(255 * l),
                alpha: r,
              };
            })(n)),
          n
        );
      }
      let nK = (e, t) => {
          let n = nY(e),
            r = nY(t);
          if (!n || !r) return nW(e, t);
          let i = { ...n };
          return (e) => (
            (i.red = n$(n.red, r.red, e)),
            (i.green = n$(n.green, r.green, e)),
            (i.blue = n$(n.blue, r.blue, e)),
            (i.alpha = tY(n.alpha, r.alpha, e)),
            x.transform(i)
          );
        },
        nX = new Set(["none", "hidden"]);
      function nG(e, t) {
        return (n) => tY(e, t, n);
      }
      function nQ(e) {
        return "number" == typeof e
          ? nG
          : "string" == typeof e
            ? eu(e)
              ? nW
              : M.test(e)
                ? nK
                : n1
            : Array.isArray(e)
              ? nJ
              : "object" == typeof e
                ? M.test(e)
                  ? nK
                  : n0
                : nW;
      }
      function nJ(e, t) {
        let n = [...e],
          r = n.length,
          i = e.map((e, n) => nQ(e)(e, t[n]));
        return (e) => {
          for (let t = 0; t < r; t++) n[t] = i[t](e);
          return n;
        };
      }
      function n0(e, t) {
        let n = { ...e, ...t },
          r = {};
        for (let i in n) void 0 !== e[i] && void 0 !== t[i] && (r[i] = nQ(e[i])(e[i], t[i]));
        return (e) => {
          for (let t in r) n[t] = r[t](e);
          return n;
        };
      }
      let n1 = (e, t) => {
        let n = N.createTransformer(t),
          r = O(e),
          i = O(t);
        return r.indexes.var.length === i.indexes.var.length &&
          r.indexes.color.length === i.indexes.color.length &&
          r.indexes.number.length >= i.indexes.number.length
          ? (nX.has(e) && !i.values.length) || (nX.has(t) && !r.values.length)
            ? nX.has(e)
              ? (n) => (n <= 0 ? e : t)
              : (n) => (n >= 1 ? t : e)
            : nU(
                nJ(
                  (function (e, t) {
                    let n = [],
                      r = { color: 0, var: 0, number: 0 };
                    for (let i = 0; i < t.values.length; i++) {
                      let o = t.types[i],
                        l = e.indexes[o][r[o]],
                        a = e.values[l] ?? 0;
                      ((n[i] = a), r[o]++);
                    }
                    return n;
                  })(r, i),
                  i.values,
                ),
                n,
              )
          : (er(
              !0,
              `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
              "complex-values-different",
            ),
            nW(e, t));
      };
      function n2(e, t, n) {
        return "number" == typeof e && "number" == typeof t && "number" == typeof n
          ? tY(e, t, n)
          : nQ(e)(e, t);
      }
      let n4 = (e) => {
        let t = ({ timestamp: t }) => e(t);
        return {
          start: (e = !0) => eI.update(t, e),
          stop: () => eO(t),
          now: () => (ej.isProcessing ? ej.timestamp : td.now()),
        };
      };
      function n5(e) {
        let t = 0,
          n = e.next(t);
        for (; !n.done && t < 2e4; ) ((t += 50), (n = e.next(t)));
        return t >= 2e4 ? 1 / 0 : t;
      }
      let n3 = {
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
      function n9(e, t) {
        return e * Math.sqrt(1 - t * t);
      }
      let n6 = ["duration", "bounce"],
        n7 = ["stiffness", "damping", "mass"];
      function n8(e, t) {
        return t.some((t) => void 0 !== e[t]);
      }
      function re(e = n3.visualDuration, t = n3.bounce) {
        let n, r, i, o, l, a;
        let u = "object" != typeof e ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e,
          { restSpeed: c, restDelta: d } = u,
          h = u.keyframes[0],
          f = u.keyframes[u.keyframes.length - 1],
          p = { done: !1, value: h },
          {
            stiffness: m,
            damping: g,
            mass: y,
            duration: v,
            velocity: x,
            isResolvedFromDuration: b,
          } = (function (e) {
            let t = {
              velocity: n3.velocity,
              stiffness: n3.stiffness,
              damping: n3.damping,
              mass: n3.mass,
              isResolvedFromDuration: !1,
              ...e,
            };
            if (!n8(e, n7) && n8(e, n6)) {
              if (((t.velocity = 0), e.visualDuration)) {
                let n = (2 * Math.PI) / (1.2 * e.visualDuration),
                  r = n * n,
                  i = 2 * s(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(r);
                t = { ...t, mass: n3.mass, stiffness: r, damping: i };
              } else {
                let n = (function ({
                  duration: e = n3.duration,
                  bounce: t = n3.bounce,
                  velocity: n = n3.velocity,
                  mass: r = n3.mass,
                }) {
                  let i, o;
                  er(
                    e <= eK(n3.maxDuration),
                    "Spring duration must be 10 seconds or less",
                    "spring-duration-limit",
                  );
                  let l = 1 - t;
                  ((l = s(n3.minDamping, n3.maxDamping, l)),
                    (e = s(n3.minDuration, n3.maxDuration, eX(e))),
                    l < 1
                      ? ((i = (t) => {
                          let r = t * l,
                            i = r * e;
                          return 0.001 - ((r - n) / n9(t, l)) * Math.exp(-i);
                        }),
                        (o = (t) => {
                          let r = t * l * e,
                            o = Math.pow(l, 2) * Math.pow(t, 2) * e,
                            a = n9(Math.pow(t, 2), l);
                          return (
                            ((r * n + n - o) * Math.exp(-r) * (-i(t) + 0.001 > 0 ? -1 : 1)) / a
                          );
                        }))
                      : ((i = (t) => -0.001 + Math.exp(-t * e) * ((t - n) * e + 1)),
                        (o = (t) => e * e * (n - t) * Math.exp(-t * e))));
                  let a = (function (e, t, n) {
                    let r = n;
                    for (let n = 1; n < 12; n++) r -= e(r) / t(r);
                    return r;
                  })(i, o, 5 / e);
                  if (((e = eK(e)), isNaN(a)))
                    return { stiffness: n3.stiffness, damping: n3.damping, duration: e };
                  {
                    let t = Math.pow(a, 2) * r;
                    return { stiffness: t, damping: 2 * l * Math.sqrt(r * t), duration: e };
                  }
                })({ ...e, velocity: 0 });
                (t = { ...t, ...n, mass: n3.mass }).isResolvedFromDuration = !0;
              }
            }
            return t;
          })({ ...u, velocity: -eX(u.velocity || 0) }),
          w = x || 0,
          k = g / (2 * Math.sqrt(m * y)),
          S = f - h,
          C = eX(Math.sqrt(m / y)),
          E = 5 > Math.abs(S);
        if (
          (c || (c = E ? n3.restSpeed.granular : n3.restSpeed.default),
          d || (d = E ? n3.restDelta.granular : n3.restDelta.default),
          k < 1)
        )
          ((i = n9(C, k)),
            (o = (w + k * C * S) / i),
            (n = (e) => f - Math.exp(-k * C * e) * (o * Math.sin(i * e) + S * Math.cos(i * e))),
            (l = k * C * o + S * i),
            (a = k * C * S - o * i),
            (r = (e) => Math.exp(-k * C * e) * (l * Math.sin(i * e) + a * Math.cos(i * e))));
        else if (1 === k) {
          n = (e) => f - Math.exp(-C * e) * (S + (w + C * S) * e);
          let e = w + C * S;
          r = (t) => Math.exp(-C * t) * (C * e * t - w);
        } else {
          let e = C * Math.sqrt(k * k - 1);
          n = (t) => {
            let n = Math.exp(-k * C * t),
              r = Math.min(e * t, 300);
            return f - (n * ((w + k * C * S) * Math.sinh(r) + e * S * Math.cosh(r))) / e;
          };
          let t = (w + k * C * S) / e,
            i = k * C * t - S * e,
            o = k * C * S - t * e;
          r = (t) => {
            let n = Math.exp(-k * C * t),
              r = Math.min(e * t, 300);
            return n * (i * Math.sinh(r) + o * Math.cosh(r));
          };
        }
        let T = {
          calculatedDuration: (b && v) || null,
          velocity: (e) => eK(r(e)),
          next: (e) => {
            if (!b && k < 1) {
              let t = Math.exp(-k * C * e),
                n = Math.sin(i * e),
                r = Math.cos(i * e),
                s = f - t * (o * n + S * r),
                u = eK(t * (l * n + a * r));
              return (
                (p.done = Math.abs(u) <= c && Math.abs(f - s) <= d), (p.value = p.done ? f : s), p
              );
            }
            let t = n(e);
            if (b) p.done = e >= v;
            else {
              let n = eK(r(e));
              p.done = Math.abs(n) <= c && Math.abs(f - t) <= d;
            }
            return ((p.value = p.done ? f : t), p);
          },
          toString: () => {
            let e = Math.min(n5(T), 2e4),
              t = tn((t) => T.next(e * t).value, e, 30);
            return e + "ms " + t;
          },
          toTransition: () => {},
        };
        return T;
      }
      function rt(e, t, n) {
        var r, i;
        let o = Math.max(t - 5, 0);
        return ((r = n - e(o)), (i = t - o) ? (1e3 / i) * r : 0);
      }
      function rn({
        keyframes: e,
        velocity: t = 0,
        power: n = 0.8,
        timeConstant: r = 325,
        bounceDamping: i = 10,
        bounceStiffness: o = 500,
        modifyTarget: l,
        min: a,
        max: s,
        restDelta: u = 0.5,
        restSpeed: c,
      }) {
        let d, h;
        let f = e[0],
          p = { done: !1, value: f },
          m = (e) => (void 0 !== a && e < a) || (void 0 !== s && e > s),
          g = (e) =>
            void 0 === a ? s : void 0 === s ? a : Math.abs(a - e) < Math.abs(s - e) ? a : s,
          y = n * t,
          v = f + y,
          x = void 0 === l ? v : l(v);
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
              (h = re({
                keyframes: [p.value, g(p.value)],
                velocity: rt(w, e, p.value),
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
      re.applyToOptions = (e) => {
        let t = (function (e, t = 100, n) {
          let r = n({ ...e, keyframes: [0, t] }),
            i = Math.min(n5(r), 2e4);
          return { type: "keyframes", ease: (e) => r.next(i * e).value / t, duration: eX(i) };
        })(e, 100, re);
        return ((e.ease = t.ease), (e.duration = eK(t.duration)), (e.type = "keyframes"), e);
      };
      let rr = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e;
      function ri(e, t, n, r) {
        if (e === t && n === r) return eA;
        let i = (t) =>
          (function (e, t, n, r, i) {
            let o, l;
            let a = 0;
            do (o = rr((l = t + (n - t) / 2), r, i) - e) > 0 ? (n = l) : (t = l);
            while (Math.abs(o) > 1e-7 && ++a < 12);
            return l;
          })(t, 0, 1, e, n);
        return (e) => (0 === e || 1 === e ? e : rr(i(e), t, r));
      }
      let ro = ri(0.42, 0, 1, 1),
        rl = ri(0, 0, 0.58, 1),
        ra = ri(0.42, 0, 0.58, 1),
        rs = (e) => Array.isArray(e) && "number" != typeof e[0],
        ru = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
        rc = (e) => (t) => 1 - e(1 - t),
        rd = ri(0.33, 1.53, 0.69, 0.99),
        rh = rc(rd),
        rf = ru(rh),
        rp = (e) =>
          e >= 1 ? 1 : (e *= 2) < 1 ? 0.5 * rh(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
        rm = (e) => 1 - Math.sin(Math.acos(e)),
        rg = rc(rm),
        ry = ru(rm),
        rv = {
          linear: eA,
          easeIn: ro,
          easeInOut: ra,
          easeOut: rl,
          circIn: rm,
          circInOut: ry,
          circOut: rg,
          backIn: rh,
          backInOut: rf,
          backOut: rd,
          anticipate: rp,
        },
        rx = (e) => "string" == typeof e,
        rb = (e) => {
          if (te(e)) {
            ei(
              4 === e.length,
              "Cubic bezier arrays must contain four numerical values.",
              "cubic-bezier-length",
            );
            let [t, n, r, i] = e;
            return ri(t, n, r, i);
          }
          return rx(e)
            ? (ei(void 0 !== rv[e], `Invalid easing type '${e}'`, "invalid-easing-type"), rv[e])
            : e;
        },
        rw = (e, t, n) => {
          let r = t - e;
          return 0 === r ? 1 : (n - e) / r;
        };
      function rk({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
        let i = rs(r) ? r.map(rb) : rb(r),
          o = { done: !1, value: t[0] },
          l = (function (e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
            let o = e.length;
            if (
              (ei(
                o === t.length,
                "Both input and output ranges must be the same length",
                "range-length",
              ),
              1 === o)
            )
              return () => t[0];
            if (2 === o && t[0] === t[1]) return () => t[1];
            let l = e[0] === e[1];
            e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
            let a = (function (e, t, n) {
                let r = [],
                  i = n || eM.mix || n2,
                  o = e.length - 1;
                for (let n = 0; n < o; n++) {
                  let o = i(e[n], e[n + 1]);
                  (t && (o = nU(Array.isArray(t) ? t[n] || eA : t, o)), r.push(o));
                }
                return r;
              })(t, r, i),
              u = a.length,
              c = (n) => {
                if (l && n < e[0]) return t[0];
                let r = 0;
                if (u > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
                let i = rw(e[r], e[r + 1], n);
                return a[r](i);
              };
            return n ? (t) => c(s(e[0], e[o - 1], t)) : c;
          })(
            (n && n.length === t.length
              ? n
              : (function (e) {
                  let t = [0];
                  return (
                    (function (e, t) {
                      let n = e[e.length - 1];
                      for (let r = 1; r <= t; r++) {
                        let i = rw(0, t, r);
                        e.push(tY(n, 1, i));
                      }
                    })(t, e.length - 1),
                    t
                  );
                })(t)
            ).map((t) => t * e),
            t,
            { ease: Array.isArray(i) ? i : t.map(() => i || ra).splice(0, t.length - 1) },
          );
        return { calculatedDuration: e, next: (t) => ((o.value = l(t)), (o.done = t >= e), o) };
      }
      let rS = { decay: rn, inertia: rn, tween: rk, keyframes: rk, spring: re };
      function rC(e) {
        "string" == typeof e.type && (e.type = rS[e.type]);
      }
      let rE = (e) => e / 100;
      class rT extends e7 {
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
              (e && e.updatedAt !== td.now() && this.tick(td.now()),
                (this.isStopped = !0),
                "idle" !== this.state && (this.teardown(), this.options.onStop?.()));
            }),
            e8.mainThread++,
            (this.options = e),
            this.initAnimation(),
            this.play(),
            !1 === e.autoplay && this.pause());
        }
        initAnimation() {
          let { options: e } = this;
          rC(e);
          let {
              type: t = rk,
              repeat: n = 0,
              repeatDelay: r = 0,
              repeatType: i,
              velocity: o = 0,
            } = e,
            { keyframes: l } = e,
            a = t || rk;
          a !== rk &&
            "number" != typeof l[0] &&
            ((this.mixKeyframes = nU(rE, n2(l[0], l[1]))), (l = [0, 100]));
          let s = a({ ...e, keyframes: l });
          ("mirror" === i &&
            (this.mirroredGenerator = a({ ...e, keyframes: [...l].reverse(), velocity: -o })),
            null === s.calculatedDuration && (s.calculatedDuration = n5(s)));
          let { calculatedDuration: u } = s;
          ((this.calculatedDuration = u),
            (this.resolvedDuration = u + r),
            (this.totalDuration = this.resolvedDuration * (n + 1) - r),
            (this.generator = s));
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
            mirroredGenerator: l,
            resolvedDuration: a,
            calculatedDuration: u,
          } = this;
          if (null === this.startTime) return r.next(0);
          let {
            delay: c = 0,
            keyframes: d,
            repeat: h,
            repeatType: f,
            repeatDelay: p,
            type: m,
            onUpdate: g,
            finalKeyframe: y,
          } = this.options;
          (this.speed > 0
            ? (this.startTime = Math.min(this.startTime, e))
            : this.speed < 0 && (this.startTime = Math.min(e - i / this.speed, this.startTime)),
            t ? (this.currentTime = e) : this.updateTime(e));
          let v = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1),
            x = this.playbackSpeed >= 0 ? v < 0 : v > i;
          ((this.currentTime = Math.max(v, 0)),
            "finished" === this.state && null === this.holdTime && (this.currentTime = i));
          let b = this.currentTime,
            w = r;
          if (h) {
            let e = Math.min(this.currentTime, i) / a,
              t = Math.floor(e),
              n = e % 1;
            (!n && e >= 1 && (n = 1),
              1 === n && t--,
              (t = Math.min(t, h + 1)) % 2 &&
                ("reverse" === f ? ((n = 1 - n), p && (n -= p / a)) : "mirror" === f && (w = l)),
              (b = s(0, 1, n) * a));
          }
          (x ? ((this.delayState.value = d[0]), (n = this.delayState)) : (n = w.next(b)),
            o && !x && (n.value = o(n.value)));
          let { done: k } = n;
          x ||
            null === u ||
            (k = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
          let S =
            null === this.holdTime &&
            ("finished" === this.state || ("running" === this.state && k));
          return (
            S && m !== rn && (n.value = e6(d, this.options, y, this.speed)),
            g && g(n.value),
            S && this.finish(),
            n
          );
        }
        then(e, t) {
          return this.finished.then(e, t);
        }
        get duration() {
          return eX(this.calculatedDuration);
        }
        get iterationDuration() {
          let { delay: e = 0 } = this.options || {};
          return this.duration + eX(e);
        }
        get time() {
          return eX(this.currentTime);
        }
        set time(e) {
          ((e = eK(e)),
            (this.currentTime = e),
            null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed
              ? (this.holdTime = e)
              : this.driver && (this.startTime = this.driver.now() - e / this.playbackSpeed),
            this.driver
              ? this.driver.start(!1)
              : ((this.startTime = 0), (this.state = "paused"), (this.holdTime = e), this.tick(e)));
        }
        getGeneratorVelocity() {
          let e = this.currentTime;
          if (e <= 0) return this.options.velocity || 0;
          if (this.generator.velocity) return this.generator.velocity(e);
          let t = this.generator.next(e).value;
          return rt((e) => this.generator.next(e).value, e, t);
        }
        get speed() {
          return this.playbackSpeed;
        }
        set speed(e) {
          let t = this.playbackSpeed !== e;
          (t && this.driver && this.updateTime(td.now()),
            (this.playbackSpeed = e),
            t && this.driver && (this.time = eX(this.currentTime)));
        }
        play() {
          if (this.isStopped) return;
          let { driver: e = n4, startTime: t } = this.options;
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
          ((this.state = "paused"), this.updateTime(td.now()), (this.holdTime = this.currentTime));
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
            e8.mainThread--);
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
      let rP = { anticipate: rp, backInOut: rf, circInOut: ry };
      class rA extends tl {
        constructor(e) {
          ("string" == typeof e.ease && e.ease in rP && (e.ease = rP[e.ease]),
            rC(e),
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
          let l = new rT({ ...o, autoplay: !1 }),
            a = Math.max(10, td.now() - this.startTime),
            u = s(0, 10, a - 10),
            c = l.sample(a).value,
            { name: d } = this.options;
          (i && d && e1(i, d, c),
            t.setWithVelocity(l.sample(Math.max(0, a - u)).value, c, u),
            l.stop());
        }
      }
      let rM = (e, t) =>
        "zIndex" !== t &&
        !!(
          "number" == typeof e ||
          Array.isArray(e) ||
          ("string" == typeof e && (N.test(e) || "0" === e) && !e.startsWith("url("))
        );
      function rD(e) {
        ((e.duration = 0), (e.type = "keyframes"));
      }
      let rR = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
        rL = new Set([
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
        rI = e2(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
      class rO extends e7 {
        constructor({
          autoplay: e = !0,
          delay: t = 0,
          type: n = "keyframes",
          repeat: r = 0,
          repeatDelay: i = 0,
          repeatType: o = "loop",
          keyframes: l,
          name: a,
          motionValue: s,
          element: u,
          ...c
        }) {
          (super(),
            (this.stop = () => {
              (this._animation && (this._animation.stop(), this.stopTimeline?.()),
                this.keyframeResolver?.cancel());
            }),
            (this.createdAt = td.now()));
          let d = {
              autoplay: e,
              delay: t,
              type: n,
              repeat: r,
              repeatDelay: i,
              repeatType: o,
              name: a,
              motionValue: s,
              element: u,
              ...c,
            },
            h = u?.KeyframeResolver || eH;
          ((this.keyframeResolver = new h(
            l,
            (e, t, n) => this.onKeyframesResolved(e, t, d, !n),
            a,
            s,
            u,
          )),
            this.keyframeResolver?.scheduleResolve());
        }
        onKeyframesResolved(e, t, n, r) {
          let i;
          this.keyframeResolver = void 0;
          let { name: o, type: l, velocity: a, delay: s, isHandoff: u, onUpdate: c } = n;
          this.resolvedAt = td.now();
          let d = !0;
          !(function (e, t, n, r) {
            let i = e[0];
            if (null === i) return !1;
            if ("display" === t || "visibility" === t) return !0;
            let o = e[e.length - 1],
              l = rM(i, t),
              a = rM(o, t);
            return (
              er(
                l === a,
                `You are trying to animate ${t} from "${i}" to "${o}". "${l ? o : i}" is not an animatable value.`,
                "value-not-animatable",
              ),
              !!l &&
                !!a &&
                ((function (e) {
                  let t = e[0];
                  if (1 === e.length) return !0;
                  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
                })(e) ||
                  (("spring" === n || to(n)) && r))
            );
          })(e, o, l, a) &&
            ((d = !1),
            (eM.instantAnimations || !s) && c?.(e6(e, n, t)),
            (e[0] = e[e.length - 1]),
            rD(n),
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
                  type: l,
                  keyframes: a,
                } = e;
                if (!(t?.owner?.current instanceof HTMLElement)) return !1;
                let { onUpdate: s, transformTemplate: u } = t.owner.getProps();
                return (
                  rI() &&
                  n &&
                  (ta.has(n) ||
                    (rL.has(n) &&
                      (function (e) {
                        for (let t = 0; t < e.length; t++)
                          if ("string" == typeof e[t] && rR.test(e[t])) return !0;
                        return !1;
                      })(a))) &&
                  ("transform" !== n || !u) &&
                  !s &&
                  !r &&
                  "mirror" !== i &&
                  0 !== o &&
                  "inertia" !== l
                );
              })(h),
            p = h.motionValue?.owner?.current;
          if (f)
            try {
              i = new rA({ ...h, element: p });
            } catch {
              i = new rT(h);
            }
          else i = new rT(h);
          (i.finished
            .then(() => {
              this.notifyFinished();
            })
            .catch(eA),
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
            this._animation || (this.keyframeResolver?.resume(), (eB = !0), eU(), e_(), (eB = !1)),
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
      let rj = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
        rF = (e) => ({
          type: "spring",
          stiffness: 550,
          damping: 0 === e ? 2 * Math.sqrt(550) : 30,
          restSpeed: 10,
        }),
        rV = { type: "keyframes", duration: 0.8 },
        rN = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
        rz = (e, { keyframes: t }) =>
          t.length > 2 ? rV : a.has(e) ? (e.startsWith("scale") ? rF(t[1]) : rj) : rN,
        rB = new Set([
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
        r_ =
          (e, t, n, r = {}, i, o) =>
          (l) => {
            let a = nN(r, e) || {},
              s = a.delay || r.delay || 0,
              { elapsed: u = 0 } = r;
            u -= eK(s);
            let c = {
              keyframes: Array.isArray(n) ? n : [null, n],
              ease: "easeOut",
              velocity: t.getVelocity(),
              ...a,
              delay: -u,
              onUpdate: (e) => {
                (t.set(e), a.onUpdate && a.onUpdate(e));
              },
              onComplete: () => {
                (l(), a.onComplete && a.onComplete());
              },
              name: e,
              motionValue: t,
              element: o ? void 0 : i,
            };
            (!(function (e) {
              for (let t in e) if (!rB.has(t)) return !0;
              return !1;
            })(a) && Object.assign(c, rz(e, c)),
              c.duration && (c.duration = eK(c.duration)),
              c.repeatDelay && (c.repeatDelay = eK(c.repeatDelay)),
              void 0 !== c.from && (c.keyframes[0] = c.from));
            let d = !1;
            if (
              ((!1 !== c.type && (0 !== c.duration || c.repeatDelay)) ||
                (rD(c), 0 !== c.delay || (d = !0)),
              (eM.instantAnimations || eM.skipAnimations || i?.shouldSkipAnimations) &&
                ((d = !0), rD(c), (c.delay = 0)),
              (c.allowFlatten = !a.type && !a.ease),
              d && !o && void 0 !== t.get())
            ) {
              let e = e6(c.keyframes, a);
              if (void 0 !== e) {
                eI.update(() => {
                  (c.onUpdate(e), c.onComplete());
                });
                return;
              }
            }
            return a.isSync ? new rT(c) : new rO(c);
          };
      function rU(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
        let { transition: o, transitionEnd: l, ...a } = t,
          s = e.getDefaultTransition();
        o = o ? nV(o, s) : s;
        let u = o?.reduceMotion;
        r && (o = r);
        let c = [],
          d = i && e.animationState && e.animationState.getState()[i];
        for (let t in a) {
          let r = e.getValue(t, e.latestValues[t] ?? null),
            i = a[t];
          if (
            void 0 === i ||
            (d &&
              (function ({ protectedKeys: e, needsAnimating: t }, n) {
                let r = e.hasOwnProperty(n) && !0 !== t[n];
                return ((t[n] = !1), r);
              })(d, t))
          )
            continue;
          let l = { delay: n, ...nN(o || {}, t) },
            s = r.get();
          if (void 0 !== s && !r.isAnimating() && !Array.isArray(i) && i === s && !l.velocity) {
            eI.update(() => r.set(i));
            continue;
          }
          let h = !1;
          if (window.MotionHandoffAnimation) {
            let n = e.props[nD];
            if (n) {
              let e = window.MotionHandoffAnimation(n, t, eI);
              null !== e && ((l.startTime = e), (h = !0));
            }
          }
          nB(e, t);
          let f = u ?? e.shouldReduceMotion;
          r.start(r_(t, r, i, f && J.has(t) ? { type: !1 } : l, e, h));
          let p = r.animation;
          p && c.push(p);
        }
        if (l) {
          let t = () =>
            eI.update(() => {
              l &&
                (function (e, t) {
                  let { transitionEnd: n = {}, transition: r = {}, ...i } = nF(e, t) || {};
                  for (let t in (i = { ...i, ...n })) {
                    var o;
                    let n = nz((o = i[t])) ? o[o.length - 1] || 0 : o;
                    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, tm(n));
                  }
                })(e, l);
            });
          c.length ? Promise.all(c).then(t) : t();
        }
        return c;
      }
      function rH(e, t, n, r = 0, i = 1) {
        let o = Array.from(e)
            .sort((e, t) => e.sortNodePosition(t))
            .indexOf(t),
          l = e.size,
          a = (l - 1) * r;
        return "function" == typeof n ? n(o, l) : 1 === i ? o * r : a - o * r;
      }
      function rW(e, t, n = {}) {
        let r = nF(e, t, "exit" === n.type ? e.presenceContext?.custom : void 0),
          { transition: i = e.getDefaultTransition() || {} } = r || {};
        n.transitionOverride && (i = n.transitionOverride);
        let o = r ? () => Promise.all(rU(e, r, n)) : () => Promise.resolve(),
          l =
            e.variantChildren && e.variantChildren.size
              ? (r = 0) => {
                  let { delayChildren: o = 0, staggerChildren: l, staggerDirection: a } = i;
                  return (function (e, t, n = 0, r = 0, i = 0, o = 1, l) {
                    let a = [];
                    for (let s of e.variantChildren)
                      (s.notify("AnimationStart", t),
                        a.push(
                          rW(s, t, {
                            ...l,
                            delay:
                              n +
                              ("function" == typeof r ? 0 : r) +
                              rH(e.variantChildren, s, r, i, o),
                          }).then(() => s.notify("AnimationComplete", t)),
                        ));
                    return Promise.all(a);
                  })(e, t, r, o, l, a, n);
                }
              : () => Promise.resolve(),
          { when: a } = i;
        if (!a) return Promise.all([o(), l(n.delay)]);
        {
          let [e, t] = "beforeChildren" === a ? [o, l] : [l, o];
          return e().then(() => t());
        }
      }
      let r$ = tk.length;
      function rq(e, t) {
        if (!Array.isArray(t)) return !1;
        let n = t.length;
        if (n !== e.length) return !1;
        for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
        return !0;
      }
      let rZ = [...tw].reverse(),
        rY = tw.length;
      function rK(e = !1) {
        return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
      }
      function rX() {
        return {
          animate: rK(!0),
          whileInView: rK(),
          whileHover: rK(),
          whileTap: rK(),
          whileDrag: rK(),
          whileFocus: rK(),
          exit: rK(),
        };
      }
      class rG extends nj {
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
                            r = Promise.all(t.map((t) => rW(e, t, n)));
                          else if ("string" == typeof t) r = rW(e, t, n);
                          else {
                            let i = "function" == typeof t ? nF(e, t, n.custom) : t;
                            r = Promise.all(rU(e, i, n));
                          }
                          return r.then(() => {
                            e.notify("AnimationComplete", t);
                          });
                        })(e, t, n),
                      ),
                    ),
                  n = rX(),
                  r = !0,
                  i = !1,
                  o = (t) => (n, r) => {
                    let i = nF(e, r, "exit" === t ? e.presenceContext?.custom : void 0);
                    if (i) {
                      let { transition: e, transitionEnd: t, ...r } = i;
                      n = { ...n, ...r, ...t };
                    }
                    return n;
                  };
                function l(l) {
                  let { props: a } = e,
                    s =
                      (function e(t) {
                        if (!t) return;
                        if (!t.isControllingVariants) {
                          let n = (t.parent && e(t.parent)) || {};
                          return (void 0 !== t.props.initial && (n.initial = t.props.initial), n);
                        }
                        let n = {};
                        for (let e = 0; e < r$; e++) {
                          let r = tk[e],
                            i = t.props[r];
                          (tb(i) || !1 === i) && (n[r] = i);
                        }
                        return n;
                      })(e.parent) || {},
                    u = [],
                    c = new Set(),
                    d = {},
                    h = 1 / 0;
                  for (let t = 0; t < rY; t++) {
                    var f;
                    let p = rZ[t],
                      m = n[p],
                      g = void 0 !== a[p] ? a[p] : s[p],
                      y = tb(g),
                      v = p === l ? m.isActive : null;
                    !1 === v && (h = t);
                    let x = g === s[p] && g !== a[p] && y;
                    if (
                      (x && (r || i) && e.manuallyAnimateOnMount && (x = !1),
                      (m.protectedKeys = { ...d }),
                      (!m.isActive && null === v) ||
                        (!g && !m.prevProp) ||
                        tx(g) ||
                        "boolean" == typeof g)
                    )
                      continue;
                    if ("exit" === p && m.isActive && !0 !== v) {
                      m.prevResolvedValues && (d = { ...d, ...m.prevResolvedValues });
                      continue;
                    }
                    let b =
                        ((f = m.prevProp),
                        "string" == typeof g ? g !== f : !!Array.isArray(g) && !rq(g, f)),
                      w = b || (p === l && m.isActive && !x && y) || (t > h && y),
                      k = !1,
                      S = Array.isArray(g) ? g : [g],
                      C = S.reduce(o(p), {});
                    !1 === v && (C = {});
                    let { prevResolvedValues: E = {} } = m,
                      T = { ...E, ...C },
                      P = (t) => {
                        ((w = !0), c.has(t) && ((k = !0), c.delete(t)), (m.needsAnimating[t] = !0));
                        let n = e.getValue(t);
                        n && (n.liveStyle = !1);
                      };
                    for (let e in T) {
                      let t = C[e],
                        n = E[e];
                      if (!d.hasOwnProperty(e))
                        (nz(t) && nz(n) ? rq(t, n) : t === n)
                          ? void 0 !== t && c.has(e)
                            ? P(e)
                            : (m.protectedKeys[e] = !0)
                          : null != t
                            ? P(e)
                            : c.add(e);
                    }
                    ((m.prevProp = g),
                      (m.prevResolvedValues = C),
                      m.isActive && (d = { ...d, ...C }),
                      (r || i) && e.blockInitialAnimation && (w = !1));
                    let A = x && b,
                      M = !A || k;
                    w &&
                      M &&
                      u.push(
                        ...S.map((t) => {
                          let n = { type: p };
                          if (
                            "string" == typeof t &&
                            (r || i) &&
                            !A &&
                            e.manuallyAnimateOnMount &&
                            e.parent
                          ) {
                            let { parent: r } = e,
                              i = nF(r, t);
                            if (r.enteringChildren && i) {
                              let { delayChildren: t } = i.transition || {};
                              n.delay = rH(r.enteringChildren, e, t);
                            }
                          }
                          return { animation: t, options: n };
                        }),
                      );
                  }
                  if (c.size) {
                    let t = {};
                    if ("boolean" != typeof a.initial) {
                      let n = nF(e, Array.isArray(a.initial) ? a.initial[0] : a.initial);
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
                      (!1 === a.initial || a.initial === a.animate) &&
                      !e.manuallyAnimateOnMount &&
                      (p = !1),
                    (r = !1),
                    (i = !1),
                    p ? t(u) : Promise.resolve()
                  );
                }
                return {
                  animateChanges: l,
                  setActive: function (t, r) {
                    if (n[t].isActive === r) return Promise.resolve();
                    (e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
                      (n[t].isActive = r));
                    let i = l(t);
                    for (let e in n) n[e].protectedKeys = {};
                    return i;
                  },
                  setAnimateFunction: function (n) {
                    t = n(e);
                  },
                  getState: () => n,
                  reset: () => {
                    ((n = rX()), (i = !0));
                  },
                };
              })(e)));
        }
        updateAnimationControlsSubscription() {
          let { animate: e } = this.node.getProps();
          tx(e) && (this.unmountControls = e.subscribe(this.node));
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
      let rQ = 0;
      class rJ extends nj {
        constructor() {
          (super(...arguments), (this.id = rQ++), (this.isExitComplete = !1));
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
                let n = nF(this.node, e, t);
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
      let r0 = { x: !1, y: !1 };
      function r1(e) {
        return [e("x"), e("y")];
      }
      function r2(e) {
        return e.max - e.min;
      }
      function r4(e, t, n, r = 0.5) {
        ((e.origin = r),
          (e.originPoint = tY(t.min, t.max, e.origin)),
          (e.scale = r2(n) / r2(t)),
          (e.translate = tY(n.min, n.max, e.origin) - e.originPoint),
          ((e.scale >= 0.9999 && e.scale <= 1.0001) || isNaN(e.scale)) && (e.scale = 1),
          ((e.translate >= -0.01 && e.translate <= 0.01) || isNaN(e.translate)) &&
            (e.translate = 0));
      }
      function r5(e, t, n, r) {
        (r4(e.x, t.x, n.x, r ? r.originX : void 0), r4(e.y, t.y, n.y, r ? r.originY : void 0));
      }
      function r3(e, t, n, r = 0) {
        let i = r ? tY(n.min, n.max, r) : n.min;
        ((e.min = i + t.min), (e.max = e.min + r2(t)));
      }
      function r9(e, t, n, r = 0) {
        let i = r ? tY(n.min, n.max, r) : n.min;
        ((e.min = t.min - i), (e.max = e.min + r2(t)));
      }
      function r6(e, t, n, r) {
        (r9(e.x, t.x, n.x, r?.x), r9(e.y, t.y, n.y, r?.y));
      }
      let r7 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
        r8 = new Set(["INPUT", "SELECT", "TEXTAREA"]);
      function ie(e, t, n, r = { passive: !0 }) {
        return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
      }
      var it = n(1464);
      function ir(e) {
        return (0, it.K)(e) && "ownerSVGElement" in e;
      }
      function ii(e, t, n) {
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
      let io = new WeakMap(),
        il = (e, t, n) => (r, i) =>
          i && i[0] ? i[0][e + "Size"] : ir(r) && "getBBox" in r ? r.getBBox()[t] : r[n],
        ia = il("inline", "width", "offsetWidth"),
        is = il("block", "height", "offsetHeight");
      function iu({ target: e, borderBoxSize: t }) {
        io.get(e)?.forEach((n) => {
          n(e, {
            get width() {
              return ia(e, t);
            },
            get height() {
              return is(e, t);
            },
          });
        });
      }
      function ic(e) {
        e.forEach(iu);
      }
      let id = new Set();
      function ih(e, t) {
        return "function" == typeof e
          ? (id.add(e),
            o ||
              ((o = () => {
                let e = {
                  get width() {
                    return window.innerWidth;
                  },
                  get height() {
                    return window.innerHeight;
                  },
                };
                id.forEach((t) => t(e));
              }),
              window.addEventListener("resize", o)),
            () => {
              (id.delete(e),
                id.size ||
                  "function" != typeof o ||
                  (window.removeEventListener("resize", o), (o = void 0)));
            })
          : (function (e, t) {
              i || "undefined" == typeof ResizeObserver || (i = new ResizeObserver(ic));
              let n = ii(e);
              return (
                n.forEach((e) => {
                  let n = io.get(e);
                  (n || ((n = new Set()), io.set(e, n)), n.add(t), i?.observe(e));
                }),
                () => {
                  n.forEach((e) => {
                    let n = io.get(e);
                    (n?.delete(t), n?.size || i?.unobserve(e));
                  });
                }
              );
            })(e, t);
      }
      let ip = (e) =>
        "mouse" === e.pointerType
          ? "number" != typeof e.button || e.button <= 0
          : !1 !== e.isPrimary;
      function im(e) {
        return { point: { x: e.pageX, y: e.pageY } };
      }
      let ig = (e) => (t) => ip(t) && e(t, im(t));
      function iy(e, t, n, r) {
        return ie(e, t, ig(n), r);
      }
      let iv = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
        ix = (e, t) => Math.abs(e - t),
        ib = new Set(["auto", "scroll"]);
      class iw {
        constructor(
          e,
          t,
          {
            transformPagePoint: n,
            contextWindow: r = window,
            dragSnapToOrigin: i = !1,
            distanceThreshold: o = 3,
            element: l,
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
              var e, t;
              if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
              this.lastRawMoveEventInfo &&
                (this.lastMoveEventInfo = ik(this.lastRawMoveEventInfo, this.transformPagePoint));
              let n = iC(this.lastMoveEventInfo, this.history),
                r = null !== this.startEvent,
                i =
                  ((e = n.offset),
                  (t = { x: 0, y: 0 }),
                  Math.sqrt(ix(e.x, t.x) ** 2 + ix(e.y, t.y) ** 2) >= this.distanceThreshold);
              if (!r && !i) return;
              let { point: o } = n,
                { timestamp: l } = ej;
              this.history.push({ ...o, timestamp: l });
              let { onStart: a, onMove: s } = this.handlers;
              (r || (a && a(this.lastMoveEvent, n), (this.startEvent = this.lastMoveEvent)),
                s && s(this.lastMoveEvent, n));
            }),
            (this.handlePointerMove = (e, t) => {
              ((this.lastMoveEvent = e),
                (this.lastRawMoveEventInfo = t),
                (this.lastMoveEventInfo = ik(t, this.transformPagePoint)),
                eI.update(this.updatePoint, !0));
            }),
            (this.handlePointerUp = (e, t) => {
              this.end();
              let { onEnd: n, onSessionEnd: r, resumeAnimation: i } = this.handlers;
              if (
                ((this.dragSnapToOrigin || !this.startEvent) && i && i(),
                !(this.lastMoveEvent && this.lastMoveEventInfo))
              )
                return;
              let o = iC(
                "pointercancel" === e.type
                  ? this.lastMoveEventInfo
                  : ik(t, this.transformPagePoint),
                this.history,
              );
              (this.startEvent && n && n(e, o), r && r(e, o));
            }),
            !ip(e))
          )
            return;
          ((this.dragSnapToOrigin = i),
            (this.handlers = t),
            (this.transformPagePoint = n),
            (this.distanceThreshold = o),
            (this.contextWindow = r || window));
          let a = ik(im(e), this.transformPagePoint),
            { point: s } = a,
            { timestamp: u } = ej;
          this.history = [{ ...s, timestamp: u }];
          let { onSessionStart: c } = t;
          (c && c(e, iC(a, this.history)),
            (this.removeListeners = nU(
              iy(this.contextWindow, "pointermove", this.handlePointerMove),
              iy(this.contextWindow, "pointerup", this.handlePointerUp),
              iy(this.contextWindow, "pointercancel", this.handlePointerUp),
            )),
            l && this.startScrollTracking(l));
        }
        startScrollTracking(e) {
          let t = e.parentElement;
          for (; t; ) {
            let e = getComputedStyle(t);
            ((ib.has(e.overflowX) || ib.has(e.overflowY)) &&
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
            r = n ? { x: window.scrollX, y: window.scrollY } : { x: e.scrollLeft, y: e.scrollTop },
            i = { x: r.x - t.x, y: r.y - t.y };
          (0 !== i.x || 0 !== i.y) &&
            (n
              ? this.lastMoveEventInfo &&
                ((this.lastMoveEventInfo.point.x += i.x), (this.lastMoveEventInfo.point.y += i.y))
              : this.history.length > 0 && ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
            this.scrollPositions.set(e, r),
            eI.update(this.updatePoint, !0));
        }
        updateHandlers(e) {
          this.handlers = e;
        }
        end() {
          (this.removeListeners && this.removeListeners(),
            this.removeScrollListeners && this.removeScrollListeners(),
            this.scrollPositions.clear(),
            eO(this.updatePoint));
        }
      }
      function ik(e, t) {
        return t ? { point: t(e.point) } : e;
      }
      function iS(e, t) {
        return { x: e.x - t.x, y: e.y - t.y };
      }
      function iC({ point: e }, t) {
        return {
          point: e,
          delta: iS(e, iE(t)),
          offset: iS(e, t[0]),
          velocity: (function (e, t) {
            if (e.length < 2) return { x: 0, y: 0 };
            let n = e.length - 1,
              r = null,
              i = iE(e);
            for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > eK(0.1))); ) n--;
            if (!r) return { x: 0, y: 0 };
            r === e[0] && e.length > 2 && i.timestamp - r.timestamp > 2 * eK(0.1) && (r = e[1]);
            let o = eX(i.timestamp - r.timestamp);
            if (0 === o) return { x: 0, y: 0 };
            let l = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
            return (l.x === 1 / 0 && (l.x = 0), l.y === 1 / 0 && (l.y = 0), l);
          })(t, 0.1),
        };
      }
      function iE(e) {
        return e[e.length - 1];
      }
      function iT(e, t, n) {
        return {
          min: void 0 !== t ? e.min + t : void 0,
          max: void 0 !== n ? e.max + n - (e.max - e.min) : void 0,
        };
      }
      function iP(e, t) {
        let n = t.min - e.min,
          r = t.max - e.max;
        return (t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r });
      }
      function iA(e, t, n) {
        return { min: iM(e, t), max: iM(e, n) };
      }
      function iM(e, t) {
        return "number" == typeof e ? e : e[t] || 0;
      }
      let iD = new WeakMap();
      class iR {
        constructor(e) {
          ((this.openDragLock = null),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.hasMutatedConstraints = !1),
            (this.elastic = G()),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null),
            (this.visualElement = e));
        }
        start(e, { snapToCursor: t = !1, distanceThreshold: n } = {}) {
          let { presenceContext: r } = this.visualElement;
          if (r && !1 === r.isPresent) return;
          let { dragSnapToOrigin: i } = this.getProps();
          this.panSession = new iw(
            e,
            {
              onSessionStart: (e) => {
                (t && this.snapToCursor(im(e).point), this.stopAnimation());
              },
              onStart: (e, t) => {
                let { drag: n, dragPropagation: r, onDragStart: i } = this.getProps();
                if (
                  n &&
                  !r &&
                  (this.openDragLock && this.openDragLock(),
                  (this.openDragLock =
                    "x" === n || "y" === n
                      ? r0[n]
                        ? null
                        : ((r0[n] = !0),
                          () => {
                            r0[n] = !1;
                          })
                      : r0.x || r0.y
                        ? null
                        : ((r0.x = r0.y = !0),
                          () => {
                            r0.x = r0.y = !1;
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
                  r1((e) => {
                    let t = this.getAxisMotionValue(e).get() || 0;
                    if (S.test(t)) {
                      let { projection: n } = this.visualElement;
                      if (n && n.layout) {
                        let r = n.layout.layoutBox[e];
                        if (r) {
                          let e = r2(r);
                          t = (parseFloat(t) / 100) * e;
                        }
                      }
                    }
                    this.originPoint[e] = t;
                  }),
                  i && eI.update(() => i(e, t), !1, !0),
                  nB(this.visualElement, "transform"));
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
                let { offset: l } = t;
                if (r && null === this.currentDirection) {
                  ((this.currentDirection = (function (e, t = 10) {
                    let n = null;
                    return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
                  })(l)),
                    null !== this.currentDirection && i && i(this.currentDirection));
                  return;
                }
                (this.updateAxis("x", t.point, l),
                  this.updateAxis("y", t.point, l),
                  this.visualElement.render(),
                  o && eI.update(() => o(e, t), !1, !0));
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
              contextWindow: iv(this.visualElement),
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
          let { onDragEnd: l } = this.getProps();
          l && eI.postRender(() => l(n, r));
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
          if (!n || !iI(e, r, this.currentDirection)) return;
          let i = this.getAxisMotionValue(e),
            o = this.originPoint[e] + n[e];
          (this.constraints &&
            this.constraints[e] &&
            (o = (function (e, { min: t, max: n }, r) {
              return (
                void 0 !== t && e < t
                  ? (e = r ? tY(t, e, r.min) : Math.max(e, t))
                  : void 0 !== n && e > n && (e = r ? tY(n, e, r.max) : Math.min(e, n)),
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
          (e && nL(e)
            ? this.constraints || (this.constraints = this.resolveRefConstraints())
            : e && n
              ? (this.constraints = (function (e, { top: t, left: n, bottom: r, right: i }) {
                  return { x: iT(e.x, n, i), y: iT(e.y, t, r) };
                })(n.layoutBox, e))
              : (this.constraints = !1),
            (this.elastic = (function (e = 0.35) {
              return (
                !1 === e ? (e = 0) : !0 === e && (e = 0.35),
                { x: iA(e, "left", "right"), y: iA(e, "top", "bottom") }
              );
            })(t)),
            r !== this.constraints &&
              !nL(e) &&
              n &&
              this.constraints &&
              !this.hasMutatedConstraints &&
              r1((e) => {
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
          if (!t || !nL(t)) return !1;
          let r = t.current;
          ei(
            null !== r,
            "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
            "drag-constraints-ref",
          );
          let { projection: i } = this.visualElement;
          if (!i || !i.layout) return !1;
          let o = (function (e, t, n) {
              let r = nn(e, n),
                { scroll: i } = t;
              return (i && (t7(r.x, i.offset.x), t7(r.y, i.offset.y)), r);
            })(r, i.root, this.visualElement.getTransformPagePoint()),
            l = { x: iP((e = i.layout.layoutBox).x, o.x), y: iP(e.y, o.y) };
          if (n) {
            let e = n(
              (function ({ x: e, y: t }) {
                return { top: t.min, right: e.max, bottom: t.max, left: e.min };
              })(l),
            );
            ((this.hasMutatedConstraints = !!e), e && (l = t0(e)));
          }
          return l;
        }
        startAnimation(e) {
          let {
              drag: t,
              dragMomentum: n,
              dragElastic: r,
              dragTransition: i,
              dragSnapToOrigin: o,
              onDragTransitionEnd: l,
            } = this.getProps(),
            a = this.constraints || {};
          return Promise.all(
            r1((l) => {
              if (!iI(l, t, this.currentDirection)) return;
              let s = (a && a[l]) || {};
              (!0 === o || o === l) && (s = { min: 0, max: 0 });
              let u = {
                type: "inertia",
                velocity: n ? e[l] : 0,
                bounceStiffness: r ? 200 : 1e6,
                bounceDamping: r ? 40 : 1e7,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...i,
                ...s,
              };
              return this.startAxisValueAnimation(l, u);
            }),
          ).then(l);
        }
        startAxisValueAnimation(e, t) {
          let n = this.getAxisMotionValue(e);
          return (nB(this.visualElement, e), n.start(r_(e, n, 0, t, this.visualElement, !1)));
        }
        stopAnimation() {
          r1((e) => this.getAxisMotionValue(e).stop());
        }
        getAxisMotionValue(e) {
          let t = `_drag${e.toUpperCase()}`,
            n = this.visualElement.getProps();
          return n[t] || this.visualElement.getValue(e, (n.initial ? n.initial[e] : void 0) || 0);
        }
        snapToCursor(e) {
          r1((t) => {
            let { drag: n } = this.getProps();
            if (!iI(t, n, this.currentDirection)) return;
            let { projection: r } = this.visualElement,
              i = this.getAxisMotionValue(t);
            if (r && r.layout) {
              let { min: n, max: o } = r.layout.layoutBox[t],
                l = i.get() || 0;
              i.set(e[t] - tY(n, o, 0.5) + l);
            }
          });
        }
        scalePositionWithinConstraints() {
          if (!this.visualElement.current) return;
          let { drag: e, dragConstraints: t } = this.getProps(),
            { projection: n } = this.visualElement;
          if (!nL(t) || !n || !this.constraints) return;
          this.stopAnimation();
          let r = { x: 0, y: 0 };
          r1((e) => {
            let t = this.getAxisMotionValue(e);
            if (t && !1 !== this.constraints) {
              let n = t.get();
              r[e] = (function (e, t) {
                let n = 0.5,
                  r = r2(e),
                  i = r2(t);
                return (
                  i > r
                    ? (n = rw(t.min, t.max - r, e.min))
                    : r > i && (n = rw(e.min, e.max - i, t.min)),
                  s(0, 1, n)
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
            r1((t) => {
              if (!iI(t, e, null)) return;
              let n = this.getAxisMotionValue(t),
                { min: i, max: o } = this.constraints[t];
              n.set(tY(i, o, r[t]));
            }),
            this.visualElement.render());
        }
        addListeners() {
          let e;
          if (!this.visualElement.current) return;
          iD.set(this.visualElement, this);
          let t = this.visualElement.current,
            n = iy(t, "pointerdown", (e) => {
              let { drag: n, dragListener: r = !0 } = this.getProps(),
                i = e.target,
                o = i !== t && (r8.has(i.tagName) || !0 === i.isContentEditable);
              n && r && !o && this.start(e);
            }),
            r = () => {
              let { dragConstraints: n } = this.getProps();
              nL(n) &&
                n.current &&
                ((this.constraints = this.resolveRefConstraints()),
                e ||
                  (e = (function (e, t, n) {
                    let r = ih(e, iL(n)),
                      i = ih(t, iL(n));
                    return () => {
                      (r(), i());
                    };
                  })(t, n.current, () => this.scalePositionWithinConstraints())));
            },
            { projection: i } = this.visualElement,
            o = i.addEventListener("measure", r);
          (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), eI.read(r));
          let l = ie(window, "resize", () => this.scalePositionWithinConstraints()),
            a = i.addEventListener("didUpdate", ({ delta: e, hasLayoutChanged: t }) => {
              this.isDragging &&
                t &&
                (r1((t) => {
                  let n = this.getAxisMotionValue(t);
                  n && ((this.originPoint[t] += e[t].translate), n.set(n.get() + e[t].translate));
                }),
                this.visualElement.render());
            });
          return () => {
            (l(), n(), o(), a && a(), e && e());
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
              dragMomentum: l = !0,
            } = e;
          return {
            ...e,
            drag: t,
            dragDirectionLock: n,
            dragPropagation: r,
            dragConstraints: i,
            dragElastic: o,
            dragMomentum: l,
          };
        }
      }
      function iL(e) {
        let t = !0;
        return () => {
          if (t) {
            t = !1;
            return;
          }
          e();
        };
      }
      function iI(e, t, n) {
        return (!0 === t || t === e) && (null === n || n === e);
      }
      class iO extends nj {
        constructor(e) {
          (super(e),
            (this.removeGroupControls = eA),
            (this.removeListeners = eA),
            (this.controls = new iR(e)));
        }
        mount() {
          let { dragControls: e } = this.node.getProps();
          (e && (this.removeGroupControls = e.subscribe(this.controls)),
            (this.removeListeners = this.controls.addListeners() || eA));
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
      let ij = (e) => (t, n) => {
        e && eI.update(() => e(t, n), !1, !0);
      };
      class iF extends nj {
        constructor() {
          (super(...arguments), (this.removePointerDownListener = eA));
        }
        onPointerDown(e) {
          this.session = new iw(e, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: iv(this.node),
          });
        }
        createPanHandlers() {
          let { onPanSessionStart: e, onPanStart: t, onPan: n, onPanEnd: r } = this.node.getProps();
          return {
            onSessionStart: ij(e),
            onStart: ij(t),
            onMove: ij(n),
            onEnd: (e, t) => {
              (delete this.session, r && eI.postRender(() => r(e, t)));
            },
          };
        }
        mount() {
          this.removePointerDownListener = iy(this.node.current, "pointerdown", (e) =>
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
      let iV = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 };
      var iN = n(9637);
      let iz = !1;
      class iB extends no.Component {
        componentDidMount() {
          let { visualElement: e, layoutGroup: t, switchLayoutGroup: n, layoutId: r } = this.props,
            { projection: i } = e;
          (i &&
            (t.group && t.group.add(i),
            n && n.register && r && n.register(i),
            iz && i.root.didUpdate(),
            i.addEventListener("animationComplete", () => {
              this.safeToRemove();
            }),
            i.setOptions({
              ...i.options,
              layoutDependency: this.props.layoutDependency,
              onExitComplete: () => this.safeToRemove(),
            })),
            (iV.hasEverUpdated = !0));
        }
        getSnapshotBeforeUpdate(e) {
          let { layoutDependency: t, visualElement: n, drag: r, isPresent: i } = this.props,
            { projection: o } = n;
          return (
            o &&
              ((o.isPresent = i),
              e.layoutDependency !== t && o.setOptions({ ...o.options, layoutDependency: t }),
              (iz = !0),
              r || e.layoutDependency !== t || void 0 === t || e.isPresent !== i
                ? o.willUpdate()
                : this.safeToRemove(),
              e.isPresent === i ||
                (i
                  ? o.promote()
                  : o.relegate() ||
                    eI.postRender(() => {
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
            ts.postRender(() => {
              !n.currentAnimation && n.isLead() && this.safeToRemove();
            }));
        }
        componentWillUnmount() {
          let { visualElement: e, layoutGroup: t, switchLayoutGroup: n } = this.props,
            { projection: r } = e;
          ((iz = !0),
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
      function i_(e) {
        let [t, n] = (0, iN.oO)(),
          r = (0, no.useContext)(nu.p);
        return (0, ns.jsx)(iB, {
          ...e,
          layoutGroup: r,
          switchLayoutGroup: (0, no.useContext)(nR),
          isPresent: t,
          safeToRemove: n,
        });
      }
      let iU = [
          "borderTopLeftRadius",
          "borderTopRightRadius",
          "borderBottomLeftRadius",
          "borderBottomRightRadius",
        ],
        iH = iU.length,
        iW = (e) => ("string" == typeof e ? parseFloat(e) : e),
        i$ = (e) => "number" == typeof e || C.test(e);
      function iq(e, t) {
        return void 0 !== e[t] ? e[t] : e.borderRadius;
      }
      let iZ = iK(0, 0.5, rg),
        iY = iK(0.5, 0.95, eA);
      function iK(e, t, n) {
        return (r) => (r < e ? 0 : r > t ? 1 : n(rw(e, t, r)));
      }
      function iX(e, t) {
        ((e.min = t.min), (e.max = t.max));
      }
      function iG(e, t) {
        (iX(e.x, t.x), iX(e.y, t.y));
      }
      function iQ(e, t) {
        ((e.translate = t.translate),
          (e.scale = t.scale),
          (e.originPoint = t.originPoint),
          (e.origin = t.origin));
      }
      function iJ(e, t, n, r, i) {
        return (
          (e -= t), (e = r + (1 / n) * (e - r)), void 0 !== i && (e = r + (1 / i) * (e - r)), e
        );
      }
      function i0(e, t, [n, r, i], o, l) {
        !(function (e, t = 0, n = 1, r = 0.5, i, o = e, l = e) {
          if (
            (S.test(t) && ((t = parseFloat(t)), (t = tY(l.min, l.max, t / 100) - l.min)),
            "number" != typeof t)
          )
            return;
          let a = tY(o.min, o.max, r);
          (e === o && (a -= t), (e.min = iJ(e.min, t, n, a, i)), (e.max = iJ(e.max, t, n, a, i)));
        })(e, t[n], t[r], t[i], t.scale, o, l);
      }
      let i1 = ["x", "scaleX", "originX"],
        i2 = ["y", "scaleY", "originY"];
      function i4(e, t, n, r) {
        (i0(e.x, t, i1, n ? n.x : void 0, r ? r.x : void 0),
          i0(e.y, t, i2, n ? n.y : void 0, r ? r.y : void 0));
      }
      function i5(e) {
        return 0 === e.translate && 1 === e.scale;
      }
      function i3(e) {
        return i5(e.x) && i5(e.y);
      }
      function i9(e, t) {
        return e.min === t.min && e.max === t.max;
      }
      function i6(e, t) {
        return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
      }
      function i7(e, t) {
        return i6(e.x, t.x) && i6(e.y, t.y);
      }
      function i8(e) {
        return r2(e.x) / r2(e.y);
      }
      function oe(e, t) {
        return (
          e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
        );
      }
      class ot {
        constructor() {
          this.members = [];
        }
        add(e) {
          eG(this.members, e);
          for (let t = this.members.length - 1; t >= 0; t--) {
            let n = this.members[t];
            if (n === e || n === this.lead || n === this.prevLead) continue;
            let r = n.instance;
            (r && !1 !== r.isConnected) || n.snapshot || (eQ(this.members, n), n.unmount());
          }
          e.scheduleRender();
        }
        remove(e) {
          if (
            (eQ(this.members, e), e === this.prevLead && (this.prevLead = void 0), e === this.lead)
          ) {
            let e = this.members[this.members.length - 1];
            e && this.promote(e);
          }
        }
        relegate(e) {
          for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
            let e = this.members[t];
            if (!1 !== e.isPresent && e.instance?.isConnected !== !1) return (this.promote(e), !0);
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
      let on = (e, t) => e.depth - t.depth;
      class or {
        constructor() {
          ((this.children = []), (this.isDirty = !1));
        }
        add(e) {
          (eG(this.children, e), (this.isDirty = !0));
        }
        remove(e) {
          (eQ(this.children, e), (this.isDirty = !0));
        }
        forEach(e) {
          (this.isDirty && this.children.sort(on), (this.isDirty = !1), this.children.forEach(e));
        }
      }
      let oi = { nodes: 0, calculatedTargetDeltas: 0, calculatedProjections: 0 },
        oo = ["", "X", "Y", "Z"],
        ol = 0;
      function oa(e, t, n, r) {
        let { latestValues: i } = t;
        i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
      }
      function os({
        attachResizeListener: e,
        defaultParent: t,
        measureScroll: n,
        checkIsScrollRoot: r,
        resetTransform: i,
      }) {
        return class {
          constructor(e = {}, n = t?.()) {
            ((this.id = ol++),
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
                  eR.value && (oi.nodes = oi.calculatedTargetDeltas = oi.calculatedProjections = 0),
                  this.nodes.forEach(od),
                  this.nodes.forEach(ob),
                  this.nodes.forEach(ow),
                  this.nodes.forEach(oh),
                  eR.addProjectionMetrics && eR.addProjectionMetrics(oi));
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
            this.root === this && (this.nodes = new or());
          }
          addEventListener(e, t) {
            return (
              this.eventHandlers.has(e) || this.eventHandlers.set(e, new eJ()),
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
            ((this.isSVG = ir(t) && !(ir(t) && "svg" === t.tagName)), (this.instance = t));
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
              (eI.read(() => {
                r = window.innerWidth;
              }),
                e(t, () => {
                  let e = window.innerWidth;
                  e !== r &&
                    ((r = e),
                    (this.root.updateBlockedByResize = !0),
                    n && n(),
                    (n = (function (e, t) {
                      let n = td.now(),
                        r = ({ timestamp: t }) => {
                          let i = t - n;
                          i >= 250 && (eO(r), e(i - 250));
                        };
                      return (eI.setup(r, !0), () => eO(r));
                    })(i, 0)),
                    iV.hasAnimatedSinceResize &&
                      ((iV.hasAnimatedSinceResize = !1), this.nodes.forEach(ox)));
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
                    let o = this.options.transition || i.getDefaultTransition() || oP,
                      { onLayoutAnimationStart: l, onLayoutAnimationComplete: a } = i.getProps(),
                      s = !this.targetLayout || !i7(this.targetLayout, r),
                      u = !t && n;
                    if (
                      this.options.layoutRoot ||
                      this.resumeFrom ||
                      u ||
                      (t && (s || !this.currentAnimation))
                    ) {
                      this.resumeFrom &&
                        ((this.resumingFrom = this.resumeFrom),
                        (this.resumingFrom.resumingFrom = void 0));
                      let t = { ...nN(o, "layout"), onPlay: l, onComplete: a };
                      ((i.shouldReduceMotion || this.options.layoutRoot) &&
                        ((t.delay = 0), (t.type = !1)),
                        this.startAnimation(t),
                        this.setAnimationOrigin(e, u));
                    } else
                      (t || ox(this),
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
              eO(this.updateProjection));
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
              this.isAnimationBlocked || (this.parent && this.parent.isTreeAnimationBlocked()) || !1
            );
          }
          startUpdate() {
            !this.isUpdateBlocked() &&
              ((this.isUpdating = !0), this.nodes && this.nodes.forEach(ok), this.animationId++);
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
                  let r = n.props[nD];
                  if (window.MotionHasOptimisedAnimation(r, "transform")) {
                    let { layout: e, layoutId: n } = t.options;
                    window.MotionCancelOptimisedAnimation(r, "transform", eI, !(e || n));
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
                e && this.nodes.forEach(om),
                this.nodes.forEach(op));
              return;
            }
            if (this.animationId <= this.animationCommitId) {
              this.nodes.forEach(og);
              return;
            }
            ((this.animationCommitId = this.animationId),
              this.isUpdating
                ? ((this.isUpdating = !1),
                  this.nodes.forEach(oy),
                  this.nodes.forEach(ov),
                  this.nodes.forEach(ou),
                  this.nodes.forEach(oc))
                : this.nodes.forEach(og),
              this.clearAllSnapshots());
            let e = td.now();
            ((ej.delta = s(0, 1e3 / 60, e - ej.timestamp)),
              (ej.timestamp = e),
              (ej.isProcessing = !0),
              eF.update.process(ej),
              eF.preRender.process(ej),
              eF.render.process(ej),
              (ej.isProcessing = !1));
          }
          didUpdate() {
            this.updateScheduled || ((this.updateScheduled = !0), ts.read(this.scheduleUpdate));
          }
          clearAllSnapshots() {
            (this.nodes.forEach(of), this.sharedNodes.forEach(oS));
          }
          scheduleUpdateProjection() {
            this.projectionUpdateScheduled ||
              ((this.projectionUpdateScheduled = !0), eI.preRender(this.updateProjection, !1, !0));
          }
          scheduleCheckAfterUnmount() {
            eI.postRender(() => {
              this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
            });
          }
          updateSnapshot() {
            this.snapshot ||
              !this.instance ||
              ((this.snapshot = this.measure()),
              !this.snapshot ||
                r2(this.snapshot.measuredBox.x) ||
                r2(this.snapshot.measuredBox.y) ||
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
              this.layoutCorrected || (this.layoutCorrected = G()),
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
                this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
              t = this.projectionDelta && !i3(this.projectionDelta),
              n = this.getTransformTemplate(),
              r = n ? n(this.latestValues, "") : void 0,
              o = r !== this.prevTransformTemplateValue;
            e &&
              this.instance &&
              (t || t4(this.latestValues) || o) &&
              (i(this.instance, r), (this.shouldResetTransform = !1), this.scheduleRender());
          }
          measure(e = !0) {
            var t;
            let n = this.measurePageBox(),
              r = this.removeElementScroll(n);
            return (
              e && (r = this.removeTransform(r)),
              oD((t = r).x),
              oD(t.y),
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
            if (!e) return G();
            let t = e.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(oL))) {
              let { scroll: e } = this.root;
              e && (t7(t.x, e.offset.x), t7(t.y, e.offset.y));
            }
            return t;
          }
          removeElementScroll(e) {
            let t = G();
            if ((iG(t, e), this.scroll?.wasRoot)) return t;
            for (let n = 0; n < this.path.length; n++) {
              let r = this.path[n],
                { scroll: i, options: o } = r;
              r !== this.root &&
                i &&
                o.layoutScroll &&
                (i.wasRoot && iG(t, e), t7(t.x, i.offset.x), t7(t.y, i.offset.y));
            }
            return t;
          }
          applyTransform(e, t = !1, n) {
            let r = n || G();
            iG(r, e);
            for (let e = 0; e < this.path.length; e++) {
              let n = this.path[e];
              (!t &&
                n.options.layoutScroll &&
                n.scroll &&
                n !== n.root &&
                (t7(r.x, -n.scroll.offset.x), t7(r.y, -n.scroll.offset.y)),
                t4(n.latestValues) && nt(r, n.latestValues, n.layout?.layoutBox));
            }
            return (t4(this.latestValues) && nt(r, this.latestValues, this.layout?.layoutBox), r);
          }
          removeTransform(e) {
            let t = G();
            iG(t, e);
            for (let e = 0; e < this.path.length; e++) {
              let n;
              let r = this.path[e];
              t4(r.latestValues) &&
                (r.instance &&
                  (t2(r.latestValues) && r.updateSnapshot(), iG((n = G()), r.measurePageBox())),
                i4(t, r.latestValues, r.snapshot?.layoutBox, n));
            }
            return (t4(this.latestValues) && i4(t, this.latestValues), t);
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
              this.relativeParent.resolvedRelativeTargetAt !== ej.timestamp &&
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
            this.resolvedRelativeTargetAt = ej.timestamp;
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
                (this.target || ((this.target = G()), (this.targetWithTransforms = G())),
                this.relativeTarget &&
                  this.relativeTargetOrigin &&
                  this.relativeParent &&
                  this.relativeParent.target)
              ) {
                var l, a, s, u;
                (this.forceRelativeParentToResolveTarget(),
                  (l = this.target),
                  (a = this.relativeTarget),
                  (s = this.relativeParent.target),
                  (u = this.options.layoutAnchor || void 0),
                  r3(l.x, a.x, s.x, u?.x),
                  r3(l.y, a.y, s.y, u?.y));
              } else
                this.targetDelta
                  ? (this.resumingFrom
                      ? this.applyTransform(this.layout.layoutBox, !1, this.target)
                      : iG(this.target, this.layout.layoutBox),
                    t6(this.target, this.targetDelta))
                  : iG(this.target, this.layout.layoutBox);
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
                eR.value && oi.calculatedTargetDeltas++);
            }
          }
          getClosestProjectingParent() {
            return !this.parent || t2(this.parent.latestValues) || t5(this.parent.latestValues)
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
              (this.relativeTarget = G()),
              (this.relativeTargetOrigin = G()),
              r6(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || void 0),
              iG(this.relativeTarget, this.relativeTargetOrigin));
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
              this.resolvedRelativeTargetAt === ej.timestamp && (n = !1),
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
            iG(this.layoutCorrected, this.layout.layoutBox);
            let o = this.treeScale.x,
              l = this.treeScale.y;
            (!(function (e, t, n, r = !1) {
              let i, o;
              let l = n.length;
              if (l) {
                t.x = t.y = 1;
                for (let a = 0; a < l; a++) {
                  o = (i = n[a]).projectionDelta;
                  let { visualElement: l } = i.options;
                  (!l || !l.props.style || "contents" !== l.props.style.display) &&
                    (r &&
                      i.options.layoutScroll &&
                      i.scroll &&
                      i !== i.root &&
                      (t7(e.x, -i.scroll.offset.x), t7(e.y, -i.scroll.offset.y)),
                    o && ((t.x *= o.x.scale), (t.y *= o.y.scale), t6(e, o)),
                    r && t4(i.latestValues) && nt(e, i.latestValues, i.layout?.layoutBox));
                }
                (t.x < 1.0000000000001 && t.x > 0.999999999999 && (t.x = 1),
                  t.y < 1.0000000000001 && t.y > 0.999999999999 && (t.y = 1));
              }
            })(this.layoutCorrected, this.treeScale, this.path, t),
              e.layout &&
                !e.target &&
                (1 !== this.treeScale.x || 1 !== this.treeScale.y) &&
                ((e.target = e.layout.layoutBox), (e.targetWithTransforms = G())));
            let { target: a } = e;
            if (!a) {
              this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
              return;
            }
            (this.projectionDelta && this.prevProjectionDelta
              ? (iQ(this.prevProjectionDelta.x, this.projectionDelta.x),
                iQ(this.prevProjectionDelta.y, this.projectionDelta.y))
              : this.createProjectionDeltas(),
              r5(this.projectionDelta, this.layoutCorrected, a, this.latestValues),
              (this.treeScale.x === o &&
                this.treeScale.y === l &&
                oe(this.projectionDelta.x, this.prevProjectionDelta.x) &&
                oe(this.projectionDelta.y, this.prevProjectionDelta.y)) ||
                ((this.hasProjected = !0),
                this.scheduleRender(),
                this.notifyListeners("projectionUpdate", a)),
              eR.value && oi.calculatedProjections++);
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
            ((this.prevProjectionDelta = K()),
              (this.projectionDelta = K()),
              (this.projectionDeltaWithTransform = K()));
          }
          setAnimationOrigin(e, t = !1) {
            let n;
            let r = this.snapshot,
              i = r ? r.latestValues : {},
              o = { ...this.latestValues },
              l = K();
            ((this.relativeParent && this.relativeParent.options.layoutRoot) ||
              (this.relativeTarget = this.relativeTargetOrigin = void 0),
              (this.attemptToResolveRelativeTarget = !t));
            let a = G(),
              s = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
              u = this.getStack(),
              c = !u || u.members.length <= 1,
              d = !!(s && !c && !0 === this.options.crossfade && !this.path.some(oT));
            ((this.animationProgress = 0),
              (this.mixTargetDelta = (t) => {
                let r = t / 1e3;
                if (
                  (oC(l.x, e.x, r),
                  oC(l.y, e.y, r),
                  this.setTargetDelta(l),
                  this.relativeTarget &&
                    this.relativeTargetOrigin &&
                    this.layout &&
                    this.relativeParent &&
                    this.relativeParent.layout)
                ) {
                  var u, h, f, p;
                  (r6(
                    a,
                    this.layout.layoutBox,
                    this.relativeParent.layout.layoutBox,
                    this.options.layoutAnchor || void 0,
                  ),
                    (f = this.relativeTarget),
                    (p = this.relativeTargetOrigin),
                    oE(f.x, p.x, a.x, r),
                    oE(f.y, p.y, a.y, r),
                    n &&
                      ((u = this.relativeTarget), (h = n), i9(u.x, h.x) && i9(u.y, h.y)) &&
                      (this.isProjectionDirty = !1),
                    n || (n = G()),
                    iG(n, this.relativeTarget));
                }
                (s &&
                  ((this.animationValues = o),
                  (function (e, t, n, r, i, o) {
                    i
                      ? ((e.opacity = tY(0, n.opacity ?? 1, iZ(r))),
                        (e.opacityExit = tY(t.opacity ?? 1, 0, iY(r))))
                      : o && (e.opacity = tY(t.opacity ?? 1, n.opacity ?? 1, r));
                    for (let i = 0; i < iH; i++) {
                      let o = iU[i],
                        l = iq(t, o),
                        a = iq(n, o);
                      (void 0 !== l || void 0 !== a) &&
                        (l || (l = 0),
                        a || (a = 0),
                        0 === l || 0 === a || i$(l) === i$(a)
                          ? ((e[o] = Math.max(tY(iW(l), iW(a), r), 0)),
                            (S.test(a) || S.test(l)) && (e[o] += "%"))
                          : (e[o] = a));
                    }
                    (t.rotate || n.rotate) && (e.rotate = tY(t.rotate || 0, n.rotate || 0, r));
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
                (eO(this.pendingAnimation), (this.pendingAnimation = void 0)),
              (this.pendingAnimation = eI.update(() => {
                ((iV.hasAnimatedSinceResize = !0),
                  e8.layout++,
                  this.motionValue || (this.motionValue = tm(0)),
                  this.motionValue.jump(0, !1),
                  (this.currentAnimation = (function (e, t, n) {
                    let r = Q(e) ? e : tm(e);
                    return (r.start(r_("", r, t, n)), r.animation);
                  })(this.motionValue, [0, 1e3], {
                    ...e,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: (t) => {
                      (this.mixTargetDelta(t), e.onUpdate && e.onUpdate(t));
                    },
                    onStop: () => {
                      e8.layout--;
                    },
                    onComplete: () => {
                      (e8.layout--, e.onComplete && e.onComplete(), this.completeAnimation());
                    },
                  })),
                  this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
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
                oR(this.options.animationType, this.layout.layoutBox, r.layoutBox)
              ) {
                n = this.target || G();
                let t = r2(this.layout.layoutBox.x);
                ((n.x.min = e.target.x.min), (n.x.max = n.x.min + t));
                let r = r2(this.layout.layoutBox.y);
                ((n.y.min = e.target.y.min), (n.y.max = n.y.min + r));
              }
              (iG(t, n),
                nt(t, i),
                r5(this.projectionDeltaWithTransform, this.layoutCorrected, t, i));
            }
          }
          registerSharedNode(e, t) {
            (this.sharedNodes.has(e) || this.sharedNodes.set(e, new ot()),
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
            n.z && oa("z", e, r, this.animationValues);
            for (let t = 0; t < oo.length; t++)
              (oa(`rotate${oo[t]}`, e, r, this.animationValues),
                oa(`skew${oo[t]}`, e, r, this.animationValues));
            for (let t in (e.render(), r))
              (e.setStaticValue(t, r[t]), this.animationValues && (this.animationValues[t] = r[t]));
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
                (e.pointerEvents = nb(t?.pointerEvents) || ""),
                (e.transform = n ? n(this.latestValues, "") : "none"));
              return;
            }
            let r = this.getLead();
            if (!this.projectionDelta || !this.layout || !r.target) {
              (this.options.layoutId &&
                ((e.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1),
                (e.pointerEvents = nb(t?.pointerEvents) || "")),
                this.hasProjected &&
                  !t4(this.latestValues) &&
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
                l = n?.z || 0;
              if (
                ((i || o || l) && (r = `translate3d(${i}px, ${o}px, ${l}px) `),
                (1 !== t.x || 1 !== t.y) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
                n)
              ) {
                let {
                  transformPerspective: e,
                  rotate: t,
                  rotateX: i,
                  rotateY: o,
                  skewX: l,
                  skewY: a,
                } = n;
                (e && (r = `perspective(${e}px) ${r}`),
                  t && (r += `rotate(${t}deg) `),
                  i && (r += `rotateX(${i}deg) `),
                  o && (r += `rotateY(${o}deg) `),
                  l && (r += `skewX(${l}deg) `),
                  a && (r += `skewY(${a}deg) `));
              }
              let a = e.x.scale * t.x,
                s = e.y.scale * t.y;
              return ((1 !== a || 1 !== s) && (r += `scale(${a}, ${s})`), r || "none");
            })(this.projectionDeltaWithTransform, this.treeScale, i);
            (n && (o = n(i, o)), (e.transform = o));
            let { x: l, y: a } = this.projectionDelta;
            for (let t in ((e.transformOrigin = `${100 * l.origin}% ${100 * a.origin}% 0`),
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
            tK)) {
              if (void 0 === i[t]) continue;
              let { correct: n, applyTo: l, isCSSVariable: a } = tK[t],
                s = "none" === o ? i[t] : n(i[t], r);
              if (l) {
                let t = l.length;
                for (let n = 0; n < t; n++) e[l[n]] = s;
              } else a ? (this.options.visualElement.renderState.vars[t] = s) : (e[t] = s);
            }
            this.options.layoutId &&
              (e.pointerEvents = r === this ? nb(t?.pointerEvents) || "" : "none");
          }
          clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0;
          }
          resetTree() {
            (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
              this.root.nodes.forEach(op),
              this.root.sharedNodes.clear());
          }
        };
      }
      function ou(e) {
        e.updateLayout();
      }
      function oc(e) {
        let t = e.resumeFrom?.snapshot || e.snapshot;
        if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
          let { layoutBox: n, measuredBox: r } = e.layout,
            { animationType: i } = e.options,
            o = t.source !== e.layout.source;
          if ("size" === i)
            r1((e) => {
              let r = o ? t.measuredBox[e] : t.layoutBox[e],
                i = r2(r);
              ((r.min = n[e].min), (r.max = r.min + i));
            });
          else if ("x" === i || "y" === i) {
            let e = "x" === i ? "y" : "x";
            iX(o ? t.measuredBox[e] : t.layoutBox[e], n[e]);
          } else
            oR(i, t.layoutBox, n) &&
              r1((r) => {
                let i = o ? t.measuredBox[r] : t.layoutBox[r],
                  l = r2(n[r]);
                ((i.max = i.min + l),
                  e.relativeTarget &&
                    !e.currentAnimation &&
                    ((e.isProjectionDirty = !0),
                    (e.relativeTarget[r].max = e.relativeTarget[r].min + l)));
              });
          let l = K();
          r5(l, n, t.layoutBox);
          let a = K();
          o ? r5(a, e.applyTransform(r, !0), t.measuredBox) : r5(a, n, t.layoutBox);
          let s = !i3(l),
            u = !1;
          if (!e.resumeFrom) {
            let r = e.getClosestProjectingParent();
            if (r && !r.resumeFrom) {
              let { snapshot: i, layout: o } = r;
              if (i && o) {
                let l = e.options.layoutAnchor || void 0,
                  a = G();
                r6(a, t.layoutBox, i.layoutBox, l);
                let s = G();
                (r6(s, n, o.layoutBox, l),
                  i7(a, s) || (u = !0),
                  r.options.layoutRoot &&
                    ((e.relativeTarget = s), (e.relativeTargetOrigin = a), (e.relativeParent = r)));
              }
            }
          }
          e.notifyListeners("didUpdate", {
            layout: n,
            snapshot: t,
            delta: a,
            layoutDelta: l,
            hasLayoutChanged: s,
            hasRelativeLayoutChanged: u,
          });
        } else if (e.isLead()) {
          let { onExitComplete: t } = e.options;
          t && t();
        }
        e.options.transition = void 0;
      }
      function od(e) {
        (eR.value && oi.nodes++,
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
      function oh(e) {
        e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
      }
      function of(e) {
        e.clearSnapshot();
      }
      function op(e) {
        e.clearMeasurements();
      }
      function om(e) {
        ((e.isLayoutDirty = !0), e.updateLayout());
      }
      function og(e) {
        e.isLayoutDirty = !1;
      }
      function oy(e) {
        e.isAnimationBlocked &&
          e.layout &&
          !e.isLayoutDirty &&
          ((e.snapshot = e.layout), (e.isLayoutDirty = !0));
      }
      function ov(e) {
        let { visualElement: t } = e.options;
        (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
          e.resetTransform());
      }
      function ox(e) {
        (e.finishAnimation(),
          (e.targetDelta = e.relativeTarget = e.target = void 0),
          (e.isProjectionDirty = !0));
      }
      function ob(e) {
        e.resolveTargetDelta();
      }
      function ow(e) {
        e.calcProjection();
      }
      function ok(e) {
        e.resetSkewAndRotation();
      }
      function oS(e) {
        e.removeLeadSnapshot();
      }
      function oC(e, t, n) {
        ((e.translate = tY(t.translate, 0, n)),
          (e.scale = tY(t.scale, 1, n)),
          (e.origin = t.origin),
          (e.originPoint = t.originPoint));
      }
      function oE(e, t, n, r) {
        ((e.min = tY(t.min, n.min, r)), (e.max = tY(t.max, n.max, r)));
      }
      function oT(e) {
        return e.animationValues && void 0 !== e.animationValues.opacityExit;
      }
      let oP = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
        oA = (e) =>
          "undefined" != typeof navigator &&
          navigator.userAgent &&
          navigator.userAgent.toLowerCase().includes(e),
        oM = oA("applewebkit/") && !oA("chrome/") ? Math.round : eA;
      function oD(e) {
        ((e.min = oM(e.min)), (e.max = oM(e.max)));
      }
      function oR(e, t, n) {
        return "position" === e || ("preserve-aspect" === e && !(0.2 >= Math.abs(i8(t) - i8(n))));
      }
      function oL(e) {
        return e !== e.root && e.scroll?.wasRoot;
      }
      let oI = os({
          attachResizeListener: (e, t) => ie(e, "resize", t),
          measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
            y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
          }),
          checkIsScrollRoot: () => !0,
        }),
        oO = { current: void 0 },
        oj = os({
          measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
          defaultParent: () => {
            if (!oO.current) {
              let e = new oI({});
              (e.mount(window), e.setOptions({ layoutScroll: !0 }), (oO.current = e));
            }
            return oO.current;
          },
          resetTransform: (e, t) => {
            e.style.transform = void 0 !== t ? t : "none";
          },
          checkIsScrollRoot: (e) => "fixed" === window.getComputedStyle(e).position,
        });
      function oF(e, t) {
        let n = ii(e),
          r = new AbortController();
        return [n, { passive: !0, ...t, signal: r.signal }, () => r.abort()];
      }
      function oV(e, t, n) {
        let { props: r } = e;
        e.animationState && r.whileHover && e.animationState.setActive("whileHover", "Start" === n);
        let i = r["onHover" + n];
        i && eI.postRender(() => i(t, im(t)));
      }
      class oN extends nj {
        mount() {
          let { current: e } = this.node;
          e &&
            (this.unmount = (function (e, t, n = {}) {
              let [r, i, o] = oF(e, n);
              return (
                r.forEach((e) => {
                  let n,
                    r = !1,
                    o = !1,
                    l = () => {
                      e.removeEventListener("pointerleave", u);
                    },
                    a = (e) => {
                      (n && (n(e), (n = void 0)), l());
                    },
                    s = (e) => {
                      ((r = !1),
                        window.removeEventListener("pointerup", s),
                        window.removeEventListener("pointercancel", s),
                        o && ((o = !1), a(e)));
                    },
                    u = (e) => {
                      if ("touch" !== e.pointerType) {
                        if (r) {
                          o = !0;
                          return;
                        }
                        a(e);
                      }
                    };
                  (e.addEventListener(
                    "pointerenter",
                    (r) => {
                      if ("touch" === r.pointerType || r0.x || r0.y) return;
                      o = !1;
                      let l = t(e, r);
                      "function" == typeof l && ((n = l), e.addEventListener("pointerleave", u, i));
                    },
                    i,
                  ),
                    e.addEventListener(
                      "pointerdown",
                      () => {
                        ((r = !0),
                          window.addEventListener("pointerup", s, i),
                          window.addEventListener("pointercancel", s, i));
                      },
                      i,
                    ));
                }),
                o
              );
            })(e, (e, t) => (oV(this.node, t, "Start"), (e) => oV(this.node, e, "End"))));
        }
        unmount() {}
      }
      class oz extends nj {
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
          this.unmount = nU(
            ie(this.node.current, "focus", () => this.onFocus()),
            ie(this.node.current, "blur", () => this.onBlur()),
          );
        }
        unmount() {}
      }
      var oB = n(3537);
      let o_ = (e, t) => !!t && (e === t || o_(e, t.parentElement)),
        oU = new WeakSet();
      function oH(e) {
        return (t) => {
          "Enter" === t.key && e(t);
        };
      }
      function oW(e, t) {
        e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
      }
      let o$ = (e, t) => {
        let n = e.currentTarget;
        if (!n) return;
        let r = oH(() => {
          if (oU.has(n)) return;
          oW(n, "down");
          let e = oH(() => {
            oW(n, "up");
          });
          (n.addEventListener("keyup", e, t), n.addEventListener("blur", () => oW(n, "cancel"), t));
        });
        (n.addEventListener("keydown", r, t),
          n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
      };
      function oq(e) {
        return ip(e) && !(r0.x || r0.y);
      }
      let oZ = new WeakSet();
      function oY(e, t, n) {
        let { props: r } = e;
        if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
        e.animationState && r.whileTap && e.animationState.setActive("whileTap", "Start" === n);
        let i = r["onTap" + ("End" === n ? "" : n)];
        i && eI.postRender(() => i(t, im(t)));
      }
      class oK extends nj {
        mount() {
          let { current: e } = this.node;
          if (!e) return;
          let { globalTapTarget: t, propagate: n } = this.node.props;
          this.unmount = (function (e, t, n = {}) {
            let [r, i, o] = oF(e, n),
              l = (e) => {
                let r = e.currentTarget;
                if (!oq(e) || oZ.has(e)) return;
                (oU.add(r), n.stopPropagation && oZ.add(e));
                let o = t(r, e),
                  l = (e, t) => {
                    (window.removeEventListener("pointerup", a),
                      window.removeEventListener("pointercancel", s),
                      oU.has(r) && oU.delete(r),
                      oq(e) && "function" == typeof o && o(e, { success: t }));
                  },
                  a = (e) => {
                    l(e, r === window || r === document || n.useGlobalTarget || o_(r, e.target));
                  },
                  s = (e) => {
                    l(e, !1);
                  };
                (window.addEventListener("pointerup", a, i),
                  window.addEventListener("pointercancel", s, i));
              };
            return (
              r.forEach((e) => {
                ((n.useGlobalTarget ? window : e).addEventListener("pointerdown", l, i),
                  (0, oB.R)(e) &&
                    (e.addEventListener("focus", (e) => o$(e, i)),
                    r7.has(e.tagName) ||
                      !0 === e.isContentEditable ||
                      e.hasAttribute("tabindex") ||
                      (e.tabIndex = 0)));
              }),
              o
            );
          })(
            e,
            (e, t) => (
              oY(this.node, t, "Start"),
              (e, { success: t }) => oY(this.node, e, t ? "End" : "Cancel")
            ),
            { useGlobalTarget: t, stopPropagation: n?.tap === !1 },
          );
        }
        unmount() {}
      }
      let oX = new WeakMap(),
        oG = new WeakMap(),
        oQ = (e) => {
          let t = oX.get(e.target);
          t && t(e);
        },
        oJ = (e) => {
          e.forEach(oQ);
        },
        o0 = { some: 0, all: 1 };
      class o1 extends nj {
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
              threshold: "number" == typeof r ? r : o0[r],
            };
          this.stopObserver = (function (e, t, n) {
            let r = (function ({ root: e, ...t }) {
              let n = e || document;
              oG.has(n) || oG.set(n, {});
              let r = oG.get(n),
                i = JSON.stringify(t);
              return (r[i] || (r[i] = new IntersectionObserver(oJ, { root: e, ...t })), r[i]);
            })(t);
            return (
              oX.set(e, n),
              r.observe(e),
              () => {
                (oX.delete(e), r.unobserve(e));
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
      let o2 = (function (e, t) {
        if ("undefined" == typeof Proxy) return nO;
        let n = new Map(),
          r = (n, r) => nO(n, r, e, t);
        return new Proxy((e, t) => r(e, t), {
          get: (i, o) =>
            "create" === o ? r : (n.has(o) || n.set(o, nO(o, void 0, e, t)), n.get(o)),
        });
      })(
        {
          animation: { Feature: rG },
          exit: { Feature: rJ },
          inView: { Feature: o1 },
          tap: { Feature: oK },
          focus: { Feature: oz },
          hover: { Feature: oN },
          pan: { Feature: iF },
          drag: { Feature: iO, ProjectionNode: oj, MeasureLayout: i_ },
          layout: { ProjectionNode: oj, MeasureLayout: i_ },
        },
        (e, t) =>
          (t.isSVG ?? na(e)) ? new tJ(t) : new nr(t, { allowProjection: e !== no.Fragment }),
      );
    },
    3576: function (e, t, n) {
      n.d(t, {
        h: function () {
          return i;
        },
      });
      var r = n(2265);
      function i(e) {
        let t = (0, r.useRef)(null);
        return (null === t.current && (t.current = e()), t.current);
      }
    },
    2014: function (e, t, n) {
      n.d(t, {
        L: function () {
          return i;
        },
      });
      var r = n(2265);
      let i = "undefined" != typeof window ? r.useLayoutEffect : r.useEffect;
    },
    8160: function (e, t, n) {
      n.d(t, {
        B: function () {
          return i;
        },
      });
      let r = {};
      function i(e, t) {
        let n = t || r;
        return o(
          e,
          "boolean" != typeof n.includeImageAlt || n.includeImageAlt,
          "boolean" != typeof n.includeHtml || n.includeHtml,
        );
      }
      function o(e, t, n) {
        if (e && "object" == typeof e) {
          if ("value" in e) return "html" !== e.type || n ? e.value : "";
          if (t && "alt" in e && e.alt) return e.alt;
          if ("children" in e) return l(e.children, t, n);
        }
        return Array.isArray(e) ? l(e, t, n) : "";
      }
      function l(e, t, n) {
        let r = [],
          i = -1;
        for (; ++i < e.length; ) r[i] = o(e[i], t, n);
        return r.join("");
      }
    },
    2995: function (e, t, n) {
      n.d(t, {
        w: function () {
          return o;
        },
      });
      var r = n(4528),
        i = n(724);
      let o = {
        partial: !0,
        tokenize: function (e, t, n) {
          return function (t) {
            return (0, i.xz)(t) ? (0, r.f)(e, o, "linePrefix")(t) : o(t);
          };
          function o(e) {
            return null === e || (0, i.Ch)(e) ? t(e) : n(e);
          }
        },
      };
    },
    4528: function (e, t, n) {
      n.d(t, {
        f: function () {
          return i;
        },
      });
      var r = n(724);
      function i(e, t, n, i) {
        let o = i ? i - 1 : Number.POSITIVE_INFINITY,
          l = 0;
        return function (i) {
          return (0, r.xz)(i)
            ? (e.enter(n),
              (function i(a) {
                return (0, r.xz)(a) && l++ < o ? (e.consume(a), i) : (e.exit(n), t(a));
              })(i))
            : t(i);
        };
      }
    },
    724: function (e, t, n) {
      n.d(t, {
        AF: function () {
          return s;
        },
        Av: function () {
          return l;
        },
        B8: function () {
          return p;
        },
        Ch: function () {
          return c;
        },
        H$: function () {
          return i;
        },
        Xh: function () {
          return f;
        },
        jv: function () {
          return r;
        },
        n9: function () {
          return o;
        },
        pY: function () {
          return a;
        },
        sR: function () {
          return u;
        },
        xz: function () {
          return h;
        },
        z3: function () {
          return d;
        },
      });
      let r = m(/[A-Za-z]/),
        i = m(/[\dA-Za-z]/),
        o = m(/[#-'*+\--9=?A-Z^-~]/);
      function l(e) {
        return null !== e && (e < 32 || 127 === e);
      }
      let a = m(/\d/),
        s = m(/[\dA-Fa-f]/),
        u = m(/[!-/:-@[-`{-~]/);
      function c(e) {
        return null !== e && e < -2;
      }
      function d(e) {
        return null !== e && (e < 0 || 32 === e);
      }
      function h(e) {
        return -2 === e || -1 === e || 32 === e;
      }
      let f = m(/\p{P}|\p{S}/u),
        p = m(/\s/);
      function m(e) {
        return function (t) {
          return null !== t && t > -1 && e.test(String.fromCharCode(t));
        };
      }
    },
    8117: function (e, t, n) {
      function r(e, t, n, r) {
        let i;
        let o = e.length,
          l = 0;
        if (
          ((t = t < 0 ? (-t > o ? 0 : o + t) : t > o ? o : t), (n = n > 0 ? n : 0), r.length < 1e4)
        )
          ((i = Array.from(r)).unshift(t, n), e.splice(...i));
        else
          for (n && e.splice(t, n); l < r.length; )
            ((i = r.slice(l, l + 1e4)).unshift(t, 0), e.splice(...i), (l += 1e4), (t += 1e4));
      }
      function i(e, t) {
        return e.length > 0 ? (r(e, e.length, 0, t), e) : t;
      }
      n.d(t, {
        V: function () {
          return i;
        },
        d: function () {
          return r;
        },
      });
    },
    2003: function (e, t, n) {
      n.d(t, {
        r: function () {
          return i;
        },
      });
      var r = n(724);
      function i(e) {
        return null === e || (0, r.z3)(e) || (0, r.B8)(e) ? 1 : (0, r.Xh)(e) ? 2 : void 0;
      }
    },
    1640: function (e, t, n) {
      n.d(t, {
        W: function () {
          return o;
        },
      });
      var r = n(8117);
      let i = {}.hasOwnProperty;
      function o(e) {
        let t = {},
          n = -1;
        for (; ++n < e.length; )
          !(function (e, t) {
            let n;
            for (n in t) {
              let o;
              let l = (i.call(e, n) ? e[n] : void 0) || (e[n] = {}),
                a = t[n];
              if (a)
                for (o in a) {
                  i.call(l, o) || (l[o] = []);
                  let e = a[o];
                  !(function (e, t) {
                    let n = -1,
                      i = [];
                    for (; ++n < t.length; ) ("after" === t[n].add ? e : i).push(t[n]);
                    (0, r.d)(e, 0, 0, i);
                  })(l[o], Array.isArray(e) ? e : e ? [e] : []);
                }
            }
          })(t, e[n]);
        return t;
      }
    },
    6711: function (e, t, n) {
      n.d(t, {
        d: function () {
          return r;
        },
      });
      function r(e) {
        return e
          .replace(/[\t\n\r ]+/g, " ")
          .replace(/^ | $/g, "")
          .toLowerCase()
          .toUpperCase();
      }
    },
    2302: function (e, t, n) {
      n.d(t, {
        C: function () {
          return r;
        },
      });
      function r(e, t, n) {
        let r = [],
          i = -1;
        for (; ++i < e.length; ) {
          let o = e[i].resolveAll;
          o && !r.includes(o) && ((t = o(t, n)), r.push(o));
        }
        return t;
      }
    },
    3537: function (e, t, n) {
      n.d(t, {
        R: function () {
          return i;
        },
      });
      var r = n(1464);
      function i(e) {
        return (0, r.K)(e) && "offsetHeight" in e && !("ownerSVGElement" in e);
      }
    },
    1464: function (e, t, n) {
      n.d(t, {
        K: function () {
          return r;
        },
      });
      function r(e) {
        return "object" == typeof e && null !== e;
      }
    },
    236: function (e, t, n) {
      n.d(t, {
        UG: function () {
          return nh;
        },
      });
      var r = {};
      (n.r(r),
        n.d(r, {
          boolean: function () {
            return y;
          },
          booleanish: function () {
            return v;
          },
          commaOrSpaceSeparated: function () {
            return S;
          },
          commaSeparated: function () {
            return k;
          },
          number: function () {
            return b;
          },
          overloadedBoolean: function () {
            return x;
          },
          spaceSeparated: function () {
            return w;
          },
        }));
      var i = {};
      (n.r(i),
        n.d(i, {
          attentionMarkers: function () {
            return tf;
          },
          contentInitial: function () {
            return ta;
          },
          disable: function () {
            return tp;
          },
          document: function () {
            return tl;
          },
          flow: function () {
            return tu;
          },
          flowInitial: function () {
            return ts;
          },
          insideSpan: function () {
            return th;
          },
          string: function () {
            return tc;
          },
          text: function () {
            return td;
          },
        }));
      var o = n(6843);
      let l = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
        a = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u,
        s = {};
      function u(e, t) {
        return ((t || s).jsx ? a : l).test(e);
      }
      let c = /[ \t\n\f\r]/g;
      function d(e) {
        return "" === e.replace(c, "");
      }
      class h {
        constructor(e, t, n) {
          ((this.normal = t), (this.property = e), n && (this.space = n));
        }
      }
      function f(e, t) {
        let n = {},
          r = {};
        for (let t of e) (Object.assign(n, t.property), Object.assign(r, t.normal));
        return new h(n, r, t);
      }
      function p(e) {
        return e.toLowerCase();
      }
      ((h.prototype.normal = {}), (h.prototype.property = {}), (h.prototype.space = void 0));
      class m {
        constructor(e, t) {
          ((this.attribute = t), (this.property = e));
        }
      }
      ((m.prototype.attribute = ""),
        (m.prototype.booleanish = !1),
        (m.prototype.boolean = !1),
        (m.prototype.commaOrSpaceSeparated = !1),
        (m.prototype.commaSeparated = !1),
        (m.prototype.defined = !1),
        (m.prototype.mustUseProperty = !1),
        (m.prototype.number = !1),
        (m.prototype.overloadedBoolean = !1),
        (m.prototype.property = ""),
        (m.prototype.spaceSeparated = !1),
        (m.prototype.space = void 0));
      let g = 0,
        y = C(),
        v = C(),
        x = C(),
        b = C(),
        w = C(),
        k = C(),
        S = C();
      function C() {
        return 2 ** ++g;
      }
      let E = Object.keys(r);
      class T extends m {
        constructor(e, t, n, i) {
          var o, l;
          let a = -1;
          if ((super(e, t), i && (this.space = i), "number" == typeof n))
            for (; ++a < E.length; ) {
              let e = E[a];
              ((o = E[a]), (l = (n & r[e]) === r[e]) && (this[o] = l));
            }
        }
      }
      function P(e) {
        let t = {},
          n = {};
        for (let [r, i] of Object.entries(e.properties)) {
          let o = new T(r, e.transform(e.attributes || {}, r), i, e.space);
          (e.mustUseProperty && e.mustUseProperty.includes(r) && (o.mustUseProperty = !0),
            (t[r] = o),
            (n[p(r)] = r),
            (n[p(o.attribute)] = r));
        }
        return new h(t, n, e.space);
      }
      T.prototype.defined = !0;
      let A = P({
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: v,
          ariaAutoComplete: null,
          ariaBusy: v,
          ariaChecked: v,
          ariaColCount: b,
          ariaColIndex: b,
          ariaColSpan: b,
          ariaControls: w,
          ariaCurrent: null,
          ariaDescribedBy: w,
          ariaDetails: null,
          ariaDisabled: v,
          ariaDropEffect: w,
          ariaErrorMessage: null,
          ariaExpanded: v,
          ariaFlowTo: w,
          ariaGrabbed: v,
          ariaHasPopup: null,
          ariaHidden: v,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: w,
          ariaLevel: b,
          ariaLive: null,
          ariaModal: v,
          ariaMultiLine: v,
          ariaMultiSelectable: v,
          ariaOrientation: null,
          ariaOwns: w,
          ariaPlaceholder: null,
          ariaPosInSet: b,
          ariaPressed: v,
          ariaReadOnly: v,
          ariaRelevant: null,
          ariaRequired: v,
          ariaRoleDescription: w,
          ariaRowCount: b,
          ariaRowIndex: b,
          ariaRowSpan: b,
          ariaSelected: v,
          ariaSetSize: b,
          ariaSort: null,
          ariaValueMax: b,
          ariaValueMin: b,
          ariaValueNow: b,
          ariaValueText: null,
          role: null,
        },
        transform: (e, t) => ("role" === t ? t : "aria-" + t.slice(4).toLowerCase()),
      });
      function M(e, t) {
        return t in e ? e[t] : t;
      }
      function D(e, t) {
        return M(e, t.toLowerCase());
      }
      let R = P({
          attributes: {
            acceptcharset: "accept-charset",
            classname: "class",
            htmlfor: "for",
            httpequiv: "http-equiv",
          },
          mustUseProperty: ["checked", "multiple", "muted", "selected"],
          properties: {
            abbr: null,
            accept: k,
            acceptCharset: w,
            accessKey: w,
            action: null,
            allow: null,
            allowFullScreen: y,
            allowPaymentRequest: y,
            allowUserMedia: y,
            alt: null,
            as: null,
            async: y,
            autoCapitalize: null,
            autoComplete: w,
            autoFocus: y,
            autoPlay: y,
            blocking: w,
            capture: null,
            charSet: null,
            checked: y,
            cite: null,
            className: w,
            cols: b,
            colSpan: null,
            content: null,
            contentEditable: v,
            controls: y,
            controlsList: w,
            coords: b | k,
            crossOrigin: null,
            data: null,
            dateTime: null,
            decoding: null,
            default: y,
            defer: y,
            dir: null,
            dirName: null,
            disabled: y,
            download: x,
            draggable: v,
            encType: null,
            enterKeyHint: null,
            fetchPriority: null,
            form: null,
            formAction: null,
            formEncType: null,
            formMethod: null,
            formNoValidate: y,
            formTarget: null,
            headers: w,
            height: b,
            hidden: x,
            high: b,
            href: null,
            hrefLang: null,
            htmlFor: w,
            httpEquiv: w,
            id: null,
            imageSizes: null,
            imageSrcSet: null,
            inert: y,
            inputMode: null,
            integrity: null,
            is: null,
            isMap: y,
            itemId: null,
            itemProp: w,
            itemRef: w,
            itemScope: y,
            itemType: w,
            kind: null,
            label: null,
            lang: null,
            language: null,
            list: null,
            loading: null,
            loop: y,
            low: b,
            manifest: null,
            max: null,
            maxLength: b,
            media: null,
            method: null,
            min: null,
            minLength: b,
            multiple: y,
            muted: y,
            name: null,
            nonce: null,
            noModule: y,
            noValidate: y,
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
            open: y,
            optimum: b,
            pattern: null,
            ping: w,
            placeholder: null,
            playsInline: y,
            popover: null,
            popoverTarget: null,
            popoverTargetAction: null,
            poster: null,
            preload: null,
            readOnly: y,
            referrerPolicy: null,
            rel: w,
            required: y,
            reversed: y,
            rows: b,
            rowSpan: b,
            sandbox: w,
            scope: null,
            scoped: y,
            seamless: y,
            selected: y,
            shadowRootClonable: y,
            shadowRootDelegatesFocus: y,
            shadowRootMode: null,
            shape: null,
            size: b,
            sizes: null,
            slot: null,
            span: b,
            spellCheck: v,
            src: null,
            srcDoc: null,
            srcLang: null,
            srcSet: null,
            start: b,
            step: null,
            style: null,
            tabIndex: b,
            target: null,
            title: null,
            translate: null,
            type: null,
            typeMustMatch: y,
            useMap: null,
            value: v,
            width: b,
            wrap: null,
            writingSuggestions: null,
            align: null,
            aLink: null,
            archive: w,
            axis: null,
            background: null,
            bgColor: null,
            border: b,
            borderColor: null,
            bottomMargin: b,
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
            compact: y,
            declare: y,
            event: null,
            face: null,
            frame: null,
            frameBorder: null,
            hSpace: b,
            leftMargin: b,
            link: null,
            longDesc: null,
            lowSrc: null,
            marginHeight: b,
            marginWidth: b,
            noResize: y,
            noHref: y,
            noShade: y,
            noWrap: y,
            object: null,
            profile: null,
            prompt: null,
            rev: null,
            rightMargin: b,
            rules: null,
            scheme: null,
            scrolling: v,
            standby: null,
            summary: null,
            text: null,
            topMargin: b,
            valueType: null,
            version: null,
            vAlign: null,
            vLink: null,
            vSpace: b,
            allowTransparency: null,
            autoCorrect: null,
            autoSave: null,
            disablePictureInPicture: y,
            disableRemotePlayback: y,
            prefix: null,
            property: null,
            results: b,
            security: null,
            unselectable: null,
          },
          space: "html",
          transform: D,
        }),
        L = P({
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
            about: S,
            accentHeight: b,
            accumulate: null,
            additive: null,
            alignmentBaseline: null,
            alphabetic: b,
            amplitude: b,
            arabicForm: null,
            ascent: b,
            attributeName: null,
            attributeType: null,
            azimuth: b,
            bandwidth: null,
            baselineShift: null,
            baseFrequency: null,
            baseProfile: null,
            bbox: null,
            begin: null,
            bias: b,
            by: null,
            calcMode: null,
            capHeight: b,
            className: w,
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
            descent: b,
            diffuseConstant: b,
            direction: null,
            display: null,
            dur: null,
            divisor: b,
            dominantBaseline: null,
            download: y,
            dx: null,
            dy: null,
            edgeMode: null,
            editable: null,
            elevation: b,
            enableBackground: null,
            end: null,
            event: null,
            exponent: b,
            externalResourcesRequired: null,
            fill: null,
            fillOpacity: b,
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
            g1: k,
            g2: k,
            glyphName: k,
            glyphOrientationHorizontal: null,
            glyphOrientationVertical: null,
            glyphRef: null,
            gradientTransform: null,
            gradientUnits: null,
            handler: null,
            hanging: b,
            hatchContentUnits: null,
            hatchUnits: null,
            height: null,
            href: null,
            hrefLang: null,
            horizAdvX: b,
            horizOriginX: b,
            horizOriginY: b,
            id: null,
            ideographic: b,
            imageRendering: null,
            initialVisibility: null,
            in: null,
            in2: null,
            intercept: b,
            k: b,
            k1: b,
            k2: b,
            k3: b,
            k4: b,
            kernelMatrix: S,
            kernelUnitLength: null,
            keyPoints: null,
            keySplines: null,
            keyTimes: null,
            kerning: null,
            lang: null,
            lengthAdjust: null,
            letterSpacing: null,
            lightingColor: null,
            limitingConeAngle: b,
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
            mediaSize: b,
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
            overlinePosition: b,
            overlineThickness: b,
            paintOrder: null,
            panose1: null,
            path: null,
            pathLength: b,
            patternContentUnits: null,
            patternTransform: null,
            patternUnits: null,
            phase: null,
            ping: w,
            pitch: null,
            playbackOrder: null,
            pointerEvents: null,
            points: null,
            pointsAtX: b,
            pointsAtY: b,
            pointsAtZ: b,
            preserveAlpha: null,
            preserveAspectRatio: null,
            primitiveUnits: null,
            propagate: null,
            property: S,
            r: null,
            radius: null,
            referrerPolicy: null,
            refX: null,
            refY: null,
            rel: S,
            rev: S,
            renderingIntent: null,
            repeatCount: null,
            repeatDur: null,
            requiredExtensions: S,
            requiredFeatures: S,
            requiredFonts: S,
            requiredFormats: S,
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
            specularConstant: b,
            specularExponent: b,
            spreadMethod: null,
            spacing: null,
            startOffset: null,
            stdDeviation: null,
            stemh: null,
            stemv: null,
            stitchTiles: null,
            stopColor: null,
            stopOpacity: null,
            strikethroughPosition: b,
            strikethroughThickness: b,
            string: null,
            stroke: null,
            strokeDashArray: S,
            strokeDashOffset: null,
            strokeLineCap: null,
            strokeLineJoin: null,
            strokeMiterLimit: b,
            strokeOpacity: b,
            strokeWidth: null,
            style: null,
            surfaceScale: b,
            syncBehavior: null,
            syncBehaviorDefault: null,
            syncMaster: null,
            syncTolerance: null,
            syncToleranceDefault: null,
            systemLanguage: S,
            tabIndex: b,
            tableValues: null,
            target: null,
            targetX: b,
            targetY: b,
            textAnchor: null,
            textDecoration: null,
            textRendering: null,
            textLength: null,
            timelineBegin: null,
            title: null,
            transformBehavior: null,
            type: null,
            typeOf: S,
            to: null,
            transform: null,
            transformOrigin: null,
            u1: null,
            u2: null,
            underlinePosition: b,
            underlineThickness: b,
            unicode: null,
            unicodeBidi: null,
            unicodeRange: null,
            unitsPerEm: b,
            values: null,
            vAlphabetic: b,
            vMathematical: b,
            vectorEffect: null,
            vHanging: b,
            vIdeographic: b,
            version: null,
            vertAdvY: b,
            vertOriginX: b,
            vertOriginY: b,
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
            xHeight: b,
            y: null,
            y1: null,
            y2: null,
            yChannelSelector: null,
            z: null,
            zoomAndPan: null,
          },
          space: "svg",
          transform: M,
        }),
        I = P({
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
        O = P({
          attributes: { xmlnsxlink: "xmlns:xlink" },
          properties: { xmlnsXLink: null, xmlns: null },
          space: "xmlns",
          transform: D,
        }),
        j = P({
          properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
          space: "xml",
          transform: (e, t) => "xml:" + t.slice(3).toLowerCase(),
        }),
        F = f([A, R, I, O, j], "html"),
        V = f([A, L, I, O, j], "svg"),
        N = /[A-Z]/g,
        z = /-[a-z]/g,
        B = /^data[-\w.:]+$/i;
      function _(e) {
        return "-" + e.toLowerCase();
      }
      function U(e) {
        return e.charAt(1).toUpperCase();
      }
      let H = {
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
      var W = n(5693);
      let $ = Z("end"),
        q = Z("start");
      function Z(e) {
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
      function Y(e) {
        return e && "object" == typeof e
          ? "position" in e || "type" in e
            ? X(e.position)
            : "start" in e || "end" in e
              ? X(e)
              : "line" in e || "column" in e
                ? K(e)
                : ""
          : "";
      }
      function K(e) {
        return G(e && e.line) + ":" + G(e && e.column);
      }
      function X(e) {
        return K(e && e.start) + "-" + K(e && e.end);
      }
      function G(e) {
        return e && "number" == typeof e ? e : 1;
      }
      class Q extends Error {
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
          let l = i.place && "start" in i.place ? i.place.start : i.place;
          ((this.ancestors = i.ancestors || void 0),
            (this.cause = i.cause || void 0),
            (this.column = l ? l.column : void 0),
            (this.fatal = void 0),
            (this.file = ""),
            (this.message = r),
            (this.line = l ? l.line : void 0),
            (this.name = Y(i.place) || "1:1"),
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
      ((Q.prototype.file = ""),
        (Q.prototype.name = ""),
        (Q.prototype.reason = ""),
        (Q.prototype.message = ""),
        (Q.prototype.stack = ""),
        (Q.prototype.column = void 0),
        (Q.prototype.line = void 0),
        (Q.prototype.ancestors = void 0),
        (Q.prototype.cause = void 0),
        (Q.prototype.fatal = void 0),
        (Q.prototype.place = void 0),
        (Q.prototype.ruleId = void 0),
        (Q.prototype.source = void 0));
      let J = {}.hasOwnProperty,
        ee = new Map(),
        et = /[A-Z]/g,
        en = new Set(["table", "tbody", "thead", "tfoot", "tr"]),
        er = new Set(["td", "th"]),
        ei = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
      function eo(e, t, n) {
        return "element" === t.type
          ? (function (e, t, n) {
              let r = e.schema,
                i = r;
              ("svg" === t.tagName.toLowerCase() && "html" === r.space && ((i = V), (e.schema = i)),
                e.ancestors.push(t));
              let o = eu(e, t.tagName, !1),
                l = (function (e, t) {
                  let n, r;
                  let i = {};
                  for (r in t.properties)
                    if ("children" !== r && J.call(t.properties, r)) {
                      let o = (function (e, t, n) {
                        let r = (function (e, t) {
                          let n = p(t),
                            r = t,
                            i = m;
                          if (n in e.normal) return e.property[e.normal[n]];
                          if (n.length > 4 && "data" === n.slice(0, 4) && B.test(t)) {
                            if ("-" === t.charAt(4)) {
                              let e = t.slice(5).replace(z, U);
                              r = "data" + e.charAt(0).toUpperCase() + e.slice(1);
                            } else {
                              let e = t.slice(4);
                              if (!z.test(e)) {
                                let n = e.replace(N, _);
                                ("-" !== n.charAt(0) && (n = "-" + n), (t = "data" + n));
                              }
                            }
                            i = T;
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
                                      return W(t, { reactCompat: !0 });
                                    } catch (n) {
                                      if (e.ignoreInvalidStyle) return {};
                                      let t = new Q("Cannot parse `style` attribute", {
                                        ancestors: e.ancestors,
                                        cause: n,
                                        ruleId: "style",
                                        source: "hast-util-to-jsx-runtime",
                                      });
                                      throw (
                                        (t.file = e.filePath || void 0),
                                        (t.url = ei + "#cannot-parse-style-attribute"),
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
                                    J.call(e, t) &&
                                      (n[
                                        (function (e) {
                                          let t = e.replace(et, ed);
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
                              ? H[r.property] || r.property
                              : r.attribute,
                            n,
                          ];
                        }
                      })(e, r, t.properties[r]);
                      if (o) {
                        let [r, l] = o;
                        e.tableCellAlignToStyle &&
                        "align" === r &&
                        "string" == typeof l &&
                        er.has(t.tagName)
                          ? (n = l)
                          : (i[r] = l);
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
                a = es(e, t);
              return (
                en.has(t.tagName) &&
                  (a = a.filter(function (e) {
                    return (
                      "string" != typeof e ||
                      !("object" == typeof e ? "text" === e.type && d(e.value) : d(e))
                    );
                  })),
                el(e, l, o, t),
                ea(l, a),
                e.ancestors.pop(),
                (e.schema = r),
                e.create(t, o, l, n)
              );
            })(e, t, n)
          : "mdxFlowExpression" === t.type || "mdxTextExpression" === t.type
            ? (function (e, t) {
                if (t.data && t.data.estree && e.evaluater) {
                  let n = t.data.estree.body[0];
                  return (
                    (0, o.ok)("ExpressionStatement" === n.type),
                    e.evaluater.evaluateExpression(n.expression)
                  );
                }
                ec(e, t.position);
              })(e, t)
            : "mdxJsxFlowElement" === t.type || "mdxJsxTextElement" === t.type
              ? (function (e, t, n) {
                  let r = e.schema,
                    i = r;
                  ("svg" === t.name && "html" === r.space && ((i = V), (e.schema = i)),
                    e.ancestors.push(t));
                  let l = null === t.name ? e.Fragment : eu(e, t.name, !0),
                    a = (function (e, t) {
                      let n = {};
                      for (let r of t.attributes)
                        if ("mdxJsxExpressionAttribute" === r.type) {
                          if (r.data && r.data.estree && e.evaluater) {
                            let t = r.data.estree.body[0];
                            (0, o.ok)("ExpressionStatement" === t.type);
                            let i = t.expression;
                            (0, o.ok)("ObjectExpression" === i.type);
                            let l = i.properties[0];
                            ((0, o.ok)("SpreadElement" === l.type),
                              Object.assign(n, e.evaluater.evaluateExpression(l.argument)));
                          } else ec(e, t.position);
                        } else {
                          let i;
                          let l = r.name;
                          if (r.value && "object" == typeof r.value) {
                            if (r.value.data && r.value.data.estree && e.evaluater) {
                              let t = r.value.data.estree.body[0];
                              ((0, o.ok)("ExpressionStatement" === t.type),
                                (i = e.evaluater.evaluateExpression(t.expression)));
                            } else ec(e, t.position);
                          } else i = null === r.value || r.value;
                          n[l] = i;
                        }
                      return n;
                    })(e, t),
                    s = es(e, t);
                  return (
                    el(e, a, l, t),
                    ea(a, s),
                    e.ancestors.pop(),
                    (e.schema = r),
                    e.create(t, l, a, n)
                  );
                })(e, t, n)
              : "mdxjsEsm" === t.type
                ? (function (e, t) {
                    if (t.data && t.data.estree && e.evaluater)
                      return e.evaluater.evaluateProgram(t.data.estree);
                    ec(e, t.position);
                  })(e, t)
                : "root" === t.type
                  ? (function (e, t, n) {
                      let r = {};
                      return (ea(r, es(e, t)), e.create(t, e.Fragment, r, n));
                    })(e, t, n)
                  : "text" === t.type
                    ? t.value
                    : void 0;
      }
      function el(e, t, n, r) {
        "string" != typeof n && n !== e.Fragment && e.passNode && (t.node = r);
      }
      function ea(e, t) {
        if (t.length > 0) {
          let n = t.length > 1 ? t : t[0];
          n && (e.children = n);
        }
      }
      function es(e, t) {
        let n = [],
          r = -1,
          i = e.passKeys ? new Map() : ee;
        for (; ++r < t.children.length; ) {
          let o;
          let l = t.children[r];
          if (e.passKeys) {
            let e =
              "element" === l.type
                ? l.tagName
                : "mdxJsxFlowElement" === l.type || "mdxJsxTextElement" === l.type
                  ? l.name
                  : void 0;
            if (e) {
              let t = i.get(e) || 0;
              ((o = e + "-" + t), i.set(e, t + 1));
            }
          }
          let a = eo(e, l, o);
          void 0 !== a && n.push(a);
        }
        return n;
      }
      function eu(e, t, n) {
        let r;
        if (n) {
          if (t.includes(".")) {
            let e;
            let n = t.split("."),
              i = -1;
            for (; ++i < n.length; ) {
              let t = u(n[i])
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
            ((0, o.ok)(e, "always a result"), (r = e));
          } else
            r =
              u(t) && !/^[a-z]/.test(t)
                ? { type: "Identifier", name: t }
                : { type: "Literal", value: t };
        } else r = { type: "Literal", value: t };
        if ("Literal" === r.type) {
          let t = r.value;
          return J.call(e.components, t) ? e.components[t] : t;
        }
        if (e.evaluater) return e.evaluater.evaluateExpression(r);
        ec(e);
      }
      function ec(e, t) {
        let n = new Q("Cannot handle MDX estrees without `createEvaluater`", {
          ancestors: e.ancestors,
          place: t,
          ruleId: "mdx-estree",
          source: "hast-util-to-jsx-runtime",
        });
        throw (
          (n.file = e.filePath || void 0),
          (n.url = ei + "#cannot-handle-mdx-estrees-without-createevaluater"),
          n
        );
      }
      function ed(e) {
        return "-" + e.toLowerCase();
      }
      let eh = {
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
      };
      var ef = n(7437);
      n(2265);
      var ep = n(8160),
        em = n(8117);
      class eg {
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
          return (n && ey(this.left, n), r.reverse());
        }
        pop() {
          return (this.setCursor(Number.POSITIVE_INFINITY), this.left.pop());
        }
        push(e) {
          (this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e));
        }
        pushMany(e) {
          (this.setCursor(Number.POSITIVE_INFINITY), ey(this.left, e));
        }
        unshift(e) {
          (this.setCursor(0), this.right.push(e));
        }
        unshiftMany(e) {
          (this.setCursor(0), ey(this.right, e.reverse()));
        }
        setCursor(e) {
          if (
            e !== this.left.length &&
            (!(e > this.left.length) || 0 !== this.right.length) &&
            (!(e < 0) || 0 !== this.left.length)
          ) {
            if (e < this.left.length) {
              let t = this.left.splice(e, Number.POSITIVE_INFINITY);
              ey(this.right, t.reverse());
            } else {
              let t = this.right.splice(
                this.left.length + this.right.length - e,
                Number.POSITIVE_INFINITY,
              );
              ey(this.left, t.reverse());
            }
          }
        }
      }
      function ey(e, t) {
        let n = 0;
        if (t.length < 1e4) e.push(...t);
        else for (; n < t.length; ) (e.push(...t.slice(n, n + 1e4)), (n += 1e4));
      }
      function ev(e) {
        let t, n, r, i, o, l, a;
        let s = {},
          u = -1,
          c = new eg(e);
        for (; ++u < c.length; ) {
          for (; u in s; ) u = s[u];
          if (
            ((t = c.get(u)),
            u &&
              "chunkFlow" === t[1].type &&
              "listItemPrefix" === c.get(u - 1)[1].type &&
              ((r = 0) < (l = t[1]._tokenizer.events).length &&
                "lineEndingBlank" === l[r][1].type &&
                (r += 2),
              r < l.length && "content" === l[r][1].type))
          )
            for (; ++r < l.length && "content" !== l[r][1].type; )
              "chunkText" === l[r][1].type && ((l[r][1]._isInFirstContentOfListItem = !0), r++);
          if ("enter" === t[0])
            t[1].contentType &&
              (Object.assign(
                s,
                (function (e, t) {
                  let n, r;
                  let i = e.get(t)[1],
                    o = e.get(t)[2],
                    l = t - 1,
                    a = [],
                    s = i._tokenizer;
                  !s &&
                    ((s = o.parser[i.contentType](i.start)),
                    i._contentTypeTextTrailing && (s._contentTypeTextTrailing = !0));
                  let u = s.events,
                    c = [],
                    d = {},
                    h = -1,
                    f = i,
                    p = 0,
                    m = 0,
                    g = [0];
                  for (; f; ) {
                    for (; e.get(++l)[1] !== f; );
                    (a.push(l),
                      !f._tokenizer &&
                        ((n = o.sliceStream(f)),
                        f.next || n.push(null),
                        r && s.defineSkip(f.start),
                        f._isInFirstContentOfListItem &&
                          (s._gfmTasklistFirstContentOfListItem = !0),
                        s.write(n),
                        f._isInFirstContentOfListItem &&
                          (s._gfmTasklistFirstContentOfListItem = void 0)),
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
                    s.events = [],
                      f ? ((f._tokenizer = void 0), (f.previous = void 0)) : g.pop(),
                      h = g.length;
                    h--;
                  ) {
                    let t = u.slice(g[h], g[h + 1]),
                      n = a.pop();
                    (c.push([n, n + t.length - 1]), e.splice(n, 2, t));
                  }
                  for (c.reverse(), h = -1; ++h < c.length; )
                    ((d[p + c[h][0]] = p + c[h][1]), (p += c[h][1] - c[h][0] - 1));
                  return d;
                })(c, u),
              ),
              (u = s[u]),
              (a = !0));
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
        return ((0, em.d)(e, 0, Number.POSITIVE_INFINITY, c.slice(0)), !a);
      }
      var ex = n(1640),
        eb = n(4528),
        ew = n(724);
      let ek = {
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
                  (0, eb.f)(e, n, "linePrefix")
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
                        return (0, ew.Ch)(r)
                          ? (e.consume(r), e.exit("chunkText"), n)
                          : (e.consume(r), t);
                      })(r)
                    );
                  })(n)
                );
              },
            );
            return n;
          },
        },
        eS = {
          tokenize: function (e) {
            let t, n, r;
            let i = this,
              o = [],
              l = 0;
            return a;
            function a(t) {
              if (l < o.length) {
                let n = o[l];
                return ((i.containerState = n[1]), e.attempt(n[0].continuation, s, u)(t));
              }
              return u(t);
            }
            function s(e) {
              if ((l++, i.containerState._closeFlow)) {
                let n;
                ((i.containerState._closeFlow = void 0), t && y());
                let r = i.events.length,
                  o = r;
                for (; o--; )
                  if ("exit" === i.events[o][0] && "chunkFlow" === i.events[o][1].type) {
                    n = i.events[o][1].end;
                    break;
                  }
                g(l);
                let a = r;
                for (; a < i.events.length; ) ((i.events[a][1].end = { ...n }), a++);
                return (
                  (0, em.d)(i.events, o + 1, 0, i.events.slice(r)), (i.events.length = a), u(e)
                );
              }
              return a(e);
            }
            function u(n) {
              if (l === o.length) {
                if (!t) return h(n);
                if (t.currentConstruct && t.currentConstruct.concrete) return p(n);
                i.interrupt = !!(t.currentConstruct && !t._gfmTableDynamicInterruptHack);
              }
              return ((i.containerState = {}), e.check(eC, c, d)(n));
            }
            function c(e) {
              return (t && y(), g(l), h(e));
            }
            function d(e) {
              return ((i.parser.lazy[i.now().line] = l !== o.length), (r = i.now().offset), p(e));
            }
            function h(t) {
              return ((i.containerState = {}), e.attempt(eC, f, p)(t));
            }
            function f(e) {
              return (l++, o.push([i.currentConstruct, i.containerState]), h(e));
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
                  return (0, ew.Ch)(n)
                    ? (e.consume(n), m(e.exit("chunkFlow")), (l = 0), (i.interrupt = void 0), a)
                    : (e.consume(n), t);
                })(r)
              );
            }
            function m(e, o) {
              let a = i.sliceStream(e);
              if (
                (o && a.push(null),
                (e.previous = n),
                n && (n.next = e),
                (n = e),
                t.defineSkip(e.start),
                t.write(a),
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
                let a = i.events.length,
                  s = a;
                for (; s--; )
                  if ("exit" === i.events[s][0] && "chunkFlow" === i.events[s][1].type) {
                    if (e) {
                      n = i.events[s][1].end;
                      break;
                    }
                    e = !0;
                  }
                for (g(l), o = a; o < i.events.length; ) ((i.events[o][1].end = { ...n }), o++);
                ((0, em.d)(i.events, s + 1, 0, i.events.slice(a)), (i.events.length = o));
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
              (t.write([null]), (n = void 0), (t = void 0), (i.containerState._closeFlow = void 0));
            }
          },
        },
        eC = {
          tokenize: function (e, t, n) {
            return (0, eb.f)(
              e,
              e.attempt(this.parser.constructs.document, t, n),
              "linePrefix",
              this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
            );
          },
        };
      var eE = n(2995);
      let eT = {
          resolve: function (e) {
            return (ev(e), e);
          },
          tokenize: function (e, t) {
            let n;
            return function (t) {
              return (
                e.enter("content"), (n = e.enter("chunkContent", { contentType: "content" })), r(t)
              );
            };
            function r(t) {
              return null === t ? i(t) : (0, ew.Ch)(t) ? e.check(eP, o, i)(t) : (e.consume(t), r);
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
        eP = {
          partial: !0,
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return (
                e.exit("chunkContent"),
                e.enter("lineEnding"),
                e.consume(t),
                e.exit("lineEnding"),
                (0, eb.f)(e, i, "linePrefix")
              );
            };
            function i(i) {
              if (null === i || (0, ew.Ch)(i)) return n(i);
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
        eA = {
          tokenize: function (e) {
            let t = this,
              n = e.attempt(
                eE.w,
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
                  (0, eb.f)(
                    e,
                    e.attempt(this.parser.constructs.flow, r, e.attempt(eT, r)),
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
        eM = { resolveAll: eI() },
        eD = eL("string"),
        eR = eL("text");
      function eL(e) {
        return {
          resolveAll: eI("text" === e ? eO : void 0),
          tokenize: function (t) {
            let n = this,
              r = this.parser.constructs[e],
              i = t.attempt(r, o, l);
            return o;
            function o(e) {
              return s(e) ? i(e) : l(e);
            }
            function l(e) {
              if (null === e) {
                t.consume(e);
                return;
              }
              return (t.enter("data"), t.consume(e), a);
            }
            function a(e) {
              return s(e) ? (t.exit("data"), i(e)) : (t.consume(e), a);
            }
            function s(e) {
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
      function eI(e) {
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
      function eO(e, t) {
        let n = 0;
        for (; ++n <= e.length; )
          if ((n === e.length || "lineEnding" === e[n][1].type) && "data" === e[n - 1][1].type) {
            let r;
            let i = e[n - 1][1],
              o = t.sliceStream(i),
              l = o.length,
              a = -1,
              s = 0;
            for (; l--; ) {
              let e = o[l];
              if ("string" == typeof e) {
                for (a = e.length; 32 === e.charCodeAt(a - 1); ) (s++, a--);
                if (a) break;
                a = -1;
              } else if (-2 === e) ((r = !0), s++);
              else if (-1 === e);
              else {
                l++;
                break;
              }
            }
            if ((t._contentTypeTextTrailing && n === e.length && (s = 0), s)) {
              let o = {
                type: n === e.length || r || s < 2 ? "lineSuffix" : "hardBreakTrailing",
                start: {
                  _bufferIndex: l ? a : i.start._bufferIndex + a,
                  _index: i.start._index + l,
                  line: i.end.line,
                  column: i.end.column - s,
                  offset: i.end.offset - s,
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
      let ej = {
          name: "thematicBreak",
          tokenize: function (e, t, n) {
            let r,
              i = 0;
            return function (o) {
              return (
                e.enter("thematicBreak"),
                (r = o),
                (function o(l) {
                  return l === r
                    ? (e.enter("thematicBreakSequence"),
                      (function t(n) {
                        return n === r
                          ? (e.consume(n), i++, t)
                          : (e.exit("thematicBreakSequence"),
                            (0, ew.xz)(n) ? (0, eb.f)(e, o, "whitespace")(n) : o(n));
                      })(l))
                    : i >= 3 && (null === l || (0, ew.Ch)(l))
                      ? (e.exit("thematicBreak"), t(l))
                      : n(l);
                })(o)
              );
            };
          },
        },
        eF = {
          continuation: {
            tokenize: function (e, t, n) {
              let r = this;
              return (
                (r.containerState._closeFlow = void 0),
                e.check(
                  eE.w,
                  function (n) {
                    return (
                      (r.containerState.furtherBlankLines =
                        r.containerState.furtherBlankLines || r.containerState.initialBlankLine),
                      (0, eb.f)(e, t, "listItemIndent", r.containerState.size + 1)(n)
                    );
                  },
                  function (n) {
                    return r.containerState.furtherBlankLines || !(0, ew.xz)(n)
                      ? ((r.containerState.furtherBlankLines = void 0),
                        (r.containerState.initialBlankLine = void 0),
                        i(n))
                      : ((r.containerState.furtherBlankLines = void 0),
                        (r.containerState.initialBlankLine = void 0),
                        e.attempt(eN, t, i)(n));
                  },
                )
              );
              function i(i) {
                return (
                  (r.containerState._closeFlow = !0),
                  (r.interrupt = void 0),
                  (0, eb.f)(
                    e,
                    e.attempt(eF, t, n),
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
              l = 0;
            return function (t) {
              let i =
                r.containerState.type ||
                (42 === t || 43 === t || 45 === t ? "listUnordered" : "listOrdered");
              if (
                "listUnordered" === i
                  ? !r.containerState.marker || t === r.containerState.marker
                  : (0, ew.pY)(t)
              ) {
                if (
                  (r.containerState.type ||
                    ((r.containerState.type = i), e.enter(i, { _container: !0 })),
                  "listUnordered" === i)
                )
                  return (
                    e.enter("listItemPrefix"), 42 === t || 45 === t ? e.check(ej, n, a)(t) : a(t)
                  );
                if (!r.interrupt || 49 === t)
                  return (
                    e.enter("listItemPrefix"),
                    e.enter("listItemValue"),
                    (function t(i) {
                      return (0, ew.pY)(i) && ++l < 10
                        ? (e.consume(i), t)
                        : (!r.interrupt || l < 2) &&
                            (r.containerState.marker
                              ? i === r.containerState.marker
                              : 41 === i || 46 === i)
                          ? (e.exit("listItemValue"), a(i))
                          : n(i);
                    })(t)
                  );
              }
              return n(t);
            };
            function a(t) {
              return (
                e.enter("listItemMarker"),
                e.consume(t),
                e.exit("listItemMarker"),
                (r.containerState.marker = r.containerState.marker || t),
                e.check(eE.w, r.interrupt ? n : s, e.attempt(eV, c, u))
              );
            }
            function s(e) {
              return ((r.containerState.initialBlankLine = !0), o++, c(e));
            }
            function u(t) {
              return (0, ew.xz)(t)
                ? (e.enter("listItemPrefixWhitespace"),
                  e.consume(t),
                  e.exit("listItemPrefixWhitespace"),
                  c)
                : n(t);
            }
            function c(n) {
              return (
                (r.containerState.size = o + r.sliceSerialize(e.exit("listItemPrefix"), !0).length),
                t(n)
              );
            }
          },
        },
        eV = {
          partial: !0,
          tokenize: function (e, t, n) {
            let r = this;
            return (0, eb.f)(
              e,
              function (e) {
                let i = r.events[r.events.length - 1];
                return !(0, ew.xz)(e) && i && "listItemPrefixWhitespace" === i[1].type
                  ? t(e)
                  : n(e);
              },
              "listItemPrefixWhitespace",
              r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5,
            );
          },
        },
        eN = {
          partial: !0,
          tokenize: function (e, t, n) {
            let r = this;
            return (0, eb.f)(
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
        ez = {
          continuation: {
            tokenize: function (e, t, n) {
              let r = this;
              return function (t) {
                return (0, ew.xz)(t)
                  ? (0, eb.f)(
                      e,
                      i,
                      "linePrefix",
                      r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                    )(t)
                  : i(t);
              };
              function i(r) {
                return e.attempt(ez, t, n)(r);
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
              return (0, ew.xz)(n)
                ? (e.enter("blockQuotePrefixWhitespace"),
                  e.consume(n),
                  e.exit("blockQuotePrefixWhitespace"),
                  e.exit("blockQuotePrefix"),
                  t)
                : (e.exit("blockQuotePrefix"), t(n));
            }
          },
        };
      function eB(e, t, n, r, i, o, l, a, s) {
        let u = s || Number.POSITIVE_INFINITY,
          c = 0;
        return function (t) {
          return 60 === t
            ? (e.enter(r), e.enter(i), e.enter(o), e.consume(t), e.exit(o), d)
            : null === t || 32 === t || 41 === t || (0, ew.Av)(t)
              ? n(t)
              : (e.enter(r),
                e.enter(l),
                e.enter(a),
                e.enter("chunkString", { contentType: "string" }),
                p(t));
        };
        function d(n) {
          return 62 === n
            ? (e.enter(o), e.consume(n), e.exit(o), e.exit(i), e.exit(r), t)
            : (e.enter(a), e.enter("chunkString", { contentType: "string" }), h(n));
        }
        function h(t) {
          return 62 === t
            ? (e.exit("chunkString"), e.exit(a), d(t))
            : null === t || 60 === t || (0, ew.Ch)(t)
              ? n(t)
              : (e.consume(t), 92 === t ? f : h);
        }
        function f(t) {
          return 60 === t || 62 === t || 92 === t ? (e.consume(t), h) : h(t);
        }
        function p(i) {
          return !c && (null === i || 41 === i || (0, ew.z3)(i))
            ? (e.exit("chunkString"), e.exit(a), e.exit(l), e.exit(r), t(i))
            : c < u && 40 === i
              ? (e.consume(i), c++, p)
              : 41 === i
                ? (e.consume(i), c--, p)
                : null === i || 32 === i || 40 === i || (0, ew.Av)(i)
                  ? n(i)
                  : (e.consume(i), 92 === i ? m : p);
        }
        function m(t) {
          return 40 === t || 41 === t || 92 === t ? (e.consume(t), p) : p(t);
        }
      }
      function e_(e, t, n, r, i, o) {
        let l;
        let a = this,
          s = 0;
        return function (t) {
          return (e.enter(r), e.enter(i), e.consume(t), e.exit(i), e.enter(o), u);
        };
        function u(d) {
          return s > 999 ||
            null === d ||
            91 === d ||
            (93 === d && !l) ||
            (94 === d && !s && "_hiddenFootnoteSupport" in a.parser.constructs)
            ? n(d)
            : 93 === d
              ? (e.exit(o), e.enter(i), e.consume(d), e.exit(i), e.exit(r), t)
              : (0, ew.Ch)(d)
                ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), u)
                : (e.enter("chunkString", { contentType: "string" }), c(d));
        }
        function c(t) {
          return null === t || 91 === t || 93 === t || (0, ew.Ch)(t) || s++ > 999
            ? (e.exit("chunkString"), u(t))
            : (e.consume(t), l || (l = !(0, ew.xz)(t)), 92 === t ? d : c);
        }
        function d(t) {
          return 91 === t || 92 === t || 93 === t ? (e.consume(t), s++, c) : c(t);
        }
      }
      function eU(e, t, n, r, i, o) {
        let l;
        return function (t) {
          return 34 === t || 39 === t || 40 === t
            ? (e.enter(r), e.enter(i), e.consume(t), e.exit(i), (l = 40 === t ? 41 : t), a)
            : n(t);
        };
        function a(n) {
          return n === l ? (e.enter(i), e.consume(n), e.exit(i), e.exit(r), t) : (e.enter(o), s(n));
        }
        function s(t) {
          return t === l
            ? (e.exit(o), a(l))
            : null === t
              ? n(t)
              : (0, ew.Ch)(t)
                ? (e.enter("lineEnding"),
                  e.consume(t),
                  e.exit("lineEnding"),
                  (0, eb.f)(e, s, "linePrefix"))
                : (e.enter("chunkString", { contentType: "string" }), u(t));
        }
        function u(t) {
          return t === l || null === t || (0, ew.Ch)(t)
            ? (e.exit("chunkString"), s(t))
            : (e.consume(t), 92 === t ? c : u);
        }
        function c(t) {
          return t === l || 92 === t ? (e.consume(t), u) : u(t);
        }
      }
      function eH(e, t) {
        let n;
        return function r(i) {
          return (0, ew.Ch)(i)
            ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), (n = !0), r)
            : (0, ew.xz)(i)
              ? (0, eb.f)(e, r, n ? "linePrefix" : "lineSuffix")(i)
              : t(i);
        };
      }
      var eW = n(6711);
      let e$ = {
          partial: !0,
          tokenize: function (e, t, n) {
            return function (t) {
              return (0, ew.z3)(t) ? eH(e, r)(t) : n(t);
            };
            function r(t) {
              return eU(
                e,
                i,
                n,
                "definitionTitle",
                "definitionTitleMarker",
                "definitionTitleString",
              )(t);
            }
            function i(t) {
              return (0, ew.xz)(t) ? (0, eb.f)(e, o, "whitespace")(t) : o(t);
            }
            function o(e) {
              return null === e || (0, ew.Ch)(e) ? t(e) : n(e);
            }
          },
        },
        eq = {
          name: "codeIndented",
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return (e.enter("codeIndented"), (0, eb.f)(e, i, "linePrefix", 5)(t));
            };
            function i(t) {
              let i = r.events[r.events.length - 1];
              return i && "linePrefix" === i[1].type && i[2].sliceSerialize(i[1], !0).length >= 4
                ? (function t(n) {
                    return null === n
                      ? o(n)
                      : (0, ew.Ch)(n)
                        ? e.attempt(eZ, t, o)(n)
                        : (e.enter("codeFlowValue"),
                          (function n(r) {
                            return null === r || (0, ew.Ch)(r)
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
        eZ = {
          partial: !0,
          tokenize: function (e, t, n) {
            let r = this;
            return i;
            function i(t) {
              return r.parser.lazy[r.now().line]
                ? n(t)
                : (0, ew.Ch)(t)
                  ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                  : (0, eb.f)(e, o, "linePrefix", 5)(t);
            }
            function o(e) {
              let o = r.events[r.events.length - 1];
              return o && "linePrefix" === o[1].type && o[2].sliceSerialize(o[1], !0).length >= 4
                ? t(e)
                : (0, ew.Ch)(e)
                  ? i(e)
                  : n(e);
            }
          },
        },
        eY = {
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
            let l = {
              type: "setextHeading",
              start: { ...e[n][1].start },
              end: { ...e[e.length - 1][1].end },
            };
            return (
              (e[r][1].type = "setextHeadingText"),
              i
                ? (e.splice(r, 0, ["enter", l, t]),
                  e.splice(i + 1, 0, ["exit", e[n][1], t]),
                  (e[n][1].end = { ...e[i][1].end }))
                : (e[n][1] = l),
              e.push(["exit", l, t]),
              e
            );
          },
          tokenize: function (e, t, n) {
            let r;
            let i = this;
            return function (t) {
              let l,
                a = i.events.length;
              for (; a--; )
                if (
                  "lineEnding" !== i.events[a][1].type &&
                  "linePrefix" !== i.events[a][1].type &&
                  "content" !== i.events[a][1].type
                ) {
                  l = "paragraph" === i.events[a][1].type;
                  break;
                }
              return !i.parser.lazy[i.now().line] && (i.interrupt || l)
                ? (e.enter("setextHeadingLine"),
                  (r = t),
                  e.enter("setextHeadingLineSequence"),
                  (function t(n) {
                    return n === r
                      ? (e.consume(n), t)
                      : (e.exit("setextHeadingLineSequence"),
                        (0, ew.xz)(n) ? (0, eb.f)(e, o, "lineSuffix")(n) : o(n));
                  })(t))
                : n(t);
            };
            function o(r) {
              return null === r || (0, ew.Ch)(r) ? (e.exit("setextHeadingLine"), t(r)) : n(r);
            }
          },
        },
        eK = [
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
        eX = ["pre", "script", "style", "textarea"],
        eG = {
          partial: !0,
          tokenize: function (e, t, n) {
            return function (r) {
              return (
                e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), e.attempt(eE.w, t, n)
              );
            };
          },
        },
        eQ = {
          partial: !0,
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return (0, ew.Ch)(t)
                ? (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), i)
                : n(t);
            };
            function i(e) {
              return r.parser.lazy[r.now().line] ? n(e) : t(e);
            }
          },
        },
        eJ = {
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
        e0 = {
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
                    return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), l);
                  };
                  function l(t) {
                    return (
                      e.enter("codeFencedFence"),
                      (0, ew.xz)(t)
                        ? (0, eb.f)(
                            e,
                            s,
                            "linePrefix",
                            i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                          )(t)
                        : s(t)
                    );
                  }
                  function s(t) {
                    return t === r
                      ? (e.enter("codeFencedFenceSequence"),
                        (function t(i) {
                          return i === r
                            ? (o++, e.consume(i), t)
                            : o >= a
                              ? (e.exit("codeFencedFenceSequence"),
                                (0, ew.xz)(i) ? (0, eb.f)(e, u, "whitespace")(i) : u(i))
                              : n(i);
                        })(t))
                      : n(t);
                  }
                  function u(r) {
                    return null === r || (0, ew.Ch)(r) ? (e.exit("codeFencedFence"), t(r)) : n(r);
                  }
                },
              },
              l = 0,
              a = 0;
            return function (t) {
              return (function (t) {
                let o = i.events[i.events.length - 1];
                return (
                  (l = o && "linePrefix" === o[1].type ? o[2].sliceSerialize(o[1], !0).length : 0),
                  (r = t),
                  e.enter("codeFenced"),
                  e.enter("codeFencedFence"),
                  e.enter("codeFencedFenceSequence"),
                  (function t(i) {
                    return i === r
                      ? (a++, e.consume(i), t)
                      : a < 3
                        ? n(i)
                        : (e.exit("codeFencedFenceSequence"),
                          (0, ew.xz)(i) ? (0, eb.f)(e, s, "whitespace")(i) : s(i));
                  })(t)
                );
              })(t);
            };
            function s(o) {
              return null === o || (0, ew.Ch)(o)
                ? (e.exit("codeFencedFence"), i.interrupt ? t(o) : e.check(eJ, c, p)(o))
                : (e.enter("codeFencedFenceInfo"),
                  e.enter("chunkString", { contentType: "string" }),
                  (function t(i) {
                    return null === i || (0, ew.Ch)(i)
                      ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), s(i))
                      : (0, ew.xz)(i)
                        ? (e.exit("chunkString"),
                          e.exit("codeFencedFenceInfo"),
                          (0, eb.f)(e, u, "whitespace")(i))
                        : 96 === i && i === r
                          ? n(i)
                          : (e.consume(i), t);
                  })(o));
            }
            function u(t) {
              return null === t || (0, ew.Ch)(t)
                ? s(t)
                : (e.enter("codeFencedFenceMeta"),
                  e.enter("chunkString", { contentType: "string" }),
                  (function t(i) {
                    return null === i || (0, ew.Ch)(i)
                      ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), s(i))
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
              return l > 0 && (0, ew.xz)(t) ? (0, eb.f)(e, f, "linePrefix", l + 1)(t) : f(t);
            }
            function f(t) {
              return null === t || (0, ew.Ch)(t)
                ? e.check(eJ, c, p)(t)
                : (e.enter("codeFlowValue"),
                  (function t(n) {
                    return null === n || (0, ew.Ch)(n)
                      ? (e.exit("codeFlowValue"), f(n))
                      : (e.consume(n), t);
                  })(t));
            }
            function p(n) {
              return (e.exit("codeFenced"), t(n));
            }
          },
        },
        e1 = document.createElement("i");
      function e2(e) {
        let t = "&" + e + ";";
        e1.innerHTML = t;
        let n = e1.textContent;
        return (59 !== n.charCodeAt(n.length - 1) || "semi" === e) && n !== t && n;
      }
      let e4 = {
          name: "characterReference",
          tokenize: function (e, t, n) {
            let r, i;
            let o = this,
              l = 0;
            return function (t) {
              return (
                e.enter("characterReference"),
                e.enter("characterReferenceMarker"),
                e.consume(t),
                e.exit("characterReferenceMarker"),
                a
              );
            };
            function a(t) {
              return 35 === t
                ? (e.enter("characterReferenceMarkerNumeric"),
                  e.consume(t),
                  e.exit("characterReferenceMarkerNumeric"),
                  s)
                : (e.enter("characterReferenceValue"), (r = 31), (i = ew.H$), u(t));
            }
            function s(t) {
              return 88 === t || 120 === t
                ? (e.enter("characterReferenceMarkerHexadecimal"),
                  e.consume(t),
                  e.exit("characterReferenceMarkerHexadecimal"),
                  e.enter("characterReferenceValue"),
                  (r = 6),
                  (i = ew.AF),
                  u)
                : (e.enter("characterReferenceValue"), (r = 7), (i = ew.pY), u(t));
            }
            function u(a) {
              if (59 === a && l) {
                let r = e.exit("characterReferenceValue");
                return i !== ew.H$ || e2(o.sliceSerialize(r))
                  ? (e.enter("characterReferenceMarker"),
                    e.consume(a),
                    e.exit("characterReferenceMarker"),
                    e.exit("characterReference"),
                    t)
                  : n(a);
              }
              return i(a) && l++ < r ? (e.consume(a), u) : n(a);
            }
          },
        },
        e5 = {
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
              return (0, ew.sR)(r)
                ? (e.enter("characterEscapeValue"),
                  e.consume(r),
                  e.exit("characterEscapeValue"),
                  e.exit("characterEscape"),
                  t)
                : n(r);
            }
          },
        },
        e3 = {
          name: "lineEnding",
          tokenize: function (e, t) {
            return function (n) {
              return (
                e.enter("lineEnding"),
                e.consume(n),
                e.exit("lineEnding"),
                (0, eb.f)(e, t, "linePrefix")
              );
            };
          },
        };
      var e9 = n(2302);
      let e6 = {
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
            return (e.length !== n.length && (0, em.d)(e, 0, e.length, n), e);
          },
          resolveTo: function (e, t) {
            let n,
              r,
              i,
              o,
              l = e.length,
              a = 0;
            for (; l--; )
              if (((n = e[l][1]), r)) {
                if ("link" === n.type || ("labelLink" === n.type && n._inactive)) break;
                "enter" === e[l][0] && "labelLink" === n.type && (n._inactive = !0);
              } else if (i) {
                if (
                  "enter" === e[l][0] &&
                  ("labelImage" === n.type || "labelLink" === n.type) &&
                  !n._balanced &&
                  ((r = l), "labelLink" !== n.type)
                ) {
                  a = 2;
                  break;
                }
              } else "labelEnd" === n.type && (i = l);
            let s = {
                type: "labelLink" === e[r][1].type ? "link" : "image",
                start: { ...e[r][1].start },
                end: { ...e[e.length - 1][1].end },
              },
              u = { type: "label", start: { ...e[r][1].start }, end: { ...e[i][1].end } },
              c = {
                type: "labelText",
                start: { ...e[r + a + 2][1].end },
                end: { ...e[i - 2][1].start },
              };
            return (
              (o = [
                ["enter", s, t],
                ["enter", u, t],
              ]),
              (o = (0, em.V)(o, e.slice(r + 1, r + a + 3))),
              (o = (0, em.V)(o, [["enter", c, t]])),
              (o = (0, em.V)(
                o,
                (0, e9.C)(t.parser.constructs.insideSpan.null, e.slice(r + a + 4, i - 3), t),
              )),
              (o = (0, em.V)(o, [["exit", c, t], e[i - 2], e[i - 1], ["exit", u, t]])),
              (o = (0, em.V)(o, e.slice(i + 1))),
              (o = (0, em.V)(o, [["exit", s, t]])),
              (0, em.d)(e, r, e.length, o),
              e
            );
          },
          tokenize: function (e, t, n) {
            let r, i;
            let o = this,
              l = o.events.length;
            for (; l--; )
              if (
                ("labelImage" === o.events[l][1].type || "labelLink" === o.events[l][1].type) &&
                !o.events[l][1]._balanced
              ) {
                r = o.events[l][1];
                break;
              }
            return function (t) {
              return r
                ? r._inactive
                  ? c(t)
                  : ((i = o.parser.defined.includes(
                      (0, eW.d)(o.sliceSerialize({ start: r.end, end: o.now() })),
                    )),
                    e.enter("labelEnd"),
                    e.enter("labelMarker"),
                    e.consume(t),
                    e.exit("labelMarker"),
                    e.exit("labelEnd"),
                    a)
                : n(t);
            };
            function a(t) {
              return 40 === t
                ? e.attempt(e7, u, i ? u : c)(t)
                : 91 === t
                  ? e.attempt(e8, u, i ? s : c)(t)
                  : i
                    ? u(t)
                    : c(t);
            }
            function s(t) {
              return e.attempt(te, u, c)(t);
            }
            function u(e) {
              return t(e);
            }
            function c(e) {
              return ((r._balanced = !0), n(e));
            }
          },
        },
        e7 = {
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
              return (0, ew.z3)(t) ? eH(e, i)(t) : i(t);
            }
            function i(t) {
              return 41 === t
                ? u(t)
                : eB(
                    e,
                    o,
                    l,
                    "resourceDestination",
                    "resourceDestinationLiteral",
                    "resourceDestinationLiteralMarker",
                    "resourceDestinationRaw",
                    "resourceDestinationString",
                    32,
                  )(t);
            }
            function o(t) {
              return (0, ew.z3)(t) ? eH(e, a)(t) : u(t);
            }
            function l(e) {
              return n(e);
            }
            function a(t) {
              return 34 === t || 39 === t || 40 === t
                ? eU(e, s, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(t)
                : u(t);
            }
            function s(t) {
              return (0, ew.z3)(t) ? eH(e, u)(t) : u(t);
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
        e8 = {
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return e_.call(r, e, i, o, "reference", "referenceMarker", "referenceString")(t);
            };
            function i(e) {
              return r.parser.defined.includes(
                (0, eW.d)(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)),
              )
                ? t(e)
                : n(e);
            }
            function o(e) {
              return n(e);
            }
          },
        },
        te = {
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
        tt = {
          name: "labelStartImage",
          resolveAll: e6.resolveAll,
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
      var tn = n(2003);
      let tr = {
        name: "attention",
        resolveAll: function (e, t) {
          let n,
            r,
            i,
            o,
            l,
            a,
            s,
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
                  a =
                    e[n][1].end.offset - e[n][1].start.offset > 1 &&
                    e[c][1].end.offset - e[c][1].start.offset > 1
                      ? 2
                      : 1;
                  let d = { ...e[n][1].end },
                    h = { ...e[c][1].start };
                  (ti(d, -a),
                    ti(h, a),
                    (o = {
                      type: a > 1 ? "strongSequence" : "emphasisSequence",
                      start: d,
                      end: { ...e[n][1].end },
                    }),
                    (l = {
                      type: a > 1 ? "strongSequence" : "emphasisSequence",
                      start: { ...e[c][1].start },
                      end: h,
                    }),
                    (i = {
                      type: a > 1 ? "strongText" : "emphasisText",
                      start: { ...e[n][1].end },
                      end: { ...e[c][1].start },
                    }),
                    (r = {
                      type: a > 1 ? "strong" : "emphasis",
                      start: { ...o.start },
                      end: { ...l.end },
                    }),
                    (e[n][1].end = { ...o.start }),
                    (e[c][1].start = { ...l.end }),
                    (s = []),
                    e[n][1].end.offset - e[n][1].start.offset &&
                      (s = (0, em.V)(s, [
                        ["enter", e[n][1], t],
                        ["exit", e[n][1], t],
                      ])),
                    (s = (0, em.V)(s, [
                      ["enter", r, t],
                      ["enter", o, t],
                      ["exit", o, t],
                      ["enter", i, t],
                    ])),
                    (s = (0, em.V)(
                      s,
                      (0, e9.C)(t.parser.constructs.insideSpan.null, e.slice(n + 1, c), t),
                    )),
                    (s = (0, em.V)(s, [
                      ["exit", i, t],
                      ["enter", l, t],
                      ["exit", l, t],
                      ["exit", r, t],
                    ])),
                    e[c][1].end.offset - e[c][1].start.offset
                      ? ((u = 2),
                        (s = (0, em.V)(s, [
                          ["enter", e[c][1], t],
                          ["exit", e[c][1], t],
                        ])))
                      : (u = 0),
                    (0, em.d)(e, n - 1, c - n + 3, s),
                    (c = n + s.length - u - 2));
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
            o = (0, tn.r)(i);
          return function (l) {
            return (
              (n = l),
              e.enter("attentionSequence"),
              (function l(a) {
                if (a === n) return (e.consume(a), l);
                let s = e.exit("attentionSequence"),
                  u = (0, tn.r)(a),
                  c = !u || (2 === u && o) || r.includes(a),
                  d = !o || (2 === o && u) || r.includes(i);
                return (
                  (s._open = !!(42 === n ? c : c && (o || !d))),
                  (s._close = !!(42 === n ? d : d && (u || !c))),
                  t(a)
                );
              })(l)
            );
          };
        },
      };
      function ti(e, t) {
        ((e.column += t), (e.offset += t), (e._bufferIndex += t));
      }
      let to = {
          name: "labelStartLink",
          resolveAll: e6.resolveAll,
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
        tl = {
          42: eF,
          43: eF,
          45: eF,
          48: eF,
          49: eF,
          50: eF,
          51: eF,
          52: eF,
          53: eF,
          54: eF,
          55: eF,
          56: eF,
          57: eF,
          62: ez,
        },
        ta = {
          91: {
            name: "definition",
            tokenize: function (e, t, n) {
              let r;
              let i = this;
              return function (t) {
                return (
                  e.enter("definition"),
                  e_.call(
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
                return ((r = (0, eW.d)(
                  i.sliceSerialize(i.events[i.events.length - 1][1]).slice(1, -1),
                )),
                58 === t)
                  ? (e.enter("definitionMarker"), e.consume(t), e.exit("definitionMarker"), l)
                  : n(t);
              }
              function l(t) {
                return (0, ew.z3)(t) ? eH(e, a)(t) : a(t);
              }
              function a(t) {
                return eB(
                  e,
                  s,
                  n,
                  "definitionDestination",
                  "definitionDestinationLiteral",
                  "definitionDestinationLiteralMarker",
                  "definitionDestinationRaw",
                  "definitionDestinationString",
                )(t);
              }
              function s(t) {
                return e.attempt(e$, u, u)(t);
              }
              function u(t) {
                return (0, ew.xz)(t) ? (0, eb.f)(e, c, "whitespace")(t) : c(t);
              }
              function c(o) {
                return null === o || (0, ew.Ch)(o)
                  ? (e.exit("definition"), i.parser.defined.push(r), t(o))
                  : n(o);
              }
            },
          },
        },
        ts = { [-2]: eq, [-1]: eq, 32: eq },
        tu = {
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
                  (0, em.d)(e, o, i - o + 1, [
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
                      : null === o || (0, ew.z3)(o)
                        ? (e.exit("atxHeadingSequence"),
                          (function n(r) {
                            return 35 === r
                              ? (e.enter("atxHeadingSequence"),
                                (function t(r) {
                                  return 35 === r
                                    ? (e.consume(r), t)
                                    : (e.exit("atxHeadingSequence"), n(r));
                                })(r))
                              : null === r || (0, ew.Ch)(r)
                                ? (e.exit("atxHeading"), t(r))
                                : (0, ew.xz)(r)
                                  ? (0, eb.f)(e, n, "whitespace")(r)
                                  : (e.enter("atxHeadingText"),
                                    (function t(r) {
                                      return null === r || 35 === r || (0, ew.z3)(r)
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
          42: ej,
          45: [eY, ej],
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
              let r, i, o, l, a;
              let s = this;
              return function (t) {
                return (e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(t), u);
              };
              function u(l) {
                return 33 === l
                  ? (e.consume(l), c)
                  : 47 === l
                    ? (e.consume(l), (i = !0), f)
                    : 63 === l
                      ? (e.consume(l), (r = 3), s.interrupt ? t : L)
                      : (0, ew.jv)(l)
                        ? (e.consume(l), (o = String.fromCharCode(l)), p)
                        : n(l);
              }
              function c(i) {
                return 45 === i
                  ? (e.consume(i), (r = 2), d)
                  : 91 === i
                    ? (e.consume(i), (r = 5), (l = 0), h)
                    : (0, ew.jv)(i)
                      ? (e.consume(i), (r = 4), s.interrupt ? t : L)
                      : n(i);
              }
              function d(r) {
                return 45 === r ? (e.consume(r), s.interrupt ? t : L) : n(r);
              }
              function h(r) {
                let i = "CDATA[";
                return r === i.charCodeAt(l++)
                  ? (e.consume(r), l === i.length)
                    ? s.interrupt
                      ? t
                      : C
                    : h
                  : n(r);
              }
              function f(t) {
                return (0, ew.jv)(t) ? (e.consume(t), (o = String.fromCharCode(t)), p) : n(t);
              }
              function p(l) {
                if (null === l || 47 === l || 62 === l || (0, ew.z3)(l)) {
                  let a = 47 === l,
                    u = o.toLowerCase();
                  return !a && !i && eX.includes(u)
                    ? ((r = 1), s.interrupt ? t(l) : C(l))
                    : eK.includes(o.toLowerCase())
                      ? ((r = 6), a)
                        ? (e.consume(l), m)
                        : s.interrupt
                          ? t(l)
                          : C(l)
                      : ((r = 7),
                        s.interrupt && !s.parser.lazy[s.now().line]
                          ? n(l)
                          : i
                            ? (function t(n) {
                                return (0, ew.xz)(n) ? (e.consume(n), t) : k(n);
                              })(l)
                            : g(l));
                }
                return 45 === l || (0, ew.H$)(l)
                  ? (e.consume(l), (o += String.fromCharCode(l)), p)
                  : n(l);
              }
              function m(r) {
                return 62 === r ? (e.consume(r), s.interrupt ? t : C) : n(r);
              }
              function g(t) {
                return 47 === t
                  ? (e.consume(t), k)
                  : 58 === t || 95 === t || (0, ew.jv)(t)
                    ? (e.consume(t), y)
                    : (0, ew.xz)(t)
                      ? (e.consume(t), g)
                      : k(t);
              }
              function y(t) {
                return 45 === t || 46 === t || 58 === t || 95 === t || (0, ew.H$)(t)
                  ? (e.consume(t), y)
                  : v(t);
              }
              function v(t) {
                return 61 === t ? (e.consume(t), x) : (0, ew.xz)(t) ? (e.consume(t), v) : g(t);
              }
              function x(t) {
                return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                  ? n(t)
                  : 34 === t || 39 === t
                    ? (e.consume(t), (a = t), b)
                    : (0, ew.xz)(t)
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
                            (0, ew.z3)(n)
                            ? v(n)
                            : (e.consume(n), t);
                        })(t);
              }
              function b(t) {
                return t === a
                  ? (e.consume(t), (a = null), w)
                  : null === t || (0, ew.Ch)(t)
                    ? n(t)
                    : (e.consume(t), b);
              }
              function w(e) {
                return 47 === e || 62 === e || (0, ew.xz)(e) ? g(e) : n(e);
              }
              function k(t) {
                return 62 === t ? (e.consume(t), S) : n(t);
              }
              function S(t) {
                return null === t || (0, ew.Ch)(t)
                  ? C(t)
                  : (0, ew.xz)(t)
                    ? (e.consume(t), S)
                    : n(t);
              }
              function C(t) {
                return 45 === t && 2 === r
                  ? (e.consume(t), A)
                  : 60 === t && 1 === r
                    ? (e.consume(t), M)
                    : 62 === t && 4 === r
                      ? (e.consume(t), I)
                      : 63 === t && 3 === r
                        ? (e.consume(t), L)
                        : 93 === t && 5 === r
                          ? (e.consume(t), R)
                          : (0, ew.Ch)(t) && (6 === r || 7 === r)
                            ? (e.exit("htmlFlowData"), e.check(eG, O, E)(t))
                            : null === t || (0, ew.Ch)(t)
                              ? (e.exit("htmlFlowData"), E(t))
                              : (e.consume(t), C);
              }
              function E(t) {
                return e.check(eQ, T, O)(t);
              }
              function T(t) {
                return (e.enter("lineEnding"), e.consume(t), e.exit("lineEnding"), P);
              }
              function P(t) {
                return null === t || (0, ew.Ch)(t) ? E(t) : (e.enter("htmlFlowData"), C(t));
              }
              function A(t) {
                return 45 === t ? (e.consume(t), L) : C(t);
              }
              function M(t) {
                return 47 === t ? (e.consume(t), (o = ""), D) : C(t);
              }
              function D(t) {
                if (62 === t) {
                  let n = o.toLowerCase();
                  return eX.includes(n) ? (e.consume(t), I) : C(t);
                }
                return (0, ew.jv)(t) && o.length < 8
                  ? (e.consume(t), (o += String.fromCharCode(t)), D)
                  : C(t);
              }
              function R(t) {
                return 93 === t ? (e.consume(t), L) : C(t);
              }
              function L(t) {
                return 62 === t
                  ? (e.consume(t), I)
                  : 45 === t && 2 === r
                    ? (e.consume(t), L)
                    : C(t);
              }
              function I(t) {
                return null === t || (0, ew.Ch)(t)
                  ? (e.exit("htmlFlowData"), O(t))
                  : (e.consume(t), I);
              }
              function O(n) {
                return (e.exit("htmlFlow"), t(n));
              }
            },
          },
          61: eY,
          95: ej,
          96: e0,
          126: e0,
        },
        tc = { 38: e4, 92: e5 },
        td = {
          [-5]: e3,
          [-4]: e3,
          [-3]: e3,
          33: tt,
          38: e4,
          42: tr,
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
                  return (0, ew.jv)(t) ? (e.consume(t), o) : 64 === t ? n(t) : a(t);
                }
                function o(t) {
                  return 43 === t || 45 === t || 46 === t || (0, ew.H$)(t)
                    ? ((r = 1),
                      (function t(n) {
                        return 58 === n
                          ? (e.consume(n), (r = 0), l)
                          : (43 === n || 45 === n || 46 === n || (0, ew.H$)(n)) && r++ < 32
                            ? (e.consume(n), t)
                            : ((r = 0), a(n));
                      })(t))
                    : a(t);
                }
                function l(r) {
                  return 62 === r
                    ? (e.exit("autolinkProtocol"),
                      e.enter("autolinkMarker"),
                      e.consume(r),
                      e.exit("autolinkMarker"),
                      e.exit("autolink"),
                      t)
                    : null === r || 32 === r || 60 === r || (0, ew.Av)(r)
                      ? n(r)
                      : (e.consume(r), l);
                }
                function a(t) {
                  return 64 === t ? (e.consume(t), s) : (0, ew.n9)(t) ? (e.consume(t), a) : n(t);
                }
                function s(i) {
                  return (0, ew.H$)(i)
                    ? (function i(o) {
                        return 46 === o
                          ? (e.consume(o), (r = 0), s)
                          : 62 === o
                            ? ((e.exit("autolinkProtocol").type = "autolinkEmail"),
                              e.enter("autolinkMarker"),
                              e.consume(o),
                              e.exit("autolinkMarker"),
                              e.exit("autolink"),
                              t)
                            : (function t(o) {
                                if ((45 === o || (0, ew.H$)(o)) && r++ < 63) {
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
                let l = this;
                return function (t) {
                  return (e.enter("htmlText"), e.enter("htmlTextData"), e.consume(t), a);
                };
                function a(t) {
                  return 33 === t
                    ? (e.consume(t), s)
                    : 47 === t
                      ? (e.consume(t), b)
                      : 63 === t
                        ? (e.consume(t), v)
                        : (0, ew.jv)(t)
                          ? (e.consume(t), k)
                          : n(t);
                }
                function s(t) {
                  return 45 === t
                    ? (e.consume(t), u)
                    : 91 === t
                      ? (e.consume(t), (i = 0), f)
                      : (0, ew.jv)(t)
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
                      : (0, ew.Ch)(t)
                        ? ((o = c), D(t))
                        : (e.consume(t), c);
                }
                function d(t) {
                  return 45 === t ? (e.consume(t), h) : c(t);
                }
                function h(e) {
                  return 62 === e ? M(e) : 45 === e ? d(e) : c(e);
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
                      : (0, ew.Ch)(t)
                        ? ((o = p), D(t))
                        : (e.consume(t), p);
                }
                function m(t) {
                  return 93 === t ? (e.consume(t), g) : p(t);
                }
                function g(t) {
                  return 62 === t ? M(t) : 93 === t ? (e.consume(t), g) : p(t);
                }
                function y(t) {
                  return null === t || 62 === t
                    ? M(t)
                    : (0, ew.Ch)(t)
                      ? ((o = y), D(t))
                      : (e.consume(t), y);
                }
                function v(t) {
                  return null === t
                    ? n(t)
                    : 63 === t
                      ? (e.consume(t), x)
                      : (0, ew.Ch)(t)
                        ? ((o = v), D(t))
                        : (e.consume(t), v);
                }
                function x(e) {
                  return 62 === e ? M(e) : v(e);
                }
                function b(t) {
                  return (0, ew.jv)(t) ? (e.consume(t), w) : n(t);
                }
                function w(t) {
                  return 45 === t || (0, ew.H$)(t)
                    ? (e.consume(t), w)
                    : (function t(n) {
                        return (0, ew.Ch)(n)
                          ? ((o = t), D(n))
                          : (0, ew.xz)(n)
                            ? (e.consume(n), t)
                            : M(n);
                      })(t);
                }
                function k(t) {
                  return 45 === t || (0, ew.H$)(t)
                    ? (e.consume(t), k)
                    : 47 === t || 62 === t || (0, ew.z3)(t)
                      ? S(t)
                      : n(t);
                }
                function S(t) {
                  return 47 === t
                    ? (e.consume(t), M)
                    : 58 === t || 95 === t || (0, ew.jv)(t)
                      ? (e.consume(t), C)
                      : (0, ew.Ch)(t)
                        ? ((o = S), D(t))
                        : (0, ew.xz)(t)
                          ? (e.consume(t), S)
                          : M(t);
                }
                function C(t) {
                  return 45 === t || 46 === t || 58 === t || 95 === t || (0, ew.H$)(t)
                    ? (e.consume(t), C)
                    : (function t(n) {
                        return 61 === n
                          ? (e.consume(n), E)
                          : (0, ew.Ch)(n)
                            ? ((o = t), D(n))
                            : (0, ew.xz)(n)
                              ? (e.consume(n), t)
                              : S(n);
                      })(t);
                }
                function E(t) {
                  return null === t || 60 === t || 61 === t || 62 === t || 96 === t
                    ? n(t)
                    : 34 === t || 39 === t
                      ? (e.consume(t), (r = t), T)
                      : (0, ew.Ch)(t)
                        ? ((o = E), D(t))
                        : (0, ew.xz)(t)
                          ? (e.consume(t), E)
                          : (e.consume(t), P);
                }
                function T(t) {
                  return t === r
                    ? (e.consume(t), (r = void 0), A)
                    : null === t
                      ? n(t)
                      : (0, ew.Ch)(t)
                        ? ((o = T), D(t))
                        : (e.consume(t), T);
                }
                function P(t) {
                  return null === t || 34 === t || 39 === t || 60 === t || 61 === t || 96 === t
                    ? n(t)
                    : 47 === t || 62 === t || (0, ew.z3)(t)
                      ? S(t)
                      : (e.consume(t), P);
                }
                function A(e) {
                  return 47 === e || 62 === e || (0, ew.z3)(e) ? S(e) : n(e);
                }
                function M(r) {
                  return 62 === r
                    ? (e.consume(r), e.exit("htmlTextData"), e.exit("htmlText"), t)
                    : n(r);
                }
                function D(t) {
                  return (
                    e.exit("htmlTextData"),
                    e.enter("lineEnding"),
                    e.consume(t),
                    e.exit("lineEnding"),
                    R
                  );
                }
                function R(t) {
                  return (0, ew.xz)(t)
                    ? (0, eb.f)(
                        e,
                        L,
                        "linePrefix",
                        l.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                      )(t)
                    : L(t);
                }
                function L(t) {
                  return (e.enter("htmlTextData"), o(t));
                }
              },
            },
          ],
          91: to,
          92: [
            {
              name: "hardBreakEscape",
              tokenize: function (e, t, n) {
                return function (t) {
                  return (e.enter("hardBreakEscape"), e.consume(t), r);
                };
                function r(r) {
                  return (0, ew.Ch)(r) ? (e.exit("hardBreakEscape"), t(r)) : n(r);
                }
              },
            },
            e5,
          ],
          93: e6,
          95: tr,
          96: {
            name: "codeText",
            previous: function (e) {
              return 96 !== e || "characterEscape" === this.events[this.events.length - 1][1].type;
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
                    return 96 === n ? (e.consume(n), o++, t) : (e.exit("codeTextSequence"), l(n));
                  })(t)
                );
              };
              function l(s) {
                return null === s
                  ? n(s)
                  : 32 === s
                    ? (e.enter("space"), e.consume(s), e.exit("space"), l)
                    : 96 === s
                      ? ((i = e.enter("codeTextSequence")),
                        (r = 0),
                        (function n(l) {
                          return 96 === l
                            ? (e.consume(l), r++, n)
                            : r === o
                              ? (e.exit("codeTextSequence"), e.exit("codeText"), t(l))
                              : ((i.type = "codeTextData"), a(l));
                        })(s))
                      : (0, ew.Ch)(s)
                        ? (e.enter("lineEnding"), e.consume(s), e.exit("lineEnding"), l)
                        : (e.enter("codeTextData"), a(s));
              }
              function a(t) {
                return null === t || 32 === t || 96 === t || (0, ew.Ch)(t)
                  ? (e.exit("codeTextData"), l(t))
                  : (e.consume(t), a);
              }
            },
          },
        },
        th = { null: [tr, eM] },
        tf = { null: [42, 95] },
        tp = { null: [] },
        tm = /[\0\t\n\r]/g;
      function tg(e, t) {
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
      let ty = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
      function tv(e, t, n) {
        if (t) return t;
        if (35 === n.charCodeAt(0)) {
          let e = n.charCodeAt(1),
            t = 120 === e || 88 === e;
          return tg(n.slice(t ? 2 : 1), t ? 16 : 10);
        }
        return e2(n) || e;
      }
      let tx = {}.hasOwnProperty;
      function tb(e) {
        return { line: e.line, column: e.column, offset: e.offset };
      }
      function tw(e, t) {
        if (e)
          throw Error(
            "Cannot close `" +
              e.type +
              "` (" +
              Y({ start: e.start, end: e.end }) +
              "): a different token (`" +
              t.type +
              "`, " +
              Y({ start: t.start, end: t.end }) +
              ") is open",
          );
        throw Error(
          "Cannot close document, a token (`" +
            t.type +
            "`, " +
            Y({ start: t.start, end: t.end }) +
            ") is still open",
        );
      }
      function tk(e) {
        let t = this;
        t.parser = function (n) {
          var r, o;
          let l, a, s, u;
          return (
            "object" ==
              typeof (r = {
                ...t.data("settings"),
                ...e,
                extensions: t.data("micromarkExtensions") || [],
                mdastExtensions: t.data("fromMarkdownExtensions") || [],
              }) && ((o = r), (r = void 0)),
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
                  atxHeading: l(),
                  atxHeadingSequence: function (e) {
                    let t = this.stack[this.stack.length - 1];
                    if (!t.depth) {
                      let n = this.sliceSerialize(e).length;
                      t.depth = n;
                    }
                  },
                  autolink: l(),
                  autolinkEmail: function (e) {
                    (c.call(this, e),
                      (this.stack[this.stack.length - 1].url = "mailto:" + this.sliceSerialize(e)));
                  },
                  autolinkProtocol: function (e) {
                    (c.call(this, e),
                      (this.stack[this.stack.length - 1].url = this.sliceSerialize(e)));
                  },
                  blockQuote: l(),
                  characterEscapeValue: c,
                  characterReferenceMarkerHexadecimal: h,
                  characterReferenceMarkerNumeric: h,
                  characterReferenceValue: function (e) {
                    let t;
                    let n = this.sliceSerialize(e),
                      r = this.data.characterReferenceType;
                    r
                      ? ((t = tg(n, "characterReferenceMarkerNumeric" === r ? 10 : 16)),
                        (this.data.characterReferenceType = void 0))
                      : (t = e2(n));
                    let i = this.stack[this.stack.length - 1];
                    i.value += t;
                  },
                  characterReference: function (e) {
                    this.stack.pop().position.end = tb(e.end);
                  },
                  codeFenced: l(function () {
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
                  codeIndented: l(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e.replace(/(\r?\n|\r)$/g, "");
                  }),
                  codeText: l(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  codeTextData: c,
                  data: c,
                  definition: l(),
                  definitionDestinationString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].url = e;
                  },
                  definitionLabelString: function (e) {
                    let t = this.resume(),
                      n = this.stack[this.stack.length - 1];
                    ((n.label = t),
                      (n.identifier = (0, eW.d)(this.sliceSerialize(e)).toLowerCase()));
                  },
                  definitionTitleString: function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].title = e;
                  },
                  emphasis: l(),
                  hardBreakEscape: l(d),
                  hardBreakTrailing: l(d),
                  htmlFlow: l(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  htmlFlowData: c,
                  htmlText: l(function () {
                    let e = this.resume();
                    this.stack[this.stack.length - 1].value = e;
                  }),
                  htmlTextData: c,
                  image: l(function () {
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
                    ((n.label = t.replace(ty, tv)), (n.identifier = (0, eW.d)(t).toLowerCase()));
                  },
                  lineEnding: function (e) {
                    let n = this.stack[this.stack.length - 1];
                    if (this.data.atHardBreak) {
                      ((n.children[n.children.length - 1].position.end = tb(e.end)),
                        (this.data.atHardBreak = void 0));
                      return;
                    }
                    !this.data.setextHeadingSlurpLineEnding &&
                      t.canContainEols.includes(n.type) &&
                      (u.call(this, e), c.call(this, e));
                  },
                  link: l(function () {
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
                  listItem: l(),
                  listOrdered: l(),
                  listUnordered: l(),
                  paragraph: l(),
                  referenceString: function (e) {
                    let t = this.resume(),
                      n = this.stack[this.stack.length - 1];
                    ((n.label = t),
                      (n.identifier = (0, eW.d)(this.sliceSerialize(e)).toLowerCase()),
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
                  setextHeading: l(function () {
                    this.data.setextHeadingSlurpLineEnding = void 0;
                  }),
                  setextHeadingLineSequence: function (e) {
                    this.stack[this.stack.length - 1].depth =
                      61 === this.sliceSerialize(e).codePointAt(0) ? 1 : 2;
                  },
                  setextHeadingText: function () {
                    this.data.setextHeadingSlurpLineEnding = !0;
                  },
                  strong: l(),
                  thematicBreak: l(),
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
                          if (tx.call(t, n))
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
                  l = {
                    stack: [r],
                    tokenStack: [],
                    config: t,
                    enter: o,
                    exit: a,
                    buffer: i,
                    resume: s,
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
                            l,
                            a = t - 1,
                            s = -1,
                            u = !1;
                          for (; ++a <= n; ) {
                            let t = e[a];
                            switch (t[1].type) {
                              case "listUnordered":
                              case "listOrdered":
                              case "blockQuote":
                                ("enter" === t[0] ? s++ : s--, (l = void 0));
                                break;
                              case "lineEndingBlank":
                                "enter" === t[0] && (!r || l || s || o || (o = a), (l = void 0));
                                break;
                              case "linePrefix":
                              case "listItemValue":
                              case "listItemMarker":
                              case "listItemPrefix":
                              case "listItemPrefixWhitespace":
                                break;
                              default:
                                l = void 0;
                            }
                            if (
                              (!s && "enter" === t[0] && "listItemPrefix" === t[1].type) ||
                              (-1 === s &&
                                "exit" === t[0] &&
                                ("listUnordered" === t[1].type || "listOrdered" === t[1].type))
                            ) {
                              if (r) {
                                let l = a;
                                for (i = void 0; l--; ) {
                                  let t = e[l];
                                  if (
                                    "lineEnding" === t[1].type ||
                                    "lineEndingBlank" === t[1].type
                                  ) {
                                    if ("exit" === t[0]) continue;
                                    (i && ((e[i][1].type = "lineEndingBlank"), (u = !0)),
                                      (t[1].type = "lineEnding"),
                                      (i = l));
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
                                  e.splice(i || a, 0, ["exit", r, t[2]]),
                                  a++,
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
                                  e.splice(a, 0, ["enter", i, t[2]]),
                                  a++,
                                  n++,
                                  (o = void 0),
                                  (l = !0));
                              }
                            }
                          }
                          return ((e[t][1]._spread = u), n);
                        })(e, u.pop(), c)));
                for (c = -1; ++c < e.length; ) {
                  let n = t[e[c][0]];
                  tx.call(n, e[c][1].type) &&
                    n[e[c][1].type].call(
                      Object.assign({ sliceSerialize: e[c][2].sliceSerialize }, l),
                      e[c][1],
                    );
                }
                if (l.tokenStack.length > 0) {
                  let e = l.tokenStack[l.tokenStack.length - 1];
                  (e[1] || tw).call(l, void 0, e[0]);
                }
                for (
                  r.position = {
                    start: tb(e.length > 0 ? e[0][1].start : { line: 1, column: 1, offset: 0 }),
                    end: tb(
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
                  (e.position = { start: tb(t.start), end: void 0 }));
              }
              function l(e) {
                return function (t) {
                  (e && e.call(this, t), a.call(this, t));
                };
              }
              function a(e, t) {
                let n = this.stack.pop(),
                  r = this.tokenStack.pop();
                if (r)
                  r[0].type !== e.type &&
                    (t ? t.call(this, e, r[0]) : (r[1] || tw).call(this, e, r[0]));
                else
                  throw Error(
                    "Cannot close `" +
                      e.type +
                      "` (" +
                      Y({ start: e.start, end: e.end }) +
                      "): it’s not open",
                  );
                n.position.end = tb(e.end);
              }
              function s() {
                return (0, ep.B)(this.stack.pop());
              }
              function u(e) {
                let t = this.stack[this.stack.length - 1].children,
                  n = t[t.length - 1];
                ((n && "text" === n.type) ||
                  (((n = { type: "text", value: "" }).position = {
                    start: tb(e.start),
                    end: void 0,
                  }),
                  t.push(n)),
                  this.stack.push(n));
              }
              function c(e) {
                let t = this.stack.pop();
                ((t.value += this.sliceSerialize(e)), (t.position.end = tb(e.end)));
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
            })(o)(
              (function (e) {
                for (; !ev(e); );
                return e;
              })(
                (function (e) {
                  let t = {
                    constructs: (0, ex.W)([i, ...((e || {}).extensions || [])]),
                    content: n(ek),
                    defined: [],
                    document: n(eS),
                    flow: n(eA),
                    lazy: {},
                    string: n(eD),
                    text: n(eR),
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
                          l = [],
                          a = [],
                          s = {
                            attempt: p(function (e, t) {
                              m(e, t.from);
                            }),
                            check: p(f),
                            consume: function (e) {
                              ((0, ew.Ch)(e)
                                ? (r.line++, (r.column = 1), (r.offset += -3 === e ? 2 : 1), g())
                                : -1 !== e && (r.column++, r.offset++),
                                r._bufferIndex < 0
                                  ? r._index++
                                  : (r._bufferIndex++,
                                    r._bufferIndex === l[r._index].length &&
                                      ((r._bufferIndex = -1), r._index++)),
                                (u.previous = e));
                            },
                            enter: function (e, t) {
                              let n = t || {};
                              return (
                                (n.type = e),
                                (n.start = h()),
                                u.events.push(["enter", n, u]),
                                a.push(n),
                                n
                              );
                            },
                            exit: function (e) {
                              let t = a.pop();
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
                                  let l = e[r];
                                  if ("string" == typeof l) o = l;
                                  else
                                    switch (l) {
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
                                        o = String.fromCharCode(l);
                                    }
                                  ((n = -2 === l), i.push(o));
                                }
                                return i.join("");
                              })(d(e), t);
                            },
                            sliceStream: d,
                            write: function (e) {
                              return ((l = (0, em.V)(l, e)),
                              (function () {
                                let e;
                                for (; r._index < l.length; ) {
                                  let n = l[r._index];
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
                              null !== l[l.length - 1])
                                ? []
                                : (m(t, 0), (u.events = (0, e9.C)(o, u.events, u)), u.events);
                            },
                          },
                          c = t.tokenize.call(u, s);
                        return (t.resolveAll && o.push(t), u);
                        function d(e) {
                          return (function (e, t) {
                            let n;
                            let r = t.start._index,
                              i = t.start._bufferIndex,
                              o = t.end._index,
                              l = t.end._bufferIndex;
                            if (r === o) n = [e[r].slice(i, l)];
                            else {
                              if (((n = e.slice(r, o)), i > -1)) {
                                let e = n[0];
                                "string" == typeof e ? (n[0] = e.slice(i)) : n.shift();
                              }
                              l > 0 && n.push(e[o].slice(0, l));
                            }
                            return n;
                          })(l, e);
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
                            let l, c, d, f;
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
                              return ((l = e), (c = 0), 0 === e.length) ? o : m(e[c]);
                            }
                            function m(e) {
                              return function (n) {
                                return ((f = (function () {
                                  let e = h(),
                                    t = u.previous,
                                    n = u.currentConstruct,
                                    i = u.events.length,
                                    o = Array.from(a);
                                  return {
                                    from: i,
                                    restore: function () {
                                      ((r = e),
                                        (u.previous = t),
                                        (u.currentConstruct = n),
                                        (u.events.length = i),
                                        (a = o),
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
                                      s,
                                      y,
                                      v,
                                    )(n);
                              };
                            }
                            function y(t) {
                              return (e(d, f), i);
                            }
                            function v(e) {
                              return (f.restore(), ++c < l.length) ? m(l[c]) : o;
                            }
                          };
                        }
                        function m(e, t) {
                          (e.resolveAll && !o.includes(e) && o.push(e),
                            e.resolve &&
                              (0, em.d)(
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
                })(o)
                  .document()
                  .write(
                    ((a = 1),
                    (s = ""),
                    (u = !0),
                    function (e, t, n) {
                      let r, i, o, c, d;
                      let h = [];
                      for (
                        e =
                          s +
                          ("string" == typeof e
                            ? e.toString()
                            : new TextDecoder(t || void 0).decode(e)),
                          o = 0,
                          s = "",
                          u && (65279 === e.charCodeAt(0) && o++, (u = void 0));
                        o < e.length;
                      ) {
                        if (
                          ((tm.lastIndex = o),
                          (c = (r = tm.exec(e)) && void 0 !== r.index ? r.index : e.length),
                          (d = e.charCodeAt(c)),
                          !r)
                        ) {
                          s = e.slice(o);
                          break;
                        }
                        if (10 === d && o === c && l) (h.push(-3), (l = void 0));
                        else
                          switch (
                            (l && (h.push(-5), (l = void 0)),
                            o < c && (h.push(e.slice(o, c)), (a += c - o)),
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
                              ((l = !0), (a = 1));
                          }
                        o = c + 1;
                      }
                      return (n && (l && h.push(-5), s && h.push(s), h.push(null)), h);
                    })(n, r, !0),
                  ),
              ),
            )
          );
        };
      }
      let tS = "object" == typeof self ? self : globalThis,
        tC = (e, t) => {
          let n = (t, n) => (e.set(n, t), t),
            r = (i) => {
              if (e.has(i)) return e.get(i);
              let [o, l] = t[i];
              switch (o) {
                case 0:
                case -1:
                  return n(l, i);
                case 1: {
                  let e = n([], i);
                  for (let t of l) e.push(r(t));
                  return e;
                }
                case 2: {
                  let e = n({}, i);
                  for (let [t, n] of l) e[r(t)] = r(n);
                  return e;
                }
                case 3:
                  return n(new Date(l), i);
                case 4: {
                  let { source: e, flags: t } = l;
                  return n(new RegExp(e, t), i);
                }
                case 5: {
                  let e = n(new Map(), i);
                  for (let [t, n] of l) e.set(r(t), r(n));
                  return e;
                }
                case 6: {
                  let e = n(new Set(), i);
                  for (let t of l) e.add(r(t));
                  return e;
                }
                case 7: {
                  let { name: e, message: t } = l;
                  return n(new tS[e](t), i);
                }
                case 8:
                  return n(BigInt(l), i);
                case "BigInt":
                  return n(Object(BigInt(l)), i);
                case "ArrayBuffer":
                  return n(new Uint8Array(l).buffer, l);
                case "DataView": {
                  let { buffer: e } = new Uint8Array(l);
                  return n(new DataView(e), l);
                }
              }
              return n(new tS[o](l), i);
            };
          return r;
        },
        tE = (e) => tC(new Map(), e)(0),
        { toString: tT } = {},
        { keys: tP } = Object,
        tA = (e) => {
          let t = typeof e;
          if ("object" !== t || !e) return [0, t];
          let n = tT.call(e).slice(8, -1);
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
        tM = ([e, t]) => 0 === e && ("function" === t || "symbol" === t),
        tD = (e, t, n, r) => {
          let i = (e, t) => {
              let i = r.push(e) - 1;
              return (n.set(t, i), i);
            },
            o = (r) => {
              if (n.has(r)) return n.get(r);
              let [l, a] = tA(r);
              switch (l) {
                case 0: {
                  let t = r;
                  switch (a) {
                    case "bigint":
                      ((l = 8), (t = r.toString()));
                      break;
                    case "function":
                    case "symbol":
                      if (e) throw TypeError("unable to serialize " + a);
                      t = null;
                      break;
                    case "undefined":
                      return i([-1], r);
                  }
                  return i([l, t], r);
                }
                case 1: {
                  if (a) {
                    let e = r;
                    return (
                      "DataView" === a
                        ? (e = new Uint8Array(r.buffer))
                        : "ArrayBuffer" === a && (e = new Uint8Array(r)),
                      i([a, [...e]], r)
                    );
                  }
                  let e = [],
                    t = i([l, e], r);
                  for (let t of r) e.push(o(t));
                  return t;
                }
                case 2: {
                  if (a)
                    switch (a) {
                      case "BigInt":
                        return i([a, r.toString()], r);
                      case "Boolean":
                      case "Number":
                      case "String":
                        return i([a, r.valueOf()], r);
                    }
                  if (t && "toJSON" in r) return o(r.toJSON());
                  let n = [],
                    s = i([l, n], r);
                  for (let t of tP(r)) (e || !tM(tA(r[t]))) && n.push([o(t), o(r[t])]);
                  return s;
                }
                case 3:
                  return i([l, r.toISOString()], r);
                case 4: {
                  let { source: e, flags: t } = r;
                  return i([l, { source: e, flags: t }], r);
                }
                case 5: {
                  let t = [],
                    n = i([l, t], r);
                  for (let [n, i] of r) (e || !(tM(tA(n)) || tM(tA(i)))) && t.push([o(n), o(i)]);
                  return n;
                }
                case 6: {
                  let t = [],
                    n = i([l, t], r);
                  for (let n of r) (e || !tM(tA(n))) && t.push(o(n));
                  return n;
                }
              }
              let { message: s } = r;
              return i([l, { name: a, message: s }], r);
            };
          return o;
        },
        tR = (e, { json: t, lossy: n } = {}) => {
          let r = [];
          return (tD(!(t || n), !!t, new Map(), r)(e), r);
        };
      var tL =
        "function" == typeof structuredClone
          ? (e, t) => (t && ("json" in t || "lossy" in t) ? tE(tR(e, t)) : structuredClone(e))
          : (e, t) => tE(tR(e, t));
      function tI(e) {
        let t = [],
          n = -1,
          r = 0,
          i = 0;
        for (; ++n < e.length; ) {
          let o = e.charCodeAt(n),
            l = "";
          if (37 === o && (0, ew.H$)(e.charCodeAt(n + 1)) && (0, ew.H$)(e.charCodeAt(n + 2))) i = 2;
          else if (o < 128)
            /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(o)) || (l = String.fromCharCode(o));
          else if (o > 55295 && o < 57344) {
            let t = e.charCodeAt(n + 1);
            o < 56320 && t > 56319 && t < 57344
              ? ((l = String.fromCharCode(o, t)), (i = 1))
              : (l = "�");
          } else l = String.fromCharCode(o);
          (l && (t.push(e.slice(r, n), encodeURIComponent(l)), (r = n + i + 1), (l = "")),
            i && ((n += i), (i = 0)));
        }
        return t.join("") + e.slice(r);
      }
      function tO(e, t) {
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
      function tj(e, t) {
        return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
      }
      var tF = n(6882);
      function tV(e, t) {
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
        let l = i[i.length - 1];
        return (l && "text" === l.type ? (l.value += r) : i.push({ type: "text", value: r }), i);
      }
      function tN(e) {
        let t = e.spread;
        return null == t ? e.children.length > 1 : t;
      }
      function tz(e, t, n) {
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
      let tB = {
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
            o = tI(i.toLowerCase()),
            l = e.footnoteOrder.indexOf(i),
            a = e.footnoteCounts.get(i);
          (void 0 === a
            ? ((a = 0), e.footnoteOrder.push(i), (n = e.footnoteOrder.length))
            : (n = l + 1),
            (a += 1),
            e.footnoteCounts.set(i, a));
          let s = {
            type: "element",
            tagName: "a",
            properties: {
              href: "#" + r + "fn-" + o,
              id: r + "fnref-" + o + (a > 1 ? "-" + a : ""),
              dataFootnoteRef: !0,
              ariaDescribedBy: ["footnote-label"],
            },
            children: [{ type: "text", value: String(n) }],
          };
          e.patch(t, s);
          let u = { type: "element", tagName: "sup", properties: {}, children: [s] };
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
          if (!r) return tV(e, t);
          let i = { src: tI(r.url || ""), alt: t.alt };
          null !== r.title && void 0 !== r.title && (i.title = r.title);
          let o = { type: "element", tagName: "img", properties: i, children: [] };
          return (e.patch(t, o), e.applyData(t, o));
        },
        image: function (e, t) {
          let n = { src: tI(t.url) };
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
          if (!r) return tV(e, t);
          let i = { href: tI(r.url || "") };
          null !== r.title && void 0 !== r.title && (i.title = r.title);
          let o = { type: "element", tagName: "a", properties: i, children: e.all(t) };
          return (e.patch(t, o), e.applyData(t, o));
        },
        link: function (e, t) {
          let n = { href: tI(t.url) };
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
                    for (; !t && ++r < n.length; ) t = tN(n[r]);
                  }
                  return t;
                })(n)
              : tN(t),
            o = {},
            l = [];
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
          let a = -1;
          for (; ++a < r.length; ) {
            let e = r[a];
            ((i || 0 !== a || "element" !== e.type || "p" !== e.tagName) &&
              l.push({ type: "text", value: "\n" }),
              "element" !== e.type || "p" !== e.tagName || i ? l.push(e) : l.push(...e.children));
          }
          let s = r[r.length - 1];
          s &&
            (i || "element" !== s.type || "p" !== s.tagName) &&
            l.push({ type: "text", value: "\n" });
          let u = { type: "element", tagName: "li", properties: o, children: l };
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
            let r = { type: "element", tagName: "tbody", properties: {}, children: e.wrap(n, !0) },
              o = q(t.children[1]),
              l = $(t.children[t.children.length - 1]);
            (o && l && (r.position = { start: o, end: l }), i.push(r));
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
            l = o ? o.length : t.children.length,
            a = -1,
            s = [];
          for (; ++a < l; ) {
            let n = t.children[a],
              r = {},
              l = o ? o[a] : void 0;
            l && (r.align = l);
            let u = { type: "element", tagName: i, properties: r, children: [] };
            (n && ((u.children = e.all(n)), e.patch(n, u), (u = e.applyData(n, u))), s.push(u));
          }
          let u = { type: "element", tagName: "tr", properties: {}, children: e.wrap(s, !0) };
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
                (o.push(tz(t.slice(i, r.index), i > 0, !0), r[0]),
                  (i = r.index + r[0].length),
                  (r = n.exec(t)));
              return (o.push(tz(t.slice(i), i > 0, !1)), o.join(""));
            })(String(t.value)),
          };
          return (e.patch(t, n), e.applyData(t, n));
        },
        thematicBreak: function (e, t) {
          let n = { type: "element", tagName: "hr", properties: {}, children: [] };
          return (e.patch(t, n), e.applyData(t, n));
        },
        toml: t_,
        yaml: t_,
        definition: t_,
        footnoteDefinition: t_,
      };
      function t_() {}
      let tU = {}.hasOwnProperty,
        tH = {};
      function tW(e, t) {
        e.position &&
          (t.position = (function (e) {
            let t = q(e),
              n = $(e);
            if (t && n) return { start: t, end: n };
          })(e));
      }
      function t$(e, t) {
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
            "element" === n.type && i && Object.assign(n.properties, tL(i)),
            "children" in n && n.children && null != r && (n.children = r));
        }
        return n;
      }
      function tq(e, t) {
        let n = [],
          r = -1;
        for (t && n.push({ type: "text", value: "\n" }); ++r < e.length; )
          (r && n.push({ type: "text", value: "\n" }), n.push(e[r]));
        return (t && e.length > 0 && n.push({ type: "text", value: "\n" }), n);
      }
      function tZ(e) {
        let t = 0,
          n = e.charCodeAt(t);
        for (; 9 === n || 32 === n; ) (t++, (n = e.charCodeAt(t)));
        return e.slice(t);
      }
      function tY(e, t) {
        let n = (function (e, t) {
            let n = t || tH,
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
                          (Array.isArray(i) || "text" !== i.type || (i.value = tZ(i.value)),
                          !Array.isArray(i) && "element" === i.type)
                        ) {
                          let e = i.children[0];
                          e && "text" === e.type && (e.value = tZ(e.value));
                        }
                        Array.isArray(i) ? t.push(...i) : t.push(i);
                      }
                    }
                  }
                  return t;
                },
                applyData: t$,
                definitionById: r,
                footnoteById: i,
                footnoteCounts: new Map(),
                footnoteOrder: [],
                handlers: { ...tB, ...n.handlers },
                one: function (e, t) {
                  let n = e.type,
                    r = o.handlers[n];
                  if (tU.call(o.handlers, n) && r) return r(o, e, t);
                  if (o.options.passThrough && o.options.passThrough.includes(n)) {
                    if ("children" in e) {
                      let { children: t, ...n } = e,
                        r = tL(n);
                      return ((r.children = o.all(e)), r);
                    }
                    return tL(e);
                  }
                  return (
                    o.options.unknownHandler ||
                    function (e, t) {
                      let n = t.data || {},
                        r =
                          "value" in t && !(tU.call(n, "hProperties") || tU.call(n, "hChildren"))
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
                patch: tW,
                wrap: tq,
              };
            return (
              (0, tF.Vn)(e, function (e) {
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
              n = e.options.footnoteBackContent || tO,
              r = e.options.footnoteBackLabel || tj,
              i = e.options.footnoteLabel || "Footnotes",
              o = e.options.footnoteLabelTagName || "h2",
              l = e.options.footnoteLabelProperties || { className: ["sr-only"] },
              a = [],
              s = -1;
            for (; ++s < e.footnoteOrder.length; ) {
              let i = e.footnoteById.get(e.footnoteOrder[s]);
              if (!i) continue;
              let o = e.all(i),
                l = String(i.identifier).toUpperCase(),
                u = tI(l.toLowerCase()),
                c = 0,
                d = [],
                h = e.footnoteCounts.get(l);
              for (; void 0 !== h && ++c <= h; ) {
                d.length > 0 && d.push({ type: "text", value: " " });
                let e = "string" == typeof n ? n : n(s, c);
                ("string" == typeof e && (e = { type: "text", value: e }),
                  d.push({
                    type: "element",
                    tagName: "a",
                    properties: {
                      href: "#" + t + "fnref-" + u + (c > 1 ? "-" + c : ""),
                      dataFootnoteBackref: "",
                      ariaLabel: "string" == typeof r ? r : r(s, c),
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
              (e.patch(i, p), a.push(p));
            }
            if (0 !== a.length)
              return {
                type: "element",
                tagName: "section",
                properties: { dataFootnotes: !0, className: ["footnotes"] },
                children: [
                  {
                    type: "element",
                    tagName: o,
                    properties: { ...tL(l), id: "footnote-label" },
                    children: [{ type: "text", value: i }],
                  },
                  { type: "text", value: "\n" },
                  { type: "element", tagName: "ol", properties: {}, children: e.wrap(a, !0) },
                  { type: "text", value: "\n" },
                ],
              };
          })(n),
          l = Array.isArray(r)
            ? { type: "root", children: r }
            : r || { type: "root", children: [] };
        return (
          i && ((0, o.ok)("children" in l), l.children.push({ type: "text", value: "\n" }, i)), l
        );
      }
      function tK(e, t) {
        return e && "run" in e
          ? async function (n, r) {
              let i = tY(n, { file: r, ...t });
              await e.run(i, r);
            }
          : function (n, r) {
              return tY(n, { file: r, ...(e || t) });
            };
      }
      function tX(e) {
        if (e) throw e;
      }
      var tG = n(6500);
      function tQ(e) {
        if ("object" != typeof e || null === e) return !1;
        let t = Object.getPrototypeOf(e);
        return (
          (null === t || t === Object.prototype || null === Object.getPrototypeOf(t)) &&
          !(Symbol.toStringTag in e) &&
          !(Symbol.iterator in e)
        );
      }
      let tJ = {
        basename: function (e, t) {
          let n;
          if (void 0 !== t && "string" != typeof t)
            throw TypeError('"ext" argument must be a string');
          t0(e);
          let r = 0,
            i = -1,
            o = e.length;
          if (void 0 === t || 0 === t.length || t.length > e.length) {
            for (; o--; )
              if (47 === e.codePointAt(o)) {
                if (n) {
                  r = o + 1;
                  break;
                }
              } else i < 0 && ((n = !0), (i = o + 1));
            return i < 0 ? "" : e.slice(r, i);
          }
          if (t === e) return "";
          let l = -1,
            a = t.length - 1;
          for (; o--; )
            if (47 === e.codePointAt(o)) {
              if (n) {
                r = o + 1;
                break;
              }
            } else
              (l < 0 && ((n = !0), (l = o + 1)),
                a > -1 &&
                  (e.codePointAt(o) === t.codePointAt(a--)
                    ? a < 0 && (i = o)
                    : ((a = -1), (i = l))));
          return (r === i ? (i = l) : i < 0 && (i = e.length), e.slice(r, i));
        },
        dirname: function (e) {
          let t;
          if ((t0(e), 0 === e.length)) return ".";
          let n = -1,
            r = e.length;
          for (; --r; )
            if (47 === e.codePointAt(r)) {
              if (t) {
                n = r;
                break;
              }
            } else t || (t = !0);
          return n < 0
            ? 47 === e.codePointAt(0)
              ? "/"
              : "."
            : 1 === n && 47 === e.codePointAt(0)
              ? "//"
              : e.slice(0, n);
        },
        extname: function (e) {
          let t;
          t0(e);
          let n = e.length,
            r = -1,
            i = 0,
            o = -1,
            l = 0;
          for (; n--; ) {
            let a = e.codePointAt(n);
            if (47 === a) {
              if (t) {
                i = n + 1;
                break;
              }
              continue;
            }
            (r < 0 && ((t = !0), (r = n + 1)),
              46 === a ? (o < 0 ? (o = n) : 1 !== l && (l = 1)) : o > -1 && (l = -1));
          }
          return o < 0 || r < 0 || 0 === l || (1 === l && o === r - 1 && o === i + 1)
            ? ""
            : e.slice(o, r);
        },
        join: function (...e) {
          let t,
            n = -1;
          for (; ++n < e.length; ) (t0(e[n]), e[n] && (t = void 0 === t ? e[n] : t + "/" + e[n]));
          return void 0 === t
            ? "."
            : (function (e) {
                t0(e);
                let t = 47 === e.codePointAt(0),
                  n = (function (e, t) {
                    let n,
                      r,
                      i = "",
                      o = 0,
                      l = -1,
                      a = 0,
                      s = -1;
                    for (; ++s <= e.length; ) {
                      if (s < e.length) n = e.codePointAt(s);
                      else if (47 === n) break;
                      else n = 47;
                      if (47 === n) {
                        if (l === s - 1 || 1 === a);
                        else if (l !== s - 1 && 2 === a) {
                          if (
                            i.length < 2 ||
                            2 !== o ||
                            46 !== i.codePointAt(i.length - 1) ||
                            46 !== i.codePointAt(i.length - 2)
                          ) {
                            if (i.length > 2) {
                              if ((r = i.lastIndexOf("/")) !== i.length - 1) {
                                (r < 0
                                  ? ((i = ""), (o = 0))
                                  : (o = (i = i.slice(0, r)).length - 1 - i.lastIndexOf("/")),
                                  (l = s),
                                  (a = 0));
                                continue;
                              }
                            } else if (i.length > 0) {
                              ((i = ""), (o = 0), (l = s), (a = 0));
                              continue;
                            }
                          }
                          t && ((i = i.length > 0 ? i + "/.." : ".."), (o = 2));
                        } else
                          (i.length > 0 ? (i += "/" + e.slice(l + 1, s)) : (i = e.slice(l + 1, s)),
                            (o = s - l - 1));
                        ((l = s), (a = 0));
                      } else 46 === n && a > -1 ? a++ : (a = -1);
                    }
                    return i;
                  })(e, !t);
                return (
                  0 !== n.length || t || (n = "."),
                  n.length > 0 && 47 === e.codePointAt(e.length - 1) && (n += "/"),
                  t ? "/" + n : n
                );
              })(t);
        },
        sep: "/",
      };
      function t0(e) {
        if ("string" != typeof e)
          throw TypeError("Path must be a string. Received " + JSON.stringify(e));
      }
      let t1 = {
        cwd: function () {
          return "/";
        },
      };
      function t2(e) {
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
      let t4 = ["history", "path", "basename", "stem", "extname", "dirname"];
      class t5 {
        constructor(e) {
          let t, n;
          ((t = e
            ? t2(e)
              ? { path: e }
              : "string" == typeof e ||
                  (e && "object" == typeof e && "byteLength" in e && "byteOffset" in e)
                ? { value: e }
                : e
            : {}),
            (this.cwd = "cwd" in t ? "" : t1.cwd()),
            (this.data = {}),
            (this.history = []),
            (this.messages = []),
            this.value,
            this.map,
            this.result,
            this.stored);
          let r = -1;
          for (; ++r < t4.length; ) {
            let e = t4[r];
            e in t &&
              void 0 !== t[e] &&
              null !== t[e] &&
              (this[e] = "history" === e ? [...t[e]] : t[e]);
          }
          for (n in t) t4.includes(n) || (this[n] = t[n]);
        }
        get basename() {
          return "string" == typeof this.path ? tJ.basename(this.path) : void 0;
        }
        set basename(e) {
          (t9(e, "basename"), t3(e, "basename"), (this.path = tJ.join(this.dirname || "", e)));
        }
        get dirname() {
          return "string" == typeof this.path ? tJ.dirname(this.path) : void 0;
        }
        set dirname(e) {
          (t6(this.basename, "dirname"), (this.path = tJ.join(e || "", this.basename)));
        }
        get extname() {
          return "string" == typeof this.path ? tJ.extname(this.path) : void 0;
        }
        set extname(e) {
          if ((t3(e, "extname"), t6(this.dirname, "extname"), e)) {
            if (46 !== e.codePointAt(0)) throw Error("`extname` must start with `.`");
            if (e.includes(".", 1)) throw Error("`extname` cannot contain multiple dots");
          }
          this.path = tJ.join(this.dirname, this.stem + (e || ""));
        }
        get path() {
          return this.history[this.history.length - 1];
        }
        set path(e) {
          (t2(e) &&
            (e = (function (e) {
              if ("string" == typeof e) e = new URL(e);
              else if (!t2(e)) {
                let t = TypeError(
                  'The "path" argument must be of type string or an instance of URL. Received `' +
                    e +
                    "`",
                );
                throw ((t.code = "ERR_INVALID_ARG_TYPE"), t);
              }
              if ("file:" !== e.protocol) {
                let e = TypeError("The URL must be of scheme file");
                throw ((e.code = "ERR_INVALID_URL_SCHEME"), e);
              }
              return (function (e) {
                if ("" !== e.hostname) {
                  let e = TypeError('File URL host must be "localhost" or empty on darwin');
                  throw ((e.code = "ERR_INVALID_FILE_URL_HOST"), e);
                }
                let t = e.pathname,
                  n = -1;
                for (; ++n < t.length; )
                  if (37 === t.codePointAt(n) && 50 === t.codePointAt(n + 1)) {
                    let e = t.codePointAt(n + 2);
                    if (70 === e || 102 === e) {
                      let e = TypeError("File URL path must not include encoded / characters");
                      throw ((e.code = "ERR_INVALID_FILE_URL_PATH"), e);
                    }
                  }
                return decodeURIComponent(t);
              })(e);
            })(e)),
            t9(e, "path"),
            this.path !== e && this.history.push(e));
        }
        get stem() {
          return "string" == typeof this.path ? tJ.basename(this.path, this.extname) : void 0;
        }
        set stem(e) {
          (t9(e, "stem"),
            t3(e, "stem"),
            (this.path = tJ.join(this.dirname || "", e + (this.extname || ""))));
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
          let r = new Q(e, t, n);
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
      function t3(e, t) {
        if (e && e.includes(tJ.sep))
          throw Error("`" + t + "` cannot be a path: did not expect `" + tJ.sep + "`");
      }
      function t9(e, t) {
        if (!e) throw Error("`" + t + "` cannot be empty");
      }
      function t6(e, t) {
        if (!e) throw Error("Setting `" + t + "` requires `path` to be set too");
      }
      let t7 = function (e) {
          let t = this.constructor.prototype,
            n = t[e],
            r = function () {
              return n.apply(r, arguments);
            };
          return (Object.setPrototypeOf(r, t), r);
        },
        t8 = {}.hasOwnProperty;
      class ne extends t7 {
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
                    (function i(o, ...l) {
                      let a = e[++n],
                        s = -1;
                      if (o) {
                        r(o);
                        return;
                      }
                      for (; ++s < t.length; ) (null === l[s] || void 0 === l[s]) && (l[s] = t[s]);
                      ((t = l),
                        a
                          ? (function (e, t) {
                              let n;
                              return function (...t) {
                                let o;
                                let l = e.length > t.length;
                                l && t.push(r);
                                try {
                                  o = e.apply(this, t);
                                } catch (e) {
                                  if (l && n) throw e;
                                  return r(e);
                                }
                                l ||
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
                              a,
                              i,
                            )(...l)
                          : r(null, ...l));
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
          let e = new ne(),
            t = -1;
          for (; ++t < this.attachers.length; ) {
            let n = this.attachers[t];
            e.use(...n);
          }
          return (e.data(tG(!0, {}, this.namespace)), e);
        }
        data(e, t) {
          return "string" == typeof e
            ? 2 == arguments.length
              ? (ni("data", this.frozen), (this.namespace[e] = t), this)
              : (t8.call(this.namespace, e) && this.namespace[e]) || void 0
            : e
              ? (ni("data", this.frozen), (this.namespace = e), this)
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
          let t = na(e),
            n = this.parser || this.Parser;
          return (nn("parse", n), n(String(t), t));
        }
        process(e, t) {
          let n = this;
          return (
            this.freeze(),
            nn("process", this.parser || this.Parser),
            nr("process", this.compiler || this.Compiler),
            t ? r(void 0, t) : new Promise(r)
          );
          function r(r, i) {
            let l = na(e),
              a = n.parse(l);
            function s(e, n) {
              e || !n
                ? i(e)
                : r
                  ? r(n)
                  : ((0, o.ok)(t, "`done` is defined if `resolve` is not"), t(void 0, n));
            }
            n.run(a, l, function (e, t, r) {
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
            nn("processSync", this.parser || this.Parser),
            nr("processSync", this.compiler || this.Compiler),
            this.process(e, function (e, r) {
              ((n = !0), tX(e), (t = r));
            }),
            nl("processSync", "process", n),
            (0, o.ok)(t, "we either bailed on an error or have a tree"),
            t
          );
        }
        run(e, t, n) {
          (no(e), this.freeze());
          let r = this.transformers;
          return (
            n || "function" != typeof t || ((n = t), (t = void 0)),
            n ? i(void 0, n) : new Promise(i)
          );
          function i(i, l) {
            (0, o.ok)("function" != typeof t, "`file` can’t be a `done` anymore, we checked");
            let a = na(t);
            r.run(e, a, function (t, r, a) {
              let s = r || e;
              t
                ? l(t)
                : i
                  ? i(s)
                  : ((0, o.ok)(n, "`done` is defined if `resolve` is not"), n(void 0, s, a));
            });
          }
        }
        runSync(e, t) {
          let n,
            r = !1;
          return (
            this.run(e, t, function (e, t) {
              (tX(e), (n = t), (r = !0));
            }),
            nl("runSync", "run", r),
            (0, o.ok)(n, "we either bailed on an error or have a tree"),
            n
          );
        }
        stringify(e, t) {
          this.freeze();
          let n = na(t),
            r = this.compiler || this.Compiler;
          return (nr("stringify", r), no(e), r(e, n));
        }
        use(e, ...t) {
          let n = this.attachers,
            r = this.namespace;
          if ((ni("use", this.frozen), null == e));
          else if ("function" == typeof e) l(e, t);
          else if ("object" == typeof e) Array.isArray(e) ? o(e) : i(e);
          else throw TypeError("Expected usable value, not `" + e + "`");
          return this;
          function i(e) {
            if (!("plugins" in e) && !("settings" in e))
              throw Error(
                "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither",
              );
            (o(e.plugins), e.settings && (r.settings = tG(!0, r.settings, e.settings)));
          }
          function o(e) {
            let t = -1;
            if (null == e);
            else if (Array.isArray(e))
              for (; ++t < e.length; )
                !(function (e) {
                  if ("function" == typeof e) l(e, []);
                  else if ("object" == typeof e) {
                    if (Array.isArray(e)) {
                      let [t, ...n] = e;
                      l(t, n);
                    } else i(e);
                  } else throw TypeError("Expected usable value, not `" + e + "`");
                })(e[t]);
            else throw TypeError("Expected a list of plugins, not `" + e + "`");
          }
          function l(e, t) {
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
                l = n[i][1];
              (tQ(l) && tQ(r) && (r = tG(!0, l, r)), (n[i] = [e, r, ...o]));
            }
          }
        }
      }
      let nt = new ne().freeze();
      function nn(e, t) {
        if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `parser`");
      }
      function nr(e, t) {
        if ("function" != typeof t) throw TypeError("Cannot `" + e + "` without `compiler`");
      }
      function ni(e, t) {
        if (t)
          throw Error(
            "Cannot call `" +
              e +
              "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.",
          );
      }
      function no(e) {
        if (!tQ(e) || "string" != typeof e.type) throw TypeError("Expected node, got `" + e + "`");
      }
      function nl(e, t, n) {
        if (!n) throw Error("`" + e + "` finished async. Use `" + t + "` instead");
      }
      function na(e) {
        return e && "object" == typeof e && "message" in e && "messages" in e ? e : new t5(e);
      }
      let ns = [],
        nu = { allowDangerousHtml: !0 },
        nc = /^(https?|ircs?|mailto|xmpp)$/i,
        nd = [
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
      function nh(e) {
        let t = (function (e) {
            let t = e.rehypePlugins || ns,
              n = e.remarkPlugins || ns,
              r = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...nu } : nu;
            return nt().use(tk).use(n).use(tK, r).use(t);
          })(e),
          n = (function (e) {
            let t = e.children || "",
              n = new t5();
            return (
              "string" == typeof t
                ? (n.value = t)
                : (0, o.t1)("Unexpected value `" + t + "` for `children` prop, expected `string`"),
              n
            );
          })(e);
        return (function (e, t) {
          let n = t.allowedElements,
            r = t.allowElement,
            i = t.components,
            l = t.disallowedElements,
            a = t.skipHtml,
            s = t.unwrapDisallowed,
            u = t.urlTransform || nf;
          for (let e of nd)
            Object.hasOwn(t, e.from) &&
              (0, o.t1)(
                "Unexpected `" +
                  e.from +
                  "` prop, " +
                  (e.to ? "use `" + e.to + "` instead" : "remove it") +
                  " (see <https://github.com/remarkjs/react-markdown/blob/main/changelog.md#" +
                  e.id +
                  "> for more info)",
              );
          return (
            n &&
              l &&
              (0, o.t1)(
                "Unexpected combined `allowedElements` and `disallowedElements`, expected one or the other",
              ),
            t.className &&
              (e = {
                type: "element",
                tagName: "div",
                properties: { className: t.className },
                children: "root" === e.type ? e.children : [e],
              }),
            (0, tF.Vn)(e, function (e, t, i) {
              if ("raw" === e.type && i && "number" == typeof t)
                return (
                  a ? i.children.splice(t, 1) : (i.children[t] = { type: "text", value: e.value }),
                  t
                );
              if ("element" === e.type) {
                let t;
                for (t in eh)
                  if (Object.hasOwn(eh, t) && Object.hasOwn(e.properties, t)) {
                    let n = e.properties[t],
                      r = eh[t];
                    (null === r || r.includes(e.tagName)) &&
                      (e.properties[t] = u(String(n || ""), t, e));
                  }
              }
              if ("element" === e.type) {
                let o = n ? !n.includes(e.tagName) : !!l && l.includes(e.tagName);
                if (
                  (!o && r && "number" == typeof t && (o = !r(e, t, i)),
                  o && i && "number" == typeof t)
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
              let l = t.filePath || void 0;
              if (t.development) {
                if ("function" != typeof t.jsxDEV)
                  throw TypeError("Expected `jsxDEV` in options when `development: true`");
                ((n = t.jsxDEV),
                  (o = function (e, t, r, i) {
                    let o = Array.isArray(r.children),
                      a = q(e);
                    return n(
                      t,
                      r,
                      i,
                      o,
                      {
                        columnNumber: a ? a.column - 1 : void 0,
                        fileName: l,
                        lineNumber: a ? a.line : void 0,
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
                    let l = Array.isArray(n.children) ? i : r;
                    return o ? l(t, n, o) : l(t, n);
                  }));
              }
              let a = {
                  Fragment: t.Fragment,
                  ancestors: [],
                  components: t.components || {},
                  create: o,
                  elementAttributeNameCase: t.elementAttributeNameCase || "react",
                  evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
                  filePath: l,
                  ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
                  passKeys: !1 !== t.passKeys,
                  passNode: t.passNode || !1,
                  schema: "svg" === t.space ? V : F,
                  stylePropertyNameCase: t.stylePropertyNameCase || "dom",
                  tableCellAlignToStyle: !1 !== t.tableCellAlignToStyle,
                },
                s = eo(a, e, void 0);
              return s && "string" != typeof s
                ? s
                : a.create(e, a.Fragment, { children: s || void 0 }, void 0);
            })(e, {
              Fragment: ef.Fragment,
              components: i,
              ignoreInvalidStyle: !0,
              jsx: ef.jsx,
              jsxs: ef.jsxs,
              passKeys: !0,
              passNode: !0,
            })
          );
        })(t.runSync(t.parse(n), n), e);
      }
      function nf(e) {
        let t = e.indexOf(":"),
          n = e.indexOf("?"),
          r = e.indexOf("#"),
          i = e.indexOf("/");
        return -1 === t ||
          (-1 !== i && t > i) ||
          (-1 !== n && t > n) ||
          (-1 !== r && t > r) ||
          nc.test(e.slice(0, t))
          ? e
          : "";
      }
    },
    5561: function (e, t, n) {
      function r(e, t) {
        let n = String(e);
        if ("string" != typeof t) throw TypeError("Expected character");
        let r = 0,
          i = n.indexOf(t);
        for (; -1 !== i; ) (r++, (i = n.indexOf(t, i + t.length)));
        return r;
      }
      n.d(t, {
        Z: function () {
          return eO;
        },
      });
      var i = n(6843),
        o = n(724),
        l = n(6134),
        a = n(720);
      let s = "phrasing",
        u = ["autolink", "link", "image", "label"];
      function c(e) {
        this.enter({ type: "link", title: null, url: "", children: [] }, e);
      }
      function d(e) {
        this.config.enter.autolinkProtocol.call(this, e);
      }
      function h(e) {
        this.config.exit.autolinkProtocol.call(this, e);
      }
      function f(e) {
        this.config.exit.data.call(this, e);
        let t = this.stack[this.stack.length - 1];
        ((0, i.ok)("link" === t.type), (t.url = "http://" + this.sliceSerialize(e)));
      }
      function p(e) {
        this.config.exit.autolinkEmail.call(this, e);
      }
      function m(e) {
        this.exit(e);
      }
      function g(e) {
        !(function (e, t, n) {
          let r = (0, a.O)((n || {}).ignore || []),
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
          for (; ++o < i.length; ) (0, l.S4)(e, "text", s);
          function s(e, t) {
            let n,
              l = -1;
            for (; ++l < t.length; ) {
              let e = t[l],
                i = n ? n.children : void 0;
              if (r(e, i ? i.indexOf(e) : void 0, n)) return;
              n = e;
            }
            if (n)
              return (function (e, t) {
                let n = t[t.length - 1],
                  r = i[o][0],
                  l = i[o][1],
                  a = 0,
                  s = n.children.indexOf(e),
                  u = !1,
                  c = [];
                r.lastIndex = 0;
                let d = r.exec(e.value);
                for (; d; ) {
                  let n = d.index,
                    i = { index: d.index, input: d.input, stack: [...t, e] },
                    o = l(...d, i);
                  if (
                    ("string" == typeof o &&
                      (o = o.length > 0 ? { type: "text", value: o } : void 0),
                    !1 === o
                      ? (r.lastIndex = n + 1)
                      : (a !== n && c.push({ type: "text", value: e.value.slice(a, n) }),
                        Array.isArray(o) ? c.push(...o) : o && c.push(o),
                        (a = n + d[0].length),
                        (u = !0)),
                    !r.global)
                  )
                    break;
                  d = r.exec(e.value);
                }
                return (
                  u
                    ? (a < e.value.length && c.push({ type: "text", value: e.value.slice(a) }),
                      n.children.splice(s, 1, ...c))
                    : (c = [e]),
                  s + c.length
                );
              })(e, t);
          }
        })(
          e,
          [
            [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, y],
            [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, v],
          ],
          { ignore: ["link", "linkReference"] },
        );
      }
      function y(e, t, n, i, o) {
        let l = "";
        if (
          !x(o) ||
          (/^w/i.test(t) && ((n = t + n), (t = ""), (l = "http://")),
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
            i = n.indexOf(")"),
            o = r(e, "("),
            l = r(e, ")");
          for (; -1 !== i && o > l; )
            ((e += n.slice(0, i + 1)), (i = (n = n.slice(i + 1)).indexOf(")")), l++);
          return [e, n];
        })(n + i);
        if (!a[0]) return !1;
        let s = {
          type: "link",
          title: null,
          url: l + t + a[0],
          children: [{ type: "text", value: t + a[0] }],
        };
        return a[1] ? [s, { type: "text", value: a[1] }] : s;
      }
      function v(e, t, n, r) {
        return (
          !(!x(r, !0) || /[-\d_]$/.test(n)) && {
            type: "link",
            title: null,
            url: "mailto:" + t + "@" + n,
            children: [{ type: "text", value: t + "@" + n }],
          }
        );
      }
      function x(e, t) {
        let n = e.input.charCodeAt(e.index - 1);
        return (0 === e.index || (0, o.B8)(n) || (0, o.Xh)(n)) && (!t || 47 !== n);
      }
      var b = n(6711);
      function w() {
        this.buffer();
      }
      function k(e) {
        this.enter({ type: "footnoteReference", identifier: "", label: "" }, e);
      }
      function S() {
        this.buffer();
      }
      function C(e) {
        this.enter({ type: "footnoteDefinition", identifier: "", label: "", children: [] }, e);
      }
      function E(e) {
        let t = this.resume(),
          n = this.stack[this.stack.length - 1];
        ((0, i.ok)("footnoteReference" === n.type),
          (n.identifier = (0, b.d)(this.sliceSerialize(e)).toLowerCase()),
          (n.label = t));
      }
      function T(e) {
        this.exit(e);
      }
      function P(e) {
        let t = this.resume(),
          n = this.stack[this.stack.length - 1];
        ((0, i.ok)("footnoteDefinition" === n.type),
          (n.identifier = (0, b.d)(this.sliceSerialize(e)).toLowerCase()),
          (n.label = t));
      }
      function A(e) {
        this.exit(e);
      }
      function M(e, t, n, r) {
        let i = n.createTracker(r),
          o = i.move("[^"),
          l = n.enter("footnoteReference"),
          a = n.enter("reference");
        return (
          (o += i.move(n.safe(n.associationId(e), { after: "]", before: o }))),
          a(),
          l(),
          (o += i.move("]"))
        );
      }
      function D(e, t, n) {
        return 0 === t ? e : R(e, t, n);
      }
      function R(e, t, n) {
        return (n ? "" : "    ") + e;
      }
      M.peek = function () {
        return "[";
      };
      let L = [
        "autolink",
        "destinationLiteral",
        "destinationRaw",
        "reference",
        "titleQuote",
        "titleApostrophe",
      ];
      function I(e) {
        this.enter({ type: "delete", children: [] }, e);
      }
      function O(e) {
        this.exit(e);
      }
      function j(e, t, n, r) {
        let i = n.createTracker(r),
          o = n.enter("strikethrough"),
          l = i.move("~~");
        return (
          (l += n.containerPhrasing(e, { ...i.current(), before: l, after: "~" }) + i.move("~~")),
          o(),
          l
        );
      }
      function F(e) {
        return e.length;
      }
      function V(e) {
        let t = "string" == typeof e ? e.codePointAt(0) : 0;
        return 67 === t || 99 === t
          ? 99
          : 76 === t || 108 === t
            ? 108
            : 82 === t || 114 === t
              ? 114
              : 0;
      }
      j.peek = function () {
        return "~";
      };
      var N = n(2003);
      n(6882);
      var z = n(8160);
      function B(e, t, n) {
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
      ((B.peek = function () {
        return "`";
      }),
        (0, a.O)([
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
      let _ = function (e, t, n, r) {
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
        let l = o.length + 1;
        ("tab" === i || ("mixed" === i && ((t && "list" === t.type && t.spread) || e.spread))) &&
          (l = 4 * Math.ceil(l / 4));
        let a = n.createTracker(r);
        (a.move(o + " ".repeat(l - o.length)), a.shift(l));
        let s = n.enter("listItem"),
          u = n.indentLines(n.containerFlow(e, a.current()), function (e, t, n) {
            return t ? (n ? "" : " ".repeat(l)) + e : (n ? o : o + " ".repeat(l - o.length)) + e;
          });
        return (s(), u);
      };
      function U(e) {
        let t = e._align;
        ((0, i.ok)(t, "expected `_align` on table"),
          this.enter(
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
      function H(e) {
        (this.exit(e), (this.data.inTable = void 0));
      }
      function W(e) {
        this.enter({ type: "tableRow", children: [] }, e);
      }
      function $(e) {
        this.exit(e);
      }
      function q(e) {
        this.enter({ type: "tableCell", children: [] }, e);
      }
      function Z(e) {
        let t = this.resume();
        this.data.inTable && (t = t.replace(/\\([\\|])/g, Y));
        let n = this.stack[this.stack.length - 1];
        ((0, i.ok)("inlineCode" === n.type), (n.value = t), this.exit(e));
      }
      function Y(e, t) {
        return "|" === t ? t : e;
      }
      function K(e) {
        let t = this.stack[this.stack.length - 2];
        ((0, i.ok)("listItem" === t.type), (t.checked = "taskListCheckValueChecked" === e.type));
      }
      function X(e) {
        let t = this.stack[this.stack.length - 2];
        if (t && "listItem" === t.type && "boolean" == typeof t.checked) {
          let e = this.stack[this.stack.length - 1];
          (0, i.ok)("paragraph" === e.type);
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
      function G(e, t, n, r) {
        let i = e.children[0],
          o = "boolean" == typeof e.checked && i && "paragraph" === i.type,
          l = "[" + (e.checked ? "x" : " ") + "] ",
          a = n.createTracker(r);
        o && a.move(l);
        let s = _(e, t, n, { ...r, ...a.current() });
        return (
          o &&
            (s = s.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, function (e) {
              return e + l;
            })),
          s
        );
      }
      var Q = n(1640);
      let J = {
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
        ee = {
          tokenize: function (e, t, n) {
            let r, i, l;
            return a;
            function a(t) {
              return 46 === t || 95 === t
                ? e.check(en, u, s)(t)
                : null === t || (0, o.z3)(t) || (0, o.B8)(t) || (45 !== t && (0, o.Xh)(t))
                  ? u(t)
                  : ((l = !0), e.consume(t), a);
            }
            function s(t) {
              return (95 === t ? (r = !0) : ((i = r), (r = void 0)), e.consume(t), a);
            }
            function u(e) {
              return i || r || !l ? n(e) : t(e);
            }
          },
          partial: !0,
        },
        et = {
          tokenize: function (e, t) {
            let n = 0,
              r = 0;
            return i;
            function i(a) {
              return 40 === a
                ? (n++, e.consume(a), i)
                : 41 === a && r < n
                  ? l(a)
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
                    ? e.check(en, t, l)(a)
                    : null === a || (0, o.z3)(a) || (0, o.B8)(a)
                      ? t(a)
                      : (e.consume(a), i);
            }
            function l(t) {
              return (41 === t && r++, e.consume(t), i);
            }
          },
          partial: !0,
        },
        en = {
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
                  ? (e.consume(a), l)
                  : 93 === a
                    ? (e.consume(a), i)
                    : 60 === a || null === a || (0, o.z3)(a) || (0, o.B8)(a)
                      ? t(a)
                      : n(a);
            }
            function i(e) {
              return null === e || 40 === e || 91 === e || (0, o.z3)(e) || (0, o.B8)(e)
                ? t(e)
                : r(e);
            }
            function l(t) {
              return (0, o.jv)(t)
                ? (function t(i) {
                    return 59 === i ? (e.consume(i), r) : (0, o.jv)(i) ? (e.consume(i), t) : n(i);
                  })(t)
                : n(t);
            }
          },
          partial: !0,
        },
        er = {
          tokenize: function (e, t, n) {
            return function (t) {
              return (e.consume(t), r);
            };
            function r(e) {
              return (0, o.H$)(e) ? n(e) : t(e);
            }
          },
          partial: !0,
        },
        ei = {
          name: "wwwAutolink",
          tokenize: function (e, t, n) {
            let r = this;
            return function (t) {
              return (87 !== t && 119 !== t) || !eu.call(r, r.previous) || ef(r.events)
                ? n(t)
                : (e.enter("literalAutolink"),
                  e.enter("literalAutolinkWww"),
                  e.check(J, e.attempt(ee, e.attempt(et, i), n), n)(t));
            };
            function i(n) {
              return (e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(n));
            }
          },
          previous: eu,
        },
        eo = {
          name: "protocolAutolink",
          tokenize: function (e, t, n) {
            let r = this,
              i = "",
              l = !1;
            return function (t) {
              return (72 === t || 104 === t) && ec.call(r, r.previous) && !ef(r.events)
                ? (e.enter("literalAutolink"),
                  e.enter("literalAutolinkHttp"),
                  (i += String.fromCodePoint(t)),
                  e.consume(t),
                  a)
                : n(t);
            };
            function a(t) {
              if ((0, o.jv)(t) && i.length < 5)
                return ((i += String.fromCodePoint(t)), e.consume(t), a);
              if (58 === t) {
                let n = i.toLowerCase();
                if ("http" === n || "https" === n) return (e.consume(t), s);
              }
              return n(t);
            }
            function s(t) {
              return 47 === t ? ((e.consume(t), l) ? u : ((l = !0), s)) : n(t);
            }
            function u(t) {
              return null === t || (0, o.Av)(t) || (0, o.z3)(t) || (0, o.B8)(t) || (0, o.Xh)(t)
                ? n(t)
                : e.attempt(ee, e.attempt(et, c), n)(t);
            }
            function c(n) {
              return (e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(n));
            }
          },
          previous: ec,
        },
        el = {
          name: "emailAutolink",
          tokenize: function (e, t, n) {
            let r, i;
            let l = this;
            return function (t) {
              return !eh(t) || !ed.call(l, l.previous) || ef(l.events)
                ? n(t)
                : (e.enter("literalAutolink"),
                  e.enter("literalAutolinkEmail"),
                  (function t(r) {
                    return eh(r) ? (e.consume(r), t) : 64 === r ? (e.consume(r), a) : n(r);
                  })(t));
            };
            function a(t) {
              return 46 === t
                ? e.check(er, u, s)(t)
                : 45 === t || 95 === t || (0, o.H$)(t)
                  ? ((i = !0), e.consume(t), a)
                  : u(t);
            }
            function s(t) {
              return (e.consume(t), (r = !0), a);
            }
            function u(a) {
              return i && r && (0, o.jv)(l.previous)
                ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(a))
                : n(a);
            }
          },
          previous: ed,
        },
        ea = {},
        es = 48;
      for (; es < 123; ) ((ea[es] = el), 58 == ++es ? (es = 65) : 91 === es && (es = 97));
      function eu(e) {
        return (
          null === e ||
          40 === e ||
          42 === e ||
          95 === e ||
          91 === e ||
          93 === e ||
          126 === e ||
          (0, o.z3)(e)
        );
      }
      function ec(e) {
        return !(0, o.jv)(e);
      }
      function ed(e) {
        return !(47 === e || eh(e));
      }
      function eh(e) {
        return 43 === e || 45 === e || 46 === e || 95 === e || (0, o.H$)(e);
      }
      function ef(e) {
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
      ((ea[43] = el),
        (ea[45] = el),
        (ea[46] = el),
        (ea[95] = el),
        (ea[72] = [el, eo]),
        (ea[104] = [el, eo]),
        (ea[87] = [el, ei]),
        (ea[119] = [el, ei]));
      var ep = n(2995),
        em = n(4528);
      let eg = {
        tokenize: function (e, t, n) {
          let r = this;
          return (0, em.f)(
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
      function ey(e, t, n) {
        let r;
        let i = this,
          o = i.events.length,
          l = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []);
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
          let a = (0, b.d)(i.sliceSerialize({ start: r.end, end: i.now() }));
          return 94 === a.codePointAt(0) && l.includes(a.slice(1))
            ? (e.enter("gfmFootnoteCallLabelMarker"),
              e.consume(o),
              e.exit("gfmFootnoteCallLabelMarker"),
              t(o))
            : n(o);
        };
      }
      function ev(e, t) {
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
          l = {
            type: "chunkString",
            contentType: "string",
            start: Object.assign({}, o.start),
            end: Object.assign({}, o.end),
          },
          a = [
            e[n + 1],
            e[n + 2],
            ["enter", r, t],
            e[n + 3],
            e[n + 4],
            ["enter", i, t],
            ["exit", i, t],
            ["enter", o, t],
            ["enter", l, t],
            ["exit", l, t],
            ["exit", o, t],
            e[e.length - 2],
            e[e.length - 1],
            ["exit", r, t],
          ];
        return (e.splice(n, e.length - n + 1, ...a), e);
      }
      function ex(e, t, n) {
        let r;
        let i = this,
          l = i.parser.gfmFootnotes || (i.parser.gfmFootnotes = []),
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
              u);
        }
        function u(s) {
          if (a > 999 || (93 === s && !r) || null === s || 91 === s || (0, o.z3)(s)) return n(s);
          if (93 === s) {
            e.exit("chunkString");
            let r = e.exit("gfmFootnoteCallString");
            return l.includes((0, b.d)(i.sliceSerialize(r)))
              ? (e.enter("gfmFootnoteCallLabelMarker"),
                e.consume(s),
                e.exit("gfmFootnoteCallLabelMarker"),
                e.exit("gfmFootnoteCall"),
                t)
              : n(s);
          }
          return ((0, o.z3)(s) || (r = !0), a++, e.consume(s), 92 === s ? c : u);
        }
        function c(t) {
          return 91 === t || 92 === t || 93 === t ? (e.consume(t), a++, u) : u(t);
        }
      }
      function eb(e, t, n) {
        let r, i;
        let l = this,
          a = l.parser.gfmFootnotes || (l.parser.gfmFootnotes = []),
          s = 0;
        return function (t) {
          return (
            (e.enter("gfmFootnoteDefinition")._container = !0),
            e.enter("gfmFootnoteDefinitionLabel"),
            e.enter("gfmFootnoteDefinitionLabelMarker"),
            e.consume(t),
            e.exit("gfmFootnoteDefinitionLabelMarker"),
            u
          );
        };
        function u(t) {
          return 94 === t
            ? (e.enter("gfmFootnoteDefinitionMarker"),
              e.consume(t),
              e.exit("gfmFootnoteDefinitionMarker"),
              e.enter("gfmFootnoteDefinitionLabelString"),
              (e.enter("chunkString").contentType = "string"),
              c)
            : n(t);
        }
        function c(t) {
          if (s > 999 || (93 === t && !i) || null === t || 91 === t || (0, o.z3)(t)) return n(t);
          if (93 === t) {
            e.exit("chunkString");
            let n = e.exit("gfmFootnoteDefinitionLabelString");
            return (
              (r = (0, b.d)(l.sliceSerialize(n))),
              e.enter("gfmFootnoteDefinitionLabelMarker"),
              e.consume(t),
              e.exit("gfmFootnoteDefinitionLabelMarker"),
              e.exit("gfmFootnoteDefinitionLabel"),
              h
            );
          }
          return ((0, o.z3)(t) || (i = !0), s++, e.consume(t), 92 === t ? d : c);
        }
        function d(t) {
          return 91 === t || 92 === t || 93 === t ? (e.consume(t), s++, c) : c(t);
        }
        function h(t) {
          return 58 === t
            ? (e.enter("definitionMarker"),
              e.consume(t),
              e.exit("definitionMarker"),
              a.includes(r) || a.push(r),
              (0, em.f)(e, f, "gfmFootnoteDefinitionWhitespace"))
            : n(t);
        }
        function f(e) {
          return t(e);
        }
      }
      function ew(e, t, n) {
        return e.check(ep.w, t, e.attempt(eg, t, n));
      }
      function ek(e) {
        e.exit("gfmFootnoteDefinition");
      }
      var eS = n(8117),
        eC = n(2302);
      class eE {
        constructor() {
          this.map = [];
        }
        add(e, t, n) {
          !(function (e, t, n, r) {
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
      function eT(e, t, n) {
        let r;
        let i = this,
          l = 0,
          a = 0;
        return function (e) {
          let t = i.events.length - 1;
          for (; t > -1; ) {
            let e = i.events[t][1].type;
            if ("lineEnding" === e || "linePrefix" === e) t--;
            else break;
          }
          let r = t > -1 ? i.events[t][1].type : null,
            o = "tableHead" === r || "tableRow" === r ? x : s;
          return o === x && i.parser.lazy[i.now().line] ? n(e) : o(e);
        };
        function s(t) {
          return (
            e.enter("tableHead"), e.enter("tableRow"), 124 === t || ((r = !0), (a += 1)), u(t)
          );
        }
        function u(t) {
          return null === t
            ? n(t)
            : (0, o.Ch)(t)
              ? a > 1
                ? ((a = 0),
                  (i.interrupt = !0),
                  e.exit("tableRow"),
                  e.enter("lineEnding"),
                  e.consume(t),
                  e.exit("lineEnding"),
                  h)
                : n(t)
              : (0, o.xz)(t)
                ? (0, em.f)(e, u, "whitespace")(t)
                : ((a += 1), r && ((r = !1), (l += 1)), 124 === t)
                  ? (e.enter("tableCellDivider"),
                    e.consume(t),
                    e.exit("tableCellDivider"),
                    (r = !0),
                    u)
                  : (e.enter("data"), c(t));
        }
        function c(t) {
          return null === t || 124 === t || (0, o.z3)(t)
            ? (e.exit("data"), u(t))
            : (e.consume(t), 92 === t ? d : c);
        }
        function d(t) {
          return 92 === t || 124 === t ? (e.consume(t), c) : c(t);
        }
        function h(t) {
          return ((i.interrupt = !1), i.parser.lazy[i.now().line])
            ? n(t)
            : (e.enter("tableDelimiterRow"), (r = !1), (0, o.xz)(t))
              ? (0, em.f)(
                  e,
                  f,
                  "linePrefix",
                  i.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4,
                )(t)
              : f(t);
        }
        function f(t) {
          return 45 === t || 58 === t
            ? m(t)
            : 124 === t
              ? ((r = !0), e.enter("tableCellDivider"), e.consume(t), e.exit("tableCellDivider"), p)
              : n(t);
        }
        function p(t) {
          return (0, o.xz)(t) ? (0, em.f)(e, m, "whitespace")(t) : m(t);
        }
        function m(t) {
          return 58 === t
            ? ((a += 1),
              (r = !0),
              e.enter("tableDelimiterMarker"),
              e.consume(t),
              e.exit("tableDelimiterMarker"),
              g)
            : 45 === t
              ? ((a += 1), g(t))
              : null === t || (0, o.Ch)(t)
                ? v(t)
                : n(t);
        }
        function g(t) {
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
                      y)
                    : (e.exit("tableDelimiterFiller"), y(n));
              })(t))
            : n(t);
        }
        function y(t) {
          return (0, o.xz)(t) ? (0, em.f)(e, v, "whitespace")(t) : v(t);
        }
        function v(i) {
          return 124 === i
            ? f(i)
            : null === i || (0, o.Ch)(i)
              ? r && l === a
                ? (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(i))
                : n(i)
              : n(i);
        }
        function x(t) {
          return (e.enter("tableRow"), b(t));
        }
        function b(n) {
          return 124 === n
            ? (e.enter("tableCellDivider"), e.consume(n), e.exit("tableCellDivider"), b)
            : null === n || (0, o.Ch)(n)
              ? (e.exit("tableRow"), t(n))
              : (0, o.xz)(n)
                ? (0, em.f)(e, b, "whitespace")(n)
                : (e.enter("data"), w(n));
        }
        function w(t) {
          return null === t || 124 === t || (0, o.z3)(t)
            ? (e.exit("data"), b(t))
            : (e.consume(t), 92 === t ? k : w);
        }
        function k(t) {
          return 92 === t || 124 === t ? (e.consume(t), w) : w(t);
        }
      }
      function eP(e, t) {
        let n,
          r,
          i,
          o = -1,
          l = !0,
          a = 0,
          s = [0, 0, 0, 0],
          u = [0, 0, 0, 0],
          c = !1,
          d = 0,
          h = new eE();
        for (; ++o < e.length; ) {
          let f = e[o],
            p = f[1];
          "enter" === f[0]
            ? "tableHead" === p.type
              ? ((c = !1),
                0 !== d && (eM(h, t, d, n, r), (r = void 0), (d = 0)),
                (n = {
                  type: "table",
                  start: Object.assign({}, p.start),
                  end: Object.assign({}, p.end),
                }),
                h.add(o, 0, [["enter", n, t]]))
              : "tableRow" === p.type || "tableDelimiterRow" === p.type
                ? ((l = !0),
                  (i = void 0),
                  (s = [0, 0, 0, 0]),
                  (u = [0, o + 1, 0, 0]),
                  c &&
                    ((c = !1),
                    (r = {
                      type: "tableBody",
                      start: Object.assign({}, p.start),
                      end: Object.assign({}, p.end),
                    }),
                    h.add(o, 0, [["enter", r, t]])),
                  (a = "tableDelimiterRow" === p.type ? 2 : r ? 3 : 1))
                : a &&
                    ("data" === p.type ||
                      "tableDelimiterMarker" === p.type ||
                      "tableDelimiterFiller" === p.type)
                  ? ((l = !1),
                    0 === u[2] &&
                      (0 !== s[1] &&
                        ((u[0] = u[1]), (i = eA(h, t, s, a, void 0, i)), (s = [0, 0, 0, 0])),
                      (u[2] = o)))
                  : "tableCellDivider" === p.type &&
                    (l
                      ? (l = !1)
                      : (0 !== s[1] && ((u[0] = u[1]), (i = eA(h, t, s, a, void 0, i))),
                        (u = [(s = u)[1], o, 0, 0])))
            : "tableHead" === p.type
              ? ((c = !0), (d = o))
              : "tableRow" === p.type || "tableDelimiterRow" === p.type
                ? ((d = o),
                  0 !== s[1]
                    ? ((u[0] = u[1]), (i = eA(h, t, s, a, o, i)))
                    : 0 !== u[1] && (i = eA(h, t, u, a, o, i)),
                  (a = 0))
                : a &&
                  ("data" === p.type ||
                    "tableDelimiterMarker" === p.type ||
                    "tableDelimiterFiller" === p.type) &&
                  (u[3] = o);
        }
        for (0 !== d && eM(h, t, d, n, r), h.consume(t.events), o = -1; ++o < t.events.length; ) {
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
      function eA(e, t, n, r, i, o) {
        0 !== n[0] &&
          ((o.end = Object.assign({}, eD(t.events, n[0]))), e.add(n[0], 0, [["exit", o, t]]));
        let l = eD(t.events, n[1]);
        if (
          ((o = {
            type: 1 === r ? "tableHeader" : 2 === r ? "tableDelimiter" : "tableData",
            start: Object.assign({}, l),
            end: Object.assign({}, l),
          }),
          e.add(n[1], 0, [["enter", o, t]]),
          0 !== n[2])
        ) {
          let i = eD(t.events, n[2]),
            o = eD(t.events, n[3]),
            l = { type: "tableContent", start: Object.assign({}, i), end: Object.assign({}, o) };
          if ((e.add(n[2], 0, [["enter", l, t]]), 2 !== r)) {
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
          e.add(n[3] + 1, 0, [["exit", l, t]]);
        }
        return (
          void 0 !== i &&
            ((o.end = Object.assign({}, eD(t.events, i))),
            e.add(i, 0, [["exit", o, t]]),
            (o = void 0)),
          o
        );
      }
      function eM(e, t, n, r, i) {
        let o = [],
          l = eD(t.events, n);
        (i && ((i.end = Object.assign({}, l)), o.push(["exit", i, t])),
          (r.end = Object.assign({}, l)),
          o.push(["exit", r, t]),
          e.add(n + 1, 0, o));
      }
      function eD(e, t) {
        let n = e[t],
          r = "enter" === n[0] ? "start" : "end";
        return n[1][r];
      }
      let eR = {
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
            return (0, o.z3)(t)
              ? (e.enter("taskListCheckValueUnchecked"),
                e.consume(t),
                e.exit("taskListCheckValueUnchecked"),
                l)
              : 88 === t || 120 === t
                ? (e.enter("taskListCheckValueChecked"),
                  e.consume(t),
                  e.exit("taskListCheckValueChecked"),
                  l)
                : n(t);
          }
          function l(t) {
            return 93 === t
              ? (e.enter("taskListCheckMarker"),
                e.consume(t),
                e.exit("taskListCheckMarker"),
                e.exit("taskListCheck"),
                a)
              : n(t);
          }
          function a(r) {
            return (0, o.Ch)(r) ? t(r) : (0, o.xz)(r) ? e.check({ tokenize: eL }, t, n)(r) : n(r);
          }
        },
      };
      function eL(e, t, n) {
        return (0, em.f)(
          e,
          function (e) {
            return null === e ? n(e) : t(e);
          },
          "whitespace",
        );
      }
      let eI = {};
      function eO(e) {
        let t;
        let n = e || eI,
          r = this.data(),
          i = r.micromarkExtensions || (r.micromarkExtensions = []),
          o = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []),
          l = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
        (i.push(
          (0, Q.W)([
            { text: ea },
            {
              document: {
                91: {
                  name: "gfmFootnoteDefinition",
                  tokenize: eb,
                  continuation: { tokenize: ew },
                  exit: ek,
                },
              },
              text: {
                91: { name: "gfmFootnoteCall", tokenize: ex },
                93: { name: "gfmPotentialFootnoteCall", add: "after", tokenize: ey, resolveTo: ev },
              },
            },
            (function (e) {
              let t = (e || {}).singleTilde,
                n = {
                  name: "strikethrough",
                  tokenize: function (e, n, r) {
                    let i = this.previous,
                      o = this.events,
                      l = 0;
                    return function (a) {
                      return 126 === i && "characterEscape" !== o[o.length - 1][1].type
                        ? r(a)
                        : (e.enter("strikethroughSequenceTemporary"),
                          (function o(a) {
                            let s = (0, N.r)(i);
                            if (126 === a) return l > 1 ? r(a) : (e.consume(a), l++, o);
                            if (l < 2 && !t) return r(a);
                            let u = e.exit("strikethroughSequenceTemporary"),
                              c = (0, N.r)(a);
                            return (
                              (u._open = !c || (2 === c && !!s)),
                              (u._close = !s || (2 === s && !!c)),
                              n(a)
                            );
                          })(a));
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
                              l = [
                                ["enter", i, t],
                                ["enter", e[r][1], t],
                                ["exit", e[r][1], t],
                                ["enter", o, t],
                              ],
                              a = t.parser.constructs.insideSpan.null;
                            (a && (0, eS.d)(l, l.length, 0, (0, eC.C)(a, e.slice(r + 1, n), t)),
                              (0, eS.d)(l, l.length, 0, [
                                ["exit", o, t],
                                ["enter", e[n][1], t],
                                ["exit", e[n][1], t],
                                ["exit", i, t],
                              ]),
                              (0, eS.d)(e, r - 1, n - r + 3, l),
                              (n = r + l.length - 2));
                            break;
                          }
                      }
                    for (n = -1; ++n < e.length; )
                      "strikethroughSequenceTemporary" === e[n][1].type && (e[n][1].type = "data");
                    return e;
                  },
                };
              return (
                null == t && (t = !0),
                { text: { 126: n }, insideSpan: { null: [n] }, attentionMarkers: { null: [126] } }
              );
            })(n),
            { flow: { null: { name: "table", tokenize: eT, resolveAll: eP } } },
            { text: { 91: eR } },
          ]),
        ),
          o.push([
            {
              transforms: [g],
              enter: {
                literalAutolink: c,
                literalAutolinkEmail: d,
                literalAutolinkHttp: d,
                literalAutolinkWww: d,
              },
              exit: {
                literalAutolink: m,
                literalAutolinkEmail: p,
                literalAutolinkHttp: h,
                literalAutolinkWww: f,
              },
            },
            {
              enter: {
                gfmFootnoteCallString: w,
                gfmFootnoteCall: k,
                gfmFootnoteDefinitionLabelString: S,
                gfmFootnoteDefinition: C,
              },
              exit: {
                gfmFootnoteCallString: E,
                gfmFootnoteCall: T,
                gfmFootnoteDefinitionLabelString: P,
                gfmFootnoteDefinition: A,
              },
            },
            { canContainEols: ["delete"], enter: { strikethrough: I }, exit: { strikethrough: O } },
            {
              enter: { table: U, tableData: q, tableHeader: q, tableRow: W },
              exit: { codeText: Z, table: H, tableData: $, tableHeader: $, tableRow: $ },
            },
            {
              exit: { taskListCheckValueChecked: K, taskListCheckValueUnchecked: K, paragraph: X },
            },
          ]),
          l.push({
            extensions: [
              {
                unsafe: [
                  {
                    character: "@",
                    before: "[+\\-.\\w]",
                    after: "[\\-.\\w]",
                    inConstruct: s,
                    notInConstruct: u,
                  },
                  {
                    character: ".",
                    before: "[Ww]",
                    after: "[\\-.\\w]",
                    inConstruct: s,
                    notInConstruct: u,
                  },
                  {
                    character: ":",
                    before: "[ps]",
                    after: "\\/",
                    inConstruct: s,
                    notInConstruct: u,
                  },
                ],
              },
              ((t = !1),
              n && n.firstLineBlank && (t = !0),
              {
                handlers: {
                  footnoteDefinition: function (e, n, r, i) {
                    let o = r.createTracker(i),
                      l = o.move("[^"),
                      a = r.enter("footnoteDefinition"),
                      s = r.enter("label");
                    return (
                      (l += o.move(r.safe(r.associationId(e), { before: l, after: "]" }))),
                      s(),
                      (l += o.move("]:")),
                      e.children &&
                        e.children.length > 0 &&
                        (o.shift(4),
                        (l += o.move(
                          (t ? "\n" : " ") +
                            r.indentLines(r.containerFlow(e, o.current()), t ? R : D),
                        ))),
                      a(),
                      l
                    );
                  },
                  footnoteReference: M,
                },
                unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }],
              }),
              {
                unsafe: [{ character: "~", inConstruct: "phrasing", notInConstruct: L }],
                handlers: { delete: j },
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
                      let r = B(e, t, n);
                      return (n.stack.includes("tableCell") && (r = r.replace(/\|/g, "\\$&")), r);
                    },
                    table: function (e, t, n, r) {
                      return a(
                        (function (e, t, n) {
                          let r = e.children,
                            i = -1,
                            o = [],
                            l = t.enter("table");
                          for (; ++i < r.length; ) o[i] = s(r[i], t, n);
                          return (l(), o);
                        })(e, n, r),
                        e.align,
                      );
                    },
                    tableCell: l,
                    tableRow: function (e, t, n, r) {
                      let i = a([s(e, n, r)]);
                      return i.slice(0, i.indexOf("\n"));
                    },
                  },
                };
                function l(e, t, n, r) {
                  let i = n.enter("tableCell"),
                    l = n.enter("phrasing"),
                    a = n.containerPhrasing(e, { ...r, before: o, after: o });
                  return (l(), i(), a);
                }
                function a(e, t) {
                  return (function (e, t) {
                    let n = t || {},
                      r = (n.align || []).concat(),
                      i = n.stringLength || F,
                      o = [],
                      l = [],
                      a = [],
                      s = [],
                      u = 0,
                      c = -1;
                    for (; ++c < e.length; ) {
                      let t = [],
                        r = [],
                        o = -1;
                      for (e[c].length > u && (u = e[c].length); ++o < e[c].length; ) {
                        var d;
                        let l = null == (d = e[c][o]) ? "" : String(d);
                        if (!1 !== n.alignDelimiters) {
                          let e = i(l);
                          ((r[o] = e), (void 0 === s[o] || e > s[o]) && (s[o] = e));
                        }
                        t.push(l);
                      }
                      ((l[c] = t), (a[c] = r));
                    }
                    let h = -1;
                    if ("object" == typeof r && "length" in r) for (; ++h < u; ) o[h] = V(r[h]);
                    else {
                      let e = V(r);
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
                          !1 === n.alignDelimiters ? 1 : Math.max(1, s[h] - t.length - r.length),
                        l = t + "-".repeat(i) + r;
                      (!1 !== n.alignDelimiters &&
                        ((i = t.length + i + r.length) > s[h] && (s[h] = i), (p[h] = i)),
                        (f[h] = l));
                    }
                    (l.splice(1, 0, f), a.splice(1, 0, p), (c = -1));
                    let m = [];
                    for (; ++c < l.length; ) {
                      let e = l[c],
                        t = a[c];
                      h = -1;
                      let r = [];
                      for (; ++h < u; ) {
                        let i = e[h] || "",
                          l = "",
                          a = "";
                        if (!1 !== n.alignDelimiters) {
                          let e = s[h] - (t[h] || 0),
                            n = o[h];
                          114 === n
                            ? (l = " ".repeat(e))
                            : 99 === n
                              ? e % 2
                                ? ((l = " ".repeat(e / 2 + 0.5)), (a = " ".repeat(e / 2 - 0.5)))
                                : (a = l = " ".repeat(e / 2))
                              : (a = " ".repeat(e));
                        }
                        (!1 === n.delimiterStart || h || r.push("|"),
                          !1 !== n.padding &&
                            !(!1 === n.alignDelimiters && "" === i) &&
                            (!1 !== n.delimiterStart || h) &&
                            r.push(" "),
                          !1 !== n.alignDelimiters && r.push(l),
                          r.push(i),
                          !1 !== n.alignDelimiters && r.push(a),
                          !1 !== n.padding && r.push(" "),
                          (!1 !== n.delimiterEnd || h !== u - 1) && r.push("|"));
                      }
                      m.push(!1 === n.delimiterEnd ? r.join("").replace(/ +$/, "") : r.join(""));
                    }
                    return m.join("\n");
                  })(e, { align: t, alignDelimiters: r, padding: n, stringLength: i });
                }
                function s(e, t, n) {
                  let r = e.children,
                    i = -1,
                    o = [],
                    a = t.enter("tableRow");
                  for (; ++i < r.length; ) o[i] = l(r[i], e, t, n);
                  return (a(), o);
                }
              })(n),
              {
                unsafe: [{ atBreak: !0, character: "-", after: "[:|-]" }],
                handlers: { listItem: G },
              },
            ],
          }));
      }
    },
    720: function (e, t, n) {
      n.d(t, {
        O: function () {
          return r;
        },
      });
      let r = function (e) {
        if (null == e) return o;
        if ("function" == typeof e) return i(e);
        if ("object" == typeof e)
          return Array.isArray(e)
            ? (function (e) {
                let t = [],
                  n = -1;
                for (; ++n < e.length; ) t[n] = r(e[n]);
                return i(function (...e) {
                  let n = -1;
                  for (; ++n < t.length; ) if (t[n].apply(this, e)) return !0;
                  return !1;
                });
              })(e)
            : i(function (t) {
                let n;
                for (n in e) if (t[n] !== e[n]) return !1;
                return !0;
              });
        if ("string" == typeof e)
          return i(function (t) {
            return t && t.type === e;
          });
        throw Error("Expected function, string, or object as test");
      };
      function i(e) {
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
      function o() {
        return !0;
      }
    },
    6134: function (e, t, n) {
      n.d(t, {
        BK: function () {
          return o;
        },
        S4: function () {
          return l;
        },
      });
      var r = n(720);
      let i = [],
        o = !1;
      function l(e, t, n, l) {
        let a;
        "function" == typeof t && "function" != typeof n ? ((l = n), (n = t)) : (a = t);
        let s = (0, r.O)(a),
          u = l ? -1 : 1;
        (function e(r, a, c) {
          let d = r && "object" == typeof r ? r : {};
          if ("string" == typeof d.type) {
            let e =
              "string" == typeof d.tagName
                ? d.tagName
                : "string" == typeof d.name
                  ? d.name
                  : void 0;
            Object.defineProperty(h, "name", {
              value: "node (" + r.type + (e ? "<" + e + ">" : "") + ")",
            });
          }
          return h;
          function h() {
            var d;
            let h,
              f,
              p,
              m = i;
            if (
              (!t || s(r, a, c[c.length - 1] || void 0)) &&
              (m = Array.isArray((d = n(r, c)))
                ? d
                : "number" == typeof d
                  ? [!0, d]
                  : null == d
                    ? i
                    : [d])[0] === o
            )
              return m;
            if ("children" in r && r.children && r.children && "skip" !== m[0])
              for (
                f = (l ? r.children.length : -1) + u, p = c.concat(r);
                f > -1 && f < r.children.length;
              ) {
                if ((h = e(r.children[f], f, p)())[0] === o) return h;
                f = "number" == typeof h[1] ? h[1] : f + u;
              }
            return m;
          }
        })(e, void 0, [])();
      }
    },
    6882: function (e, t, n) {
      n.d(t, {
        Vn: function () {
          return i;
        },
      });
      var r = n(6134);
      function i(e, t, n, i) {
        let o, l, a;
        ("function" == typeof t && "function" != typeof n
          ? ((l = void 0), (a = t), (o = n))
          : ((l = t), (a = n), (o = i)),
          (0, r.S4)(
            e,
            l,
            function (e, t) {
              let n = t[t.length - 1],
                r = n ? n.children.indexOf(e) : void 0;
              return a(e, r, n);
            },
            o,
          ));
      }
    },
  },
]);
