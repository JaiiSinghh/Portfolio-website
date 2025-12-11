"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [73526],
  {
    630520: function (e, t, l) {
      var i = l(835477),
        n = l(805010),
        o = l(824246),
        r = l(544098),
        s = l(485495),
        a = l(734100),
        d = l(738858),
        c = l(374959),
        u = l(950609),
        m = l(983496),
        g = l(827378),
        h = l(142351),
        p = l(706709);
      let x = {
          toolbarModule: [
            ["bold", "italic", "underline"],
            [{ color: s.i }],
            ["link"],
          ],
          toolbarOptions: ["bold", "italic", "underline", "color", "link"],
        },
        f = (e) => {
          let { text: t, onChange: l, textSizingOverride: i, color: n } = e,
            s = (0, c.C)(u.gh),
            d = (0, g.useMemo)(() => {
              let e = t;
              return (
                (e = (0, p.Z)(e) ? e : "<p>".concat(e, "</p>")),
                (e = (0, h.Z)(e))
              );
            }, [t]);
          return s
            ? (0, o.jsx)(r.ZP, {
                unevaluatedLabel: (0, a.getInitialPickerStringValueStr)(t),
                evaluatedLabel: d,
                textAlign: "center",
                textSizingOverride: i,
                defaultColorOverride: n,
                onChange: (e) => {
                  l(e.logic.value);
                },
                customToolbar: x,
                disableReferencePicking: !0,
              })
            : null;
        };
      t.Z = (e) => {
        let { title: t, subtitle: l, onChange: r } = e,
          s = (0, c.C)(d.VU),
          a = t || "Form closed to new submissions",
          u = l || "Contact the form owner for more details.",
          g = (0, c.C)(d.eD);
        return (0, o.jsxs)("div", {
          className: "flex flex-col py-2 sm:py-5",
          children: [
            (0, o.jsx)("div", {
              className: "flex justify-center",
              children: (0, o.jsx)(m.k, {
                className: "h-14 w-14",
                style: { color: s.slightlyFadedQuestionsColor },
              }),
            }),
            (0, o.jsx)("div", {
              className: "mt-4 tracking-tight mb-1 sm:mb-2",
              children: (0, o.jsx)(f, {
                text: a,
                onChange: (e) => {
                  null == r || r(e, u);
                },
                color: s.questionsColor,
                textSizingOverride: {
                  pSize: (0, n._)(
                    (0, i._)(
                      {},
                      g ? s.formElementSizes.h3Size : s.formElementSizes.h2Size
                    ),
                    { fontWeight: 700 }
                  ),
                },
              }),
            }),
            (0, o.jsx)(f, {
              color: s.slightlyFadedQuestionsColor,
              text: u,
              onChange: (e) => {
                null == r || r(a, e);
              },
              textSizingOverride: {
                pSize: (0, i._)({}, s.formElementSizes.pSize),
              },
            }),
          ],
        });
      };
    },
    175402: function (e, t, l) {
      l.d(t, {
        Z: function () {
          return C;
        },
      });
      var i = l(824246),
        n = l(993826),
        o = l(764908),
        r = l(72263),
        s = l(950609),
        a = l(734100),
        d = l(374959),
        c = l(827378),
        u = l(769787),
        m = l(950755),
        g = l(588205),
        h = l(719023),
        p = l(660790),
        x = l(520721),
        f = l(757332),
        v = l(569363),
        b = l(127370),
        C = (e) => {
          var t;
          let { template: l, redirectType: C } = e,
            y = (0, d.C)(s.gh),
            j = (0, d.C)(s.F9),
            w = (0, d.C)(m.gc),
            N = (0, d.T)(),
            T = (0, d.C)(f.VyW),
            S = (0, d.C)(f.Ajl),
            k = (0, c.useMemo)(
              () =>
                (0, a.evaluateGenericObject)(l, j, {
                  timezone: (0, x.v)(),
                  language: S || T,
                }),
              [l, j, T, S]
            ),
            L = (0, c.useMemo)(() => (0, u.n)(k, y), [k, y]);
          if (!w) {
            let e = "".concat(
              "redirect" === C ? "Ending redirects" : "New form redirects",
              " are available on the starter plan and above"
            );
            return (0, i.jsx)("div", {
              className: "flex justify-center items-center w-full",
              children: (0, i.jsx)(g.Z, {
                className: "!mt-0",
                Icon: "redirect" === C ? r.Z : n.Z,
                cta: "Upgrade to add ".concat(
                  "redirect" === C
                    ? "an ending redirect"
                    : "a new form redirect"
                ),
                articleSlug: h.Wg.endingPage,
                title:
                  "redirect" === C ? "Ending redirect" : "New form redirect",
                subtitle:
                  "Redirect users to a website or a new form when they reach this ending page.",
                onClick: () => {
                  N(
                    (0, p.WK)({
                      isOpen: !0,
                      upgradeReason: e,
                      upgradeReasonSource: e,
                      viewingBillingPlan: "starter",
                    })
                  );
                },
              }),
            });
          }
          return (0, i.jsx)("div", {
            className: (0, v.A)(
              "w-full text-center flex flex-col justify-center items-center bg-gray-50/50",
              "edit" === y
                ? "shadow-md rounded-lg border border-gray-200"
                : "h-full"
            ),
            children: (0, i.jsxs)("div", {
              className:
                "flex flex-col justify-center items-center p-10 rounded-lg bg-primary-very-lightest/50 shadow border border-primary shadow-sm",
              children: [
                (0, i.jsx)("div", {
                  className:
                    "p-2 flex items-center justify-center rounded-lg bg-primary-lightest/50 rounded-full",
                  children: (0, i.jsx)(o.Z, {
                    className: "h-10 w-10 text-primary",
                  }),
                }),
                (0, i.jsx)("h3", {
                  className:
                    "mt-3 text-sm font-medium text-primary-dark text-[15px]",
                  children: "redirect" === C ? "Redirect" : "New form redirect",
                }),
                (0, i.jsx)("p", {
                  className: "mt-1 text-sm text-gray-500 max-w-xs",
                  children: (0, i.jsx)(i.Fragment, {
                    children:
                      "redirect" === C
                        ? (0, i.jsxs)(i.Fragment, {
                            children: [
                              "Upon reaching this page, users will be redirected to",
                              " ",
                              (0, i.jsx)("a", {
                                target: "_blank",
                                href: L.url,
                                rel: "noreferrer",
                                className:
                                  "underline text-gray-500 hover:text-gray-700",
                                children: L.url,
                              }),
                            ],
                          })
                        : (0, i.jsxs)(i.Fragment, {
                            children: [
                              "Upon reaching this page, users will be prompted to fill out a new form. ",
                              (0, i.jsx)("br", {}),
                              (0, i.jsx)("br", {}),
                              (
                                null === (t = k.newFormSettings) || void 0 === t
                                  ? void 0
                                  : t.flowPublicId
                              )
                                ? (0, i.jsx)(b.Z, {
                                    theme: "outline",
                                    className: "text-gray-400",
                                    icon: (0, i.jsx)(o.Z, {
                                      className: "h-4 w-4 mr-2 text-gray-400",
                                    }),
                                    onClick: () => {
                                      var e;
                                      window.open(
                                        "/editor/".concat(
                                          null === (e = k.newFormSettings) ||
                                            void 0 === e
                                            ? void 0
                                            : e.flowPublicId
                                        ),
                                        "_blank",
                                        "noopener,noreferrer"
                                      );
                                    },
                                    children: "See form",
                                  })
                                : (0, i.jsx)("div", {
                                    className: "text-gray-400",
                                    children:
                                      "Choose the form on the left-hand side settings.",
                                  }),
                            ],
                          }),
                  }),
                }),
              ],
            }),
          });
        };
    },
    15151: function (e, t, l) {
      l.d(t, {
        i: function () {
          return o;
        },
      });
      var i = l(835477),
        n = l(60728);
      let o = (e) => {
        let {
            backendModel: t,
            localStorageModel: l,
            stepToStartFrom: o,
            flowTemplate: r,
          } = e,
          s = (0, i._)({}, l);
        return (
          Object.keys(t).forEach((e) => {
            var i;
            let a = t[e],
              d = l[e];
            d &&
              e === o &&
              (null === (i = r.steps[e]) || void 0 === i ? void 0 : i.type) ===
                "form" &&
              (0, n.b)(r, o, t) &&
              (a = d),
              (s[e] = a);
          }),
          s
        );
      };
    },
    183674: function (e, t, l) {
      var i = l(824246),
        n = l(354513),
        o = l(526306),
        r = l(950609),
        s = l(374959),
        a = l(544082),
        d = l(10325),
        c = l(569363),
        u = l(165218);
      let m = l.n(u)()(
          Promise.all([
            l.e(49774),
            l.e(44387),
            l.e(7690),
            l.e(85312),
            l.e(12013),
            l.e(30816),
            l.e(4431),
            l.e(38579),
            l.e(48532),
            l.e(56827),
            l.e(50867),
            l.e(38759),
            l.e(64651),
            l.e(81353),
            l.e(87845),
            l.e(1505),
          ]).then(l.bind(l, 1505)),
          { loadableGenerated: { webpack: () => [1505] }, ssr: !1 }
        ),
        g = (e) => {
          let { children: t } = e;
          return (0, i.jsx)(i.Fragment, { children: t });
        };
      t.Z = () => {
        let e = (0, s.C)(o.kf),
          t = (0, s.C)(r.gh);
        return (
          (0, d.Z)(),
          (0, i.jsx)(
            "div",
            {
              className: "flex w-full h-full justify-between relative",
              children: (0, i.jsx)("div", {
                className: (0, c.A)(
                  "flex flex-col justify-between h-full w-full relative",
                  "edit" === t && "min-w-0"
                ),
                children: (0, i.jsx)("div", {
                  className: "flex w-full h-full",
                  children: (0, i.jsx)(n.ZP, {
                    ImageWrapper: g,
                    children: (0, i.jsx)(a.D_, { children: (0, i.jsx)(m, {}) }),
                  }),
                }),
              }),
            },
            e
          )
        );
      };
    },
    504659: function (e, t, l) {
      l.d(t, {
        Z: function () {
          return Z;
        },
      });
      var i = l(835477),
        n = l(805010),
        o = l(824246),
        r = l(157367),
        s = l(354513),
        a = l(757332),
        d = l(950609),
        c = l(734100),
        u = l(374959),
        m = l(827378),
        g = l(569363),
        h = l(332484),
        p = l(573787),
        x = l(738858),
        f = l(790218),
        v = l(458835),
        b = (e) => {
          let {
              animationsPaused: t,
              commonStartAnimationStyles: l,
              buttonText: i,
            } = e,
            n = (0, u.C)(x.mg),
            [s, a] = (0, m.useState)(),
            c = (0, f.S8)(),
            b = (0, u.C)(d.gh),
            C = async () => {
              if ("edit" === b) {
                (0, v.hP)("Go to preview mode to test your form", {
                  position: "top-center",
                  duration: 5e3,
                  description: "You are in the form editor",
                });
                return;
              }
              a(!0), await c({}), a(!1);
            };
          return n
            ? (0, o.jsxs)(o.Fragment, {
                children: [
                  (0, o.jsx)("div", { className: "mb-[60px]" }),
                  (0, o.jsx)("div", {
                    className: "flex fixed sm:block bottom-4 left-2 right-2 ",
                    children: (0, o.jsx)(p.g8, {
                      className: "w-full",
                      alignment: "center",
                      disabled: !1,
                      text: i,
                      sizingOverride: "extra_large",
                      onClick: C,
                      isLoading: s,
                    }),
                  }),
                ],
              })
            : (0, o.jsx)(r.rs, {
                delay: 0.3,
                play: "edit" !== b && !t,
                easeType: "ease-out",
                duration: 0.8,
                start: l,
                end: { opacity: 1, transform: "none" },
                children: (0, o.jsx)("div", {
                  className: "flex",
                  children: (0, o.jsx)(p.g8, {
                    alignment: "center",
                    disabled: !1,
                    text: i,
                    sizingOverride: "extra_large",
                    className: (0, g.A)(h.Z.buttonField),
                    onClick: C,
                    isLoading: s,
                  }),
                }),
              });
        },
        C = l(905362),
        y = l(544098),
        j = l(727124),
        w = l.n(j),
        N = l(637894);
      let T = () => {
          let e = (0, u.C)(x.eD);
          return (t) => {
            let l = "subtitle" === t ? N.l.subtitle : N.l.title,
              n = l.desktop;
            return (
              e && l.mobile && (n = (0, i._)({}, l.desktop, l.mobile)),
              (0, C.YJ)(n, 500, "1.3em")
            );
          };
        },
        S = (e) => {
          let {
              commonStartAnimationStyles: t,
              animationsPaused: l,
              evaluatedLabel: i,
              unevaluatedLabel: n,
              updateLabel: s,
            } = e,
            c = (0, u.C)(d.gh),
            m = (0, u.C)(x.VU),
            h = T(),
            p = (0, u.C)(a.DtK);
          return (0, o.jsx)(o.Fragment, {
            children: (0, o.jsx)(r.rs, {
              delay: p ? 0.3 : 0.1,
              play: "edit" !== c && !l,
              easeType: "ease-out",
              duration: 0.8,
              start: t,
              end: { opacity: 1, transform: "none" },
              children: (0, o.jsx)("div", {
                className: (0, g.A)(
                  "flex justify-center items-center mb-2 sm:mb-4 px-3 sm:px-5",
                  "edit" === c && "min-w-[400px] max-w-full"
                ),
                children: (0, o.jsx)(y.ZP, {
                  evaluatedLabel: i,
                  unevaluatedLabel: n,
                  customToolbar: N.U,
                  placeholder: (e) => {
                    let { isFocused: t } = e;
                    return (0, o.jsx)("span", {
                      className:
                        "whitespace-nowrap justify-center items-center flex italic",
                      style: {
                        color: w()(m.questionsColor)
                          .fade(t ? 0.8 : 0.4)
                          .string(),
                      },
                      children: "Type here",
                    });
                  },
                  onChange: (e) => {
                    s(e, "title");
                  },
                  textAlign: "center",
                  defaultBold: !0,
                  textSizingOverride: h("title"),
                }),
              }),
            }),
          });
        },
        k = (e) => {
          let {
              commonStartAnimationStyles: t,
              animationsPaused: l,
              evaluatedLabel: i,
              unevaluatedLabel: n,
              updateLabel: s,
            } = e,
            c = (0, u.C)(d.gh),
            m = (0, u.C)(x.VU),
            h = T(),
            p = (0, u.C)(a.DtK);
          return (0, o.jsx)(r.rs, {
            delay: p ? 0.2 : 0,
            play: "edit" !== c && !l,
            easeType: "ease-out",
            duration: 0.8,
            start: t,
            end: { opacity: 1, transform: "none" },
            children: (0, o.jsx)("div", {
              className: (0, g.A)(
                "flex justify-center items-center mb-3 sm:mb-10 px-5 sm:px-10",
                "edit" === c && "min-w-[400px] max-w-full"
              ),
              children: (0, o.jsx)(y.ZP, {
                evaluatedLabel: i,
                unevaluatedLabel: n,
                customToolbar: N.U,
                placeholder: (e) => {
                  let { isFocused: t } = e;
                  return (0, o.jsx)("div", {
                    className:
                      "whitespace-nowrap justify-center items-center flex italic",
                    style: {
                      color: w()(m.questionsColor)
                        .fade(t ? 0.85 : 0.6)
                        .string(),
                    },
                    children: "Description (optional)",
                  });
                },
                onChange: (e) => {
                  s(e, "subtitle");
                },
                defaultColorOverride: (0, C.VN)(m),
                textAlign: "center",
                textSizingOverride: h("subtitle"),
              }),
            }),
          });
        };
      var L = l(522398),
        _ = l(987832),
        F = l(809194),
        P = l(974681),
        Z = () => {
          let e = (0, u.T)(),
            t = (0, u.C)(a.AHN),
            l = t.template,
            h = (0, u.C)(d.F9),
            p = (0, u.C)(d.gh),
            x = (0, u.C)(a.MPB),
            f = (0, u.C)(a.VyW),
            v = (0, u.C)(a.Ajl),
            C = (0, u.C)(a.nbF),
            y = (0, m.useMemo)(
              () =>
                (0, P.SB)(l, t.id, h, {
                  translations: C,
                  currentLanguage: v,
                  defaultLanguage: f,
                }),
              [t.id, h, C, v, f, l]
            ),
            j = (o, r) => {
              e(
                (0, a.QBs)({
                  stepId: t.id,
                  stepTemplate: (0, n._)((0, i._)({}, l), { [r]: o }),
                })
              );
            },
            w = y.buttonText || "Start",
            N = (0, s.d9)(l.extraImage, !0),
            T = !x && "live" === p,
            Z = y.subtitle && !(0, c.isRichLabelEmpty)(y.subtitle),
            A =
              "edit" === p
                ? {}
                : { opacity: 0, transform: "translateY(-10px)" },
            { divRef: O } = (0, _.V)({ manualPadding: 5 });
          return (0, o.jsx)("div", {
            className:
              "flex justify-center items-center w-full h-full relative",
            children: (0, o.jsx)("div", {
              className: (0, g.A)(
                "m-auto max-h-full w-full ",
                "edit" !== p &&
                  ((0, L.rp)() ? "overflow-y-hidden" : "overflow-y-auto")
              ),
              ref: O,
              children: (0, o.jsxs)(
                "div",
                {
                  className:
                    "flex  justify-center items-center flex-col  w-full min-h-full my-10",
                  children: [
                    N &&
                      (0, o.jsx)("div", {
                        className:
                          "relative flex justify-center mb-10 px-3 sm:px-5",
                        children: (0, o.jsx)(r.rs, {
                          delay: 0.1,
                          play: "edit" !== p && !T,
                          easeType: "ease-out",
                          duration: 0.8,
                          start: A,
                          end: { opacity: 1, transform: "none" },
                          children: (0, o.jsx)("img", {
                            src: N,
                            alt: "Center image",
                            className: "max-w-full rounded",
                            style: { maxHeight: "20vh" },
                          }),
                        }),
                      }),
                    (0, o.jsx)(S, {
                      evaluatedLabel: y.title,
                      unevaluatedLabel: l.title,
                      updateLabel: j,
                      commonStartAnimationStyles: A,
                      animationsPaused: T,
                    }),
                    (Z || "edit" === p) &&
                      (0, o.jsx)(k, {
                        commonStartAnimationStyles: A,
                        animationsPaused: T,
                        evaluatedLabel: y.subtitle,
                        unevaluatedLabel: l.subtitle,
                        updateLabel: j,
                      }),
                    (0, o.jsx)(b, {
                      animationsPaused: T,
                      commonStartAnimationStyles: A,
                      buttonText: w,
                    }),
                    (0, o.jsx)(F.R, {
                      alignment: "center",
                      extraTopPadding: !0,
                    }),
                  ],
                },
                "cover-page-".concat(null == t ? void 0 : t.id)
              ),
            }),
          });
        };
    },
    693024: function (e, t, l) {
      var i = l(835477),
        n = l(805010),
        o = l(824246),
        r = l(734100),
        s = l(60074),
        a = l(757332),
        d = l(195389),
        c = l(950609),
        u = l(738858),
        m = l(374959),
        g = l(827378),
        h = l(91725),
        p = l(543148),
        x = l(463713),
        f = l(332484),
        v = l(573787),
        b = l(14943),
        C = l(313271),
        y = l(750329),
        j = l(629861),
        w = l(458835),
        N = l(569363),
        T = l(936734),
        S = l(727124),
        k = l.n(S),
        L = l(719023),
        _ = l(950755),
        F = l(522398),
        P = l(704578),
        Z = l(481307),
        A = l(544082),
        O = l(469004),
        B = l(908715),
        U = l(974681);
      let E = (e) => {
        let t = (0, m.T)(),
          l = (0, m.C)(c.kf),
          o = (0, m.C)(c.gh),
          r = (0, g.useCallback)(
            (r, s) => {
              if ("edit" !== o || !l) return;
              let d = (0, n._)((0, i._)({}, e), {
                email: (0, i._)(
                  {},
                  e.email,
                  r && { loginTitle: r },
                  s && { loginCaption: s }
                ),
              });
              t((0, a.QBs)({ stepId: l, stepTemplate: d }));
            },
            [t, l, o, e]
          );
        if ("edit" === o) return r;
      };
      t.Z = function (e) {
        var t;
        let { loginPageTemplate: l } = e,
          [S, I] = (0, g.useState)(""),
          [M, q] = (0, g.useState)(!1),
          [z, R] = (0, g.useState)(!1),
          [V, G] = (0, g.useState)(),
          D = (0, m.C)(d.AT),
          Q = (0, m.C)(c.S_),
          { t: H } = (0, x.T)(),
          W = (0, m.C)(c.gh),
          [K, X] = (0, g.useState)(""),
          [$, Y] = (0, g.useState)(!1),
          J = (0, m.C)(a.uCB),
          ee = (0, m.C)(u.VU),
          et = (0, m.C)(c.F9),
          el = (0, m.C)(a.VyW),
          ei = (0, m.C)(a.nbF),
          en = (0, m.C)(a.Ajl),
          { stepId: eo } = (0, m.C)(d.dX),
          er = (0, O.E)(l),
          es = (0, g.useMemo)(
            () =>
              (0, n._)((0, i._)({}, l), {
                email: (0, n._)((0, i._)({}, l.email), {
                  loginTitle: er || l.email.loginTitle,
                }),
              }),
            [l, er]
          ),
          ea = (0, g.useMemo)(
            () =>
              (0, U.SB)(es, eo, et, {
                defaultLanguage: el,
                currentLanguage: en,
                translations: ei,
              }).email,
            [es, et, el, en, ei, eo]
          ),
          ed = (0, m.C)(_.te),
          ec = async (e) => {
            if ((e.preventDefault(), G(void 0), "edit" === W)) {
              (0, w.hP)("Go to preview mode to test out your form.", {
                duration: 5e3,
                position: "top-center",
              });
              return;
            }
            R(!0);
            try {
              let e = await (0, P.UX)(
                ed,
                "/v1/flow/login/respondent/"
                  .concat(J, "/sendMagicLink?mode=")
                  .concat(W),
                "POST",
                { email: S }
              );
              (null == e ? void 0 : e.success) && q(!0);
            } catch (e) {
              G((null == e ? void 0 : e.message) || e);
            }
            R(!1);
          },
          eu = H("Login to continue"),
          em = (0, m.C)(c.nx),
          eg = (0, m.C)(c.Bp),
          eh = E(es),
          ep = (0, m.C)(a.J$G),
          ex = (0, m.T)(),
          ef = async () => {
            if ("edit" === W) {
              (0, w.je)("Go to preview mode to test out your login page");
              return;
            }
            if (!em) {
              s.Tb(Error("Session missing onAttemptPinVerification")),
                (0, w.je)("Session missing");
              return;
            }
            try {
              if (!eo) throw Error("Login step id missing");
              Y(!0),
                await (0, B.Fj)({
                  model: et,
                  sessionUuid: eg,
                  mode: W,
                  flowPublicIdentifier: J,
                  dispatch: ex,
                  loginStepId: eo,
                  sessionToken: em,
                  maybeLoginPin: K,
                  maybeLoginEmail: S,
                  flowTemplate: D,
                  agentLocation: ed,
                }),
                Y(!1);
            } catch (e) {
              (0, Z.p)(e),
                (0, w.je)("".concat(e.message), {
                  position: "top-center",
                  duration: 5e3,
                }),
                Y(!1);
              return;
            }
          },
          ev = k()(ee.questionsColor).fade(0.55).hsl().string(),
          eb = "edit" === W || ((0, w.zd)() && "fullscreen" !== (0, F.r5)()),
          eC = (0, w.Wi)(),
          ey =
            (null === (t = es.email.loginMethods) || void 0 === t
              ? void 0
              : t.length) > 0
              ? es.email.loginMethods
              : ["otp"],
          ej = ey.includes("google") && !eC;
        return (0, o.jsx)(A._0, {
          children: (0, o.jsxs)("div", {
            className: "mt-4 mb-6 ",
            children: [
              (0, o.jsx)(O.Q, {
                evaluatedTitleTemplate: ea.loginTitle,
                evaluatedCaptionTemplate: ea.loginCaption,
                titleTemplate: es.email.loginTitle,
                captionTemplate: es.email.loginCaption,
                defaultTitle: eu,
                onUpdate: eh,
                legacyTitleOverride: er,
              }),
              M
                ? (0, o.jsxs)("div", {
                    className: "flex w-full flex-col px-5 pt-6 md:px-7",
                    children: [
                      (0, o.jsx)(j.Z, {
                        label: H("Check your email and provide the pin below"),
                        subLabel: H("Make sure to check your spam folder."),
                        className: "pl-[22px] mb-4 mt-2",
                        dataCy: "login-pin-input",
                        labelStyles: { color: ee.questionsColor },
                        bold: !0,
                        children: (0, o.jsx)("div", {
                          className: (0, N.A)(ep && "flex justify-end"),
                          style: { direction: "ltr", textAlign: "left" },
                          children: (0, o.jsx)(h.u, {
                            length: r.LOGIN_PIN_LENGTH,
                            onChange: (e, t, l) => X(l.join("")),
                            borderColor: ee.borderColor,
                            focusBorderColor: ee.primaryColor,
                            inputStyle: { color: ee.questionsColor },
                          }),
                        }),
                      }),
                      (0, o.jsxs)("div", {
                        className: "flex justify-between mt-4",
                        children: [
                          (0, o.jsx)(v.g8, {
                            alignment: "center",
                            hideShadow: !0,
                            text: H("Resend pin"),
                            backgroundColor: ee.questionsBackgroundColor,
                            textColorOverride: ev,
                            onClick: async () => {
                              I(""), X(""), q(!1);
                            },
                            isLoading: !1,
                            className: (0, N.A)("rounded-md", f.Z.backButton),
                            style: {},
                          }),
                          (0, o.jsx)("div", {
                            className: "flex justify-end",
                            children: (0, o.jsx)(v.g8, {
                              alignment: "right",
                              disabled: K.length !== r.LOGIN_PIN_LENGTH,
                              text: H("Continue"),
                              isLoading: $,
                              onClick: ef,
                            }),
                          }),
                        ],
                      }),
                    ],
                  })
                : (0, o.jsxs)("div", {
                    className: "mt-4 sm:mx-auto sm:w-full sm:max-w-sm",
                    children: [
                      1 === ey.length &&
                        eC &&
                        "google" === ey[0] &&
                        (0, o.jsx)(b.Z, {
                          type: "warning",
                          title: "Google login is not supported in embeds",
                          children:
                            "Please enable email login method instead or share the form link outside of an embed.",
                        }),
                      ej &&
                        (0, o.jsxs)("div", {
                          className: "mt-7 ",
                          children: [
                            (0, o.jsx)(v.g8, {
                              activeThemeOverride: ee,
                              style: { borderColor: ee.borderColor },
                              labelClassName: "relative",
                              customReactButtonContent: (0, o.jsxs)("div", {
                                className:
                                  "flex items-center w-full text-blue-500 text-base  justify-center",
                                children: [
                                  (0, o.jsx)(T._8, {}),
                                  (0, o.jsx)("div", {
                                    className: "ml-3",
                                    children: "Sign in with Google",
                                  }),
                                ],
                              }),
                              text: "",
                              backgroundColor: "white",
                              onClick: async () => {
                                let e = (0, L.rr)(ed);
                                window.location.href = ""
                                  .concat(e, "/v1/flow/login/respondent/")
                                  .concat(J, "/googleLogin?mode=")
                                  .concat(W, "&originalUrl=")
                                  .concat(
                                    encodeURIComponent(window.location.href)
                                  );
                              },
                              className: (0, N.A)(
                                "flex w-full justify-center rounded-md   text-sm font-semibold leading-6 shadow-sm"
                              ),
                              type: "submit",
                              alignment: "full",
                              sizingOverride: "medium",
                            }),
                            ey.includes("otp") &&
                              (0, o.jsxs)("div", {
                                className: "my-6 relative mt-8 ",
                                children: [
                                  (0, o.jsx)("div", {
                                    className:
                                      "absolute inset-0 flex items-center",
                                    "aria-hidden": "true",
                                    children: (0, o.jsx)("div", {
                                      className: "w-full border-t ",
                                      style: { borderColor: ee.borderColor },
                                    }),
                                  }),
                                  (0, o.jsx)("div", {
                                    className:
                                      "relative flex justify-center text-sm",
                                    children: (0, o.jsx)("span", {
                                      className: "px-2",
                                      style: {
                                        backgroundColor:
                                          ee.questionsBackgroundColor,
                                        color: ee.slightlyFadedQuestionsColor,
                                      },
                                      children: H("Or"),
                                    }),
                                  }),
                                ],
                              }),
                          ],
                        }),
                      ey.includes("otp") &&
                        (0, o.jsxs)("form", {
                          onSubmit: ec,
                          className: "space-y-6",
                          children: [
                            "edit" === W &&
                              (0, o.jsx)(o.Fragment, {
                                children: (0, o.jsx)(b.Z, {
                                  type: "success",
                                  className: "mb-6",
                                  customBackgroundColor: ee.isDark
                                    ? ee.questionsBackgroundColor
                                    : void 0,
                                  title: "Email login is enabled",
                                  children:
                                    "Test your form in preview mode. Users will be prompted to verify their email address the first time they submit a form.",
                                }),
                              }),
                            (0, o.jsxs)(o.Fragment, {
                              children: [
                                (0, o.jsx)("div", {
                                  children: (0, o.jsx)(j.Z, {
                                    label: H("Email"),
                                    leftLabelClassName:
                                      "!font-medium !leading-6 ",
                                    bold: !0,
                                    color: ee.questionsColor,
                                    children: (0, o.jsx)(y.Fx, {
                                      activeTheme: ee,
                                      children: (0, o.jsx)(C.Z, {
                                        value: S,
                                        autoFocus: !eb,
                                        onChange: (e) => {
                                          I(e);
                                        },
                                        type: "email",
                                        Icon: p.b,
                                        "aria-required": !ej,
                                      }),
                                    }),
                                  }),
                                }),
                                (0, o.jsxs)("div", {
                                  children: [
                                    (0, o.jsx)(v.g8, {
                                      activeThemeOverride: ee,
                                      text:
                                        ea.loginButtonText || H("Verify email"),
                                      backgroundColor: ee.primaryColor,
                                      className: (0, N.A)(
                                        "flex w-full justify-center rounded-md   text-sm font-semibold leading-6 shadow-sm",
                                        f.Z.buttonField
                                      ),
                                      type: "submit",
                                      alignment: "full",
                                      sizingOverride: "medium",
                                      isLoading: z,
                                    }),
                                    (V || Q) &&
                                      (0, o.jsx)("div", {
                                        className: "text-sm  mt-2",
                                        style: { color: ee.errorColor },
                                        children: V || Q,
                                      }),
                                  ],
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
      };
    },
    587113: function (e, t, l) {
      var i = l(835477),
        n = l(805010),
        o = l(824246),
        r = l(195389),
        s = l(757332),
        a = l(950609),
        d = l(738858),
        c = l(374959),
        u = l(827378),
        m = l(573787),
        g = l(313271),
        h = l(750329),
        p = l(983496),
        x = l(60074),
        f = l(463713),
        v = l(332484),
        b = l(14943),
        C = l(950755),
        y = l(790218),
        j = l(458835),
        w = l(569363),
        N = l(704578),
        T = l(544082),
        S = l(469004),
        k = l(908715),
        L = l(481307),
        _ = l(974681);
      let F = (e) => {
        let t = (0, c.T)(),
          l = (0, c.C)(a.kf),
          o = (0, c.C)(a.gh),
          r = (0, u.useCallback)(
            (r, a) => {
              if ("edit" !== o || !l) return;
              let d = (0, n._)((0, i._)({}, e), {
                password: (0, i._)(
                  {},
                  e.password,
                  r && { loginTitle: r },
                  a && { loginCaption: a }
                ),
              });
              t((0, s.QBs)({ stepId: l, stepTemplate: d }));
            },
            [t, l, o, e]
          );
        if ("edit" === o) return r;
      };
      t.Z = function (e) {
        let { loginPageTemplate: t, loginStepId: l } = e,
          i = (0, c.C)(a.gh),
          n = (0, c.C)(d.VU),
          P = (0, c.C)(r.AT),
          Z = (0, c.C)(a.nx),
          { t: A } = (0, f.T)(),
          O = (0, c.C)(a.Bp),
          B = (0, c.C)(s.uCB),
          U = (0, c.C)(s.qpS),
          [E, I] = (0, u.useState)(""),
          [M, q] = (0, u.useState)(),
          [z, R] = (0, u.useState)(!1),
          V = (0, c.C)(C.te),
          { request: G, error: D } = (0, N._r)(
            V,
            "/v1/flow/login/password/".concat(B, "/checkPassword"),
            "POST"
          ),
          Q = (0, c.C)(a.F9),
          H = (0, c.T)(),
          W = (0, c.C)(s.VyW),
          K = (0, c.C)(s.Ajl),
          X = (0, c.C)(s.nbF),
          $ = (0, y.S8)(),
          Y = (0, u.useMemo)(
            () =>
              (0, _.SB)(t, l, Q, {
                defaultLanguage: W,
                currentLanguage: K,
                translations: X,
              }).password,
            [t, Q, l, W, K, X]
          ),
          J = async () => {
            if ("edit" === i) {
              (0, j.hP)("Go to preview mode to test out your form.", {
                duration: 5e3,
                position: "top-center",
              });
              return;
            }
            q(void 0);
            try {
              if (!Z) {
                x.Tb(Error("Session missing passwordverification")),
                  (0, j.je)("Session missing");
                return;
              }
              if (!O) throw Error("Unexpected - no submissionId");
              let e = await G({
                providedPassword: E,
                mode: i,
                model: Q,
                sessionUuid: O,
                sessionToken: Z,
              });
              if (null == e ? void 0 : e.isAuthenticated) {
                H((0, a.B_)({ loginPassword: E }));
                let t = (0, k.fy)({
                  newModel: null == e ? void 0 : e.newModel,
                  oldModel: Q,
                  loginStepId: l,
                  flowTemplate: P,
                });
                e.currentUpdateSequenceNumber &&
                  H(
                    (0, a.Rp)({
                      mode: i,
                      flowPublicIdentifier: B,
                      sequenceNumber: e.currentUpdateSequenceNumber,
                    })
                  ),
                  t &&
                    (H(
                      (0, a.QB)({
                        flowPublicIdentifier: B,
                        mode: i,
                        newModel: t,
                      })
                    ),
                    U &&
                      (await $({
                        newModel: t,
                        sequenceNumberOverride: e.currentUpdateSequenceNumber,
                      })));
              }
            } catch (e) {
              (0, L.p)(e), q(e.message);
            }
          },
          ee = F(t),
          et = (0, S.E)(t),
          el = A("Enter password to continue");
        return (0, o.jsx)(T._0, {
          children: (0, o.jsxs)("div", {
            className: "mt-4 mb-7",
            children: [
              (0, o.jsx)(S.Q, {
                evaluatedTitleTemplate: Y.loginTitle,
                evaluatedCaptionTemplate: Y.loginCaption,
                titleTemplate: t.password.loginTitle,
                captionTemplate: t.password.loginCaption,
                defaultTitle: el,
                onUpdate: ee,
                legacyTitleOverride: et,
              }),
              (0, o.jsx)("div", {
                className: "mt-4 sm:mx-auto sm:w-full sm:max-w-sm",
                children: (0, o.jsxs)("form", {
                  onSubmit: async (e) => {
                    e.preventDefault(), R(!0), await J(), R(!1);
                  },
                  className: "flex flex-col !cursor-default",
                  children: [
                    "edit" === i &&
                      (0, o.jsx)(o.Fragment, {
                        children:
                          "" === t.password.password
                            ? (0, o.jsx)(b.Z, {
                                type: "warning",
                                className: "mb-6",
                                title: "No password has been set yet",
                                children: (0, o.jsx)(o.Fragment, {
                                  children:
                                    "Login setup is not complete, configure a password on the left hand side",
                                }),
                              })
                            : (0, o.jsx)(b.Z, {
                                type: "success",
                                className: "mb-6",
                                customBackgroundColor: n.isDark
                                  ? n.questionsBackgroundColor
                                  : void 0,
                                title: "Password protection is enabled",
                                children:
                                  "Test your form in preview mode. All users will be prompted to enter the provided password.",
                              }),
                      }),
                    (0, o.jsx)(h.Fx, {
                      activeTheme: n,
                      children: (0, o.jsx)(g.Z, {
                        type: "password",
                        autoFocus: "edit" !== i,
                        placeholder: A("Enter password"),
                        onChange: I,
                        value: E,
                        Icon: p.k,
                        "aria-required": !0,
                      }),
                    }),
                    (0, o.jsxs)("div", {
                      className: "mt-6",
                      children: [
                        (0, o.jsx)(m.g8, {
                          alignment: "full",
                          className: (0, w.A)(
                            "flex w-full justify-center rounded-md   text-sm font-semibold leading-6 shadow-sm",
                            v.Z.buttonField
                          ),
                          text: Y.loginButtonText || A("Continue"),
                          disabled: !1,
                          type: "submit",
                          isLoading: z,
                        }),
                        (M || D) &&
                          (0, o.jsx)("div", {
                            className: "text-sm  mt-2",
                            style: { color: n.errorColor },
                            children: M || D,
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      };
    },
    662666: function (e, t, l) {
      var i = l(835477),
        n = l(805010),
        o = l(824246),
        r = l(757332),
        s = l(950609),
        a = l(738858),
        d = l(374959),
        c = l(827378),
        u = l(543148),
        m = l(463713),
        g = l(332484),
        h = l(573787),
        p = l(14943),
        x = l(313271),
        f = l(750329),
        v = l(629861),
        b = l(458835),
        C = l(569363),
        y = l(950755),
        j = l(704578),
        w = l(544082),
        N = l(974681),
        T = l(469004),
        S = l(195389);
      let k = (e) => {
        let t = (0, d.T)(),
          l = (0, d.C)(s.kf),
          o = (0, d.C)(s.gh),
          a = (0, c.useCallback)(
            (s, a) => {
              if ("edit" !== o || !l) return;
              let d = (0, n._)((0, i._)({}, e), {
                sso: (0, i._)(
                  {},
                  e.sso,
                  s && { loginTitle: s },
                  a && { loginCaption: a }
                ),
              });
              t((0, r.QBs)({ stepId: l, stepTemplate: d }));
            },
            [t, l, o, e]
          );
        if ("edit" === o) return a;
      };
      t.Z = function (e) {
        let { loginPageTemplate: t } = e,
          [l, i] = (0, c.useState)(""),
          [n, L] = (0, c.useState)(!1),
          [_, F] = (0, c.useState)(),
          P = (0, d.C)(s.S_),
          { t: Z } = (0, m.T)(),
          A = (0, d.C)(s.gh),
          O = (0, d.C)(r.uCB),
          B = (0, d.C)(a.VU),
          U = (0, d.C)(s.F9),
          E = (0, d.C)(r.VyW),
          { stepId: I } = (0, d.C)(S.dX),
          M = (0, d.C)(r.nbF),
          q = (0, d.C)(r.Ajl),
          z = (0, c.useMemo)(
            () =>
              (0, N.SB)(t, I, U, {
                translations: M,
                currentLanguage: q,
                defaultLanguage: E,
              }).sso,
            [t, U, I, E, q, M]
          ),
          R = (0, d.C)(y.te),
          V = async (e) => {
            if ((e.preventDefault(), "edit" === A)) {
              (0, b.hP)("Go to preview mode to test out your form.", {
                duration: 5e3,
                position: "top-center",
              });
              return;
            }
            L(!0), F(void 0);
            try {
              let e = await (0, j.UX)(
                R,
                "/v1/flow/login/respondent/"
                  .concat(O, "/ssoRespondentLogin?mode=")
                  .concat(A, "&email=")
                  .concat(encodeURIComponent(l), "&originalUrl=")
                  .concat(encodeURIComponent(window.location.href)),
                "POST",
                { email: l, url: window.location.href }
              );
              if (!(null == e ? void 0 : e.authorizationUrl))
                throw Error(
                  "Single sign-on not enabled for this domain. Contact the form owner."
                );
              window.location.href = e.authorizationUrl;
            } catch (e) {
              F((null == e ? void 0 : e.message) || e);
            }
            L(!1);
          },
          G = Z("Login to continue"),
          D = (0, T.E)(t),
          Q = k(t);
        return (0, o.jsx)(w._0, {
          children: (0, o.jsxs)("div", {
            className: "mt-4 mb-6 ",
            children: [
              (0, o.jsx)(T.Q, {
                evaluatedTitleTemplate: z.loginTitle,
                evaluatedCaptionTemplate: z.loginCaption,
                titleTemplate: t.sso.loginTitle,
                captionTemplate: t.sso.loginCaption,
                defaultTitle: G,
                onUpdate: Q,
                legacyTitleOverride: D,
              }),
              (0, o.jsx)("div", {
                className: "mt-4 sm:mx-auto sm:w-full sm:max-w-sm",
                children: (0, o.jsxs)("form", {
                  onSubmit: V,
                  className: "space-y-6",
                  children: [
                    "edit" === A &&
                      (0, o.jsx)(o.Fragment, {
                        children: (0, o.jsx)(p.Z, {
                          type: "success",
                          className: "mb-6",
                          customBackgroundColor: B.isDark
                            ? B.questionsBackgroundColor
                            : void 0,
                          title: "SSO login is enabled",
                          children:
                            "Test your form in preview mode. Users will be prompted to login with SSO the first time they submit a form on a device.",
                        }),
                      }),
                    (0, o.jsx)("div", {
                      children: (0, o.jsx)(v.Z, {
                        label: Z("Email"),
                        leftLabelClassName: "!font-medium !leading-6 ",
                        bold: !0,
                        color: B.questionsColor,
                        children: (0, o.jsx)(f.Fx, {
                          activeTheme: B,
                          children: (0, o.jsx)(x.Z, {
                            value: l,
                            autoFocus: "edit" !== A,
                            onChange: (e) => {
                              i(e);
                            },
                            type: "email",
                            Icon: u.b,
                            "aria-required": !0,
                          }),
                        }),
                      }),
                    }),
                    (0, o.jsxs)("div", {
                      children: [
                        (0, o.jsx)(h.g8, {
                          activeThemeOverride: B,
                          text: z.loginButtonText || Z("Sign in with SSO"),
                          backgroundColor: B.primaryColor,
                          className: (0, C.A)(
                            "flex w-full justify-center rounded-md   text-sm font-semibold leading-6 shadow-sm",
                            g.Z.buttonField
                          ),
                          type: "submit",
                          alignment: "full",
                          sizingOverride: "medium",
                          isLoading: n,
                        }),
                        (_ || P) &&
                          (0, o.jsx)("div", {
                            className: "text-sm  mt-2",
                            style: { color: B.errorColor },
                            children: _ || P,
                          }),
                      ],
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      };
    },
    469004: function (e, t, l) {
      l.d(t, {
        E: function () {
          return f;
        },
        Q: function () {
          return v;
        },
      });
      var i = l(824246),
        n = l(485495),
        o = l(891362),
        r = l(544098),
        s = l(727124),
        a = l.n(s),
        d = l(950609),
        c = l(738858),
        u = l(374959),
        m = l(827378),
        g = l(569363),
        h = l(699785),
        p = l(530203);
      let x = {
          toolbarModule: [
            [{ header: [1, 2, 3, 4, 5, !1] }],
            ["bold", "italic", "underline"],
            [{ color: n.i }],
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
        },
        f = (e) => {
          var t;
          let l =
            null ===
              (t = Object.values(e.widgets || {}).find(
                (e) => "Text" === e.type
              )) || void 0 === t
              ? void 0
              : t.template;
          return null == l ? void 0 : l.contents;
        },
        v = (e) => {
          var t;
          let {
              evaluatedTitleTemplate: l,
              evaluatedCaptionTemplate: n,
              titleTemplate: s,
              captionTemplate: f,
              defaultTitle: v,
              legacyTitleOverride: b,
              onUpdate: C,
            } = e,
            y = (0, u.C)(c.VU),
            j =
              null == s
                ? void 0
                : null === (t = s.logic) || void 0 === t
                ? void 0
                : t.value,
            w =
              j === h.T ||
              !(null == j ? void 0 : j.replace(/<\/?[^>]+(>|$)/g, "")),
            N = !!b,
            T = (0, m.useMemo)(
              () => ({ title: w && b ? b : s, caption: f }),
              [w, f, b, s]
            ),
            S = (0, u.C)(d.gh),
            k = "edit" === S || n,
            L = (0, u.C)(c.vB),
            _ = (0, p.G)(s.logic.value) || "div",
            F = (0, p.G)(f.logic.value) || "div";
          return (0, i.jsxs)("div", {
            className:
              "sm:mx-auto sm:w-full sm:max-w-sm flex flex-col items-center",
            children: [
              L && (0, i.jsx)(o.Z, { className: "mb-4" }),
              (0, i.jsx)(r.ZP, {
                evaluatedLabel:
                  w && !N ? "<h2><strong>".concat(v, "</strong></h2>") : l,
                unevaluatedLabel: T.title,
                customToolbar: x,
                placeholder: (e) => {
                  let { isFocused: t } = e;
                  return (0, i.jsx)(_, {
                    className:
                      "whitespace-nowrap justify-center items-center flex text-center text-2xl font-bold tracking-tight duration-200",
                    style: {
                      color: a()(y.questionsColor)
                        .fade(t ? 0.8 : 0)
                        .string(),
                    },
                    children: v,
                  });
                },
                onChange: (e) => {
                  null == C || C(e, void 0);
                },
                textAlign: "center",
              }),
              k &&
                (0, i.jsx)("div", {
                  className: (0, g.A)(
                    "flex justify-center items-center mt-[6px]",
                    "edit" === S && "min-w-[400px] max-w-full"
                  ),
                  children: (0, i.jsx)(r.ZP, {
                    evaluatedLabel: n,
                    unevaluatedLabel: f,
                    customToolbar: x,
                    placeholder: (e) => {
                      let { isFocused: t } = e;
                      return (0, i.jsx)(F, {
                        className:
                          "whitespace-nowrap justify-center items-center flex italic duration-200",
                        style: {
                          color: a()(y.questionsColor)
                            .fade(t ? 0.85 : 0.6)
                            .string(),
                        },
                        children: "Description (optional)",
                      });
                    },
                    onChange: (e) => {
                      console.log("newValue: ", e), null == C || C(void 0, e);
                    },
                    defaultColorOverride: y.slightlyFadedQuestionsColor,
                    textAlign: "center",
                  }),
                }),
            ],
          });
        };
    },
    908715: function (e, t, l) {
      l.d(t, {
        Fj: function () {
          return m;
        },
        dP: function () {
          return g;
        },
        fy: function () {
          return u;
        },
      });
      var i = l(950609),
        n = l(734100),
        o = l(551474),
        r = l(15151),
        s = l(161320),
        a = l.n(s),
        d = l(686950),
        c = l(704578);
      let u = (e) => {
          let t,
            { newModel: l, oldModel: i, loginStepId: n, flowTemplate: o } = e,
            s = l.stepHistory,
            a = s;
          s && s.path.length > 0
            ? (t = s.path[s.path.length - 1])
            : (a = { path: [n] });
          let d = (0, r.i)({
            backendModel: l,
            flowTemplate: o,
            localStorageModel: i,
            stepToStartFrom: t === n ? void 0 : t,
          });
          return (d.stepHistory = a), d;
        },
        m = async (e) => {
          let {
              model: t,
              sessionUuid: l,
              mode: r,
              flowPublicIdentifier: s,
              dispatch: a,
              loginStepId: m,
              sessionToken: g,
              maybeLoginPin: h,
              maybeLoginEmail: p,
              flowTemplate: x,
              agentLocation: f,
            } = e,
            v = (0, o.vl)()[n.MAGIC_LINK_LOGIN_TOKEN_PARAMETER],
            b = await (0, c.UX)(
              f,
              "/v1/flow/login/respondent/"
                .concat(s, "/profile")
                .concat(
                  v
                    ? "?"
                        .concat(n.MAGIC_LINK_LOGIN_TOKEN_PARAMETER, "=")
                        .concat(v)
                    : ""
                ),
              "POST",
              {
                sessionUuid: l,
                model: t,
                mode: r,
                sessionToken: g,
                urlParams: (0, o.vl)(),
                maybeLoginPin: h,
                maybeLoginEmail: p,
              }
            );
          if (!b) throw Error("No response from login");
          b.cookieKey && b.token && (0, d.$7)(b.cookieKey, b.token),
            (null == b ? void 0 : b.respondent) &&
              a(
                (0, i.P2)({
                  respondent: b.respondent,
                  submissionLimitReachedForLoginForm:
                    b.submissionLimitReachedForForm,
                  inProgressFlowSession: b.inProgressFlowSession,
                })
              ),
            b.currentUpdateSequenceNumber &&
              a(
                (0, i.Rp)({
                  mode: r,
                  flowPublicIdentifier: s,
                  sequenceNumber: b.currentUpdateSequenceNumber,
                })
              );
          let C = u({
            newModel: b.model,
            oldModel: t,
            loginStepId: m,
            flowTemplate: x,
          });
          C && a((0, i.QB)({ flowPublicIdentifier: s, mode: r, newModel: C }));
          let y =
            C.stepHistory.path.filter((e) => e !== m).length > 0
              ? C.stepHistory.path[C.stepHistory.path.length - 1]
              : void 0;
          y &&
            a(
              (0, i.D7)({
                flowPublicIdentifier: s,
                stepId: y,
                existingStepHistory: C.stepHistory.path,
                mode: r,
              })
            );
        },
        g = (e) => {
          if (!e) return "never";
          let t = a()(),
            l = a()(e);
          return 7 > t.diff(l, "days") ? l.fromNow() : l.format("lll");
        };
    },
    699301: function (e, t, l) {
      l.d(t, {
        $: function () {
          return s;
        },
        R: function () {
          return r;
        },
      });
      var i = l(835477),
        n = l(805010),
        o = l(827378);
      let r = {
          zIndex: 1e3,
          position: "fixed",
          pointerEvents: "none",
          width: "100%",
          height: "100%",
          top: 0,
          left: 0,
        },
        s = () => {
          let e = (0, o.useRef)(null),
            t = (0, o.useCallback)((t) => {
              e.current = t;
            }, []),
            l = (0, o.useCallback)((t, l) => {
              var o;
              null === (o = e.current) ||
                void 0 === o ||
                o.call(
                  e,
                  (0, n._)((0, i._)({}, l), {
                    origin: { y: 0.7 },
                    particleCount: Math.floor(200 * t),
                  })
                );
            }, []);
          return {
            fire: (0, o.useCallback)(() => {
              l(0.25, { spread: 26, startVelocity: 55 }),
                l(0.2, { spread: 60 }),
                l(0.35, { spread: 100, decay: 0.91, scalar: 0.8 }),
                l(0.1, {
                  spread: 120,
                  startVelocity: 25,
                  decay: 0.92,
                  scalar: 1.2,
                }),
                l(0.1, { spread: 120, startVelocity: 45 });
            }, [l]),
            getInstance: t,
          };
        };
    },
    508379: function (e, t, l) {
      var i = l(824246),
        n = l(727124),
        o = l.n(n),
        r = l(950609),
        s = l(374959),
        a = l(981841);
      l(732e3);
      var d = l(871866),
        c = l.n(d),
        u = l(774315),
        m = l(569363),
        g = l(719023),
        h = l(738858),
        p = l(116042);
      let x = (e) => {
          let t = o()(e);
          return 0.1 > o()(t).luminosity()
            ? t.mix(o()("white"), 0.1).hsl().string()
            : o()(t).isDark()
            ? t.mix(o()("white"), 0.25).hsl().string()
            : t.darken(0.05).hsl().string();
        },
        f = (e) => {
          let t = null == e ? void 0 : e.backgroundColor,
            l = null == e ? void 0 : e.questionsBackgroundColor,
            i = t || c().gray[100],
            n = l || c().white;
          return {
            backgroundColor: i,
            baseColor: x(n),
            highlightColor: o()(n).darken(0.015).hsl().string(),
            formBackgroundColor: n,
          };
        };
      t.Z = (e) => {
        let { activeTheme: t } = e,
          l = "live" === (0, s.C)(r.gh),
          n = (0, s.C)(h.eD),
          [o] = (0, u.useQueryParam)(g.zA, u.StringParam),
          d =
            l || "yes" === o
              ? "calc(100vh)"
              : "calc(100vh - ".concat(p.ik, "px)"),
          {
            backgroundColor: c,
            highlightColor: x,
            baseColor: v,
            formBackgroundColor: b,
          } = f(t);
        return (0, i.jsx)("div", {
          className: (0, m.A)(
            "w-screen h-screen flex justify-center items-start overflow-auto "
          ),
          style: { height: d, background: n ? b : c },
          children: (0, i.jsxs)("div", {
            className:
              "max-w-[650px] w-screen flex flex-col sm:rounded-lg py-4 px-4 mt-6 sm:mt-12",
            style: { background: b },
            children: [
              (0, i.jsx)(a.Z, {
                count: 1,
                height: 25,
                highlightColor: x,
                baseColor: v,
                className: "mb-3",
              }),
              (0, i.jsx)(a.Z, {
                count: 1,
                height: 25,
                highlightColor: x,
                baseColor: v,
                className: "mb-3",
              }),
              (0, i.jsx)(a.Z, {
                count: 1,
                height: 25,
                highlightColor: x,
                baseColor: v,
              }),
            ],
          }),
        });
      };
    },
  },
]);
