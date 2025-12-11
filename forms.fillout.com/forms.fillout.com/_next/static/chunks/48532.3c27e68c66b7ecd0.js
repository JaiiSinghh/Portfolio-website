(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [48532],
  {
    144264: function (e, t, n) {
      !(function (e, t) {
        "use strict";
        function n(e, t) {
          var n = Object.keys(e);
          if (Object.getOwnPropertySymbols) {
            var r = Object.getOwnPropertySymbols(e);
            t &&
              (r = r.filter(function (t) {
                return Object.getOwnPropertyDescriptor(e, t).enumerable;
              })),
              n.push.apply(n, r);
          }
          return n;
        }
        function r(e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = null != arguments[t] ? arguments[t] : {};
            t % 2
              ? n(Object(r), !0).forEach(function (t) {
                  u(e, t, r[t]);
                })
              : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
              : n(Object(r)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(r, t)
                  );
                });
          }
          return e;
        }
        function o(e) {
          return (o =
            "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
              ? function (e) {
                  return typeof e;
                }
              : function (e) {
                  return e &&
                    "function" == typeof Symbol &&
                    e.constructor === Symbol &&
                    e !== Symbol.prototype
                    ? "symbol"
                    : typeof e;
                })(e);
        }
        function u(e, t, n) {
          return (
            t in e
              ? Object.defineProperty(e, t, {
                  value: n,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (e[t] = n),
            e
          );
        }
        function c(e, t) {
          return (
            (function (e) {
              if (Array.isArray(e)) return e;
            })(e) ||
            (function (e, t) {
              var n,
                r,
                o =
                  e &&
                  (("undefined" != typeof Symbol && e[Symbol.iterator]) ||
                    e["@@iterator"]);
              if (null != o) {
                var u = [],
                  c = !0,
                  i = !1;
                try {
                  for (
                    o = o.call(e);
                    !(c = (n = o.next()).done) &&
                    (u.push(n.value), !t || u.length !== t);
                    c = !0
                  );
                } catch (e) {
                  (i = !0), (r = e);
                } finally {
                  try {
                    c || null == o.return || o.return();
                  } finally {
                    if (i) throw r;
                  }
                }
                return u;
              }
            })(e, t) ||
            (function (e, t) {
              if (e) {
                if ("string" == typeof e) return i(e, t);
                var n = Object.prototype.toString.call(e).slice(8, -1);
                if (
                  ("Object" === n && e.constructor && (n = e.constructor.name),
                  "Map" === n || "Set" === n)
                )
                  return Array.from(e);
                if (
                  "Arguments" === n ||
                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                )
                  return i(e, t);
              }
            })(e, t) ||
            (function () {
              throw TypeError(
                "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."
              );
            })()
          );
        }
        function i(e, t) {
          (null == t || t > e.length) && (t = e.length);
          for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
          return r;
        }
        var a,
          s,
          l,
          f,
          p,
          d = { exports: {} };
        d.exports = (function () {
          if (p) return f;
          p = 1;
          var e = l
            ? s
            : ((l = 1), (s = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"));
          function t() {}
          function n() {}
          return (
            (n.resetWarningCache = t),
            (f = function () {
              function r(t, n, r, o, u, c) {
                if (c !== e) {
                  var i = Error(
                    "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
                  );
                  throw ((i.name = "Invariant Violation"), i);
                }
              }
              function o() {
                return r;
              }
              r.isRequired = r;
              var u = {
                array: r,
                bool: r,
                func: r,
                number: r,
                object: r,
                string: r,
                symbol: r,
                any: r,
                arrayOf: o,
                element: r,
                elementType: r,
                instanceOf: o,
                node: r,
                objectOf: o,
                oneOf: o,
                oneOfType: o,
                shape: o,
                exact: o,
                checkPropTypes: n,
                resetWarningCache: t,
              };
              return (u.PropTypes = u), u;
            })
          );
        })()();
        var m =
            (a = d.exports) &&
            a.__esModule &&
            Object.prototype.hasOwnProperty.call(a, "default")
              ? a.default
              : a,
          h = function (e, n, r) {
            var o = !!r,
              u = t.useRef(r);
            t.useEffect(
              function () {
                u.current = r;
              },
              [r]
            ),
              t.useEffect(
                function () {
                  if (!o || !e) return function () {};
                  var t = function () {
                    u.current && u.current.apply(u, arguments);
                  };
                  return (
                    e.on(n, t),
                    function () {
                      e.off(n, t);
                    }
                  );
                },
                [o, n, e, u]
              );
          },
          v = function (e) {
            var n = t.useRef(e);
            return (
              t.useEffect(
                function () {
                  n.current = e;
                },
                [e]
              ),
              n.current
            );
          },
          y = function (e) {
            return null !== e && "object" === o(e);
          },
          g = "[object Object]",
          C = function e(t, n) {
            if (!y(t) || !y(n)) return t === n;
            var r = Array.isArray(t);
            if (r !== Array.isArray(n)) return !1;
            var o = Object.prototype.toString.call(t) === g;
            if (o !== (Object.prototype.toString.call(n) === g)) return !1;
            if (!o && !r) return t === n;
            var u = Object.keys(t),
              c = Object.keys(n);
            if (u.length !== c.length) return !1;
            for (var i = {}, a = 0; a < u.length; a += 1) i[u[a]] = !0;
            for (var s = 0; s < c.length; s += 1) i[c[s]] = !0;
            var l = Object.keys(i);
            return (
              l.length === u.length &&
              l.every(function (r) {
                return e(t[r], n[r]);
              })
            );
          },
          b = function (e, t, n) {
            return y(e)
              ? Object.keys(e).reduce(function (o, c) {
                  var i = !y(t) || !C(e[c], t[c]);
                  return n.includes(c)
                    ? (i &&
                        console.warn(
                          "Unsupported prop change: options.".concat(
                            c,
                            " is not a mutable property."
                          )
                        ),
                      o)
                    : i
                    ? r(r({}, o || {}), {}, u({}, c, e[c]))
                    : o;
                }, null)
              : null;
          },
          E =
            "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
          k = function (e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : E;
            if (
              null === e ||
              (y(e) &&
                "function" == typeof e.elements &&
                "function" == typeof e.createToken &&
                "function" == typeof e.createPaymentMethod &&
                "function" == typeof e.confirmCardPayment)
            )
              return e;
            throw Error(t);
          },
          S = function (e) {
            var t =
              arguments.length > 1 && void 0 !== arguments[1]
                ? arguments[1]
                : E;
            if (y(e) && "function" == typeof e.then)
              return {
                tag: "async",
                stripePromise: Promise.resolve(e).then(function (e) {
                  return k(e, t);
                }),
              };
            var n = k(e, t);
            return null === n ? { tag: "empty" } : { tag: "sync", stripe: n };
          },
          w = function (e) {
            e &&
              e._registerWrapper &&
              e.registerAppInfo &&
              (e._registerWrapper({
                name: "react-stripe-js",
                version: "2.7.2",
              }),
              e.registerAppInfo({
                name: "react-stripe-js",
                version: "2.7.2",
                url: "https://stripe.com/docs/stripe-js/react",
              }));
          },
          j = t.createContext(null);
        j.displayName = "ElementsContext";
        var O = function (e, t) {
            if (!e)
              throw Error(
                "Could not find Elements context; You need to wrap the part of your app that ".concat(
                  t,
                  " in an <Elements> provider."
                )
              );
            return e;
          },
          P = function (e) {
            var n = e.stripe,
              r = e.options,
              o = e.children,
              u = t.useMemo(
                function () {
                  return S(n);
                },
                [n]
              ),
              i = c(
                t.useState(function () {
                  return {
                    stripe: "sync" === u.tag ? u.stripe : null,
                    elements: "sync" === u.tag ? u.stripe.elements(r) : null,
                  };
                }),
                2
              ),
              a = i[0],
              s = i[1];
            t.useEffect(
              function () {
                var e = !0,
                  t = function (e) {
                    s(function (t) {
                      return t.stripe
                        ? t
                        : { stripe: e, elements: e.elements(r) };
                    });
                  };
                return (
                  "async" !== u.tag || a.stripe
                    ? "sync" !== u.tag || a.stripe || t(u.stripe)
                    : u.stripePromise.then(function (n) {
                        n && e && t(n);
                      }),
                  function () {
                    e = !1;
                  }
                );
              },
              [u, a, r]
            );
            var l = v(n);
            t.useEffect(
              function () {
                null !== l &&
                  l !== n &&
                  console.warn(
                    "Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it."
                  );
              },
              [l, n]
            );
            var f = v(r);
            return (
              t.useEffect(
                function () {
                  if (a.elements) {
                    var e = b(r, f, ["clientSecret", "fonts"]);
                    e && a.elements.update(e);
                  }
                },
                [r, f, a.elements]
              ),
              t.useEffect(
                function () {
                  w(a.stripe);
                },
                [a.stripe]
              ),
              t.createElement(j.Provider, { value: a }, o)
            );
          };
        P.propTypes = { stripe: m.any, options: m.object };
        var x = function (e) {
            return O(t.useContext(j), e);
          },
          A = function (e) {
            return (0, e.children)(x("mounts <ElementsConsumer>"));
          };
        A.propTypes = { children: m.func.isRequired };
        var R = ["on", "session"],
          _ = t.createContext(null);
        _.displayName = "CustomCheckoutSdkContext";
        var N = function (e, t) {
            if (!e)
              throw Error(
                "Could not find CustomCheckoutProvider context; You need to wrap the part of your app that ".concat(
                  t,
                  " in an <CustomCheckoutProvider> provider."
                )
              );
            return e;
          },
          M = t.createContext(null);
        M.displayName = "CustomCheckoutContext";
        var L = function (e, t) {
            if (!e) return null;
            e.on, e.session;
            var n = (function (e, t) {
              if (null == e) return {};
              var n,
                r,
                o = (function (e, t) {
                  if (null == e) return {};
                  var n,
                    r,
                    o = {},
                    u = Object.keys(e);
                  for (r = 0; r < u.length; r++)
                    (n = u[r]), t.indexOf(n) >= 0 || (o[n] = e[n]);
                  return o;
                })(e, t);
              if (Object.getOwnPropertySymbols) {
                var u = Object.getOwnPropertySymbols(e);
                for (r = 0; r < u.length; r++)
                  (n = u[r]),
                    !(t.indexOf(n) >= 0) &&
                      Object.prototype.propertyIsEnumerable.call(e, n) &&
                      (o[n] = e[n]);
              }
              return o;
            })(e, R);
            return t ? r(r({}, n), t) : r(r({}, n), e.session());
          },
          B = function (e) {
            var n = e.stripe,
              r = e.options,
              o = e.children,
              u = t.useMemo(
                function () {
                  return S(
                    n,
                    "Invalid prop `stripe` supplied to `CustomCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details."
                  );
                },
                [n]
              ),
              i = c(t.useState(null), 2),
              a = i[0],
              s = i[1],
              l = c(
                t.useState(function () {
                  return {
                    stripe: "sync" === u.tag ? u.stripe : null,
                    customCheckoutSdk: null,
                  };
                }),
                2
              ),
              f = l[0],
              p = l[1],
              d = function (e, t) {
                p(function (n) {
                  return n.stripe && n.customCheckoutSdk
                    ? n
                    : { stripe: e, customCheckoutSdk: t };
                });
              },
              m = t.useRef(!1);
            t.useEffect(
              function () {
                var e = !0;
                return (
                  "async" !== u.tag || f.stripe
                    ? "sync" === u.tag &&
                      u.stripe &&
                      !m.current &&
                      ((m.current = !0),
                      u.stripe.initCustomCheckout(r).then(function (e) {
                        e && (d(u.stripe, e), e.on("change", s));
                      }))
                    : u.stripePromise.then(function (t) {
                        t &&
                          e &&
                          !m.current &&
                          ((m.current = !0),
                          t.initCustomCheckout(r).then(function (e) {
                            e && (d(t, e), e.on("change", s));
                          }));
                      }),
                  function () {
                    e = !1;
                  }
                );
              },
              [u, f, r, s]
            );
            var h = v(n);
            t.useEffect(
              function () {
                null !== h &&
                  h !== n &&
                  console.warn(
                    "Unsupported prop change on CustomCheckoutProvider: You cannot change the `stripe` prop after setting it."
                  );
              },
              [h, n]
            );
            var g = v(r);
            t.useEffect(
              function () {
                if (f.customCheckoutSdk) {
                  !r.clientSecret ||
                    y(g) ||
                    C(r.clientSecret, g.clientSecret) ||
                    console.warn(
                      "Unsupported prop change: options.client_secret is not a mutable property."
                    );
                  var e,
                    t,
                    n =
                      null == g
                        ? void 0
                        : null === (e = g.elementsOptions) || void 0 === e
                        ? void 0
                        : e.appearance,
                    o =
                      null == r
                        ? void 0
                        : null === (t = r.elementsOptions) || void 0 === t
                        ? void 0
                        : t.appearance;
                  o && !C(o, n) && f.customCheckoutSdk.changeAppearance(o);
                }
              },
              [r, g, f.customCheckoutSdk]
            ),
              t.useEffect(
                function () {
                  w(f.stripe);
                },
                [f.stripe]
              );
            var b = t.useMemo(
              function () {
                return L(f.customCheckoutSdk, a);
              },
              [f.customCheckoutSdk, a]
            );
            return f.customCheckoutSdk
              ? t.createElement(
                  _.Provider,
                  { value: f },
                  t.createElement(M.Provider, { value: b }, o)
                )
              : null;
          };
        B.propTypes = {
          stripe: m.any,
          options: m.shape({
            clientSecret: m.string.isRequired,
            elementsOptions: m.object,
          }).isRequired,
        };
        var T = function (e) {
            var n = t.useContext(_),
              r = t.useContext(j);
            if (n && r)
              throw Error(
                "You cannot wrap the part of your app that ".concat(
                  e,
                  " in both <CustomCheckoutProvider> and <Elements> providers."
                )
              );
            return n ? N(n, e) : O(r, e);
          },
          I = function (e, n) {
            var r = "".concat(
                e.charAt(0).toUpperCase() + e.slice(1),
                "Element"
              ),
              o = n
                ? function (e) {
                    T("mounts <".concat(r, ">"));
                    var n = e.id,
                      o = e.className;
                    return t.createElement("div", { id: n, className: o });
                  }
                : function (n) {
                    var o,
                      u = n.id,
                      i = n.className,
                      a = n.options,
                      s = void 0 === a ? {} : a,
                      l = n.onBlur,
                      f = n.onFocus,
                      p = n.onReady,
                      d = n.onChange,
                      m = n.onEscape,
                      y = n.onClick,
                      g = n.onLoadError,
                      C = n.onLoaderStart,
                      E = n.onNetworksChange,
                      k = n.onConfirm,
                      S = n.onCancel,
                      w = n.onShippingAddressChange,
                      j = n.onShippingRateChange,
                      O = T("mounts <".concat(r, ">")),
                      P = "elements" in O ? O.elements : null,
                      x = "customCheckoutSdk" in O ? O.customCheckoutSdk : null,
                      A = c(t.useState(null), 2),
                      R = A[0],
                      _ = A[1],
                      N = t.useRef(null),
                      M = t.useRef(null);
                    h(R, "blur", l),
                      h(R, "focus", f),
                      h(R, "escape", m),
                      h(R, "click", y),
                      h(R, "loaderror", g),
                      h(R, "loaderstart", C),
                      h(R, "networkschange", E),
                      h(R, "confirm", k),
                      h(R, "cancel", S),
                      h(R, "shippingaddresschange", w),
                      h(R, "shippingratechange", j),
                      h(R, "change", d),
                      p &&
                        (o =
                          "expressCheckout" === e
                            ? p
                            : function () {
                                p(R);
                              }),
                      h(R, "ready", o),
                      t.useLayoutEffect(
                        function () {
                          if (
                            null === N.current &&
                            null !== M.current &&
                            (P || x)
                          ) {
                            var t = null;
                            x
                              ? (t = x.createElement(e, s))
                              : P && (t = P.create(e, s)),
                              (N.current = t),
                              _(t),
                              t && t.mount(M.current);
                          }
                        },
                        [P, x, s]
                      );
                    var L = v(s);
                    return (
                      t.useEffect(
                        function () {
                          if (N.current) {
                            var e = b(s, L, ["paymentRequest"]);
                            e && N.current.update(e);
                          }
                        },
                        [s, L]
                      ),
                      t.useLayoutEffect(function () {
                        return function () {
                          if (
                            N.current &&
                            "function" == typeof N.current.destroy
                          )
                            try {
                              N.current.destroy(), (N.current = null);
                            } catch (e) {}
                        };
                      }, []),
                      t.createElement("div", { id: u, className: i, ref: M })
                    );
                  };
            return (
              (o.propTypes = {
                id: m.string,
                className: m.string,
                onChange: m.func,
                onBlur: m.func,
                onFocus: m.func,
                onReady: m.func,
                onEscape: m.func,
                onClick: m.func,
                onLoadError: m.func,
                onLoaderStart: m.func,
                onNetworksChange: m.func,
                onConfirm: m.func,
                onCancel: m.func,
                onShippingAddressChange: m.func,
                onShippingRateChange: m.func,
                options: m.object,
              }),
              (o.displayName = r),
              (o.__elementType = e),
              o
            );
          },
          U = "undefined" == typeof window,
          Y = t.createContext(null);
        Y.displayName = "EmbeddedCheckoutProviderContext";
        var W = function () {
            var e = t.useContext(Y);
            if (!e)
              throw Error(
                "<EmbeddedCheckout> must be used within <EmbeddedCheckoutProvider>"
              );
            return e;
          },
          q = U
            ? function (e) {
                var n = e.id,
                  r = e.className;
                return W(), t.createElement("div", { id: n, className: r });
              }
            : function (e) {
                var n = e.id,
                  r = e.className,
                  o = W().embeddedCheckout,
                  u = t.useRef(!1),
                  c = t.useRef(null);
                return (
                  t.useLayoutEffect(
                    function () {
                      return (
                        !u.current &&
                          o &&
                          null !== c.current &&
                          (o.mount(c.current), (u.current = !0)),
                        function () {
                          if (u.current && o)
                            try {
                              o.unmount(), (u.current = !1);
                            } catch (e) {}
                        }
                      );
                    },
                    [o]
                  ),
                  t.createElement("div", { ref: c, id: n, className: r })
                );
              },
          F = I("auBankAccount", U),
          D = I("card", U),
          H = I("cardNumber", U),
          z = I("cardExpiry", U),
          V = I("cardCvc", U),
          Z = I("fpxBank", U),
          $ = I("iban", U),
          J = I("idealBank", U),
          G = I("p24Bank", U),
          K = I("epsBank", U),
          Q = I("payment", U),
          X = I("expressCheckout", U),
          ee = I("paymentRequestButton", U),
          et = I("linkAuthentication", U),
          en = I("address", U),
          er = I("shippingAddress", U),
          eo = I("paymentMethodMessaging", U),
          eu = I("affirmMessage", U),
          ec = I("afterpayClearpayMessage", U);
        (e.AddressElement = en),
          (e.AffirmMessageElement = eu),
          (e.AfterpayClearpayMessageElement = ec),
          (e.AuBankAccountElement = F),
          (e.CardCvcElement = V),
          (e.CardElement = D),
          (e.CardExpiryElement = z),
          (e.CardNumberElement = H),
          (e.CustomCheckoutProvider = B),
          (e.Elements = P),
          (e.ElementsConsumer = A),
          (e.EmbeddedCheckout = q),
          (e.EmbeddedCheckoutProvider = function (e) {
            var n = e.stripe,
              r = e.options,
              o = e.children,
              u = t.useMemo(
                function () {
                  return S(
                    n,
                    "Invalid prop `stripe` supplied to `EmbeddedCheckoutProvider`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details."
                  );
                },
                [n]
              ),
              i = t.useRef(null),
              a = t.useRef(null),
              s = c(t.useState({ embeddedCheckout: null }), 2),
              l = s[0],
              f = s[1];
            t.useEffect(
              function () {
                if (!a.current && !i.current) {
                  var e = function (e) {
                    a.current ||
                      i.current ||
                      ((a.current = e),
                      (i.current = a.current
                        .initEmbeddedCheckout(r)
                        .then(function (e) {
                          f({ embeddedCheckout: e });
                        })));
                  };
                  "async" === u.tag &&
                  !a.current &&
                  (r.clientSecret || r.fetchClientSecret)
                    ? u.stripePromise.then(function (t) {
                        t && e(t);
                      })
                    : "sync" === u.tag &&
                      !a.current &&
                      (r.clientSecret || r.fetchClientSecret) &&
                      e(u.stripe);
                }
              },
              [u, r, l, a]
            ),
              t.useEffect(
                function () {
                  return function () {
                    l.embeddedCheckout
                      ? ((i.current = null), l.embeddedCheckout.destroy())
                      : i.current &&
                        i.current.then(function () {
                          (i.current = null),
                            l.embeddedCheckout && l.embeddedCheckout.destroy();
                        });
                  };
                },
                [l.embeddedCheckout]
              ),
              t.useEffect(
                function () {
                  w(a);
                },
                [a]
              );
            var p = v(n);
            t.useEffect(
              function () {
                null !== p &&
                  p !== n &&
                  console.warn(
                    "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the `stripe` prop after setting it."
                  );
              },
              [p, n]
            );
            var d = v(r);
            return (
              t.useEffect(
                function () {
                  if (null != d) {
                    if (null == r) {
                      console.warn(
                        "Unsupported prop change on EmbeddedCheckoutProvider: You cannot unset options after setting them."
                      );
                      return;
                    }
                    void 0 === r.clientSecret &&
                      void 0 === r.fetchClientSecret &&
                      console.warn(
                        "Invalid props passed to EmbeddedCheckoutProvider: You must provide one of either `options.fetchClientSecret` or `options.clientSecret`."
                      ),
                      null != d.clientSecret &&
                        r.clientSecret !== d.clientSecret &&
                        console.warn(
                          "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the client secret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead."
                        ),
                      null != d.fetchClientSecret &&
                        r.fetchClientSecret !== d.fetchClientSecret &&
                        console.warn(
                          "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change fetchClientSecret after setting it. Unmount and create a new instance of EmbeddedCheckoutProvider instead."
                        ),
                      null != d.onComplete &&
                        r.onComplete !== d.onComplete &&
                        console.warn(
                          "Unsupported prop change on EmbeddedCheckoutProvider: You cannot change the onComplete option after setting it."
                        );
                  }
                },
                [d, r]
              ),
              t.createElement(Y.Provider, { value: l }, o)
            );
          }),
          (e.EpsBankElement = K),
          (e.ExpressCheckoutElement = X),
          (e.FpxBankElement = Z),
          (e.IbanElement = $),
          (e.IdealBankElement = J),
          (e.LinkAuthenticationElement = et),
          (e.P24BankElement = G),
          (e.PaymentElement = Q),
          (e.PaymentMethodMessagingElement = eo),
          (e.PaymentRequestButtonElement = ee),
          (e.ShippingAddressElement = er),
          (e.useCustomCheckout = function () {
            (e = "calls useCustomCheckout()"), N(t.useContext(_), e);
            var e,
              n = t.useContext(M);
            if (!n)
              throw Error(
                "Could not find CustomCheckout Context; You need to wrap the part of your app that calls useCustomCheckout() in an <CustomCheckoutProvider> provider."
              );
            return n;
          }),
          (e.useElements = function () {
            return x("calls useElements()").elements;
          }),
          (e.useStripe = function () {
            return T("calls useStripe()").stripe;
          });
      })(t, n(827378));
    },
    508989: function (e, t) {
      "use strict";
      function n(e) {
        return (n =
          "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
            ? function (e) {
                return typeof e;
              }
            : function (e) {
                return e &&
                  "function" == typeof Symbol &&
                  e.constructor === Symbol &&
                  e !== Symbol.prototype
                  ? "symbol"
                  : typeof e;
              })(e);
      }
      var r,
        o = "https://js.stripe.com/v3",
        u = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/,
        c =
          "loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used",
        i = function () {
          for (
            var e = document.querySelectorAll('script[src^="'.concat(o, '"]')),
              t = 0;
            t < e.length;
            t++
          ) {
            var n = e[t];
            if (u.test(n.src)) return n;
          }
          return null;
        },
        a = function (e) {
          var t =
              e && !e.advancedFraudSignals ? "?advancedFraudSignals=false" : "",
            n = document.createElement("script");
          n.src = "".concat(o).concat(t);
          var r = document.head || document.body;
          if (!r)
            throw Error(
              "Expected document.body not to be null. Stripe.js requires a <body> element."
            );
          return r.appendChild(n), n;
        },
        s = function (e, t) {
          e &&
            e._registerWrapper &&
            e._registerWrapper({
              name: "stripe-js",
              version: "3.4.1",
              startTime: t,
            });
        },
        l = null,
        f = null,
        p = null,
        d = function (e, t, n) {
          if (null === e) return null;
          var r = e.apply(void 0, t);
          return s(r, n), r;
        },
        m = function (e) {
          var t =
            "invalid load parameters; expected object of shape\n\n    {advancedFraudSignals: boolean}\n\nbut received\n\n    ".concat(
              JSON.stringify(e),
              "\n"
            );
          if (null === e || "object" !== n(e)) throw Error(t);
          if (
            1 === Object.keys(e).length &&
            "boolean" == typeof e.advancedFraudSignals
          )
            return e;
          throw Error(t);
        },
        h = !1,
        v = function () {
          for (var e, t = arguments.length, n = Array(t), o = 0; o < t; o++)
            n[o] = arguments[o];
          h = !0;
          var u = Date.now();
          return ((e = r),
          null !== l
            ? l
            : (l = new Promise(function (t, n) {
                if (
                  "undefined" == typeof window ||
                  "undefined" == typeof document
                ) {
                  t(null);
                  return;
                }
                if ((window.Stripe && e && console.warn(c), window.Stripe)) {
                  t(window.Stripe);
                  return;
                }
                try {
                  var r,
                    o = i();
                  o && e
                    ? console.warn(c)
                    : o
                    ? o &&
                      null !== p &&
                      null !== f &&
                      (o.removeEventListener("load", p),
                      o.removeEventListener("error", f),
                      null === (r = o.parentNode) ||
                        void 0 === r ||
                        r.removeChild(o),
                      (o = a(e)))
                    : (o = a(e)),
                    (p = function () {
                      window.Stripe
                        ? t(window.Stripe)
                        : n(Error("Stripe.js not available"));
                    }),
                    (f = function () {
                      n(Error("Failed to load Stripe.js"));
                    }),
                    o.addEventListener("load", p),
                    o.addEventListener("error", f);
                } catch (e) {
                  n(e);
                  return;
                }
              })).catch(function (e) {
                return (l = null), Promise.reject(e);
              })).then(function (e) {
            return d(e, n, u);
          });
        };
      (v.setLoadParameters = function (e) {
        if (
          !(
            h &&
            r &&
            Object.keys(m(e)).reduce(function (t, n) {
              var o;
              return (
                t && e[n] === (null === (o = r) || void 0 === o ? void 0 : o[n])
              );
            }, !0)
          )
        ) {
          if (h)
            throw Error(
              "You cannot change load parameters after calling loadStripe"
            );
          r = m(e);
        }
      }),
        (t.loadStripe = v);
    },
    639900: function (e, t, n) {
      e.exports = n(508989);
    },
    573140: function (e, t, n) {
      var r = n(688799),
        o = n(985638);
      e.exports = function (e, t, n) {
        ((void 0 === n || o(e[t], n)) && (void 0 !== n || t in e)) ||
          r(e, t, n);
      };
    },
    740015: function (e, t, n) {
      var r = n(223694),
        o = n(573140),
        u = n(749819),
        c = n(368867),
        i = n(911611),
        a = n(953893),
        s = n(997494);
      e.exports = function e(t, n, l, f, p) {
        t !== n &&
          u(
            n,
            function (u, a) {
              if ((p || (p = new r()), i(u))) c(t, n, a, l, e, f, p);
              else {
                var d = f ? f(s(t, a), u, a + "", t, n, p) : void 0;
                void 0 === d && (d = u), o(t, a, d);
              }
            },
            a
          );
      };
    },
    368867: function (e, t, n) {
      var r = n(573140),
        o = n(302734),
        u = n(163428),
        c = n(37561),
        i = n(697635),
        a = n(802900),
        s = n(719785),
        l = n(536468),
        f = n(643854),
        p = n(828338),
        d = n(911611),
        m = n(540861),
        h = n(248519),
        v = n(997494),
        y = n(589328);
      e.exports = function (e, t, n, g, C, b, E) {
        var k = v(e, n),
          S = v(t, n),
          w = E.get(S);
        if (w) {
          r(e, n, w);
          return;
        }
        var j = b ? b(k, S, n + "", e, t, E) : void 0,
          O = void 0 === j;
        if (O) {
          var P = s(S),
            x = !P && f(S),
            A = !P && !x && h(S);
          (j = S),
            P || x || A
              ? s(k)
                ? (j = k)
                : l(k)
                ? (j = c(k))
                : x
                ? ((O = !1), (j = o(S, !0)))
                : A
                ? ((O = !1), (j = u(S, !0)))
                : (j = [])
              : m(S) || a(S)
              ? ((j = k), a(k) ? (j = y(k)) : (!d(k) || p(k)) && (j = i(S)))
              : (O = !1);
        }
        O && (E.set(S, j), C(j, S, g, b, E), E.delete(S)), r(e, n, j);
      };
    },
    401197: function (e, t, n) {
      var r = n(431137),
        o = n(611871),
        u = n(763132);
      e.exports = function (e, t) {
        return u(o(e, t, r), e + "");
      };
    },
    107270: function (e, t, n) {
      var r = n(401197),
        o = n(557535);
      e.exports = function (e) {
        return r(function (t, n) {
          var r = -1,
            u = n.length,
            c = u > 1 ? n[u - 1] : void 0,
            i = u > 2 ? n[2] : void 0;
          for (
            c = e.length > 3 && "function" == typeof c ? (u--, c) : void 0,
              i && o(n[0], n[1], i) && ((c = u < 3 ? void 0 : c), (u = 1)),
              t = Object(t);
            ++r < u;

          ) {
            var a = n[r];
            a && e(t, a, r, c);
          }
          return t;
        });
      };
    },
    557535: function (e, t, n) {
      var r = n(985638),
        o = n(280068),
        u = n(442383),
        c = n(911611);
      e.exports = function (e, t, n) {
        if (!c(n)) return !1;
        var i = typeof t;
        return (
          ("number" == i
            ? !!(o(n) && u(t, n.length))
            : "string" == i && t in n) && r(n[t], e)
        );
      };
    },
    997494: function (e) {
      e.exports = function (e, t) {
        if (
          ("constructor" !== t || "function" != typeof e[t]) &&
          "__proto__" != t
        )
          return e[t];
      };
    },
    536468: function (e, t, n) {
      var r = n(280068),
        o = n(992360);
      e.exports = function (e) {
        return o(e) && r(e);
      };
    },
    915409: function (e, t, n) {
      var r = n(740015),
        o = n(107270)(function (e, t, n) {
          r(e, t, n);
        });
      e.exports = o;
    },
    589328: function (e, t, n) {
      var r = n(335159),
        o = n(953893);
      e.exports = function (e) {
        return r(e, o(e));
      };
    },
    140823: function (e, t, n) {
      "use strict";
      n.d(t, {
        ZP: function () {
          return i;
        },
      });
      var r = n(538097),
        o = n(925773),
        u = n(827378),
        c = n(577844);
      n(667399), n(331542), n(392486);
      var i = (0, u.forwardRef)(function (e, t) {
        var n = (0, r.u)(e);
        return u.createElement(c.S, (0, o.Z)({ ref: t }, n));
      });
    },
    830775: function (e, t, n) {
      "use strict";
      var r = n(827378);
      t.Z = function (e) {
        return r.createElement(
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
          r.createElement("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: 2,
            d: "M12 4v16m8-8H4",
          })
        );
      };
    },
    548931: function (e, t, n) {
      "use strict";
      var r = n(827378);
      t.Z = function (e) {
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
            d: "M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z",
          }),
          r.createElement("path", {
            fillRule: "evenodd",
            d: "M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z",
            clipRule: "evenodd",
          })
        );
      };
    },
    465922: function (e, t, n) {
      "use strict";
      var r = n(827378);
      t.Z = function (e) {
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
            d: "M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z",
            clipRule: "evenodd",
          })
        );
      };
    },
    218520: function (e, t, n) {
      "use strict";
      n.d(t, {
        U: function () {
          return a;
        },
        o: function () {
          return c;
        },
      });
      var r = n(827378),
        o = n(736166);
      let u = (e) => e;
      function c(e, t = u) {
        let n = r.useSyncExternalStore(
          e.subscribe,
          () => t(e.getState()),
          () => t(e.getInitialState())
        );
        return r.useDebugValue(n), n;
      }
      let i = (e) => {
          let t = (0, o.M)(e),
            n = (e) => c(t, e);
          return Object.assign(n, t), n;
        },
        a = (e) => (e ? i(e) : i);
    },
  },
]);
