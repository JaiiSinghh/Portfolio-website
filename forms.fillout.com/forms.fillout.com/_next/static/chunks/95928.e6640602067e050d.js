"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [95928],
  {
    695928: function (e, t, r) {
      r.r(t),
        r.d(t, {
          default: function () {
            return Z;
          },
        });
      var o = r(835477),
        i = r(805010),
        s = r(824246),
        l = r(485495),
        a = r(544098),
        n = r(727124),
        c = r.n(n),
        d = r(950755),
        u = r(757332),
        h = r(950609),
        m = r(738858),
        p = r(734100),
        x = r(374959),
        f = r(156141),
        y = r.n(f),
        g = r(827378),
        C = r(871866),
        b = r.n(C),
        k = r(750033),
        v = r(569363),
        T = r(195389),
        w = r(898626),
        j = r(478113),
        S = r(719023),
        _ = r(905362),
        N = r(39997),
        z = r(660790);
      let P = N.ZP.button.withConfig({ componentId: "sc-70eea786-0" })(
          [
            "&:hover{--tw-ring-color:",
            " !important;border-color:",
            " !important;}",
          ],
          (e) => e.hoverTextColor,
          (e) => e.hoverTextColor
        ),
        W = () => {
          let e = (0, x.C)(d.Ie),
            t = (0, x.C)(m.eD),
            r = "live" === (0, x.C)(h.gh),
            o = (0, x.C)(h.gh);
          (0, x.C)(u.H7w);
          let i = (0, x.C)(m.VU),
            l = (0, x.C)(u.uCB),
            a = !(0, _.$X)(
              Object.values(w.tS),
              i.questionsBackgroundColor,
              1.5
            ),
            n = (0, x.C)(T.TH),
            c = (0, x.T)();
          return (0, s.jsx)("div", {
            className: "flex justify-center mt-5",
            children: (0, s.jsx)(j.Z, {
              title:
                r || e || t
                  ? void 0
                  : (0, s.jsxs)(s.Fragment, {
                      children: [
                        (0, s.jsx)("span", {
                          className:
                            "underline cursor-pointer text-blue-100 hover:text-blue-200",
                          onClick: () => {
                            c(
                              (0, z.WK)({
                                isOpen: !0,
                                viewingBillingPlan: "starter",
                                upgradeReason:
                                  "Custom ending pages are available on the starter plan and above",
                                upgradeReasonSource:
                                  "Custom ending pages only available starting on the pro plan",
                              })
                            );
                          },
                          children: "Upgrade your plan",
                        }),
                        " ",
                        "to customize the ending page.",
                      ],
                    }),
              placement: "left",
              children: (0, s.jsxs)(P, {
                hoverTextColor: i.primaryColor,
                className: (0, v.A)(
                  "flex rounded-full shadow-md cursor-pointer pl-4 pr-5 py-2  items-center",
                  i.isDark ? "shadow-white/10" : "shadow-gray/10",
                  "edit" !== o &&
                    "hover:ring-2 transition duration-200 ease-in-out ring-opacity-0 hover:ring-opacity-100"
                ),
                onClick: () => {
                  "live" === o
                    ? window.open(
                        (0, k.kr)({
                          flowPublicIdentifier: l,
                          utmSource: "fillout-ending",
                          isScheduling: n,
                        }),
                        "_blank"
                      )
                    : "preview" === o &&
                      window.open(
                        "".concat(S.BM).concat(n ? "/scheduling" : ""),
                        "_blank"
                      );
                },
                style: {
                  background: a ? b().gray[900] : i.inputBackgroundColor,
                  border: a ? void 0 : "0.5px solid ".concat(i.borderColor),
                  direction: "ltr",
                },
                children: [
                  (0, s.jsx)("div", {
                    className: "flex font-medium mr-[6px]",
                    style: { color: a ? b().white : i.questionsColor },
                    children: "Make your own",
                  }),
                  (0, s.jsx)(w.ds, {
                    textColor: a ? b().white : i.questionsColor,
                    scale: 0.65,
                    className: "mb-[3px] ",
                  }),
                ],
              }),
            }),
          });
        };
      var D = r(526306),
        A = r(700291),
        B = r(463713);
      let F = () => {
        let e = (0, x.C)(m.VU),
          t = (0, x.C)(T.AT),
          r = (0, x.C)(D.F9),
          [l, a] = (0, g.useState)({ score: 0, maxScore: 0 }),
          { t: n } = (0, B.T)();
        return (
          (0, g.useEffect)(() => {
            if (!t) return;
            let { score: e, maxScore: o } = (0, A.ri)(r, t);
            (l.score !== e || l.maxScore !== o) && a({ score: e, maxScore: o });
          }, [t, r, l]),
          (0, s.jsxs)("div", {
            className: "mb-1 flex items-center justify-center",
            style: (0, i._)((0, o._)({}, e.formElementSizes.h1Size), {
              fontWeight: 700,
              textAlign: "center",
            }),
            children: [
              n("You scored"),
              (0, s.jsx)("span", {
                className: " rounded-md px-2 py-1 ml-4",
                style: (0, i._)(
                  (0, o._)(
                    { background: e.primaryColor },
                    e.formElementSizes.h2Size
                  ),
                  { fontWeight: 700 }
                ),
                children: (0, s.jsxs)("span", {
                  style: { color: e.questionsBackgroundColor },
                  children: [l.score, "/", l.maxScore],
                }),
              }),
            ],
          })
        );
      };
      var L = r(452054),
        q = r(455426),
        E = r(487845),
        I = r(974681),
        V = () => {
          var e;
          let t;
          let r = (0, x.C)(m.VU),
            l = (0, x.C)(T.AT),
            {
              checkoutModel: a,
              checkoutStepId: n,
              checkoutStepIds: c,
            } = (0, x.C)(T.dH),
            d = (0, x.C)(h.gh),
            f = (0, x.C)(h.F9),
            y =
              null === (e = l.steps[n || c[0]]) || void 0 === e
                ? void 0
                : e.template,
            C = (0, x.C)(u.VyW),
            k = (0, x.C)(u.Ajl),
            w = (0, x.C)(u.nbF),
            j = (0, g.useMemo)(
              () =>
                (0, I.SB)(y, n || c[0], f, {
                  translations: w,
                  currentLanguage: k,
                  defaultLanguage: C,
                }),
              [y, f, C, k, w, n, c]
            ),
            S = (0, p.isNearWhite)(r.questionsBackgroundColor)
              ? b().gray[50]
              : r.inputBackgroundColor,
            _ =
              "one_time" === j.type
                ? j.oneTimeProducts
                : "pay_what_you_want" === j.type
                ? j.payWhatYouWantProducts
                : j.subscriptionProducts;
          _ && _.length > 0 && (t = _[0]);
          let N =
            "subscription" === j.type &&
            j.freeTrial &&
            "number" == typeof j.freeTrialDays
              ? j.freeTrialDays
              : void 0;
          if (
            !t ||
            ((null == a ? void 0 : a.status) !== "succeeded" &&
              (null == a ? void 0 : a.status) !== "succeeded_free" &&
              "edit" !== d)
          )
            return null;
          let z = t.price;
          return (0, s.jsx)("div", {
            className: " shadow-sm rounded-lg border sm:mx-6 mt-7",
            style: { background: S, borderColor: r.extremelyFadedAnswersColor },
            children: (0, s.jsxs)("div", {
              className: (0, v.A)(
                "flex flex-col  h-full px-8 py-6",
                "min-w-[280px]"
              ),
              style: { borderColor: r.borderColor },
              children: [
                (0, s.jsx)("div", {
                  className: "mb-4",
                  style: (0, i._)(
                    (0, o._)(
                      { color: r.questionsColor },
                      r.formElementSizes.h3Size
                    ),
                    { fontWeight: 600 }
                  ),
                  children: "Payment receipt",
                }),
                (0, s.jsx)(E.Z, {
                  setPayWhatYouWantChosenAmount: (e) => {},
                  payWhatYouWantProducts: j.payWhatYouWantProducts,
                  hasPaid: !0,
                  discountPrefill:
                    "string" == typeof j.discountPrefill
                      ? j.discountPrefill
                      : "",
                  currency: null == t ? void 0 : t.currency,
                  allowDiscounts:
                    j.allowDiscounts && "pay_what_you_want" !== j.type,
                  type: j.type,
                  subscriptionProducts: j.subscriptionProducts,
                  oneTimeProducts: j.oneTimeProducts,
                  subtotal: z,
                  total:
                    "edit" === d && "pay_what_you_want" !== j.type
                      ? z
                      : (null == a ? void 0 : a.totalAmount) || 0,
                  freeTrialDays: N,
                  setDiscountCode: () => {},
                  discountCode: null == a ? void 0 : a.discount,
                  isReceipt: !0,
                }),
              ],
            }),
          });
        };
      let M = {
          toolbarModule: [
            ["bold", "italic", "underline"],
            [{ color: l.i }],
            ["link"],
          ],
          toolbarOptions: ["bold", "italic", "underline", "color", "link"],
        },
        O = (e) => {
          let { color: t } = e;
          return (0, s.jsx)("svg", {
            width: "48",
            height: "48",
            viewBox: "0 0 48 48",
            children: (0, s.jsx)("g", {
              transform: "translate(12,13)",
              children: (0, s.jsx)("g", {
                className: "check-mark-container",
                style: {
                  opacity: "0",
                  animation: "groupFadeIn 0.2s ease-out forwards",
                },
                children: (0, s.jsx)("path", {
                  fill: "none",
                  stroke: t,
                  strokeWidth: "4",
                  strokeLinecap: "round",
                  d: "M20 6L9 17L4 12",
                  strokeLinejoin: "round",
                  strokeDasharray: "28 28",
                  className: "check-mark",
                  strokeDashoffset: "-28",
                  style: {
                    animation: "drawCheck 0.5s ease-out forwards",
                    animationDelay: "0.2s",
                  },
                }),
              }),
            }),
          });
        },
        U = N.ZP.div.withConfig({ componentId: "sc-5a956924-0" })([
          "@keyframes drawCheck{from{stroke-dashoffset:-28;}to{stroke-dashoffset:0;}}@keyframes drawCircle{from{stroke-dashoffset:160;}to{stroke-dashoffset:0;}}@keyframes groupFadeIn{from{opacity:0;}to{opacity:1;}}.check-mark-container{opacity:0;}.check-mark{stroke-dasharray:40;stroke-dashoffset:40;}.check-circle{stroke-dasharray:160;stroke-dashoffset:160;}",
        ]);
      var Z = (e) => {
        let { evaluatedTemplate: t, unevaluatedTemplate: r, widgetId: l } = e,
          n = (0, x.C)(m.VU),
          f = (0, x.C)(h.kf),
          C = (0, x.T)(),
          w = (0, x.C)(T.TH),
          j = (0, x.C)(T.oU),
          S = (e, t) => {
            f && C((0, u.R2j)({ value: e, widgetId: l, id: t, stepId: f }));
          },
          { useDeprecatedTitleText: _, useDeprecatedSubtitleText: N } = (0,
          g.useMemo)(
            () => ({
              useDeprecatedTitleText:
                !!r.titleText &&
                !!t.titleText &&
                y()(r.richTitleText, (0, q.L)().richTitleText),
              useDeprecatedSubtitleText:
                !!r.subtitleText &&
                !!t.subtitleText &&
                y()(r.richSubtitleText, (0, q.L)().richSubtitleText),
            }),
            [
              t.titleText,
              t.subtitleText,
              r.richTitleText,
              r.richSubtitleText,
              r.subtitleText,
              r.titleText,
            ]
          ),
          z = _ ? t.titleText : t.richTitleText,
          P = N ? t.subtitleText : t.richSubtitleText,
          D = (0, x.C)(u.H7w);
        "Made with Fillout, the easy way to make stunning forms" === P &&
          D &&
          (P = "Made with Fillout, the easy way to make interactive quizzes");
        let A = _
            ? (0, p.getInitialPickerStringValueStr)(r.titleText)
            : r.richTitleText,
          B = N
            ? (0, p.getInitialPickerStringValueStr)(r.subtitleText)
            : r.richSubtitleText,
          E = (0, x.C)(d.Vg),
          I = (0, x.C)(d.Ki),
          { hideEndingBranding: Z } = (0, k.fw)(),
          H = E && t.hideBranding;
        return (0, s.jsxs)("div", {
          className: "flex flex-col",
          "data-cy": "thank-you-widget",
          children: [
            !t.hideIcon &&
              (0, s.jsx)("div", {
                className: "flex justify-center mb-3",
                children: (0, s.jsx)(U, {
                  className: "flex justify-center rounded-full  items-center",
                  style: {
                    background: c()(n.primaryColor).alpha(0.1).hsl().string(),
                  },
                  children: (0, s.jsx)(O, { color: n.primaryColor }),
                }),
              }),
            (0, s.jsxs)("div", {
              className: "flex flex-col",
              children: [
                (0, s.jsx)("div", {
                  className: (0, v.A)("large" === n.formSizing && "mt-[3px]"),
                  style: { color: n.questionsColor || b().gray[900] },
                  children:
                    D && t.showQuizScore
                      ? (0, s.jsx)(F, {})
                      : (0, s.jsx)(a.ZP, {
                          evaluatedLabel: z,
                          unevaluatedLabel: A,
                          customToolbar: M,
                          defaultBold: !0,
                          placeholder: (e) => {
                            let { isFocused: t } = e;
                            return (0, s.jsx)("span", {
                              className:
                                "whitespace-nowrap justify-center items-center flex italic",
                              style: {
                                color: c()(n.questionsColor)
                                  .fade(t ? 0.8 : 0.4)
                                  .string(),
                              },
                              children: "Type here",
                            });
                          },
                          onChange: (e) => {
                            S(e, "richTitleText");
                          },
                          textAlign: "center",
                          textSizingOverride: {
                            pSize: (0, i._)(
                              (0, o._)({}, n.formElementSizes.h1Size),
                              { fontWeight: 700 }
                            ),
                          },
                        }),
                }),
                (0, s.jsx)("div", {
                  style: { color: n.slightlyFadedQuestionsColor },
                  className: (0, v.A)(
                    "small" === n.formSizing && "mt-[3px]",
                    "medium" === n.formSizing && "mt-[6px] mb-[1px]",
                    "large" === n.formSizing && "mt-[9px] mb-[5px]"
                  ),
                  children: (0, s.jsx)(a.ZP, {
                    evaluatedLabel: P,
                    unevaluatedLabel: B,
                    defaultColorOverride: n.slightlyFadedQuestionsColor,
                    customToolbar: M,
                    placeholder: (e) => {
                      let { isFocused: t } = e;
                      return (0, s.jsx)("span", {
                        className:
                          "whitespace-nowrap justify-center items-center flex italic",
                        style: {
                          color: c()(n.questionsColor)
                            .fade(t ? 0.8 : 0.4)
                            .string(),
                        },
                        children: "Subtitle (optional)",
                      });
                    },
                    onChange: (e) => {
                      S(e, "richSubtitleText");
                    },
                    textAlign: "center",
                    textSizingOverride: { pSize: n.formElementSizes.pSize },
                  }),
                }),
              ],
            }),
            w && t.showSchedulingDetails && (0, s.jsx)(L.V, {}),
            j && t.showCheckoutDetails && (0, s.jsx)(V, {}),
            !H && !Z && I && (0, s.jsx)(W, {}),
          ],
        });
      };
    },
  },
]);
