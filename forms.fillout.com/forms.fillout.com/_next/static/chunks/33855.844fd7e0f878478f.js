"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [33855],
  {
    933855: function (e, t, l) {
      l.r(t),
        l.d(t, {
          default: function () {
            return eB;
          },
        });
      var a = l(835477),
        n = l(805010),
        i = l(824246),
        r = l(936734),
        s = l(757332),
        o = l(950609),
        d = l(135050),
        c = l(734100),
        u = l(374959),
        m = l(161320),
        h = l.n(m),
        g = l(827378);
      l(492604);
      var f = l(611178),
        x = l(478113),
        v = l(604139),
        b = l(224747),
        p = l(463713),
        y = l(573787),
        C = l(727124),
        j = l.n(C),
        w = l(738858),
        k = l(790218),
        N = l(569363),
        S = l(458835),
        T = l(950755),
        E = l(704578),
        z = l(660790);
      class _ extends Error {
        constructor(e) {
          super("Availability info error"), (this.usersWithErrors = e);
        }
      }
      var I = () => {
          let e = (0, u.C)(T.te),
            t = (0, u.C)(o.gh),
            l = (0, u.C)(o.kf),
            i = (0, u.C)(z.mT),
            r = (0, u.C)(z.Pf),
            c = (0, u.C)(s.uCB),
            m = "/v1/flow/".concat(c, "/scheduling/getAvailabilityInfo"),
            h = (0, u.T)(),
            [f, x] = (0, g.useState)(!1);
          return {
            getAvailabilityInfo: (0, g.useCallback)(
              async (s) => {
                x(!0),
                  "edit" === t &&
                    (h((0, d.Yf)({ stepId: l })), h((0, d.ez)(!0)));
                let o = (0, n._)((0, a._)({}, s), { mode: t });
                try {
                  if ("live" !== t && (!i || !r)) return;
                  let a =
                    "live" !== t
                      ? await (0, E.tD)(
                          e,
                          i.id,
                          r,
                          m,
                          "POST",
                          o,
                          {},
                          (e, t, l) => {
                            let { usersWithErrors: a } = l;
                            if (424 === e) throw new _(a);
                            throw Error(t);
                          }
                        )
                      : await (0, E.UX)(e, m, "POST", o, {}, (e, t, l) => {
                          let { usersWithErrors: a } = l;
                          if (424 === e) throw new _(a);
                          throw Error(t);
                        });
                  return (
                    h((0, d.ez)(!1)),
                    h((0, d.ZD)({ availability: a, stepId: l })),
                    a
                  );
                } catch (e) {
                  h(
                    (0, d.ZD)({
                      availability: {
                        dateAvailabilities: {},
                        profile: { firstName: "", lastName: "", imageUrl: "" },
                      },
                      stepId: l,
                      hadError: !0,
                      usersWithErrors: e instanceof _ ? e.usersWithErrors : [],
                    })
                  );
                } finally {
                  x(!1);
                }
              },
              [t, i, r, e, m, h, l]
            ),
            loading: f,
          };
        },
        M = l(612837),
        A = l(659915);
      let L = () => {
        let [e, t] = (0, g.useState)(!1),
          { updateSchedulingModel: l, schedulingModel: n } = (0, f.H)(),
          { loading: i, scheduleEvent: r } = (0, M.r)(),
          d = (0, u.C)(o.kf),
          c = (0, u.C)(o.F9),
          m = (0, u.C)(s.Nad),
          h = (0, u.C)(s.VyW),
          x = (0, k.S8)();
        return {
          scheduleEvent: async (e) => {
            let i = await r(d, n, e),
              s = (0, a._)({}, c);
            if (
              (i.newSchedulingModel &&
                (l(i.newSchedulingModel), (s[d] = i.newSchedulingModel)),
              i.canContinue)
            ) {
              if ((t(!0), m && Object.keys(m).length > 0)) {
                let { hasChanged: e, newCalculationsModel: t } = (0, A.UI)(
                  s,
                  m,
                  h
                );
                e && (s.calculations = t);
              }
              await x({ newModel: s }), t(!1);
            }
          },
          loading: i || e,
        };
      };
      var P = l(815127),
        D = l(391944),
        F = l(723038),
        Z = l(750329),
        Y = l(629861),
        O = l(905362),
        R = l(841956),
        V = l(483868),
        B = l.n(V),
        W = l(554350),
        q = l(671418),
        U = l(544098),
        H = l(610075),
        G = (e) => {
          let { text: t } = e,
            l = (0, u.C)(s.nBG),
            { t: r } = (0, p.T)(),
            o = (0, b.nY)(),
            d = "<h4>".concat(r("Your information"), "</h4>");
          return (0, i.jsx)("div", {
            className: "mb-5 mt-1",
            children: (0, i.jsx)(U.ZP, {
              evaluatedLabel: t || d,
              unevaluatedLabel:
                l.confirmScreenTitle ||
                (0, c.getInitialPickerStringValueStr)(d),
              onChange: (e) => {
                o({ confirmScreenTitle: e });
              },
              widgetId: "title",
              placeholder: () =>
                (0, i.jsx)(H.t6, {
                  widgetId: "title",
                  text: "Type your title here",
                }),
              textSizingOverride: {
                h4Size: (0, n._)((0, a._)({}, R.lk.small.desktop.h4Size), {
                  fontSize: (0, R.hD)(16),
                  lineHeight: (0, R.hD)(24),
                }),
              },
            }),
          });
        };
      let J = "Name cannot be empty",
        Q = "Please enter a valid email",
        X = "Please enter a phone number";
      var K = l(313271),
        $ = (e) => {
          let {
              label: t,
              value: l,
              setValue: r,
              errorMessage: o,
              setErrorMessage: d,
              disabled: m,
            } = e,
            h = (0, u.C)(w.VU),
            g = (0, u.C)(s.nBG),
            { t: f } = (0, p.T)(),
            x = (0, b.nY)(),
            v = f("Name");
          return (0, i.jsxs)("div", {
            children: [
              (0, i.jsx)(U.ZP, {
                evaluatedLabel: t || v,
                unevaluatedLabel:
                  g.fullNameLabel || (0, c.getInitialPickerStringValueStr)(v),
                onChange: (e) => {
                  x({ fullNameLabel: e });
                },
                isQuestionLabel: !0,
                widgetId: "name",
                placeholder: () => (0, i.jsx)(H.t6, { widgetId: "name" }),
              }),
              (0, i.jsx)(Z.Fx, {
                className: "mt-2",
                activeTheme: (0, n._)((0, a._)({}, h), {
                  formSizing: "small",
                  formElementSizes: (0, O.YJ)(R.lk.small.desktop),
                }),
                children: (0, i.jsx)(K.Z, {
                  disabled: m,
                  id: "yourName",
                  iconStyle: { color: h.slightlyFadedAnswersColor },
                  style: { opacity: m ? 0.7 : 1 },
                  onChange: (e) => {
                    r(e), e.trim() ? d("") : d(J);
                  },
                  value: l,
                  "aria-required": !0,
                }),
              }),
              o && (0, i.jsx)(H.YW, { error: o }),
            ],
          });
        },
        ee = l(543148),
        et = (e) => {
          let {
              label: t,
              value: l,
              setValue: r,
              errorMessage: o,
              setErrorMessage: d,
              disabled: m,
            } = e,
            h = (0, u.C)(w.VU),
            g = (0, u.C)(s.nBG),
            { t: f } = (0, p.T)(),
            x = (0, b.nY)(),
            v = f("Email");
          return (0, i.jsxs)("div", {
            className: "mt-4",
            children: [
              (0, i.jsx)(U.ZP, {
                evaluatedLabel: t || v,
                unevaluatedLabel:
                  g.emailLabel || (0, c.getInitialPickerStringValueStr)(v),
                onChange: (e) => {
                  x({ emailLabel: e });
                },
                isQuestionLabel: !0,
                widgetId: "email",
                placeholder: () => (0, i.jsx)(H.t6, { widgetId: "email" }),
              }),
              (0, i.jsx)(Z.Fx, {
                activeTheme: (0, n._)((0, a._)({}, h), {
                  formSizing: "small",
                  formElementSizes: (0, O.YJ)(R.lk.small.desktop),
                }),
                className: "mt-2",
                children: (0, i.jsx)(K.Z, {
                  style: { opacity: m ? 0.7 : 1 },
                  disabled: m,
                  id: "yourEmail",
                  iconStyle: { color: h.slightlyFadedAnswersColor },
                  onChange: (e) => {
                    r(e), !(0, F.H)(e) && o ? d(Q) : d("");
                  },
                  ariaLabel: f("Email"),
                  value: l,
                  Icon: ee.b,
                  type: "email",
                  "aria-required": !0,
                }),
              }),
              o && (0, i.jsx)(H.YW, { error: o }),
            ],
          });
        },
        el = l(156080),
        ea = (e) => {
          let {
              label: t,
              caption: l,
              value: r,
              setValue: o,
              errorMessage: d,
              setErrorMessage: m,
              disabled: h,
            } = e,
            g = (0, u.C)(w.VU),
            f = (0, u.C)(s.nBG),
            x = (e) => {
              o(e), e.trim() ? m("") : m(X);
            },
            { t: v } = (0, p.T)(),
            y = (0, b.nY)(),
            C = v("Phone Number"),
            j = v("You'll receive a call at this number.");
          return (0, i.jsxs)("div", {
            className: "mt-4",
            children: [
              (0, i.jsx)(U.ZP, {
                evaluatedLabel: t || C,
                unevaluatedLabel:
                  f.phoneLabel || (0, c.getInitialPickerStringValueStr)(C),
                onChange: (e) => {
                  y({ phoneLabel: e });
                },
                isQuestionLabel: !0,
                widgetId: "phone",
                placeholder: () => (0, i.jsx)(H.t6, { widgetId: "phone" }),
              }),
              (0, i.jsx)(U.ZP, {
                evaluatedLabel: l || j,
                unevaluatedLabel:
                  f.phoneCaption || (0, c.getInitialPickerStringValueStr)(j),
                onChange: (e) => {
                  y({ phoneCaption: e });
                },
                textSizingOverride: {
                  pSize: g.formElementSizes.questionCaptionSize,
                },
                defaultColorOverride:
                  g.questionsCaptionColor || g.questionsColor,
              }),
              (0, i.jsx)(Z.Fx, {
                activeTheme: (0, n._)((0, a._)({}, g), {
                  formSizing: "small",
                  formElementSizes: (0, O.YJ)(R.lk.small.desktop),
                }),
                className: "mt-2",
                children: (0, i.jsx)(K.Z, {
                  style: { opacity: h ? 0.7 : 1 },
                  disabled: h,
                  id: "yourPhoneNumber",
                  iconStyle: { color: g.slightlyFadedAnswersColor },
                  onChange: (e) => x(e),
                  ariaLabel: t,
                  value: r,
                  Icon: el.q,
                  type: "tel",
                  "aria-required": !0,
                }),
              }),
              d && (0, i.jsx)(H.YW, { error: d }),
            ],
          });
        },
        en = l(144229),
        ei = l(289754),
        er = l.n(ei),
        es = (e) => {
          let { WidgetEditorContainer: t } = e,
            l = (0, u.T)(),
            a = (0, u.C)(s.CVU),
            n = (0, u.C)(o.gh),
            r = (0, u.C)(o.kf),
            d = (0, u.C)(o.Pq),
            c = (0, u.C)(s.VyW),
            m = (0, u.C)(o.F9),
            h = (0, u.C)(s.MVT);
          (0, u.C)(s.zRe);
          let f = (0, u.C)(s.nbF),
            x = (0, u.C)(s.Ajl),
            v = (0, u.C)(s.k9B);
          (0, g.useEffect)(() => {
            r &&
              l(
                (0, o.Dk)({
                  widgets: er()(a),
                  currentStepId: r,
                  translationContext: {
                    translations: f,
                    currentLanguage: x,
                    defaultLanguage: c,
                  },
                })
              );
          }, [m, l, a, r, c, n, f, x]);
          let b = 0 === a.length;
          return (0, i.jsx)("div", {
            className: (0, N.A)("flex flex-col w-full", !b && "mt-4 h-full"),
            children: (0, i.jsx)(en.Z, {
              bodyWidgetRows: a,
              mode: n,
              evaluatedWidgetTemplatesForStep: (r && d[r]) || {},
              isDraggingNewWidget: !!h,
              selectedWidgetIds: v || [],
              WidgetEditorContainer: t,
            }),
          });
        },
        eo = (e) => {
          let {
              onConfirm: t,
              setFullNameError: l,
              setEmailError: a,
              setPhoneError: n,
              collectPhone: r,
              evaluatedSchedulingTemplate: s,
              isLoadingNextStep: o,
            } = e,
            { schedulingModel: d } = (0, f.H)(),
            { t: c } = (0, p.T)(),
            u = (0, k.$k)(),
            m = (0, g.useCallback)(async () => {
              let e = !1;
              if (
                (d.email && (0, F.H)(d.email) ? a("") : (a(Q), (e = !0)),
                r && !d.phone.trim() ? (n(X), (e = !0)) : n(""),
                d.fullName.trim() ? l("") : (l(J), (e = !0)),
                Object.keys(s.widgets).length > 0)
              ) {
                let { firstInvalidWidgetName: t } = u({});
                t && ((0, S.Kx)(t), (e = !0));
              }
              e || t();
            }, [r, t, s.widgets, d.email, d.fullName, d.phone, l, a, n, u]);
          return (0, i.jsx)(y.g8, {
            alignment: "full",
            isLoading: o,
            text: s.buttonText
              ? s.buttonText
              : c(
                  "on_form_submission" === s.bookEventTiming
                    ? "Continue"
                    : "Schedule event"
                ),
            sizingOverride: "small",
            onClick: m,
          });
        };
      let ed = (e) => {
        let { children: t, field: l } = e,
          a = (0, u.T)(),
          n = (0, u.C)(o.gh),
          r = (0, u.C)(w.VU),
          d = (0, u.C)(s.b1w),
          [c, m] = (0, q.XI)();
        if ("edit" !== n) return (0, i.jsx)(i.Fragment, { children: t });
        let h = l === d;
        return (0, i.jsxs)("div", {
          ref: c,
          className: (0, N.A)(
            "flex justify-between items-stretch relative group w-full border-transparent border-2",
            h ? "cursor-normal" : "cursor-pointer"
          ),
          style: {
            borderColor: h
              ? r.editorPrimaryColor
              : m && !h
              ? r.editorFaintPrimaryColor
              : void 0,
          },
          onClick: (e) => {
            a((0, s.Gne)({ widget: void 0, defaultSchedulingWidget: l })),
              e.stopPropagation();
          },
          children: [
            (0, i.jsx)("div", {
              className:
                "w-7 min-h-full flex justify-center items-center flex-shrink-0",
              children: (0, i.jsx)("div", {
                className: (0, N.A)("group-hover:block", !h && "hidden"),
                children: (0, i.jsx)(P.Z, {
                  className: (0, N.A)(
                    "w-[18px] h-[18px]",
                    r.isDark ? "text-gray-200" : "text-gray-300"
                  ),
                }),
              }),
            }),
            (0, i.jsx)("div", { className: "w-full min-w-0", children: t }),
          ],
        });
      };
      var ec = (e) => {
          var t;
          let {
              isLoadingNextStep: l,
              onConfirm: r,
              onBack: s,
              emailPrefill: d,
              namePrefill: c,
              phonePrefill: m,
              collectPhone: h,
              evaluatedSchedulingTemplate: x,
              WidgetEditorContainer: v,
            } = e,
            b = "string" == typeof d && B()(d) ? d : void 0,
            C = "string" == typeof m && h ? m : void 0,
            j = "string" == typeof c ? c : void 0,
            [k, S] = (0, g.useState)(""),
            [T, E] = (0, g.useState)(""),
            [z, _] = (0, g.useState)(""),
            [I, M] = (0, g.useState)(!1),
            { t: A } = (0, p.T)(),
            L = (0, u.C)(w.VU),
            {
              updateSchedulingModel: P,
              schedulingModel: V,
              partiallyUpdateSchedulingModel: q,
            } = (0, f.H)();
          (0, g.useEffect)(() => {
            let e = {};
            b && !V.email && (e.email = b),
              j && !V.fullName && (e.fullName = j),
              C && !V.phone && (e.phone = C),
              Object.keys(e).length > 0 && q(e);
          }, [b, j, C, V.email, V.fullName, V.phone, q, V]);
          let U = x.allowInviteGuests && "group" !== x.eventType,
            H = (0, u.C)(o.gh);
          return (0, i.jsx)("div", {
            className: (0, N.A)(
              "flex h-full justify-center py-6 w-full",
              "edit" === H ? "pr-8 pl-1" : "px-8"
            ),
            "data-cy": "native-scheduler-confirm-screen",
            children: (0, i.jsxs)("div", {
              className: "max-w-[480px] flex h-full flex-col w-full",
              children: [
                (0, i.jsx)(ed, {
                  field: "title",
                  children: (0, i.jsx)(G, { text: x.confirmScreenTitle }),
                }),
                (0, i.jsx)(ed, {
                  field: "name",
                  children: (0, i.jsx)($, {
                    label: x.fullNameLabel,
                    value: V.fullName,
                    setValue: (e) =>
                      P((0, n._)((0, a._)({}, V), { fullName: e })),
                    disabled: !!j && !!V.fullName && j === V.fullName,
                    errorMessage: T,
                    setErrorMessage: E,
                  }),
                }),
                (0, i.jsxs)(ed, {
                  field: "email",
                  children: [
                    (0, i.jsx)(et, {
                      label: x.emailLabel,
                      value: V.email,
                      setValue: (e) =>
                        P((0, n._)((0, a._)({}, V), { email: e })),
                      disabled: !!b && !!V.email && b === V.email,
                      errorMessage: k,
                      setErrorMessage: S,
                    }),
                    U &&
                      (0, i.jsx)("div", {
                        children:
                          I || (V.guestEmails && V.guestEmails.length > 0)
                            ? (0, i.jsxs)(Y.Z, {
                                label: A("Guest emails"),
                                bold: !0,
                                color: L.questionsColor,
                                size: "small",
                                htmlFor: "yourName",
                                className: "mt-4",
                                children: [
                                  (0, i.jsx)(Z.Fx, {
                                    activeTheme: (0, n._)((0, a._)({}, L), {
                                      formSizing: "small",
                                      formElementSizes: (0, O.YJ)(
                                        R.lk.small.desktop
                                      ),
                                    }),
                                    children: (0, i.jsx)(W.Z, {
                                      maxTags: 10,
                                      onChange: (e) => {
                                        let t = e
                                          .split(",")
                                          .filter((e) => (0, F.H)(e));
                                        P(
                                          (0, n._)((0, a._)({}, V), {
                                            guestEmails: t,
                                          })
                                        );
                                      },
                                      value:
                                        (null === (t = V.guestEmails) ||
                                        void 0 === t
                                          ? void 0
                                          : t.join(",")) || "",
                                      activeTheme: L,
                                      inputStyle: {
                                        minHeight: 80,
                                        maxHeight: 100,
                                      },
                                    }),
                                  }),
                                  V.guestEmails &&
                                    V.guestEmails.length >= 10 &&
                                    (0, i.jsx)("div", {
                                      className: "text-xs mt-1",
                                      style: {
                                        color: L.slightlyFadedQuestionsColor,
                                      },
                                      children:
                                        "Maximum number of guests added",
                                    }),
                                ],
                              })
                            : (0, i.jsx)(y.g8, {
                                alignment: "left",
                                text: A("Add guests"),
                                backgroundColor: L.inputBackgroundColor,
                                onClick: async () => {
                                  M(!0);
                                },
                                sizingOverride: "small",
                                icon: (0, i.jsx)(D.Z, {
                                  className: "h-4 w-4 mr-1",
                                }),
                                isLoading: !1,
                                className: (0, N.A)("rounded-md mt-2"),
                                textColorOverride: L.slightlyFadedAnswersColor,
                                style: { borderColor: L.borderColor },
                                theme: "transparent",
                                hideShadow: !0,
                                textStyles: {
                                  fontSize: 14,
                                  lineHeight: "1.2em",
                                  fontWeight: 500,
                                },
                              }),
                      }),
                  ],
                }),
                h &&
                  (0, i.jsx)(ed, {
                    field: "phone",
                    children: (0, i.jsx)(ea, {
                      label: x.phoneLabel,
                      caption: x.phoneCaption,
                      value: V.phone,
                      setValue: (e) =>
                        P((0, n._)((0, a._)({}, V), { phone: e })),
                      disabled: !!C && !!V.phone && C === V.phone,
                      errorMessage: z,
                      setErrorMessage: _,
                    }),
                  }),
                (0, i.jsx)(es, { WidgetEditorContainer: v }),
                (0, i.jsxs)("div", {
                  className: (0, N.A)(
                    "flex justify-between items-center w-full mt-8",
                    "edit" === H && "pl-7"
                  ),
                  children: [
                    (0, i.jsx)("div", {
                      className: "mr-4",
                      children: (0, i.jsx)(y.g8, {
                        alignment: "center",
                        text: "← ".concat(A("Back")),
                        backgroundColor: L.inputBackgroundColor,
                        onClick: async () => {
                          s();
                        },
                        sizingOverride: "small",
                        isLoading: !1,
                        className: (0, N.A)("rounded-md"),
                        textColorOverride: L.slightlyFadedAnswersColor,
                        style: { borderColor: L.borderColor },
                      }),
                    }),
                    (0, i.jsx)("div", {
                      children: (0, i.jsx)(eo, {
                        collectPhone: h,
                        evaluatedSchedulingTemplate: x,
                        isLoadingNextStep: l,
                        onConfirm: r,
                        setEmailError: S,
                        setFullNameError: E,
                        setPhoneError: _,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          });
        },
        eu = l(490377),
        em = l(127370),
        eh = l(877814),
        eg = l(652120),
        ef = l(39997);
      let ex = () => {
          let { t: e, formLanguage: t } = (0, p.T)(),
            [a, n] = (0, g.useState)(null);
          return (
            (0, g.useEffect)(
              () => (
                (async () => {
                  let e = null;
                  switch (t) {
                    case "fil":
                    case "ne":
                    case "si":
                    case "ur":
                    case "en":
                      break;
                    case "ar":
                      let { ar: a } = await l.e(68589).then(l.bind(l, 268589));
                      e = a;
                      break;
                    case "fr":
                      let { fr: i } = await l.e(68589).then(l.bind(l, 268589));
                      e = i;
                      break;
                    case "he":
                      let { he: r } = await l.e(68589).then(l.bind(l, 268589));
                      e = r;
                      break;
                    case "ca":
                      let { ca: s } = await l.e(68589).then(l.bind(l, 268589));
                      e = s;
                      break;
                    case "zh":
                      let { zhCN: o } = await l
                        .e(68589)
                        .then(l.bind(l, 268589));
                      e = o;
                      break;
                    case "zh-CHT":
                      let { zhTW: d } = await l
                        .e(68589)
                        .then(l.bind(l, 268589));
                      e = d;
                      break;
                    case "cs":
                      let { cs: c } = await l.e(68589).then(l.bind(l, 268589));
                      e = c;
                      break;
                    case "da":
                      let { da: u } = await l.e(68589).then(l.bind(l, 268589));
                      e = u;
                      break;
                    case "nl":
                      let { nl: m } = await l.e(68589).then(l.bind(l, 268589));
                      e = m;
                      break;
                    case "de":
                      let { de: h } = await l.e(68589).then(l.bind(l, 268589));
                      e = h;
                      break;
                    case "el":
                      let { el: g } = await l.e(68589).then(l.bind(l, 268589));
                      e = g;
                      break;
                    case "hu":
                      let { hu: f } = await l.e(68589).then(l.bind(l, 268589));
                      e = f;
                      break;
                    case "id":
                      let { id: x } = await l.e(68589).then(l.bind(l, 268589));
                      e = x;
                      break;
                    case "it":
                      let { it: v } = await l.e(68589).then(l.bind(l, 268589));
                      e = v;
                      break;
                    case "ja":
                      let { ja: b } = await l.e(68589).then(l.bind(l, 268589));
                      e = b;
                      break;
                    case "ko":
                      let { ko: p } = await l.e(68589).then(l.bind(l, 268589));
                      e = p;
                      break;
                    case "no":
                      let { nb: y } = await l.e(68589).then(l.bind(l, 268589));
                      e = y;
                      break;
                    case "pl":
                      let { pl: C } = await l.e(68589).then(l.bind(l, 268589));
                      e = C;
                      break;
                    case "pt":
                      let { pt: j } = await l.e(68589).then(l.bind(l, 268589));
                      e = j;
                      break;
                    case "ru":
                      let { ru: w } = await l.e(68589).then(l.bind(l, 268589));
                      e = w;
                      break;
                    case "es":
                      let { es: k } = await l.e(68589).then(l.bind(l, 268589));
                      e = k;
                      break;
                    case "sv":
                      let { sv: N } = await l.e(68589).then(l.bind(l, 268589));
                      e = N;
                      break;
                    case "tr":
                      let { tr: S } = await l.e(68589).then(l.bind(l, 268589));
                      e = S;
                      break;
                    case "uk":
                      let { uk: T } = await l.e(68589).then(l.bind(l, 268589));
                      e = T;
                      break;
                    case "ro":
                      let { ro: E } = await l.e(68589).then(l.bind(l, 268589));
                      e = E;
                      break;
                    case "hi":
                      let { hi: z } = await l.e(68589).then(l.bind(l, 268589));
                      e = z;
                      break;
                    case "hr":
                      let { hr: _ } = await l.e(68589).then(l.bind(l, 268589));
                      e = _;
                      break;
                    case "sr":
                      let { sr: I } = await l.e(68589).then(l.bind(l, 268589));
                      e = I;
                      break;
                    case "sk":
                      let { sk: M } = await l.e(68589).then(l.bind(l, 268589));
                      e = M;
                      break;
                    case "fi":
                      let { fi: A } = await l.e(68589).then(l.bind(l, 268589));
                      e = A;
                      break;
                    case "is":
                      let { is: L } = await l.e(68589).then(l.bind(l, 268589));
                      e = L;
                      break;
                    case "vi":
                      let { vi: P } = await l.e(68589).then(l.bind(l, 268589));
                      e = P;
                      break;
                    default:
                      throw Error("Unhandled language type: ".concat(t));
                  }
                  n(e);
                })(),
                () => {}
              ),
              [t]
            ),
            a
          );
        },
        ev = ef.ZP.div.withConfig({ componentId: "sc-e362ffc0-0" })(
          ["", ""],
          (e) => {
            let { activeTheme: t } = e;
            return "\n\n    .rdp {\n      background-color: "
              .concat(t.questionsBackgroundColor, ";\n      color: ")
              .concat(
                t.questionsColor,
                ";\n\n      & .rdp-day {\n        background: "
              )
              .concat(t.extremelyFadedPrimaryColor, ";\n        color: ")
              .concat(
                t.primaryColor,
                ";\n\n\n        transition: all 100ms ease 0s;\n\n        &:hover {\n          background: "
              )
              .concat(t.primaryColor, ";\n          color: ")
              .concat(
                (0, O.nD)(t.primaryColor),
                ";\n        }\n      }\n\n      & .rdp-day_selected {\n        background: "
              )
              .concat(t.primaryColor, ";\n        color: ")
              .concat(
                (0, O.nD)(t.primaryColor),
                ";\n       }\n\n\n\n      & .rdp-day_disabled {\n        background: "
              )
              .concat(
                t.questionsBackgroundColor,
                " !important;\n        color: "
              )
              .concat(
                t.questionsColor,
                " !important;\n      }\n\n      .rdp-cell {\n        padding: 4px;\n      }\n\n      @media (max-width: 640px) {\n        .rdp-cell {\n          padding: 2px;\n        }\n      }\n\n\n      .rdp-caption_label {\n        font-size: 16px;\n        font-weight: 500;\n      }\n\n    --rdp-accent-color: "
              )
              .concat(
                t.primaryColor,
                "; /* Accent color for the background of selected days. */\n    --rdp-background-color: "
              )
              .concat(
                t.onHoverColor,
                "; /* Background color for the hovered/focused elements. */\n    --rdp-outline: 2px solid "
              )
              .concat(
                t.primaryColor,
                "; /* Outline border for focused elements */\n    --rdp-outline-selected: 3px solid "
              )
              .concat(
                t.primaryColor,
                "; /* Outline border for focused _and_ selected elements */\n    --rdp-selected-color: "
              )
              .concat(
                (0, O.nD)(t.primaryColor),
                "; /* Text color for selected days */\n    }\n\n\n\n\n    .my-today {\n      position: relative;\n      font-weight: bold;\n    }\n\n    .my-today::after {\n      content: '';\n      position: absolute;\n      bottom: 3px; /* Adjust this value as needed */\n      left: 50%;\n      transform: translateX(-50%);\n      width: 6px;\n      height: 6px;\n      background-color: currentColor; /* Use primary color or any color that suits your theme */\n      border-radius: 50%;\n    }\n  "
              );
          }
        );
      var eb = (e) => {
          var t;
          let {
              selectedDay: l,
              onDayClick: a,
              availableDates: n,
              onMonthChange: r,
              loading: s,
              dateAvailability: o,
              viewedMonth: d,
            } = e,
            c = (0, u.C)(w.VU),
            m = new Date();
          m.setDate(1);
          let g = o
              ? Object.keys(o)
                  .filter((e) => 0 === o[e].slots.length)
                  .map((e) => h()(e, "YYYY-MM-DD").toDate())
              : [],
            f =
              !s &&
              o &&
              !Object.keys(o).some(
                (e) =>
                  0 !== o[e].slots.length && h()(e).month() === h()(d).month()
              ),
            { t: x } = (0, p.T)(),
            v = ex();
          return (0, i.jsxs)("div", {
            className: "px-4 py-[2px] relative mt-[3px]",
            children: [
              s &&
                (0, i.jsx)("div", {
                  className:
                    "absolute inset-0 flex justify-center items-center mt-16",
                  children: (0, i.jsx)(eh.N, { color: c.questionsColor }),
                }),
              f &&
                (0, i.jsx)("div", {
                  className:
                    "absolute inset-0 flex justify-center items-center mt-16",
                  children: (0, i.jsxs)("div", {
                    className:
                      "p-3 flex flex-col  rounded z-10 shadow-lg pb-[6px] border px-5",
                    style: {
                      background: c.questionsBackgroundColor,
                      color: c.questionsColor,
                      borderColor: c.borderColor,
                    },
                    children: [
                      null === (t = x("No times available in {month}")) ||
                      void 0 === t
                        ? void 0
                        : t(h()(d).format("MMMM")),
                      (0, i.jsx)(em.Z, {
                        onClick: () => {
                          r(h()(d).add(1, "month").toDate());
                        },
                        theme: "link",
                        className: "hover:!opacity-80",
                        style: { color: c.primaryColor },
                        children: (0, i.jsxs)("div", {
                          className: "flex items-center",
                          children: [
                            x("See next month"),
                            (0, i.jsx)(eu.L, { className: "h-4 w-4 ml-2" }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              (0, i.jsx)(ev, {
                activeTheme: c,
                children: (0, i.jsx)(eg._W, {
                  fromMonth: m,
                  onMonthChange: r,
                  month: d,
                  selected: l || void 0,
                  modifiersClassNames: { today: "my-today" },
                  mode: "single",
                  onDayClick: (e, t, l) => {
                    t.available && a(e, t, l);
                  },
                  modifiers: { available: n },
                  disabled: s || g,
                  locale: v || void 0,
                }),
              }),
            ],
          });
        },
        ep = l(43631),
        ey = l(61076),
        eC = l(406801),
        ej = l(294945),
        ew = (e) => {
          let {
              onBack: t,
              reschedulingEvent: l,
              startTime: d,
              endTime: c,
              currentTimezone: m,
            } = e,
            h = (0, u.C)(w.VU),
            [f, x] = (0, g.useState)(),
            [v, b] = (0, g.useState)(!1),
            [C, k] = (0, g.useState)(!1),
            [N, S] = (0, g.useState)(),
            z = (0, u.C)(o.nx),
            _ = (0, u.C)(T.Je),
            I = (0, u.C)(o.kf),
            M = (0, u.C)(s.uCB),
            { t: A } = (0, p.T)();
          return C
            ? (0, i.jsxs)("div", {
                className:
                  "flex flex-col justify-center items-center space-y-3 w-full h-full",
                children: [
                  (0, i.jsx)("div", {
                    className:
                      "flex justify-center rounded-full h-12 w-12 items-center",
                    style: {
                      background: j()(h.primaryColor).alpha(0.1).hsl().string(),
                    },
                    children: (0, i.jsx)(r.nQ, { color: h.primaryColor }),
                  }),
                  (0, i.jsx)("div", {
                    style: (0, n._)((0, a._)({}, h.formElementSizes.h3Size), {
                      color: h.questionsColor,
                    }),
                    children: "Meeting rescheduled",
                  }),
                ],
              })
            : (0, i.jsx)("div", {
                className: "flex h-full justify-center px-8 py-6 w-full ",
                children: (0, i.jsxs)("div", {
                  className: "max-w-[480px] flex h-full flex-col w-full",
                  children: [
                    (0, i.jsx)(Y.Z, {
                      label: "Reason for rescheduling",
                      color: h.questionsColor,
                      size: "small",
                      children: (0, i.jsx)(Z.Be, {
                        activeTheme: h,
                        children: (0, i.jsx)(eC.Z, {
                          placeholder:
                            "Optionally provide a reason for rescheduling",
                          onChange: (e) => {
                            x(e);
                          },
                          value: f,
                          rows: 4,
                          ariaLabel: "reschedule-reason",
                        }),
                      }),
                    }),
                    (0, i.jsxs)("div", {
                      className:
                        "flex justify-between items-center w-full mt-8",
                      children: [
                        (0, i.jsx)("div", {
                          className: "mr-4",
                          children: (0, i.jsx)(y.g8, {
                            alignment: "center",
                            text: "← ".concat(A("Back")),
                            backgroundColor: h.inputBackgroundColor,
                            onClick: async () => {
                              t();
                            },
                            sizingOverride: "small",
                            isLoading: !1,
                            className: "rounded-md",
                            textColorOverride: h.slightlyFadedAnswersColor,
                            style: { borderColor: h.borderColor },
                          }),
                        }),
                        (0, i.jsx)("div", {
                          children: (0, i.jsx)(y.g8, {
                            alignment: "full",
                            isLoading: v,
                            text: A("Reschedule event"),
                            sizingOverride: "small",
                            onClick: async () => {
                              let e = (0, ej.o)(_);
                              if (z && I) {
                                b(!0);
                                try {
                                  let t = {
                                    token: z,
                                    eventId: l.id,
                                    stepId: I,
                                    reason: f,
                                    userTimezone: m,
                                    startTime: d,
                                    endTime: c,
                                  };
                                  if (
                                    !(
                                      await (0, E.UX)(
                                        e,
                                        "/v1/flow/".concat(
                                          M,
                                          "/scheduling/edit?mode=live"
                                        ),
                                        "POST",
                                        t
                                      )
                                    ).success
                                  )
                                    throw Error(
                                      "Had trouble rescheduling event - try refreshing?"
                                    );
                                  k(!0);
                                } catch (e) {
                                  S("".concat(e));
                                }
                                b(!1);
                              }
                            },
                          }),
                        }),
                      ],
                    }),
                    N &&
                      (0, i.jsx)("div", {
                        className: "mt-2",
                        children: (0, i.jsx)(H.YW, { error: N }),
                      }),
                  ],
                }),
              });
        },
        ek = l(800240),
        eN = (e) => {
          let {
              selectedTime: t,
              selectedDay: l,
              onTimeSelect: a,
              slots: n,
              schedulingLayout: r,
              currentTimezone: s,
              showRemainingSeats: o,
            } = e,
            d = (0, u.C)(w.VU),
            c =
              l && h()().year() === h()(l).year()
                ? "ddd, MMM D"
                : "ddd, MMM D, YYYY",
            m = l && h()(l).format(c),
            { t: f, formLanguage: x } = (0, p.T)(),
            v = (0, g.useRef)(null);
          return (
            (0, g.useEffect)(() => {
              v.current && v.current.scrollTo(0, 0);
            }, [l]),
            (0, i.jsx)("div", {
              className: (0, N.A)(
                "flex flex-col px-3  py-5 pb-0  h-full",
                "wide" === r && " pr-0",
                "wide" !== r && "mb-10"
              ),
              children: l
                ? (0, i.jsxs)(i.Fragment, {
                    children: [
                      (0, i.jsx)("div", {
                        className: "mb-2 mt-[7px]",
                        style: {
                          color: d.questionsColor,
                          fontWeight: 500,
                          fontSize: 16,
                        },
                        children: m,
                      }),
                      (0, i.jsx)("div", {
                        className:
                          "overflow-y-auto mt-2 pr-3 pl-[10px] -ml-[6px] py-1 overflow-x-hidden",
                        ref: v,
                        children: n.map((e) =>
                          (0, i.jsx)(
                            y.g8,
                            {
                              disabled: !1,
                              alignment: "left",
                              hideShadow: !0,
                              customHoverColor: d.extremelyFadedPrimaryColor,
                              sizingOverride: "small",
                              textStyles: { fontSize: 14, minHeight: 36 },
                              className: "mb-[10px] w-full ",
                              dataCy: "time-picker-list-option",
                              text: (0, i.jsxs)("div", {
                                children: [
                                  (0, i.jsx)("div", {
                                    className: (0, N.A)(
                                      "flex items-center justify-center ",
                                      "wide" !== r
                                        ? "min-w-[250px]"
                                        : "min-w-[140px]"
                                    ),
                                    style: { color: d.primaryColor },
                                    children: h()
                                      .utc(e.startTime)
                                      .tz(s)
                                      .locale(x)
                                      .format("LT")
                                      .replace(/(AM|PM)/, (e) =>
                                        e.toLowerCase()
                                      ),
                                  }),
                                  (0, i.jsx)("div", {
                                    children:
                                      e.seatsRemaining && o
                                        ? "".concat(
                                            e.seatsRemaining,
                                            " available"
                                          )
                                        : null,
                                  }),
                                ],
                              }),
                              backgroundColor: d.inputBackgroundColor,
                              style: {
                                borderColor: d.fadedPrimaryColor,
                                color: d.primaryColor,
                              },
                              onClick: async () => {
                                a(e.startTime);
                              },
                            },
                            e.startTime
                          )
                        ),
                      }),
                    ],
                  })
                : (0, i.jsxs)("div", {
                    className: (0, N.A)(
                      "h-full flex justify-center items-center flex-col text-center mr-5"
                    ),
                    style: { color: d.mediumFadedAnswersColor },
                    children: [
                      (0, i.jsx)(ek.U, {
                        className: "h-5 w-5 mb-2",
                        style: { color: d.mediumFadedAnswersColor },
                      }),
                      f("Choose a day to see available times."),
                    ],
                  }),
            })
          );
        },
        eS = l(571478),
        eT = l(240132),
        eE = l(14943),
        ez = l(579894),
        e_ = l.n(ez),
        eI = l(520721),
        eM = l(300074),
        eA = l(771066),
        eL = l(747075),
        eP = l(974681),
        eD = l(331542);
      let eF = (e) => {
          let { eventType: t } = e,
            {
              hosts: l,
              hostsError: r,
              loadingHosts: o,
              reloadHosts: d,
            } = (0, eM.Z)(),
            [c, m] = (0, g.useState)(),
            [h, f] = (0, g.useState)(),
            p = (0, u.C)(s.AHN).template,
            y = (0, b.nY)();
          if (o || !l)
            return (0, i.jsxs)("div", {
              className: "w-full flex flex-col justify-center items-center",
              children: [
                (0, i.jsx)(eh.Z, {}),
                r &&
                  (0, i.jsx)("div", {
                    className: "text-xs text-red-400 mt-2",
                    children: r,
                  }),
              ],
            });
          let C = l.map((e) => ({
            label: [e.firstName, e.lastName].filter(Boolean).join(" "),
            value: e.userId,
          }));
          return "round_robin" === t
            ? (0, i.jsxs)("div", {
                className: "w-full space-y-3",
                children: [
                  (0, i.jsx)("div", {
                    className: "text-lg font-medium",
                    children: "Set up event",
                  }),
                  (0, i.jsx)(Y.Z, {
                    label: "Select one or more potential meeting hosts",
                    rightLabel: (0, i.jsx)(i.Fragment, {
                      children: (0, i.jsx)(x.Z, {
                        title: "Refresh users with connected calendars",
                        mouseEnterDelay: 0.5,
                        placement: "right",
                        children: (0, i.jsx)(em.Z, {
                          theme: "transparent",
                          size: "extra_small",
                          removeRingOffset: !0,
                          onClick: () => {
                            d();
                          },
                          children: o
                            ? (0, i.jsx)(eh.Z, {
                                className: " text-gray-400 hover:text-gray-600",
                                size: "small",
                              })
                            : (0, i.jsx)(v.D, {
                                className:
                                  "h-4 w-4 text-gray-400 hover:text-gray-600 ",
                                "aria-hidden": "true",
                              }),
                        }),
                      }),
                    }),
                    children: (0, i.jsx)(eA.Z, {
                      options: C,
                      value: C.filter((e) =>
                        null == h ? void 0 : h.includes(Number(e.value))
                      ),
                      onChange: (e) => {
                        if (!Array.isArray(e)) {
                          f(void 0);
                          return;
                        }
                        f(e.map((e) => Number(e.value)));
                      },
                      isMulti: !0,
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className: "flex justify-end",
                    children: (0, i.jsx)(em.Z, {
                      theme: "primary",
                      disabled: !h || 0 === h.length,
                      onClick: () => {
                        h &&
                          0 !== h.length &&
                          y({
                            roundRobinSettings: (0, n._)(
                              (0, a._)({}, p.roundRobinSettings || {}),
                              { userIds: h }
                            ),
                          });
                      },
                      children: "Confirm",
                    }),
                  }),
                ],
              })
            : (0, i.jsxs)("div", {
                className: "w-full space-y-3",
                children: [
                  (0, i.jsx)("div", {
                    className: "text-lg font-medium",
                    children: "Set up event",
                  }),
                  (0, i.jsx)(Y.Z, {
                    label:
                      "collective" === t
                        ? "Who will organize this meeting?"
                        : "Who will host this meeting?",
                    rightLabel: (0, i.jsx)(i.Fragment, {
                      children: (0, i.jsx)(x.Z, {
                        title: "Refresh users with connected calendars",
                        mouseEnterDelay: 0.5,
                        placement: "right",
                        children: (0, i.jsx)(em.Z, {
                          theme: "transparent",
                          size: "extra_small",
                          removeRingOffset: !0,
                          onClick: () => {
                            d();
                          },
                          children: o
                            ? (0, i.jsx)(eh.Z, {
                                className: " text-gray-400 hover:text-gray-600",
                                size: "small",
                              })
                            : (0, i.jsx)(v.D, {
                                className:
                                  "h-4 w-4 text-gray-400 hover:text-gray-600 ",
                                "aria-hidden": "true",
                              }),
                        }),
                      }),
                    }),
                    children: (0, i.jsx)(eA.Z, {
                      options: C,
                      value: C.find((e) => e.value === c),
                      onChange: (e) => {
                        if (!e) {
                          m(void 0);
                          return;
                        }
                        m(Number(e.value));
                      },
                    }),
                  }),
                  (0, i.jsx)("div", {
                    className: "flex justify-end",
                    children: (0, i.jsx)(em.Z, {
                      theme: "primary",
                      disabled: !c,
                      onClick: () => {
                        c && y({ userId: c });
                      },
                      children: "Confirm",
                    }),
                  }),
                ],
              });
        },
        eZ = (e) => {
          let {
            mode: t,
            noRequiredHostSelected: l,
            missingRequiredRoundRobinHost: a,
            userHasConnectedCalendar: n,
            loadingCalendars: r,
            notEnoughScopes: s,
            hadErrorLoadingCalendar: o,
            isFetchingAvailability: d,
            usersWithErrors: c,
            evaluatedSchedulingTemplate: u,
            user: m,
          } = e;
          if ("edit" === t && (l || a))
            return (0, i.jsx)("div", {
              className:
                "absolute top-0 left-0 flex w-full h-full justify-center items-center z-[50] bg-gray-800/10 rounded-lg",
              children: (0, i.jsx)("div", {
                className:
                  "bg-white border-2 border-gray-300 rounded-md p-8 max-w-sm md:max-w-md w-full",
                children: (0, i.jsx)(eF, { eventType: u.eventType }),
              }),
            });
          let { eventType: h, userId: g } = u,
            f = "round_robin" !== h && m && m.id === g;
          return "edit" !== t || !f || n || r
            ? "edit" === t && f && s
              ? (0, i.jsx)("div", {
                  className:
                    "absolute top-0 left-0 flex w-full h-full justify-center items-center z-[50] bg-gray-800/10 rounded-lg",
                  children: (0, i.jsxs)(eE.Z, {
                    iconPosition: "top",
                    title: "Missing permission to view your calendar",
                    type: "warning",
                    className: "max-w-lg",
                    children: [
                      "Please",
                      " ",
                      (0, i.jsx)(e_(), {
                        href: "/home/scheduling/calendars",
                        className: "font-medium underline",
                        children: "try reconnecting",
                      }),
                      ", and check the boxes to grant access to your calendar",
                    ],
                  }),
                })
              : o && !d && c && c.length > 0
              ? (0, i.jsx)("div", {
                  className:
                    "absolute top-0 left-0 flex w-full h-full justify-center items-center z-[50] bg-gray-800/10 rounded-lg",
                  children: (0, i.jsx)(eE.Z, {
                    iconPosition: "top",
                    title: "Calendar not connected",
                    type: "warning",
                    className: "max-w-lg",
                    children:
                      "edit" === t &&
                      (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)("div", {
                            className: "mb-3",
                            children:
                              "The following users need to connect their calendars:",
                          }),
                          (0, i.jsx)("div", {
                            className: "mb-4 pl-2 border-l-2 border-amber-300",
                            children:
                              null == c
                                ? void 0
                                : c.map((e, t) =>
                                    (0, i.jsxs)(
                                      "div",
                                      {
                                        className: "py-1.5 font-medium",
                                        children: [
                                          e.firstName,
                                          " ",
                                          e.lastName,
                                        ],
                                      },
                                      t
                                    )
                                  ),
                          }),
                          (0, i.jsx)("div", {
                            children:
                              "Please ask them to connect their calendars, and ensure they grant access.",
                          }),
                        ],
                      }),
                  }),
                })
              : null
            : (0, i.jsx)("div", {
                className:
                  "absolute top-0 left-0 flex w-full h-full justify-center items-center z-[50] bg-gray-800/10 rounded-lg",
                children: (0, i.jsxs)(eE.Z, {
                  iconPosition: "top",
                  title: "Calendar not connected",
                  type: "warning",
                  className: "max-w-lg",
                  children: [
                    "Please",
                    " ",
                    (0, i.jsx)(e_(), {
                      href: "/home/scheduling/calendars",
                      className: "font-medium underline",
                      children: "connect your calendar",
                    }),
                    ", and check the boxes to grant access",
                  ],
                }),
              });
        },
        eY = (e) => {
          let {
              currentTimezone: t,
              evaluatedSchedulingTemplate: l,
              profile: a,
            } = e,
            [n, s] = (0, g.useState)(),
            d = (0, k.S8)(),
            { t: c } = (0, p.T)(),
            m = (0, u.C)(w.VU),
            h = (0, u.C)(o.UY),
            f = h.userId,
            x = (0, b.ug)(l, f);
          return (0, i.jsxs)("div", {
            className: "flex flex-col",
            children: [
              (0, i.jsx)("div", {
                children: (0, i.jsxs)("div", {
                  className: "flex justify-center items-center mt-10",
                  children: [
                    (0, i.jsx)("div", {
                      className:
                        "flex justify-center rounded-full h-12 w-12 items-center",
                      style: {
                        background: j()(m.primaryColor)
                          .alpha(0.1)
                          .hsl()
                          .string(),
                      },
                      children: (0, i.jsx)(r.nQ, { color: m.primaryColor }),
                    }),
                    (0, i.jsx)("div", {
                      className: "text-xl font-semibold ml-4",
                      style: { color: m.questionsColor },
                      children: "Event booked",
                    }),
                  ],
                }),
              }),
              (0, i.jsx)(ey.gU, {
                profile: a,
                eventStartTime: h.eventStartTime || void 0,
                eventEndTime: h.eventEndTime || void 0,
                eventTitle: l.title,
                locations: x,
                timezone: t,
                avatarType: l.avatarType,
                customAvatarImageUrl: l.customAvatarImageUrl,
                customAvatarTitle: l.customAvatarTitle,
              }),
              (0, i.jsx)("div", {
                className: "flex w-full justify-end p-6 px-8",
                children: (0, i.jsx)(y.g8, {
                  alignment: "center",
                  isLoading: n,
                  text: c("Continue") + " →",
                  sizingOverride: "small",
                  onClick: async () => {
                    s(!0), await d({}), s(!1);
                  },
                }),
              }),
            ],
          });
        },
        eO = (e) => {
          let t = e.getFullYear(),
            l = e.getMonth() + 1,
            a = e.getDate();
          return ""
            .concat(t, "-")
            .concat(l.toString().padStart(2, "0"), "-")
            .concat(a.toString().padStart(2, "0"));
        },
        eR = (e) => {
          let t = e.getDate(),
            l = e.getMonth() + 1,
            a = e.getFullYear();
          return ""
            .concat(a, "-")
            .concat(l < 10 ? "0".concat(l) : l, "-")
            .concat(t < 10 ? "0".concat(t) : t);
        },
        eV = (e) => {
          var t, l;
          let a = e.description || "",
            n = 0 + Math.ceil((e.title || "").length / 23),
            i =
              (null === (t = a.match(/<br\/>/g)) || void 0 === t
                ? void 0
                : t.length) || 0,
            r =
              (null === (l = a.match(/<\/p>/g)) || void 0 === l
                ? void 0
                : l.length) || 0,
            s = a.match(/<p>(.*?)<\/p>/g) || [],
            o =
              28 * n +
              (i +
                r +
                (s.reduce(
                  (e, t) => e + Math.ceil((0, c.stripHtmlTags)(t).length / 36),
                  0
                ) -
                  s.length)) *
                20;
          return o < 100
            ? 402
            : Math.min(402 + 50 * Math.ceil((o - 100) / 50), 650);
        };
      var eB = (e) => {
        var t, l, r, c, m;
        let { reschedulingEvent: x, WidgetEditorContainer: v } = e,
          { setSelectedTime: p } = (0, f.N)(),
          y = (0, u.C)(w.VU),
          { updateSchedulingModel: C, schedulingModel: j } = (0, f.H)(),
          T = j.eventStartTime,
          E = (0, u.C)(o.kf),
          [_, A] = (0, g.useState)(T ? new Date(T) : null),
          P = j.timezone || (0, eI.v)();
        (0, g.useEffect)(() => {
          let e = (0, eI.v)();
          !j.timezone && e && C((0, n._)((0, a._)({}, j), { timezone: e }));
        }, []);
        let [D, F] = (0, g.useState)(
            _ ? new Date(_.getFullYear(), _.getMonth(), 1) : new Date()
          ),
          [Z, Y] = (0, g.useState)(),
          O = (0, g.useRef)(!0),
          [R, V] = (0, g.useState)(!1),
          B = (0, u.C)(s.nBG),
          W = (0, u.C)(o.F9),
          q = (0, k.S8)(),
          U = (0, u.C)(s.VyW),
          H = (0, u.C)(s.Ajl),
          G = (0, u.C)(s.nbF),
          J = (0, g.useMemo)(
            () =>
              (0, eP.SB)(B, E, W, {
                translations: G,
                currentLanguage: H,
                defaultLanguage: U,
              }),
            [B, W, U, E, G, H]
          ),
          { getAvailabilityInfo: Q } = I(),
          X = (0, u.C)(d.Rx),
          K = h()(Z || D)
            .startOf("month")
            .add(9, "days")
            .format("YYYY-MM-DD"),
          $ =
            null == X
              ? void 0
              : null === (t = X.dateAvailabilities) || void 0 === t
              ? void 0
              : t[K],
          ee = !(null == X ? void 0 : X.dateAvailabilities) || !$,
          et = (0, u.C)(d.kA),
          el = (0, u.C)(o.gh),
          ea = (0, u.C)(d.Lj),
          en = (0, u.C)(d.bL),
          ei = (0, u.C)(d.V5),
          er = B.userId,
          es = "collective" === B.eventType ? B.collectiveUserIds : void 0,
          eo = (0, M.q)(J),
          ed = "min_hours" === J.minNotice ? 60 * J.minNoticeAmount : void 0,
          eu = "date_range" === J.dateRangeType ? J.dateRangeEnd : void 0,
          em = "date_range" === J.dateRangeType ? J.dateRangeStart : void 0,
          eh =
            "future_duration" === J.dateRangeType ? J.intoFutureAmount : void 0,
          eg = J.bufferEnabled ? J.beforeBufferMinutes : void 0,
          ef = J.bufferEnabled ? J.afterBufferMinutes : void 0,
          ex =
            "individual" === J.eventType && J.dailyEventLimitEnabled
              ? J.dailyEventLimit
              : void 0,
          ev =
            "round_robin" === B.eventType
              ? null === (l = B.roundRobinSettings) || void 0 === l
                ? void 0
                : l.userIds
              : void 0,
          ey = B.eventType,
          eC = B.maxSeats;
        (0, g.useEffect)(() => {
          if (!D) return;
          let e = er;
          if (
            ("round_robin" === ey
              ? (e = ev || null)
              : "collective" === ey && null != er && (e = [er, ...(es || [])]),
            null == e)
          )
            return;
          let t = {};
          ("individual" === ey || "group" === ey) &&
            "number" == typeof e &&
            J.availabilityId &&
            (t[e] = J.availabilityId);
          let l = Z || D,
            a = eO(new Date(l.getFullYear(), l.getMonth(), 1)),
            n = eO(new Date(l.getFullYear(), l.getMonth() + 1, 0)),
            i =
              J.startTimeIncrementMinutes && J.startTimeIncrementMinutes > 0
                ? J.startTimeIncrementMinutes
                : 30;
          (async () => {
            var l;
            let r = !!O.current;
            O.current = !1;
            let s = await Q({
              eventType: ey,
              mode: el,
              userId: e,
              timezone: P,
              startDate: a,
              endDate: n,
              eventDurationMins: eo,
              minNoticeMins: ed,
              bufferAfterMins: ef,
              bufferBeforeMins: eg,
              maxDate: eu,
              minDate: em,
              maxFutureDays: eh,
              startTimeIncrementMins: i,
              dailyEventLimit: ex,
              stepId: E,
              userAvailabilityIds: t,
              maxSeats: "group" === ey ? eC : void 0,
              findFirstAvailableDate: r,
            });
            if (!s || !r) return;
            let o =
              null ===
                (l = Object.entries(s.dateAvailabilities).find((e) => {
                  let [, t] = e;
                  return t.slots.length > 0;
                })) || void 0 === l
                ? void 0
                : l[0];
            if (!o) return;
            let d = D.getFullYear(),
              c = D.getMonth(),
              u = h()(o),
              m = u.get("year"),
              g = u.get("month");
            (d !== m || c !== g) && Y(u.toDate());
          })();
        }, [
          D,
          P,
          Q,
          er,
          eo,
          ed,
          es,
          eg,
          ef,
          eu,
          em,
          eh,
          J.startTimeIncrementMinutes,
          J.availabilityId,
          ey,
          ev,
          eC,
          et,
          ex,
          E,
        ]);
        let ej = (0, u.T)();
        (0, g.useEffect)(() => {
          "edit" === el &&
            ej(
              (0, eL.cK)({
                updates: { mode: T ? "booking_page" : "event_settings" },
              })
            );
        }, [el, T, ej]);
        let ek = (0, g.useRef)(null),
          eE = (0, u.C)(o.nx),
          { scheduleEvent: ez, loading: e_ } = L(),
          [eM, eA] = (0, g.useState)(!1),
          eF = async () => {
            if (T && eE) {
              if ("on_form_submission" === J.bookEventTiming) {
                eA(!0),
                  q({}).then((e) => {
                    let { bookingFailed: t } = e;
                    t && eA(!1);
                  });
                return;
              }
              V(!0), await ez(J);
            }
          },
          eB = _ ? eR(_) : void 0,
          eW =
            (_ &&
              eB &&
              (null == X
                ? void 0
                : null === (c = X.dateAvailabilities) || void 0 === c
                ? void 0
                : null === (r = c[eB]) || void 0 === r
                ? void 0
                : r.slots)) ||
            [],
          eq = (0, eS.Z)(),
          eU = (0, i.jsx)(ep.Z, {
            schedulingLayout: eq,
            wide: !!T,
            durationMins: eo,
            evaluatedSchedulingTemplate: J,
            currentTimezone: P,
            setCurrentTimezone: (e) => {
              C((0, n._)((0, a._)({}, j), { timezone: e }));
            },
            profile: null == X ? void 0 : X.profile,
            reschedulingEvent: x,
          }),
          eH = J.emailPrefill,
          eG = J.namePrefill,
          eJ = J.phonePrefill,
          eQ = (0, b.VJ)(B),
          eX = (0, i.jsx)(i.Fragment, {
            children: T
              ? (0, i.jsx)(i.Fragment, {
                  children: x
                    ? (0, i.jsx)(ew, {
                        currentTimezone: P,
                        onBack: () => p(null, eo),
                        reschedulingEvent: x,
                        startTime: T,
                        endTime: h()(T).add(eo, "minutes").toISOString(),
                      })
                    : (0, i.jsx)(ec, {
                        emailPrefill: eH,
                        namePrefill: eG,
                        onBack: () => p(null, eo),
                        onConfirm: eF,
                        isLoadingNextStep: e_ || eM,
                        phonePrefill: eJ,
                        collectPhone: eQ,
                        evaluatedSchedulingTemplate: J,
                        WidgetEditorContainer: v,
                      }),
                })
              : (0, i.jsxs)(i.Fragment, {
                  children: [
                    (0, i.jsx)(eb, {
                      loading: ee,
                      selectedDay: _,
                      onDayClick: (e) => {
                        if (
                          (null == _ ? void 0 : _.toISOString()) ===
                          e.toISOString()
                        )
                          A(null);
                        else if (
                          ((0, eD.flushSync)(() => {
                            A(e), p(null, eo);
                          }),
                          !(0, S.zd)())
                        ) {
                          var t;
                          null === (t = ek.current) ||
                            void 0 === t ||
                            t.scrollIntoView({ behavior: "smooth" });
                        }
                      },
                      viewedMonth: Z || D,
                      availableDates: (e) => {
                        var t, l;
                        let a = eR(e);
                        return !!(null == X
                          ? void 0
                          : null === (l = X.dateAvailabilities) || void 0 === l
                          ? void 0
                          : null === (t = l[a]) || void 0 === t
                          ? void 0
                          : t.slots.length);
                      },
                      dateAvailability:
                        null == X ? void 0 : X.dateAvailabilities,
                      onMonthChange: (e) => {
                        F(e), Y(void 0);
                      },
                    }),
                    (0, i.jsx)("div", {
                      ref: ek,
                      className: (0, N.A)(
                        " flex h-full ",
                        "wide" === eq && "min-w-[224px] max-w-[224px]"
                      ),
                      children: ee
                        ? (0, i.jsx)("div", { className: "w-full flex h-full" })
                        : (0, i.jsx)(eN, {
                            schedulingLayout: eq,
                            selectedDay: _,
                            selectedTime: T,
                            onTimeSelect: (e) => {
                              p(e, eo);
                            },
                            slots: eW,
                            currentTimezone: P,
                            showRemainingSeats:
                              "group" === J.eventType && J.showRemainingSeats,
                          }),
                    }),
                  ],
                }),
          }),
          {
            hasConnected: eK,
            notEnoughScopes: e$,
            loadingCalendars: e0,
          } = (0, eT.ST)(),
          e8 = (0, u.C)(z.dy),
          e5 =
            ("individual" === J.eventType || "collective" === J.eventType) &&
            (null == J.userId || J.userId < 0),
          e6 =
            "round_robin" === J.eventType &&
            (!(null === (m = J.roundRobinSettings) || void 0 === m
              ? void 0
              : m.userIds) ||
              0 === J.roundRobinSettings.userIds.length);
        if (j.eventId && "edit" !== el && !R)
          return (0, i.jsx)(eY, {
            currentTimezone: P,
            evaluatedSchedulingTemplate: J,
            profile: null == X ? void 0 : X.profile,
          });
        let e1 = eV(J),
          e2 =
            "wide" === eq &&
            (_ && !T ? (e1 > 550 ? e1 : 550) : T ? void 0 : e1);
        return (0, i.jsxs)("div", {
          translate: "no",
          className: (0, N.A)(
            "flex rounded-lg duration-500 transition-[height]",
            "wide" === eq ? "justify-between" : "justify-center",
            "narrow" === eq ? "flex-col" : "items-start flex-row",
            "center_with_banner" === y.formPosition && "sm:mt-[14px]",
            "edit" === el && "relative",
            null == e2 && "min-h-[402px]"
          ),
          style: (0, a._)(
            { borderColor: y.borderColor },
            e2 ? { height: e2 } : {}
          ),
          "data-cy": "native-scheduler",
          children: [
            "wide" !== eq
              ? (0, i.jsxs)("div", {
                  className: "flex flex-col w-full items-center",
                  children: [
                    eU,
                    (0, i.jsx)("div", {
                      className: (0, N.A)("flex w-full flex-col items-center"),
                      children: eX,
                    }),
                  ],
                })
              : (0, i.jsxs)(i.Fragment, { children: [eU, eX] }),
            (0, i.jsx)(eZ, {
              mode: el,
              noRequiredHostSelected: e5,
              missingRequiredRoundRobinHost: e6,
              userHasConnectedCalendar: eK,
              loadingCalendars: e0,
              notEnoughScopes: e$,
              hadErrorLoadingCalendar: ea,
              isFetchingAvailability: en,
              usersWithErrors: ei,
              evaluatedSchedulingTemplate: J,
              user: e8,
            }),
          ],
        });
      };
    },
  },
]);
