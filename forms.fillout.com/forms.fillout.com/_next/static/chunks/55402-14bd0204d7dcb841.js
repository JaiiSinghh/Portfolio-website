"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [55402],
  {
    101704: function (e, t, i) {
      var n = i(165218);
      let r = i.n(n)()(
        () =>
          Promise.all([
            i.e(46503),
            i.e(37869),
            i.e(62004),
            i.e(8149),
            i.e(50164),
            i.e(20881),
          ]).then(i.bind(i, 820881)),
        { loadableGenerated: { webpack: () => [820881] }, ssr: !1 }
      );
      t.Z = r;
    },
    485495: function (e, t, i) {
      i.d(t, {
        I: function () {
          return l;
        },
        i: function () {
          return a;
        },
      });
      var n = i(719023),
        r = i(871866),
        o = i.n(r);
      let l = i(39997).ZP.div.withConfig({ componentId: "sc-9c8a45c9-0" })(
          [
            ".ql-editor{",
            " ",
            " overflow-y:hidden;overflow-x:hidden;",
            " ",
            " ",
            "}.ql-tooltip,.ql-tooltip-editor,.ql-tooltip-arrow{z-index:1000000000000 !important;}.ql-tooltip{min-width:150px;",
            "}.quill > .ql-container{font-family:",
            " !important;}.ql-toolbar{width:max-content;}.quill > .ql-container > .ql-editor.ql-blank::before{font-size:14px;left:",
            ";color:",
            ";font-style:normal;font-family:",
            " !important;}.ql-picker .ql-picker-label{display:flex;align-items:center;}.ql-picker .ql-picker-label svg{height:18px;width:18px;}.ql-picker-item{line-height:1.2em;}.ql-editor{a{text-decoration:underline;}}ol:has(li[data-list='bullet']){list-style-type:disc !important;display:list-item;counter-reset:none;}ol:has(li[data-list='bullet']) li[data-list='bullet']::before{content:none;}",
            " ",
            "",
          ],
          (e) => (e.noPadding ? "padding: 0;" : "padding: 8px 8px 8px 12px;"),
          (e) => (e.textAlign ? "text-align: ".concat(e.textAlign, ";") : ""),
          (e) =>
            e.editorHeight
              ? "\n    min-height: ".concat(e.editorHeight, "px;\n    ")
              : "",
          (e) =>
            e.editorMaxHeight
              ? "\n    max-height: ".concat(
                  e.editorMaxHeight,
                  "px;\n    overflow-y: auto;\n    "
                )
              : "",
          (e) =>
            e.rightToLeft
              ? "\n    direction: rtl;\n    text-align: ".concat(
                  e.textAlign ? e.textAlign : "right",
                  ";\n    "
                )
              : "",
          (e) => (e.customToolbarCSS ? e.customToolbarCSS : ""),
          n.ke,
          (e) => (e.noPadding ? "0px" : "12px"),
          o().gray[400],
          n.ke,
          (e) =>
            e.rightToLeft
              ? "\n        ol:has(li[data-list='bullet']) .ql-ui::before {\n          margin-right: -1em;\n        }\n\n        ol:has(li[data-list='ordered']) .ql-ui::before {\n          content: none;\n        }\n      "
              : "",
          (e) =>
            e.dropupEnabled &&
            "\n    .ql-picker.ql-header .ql-picker-options {\n      bottom: 100% !important;\n      top: auto !important;\n      margin-bottom: 4px;\n    }\n  "
        ),
        a = [
          !1,
          ...[
            "pink",
            "red",
            "orange",
            "yellow",
            "lime",
            "green",
            "cyan",
            "blue",
            "indigo",
            "purple",
            "gray",
          ]
            .map((e) =>
              Object.keys(o()[e])
                .filter(
                  (t) =>
                    Number(t) >= ("pink" === e ? 300 : 200) && 900 > Number(t)
                )
                .map((t) => o()[e][t])
            )
            .flat(),
        ];
    },
    641940: function (e, t, i) {
      i.d(t, {
        O: function () {
          return z;
        },
      });
      var n = i(835477),
        r = i(824246),
        o = i(827378);
      i(464785), i(740663);
      var l = i(569363),
        a = i(485495),
        d = i(270090),
        s = i(706709),
        u = i(734100),
        c = i(757332),
        h = i(374959),
        g = i(321906),
        f = i(738858),
        v = i(871866),
        m = i.n(v),
        x = i(332484),
        p = i(142351);
      let b = new Date("10/01/22"),
        z = (e) => {
          let {
              disableAutoTranslate: t,
              computedHtmlString: i,
              textAlign: s,
              rightToLeft: u,
              className: c,
              styleOverrides: h,
              showAsterisk: f,
              asteriskColor: v,
              widgetId: p,
              isDescription: b,
            } = e,
            z = (0, o.useRef)(null);
          return (
            (0, o.useEffect)(() => {
              var e;
              let t =
                null === (e = z.current) || void 0 === e
                  ? void 0
                  : e.querySelector(".ql-editor > :last-child");
              if (
                t &&
                f &&
                !t.querySelector(".".concat(x.Z.requiredAsterisk))
              ) {
                let e = document.createElement("span");
                e.classList.add(x.Z.requiredAsterisk),
                  (e.innerText = " *"),
                  (e.style.color = v || m().red[400]),
                  (e.ariaLabel = "Required question"),
                  (e.title = "Required question"),
                  t.appendChild(e);
              }
            }, [i, f]),
            (0, r.jsx)(g.SV, {
              fallback: (0, r.jsx)("div", {
                className: "flex",
                children: "N/A",
              }),
              children: (0, r.jsx)("div", {
                ref: z,
                className: (0, l.A)("relative", t && "notranslate"),
                children: (0, r.jsx)(a.I, {
                  rightToLeft: u,
                  textAlign: s,
                  children: (0, r.jsx)("div", {
                    id: p
                      ? "".concat(p, "-").concat(b ? "description" : "label")
                      : void 0,
                    className: (0, l.A)("ql-editor !block w-full", c),
                    style: (0, n._)(
                      {},
                      h || {},
                      u
                        ? {
                            textAlign: s || "right",
                            direction: "rtl",
                            align: "right",
                          }
                        : {}
                    ),
                    children: (0, d.ZP)(i),
                  }),
                }),
              }),
            })
          );
        };
      t.Z = (e) => {
        let {
            value: t,
            className: i,
            styleOverrides: n,
            rightToLeft: l,
            textAlign: a,
            showAsterisk: d,
            widgetId: g,
            isDescription: v,
          } = e,
          x = (0, h.C)(c.CND),
          S = (0, h.C)(c.OI3),
          w = (0, h.C)(f.VU),
          y = (0, o.useMemo)(() => {
            let e = t;
            return (
              new Date(S) < b && (e = (0, u.replaceAll)(t, "\n", "")),
              (e = (0, s.Z)(e) ? e : "<p>".concat(e, "</p>")),
              (e = (0, p.Z)(e))
            );
          }, [t, S]);
        return (0, r.jsx)(z, {
          disableAutoTranslate: x,
          computedHtmlString: y,
          textAlign: a,
          rightToLeft: l,
          className: i,
          styleOverrides: n,
          showAsterisk: d,
          asteriskColor: w.slightlyFadedQuestionsColor || m().red[400],
          widgetId: g,
          isDescription: v,
        });
      };
    },
    332484: function (e, t) {
      t.Z = {
        captions: "fillout-caption",
        questionsContainer: "fillout-field-container",
        fieldPrefix: "fillout-field-",
        buttonField: "fillout-field-button",
        backButton: "fillout-back-button",
        skipButton: "fillout-skip-button",
        loginProfile: "fillout-login-profile",
        questionLabel: "fillout-field-label",
        loadingContainer: "fillout-loading-container",
        editMode: "fillout-edit-mode",
        liveMode: "fillout-live-mode",
        requiredAsterisk: "fillout-required-asterisk",
        themeLogo: "fillout-theme-logo",
        errorValidationMessage: "fillout-error-validation-message",
      };
    },
    544098: function (e, t, i) {
      i.d(t, {
        K5: function () {
          return y;
        },
        oZ: function () {
          return w;
        },
      });
      var n = i(835477),
        r = i(805010),
        o = i(824246),
        l = i(827378),
        a = i(448591),
        d = i(101704),
        s = i(641940),
        u = i(727124),
        c = i.n(u),
        h = i(757332),
        g = i(950609),
        f = i(738858),
        v = i(734100),
        m = i(374959);
      i(464785), i(740663), i(330007);
      var x = i(39997),
        p = i(871866),
        b = i.n(p),
        z = i(569363);
      let S = x.ZP.div.withConfig({ componentId: "sc-5ef7a648-0" })(
          ["", ""],
          (e) =>
            e.isRequired
              ? "\n  .ql-editor > :last-child:after {\n    content: ' *';\n    color: ".concat(
                  e.red,
                  ";\n  }"
                )
              : ""
        ),
        w = { border: "none", background: "transparent" },
        y = "!bg-none !shadow-none !border-none !p-0";
      t.ZP = (e) => {
        let {
            evaluatedLabel: t,
            unevaluatedLabel: i,
            widgetId: u,
            widgetKey: x,
            isRequired: p,
            placeholder: k,
            defaultColorOverride: C,
            makeBoldSemiBold: A,
            isHeading: j,
            onChange: q,
            textAlign: N,
            textSizingOverride: O,
            defaultBold: L,
            customToolbar: Z,
            isQuestionLabel: H,
            customToolbarCSS: R,
            readonly: E,
            disableReferencePicking: T,
            activeThemeOverride: B,
            customBounds: P,
            showReferenceButton: _,
            referencingOptions: I,
          } = e,
          W = (0, m.T)(),
          D = (0, m.C)(f.VU),
          F = B || D,
          M = "center" === F.formAlignment ? "center" : N,
          Q = (0, m.C)(h.J$G),
          U = (0, m.C)(g.kf),
          J = (0, m.C)(g.gh),
          K = (0, m.C)(h.zRe),
          G = (0, m.C)(h.b1w),
          V = K === u || G === u,
          $ = F.questionsColor,
          X = (e) => {
            if (q) {
              q(e);
              return;
            }
            U &&
              u &&
              x &&
              W((0, h.R2j)({ stepId: U, value: e, widgetId: u, id: x }));
          },
          Y = (0, l.useMemo)(() => !!(0, v.isRichLabelEmpty)(t), [t]);
        if (Y && "edit" !== J) return (0, o.jsx)(o.Fragment, {});
        let ee = !!p && !Y,
          et = !j && V && !!u;
        return (0, o.jsx)("div", {
          className: "relative w-full",
          children: (0, o.jsx)(S, {
            isRequired: ee && "edit" === J,
            red: F.slightlyFadedQuestionsColor || b().red[400],
            children: (0, o.jsx)(a.v, {
              sizing: F.formElementSizes,
              color: C || $ || b().gray[900],
              defaultBold: L || F.bold,
              makeBoldSemiBold: A,
              rightToLeft: Q,
              textSizingOverride: O,
              isQuestionLabel: H,
              children:
                "edit" !== J || E
                  ? (0, o.jsx)(o.Fragment, {
                      children: (0, o.jsx)(s.Z, {
                        value: t,
                        styleOverrides: w,
                        className: y,
                        rightToLeft: Q,
                        textAlign: M,
                        showAsterisk: ee,
                        widgetId: u,
                      }),
                    })
                  : (0, o.jsx)(d.Z, {
                      onlyShowIfWidgetSelected: !0,
                      customPlaceholder: k,
                      value: i.logic,
                      onChange: (e) => {
                        X((0, r._)((0, n._)({}, i), { logic: e }));
                      },
                      referencingOptions: I,
                      useHTML: !0,
                      customBounds: P,
                      showToolbar: !0,
                      customToolbar: Z,
                      styleOverrides: et
                        ? {
                            borderBottom: "solid",
                            borderColor: F.editorPrimaryColor,
                            borderBottomWidth: "2px",
                            background: F.isDark
                              ? c()(F.questionsBackgroundColor)
                                  .lighten(0.2)
                                  .hsl()
                                  .string()
                              : c()(F.questionsBackgroundColor)
                                  .darken(0.05)
                                  .hsl()
                                  .string(),
                            transition: "all 200ms ease",
                          }
                        : (0, r._)((0, n._)({}, w), {
                            transition: "all 200ms ease-out",
                          }),
                      className: (0, z.A)(
                        et
                          ? "!border-b-2 pt-1 pb-1 pl-2 pr-8 !rounded-none mb-1"
                          : y
                      ),
                      widgetId: u,
                      buttonClassName: "!mt-1",
                      hideReferencePicking: !_,
                      disableReferencePicking: T,
                      rightToLeft: Q,
                      noEditorPadding: !0,
                      textAlign: M,
                      customToolbarCSS: R,
                      showReferenceButtonOnHover: !0,
                    }),
            }),
          }),
        });
      };
    },
    136776: function (e, t, i) {
      var n = i(824246),
        r = i(569363);
      t.Z = (e) => {
        let {
          author: t,
          className: i,
          style: o,
          dataCy: l,
          size: a = 32,
          roundedFull: d,
          noShadow: s,
        } = e;
        return (0, n.jsx)("div", {
          className: (0, r.A)(
            "h-8 w-8 font-medium text-blue-50 flex items-center justify-center",
            i,
            !(null == t ? void 0 : t.profilePictureUrl) && "bg-blue-500",
            d ? "rounded-full" : "rounded-md"
          ),
          style: o,
          "data-cy": l,
          children: (null == t ? void 0 : t.profilePictureUrl)
            ? (0, n.jsx)("img", {
                referrerPolicy: "no-referrer",
                width: a,
                height: a,
                src: t.profilePictureUrl,
                className: (0, r.A)(
                  "inline-block max-w-none",
                  d ? "rounded-full" : "rounded-md",
                  !s && "shadow"
                ),
                style: {
                  width: "".concat(a, "px"),
                  height: "".concat(a, "px"),
                },
                alt: "Profile picture",
              })
            : (null == t ? void 0 : t.firstName)
            ? (0, n.jsxs)(n.Fragment, {
                children: [
                  ((null == t ? void 0 : t.firstName) || "")[0],
                  ((null == t ? void 0 : t.lastName) || "")[0],
                ],
              })
            : (0, n.jsx)("svg", {
                width: a,
                height: a,
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "currentColor",
                className: "p-[6px]",
                children: (0, n.jsx)("path", {
                  fillRule: "evenodd",
                  d: "M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z",
                  clipRule: "evenodd",
                }),
              }),
        });
      };
    },
    941149: function (e, t, i) {
      var n = i(835477),
        r = i(824246),
        o = i(569363),
        l = i(871866),
        a = i.n(l),
        d = i(802175),
        s = i(905362),
        u = i(841956);
      let c = i(39997).ZP.div.withConfig({ componentId: "sc-dd454d-0" })(
        [
          "button:focus{--tw-ring-color:",
          " !important;}@keyframes scaleUp{0%{transform:scale(1);}50%{transform:scale(1.05);}100%{transform:scale(1);}}.animate-check{animation:scaleUp 0.3s ease-in-out;}",
        ],
        (e) => e.primaryColor
      );
      t.Z = (e) => {
        let {
          label: t,
          sublabel: i,
          checked: l,
          onChange: h,
          textColor: g,
          className: f,
          primaryColor: v,
          size: m = "small",
          backgroundColor: x,
          rightToLeft: p,
          borderColor: b,
          id: z,
          fullWidth: S,
          customLabel: w,
          labelClassname: y,
          shouldAnimate: k,
          labelId: C,
          descriptionId: A,
          dontRenderLabel: j,
          disabled: q,
          tabIndex: N,
        } = e;
        return (0, r.jsxs)("div", {
          className: (0, o.A)("relative flex items-center", S && "w-full"),
          children: [
            (0, r.jsx)(c, {
              className: "flex items-center h-5",
              primaryColor: v || a().blue[600],
              children: (0, r.jsx)("button", {
                id: z,
                role: "checkbox",
                "data-cy": "checkbox-component",
                "aria-describedby": A,
                onClick: () => h(!l),
                disabled: q,
                className: (0, o.A)(
                  "rounded border-[1.5px] focus:ring-2 focus:ring-offset-2 flex justify-center items-center",
                  "extra_small" === m && "h-3 w-3",
                  "small" === m && "h-4 w-4",
                  "medium" === m && "h-5 w-5",
                  "large" === m && "h-6 w-6",
                  k && l && "animate-check",
                  f
                ),
                style: {
                  background: l ? v || a().blue[600] : x,
                  borderColor: b || a().gray[300],
                },
                "aria-labelledby": C,
                "aria-checked": l,
                tabIndex: N,
                children:
                  l &&
                  (0, r.jsx)(d.n, {
                    className: "w-4 h-4",
                    style: { color: (0, s.nD)(v || a().blue[600]) },
                    "aria-hidden": !0,
                  }),
              }),
            }),
            !j &&
              (0, r.jsxs)("div", {
                className: (0, o.A)(
                  "text-sm",
                  p ? "mr-3" : "ml-3",
                  S && "w-full"
                ),
                onClick: () => h(!l),
                children: [
                  t &&
                    (0, r.jsx)("label", {
                      style: (0, n._)(
                        { color: g || a().gray[700] },
                        m ? u.lk[m].desktop.answerSize : {}
                      ),
                      className: y,
                      children: t,
                    }),
                  w && (0, r.jsx)(r.Fragment, { children: w }),
                  i &&
                    (0, r.jsx)("div", {
                      className: "text-gray-500 flex whitespace-pre-line",
                      children: i,
                    }),
                ],
              }),
          ],
        });
      };
    },
    455953: function (e, t, i) {
      var n = i(824246),
        r = i(165218),
        o = i.n(r),
        l = i(877814);
      let a = o()(
        () =>
          Promise.all([
            i.e(1631),
            i.e(49774),
            i.e(81672),
            i.e(64926),
            i.e(9088),
            i.e(79318),
          ]).then(i.bind(i, 979318)),
        {
          loadableGenerated: { webpack: () => [979318] },
          ssr: !1,
          loading: () =>
            (0, n.jsx)("div", {
              className:
                "h-[76px] bg-none border-[2px] border-dashed border-gray-400/30 rounded flex items-center justify-center w-full",
              children: (0, n.jsx)(l.Z, {
                size: "small",
                className: "!text-gray-200/30",
              }),
            }),
        }
      );
      t.Z = a;
    },
    448591: function (e, t, i) {
      i.d(t, {
        B: function () {
          return l;
        },
        v: function () {
          return a;
        },
      });
      var n = i(39997),
        r = i(871866),
        o = i.n(r);
      let l = "fillout_reference_tag",
        a = n.ZP.div.withConfig({ componentId: "sc-2d939baa-0" })(
          [
            "&&&{h1,h2,h3,h4,h5,h6,strong,li,div,p{color:",
            ";font-weight:",
            ";}div,div .",
            ",p,p .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}div .",
            ",p .",
            "{color:",
            ";}strong,strong .",
            "{color:unset;font-weight:",
            " !important;}h1,h1 .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}h2,h2 .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}h3,h3 .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}h4,h4 .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}h5,h5 .",
            "{font-size:",
            ";line-height:",
            ";font-weight:",
            ";margin-bottom:0px;}ol{",
            ";font-size:",
            ";list-style-type:decimal;}ul{",
            ";font-size:",
            ";list-style-type:disc;}ol li::before{",
            "}ul li::before{",
            "}hr{border-bottom:1px solid ",
            ";border:1;margin:14px 0;}}",
          ],
          (e) => e.color,
          (e) => (e.defaultBold ? "bold" : void 0),
          l,
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.pSize) || void 0 === t
                ? void 0
                : t.fontSize) ||
              (e.isQuestionLabel
                ? e.sizing.questionLabelSize.fontSize
                : e.sizing.pSize.fontSize)
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.pSize) || void 0 === t
                ? void 0
                : t.lineHeight) ||
              (e.isQuestionLabel
                ? e.sizing.questionLabelSize.lineHeight
                : e.sizing.pSize.lineHeight)
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.pSize) || void 0 === t
                ? void 0
                : t.fontWeight) ||
              (e.defaultBold
                ? "bold"
                : e.isQuestionLabel
                ? e.sizing.questionLabelSize.fontWeight
                : e.sizing.pSize.fontWeight)
            );
          },
          l,
          l,
          o().sky[700],
          l,
          (e) => (e.defaultBold ? "900" : e.makeBoldSemiBold ? "600" : "bold"),
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h1Size) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.h1Size.fontSize
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h1Size) || void 0 === t
                ? void 0
                : t.lineHeight) || e.sizing.h1Size.lineHeight
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h1Size) || void 0 === t
                ? void 0
                : t.fontWeight) || e.sizing.h1Size.fontWeight
            );
          },
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h2Size) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.h2Size.fontSize
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h2Size) || void 0 === t
                ? void 0
                : t.lineHeight) || e.sizing.h2Size.lineHeight
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h2Size) || void 0 === t
                ? void 0
                : t.fontWeight) || e.sizing.h2Size.fontWeight
            );
          },
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h3Size) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.h3Size.fontSize
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h3Size) || void 0 === t
                ? void 0
                : t.lineHeight) || e.sizing.h3Size.lineHeight
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h3Size) || void 0 === t
                ? void 0
                : t.fontWeight) || e.sizing.h3Size.fontWeight
            );
          },
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h4Size) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.h4Size.fontSize
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h4Size) || void 0 === t
                ? void 0
                : t.lineHeight) || e.sizing.h4Size.lineHeight
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h4Size) || void 0 === t
                ? void 0
                : t.fontWeight) || e.sizing.h4Size.fontWeight
            );
          },
          l,
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h5Size) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.h5Size.fontSize
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h5Size) || void 0 === t
                ? void 0
                : t.lineHeight) || e.sizing.h5Size.lineHeight
            );
          },
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.h5Size) || void 0 === t
                ? void 0
                : t.fontWeight) || e.sizing.h5Size.fontWeight
            );
          },
          (e) => (e.rightToLeft ? "padding-right: 1em" : "padding-left: 0.5em"),
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.pSize) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.pSize.fontSize
            );
          },
          (e) =>
            e.rightToLeft ? "padding-right: 1.25em" : "padding-left: 0.5em",
          (e) => {
            var t, i;
            return (
              (null === (i = e.textSizingOverride) || void 0 === i
                ? void 0
                : null === (t = i.pSize) || void 0 === t
                ? void 0
                : t.fontSize) || e.sizing.pSize.fontSize
            );
          },
          (e) => (e.rightToLeft ? "margin-left: 0.25em;" : ""),
          (e) => (e.rightToLeft ? "margin-left: -0.25em;" : ""),
          () => o().gray[300]
        );
    },
    839565: function (e, t, i) {
      var n = i(835477),
        r = i(824246),
        o = i(599622),
        l = i(871866),
        a = i.n(l),
        d = i(827378),
        s = i(761403),
        u = i.n(s),
        c = i(127370),
        h = i(458835),
        g = i(569363),
        f = i(522398);
      t.Z = (e) => {
        let {
            isOpen: t,
            setIsOpen: i,
            children: l,
            title: s,
            buttonTitle: v = "Create",
            submissionDisabled: m,
            onConfirm: x,
            loading: p,
            secondaryButton: b,
            blockCloseOnOverlayClick: z,
            buttonTheme: S,
            hideCloseIcon: w,
            maxWidth: y,
            closeIconClassName: k,
            footerClassName: C,
            width: A,
            noScaffolding: j,
            noBodyPadding: q,
            noBodyOverflow: N,
            buttonSize: O,
            height: L,
            modalHeight: Z,
            customTop: H,
            theme: R,
            titleClassName: E,
            maxModalHeight: T,
            xIconClassName: B,
            bodyMaxHeight: P,
            buttonIcon: _,
            wFullTitle: I,
            zIndex: W,
            buttonRef: D,
            contentLabel: F,
          } = e,
          M = (0, d.useRef)(null),
          [Q, U] = (0, d.useState)(!1),
          [J, K] = (0, d.useState)(0),
          G = (0, d.useMemo)(() => {
            if ((0, h.zd)() && (0, f.rp)()) {
              let e;
              return (
                (e =
                  J + 200 < window.innerHeight &&
                  (null == D ? void 0 : D.current)
                    ? D.current.getBoundingClientRect().top - 50
                    : 10) &&
                  J + e > window.innerHeight &&
                  (e -= J + e - window.innerHeight + 100),
                "".concat(e, "px")
              );
            }
            return H || "100px";
          }, [H, J, D]),
          V = {
            content: (0, n._)(
              {
                top: G,
                left: "50%",
                right: "auto",
                bottom: "auto",
                marginRight: "-50%",
                transform: "translate(-50%, 0%)",
                overflow: N ? void 0 : "hidden",
                border: R ? void 0 : "none",
                borderWidth: R ? 2 : void 0,
                borderColor: null == R ? void 0 : R.borderColor,
                borderRadius: 8,
                background:
                  (null == R ? void 0 : R.questionsBackgroundColor) ||
                  a().white,
                boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.30)",
                width: A || "100%",
                maxWidth: y || 600,
                height: Z,
                maxHeight: T,
              },
              q ? { padding: 0 } : {}
            ),
            overlay: {
              zIndex: W || 1e3,
              backgroundColor: "rgb(15 23 42 / 60%)",
            },
          },
          $ = (0, r.jsxs)("div", {
            ref: M,
            className: "flex flex-col",
            style: {
              height: L,
              maxHeight:
                P ||
                ((0, h.zd)() && (0, f.rp)() ? "95vh" : "calc(95vh - 126px)"),
            },
            children: [
              null != s &&
                (0, r.jsxs)("div", {
                  className: (0, g.A)(
                    "flex justify-between mb-4 sticky !shrink-0",
                    q && "p-5 pb-0",
                    E,
                    I && "w-full"
                  ),
                  children: [
                    (0, r.jsx)("div", {
                      className: (0, g.A)(
                        "flex items-center min-w-0",
                        I && "w-full"
                      ),
                      children: (0, r.jsx)("div", {
                        className: (0, g.A)(
                          "text-lg leading-6 font-medium",
                          I && "w-full"
                        ),
                        style: {
                          color:
                            (null == R ? void 0 : R.questionsColor) ||
                            a().gray[900],
                        },
                        children: s,
                      }),
                    }),
                    !w &&
                      (0, r.jsx)(c.Z, {
                        onClick: () => i(!1),
                        theme: "transparent",
                        className: (0, g.A)("px-0 h-[25px]", k),
                        "data-cy": "modal-close-button",
                        children: (0, r.jsx)(o.b, {
                          className: (0, g.A)(
                            "h-6 w-6  hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-md",
                            B
                          ),
                          style: {
                            color:
                              (null == R ? void 0 : R.questionsColor) ||
                              a().gray[400],
                          },
                          "aria-hidden": "true",
                        }),
                      }),
                  ],
                }),
              (0, r.jsx)("div", {
                className: (0, g.A)(
                  "flex flex-col h-full",
                  !N && "overflow-auto"
                ),
                children: l,
              }),
              !!x &&
                (0, r.jsxs)("div", {
                  className: (0, g.A)("mt-5 flex justify-between !shrink-0", C),
                  children: [
                    (0, r.jsx)("div", { children: b }),
                    x &&
                      (0, r.jsx)("div", {
                        "data-cy": "modal-button",
                        children: (0, r.jsx)(c.Z, {
                          disabled: m,
                          loading: p,
                          theme: S,
                          icon: _,
                          onClick: async () => {
                            await x();
                          },
                          size: O,
                          children: v,
                        }),
                      }),
                  ],
                }),
            ],
          });
        return (
          (0, d.useEffect)(() => {
            U(t);
          }, [t]),
          (0, d.useEffect)(() => {
            M.current && K(M.current.offsetHeight);
          }, [Q]),
          (0, r.jsx)(u(), {
            shouldCloseOnOverlayClick: !z,
            isOpen: t,
            ariaHideApp: !1,
            onRequestClose: () => i(!1),
            style: V,
            contentLabel: F || "Example Modal",
            onAfterOpen: () => (document.body.style.overflow = "hidden"),
            onAfterClose: () => (document.body.style.overflow = "unset"),
            children: j ? l : $,
          })
        );
      };
    },
    443217: function (e, t, i) {
      var n = i(835477),
        r = i(232),
        o = i(824246),
        l = i(313271),
        a = i(458835);
      t.Z = (e) => {
        var { onChange: t, value: i, onEnterKey: d } = e,
          s = (0, r._)(e, ["onChange", "value", "onEnterKey"]);
        let u = String(i);
        return (0, o.jsx)(
          l.Z,
          (0, n._)(
            {
              type: "number",
              onChange: (e) => {
                t((0, a.kE)(e) ? Number(e) : null);
              },
              value: null !== i ? i : "",
              onWheelCapture: (e) => {
                var t;
                null === (t = e.target) || void 0 === t || t.blur();
              },
              onKeyDown: (e) => {
                if (
                  !(
                    (e.ctrlKey || e.metaKey) &&
                    ["a", "c", "v"].includes(e.key)
                  ) &&
                  ((e.key.match(/\D/) &&
                    ![
                      "ArrowLeft",
                      "ArrowRight",
                      "Delete",
                      "Tab",
                      "Backspace",
                      ".",
                      "-",
                    ].includes(e.key)) ||
                    (u.includes(".") && "." === e.key))
                )
                  return e.preventDefault(), !1;
              },
            },
            s
          )
        );
      };
    },
    406801: function (e, t, i) {
      var n = i(824246),
        r = i(827378),
        o = i(569363);
      t.Z = (e) => {
        let {
            placeholder: t,
            onChange: i,
            value: l,
            className: a,
            defaultValue: d,
            rows: s = 4,
            autoFocus: u,
            disabled: c,
            shouldExpand: h,
            ariaLabel: g,
            ariaDescribedBy: f,
            ariaRequired: v,
            maxChars: m,
          } = e,
          x = (0, r.useRef)(null);
        (0, r.useEffect)(() => {
          h &&
            x.current &&
            ((x.current.style.height = "auto"),
            (x.current.style.height = "".concat(x.current.scrollHeight, "px")));
        }, [l, h]);
        let [p] = (0, r.useState)(null == l ? void 0 : l.length);
        (0, r.useEffect)(() => {
          u && x.current && p && x.current.setSelectionRange(p, p);
        }, [u, p]);
        let b = (0, r.useId)();
        return (0, n.jsxs)(n.Fragment, {
          children: [
            (0, n.jsx)("textarea", {
              ref: x,
              rows: s,
              className: (0, o.A)(
                "shadow-sm block w-full sm:text-sm border-gray-300 rounded-md dark:bg-white/[0.18] dark:border-slate-600 dark:text-white",
                a
              ),
              value: null == l && d ? d : l,
              placeholder: t,
              onChange: (e) => {
                (m && e.target.value.length > m) || i(e.target.value);
              },
              disabled: c,
              autoFocus: u,
              "data-cy": "text-area",
              "aria-label": g,
              "aria-required": v,
              "aria-describedby": m ? b : f,
              maxLength: m,
            }),
            m &&
              l &&
              (0, n.jsxs)("div", {
                id: b,
                className: "flex justify-end text-xs text-gray-500 mt-1",
                children: [(null == l ? void 0 : l.length) || 0, " / ", m],
              }),
          ],
        });
      };
    },
    671418: function (e, t, i) {
      i.d(t, {
        Dv: function () {
          return o;
        },
        XI: function () {
          return a;
        },
        _: function () {
          return l;
        },
        bk: function () {
          return d;
        },
        D9: function () {
          return s;
        },
        zL: function () {
          return u;
        },
      });
      var n = i(827378),
        r = i(588894);
      let o = function (e) {
        let t =
            arguments.length > 1 && void 0 !== arguments[1]
              ? arguments[1]
              : 500,
          i = (0, n.useRef)(null);
        return {
          handleClick: (n) => {
            let r = Date.now();
            i.current &&
            r - i.current.timestamp < t &&
            JSON.stringify(i.current.data) === JSON.stringify(n)
              ? (e(n), (i.current = null))
              : (i.current = { data: n, timestamp: r });
          },
          reset: () => {
            i.current = null;
          },
        };
      };
      function l(e, t) {
        let [i, o] = (0, n.useState)(() => {
          try {
            let i = (0, r.$o)(e);
            return i ? JSON.parse(i) : t;
          } catch (e) {
            return console.log(e), t;
          }
        });
        return [
          i,
          (t) => {
            try {
              let n = t instanceof Function ? t(i) : t;
              o(n), (0, r.qQ)(e, JSON.stringify(n));
            } catch (e) {
              console.log(e);
            }
          },
        ];
      }
      function a() {
        let [e, t] = (0, n.useState)(!1),
          i = (0, n.useRef)(null),
          r = () => t(!0),
          o = () => t(!1);
        return (
          (0, n.useEffect)(() => {
            let e = i.current;
            if (e)
              return (
                e.addEventListener("mouseover", r),
                e.addEventListener("mouseout", o),
                () => {
                  e.removeEventListener("mouseover", r),
                    e.removeEventListener("mouseout", o);
                }
              );
          }, [i.current]),
          [i, e]
        );
      }
      let d = (e, t) => {
          let i = (0, n.useCallback)(
            (i) => {
              null === e.current ||
                "function" != typeof e.current.contains ||
                e.current.contains(i.target) ||
                t();
            },
            [e, t]
          );
          (0, n.useEffect)(
            () => (
              window.addEventListener("mousedown", i),
              () => {
                window.removeEventListener("mousedown", i);
              }
            ),
            [i]
          );
        },
        s = (e) => {
          let t = (0, n.useRef)();
          return (
            (0, n.useEffect)(() => {
              t.current = e;
            }),
            t.current
          );
        },
        u = () => {
          let [e, t] = (0, n.useState)("");
          return (
            (0, n.useEffect)(() => {
              t(window.location.search);
            }, []),
            e
          );
        };
    },
    142351: function (e, t, i) {
      i.d(t, {
        Z: function () {
          return r;
        },
      });
      var n = i(945208);
      let r = (e) => {
        let t = "data-temp-href-target",
          i = "target";
        return (
          n.Z.addHook("beforeSanitizeAttributes", (e) => {
            "A" === e.tagName &&
              (e.hasAttribute(i) || e.setAttribute(i, "_self"),
              e.hasAttribute(i) && e.setAttribute(t, e.getAttribute(i)));
          }),
          n.Z.addHook("afterSanitizeAttributes", (e) => {
            "A" === e.tagName &&
              e.hasAttribute(t) &&
              (e.setAttribute(i, e.getAttribute(t)),
              e.removeAttribute(t),
              "_blank" === e.getAttribute(i) &&
                e.setAttribute("rel", "noopener noreferrer"));
          }),
          n.Z.addHook("beforeSanitizeElements", (e) => {
            if ("FORM" === e.tagName && e.parentNode)
              return e.parentNode.removeChild(e);
          }),
          n.Z.sanitize(e, {
            FORBID_TAGS: ["svg"],
            FORBID_ATTR: ["onerror", "onclick"],
          })
        );
      };
    },
    852260: function (e, t, i) {
      i.d(t, {
        $: function () {
          return n.Z;
        },
      });
      var n = i(714066);
    },
  },
]);
