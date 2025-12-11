"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [29307],
  {
    662921: function (e, n, t) {
      t.d(n, {
        F: function () {
          return u;
        },
        e: function () {
          return i;
        },
      });
      var r = t(827378);
      function o(e, n) {
        if ("function" == typeof e) return e(n);
        null != e && (e.current = n);
      }
      function u(...e) {
        return (n) => {
          let t = !1,
            r = e.map((e) => {
              let r = o(e, n);
              return t || "function" != typeof r || (t = !0), r;
            });
          if (t)
            return () => {
              for (let n = 0; n < r.length; n++) {
                let t = r[n];
                "function" == typeof t ? t() : o(e[n], null);
              }
            };
        };
      }
      function i(...e) {
        return r.useCallback(u(...e), e);
      }
    },
    154315: function (e, n, t) {
      t.d(n, {
        A4: function () {
          return f;
        },
        Z8: function () {
          return i;
        },
        g7: function () {
          return l;
        },
        sA: function () {
          return c;
        },
      });
      var r = t(827378),
        o = t(662921),
        u = t(824246);
      function i(e) {
        let n = (function (e) {
            let n = r.forwardRef((e, n) => {
              let { children: t, ...u } = e;
              if (r.isValidElement(t)) {
                let e, i;
                let l =
                    (e = Object.getOwnPropertyDescriptor(
                      t.props,
                      "ref"
                    )?.get) &&
                    "isReactWarning" in e &&
                    e.isReactWarning
                      ? t.ref
                      : (e = Object.getOwnPropertyDescriptor(t, "ref")?.get) &&
                        "isReactWarning" in e &&
                        e.isReactWarning
                      ? t.props.ref
                      : t.props.ref || t.ref,
                  a = (function (e, n) {
                    let t = { ...n };
                    for (let r in n) {
                      let o = e[r],
                        u = n[r];
                      /^on[A-Z]/.test(r)
                        ? o && u
                          ? (t[r] = (...e) => {
                              let n = u(...e);
                              return o(...e), n;
                            })
                          : o && (t[r] = o)
                        : "style" === r
                        ? (t[r] = { ...o, ...u })
                        : "className" === r &&
                          (t[r] = [o, u].filter(Boolean).join(" "));
                    }
                    return { ...e, ...t };
                  })(u, t.props);
                return (
                  t.type !== r.Fragment && (a.ref = n ? (0, o.F)(n, l) : l),
                  r.cloneElement(t, a)
                );
              }
              return r.Children.count(t) > 1 ? r.Children.only(null) : null;
            });
            return (n.displayName = `${e}.SlotClone`), n;
          })(e),
          t = r.forwardRef((e, t) => {
            let { children: o, ...i } = e,
              l = r.Children.toArray(o),
              a = l.find(s);
            if (a) {
              let e = a.props.children,
                o = l.map((n) =>
                  n !== a
                    ? n
                    : r.Children.count(e) > 1
                    ? r.Children.only(null)
                    : r.isValidElement(e)
                    ? e.props.children
                    : null
                );
              return (0, u.jsx)(n, {
                ...i,
                ref: t,
                children: r.isValidElement(e)
                  ? r.cloneElement(e, void 0, o)
                  : null,
              });
            }
            return (0, u.jsx)(n, { ...i, ref: t, children: o });
          });
        return (t.displayName = `${e}.Slot`), t;
      }
      var l = i("Slot"),
        a = Symbol("radix.slottable");
      function c(e) {
        let n = ({ children: e }) => (0, u.jsx)(u.Fragment, { children: e });
        return (n.displayName = `${e}.Slottable`), (n.__radixId = a), n;
      }
      var f = c("Slottable");
      function s(e) {
        return (
          r.isValidElement(e) &&
          "function" == typeof e.type &&
          "__radixId" in e.type &&
          e.type.__radixId === a
        );
      }
    },
    412430: function (e, n, t) {
      t.d(n, {
        j: function () {
          return i;
        },
      });
      var r = t(40624);
      let o = (e) => ("boolean" == typeof e ? `${e}` : 0 === e ? "0" : e),
        u = r.W,
        i = (e, n) => (t) => {
          var r;
          if ((null == n ? void 0 : n.variants) == null)
            return u(
              e,
              null == t ? void 0 : t.class,
              null == t ? void 0 : t.className
            );
          let { variants: i, defaultVariants: l } = n,
            a = Object.keys(i).map((e) => {
              let n = null == t ? void 0 : t[e],
                r = null == l ? void 0 : l[e];
              if (null === n) return null;
              let u = o(n) || o(r);
              return i[e][u];
            }),
            c =
              t &&
              Object.entries(t).reduce((e, n) => {
                let [t, r] = n;
                return void 0 === r || (e[t] = r), e;
              }, {});
          return u(
            e,
            a,
            null == n
              ? void 0
              : null === (r = n.compoundVariants) || void 0 === r
              ? void 0
              : r.reduce((e, n) => {
                  let { class: t, className: r, ...o } = n;
                  return Object.entries(o).every((e) => {
                    let [n, t] = e;
                    return Array.isArray(t)
                      ? t.includes({ ...l, ...c }[n])
                      : { ...l, ...c }[n] === t;
                  })
                    ? [...e, t, r]
                    : e;
                }, []),
            null == t ? void 0 : t.class,
            null == t ? void 0 : t.className
          );
        };
    },
    273419: function (e, n, t) {
      let r;
      t.d(n, {
        R: function () {
          return o;
        },
      });
      var o =
        (((r = o || {}).Space = " "),
        (r.Enter = "Enter"),
        (r.Escape = "Escape"),
        (r.Backspace = "Backspace"),
        (r.Delete = "Delete"),
        (r.ArrowLeft = "ArrowLeft"),
        (r.ArrowUp = "ArrowUp"),
        (r.ArrowRight = "ArrowRight"),
        (r.ArrowDown = "ArrowDown"),
        (r.Home = "Home"),
        (r.End = "End"),
        (r.PageUp = "PageUp"),
        (r.PageDown = "PageDown"),
        (r.Tab = "Tab"),
        r);
    },
    203155: function (e, n, t) {
      t.d(n, {
        G: function () {
          return u;
        },
      });
      var r = t(827378),
        o = t(746156);
      function u() {
        let [e] = (0, r.useState)(o.k);
        return (0, r.useEffect)(() => () => e.dispose(), [e]), e;
      }
    },
    238607: function (e, n, t) {
      t.d(n, {
        z: function () {
          return u;
        },
      });
      var r = t(827378),
        o = t(540372);
      let u = function (e) {
        let n = (0, o.E)(e);
        return r.useCallback(
          function () {
            for (var e = arguments.length, t = Array(e), r = 0; r < e; r++)
              t[r] = arguments[r];
            return n.current(...t);
          },
          [n]
        );
      };
    },
    207191: function (e, n, t) {
      t.d(n, {
        M: function () {
          return c;
        },
      });
      var r,
        o = t(827378),
        u = t(943795),
        i = t(860702);
      let l = 0;
      function a() {
        return ++l;
      }
      let c =
        null != (r = o.useId)
          ? r
          : function () {
              let e = (0, i.H)(),
                [n, t] = o.useState(e ? a : null);
              return (
                (0, u.e)(() => {
                  null === n && t(a());
                }, [n]),
                null != n ? "" + n : void 0
              );
            };
    },
    943795: function (e, n, t) {
      t.d(n, {
        e: function () {
          return o;
        },
      });
      var r = t(827378);
      let o = t(602826).s ? r.useEffect : r.useLayoutEffect;
    },
    540372: function (e, n, t) {
      t.d(n, {
        E: function () {
          return u;
        },
      });
      var r = t(827378),
        o = t(943795);
      function u(e) {
        let n = (0, r.useRef)(e);
        return (
          (0, o.e)(() => {
            n.current = e;
          }, [e]),
          n
        );
      }
    },
    346720: function (e, n, t) {
      t.d(n, {
        O: function () {
          return l;
        },
      });
      var r = t(827378),
        o = t(642191),
        u = t(540372);
      function i(e, n, t) {
        let o = (0, u.E)(n);
        (0, r.useEffect)(() => {
          function n(e) {
            o.current(e);
          }
          return (
            document.addEventListener(e, n, t),
            () => document.removeEventListener(e, n, t)
          );
        }, [e, t]);
      }
      function l(e, n) {
        let t =
            !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
          u = (0, r.useRef)(!1);
        function l(t, r) {
          if (!u.current || t.defaultPrevented) return;
          let i = (function e(n) {
              return "function" == typeof n
                ? e(n())
                : Array.isArray(n) || n instanceof Set
                ? n
                : [n];
            })(e),
            l = r(t);
          if (null !== l && l.getRootNode().contains(l)) {
            for (let e of i) {
              if (null === e) continue;
              let n = e instanceof HTMLElement ? e : e.current;
              if (
                (null != n && n.contains(l)) ||
                (t.composed && t.composedPath().includes(n))
              )
                return;
            }
            return (
              (0, o.sP)(l, o.tJ.Loose) ||
                -1 === l.tabIndex ||
                t.preventDefault(),
              n(t, l)
            );
          }
        }
        (0, r.useEffect)(() => {
          requestAnimationFrame(() => {
            u.current = t;
          });
        }, [t]);
        let a = (0, r.useRef)(null);
        i(
          "mousedown",
          (e) => {
            var n, t;
            u.current &&
              (a.current =
                (null == (t = null == (n = e.composedPath) ? void 0 : n.call(e))
                  ? void 0
                  : t[0]) || e.target);
          },
          !0
        ),
          i(
            "click",
            (e) => {
              a.current && (l(e, () => a.current), (a.current = null));
            },
            !0
          ),
          i(
            "blur",
            (e) =>
              l(e, () =>
                window.document.activeElement instanceof HTMLIFrameElement
                  ? window.document.activeElement
                  : null
              ),
            !0
          );
      }
    },
    860702: function (e, n, t) {
      t.d(n, {
        H: function () {
          return u;
        },
      });
      var r = t(827378);
      let o = { serverHandoffComplete: !1 };
      function u() {
        let [e, n] = (0, r.useState)(o.serverHandoffComplete);
        return (
          (0, r.useEffect)(() => {
            !0 !== e && n(!0);
          }, [e]),
          (0, r.useEffect)(() => {
            !1 === o.serverHandoffComplete && (o.serverHandoffComplete = !0);
          }, []),
          e
        );
      }
    },
    59990: function (e, n, t) {
      t.d(n, {
        T: function () {
          return l;
        },
        h: function () {
          return i;
        },
      });
      var r = t(827378),
        o = t(238607);
      let u = Symbol();
      function i(e) {
        let n =
          !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
        return Object.assign(e, { [u]: n });
      }
      function l() {
        for (var e = arguments.length, n = Array(e), t = 0; t < e; t++)
          n[t] = arguments[t];
        let i = (0, r.useRef)(n);
        (0, r.useEffect)(() => {
          i.current = n;
        }, [n]);
        let l = (0, o.z)((e) => {
          for (let n of i.current)
            null != n && ("function" == typeof n ? n(e) : (n.current = e));
        });
        return n.every((e) => null == e || (null == e ? void 0 : e[u]))
          ? void 0
          : l;
      }
    },
    38290: function (e, n, t) {
      t.d(n, {
        q: function () {
          return u;
        },
      });
      var r = t(827378),
        o = t(238607);
      function u(e, n) {
        let t = (0, r.useRef)([]),
          u = (0, o.z)(e);
        (0, r.useEffect)(() => {
          let e = [...t.current];
          for (let [r, o] of n.entries())
            if (t.current[r] !== o) {
              let r = u(n, e);
              return (t.current = n), r;
            }
        }, [u, ...n]);
      }
    },
    544850: function (e, n, t) {
      let r;
      t.d(n, {
        A: function () {
          return l;
        },
        _: function () {
          return a;
        },
      });
      var o = t(835477),
        u = t(232),
        i = t(70349),
        l =
          (((r = l || {})[(r.None = 1)] = "None"),
          (r[(r.Focusable = 2)] = "Focusable"),
          (r[(r.Hidden = 4)] = "Hidden"),
          r);
      let a = (0, i.yV)(function (e, n) {
        let { features: t = 1 } = e,
          r = (0, u._)(e, ["features"]),
          l = {
            ref: n,
            "aria-hidden": (2 & t) == 2 || void 0,
            style: (0, o._)(
              {
                position: "fixed",
                top: 1,
                left: 1,
                width: 1,
                height: 0,
                padding: 0,
                margin: -1,
                overflow: "hidden",
                clip: "rect(0, 0, 0, 0)",
                whiteSpace: "nowrap",
                borderWidth: "0",
              },
              (4 & t) == 4 && (2 & t) != 2 && { display: "none" }
            ),
          };
        return (0,
        i.sY)({ ourProps: l, theirProps: r, slot: {}, defaultTag: "div", name: "Hidden" });
      });
    },
    862267: function (e, n, t) {
      let r;
      t.d(n, {
        ZM: function () {
          return i;
        },
        oJ: function () {
          return l;
        },
        up: function () {
          return a;
        },
      });
      var o = t(827378);
      let u = (0, o.createContext)(null);
      u.displayName = "OpenClosedContext";
      var i =
        (((r = i || {})[(r.Open = 0)] = "Open"),
        (r[(r.Closed = 1)] = "Closed"),
        r);
      function l() {
        return (0, o.useContext)(u);
      }
      function a(e) {
        let { value: n, children: t } = e;
        return o.createElement(u.Provider, { value: n }, t);
      }
    },
    621211: function (e, n, t) {
      function r(e) {
        let n = e.parentElement,
          t = null;
        for (; n && !(n instanceof HTMLFieldSetElement); )
          n instanceof HTMLLegendElement && (t = n), (n = n.parentElement);
        let r = (null == n ? void 0 : n.getAttribute("disabled")) === "";
        return (
          !(
            r &&
            (function (e) {
              if (!e) return !1;
              let n = e.previousElementSibling;
              for (; null !== n; ) {
                if (n instanceof HTMLLegendElement) return !1;
                n = n.previousElementSibling;
              }
              return !0;
            })(t)
          ) && r
        );
      }
      t.d(n, {
        P: function () {
          return r;
        },
      });
    },
    746156: function (e, n, t) {
      t.d(n, {
        k: function () {
          return o;
        },
      });
      var r = t(243873);
      function o() {
        let e = [],
          n = [],
          t = {
            enqueue(e) {
              n.push(e);
            },
            addEventListener: (e, n, r, o) => (
              e.addEventListener(n, r, o),
              t.add(() => e.removeEventListener(n, r, o))
            ),
            requestAnimationFrame() {
              for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
                n[r] = arguments[r];
              let o = requestAnimationFrame(...n);
              return t.add(() => cancelAnimationFrame(o));
            },
            nextFrame() {
              for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
                n[r] = arguments[r];
              return t.requestAnimationFrame(() =>
                t.requestAnimationFrame(...n)
              );
            },
            setTimeout() {
              for (var e = arguments.length, n = Array(e), r = 0; r < e; r++)
                n[r] = arguments[r];
              let o = setTimeout(...n);
              return t.add(() => clearTimeout(o));
            },
            microTask() {
              for (var e = arguments.length, n = Array(e), o = 0; o < e; o++)
                n[o] = arguments[o];
              let u = { current: !0 };
              return (
                (0, r.Y)(() => {
                  u.current && n[0]();
                }),
                t.add(() => {
                  u.current = !1;
                })
              );
            },
            add: (n) => (
              e.push(n),
              () => {
                let t = e.indexOf(n);
                if (t >= 0) {
                  let [n] = e.splice(t, 1);
                  n();
                }
              }
            ),
            dispose() {
              for (let n of e.splice(0)) n();
            },
            async workQueue() {
              for (let e of n.splice(0)) await e();
            },
          };
        return t;
      }
    },
    642191: function (e, n, t) {
      let r, o, u, i;
      t.d(n, {
        C5: function () {
          return E;
        },
        EO: function () {
          return b;
        },
        GO: function () {
          return m;
        },
        TO: function () {
          return s;
        },
        fE: function () {
          return d;
        },
        jA: function () {
          return w;
        },
        sP: function () {
          return h;
        },
        tJ: function () {
          return p;
        },
        wI: function () {
          return g;
        },
        z2: function () {
          return y;
        },
      });
      var l = t(746156),
        a = t(196020),
        c = t(717722);
      let f = [
        "[contentEditable=true]",
        "[tabindex]",
        "a[href]",
        "area[href]",
        "button:not([disabled])",
        "iframe",
        "input:not([disabled])",
        "select:not([disabled])",
        "textarea:not([disabled])",
      ]
        .map((e) => "".concat(e, ":not([tabindex='-1'])"))
        .join(",");
      var s =
          (((r = s || {})[(r.First = 1)] = "First"),
          (r[(r.Previous = 2)] = "Previous"),
          (r[(r.Next = 4)] = "Next"),
          (r[(r.Last = 8)] = "Last"),
          (r[(r.WrapAround = 16)] = "WrapAround"),
          (r[(r.NoScroll = 32)] = "NoScroll"),
          r),
        d =
          (((o = d || {})[(o.Error = 0)] = "Error"),
          (o[(o.Overflow = 1)] = "Overflow"),
          (o[(o.Success = 2)] = "Success"),
          (o[(o.Underflow = 3)] = "Underflow"),
          o),
        v =
          (((u = v || {})[(u.Previous = -1)] = "Previous"),
          (u[(u.Next = 1)] = "Next"),
          u);
      function m() {
        let e =
          arguments.length > 0 && void 0 !== arguments[0]
            ? arguments[0]
            : document.body;
        return null == e
          ? []
          : Array.from(e.querySelectorAll(f)).sort((e, n) =>
              Math.sign(
                (e.tabIndex || Number.MAX_SAFE_INTEGER) -
                  (n.tabIndex || Number.MAX_SAFE_INTEGER)
              )
            );
      }
      var p =
        (((i = p || {})[(i.Strict = 0)] = "Strict"),
        (i[(i.Loose = 1)] = "Loose"),
        i);
      function h(e) {
        var n;
        let t =
          arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (
          e !== (null == (n = (0, c.r)(e)) ? void 0 : n.body) &&
          (0, a.E)(t, {
            0: () => e.matches(f),
            1() {
              let n = e;
              for (; null !== n; ) {
                if (n.matches(f)) return !0;
                n = n.parentElement;
              }
              return !1;
            },
          })
        );
      }
      function g(e) {
        let n = (0, c.r)(e);
        (0, l.k)().nextFrame(() => {
          n && !h(n.activeElement, 0) && E(e);
        });
      }
      function E(e) {
        null == e || e.focus({ preventScroll: !0 });
      }
      function y(e) {
        let n =
          arguments.length > 1 && void 0 !== arguments[1]
            ? arguments[1]
            : (e) => e;
        return e.slice().sort((e, t) => {
          let r = n(e),
            o = n(t);
          if (null === r || null === o) return 0;
          let u = r.compareDocumentPosition(o);
          return u & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : u & Node.DOCUMENT_POSITION_PRECEDING
            ? 1
            : 0;
        });
      }
      function b(e, n) {
        return w(m(), n, { relativeTo: e });
      }
      function w(e, n) {
        var t, r, o;
        let {
            sorted: u = !0,
            relativeTo: i = null,
            skipElements: l = [],
          } = arguments.length > 2 && void 0 !== arguments[2]
            ? arguments[2]
            : {},
          a = Array.isArray(e)
            ? e.length > 0
              ? e[0].ownerDocument
              : document
            : e.ownerDocument,
          c = Array.isArray(e) ? (u ? y(e) : e) : m(e);
        l.length > 0 && (c = c.filter((e) => !l.includes(e))),
          (i = null != i ? i : a.activeElement);
        let f = (() => {
            if (5 & n) return 1;
            if (10 & n) return -1;
            throw Error(
              "Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last"
            );
          })(),
          s = (() => {
            if (1 & n) return 0;
            if (2 & n) return Math.max(0, c.indexOf(i)) - 1;
            if (4 & n) return Math.max(0, c.indexOf(i)) + 1;
            if (8 & n) return c.length - 1;
            throw Error(
              "Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last"
            );
          })(),
          d = 32 & n ? { preventScroll: !0 } : {},
          v = 0,
          p = c.length,
          h;
        do {
          if (v >= p || v + p <= 0) return 0;
          let e = s + v;
          if (16 & n) e = (e + p) % p;
          else {
            if (e < 0) return 3;
            if (e >= p) return 1;
          }
          null == (h = c[e]) || h.focus(d), (v += f);
        } while (h !== a.activeElement);
        return (
          6 & n &&
            null !=
              (o =
                null == (r = null == (t = h) ? void 0 : t.matches)
                  ? void 0
                  : r.call(t, "textarea,input")) &&
            o &&
            h.select(),
          h.hasAttribute("tabindex") || h.setAttribute("tabindex", "0"),
          2
        );
      }
    },
    196020: function (e, n, t) {
      t.d(n, {
        E: function () {
          return r;
        },
      });
      function r(e, n) {
        for (
          var t = arguments.length, o = Array(t > 2 ? t - 2 : 0), u = 2;
          u < t;
          u++
        )
          o[u - 2] = arguments[u];
        if (e in n) {
          let t = n[e];
          return "function" == typeof t ? t(...o) : t;
        }
        let i = Error(
          'Tried to handle "'
            .concat(
              e,
              '" but there is no handler defined. Only defined handlers are: '
            )
            .concat(
              Object.keys(n)
                .map((e) => '"'.concat(e, '"'))
                .join(", "),
              "."
            )
        );
        throw (Error.captureStackTrace && Error.captureStackTrace(i, r), i);
      }
    },
    243873: function (e, n, t) {
      t.d(n, {
        Y: function () {
          return r;
        },
      });
      function r(e) {
        "function" == typeof queueMicrotask
          ? queueMicrotask(e)
          : Promise.resolve()
              .then(e)
              .catch((e) =>
                setTimeout(() => {
                  throw e;
                })
              );
      }
    },
    717722: function (e, n, t) {
      t.d(n, {
        r: function () {
          return o;
        },
      });
      var r = t(602826);
      function o(e) {
        return r.s
          ? null
          : e instanceof Node
          ? e.ownerDocument
          : null != e &&
            e.hasOwnProperty("current") &&
            e.current instanceof Node
          ? e.current.ownerDocument
          : document;
      }
    },
    70349: function (e, n, t) {
      let r, o;
      t.d(n, {
        AN: function () {
          return f;
        },
        l4: function () {
          return s;
        },
        oA: function () {
          return h;
        },
        sY: function () {
          return d;
        },
        yV: function () {
          return p;
        },
      });
      var u = t(835477),
        i = t(805010),
        l = t(232),
        a = t(827378),
        c = t(196020),
        f =
          (((r = f || {})[(r.None = 0)] = "None"),
          (r[(r.RenderStrategy = 1)] = "RenderStrategy"),
          (r[(r.Static = 2)] = "Static"),
          r),
        s =
          (((o = s || {})[(o.Unmount = 0)] = "Unmount"),
          (o[(o.Hidden = 1)] = "Hidden"),
          o);
      function d(e) {
        let {
            ourProps: n,
            theirProps: t,
            slot: r,
            defaultTag: o,
            features: a,
            visible: f = !0,
            name: s,
          } = e,
          d = m(t, n);
        if (f) return v(d, r, o, s);
        let p = null != a ? a : 0;
        if (2 & p) {
          let { static: e = !1 } = d,
            n = (0, l._)(d, ["static"]);
          if (e) return v(n, r, o, s);
        }
        if (1 & p) {
          let { unmount: e = !0 } = d,
            n = (0, l._)(d, ["unmount"]);
          return (0, c.E)(e ? 0 : 1, {
            0: () => null,
            1: () =>
              v(
                (0, i._)((0, u._)({}, n), {
                  hidden: !0,
                  style: { display: "none" },
                }),
                r,
                o,
                s
              ),
          });
        }
        return v(d, r, o, s);
      }
      function v(e) {
        let n =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          t = arguments.length > 2 ? arguments[2] : void 0,
          r = arguments.length > 3 ? arguments[3] : void 0,
          o = g(e, ["unmount", "static"]),
          { as: u = t, children: i, refName: c = "ref" } = o,
          f = (0, l._)(o, ["as", "children", "refName"]),
          s = void 0 !== e.ref ? { [c]: e.ref } : {},
          d = "function" == typeof i ? i(n) : i;
        f.className &&
          "function" == typeof f.className &&
          (f.className = f.className(n));
        let v = {};
        if (n) {
          let e = !1,
            t = [];
          for (let [r, o] of Object.entries(n))
            "boolean" == typeof o && (e = !0), !0 === o && t.push(r);
          e && (v["data-headlessui-state"] = t.join(" "));
        }
        if (u === a.Fragment && Object.keys(h(f)).length > 0) {
          if (!(0, a.isValidElement)(d) || (Array.isArray(d) && d.length > 1))
            throw Error(
              [
                'Passing props on "Fragment"!',
                "",
                "The current component <".concat(
                  r,
                  ' /> is rendering a "Fragment".'
                ),
                "However we need to passthrough the following props:",
                Object.keys(f)
                  .map((e) => "  - ".concat(e))
                  .join("\n"),
                "",
                "You can apply a few solutions:",
                [
                  'Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',
                  "Render a single element as the child so that we can forward the props onto that element.",
                ]
                  .map((e) => "  - ".concat(e))
                  .join("\n"),
              ].join("\n")
            );
          return (0, a.cloneElement)(
            d,
            Object.assign(
              {},
              m(d.props, h(g(f, ["ref"]))),
              v,
              s,
              (function () {
                for (var e = arguments.length, n = Array(e), t = 0; t < e; t++)
                  n[t] = arguments[t];
                return {
                  ref: n.every((e) => null == e)
                    ? void 0
                    : (e) => {
                        for (let t of n)
                          null != t &&
                            ("function" == typeof t ? t(e) : (t.current = e));
                      },
                };
              })(d.ref, s.ref)
            )
          );
        }
        return (0, a.createElement)(
          u,
          Object.assign(
            {},
            g(f, ["ref"]),
            u !== a.Fragment && s,
            u !== a.Fragment && v
          ),
          d
        );
      }
      function m() {
        for (var e = arguments.length, n = Array(e), t = 0; t < e; t++)
          n[t] = arguments[t];
        if (0 === n.length) return {};
        if (1 === n.length) return n[0];
        let r = {},
          o = {};
        for (let e of n)
          for (let n in e)
            n.startsWith("on") && "function" == typeof e[n]
              ? (null != o[n] || (o[n] = []), o[n].push(e[n]))
              : (r[n] = e[n]);
        if (r.disabled || r["aria-disabled"])
          return Object.assign(
            r,
            Object.fromEntries(Object.keys(o).map((e) => [e, void 0]))
          );
        for (let e in o)
          Object.assign(r, {
            [e](n) {
              for (
                var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), u = 1;
                u < t;
                u++
              )
                r[u - 1] = arguments[u];
              for (let t of o[e]) {
                if (
                  (n instanceof Event ||
                    (null == n ? void 0 : n.nativeEvent) instanceof Event) &&
                  n.defaultPrevented
                )
                  return;
                t(n, ...r);
              }
            },
          });
        return r;
      }
      function p(e) {
        var n;
        return Object.assign((0, a.forwardRef)(e), {
          displayName: null != (n = e.displayName) ? n : e.name,
        });
      }
      function h(e) {
        let n = Object.assign({}, e);
        for (let e in n) void 0 === n[e] && delete n[e];
        return n;
      }
      function g(e) {
        let n =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          t = Object.assign({}, e);
        for (let e of n) e in t && delete t[e];
        return t;
      }
    },
    602826: function (e, n, t) {
      t.d(n, {
        s: function () {
          return r;
        },
      });
      let r = "undefined" == typeof document;
    },
    351765: function (e, n, t) {
      var r = t(827378);
      n.Z = function (e) {
        return r.createElement(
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
          r.createElement("path", { d: "M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" }),
          r.createElement("path", {
            d: "M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM15 11h2a1 1 0 110 2h-2v-2z",
          })
        );
      };
    },
    391944: function (e, n, t) {
      var r = t(827378);
      n.Z = function (e) {
        return r.createElement(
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
          r.createElement("path", {
            fillRule: "evenodd",
            d: "M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z",
            clipRule: "evenodd",
          })
        );
      };
    },
  },
]);
