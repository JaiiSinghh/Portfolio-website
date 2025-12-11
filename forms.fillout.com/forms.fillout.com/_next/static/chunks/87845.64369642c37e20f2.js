"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [87845],
  {
    487845: function (e, l, t) {
      var s = t(835477),
        o = t(805010),
        n = t(824246),
        r = t(987991),
        i = t(573787),
        a = t(313271),
        c = t(750329),
        d = t(747075),
        u = t(950755),
        m = t(757332),
        x = t(950609),
        h = t(738858),
        b = t(734100),
        f = t(374959),
        y = t(827378),
        g = t(871866),
        p = t.n(g),
        v = t(458835),
        j = t(569363),
        C = t(704578),
        N = t(404085),
        w = t(841956),
        _ = t(905362),
        k = t(443217),
        I = t(629861),
        F = t(463713);
      let S = (e) => {
        let {
            amount: l,
            setAmount: t,
            maybePayWhatYouWantProduct: r,
            currency: i,
          } = e,
          [a, d] = (0, y.useState)(null),
          [u, m] = (0, y.useState)(l),
          b = "edit" === (0, f.C)(x.gh),
          g =
            r.hasSuggestedAmount && r.suggestedAmount
              ? r.suggestedAmount
              : void 0;
        (0, y.useEffect)(() => {
          b &&
            (g && "number" == typeof g
              ? u !== g && m(g)
              : !r.hasSuggestedAmount && u && m(null));
        }, [b, m, g, u, r.hasSuggestedAmount]);
        let p = r.hasLimits && r.min ? r.min : 0,
          v = (0, f.C)(h.VU),
          j = r.hasLimits && r.max ? r.max : 1e4,
          C = (e) => {
            m(e),
              null == e && (e = 0),
              e > j
                ? (d(
                    "The maximum amount is ".concat(
                      (0, N.T)(j, i, void 0, void 0, !0),
                      "."
                    )
                  ),
                  t(j))
                : e >= p
                ? (t(e), d(null))
                : d(
                    "The minimum amount is ".concat(
                      (0, N.T)(p, i, void 0, void 0, !0),
                      "."
                    )
                  );
          };
        return (0, n.jsx)(n.Fragment, {
          children: (0, n.jsxs)(I.Z, {
            label: "Choose amount",
            leftLabelClassName: "mt-2 !font-normal",
            color: v.slightlyFadedQuestionsColor,
            children: [
              (0, n.jsxs)(c.Fx, {
                className: "w-full flex items-center",
                activeTheme: (0, o._)((0, s._)({}, v), {
                  formSizing: "large",
                  formElementSizes: (0, _.YJ)(w.lk.large.desktop),
                }),
                children: [
                  (0, n.jsx)(k.Z, {
                    autoFocus: !0,
                    placeholder: "Enter amount",
                    classID: "",
                    onChange: (e) => C(e),
                    value: u,
                    type: "number",
                    min: p,
                    max: j,
                    onBlur: () => {
                      let e = null == u ? 0 : u;
                      e < p ? (t(p), m(p)) : e > j && (t(j), m(j));
                    },
                    onFocus: (e) => {
                      e.target.select();
                    },
                  }),
                  (0, n.jsx)("div", {
                    className: "ml-2 flex-grow flex-shrink-0",
                    children: i,
                  }),
                ],
              }),
              a &&
                (0, n.jsx)("div", {
                  style: { color: v.errorColor },
                  className: "mt-2",
                  children: a,
                }),
            ],
          }),
        });
      };
      l.Z = (e) => {
        let l,
          {
            allowDiscounts: t,
            hasPaid: g,
            freeTrialDays: k,
            oneTimeProducts: I,
            subscriptionProducts: T,
            type: D,
            subtotal: A,
            total: E,
            currency: q,
            discountCode: z,
            setDiscountCode: U,
            discountPrefill: Z,
            payWhatYouWantProducts: B,
            setPayWhatYouWantChosenAmount: P,
            isReceipt: L,
          } = e,
          M = "one_time" === D ? I : "pay_what_you_want" === D ? B : T,
          O = (0, f.T)(),
          Q = (0, f.C)(h.VU),
          [Y, W] = (0, y.useState)(!1),
          [J, V] = (0, y.useState)(null),
          { t: X } = (0, F.T)(),
          G = !!z;
        (0, y.useEffect)(() => {
          U(void 0);
        }, [D, A]);
        let H = (0, b.isNearWhite)(Q.questionsBackgroundColor)
            ? p().gray[50]
            : Q.inputBackgroundColor,
          [K, R] = (0, y.useState)(""),
          $ = !t && 1 === M.length;
        M.length > 0 && (l = M[0]);
        let ee = (0, f.C)(x.gh),
          el = (0, f.C)(m.uCB),
          et = (0, f.C)(x.kf),
          es = (0, f.C)(u.te),
          eo = (0, y.useCallback)(
            async (e) => {
              W(!0);
              try {
                let l = await (0, C.UX)(
                  es,
                  "/v1/flow/".concat(el, "/validateDiscountCode"),
                  "POST",
                  (0, o._)((0, s._)({}, e), { mode: ee })
                );
                l &&
                  (U({
                    code: l.code,
                    amount: l.discountAmount,
                    id: l.id,
                    discountDuration: l.discountDuration,
                    discountDurationInMonths: l.discountDurationInMonths,
                  }),
                  R(""),
                  V(null));
              } catch (e) {
                V(e.message);
              }
              W(!1);
            },
            [es, el, ee, U]
          ),
          [en, er] = (0, y.useState)(!1);
        if (
          ((0, y.useEffect)(() => {
            en ||
              K ||
              !Z ||
              !t ||
              G ||
              L ||
              (er(!0), R(Z), eo({ stepId: et, discountCode: Z, amount: A }));
          }, [K, Z, t, G, R, et, A, eo, en, er, L]),
          !l)
        )
          return (0, n.jsx)(n.Fragment, {});
        if (!et) return (0, n.jsx)(n.Fragment, { children: " " });
        let ei = "subscription" === D ? T[0] : void 0,
          ea = "pay_what_you_want" === D ? B[0] : void 0,
          ec = "pay_what_you_want" === D ? E : l.price,
          ed = (0, N.T)(
            ec,
            q,
            null == ei ? void 0 : ei.billingInterval,
            null == ei ? void 0 : ei.billingIntervalCount
          ),
          eu = (0, N.T)(
            E,
            q,
            null == ei ? void 0 : ei.billingInterval,
            null == ei ? void 0 : ei.billingIntervalCount,
            !0
          ),
          em =
            null == k
              ? eu
              : ""
                  .concat((0, N.T)(0, q, void 0, void 0), " ")
                  .concat(L ? "paid" : "due", " today"),
          ex = z
            ? (0, N.T)(
                z.amount,
                q,
                null == ei ? void 0 : ei.billingInterval,
                null == ei ? void 0 : ei.billingIntervalCount,
                !0,
                z.discountDuration
              )
            : "",
          eh =
            (null == z ? void 0 : z.discountDuration) === "forever"
              ? ""
              : (null == z ? void 0 : z.discountDuration) === "once"
              ? "(One time)"
              : (null == z ? void 0 : z.discountDurationInMonths)
              ? "(".concat(
                  null == z ? void 0 : z.discountDurationInMonths,
                  " months)"
                )
              : "";
        return (0, n.jsx)(n.Fragment, {
          children: (0, n.jsxs)("section", {
            "aria-labelledby": "summary-heading",
            className: " flex-col flex border shadow rounded-lg",
            style: { background: H, borderColor: Q.extremelyFadedAnswersColor },
            children: [
              (0, n.jsx)("h2", {
                id: "summary-heading",
                className: "sr-only",
                children: "Order summary",
              }),
              (0, n.jsxs)("div", {
                className: "relative group ",
                children: [
                  "edit" === ee &&
                    !L &&
                    (0, n.jsxs)("div", {
                      className: (0, j.A)(
                        "absolute h-full justify-center items-center text-white font-medium text-sm group-hover:underline text-center hidden group-hover:!flex bg-gray-700/50 py-2 z-[21] !cursor-pointer top-0 bottom-0 left-0  right-0 "
                      ),
                      onClick: (e) => {
                        O((0, d.tr)({ productId: null == l ? void 0 : l.id })),
                          e.stopPropagation();
                      },
                      children: [
                        (0, n.jsx)("span", {
                          className: "mr-1",
                          children: (0, n.jsx)(r.s, { className: "h-4 w-4" }),
                        }),
                        "Edit product",
                      ],
                    }),
                  (0, n.jsx)("ul", {
                    role: "list",
                    className:
                      " divide-y divide-gray-200 overflow-y-auto px-6 ",
                    children: (0, n.jsxs)(
                      "li",
                      {
                        className: (0, j.A)(
                          "flex py-6 pt-3 mt-3 pb-2 group",
                          $ && "flex-col items-center"
                        ),
                        children: [
                          l.imageUrl &&
                            (0, n.jsx)("img", {
                              src: l.imageUrl,
                              alt: "Image of ".concat(l.title),
                              className: (0, j.A)(
                                "flex-none rounded-md  object-cover object-center",
                                $ ? "h-32 w-32 mb-10" : "h-20 w-20 mr-6"
                              ),
                            }),
                          (0, n.jsx)("div", {
                            className: "flex flex-col justify-between w-full",
                            children: (0, n.jsxs)("div", {
                              className: "text-sm font-medium ",
                              children: [
                                (0, n.jsx)("h3", {
                                  style: { color: Q.questionsColor },
                                  className: "pb-0 mb-0",
                                  children: l.title || "Your product here",
                                }),
                                l.description &&
                                  (0, n.jsx)("p", {
                                    className: "pb-0 mb-0 pt-[2px]",
                                    style: {
                                      color: Q.slightlyFadedQuestionsColor,
                                    },
                                    children: l.description,
                                  }),
                                "pay_what_you_want" === D && !L && P && ea
                                  ? (0, n.jsx)(S, {
                                      amount: E,
                                      setAmount: P,
                                      maybePayWhatYouWantProduct: ea,
                                      currency: q,
                                    })
                                  : (0, n.jsx)("p", {
                                      className: "pb-0 mb-0 mt-2",
                                      style: { color: Q.questionsColor },
                                      children:
                                        null == k
                                          ? ed
                                          : ""
                                              .concat(k, " ")
                                              .concat(
                                                (0, v._6)("day", k),
                                                " free"
                                              ),
                                    }),
                              ],
                            }),
                          }),
                        ],
                      },
                      l.id
                    ),
                  }),
                ],
              }),
              (0, n.jsxs)("div", {
                className: (0, j.A)(
                  "sticky bottom-0 flex-none p-6",
                  !L && "border-t"
                ),
                style: { borderColor: Q.borderColor },
                children: [
                  t
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          !L &&
                            (0, n.jsx)("form", {
                              onSubmit: (e) => e.preventDefault(),
                              children: (0, n.jsxs)("div", {
                                className: "mt-1 flex space-x-4 mb-8",
                                children: [
                                  (0, n.jsx)(c.Fx, {
                                    activeTheme: (0, o._)((0, s._)({}, Q), {
                                      formSizing: "small",
                                      formElementSizes: (0, _.YJ)(
                                        w.lk.small.desktop
                                      ),
                                    }),
                                    className: "w-full",
                                    children: (0, n.jsx)(a.Z, {
                                      disabled: g,
                                      placeholder: "Discount code",
                                      classID: "",
                                      onChange: (e) => {
                                        J && V(null), R(e);
                                      },
                                      value: K,
                                    }),
                                  }),
                                  (0, n.jsx)(i.g8, {
                                    sizingOverride: "small",
                                    labelClassName: "!text-sm",
                                    disabled: g,
                                    className: "whitespace-nowrap -mr-2",
                                    alignment: "left",
                                    text: "Apply",
                                    isLoading: Y,
                                    backgroundColor: Q.inputBackgroundColor,
                                    style: {
                                      borderColor: Q.borderColor,
                                      color: Q.answersColor,
                                    },
                                    onClick: async () => {
                                      eo({
                                        stepId: et,
                                        discountCode: K,
                                        amount: A,
                                      });
                                    },
                                  }),
                                ],
                              }),
                            }),
                          J &&
                            (0, n.jsx)("div", {
                              style: { color: Q.errorColor },
                              className: "mt-2",
                              children: J,
                            }),
                          (0, n.jsxs)("dl", {
                            className: "space-y-6 text-sm font-medium",
                            style: { color: Q.slightlyFadedQuestionsColor },
                            children: [
                              (0, n.jsxs)(n.Fragment, {
                                children: [
                                  (0, n.jsxs)("div", {
                                    className: "flex justify-between",
                                    children: [
                                      (0, n.jsx)("dt", {
                                        children: "Subtotal",
                                      }),
                                      (0, n.jsx)("dd", {
                                        className: "mb-0 pb-0",
                                        style: { color: Q.questionsColor },
                                        children: (0, N.T)(
                                          A,
                                          q,
                                          null == ei
                                            ? void 0
                                            : ei.billingInterval,
                                          null == ei
                                            ? void 0
                                            : ei.billingIntervalCount,
                                          !0
                                        ),
                                      }),
                                    ],
                                  }),
                                  z &&
                                    (0, n.jsxs)("div", {
                                      children: [
                                        (0, n.jsxs)("div", {
                                          className:
                                            "flex justify-between items-center",
                                          children: [
                                            (0, n.jsxs)("dt", {
                                              className: "flex items-center",
                                              children: [
                                                (0, n.jsx)("div", {
                                                  className:
                                                    "flex flex-col w-fit",
                                                  children: "Discount",
                                                }),
                                                (0, n.jsxs)("span", {
                                                  className:
                                                    "ml-2 rounded-full  px-2 py-0.5 text-xs tracking-wide   flex items-center",
                                                  style: {
                                                    color: Q.primaryColor,
                                                    background:
                                                      Q.extremelyFadedPrimaryColor,
                                                  },
                                                  children: [
                                                    z.code,
                                                    (0, n.jsx)("div", {
                                                      className:
                                                        "hover:opacity-60 cursor-pointer transition-opacity duration-200 ease-in-out",
                                                      onClick: () => {
                                                        U(void 0);
                                                      },
                                                      children: (0, n.jsx)(
                                                        r.b,
                                                        {
                                                          className:
                                                            "h-3 w-3 ml-1",
                                                        }
                                                      ),
                                                    }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, n.jsxs)("dd", {
                                              className: "mb-0 pb-0",
                                              style: {
                                                color: Q.questionsColor,
                                              },
                                              children: ["-", ex],
                                            }),
                                          ],
                                        }),
                                        "subscription" === D &&
                                          (0, n.jsx)("span", {
                                            className:
                                              "flex justify-end text-xs",
                                            children: eh,
                                          }),
                                      ],
                                    }),
                                ],
                              }),
                              (0, n.jsxs)("div", {
                                className:
                                  "flex items-center justify-between border-t  pt-6 text-base",
                                style: {
                                  color: Q.questionsColor,
                                  borderColor: Q.borderColor,
                                },
                                children: [
                                  (0, n.jsx)("dt", { children: X("Total") }),
                                  (0, n.jsx)("dd", {
                                    className: "text-sm mb-0 pb-0",
                                    children: em,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : (0, n.jsxs)("div", {
                        className:
                          "flex items-center justify-between text-base ",
                        style: { color: Q.questionsColor },
                        children: [
                          (0, n.jsx)("dt", { children: X("Total") }),
                          (0, n.jsx)("dd", {
                            className: "text-sm mb-0 pb-0",
                            children: em,
                          }),
                        ],
                      }),
                  null != k &&
                    (0, n.jsxs)("div", {
                      className: "flex items-center justify-between text-base ",
                      style: { color: Q.slightlyFadedQuestionsColor },
                      children: [
                        (0, n.jsx)("dt", {}),
                        (0, n.jsxs)("dd", {
                          className: "text-sm mb-0 pb-0",
                          children: [eu, " after trial"],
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
    404085: function (e, l, t) {
      t.d(l, {
        T: function () {
          return o;
        },
      });
      var s = t(458835);
      let o = (e, l, t, o, n, r) => {
        let i = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: l,
          }).format(e),
          a = o && o > 1;
        return t && "once" !== r
          ? ""
              .concat(i)
              .concat(n ? "/" : " / ")
              .concat(a ? "".concat(o, " ") : "")
              .concat((0, s._6)(t, o || 1))
          : i;
      };
    },
    987991: function (e, l, t) {
      t.d(l, {
        b: function () {
          return o.Z;
        },
        s: function () {
          return s.Z;
        },
      });
      var s = t(421064),
        o = t(575905);
    },
  },
]);
