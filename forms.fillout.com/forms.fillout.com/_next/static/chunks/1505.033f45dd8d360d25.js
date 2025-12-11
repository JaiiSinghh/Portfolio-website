"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [1505],
  {
    149885: function (e, t, i) {
      i.d(t, {
        D: function () {
          return l;
        },
      });
      let l = (e, t) => "subscription" !== e || "affirm" !== t;
    },
    569190: function (e, t, i) {
      var l = i(824246),
        s = i(994874),
        a = i(747075),
        o = i(950609),
        r = i(738858),
        n = i(374959),
        u = i(569363);
      t.Z = (e) => {
        let { testimonial: t } = e,
          i = (0, n.C)(r.VU),
          d = (0, n.C)(o.gh),
          c = (0, n.T)(),
          m = (0, n.C)(a.Ox);
        return (0, l.jsxs)("div", {
          className: "relative group",
          children: [
            "edit" === d &&
              !m &&
              (0, l.jsxs)("div", {
                className: (0, u.A)(
                  "absolute h-full rounded-lg justify-center items-center text-white font-medium text-sm group-hover:underline text-center hidden group-hover:!flex bg-gray-700/50 py-2 z-[21] top-0 bottom-0 left-0 right-0 cursor-pointer"
                ),
                onClick: (e) => {
                  c((0, a.Y0)({ isOpen: !0 })), e.stopPropagation();
                },
                children: [
                  (0, l.jsx)("span", {
                    className: "mr-1",
                    children: (0, l.jsx)(s.s, { className: "h-4 w-4" }),
                  }),
                  "Edit testimonial",
                ],
              }),
            (0, l.jsxs)("figure", {
              className: " p-6 mt-4",
              children: [
                (0, l.jsx)("blockquote", {
                  style: { color: i.questionsColor, opacity: 0.7 },
                  children: (0, l.jsx)("p", {
                    children: "“".concat(t.body, "”"),
                  }),
                }),
                (0, l.jsxs)("figcaption", {
                  className: "mt-6 flex items-center gap-x-4",
                  children: [
                    (0, l.jsx)("img", {
                      className: "h-10 w-10 rounded-full object-cover",
                      src: null == t ? void 0 : t.author.imageUrl,
                      alt: "",
                    }),
                    (0, l.jsxs)("div", {
                      children: [
                        (0, l.jsx)("div", {
                          className: "font-semibold",
                          style: { color: i.questionsColor },
                          children: t.author.name,
                        }),
                        (0, l.jsx)("div", {
                          style: { color: i.slightlyFadedQuestionsColor },
                          children: "".concat(t.author.handle),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      };
    },
    1505: function (e, t, i) {
      i.r(t),
        i.d(t, {
          default: function () {
            return Y;
          },
        });
      var l = i(835477),
        s = i(805010),
        a = i(824246),
        o = i(149885),
        r = i(723038),
        n = i(881353),
        u = i(195389),
        d = i(757332),
        c = i(950609),
        m = i(738858),
        p = i(734100),
        h = i(374959),
        v = i(530454),
        y = i.n(v),
        b = i(827378);
      i(492604);
      var f = i(569363),
        g = i(483868),
        x = i.n(g);
      let C = () => {
        let e = (0, h.T)(),
          t = (0, h.C)(c.kf),
          i = (0, h.C)(c.gh),
          s = (0, h.C)(c.UY),
          a = (0, h.C)(d.uCB);
        return {
          updateCheckoutModel: (o) => {
            e(
              (0, c.hS)({
                stepId: t,
                newModel: (0, l._)({}, s, o),
                flowPublicIdentifier: a,
                mode: i,
              })
            );
          },
          checkoutModel: s,
        };
      };
      var P = i(974681),
        I = i(543148),
        j = i(463713),
        w = i(841956),
        T = i(905362),
        _ = i(313271),
        N = i(750329),
        S = i(629861);
      let k = "Please enter a valid email";
      var W = (e) => {
          let {
              value: t,
              setValue: i,
              errorMessage: o,
              setErrorMessage: n,
              disabled: u,
              required: d,
            } = e,
            c = (0, h.C)(m.VU),
            { t: p } = (0, j.T)();
          return (0, a.jsxs)("div", {
            children: [
              (0, a.jsx)(S.Z, {
                label: p("Email"),
                color: c.questionsColor,
                htmlFor: "yourEmail",
                size: "small",
                className: "mb-[10px]",
                leftLabelClassName: "!font-medium",
                children: (0, a.jsx)(N.Fx, {
                  activeTheme: (0, s._)((0, l._)({}, c), {
                    formSizing: "small",
                    formElementSizes: (0, T.YJ)(w.lk.small.desktop),
                  }),
                  children: (0, a.jsx)(_.Z, {
                    style: { opacity: u ? 0.7 : 1 },
                    disabled: u,
                    id: "yourEmail",
                    iconStyle: { color: c.slightlyFadedAnswersColor },
                    onChange: (e) => {
                      i(e), !(0, r.H)(e) && o ? n(k) : n("");
                    },
                    ariaLabel: p("Email"),
                    value: t,
                    Icon: I.b,
                    type: "email",
                    "aria-required": d,
                  }),
                }),
              }),
              o &&
                (0, a.jsx)("div", {
                  style: { color: c.errorColor },
                  className: "-mt-1 mb-2",
                  children: o,
                }),
            ],
          });
        },
        E = i(487845),
        A = i(569190),
        q = i(540796);
      let D = (e) => {
        var t;
        let i,
          l,
          {
            evaluatedCheckoutTemplate: s,
            checkoutStepTemplate: a,
            unevaluatedTemplatePrice: o,
            discount: r,
          } = e,
          n =
            null === (t = s.payWhatYouWantProducts) || void 0 === t
              ? void 0
              : t[0],
          u =
            (null == n ? void 0 : n.hasSuggestedAmount) && n.suggestedAmount
              ? n.suggestedAmount
              : void 0,
          [d, m] = (0, b.useState)(u),
          v = "edit" === (0, h.C)(c.gh);
        (0, b.useEffect)(() => {
          v && d !== u && m(u);
        }, [u, v, d]);
        let y =
            "one_time" === s.type
              ? s.oneTimeProducts
              : "pay_what_you_want" === s.type
              ? s.payWhatYouWantProducts
              : s.subscriptionProducts,
          f =
            "one_time" === s.type
              ? a.oneTimeProducts
              : "pay_what_you_want" === s.type
              ? a.payWhatYouWantProducts
              : a.subscriptionProducts;
        if ((y.length > 0 && (i = y[0]), f.length > 0 && (l = f[0]), !l || !i))
          return {
            subtotal: q.Jn,
            total: q.Jn,
            unevaluatedTotal: (0, p.getInitialPickerStringValueNum)(q.Jn),
            currency: q.a7,
            stripeProductId: void 0,
            stripePriceId: void 0,
            subscriptionBillingInterval: void 0,
            subscriptionBillingIntervalCount: void 0,
            setPayWhatYouWantChosenAmount: void 0,
          };
        let g = (null == i ? void 0 : i.currency) || q.a7;
        if ("pay_what_you_want" === s.type) {
          let e = d || q.Jn;
          return {
            subtotal: e,
            total: e,
            unevaluatedTotal: (0, p.getInitialPickerStringValueNum)(e),
            currency: g,
            stripeProductId: void 0,
            stripePriceId: void 0,
            subscriptionBillingInterval: void 0,
            subscriptionBillingIntervalCount: void 0,
            setPayWhatYouWantChosenAmount: m,
          };
        }
        let x = l.price,
          C = i.price || 0,
          P = C;
        return (
          r && (P -= r.amount),
          P < 0 && (P = 0),
          {
            subtotal: C,
            total: P,
            unevaluatedTotal: x,
            currency: g,
            stripeProductId: null == i ? void 0 : i.stripeProductId,
            stripePriceId: null == i ? void 0 : i.stripePriceId,
            setPayWhatYouWantChosenAmount: void 0,
            subscriptionBillingInterval: null == i ? void 0 : i.billingInterval,
            subscriptionBillingIntervalCount:
              null == i ? void 0 : i.billingIntervalCount,
          }
        );
      };
      var Y = (e) => {
        var t, i;
        let {} = e,
          v = (0, h.C)(m.VU),
          g = (0, h.C)(u.AH),
          I = g.template,
          j = (0, h.C)(c.F9),
          w = (0, h.T)(),
          T = (0, h.C)(c.kf),
          _ = (0, h.C)(d.VyW),
          N = (0, h.C)(d.Ajl),
          S = (0, h.C)(d.nbF),
          Y = (0, b.useMemo)(
            () =>
              (0, P.SB)(I, T, j, {
                translations: S,
                currentLanguage: N,
                defaultLanguage: _,
              }),
            [I, j, S, N, _, T]
          ),
          B = (e) => {
            let t = (0, l._)({}, I, e);
            w((0, d.QBs)({ stepId: g.id, stepTemplate: t }));
          },
          M = (0, h.C)(c.UY),
          { updateCheckoutModel: V } = C(),
          U = (0, h.C)(u.AT),
          {
            total: F,
            subtotal: J,
            unevaluatedTotal: Z,
            currency: L,
            stripeProductId: O,
            stripePriceId: z,
            subscriptionBillingInterval: H,
            subscriptionBillingIntervalCount: K,
            setPayWhatYouWantChosenAmount: Q,
          } = D({
            evaluatedCheckoutTemplate: Y,
            checkoutStepTemplate: I,
            unevaluatedTemplatePrice: (0, p.getInitialPickerStringValueNum)(10),
            discount: M.discount,
          }),
          R = {
            price: F,
            currencyCode: L,
            sendReceipt: Y.sendReceipt,
            customerName: Y.customerName,
            customerEmail: Y.customerEmail,
            customerPhoneNumber: Y.customerPhoneNumber,
            customDescription: Y.customDescription,
            serviceId: Y.stripe.serviceId,
            clientStripePublishableKey: Y.stripe.clientStripePublishableKey,
          },
          G = (0, p.checkIfMustCollectEmail)(I),
          [X, $] = (0, b.useState)(""),
          ee = Y.customerEmail,
          et = "string" == typeof ee && x()(ee) ? ee : void 0;
        (0, b.useEffect)(() => {
          let e = {};
          et && !M.email && (e.email = et),
            Object.keys(e).length > 0 && V((0, l._)({}, M, e));
        }, [et, M.email, M, V]);
        let ei = (0, b.useCallback)(
            (e) => {
              V({ discount: e });
            },
            [V]
          ),
          el =
            "subscription" === Y.type &&
            Y.freeTrial &&
            "number" == typeof Y.freeTrialDays
              ? Y.freeTrialDays
              : void 0,
          es = (Y.paymentMethods || []).filter((e) => (0, o.D)(Y.type, e)),
          ea = 0 === es.length ? ["card"] : es,
          eo =
            !!(null == M ? void 0 : M.paymentId) ||
            !!M.stripeSubscriptionId ||
            "succeeded" === M.status ||
            "succeeded_free" === M.status;
        return (0, a.jsxs)("div", {
          className: (0, f.A)(
            "flex rounded-lg duration-500 transition-[height] px-2 md:px-8 py-5 md:flex-row flex-col-reverse items-center md:items-start"
          ),
          style: { borderColor: v.borderColor },
          children: [
            (0, a.jsxs)("div", {
              className: (0, f.A)(
                "w-full p-2  pl-2 md:pr-12 py-4 max-w-lg mt-4 md:mt-0"
              ),
              children: [
                (0, a.jsx)("div", {
                  className: "mb-4",
                  children:
                    Y.title &&
                    (0, a.jsx)("h2", {
                      className: "text-xl font-semibold mb-2",
                      style: { color: v.questionsColor },
                      children: Y.title,
                    }),
                }),
                G &&
                  (0, a.jsx)(W, {
                    disabled:
                      (!!et && !!M.email && et === M.email) ||
                      (null === (t = I.stripe) || void 0 === t
                        ? void 0
                        : t.serviceId) == null ||
                      eo,
                    value: M.email || "",
                    setValue: (e) => {
                      V((0, s._)((0, l._)({}, M), { email: e }));
                    },
                    setErrorMessage: $,
                    errorMessage: X,
                    required: !0,
                  }),
                (0, a.jsx)(n.Z, {
                  disclaimer: Y.showDisclaimer ? Y.disclaimer || q.bA : null,
                  hasPaid: eo,
                  paymentMethods: ea,
                  freeTrialDays: el,
                  buttonTextOverride: Y.buttonText,
                  checkoutType: Y.type,
                  subscription:
                    "subscription" === Y.type
                      ? {
                          productId: O,
                          interval: H,
                          intervalCount: K,
                          priceId: z,
                        }
                      : void 0,
                  createCustomer: !!M.email,
                  evaluatedEmail: M.email,
                  canSubmit: () =>
                    G
                      ? M.email && (0, r.H)(M.email)
                        ? ($(""), { canSubmit: !0 })
                        : ($(k), { canSubmit: !1 })
                      : { error: "", canSubmit: !0 },
                  evaluatedTemplate: R,
                  discount: M.discount,
                  unevaluatedTemplatePrice: Z,
                  setValue: (e) => {
                    V(e);
                  },
                  widgetId: null,
                  isReadonlyMode: !1,
                  onUpdateStripePublishableKey: (e) => {
                    let t = y()(I.stripe);
                    (t.clientStripePublishableKey = e), B({ stripe: t });
                  },
                  updateServiceId: (e) => {
                    let t = y()(I);
                    (t.stripe.serviceId = e), B({ stripe: t.stripe });
                    let i = y()(U);
                    return (i.steps[T].template = t), i;
                  },
                }),
              ],
            }),
            (0, a.jsxs)("div", {
              className: "flex w-full max-w-sm flex-col",
              children: [
                (0, a.jsx)(E.Z, {
                  setPayWhatYouWantChosenAmount: Q,
                  payWhatYouWantProducts: Y.payWhatYouWantProducts,
                  hasPaid: eo,
                  discountPrefill:
                    "string" == typeof Y.discountPrefill
                      ? Y.discountPrefill
                      : "",
                  currency: L,
                  allowDiscounts:
                    Y.allowDiscounts && "pay_what_you_want" !== Y.type,
                  type: Y.type,
                  subscriptionProducts: Y.subscriptionProducts,
                  oneTimeProducts: Y.oneTimeProducts,
                  subtotal: J,
                  total: F,
                  freeTrialDays: el,
                  discountCode: M.discount,
                  setDiscountCode: ei,
                }),
                Y.showTestimonial &&
                  (0, a.jsx)(A.Z, {
                    testimonial:
                      null !== (i = Y.testimonial) && void 0 !== i
                        ? i
                        : {
                            body: "Laborum quis quam. Dolorum et ut quod quia. Voluptas numquam delectus nihil. Aut enim doloremque et ipsam.",
                            author: {
                              name: "Leslie Alexander",
                              handle: "@lesliealexander",
                              imageUrl:
                                "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
                            },
                          },
                  }),
              ],
            }),
          ],
        });
      };
    },
  },
]);
