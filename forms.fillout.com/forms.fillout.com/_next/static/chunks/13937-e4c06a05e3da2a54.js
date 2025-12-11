"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [13937],
  {
    757429: function (e, t, r) {
      r.d(t, {
        CD: function () {
          return p;
        },
        a$: function () {
          return g;
        },
        vI: function () {
          return f;
        },
      });
      var n = r(824246),
        l = r(14943),
        i = r(757332),
        o = r(950609),
        a = r(526306),
        s = r(374959),
        d = r(738858),
        c = r(569363),
        u = r(700291),
        m = r(770121);
      let f = (e, t, r, n) => {
          var l, d, c, f, p, g;
          let h = "edit" === (0, s.C)(a.gh),
            v = (0, s.C)(i.H7w),
            x = (0, s.C)(o.y9),
            C = (0, s.C)(i.QWI);
          if (!v || "reviewing" !== (h ? "not_submitted" : x) || !C) return;
          let y = C.answers[e];
          if (!y || !y.answers.some((e) => e.isCorrect)) return;
          let { isCorrect: b, correctOptionIds: w } = (0, u.M$)(
              t,
              y.answers,
              r,
              n
            ),
            j = b ? "correct" : "incorrect",
            k =
              (null === (l = y.answerFeedback) || void 0 === l
                ? void 0
                : l.enabled) &&
              (null === (d = y.answerFeedback) || void 0 === d
                ? void 0
                : d.correctMessage)
                ? null === (c = y.answerFeedback) || void 0 === c
                  ? void 0
                  : c.correctMessage
                : m.Aw,
            S =
              (null === (f = y.answerFeedback) || void 0 === f
                ? void 0
                : f.enabled) &&
              (null === (p = y.answerFeedback) || void 0 === p
                ? void 0
                : p.incorrectMessage)
                ? null === (g = y.answerFeedback) || void 0 === g
                  ? void 0
                  : g.incorrectMessage
                : 0 === t.length
                ? m.lr
                : m.lG;
          return {
            quizQuestionResult: j,
            message: "correct" === j ? k : S,
            correctOptions: w,
          };
        },
        p = (e, t) => {
          var r, n;
          let l = "edit" === (0, s.C)(a.gh),
            d = (0, s.C)(i.H7w),
            c = (0, s.C)(o.y9),
            f = (0, s.C)(i.QWI);
          if (!d || "reviewing" !== (l ? "not_submitted" : c) || !f) return;
          let p = f.answers[e];
          if (
            !p ||
            !p.answers.some(
              (e) => e.isCorrect && e.textValue && "" !== e.textValue
            )
          )
            return;
          let { isCorrect: g, correctTextValues: h } = (0, u.wh)(t, p.answers),
            v =
              (null === (r = p.answerFeedback) || void 0 === r
                ? void 0
                : r.correctMessage) || m.Aw,
            x =
              (null === (n = p.answerFeedback) || void 0 === n
                ? void 0
                : n.incorrectMessage) || ("" === t || null == t ? m.lr : m.lG),
            C = g
              ? ""
              : "Correct "
                  .concat(h.length > 1 ? "answers" : "answer", ": ")
                  .concat(h.map((e) => e.textValue).join(", "));
          return {
            quizQuestionResult: g ? "correct" : "incorrect",
            message: g ? v : x,
            answerCorrectionText: C,
          };
        },
        g = (e) => {
          let {
              children: t,
              quizQuestionResult: r,
              message: o,
              answerCorrectionText: a,
            } = e,
            u = (0, s.C)(i.H7w),
            m = (0, s.C)(d.VU);
          if (!u) return (0, n.jsx)(n.Fragment, { children: t });
          let f = (0, c.A)(
              "correct" === r ? "!text-green-600" : "!text-red-600",
              "large" === m.formSizing
                ? "!text-xl"
                : "medium" === m.formSizing
                ? "!text-base"
                : ""
            ),
            p = (0, c.A)(
              "large" === m.formSizing
                ? "!py-4 !text-xl"
                : "medium" === m.formSizing
                ? "!py-3"
                : "!py-[10px]"
            );
          return "correct" === r
            ? (0, n.jsxs)(n.Fragment, {
                children: [
                  t,
                  (0, n.jsx)("div", {
                    className: "mt-4 mb-2",
                    children: (0, n.jsx)(l.Z, {
                      customBackgroundColor: m.isDark
                        ? m.questionsBackgroundColor
                        : void 0,
                      className: p,
                      titleClassName: f,
                      type: "success",
                      title: o,
                    }),
                  }),
                ],
              })
            : "incorrect" === r
            ? (0, n.jsxs)(n.Fragment, {
                children: [
                  t,
                  (0, n.jsx)("div", {
                    className: "mt-4 mb-2",
                    children: (0, n.jsx)(l.Z, {
                      customBackgroundColor: m.isDark
                        ? m.questionsBackgroundColor
                        : void 0,
                      type: "error",
                      className: p,
                      title: o,
                      titleClassName: f,
                      children: (0, n.jsx)("span", {
                        className: "text-red-600",
                        children: a || "",
                      }),
                    }),
                  }),
                ],
              })
            : (0, n.jsx)(n.Fragment, { children: t });
        };
    },
    601079: function (e, t, r) {
      r.d(t, {
        CZ: function () {
          return C;
        },
        GT: function () {
          return g;
        },
        Ki: function () {
          return x;
        },
        Lf: function () {
          return y;
        },
        sQ: function () {
          return v;
        },
        xR: function () {
          return p;
        },
        zh: function () {
          return h;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(757332),
        o = r(738858),
        a = r(374959),
        s = r(266726),
        d = r.n(s),
        c = r(827378),
        u = r(396409),
        m = r(734100),
        f = r(458835);
      let p = () => {
          let e = (0, a.T)(),
            { loading: t, request: r } = (0, u.Q)("/admin/themes");
          return {
            getThemes: (0, c.useCallback)(async () => {
              let t = await r();
              t && e((0, o.$w)({ themes: t.themes }));
            }, [r, e]),
            loading: t,
          };
        },
        g = () => {
          let e = (0, a.T)();
          return (0, c.useCallback)(() => {
            e((0, i.W41)({ open: !0 }));
          }, [e]);
        },
        h = () => {
          let e = (0, a.T)();
          return () => {
            e((0, i.W41)({ open: !1 }));
          };
        },
        v = () => {
          let e = (0, a.T)();
          return (0, c.useCallback)(
            (t) => {
              e((0, i.jKU)({ themePublicId: t.publicIdentifier })),
                e((0, i.it2)({ featuredThemeId: void 0 })),
                e((0, o.Dc)({ theme: t.theme })),
                e((0, o.pH)({ newThemeName: t.name }));
            },
            [e]
          );
        },
        x = () => {
          let e = (0, a.T)(),
            t = (0, a.C)(i.ZBl),
            r = (0, a.C)(o.SE);
          return (0, c.useCallback)(
            (n) => {
              e((0, i.it2)({ featuredThemeId: n }));
              let l = m.FEATURED_THEMES.find((e) => e.galleryThemeId === n);
              if (l) e((0, o.Dc)({ theme: l.theme }));
              else {
                if (t) {
                  let n =
                    null == r
                      ? void 0
                      : r.find((e) => e.publicIdentifier === t);
                  if (n) {
                    e((0, o.Dc)({ theme: n.theme }));
                    return;
                  }
                }
                e((0, o.Dc)({ theme: void 0 }));
              }
            },
            [e, t, r]
          );
        },
        C = () => {
          let { request: e } = (0, u.Q)("/admin/themes/create", "POST"),
            [t, r] = (0, c.useState)(!1),
            n = v(),
            l = (0, a.T)(),
            { getThemes: o } = p();
          return {
            cloneAndSetGalleryTheme: (0, c.useCallback)(
              async (t) => {
                let a = m.FEATURED_THEMES.find((e) => e.galleryThemeId === t);
                if (!a) {
                  (0, f.je)("Choose a theme");
                  return;
                }
                r(!0);
                let s = await e({
                  theme: a.theme,
                  makeNameUnique: !0,
                  name: a.displayName,
                });
                return (
                  await o(),
                  s && (l((0, i.it2)({ featuredThemeId: void 0 })), n(s.theme)),
                  r(!1),
                  null == s ? void 0 : s.theme
                );
              },
              [e, o, l, n]
            ),
            loading: t,
          };
        },
        y = () => {
          let e = (0, a.C)(o.Pu),
            t = (0, a.T)(),
            { request: r } = (0, u.Q)("/admin/themes/save", "POST"),
            s = (0, a.C)(i.ZBl),
            m = (0, c.useCallback)(d()(r, 500), [r]),
            f = (0, a.C)(i.uCB);
          return (r, i) => {
            let a = (0, l._)((0, n._)({}, e), { [r]: i });
            t((0, o.Dc)({ theme: a })),
              m({ theme: a, themePublicId: s, flowPublicIdentifier: f });
          };
        };
    },
    179928: function (e, t, r) {
      var n = r(824246),
        l = r(374959),
        i = r(569363),
        o = r(356426),
        a = r(127370),
        s = r(757332),
        d = r(950609),
        c = r(738858),
        u = r(709599),
        m = r(332484),
        f = r(750329);
      t.Z = (e) => {
        var t, r;
        let { goToPrevious: p, shouldShowBackButton: g, className: h } = e,
          v = (0, l.C)(s.J$G),
          x = (0, l.C)(c.VU),
          C = (0, l.C)(d.kf),
          y = u.m[x.formPosition].backArrowType(x),
          b = (0, l.C)(c.eD),
          w = (0, l.C)(c._Y),
          j = "outline" === y ? x.inputBackgroundColor : void 0,
          k =
            (null === (r = u.m[x.formPosition]) || void 0 === r
              ? void 0
              : null === (t = r.customBackArrowColor) || void 0 === t
              ? void 0
              : t.call(r, x, b, j)) || x.questionsColor;
        return (0, n.jsx)(n.Fragment, {
          children: (0, n.jsx)("div", {
            className: (0, i.A)(
              "flex justify-start ml-3 w-[65px] z-10",
              "h-42px",
              w && "mt-[6px]",
              h
            ),
            children:
              g &&
              (0, n.jsx)(f.er, {
                primaryColor: x.answersColor,
                children: (0, n.jsx)(
                  a.Z,
                  {
                    "data-cy": "form-back-button",
                    "aria-label": "Back",
                    style: {
                      color: k,
                      background: j,
                      borderColor: "outline" === y ? x.borderColor : void 0,
                    },
                    theme:
                      "transparent" === y ? "transparent" : "secondary-light",
                    onClick: () => p(),
                    className: (0, i.A)(
                      "px-4 flex sm:w-auto justify-center mr-4 sm:mr-0 !whitespace-nowrap focus:!ring-1 focus:!border-none ",
                      m.Z.backButton
                    ),
                    size:
                      "large" === x.formSizing
                        ? "extra_large"
                        : "medium" === x.formSizing
                        ? "large"
                        : "extra_small" === x.formSizing
                        ? "extra_small"
                        : "normal",
                    children: (0, n.jsx)(n.Fragment, {
                      children: v
                        ? (0, n.jsx)(o.L, {
                            className: (0, i.A)(
                              "transparent" === y ? "h-6 w-6" : "h-4 w-4",
                              "font-semibold"
                            ),
                          })
                        : (0, n.jsx)(o.Y, {
                            className: (0, i.A)(
                              "transparent" === y ? "h-6 w-6" : "h-4 w-4",
                              "font-semibold"
                            ),
                          }),
                    }),
                  },
                  C
                ),
              }),
          }),
        });
      };
    },
    891362: function (e, t, r) {
      var n = r(824246),
        l = r(738858),
        i = r(374959),
        o = r(533379),
        a = r(569363),
        s = r(950609),
        d = r(332484);
      t.Z = (e) => {
        let { className: t } = e,
          r = (0, i.C)(l.B4),
          c = (0, i.C)(l.VU),
          u = r.imageUrl,
          m = "edit" === (0, i.C)(s.gh);
        return (0, n.jsx)(n.Fragment, {
          children:
            "icon" === r.type && r.iconId
              ? (0, n.jsx)("div", {
                  className: (0, a.A)("flex justify-center items-center", t),
                  children: (0, n.jsx)(o.Z, {
                    iconId: r.iconId,
                    size: 40,
                    color: c.slightlyFadedAnswersColor,
                  }),
                })
              : u
              ? (0, n.jsx)("img", {
                  src: u,
                  alt: "",
                  role: "presentation",
                  className: (0, a.A)(
                    "max-w-full max-h-[40px] rounded",
                    m && u && "h-[40px]",
                    t,
                    d.Z.themeLogo
                  ),
                })
              : (0, n.jsx)(n.Fragment, {}),
        });
      };
    },
    991266: function (e, t, r) {
      r.d(t, {
        Z: function () {
          return m;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(824246),
        o = r(738858),
        a = r(734100),
        s = r(374959),
        d = r(260995),
        c = r(601079),
        u = r(891362),
        m = (e) => {
          let { hideIconChangeButton: t, className: r } = e,
            m = (0, s.C)(o.B4),
            f = m.imageUrl,
            p = (0, c.Lf)();
          return (0, i.jsx)(d.Z, {
            hideLabel: !0,
            configs: {
              label: "",
              showCtaOnlyOnHover: !0,
              customCtaText: "Add logo",
              hideIconChangeButton: t,
            },
            className: r,
            templateValue: (0, a.getInitialPickerStringValueGeneric)(
              ["string", "object"],
              f
            ),
            selectedIconId: "icon" === m.type ? m.iconId : void 0,
            updateTemplate: (e) => {
              let t = e.logic.value;
              p(
                "navBarSettings",
                (0, l._)((0, n._)({}, m), { type: "image_url", imageUrl: t })
              );
            },
            onChooseIcon: (e) => {
              p(
                "navBarSettings",
                (0, l._)((0, n._)({}, m), { type: "icon", iconId: e })
              );
            },
            allowIcons: !0,
            image: (0, i.jsx)(u.Z, {}),
          });
        };
    },
    500256: function (e, t, r) {
      r.d(t, {
        kx: function () {
          return Y;
        },
        ZP: function () {
          return $;
        },
        hU: function () {
          return Q;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(824246),
        o = r(351412),
        a = r(413186),
        s = r(727124),
        d = r.n(s),
        c = r(827378),
        u = r(905362),
        m = r(877814),
        f = r(374959),
        p = r(522398),
        g = r(569363),
        h = r(458835),
        v = r(734100),
        x = r(757332),
        C = r(950609),
        y = r(738858),
        b = r(541715),
        w = r(463713),
        j = r(235042),
        k = r(709599),
        S = r(332484),
        N = r(136776),
        T = r(950755),
        I = r(195389),
        F = r(686950),
        P = r(704578),
        A = r(802175),
        _ = r(386593),
        V = r(39997),
        E = r(994874),
        D = r(551967),
        L = r(255070),
        R = r(974681);
      let z = (e, t) => t[e.status],
        B = (e, t) =>
          "center" === e.formPosition
            ? d()((0, u.nD)(t ? e.questionsBackgroundColor : e.backgroundColor))
                .fade(0.7)
                .string()
            : e.mediumFadedAnswersColor,
        U = V.ZP.div.withConfig({ componentId: "sc-494dd84b-0" })(
          [
            ".progress-circle{background:",
            ";transition:background 0.1s ease;border-color:",
            ";}.step-name{color:",
            ";transition:background 0.1s ease;}&:hover .progress-circle{background:",
            ";}&:hover .step-name{color:",
            ";}",
          ],
          (e) =>
            z(e.stage, {
              complete: e.fadedPrimaryColor || e.activeTheme.fadedPrimaryColor,
              current: e.activeTheme.questionsBackgroundColor,
              upcoming: e.activeTheme.questionsBackgroundColor,
            }),
          (e) =>
            z(e.stage, {
              current: e.primaryColor || e.activeTheme.primaryColor,
              upcoming: B(e.activeTheme, e.isMobile),
            }),
          (e) =>
            z(e.stage, {
              complete: e.fadedPrimaryColor || e.activeTheme.fadedPrimaryColor,
              current: e.primaryColor || e.activeTheme.primaryColor,
              upcoming: B(e.activeTheme, e.isMobile),
            }),
          (e) =>
            e.isEndingStep
              ? ""
              : z(e.stage, {
                  complete: e.primaryColor || e.activeTheme.primaryColor,
                }),
          (e) =>
            e.isEndingStep
              ? ""
              : z(e.stage, {
                  complete:
                    e.primaryAccentColor || e.activeTheme.primaryAccentColor,
                })
        ),
        M = (e) =>
          e.split(" ").reduce((e, t) => (t.length > e.length ? t : e), ""),
        Z = (e) => e.reduce((e, t) => e + t, 0),
        O = (e) => {
          if ("center" === e.formPosition) {
            var t, r;
            return !!(null === (r = e.backgroundImage) || void 0 === r
              ? void 0
              : null === (t = r.logic) || void 0 === t
              ? void 0
              : t.value);
          }
          return (
            "image_background" === e.formPosition ||
            "center_with_banner" === e.formPosition
          );
        };
      var q = () => {
          let e = (0, f.T)(),
            t = (0, f.C)(y.VU),
            r = (0, f.C)(C.gh),
            n = (0, f.C)(C.F9),
            l = (0, f.C)(x.RT),
            o = (0, f.C)(C.kf),
            a = (0, f.C)(I.AT),
            s = (0, f.C)(x.VyW),
            m = (0, f.C)(x.Ajl),
            p = (0, f.C)(x.nbF),
            h = (0, _.C)(),
            v = (0, L.d7)(),
            b = (0, c.useMemo)(() => {
              if (!o) return [];
              let e = (0, R.ZF)(l, n, {
                translations: p,
                currentLanguage: m,
                defaultLanguage: s,
              });
              if (!e.stages) return [];
              let t = (0, D.H)(a),
                r = e.stages.findIndex((e) => e.id === t[o]);
              if (r < 0) return [];
              let i = a.steps[o];
              return (
                e.stages.map((t, n) => {
                  let l = "complete";
                  return (
                    n > r
                      ? (l = "upcoming")
                      : n === r &&
                        (l =
                          "ending" === i.type && n === e.stages.length - 1
                            ? "complete"
                            : "current"),
                    { id: t.id, name: t.label, status: l }
                  );
                }) || []
              );
            }, [l, n, a, o, s, p, m]),
            w = (0, c.useRef)(null),
            [j, k] = (0, c.useState)(0);
          (0, c.useEffect)(() => {
            let e = new ResizeObserver((e) => {
              k(e[0].contentRect.width);
            });
            return (
              w.current && e.observe(w.current),
              () => {
                e.disconnect();
              }
            );
          }, []);
          let S = (0, f.C)(y._Y),
            N = (0, f.C)(y.eD),
            T = (0, c.useMemo)(
              () => (N ? 24 : "small" === t.formSizing ? 28 : 32),
              [N, t.formSizing]
            ),
            F = Math.min(
              16,
              16 * parseFloat(t.formElementSizes.questionCaptionSize.fontSize)
            ),
            P = (0, c.useMemo)(() => {
              let e = {};
              return (
                b.forEach((t) => {
                  let r = M(t.name).length * (F / 1.6);
                  e[t.id] = Math.max(r, 80);
                }),
                e
              );
            }, [b, F, 80]),
            V = (0, c.useMemo)(
              () =>
                N
                  ? b.length > 4
                    ? 24
                    : 32
                  : S
                  ? 56
                  : "edit" === r && j <= 80 * b.length + 600
                  ? 56
                  : 80,
              [N, S, b.length, r, j]
            ),
            z = (0, f.C)(y.jl),
            q = (0, c.useMemo)(() => (z <= 640 ? 0 : 12), [z]),
            W = (0, c.useMemo)(() => {
              let e = T + V + q;
              if (Z(b.map((t) => P[t.id] + e)) + 100 < j) return "full";
              let t = b.length * (T + V + q),
                r = b.find((e) => "current" === e.status);
              return t + (r ? P[r.id] : 80) + 100 < j
                ? "only_main_label"
                : "circles_only";
            }, [j, T, V, q, P, b, 80]),
            G = l.primaryColor
              ? d()(l.primaryColor).fade(0.4).hsl().string()
              : void 0,
            H = O(t),
            Q = o ? a.steps[o] : void 0;
          return (0, i.jsx)("nav", {
            ref: w,
            "aria-label": "Progress",
            className: (0, g.A)(
              "flex justify-center w-full items-center group",
              N && "edit" !== r ? "absolute inset-0" : "relative",
              "-mb-2 sm:-mb-3"
            ),
            children: (0, i.jsxs)("ol", {
              role: "list",
              className: (0, g.A)(
                "flex items-center !mb-0 relative",
                H && "px-2 py-[6px] rounded-md"
              ),
              style: {
                background: H
                  ? d()(t.questionsBackgroundColor).fade(0.5).string()
                  : void 0,
              },
              children: [
                "edit" === r &&
                  (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)("div", {
                        className:
                          "absolute left-0 right-0 top-0 bottom-0 bg-transparent z-[20]",
                      }),
                      (0, i.jsxs)("div", {
                        className: (0, g.A)(
                          "absolute w-full h-full inset-0 justify-center items-center text-white font-medium text-sm group-hover:underline text-center hidden group-hover:!flex bg-gray-700/50 py-2 z-[21] !cursor-pointer min-h-[40px] rounded"
                        ),
                        onClick: (t) => {
                          e((0, x.iDv)({ isOpen: !0 })), t.stopPropagation();
                        },
                        children: [
                          (0, i.jsx)("span", {
                            className: "mr-1",
                            children: (0, i.jsx)(E.s, { className: "h-4 w-4" }),
                          }),
                          "Edit settings",
                        ],
                      }),
                    ],
                  }),
                b.map((e, n) =>
                  (0, i.jsxs)(
                    c.Fragment,
                    {
                      children: [
                        (0, i.jsx)("li", {
                          className: "flex items-center",
                          children: (0, i.jsxs)(U, {
                            activeTheme: t,
                            isMobile: N,
                            stage: e,
                            isEndingStep:
                              (null == Q ? void 0 : Q.type) === "ending",
                            primaryColor: l.primaryColor,
                            fadedPrimaryColor: G,
                            primaryAccentColor: l.primaryColor
                              ? (0, u.cx)(d()(l.primaryColor)).hsl().string()
                              : void 0,
                            className: (0, g.A)(
                              "group flex items-center",
                              "complete" === e.status &&
                                (null == Q ? void 0 : Q.type) !== "ending" &&
                                "cursor-pointer"
                            ),
                            onClick: () => {
                              if (
                                "complete" !== e.status ||
                                (null == Q ? void 0 : Q.type) === "ending"
                              )
                                return;
                              let t = (0, D.H)(a),
                                r = Object.keys(t).filter((r) => t[r] === e.id);
                              if (0 === r.length) return;
                              let n = h.find((e) => r.includes(e));
                              n && v(n);
                            },
                            children: [
                              (0, i.jsxs)("div", {
                                className: (0, g.A)(
                                  "progress-circle relative z-5 flex items-center justify-center rounded-full",
                                  "current" === e.status && "border-2",
                                  "upcoming" === e.status && "border-2 group"
                                ),
                                style: { height: T, width: T },
                                children: [
                                  "complete" === e.status &&
                                    (0, i.jsx)(A.n, {
                                      className: "h-5 w-5",
                                      "aria-hidden": "true",
                                      style: {
                                        color: (0, u.nD)(
                                          l.primaryColor || t.primaryColor
                                        ),
                                      },
                                    }),
                                  "current" === e.status &&
                                    (0, i.jsx)("span", {
                                      className: (0, g.A)(
                                        "h-2.5 w-2.5 rounded-full"
                                      ),
                                      "aria-hidden": "true",
                                      style: {
                                        background:
                                          l.primaryColor || t.primaryColor,
                                      },
                                    }),
                                ],
                              }),
                              (0, i.jsx)("span", {
                                className: (0, g.A)(
                                  "ml-3 step-name line-clamp-2 flex",
                                  ("circles_only" === W ||
                                    ("only_main_label" === W &&
                                      "current" !== e.status)) &&
                                    !("edit" === r && "current" === e.status) &&
                                    "!hidden"
                                ),
                                style: {
                                  fontSize: F,
                                  fontWeight: 400,
                                  maxWidth: P[e.id] || 80,
                                },
                                children: e.name,
                              }),
                            ],
                          }),
                        }),
                        n !== b.length - 1 &&
                          (0, i.jsx)("div", {
                            className: (0, g.A)("flex-initial", "border-t-2"),
                            style: {
                              borderColor:
                                "complete" === e.status
                                  ? G || t.fadedPrimaryColor
                                  : B(t, N),
                              width: V,
                              marginLeft: q,
                              marginRight: q,
                            },
                          }),
                      ],
                    },
                    e.id
                  )
                ),
              ],
            }),
          });
        },
        W = r(179928),
        G = r(891362),
        H = r(991266);
      let Q = () => {
          let e = (0, f.C)(x.uCB),
            t = (0, f.C)(C.gh),
            r = (0, f.C)(T.te),
            n = (0, f.T)(),
            {
              request: l,
              error: i,
              loading: o,
            } = (0, P._r)(
              r,
              "/v1/flow/login/respondent/".concat(e, "/logout?mode=").concat(t),
              "POST"
            );
          return {
            doLogout: (0, c.useCallback)(
              async (r) => {
                let { removeCurrentSession: i } = r;
                if ("edit" === t) return;
                let o = await l();
                if (o) {
                  if (((0, F.c1)(o.destroyedTokens), i)) {
                    (0, j.Z3)(t, e);
                    let r = new URL(window.location.href),
                      n = new URLSearchParams(r.search);
                    n.has(v.FILLOUT_EDIT_SUBMISSION_URL_PARAM) &&
                      (n.delete(v.FILLOUT_EDIT_SUBMISSION_URL_PARAM),
                      (r.search = n.toString()),
                      window.history.replaceState(null, "", r.toString())),
                      window.location.reload();
                  } else
                    n(
                      (0, C.P2)({
                        respondent: void 0,
                        submissionLimitReachedForLoginForm: !1,
                        inProgressFlowSession: null,
                      })
                    );
                }
              },
              [n, l, t, e]
            ),
            error: i,
            loading: o,
          };
        },
        Y = (e) => {
          let { showLogo: t, className: r, size: n = "medium" } = e,
            l = (0, f.C)(y.VU),
            { doLogout: s, error: u, loading: p } = Q(),
            v = (0, f.T)(),
            x = (0, f.C)(I.Fd),
            { t: b } = (0, w.T)(),
            j = d()(l.primaryColor).fade(0.85).hsl().string(),
            k = (0, f.C)(C.q8);
          return ((0, c.useEffect)(() => {
            u && (0, h.je)(u);
          }, [u]),
          k)
            ? (0, i.jsxs)(o.v, {
                as: "div",
                className: (0, g.A)("relative  flex-shrink-0", r),
                children: [
                  (0, i.jsxs)(o.v.Button, {
                    className: (0, g.A)(
                      "relative flex rounded-full  text-sm border  border-opacity-10 focus:outline-none focus:border-opacity-100 hover:opacity-90",
                      S.Z.loginProfile
                    ),
                    style: { background: j, borderColor: l.primaryColor },
                    children: [
                      (0, i.jsx)("span", { className: "absolute -inset-1.5" }),
                      (0, i.jsx)("span", {
                        className: "sr-only",
                        children: "Open user menu",
                      }),
                      (0, i.jsx)(N.Z, {
                        author: k,
                        className: (0, g.A)(
                          "!bg-transparent  ",
                          "large" === n && "!h-10 !w-10 !text-base"
                        ),
                        style: { color: l.primaryColor },
                        dataCy: "login-form-profile-avatar",
                      }),
                    ],
                  }),
                  (0, i.jsx)(a.u, {
                    as: c.Fragment,
                    leave: "transition ease-in duration-75",
                    leaveFrom: "transform opacity-100 scale-100",
                    leaveTo: "transform opacity-0 scale-95",
                    children: (0, i.jsxs)(o.v.Items, {
                      className:
                        "absolute -right-2 z-10 mt-2 max-w-64 min-w-[180px] origin-top-right rounded-md  pt-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none border mb-1",
                      style: {
                        background: l.questionsBackgroundColorNoOpacity,
                        color: l.questionsColorOnNoOpacity,
                        borderColor: l.borderColor,
                      },
                      children: [
                        (0, i.jsxs)("div", {
                          className:
                            "px-4 py-2   flex-col  border-b flex text-xs",
                          style: { borderColor: l.extremelyFadedAnswersColor },
                          children: [
                            t &&
                              (0, i.jsx)("div", {
                                className: "flex w-full justify-center mb-4 ",
                                children: (0, i.jsx)("div", {
                                  className: "max-w-[150px]",
                                  children: (0, i.jsx)(G.Z, {}),
                                }),
                              }),
                            (0, i.jsxs)("div", {
                              className: "whitespace-nowrap",
                              style: { color: l.slightlyFadedQuestionsColor },
                              children: [b("Submitting as"), " "],
                            }),
                            (0, i.jsx)("div", {
                              className: " whitespace-nowrap",
                              style: { color: l.primaryColor },
                              children: k.email,
                            }),
                          ],
                        }),
                        x &&
                          (0, i.jsx)(o.v.Item, {
                            children: (e) => {
                              let { active: t } = e;
                              return (0, i.jsx)("div", {
                                className: (0, g.A)(
                                  "px-4 py-2 text-sm  cursor-pointer flex items-center border-b"
                                ),
                                style: {
                                  background: t ? l.onHoverColor : void 0,
                                  color: t ? l.primaryColor : void 0,
                                  borderColor: l.extremelyFadedAnswersColor,
                                },
                                onClick: async () => {
                                  v((0, C.B6)({ showing: !0 }));
                                },
                                children: b("Past submissions"),
                              });
                            },
                          }),
                        (0, i.jsx)(o.v.Item, {
                          children: (e) => {
                            let { active: t } = e;
                            return (0, i.jsxs)("div", {
                              className: (0, g.A)(
                                "px-4 py-2 text-sm  cursor-pointer flex items-center"
                              ),
                              style: {
                                background: t ? l.onHoverColor : void 0,
                                color: t ? l.primaryColor : void 0,
                              },
                              onClick: async () => {
                                await s({ removeCurrentSession: !0 });
                              },
                              children: [
                                p &&
                                  (0, i.jsx)(m.Z, {
                                    className: "inline-flex mr-2",
                                    size: "small",
                                  }),
                                b("Sign out"),
                              ],
                            });
                          },
                        }),
                      ],
                    }),
                  }),
                ],
              })
            : (0, i.jsx)(i.Fragment, {});
        };
      (0, l._)((0, n._)({}, (0, v.getSharedInitialWidgetConfig)()), {
        logoImgUrl: (0, v.getInitialPickerStringValueStr)(""),
        logoLinkUrl: "",
        enableLogoLink: !1,
        alignment: "right",
      });
      var $ = () => {
        let e = (0, f.C)(y.B4),
          t = (0, f.C)(y.VU),
          r = "edit" === (0, f.C)(C.gh),
          n = (0, f.C)(y.eD),
          l = (0, f.C)(y._Y),
          {
            getShouldShowBackButton: o,
            goToPrevious: a,
            shouldShowNavBar: s,
            shouldShowProgressBarWithSteps: m,
          } = (0, b.O)(),
          v = o("navbar"),
          w = (0, f.C)(x.lbz),
          j = e.showLogo && !(m && n),
          S = k.m[t.formPosition],
          N = null == S ? void 0 : S.stickyNavBarOnDesktop,
          T = (0, f.C)(I.bC),
          F = T && !j,
          P = !v && n && !m && !F,
          A = (0, c.useMemo)(
            () =>
              !m || n
                ? void 0
                : "center" === t.formPosition
                ? t.backgroundColor
                : "default" === t.formPosition
                ? t.questionsBackgroundColor
                : void 0,
            [m, t, n]
          );
        return !s && (n || (l && (0, h.zd)() && !(0, p.hg)()))
          ? (0, i.jsx)("div", {
              className: (0, g.A)((!(0, h.zd)() || !n) && "pt-1"),
            })
          : w
          ? null
          : (0, i.jsxs)("div", {
              id: "nav-bar",
              className: (0, g.A)(
                "flex items-center w-full ",
                r ? "z-[10]" : "z-[11]",
                N ? "lg:sticky lg:top-0 " : "",
                m && "justify-between",
                n && m && "relative",
                m &&
                  ((null == S ? void 0 : S.shouldCenter)
                    ? "mb-1 md:mb-2 lg:mb-4"
                    : "mb-5 md:mb-10 lg:mb-12"),
                !!A && "border-b pb-2"
              ),
              style: {
                background: A,
                borderColor: A
                  ? d()((0, u.nD)(A))
                      .fade(0.9)
                      .string()
                  : void 0,
              },
              children: [
                !P &&
                  (0, i.jsx)(W.Z, {
                    shouldShowBackButton: !!v,
                    goToPrevious: a,
                    className: (0, g.A)(A && "mt-2"),
                  }),
                m && (0, i.jsx)(q, {}),
                (0, i.jsx)("div", {
                  className: (0, g.A)(
                    "flex h-14 items-center",
                    m ? "w-[70px] mr-4" : "w-full px-4",
                    P ? "justify-center" : "justify-end",
                    l ? "pt-1" : "py-2"
                  ),
                  style: { direction: "ltr" },
                  children:
                    T && !r
                      ? (0, i.jsx)(Y, {
                          showLogo: j,
                          className: (0, g.A)("ml-4", !!A && "mt-2"),
                        })
                      : (0, i.jsx)(i.Fragment, {
                          children:
                            j &&
                            (0, i.jsx)(i.Fragment, {
                              children: r
                                ? (0, i.jsx)(H.Z, {
                                    hideIconChangeButton: !0,
                                    className: (0, g.A)(
                                      m && "!px-0 !border-0",
                                      !!A && "mt-2"
                                    ),
                                  })
                                : (0, i.jsx)(G.Z, {}),
                            }),
                        }),
                }),
              ],
            });
      };
    },
    541715: function (e, t, r) {
      r.d(t, {
        O: function () {
          return m;
        },
      });
      var n = r(757332),
        l = r(950609),
        i = r(374959),
        o = r(827378),
        a = r(738858),
        s = r(386593),
        d = r(195389);
      let c = ["ending", "login"],
        u = ["checkout", "native_scheduling"],
        m = () => {
          let e = "edit" === (0, i.C)(l.gh),
            t = (0, i.C)(l.kf),
            r = (0, i.C)(n.H7w),
            m = (0, i.C)(n.RT),
            f = (0, i.C)(a.n9),
            p = (0, i.C)(n.orT),
            g = !m.shouldHide && "circle_steps" === m.style,
            h = (0, i.C)(n.m6F),
            v = (0, s.C)(),
            x = (0, i.C)(d.bC),
            C = (0, i.C)(n.Wt5),
            y = (0, i.T)(),
            b = v.length > 1 ? v[v.length - 2] : void 0;
          b === t && (b = void 0);
          let w = (0, o.useCallback)(() => {
              b &&
                y(
                  (0, l.YV)({ transition: { isBackTransition: !0, stepId: b } })
                );
            }, [b, y]),
            j = (0, i.C)(a.B4).showLogo,
            k = (t) => {
              let n = b && !c.includes(C) && (!r || h);
              return (
                !(("navbar" === t && e) || (b && p.includes(b))) &&
                ((!!("navbar" === t && u.includes(C)) && !!n) ||
                  (n &&
                    (("navbar" === t && !f) ||
                      ("next_button" === t && "near_next_button" === f))))
              );
            };
          return {
            getShouldShowBackButton: k,
            goToPrevious: w,
            shouldShowLogo: j,
            shouldShowNavBar: j || k("navbar") || g || x,
            shouldShowProgressBarWithSteps: g,
          };
        };
    },
    551967: function (e, t, r) {
      r.d(t, {
        H: function () {
          return o;
        },
      });
      var n = r(734100),
        l = r(497818);
      let i = (e, t, r) => {
          r[e] = r[e] || t;
        },
        o = (e) => {
          var t;
          let r = {},
            o =
              null === (t = e.settings) || void 0 === t
                ? void 0
                : t.progressBar,
            a = null == o ? void 0 : o.stages;
          return (
            a &&
              0 !== a.length &&
              e.firstStep &&
              (Object.keys(e.steps).forEach((t) => {
                let l = a.at(-1),
                  i = e.steps[t],
                  o = a.find((e) => e.stepIds.includes(t));
                if (o) {
                  r[t] = o.id;
                  return;
                }
                if ("ending" === i.type && l) {
                  r[t] = l.id;
                  return;
                }
                if (t === e.firstStep) {
                  r[t] = a[0].id;
                  return;
                }
                let s = (0, n.getNextStepTemplateFrontendVersion)({ step: i });
                if (l) {
                  var d, c;
                  if (
                    (null === (d = s.nextStepTemplate) || void 0 === d
                      ? void 0
                      : d.defaultNextStep) &&
                    (null ===
                      (c = e.steps[s.nextStepTemplate.defaultNextStep]) ||
                    void 0 === c
                      ? void 0
                      : c.type) === "ending"
                  ) {
                    r[t] = l.id;
                    return;
                  }
                }
              }),
              (function e(t, r, n, l, o, a, s) {
                o.has(n) ||
                  (o.add(n),
                  a.push(n),
                  (t[n] || []).forEach((n) => {
                    let d = s[n];
                    d
                      ? ((function (e, t, r, n, l) {
                          let o = n.findIndex((e) => e.id === t),
                            a = n.findIndex((e) => e.id === r);
                          if (o === a) {
                            e.forEach((e) => {
                              i(e, t, l);
                            });
                            return;
                          }
                          let s = Math.max(a - o, 1),
                            d = Math.ceil(e.length / s);
                          for (let t = 0; t < e.length; t++) {
                            let r = n[Math.min(o + Math.floor(t / d), a)].id;
                            i(e[t], r, l);
                          }
                        })(a, l, d, r, s),
                        e(t, r, n, d, o, [], s))
                      : e(t, r, n, l, o, a, s);
                  }),
                  a.pop());
              })((0, l.k)(e.steps), a, e.firstStep, a[0].id, new Set(), [], r),
              Object.keys(e.steps).forEach((e) => {
                r[e] || (r[e] = a[0].id);
              })),
            r
          );
        };
    },
    103393: function (e, t, r) {
      var n = r(374959),
        l = r(950609),
        i = r(950755),
        o = r(827378),
        a = r(719023),
        s = r(458835);
      t.Z = function (e) {
        let t = (0, n.C)(l.gh),
          r = (0, n.C)(i.CT),
          d = (0, n.C)(i.ti) && e,
          [c, u] = (0, o.useState)();
        return (
          (0, o.useEffect)(() => {
            u((0, s.a8)() || a.DL);
          }, []),
          {
            canRunCustomCode: "live" === t && r && (c || d),
            loading: void 0 === c,
          }
        );
      };
    },
    116042: function (e, t, r) {
      r.d(t, {
        YD: function () {
          return i;
        },
        ik: function () {
          return o;
        },
        u: function () {
          return n;
        },
        yy: function () {
          return l;
        },
      });
      let n = 200,
        l = "form-step-widgets-container",
        i = 78,
        o = 64;
    },
    801844: function (e, t, r) {
      r.d(t, {
        x: function () {
          return c;
        },
        z: function () {
          return d;
        },
      });
      var n = r(757332),
        l = r(704578),
        i = r(972069),
        o = r(588894);
      let a = "__fillout_live_form_visitor_cache",
        s = () => {
          try {
            return JSON.parse((0, o.$o)(a));
          } catch (e) {
            return {};
          }
        },
        d = (e) => {
          try {
            let t = s();
            delete t[e], (0, o.qQ)(a, JSON.stringify(t));
          } catch (e) {}
        },
        c = async (e) => {
          let {
            sessionToken: t,
            dispatch: r,
            flowPublicIdentifier: c,
            agentLocation: u,
            flowOwnerUserId: m,
            mode: f,
            organizationId: p,
          } = e;
          try {
            let e = !0;
            if ("live" === f) {
              let t = s();
              t[c] ? (e = !1) : ((t[c] = !0), (0, o.qQ)(a, JSON.stringify(t)));
            }
            let g = {
                sessionToken: t,
                isEditingSubmission: (0, i._N)(),
                domain: window.location.hostname,
                flowOwnerUserId: m,
                mode: f,
                organizationId: p,
                uniqueVisitor: e,
              },
              h = await (0, l.UX)(
                u,
                "/v1/flow/".concat(c, "/init"),
                "POST",
                g,
                void 0
              );
            "SESSION_ALREADY_FINISHED" === h.failedToUpdateSessionError &&
              r((0, n.JFC)({ open: !0 })),
              h.clearUniqueVisitor && d(c);
          } catch (e) {
            console.error(e);
          }
        };
    },
    255070: function (e, t, r) {
      r.d(t, {
        BJ: function () {
          return j;
        },
        d7: function () {
          return w;
        },
        hU: function () {
          return N;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(824246),
        o = r(686677),
        a = r(827378),
        s = r(374959),
        d = r(875798),
        c = r(757332),
        u = r(950609),
        m = r(522398),
        f = r(214126),
        p = r.n(f),
        g = r(588894),
        h = r(458835),
        v = r(551474),
        x = r(704578),
        C = r(520721),
        y = r(235042),
        b = r(972069);
      let w = () => {
          let e = (0, d.jU)(),
            t = (0, s.C)(u.gh),
            r = (0, s.C)(c.uCB),
            n = (0, s.T)();
          return (l) => {
            if ("edit" === t) e({ stepId: l });
            else {
              if (!r) return;
              n((0, u.D7)({ flowPublicIdentifier: r, stepId: l }));
            }
          };
        },
        j = () => {
          let e = (0, s.T)();
          return (0, a.useCallback)(
            (t) => {
              let {
                mode: r,
                flowPublicIdentifier: n,
                stepId: l,
                stepModel: i,
                registeredUrlParams: o,
              } = t;
              e((0, u.Ky)({ urlParams: (0, v.vl)(), registeredUrlParams: o })),
                l &&
                  i &&
                  e(
                    (0, u.hS)({
                      stepId: l,
                      newModel: i,
                      flowPublicIdentifier: n,
                      mode: r,
                    })
                  );
            },
            [e]
          );
        },
        k = () => {
          (0, h.P3)(
            (0, i.jsxs)("div", {
              className: "",
              children: [
                (0, i.jsx)("h1", {
                  className: "text-lg font-extrabold text-gray-900 mb-1 mt-4",
                  children: "A newer version of this submission exists",
                }),
                (0, i.jsxs)("div", {
                  className: "text-gray-500",
                  children: [
                    "Please ",
                    (0, i.jsx)("strong", { children: "refresh the page" }),
                    " to load in the latest submission.",
                  ],
                }),
                (0, i.jsx)("br", {}),
                (0, i.jsx)("div", {
                  className: "flex justify-center mb-4",
                  children: (0, i.jsx)("button", {
                    onClick: () => {
                      window.location.reload();
                    },
                    type: "button",
                    className:
                      "rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600",
                    children: "Refresh page",
                  }),
                }),
              ],
            }),
            {
              position: "top-center",
              autoClose: !1,
              hideCloseButton: !1,
              icon: (0, i.jsx)(i.Fragment, {}),
            }
          );
        },
        S = (e) => {
          let {
              dispatch: t,
              mode: r,
              flowPublicIdentifier: n,
              existingSubmissionId: l,
            } = e,
            i = (0, b.pf)(r, n),
            o = i.token;
          t((0, u.ZB)({ mode: r, sessionToken: i.token }));
          let a = l;
          return (
            (0, b._N)() ||
              ((a = p().uuid()),
              t(
                (0, u.rU)({ mode: r, flowPublicIdentifier: n, submissionId: a })
              )),
            { newSubmissionId: a, newSessionToken: o }
          );
        },
        N = () => {
          let { flowPublicIdentifier: e } = (0, o.useRouter)().query,
            t = (0, s.T)(),
            r = (0, s.C)(u.nx);
          return (0, a.useCallback)(
            async (i) => {
              var o;
              let a,
                {
                  mode: s,
                  flowTemplate: d,
                  currentStepId: f,
                  model: w,
                  sessionSequenceNumber: j,
                  agentLocation: N,
                  timeToCompleteInSeconds: T,
                } = i;
              if (null == e) throw Error("No flowPublicIdentifier");
              if (!d.firstStep) throw Error("No first step set for form");
              if (!r)
                throw Error(
                  "Oops! Unexpected error continuing, please try refreshing and trying again. No progress will be lost."
                );
              let I = r,
                F =
                  (null === (o = w.globals) || void 0 === o
                    ? void 0
                    : o.submissionId) || p().uuid();
              if ((0, g.yt)()) {
                let r = (0, y.Gg)(s, e);
                if (!(null == r ? void 0 : r.token)) {
                  let r = S({
                    dispatch: t,
                    mode: s,
                    flowPublicIdentifier: e,
                    existingSubmissionId: F,
                  });
                  (F = r.newSubmissionId), (I = r.newSessionToken);
                }
              }
              if (!f)
                throw Error(
                  "Missing a desired page to go when continuing, please try refreshing"
                );
              let P = (0, v.nv)((0, v.vl)(), d.urlParams),
                A = {
                  mode: s,
                  sessionToken: I,
                  stepId: f,
                  model: (0, l._)((0, n._)({}, w), {
                    urlParams: P,
                    globals: { submissionId: F },
                  }),
                  version: "v2",
                  updateSequenceNumber: j,
                  metadata: { timeToCompleteInSeconds: T },
                },
                _ = (0, m.J2)();
              _ && A.metadata && (A.metadata.embedParentUrl = _),
                A.metadata && (A.metadata.timezone = (0, C.v)());
              try {
                let r = await (0, x.UX)(
                  N,
                  "/v1/flow/".concat(e, "/continue"),
                  "POST",
                  A,
                  void 0,
                  (e) => {
                    (401 === e || 403 === e) &&
                      (t(
                        (0, u.P2)({
                          respondent: void 0,
                          submissionLimitReachedForLoginForm: !1,
                          inProgressFlowSession: null,
                        })
                      ),
                      t((0, u.B_)({ loginPassword: void 0 })));
                  }
                );
                if (r) {
                  if (((a = r), r.failedToUpdateSessionError)) {
                    if (
                      "SESSION_ALREADY_FINISHED" ===
                      r.failedToUpdateSessionError
                    )
                      throw (t((0, c.JFC)({ open: !0 })), Error(""));
                    if (
                      "SEQUENCE_NUMBER_MISMATCH" ===
                      r.failedToUpdateSessionError
                    ) {
                      if (
                        (0, b._N)() &&
                        !["aaCcM5qpNMus", "kXHeMiyACKus"].includes(e)
                      )
                        throw (k(), Error(""));
                    } else
                      "FORM_CLOSED" === r.failedToUpdateSessionError &&
                        window.location.reload();
                  }
                } else throw Error("No response from /continue");
              } catch (t) {
                if ("" === (null == t ? void 0 : t.message)) throw t;
                return (0, b.sf)(t, I, e, f, s);
              }
              return (
                a.error &&
                  (0, h.je)("Form is misconfigured", {
                    description: a.error.error,
                    autoClose: !1,
                    position: "top-center",
                  }),
                { newModel: null == a ? void 0 : a.model }
              );
            },
            [e, r, t]
          );
        };
    },
    972069: function (e, t, r) {
      r.d(t, {
        HN: function () {
          return f;
        },
        H_: function () {
          return x;
        },
        _N: function () {
          return h;
        },
        dI: function () {
          return u;
        },
        gg: function () {
          return v;
        },
        kt: function () {
          return p;
        },
        pf: function () {
          return C;
        },
        sf: function () {
          return m;
        },
      });
      var n = r(235042),
        l = r(734100),
        i = r(551474),
        o = r(208096),
        a = r(458835),
        s = r(827378),
        d = r(704578),
        c = r(801844);
      let u = [
          "Failed to fetch",
          "NetworkError when attempting to fetch resource.",
          "Load failed",
        ],
        m = (e, t, r, i, o) => {
          let s = null == e ? void 0 : e.message;
          throw (
            (s === l.SESSION_ERROR_MESSAGES.continueOnNonActiveSession ||
            s === l.SESSION_ERROR_MESSAGES.notLoggedIn ||
            s === l.SESSION_ERROR_MESSAGES.startFromNonFirstStep
              ? ((0, a.M)(
                  [
                    "*Purging session for session:* ",
                    t,
                    "  *flowPublicIdentifier*  ",
                    r,
                    " *currentStepId* ",
                    i,
                    " *error* ",
                    s,
                  ].join(""),
                  "high-priority-errors"
                ),
                (0, n.Z3)(o, r),
                window.location.reload())
              : u.includes(s) ||
                (0, a.M)(
                  [
                    "*Unhandled session error:* ",
                    s,
                    " *session* ",
                    t,
                    "  *flowPublicIdentifier*  ",
                    r,
                    " *currentStepId* ",
                    i,
                  ].join(""),
                  "high-priority-errors"
                ),
            e)
          );
        },
        f = async (e, t, r) => {
          let l = (0, n.Gg)(t, e);
          (0, n.Z3)(t, e),
            (0, c.z)(e),
            l &&
              (await (0, d.UX)(r, "/v1/flow/".concat(e, "/cancel"), "POST", {
                sessionToken: l.token,
              }));
        },
        p = () => (0, o.Z)({ length: 32, type: "alphanumeric" }),
        g = () => {
          let e = (0, i.vl)()[l.FILLOUT_EDIT_SUBMISSION_URL_PARAM];
          return "string" == typeof e && (32 === e.length || 99 === e.length)
            ? e
            : void 0;
        },
        h = () => !!g(),
        v = () => {
          let [e, t] = (0, s.useState)(!1);
          return (
            (0, s.useEffect)(() => {
              t(h());
            }, []),
            e
          );
        },
        x = (e) => {
          let t = new URL(window.location.href);
          t.searchParams.set(l.FILLOUT_EDIT_SUBMISSION_URL_PARAM, e);
          let r = t.toString();
          window.location.href = r;
        },
        C = (e, t) => {
          let r = (0, n.Gg)(e, t),
            l = null == r ? void 0 : r.token;
          if (!r || !l) {
            let r = {
              token: (l = g() || p()),
              sequenceNumber: 0,
              updatedAt: new Date(),
              startedAt: new Date(),
            };
            return (0, n.CT)(e, t, r), r;
          }
          return r;
        };
    },
    769787: function (e, t, r) {
      r.d(t, {
        n: function () {
          return o;
        },
        v: function () {
          return a;
        },
      });
      var n = r(734100),
        l = r(719023),
        i = r(522398);
      let o = (e, t) => {
          let r = e.redirectUrl || n.DEFAULT_ENDING_REDIRECT_URL;
          try {
            r.startsWith("http://") ||
              r.startsWith("https://") ||
              (r = "https://" + r);
            let n = new URL(r),
              l = new URLSearchParams(n.search);
            for (let r of e.redirectUrlParams || []) {
              let e = "edit" !== t || r.value ? r.value : "xxxxx";
              r.key && e && l.set(r.key, e);
            }
            return (n.search = l.toString()), { url: n.href };
          } catch (e) {
            return (
              console.error(e), { url: "https://www.fillout.com", error: !0 }
            );
          }
        },
        a = (e, t) => {
          let r = e.flowPublicId;
          if (!r) return;
          let n = new URLSearchParams([]);
          for (let t of e.urlParams) t.key && t.value && n.set(t.key, t.value);
          "preview" === t &&
            "yes" === new URL(window.location.href).searchParams.get(l.zA) &&
            n.set(l.zA, "yes");
          let o = (0, i.Fw)();
          return (
            o &&
              (n.set(l.$w, "yes"),
              n.set("fillout-embed-id", o),
              (0, i.rp)() && n.set("fillout-embed-dynamic-resize", "true")),
            ""
              .concat(
                "preview" === t
                  ? "/editor/preview/".concat(r)
                  : "/flow/".concat(r),
                "?"
              )
              .concat(n)
          );
        };
    },
    944881: function (e, t, r) {
      r.d(t, {
        t: function () {
          return o;
        },
      });
      var n = r(235042),
        l = r(769787),
        i = r(345575);
      let o = (e) => {
        let { evaluatedTemplate: t, mode: r, flowPublicIdentifier: o } = e;
        if (((0, n.Z3)(r, o), "redirect" === t.type)) {
          let e = (0, l.n)(t, r);
          return "preview" !== r && ((0, i.zr)(e.url), !0);
        }
        if ("new_form" === t.type && t.newFormSettings) {
          (0, n.Z3)(r, t.newFormSettings.flowPublicId);
          let e = (0, l.v)(t.newFormSettings, r);
          if (e) return (window.location.href = e), !0;
        }
      };
    },
    144229: function (e, t, r) {
      r.d(t, {
        Z: function () {
          return L;
        },
      });
      var n = r(824246),
        l = r(615393),
        i = r(156141),
        o = r.n(i),
        a = r(346125),
        s = r(835477),
        d = r(805010),
        c = r(827378),
        u = r(640693),
        m = r(247974),
        f = r(757332),
        p = r(950609),
        g = r(738858),
        h = r(734100),
        v = r(374959),
        x = r(569363),
        C = r(719023),
        y = r(332484),
        b = r(789207),
        w = r(458835),
        j = r(809194);
      let k = (e) => {
          let {
              widgetId: t,
              widget: r,
              hiddenButRendered: l,
              dontRender: i,
              noLeftPadding: C,
              className: j,
              mode: k,
              autoFocus: S,
              evaluatedTemplate: N,
              isHalfWidth: T,
            } = e,
            I = (0, v.T)(),
            F = (0, v.C)(g.VU),
            P = (0, v.C)(p.kf),
            A = (0, v.C)(f.aJV),
            _ = (0, v.C)(f.J$G),
            V = (0, v.C)(f.CND),
            E = (0, v.C)(f.AAI),
            D = (0, v.C)(p.F),
            L = (0, v.C)(p.js),
            R = (0, v.C)(f.Cnq),
            z = (0, v.C)(f.DWE),
            B = (0, v.C)(f.Wt5),
            U = (0, v.C)(f.H7w),
            M = (0, v.C)(p.y9),
            Z = U && "reviewing" === M,
            O = (0, v.C)(p.UY, (e, r) =>
              o()(null == e ? void 0 : e[t], null == r ? void 0 : r[t])
            )[t],
            q = null == O ? void 0 : O.value,
            W = (0, v.C)(f.uCB),
            G = (0, v.C)(f.Do1),
            H = u.C[r.type].Component,
            Q = (0, c.useCallback)(
              function (e) {
                let n =
                    arguments.length > 1 && void 0 !== arguments[1]
                      ? arguments[1]
                      : "value",
                  l = arguments.length > 2 ? arguments[2] : void 0;
                if (Z) return;
                I(
                  (0, p.OR)({
                    modelKey: n,
                    stepId: P,
                    newValue: e,
                    widgetId: t,
                    flowPublicIdentifier: W,
                    selectedOptionIds: l,
                  })
                );
                let i = a.wY[r.type];
                i.summarizeValue &&
                  I(
                    (0, p.OR)({
                      modelKey: "summaryValue",
                      stepId: P,
                      newValue: i.summarizeValue(e, r.template),
                      widgetId: t,
                      flowPublicIdentifier: W,
                    })
                  );
              },
              [P, W, I, t, r.type, Z]
            ),
            Y = h.SHARED_WIDGETS[r.type].docs.emptyValue,
            $ = h.SHARED_WIDGETS[r.type].excludeFromModel;
          (0, c.useEffect)(() => {
            !$ &&
              i &&
              Y !== q &&
              (Q(Y), I((0, p.Au)({ widgetId: t, stepId: P, defaultValue: Y })));
          }, [P, t, i, q, Q, Y, $, I]);
          let { isEnrichedField: J, enrichedValue: X } = (0, c.useMemo)(() => {
              let e = {};
              if (
                (null == z ? void 0 : z.email) &&
                "none" !== z.enrichmentType &&
                "edit" !== k
              ) {
                var n, l, i;
                let o =
                  null === (n = z.fieldEnrichmentMappings) || void 0 === n
                    ? void 0
                    : n.find((e) => {
                        var r;
                        return (
                          (null === (r = e.widget) || void 0 === r
                            ? void 0
                            : r.widgetId) === t && e.widget.stepId === P
                        );
                      });
                if (null == o ? void 0 : o.enrichmentProperty) {
                  let t = o.enrichmentProperty.split("_"),
                    n = t.at(0),
                    a = t.at(1);
                  if (("company" === n || "person" === n) && a) {
                    let t =
                      null == L
                        ? void 0
                        : null === (i = L.email) || void 0 === i
                        ? void 0
                        : null === (l = i[n]) || void 0 === l
                        ? void 0
                        : l[a];
                    (e.isEnrichedField = !0),
                      "string" == typeof t
                        ? m.s.includes(r.type) && (e.enrichedValue = t)
                        : "number" == typeof t &&
                          (m.K.includes(r.type)
                            ? (e.enrichedValue = t)
                            : m.s.includes(r.type) &&
                              (e.enrichedValue = String(t)));
                  }
                }
              }
              return e;
            }, [k, z, P, null == L ? void 0 : L.email, t, r.type]),
            {
              resultantUnevaluatedTemplate: K,
              resultantEvaluatedTemplate: ee,
            } = (0, c.useMemo)(() => {
              var e, n;
              let l = "defaultValue" in N && "defaultValue" in r.template;
              if (J && "edit" !== k && l && X)
                return {
                  resultantEvaluatedTemplate: (0, d._)((0, s._)({}, N), {
                    defaultValue: X,
                  }),
                  resultantUnevaluatedTemplate: (0, d._)(
                    (0, s._)({}, r.template),
                    { defaultValue: " " }
                  ),
                };
              let i =
                null == R
                  ? void 0
                  : null === (e = R[P]) || void 0 === e
                  ? void 0
                  : e[t];
              return "edit" !== k && E && D && i && l
                ? {
                    resultantEvaluatedTemplate: (0, d._)((0, s._)({}, N), {
                      defaultValue:
                        null === (n = D.data) || void 0 === n
                          ? void 0
                          : n[i.name || i.id],
                    }),
                    resultantUnevaluatedTemplate: (0, d._)(
                      (0, s._)({}, r.template),
                      {
                        defaultValue: "".concat(
                          h.UNIQUE_UPDATE_RECORD_QUERY_ID
                        ),
                      }
                    ),
                  }
                : {
                    resultantUnevaluatedTemplate: r.template,
                    resultantEvaluatedTemplate: N,
                  };
            }, [P, N, E, R, k, D, t, r.template, J, X]),
            et = (0, c.useMemo)(
              () =>
                J && (null == z ? void 0 : z.enrichmentType) === "formShorten"
                  ? !L || !!X
                  : l,
              [l, J, X, L, null == z ? void 0 : z.enrichmentType]
            );
          if (i) return (0, n.jsx)(n.Fragment, {});
          let er =
              S &&
              "edit" !== k &&
              !A &&
              G === t &&
              !(0, w.zd)() &&
              "native_scheduling" !== B &&
              "center_with_banner" !== F.formPosition,
            en = b.z + (F.verticalFieldPadding || 0);
          return (0, n.jsx)(n.Fragment, {
            children: (0, n.jsx)("div", {
              className: (0, x.A)(
                "border-2 border-transparent",
                !C && "native_scheduling" !== B && "pr-5",
                j,
                et && !i && "hidden",
                "medium" === F.formSizing && "mt-1",
                "large" === F.formSizing && "mt-2",
                "small" === F.formSizing && "",
                "extra_small" === F.formSizing && "",
                _ && "text-right",
                V && "notranslate",
                (function (e) {
                  let t = e.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
                  return "".concat(y.Z.fieldPrefix).concat(t);
                })(r.type)
              ),
              style: (0, d._)((0, s._)({}, _ ? { direction: "rtl" } : {}), {
                paddingTop: en,
                paddingBottom: en,
              }),
              id: "widget-".concat(t),
              children: (0, n.jsx)(H, {
                dontRenderLabel: !1,
                autoFocus: er,
                widgetId: t,
                isReadonlyMode: Z,
                evaluatedTemplate: ee,
                unevaluatedTemplate: K,
                value: q,
                setValue: Q,
                isHalfWidth: T,
                rootWidgetModelValue: O,
              }),
            }),
          });
        },
        S = (e) => {
          var t;
          let {
              widgetId: r,
              evaluatedTemplate: l,
              dontRender: i,
              hiddenButRendered: o,
              hiddenInLiveMode: a,
            } = e,
            s = null === (t = (0, v.C)(f.yu$)) || void 0 === t ? void 0 : t[r],
            d = i || o || a,
            u = !l.isDefaultOpen,
            m = null == l ? void 0 : l.isCollapsable,
            p = (0, v.T)(),
            g = (0, c.useCallback)(
              (e) => {
                p((0, f.x4T)({ sectionWidgetId: r, isOpen: !e }));
              },
              [p, r]
            );
          return (
            (0, c.useEffect)(() => {
              d ? s || g(!0) : !m && s && g(!1);
            }, [d, r, p, s, g, m]),
            (0, c.useEffect)(() => {
              m && !d && g(u);
            }, [u, g, m, d]),
            (0, n.jsx)(n.Fragment, {})
          );
        },
        N = (0, c.memo)((e) => {
          let {
              widget: t,
              widgetId: r,
              mode: l,
              isSelected: i,
              evaluatedTemplate: o,
              autoFocus: s,
              noLeftPadding: d,
              inSection: u,
              hasSibling: m,
              isSibling: g,
              WidgetEditorContainer: h,
            } = e,
            y = (0, v.C)(p.kf),
            b = (0, v.C)(f.G$Z),
            w = (0, v.C)(f.AAI),
            N = (0, v.C)(f.rcW),
            T = (0, v.C)(f.Wt5),
            I = N[r] || 0,
            F = (0, v.C)(f.Mlc),
            P = (0, v.C)(f.$D1),
            A = (0, c.useMemo)(
              () =>
                (null == t ? void 0 : t.type) === "Button"
                  ? t.template.alignment || "left"
                  : null,
              [t]
            );
          if (!o) return (0, n.jsx)(n.Fragment, {});
          if (P && "Button" === t.type)
            return (0, n.jsx)("div", { className: "h-10" });
          let _ = o.alwaysHide,
            V = !_ && (0, a.TY)(o),
            E = "edit" === l,
            D = V || _ || F.includes(r),
            L = V && !w && !E,
            R = (V || (_ && !E) || F.includes(r)) && (!E || C.jp),
            z = g || m || o.halfWidth;
          return (0, n.jsxs)(n.Fragment, {
            children: [
              "SectionCollapse" === t.type &&
                (0, n.jsx)(S, {
                  hiddenInLiveMode: D,
                  dontRender: L,
                  hiddenButRendered: R,
                  evaluatedTemplate: o,
                  widgetId: r,
                }),
              h
                ? (0, n.jsx)(
                    h,
                    {
                      id: r,
                      isOverlay: !1,
                      isDragging: b === r,
                      selected: i,
                      widgetId: r,
                      hidden: R,
                      hiddenInLiveMode: D,
                      widgetType: t.type,
                      children: (0, n.jsx)(k, {
                        widgetId: r,
                        widget: t,
                        hiddenButRendered: R,
                        dontRender: L,
                        noLeftPadding: d,
                        mode: l,
                        autoFocus: s,
                        evaluatedTemplate: o,
                        isHalfWidth: z,
                      }),
                    },
                    "".concat(y, "-").concat(r, "-").concat(I)
                  )
                : (0, n.jsxs)("div", {
                    className: (0, x.A)(
                      !u && "native_scheduling" !== T && "pl-5",
                      g && "!sm:pl-4",
                      m && !g && "-mr-1"
                    ),
                    children: [
                      (0, n.jsx)(k, {
                        widgetId: r,
                        widget: t,
                        hiddenButRendered: R,
                        dontRender: L,
                        noLeftPadding: d,
                        mode: l,
                        autoFocus: s,
                        evaluatedTemplate: o,
                        isHalfWidth: z,
                      }),
                      "edit" !== l &&
                        null != A &&
                        "Button" === t.type &&
                        (0, n.jsx)(j.R, { alignment: A }),
                    ],
                  }),
            ],
          });
        }, o());
      var T = r(636680),
        I = r(871866),
        F = r.n(I),
        P = r(113062),
        A = (e) => {
          let { row: t } = e,
            r = (0, v.C)(g.VU),
            i = "".concat(P.Tb.above, "-").concat(t),
            { setNodeRef: o, isOver: a } = (0, l.nB)({ id: i }),
            s = a ? r.primaryColor : "transparent";
          return (0, n.jsxs)("div", {
            id: i,
            ref: o,
            className: (0, x.A)(" absolute left-0 -top-1 right-0 h-1 z-1"),
            style: { background: s },
            children: [
              a &&
                (0, n.jsx)("div", {
                  className: "relative z-10 ",
                  children: (0, n.jsx)("div", {
                    className: "absolute -top-[7px] left-[calc(50%-9px)]",
                    children: (0, n.jsx)("div", {
                      className: "rounded-full",
                      style: { background: s },
                      children: (0, n.jsx)(T.d, {
                        style: { color: r.questionsBackgroundColor },
                        className: "w-[18px] h-[18px]",
                      }),
                    }),
                  }),
                }),
              (0, n.jsx)("div", {
                className: "! h-full w-full flex flex-grow-0",
              }),
            ],
          });
        };
      let _ = (0, c.memo)((e) => {
        let {
            evaluatedTemplate: t,
            selectedWidgetIds: r,
            w: l,
            mode: i,
            hasSibling: o,
            isSibling: a,
            autoFocus: s,
            stepId: d,
            WidgetEditorContainer: c,
          } = e,
          { id: u } = l;
        return (0, n.jsx)(
          "div",
          {
            className: "w-full min-w-0",
            children: (0, n.jsx)(N, {
              isSibling: a,
              autoFocus: s,
              isSelected: r.includes(u),
              widgetId: u,
              evaluatedTemplate: t,
              widget: l,
              mode: i,
              inSection: !1,
              hasSibling: o,
              WidgetEditorContainer: c,
            }),
          },
          "".concat(d, "-").concat(u)
        );
      }, o());
      function V(e) {
        let { row: t, side: r } = e,
          i = (0, v.C)(g.VU),
          o = "".concat("left" === r ? P.Tb.left : P.Tb.right, "-").concat(t),
          { setNodeRef: a, isOver: s } = (0, l.nB)({ id: o }),
          d = s ? i.primaryColor : "transparent";
        return (0, n.jsxs)("div", {
          id: o,
          ref: a,
          className: (0, x.A)(" absolute -left-1 top-0 bottom-0 w-1"),
          style: { background: d },
          children: [
            s &&
              (0, n.jsx)("div", {
                className: "relative z-10 h-full",
                children: (0, n.jsx)("div", {
                  className: "absolute top-[calc(50%-9px)] -left-[7px] ",
                  children: (0, n.jsx)("div", {
                    className: "rounded-full",
                    style: { background: d },
                    children: (0, n.jsx)(T.d, {
                      style: { color: i.questionsBackgroundColor },
                      className: "w-[18px] h-[18px]",
                    }),
                  }),
                }),
              }),
            (0, n.jsx)("div", {
              className: "! h-full w-full flex flex-grow-0",
            }),
          ],
        });
      }
      function E(e) {
        let { isOver: t } = (0, l.nB)({
            id: "".concat(P.Tb.right, "-").concat(e.row),
          }),
          r = (0, v.C)(g.VU);
        return (0, n.jsx)("div", {
          className: (0, x.A)(
            " flex justify-end items-center flex-grow w-full",
            "m-2 block w-full rounded-lg border-2 border-dashed text-center"
          ),
          style: {
            background: t ? r.editorFaintPrimaryColor : "",
            opacity: 0.5,
            borderColor: t ? r.primaryColor : F().gray[300],
          },
          children: (0, n.jsx)("div", {
            className: "! h-4 w-4 flex flex-grow-0",
          }),
        });
      }
      let D = (e) => {
        let { row: t, canAddSiblingsForRow: r, isEditMode: l } = e;
        return (0, n.jsx)(n.Fragment, {
          children:
            r && l
              ? (0, n.jsx)(E, { row: t })
              : (0, n.jsx)("div", { className: "w-full" }),
        });
      };
      var L = (e) => {
        var t, r, l, i;
        let {
            bodyWidgetRows: o,
            mode: s,
            evaluatedWidgetTemplatesForStep: d,
            isDraggingNewWidget: c,
            selectedWidgetIds: u,
            WidgetEditorContainer: m,
          } = e,
          g = (0, v.C)(f.G$Z),
          C = (0, v.C)(f.Z64),
          y = (0, v.C)(p.kf),
          b = (0, v.C)(f.Wt5),
          w = (0, v.C)(f.J$G),
          j = o[o.length - 1],
          k =
            (g &&
              (null === (r = o.find((e) => e.find((e) => e.id === g))) ||
              void 0 === r
                ? void 0
                : null === (t = r[0]) || void 0 === t
                ? void 0
                : t.type)) ||
            C,
          S = k && a.wY[k].canBeDraggedBelowButtons,
          N =
            (null == j
              ? void 0
              : null === (l = j[0]) || void 0 === l
              ? void 0
              : l.type) !== "Button" || S,
          T =
            g &&
            (null === (i = o.find((e) => e.find((e) => e.id === g))) ||
            void 0 === i
              ? void 0
              : i[0]),
          I = "edit" === s,
          F = (T && a.wY[T.type].canBeMultiColumn) || c,
          P = !1,
          E = !1;
        return (0, n.jsxs)(n.Fragment, {
          children: [
            o.map((e, t) => {
              var r, l;
              let i = e[0],
                o = e[1],
                f = g && e.some((e) => e.id === g),
                p = g === i.id && !o;
              if (!a.wY[i.type]) return (0, n.jsx)(n.Fragment, {});
              let v =
                  a.wY[i.type].canBeMultiColumn &&
                  !p &&
                  "native_scheduling" !== b,
                C = F && v && (e.length < 2 || f),
                j = !!o,
                k =
                  null === (r = d[i.id]) || void 0 === r ? void 0 : r.halfWidth;
              return (
                P ||
                !i ||
                (null === (l = h.SHARED_WIDGETS[i.type]) || void 0 === l
                  ? void 0
                  : l.excludeFromModel)
                  ? (E = !1)
                  : ((P = !0), (E = !0)),
                (0, n.jsxs)(
                  "div",
                  {
                    className: (0, x.A)(
                      "flex w-full relative",
                      !I && "sm:flex-row",
                      !I && (w ? "flex-col-reverse" : "flex-col")
                    ),
                    children: [
                      I &&
                        (0, n.jsxs)(n.Fragment, {
                          children: [
                            !c && C && (0, n.jsx)(V, { row: t, side: "left" }),
                            (0, n.jsx)(A, { row: t }),
                          ],
                        }),
                      (0, n.jsx)(_, {
                        evaluatedTemplate: d[i.id],
                        selectedWidgetIds: u,
                        stepId: y,
                        w: i,
                        autoFocus: E,
                        mode: s,
                        hasSibling: j,
                        isSibling: !1,
                        WidgetEditorContainer: m,
                      }),
                      j
                        ? (0, n.jsx)(n.Fragment, {
                            children: (0, n.jsx)(_, {
                              evaluatedTemplate: d[o.id],
                              selectedWidgetIds: u,
                              w: o,
                              autoFocus: !1,
                              mode: s,
                              stepId: y,
                              isSibling: !0,
                              hasSibling: !0,
                              WidgetEditorContainer: m,
                            }),
                          })
                        : k
                        ? (0, n.jsx)(D, {
                            row: t,
                            canAddSiblingsForRow: !!C,
                            isEditMode: I,
                          })
                        : (0, n.jsx)(n.Fragment, {}),
                      C &&
                        I &&
                        (0, n.jsx)("div", {
                          className: "relative",
                          children: (0, n.jsx)(V, { row: t, side: "right" }),
                        }),
                    ],
                  },
                  i.id
                )
              );
            }),
            N &&
              I &&
              (0, n.jsx)("div", {
                className: "relative",
                children: (0, n.jsx)(A, { row: o.length }),
              }),
          ],
        });
      };
    },
    354513: function (e, t, r) {
      r.d(t, {
        NB: function () {
          return em;
        },
        ZP: function () {
          return eg;
        },
        d9: function () {
          return ee;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(232),
        o = r(824246),
        a = r(39997),
        s = r(950609),
        d = r(757332),
        c = r(738858),
        u = r(734100),
        m = r(374959),
        f = r(827378),
        p = r(569363),
        g = r(583971),
        h = r(719023),
        v = r(75497),
        x = r(195389),
        C = r(386593);
      let y = a.ZP.div.withConfig({ componentId: "sc-6a50ebdb-0" })(
        [
          "   .ant-progress-text{font-size:16px;font-weight:500;display:inline-flex;margin-left:4px;align-items:center;color:",
          ";}.anticon-check-circle{margin-left:4px;}.ant-progress-inner{background ",
          ";}.ant-progress-outer{display:flex;}",
        ],
        (e) => e.textColor,
        (e) => e.secondaryColor
      );
      var b = () => {
          let e = (0, m.C)(d.RT),
            t = (0, m.C)(s.kf),
            r = (0, C.C)(),
            n = (0, m.C)(x.AT),
            l = (0, m.C)(d.A0h),
            i = (0, m.C)(c.VU),
            a = (0, f.useCallback)(() => {
              let e = (e) => {
                  let t = (0, u.getNextStepTemplateFrontendVersion)({
                    step: e,
                  }).nextStepTemplate;
                  return t && "" !== t.defaultNextStep
                    ? [t.defaultNextStep, ...t.branches.map((e) => e.stepId)]
                    : [];
                },
                r = (t, l, i) => {
                  i.add(t);
                  let o = n.steps[t];
                  o &&
                    e(o).forEach((e) => {
                      i.has(e) || r(e, l, i);
                      let n = "cover" === o.type ? 0 : 1;
                      l[t] = Math.max(l[t], n + l[e]);
                    });
                };
              if (!t) return 1;
              let l = {},
                i = new Set();
              return (
                Object.keys(n.steps).forEach((e) => (l[e] = 0)),
                r(t, l, i),
                Math.max(...Object.values(l)) + 1
              );
            }, [n.steps, t]),
            g = (0, f.useMemo)(() => {
              var e;
              return (
                t &&
                (null === (e = n.steps[t]) || void 0 === e
                  ? void 0
                  : e.type) === "cover"
              );
            }, [t, n.steps]),
            h = (0, f.useMemo)(() => {
              var e;
              if (
                t &&
                (null === (e = n.steps[t]) || void 0 === e
                  ? void 0
                  : e.type) === "ending"
              )
                return 100;
              let l = r.filter((e) => {
                var t;
                return (
                  (null === (t = n.steps[e]) || void 0 === t
                    ? void 0
                    : t.type) !== "cover"
                );
              }).length;
              return Math.min(100, (l / (l + a() - 1)) * 100);
            }, [r, a, t, n.steps]);
          return e.shouldHide || l.length <= 2 || g
            ? (0, o.jsx)(o.Fragment, {})
            : (0, o.jsx)(y, {
                className: (0, p.A)("flex"),
                textColor: i.questionsColor,
                secondaryColor: i.borderColor,
                children: (0, o.jsx)(v.Z, {
                  percent: Math.round(h),
                  strokeLinecap: "butt",
                  showInfo: !1,
                  strokeColor: i.primaryColor,
                  strokeWidth: 5,
                }),
              });
        },
        w = r(500256),
        j = r(463524),
        k = r(113062),
        S = r(709599);
      let N = a.ZP.div.withConfig({ componentId: "sc-360a5ab9-0" })(
          ["@font-face{font-family:'", "';src:url('", "');}"],
          (e) => e.fontName,
          (e) => e.url
        ),
        T = (e) => {
          let { fontName: t, fontItems: r } = e;
          return 1 === r.length
            ? (0, o.jsx)(N, { fontName: t, url: r[0].url })
            : (0, o.jsx)("style", {
                children: r
                  .filter((e) => e.fontWeight)
                  .map((e) =>
                    "\n  @font-face {\n    font-family: '"
                      .concat(t, "';\n    src: url('")
                      .concat(e.url, "');\n    font-weight: ")
                      .concat(e.fontWeight, ";\n    font-style: ")
                      .concat(e.italic ? "italic" : "normal", ";\n  }\n  ")
                  ),
              });
        };
      var I = r(78201),
        F = (e) => "",
        P = r(332484),
        A = r(913516),
        _ = r(520721),
        V = r(282810),
        E = r(385850),
        D = r(421064),
        L = r(575905),
        R = r(727124),
        z = r.n(R),
        B = r(905362),
        U = r(551967),
        M = r(255070),
        Z = r(413186);
      let O = (e, t) => t[e.status];
      var q = r(974681);
      let W = a.ZP.div.withConfig({ componentId: "sc-b3846806-0" })(
          [
            ".progress-circle{background:",
            ";transition:background 0.1s ease;border-color:",
            ";}.step-name{color:",
            ";transition:color 0.1s ease;}&:hover .progress-circle{background:",
            ";}&:hover .step-name{color:",
            ";}",
          ],
          (e) =>
            O(e.stage, {
              complete: e.fadedPrimaryColor || e.activeTheme.fadedPrimaryColor,
              current: e.activeTheme.questionsBackgroundColor,
              upcoming: e.activeTheme.questionsBackgroundColor,
            }),
          (e) =>
            O(e.stage, {
              current: e.primaryColor || e.activeTheme.primaryColor,
              upcoming: e.activeTheme.mediumFadedAnswersColor,
            }),
          (e) =>
            O(e.stage, {
              complete: e.fadedPrimaryColor || e.activeTheme.fadedPrimaryColor,
              current: e.primaryColor || e.activeTheme.primaryColor,
              upcoming: e.activeTheme.mediumFadedAnswersColor,
            }),
          (e) =>
            e.isEndingStep
              ? ""
              : O(e.stage, {
                  complete: e.primaryColor || e.activeTheme.primaryColor,
                }),
          (e) =>
            e.isEndingStep
              ? ""
              : O(e.stage, {
                  complete:
                    e.primaryAccentColor || e.activeTheme.primaryAccentColor,
                })
        ),
        G = a.ZP.div.withConfig({ componentId: "sc-b3846806-1" })(
          ["width:2px;height:24px;margin-left:14px;background-color:", ";"],
          (e) =>
            "complete" === e.status
              ? e.fadedPrimaryColor || e.activeTheme.fadedPrimaryColor
              : (e.status, e.activeTheme.mediumFadedAnswersColor)
        ),
        H = a.ZP.aside.withConfig({ componentId: "sc-b3846806-2" })(
          ["background-color:", ";border-right:1px solid ", ";"],
          (e) => z()(e.activeTheme.questionsBackgroundColor).string(),
          (e) => z()(e.activeTheme.backgroundColor).darken(0.1).string()
        ),
        Q = a.ZP.button.withConfig({ componentId: "sc-b3846806-3" })(
          [
            "position:fixed;bottom:20px;right:20px;width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;z-index:20;background-color:",
            ";color:",
            ";box-shadow:0 4px 12px rgba(0,0,0,0.15);border:none;cursor:pointer;transition:all 0.2s ease;&:hover{transform:scale(1.05);}&:active{transform:scale(0.95);}",
          ],
          (e) => e.activeTheme.primaryColor,
          (e) => (0, B.nD)(e.activeTheme.primaryColor)
        ),
        Y = a.ZP.div.withConfig({ componentId: "sc-b3846806-4" })([
          "position:fixed;top:0;left:0;right:0;bottom:0;background-color:rgba(0,0,0,0.5);z-index:30;display:flex;flex-direction:column;",
        ]),
        $ = (0, a.ZP)(H).withConfig({ componentId: "sc-b3846806-5" })([
          "width:280px;max-width:80vw;height:100%;position:relative;",
        ]),
        J = a.ZP.button.withConfig({ componentId: "sc-b3846806-6" })(
          [
            "background:transparent;border:none;color:",
            ";padding:8px;cursor:pointer;border-radius:4px;display:flex;align-items:center;justify-content:flex-end;&:hover{background-color:rgba(0,0,0,0.05);}",
          ],
          (e) => e.activeTheme.questionsColor
        );
      var X = (e) => {
          let { className: t, width: r = 250 } = e,
            n = (0, m.T)(),
            l = (0, m.C)(c.VU),
            i = (0, m.C)(s.gh),
            a = (0, m.C)(s.F9),
            u = (0, m.C)(d.RT),
            g = (0, m.C)(s.kf),
            h = (0, m.C)(x.AT),
            v = (0, m.C)(d.VyW),
            y = (0, m.C)(d.nbF),
            b = (0, C.C)(),
            w = (0, m.C)(c.eD),
            [j, k] = (0, f.useState)(!1),
            S = (0, M.d7)(),
            N = (0, f.useMemo)(() => {
              var e;
              if (!g) return [];
              let t = (0, q.ZF)(u, a, {
                translations: y,
                currentLanguage: v,
                defaultLanguage:
                  null == h
                    ? void 0
                    : null === (e = h.settings) || void 0 === e
                    ? void 0
                    : e.language,
              });
              if (!t.stages) return [];
              let r = (0, U.H)(h),
                n = t.stages.findIndex((e) => e.id === r[g]);
              if (n < 0) return [];
              let l = h.steps[g];
              return (
                t.stages.map((e, r) => {
                  let i = "complete";
                  return (
                    r > n
                      ? (i = "upcoming")
                      : r === n &&
                        (i =
                          "ending" === l.type && r === t.stages.length - 1
                            ? "complete"
                            : "current"),
                    { id: e.id, name: e.label, status: i }
                  );
                }) || []
              );
            }, [u, a, h, g, v, y]);
          (0, m.C)(d.z4i);
          let T = Math.min(
              14,
              14 * parseFloat(l.formElementSizes.questionCaptionSize.fontSize)
            ),
            I = u.primaryColor
              ? z()(u.primaryColor).fade(0.4).hsl().string()
              : void 0,
            F = g ? h.steps[g] : void 0;
          if (0 === N.length) return null;
          let P = () =>
            (0, o.jsx)("nav", {
              "aria-label": "Progress",
              className: "w-full px-5 group -mt-4",
              children: (0, o.jsx)("ol", {
                role: "list",
                className: "flex flex-col space-y-2",
                children: N.map((e, t) =>
                  (0, o.jsx)(
                    f.Fragment,
                    {
                      children: (0, o.jsxs)("li", {
                        className: "relative",
                        children: [
                          (0, o.jsxs)(W, {
                            activeTheme: l,
                            isMobile: w,
                            stage: e,
                            isEndingStep:
                              (null == F ? void 0 : F.type) === "ending",
                            primaryColor: u.primaryColor,
                            fadedPrimaryColor: I,
                            primaryAccentColor: u.primaryColor
                              ? (0, B.cx)(z()(u.primaryColor)).hsl().string()
                              : void 0,
                            className: (0, p.A)(
                              "group flex items-center pb-1 pt-0",
                              "complete" === e.status &&
                                (null == F ? void 0 : F.type) !== "ending" &&
                                "cursor-pointer hover:bg-gray-50 rounded px-2 -mx-2"
                            ),
                            onClick: () => {
                              if (
                                "complete" !== e.status ||
                                (null == F ? void 0 : F.type) === "ending"
                              )
                                return;
                              let t = (0, U.H)(h),
                                r = Object.keys(t).filter((r) => t[r] === e.id);
                              if (0 === r.length) return;
                              let n = b.find((e) => r.includes(e));
                              n && (S(n), w && k(!1));
                            },
                            children: [
                              (0, o.jsxs)("div", {
                                className: (0, p.A)(
                                  "progress-circle relative z-5 flex items-center justify-center rounded-full",
                                  "current" === e.status && "border-2",
                                  "upcoming" === e.status && "border-2 group"
                                ),
                                style: { height: 28, width: 28, minWidth: 28 },
                                children: [
                                  "complete" === e.status &&
                                    (0, o.jsx)(V.Z, {
                                      className: "h-4 w-4",
                                      "aria-hidden": "true",
                                      style: {
                                        color: (0, B.nD)(
                                          u.primaryColor || l.primaryColor
                                        ),
                                      },
                                    }),
                                  "current" === e.status &&
                                    (0, o.jsx)("span", {
                                      className: "h-2 w-2 rounded-full",
                                      "aria-hidden": "true",
                                      style: {
                                        background:
                                          u.primaryColor || l.primaryColor,
                                      },
                                    }),
                                ],
                              }),
                              (0, o.jsx)("span", {
                                className: "ml-3 step-name text-sm font-medium",
                                style: {
                                  fontSize: T,
                                  fontWeight: 500,
                                  color:
                                    "complete" === e.status ||
                                    "current" === e.status
                                      ? l.primaryColor
                                      : l.slightlyFadedAnswersColor,
                                },
                                children: e.name,
                              }),
                            ],
                          }),
                          t < N.length - 1 &&
                            (0, o.jsx)(G, {
                              activeTheme: l,
                              status: e.status,
                              fadedPrimaryColor: I,
                              isMobile: w,
                              style: {
                                position: "absolute",
                                top: "100%",
                                left: -1,
                              },
                            }),
                        ],
                      }),
                    },
                    e.id
                  )
                ),
              }),
            });
          return (0, o.jsxs)(o.Fragment, {
            children: [
              !w &&
                (0, o.jsxs)(H, {
                  activeTheme: l,
                  className: (0, p.A)(
                    " flex-col py-6 h-full relative group overflow-y-auto hidden md:flex",
                    t
                  ),
                  style: { width: r },
                  children: [
                    "edit" === i &&
                      (0, o.jsxs)(o.Fragment, {
                        children: [
                          (0, o.jsx)("div", {
                            className:
                              "absolute left-0 right-0 top-0 bottom-0 bg-transparent ",
                          }),
                          (0, o.jsxs)("div", {
                            className: (0, p.A)(
                              "absolute w-full h-full inset-0 justify-center items-center text-white font-medium text-sm group-hover:underline text-center hidden group-hover:!flex bg-gray-700/50 py-2 z-[1] !cursor-pointer min-h-[40px]"
                            ),
                            onClick: (e) => {
                              n((0, d.iDv)({ isOpen: !0 })),
                                e.stopPropagation();
                            },
                            children: [
                              (0, o.jsx)("span", {
                                className: "mr-1",
                                children: (0, o.jsx)(D.Z, {
                                  className: "h-4 w-4",
                                }),
                              }),
                              "Edit settings",
                            ],
                          }),
                        ],
                      }),
                    (0, o.jsx)(P, {}),
                  ],
                }),
              w &&
                (0, o.jsx)(Q, {
                  activeTheme: l,
                  onClick: () => k(!0),
                  "aria-label": "Open progress sidebar",
                  children: (0, o.jsx)(E.Z, { className: "h-6 w-6" }),
                }),
              (0, o.jsx)(Z.u, {
                show: w && j,
                as: f.Fragment,
                enter: "transition ease-out duration-200",
                enterFrom: "opacity-0",
                enterTo: "opacity-100",
                leave: "transition ease-in duration-150",
                leaveFrom: "opacity-100",
                leaveTo: "opacity-0",
                children: (0, o.jsx)(Y, {
                  activeTheme: l,
                  onClick: () => k(!1),
                  children: (0, o.jsxs)($, {
                    activeTheme: l,
                    className: "flex flex-col py-6 overflow-y-auto",
                    onClick: (e) => e.stopPropagation(),
                    children: [
                      (0, o.jsx)("div", {
                        className: "px-4 flex justify-end mb-2",
                        children: (0, o.jsx)(J, {
                          activeTheme: l,
                          onClick: () => k(!1),
                          "aria-label": "Close progress sidebar",
                          children: (0, o.jsx)(L.Z, { className: "h-6 w-6" }),
                        }),
                      }),
                      (0, o.jsx)(P, {}),
                    ],
                  }),
                }),
              }),
            ],
          });
        },
        K = (e) => {
          let { children: t } = e,
            r = (0, m.C)(d.RT);
          return r.shouldHide || "side_bar" !== r.style
            ? (0, o.jsx)(o.Fragment, { children: t })
            : (0, o.jsxs)("div", {
                className: "flex w-full h-full",
                children: [(0, o.jsx)(X, {}), t],
              });
        };
      let ee = (e, t) => {
          let r = (0, m.C)(s.F9),
            n = (0, m.C)(c.VU),
            l = (0, m.C)(d.VyW),
            i = (0, m.C)(d.Ajl),
            o = (0, u.evaluateGenericObject)({ backgroundImage: e }, r, {
              timezone: (0, _.v)(),
              language: i || l,
            }).backgroundImage;
          if (null == o ? void 0 : o.includes("unsplash"))
            return "".concat(o, "&w=2000");
          if (o) return o;
          if (S.m[n.formPosition].dontUseImageDefault || t) return "";
          let a = S.m[n.formPosition].defaultBackgroundImage;
          return a
            ? a(n)
            : "https://images.unsplash.com/photo-1614850716626-873413eb7c1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwzNTQ5MjV8MHwxfHNlYXJjaHwyMHx8YmFubmVyfGVufDB8MHx8fDE2NzMwNzE4ODY&ixlib=rb-4.0.3&q=80&w=2080";
        },
        et = a.ZP.div.withConfig({ componentId: "sc-b6a00aa7-0" })(
          [
            "img{--tw-brightness:",
            ";filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);}",
          ],
          (e) => "brightness(".concat(e.brightness, ")")
        ),
        er = (e) => {
          let {
              className: t,
              evaluatedBackgroundImage: r,
              imageBrightness: n,
              backgroundXPositionPercent: l,
              align: i,
              ImageWrapper: a,
            } = e,
            d = "edit" === (0, m.C)(s.gh);
          return (0, o.jsx)(et, {
            brightness: n,
            className: (0, p.A)(
              "flex h-full overflow-hidden w-full",
              "left" === i ? "justify-end" : "justify-start",
              t
            ),
            children: (0, o.jsx)("div", {
              className: (0, p.A)(
                "relative flex",
                d && ("left" === i ? "justify-end" : "justify-start")
              ),
              children: (0, o.jsx)(a, {
                imgUrl: r,
                moveHorizontally: !0,
                children: (0, o.jsx)("img", {
                  src: r,
                  alt: "Banner image",
                  role: "presentation",
                  className: "object-cover origin-top-left w-full",
                  style: {
                    objectPosition: "".concat(l, "% center"),
                    objectFit: "cover",
                    height: "100%",
                    width: "100%",
                  },
                }),
              }),
            }),
          });
        },
        en = (e) => {
          if (e > 1)
            return "linear-gradient(rgba(255,255,255,"
              .concat((e - 1) / 2, "), rgba(255,255,255,")
              .concat((e - 1) / 2, "))");
          let t = (1 - e) / 1.2;
          return "linear-gradient(rgba(0,0,0,"
            .concat(t, "), rgba(0,0,0,")
            .concat(t, "))");
        },
        el = (e) =>
          "string" != typeof e ? "" : (0, u.replaceAll)(e, "'", "\\'"),
        ei = (0, a.vJ)(
          [
            "body{background-image:",
            ";background-repeat:no-repeat;background-attachment:fixed;background-position:center;background-size:cover;}",
          ],
          (e) =>
            ""
              .concat(en(e.imageBrightness), ", url('")
              .concat(el(e.backgroundImage), "')")
        ),
        eo = (e) => {
          let {
              children: t,
              evaluatedBackgroundImage: r,
              imageBrightness: n,
              className: l,
              ImageWrapper: i,
            } = e,
            a = (0, m.C)(d.dbQ),
            c = "edit" === (0, m.C)(s.gh),
            u = (0, m.C)(d.Wt5),
            f = !a && !c,
            g = {
              backgroundImage: "".concat(en(n), ", url('").concat(el(r), "')"),
              backgroundRepeat: "no-repeat",
              backgroundAttachment: "fixed",
              backgroundPosition: "center",
              backgroundSize: "cover",
            },
            { noScroll: h } = (0, A.g)();
          return (0, o.jsxs)("div", {
            className: (0, p.A)(
              "flex w-full h-full",
              c && "relative",
              h ? "overflow-y-hidden" : "overflow-y-auto",
              l
            ),
            style: f ? {} : g,
            id: "scrollable-widgets-wrapper",
            children: [
              f && (0, o.jsx)(ei, { imageBrightness: n, backgroundImage: r }),
              c &&
                "cover" === u &&
                (0, o.jsx)("div", {
                  className: "w-full h-full absolute",
                  children: (0, o.jsx)(i, {
                    imgUrl: r,
                    containerClassname: "w-full h-full",
                    showOnlyImageAdjust: !0,
                    children: (0, o.jsx)("div", { className: "w-full h-full" }),
                  }),
                }),
              t,
            ],
          });
        },
        ea = (e) => {
          let { children: t, ImageWrapper: r } = e,
            n = (0, m.C)(c.VU),
            l = "edit" === (0, m.C)(s.gh),
            i = ee(n.backgroundImage),
            a = S.m[n.formPosition].forceNavBarToTop;
          return (0, o.jsxs)("div", {
            className: "overflow-y-auto flex-col flex w-full h-full relative",
            children: [
              a &&
                (0, o.jsx)("div", {
                  className: (0, p.A)("w-full", "absolute top-0 z-[15]"),
                  children: (0, o.jsx)(w.ZP, {}),
                }),
              (0, o.jsx)(et, {
                brightness: n.imageBrightness,
                children: (0, o.jsx)(r, {
                  imgUrl: i,
                  children: (0, o.jsx)("div", {
                    className: (0, p.A)(
                      l ? "h-[20vh]" : "h-[25vh]",
                      " w-full "
                    ),
                    children: (0, o.jsx)("img", {
                      src: i,
                      alt: "Cover image",
                      style: {
                        objectPosition: "center ".concat(
                          n.backgroundYPositionPercent,
                          "%"
                        ),
                        background: "".concat(en(n.imageBrightness)),
                        objectFit: "cover",
                        height: "100%",
                        width: "100%",
                      },
                    }),
                  }),
                }),
              }),
              t,
            ],
          });
        },
        es = (e) => {
          let { children: t, position: r, ImageWrapper: n } = e,
            l = "edit" === (0, m.C)(s.gh),
            i = (0, m.C)(c.VU),
            a = i.backgroundImage,
            d = i.imageBrightness,
            u = i.backgroundXPositionPercent,
            f = ee(a);
          return (0, o.jsxs)("div", {
            className: (0, p.A)(
              "flex w-full h-full",
              "left" === r ? "" : "flex-row-reverse"
            ),
            children: [
              (0, o.jsx)("div", {
                className: (0, p.A)(
                  "w-full sm:overflow-y-auto relative ",
                  "mt-[10px]",
                  l
                    ? "lg:w-[60%] lg:min-w-[500px] lg:px-8"
                    : "md:w-[60%] sm:min-w-[500px] sm:px-8",
                  l && "lg:!pr-12 "
                ),
                children: t,
              }),
              (0, o.jsx)(er, {
                className: (0, p.A)(
                  "w-[38%] lg:w-[40%] hidden  overflow-hidden ",
                  l ? "lg:flex" : "md:flex",
                  l ? "" : "fixed",
                  l ? "" : "left" === r ? "right-0" : "left-0"
                ),
                align: r,
                evaluatedBackgroundImage: f,
                imageBrightness: d || 1,
                backgroundXPositionPercent: u,
                ImageWrapper: n,
              }),
            ],
          });
        },
        ed = (e) => {
          var t;
          let { children: r, ImageWrapper: n } = e,
            l = (0, m.C)(c.VU),
            i = ee(l.backgroundImage),
            a = l.formPosition,
            s = (
              null === (t = l.backgroundImage) || void 0 === t
                ? void 0
                : t.logic.value
            )
              ? l.imageBrightness
              : 1;
          switch (a) {
            case "default":
              return (0, o.jsx)("div", {
                className:
                  "flex flex-col justify-center items-center w-full h-full overflow-y-auto",
                children: r,
              });
            case "center":
            case "center_with_image":
              return (0, o.jsx)(eo, {
                evaluatedBackgroundImage: i,
                imageBrightness: s,
                ImageWrapper: n,
                children: r,
              });
            case "image_background":
              return (0, o.jsx)(eo, {
                evaluatedBackgroundImage: i,
                imageBrightness: s,
                className: "items-center justify-center",
                ImageWrapper: n,
                children: r,
              });
            case "center_with_banner":
              return (0, o.jsx)(ea, { ImageWrapper: n, children: r });
            case "left":
            case "right":
              return (0, o.jsx)(es, {
                ImageWrapper: n,
                position: a,
                children: r,
              });
            default:
              throw Error("Unhandled type: ".concat(a));
          }
        },
        ec = (0, a.vJ)(
          [
            "body{background-color:",
            ";}@media screen and (max-width:768px){body{background-color:",
            ";}}",
          ],
          (e) => (e.backgroundColor ? e.backgroundColor : void 0),
          (e) =>
            e.questionsBackgroundColor ? e.questionsBackgroundColor : void 0
        ),
        eu = (0, a.vJ)(
          [
            "#",
            "{display:flex;justify-content:center;}#",
            "{align-items:center;}",
          ],
          k.zz,
          k.IJ
        ),
        em = (e) => {
          var { children: t, dontInheritPropsInWrapper: r, id: a } = e,
            d = (0, i._)(e, ["children", "dontInheritPropsInWrapper", "id"]);
          let u = (0, m.C)(c.VU),
            f = u.customCSS && !u.customCSSDisabled ? u.customCSS : "",
            g = F(u),
            v = (0, I.Yw)(u.font),
            x = v ? "'".concat(v, "', ").concat(h.ke) : h.ke,
            C = (0, m.C)(s.gh);
          return (0, o.jsx)(
            ef,
            (0, l._)(
              (0, n._)({ font: x, customCss: f, filloutManagedCss: g }, d),
              {
                id: a,
                children: (0, o.jsx)(
                  "div",
                  (0, l._)((0, n._)({}, r ? {} : d), {
                    className: (0, p.A)(
                      !r && d.className,
                      "edit" === C && P.Z.editMode,
                      "preview" === C && P.Z.liveMode,
                      "live" === C && P.Z.liveMode
                    ),
                    children: t,
                  })
                ),
              }
            )
          );
        },
        ef = a.ZP.div.withConfig({ componentId: "sc-b6a00aa7-1" })(
          [
            "p{font-family:",
            ";}div{font-family:",
            ";}span{font-family:",
            ";}",
            " ",
            "",
          ],
          (e) => e.font,
          (e) => e.font,
          (e) => e.font,
          (e) => e.filloutManagedCss,
          (e) =>
            e.customCss
              .replace(/\s*!important\s*/g, "")
              .replace(/;\s*|\s*$/g, " !important$&")
        ),
        ep = (0, f.memo)(() => {
          var e, t, r, n, l;
          let i = (0, m.C)(c.VU);
          return i.font
            ? "google_font" === i.font.type &&
              (null === (e = i.font.googleFont) || void 0 === e
                ? void 0
                : e.name)
              ? (0, o.jsx)(g.Z, {
                  fonts: [
                    {
                      font:
                        null === (r = i.font.googleFont) || void 0 === r
                          ? void 0
                          : r.name,
                      weights: [400, 500, 700, 800, 900],
                    },
                  ],
                })
              : (null === (t = i.font) || void 0 === t ? void 0 : t.type) ===
                "custom"
              ? (0, o.jsx)(T, {
                  fontName:
                    (null === (l = i.font) || void 0 === l
                      ? void 0
                      : null === (n = l.customFont) || void 0 === n
                      ? void 0
                      : n.name) || "",
                  fontItems: (0, I.UW)(i.font),
                })
              : (0, o.jsx)(o.Fragment, {})
            : (0, o.jsx)(o.Fragment, {});
        });
      var eg = (e) => {
        let { children: t, customBackgroundColor: r, ImageWrapper: n } = e,
          l = "edit" === (0, m.C)(s.gh),
          i = !(0, m.C)(d.dbQ) && !l,
          a = (0, m.C)(c.VU),
          u = S.m[a.formPosition].canAddFormBackground
            ? a.backgroundColor
            : a.questionsBackgroundColor,
          f = (0, m.C)(d.lbz),
          g = r || u,
          h = (0, m.C)(d.RT),
          v = !h.shouldHide && !l && !h.style && !f;
        return (0, o.jsxs)(o.Fragment, {
          children: [
            (0, o.jsxs)(em, {
              id: "widget-layout-container",
              className: (0, p.A)(
                "flex w-full h-full justify-between overflow-hidden flex-col",
                l &&
                  "rounded-xl overflow-hidden border-[0.5px] border-gray-300 shadow-lg"
              ),
              style: { background: i ? void 0 : g },
              children: [
                v &&
                  (0, o.jsx)("div", {
                    className: "w-full sticky top-0 z-[13]",
                    children: (0, o.jsx)(b, {}),
                  }),
                i &&
                  (0, o.jsx)(ec, {
                    backgroundColor: g,
                    questionsBackgroundColor: a.questionsBackgroundColor,
                  }),
                "center" === a.formAlignment && (0, o.jsx)(eu, {}),
                (0, o.jsx)(ed, {
                  ImageWrapper: n,
                  children: (0, o.jsx)(K, { children: t }),
                }),
              ],
            }),
            (0, o.jsx)(j.i, {}),
            (0, o.jsx)(ep, {}),
          ],
        });
      };
    },
    155431: function (e, t, r) {
      var n = r(824246),
        l = r(757332),
        i = r(950609),
        o = r(374959),
        a = r(289754),
        s = r.n(a),
        d = r(827378),
        c = r(800240),
        u = r(819913),
        m = r(738858),
        f = r(569363),
        p = r(544082),
        g = r(719023),
        h = r(144229),
        v = r(513116);
      t.Z = (e) => {
        let { WidgetEditorContainer: t } = e,
          r = (0, o.C)(l.CVU),
          a = (0, o.C)(l.k9B),
          x = (0, o.C)(i.kf),
          C = (0, o.C)(i.Pq),
          y = (0, o.C)(m.VU),
          b = (0, o.C)(l.MVT),
          w = (0, o.C)(i.F9),
          j = (0, o.C)(i.gh),
          k = (0, o.C)(l.VyW),
          S = (0, o.C)(l.nbF),
          N = (0, o.C)(l.Ajl),
          T = (0, o.T)();
        (0, d.useEffect)(() => {
          T(
            (0, i.Dk)({
              widgets: s()(r),
              currentStepId: x,
              translationContext: {
                translations: S,
                currentLanguage: N,
                defaultLanguage: k,
              },
            })
          );
        }, [w, T, r, x, k, N, S]),
          (0, u.P)();
        let I =
            "image_background" === y.formPosition
              ? y.questionsColor
              : y.slightlyFadedQuestionsColor,
          F = (0, o.C)(l.W32);
        return (0, n.jsxs)(p.D_, {
          children: [
            F &&
              (0, n.jsx)("div", {
                children: (0, n.jsxs)("div", {
                  className: (0, f.A)(
                    "h-full w-full flex items-center text-slate-400 flex-col justify-center mt-5 mb-10"
                  ),
                  style: { color: I, fontFamily: g.ke },
                  children: [
                    (0, n.jsx)(c.U, { className: "w-6 h-6 mb-3" }),
                    (0, n.jsxs)("h3", {
                      className: "font-normal",
                      style: { color: I },
                      children: [
                        (0, n.jsx)("strong", { children: "Drag and drop" }),
                        " questions from the left-hand side to build your form.",
                      ],
                    }),
                  ],
                }),
              }),
            r.length > 0 &&
              !F &&
              (0, n.jsx)("div", {
                className: "ml-auto flex justify-end w-fit mr-1",
                children: (0, n.jsx)(v.Z, {}),
              }),
            (0, n.jsx)(h.Z, {
              bodyWidgetRows: r,
              selectedWidgetIds: a || [],
              isDraggingNewWidget: !!b,
              evaluatedWidgetTemplatesForStep: C[x] || {},
              mode: j,
              WidgetEditorContainer: t,
            }),
          ],
        });
      };
    },
    544082: function (e, t, r) {
      r.d(t, {
        D_: function () {
          return M;
        },
        _0: function () {
          return U;
        },
        ZP: function () {
          return Z;
        },
      });
      var n = r(824246),
        l = r(757332),
        i = r(374959),
        o = r(116042),
        a = r(709599),
        s = r(569363),
        d = r(835477),
        c = r(346125),
        u = r(858223),
        m = r(526306),
        f = r(734100),
        p = r(827378),
        g = r(671418),
        h = r(974180),
        v = r(156141),
        x = r.n(v),
        C = r(659915);
      let y = (e) => {
        var t;
        let { widget: r } = e,
          o = (0, i.C)(m.F9),
          a = (0, i.C)(m.kf),
          s = (0, i.C)(l.Nad),
          c = (0, i.C)(l.VyW),
          v =
            null == o
              ? void 0
              : null === (t = o[a]) || void 0 === t
              ? void 0
              : t[r.id],
          y = (0, g.D9)({ widgetModel: v, widgetId: r.id }),
          b = (0, u.L)({ skipValidations: !0, dontProceedToEndingPages: !0 });
        return (
          (0, p.useEffect)(() => {
            let e = f.SHARED_WIDGETS[r.type].docs.emptyValue;
            if (
              (null == y ? void 0 : y.widgetModel) &&
              y.widgetId === r.id &&
              v &&
              !x()(y.widgetModel.value, v.value) &&
              v.value !== e &&
              null != v.value
            ) {
              let e = h.h.getState();
              if (s && Object.keys(s).length > 0) {
                let t = (0, d._)({}, e.model.model),
                  { hasChanged: r, newCalculationsModel: n } = (0, C.UI)(
                    t,
                    s,
                    c
                  );
                r && (t.calculations = n), null == b || b(t);
              } else null == b || b(e.model.model);
            }
          }, [y, v, b, r.type, r.id, c, s]),
          (0, n.jsx)(n.Fragment, {})
        );
      };
      var b = () => {
          var e, t;
          let r = (0, i.C)(l.DVV),
            o =
              r &&
              (null === (e = (t = c.wY[r.type]).canAutoJump) || void 0 === e
                ? void 0
                : e.call(t, r.template));
          return (0, n.jsx)(n.Fragment, {
            children: o && (0, n.jsx)(y, { widget: r }),
          });
        },
        w = r(541715),
        j = r(987832),
        k = r(738858),
        S = r(332484),
        N = r(905362),
        T = r(195389),
        I = (e) => {
          let { children: t } = e,
            r = (0, i.C)(k.VU),
            o = a.m[r.formPosition].shouldCenter,
            { divRef: d } = (0, j.V)({ disabled: o }),
            { shouldShowNavBar: c } = (0, w.O)(),
            u = (0, i.C)(k._Y),
            m = (0, i.C)(l.lbz),
            f = r.containerBorder && "center" === r.formPosition,
            p = (0, N.wr)(),
            g = (0, i.C)(T.mr),
            h = (0, n.jsx)("div", {
              id: "question-container",
              ref: d,
              className: (0, s.A)(
                "w-full flex flex-col sm:rounded-lg relative",
                m ? "mt-1" : "mt-0",
                u ? (c ? "py-[2px]" : "py-2") : "py-4",
                "small" === r.formSizing && "px-2",
                "extra_small" === r.formSizing && "px-1",
                "medium" === r.formSizing && "px-2",
                "large" === r.formSizing && "px-3",
                g && "!p-0 !px-0 !py-0",
                o && "h-full",
                "z-10",
                S.Z.questionsContainer,
                f && "sm:ring-2"
              ),
              style: {
                background: a.m[r.formPosition].transparentQuestionsBackground
                  ? "transparent"
                  : r.questionsBackgroundColor,
                "--tw-ring-color": f
                  ? r.containerBorderColor
                    ? r.containerBorderColor
                    : r.primaryColor
                  : void 0,
                maxWidth: "".concat(p, "px"),
              },
              children: t,
            });
          return "center" === r.formPosition ||
            "center_with_banner" === r.formPosition
            ? (0, n.jsx)("div", {
                className: "pb-6 sm:pb-20 w-full flex justify-center",
                children: h,
              })
            : (0, n.jsx)(n.Fragment, { children: h });
        },
        F = r(522398),
        P = r(913516),
        A = (e) => {
          let { children: t } = e,
            r = (0, i.C)(k.VU),
            l = a.m[r.formPosition].shouldCenter,
            o = (0, i.C)(k._Y),
            { shouldShowNavBar: d } = (0, w.O)(),
            { divRef: c } = (0, j.V)({
              disabled: !l,
              manualPadding: o ? 25 : 60,
            }),
            { noScroll: u } = (0, P.g)();
          return l
            ? (0, n.jsx)("div", {
                className: (0, s.A)(
                  "flex flex-col w-full h-full",
                  (0, F.rp)() ? "justify-start" : "justify-center"
                ),
                id: "question-alignment-container",
                children: (0, n.jsx)("div", {
                  className: (0, s.A)(
                    "mx-auto max-h-full w-full",
                    u ? "overflow-y-hidden" : "my-auto",
                    l && u && "overflow-x-hidden sm:overflow-x-auto"
                  ),
                  children: (0, n.jsx)("div", {
                    className: (0, s.A)(
                      "flex flex-col  justify-center w-full min-h-full",
                      o && !d ? "pb-3" : "pb-10"
                    ),
                    ref: c,
                    children: t,
                  }),
                }),
              })
            : (0, n.jsx)("div", {
                id: "question-alignment-container",
                className: (0, s.A)("flex h-full w-full flex-col mt-0"),
                children: t,
              });
        },
        _ = r(354513),
        V = r(155431),
        E = r(10325),
        D = r(463524),
        L = r(500256),
        R = r(329492),
        z = r(513116);
      let B = (e) => {
          let { children: t } = e;
          return (0, n.jsx)(n.Fragment, { children: t });
        },
        U = (e) => {
          let { children: t } = e;
          return (0, n.jsxs)(_.ZP, {
            ImageWrapper: B,
            children: [
              (0, n.jsx)(z.Z, { absolutePositioning: !0 }),
              (0, n.jsx)("div", {
                className:
                  "sm:pb-4 w-full flex items-center flex-col h-full pt-10",
                children: (0, n.jsx)(I, {
                  children: (0, n.jsx)(A, {
                    children: (0, n.jsx)("div", {
                      className: "mx-2",
                      children: t,
                    }),
                  }),
                }),
              }),
            ],
          });
        },
        M = (e) => {
          let { children: t } = e,
            r = (0, i.C)(k.VU),
            l = a.m[r.formPosition],
            d = l.forceNavBarToTop,
            c = l.shouldCenter,
            { noScroll: u } = (0, P.g)();
          return (0, n.jsxs)("div", {
            className: (0, s.A)(
              "sm:pb-4 w-full flex items-center flex-col h-full",
              c && u && "overflow-y-hidden overflow-x-hidden"
            ),
            id: o.yy,
            children: [
              !d && (0, n.jsx)(L.ZP, {}),
              (0, n.jsx)(I, {
                children: (0, n.jsx)(R.Z, {
                  children: (0, n.jsxs)(A, {
                    children: [t, (0, n.jsx)(D.B, {})],
                  }),
                }),
              }),
            ],
          });
        };
      var Z = () => {
        (0, E.Z)();
        let e = (0, i.C)(l.dHb);
        return (0, n.jsxs)(_.ZP, {
          ImageWrapper: B,
          children: [e && (0, n.jsx)(b, {}), (0, n.jsx)(V.Z, {})],
        });
      };
    },
    10325: function (e, t, r) {
      r.d(t, {
        Z: function () {
          return o;
        },
      });
      var n = r(734100),
        l = r(738858),
        i = r(374959),
        o = () => {
          let e = (0, i.T)();
          window.addEventListener("message", async (t) => {
            try {
              if ("string" != typeof t.data) return;
              let r = JSON.parse(t.data);
              if ("__internal_theme_override" === r.channel) {
                let t = r.themeId,
                  i = n.FEATURED_THEMES.find((e) => e.galleryThemeId === t);
                i && e((0, l.Dc)({ theme: i.theme }));
              }
            } catch (e) {
              console.error(e);
            }
          });
        };
    },
    612837: function (e, t, r) {
      r.d(t, {
        q: function () {
          return x;
        },
        r: function () {
          return C;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(950755),
        o = r(757332),
        a = r(950609),
        s = r(734100),
        d = r(660790),
        c = r(374959),
        u = r(827378),
        m = r(458835),
        f = r(704578),
        p = r(135050),
        g = r(520721),
        h = r(161320),
        v = r.n(h);
      let x = (e) => {
          if ("custom" === e.durationMins) {
            let t = e.customDuration;
            return (!(0, s.isNumeric)(t) || t <= 0) && (t = 30), t;
          }
          return Number(e.durationMins);
        },
        C = () => {
          let e = (0, c.C)(i.te),
            t = (0, c.C)(a.gh),
            r = (0, c.C)(d.dt),
            h = (0, c.C)(d.Pf),
            C = (0, c.C)(a.nx),
            y = (0, c.C)(a.F9),
            [b, w] = (0, u.useState)(!1),
            j = (0, c.C)(o.dBz),
            k = (0, c.C)(o.uCB),
            S = (0, c.T)();
          return {
            scheduleEvent: (0, u.useCallback)(
              async (i, o, a) => {
                let d;
                let c = "/v1/flow/"
                  .concat(k, "/scheduling/scheduleEvent?mode=")
                  .concat(t);
                if (!o.eventStartTime || !C) return { canContinue: !1 };
                if ("edit" === t)
                  return (
                    (0, m.hP)("Preview to test your scheduling form.", {
                      position: "top-center",
                      duration: 4e3,
                    }),
                    { canContinue: !1 }
                  );
                try {
                  w(!0);
                  let b = x(a),
                    k = a.eventType,
                    N = {},
                    T =
                      "min_hours" === a.minNotice
                        ? 60 * a.minNoticeAmount
                        : void 0;
                  ("individual" === k || "group" === k) &&
                    a.availabilityId &&
                    o.userId &&
                    (N[o.userId] = a.availabilityId);
                  let I = {
                    timezone: o.timezone || (0, g.v)(),
                    invitee: { email: o.email, fullName: o.fullName },
                    stepId: i,
                    startTimeUtc: o.eventStartTime,
                    endTimeUtc: v()(o.eventStartTime)
                      .add(b, "minutes")
                      .toISOString(),
                    guestEmails: o.guestEmails || [],
                    userId: a.userId,
                    locations: a.locations,
                    phone: o.phone,
                    sessionToken: C,
                    groupUserIds:
                      "collective" === k ? a.collectiveUserIds : void 0,
                    eventType: k,
                    roundRobinSettings: a.roundRobinSettings,
                    userAvailabilityIds: N,
                    model: y,
                    minNoticeMins: T,
                  };
                  if ("live" !== t) {
                    if (!r || !h)
                      throw Error(
                        "Organization ID or sid not present outside live mode"
                      );
                    d = await (0, f.tD)(e, r, h, c, "POST", I, void 0);
                  } else d = await (0, f.UX)(e, c, "POST", I, void 0);
                  if ((w(!1), d && d.event)) {
                    var u;
                    return {
                      newSchedulingModel: (0, l._)((0, n._)({}, o), {
                        calendarServiceType: d.event.calendarServiceType,
                        wasEventCreated:
                          null === (u = d.event.wasEventCreated) ||
                          void 0 === u ||
                          u,
                        eventId: d.event.id,
                        eventUrl: d.event.htmlLink,
                        googleMeetsLink: d.event.googleMeetsLink,
                        zoomMeeting: d.event.zoomMeeting,
                        teamsMeeting: d.event.teamsMeeting,
                        calendarId: d.event.calendarId,
                        error: d.errors ? d.errors.join("\n") : void 0,
                        userId: d.event.userId,
                        rescheduleOrCancelLink: d.event.rescheduleOrCancelLink,
                        scheduledUserEmail: d.event.scheduledUserEmail,
                        scheduledUserName: d.event.scheduledUserName,
                      }),
                      canContinue: !0,
                    };
                  }
                  if (null == d ? void 0 : d.hadConflict)
                    S(
                      (0, p.Of)({
                        stepId: I.stepId,
                        conflictType: d.conflictType,
                      })
                    );
                  else if (null == d ? void 0 : d.formClosed) {
                    w(!1);
                    let e = (null == j ? void 0 : j.disabledFormMessage)
                      ? ""
                          .concat(
                            (0, s.stripMarkdown)(
                              null == j ? void 0 : j.disabledFormMessage.title
                            ),
                            "\n"
                          )
                          .concat(
                            (0, s.stripMarkdown)(j.disabledFormMessage.subtitle)
                          )
                      : "This form has been closed, please contact the form owner";
                    (0, m.je)(e, { autoClose: !1, position: "top-center" });
                  }
                } catch (r) {
                  w(!1);
                  let e =
                    (null == r ? void 0 : r.message) || "An error occurred";
                  if ("live" !== t)
                    return (
                      (0, m.je)(e, { autoClose: !1, position: "top-center" }),
                      { canContinue: !1 }
                    );
                  return {
                    newSchedulingModel: (0, l._)((0, n._)({}, o), { error: e }),
                    canContinue: !0,
                  };
                }
                return { canContinue: !1 };
              },
              [
                t,
                r,
                h,
                e,
                k,
                S,
                C,
                null == j ? void 0 : j.disabledFormMessage,
                y,
              ]
            ),
            loading: b,
          };
        };
    },
    329492: function (e, t, r) {
      r.d(t, {
        p: function () {
          return h;
        },
      });
      var n = r(835477),
        l = r(824246),
        i = r(235042),
        o = r(709599),
        a = r(757332),
        s = r(950609),
        d = r(738858),
        c = r(374959),
        u = r(827378),
        m = r(157367),
        f = r(286154);
      let p = (e, t) => {
          let r = (0, c.T)(),
            n = (0, c.C)(s.Zd),
            [l, o] = (0, u.useState)(!1),
            [d, m] = (0, u.useState)(!1),
            f = (0, c.C)(a.uCB),
            p = (0, u.useCallback)(() => {
              r(
                (0, s.D7)({
                  flowPublicIdentifier: f,
                  stepId: null == n ? void 0 : n.stepId,
                })
              ),
                (null == n ? void 0 : n.isEnding) && (0, i.Z3)(e, f),
                r((0, s.YV)({ transition: void 0 }));
            }, [
              r,
              f,
              e,
              null == n ? void 0 : n.isEnding,
              null == n ? void 0 : n.stepId,
            ]);
          return (
            (0, u.useEffect)(() => {
              !n || (null == n ? void 0 : n.isBackTransition)
                ? (null == n ? void 0 : n.isBackTransition) && (t ? p() : m(!0))
                : t
                ? p()
                : o(!0);
            }, [n, t, p]),
            {
              isAnimatingOutForward: l,
              isAnimatingOutBackward: d,
              onGoToNextStep: p,
            }
          );
        },
        g = (e) => {
          let { children: t, mode: r } = e,
            i = (0, c.C)(d.VU),
            a = o.m[i.formPosition].animationType,
            {
              isAnimatingOutForward: s,
              isAnimatingOutBackward: g,
              onGoToNextStep: h,
            } = p(r, !1),
            [v, x] = (0, u.useState)(!1);
          return v
            ? (0, l.jsx)(m.rs, {
                play: s || g,
                duration: f.S,
                start: (0, n._)(
                  { opacity: 1, width: "100%", height: "100%" },
                  "slide_in" === a ? { position: "absolute", left: "0" } : {}
                ),
                end: (0, n._)(
                  { opacity: 0, width: "100%", height: "100%" },
                  "slide_in" === a
                    ? { left: g ? "20vw" : "-20vw", position: "absolute" }
                    : {}
                ),
                onComplete: () => {
                  h();
                },
                children: t,
              })
            : (0, l.jsx)(m.rs, {
                play: !0,
                duration: f.Z,
                start: { opacity: 0, width: "100%", height: "100%" },
                end: { opacity: 1, width: "100%", height: "100%" },
                onComplete: () => {
                  x(!0);
                },
                children: t,
              });
        },
        h = (e) => {
          let { children: t, mode: r } = e;
          return (
            p(r, !0),
            (0, l.jsx)("div", {
              style: { width: "100%", height: "100%" },
              children: t,
            })
          );
        };
      t.Z = (e) => {
        let { children: t } = e,
          r = (0, c.C)(s.gh),
          n = (0, c.C)(s.kf),
          i = (0, c.C)(d.VU),
          a = o.m[i.formPosition].animationType;
        return "edit" === r
          ? (0, l.jsx)(l.Fragment, { children: t })
          : "none" === a
          ? (0, l.jsx)(h, { mode: r, children: t })
          : (0, l.jsx)("div", {
              className: "flex w-full h-full relative justify-center",
              id: "step-transition-container",
              children: (0, l.jsx)(g, { mode: r, children: t }, n),
            });
      };
    },
    286154: function (e, t, r) {
      r.d(t, {
        S: function () {
          return l;
        },
        Z: function () {
          return n;
        },
      });
      let n = 0.3,
        l = 0.2;
    },
    78201: function (e, t, r) {
      r.d(t, {
        UW: function () {
          return o;
        },
        Yw: function () {
          return n;
        },
        fb: function () {
          return i;
        },
      });
      let n = (e) => {
          var t, r, n, l;
          return (null == e ? void 0 : e.type) === "google_font" &&
            (null == e
              ? void 0
              : null === (t = e.googleFont) || void 0 === t
              ? void 0
              : t.name)
            ? null == e
              ? void 0
              : null === (n = e.googleFont) || void 0 === n
              ? void 0
              : n.name
            : (null == e ? void 0 : e.type) === "custom" &&
              (null == e
                ? void 0
                : null === (r = e.customFont) || void 0 === r
                ? void 0
                : r.name)
            ? null == e
              ? void 0
              : null === (l = e.customFont) || void 0 === l
              ? void 0
              : l.name
            : void 0;
        },
        l = (e) => {
          let t = e.replace(/ +/g, "+"),
            r = "400,500,700,800,900";
          return "https://fonts.googleapis.com/css?family=".concat(
            t + (r && ":".concat(r))
          );
        },
        i = (e) => {
          var t, r, n, i, o;
          return (null == e ? void 0 : e.type) === "google_font" &&
            (null == e
              ? void 0
              : null === (t = e.googleFont) || void 0 === t
              ? void 0
              : t.name)
            ? l(
                null == e
                  ? void 0
                  : null === (i = e.googleFont) || void 0 === i
                  ? void 0
                  : i.name
              )
            : (null == e ? void 0 : e.type) === "custom" &&
              (null == e
                ? void 0
                : null === (r = e.customFont) || void 0 === r
                ? void 0
                : r.name) &&
              (null == e
                ? void 0
                : null === (n = e.customFont) || void 0 === n
                ? void 0
                : n.url)
            ? null == e
              ? void 0
              : null === (o = e.customFont) || void 0 === o
              ? void 0
              : o.url
            : void 0;
        },
        o = (e) => {
          var t;
          return (
            null == e
              ? void 0
              : null === (t = e.customFont) || void 0 === t
              ? void 0
              : t.items
          )
            ? e.customFont.items
            : (null == e ? void 0 : e.customFont)
            ? [
                {
                  fileName: e.customFont.name || "Untitled Font",
                  url: e.customFont.url,
                },
              ]
            : [];
        };
    },
    987832: function (e, t, r) {
      r.d(t, {
        V: function () {
          return s;
        },
      });
      var n = r(827378),
        l = r(374959),
        i = r(757332),
        o = r(522398);
      let a = [
          "DatePicker",
          "DatePicker",
          "DateTimePicker",
          "DateRange",
          "ColorPicker",
          "Captcha",
          "SubmissionPicker",
          "RecordPicker",
          "Address",
          "Signature",
          "Subform",
        ],
        s = (e) => {
          let { disabled: t, manualPadding: r } = e,
            s = (0, n.useRef)(null),
            d = (0, l.C)(i.MPB),
            c = (0, l.C)(i.txu),
            u = (0, n.useMemo)(
              () => Object.values(c).some((e) => a.includes(e.type)),
              [c]
            );
          return (
            (0, n.useEffect)(() => {
              if ((0, o.rp)() && !t && d && s.current) {
                let e = new ResizeObserver(() => {
                  var e;
                  let t =
                    null === (e = s.current) || void 0 === e
                      ? void 0
                      : e.scrollHeight;
                  if (window.parent && t) {
                    let e =
                        t +
                        2 *
                          (r || s.current.getBoundingClientRect().top) *
                          ((0, o.hg)() ? 1.25 : 1),
                      n = {
                        type: "form_resized",
                        isFilloutInternalApi: !0,
                        size: u ? Math.max(e, 600) : e,
                        embedId: (0, o.Fw)(),
                      };
                    window.parent.postMessage(n, "*");
                  }
                });
                return (
                  e.observe(s.current),
                  () => {
                    try {
                      e.unobserve(s.current);
                    } catch (e) {}
                  }
                );
              }
            }, [t, r, d, u]),
            { divRef: s }
          );
        };
    },
    221320: function (e, t, r) {
      r.d(t, {
        C: function () {
          return d;
        },
        u: function () {
          return c;
        },
      });
      var n = r(734100),
        l = r(972069);
      let i = () => !!window.fbq,
        o = (e) => {
          r.e(60938)
            .then(r.t.bind(r, 160938, 23))
            .then((e) => e.default)
            .then((t) => {
              t.init(e, void 0, { autoConfig: !0, debug: !1 }), t.pageView();
            });
        },
        a = (e, t) => {
          i() && window.fbq("trackCustom", e, t);
        },
        s = (e, t) => {
          var r;
          if ("edit" === t) return;
          let l =
            null ===
              (r = (0, n.getOnlyIntegrationOfServiceType)(
                e.integrations,
                "facebookPixel"
              )) || void 0 === r
              ? void 0
              : r.integration;
          if (l) return l.writeQuery.config;
        },
        d = (e, t, r, n, l) => {
          let i = s(e, n);
          if (!i) return;
          let { version: o } = i,
            d = e.steps[r];
          if (!d) return;
          let c = "v2" === o ? l : r;
          "ending" === d.type
            ? a("Fillout.FormSubmitted", { content_category: t, value: c })
            : a("Fillout.FormPageViewed", { content_category: t, value: c });
        },
        c = (e, t, r, n) => {
          if (!e || (0, l._N)()) return;
          let i = s(e, r);
          if (!i) return;
          let { pixelId: a } = i;
          o(a), e.firstStep && d(e, t, e.firstStep, r, n);
        };
    },
    700291: function (e, t, r) {
      r.d(t, {
        M$: function () {
          return i;
        },
        ri: function () {
          return a;
        },
        wh: function () {
          return l;
        },
      });
      var n = r(770121);
      let l = (e, t) => {
          let r = t.filter((e) => e.isCorrect && e.textValue),
            n = ("string" == typeof e ? e : String(e)).trim().toLowerCase(),
            l = r
              .map((e) => {
                var t;
                return null === (t = e.textValue) || void 0 === t
                  ? void 0
                  : t.toLowerCase();
              })
              .findIndex((e) => e === n),
            i = l >= 0 && r[l];
          return {
            isCorrect: !!i,
            correctTextValues: r,
            chosenCorrectAnswer: i,
          };
        },
        i = (e, t, r, l) => {
          let i = t
            .filter((e) => e.isCorrect && e.optionId)
            .filter((e) => l.staticOptions.find((t) => t.id === e.optionId))
            .map((e) => e.optionId);
          return n.B7.includes(r)
            ? {
                isCorrect:
                  e.length > 0 &&
                  i.every((t) => e.includes(t)) &&
                  e.length === i.length,
                correctOptionIds: i,
              }
            : {
                isCorrect: 1 === e.length && i.includes(e[0]),
                correctOptionIds: i,
              };
        },
        o = (e, t) => {
          for (let l of Object.keys(e.steps)) {
            var r, n;
            let i = e.steps[l];
            if (
              null === (n = i.template) || void 0 === n
                ? void 0
                : null === (r = n.widgets) || void 0 === r
                ? void 0
                : r[t]
            )
              return { widgetTemplate: i.template.widgets[t], stepId: l };
          }
          return { widgetTemplate: void 0, stepId: void 0 };
        },
        a = (e, t) => {
          var r, a, s, d, c;
          let u = 0,
            m = 0,
            f = t.quizzes;
          for (let r of Object.keys(f.answers)) {
            let p, g;
            let h = f.answers[r].answers,
              { widgetTemplate: v, stepId: x } = o(t, r);
            if (!(null == v ? void 0 : v.type) || !x) continue;
            let C =
              null === (s = e[x]) || void 0 === s
                ? void 0
                : null === (a = s[r]) || void 0 === a
                ? void 0
                : a.value;
            if (n.ke.includes(v.type)) {
              if ("string" != typeof C && "number" != typeof C)
                (p = !1), (g = []);
              else {
                let { isCorrect: e, chosenCorrectAnswer: t } = l(C, h);
                (p = e), (g = t ? [t] : []);
              }
            } else {
              if (!n.$z.includes(v.type)) continue;
              let t =
                null === (c = e[x]) || void 0 === c
                  ? void 0
                  : null === (d = c[r]) || void 0 === d
                  ? void 0
                  : d.selectedOptionIds;
              if (t && Array.isArray(t)) {
                let e = v.template,
                  { isCorrect: r, correctOptionIds: n } = i(
                    t,
                    h,
                    v.type,
                    e.options
                  );
                (p = r),
                  (g = h.filter(
                    (e) =>
                      e.optionId &&
                      n.includes(e.optionId) &&
                      t.includes(e.optionId)
                  ));
              } else (p = !1), (g = []);
            }
            if (n.B7.includes(v.type)) {
              let e = f.answers[r].correctAnswerPoints || 0;
              p && (u += e), (m += e);
            } else
              p && (u += g[0].points),
                (m += h
                  .filter((e) => e.isCorrect)
                  .reduce((e, t) => (e < t.points ? t.points : e), 0));
          }
          return {
            hasChanged:
              (null == e
                ? void 0
                : null === (r = e.quiz) || void 0 === r
                ? void 0
                : r.score) !== u,
            score: u,
            maxScore: m,
          };
        };
    },
    819913: function (e, t, r) {
      r.d(t, {
        P: function () {
          return u;
        },
      });
      var n = r(458835),
        l = r(116042),
        i = r(522398),
        o = r(827378),
        a = r(374959),
        s = r(950609),
        d = r(757332),
        c = r(738858);
      let u = () => {
        let e = (0, a.C)(s.kf),
          t = (0, a.C)(d.aJV),
          [r, u] = (0, o.useState)(!0),
          m = (0, a.C)(c.eD) ? 700 : 1100;
        (0, o.useEffect)(() => {
          let o = document.querySelector("#".concat(l.yy));
          if (o && !t && e) {
            if ((0, n.zd)()) {
              var a;
              if ((u(!1), r && !(0, i.cG)() && !(0, i.RO)())) return;
              let e = o.scrollHeight,
                t =
                  null === (a = document.body) || void 0 === a
                    ? void 0
                    : a.scrollHeight;
              if (e - t < l.u && t < m) return;
              let n = (0, i.Fw)();
              if (n) {
                window.parent.postMessage(
                  { type: "check_scroll_up", embedId: n },
                  "*"
                );
                return;
              }
            }
            o.scrollIntoView({ behavior: "auto" });
          }
        }, [e, t]);
      };
    },
    913516: function (e, t, r) {
      r.d(t, {
        g: function () {
          return c;
        },
      });
      var n = r(827378),
        l = r(522398),
        i = r(374959),
        o = r(950609),
        a = r(738858),
        s = r(709599),
        d = r(286154);
      let c = () => {
        var e;
        let t = (0, i.C)(o.Zd),
          r = (0, i.C)(a.VU),
          c =
            null === (e = s.m[r.formPosition]) || void 0 === e
              ? void 0
              : e.animationType,
          [u, m] = (0, n.useState)((0, l.rp)() && "popup" !== (0, l.r5)());
        return (
          (0, n.useEffect)(() => {
            "popup" === (0, l.r5)() &&
              (0, l.rp)() &&
              t &&
              (m(!0),
              setTimeout(
                () => {
                  m(!1);
                },
                "none" !== c ? (d.Z + d.S) * 1e3 : 150
              ));
          }, [t, c]),
          { noScroll: u }
        );
      };
    },
    461322: function (e, t, r) {
      r.d(t, {
        V: function () {
          return s;
        },
      });
      var n = r(734100),
        l = r(374959),
        i = r(950609),
        o = r(195389);
      let a = (e, t, r, l) => {
          let i = (e) => {
            for (let l of Object.keys(t.steps)) {
              var r, n;
              let i =
                null === (n = t.steps[l].template.widgets) || void 0 === n
                  ? void 0
                  : null === (r = n[e]) || void 0 === r
                  ? void 0
                  : r.type;
              if (i) return i;
            }
          };
          return ((t, r) => {
            var l;
            let o = null === (l = e[r]) || void 0 === l ? void 0 : l[t];
            if (!o) return "Untitled field";
            let a = o.label;
            if (
              ((!a || (0, n.isRichLabelEmpty)(a)) && (a = o.placeholder),
              !a || "" === a || "string" != typeof a)
            ) {
              let e = i(t);
              a = e
                ? "Payment" === e
                  ? "Payment"
                  : n.SCHEDULING_WIDGET_TYPES.includes(e)
                  ? "Scheduling"
                  : "Untitled ".concat(e, " field")
                : "Untitled field";
            }
            return (0, n.stripMarkdown)(a);
          })(l, r);
        },
        s = () => {
          let e = (0, l.C)(i.Pq),
            t = (0, l.C)(o.AT);
          return (r, n) => a(e, t, n, r);
        };
    },
    611519: function (e, t, r) {
      r.d(t, {
        z: function () {
          return i;
        },
      });
      var n = r(871866),
        l = r.n(n);
      let i = (e) => {
        switch (e) {
          case "info":
            return l().blue[500];
          case "warning":
            return l().yellow[600];
          case "error":
            return l().red[600];
          case "success":
            return l().green[600];
        }
      };
    },
    59934: function (e, t, r) {
      r.d(t, {
        G: function () {
          return l;
        },
        P: function () {
          return n;
        },
      });
      let n = (e) => {
          let t = Math.floor(e % 60)
            .toString()
            .padStart(2, "0");
          return "".concat(Math.floor(e / 60), ":").concat(t);
        },
        l = (e) =>
          "".concat(Math.floor(e / 60), "m ").concat(Math.floor(e % 60), "s");
    },
    809194: function (e, t, r) {
      r.d(t, {
        R: function () {
          return g;
        },
      });
      var n = r(824246),
        l = r(757332),
        i = r(374959),
        o = r(569363),
        a = r(526306),
        s = r(950755),
        d = r(579894),
        c = r.n(d),
        u = r(738858),
        m = r(478113),
        f = r(528425),
        p = r(195389);
      let g = (e) => {
        let { alignment: t, extraTopPadding: r } = e,
          d = (0, i.C)(s.iI),
          g = "live" === (0, i.C)(a.gh),
          h = (0, i.C)(u.VU),
          v = (0, i.C)(l.m0e),
          x = (0, i.C)(l.Bnf),
          C = (0, i.C)(l.X4i),
          y = (0, i.C)(l.Wt5),
          b = (0, i.C)(p.J0),
          w = (0, i.C)(l.uCB);
        if (
          !d ||
          !g ||
          !(C || !b) ||
          ["native_scheduling", "checkout"].includes(y)
        )
          return null;
        let j = (0, f.XA)(v);
        return (0, n.jsx)(m.Z, {
          title: j
            ? (0, n.jsxs)("div", {
                className: "p-1",
                children: [
                  (0, n.jsx)("a", {
                    className:
                      "underline cursor-pointer text-blue-100 hover:text-blue-200 ",
                    href: "https://main.fillout.com/verify-your-fillout-account?flowId="
                      .concat(v, "&orgid=")
                      .concat(null == x ? void 0 : x.organizationId),
                    target: "_blank",
                    rel: "noreferrer",
                    children: "Verify your account",
                  }),
                  " ",
                  "to remove this message.",
                  (0, n.jsx)("div", {
                    className:
                      "flex items-center justify-center text-xs text-gray-400 my-1 mt-2",
                    children: "This note is only visible to you",
                  }),
                ],
              })
            : void 0,
          placement: "bottom",
          children: (0, n.jsxs)("div", {
            className: (0, o.A)(
              "text-[11px]",
              h.isDark ? "opacity-80" : "",
              ("center" === t || "full" === t) && "flex w-full justify-center",
              "right" === t && "flex justify-end",
              r && "pt-4"
            ),
            style: { color: h.slightlyFadedQuestionsColor },
            children: [
              "Never share passwords in Fillout forms.",
              " ",
              (0, n.jsx)(c(), {
                href: ""
                  .concat("https://form.fillout.com/t/jsJvjZLTEQus", "?fpid=")
                  .concat(w),
                target: "_blank",
                rel: "noreferrer",
                className: "underline",
                style: { color: h.slightlyFadedQuestionsColor },
                children: "Report malicious form",
              }),
            ],
          }),
        });
      };
    },
    595989: function (e, t, r) {
      r.d(t, {
        S2: function () {
          return a;
        },
        ZB: function () {
          return u;
        },
        ed: function () {
          return s;
        },
        hv: function () {
          return d;
        },
      });
      var n = r(195389),
        l = r(950609),
        i = r(526306),
        o = r(374959);
      let a = "userVerification",
        s = () => {
          let e = (0, o.C)(n.AT),
            t = (0, o.C)(l.kf);
          if (!t) return;
          let { widgets: r } = e.steps[t].template;
          return Object.values(r).find((e) => {
            var t;
            let r =
                "EmailInput" === e.type &&
                (null === (t = e.template.enrichmentSettings) || void 0 === t
                  ? void 0
                  : t.userVerification),
              n = "PhoneNumber" === e.type && e.template.userVerification;
            return r || n;
          });
        },
        d = () => {
          let e = (0, o.C)(i.F9),
            t = (0, o.C)(l.kf),
            r = s();
          if (!e || !r || !t) return;
          let n = e[t][r.id],
            a = null == n ? void 0 : n.value;
          return {
            type: c(r.type),
            value: "string" == typeof a ? a : "",
            isVerified: u(n),
          };
        },
        c = (e) => {
          if ("EmailInput" === e) return "email";
          if ("PhoneNumber" === e) return "phone";
          throw Error("Verification not supported for ".concat(e));
        },
        u = (e) => {
          if (!e || "object" != typeof e) return !1;
          let t = e.value;
          if (!t || "string" != typeof t) return !1;
          let r = e[a];
          return !!r && r.value === t;
        };
    },
    858223: function (e, t, r) {
      r.d(t, {
        L: function () {
          return d;
        },
      });
      var n = r(757332),
        l = r(950609),
        i = r(374959),
        o = r(827378),
        a = r(790218),
        s = r(458835);
      let d = (e) => {
        let { dontProceedToEndingPages: t, skipValidations: r } = e,
          d = (0, a.S8)(),
          c = (0, i.T)(),
          u = (0, a.$k)(),
          m = (0, i.C)(n.W4Z),
          f = (0, i.C)(n.H7w),
          p = (0, i.C)(n.m6F),
          g = (0, i.C)(n.uCB),
          h = (0, i.C)(l.y9);
        return (0, o.useCallback)(
          async (e) => {
            if (m && "reviewing" !== h && !p) {
              let { firstInvalidWidgetName: t } = u({
                skipValidations: r,
                newModel: e,
              });
              t ||
                c((0, l.ec)({ state: "reviewing", flowPublicIdentifier: g }));
              return;
            }
            c((0, l.YK)({ isLoadingNextStep: !0 }));
            let { firstInvalidWidgetName: n, isRedirecting: i } = await d({
              skipValidations: r || (f && !p && "reviewing" === h),
              dontProceedToEndingPages: t,
              newModel: e,
            });
            n
              ? (0, s.Kx)(n)
              : f &&
                c(
                  (0, l.ec)({ state: "not_submitted", flowPublicIdentifier: g })
                ),
              i || c((0, l.YK)({ isLoadingNextStep: !1 }));
          },
          [c, d, r, t, h, f, m, p, g, u]
        );
      };
    },
    825939: function (e, t, r) {
      r.d(t, {
        a: function () {
          return o;
        },
      });
      var n = r(824246),
        l = r(64068),
        i = r.n(l);
      let o = (e) => {
        let { currencyCodeToConvertTo: t, convertedAmount: r } = e,
          l = i()(t) || "$";
        return (0, n.jsx)(n.Fragment, {
          children: r
            ? (0, n.jsxs)("div", {
                className: "text-gray-400 ml-3 mt-1",
                children: ["Converts to ", l, " ", r],
              })
            : (0, n.jsx)(n.Fragment, {}),
        });
      };
    },
    611267: function (e, t, r) {
      r.d(t, {
        V: function () {
          return u;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(824246),
        o = r(727124),
        a = r.n(o),
        s = r(738858),
        d = r(374959),
        c = r(463713);
      let u = (e) => {
        let { value: t, isInWidget: r } = e,
          o = (0, d.C)(s.VU),
          u = o.questionsColor,
          m = a()(o.answersColor).fade(0.3).hsl().string(),
          { t: f } = (0, c.T)();
        return (0, i.jsxs)("div", {
          className: "flex flex-col",
          style: r
            ? (0, l._)((0, n._)({}, o.formElementSizes.answerSize), {
                fontWeight: "large" === o.formSizing ? 500 : 400,
              })
            : {},
          children: [
            (0, i.jsxs)("div", {
              className: "flex items-center",
              children: [
                (0, i.jsxs)("div", {
                  style: { color: u },
                  children: [f("Latitude"), ":\xa0"],
                }),
                (0, i.jsx)("div", {
                  style: { color: m },
                  children: null == t ? void 0 : t.latitude,
                }),
              ],
            }),
            (0, i.jsxs)("div", {
              className: "flex items-center",
              children: [
                (0, i.jsxs)("div", {
                  style: { color: u },
                  children: [f("Longitude"), ":\xa0"],
                }),
                (0, i.jsx)("div", {
                  style: { color: m },
                  children: null == t ? void 0 : t.longitude,
                }),
              ],
            }),
          ],
        });
      };
    },
    334163: function (e, t, r) {
      var n = r(824246),
        l = r(877814);
      t.Z = () =>
        (0, n.jsx)("div", {
          className: "w-full flex justify-center mt-10",
          children: (0, n.jsx)(l.Z, { className: "text-gray-400/20" }),
        });
    },
    957933: function (e, t, r) {
      r.d(t, {
        AV: function () {
          return c;
        },
        gG: function () {
          return m;
        },
        xn: function () {
          return u;
        },
      });
      var n = r(199729),
        l = r.n(n),
        i = r(734100),
        o = r(374959),
        a = r(950609),
        s = r(195389),
        d = r(757332);
      let c = (e, t) => {
          try {
            return l()(t, e);
          } catch (e) {
            return;
          }
        },
        u = (e) => {
          try {
            let t = e.match(/'([^']+)'/g);
            if (!t || t.length < 2) throw Error("Insufficient entries found.");
            return {
              stepId: (0, i.replaceAll)(t[0], "'", ""),
              widgetId: (0, i.replaceAll)(t[1], "'", ""),
            };
          } catch (e) {
            return;
          }
        },
        m = (e) => {
          var t;
          let r = (0, o.C)(a.kf),
            n = (0, o.C)(s.AT),
            l = (0, o.C)(d.w3x),
            i =
              null === (t = n.steps[r]) || void 0 === t
                ? void 0
                : t.template.widgets[e];
          if (!i) return null;
          let c = i.template;
          if (c.connectedFlowPublicIdentifier)
            return null == l ? void 0 : l[c.connectedFlowPublicIdentifier];
        };
    },
    489975: function (e, t, r) {
      r.d(t, {
        X: function () {
          return n;
        },
      });
      let n = (e, t) =>
        Object.keys(e)
          .reduce((e, r) => {
            let n = t.widgets[r];
            return n && e.push(n), e;
          }, [])
          .sort((e, t) =>
            e.position.row === t.position.row &&
            void 0 !== e.position.column &&
            void 0 !== t.position.column
              ? e.position.column - t.position.column
              : e.position.row - t.position.row
          );
    },
    698069: function (e, t, r) {
      r.d(t, {
        l: function () {
          return a;
        },
      });
      var n = r(824246),
        l = r(911611),
        i = r.n(l);
      let o = (e) => parseFloat(e.toFixed(4)),
        a = (e, t, r, l, a) =>
          (0, n.jsx)("div", {
            className: "flex ml-2 sm:ml-3",
            style: {
              color: r.answersColor,
              fontSize: a ? r.formElementSizes.h5Size.fontSize : void 0,
            },
            children: e.displayAsPercentage
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    null === t ? 0 : o((t / e.maximum) * 100),
                    " ",
                    "%",
                  ],
                })
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    i()(t) ? "0" : String(t),
                    " /",
                    " ",
                    String(e.maximum),
                  ],
                }),
          });
    },
    709447: function (e, t, r) {
      var n = r(824246),
        l = r(640693),
        i = r(734100),
        o = r(463713);
      let a = ["Switch", "Checkbox"],
        s = (e) => {
          let { activeTheme: t } = e,
            { t: r } = (0, o.T)();
          return (0, n.jsx)("span", {
            className: "flex-grow italic",
            style: { color: t.mediumFadedAnswersColor },
            children: r("Unanswered"),
          });
        },
        d = (e) => {
          let { value: t, activeTheme: r } = e;
          return "" === t || null == t
            ? (0, n.jsx)(s, { activeTheme: r })
            : "string" == typeof t
            ? (0, n.jsx)(n.Fragment, { children: t })
            : t;
        };
      t.Z = (e) => {
        var t;
        let {
            widgetType: r,
            value: o,
            activeTheme: c,
            evaluatedTemplate: u,
            alignment: m,
            plain: f,
          } = e,
          p =
            null === (t = l.C[r]) || void 0 === t
              ? void 0
              : t.getReviewStepValueFormat,
          { parsedValue: g, isEmptyValue: h } = (0, i.parseWidgetValue)(o, r),
          v = a.includes(r);
        return (0, n.jsx)(n.Fragment, {
          children:
            !h || v
              ? (0, n.jsx)("span", {
                  className: "flex-grow",
                  children: p
                    ? (0, n.jsx)(d, { activeTheme: c, value: p(u, o, c, m, f) })
                    : (0, n.jsx)(n.Fragment, { children: g }),
                })
              : (0, n.jsx)(s, { activeTheme: c }),
        });
      };
    },
    903263: function (e, t, r) {
      r.d(t, {
        AE: function () {
          return h;
        },
        EY: function () {
          return p;
        },
      });
      var n = r(156141),
        l = r.n(n),
        i = r(911611),
        o = r.n(i),
        a = r(827378),
        s = r(950609),
        d = r(734100),
        c = r(374959);
      let u = Object.values(d.SHARED_WIDGETS).map((e) => e.docs.emptyValue),
        m = (e) => null == e || u.findIndex((t) => l()(t, e)) >= 0,
        f = (e, t) =>
          "ImagePicker" === t && Array.isArray(e)
            ? 0 === e.length
            : l()(d.SHARED_WIDGETS[t].docs.emptyValue, e) || null == e,
        p = (e) => "" === e || null == e || (0, d.isEmptyPickerString)(e),
        g = (e, t) => {
          var r;
          if (!o()(e)) return !1;
          let n =
              null == e
                ? void 0
                : null === (r = e.logic) || void 0 === r
                ? void 0
                : r.references,
            l = t.var;
          return (
            !!n &&
            !!l &&
            Object.values(n)
              .map((e) => e.var)
              .includes(l)
          );
        },
        h = (e) => {
          let {
              evaluatedDefaultValue: t,
              unevaluatedDefaultValue: r,
              setValue: n,
              currentValue: i,
              widgetId: o,
              widgetType: u,
              disable: h,
            } = e,
            v = (0, c.T)(),
            x = "edit" === (0, c.C)(s.gh),
            C = (0, c.C)(s.kf),
            y = (0, c.C)(s.WT),
            b = C ? (0, d.getReferenceToWidget)(o, u, C) : void 0;
          (0, a.useEffect)(() => {
            var e;
            if (!x || !C || h) return;
            let i = null === (e = y[C]) || void 0 === e ? void 0 : e[o],
              a = d.SHARED_WIDGETS[u].docs.emptyValue;
            l()(t, i) ||
              (b && g(r, b)) ||
              (m(t) ? n(a) : n(t),
              v((0, s.Au)({ widgetId: o, stepId: C, defaultValue: t })));
          }, [x, C, v, t, y, o, u, n, h, b, r]),
            (0, a.useEffect)(() => {
              var e;
              if (!C || x || h) return;
              let a = () => {
                  void 0 !== t &&
                    v((0, s.Au)({ widgetId: o, stepId: C, defaultValue: t }));
                },
                d = null === (e = y[C]) || void 0 === e ? void 0 : e[o];
              if (!f(i, u) && void 0 === d) {
                a();
                return;
              }
              (void 0 !== d && l()(t, d)) || null == t || p(r) || (n(t), a());
            }, [n, t, r, i, C, o, v, y, u, x, h]);
        };
    },
    19588: function (e, t, r) {
      r.d(t, {
        X: function () {
          return l;
        },
        w: function () {
          return i;
        },
      });
      var n = r(734100);
      let l = (e) => {
          let t = (0, n.stripMarkdown)(e.label || "");
          if (t) return t;
          let r = (0, n.stripMarkdown)(e.placeholder || "");
          if (r) return r;
          let l = (0, n.stripMarkdown)(e.caption || "");
          if (l) return l;
        },
        i = (e, t) => {
          let r = "".concat(t, "-error-sub-label"),
            l = (0, n.stripMarkdown)(e.caption || "");
          if (l) return "".concat(l, " ").concat(r);
          let i = !(0, n.isRichLabelEmpty)(e.label || ""),
            o = (0, n.stripMarkdown)(e.placeholder || "");
          if (o && i) return "".concat(o, " ").concat(r);
        };
    },
    789207: function (e, t, r) {
      r.d(t, {
        X: function () {
          return n;
        },
        z: function () {
          return l;
        },
      });
      let n = r(39997).ZP.div.withConfig({ componentId: "sc-53b02a7b-0" })(
          [
            ".ant-rate-star-full svg{color:",
            " !important;}.ant-rate-star-first svg{color:",
            ";}.ant-rate-star-second{color:",
            ";}",
          ],
          (e) => e.primaryColor,
          (e) => e.primaryColor,
          (e) => e.secondaryColor
        ),
        l = 6;
    },
    640693: function (e, t, r) {
      r.d(t, {
        C: function () {
          return tN;
        },
      });
      var n = r(824246),
        l = r(569363),
        i = r(165218),
        o = r.n(i);
      let a = o()(
        () =>
          Promise.all([r.e(7690), r.e(85312), r.e(66814), r.e(94067)]).then(
            r.bind(r, 294067)
          ),
        { loadableGenerated: { webpack: () => [294067] }, ssr: !1 }
      );
      var s = r(14943),
        d = r(544098),
        c = r(738858),
        u = r(757332),
        m = r(374959),
        f = r(611519);
      let p = o()(
        () => Promise.all([r.e(50356), r.e(39323)]).then(r.bind(r, 139323)),
        { loadableGenerated: { webpack: () => [139323] }, ssr: !1 }
      );
      var g = r(835477),
        h = r(827378),
        v = r(950609),
        x = r(458835),
        C = r(871866),
        y = r.n(C),
        b = r(463713),
        w = r(877814),
        j = () =>
          (0, n.jsx)("div", {
            className:
              "absolute top-0 left-0 right-0 bottom-0 flex justify-center items-center bg-gray-100/[0.55] ",
            children: (0, n.jsxs)("div", {
              className:
                "max-w-sm rounded-lg bg-white shadow-md flex items-center flex-col p-6",
              children: [
                (0, n.jsx)("h3", {
                  className: "text-lg leading-6 text-gray-900 font-semibold",
                  children: "This is taking longer than usual",
                }),
                (0, n.jsx)("div", {
                  className: "mb-3 mt-1",
                  children: (0, n.jsxs)("p", {
                    className: "text-sm text-gray-500 text-center",
                    children: [
                      "Please ",
                      (0, n.jsx)("strong", { children: "do not refresh" }),
                      " the page or close the tab.",
                    ],
                  }),
                }),
                (0, n.jsx)(w.Z, {}),
              ],
            }),
          }),
        k = r(573787),
        S = r(858223),
        N = r(541715),
        T = r(805010),
        I = r(734100),
        F = r(839565),
        P = r(629861),
        A = r(91725),
        _ = r(727124),
        V = r.n(_),
        E = r(332484),
        D = r(595989),
        L = r(704578),
        R = r(950755),
        z = r(404264);
      let B = () => {
          let e = (0, m.T)(),
            t = (0, z.K6)(),
            r = (0, m.C)(v.NV),
            { isOpen: l } = r,
            i = (t) => e((0, v.nb)((0, T._)((0, g._)({}, r), { isOpen: t })));
          return (0, n.jsx)(F.Z, {
            isOpen: l,
            setIsOpen: i,
            theme: t,
            blockCloseOnOverlayClick: !0,
            children: (0, n.jsx)("div", {
              className: "p-1",
              children: (0, n.jsx)(U, { onClose: () => i(!1) }),
            }),
          });
        },
        U = (e) => {
          let { onClose: t } = e,
            r = (0, m.T)(),
            i = (0, z.K6)(),
            o = (0, m.C)(u.J$G),
            a = (0, m.C)(R.te),
            s = (0, m.C)(v.gh),
            d = (0, m.C)(v.kf),
            c = (0, m.C)(u.uCB),
            f = V()(i.questionsColor).fade(0.55).hsl().string(),
            { t: p } = (0, b.T)(),
            g = (0, S.L)({ skipValidations: !0 }),
            { token: C } = (0, m.C)(v.NV),
            [y, w] = (0, h.useState)(""),
            [j, N] = (0, h.useState)(!1),
            T = (0, D.ed)(),
            F = (0, D.hv)();
          if (!T || !F || !d || !c) return (0, n.jsx)(n.Fragment, {});
          let _ = async () => {
            N(!0);
            try {
              let e = {
                id: (
                  await (0, L.UX)(
                    a,
                    "/v1/flow/userVerification/"
                      .concat(c, "/complete?mode=")
                      .concat(s),
                    "POST",
                    { token: C, pin: y }
                  )
                ).id,
                value: F.value,
              };
              r(
                (0, v.OR)({
                  modelKey: D.S2,
                  newValue: e,
                  stepId: d,
                  widgetId: T.id,
                  flowPublicIdentifier: c,
                })
              ),
                t(),
                g();
            } catch (e) {
              (0, x.QZ)(e.message);
            }
            N(!1);
          };
          return (0, n.jsxs)(n.Fragment, {
            children: [
              (0, n.jsxs)("div", {
                className: "pl-[22px] pt-2",
                children: [
                  (0, n.jsxs)("p", {
                    className: "font-bold text-base",
                    style: { color: i.questionsColor },
                    children: ["A verification code was sent to ", F.value],
                  }),
                  (0, n.jsx)(P.Z, {
                    label:
                      "email" === F.type
                        ? p("Check your email and provide the pin below")
                        : "Check your phone and provide the pin below",
                    subLabel:
                      "email" === F.type &&
                      p("Make sure to check your spam folder."),
                    className: "mb-4 mt-2",
                    dataCy: "login-pin-input",
                    labelStyles: { color: i.questionsColor },
                    sublabelStyles: { color: i.slightlyFadedQuestionsColor },
                    bold: !0,
                    children: (0, n.jsx)("div", {
                      className: (0, l.A)(o && "flex justify-end"),
                      style: { direction: "ltr", textAlign: "left" },
                      children: (0, n.jsx)(A.u, {
                        length: I.LOGIN_PIN_LENGTH,
                        onChange: (e, t, r) => w(r.join("")),
                        borderColor: i.borderColor,
                        focusBorderColor: i.primaryColor,
                        inputStyle: { color: i.questionsColor },
                      }),
                    }),
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: "flex justify-between mt-4",
                children: [
                  (0, n.jsx)(k.g8, {
                    alignment: "center",
                    hideShadow: !0,
                    text: p("Back"),
                    backgroundColor: i.questionsBackgroundColor,
                    textColorOverride: f,
                    onClick: async () => t(),
                    isLoading: !1,
                    className: (0, l.A)("rounded-md", E.Z.backButton),
                  }),
                  (0, n.jsx)("div", {
                    className: "flex justify-end",
                    children: (0, n.jsx)(k.g8, {
                      alignment: "right",
                      disabled: y.length !== I.LOGIN_PIN_LENGTH,
                      isLoading: j,
                      text: p("Continue"),
                      onClick: _,
                    }),
                  }),
                ],
              }),
            ],
          });
        },
        M = (e) => {
          let { alignment: t } = e,
            { goToPrevious: r, getShouldShowBackButton: i } = (0, N.O)(),
            o = (0, m.C)(c.VU),
            a = (0, m.C)(v.Jp),
            s = (0, m.C)(c.eD),
            { t: d } = (0, b.T)();
          if (!i("next_button")) return null;
          let u = "image_background" === o.formPosition,
            f = "full" === t || u || s;
          return (0, n.jsx)(k.g8, {
            alignment: "center",
            hideShadow: f,
            text: "".concat(f ? "" : "← ").concat(d("Back")),
            backgroundColor: f ? "transparent" : o.inputBackgroundColor,
            onClick: async () => r(),
            isLoading: !1,
            disabled: a,
            className: (0, l.A)(
              "rounded-md",
              ("full" === t || s) && "mt-2",
              E.Z.backButton
            ),
            textColorOverride: o.slightlyFadedAnswersColor,
            style: f ? {} : { borderColor: o.borderColor },
          });
        };
      var Z = r(60074),
        O = r(235042),
        q = r(972069),
        W = r(982425);
      let G = (e) => {
        try {
          let t = new URL(e);
          return "javascript:" !== t.protocol;
        } catch (e) {
          return !1;
        }
      };
      var H = r(936734),
        Q = r(83823);
      let Y = o()(() => r.e(52527).then(r.bind(r, 852527)), {
        loadableGenerated: { webpack: () => [852527] },
        ssr: !1,
      });
      var $ = r(941149),
        J = r(610075),
        X = r(903263);
      let K = o()(
          () =>
            Promise.all([
              r.e(40965),
              r.e(44416),
              r.e(45751),
              r.e(81749),
              r.e(57561),
            ]).then(r.bind(r, 3724)),
          { loadableGenerated: { webpack: () => [3724] }, ssr: !1 }
        ),
        ee = o()(() => r.e(45172).then(r.bind(r, 645172)), {
          loadableGenerated: { webpack: () => [645172] },
          ssr: !1,
        });
      var et = r(64068),
        er = r.n(et),
        en = r(825939);
      let el = o()(() => r.e(56242).then(r.bind(r, 156242)), {
        loadableGenerated: { webpack: () => [156242] },
        ssr: !1,
      });
      var ei = r(161320),
        eo = r.n(ei),
        ea = r(407303);
      let es = o()(
          () =>
            Promise.all([
              r.e(78838),
              r.e(14637),
              r.e(54052),
              r.e(35182),
              r.e(6179),
              r.e(43592),
              r.e(96344),
            ]).then(r.bind(r, 826490)),
          { loadableGenerated: { webpack: () => [826490] }, ssr: !1 }
        ),
        ed = o()(
          () =>
            Promise.all([
              r.e(78838),
              r.e(14637),
              r.e(54052),
              r.e(35182),
              r.e(6179),
              r.e(63240),
            ]).then(r.bind(r, 163240)),
          { loadableGenerated: { webpack: () => [163240] }, ssr: !1 }
        ),
        ec = o()(
          () =>
            Promise.all([
              r.e(7690),
              r.e(85312),
              r.e(78838),
              r.e(14637),
              r.e(54052),
              r.e(35182),
              r.e(6179),
              r.e(43592),
              r.e(18550),
              r.e(33857),
            ]).then(r.bind(r, 333857)),
          { loadableGenerated: { webpack: () => [333857] }, ssr: !1 }
        ),
        eu = o()(
          () =>
            Promise.all([r.e(7690), r.e(85312), r.e(18550), r.e(30925)]).then(
              r.bind(r, 630925)
            ),
          { loadableGenerated: { webpack: () => [630925] }, ssr: !1 }
        ),
        em = o()(
          () =>
            Promise.all([r.e(7690), r.e(85312), r.e(8231), r.e(10880)]).then(
              r.bind(r, 510880)
            ),
          { loadableGenerated: { webpack: () => [510880] }, ssr: !1 }
        ),
        ef = o()(
          () =>
            Promise.all([r.e(7690), r.e(85312), r.e(8231), r.e(2914)]).then(
              r.bind(r, 502914)
            ),
          { loadableGenerated: { webpack: () => [502914] }, ssr: !1 }
        ),
        ep = o()(() => r.e(79291).then(r.bind(r, 979291)), {
          loadableGenerated: { webpack: () => [979291] },
          ssr: !1,
        }),
        eg = o()(
          () =>
            Promise.all([r.e(72839), r.e(64926), r.e(5582)]).then(
              r.bind(r, 105582)
            ),
          { loadableGenerated: { webpack: () => [105582] }, ssr: !1 }
        ),
        eh = o()(
          () =>
            Promise.all([r.e(7690), r.e(85312), r.e(71876), r.e(43286)]).then(
              r.bind(r, 343286)
            ),
          { loadableGenerated: { webpack: () => [343286] }, ssr: !1 }
        );
      var ev = r(59934);
      let ex = o()(
        () => Promise.all([r.e(72839), r.e(10635)]).then(r.bind(r, 210635)),
        { loadableGenerated: { webpack: () => [210635] }, ssr: !1 }
      );
      var eC = r(526306),
        ey = r(142351),
        eb = r(103393);
      let ew = (e) => {
          let t = document.createElement("div");
          t.innerHTML = e;
          let r = Array.from(t.querySelectorAll("script"));
          return (
            r.forEach((e) => {
              var t;
              return null === (t = e.parentNode) || void 0 === t
                ? void 0
                : t.removeChild(e);
            }),
            { htmlWithoutScripts: t.innerHTML, scripts: r }
          );
        },
        ej = (e) => {
          let { html: t, style: r, allowScripts: l } = e,
            i = (0, h.useRef)(null);
          return (
            (0, h.useEffect)(() => {
              if (i.current) {
                let e = i.current.shadowRoot;
                e || (e = i.current.attachShadow({ mode: "open" }));
                let n = t,
                  o = [];
                if (l) {
                  let e = ew(n);
                  (n = e.htmlWithoutScripts), (o = e.scripts);
                } else n = (0, ey.Z)(n);
                (e.innerHTML = "<style>".concat(r, "</style>").concat(n)),
                  l &&
                    o.forEach((t) => {
                      let r = document.createElement("script"),
                        { attributes: n } = t;
                      for (let e = 0; e < n.length; e++) {
                        let t = n[e];
                        r.setAttribute(t.name, t.value);
                      }
                      let l =
                        "\n            (function() {\n              try {\n                ".concat(
                          t.textContent,
                          "\n              } catch (error) {\n                // ignore this so we don't fill up sentry with errors from custom code\n                console.error(error);\n              }\n            })();\n          "
                        );
                      (r.textContent = l), null == e || e.appendChild(r);
                    });
              }
            }, [t, r, l]),
            (0, n.jsx)("div", {
              "data-cy": "html-widget",
              children: (0, n.jsx)("div", { ref: i }),
            })
          );
        },
        ek = (e) => {
          let { html: t, style: r, allowScripts: i, widgetId: o } = e,
            a = (0, m.C)(eC.gh),
            s = (0, m.C)(u.zRe) === o,
            [d, c] = (0, h.useState)(),
            f = (e) => {
              c(window.getComputedStyle(e.documentElement).height);
            };
          return (0, n.jsxs)("div", {
            "data-cy": "html-widget",
            className: (0, l.A)("edit" === a && "relative"),
            children: [
              "edit" === a &&
                !s &&
                (0, n.jsx)("div", {
                  className:
                    "absolute left-0 right-0 top-0 bottom-0 bg-transparent",
                }),
              (0, n.jsx)("iframe", {
                srcDoc: "<style>body { font-family: sans-serif } "
                  .concat(r, "</style>")
                  .concat(t),
                onLoad: (e) => {
                  let t = e.currentTarget.contentWindow;
                  t &&
                    (f(t.document),
                    t.addEventListener("resize", () => f(t.document)));
                },
                className: "w-full",
                style: { height: d },
                sandbox: i
                  ? void 0
                  : "allow-downloads allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-top-navigation",
              }),
            ],
          });
        },
        eS = (e) => {
          let { evaluatedTemplate: t, widgetId: r } = e,
            { canRunCustomCode: l, loading: i } = (0, eb.Z)(!1),
            o = t.allowScripts && l,
            a = "live" === (0, m.C)(eC.gh);
          return !((0, m.C)(R.pK) || !a) || (t.allowScripts && i)
            ? (0, n.jsx)(n.Fragment, {})
            : t.enableIframe
            ? (0, n.jsx)(ek, {
                html: t.html,
                style: t.css,
                allowScripts: o,
                widgetId: r,
              })
            : (0, n.jsx)(ej, { html: t.html, style: t.css, allowScripts: o });
        };
      var eN = r(764335),
        eT = r(520721);
      let eI = (0, I.evaluateGenericObject)(
          eN.x,
          {},
          { timezone: (0, eT.v)(), language: void 0 }
        ),
        eF = o()(() => r.e(18230).then(r.bind(r, 318230)), {
          loadableGenerated: { webpack: () => [318230] },
          ssr: !1,
        });
      var eP = r(611267);
      let eA = o()(() => r.e(47223).then(r.bind(r, 547223)), {
        loadableGenerated: { webpack: () => [547223] },
        ssr: !1,
      });
      var e_ = r(406801),
        eV = r(750329),
        eE = r(757429),
        eD = r(19588);
      let eL = o()(
          () =>
            Promise.all([
              r.e(40965),
              r.e(44416),
              r.e(71384),
              r.e(14637),
              r.e(49195),
              r.e(52794),
            ]).then(r.bind(r, 752794)),
          { loadableGenerated: { webpack: () => [752794] }, ssr: !1 }
        ),
        eR = o()(
          () =>
            Promise.all([
              r.e(40965),
              r.e(44416),
              r.e(45751),
              r.e(81749),
              r.e(85104),
            ]).then(r.bind(r, 183505)),
          { loadableGenerated: { webpack: () => [183505] }, ssr: !1 }
        ),
        ez = o()(
          () =>
            Promise.all([
              r.e(40965),
              r.e(44416),
              r.e(45751),
              r.e(14637),
              r.e(16048),
              r.e(81749),
              r.e(69716),
              r.e(25044),
            ]).then(r.bind(r, 825044)),
          { loadableGenerated: { webpack: () => [825044] }, ssr: !1 }
        );
      var eB = r(443217),
        eU = r(911611),
        eM = r.n(eU);
      let eZ = (e, t) => {
          if (eM()(t) && t.eventStartTime && t.eventEndTime) {
            let e = eo()(t.eventStartTime).format("lll"),
              r = eo()(t.eventEndTime).format("lll");
            return (0, n.jsxs)("div", {
              className: "flex flex-col text-right",
              children: ["Start: ", e, (0, n.jsx)("br", {}), "End: ", r],
            });
          }
          return "";
        },
        eO = o()(
          () =>
            Promise.all([
              r.e(49774),
              r.e(44387),
              r.e(7690),
              r.e(85312),
              r.e(12013),
              r.e(30816),
              r.e(4431),
              r.e(38579),
              r.e(30257),
              r.e(44259),
              r.e(56827),
              r.e(50867),
              r.e(38759),
              r.e(64651),
              r.e(44165),
              r.e(16306),
            ]).then(r.bind(r, 16306)),
          { loadableGenerated: { webpack: () => [16306] }, ssr: !1 }
        ),
        eq = o()(
          () =>
            Promise.all([
              r.e(38579),
              r.e(39719),
              r.e(3176),
              r.e(44165),
              r.e(16978),
            ]).then(r.bind(r, 916978)),
          { loadableGenerated: { webpack: () => [916978] }, ssr: !1 }
        ),
        eW = o()(
          () =>
            Promise.all([
              r.e(49774),
              r.e(44387),
              r.e(7690),
              r.e(85312),
              r.e(12013),
              r.e(30816),
              r.e(4431),
              r.e(38579),
              r.e(48532),
              r.e(56827),
              r.e(50867),
              r.e(38759),
              r.e(64651),
              r.e(81353),
              r.e(22373),
            ]).then(r.bind(r, 832925)),
          { loadableGenerated: { webpack: () => [832925] }, ssr: !1 }
        ),
        eG = o()(() => r.e(39930).then(r.bind(r, 939930)), {
          loadableGenerated: { webpack: () => [939930] },
          ssr: !1,
        });
      var eH = r(313271),
        eQ = r(18160),
        eY = r(166597),
        e$ = r(784322),
        eJ = r(127370),
        eX = r(334163),
        eK = r(905362);
      let e0 = o()(
          () =>
            Promise.all([r.e(35172), r.e(30816), r.e(15133), r.e(13106)]).then(
              r.bind(r, 476686)
            ),
          {
            loadableGenerated: { webpack: () => [476686] },
            ssr: !1,
            loading: eX.Z,
          }
        ),
        e1 = (e) => {
          if ("string" == typeof e) return e;
          if (eM()(e)) {
            var t;
            let r =
              null == e
                ? void 0
                : null === (t = e[0]) || void 0 === t
                ? void 0
                : t.url;
            if (r && "string" == typeof r) return r;
          }
          return null;
        },
        e3 = o()(
          () =>
            Promise.all([r.e(19537), r.e(53948), r.e(66814), r.e(80668)]).then(
              r.bind(r, 980668)
            ),
          { loadableGenerated: { webpack: () => [980668] }, ssr: !1 }
        ),
        e5 = o()(
          () =>
            Promise.all([
              r.e(40965),
              r.e(44416),
              r.e(45751),
              r.e(16048),
              r.e(81749),
              r.e(69716),
              r.e(7249),
            ]).then(r.bind(r, 507249)),
          { loadableGenerated: { webpack: () => [507249] }, ssr: !1 }
        ),
        e2 = o()(
          () =>
            Promise.all([r.e(37869), r.e(10493), r.e(42323), r.e(72179)]).then(
              r.bind(r, 72179)
            ),
          { loadableGenerated: { webpack: () => [72179] }, ssr: !1 }
        );
      var e4 = r(957933);
      let e7 = o()(
          () =>
            Promise.all([r.e(37869), r.e(10493), r.e(42323), r.e(83049)]).then(
              r.bind(r, 783049)
            ),
          { loadableGenerated: { webpack: () => [783049] }, ssr: !1 }
        ),
        e9 = o()(() => r.e(60298).then(r.bind(r, 860298)), {
          loadableGenerated: { webpack: () => [860298] },
          ssr: !1,
        });
      var e8 = r(346125),
        e6 = r(195389),
        te = r(461322),
        tt = r(255070),
        tr = r(386593),
        tn = r(709447),
        tl = r(489975);
      let ti = (e) => {
          let {
              fieldName: t,
              value: r,
              widgetType: i,
              evaluatedTemplate: o,
            } = e,
            a = (0, m.C)(c.VU);
          return (0, n.jsxs)("div", {
            className: "py-2 grid grid-cols-5 gap-x-6",
            children: [
              (0, n.jsx)("dt", {
                className: (0, l.A)(
                  "font-medium col-span-2",
                  "large" === a.formSizing ? "text-base" : "text-sm"
                ),
                style: { color: a.slightlyFadedQuestionsColor },
                children: t,
              }),
              (0, n.jsxs)("dd", {
                className: (0, l.A)(
                  "mt-1 flex justify-between text-gray-900 col-span-3",
                  "large" === a.formSizing ? "text-base" : "text-sm"
                ),
                children: [
                  (0, n.jsx)("div", {}),
                  (0, n.jsx)("div", {
                    className: "flex justify-end",
                    style: { color: a.answersColor },
                    children: (0, n.jsx)(tn.Z, {
                      value: r,
                      widgetType: i,
                      activeTheme: a,
                      evaluatedTemplate: o,
                      alignment: "right",
                    }),
                  }),
                ],
              }),
            ],
          });
        },
        to = (e) => {
          let {
              stepId: t,
              evaluatedTemplate: r,
              stepTemplate: l,
              showEditButton: i,
            } = e,
            o = (0, m.C)(v.F9)[t],
            a = (0, te.V)(),
            s = (0, m.C)(v.Pq),
            d = (0, m.C)(c.VU),
            f = r.showHiddenFields,
            p = (0, m.C)(u.Mlc),
            g = (0, tt.d7)(),
            { t: x } = (0, b.T)(),
            C = (0, h.useMemo)(
              () =>
                (0, tl.X)(o, l).filter((e) => !r.widgetsToHide.includes(e.id)),
              [o, l, r]
            );
          return o && 0 !== C.length
            ? (0, n.jsx)("div", {
                className: "py-3 px-1",
                children: (0, n.jsx)("div", {
                  className: "border-t ",
                  style: { borderColor: d.borderColor },
                  children: (0, n.jsx)("dl", {
                    className: "divide-y divide-gray-200 flex flex-col",
                    children: (0, n.jsxs)("div", {
                      children: [
                        i &&
                          (0, n.jsx)("div", {
                            className: "flex justify-end mr-3",
                            children: (0, n.jsx)(eJ.Z, {
                              theme: "link",
                              style: { color: d.primaryColor },
                              onClick: () => {
                                g(t);
                              },
                              children: x("Edit"),
                            }),
                          }),
                        C.map((e) => {
                          var r;
                          let l =
                            (null === (r = s[t]) || void 0 === r
                              ? void 0
                              : r[e.id]) || {};
                          return !l || ((0, e8.TO)(l, p, e.id) && !f)
                            ? (0, n.jsx)("div", {}, e.id)
                            : (0, n.jsx)(
                                ti,
                                {
                                  fieldName: a(e.id, t),
                                  value: o[e.id].value,
                                  widgetType: e.type,
                                  evaluatedTemplate: l,
                                },
                                e.id
                              );
                        }),
                      ],
                    }),
                  }),
                }),
              })
            : (0, n.jsx)(n.Fragment, {});
        };
      var ta = r(652694);
      let ts = (e) => {
          let t = V()(e),
            r = t.mix(V()("white"), 0.85).hsl().string(),
            n = t.darken(0.5).hsl().string(),
            l = 0.9 > V()(r).luminosity();
          return { textColor: l ? n : r, backgroundColor: l ? r : n };
        },
        td = (e, t) =>
          t
            ? {
                backgroundColor: e,
                textColor: (0, I.getContrastingColorWithShade)(e).color,
              }
            : ts(e);
      var tc = r(698069);
      let tu = {
          Component: o()(() => r.e(27658).then(r.bind(r, 927658)), {
            loadableGenerated: { webpack: () => [927658] },
            ssr: !1,
          }),
          getReviewStepValueFormat: tc.l,
          isDynamicallyLoaded: !0,
        },
        tm = o()(() => r.e(70130).then(r.bind(r, 70130)), {
          loadableGenerated: { webpack: () => [70130] },
          ssr: !1,
        }),
        tf = o()(() => r.e(66647).then(r.bind(r, 466647)), {
          loadableGenerated: { webpack: () => [466647] },
          ssr: !1,
        });
      var tp = r(530203),
        tg = {
          Component: (e) => {
            let {
                evaluatedTemplate: t,
                unevaluatedTemplate: r,
                widgetId: i,
              } = e,
              o = (0, m.C)(c.VU),
              a = (0, tp.G)(r.contents.logic.value) || "div";
            return (0, n.jsx)("div", {
              "data-cy": "text-widget",
              children: (0, n.jsx)(d.ZP, {
                evaluatedLabel: t.contents,
                unevaluatedLabel: r.contents,
                isHeading: !0,
                widgetId: i,
                widgetKey: "contents",
                placeholder: (e) => {
                  let { isFocused: t } = e;
                  return (0, n.jsx)(a, {
                    className: (0, l.A)(
                      "text-lg italic duration-200 truncate",
                      t && "opacity-50"
                    ),
                    style: { color: (0, eK.VN)(o) },
                    children: "Type here, use @ for references",
                  });
                },
              }),
            });
          },
        };
      let th = o()(
        () =>
          Promise.all([r.e(87845), r.e(52054), r.e(95928)]).then(
            r.bind(r, 695928)
          ),
        { loadableGenerated: { webpack: () => [695928] }, ssr: !1 }
      );
      var tv = r(186469);
      let tx = o()(
        () => Promise.all([r.e(92975), r.e(32197)]).then(r.bind(r, 332197)),
        { loadableGenerated: { webpack: () => [332197] }, ssr: !1 }
      );
      var tC = r(591001),
        ty = r(841956),
        tb = r(483868),
        tw = r.n(tb),
        tj = r(922648),
        tk = r(399489),
        tS = r(660790);
      let tN = {
        Address: {
          Component: a,
          getReviewStepValueFormat: (e, t, r, i) =>
            (0, n.jsxs)("div", {
              className: (0, l.A)(
                "flex flex-col",
                "left" === i ? "items-start" : "items-end"
              ),
              children: [
                (0, n.jsxs)("div", { children: [" ", t.address] }),
                t.addressLine2 &&
                  (0, n.jsxs)("div", { children: [" ", t.addressLine2] }),
                (0, n.jsxs)("div", {
                  children: [t.city, " ", t.state, " ", t.zipCode],
                }),
                (0, n.jsxs)("div", { children: [" ", t.country] }),
              ],
            }),
          isDynamicallyLoaded: !0,
        },
        Text: tg,
        Paragraph: tg,
        ShortAnswer: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                autoFocus: i,
                isReadonlyMode: o,
                unevaluatedTemplate: a,
                widgetId: s,
                dontRenderLabel: d,
              } = e,
              u = (0, m.C)(c.VU);
            (0, X.AE)({
              evaluatedDefaultValue: l.defaultValue,
              setValue: r,
              unevaluatedDefaultValue: a.defaultValue,
              currentValue: t,
              widgetId: s,
              widgetType: "ShortAnswer",
            });
            let f = (0, eE.CD)(s, t);
            return (0, n.jsx)(eE.a$, {
              quizQuestionResult: null == f ? void 0 : f.quizQuestionResult,
              message: null == f ? void 0 : f.message,
              answerCorrectionText: null == f ? void 0 : f.answerCorrectionText,
              children: (0, n.jsx)(J.ZP, {
                evaluatedTemplate: l,
                modelValue: t,
                widgetType: "ShortAnswer",
                widgetId: s,
                unevaluatedTemplate: a,
                dontRenderLabel: d,
                children: (0, n.jsx)(eV.Fx, {
                  activeTheme: u,
                  children: (0, n.jsx)(eH.Z, {
                    disabled: o,
                    autoFocus: i,
                    placeholder: l.placeholder,
                    onChange: r,
                    value: t || "",
                    ariaLabel: (0, eD.X)(l),
                    ariaDescribedBy: (0, eD.w)(l, s),
                    "aria-required": l.required,
                  }),
                }),
              }),
            });
          },
        },
        Dropdown: {
          Component: em,
          getReviewStepValueFormat: (e, t) => {
            if (t && "object" == typeof t) return t.recordID;
            if (e.optionsMappings) {
              let r = e.options.staticOptions.find((e) => e.value === t);
              if (r) return r.label;
            }
            return t;
          },
          isDynamicallyLoaded: !0,
        },
        ImagePicker: {
          Component: eR,
          getReviewStepValueFormat: (e, t) => {
            let r = Array.isArray(t);
            if (e.optionsMappings) {
              if (r)
                return t
                  .map((t) => {
                    let r = e.options.staticOptions.find((e) => e.value === t);
                    return r ? r.label : t;
                  })
                  .join(", ");
              let n = e.options.staticOptions.find((e) => e.value === t);
              if (n) return n.label;
            }
            return r ? t.map((e) => String(e)).join(", ") : t;
          },
          isDynamicallyLoaded: !0,
        },
        MultiSelect: {
          Component: ef,
          getReviewStepValueFormat: (e, t) =>
            Array.isArray(t)
              ? e.optionsMappings
                ? t
                    .map((t) => {
                      let r = e.options.staticOptions.find(
                        (e) => e.value === t
                      );
                      return r ? r.label : t;
                    })
                    .join(", ")
                : t.map((e) => String(e)).join(", ")
              : String(t),
          isDynamicallyLoaded: !0,
        },
        Ranking: { Component: e5, isDynamicallyLoaded: !0 },
        Button: {
          Component: (e) => {
            let { evaluatedTemplate: t, isReadonlyMode: r } = e,
              i = (0, m.C)(u.J$G),
              o = (0, m.C)(v.DA),
              a = (0, m.C)(v.d_),
              s = (0, m.C)(c.VU),
              d = (0, m.C)(v.Jp),
              f = (0, m.C)(u.X4i),
              p = (0, m.C)(u.W4Z),
              [C, w] = (0, h.useState)(!1),
              { t: T } = (0, b.T)(),
              I =
                p && !r
                  ? "Answer"
                  : f
                  ? T("Submit")
                  : "".concat(T("Next"), " ").concat(i ? "←" : "→"),
              F = "Submit" === t.text ? T("Submit") : t.text || I,
              [P, A] = (0, h.useState)(!1),
              _ = (0, m.C)(u.XPF),
              V = (0, S.L)({ skipValidations: !1 }),
              D = (0, S.L)({ skipValidations: !0 }),
              L = async (e) => {
                let r = e || t.skipValidations;
                if (a) {
                  w(!0);
                  return;
                }
                r ? await D() : await V(), A(!1);
              };
            (0, h.useEffect)(() => {
              if (o) {
                let e = setTimeout(() => {
                  o && A(!0);
                }, 7e3);
                return () => clearTimeout(e);
              }
              A(!1);
            }, [o]),
              (0, x.lS)("enter", async (e) => {
                _ && !t.disabled && L(!1);
              });
            let R = (0, m.C)(c.Pu),
              z = (null == R ? void 0 : R.formAlignment) === "center",
              U = t.alignment;
            z && ("left" === U || "right" === U) && (U = "center");
            let { getShouldShowBackButton: Z } = (0, N.O)(),
              O = Z("next_button"),
              q = t.showSkipButton && !O && !d,
              W = (0, m.C)(c.eD),
              G = q && ("center" === U || "full" === U || W),
              H = O && ("full" === U || W);
            return (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsxs)("div", {
                  className: (0, l.A)(
                    "w-full flex",
                    "left" === U && "justify-start",
                    "center" === U && "justify-center",
                    "right" === U && "justify-end",
                    q && "right" === U && " flex-row-reverse !justify-start",
                    G && "flex-col",
                    H
                      ? "flex-col-reverse"
                      : G
                      ? void 0
                      : "large" === s.formSizing
                      ? "space-x-3"
                      : "space-x-2",
                    O && "right" === U && "justify-between"
                  ),
                  children: [
                    P && (0, n.jsx)(j, {}),
                    (0, n.jsx)(M, { alignment: U }),
                    (0, n.jsx)(k.g8, {
                      alignment: U,
                      disabled: t.disabled || d,
                      text: F,
                      backgroundColor: t.backgroundColor,
                      onClick: () => L(!1),
                      isLoading: o,
                      forceStretchOnMobile: !0,
                    }),
                    q &&
                      (0, n.jsx)(k.g8, {
                        removeRingOffset: !0,
                        hideShadow: !0,
                        alignment: "center",
                        text: T("Skip"),
                        backgroundColor: "transparent",
                        customHoverColor: "transparent",
                        textColorOverride: s.primaryColor,
                        labelClassName: "hover:opacity-80",
                        onClick: () => L(!0),
                        isLoading: !1,
                        className: (0, l.A)(G && "mt-2", E.Z.skipButton),
                      }),
                  ],
                }),
                C &&
                  a &&
                  (0, n.jsx)("div", {
                    className: (0, l.A)(
                      "large" === s.formSizing ? "mt-3" : "mt-2"
                    ),
                    style: (0, g._)(
                      { color: s.errorColor || y().red[400] },
                      s.formElementSizes.questionCaptionSize
                    ),
                    children: T(
                      "Please wait for all files to finish uploading on this page"
                    ),
                  }),
                (0, n.jsx)(B, {}),
              ],
            });
          },
          isDynamicallyLoaded: !1,
        },
        Switch: { Component: tf, isDynamicallyLoaded: !0 },
        MultipleChoice: {
          Component: ez,
          getReviewStepValueFormat: (e, t) => {
            if (e.optionsMappings) {
              let r = e.options.staticOptions.find((e) => e.value === t);
              if (r) return r.label;
            }
            return t;
          },
          isDynamicallyLoaded: !0,
        },
        NumberInput: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                autoFocus: i,
                dontRenderLabel: o,
                unevaluatedTemplate: a,
                isReadonlyMode: s,
                widgetId: d,
              } = e,
              u = (0, m.C)(c.VU),
              f = (0, eE.CD)(d, t);
            return (
              (0, X.AE)({
                evaluatedDefaultValue: l.defaultValue,
                setValue: r,
                unevaluatedDefaultValue: a.defaultValue,
                currentValue: t,
                widgetId: d,
                widgetType: "NumberInput",
              }),
              (0, n.jsx)(eE.a$, {
                quizQuestionResult: null == f ? void 0 : f.quizQuestionResult,
                message: null == f ? void 0 : f.message,
                answerCorrectionText:
                  null == f ? void 0 : f.answerCorrectionText,
                children: (0, n.jsx)(J.ZP, {
                  dontRenderLabel: o,
                  evaluatedTemplate: l,
                  unevaluatedTemplate: a,
                  modelValue: t,
                  widgetType: "NumberInput",
                  widgetId: d,
                  children: (0, n.jsx)(eV.cW, {
                    children: (0, n.jsx)(eV.Fx, {
                      activeTheme: u,
                      children: (0, n.jsx)(eB.Z, {
                        disabled: s,
                        autoFocus: i,
                        placeholder: l.placeholder,
                        onChange: r,
                        value: t,
                        ariaLabel: (0, eD.X)(l),
                        ariaDescribedBy: (0, eD.w)(l, d),
                        "aria-required": l.required,
                      }),
                    }),
                  }),
                }),
              })
            );
          },
        },
        LongAnswer: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                isReadonlyMode: i,
                autoFocus: o,
                unevaluatedTemplate: a,
                widgetId: s,
                dontRenderLabel: d,
              } = e,
              u = (0, m.C)(c.VU),
              { maxLength: f, showCounter: p } = l;
            (0, X.AE)({
              evaluatedDefaultValue: l.defaultValue,
              setValue: r,
              unevaluatedDefaultValue: a.defaultValue,
              currentValue: t,
              widgetId: s,
              widgetType: "LongAnswer",
            });
            let h = (0, eE.CD)(s, t);
            return (0, n.jsx)(eE.a$, {
              quizQuestionResult: null == h ? void 0 : h.quizQuestionResult,
              message: null == h ? void 0 : h.message,
              answerCorrectionText: null == h ? void 0 : h.answerCorrectionText,
              children: (0, n.jsx)(J.ZP, {
                dontRenderLabel: d,
                unevaluatedTemplate: a,
                evaluatedTemplate: l,
                modelValue: t,
                widgetType: "LongAnswer",
                widgetId: s,
                rightLabel:
                  p && t && f
                    ? (0, n.jsxs)("div", {
                        className: "whitespace-nowrap ml-2",
                        style: (0, g._)(
                          {
                            color:
                              t.length > f
                                ? u.errorColor
                                : u.slightlyFadedQuestionsColor,
                          },
                          u.formElementSizes.questionCaptionSize
                        ),
                        children: [
                          (0, n.jsx)("span", {
                            className: "inline-block min-w-[32px] text-right",
                            children: t.length,
                          }),
                          " ",
                          "/ ",
                          f,
                        ],
                      })
                    : void 0,
                children: (0, n.jsx)("div", {
                  "data-cy": "long-answer-component",
                  children: (0, n.jsx)(eV.Be, {
                    activeTheme: u,
                    children: (0, n.jsx)(e_.Z, {
                      autoFocus: o,
                      placeholder: l.placeholder,
                      onChange: r,
                      value: t,
                      disabled: i,
                      defaultValue: l.defaultValue,
                      rows: l.rows,
                      ariaLabel: (0, eD.X)(l),
                      ariaDescribedBy: (0, eD.w)(l, s),
                    }),
                  }),
                }),
              }),
            });
          },
        },
        Checkbox: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: i,
                unevaluatedTemplate: o,
                widgetId: a,
                dontRenderLabel: s,
              } = e,
              f = (0, m.C)(c.VU),
              p = (0, m.C)(u.J$G),
              g = (0, m.C)(v.gh),
              h = (0, m.C)(u.zRe) === a;
            return (
              (0, X.AE)({
                evaluatedDefaultValue: i.defaultValue,
                setValue: r,
                unevaluatedDefaultValue: o.defaultValue,
                currentValue: t,
                widgetId: a,
                widgetType: "Checkbox",
              }),
              (0, n.jsx)(J.ZP, {
                dontRenderLabel: s,
                unevaluatedTemplate: o,
                evaluatedTemplate: i,
                modelValue: t,
                widgetType: "Checkbox",
                widgetId: a,
                children: (0, n.jsx)($.Z, {
                  shouldAnimate: !0,
                  size: f.formSizing,
                  textColor: f.questionsColor,
                  primaryColor: f.primaryColor,
                  backgroundColor: f.inputBackgroundColor,
                  borderColor: f.borderColor,
                  checked: t,
                  onChange: (e) => {
                    "edit" !== g && r(e);
                  },
                  customLabel: s
                    ? (0, n.jsx)(n.Fragment, {})
                    : (0, n.jsx)("div", {
                        className: (0, l.A)(
                          "w-full",
                          "font-medium",
                          "medium" === f.formSizing && "ml-1",
                          "large" === f.formSizing && "ml-2"
                        ),
                        children: (0, n.jsx)(d.ZP, {
                          evaluatedLabel: i.label,
                          unevaluatedLabel: o.label,
                          widgetId: a,
                          isQuestionLabel: !0,
                          widgetKey: "label",
                          placeholder: (e) => {
                            let { isFocused: t } = e;
                            return (0, n.jsx)("div", {
                              className: (0, l.A)(
                                "text-lg italic truncate duration-200",
                                h && "pt-1 pb-1 pl-2 pr-8"
                              ),
                              style: {
                                color: V()(f.questionsColor).fade(0.6).string(),
                              },
                              children: "Type here, use @ for references",
                            });
                          },
                          isRequired: i.required,
                        }),
                      }),
                  sublabel: i.sublabel
                    ? (0, n.jsx)("div", {
                        className: (0, l.A)(
                          "medium" === f.formSizing && "ml-1",
                          "large" === f.formSizing && "ml-2",
                          "w-full"
                        ),
                        children: (0, n.jsx)(J.dp, {
                          caption: i.sublabel,
                          widgetId: a,
                        }),
                      })
                    : void 0,
                  rightToLeft: p,
                  fullWidth: !0,
                  labelId: "".concat(a, "-label"),
                  descriptionId:
                    i.sublabel || i.caption
                      ? "".concat(a, "-description")
                      : void 0,
                }),
              })
            );
          },
        },
        EmailVerification: { Component: () => (0, n.jsx)(n.Fragment, {}) },
        PasswordVerification: { Component: () => (0, n.jsx)(n.Fragment, {}) },
        Checkboxes: {
          Component: K,
          getReviewStepValueFormat: (e, t) =>
            Array.isArray(t)
              ? e.optionsMappings
                ? t
                    .map((t) => {
                      let r = e.options.staticOptions.find(
                        (e) => e.value === t
                      );
                      return r ? r.label : t;
                    })
                    .join(", ")
                : t.map((e) => String(e)).join(", ")
              : String(t),
          isDynamicallyLoaded: !0,
        },
        DatePicker: {
          Component: es,
          getReviewStepValueFormat: (e, t) => {
            let r = e.dateFormat;
            return "" === r && (r = ea.$H), eo()(t).format(r);
          },
          isDynamicallyLoaded: !0,
        },
        DateTimePicker: {
          Component: ec,
          getReviewStepValueFormat: (e, t) => {
            let r = e.dateFormat;
            "" === r && (r = ea.$H);
            let n = e.timeFormat;
            return eo()(t).format("".concat(r, " ").concat(n));
          },
          isDynamicallyLoaded: !0,
        },
        TimePicker: {
          Component: eu,
          getReviewStepValueFormat: (e, t) => {
            let r = e.timeFormat || "h:mm A";
            return eo()(t, "HH:mm").format(r);
          },
          isDynamicallyLoaded: !0,
        },
        DateRange: {
          Component: ed,
          getReviewStepValueFormat: (e, t) => {
            let r = e.dateFormat;
            "" === r && (r = ea.$H);
            let n = eo()(t.start),
              l = eo()(t.end),
              i = (e) => eo()(e).format(r);
            return n.isValid() && l.isValid()
              ? "".concat(i(t.start), " - ").concat(i(t.end))
              : "";
          },
          isDynamicallyLoaded: !0,
        },
        EmailInput: { Component: ep, isDynamicallyLoaded: !0 },
        URLInput: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                autoFocus: i,
                unevaluatedTemplate: o,
                widgetId: a,
                dontRenderLabel: s,
              } = e,
              d = (0, m.C)(c.VU);
            return (
              (0, X.AE)({
                evaluatedDefaultValue: l.defaultValue,
                setValue: r,
                unevaluatedDefaultValue: o.defaultValue,
                currentValue: t,
                widgetId: a,
                widgetType: "URLInput",
              }),
              (0, n.jsx)(J.ZP, {
                dontRenderLabel: s,
                unevaluatedTemplate: o,
                evaluatedTemplate: l,
                modelValue: t,
                widgetType: "URLInput",
                widgetId: a,
                children: (0, n.jsx)(eV.Fx, {
                  activeTheme: d,
                  children: (0, n.jsx)(eH.Z, {
                    iconStyle: { color: d.slightlyFadedAnswersColor },
                    autoFocus: i,
                    customSize: d.formSizing,
                    placeholder: l.placeholder,
                    onChange: r,
                    value: t || "",
                    Icon: tv.x,
                    type: "url",
                    ariaLabel: (0, eD.X)(l),
                    ariaDescribedBy: (0, eD.w)(l, a),
                    "aria-required": l.required,
                  }),
                }),
              })
            );
          },
        },
        ColorPicker: {
          Component: ee,
          getReviewStepValueFormat: (e, t) =>
            (0, n.jsxs)("div", {
              className: "flex items-center space-x-2",
              children: [
                (0, n.jsx)("div", {
                  className: "h-5 w-5 rounded-md shadow",
                  style: { background: t },
                }),
                (0, n.jsx)("span", { children: t }),
              ],
            }),
          isDynamicallyLoaded: !0,
        },
        Calendly: {
          Component: eO,
          getReviewStepValueFormat: eZ,
          isDynamicallyLoaded: !0,
        },
        Calcom: {
          Component: eq,
          getReviewStepValueFormat: (e, t) => eZ({}, t),
          isDynamicallyLoaded: !0,
        },
        Payment: {
          Component: eW,
          getReviewStepValueFormat: (e, t) =>
            eM()(t) && t.paymentId ? "Payment complete" : "",
          isDynamicallyLoaded: !0,
        },
        Repeater: { Component: () => (0, n.jsx)("div", {}) },
        PhoneNumber: { Component: e3, isDynamicallyLoaded: !0 },
        StarRating: { Component: tm, isDynamicallyLoaded: !0 },
        Slider: tu,
        Review: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                autoFocus: i,
                unevaluatedTemplate: o,
              } = e,
              a = (0, tr.C)(),
              s = (0, m.C)(e6.AT),
              d = a.filter((e) => {
                var t;
                return (
                  (null === (t = s.steps[e]) || void 0 === t
                    ? void 0
                    : t.type) === "form"
                );
              });
            return (0, n.jsx)("div", {
              children: d.map((e) =>
                (0, n.jsx)(
                  to,
                  {
                    stepId: e,
                    stepTemplate: s.steps[e].template,
                    showEditButton: l.showEditButtons,
                    evaluatedTemplate: l,
                  },
                  e
                )
              ),
            });
          },
        },
        SectionCollapse: {
          Component: (e) => {
            let { evaluatedTemplate: t, widgetId: r } = e,
              i = (0, m.C)(c.VU),
              o = (0, m.C)(u.Y_q),
              a = 2 === t.colorVersion,
              s = (a && i.lightenedPrimaryColor) || i.primaryColor,
              { textColor: d, backgroundColor: f } = td(t.color || s, a),
              p = i.formElementSizes.questionLabelSize,
              g = {
                color: d,
                background: f,
                fontSize: p.fontSize,
                lineHeight: p.lineHeight,
                fontWeight: "large" === i.formSizing ? 600 : 500,
              },
              v = (0, m.C)(u.yu$)[r],
              x = (0, m.T)(),
              C = (0, h.useCallback)(
                (e) => {
                  x((0, u.x4T)({ sectionWidgetId: r, isOpen: !e }));
                },
                [x, r]
              );
            return t.isCollapsable
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsxs)("button", {
                      className:
                        "flex w-full justify-between rounded-lg px-4 py-2 text-left text-sm focus:outline-none focus-visible:ring focus-visible:ring-gray-300 focus-visible:ring-opacity-75 hover:brightness-[1.01] items-center",
                      style: g,
                      onClick: () => C(!v),
                      "aria-label": ""
                        .concat((0, eD.X)(t), ". To ")
                        .concat(v ? "expand" : "collapse", " press enter."),
                      children: [
                        (0, n.jsx)("span", { children: t.label }),
                        (0, n.jsx)(ta.g, {
                          className: (0, l.A)(
                            v && "rotate-180 transform",
                            "small" === i.formSizing && "h-5 w-5",
                            "medium" === i.formSizing && "h-6 w-6",
                            "large" === i.formSizing && "h-7 w-7"
                          ),
                          style: { color: d },
                        }),
                      ],
                    }),
                    o === r &&
                      (0, n.jsx)(J.YW, {
                        error:
                          "Please complete all required questions in this section",
                      }),
                  ],
                })
              : (0, n.jsx)(n.Fragment, {
                  children: (0, n.jsx)("div", {
                    className: (0, l.A)(
                      "flex w-full justify-between rounded-lg  px-4 py-2 text-left font-medium"
                    ),
                    style: g,
                    children: (0, n.jsx)("span", { children: t.label }),
                  }),
                });
          },
        },
        FillAgainButton: {
          Component: (e) => {
            let { evaluatedTemplate: t, widgetId: r } = e,
              l = (0, m.C)(v.gh),
              i = (0, m.C)(v.kf),
              o = (0, m.C)(v.nx),
              a = (0, m.C)(u.uCB),
              d = (0, m.C)(R.te),
              {
                request: c,
                error: f,
                loading: p,
              } = (0, L._r)(d, "/v1/flow/".concat(a, "/duplicate"), "POST");
            (0, h.useEffect)(() => {
              f && Z.Tb(Error("Fill again button error: ".concat(f)));
            }, [f]);
            let g = t.startFromStepEnabled && t.startFromStepId,
              C = async () => {
                if ("edit" === l) {
                  (0, x.hP)("Go to preview mode to try out your form");
                  return;
                }
                if (g) {
                  let e = (0, q.kt)(),
                    t = await c({
                      mode: l,
                      endingStepId: i,
                      fillAgainWidgetId: r,
                      newSessionToken: e,
                      sessionTokenToDuplicate: o,
                    });
                  t &&
                    ((0, O.CT)(l, a, {
                      token: e,
                      currentStepId: g,
                      startAgainStep: g,
                    }),
                    t.newSession.model && (0, W.kh)(t.newSession.model, a, l),
                    window.location.reload());
                } else window.location.reload();
              };
            return (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsx)(k.g8, {
                  alignment: t.alignment,
                  disabled: !1,
                  text: t.text,
                  backgroundColor: t.backgroundColor,
                  onClick: C,
                  isLoading: p,
                }),
                f &&
                  (0, n.jsx)(s.Z, {
                    className: "mt-5",
                    type: "error",
                    title: f,
                  }),
              ],
            });
          },
        },
        URLButton: {
          Component: (e) => {
            let { evaluatedTemplate: t } = e,
              r = (0, m.C)(v.gh),
              l = async () => {
                if (!t.url) {
                  (0, x.je)(
                    "URL is missing. Provide a URL in the button's settings."
                  );
                  return;
                }
                if (!G(t.url)) {
                  (0, x.je)(
                    "URL is invalid. Provide a valid URL in the button's settings."
                  );
                  return;
                }
                if ("edit" === r && !t.openInNewTab) {
                  (0, x.hP)("Go to preview mode to try out your form");
                  return;
                }
                window.open(t.url, t.openInNewTab ? "_blank" : "_self");
              };
            return (0, n.jsx)(k.g8, {
              alignment: t.alignment,
              disabled: !1,
              text: t.text,
              backgroundColor: t.backgroundColor,
              onClick: l,
            });
          },
        },
        Password: {
          Component: (e) => {
            let {
                value: t,
                setValue: r,
                evaluatedTemplate: l,
                dontRenderLabel: i,
                autoFocus: o,
                unevaluatedTemplate: a,
                widgetId: s,
              } = e,
              d = (0, m.C)(c.VU);
            return (
              (0, X.AE)({
                evaluatedDefaultValue: l.defaultValue,
                setValue: r,
                unevaluatedDefaultValue: a.defaultValue,
                currentValue: t,
                widgetId: s,
                widgetType: "OpinionScale",
              }),
              (0, n.jsx)(J.ZP, {
                dontRenderLabel: i,
                evaluatedTemplate: l,
                modelValue: t,
                widgetType: "Password",
                widgetId: s,
                unevaluatedTemplate: a,
                children: (0, n.jsx)(eV.Fx, {
                  activeTheme: d,
                  children: (0, n.jsx)(eH.Z, {
                    autoFocus: o,
                    type: "password",
                    autoComplete: "current-password",
                    placeholder: l.placeholder,
                    onChange: r,
                    value: t || "",
                    "aria-required": l.required,
                  }),
                }),
              })
            );
          },
        },
        Alert: {
          Component: (e) => {
            let {
                unevaluatedTemplate: t,
                evaluatedTemplate: r,
                widgetId: l,
              } = e,
              i = (0, m.C)(c.VU),
              o = (0, m.C)(u.J$G);
            return (0, n.jsx)(s.Z, {
              type: r.type,
              titleClassName: "text-gray-800 mb-0 w-full font-normal",
              customBackgroundColor: i.isDark
                ? i.questionsBackgroundColor
                : void 0,
              fullWidth: !0,
              title: (0, n.jsx)(d.ZP, {
                makeBoldSemiBold: !0,
                evaluatedLabel: r.title,
                unevaluatedLabel: t.title,
                widgetId: l,
                widgetKey: "title",
                defaultColorOverride: (0, f.z)(r.type),
              }),
              rightToLeft: o,
              children: (0, n.jsx)(n.Fragment, {
                children:
                  r.description &&
                  (0, n.jsx)("div", {
                    className: "text-gray-800",
                    children: (0, n.jsx)(p, {
                      content: r.description,
                      sizing: i.formSizing,
                    }),
                  }),
              }),
            });
          },
        },
        FileUpload: {
          Component: eg,
          getReviewStepValueFormat: (e, t) =>
            Array.isArray(t) && 0 !== t.length
              ? t.map((e) => e.filename).join(", ")
              : "None submitted",
          isDynamicallyLoaded: !0,
        },
        Divider: {
          Component: (e) => {
            var t;
            let { evaluatedTemplate: r } = e,
              l = (0, m.C)(c.VU),
              i = l.formElementSizes.questionCaptionSize,
              o =
                "image_background" === l.formPosition ||
                ((null === (t = l.backgroundImage) || void 0 === t
                  ? void 0
                  : t.logic.value) &&
                  "center" === l.formPosition);
            return (0, n.jsxs)("div", {
              className: "relative",
              children: [
                (0, n.jsx)("div", {
                  className: "absolute inset-0 flex items-center",
                  "aria-hidden": "true",
                  children: (0, n.jsx)("div", {
                    className: "w-full border-t ",
                    style: { borderColor: l.borderColor },
                  }),
                }),
                (0, n.jsx)("div", {
                  className: "relative flex justify-center",
                  children:
                    r.label &&
                    (0, n.jsx)("span", {
                      className: "px-2  text-sm ",
                      style: (0, T._)(
                        (0, g._)(
                          { color: l.questionsColor },
                          !o && { background: l.questionsBackgroundColor }
                        ),
                        { fontSize: i.fontSize, lineHeight: i.lineHeight }
                      ),
                      children: r.label,
                    }),
                }),
              ],
            });
          },
        },
        Image: { Component: eF, isDynamicallyLoaded: !0 },
        Video: { Component: tx, isDynamicallyLoaded: !0 },
        Signature: {
          Component: eh,
          getReviewStepValueFormat: (e, t) =>
            Array.isArray(t) && 0 !== t.length ? "Completed" : "None submitted",
          isDynamicallyLoaded: !0,
        },
        AudioRecording: {
          Component: ex,
          isDynamicallyLoaded: !0,
          getReviewStepValueFormat: (e, t) =>
            t
              ? t.transcription ||
                "".concat((0, ev.G)(t.duration), " recording")
              : "None submitted",
        },
        RecordPicker: {
          Component: e2,
          getReviewStepValueFormat: (e, t) => {
            if (!t || !Array.isArray(t)) return "";
            let r = e.plainTextColumnToShow || e.searchByColumn;
            if (!r) return "Record chosen";
            let n = [];
            return (t.forEach((e) => {
              let t = e[r];
              void 0 !== t &&
                ("string" == typeof t ? n.push(t) : n.push(String(t)));
            }),
            n.length > 0)
              ? n.join(", ")
              : "";
          },
          isDynamicallyLoaded: !0,
        },
        SubmissionPicker: {
          Component: e7,
          getReviewStepValueFormat: (e, t) => {
            if (!t || !Array.isArray(t)) return "";
            let r = e.searchByColumn;
            if (!r) return "Submission chosen";
            let n = [];
            return (t.forEach((e) => {
              let t = (0, e4.AV)(r, e);
              void 0 !== t &&
                ("string" == typeof t ? n.push(t) : n.push(String(t)));
            }),
            n.length > 0)
              ? n.join(", ")
              : "";
          },
          isDynamicallyLoaded: !0,
        },
        Subform: {
          Component: e9,
          getReviewStepValueFormat: (e, t) => {
            if (!t || !Array.isArray(t)) return "";
            let r = e.searchByColumn;
            if (!r)
              return "".concat(e.submissionText || "Submission", " chosen");
            let n = [];
            return (t.forEach((e) => {
              let t = (0, e4.AV)(r, e);
              void 0 !== t &&
                ("string" == typeof t ? n.push(t) : n.push(String(t)));
            }),
            n.length > 0)
              ? n.join(", ")
              : "";
          },
          isDynamicallyLoaded: !0,
        },
        Captcha: {
          Component: Y,
          CustomDraggingComponent: () =>
            (0, n.jsx)(P.Z, {
              bold: !0,
              isRequired: !0,
              label: Q.b,
              children: (0, n.jsxs)("div", {
                className:
                  "flex w-[300px] h-[75px] bg-gray-50 border border-gray-200 rounded-md mt-2 justify-between items-center align-middle shadow-md",
                children: [
                  (0, n.jsx)("div", {
                    className:
                      "bg-white border border-gray-200 w-[25px] h-[25px] items-center align-middle ml-4",
                  }),
                  (0, n.jsx)("div", {
                    className:
                      "flex justify-end items-center align-middle h-full mr-4",
                    children: (0, n.jsx)(H.aA, { size: 50 }),
                  }),
                ],
              }),
            }),
          isDynamicallyLoaded: !0,
        },
        LocationCoordinates: {
          Component: eA,
          getReviewStepValueFormat: (e, t) => (0, n.jsx)(eP.V, { value: t }),
          isDynamicallyLoaded: !0,
        },
        CurrencyInput: {
          Component: el,
          getReviewStepValueFormat: (e, t, r, i, o) => {
            let a = er()(e.currencyCode) || "$",
              s = (0, m.C)(c.VU);
            return (0, n.jsxs)("div", {
              className: (0, l.A)(
                "flex flex-col",
                "left" === i ? "items-start" : "items-end"
              ),
              style: { color: o ? y().gray[700] : s.answersColor },
              children: [
                (0, n.jsx)("div", {
                  className: (0, l.A)(
                    "flex",
                    "left" === i ? "justify-start" : "justify-end"
                  ),
                  children:
                    null != t.value
                      ? (0, n.jsxs)(n.Fragment, { children: [a, t.value] })
                      : (0, n.jsx)(n.Fragment, {}),
                }),
                (0, n.jsx)(en.a, {
                  convertedAmount: t.convertedValue,
                  currencyCodeToConvertTo: e.currencyCodeToConvertTo,
                }),
              ],
            });
          },
          isDynamicallyLoaded: !0,
        },
        OpinionScale: { Component: eG, isDynamicallyLoaded: !0 },
        ThankYou: { Component: th, isDynamicallyLoaded: !0 },
        PDFViewer: {
          Component: (e) => {
            let { evaluatedTemplate: t } = e,
              [r, i] = (0, h.useState)(1),
              [o, a] = (0, h.useState)(),
              s = "edit" === (0, m.C)(v.gh),
              d = (0, m.C)(c.VU),
              u = r <= 1,
              f = !o || o <= r,
              p = e1(t.url),
              x = (0, eK.wr)();
            return (0, n.jsxs)("div", {
              className: (0, l.A)(
                "flex flex-col items-start  border rounded-md w-full overflow-hidden"
              ),
              style: (0, g._)(
                { borderColor: d.borderColor },
                s && { maxWidth: x - 80 }
              ),
              children: [
                (0, n.jsxs)("div", {
                  className:
                    " bg-gray-100 w-full  border-b flex justify-between items-center",
                  style: {
                    background: d.inputBackgroundColor,
                    borderColor: d.borderColor,
                  },
                  children: [
                    (0, n.jsxs)("div", {
                      className: "flex",
                      children: [
                        (0, n.jsx)(eJ.Z, {
                          className: "!bg-transparent !pr-1",
                          theme: "transparent",
                          removeRingOffset: !0,
                          disabled: u,
                          onClick: () => {
                            u || i(r - 1);
                          },
                          children: (0, n.jsx)(eQ.Z, {
                            className: "w-4 h-4 m-1 mr-0",
                            style: {
                              color: d.answersColor,
                              opacity: u ? 0.3 : 1,
                            },
                          }),
                        }),
                        (0, n.jsx)(eJ.Z, {
                          className: "!bg-transparent !px-1",
                          theme: "transparent",
                          removeRingOffset: !0,
                          disabled: f,
                          onClick: () => {
                            f || i(r + 1);
                          },
                          children: (0, n.jsx)(eY.Z, {
                            className: "w-4 h-4 m-1 ml-0",
                            style: {
                              color: d.answersColor,
                              opacity: f ? 0.3 : 1,
                            },
                          }),
                        }),
                        (0, n.jsx)(eJ.Z, {
                          className: "!bg-transparent !px-0",
                          theme: "transparent",
                          removeRingOffset: !0,
                          onClick: async () => {
                            if ("string" != typeof p) return;
                            let e = await fetch(p);
                            if (200 !== e.status) return;
                            let t = await e.blob(),
                              r = URL.createObjectURL(t),
                              n = document.createElement("a");
                            (n.href = r),
                              (n.download =
                                p.split("/")[p.split("/").length - 1]),
                              n.click();
                          },
                          children: (0, n.jsx)(e$.Z, {
                            className: "w-4 h-4 m-1 ml-0",
                            style: { color: d.answersColor },
                          }),
                        }),
                      ],
                    }),
                    o &&
                      (0, n.jsxs)("div", {
                        className: "pr-4 text-xs font-light",
                        style: { color: d.answersColor },
                        children: ["Page ", r, " of ", o],
                      }),
                  ],
                }),
                (0, n.jsx)(e0, {
                  evaluatedTemplate: t,
                  pageNumber: r,
                  setNumPages: a,
                  url: p,
                }),
              ],
            });
          },
          isDynamicallyLoaded: !0,
        },
        Matrix: {
          Component: eL,
          getReviewStepValueFormat: (e, t) => {
            let r = Object.keys(t)
              .sort(
                (t, r) =>
                  e.rows.findIndex((e) => e.id === t) -
                  e.rows.findIndex((e) => e.id === r)
              )
              .map((e) => {
                let r = t[e];
                return !r || (Array.isArray(r) && 0 === r.length) ? null : e;
              })
              .filter((e) => !!e);
            return 0 === r.length
              ? null
              : (0, n.jsx)("div", {
                  className: "flex flex-col gap-y-1",
                  children: r.map((r) => {
                    var l;
                    let i =
                        null === (l = e.rows.find((e) => e.id === r)) ||
                        void 0 === l
                          ? void 0
                          : l.label,
                      o = t[r];
                    return o
                      ? (0, n.jsxs)(
                          "div",
                          {
                            children: [
                              (0, n.jsxs)("div", {
                                className: "inline-flex mr-1",
                                children: [
                                  (0, I.stripMarkdown)(i || ""),
                                  ":",
                                  " ",
                                ],
                              }),
                              Array.isArray(o) ? o.join(", ") : o,
                            ],
                          },
                          r
                        )
                      : null;
                  }),
                });
          },
          isDynamicallyLoaded: !0,
        },
        Html: {
          Component: eS,
          CustomDraggingComponent: () =>
            (0, n.jsx)("div", {
              children: (0, n.jsx)(eS, {
                dontRenderLabel: !1,
                evaluatedTemplate: (0, T._)((0, g._)({}, eI), {
                  allowScripts: !1,
                  enableIframe: !1,
                }),
                isReadonlyMode: !0,
                setValue: () => {},
                value: null,
                unevaluatedTemplate: (0, T._)((0, g._)({}, eN.x), {
                  allowScripts: !1,
                  enableIframe: !1,
                }),
                widgetId: "",
              }),
            }),
        },
        SendResponse: {
          Component: (e) => {
            let { evaluatedTemplate: t, widgetId: r } = e;
            (0, m.C)(v.nx);
            let l = (0, m.C)(u.uCB),
              i = (0, m.C)(v.gh),
              o = "edit" === i,
              a = (0, m.C)(c.VU),
              s = (0, T._)((0, g._)({}, a), {
                formSizing: "small",
                formElementSizes: (0, eK.YJ)(ty.lk.small.desktop),
              }),
              d = (0, m.C)(v.nx),
              [f, p] = (0, h.useState)(""),
              [C, w] = (0, h.useState)(),
              [j, S] = (0, h.useState)(!1),
              N = "string" == typeof t.emailPrefill && t.emailPrefill;
            (0, h.useEffect)(() => {
              !f && N && p(N);
            }, [f, N]);
            let F = (0, m.C)(R.te),
              { request: P, loading: A } = (0, L._r)(
                F,
                "/v1/flow/".concat(l, "/sendRespondentNotification"),
                "POST"
              ),
              { t: _ } = (0, b.T)(),
              E = async () => {
                if (o) {
                  (0, x.hP)("Go to preview mode to try this field.", {
                    position: "top-center",
                  });
                  return;
                }
                if (!f || !tw()(f)) {
                  w(_("Please enter an email address"));
                  return;
                }
                let e = {
                  mode: i,
                  sessionToken: d,
                  email: f,
                  includeEditLink: t.includeEditLink,
                };
                await P(e), S(!0);
              };
            (0, h.useEffect)(() => {
              C && tw()(f) && w(void 0);
            }, [f, C]);
            let D = (0, I.isNearWhite)(s.questionsBackgroundColor)
                ? y().gray[50]
                : s.inputBackgroundColor,
              z = t.includeEditLink,
              B =
                t.title ||
                (z
                  ? "Need to change your response?"
                  : "Save a copy of your response"),
              U =
                t.subtitle ||
                (z
                  ? "We'll email you a copy of your submission and a link in case you need to modify it later."
                  : "We'll email you a copy of your submission.");
            return (0, n.jsx)(n.Fragment, {
              children: (0, n.jsx)("div", {
                className: " shadow sm:rounded-lg border",
                style: {
                  background: D,
                  borderColor: s.extremelyFadedAnswersColor,
                },
                children: (0, n.jsxs)("div", {
                  className: "px-4 py-5 sm:p-6 flex flex-col items-center",
                  children: [
                    (0, n.jsx)("h3", {
                      className:
                        "text-lg font-semibold leading-6  mb-0 text-center px-4",
                      style: {
                        color: s.questionsColor,
                        fontSize: a.formElementSizes.h4Size.fontSize,
                      },
                      children: B,
                    }),
                    (0, n.jsx)("div", {
                      className:
                        "mt-2 max-w-xl text-sm text-center px-1 sm:px-4",
                      style: { color: s.slightlyFadedQuestionsColor },
                      children: (0, n.jsx)("p", {
                        className: "mb-0",
                        children: U,
                      }),
                    }),
                    j
                      ? (0, n.jsx)(n.Fragment, {
                          children: (0, n.jsxs)("div", {
                            className:
                              "flex justify-center  items-center mt-3 py-1 px-2 font-medium rounded-md pl-[10px]",
                            style: {
                              color: a.primaryColor,
                              background: V()(a.primaryColor)
                                .alpha(0.1)
                                .hsl()
                                .string(),
                            },
                            children: [
                              _("Link sent"),
                              (0, n.jsx)(tC.r, {
                                color: a.primaryColor,
                                className: "h-4 w-4 ml-2",
                              }),
                            ],
                          }),
                        })
                      : (0, n.jsxs)("div", {
                          className:
                            "mt-5 sm:flex sm:items-center justify-center w-full",
                          children: [
                            (0, n.jsx)("div", {
                              className: "w-full sm:max-w-xs",
                              children: (0, n.jsx)(eV.Fx, {
                                activeTheme: s,
                                children: (0, n.jsx)(eH.Z, {
                                  customSize: "small",
                                  placeholder: "you@company.com",
                                  onChange: p,
                                  value: f || "",
                                }),
                              }),
                            }),
                            (0, n.jsx)("div", {
                              className: "sm:ml-2 mt-3 sm:mt-0",
                              children: (0, n.jsx)(k.g8, {
                                sizingOverride: "small",
                                alignment: "center",
                                disabled: !1,
                                text: _("Send"),
                                backgroundColor: t.buttonBackgroundColor,
                                onClick: E,
                                isLoading: A,
                              }),
                            }),
                          ],
                        }),
                    C &&
                      (0, n.jsx)("div", {
                        className: "mt-3 text-sm font-medium",
                        style: { color: s.errorColor },
                        children: C,
                      }),
                  ],
                }),
              }),
            });
          },
        },
        DownloadPDF: {
          Component: (e) => {
            let { evaluatedTemplate: t } = e,
              r = (0, m.C)(u.J$G),
              i = (0, m.C)(u.Bnf),
              o = (0, m.C)(u.uCB),
              a = (0, m.C)(v.gh),
              s = (0, m.C)(tS.Pf),
              d = (0, m.C)(c.VU),
              f = (0, m.C)(v.nx),
              p = t.documentId,
              [g, C] = (0, h.useState)(!1),
              [y, b] = (0, h.useState)(),
              w = (0, m.C)(R.te),
              { request: j, error: S } = (0, L._r)(
                w,
                "/v1/files/"
                  .concat(o, "/")
                  .concat(p, "/getDownloadLink?sessionToken=")
                  .concat(f, "&mode=")
                  .concat(a),
                "GET"
              ),
              N = y || S;
            return (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsx)(k.g8, {
                  alignment: "center",
                  disabled: !1,
                  text: t.text,
                  icon: (0, n.jsx)(tj.x, {
                    className: (0, l.A)("h-5 w-5", r ? "ml-2" : " mr-2"),
                  }),
                  backgroundColor: t.backgroundColor,
                  onClick: async () => {
                    if ("edit" === a) {
                      (0, x.hP)(
                        t.documentId
                          ? "Preview your form to test the download button"
                          : "Please select a document to download in the field settings first",
                        { duration: 4e3 }
                      );
                      return;
                    }
                    C(!0);
                    try {
                      let e = await j(
                        void 0,
                        "preview" === a
                          ? { "fillout-run-as-admin": "yes", authorization: s }
                          : void 0
                      );
                      if (!(null == e ? void 0 : e.url)) {
                        C(!1);
                        return;
                      }
                      await (0, tk.k)(e.url, i.name);
                    } catch (t) {
                      let e = t.message;
                      e
                        ? b(e)
                        : b(
                            "Had trouble downloading that document. Please refresh and try again."
                          );
                    }
                    C(!1);
                  },
                  isLoading: g,
                }),
                N &&
                  (0, n.jsx)("div", {
                    className: "mt-3 text-sm font-medium",
                    style: { color: d.errorColor },
                    children: N,
                  }),
              ],
            });
          },
        },
        Table: {
          Component: o()(
            () =>
              Promise.all([
                r.e(7690),
                r.e(85312),
                r.e(78838),
                r.e(14637),
                r.e(54052),
                r.e(35182),
                r.e(6179),
                r.e(43592),
                r.e(49756),
              ]).then(r.bind(r, 949756)),
            { loadableGenerated: { webpack: () => [949756] }, ssr: !1 }
          ),
          isDynamicallyLoaded: !0,
          getReviewStepValueFormat: (e, t) =>
            (0, I.stringifyTableWidget)(t, {
              columns: e.columns.map((e) => ({
                id: e.id,
                label: (0, I.getInitialPickerStringValueStr)(e.label),
                type: e.type,
              })),
            }),
        },
        Socials: {
          Component: o()(() => r.e(73204).then(r.bind(r, 273204)), {
            loadableGenerated: { webpack: () => [273204] },
            ssr: !1,
          }),
          isDynamicallyLoaded: !0,
        },
      };
    },
    247974: function (e, t, r) {
      r.d(t, {
        K: function () {
          return i;
        },
        s: function () {
          return l;
        },
      });
      var n = r(734100);
      let l = Object.keys(n.SHARED_WIDGETS).filter(
          (e) => "string" == typeof n.SHARED_WIDGETS[e].docs.exampleValue
        ),
        i = Object.keys(n.SHARED_WIDGETS).filter(
          (e) =>
            "number" == typeof n.SHARED_WIDGETS[e].docs.exampleValue ||
            "CurrencyInput" === e
        );
    },
    463524: function (e, t, r) {
      r.d(t, {
        B: function () {
          return P;
        },
        i: function () {
          return F;
        },
      });
      var n = r(824246),
        l = r(898626),
        i = r(950755),
        o = r(757332),
        a = r(950609),
        s = r(660790),
        d = r(738858),
        c = r(750033),
        u = r(905362),
        m = r(195389),
        f = r(374959),
        p = r(39997),
        g = r(871866),
        h = r.n(g),
        v = r(774315),
        x = r(569363),
        C = r(719023),
        y = r(60478),
        b = r(709599);
      let w = p.ZP.div.withConfig({ componentId: "sc-acd02e1-0" })([
          "@media screen and (min-width:1020px) and (max-width:1267px){display:none !important;}",
        ]),
        j = () => {
          let e = (0, f.C)(i.Je) || [],
            { isPreviewingTemplate: t } = (0, c.fw)(),
            r = "edit" === (0, f.C)(a.gh),
            n = (0, f.C)(o.xbn);
          return !r && !t && !e.includes("NO_BRANDING") && !n;
        },
        k = () => {
          var e, t;
          let r = "preview" === (0, f.C)(a.gh),
            [l] = (0, v.useQueryParam)(C.zA, v.StringParam),
            i = (0, f.C)(d.VU),
            o = (0, f.T)(),
            c =
              (null === (e = b.m[i.formPosition]) || void 0 === e
                ? void 0
                : e.canAddImage) &&
              !!(null === (t = i.backgroundImage) || void 0 === t
                ? void 0
                : t.logic.value),
            u = "left" === i.formPosition,
            m = (0, f.C)(d.eD);
          return (0, n.jsx)(n.Fragment, {
            children:
              r &&
              "yes" !== l &&
              (0, n.jsxs)(w, {
                style: c
                  ? { backgroundColor: i.questionsBackgroundColor }
                  : void 0,
                className: (0, x.A)(
                  "flex items-center",
                  c && "px-3 py-1 rounded-full",
                  u ? "mr-3" : "ml-3",
                  !m && "mb-2"
                ),
                children: [
                  (0, n.jsx)("div", {
                    className: c ? "mb-0.5" : void 0,
                    children: (0, n.jsx)(y.Z, {
                      secondaryColor: i.borderColor,
                      checked: !1,
                      onChange: () => {
                        o(
                          (0, s.WK)({
                            isOpen: !0,
                            viewingBillingPlan: "pro",
                            upgradeReasonSource: "Fillout hide branding cta",
                          })
                        );
                      },
                      size: "small",
                    }),
                  }),
                  (0, n.jsx)("div", {
                    className: (0, x.A)(
                      "text-xs font-normal ml-2",
                      !c && "mt-1"
                    ),
                    style: { color: i.slightlyFadedAnswersColor },
                    children: "Hide branding",
                  }),
                ],
              }),
          });
        },
        S = () => {
          let e = (0, f.C)(i.Ie),
            t = (0, f.C)(d._Y);
          return e || t;
        },
        N = (e) => {
          let { background: t, primaryColor: r, className: l } = e;
          return (0, n.jsxs)("svg", {
            className: l,
            width: "247",
            height: "40",
            viewBox: "11.5 0 147 25",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            children: [
              (0, n.jsxs)("g", {
                clipPath: "url(#clip0_68_426)",
                children: [
                  (0, n.jsx)("rect", {
                    width: "147",
                    height: "25",
                    rx: "7.5",
                    fill: "white",
                  }),
                  (0, n.jsx)("mask", {
                    id: "mask0_68_426",
                    style: { maskType: "luminance" },
                    maskUnits: "userSpaceOnUse",
                    x: "0",
                    y: "-79",
                    width: "147",
                    height: "147",
                    children: (0, n.jsx)("path", {
                      d: "M133.219 -79H13.7813C6.17011 -79 0 -72.8299 0 -65.2187V54.2187C0 61.8299 6.17011 68 13.7813 68H133.219C140.83 68 147 61.8299 147 54.2187V-65.2187C147 -72.8299 140.83 -79 133.219 -79Z",
                      fill: "white",
                    }),
                  }),
                  (0, n.jsxs)("g", {
                    mask: "url(#mask0_68_426)",
                    children: [
                      (0, n.jsx)("path", {
                        d: "M133.219 -79.4365H13.7813C6.17011 -79.4365 0 -73.2664 0 -65.6552V53.7821C0 61.3933 6.17011 67.5635 13.7813 67.5635H133.219C140.83 67.5635 147 61.3933 147 53.7821V-65.6552C147 -73.2664 140.83 -79.4365 133.219 -79.4365Z",
                        fill: r,
                      }),
                      (0, n.jsx)("path", {
                        d: "M260.552 124.882C208.179 177.256 153.495 175.527 97.0818 119.114C70.3294 92.3612 52.8869 58.6247 51.15 30.7016C49.4131 2.77811 62.8021 -26.3135 89.2797 -52.7911C114.884 -78.3957 140.776 -90.3294 166.664 -88.8827C195.46 -87.4371 229.196 -69.9946 257.984 -41.2066C313.816 14.6248 314.672 70.7631 260.552 124.882Z",
                        fill: t,
                        fillOpacity: "0.2",
                      }),
                    ],
                  }),
                  (0, n.jsx)("path", {
                    d: "M183.399 82.3691C159.594 106.175 134.711 105.362 109.014 79.6656C96.8273 67.48 88.8744 52.1203 88.0706 39.4137C87.2668 26.7072 93.3453 13.4764 105.381 1.44082C117.018 -10.1976 128.794 -15.6153 140.574 -14.9446C153.679 -14.2729 169.038 -6.31984 182.151 6.79305C207.583 32.2254 207.999 57.7701 183.399 82.3691Z",
                    fill: t,
                    fillOpacity: "0.4",
                  }),
                ],
              }),
              (0, n.jsx)("defs", {
                children: (0, n.jsx)("clipPath", {
                  id: "clip0_68_426",
                  children: (0, n.jsx)("rect", {
                    width: "147",
                    height: "25",
                    rx: "7.5",
                    fill: "white",
                  }),
                }),
              }),
            ],
          });
        },
        T = p.ZP.a.withConfig({ componentId: "sc-acd02e1-1" })(
          [
            "--tw-ring-opacity:1;--tw-ring-color:",
            ";--tw-shadow-color:",
            ";--tw-shadow:var(--tw-shadow-colored);",
          ],
          (e) => {
            let { ringColor: t } = e;
            return t;
          },
          (e) => {
            let { shadowColor: t } = e;
            return t;
          }
        ),
        I = () => {
          let e = (0, f.C)(a.gh),
            t = (0, f.C)(o.uCB),
            r = S(),
            i = (0, f.C)(d.VU),
            s = (0, f.C)(m.mr),
            p =
              "preview" === e
                ? C.BM
                : (0, c.kr)({
                    flowPublicIdentifier: t,
                    utmSource: "fillout-powered-by",
                    isScheduling: s,
                  }),
            g = i.questionsColor;
          if (r)
            return (0, n.jsxs)(n.Fragment, {
              children: [
                (0, n.jsx)(T, {
                  ringColor: i.borderColor || h().gray[300],
                  shadowColor: i.extremelyFadedPrimaryColor || h().gray[300],
                  href: p,
                  target: "_blank",
                  rel: "noreferrer",
                  className: (0, x.A)(
                    "rounded-[45.02px] flex items-center  shadow-md hover:ring-2  overflow-hidden mb-2 mx-1 ",
                    "pl-1 pr-[14px]",
                    "transition duration-200 ease-in-out ring-opacity-0 hover:ring-opacity-100",
                    "relative",
                    "border ",
                    "mt-2 md:mt-0"
                  ),
                  style: {
                    borderColor: i.borderColor,
                    backgroundColor: i.questionsBackgroundColor,
                  },
                  children: (0, n.jsxs)("div", {
                    className: (0, x.A)(
                      "flex items-center ml-[9px] py-[8px] z-10"
                    ),
                    children: [
                      (0, n.jsx)("div", {
                        className: (0, x.A)(
                          " leading-[12px]  mr-[5px] font-normal",
                          "text-[11px]"
                        ),
                        style: { color: g },
                        children: "Made with",
                      }),
                      (0, n.jsx)("div", {
                        className: "mb-[2px]",
                        children: (0, n.jsx)(l.ds, {
                          textColor: g,
                          scale: r ? 0.5 : 0.6,
                        }),
                      }),
                    ],
                  }),
                }),
                (0, n.jsx)(k, {}),
              ],
            });
          let v = (0, u.nD)(i.primaryColor);
          return (0, n.jsxs)(n.Fragment, {
            children: [
              (0, n.jsxs)(T, {
                ringColor: i.primaryColor,
                shadowColor: i.editorFaintPrimaryColor || h().gray[300],
                href: p,
                target: "_blank",
                rel: "noreferrer",
                className: (0, x.A)(
                  "rounded-[45.02px] flex items-center  shadow-md hover:ring-2  overflow-hidden mb-2 mx-1",
                  "pl-1 pr-5",
                  "transition duration-200 ease-in-out ring-opacity-0 hover:ring-opacity-100",
                  "relative",
                  "border "
                ),
                style: { borderColor: i.primaryColor },
                children: [
                  (0, n.jsxs)("div", {
                    className: (0, x.A)(
                      "flex items-center ml-[9px] py-[8px] z-10"
                    ),
                    children: [
                      (0, n.jsx)("div", {
                        className: (0, x.A)(
                          " leading-[12px]  mr-[10px] font-normal",
                          "text-[11px]"
                        ),
                        style: { color: v },
                        children: "Made with",
                      }),
                      (0, n.jsx)("div", {
                        className: "mb-[2px]",
                        children: (0, n.jsx)(l.ds, {
                          textColor: v,
                          scale: 0.6,
                        }),
                      }),
                    ],
                  }),
                  (0, n.jsx)("div", {
                    className:
                      "absolute top-0 left-0 w-full h-full right-0 bottom-0  ",
                    children: (0, n.jsx)(N, {
                      primaryColor: i.primaryColor,
                      background: i.backgroundColor,
                    }),
                  }),
                ],
              }),
              (0, n.jsx)(k, {}),
            ],
          });
        },
        F = (e) => {
          let {} = e,
            t = (0, f.C)(d.VU);
          return j()
            ? (0, n.jsx)("div", {
                className: (0, x.A)(
                  "flex justify-center items-center lg:pb-0 group bg-transparent z-[9999]",
                  "left" === t.formPosition
                    ? "lg:right-6 flex-row-reverse"
                    : "lg:left-6",
                  "hidden lg:flex lg:fixed lg:bottom-6"
                ),
                children: (0, n.jsx)(I, {}),
              })
            : (0, n.jsx)(n.Fragment, {});
        },
        P = (e) => {
          let {} = e,
            t = j(),
            r = S();
          return t
            ? (0, n.jsx)("div", {
                className: (0, x.A)(
                  "flex justify-center items-center lg:pb-0 group bg-transparent",
                  "lg:hidden",
                  r ? "pt-1 pb-1" : "pt-7"
                ),
                children: (0, n.jsx)(I, {}),
              })
            : (0, n.jsx)(n.Fragment, {});
        };
    },
    386593: function (e, t, r) {
      r.d(t, {
        C: function () {
          return o;
        },
      });
      var n = r(374959),
        l = r(757332),
        i = r(950609);
      let o = () => {
        let e = (0, n.C)(l.Wq8);
        return (0, n.C)(i.rd).filter((t) => e.includes(t));
      };
    },
    790218: function (e, t, r) {
      r.d(t, {
        $k: function () {
          return V;
        },
        S8: function () {
          return E;
        },
        h1: function () {
          return D;
        },
      });
      var n = r(835477),
        l = r(805010),
        i = r(734100),
        o = r(801844),
        a = r(659915),
        s = r(757332),
        d = r(195389),
        c = r(950609),
        u = r(374959),
        m = r(458835),
        f = r(221320),
        p = r(346125),
        g = r(595989),
        h = r(22394),
        v = r(404264),
        x = r(463713),
        C = r(235042),
        y = r(255070),
        b = r(972069),
        w = r(944881),
        j = r(612837),
        k = r(950755),
        S = r(522398),
        N = r(551474),
        T = r(704578),
        I = r(520721),
        F = r(719023);
      let P = (e, t) => {
          let r = (0, C.Gg)(e, t);
          if (!r) return;
          let n = r.startedAt;
          if (n) return (Date.now() - new Date(n).getTime()) / 1e3;
        },
        A = (e, t, r) => {
          var n;
          let l = {
            channel: "sub_form_channel",
            state: "done",
            flowPublicIdentifier: e,
            parentFlowPublicIdentifier: t,
            newRecord: r,
            subformWidgetId:
              null === (n = (0, N.vl)()) || void 0 === n ? void 0 : n[F.x1],
          };
          window.parent.postMessage(JSON.stringify(l), "*");
        },
        _ = (e) => {
          var t, r;
          null === (r = window) ||
            void 0 === r ||
            null === (t = r.parent) ||
            void 0 === t ||
            t.postMessage(
              JSON.stringify({
                channel: "form_channel",
                state: "submitted",
                flowPublicIdentifier: e,
              }),
              "*"
            );
        },
        V = () => {
          let e = (0, h.Qy)(),
            t = (0, u.C)(c.F9),
            r = (0, u.C)(s.Mlc),
            n = (0, u.C)(s.QsL),
            l = (0, u.C)(c.kf),
            i = (0, u.T)(),
            o = (0, u.C)(s.AHN),
            a = (0, u.C)(c.Pq);
          return (d) => {
            let { newModel: u, skipValidations: m } = d;
            if (["form", "native_scheduling"].includes(o.type) && !m) {
              let d = o.template;
              for (let m of (0, v.np)(d).map((e) => e.id)) {
                let v;
                let b = d.widgets[m],
                  w = !1;
                for (let d of h.NB) {
                  var f, g, x, C, y;
                  let c;
                  if (!(0, h.h3)(d, b)) continue;
                  let j =
                    (null === (f = a[o.id]) || void 0 === f
                      ? void 0
                      : f[b.id]) || {};
                  r.includes(m) &&
                    (c = Object.keys(n).find((e) => n[e].includes(m)));
                  let k = !1;
                  if (c) {
                    let e =
                      (null === (y = a[o.id]) || void 0 === y
                        ? void 0
                        : y[c]) || {};
                    k = (0, p.TO)(e, [], b.id);
                  }
                  let S = (0, p.TO)(j, [], b.id) || k,
                    N = u || t;
                  if (
                    !(
                      S ||
                      e(
                        d,
                        null == N
                          ? void 0
                          : null === (x = N[l]) || void 0 === x
                          ? void 0
                          : null === (g = x[m]) || void 0 === g
                          ? void 0
                          : g.value,
                        j[d],
                        j,
                        b.type,
                        null == N
                          ? void 0
                          : null === (C = N[l]) || void 0 === C
                          ? void 0
                          : C[m]
                      ).isValid
                    )
                  ) {
                    (w = !0),
                      console.log(
                        "".concat(d, " validation failed for widget ").concat(m)
                      ),
                      (v = m),
                      c && ((v = c), i((0, s.Ik5)({ sectionWidgetId: c })));
                    break;
                  }
                }
                if (w)
                  return (
                    i((0, c.D$)({ attemptedTransition: !0 })),
                    { firstInvalidWidgetName: v }
                  );
              }
            }
            return { firstInvalidWidgetName: void 0 };
          };
        },
        E = () => {
          var e;
          let t = (0, u.C)(c.F9),
            r = (0, g.hv)(),
            p = (0, u.C)(s.AHN),
            h = (0, u.C)(k.IA),
            v = (0, u.C)(s.Iqs);
          (0, u.C)(s.k_j);
          let C =
              (0, u.C)(s.Uzd) ||
              (null === (e = (0, N.vl)()) || void 0 === e ? void 0 : e[F.c_]),
            E = !!C,
            D = (0, u.C)(c.nx),
            L = (0, u.C)(d.AT),
            R = (0, u.C)(s.uCB),
            z = (0, u.C)(k.Jn),
            B = (0, y.hU)(),
            { scheduleEvent: U } = (0, j.r)(),
            M = V(),
            Z = (0, u.C)(c.gh),
            O = (0, u.C)(c.hU),
            q = (0, u.C)(k.te),
            W = (0, u.C)(c.Bp),
            G = (0, u.T)(),
            { t: H } = (0, x.T)();
          return async (e) => {
            var s, d, u, g, x, y, j, k, V, Q;
            let {
                skipValidations: Y,
                newModel: $,
                dontProceedToEndingPages: J,
                sequenceNumberOverride: X,
              } = e,
              K = $ || t,
              ee =
                (null === (s = K.stepHistory) || void 0 === s
                  ? void 0
                  : s.path) || [];
            if (!R || !D || "edit" === Z) return {};
            let { firstInvalidWidgetName: et } = M({
              skipValidations: Y,
              newModel: $,
            });
            if (et) return { firstInvalidWidgetName: et };
            if ((null == r ? void 0 : r.value) && !r.isVerified && !Y) {
              try {
                let { token: e } = await (0, T.UX)(
                  q,
                  "/v1/flow/userVerification/"
                    .concat(R, "/send?mode=")
                    .concat(Z),
                  "POST",
                  (0, n._)(
                    { value: r.value, type: r.type, submissionId: W },
                    "email" === r.type && {
                      emailSubject: H("Your verification code"),
                      emailBody: H(
                        "Your verification pin is valid for one-time use and expires in 30 minutes. Do not forward or share this email."
                      ),
                    }
                  )
                );
                G((0, c.nb)({ token: e, isOpen: !0 }));
              } catch (e) {
                (0, m.QZ)(e.message);
              }
              return {};
            }
            try {
              let e = (0, i.computeNextStep)(L, p.id, K),
                t = L.steps[e];
              if (!t)
                return (
                  (0, m.je)(
                    "Could not find next step. Try setting one in page logic"
                  ),
                  {}
                );
              let r = (null == t ? void 0 : t.type) === "ending";
              if (J && r) return {};
              let s = (X || O || 0) + 1;
              if (r) {
                let t = ee.find((e) => {
                  var t;
                  return (
                    (null === (t = L.steps[e]) || void 0 === t
                      ? void 0
                      : t.type) === "native_scheduling"
                  );
                });
                if (t) {
                  let e = K[t],
                    r =
                      null === (y = L.steps[t]) || void 0 === y
                        ? void 0
                        : y.template;
                  if (
                    (null == r ? void 0 : r.bookEventTiming) ===
                      "on_form_submission" &&
                    (null == e ? void 0 : e.eventStartTime)
                  ) {
                    let o = (0, i.evaluateGenericObject)(r, K, {
                        timezone: (0, I.v)(),
                        language:
                          null === (j = L.settings) || void 0 === j
                            ? void 0
                            : j.language,
                      }),
                      { canContinue: s, newSchedulingModel: d } = await U(
                        t,
                        e,
                        o
                      );
                    if (d) {
                      (K = (0, l._)((0, n._)({}, K), { [t]: d })),
                        G(
                          (0, c.hS)({
                            stepId: t,
                            newModel: d,
                            flowPublicIdentifier: R,
                            mode: Z,
                          })
                        );
                      let { hasChanged: e, newCalculationsModel: r } = (0,
                      a.UI)(
                        K,
                        L.calculations,
                        null === (k = L.settings) || void 0 === k
                          ? void 0
                          : k.language
                      );
                      e && (K.calculations = r);
                    }
                    if (!s) return { bookingFailed: !0 };
                  }
                }
                let r = await B({
                  mode: Z,
                  flowTemplate: L,
                  currentStepId: p.id,
                  model: K,
                  sessionSequenceNumber: s,
                  agentLocation: q,
                  timeToCompleteInSeconds: P(Z, R),
                });
                (0, o.z)(R);
                try {
                  _(R);
                } catch (e) {}
                let m = {
                  type: "form_submit",
                  embedId: (0, S.Fw)(),
                  submissionUuid: W,
                };
                null === (d = window.parent) ||
                  void 0 === d ||
                  d.postMessage(m, "*");
                let b = null == r ? void 0 : r.newModel;
                if (
                  b &&
                  (null === (u = (0, N.vl)()) || void 0 === u
                    ? void 0
                    : u[F.b4]) === "true"
                )
                  A(
                    R,
                    C,
                    (0, n._)(
                      {
                        [i.UNIQUE_SUBMISSION_PICKER_ID_KEY]:
                          null == b
                            ? void 0
                            : null === (V = b.globals) || void 0 === V
                            ? void 0
                            : V.submissionId,
                      },
                      b
                    )
                  );
                else if (b && v) {
                  let e = v.activeIntegration.writeQuery.id,
                    t =
                      e &&
                      (null === (Q = b[e]) || void 0 === Q ? void 0 : Q.data);
                  E && t && A(R, C, t);
                }
                let T = (0, i.evaluateGenericObject)(
                  null === (g = L.steps[e]) || void 0 === g
                    ? void 0
                    : g.template,
                  K,
                  {
                    timezone: (0, I.v)(),
                    language:
                      null === (x = L.settings) || void 0 === x
                        ? void 0
                        : x.language,
                  }
                );
                if (
                  ("redirect" === T.type || "new_form" === T.type) &&
                  (h && (0, f.C)(L, R, e, Z, ee.length),
                  (0, w.t)({
                    evaluatedTemplate: T,
                    flowPublicIdentifier: R,
                    mode: Z,
                  }))
                )
                  return { isRedirecting: !0 };
              } else
                (async () => {
                  try {
                    if (z) return;
                    await B({
                      mode: Z,
                      flowTemplate: L,
                      currentStepId: p.id,
                      model: K,
                      sessionSequenceNumber: s,
                      agentLocation: q,
                    });
                  } catch (e) {
                    console.error(e);
                  }
                })();
              G(
                (0, c.Rp)({
                  mode: Z,
                  sequenceNumber: s,
                  flowPublicIdentifier: R,
                })
              ),
                G((0, c.YV)({ transition: { stepId: e, isEnding: r } })),
                h && (0, f.C)(L, R, e, Z, ee.length),
                G((0, c.D$)({ attemptedTransition: !1 }));
            } catch (t) {
              let e = t.message;
              if (!e) return {};
              b.dI.includes(e)
                ? (0, m.je)(
                    "Oops! Network connection error, please try again or refresh the page.",
                    { position: "top-center", duration: 1e4 }
                  )
                : (0, m.je)(e, { position: "top-center", duration: 1e4 });
            }
            return {};
          };
        },
        D = () => {
          let e = (0, u.C)(c.F9),
            t = (0, u.C)(c.kf),
            r = (0, u.C)(s.Nad),
            i = (0, u.C)(s.VyW),
            o = E();
          return async (s) => {
            let { widgetId: d, newValue: c } = s;
            if (!t) return;
            let u = (0, l._)((0, n._)({}, e), {
              [t]: (0, l._)((0, n._)({}, e[t]), { [d]: { value: c } }),
            });
            if (r && Object.keys(r).length > 0) {
              let { hasChanged: e, newCalculationsModel: t } = (0, a.UI)(
                u,
                r,
                i
              );
              e && (u.calculations = t);
            }
            await o({ newModel: u });
          };
        };
    },
    652694: function (e, t, r) {
      r.d(t, {
        g: function () {
          return n.Z;
        },
      });
      var n = r(743447);
    },
    800240: function (e, t, r) {
      r.d(t, {
        U: function () {
          return n.Z;
        },
      });
      var n = r(27259);
    },
    636680: function (e, t, r) {
      r.d(t, {
        d: function () {
          return n.Z;
        },
      });
      var n = r(293321);
    },
  },
]);
