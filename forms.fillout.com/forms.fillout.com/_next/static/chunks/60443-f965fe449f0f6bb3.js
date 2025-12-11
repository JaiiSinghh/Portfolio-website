(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [60443],
  {
    813065: function (e, t, i) {
      var s = {
        "./ar": [749255, 49255],
        "./ar.tsx": [749255, 49255],
        "./ca": [800398, 398],
        "./ca.tsx": [800398, 398],
        "./cs": [737339, 37339],
        "./cs.tsx": [737339, 37339],
        "./da": [29458, 29458],
        "./da.tsx": [29458, 29458],
        "./de": [792382, 92382],
        "./de.tsx": [792382, 92382],
        "./el": [169973, 69973],
        "./el.tsx": [169973, 69973],
        "./en": [180247],
        "./en.tsx": [180247],
        "./es": [805784, 5784],
        "./es.tsx": [805784, 5784],
        "./fi": [527832, 27832],
        "./fi.tsx": [527832, 27832],
        "./fil": [727423, 27423],
        "./fil.tsx": [727423, 27423],
        "./fr": [620932, 20932],
        "./fr.tsx": [620932, 20932],
        "./he": [716950, 16950],
        "./he.tsx": [716950, 16950],
        "./hi": [564367, 64367],
        "./hi.tsx": [564367, 64367],
        "./hr": [284381, 84381],
        "./hr.tsx": [284381, 84381],
        "./hu": [120050, 20050],
        "./hu.tsx": [120050, 20050],
        "./id": [449271, 49271],
        "./id.tsx": [449271, 49271],
        "./is": [575435, 75435],
        "./is.tsx": [575435, 75435],
        "./it": [158830, 58830],
        "./it.tsx": [158830, 58830],
        "./ja": [374310, 74310],
        "./ja.tsx": [374310, 74310],
        "./ko": [544654, 44654],
        "./ko.tsx": [544654, 44654],
        "./ne": [413586, 13586],
        "./ne.tsx": [413586, 13586],
        "./nl": [133713, 33713],
        "./nl.tsx": [133713, 33713],
        "./no": [229976, 29976],
        "./no.tsx": [229976, 29976],
        "./pl": [776147, 76147],
        "./pl.tsx": [776147, 76147],
        "./pt": [880048, 80048],
        "./pt.tsx": [880048, 80048],
        "./ro": [804394, 4394],
        "./ro.tsx": [804394, 4394],
        "./ru": [330020, 30020],
        "./ru.tsx": [330020, 30020],
        "./si": [656192, 56192],
        "./si.tsx": [656192, 56192],
        "./sk": [944299, 44299],
        "./sk.tsx": [944299, 44299],
        "./sr": [897430, 97430],
        "./sr.tsx": [897430, 97430],
        "./sv": [682232, 82232],
        "./sv.tsx": [682232, 82232],
        "./tr": [245626, 45626],
        "./tr.tsx": [245626, 45626],
        "./types": [598441, 98441],
        "./types.ts": [598441, 98441],
        "./uk": [41163, 41163],
        "./uk.tsx": [41163, 41163],
        "./ur": [977793, 77793],
        "./ur.tsx": [977793, 77793],
        "./vi": [704440, 4440],
        "./vi.tsx": [704440, 4440],
        "./zh": [410396, 10396],
        "./zh-CHT": [646602, 46602],
        "./zh-CHT.tsx": [646602, 46602],
        "./zh.tsx": [410396, 10396],
      };
      function r(e) {
        if (!i.o(s, e))
          return Promise.resolve().then(function () {
            var t = Error("Cannot find module '" + e + "'");
            throw ((t.code = "MODULE_NOT_FOUND"), t);
          });
        var t = s[e],
          r = t[0];
        return Promise.all(t.slice(1).map(i.e)).then(function () {
          return i(r);
        });
      }
      (r.keys = function () {
        return Object.keys(s);
      }),
        (r.id = 813065),
        (e.exports = r);
    },
    399489: function (e, t, i) {
      "use strict";
      i.d(t, {
        k: function () {
          return n;
        },
      });
      var s = i(481307),
        r = i(214126),
        l = i.n(r);
      let n = async (e, t) => {
        try {
          let i = await fetch(e);
          if (!i.ok) {
            let e = await i.json();
            if ("string" == typeof e.message) throw Error(e.message);
            throw Error(JSON.stringify(e));
          }
          let s = await i.blob(),
            r = window.URL.createObjectURL(s),
            n = document.createElement("a");
          (n.style.display = "none"),
            (n.href = r),
            (n.id = "download-link-".concat(l().generate()));
          let a = t,
            o = !0,
            d = i.headers.get("Content-Disposition");
          if (d) {
            let e = /filename\*="?(.+)"?/,
              t = d.match(e);
            if (
              ((null == t ? void 0 : t.length) ||
                ((e = /filename="?(.+)"?/), (t = d.match(e)), (o = !1)),
              t && t.length > 1 && ((a = t[1]), o))
            ) {
              let e = a.replace("UTF-8''", "");
              a = decodeURIComponent(e);
            }
          }
          (n.download = a),
            document.body.appendChild(n),
            n.click(),
            window.URL.revokeObjectURL(r);
        } catch (e) {
          throw ((0, s.p)(e), e);
        }
      };
    },
    463713: function (e, t, i) {
      "use strict";
      i.d(t, {
        T: function () {
          return o;
        },
      });
      var s = i(374959),
        r = i(827378),
        l = i(757332),
        n = i(60074),
        a = i(180247);
      let o = (e) => {
        let [t, o] = (0, r.useState)(),
          d = (0, s.C)(l.VyW),
          u = (0, s.C)(l.Ajl),
          c = (0, r.useMemo)(() => e || u || d, [e, u, d]);
        return (
          (0, r.useEffect)(() => {
            let e = !0;
            if (c)
              return (
                i(813065)("./".concat(c))
                  .then((t) => {
                    e && o(t.default);
                  })
                  .catch((e) => {
                    (0, n.Tb)(e);
                  }),
                () => {
                  e = !1;
                }
              );
          }, [c]),
          {
            t: (i, s) =>
              !t && s && "en" !== e ? "" : (t || a.default)[i] || i,
            formLanguage: c,
          }
        );
      };
    },
    180247: function (e, t, i) {
      "use strict";
      i.r(t);
      var s = i(824246);
      let r = {
        Other: "Other",
        "Type your answer": "Type your answer",
        "Add signature": "Add signature",
        "Drag & drop a file or browse": (0, s.jsxs)(s.Fragment, {
          children: [
            "Drag & drop a file or",
            " ",
            (0, s.jsx)("span", {
              className: "cursor-pointer underline",
              children: "browse",
            }),
          ],
        }),
        "Invalid file type": "Invalid file type",
        "Field is required": "Field is required",
        "Field does not match the desired format":
          "Field does not match the desired format",
        "Field is invalid": "Field is invalid",
        "Field must be at least {minLength} characters long": (e) =>
          "Field must be at least ".concat(e, " characters long"),
        "Field must be no more than {maxLength} characters long": (e) =>
          "Field must be no more than ".concat(e, " characters long"),
        "Must select at least {minLength} options": (e) =>
          "Must select at least ".concat(e, " option(s)"),
        "Must select no more than {maxLength} options": (e) =>
          "Must select no more than ".concat(e, " option(s)"),
        "Sign in": "Sign in",
        "Enter password to continue": "Enter password to continue",
        "Enter password": "Enter password",
        Email: "Email",
        "Login to continue": "Login to continue",
        "Sign out": "Sign out",
        Address: "Address",
        "Address Line 2": (0, s.jsxs)("div", {
          className: "flex whitespace-nowrap",
          children: [
            "Address Line 2 ",
            (0, s.jsx)("div", {
              className: "italic ml-1",
              children: "(Optional)",
            }),
          ],
        }),
        City: "City",
        "State / Province": "State / Province",
        "ZIP / Postal code": "ZIP / Postal code",
        Country: "Country",
        Pay: "Pay",
        "Max file size is {size} MB": (e) =>
          "Max file size is ".concat(e, " MB"),
        "File is too large": "File is too large",
        "Please wait for all files to finish uploading on this page":
          "Please wait for all files to finish uploading on this page",
        "Ranking set": "Ranking set",
        Clear: "Clear",
        Unanswered: "Unanswered",
        "You have a submission in progress. Would you like to continue?":
          "You have a submission in progress. Would you like to continue?",
        Continue: "Continue",
        "Start again": "Start again",
        Edit: "Edit",
        Latitude: "Latitude",
        Longitude: "Longitude",
        Loading: "Loading",
        "You scored": "You scored",
        "cookie-message":
          "Fillout uses cookies to persist your login and form submission if you navigate away from this tab. See the",
        "cookie policy": "cookie policy",
        "I accept": "I accept",
        Send: "Send",
        "Please enter an email address": "Please enter an email address",
        "Link sent": "Link sent",
        Done: "Done",
        Skip: "Skip",
        "Schedule meeting": "Schedule meeting",
        Back: "Back",
        "Edit color": "Edit color",
        "Pick a color": "Pick a color",
        "Check your email and provide the pin below":
          "Check your email and provide the pin below",
        "Make sure to check your spam folder.":
          "Make sure to check your spam folder.",
        "Resend pin": "Resend pin",
        "Verify email": "Verify email",
        "Sign in with SSO": "Sign in with SSO",
        "You have a submission in progress":
          "You have a submission in progress",
        "View past submissions": "View past submissions",
        "In progress": "In progress",
        "Last updated": "Last updated",
        "Resume submission": "Resume submission",
        "New submission": "New submission",
        "Past submissions": "Past submissions",
        "Submitting as": "Submitting as",
        "Edit submission": "Edit submission",
        "This response was already submitted":
          "This response was already submitted",
        "No submissions yet": "No submissions yet",
        Completed: "Completed",
        "You have already submitted this form":
          "You have already submitted this form",
        "Contact the form owner for more details.":
          "Contact the form owner for more details.",
        "Choose a day to see available times.":
          "Choose a day to see available times.",
        "Your information": "Your information",
        "You'll receive a call at this number.":
          "You'll receive a call at this number.",
        "Phone Number": "Phone Number",
        Name: "Name",
        "Guest emails": "Guest emails",
        "Add guests": "Add guests",
        "Schedule event": "Schedule event",
        Organizer: "Organizer",
        "No times available in {month}": (e) =>
          "No times available in ".concat(e),
        "See next month": "See next month",
        "{hours} hours and {minutes} minutes": (e, t) => {
          let i = 1 === t ? "minute" : "minutes",
            s = 1 === e ? "hour" : "hours";
          return 0 === e
            ? "".concat(t, " ").concat(i)
            : 0 === t
            ? "".concat(e, " ").concat(s)
            : "".concat(e, " ").concat(s, " and ").concat(t, " ").concat(i);
        },
        "Reschedule event": "Reschedule event",
        Add: "Add",
        Or: "Or",
        Total: "Total",
        "Upload complete": "Upload complete",
        "tap to undo": "tap to undo",
        Change: "Change",
        Uploading: "Uploading",
        "tap to cancel": "tap to cancel",
        Next: "Next",
        Submit: "Submit",
        "Your verification code": "Your verification code",
        "Your verification pin is valid for one-time use and expires in 30 minutes. Do not forward or share this email.":
          "Your verification pin is valid for one-time use and expires in 30 minutes. Do not forward or share this email.",
      };
      t.default = r;
    },
    407303: function (e, t, i) {
      "use strict";
      i.d(t, {
        $H: function () {
          return n;
        },
        Gz: function () {
          return r;
        },
        kU: function () {
          return l;
        },
        tv: function () {
          return s;
        },
      });
      let s = [
          "DD/MM/YYYY",
          "MM/DD/YYYY",
          "YYYY/MM/DD",
          "DD.MM.YYYY",
          "YYYY-MM-DD",
          "MMM D, YYYY",
          "MMMM D, YYYY",
          "YYYY-MM-DD",
          "M/D/YYYY",
          "D/M/YYYY",
          "DD-MM-YYYY",
          "MM-DD-YYYY",
          "MMMM Do, YYYY",
          "M/D/YYYY",
        ],
        r = s.reduce(
          (e, t) => ("string" != typeof t ? e : Math.min(e, t.length)),
          10
        ),
        l = "MM/DD/YYYY",
        n = "MMM Do, yyyy";
    },
    610075: function (e, t, i) {
      "use strict";
      i.d(t, {
        YW: function () {
          return b;
        },
        dp: function () {
          return y;
        },
        t6: function () {
          return j;
        },
      });
      var s = i(835477),
        r = i(824246),
        l = i(852260),
        n = i(641940),
        a = i(544098),
        o = i(727124),
        d = i.n(o),
        u = i(448591),
        c = i(757332),
        h = i(950609),
        m = i(374959),
        f = i(871866),
        C = i.n(f),
        x = i(569363),
        p = i(734100),
        g = i(709599),
        w = i(332484),
        v = i(738858),
        M = i(22394);
      let b = (e) => {
          let { error: t, widgetId: i } = e,
            n = (0, m.C)(v.VU);
          return (0, r.jsxs)("div", {
            className: (0, x.A)(
              "flex items-center mt-2",
              w.Z.errorValidationMessage
            ),
            style: (0, s._)(
              { color: n.errorColor || C().red[400] },
              n.formElementSizes.questionCaptionSize
            ),
            role: "status",
            "aria-live": "polite",
            id: "".concat(i, "-error-sub-label"),
            children: [
              (0, r.jsx)("div", {
                children: (0, r.jsx)(l.$, {
                  className: (0, x.A)(
                    "large" === n.formSizing ? "w-5 h-5 mr-2" : "w-4 h-4 mr-1"
                  ),
                  "aria-hidden": !0,
                }),
              }),
              t,
            ],
          });
        },
        y = (e) => {
          let { caption: t, widgetId: i } = e,
            s = (0, m.C)(v.VU),
            l = (0, m.C)(c.J$G),
            o = "center" === s.formAlignment ? "center" : void 0;
          return (0, r.jsx)(u.v, {
            sizing: s.formElementSizes,
            color: s.questionsCaptionColor || s.questionsColor,
            className: w.Z.captions,
            defaultBold: s.bold,
            rightToLeft: l,
            textSizingOverride: {
              pSize: s.formElementSizes.questionCaptionSize,
            },
            children: (0, r.jsx)(n.Z, {
              value: t,
              styleOverrides: a.oZ,
              className: a.K5,
              rightToLeft: l,
              textAlign: o,
              widgetId: i,
              isDescription: !0,
            }),
          });
        },
        j = (e) => {
          let { widgetId: t, text: i } = e,
            s = (0, m.C)(v.VU),
            l = (0, m.C)(c.zRe) === t;
          return (0, r.jsx)("div", {
            className: (0, x.A)(
              "italic truncate duration-200",
              "medium" === s.formSizing && "!font-medium text-base",
              "large" === s.formSizing && "text-2xl mb-[2px] !font-semibold",
              "small" === s.formSizing && "text-sm",
              "extra_small" === s.formSizing && "text-xs",
              l && "pt-1 pb-1 pl-2 pr-8"
            ),
            style: { color: d()(s.questionsColor).fade(0.6).string() },
            children: i || "Type your question here",
          });
        },
        V = (e) => {
          let {
              unevaluatedTemplate: t,
              evaluatedTemplate: i,
              children: s,
              widgetId: l,
              rightLabel: n,
              rightLabelClassName: o,
              noBottomMargin: d,
              isRequired: u,
              error: f,
              dontRenderLabel: C,
            } = e,
            M = (0, m.C)(v.VU),
            V = (0, m.C)(h.gh),
            Y = (0, m.C)(c.zRe) === l,
            E = !!(null == i ? void 0 : i.placeholder),
            S = !i.label || (0, p.isRichLabelEmpty)(i.label),
            L = E && S && !Y,
            k = g.m[M.formPosition].shouldCenter;
          return C
            ? (0, r.jsx)(r.Fragment, { children: s })
            : (0, r.jsxs)("div", {
                className: "flex flex-col",
                "data-cy": "widget-with-label",
                children: [
                  (0, r.jsxs)("div", {
                    className: (0, x.A)(
                      "w-full font-medium",
                      !d &&
                        "large" === M.formSizing &&
                        (k ? "mb-[18px]" : "mb-[14px]"),
                      !d &&
                        "medium" === M.formSizing &&
                        (k ? "mb-[14px]" : "mb-[12px]"),
                      !d && "small" === M.formSizing && "mb-[9px]",
                      !d && "extra_small" === M.formSizing && "mb-1",
                      S && "edit" !== V && "!mb-[0px]"
                    ),
                    children: [
                      (0, r.jsxs)("div", {
                        className: (0, x.A)(
                          "flex w-full justify-between items-center",
                          w.Z.questionLabel
                        ),
                        children: [
                          !L &&
                            (0, r.jsx)(a.ZP, {
                              evaluatedLabel: i.label,
                              unevaluatedLabel: t.label,
                              widgetId: l,
                              widgetKey: "label",
                              isRequired: u,
                              placeholder: () => (0, r.jsx)(j, { widgetId: l }),
                              isQuestionLabel: !0,
                            }),
                          n &&
                            (0, r.jsx)("div", {
                              className: (0, x.A)("flex justify-end", o),
                              children: n,
                            }),
                        ],
                      }),
                      i.caption &&
                        !(0, p.isRichLabelEmpty)(i.caption) &&
                        (0, r.jsx)("div", {
                          className: (0, x.A)(
                            "whitespace-pre-line",
                            "extra_small" === M.formSizing && "mt-[1px]",
                            "small" === M.formSizing && "mt-[0px]",
                            "medium" === M.formSizing && "mt-[1px] sm:mt-[2px]",
                            "large" === M.formSizing && "mt-[4px] sm:mt-[2px]",
                            "center" === M.formAlignment && "text-center"
                          ),
                          children: (0, r.jsx)(y, {
                            caption: i.caption,
                            widgetId: l,
                          }),
                        }),
                    ],
                  }),
                  s,
                  f && (0, r.jsx)(b, { error: f }),
                ],
              });
        };
      t.ZP = (e) => {
        let {
            unevaluatedTemplate: t,
            evaluatedTemplate: i,
            children: s,
            modelValue: l,
            widgetType: n,
            widgetId: a,
            rightLabel: o,
            rightLabelClassName: d,
            noBottomMargin: u,
            rootWidgetModelValue: c,
            dontRenderLabel: f,
          } = e,
          C = (0, m.C)(h.JW),
          x = (0, M.Qy)(),
          p = (() => {
            if (C)
              for (let e of M.NB) {
                let t = null;
                if ("required" === e) "required" in i && (t = i.required);
                else if ("condition" === e) t = i[e];
                else {
                  let s = i[e];
                  void 0 !== s && (t = s);
                }
                let s = x(e, l, t, i, n, c);
                if (!s.isValid) {
                  if (i.validationErrorMessage && !s.didFailCustomValidation)
                    return i.validationErrorMessage;
                  return s.defaultErrorMessage;
                }
              }
          })(),
          g = i.required;
        return "Checkbox" === n
          ? (0, r.jsxs)("div", {
              className: "flex flex-col",
              children: [
                (0, r.jsx)("div", { className: "flex", children: s }),
                p && (0, r.jsx)(b, { error: p, widgetId: a }),
              ],
            })
          : (0, r.jsx)(V, {
              dontRenderLabel: f,
              unevaluatedTemplate: t,
              evaluatedTemplate: i,
              widgetId: a,
              rightLabel: o,
              rightLabelClassName: d,
              noBottomMargin: u,
              isRequired: g,
              error: p,
              rootWidgetModelValue: c,
              children: s,
            });
      };
    },
    22394: function (e, t, i) {
      "use strict";
      i.d(t, {
        NB: function () {
          return u;
        },
        Qy: function () {
          return m;
        },
        h3: function () {
          return c;
        },
      });
      var s = i(346125),
        r = i(734100),
        l = i(911611),
        n = i.n(l),
        a = i(156141),
        o = i.n(a),
        d = i(463713);
      let u = [
          "required",
          "minLength",
          "maxLength",
          "minSelection",
          "maxSelection",
          "regex",
          "condition",
        ],
        c = (e, t) => null != t.template[e] && "" !== t.template[e],
        h = (e) => {
          if (null == e) return null;
          if ("number" == typeof e) return e;
          if ("string" != typeof e) return null;
          let t = parseInt(e);
          return isNaN(t) ? null : t;
        },
        m = () => {
          let { t: e } = (0, d.T)();
          return (t, i, l, a, d, u) => {
            let c = s.wY[d],
              m = c.customValidation;
            if (m) {
              let t = m(i, a, a.validationErrorMessage, u, e);
              if (t)
                return {
                  isValid: !1,
                  defaultErrorMessage: t,
                  didFailCustomValidation: !0,
                };
            }
            if (null == l || "" === l) return { isValid: !0 };
            let f = !!a.required;
            if (
              "required" !== t &&
              !f &&
              o()(i, r.SHARED_WIDGETS[d].docs.emptyValue)
            )
              return { isValid: !0 };
            switch (t) {
              case "required": {
                let t = e("Field is required");
                if (l) {
                  if (c.customRequiredCheck) {
                    let e = c.customRequiredCheck(i, a);
                    return { isValid: !e, defaultErrorMessage: e };
                  }
                  if (Array.isArray(i))
                    return {
                      isValid: i.length > 0,
                      defaultErrorMessage: i.length > 0 ? void 0 : t,
                    };
                  if (
                    (n()(r.SHARED_WIDGETS[d].docs.emptyValue) &&
                      o()(i, r.SHARED_WIDGETS[d].docs.emptyValue)) ||
                    (!i && 0 !== i)
                  )
                    return { isValid: !1, defaultErrorMessage: t };
                }
                return { isValid: !0 };
              }
              case "minLength": {
                let t = h(l);
                if (null != t && "string" == typeof i) {
                  if (i.length >= t) return { isValid: !0 };
                  let s = h(a.minLength);
                  return {
                    isValid: !1,
                    defaultErrorMessage: e(
                      "Field must be at least {minLength} characters long"
                    )(s),
                  };
                }
                return { isValid: !0 };
              }
              case "maxLength": {
                let t = h(l);
                if (null != t && "string" == typeof i) {
                  if (i.length <= t) return { isValid: !0 };
                  let s = h(a.maxLength);
                  return {
                    isValid: !1,
                    defaultErrorMessage: e(
                      "Field must be no more than {maxLength} characters long"
                    )(s),
                  };
                }
                return { isValid: !0 };
              }
              case "minSelection": {
                let t = h(l);
                if (null != t && Array.isArray(i)) {
                  if (i.length >= t) return { isValid: !0 };
                  let s = h(a.minSelection);
                  return {
                    isValid: !1,
                    defaultErrorMessage: e(
                      "Must select at least {minLength} options"
                    )(s),
                  };
                }
                return { isValid: !0 };
              }
              case "maxSelection": {
                let t = h(l);
                if (null != t && Array.isArray(i)) {
                  if (i.length <= t) return { isValid: !0 };
                  let s = h(a.maxSelection);
                  return {
                    isValid: !1,
                    defaultErrorMessage: e(
                      "Must select no more than {maxLength} options"
                    )(s),
                  };
                }
                return { isValid: !0 };
              }
              case "regex": {
                let t = e("Field does not match the desired format");
                if (null != l && "regex" === a.validationPattern) {
                  let e = i;
                  if (
                    (c.getValidationValue && (e = c.getValidationValue(i)),
                    "string" == typeof e || "number" == typeof e)
                  )
                    try {
                      let i = RegExp(l, "g"),
                        s = !!String(e).match(i);
                      return {
                        isValid: s,
                        defaultErrorMessage: s ? void 0 : t,
                      };
                    } catch (e) {
                      return {
                        isValid: !1,
                        defaultErrorMessage:
                          "Invalid regular expression. ".concat(e),
                      };
                    }
                  return { isValid: !1, defaultErrorMessage: t };
                }
                return { isValid: !0 };
              }
              case "condition":
                if (null != l && "condition" === a.validationPattern && !l)
                  return {
                    isValid: !1,
                    defaultErrorMessage: e("Field is invalid"),
                  };
                return { isValid: !0 };
              default:
                throw Error("Unhandled validationType: ".concat(t));
            }
          };
        };
    },
    898626: function (e, t, i) {
      "use strict";
      i.d(t, {
        Jn: function () {
          return u;
        },
        Z6: function () {
          return h;
        },
        _E: function () {
          return c;
        },
        ds: function () {
          return o;
        },
        hF: function () {
          return d;
        },
        tS: function () {
          return a;
        },
      });
      var s = i(824246),
        r = i(871866),
        l = i.n(r),
        n = i(39007);
      let a = {
          pink: l().pink[500],
          blue: l().sky[400],
          yellow: l().amber[400],
          green: l().green[400],
        },
        o = (e) => {
          let { scale: t = 1, textColor: i = n.Jv.black, className: r } = e;
          return (0, s.jsxs)("svg", {
            width: 100 * t,
            height: 25 * t,
            viewBox: "0 0 115 30",
            fill: i,
            xmlns: "http://www.w3.org/2000/svg",
            className: r,
            children: [
              (0, s.jsx)("path", {
                d: "M62.3302 6.99219C69.1627 6.99219 72.6168 10.6741 72.6168 18.0379C72.6168 21.5301 71.554 24.8704 69.8459 26.8062C68.1378 28.7421 65.3669 29.7669 61.9127 29.7669C58.5724 29.7669 56.1051 28.856 54.5109 27.0719C52.7269 25.0981 51.6641 21.7578 51.6641 18C51.6641 10.7121 55.2701 6.99219 62.3302 6.99219ZM62.2543 13.7107C59.5593 13.7107 58.1549 15.4568 58.1549 18.7591C58.1549 22.3272 59.5973 24.339 62.1404 24.339C64.6836 24.339 66.164 22.2133 66.164 18.5694C66.164 15.3429 64.8734 13.7107 62.2543 13.7107Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M95.2985 7.75195V29.0084H88.4661V26.7689C88.4661 26.0477 88.504 25.8579 88.6938 24.4914H88.4661C87.8208 26.3513 87.3653 27.1485 86.4923 27.9835C85.3156 29.1602 83.6834 29.7676 81.8614 29.7676C79.6219 29.7676 77.6481 28.8566 76.5473 27.3003C75.9399 26.4273 75.4465 24.9469 75.2947 23.3147C75.2567 22.6694 75.2188 21.3788 75.2188 18.1145V7.75195H82.3548V17.9247C82.3548 21.3409 82.3928 21.6446 82.8103 22.3658C83.2658 23.087 84.063 23.5045 85.0499 23.5045C86.3784 23.5045 87.4412 22.7453 87.8587 21.5307C88.1244 20.6956 88.1624 20.316 88.1624 17.9247V7.75195H95.2985Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M41.8672 29.0537V0.806641H48.9289V29.0537H41.8672Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M31.1094 29.0537V0.806641H38.3393V29.0537H31.1094Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M0 3.83203H17.15V10.168H6.70099V14.3406H17.15V20.2213H6.70099V29.0526H0V3.83203Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M20.4375 29.0087L20.4375 7.98242C21.7281 8.47587 22.5631 8.6277 23.8917 8.6277C25.1822 8.6277 26.2071 8.43792 27.5736 7.98242L27.5736 29.0087H20.4375Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                d: "M23.9284 6.74414C21.1852 6.74414 19.7983 5.78411 19.7983 3.86406C19.7983 2.95351 20.225 2.08256 20.9109 1.5778C21.5967 1.07305 22.7092 0.805824 24.0961 0.805824C25.4372 0.805824 26.4278 1.04336 27.0679 1.50852C27.7842 2.02318 28.2109 2.89413 28.2109 3.87395C28.2109 5.77422 26.7631 6.74414 23.9284 6.74414Z",
                fill: i,
              }),
              (0, s.jsx)("path", {
                fillRule: "evenodd",
                clipRule: "evenodd",
                d: "M102.777 3.77539C102.777 9.16515 100.882 10.1374 97.3516 10.1374V14.3178H100.882C100.73 16.5573 100.692 17.9238 100.692 20.0874C100.692 23.9212 101.033 25.857 101.944 27.2994C102.969 28.8937 104.981 29.7667 107.638 29.7667C110.371 29.7667 112.155 29.0455 114.015 27.1856V22.251C112.876 23.6934 111.662 24.3387 110.181 24.3387C109.27 24.3387 108.473 23.9591 108.094 23.3518C107.676 22.7065 107.524 21.7196 107.524 19.9736C107.524 17.5442 107.41 14.3178 107.41 14.3178H114.015V7.73396H107.41V3.77539H102.777Z",
                fill: i,
              }),
            ],
          });
        },
        d = (e) => {
          let { scale: t = 1, singleColor: i, className: r } = e;
          return (0, s.jsxs)("svg", {
            width: 30 * t,
            height: 30 * t,
            viewBox: "0 0 201 201",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: r,
            children: [
              (0, s.jsxs)("g", {
                clipPath: "url(#clip0_28_41)",
                children: [
                  (0, s.jsx)("rect", {
                    x: "0.298462",
                    y: "0.702148",
                    width: "200",
                    height: "200",
                    rx: "18.75",
                    fill: "#FFC738",
                  }),
                  (0, s.jsx)("path", {
                    d: "M277.228 270.533C205.972 341.789 131.573 339.437 54.8208 262.685C18.4229 226.287 -5.30829 180.387 -7.67139 142.396C-10.0345 104.405 8.18181 64.8251 44.2056 28.8013C79.0418 -6.0349 114.268 -22.2711 149.489 -20.3029C188.667 -18.3359 234.567 5.39525 273.734 44.5625C349.695 120.523 350.859 196.902 277.228 270.533Z",
                    fill: "#FFEEC2",
                    fillOpacity: "0.4",
                  }),
                  (0, s.jsx)("path", {
                    d: "M270.225 262.449C218.484 314.19 164.439 312.46 108.664 256.684C82.2134 230.234 64.9618 196.886 63.2343 169.288C61.5068 141.69 74.728 112.944 100.886 86.7865C126.181 61.4912 151.765 49.7071 177.35 51.1469C205.811 52.587 239.159 69.8387 267.622 98.3013C322.822 153.502 323.69 208.984 270.225 262.449Z",
                    fill: "#FFEEC2",
                    fillOpacity: "0.4",
                  }),
                  (0, s.jsx)("path", {
                    d: "M262.97 254.115C230.581 286.504 196.726 285.397 161.765 250.436C145.185 233.857 134.365 212.96 133.271 195.672C132.178 178.384 140.448 160.382 156.822 144.008C172.657 128.173 188.678 120.802 204.705 121.715C222.533 122.629 243.43 133.449 261.271 151.29C295.872 185.891 296.439 220.646 262.97 254.115Z",
                    fill: "#FFEEC2",
                    fillOpacity: "0.4",
                  }),
                  (0, s.jsx)("path", {
                    d: "M256.649 246.855C241.152 262.353 224.942 261.813 208.194 245.065C200.251 237.122 195.064 227.114 194.536 218.836C194.007 210.559 197.961 201.943 205.796 194.108C213.372 186.531 221.041 183.007 228.715 183.449C237.25 183.891 247.259 189.078 255.806 197.625C272.382 214.201 272.663 230.841 256.649 246.855Z",
                    fill: "#FFEEC2",
                    fillOpacity: "0.4",
                  }),
                  (0, s.jsx)("rect", {
                    x: "145.7",
                    y: "83.8379",
                    width: "31.3412",
                    height: "94.029",
                    rx: "15.6706",
                    transform: "rotate(90 145.7 83.8379)",
                    fill: "#2A241D",
                  }),
                  (0, s.jsx)("rect", {
                    x: "145.7",
                    y: "38.2021",
                    width: "31.3412",
                    height: "94.029",
                    rx: "15.6706",
                    transform: "rotate(90 145.7 38.2021)",
                    fill: "#2A241D",
                  }),
                  (0, s.jsx)("rect", {
                    x: "89.8104",
                    y: "129.498",
                    width: "35.7511",
                    height: "35.7532",
                    rx: "17.8756",
                    transform: "rotate(90 89.8104 129.498)",
                    fill: "#2A241D",
                  }),
                ],
              }),
              (0, s.jsx)("defs", {
                children: (0, s.jsx)("clipPath", {
                  id: "clip0_28_41",
                  children: (0, s.jsx)("rect", {
                    x: "0.298462",
                    y: "0.702148",
                    width: "200",
                    height: "200",
                    rx: "18.75",
                    fill: "white",
                  }),
                }),
              }),
            ],
          });
        },
        u = (e) => {
          let { scale: t = 1, size: i, singleColor: r, className: l } = e;
          return (0, s.jsx)(s.Fragment, {
            children: (0, s.jsxs)("svg", {
              width: i || 26 * t,
              height: i || 26 * t,
              viewBox: "0 0 138 138",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg",
              className: l,
              children: [
                (0, s.jsxs)("g", {
                  clipPath: "url(#clip0_2133_461)",
                  children: [
                    (0, s.jsx)("rect", {
                      x: "0.59668",
                      width: "137.403",
                      height: "137.403",
                      rx: "12.8816",
                      fill: "#FFC738",
                    }),
                    (0, s.jsx)("path", {
                      d: "M190.853 185.381C141.899 234.335 90.7848 232.719 38.0548 179.989C13.0489 154.983 -3.25487 123.449 -4.87837 97.3489C-6.50187 71.2484 6.01306 44.0561 30.762 19.3071C54.6951 -4.62596 78.8962 -15.7805 103.094 -14.4283C130.01 -13.077 161.544 3.22674 188.452 30.1353C240.639 82.3217 241.439 134.795 190.853 185.381Z",
                      fill: "#FFEEC2",
                      fillOpacity: "0.4",
                    }),
                    (0, s.jsx)("path", {
                      d: "M186.041 179.826C150.494 215.372 113.364 214.184 75.0458 175.865C56.8741 157.693 45.0219 134.782 43.8351 115.822C42.6483 96.8622 51.7314 77.113 69.7022 59.1422C87.0806 41.7639 104.657 33.6681 122.235 34.6572C141.787 35.6466 164.698 47.4988 184.253 67.0531C222.176 104.977 222.772 143.094 186.041 179.826Z",
                      fill: "#FFEEC2",
                      fillOpacity: "0.4",
                    }),
                    (0, s.jsx)("path", {
                      d: "M181.057 174.1C158.806 196.352 135.547 195.592 111.528 171.573C100.137 160.183 92.7033 145.826 91.952 133.949C91.2007 122.072 96.8823 109.705 108.132 98.4552C119.01 87.5766 130.017 82.5126 141.028 83.1395C153.277 83.7674 167.633 91.2012 179.89 103.458C203.662 127.23 204.051 151.107 181.057 174.1Z",
                      fill: "#FFEEC2",
                      fillOpacity: "0.4",
                    }),
                    (0, s.jsx)("path", {
                      d: "M176.715 169.114C166.068 179.761 154.932 179.39 143.425 167.884C137.968 162.427 134.405 155.551 134.041 149.864C133.678 144.178 136.395 138.258 141.777 132.875C146.983 127.67 152.251 125.249 157.523 125.552C163.387 125.857 170.263 129.42 176.135 135.292C187.523 146.68 187.717 158.112 176.715 169.114Z",
                      fill: "#FFEEC2",
                      fillOpacity: "0.4",
                    }),
                    (0, s.jsx)("path", {
                      d: "M74.4074 60.7377C80.7444 60.7377 83.9481 64.1526 83.9481 70.9825C83.9481 74.2214 82.9623 77.3195 81.3781 79.1149C79.7938 80.9104 77.2238 81.861 74.0201 81.861C70.922 81.861 68.6337 81.016 67.1551 79.3614C65.5004 77.5307 64.5146 74.4326 64.5146 70.9473C64.5146 64.1878 67.8592 60.7377 74.4074 60.7377ZM74.337 66.969C71.8374 66.969 70.5348 68.5885 70.5348 71.6514C70.5348 74.9607 71.8726 76.8266 74.2314 76.8266C76.5901 76.8266 77.9631 74.8551 77.9631 71.4753C77.9631 68.4829 76.7662 66.969 74.337 66.969Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M104.985 61.4417V81.1567H98.648V79.0796C98.648 78.4107 98.6832 78.2347 98.8593 76.9673H98.648C98.0496 78.6923 97.6271 79.4317 96.8174 80.2062C95.726 81.2976 94.2122 81.8608 92.5223 81.8608C90.4452 81.8608 88.6145 81.0159 87.5935 79.5725C87.0302 78.7628 86.5726 77.3897 86.4317 75.8759C86.3965 75.2774 86.3613 74.0804 86.3613 71.0528V61.4417H92.98V70.8767C92.98 74.0452 93.0152 74.3269 93.4024 74.9958C93.8249 75.6647 94.5642 76.0519 95.4796 76.0519C96.7117 76.0519 97.6975 75.3478 98.0848 74.2212C98.3312 73.4467 98.3664 73.0947 98.3664 70.8767V61.4417H104.985Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M55.4268 81.1988V57.807H61.9764V81.1988H55.4268Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M45.4463 81.1988V57.807H52.1519V81.1988H45.4463Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M16.5967 57.807H32.5031V63.6835H22.8118V67.5536H32.5031V73.0078H22.8118V81.1988H16.5967V57.807Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M35.5488 81.1567L35.5488 61.6552C36.7458 62.1128 37.5203 62.2536 38.7525 62.2536C39.9495 62.2536 40.9001 62.0776 42.1675 61.6552L42.1675 81.1567H35.5488Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      d: "M38.7858 60.5077C36.2415 60.5077 34.9552 59.6173 34.9552 57.8364C34.9552 56.9919 35.351 56.1841 35.9871 55.716C36.6232 55.2478 37.655 55 38.9413 55C40.1852 55 41.104 55.2203 41.6977 55.6517C42.362 56.1291 42.7578 56.9369 42.7578 57.8456C42.7578 59.6081 41.415 60.5077 38.7858 60.5077Z",
                      fill: "black",
                    }),
                    (0, s.jsx)("path", {
                      fillRule: "evenodd",
                      clipRule: "evenodd",
                      d: "M111.92 57.754C111.92 62.753 110.163 63.6547 106.889 63.6547V67.532H110.163C110.022 69.6091 109.987 70.8765 109.987 72.8833C109.987 76.439 110.304 78.2345 111.149 79.5723C112.099 81.0509 113.965 81.8607 116.429 81.8607C118.964 81.8607 120.619 81.1918 122.344 79.4667V74.89C121.288 76.2278 120.161 76.8263 118.788 76.8263C117.943 76.8263 117.204 76.4742 116.852 75.9109C116.465 75.3124 116.324 74.3971 116.324 72.7776C116.324 70.5245 116.218 67.532 116.218 67.532H122.344V61.4256H116.218V57.754H111.92Z",
                      fill: "black",
                    }),
                  ],
                }),
                (0, s.jsx)("defs", {
                  children: (0, s.jsx)("clipPath", {
                    id: "clip0_2133_461",
                    children: (0, s.jsx)("rect", {
                      x: "0.59668",
                      width: "137.403",
                      height: "137.403",
                      rx: "12.8816",
                      fill: "white",
                    }),
                  }),
                }),
              ],
            }),
          });
        },
        c = (e) => {
          let { className: t, size: i } = e;
          return (0, s.jsxs)("svg", {
            width: i || 501,
            height: i || 501,
            viewBox: "0 0 501 501",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
              (0, s.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "500",
                height: "500",
                rx: "65.5308",
                fill: "#211C20",
              }),
              (0, s.jsxs)("g", {
                clipPath: "url(#clip0_15_2)",
                children: [
                  (0, s.jsx)("path", {
                    d: "M124.331 107.402C132.594 99.9972 143.299 95.9021 154.394 95.9021H310.936L243.368 163.85C229.268 178.028 210.098 186.001 190.102 186.001H154.394C113.062 186.001 93.5506 134.988 124.331 107.402Z",
                    fill: "#FFC738",
                  }),
                  (0, s.jsx)("path", {
                    d: "M377.819 394.079C369.559 401.484 358.851 405.578 347.758 405.578H191.215L258.783 337.632C272.883 323.452 292.053 315.48 312.048 315.48H347.758C389.088 315.48 408.599 366.493 377.819 394.079Z",
                    fill: "#FFC738",
                  }),
                  (0, s.jsx)("path", {
                    d: "M338.418 105.966L105.566 338.833C89.915 354.485 89.915 379.863 105.566 395.515C121.218 411.167 146.594 411.167 162.245 395.515L395.097 162.648C410.749 146.996 410.749 121.619 395.097 105.966C379.446 90.3138 354.07 90.3138 338.418 105.966Z",
                    fill: "#FFC738",
                  }),
                ],
              }),
              (0, s.jsx)("defs", {
                children: (0, s.jsx)("clipPath", {
                  id: "clip0_15_2",
                  children: (0, s.jsx)("rect", {
                    width: "316.514",
                    height: "318.48",
                    fill: "white",
                    transform: "translate(92.2432 91.5879)",
                  }),
                }),
              }),
            ],
          });
        },
        h = (e) => {
          let { className: t } = e;
          return (0, s.jsxs)("svg", {
            width: "501",
            height: "501",
            viewBox: "0 0 501 501",
            fill: "none",
            xmlns: "http://www.w3.org/2000/svg",
            className: t,
            children: [
              (0, s.jsx)("rect", {
                x: "0.5",
                y: "0.5",
                width: "500",
                height: "500",
                rx: "65.5308",
                fill: "currentColor",
              }),
              (0, s.jsxs)("g", {
                clipPath: "url(#clip0_15_2)",
                children: [
                  (0, s.jsx)("path", {
                    d: "M124.331 107.402C132.594 99.9972 143.299 95.9021 154.394 95.9021H310.936L243.368 163.85C229.268 178.028 210.098 186.001 190.102 186.001H154.394C113.062 186.001 93.5506 134.988 124.331 107.402Z",
                    fill: "white",
                  }),
                  (0, s.jsx)("path", {
                    d: "M377.819 394.079C369.559 401.484 358.851 405.578 347.758 405.578H191.215L258.783 337.632C272.883 323.452 292.053 315.48 312.048 315.48H347.758C389.088 315.48 408.599 366.493 377.819 394.079Z",
                    fill: "white",
                  }),
                  (0, s.jsx)("path", {
                    d: "M338.418 105.966L105.566 338.833C89.915 354.485 89.915 379.863 105.566 395.515C121.218 411.167 146.594 411.167 162.245 395.515L395.097 162.648C410.749 146.996 410.749 121.619 395.097 105.966C379.446 90.3138 354.07 90.3138 338.418 105.966Z",
                    fill: "white",
                  }),
                ],
              }),
              (0, s.jsx)("defs", {
                children: (0, s.jsx)("clipPath", {
                  id: "clip0_15_2",
                  children: (0, s.jsx)("rect", {
                    width: "316.514",
                    height: "318.48",
                    fill: "white",
                    transform: "translate(92.2432 91.5879)",
                  }),
                }),
              }),
            ],
          });
        };
    },
  },
]);
