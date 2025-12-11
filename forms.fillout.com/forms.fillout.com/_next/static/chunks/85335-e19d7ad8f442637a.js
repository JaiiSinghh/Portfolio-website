(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [85335],
  {
    78369: function (e, t, r) {
      let { createElement: n, useEffect: a, useRef: i } = r(827378);
      e.exports = function ({
        html: e,
        dangerouslySetInnerHTML: t,
        allowRerender: r,
        ...o
      }) {
        let l = i(null),
          s = i(!0);
        return (
          a(() => {
            if (!e || !l.current) throw Error("html prop can't be null");
            if (!s.current) return;
            s.current = !!r;
            let t = document.createRange().createContextualFragment(e);
            (l.current.innerHTML = ""), l.current.appendChild(t);
          }, [e, l]),
          n("div", { ...o, ref: l })
        );
      };
    },
    232485: function (e, t, r) {
      "use strict";
      var n,
        a =
          (this && this.__extends) ||
          ((n = function (e, t) {
            return (n =
              Object.setPrototypeOf ||
              ({ __proto__: [] } instanceof Array &&
                function (e, t) {
                  e.__proto__ = t;
                }) ||
              function (e, t) {
                for (var r in t)
                  Object.prototype.hasOwnProperty.call(t, r) && (e[r] = t[r]);
              })(e, t);
          }),
          function (e, t) {
            if ("function" != typeof t && null !== t)
              throw TypeError(
                "Class extends value " +
                  String(t) +
                  " is not a constructor or null"
              );
            function r() {
              this.constructor = e;
            }
            n(e, t),
              (e.prototype =
                null === t
                  ? Object.create(t)
                  : ((r.prototype = t.prototype), new r()));
          }),
        i =
          (this && this.__rest) ||
          function (e, t) {
            var r = {};
            for (var n in e)
              Object.prototype.hasOwnProperty.call(e, n) &&
                0 > t.indexOf(n) &&
                (r[n] = e[n]);
            if (null != e && "function" == typeof Object.getOwnPropertySymbols)
              for (
                var a = 0, n = Object.getOwnPropertySymbols(e);
                a < n.length;
                a++
              )
                0 > t.indexOf(n[a]) &&
                  Object.prototype.propertyIsEnumerable.call(e, n[a]) &&
                  (r[n[a]] = e[n[a]]);
            return r;
          },
        o =
          (this && this.__importDefault) ||
          function (e) {
            return e && e.__esModule ? e : { default: e };
          };
      Object.defineProperty(t, "__esModule", { value: !0 });
      var l = o(r(138289)),
        s = o(r(827378)),
        c = (function (e) {
          function t(t) {
            var r = e.call(this, t) || this;
            return (
              (r.refCanvas = s.default.createRef()), (r.confetti = null), r
            );
          }
          return (
            a(t, e),
            (t.prototype.componentDidMount = function () {
              if (this.refCanvas.current) {
                var e = this.props,
                  t = e.resize,
                  r = e.useWorker;
                (this.confetti = l.default.create(this.refCanvas.current, {
                  resize: void 0 === t || t,
                  useWorker: void 0 === r || r,
                })),
                  this.setRefConfetti();
              }
            }),
            (t.prototype.componentDidUpdate = function (e) {
              var t = this.props,
                r = t.fire,
                n = t.reset,
                a = r !== e.fire;
              r && a && this.fireConfetti();
              var i = n !== e.reset;
              n && i && this.resetConfetti();
            }),
            (t.prototype.componentWillUnmount = function () {
              this.unsetRefConfetti();
            }),
            (t.prototype.setRefConfetti = function () {
              var e = this.props.refConfetti;
              e && e(this.confetti);
            }),
            (t.prototype.unsetRefConfetti = function () {
              var e = this.props.refConfetti;
              e && e(null);
            }),
            (t.prototype.fireConfetti = function () {
              if (this.confetti) {
                var e = this.props,
                  t = e.onFire,
                  r = e.onDecay,
                  n =
                    (e.onReset,
                    e.className,
                    e.style,
                    e.width,
                    e.height,
                    e.refConfetti,
                    e.fire,
                    e.reset,
                    i(e, [
                      "onFire",
                      "onDecay",
                      "onReset",
                      "className",
                      "style",
                      "width",
                      "height",
                      "refConfetti",
                      "fire",
                      "reset",
                    ]));
                t && t();
                var a = this.confetti(n);
                a &&
                  a.then(function () {
                    r && r();
                  });
              }
            }),
            (t.prototype.resetConfetti = function () {
              if (this.confetti) {
                this.confetti.reset();
                var e = this.props.onReset;
                e && e();
              }
            }),
            (t.prototype.render = function () {
              var e = this.props,
                t = e.style,
                r = e.className,
                n = e.width,
                a = e.height;
              return s.default.createElement("canvas", {
                ref: this.refCanvas,
                style: t,
                className: r,
                width: n,
                height: a,
              });
            }),
            t
          );
        })(s.default.Component);
      t.default = c;
    },
    198859: function (e, t, r) {
      "use strict";
      var n,
        a = (n = r(605851)) && n.__esModule ? n : { default: n };
      e.exports = {
        tags: function (e) {
          var t = e.id,
            r = e.events,
            n = e.dataLayer,
            i = e.dataLayerName,
            o = e.preview,
            l = "&gtm_auth=" + e.auth,
            s = "&gtm_preview=" + o;
          t || (0, a.default)("GTM Id is required");
          var c =
            "\n      (function(w,d,s,l,i){w[l]=w[l]||[];\n        w[l].push({'gtm.start': new Date().getTime(),event:'gtm.js', " +
            JSON.stringify(r).slice(1, -1) +
            "});\n        var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';\n        j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl+'" +
            l +
            s +
            "&gtm_cookies_win=x';\n        f.parentNode.insertBefore(j,f);\n      })(window,document,'script','" +
            i +
            "','" +
            t +
            "');";
          return {
            iframe:
              '\n      <iframe src="https://www.googletagmanager.com/ns.html?id=' +
              t +
              l +
              s +
              '&gtm_cookies_win=x"\n        height="0" width="0" style="display:none;visibility:hidden" id="tag-manager"></iframe>',
            script: c,
            dataLayerVar: this.dataLayer(n, i),
          };
        },
        dataLayer: function (e, t) {
          return (
            "\n      window." +
            t +
            " = window." +
            t +
            " || [];\n      window." +
            t +
            ".push(" +
            JSON.stringify(e) +
            ")"
          );
        },
      };
    },
    301959: function (e, t, r) {
      "use strict";
      var n,
        a = (n = r(198859)) && n.__esModule ? n : { default: n };
      e.exports = {
        dataScript: function (e) {
          var t = document.createElement("script");
          return (t.innerHTML = e), t;
        },
        gtm: function (e) {
          var t = a.default.tags(e);
          return {
            noScript: function () {
              var e = document.createElement("noscript");
              return (e.innerHTML = t.iframe), e;
            },
            script: function () {
              var e = document.createElement("script");
              return (e.innerHTML = t.script), e;
            },
            dataScript: this.dataScript(t.dataLayerVar),
          };
        },
        initialize: function (e) {
          var t = e.gtmId,
            r = e.events,
            n = e.dataLayer,
            a = e.dataLayerName,
            i = e.auth,
            o = e.preview,
            l = this.gtm({
              id: t,
              events: void 0 === r ? {} : r,
              dataLayer: n || void 0,
              dataLayerName: void 0 === a ? "dataLayer" : a,
              auth: void 0 === i ? "" : i,
              preview: void 0 === o ? "" : o,
            });
          n && document.head.appendChild(l.dataScript),
            document.head.insertBefore(l.script(), document.head.childNodes[0]),
            document.body.insertBefore(
              l.noScript(),
              document.body.childNodes[0]
            );
        },
        dataLayer: function (e) {
          var t = e.dataLayer,
            r = e.dataLayerName,
            n = void 0 === r ? "dataLayer" : r;
          if (window[n]) return window[n].push(t);
          var i = a.default.dataLayer(t, n),
            o = this.dataScript(i);
          document.head.insertBefore(o, document.head.childNodes[0]);
        },
      };
    },
    197663: function (e, t, r) {
      "use strict";
      var n,
        a = (n = r(301959)) && n.__esModule ? n : { default: n };
      e.exports = a.default;
    },
    605851: function (e, t) {
      "use strict";
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.default = function (e) {
          console.warn("[react-gtm]", e);
        });
    },
    138289: function (e, t, r) {
      "use strict";
      r.r(t),
        r.d(t, {
          create: function () {
            return a;
          },
        });
      var n = {};
      !(function e(t, r, n, a) {
        var i,
          o,
          l,
          s,
          c,
          u,
          d,
          f,
          p,
          h = !!(
            t.Worker &&
            t.Blob &&
            t.Promise &&
            t.OffscreenCanvas &&
            t.OffscreenCanvasRenderingContext2D &&
            t.HTMLCanvasElement &&
            t.HTMLCanvasElement.prototype.transferControlToOffscreen &&
            t.URL &&
            t.URL.createObjectURL
          );
        function m() {}
        function v(e) {
          var n = r.exports.Promise,
            a = void 0 !== n ? n : t.Promise;
          return "function" == typeof a ? new a(e) : (e(m, m), null);
        }
        var g =
            ((l = Math.floor(1e3 / 60)),
            (s = {}),
            (c = 0),
            "function" == typeof requestAnimationFrame &&
            "function" == typeof cancelAnimationFrame
              ? ((i = function (e) {
                  var t = Math.random();
                  return (
                    (s[t] = requestAnimationFrame(function r(n) {
                      c === n || c + l - 1 < n
                        ? ((c = n), delete s[t], e())
                        : (s[t] = requestAnimationFrame(r));
                    })),
                    t
                  );
                }),
                (o = function (e) {
                  s[e] && cancelAnimationFrame(s[e]);
                }))
              : ((i = function (e) {
                  return setTimeout(e, l);
                }),
                (o = function (e) {
                  return clearTimeout(e);
                })),
            { frame: i, cancel: o }),
          y =
            ((f = {}),
            function () {
              if (u) return u;
              if (!n && h) {
                var t = [
                  "var CONFETTI, SIZE = {}, module = {};",
                  "(" + e.toString() + ")(this, module, true, SIZE);",
                  "onmessage = function(msg) {",
                  "  if (msg.data.options) {",
                  "    CONFETTI(msg.data.options).then(function () {",
                  "      if (msg.data.callback) {",
                  "        postMessage({ callback: msg.data.callback });",
                  "      }",
                  "    });",
                  "  } else if (msg.data.reset) {",
                  "    CONFETTI.reset();",
                  "  } else if (msg.data.resize) {",
                  "    SIZE.width = msg.data.resize.width;",
                  "    SIZE.height = msg.data.resize.height;",
                  "  } else if (msg.data.canvas) {",
                  "    SIZE.width = msg.data.canvas.width;",
                  "    SIZE.height = msg.data.canvas.height;",
                  "    CONFETTI = module.exports.create(msg.data.canvas);",
                  "  }",
                  "}",
                ].join("\n");
                try {
                  u = new Worker(URL.createObjectURL(new Blob([t])));
                } catch (e) {
                  return (
                    "function" == typeof console.warn &&
                      console.warn("\uD83C\uDF8A Could not load worker", e),
                    null
                  );
                }
                !(function (e) {
                  function t(t, r) {
                    e.postMessage({ options: t || {}, callback: r });
                  }
                  (e.init = function (t) {
                    var r = t.transferControlToOffscreen();
                    e.postMessage({ canvas: r }, [r]);
                  }),
                    (e.fire = function (r, n, a) {
                      if (d) return t(r, null), d;
                      var i = Math.random().toString(36).slice(2);
                      return (d = v(function (n) {
                        function o(t) {
                          t.data.callback === i &&
                            (delete f[i],
                            e.removeEventListener("message", o),
                            (d = null),
                            a(),
                            n());
                        }
                        e.addEventListener("message", o),
                          t(r, i),
                          (f[i] = o.bind(null, { data: { callback: i } }));
                      }));
                    }),
                    (e.reset = function () {
                      for (var t in (e.postMessage({ reset: !0 }), f))
                        f[t](), delete f[t];
                    });
                })(u);
              }
              return u;
            }),
          b = {
            particleCount: 50,
            angle: 90,
            spread: 45,
            startVelocity: 45,
            decay: 0.9,
            gravity: 1,
            drift: 0,
            ticks: 200,
            x: 0.5,
            y: 0.5,
            shapes: ["square", "circle"],
            zIndex: 100,
            colors: [
              "#26ccff",
              "#a25afd",
              "#ff5e7e",
              "#88ff5a",
              "#fcff42",
              "#ffa62d",
              "#ff36ff",
            ],
            disableForReducedMotion: !1,
            scalar: 1,
          };
        function w(e, t, r) {
          var n;
          return (n = e && null != e[t] ? e[t] : b[t]), r ? r(n) : n;
        }
        function M(e) {
          return e < 0 ? 0 : Math.floor(e);
        }
        function C(e) {
          return parseInt(e, 16);
        }
        function E(e) {
          return e.map(R);
        }
        function R(e) {
          var t = String(e).replace(/[^0-9a-f]/gi, "");
          return (
            t.length < 6 && (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]),
            {
              r: C(t.substring(0, 2)),
              g: C(t.substring(2, 4)),
              b: C(t.substring(4, 6)),
            }
          );
        }
        function _(e) {
          (e.width = document.documentElement.clientWidth),
            (e.height = document.documentElement.clientHeight);
        }
        function x(e) {
          var t = e.getBoundingClientRect();
          (e.width = t.width), (e.height = t.height);
        }
        function k(e, r) {
          var i,
            o = !e,
            l = !!w(r || {}, "resize"),
            s = w(r, "disableForReducedMotion", Boolean),
            c = h && w(r || {}, "useWorker") ? y() : null,
            u = o ? _ : x,
            d = !!e && !!c && !!e.__confetti_initialized,
            f =
              "function" == typeof matchMedia &&
              matchMedia("(prefers-reduced-motion)").matches;
          function p(r) {
            var p,
              h = s || w(r, "disableForReducedMotion", Boolean),
              m = w(r, "zIndex", Number);
            if (h && f)
              return v(function (e) {
                e();
              });
            o && i
              ? (e = i.canvas)
              : o &&
                !e &&
                (((p = document.createElement("canvas")).style.position =
                  "fixed"),
                (p.style.top = "0px"),
                (p.style.left = "0px"),
                (p.style.pointerEvents = "none"),
                (p.style.zIndex = m),
                (e = p),
                document.body.appendChild(e)),
              l && !d && u(e);
            var y = { width: e.width, height: e.height };
            function b() {
              if (c) {
                var t = {
                  getBoundingClientRect: function () {
                    if (!o) return e.getBoundingClientRect();
                  },
                };
                u(t),
                  c.postMessage({
                    resize: { width: t.width, height: t.height },
                  });
                return;
              }
              y.width = y.height = null;
            }
            function C() {
              (i = null),
                l && t.removeEventListener("resize", b),
                o && e && (document.body.removeChild(e), (e = null), (d = !1));
            }
            return (c && !d && c.init(e),
            (d = !0),
            c && (e.__confetti_initialized = !0),
            l && t.addEventListener("resize", b, !1),
            c)
              ? c.fire(r, y, C)
              : (function (t, r, o) {
                  for (
                    var l,
                      s,
                      c,
                      d,
                      f,
                      p,
                      h,
                      m = w(t, "particleCount", M),
                      y = w(t, "angle", Number),
                      b = w(t, "spread", Number),
                      C = w(t, "startVelocity", Number),
                      R = w(t, "decay", Number),
                      _ = w(t, "gravity", Number),
                      x = w(t, "drift", Number),
                      k = w(t, "colors", E),
                      O = w(t, "ticks", Number),
                      T = w(t, "shapes"),
                      L = w(t, "scalar"),
                      S =
                        (((l = w(t, "origin", Object)).x = w(l, "x", Number)),
                        (l.y = w(l, "y", Number)),
                        l),
                      N = m,
                      P = [],
                      F = e.width * S.x,
                      I = e.height * S.y;
                    N--;

                  )
                    P.push(
                      (function (e) {
                        var t = e.angle * (Math.PI / 180),
                          r = e.spread * (Math.PI / 180);
                        return {
                          x: e.x,
                          y: e.y,
                          wobble: 10 * Math.random(),
                          wobbleSpeed: Math.min(
                            0.11,
                            0.1 * Math.random() + 0.05
                          ),
                          velocity:
                            0.5 * e.startVelocity +
                            Math.random() * e.startVelocity,
                          angle2D: -t + (0.5 * r - Math.random() * r),
                          tiltAngle: (0.5 * Math.random() + 0.25) * Math.PI,
                          color: e.color,
                          shape: e.shape,
                          tick: 0,
                          totalTicks: e.ticks,
                          decay: e.decay,
                          drift: e.drift,
                          random: Math.random() + 2,
                          tiltSin: 0,
                          tiltCos: 0,
                          wobbleX: 0,
                          wobbleY: 0,
                          gravity: 3 * e.gravity,
                          ovalScalar: 0.6,
                          scalar: e.scalar,
                        };
                      })({
                        x: F,
                        y: I,
                        angle: y,
                        spread: b,
                        startVelocity: C,
                        color: k[N % k.length],
                        shape:
                          T[Math.floor(Math.random() * (T.length - 0)) + 0],
                        ticks: O,
                        decay: R,
                        gravity: _,
                        drift: x,
                        scalar: L,
                      })
                    );
                  return i
                    ? i.addFettis(P)
                    : ((s = e),
                      (f = P.slice()),
                      (p = s.getContext("2d")),
                      (h = v(function (e) {
                        function t() {
                          (c = d = null),
                            p.clearRect(0, 0, r.width, r.height),
                            o(),
                            e();
                        }
                        (c = g.frame(function e() {
                          n &&
                            !(r.width === a.width && r.height === a.height) &&
                            ((r.width = s.width = a.width),
                            (r.height = s.height = a.height)),
                            r.width ||
                              r.height ||
                              (u(s),
                              (r.width = s.width),
                              (r.height = s.height)),
                            p.clearRect(0, 0, r.width, r.height),
                            (f = f.filter(function (e) {
                              var t, r, n, a, i, o, l, s, c, u, d, f, h;
                              return (
                                (t = p),
                                (r = e),
                                (r.x +=
                                  Math.cos(r.angle2D) * r.velocity + r.drift),
                                (r.y +=
                                  Math.sin(r.angle2D) * r.velocity + r.gravity),
                                (r.wobble += r.wobbleSpeed),
                                (r.velocity *= r.decay),
                                (r.tiltAngle += 0.1),
                                (r.tiltSin = Math.sin(r.tiltAngle)),
                                (r.tiltCos = Math.cos(r.tiltAngle)),
                                (r.random = Math.random() + 2),
                                (r.wobbleX =
                                  r.x + 10 * r.scalar * Math.cos(r.wobble)),
                                (r.wobbleY =
                                  r.y + 10 * r.scalar * Math.sin(r.wobble)),
                                (c = r.tick++ / r.totalTicks),
                                (u = r.x + r.random * r.tiltCos),
                                (d = r.y + r.random * r.tiltSin),
                                (f = r.wobbleX + r.random * r.tiltCos),
                                (h = r.wobbleY + r.random * r.tiltSin),
                                ((t.fillStyle =
                                  "rgba(" +
                                  r.color.r +
                                  ", " +
                                  r.color.g +
                                  ", " +
                                  r.color.b +
                                  ", " +
                                  (1 - c) +
                                  ")"),
                                t.beginPath(),
                                "circle" === r.shape)
                                  ? t.ellipse
                                    ? t.ellipse(
                                        r.x,
                                        r.y,
                                        Math.abs(f - u) * r.ovalScalar,
                                        Math.abs(h - d) * r.ovalScalar,
                                        (Math.PI / 10) * r.wobble,
                                        0,
                                        2 * Math.PI
                                      )
                                    : ((n = r.x),
                                      (a = r.y),
                                      (i = Math.abs(f - u) * r.ovalScalar),
                                      (o = Math.abs(h - d) * r.ovalScalar),
                                      (l = (Math.PI / 10) * r.wobble),
                                      (s = 2 * Math.PI),
                                      t.save(),
                                      t.translate(n, a),
                                      t.rotate(l),
                                      t.scale(i, o),
                                      t.arc(0, 0, 1, 0, s, void 0),
                                      t.restore())
                                  : (t.moveTo(Math.floor(r.x), Math.floor(r.y)),
                                    t.lineTo(
                                      Math.floor(r.wobbleX),
                                      Math.floor(d)
                                    ),
                                    t.lineTo(Math.floor(f), Math.floor(h)),
                                    t.lineTo(
                                      Math.floor(u),
                                      Math.floor(r.wobbleY)
                                    )),
                                t.closePath(),
                                t.fill(),
                                r.tick < r.totalTicks
                              );
                            })).length
                              ? (c = g.frame(e))
                              : t();
                        })),
                          (d = t);
                      })),
                      (i = {
                        addFettis: function (e) {
                          return (f = f.concat(e)), h;
                        },
                        canvas: s,
                        promise: h,
                        reset: function () {
                          c && g.cancel(c), d && d();
                        },
                      }).promise);
                })(r, y, C);
          }
          return (
            (p.reset = function () {
              c && c.reset(), i && i.reset();
            }),
            p
          );
        }
        function O() {
          return p || (p = k(null, { useWorker: !0, resize: !0 })), p;
        }
        (r.exports = function () {
          return O().apply(this, arguments);
        }),
          (r.exports.reset = function () {
            O().reset();
          }),
          (r.exports.create = k);
      })(
        (function () {
          return "undefined" != typeof window
            ? window
            : "undefined" != typeof self
            ? self
            : this || {};
        })(),
        n,
        !1
      ),
        (t.default = n.exports);
      var a = n.exports.create;
    },
    819589: function (e, t, r) {
      "use strict";
      let n, a;
      r.d(t, {
        E: function () {
          return F;
        },
      });
      var i = r(835477),
        o = r(805010),
        l = r(232),
        s = r(827378),
        c = r(70349),
        u = r(207191),
        d = r(196020),
        f = r(943795),
        p = r(273419),
        h = r(642191),
        m = r(185424),
        v = r(211533),
        g = r(147110),
        y = r(59990),
        b = r(544850),
        w = r(839252),
        M = r(717722),
        C = r(238607),
        E = r(273592),
        R = r(621211),
        _ = r(540372),
        x = r(203155),
        k =
          (((n = k || {})[(n.RegisterOption = 0)] = "RegisterOption"),
          (n[(n.UnregisterOption = 1)] = "UnregisterOption"),
          n);
      let O = {
          0(e, t) {
            let r = [
              ...e.options,
              { id: t.id, element: t.element, propsRef: t.propsRef },
            ];
            return (0, o._)((0, i._)({}, e), {
              options: (0, h.z2)(r, (e) => e.element.current),
            });
          },
          1(e, t) {
            let r = e.options.slice(),
              n = e.options.findIndex((e) => e.id === t.id);
            return -1 === n
              ? e
              : (r.splice(n, 1), (0, o._)((0, i._)({}, e), { options: r }));
          },
        },
        T = (0, s.createContext)(null);
      T.displayName = "RadioGroupDataContext";
      let L = (0, s.createContext)(null);
      function S(e, t) {
        return (0, d.E)(t.type, O, e, t);
      }
      L.displayName = "RadioGroupActionsContext";
      let N = (0, c.yV)(function (e, t) {
        let r = (0, u.M)(),
          {
            id: n = "headlessui-radiogroup-".concat(r),
            value: a,
            defaultValue: o,
            name: d,
            onChange: f,
            by: R = (e, t) => e === t,
            disabled: _ = !1,
          } = e,
          k = (0, l._)(e, [
            "id",
            "value",
            "defaultValue",
            "name",
            "onChange",
            "by",
            "disabled",
          ]),
          O = (0, C.z)(
            "string" == typeof R
              ? (e, t) =>
                  (null == e ? void 0 : e[R]) === (null == t ? void 0 : t[R])
              : R
          ),
          [N, P] = (0, s.useReducer)(S, { options: [] }),
          F = N.options,
          [I, z] = (0, m.b)(),
          [A, j] = (0, v.f)(),
          D = (0, s.useRef)(null),
          B = (0, y.T)(D, t),
          [V, G] = (0, E.q)(a, f, o),
          H = (0, s.useMemo)(
            () => F.find((e) => !e.propsRef.current.disabled),
            [F]
          ),
          W = (0, s.useMemo)(
            () => F.some((e) => O(e.propsRef.current.value, V)),
            [F, V]
          ),
          U = (0, C.z)((e) => {
            var t;
            if (_ || O(e, V)) return !1;
            let r =
              null == (t = F.find((t) => O(t.propsRef.current.value, e)))
                ? void 0
                : t.propsRef.current;
            return (null == r || !r.disabled) && (null == G || G(e), !0);
          });
        (0, g.B)({
          container: D.current,
          accept: (e) =>
            "radio" === e.getAttribute("role")
              ? NodeFilter.FILTER_REJECT
              : e.hasAttribute("role")
              ? NodeFilter.FILTER_SKIP
              : NodeFilter.FILTER_ACCEPT,
          walk(e) {
            e.setAttribute("role", "none");
          },
        });
        let Z = (0, C.z)((e) => {
            let t = D.current;
            if (!t) return;
            let r = (0, M.r)(t),
              n = F.filter((e) => !1 === e.propsRef.current.disabled).map(
                (e) => e.element.current
              );
            switch (e.key) {
              case p.R.Enter:
                (0, w.g)(e.currentTarget);
                break;
              case p.R.ArrowLeft:
              case p.R.ArrowUp:
                if (
                  (e.preventDefault(),
                  e.stopPropagation(),
                  (0, h.jA)(n, h.TO.Previous | h.TO.WrapAround) ===
                    h.fE.Success)
                ) {
                  let e = F.find(
                    (e) =>
                      e.element.current ===
                      (null == r ? void 0 : r.activeElement)
                  );
                  e && U(e.propsRef.current.value);
                }
                break;
              case p.R.ArrowRight:
              case p.R.ArrowDown:
                if (
                  (e.preventDefault(),
                  e.stopPropagation(),
                  (0, h.jA)(n, h.TO.Next | h.TO.WrapAround) === h.fE.Success)
                ) {
                  let e = F.find(
                    (e) =>
                      e.element.current ===
                      (null == r ? void 0 : r.activeElement)
                  );
                  e && U(e.propsRef.current.value);
                }
                break;
              case p.R.Space: {
                e.preventDefault(), e.stopPropagation();
                let t = F.find(
                  (e) =>
                    e.element.current === (null == r ? void 0 : r.activeElement)
                );
                t && U(t.propsRef.current.value);
              }
            }
          }),
          q = (0, C.z)(
            (e) => (P((0, i._)({ type: 0 }, e)), () => P({ type: 1, id: e.id }))
          ),
          Y = (0, s.useMemo)(
            () =>
              (0, i._)(
                {
                  value: V,
                  firstOption: H,
                  containsCheckedOption: W,
                  disabled: _,
                  compare: O,
                },
                N
              ),
            [V, H, W, _, O, N]
          ),
          X = (0, s.useMemo)(() => ({ registerOption: q, change: U }), [q, U]),
          J = (0, s.useMemo)(() => ({ value: V }), [V]),
          K = (0, s.useRef)(null),
          Q = (0, x.G)();
        return (
          (0, s.useEffect)(() => {
            K.current &&
              void 0 !== o &&
              Q.addEventListener(K.current, "reset", () => {
                U(o);
              });
          }, [K, U]),
          s.createElement(
            j,
            { name: "RadioGroup.Description" },
            s.createElement(
              z,
              { name: "RadioGroup.Label" },
              s.createElement(
                L.Provider,
                { value: X },
                s.createElement(
                  T.Provider,
                  { value: Y },
                  null != d &&
                    null != V &&
                    (0, w.t)({ [d]: V }).map((e, t) => {
                      let [r, n] = e;
                      return s.createElement(
                        b._,
                        (0, i._)(
                          {
                            features: b.A.Hidden,
                            ref:
                              0 === t
                                ? (e) => {
                                    var t;
                                    K.current =
                                      null !=
                                      (t =
                                        null == e ? void 0 : e.closest("form"))
                                        ? t
                                        : null;
                                  }
                                : void 0,
                          },
                          (0, c.oA)({
                            key: r,
                            as: "input",
                            type: "radio",
                            checked: null != n,
                            hidden: !0,
                            readOnly: !0,
                            name: r,
                            value: n,
                          })
                        )
                      );
                    }),
                  (0, c.sY)({
                    ourProps: {
                      ref: B,
                      id: n,
                      role: "radiogroup",
                      "aria-labelledby": I,
                      "aria-describedby": A,
                      onKeyDown: Z,
                    },
                    theirProps: k,
                    slot: J,
                    defaultTag: "div",
                    name: "RadioGroup",
                  })
                )
              )
            )
          )
        );
      });
      var P =
        (((a = P || {})[(a.Empty = 1)] = "Empty"),
        (a[(a.Active = 2)] = "Active"),
        a);
      let F = Object.assign(N, {
        Option: (0, c.yV)(function (e, t) {
          var r;
          let n = (0, u.M)(),
            {
              id: a = "headlessui-radiogroup-option-".concat(n),
              value: i,
              disabled: o = !1,
            } = e,
            d = (0, l._)(e, ["id", "value", "disabled"]),
            p = (0, s.useRef)(null),
            h = (0, y.T)(p, t),
            [g, b] = (0, m.b)(),
            [w, M] = (0, v.f)(),
            {
              addFlag: E,
              removeFlag: x,
              hasFlag: k,
            } = (function () {
              let e =
                  arguments.length > 0 && void 0 !== arguments[0]
                    ? arguments[0]
                    : 0,
                [t, r] = (0, s.useState)(e);
              return {
                addFlag: (0, s.useCallback)((e) => r((t) => t | e), [t]),
                hasFlag: (0, s.useCallback)((e) => !!(t & e), [t]),
                removeFlag: (0, s.useCallback)((e) => r((t) => t & ~e), [r]),
                toggleFlag: (0, s.useCallback)((e) => r((t) => t ^ e), [r]),
              };
            })(1),
            O = (0, _.E)({ value: i, disabled: o }),
            S = (function e(t) {
              let r = (0, s.useContext)(T);
              if (null === r) {
                let r = Error(
                  "<".concat(
                    t,
                    " /> is missing a parent <RadioGroup /> component."
                  )
                );
                throw (
                  (Error.captureStackTrace && Error.captureStackTrace(r, e), r)
                );
              }
              return r;
            })("RadioGroup.Option"),
            N = (function e(t) {
              let r = (0, s.useContext)(L);
              if (null === r) {
                let r = Error(
                  "<".concat(
                    t,
                    " /> is missing a parent <RadioGroup /> component."
                  )
                );
                throw (
                  (Error.captureStackTrace && Error.captureStackTrace(r, e), r)
                );
              }
              return r;
            })("RadioGroup.Option");
          (0,
          f.e)(() => N.registerOption({ id: a, element: p, propsRef: O }), [a, N, p, e]);
          let P = (0, C.z)((e) => {
              var t;
              if ((0, R.P)(e.currentTarget)) return e.preventDefault();
              N.change(i) && (E(2), null == (t = p.current) || t.focus());
            }),
            F = (0, C.z)((e) => {
              if ((0, R.P)(e.currentTarget)) return e.preventDefault();
              E(2);
            }),
            I = (0, C.z)(() => x(2)),
            z = (null == (r = S.firstOption) ? void 0 : r.id) === a,
            A = S.disabled || o,
            j = S.compare(S.value, i),
            D = {
              ref: h,
              id: a,
              role: "radio",
              "aria-checked": j ? "true" : "false",
              "aria-labelledby": g,
              "aria-describedby": w,
              "aria-disabled": !!A || void 0,
              tabIndex: A ? -1 : j || (!S.containsCheckedOption && z) ? 0 : -1,
              onClick: A ? void 0 : P,
              onFocus: A ? void 0 : F,
              onBlur: A ? void 0 : I,
            },
            B = (0, s.useMemo)(
              () => ({ checked: j, disabled: A, active: k(2) }),
              [j, A, k]
            );
          return s.createElement(
            M,
            { name: "RadioGroup.Description" },
            s.createElement(
              b,
              { name: "RadioGroup.Label" },
              (0, c.sY)({
                ourProps: D,
                theirProps: d,
                slot: B,
                defaultTag: "div",
                name: "RadioGroup.Option",
              })
            )
          );
        }),
        Label: m._,
        Description: v.d,
      });
    },
    810679: function (e, t, r) {
      "use strict";
      var n = r(827378);
      t.Z = function (e) {
        return n.createElement(
          "svg",
          Object.assign(
            {
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor",
              "aria-hidden": "true",
            },
            e
          ),
          n.createElement("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: 2,
            d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
          })
        );
      };
    },
    993826: function (e, t, r) {
      "use strict";
      var n = r(827378);
      t.Z = function (e) {
        return n.createElement(
          "svg",
          Object.assign(
            {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 20 20",
              fill: "currentColor",
              "aria-hidden": "true",
            },
            e
          ),
          n.createElement("path", {
            d: "M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z",
          }),
          n.createElement("path", {
            d: "M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z",
          })
        );
      };
    },
    764908: function (e, t, r) {
      "use strict";
      var n = r(827378);
      t.Z = function (e) {
        return n.createElement(
          "svg",
          Object.assign(
            {
              xmlns: "http://www.w3.org/2000/svg",
              viewBox: "0 0 20 20",
              fill: "currentColor",
              "aria-hidden": "true",
            },
            e
          ),
          n.createElement("path", {
            d: "M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z",
          }),
          n.createElement("path", {
            d: "M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z",
          })
        );
      };
    },
  },
]);
