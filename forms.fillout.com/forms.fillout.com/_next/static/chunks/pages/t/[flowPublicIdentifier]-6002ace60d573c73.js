(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [60883],
  {
    653791: function (e, t, n) {
      (window.__NEXT_P = window.__NEXT_P || []).push([
        "/t/[flowPublicIdentifier]",
        function () {
          return n(964540);
        },
      ]);
    },
    637894: function (e, t, n) {
      "use strict";
      n.d(t, {
        U: function () {
          return a;
        },
        l: function () {
          return s;
        },
      });
      var i = n(835477),
        o = n(805010),
        l = n(485495),
        r = n(841956);
      let s = {
          title: {
            desktop: {
              h1Size: {
                fontSize: (0, r.hD)(56),
                lineHeight: "1.2em",
                fontWeight: 600,
              },
              h2Size: {
                fontSize: (0, r.hD)(50),
                lineHeight: "1.2em",
                fontWeight: 600,
              },
              h3Size: { fontSize: (0, r.hD)(44), fontWeight: 600 },
              h4Size: { fontSize: (0, r.hD)(30), fontWeight: 600 },
              h5Size: { fontSize: (0, r.hD)(24), fontWeight: 500 },
              pSize: { fontSize: (0, r.hD)(38), fontWeight: 600 },
            },
            mobile: {
              h1Size: {
                fontSize: (0, r.hD)(50),
                lineHeight: "1.2em",
                fontWeight: 600,
              },
              h2Size: {
                fontSize: (0, r.hD)(46),
                lineHeight: "1.2em",
                fontWeight: 600,
              },
              h3Size: { fontSize: (0, r.hD)(40), fontWeight: 600 },
              h4Size: { fontSize: (0, r.hD)(26), fontWeight: 600 },
              h5Size: { fontSize: (0, r.hD)(20), fontWeight: 500 },
              pSize: { fontSize: (0, r.hD)(34), fontWeight: 600 },
            },
          },
          subtitle: {
            desktop: (0, o._)((0, i._)({}, r.lk.large.desktop), {
              pSize: { fontSize: (0, r.hD)(26), fontWeight: 400 },
            }),
            mobile: (0, o._)((0, i._)({}, r.lk.large.mobile), {
              pSize: { fontSize: (0, r.hD)(24), fontWeight: 400 },
            }),
          },
        },
        a = {
          toolbarModule: [
            [{ header: [1, 2, 3, 4, 5, !1] }],
            ["bold", "italic", "underline"],
            [{ color: l.i }],
            ["link"],
          ],
          toolbarOptions: [
            "bold",
            "italic",
            "underline",
            "header",
            "color",
            "link",
          ],
        };
    },
    588205: function (e, t, n) {
      "use strict";
      var i = n(824246),
        o = n(127370),
        l = n(326424),
        r = n(569363);
      t.Z = (e) => {
        let {
          onClick: t,
          articleSlug: n,
          Icon: s,
          cta: a,
          title: u,
          className: c,
          footer: d,
          subtitle: f,
        } = e;
        return (0, i.jsx)("div", {
          className: (0, r.A)("flex justify-center items-center mt-10", c),
          children: (0, i.jsxs)("div", {
            className:
              "p-3 py-6  flex flex-col rounded-lg items-center border border-blue-300 w-full bg-blue-50",
            children: [
              (0, i.jsx)(s, { className: "h-10 w-10 text-blue-400" }),
              (0, i.jsx)("h3", {
                className: "mt-2 mb-1 text-base font-semibold text-blue-700",
                children: u,
              }),
              (0, i.jsxs)("p", {
                className:
                  "mt-0 text-sm text-blue-400 mb-6 max-w-lg text-center",
                children: [
                  (0, i.jsxs)("span", { children: [f, " "] }),
                  n &&
                    (0, i.jsx)(l.Z, {
                      linkText: "Learn more",
                      className: "inline",
                      theme: "inline-link",
                      linkClassName: "text-blue-600",
                      articleSlug: n,
                    }),
                ],
              }),
              (0, i.jsx)(o.Z, {
                className: "shadow-lg !leading-7",
                removeRingOffset: !0,
                theme: "primary",
                onClick: () => {
                  t();
                },
                children: a,
              }),
              d &&
                (0, i.jsx)("div", {
                  className: "mt-2 text-sm text-blue-400",
                  children: d,
                }),
            ],
          }),
        });
      };
    },
    392953: function (e, t, n) {
      "use strict";
      var i = n(824246),
        o = n(569363);
      t.Z = (e) => {
        let {
          text: t,
          className: n,
          onClick: l,
          size: r = "normal",
          theme: s = "blue",
          style: a,
          icon: u,
        } = e;
        return (0, i.jsxs)(l ? "button" : "span", {
          className: (0, o.A)(
            "inline-flex items-center py-0.5 rounded-full font-medium  ",
            "small" === r
              ? "text-xs px-2"
              : "large" === r
              ? "text-[15px] px-4"
              : "text-sm px-3 ",
            "blue" === s && "bg-blue-100 text-blue-800",
            "light-blue" === s && "bg-blue-50 text-blue-600",
            "amber" === s && "bg-amber-100 text-amber-800",
            "red" === s && "bg-red-100 text-red-800",
            "gray" === s && "bg-gray-100 text-gray-800",
            "emerald" === s && "bg-emerald-100 text-emerald-800",
            "gray2" === s && "bg-gray-200 text-gray-600",
            "pink" === s && "bg-pink-200 text-pink-600",
            "green" === s && "bg-green-100 text-green-600",
            "transparent" === s && "bg-transparent ",
            "black" === s && "bg-gray-700 text-white",
            "zapier" === s && "bg-[#ffe6da] text-[#FF4F00]",
            "make" === s && "bg-[#f1e0ff] text-[#6C01CB]",
            "primary" === s && "bg-primary text-fillout-black",
            "violet" === s && "bg-violet-100 text-violet-800",
            "scheduling" === s &&
              "bg-white border border-gray-200 text-gray-500",
            "primary-light" === s &&
              "bg-primary-very-lightest text-primary-dark",
            n
          ),
          style: a,
          onClick: l,
          children: [u, t],
        });
      };
    },
    964540: function (e, t, n) {
      "use strict";
      n.r(t),
        n.d(t, {
          __N_SSG: function () {
            return O;
          },
          default: function () {
            return I;
          },
        });
      var i = n(824246),
        o = n(835477),
        l = n(805010),
        r = n(374959),
        s = n(950609),
        a = n(734100),
        u = n(905362),
        c = n(255667),
        d = n(37828),
        f = n(950755),
        m = n(757332),
        g = n(957545),
        h = n(738858),
        p = n(686677),
        b = n(827378),
        v = n(198843),
        x = n(510261),
        S = n(719023),
        w = (e) => {
          var t, n, w, y;
          let {
              flowProps: z,
              ogUrl: k,
              seoDescription: _,
              customOgImageUrl: D,
            } = e,
            N = (0, r.T)(),
            { flowPublicIdentifier: T } = (0, p.useRouter)().query,
            j = "live";
          (0, v.ax)();
          let C = null === (t = z.flow) || void 0 === t ? void 0 : t.settings;
          if (
            ((0, b.useEffect)(() => {
              N((0, g.M4)((0, l._)((0, o._)({}, z), { mode: j }))),
                N(
                  (0, s.D7)({
                    flowPublicIdentifier: T,
                    stepId: z.flowSnapshot.template.firstStep,
                  })
                ),
                N((0, m.YRi)(!0)),
                N((0, m.iis)({ flowInitializationState: "done" })),
                N((0, s.PM)({ mode: j }));
            }, []),
            !C)
          )
            return null;
          let E = (
              null == C
                ? void 0
                : null === (n = C.disabledFormMessage) || void 0 === n
                ? void 0
                : n.title
            )
              ? (0, a.stripMarkdown)(
                  null == C
                    ? void 0
                    : null === (w = C.disabledFormMessage) || void 0 === w
                    ? void 0
                    : w.title
                )
              : void 0,
            O = (0, u.CN)(
              (0, h.Z5)(z.theme, z.flowSnapshot.template) ||
                a.OLD_PLAIN_FALLBACK_THEME.theme,
              !1
            );
          return (0, i.jsxs)(c.Z, {
            seoTitle: E || "This form is closed",
            seoDescription: _ || (0, S.KT)("form"),
            customOgImageUrl: D,
            dontSeoIndex: !0,
            ogUrl: k,
            children: [
              (0, i.jsx)(d.Z, {
                activeTheme: O,
                isPayingOrg: (0, f.L9)(z.features),
                language:
                  (null === (y = z.flowSnapshot.template.settings) ||
                  void 0 === y
                    ? void 0
                    : y.language) || "en",
              }),
              (0, i.jsx)(x.Z, { activeTheme: O, flow: z.flow }),
            ],
          });
        },
        y = n(522398),
        z = n(161320),
        k = n.n(z),
        _ = n(671418),
        D = n(652427),
        N = n(355195),
        T = (e) => {
          let { flowPublicIdentifier: t, liveFlowResponse: n } = e;
          return (0, i.jsx)(D.Z, {
            flowPublicIdentifier: t,
            mode: "live",
            liveFlowResponse: n,
            children: (0, i.jsx)(N.Z, {}),
          });
        },
        j = n(647551);
      let C = (e) => {
          let t = e.openDate && k()(e.openDate) > k()(),
            n = e.expirationDate && k()(e.expirationDate) < k()();
          return t || n || e.disabledForm;
        },
        E = (e) => {
          let {
            flowPublicIdentifier: t,
            subdomain: n,
            customDomains: i,
            features: o,
            flow: l,
          } = e;
          if (S.DL) return "".concat(S.TM, "/t/").concat(t);
          let r =
              n ||
              ((null == o ? void 0 : o.includes("PAYING_ORG"))
                ? "form"
                : "forms"),
            s = l.customEnding || "t/".concat(t);
          return i && i.length > 0
            ? "https://".concat(i, "/").concat(s)
            : "https://".concat(r, ".fillout.com/").concat(s);
        };
      var O = !0,
        I = (e) => {
          var t, n, o, l, s, g, v, x, z, k, D;
          let N = (0, r.T)(),
            { flowPublicIdentifier: O } = (0, p.useRouter)().query,
            I = (0, m.SVO)(e.flowSnapshot.template);
          (0, b.useEffect)(() => {
            I || N((0, m.wqz)({ isFinished: !0 }));
          }, [I, N]),
            (0, b.useEffect)(() => {
              N((0, m.U2r)({ subdomain: e.subdomain }));
            }, [e.subdomain, N]),
            (0, y.BG)();
          let P = (0, f.cU)(e.features);
          (0, j.O)({
            customDomains: e.customDomains,
            expectedSubdomain: e.subdomain,
          });
          let U = E({
              flow: e.flow,
              flowPublicIdentifier: O,
              customDomains: e.customDomains,
              features: e.features,
              subdomain: e.subdomain,
            }),
            L = (0, _.zL)(),
            W = "".concat(U).concat(L),
            A = null === (t = e.flow) || void 0 === t ? void 0 : t.settings,
            Z = A && C(A),
            [F, M] = (0, b.useState)(Z),
            R = e.flow.type,
            B =
              (P &&
                (null === (o = e.flow.settings) || void 0 === o
                  ? void 0
                  : null === (n = o.linkSettings) || void 0 === n
                  ? void 0
                  : n.title)) ||
              e.flow.name,
            H =
              (P &&
                (null === (s = e.flow.settings) || void 0 === s
                  ? void 0
                  : null === (l = s.linkSettings) || void 0 === l
                  ? void 0
                  : l.description)) ||
              (0, S.KT)(R),
            q =
              (P &&
                (null === (v = e.flow.settings) || void 0 === v
                  ? void 0
                  : null === (g = v.linkSettings) || void 0 === g
                  ? void 0
                  : g.thumbnailUrl)) ||
              S.qT;
          return ((0, b.useEffect)(() => {
            var t;
            let n = null === (t = e.flow) || void 0 === t ? void 0 : t.settings;
            M(n && C(n));
          }, [null === (x = e.flow) || void 0 === x ? void 0 : x.settings]),
          Z || F)
            ? (0, i.jsx)(w, {
                flowProps: e,
                ogUrl: U,
                customOgImageUrl: q,
                seoDescription: H,
              })
            : (0, i.jsx)(i.Fragment, {
                children: (0, i.jsxs)(c.Z, {
                  customOgImageUrl: q,
                  seoTitle: B,
                  seoDescription: H,
                  iconUrl:
                    null === (k = e.organizationSettings) || void 0 === k
                      ? void 0
                      : null === (z = k.branding) || void 0 === z
                      ? void 0
                      : z.faviconUrl,
                  dontSeoIndex: !0,
                  ogUrl: U,
                  oembedUrl: ""
                    .concat(S.LB, "/public/oembed?url=")
                    .concat(encodeURIComponent(W), "&format=json"),
                  children: [
                    I &&
                      (0, i.jsx)(d.Z, {
                        activeTheme: (0, u.CN)(
                          (0, h.Z5)(e.theme, e.flowSnapshot.template) ||
                            a.OLD_PLAIN_FALLBACK_THEME.theme,
                          !1
                        ),
                        isPayingOrg: (0, f.L9)(e.features),
                        language:
                          (null === (D = e.flowSnapshot.template.settings) ||
                          void 0 === D
                            ? void 0
                            : D.language) || "en",
                      }),
                    (0, i.jsx)(T, {
                      flowPublicIdentifier: O,
                      liveFlowResponse: e,
                    }),
                  ],
                }),
              });
        };
    },
    185424: function (e, t, n) {
      "use strict";
      n.d(t, {
        _: function () {
          return g;
        },
        b: function () {
          return m;
        },
      });
      var i = n(835477),
        o = n(805010),
        l = n(232),
        r = n(827378),
        s = n(207191),
        a = n(70349),
        u = n(943795),
        c = n(59990),
        d = n(238607);
      let f = (0, r.createContext)(null);
      function m() {
        let [e, t] = (0, r.useState)([]);
        return [
          e.length > 0 ? e.join(" ") : void 0,
          (0, r.useMemo)(
            () =>
              function (e) {
                let n = (0, d.z)(
                    (e) => (
                      t((t) => [...t, e]),
                      () =>
                        t((t) => {
                          let n = t.slice(),
                            i = n.indexOf(e);
                          return -1 !== i && n.splice(i, 1), n;
                        })
                    )
                  ),
                  i = (0, r.useMemo)(
                    () => ({
                      register: n,
                      slot: e.slot,
                      name: e.name,
                      props: e.props,
                    }),
                    [n, e.slot, e.name, e.props]
                  );
                return r.createElement(f.Provider, { value: i }, e.children);
              },
            [t]
          ),
        ];
      }
      let g = (0, a.yV)(function (e, t) {
        let n = (0, s.M)(),
          { id: d = "headlessui-label-".concat(n), passive: m = !1 } = e,
          g = (0, l._)(e, ["id", "passive"]),
          h = (function e() {
            let t = (0, r.useContext)(f);
            if (null === t) {
              let t = Error(
                "You used a <Label /> component, but it is not inside a relevant parent."
              );
              throw (
                (Error.captureStackTrace && Error.captureStackTrace(t, e), t)
              );
            }
            return t;
          })(),
          p = (0, c.T)(t);
        (0, u.e)(() => h.register(d), [d, h.register]);
        let b = (0, o._)((0, i._)({ ref: p }, h.props), { id: d });
        return (
          m &&
            ("onClick" in b && delete b.onClick,
            "onClick" in g && delete g.onClick),
          (0, a.sY)({
            ourProps: b,
            theirProps: g,
            slot: h.slot || {},
            defaultTag: "label",
            name: h.name || "Label",
          })
        );
      });
    },
    273592: function (e, t, n) {
      "use strict";
      n.d(t, {
        q: function () {
          return l;
        },
      });
      var i = n(827378),
        o = n(238607);
      function l(e, t, n) {
        let [l, r] = (0, i.useState)(n),
          s = void 0 !== e,
          a = (0, i.useRef)(s),
          u = (0, i.useRef)(!1),
          c = (0, i.useRef)(!1);
        return (
          !s || a.current || u.current
            ? s ||
              !a.current ||
              c.current ||
              ((c.current = !0),
              (a.current = s),
              console.error(
                "A component is changing from controlled to uncontrolled. This may be caused by the value changing from a defined value to undefined, which should not happen."
              ))
            : ((u.current = !0),
              (a.current = s),
              console.error(
                "A component is changing from uncontrolled to controlled. This may be caused by the value changing from undefined to a defined value, which should not happen."
              )),
          [s ? e : l, (0, o.z)((e) => (s || r(e), null == t ? void 0 : t(e)))]
        );
      }
    },
    839252: function (e, t, n) {
      "use strict";
      function i(e, t) {
        return e ? e + "[" + t + "]" : t;
      }
      function o(e) {
        var t;
        let n =
          null != (t = null == e ? void 0 : e.form) ? t : e.closest("form");
        if (n) {
          for (let e of n.elements)
            if (
              ("INPUT" === e.tagName && "submit" === e.type) ||
              ("BUTTON" === e.tagName && "submit" === e.type) ||
              ("INPUT" === e.nodeName && "image" === e.type)
            ) {
              e.click();
              return;
            }
        }
      }
      n.d(t, {
        g: function () {
          return o;
        },
        t: function () {
          return function e() {
            let t =
                arguments.length > 0 && void 0 !== arguments[0]
                  ? arguments[0]
                  : {},
              n =
                arguments.length > 1 && void 0 !== arguments[1]
                  ? arguments[1]
                  : null,
              o =
                arguments.length > 2 && void 0 !== arguments[2]
                  ? arguments[2]
                  : [];
            for (let [l, r] of Object.entries(t))
              !(function t(n, o, l) {
                if (Array.isArray(l))
                  for (let [e, r] of l.entries()) t(n, i(o, e.toString()), r);
                else
                  l instanceof Date
                    ? n.push([o, l.toISOString()])
                    : "boolean" == typeof l
                    ? n.push([o, l ? "1" : "0"])
                    : "string" == typeof l
                    ? n.push([o, l])
                    : "number" == typeof l
                    ? n.push([o, "".concat(l)])
                    : null == l
                    ? n.push([o, ""])
                    : e(l, o, n);
              })(o, i(n, l), r);
            return o;
          };
        },
      });
    },
  },
  function (e) {
    e.O(
      0,
      [
        47977, 79894, 23365, 29307, 85491, 62612, 42561, 99595, 44647, 85335,
        71288, 55402, 60443, 13937, 73526, 55195, 52427, 12485, 45729, 92888,
        49774, 40179,
      ],
      function () {
        return e((e.s = 653791));
      }
    ),
      (_N_E = e.O());
  },
]);
