"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [69851],
  {
    569851: function (e, o, r) {
      r.r(o),
        r.d(o, {
          default: function () {
            return b;
          },
        });
      var l = r(835477),
        n = r(805010),
        a = r(232),
        t = r(824246),
        i = r(374959),
        d = r(757332),
        s = r(950609),
        c = r(774315),
        u = r(734100),
        h = r(813135),
        m = r(447404),
        v = r(771066),
        p = r(750329),
        g = r(738858),
        x = r(719356),
        f = r(458835);
      let C = (e) => {
        let { children: o } = e,
          r = (0, a._)(e, ["children"]),
          { activeTheme: i } = e.selectProps;
        return (0, t.jsxs)(
          x.c.Control,
          (0, n._)((0, l._)({}, r), {
            children: [
              (0, t.jsx)(m.Z, {
                className: "h-4 w-4 flex-shrink-0",
                style: { color: i.questionsColor, opacity: 0.7 },
              }),
              o,
            ],
          })
        );
      };
      var b = (e) => {
        let { absolutePositioning: o = !1 } = e,
          r = (0, i.T)(),
          l = (0, i.C)(d.VyW),
          n = (0, i.C)(d.Ajl),
          a = (0, i.C)(g.VU),
          m = (0, i.C)(d.vfn),
          x = (0, i.C)(d.BmX),
          [b, _] = (0, c.useQueryParam)("lang", c.StringParam),
          w = (0, i.C)(s.gh);
        if (!x || !m || 0 === m.length) return null;
        let y = [
            u.LANGUAGE_OPTIONS.find((e) => e.value === l),
            ...m
              .filter((e) => e !== l)
              .map((e) => u.LANGUAGE_OPTIONS.find((o) => o.value === e)),
          ]
            .filter(Boolean)
            .map((e) => ({
              value: e.value,
              label: null == e ? void 0 : e.nativeName,
            })),
          j = y.find((e) => e.value === n);
        return (0, t.jsx)("div", {
          className: o ? "absolute top-4 right-4 z-20" : "",
          children: (0, t.jsx)(p.Px, {
            activeTheme: a,
            children: (0, t.jsx)(v.Z, {
              value: "edit" === w ? y[0] : j,
              onChange: (e) => {
                if (e) {
                  if ("edit" === w) {
                    (0, f.hP)("Go to preview mode to test out translations", {
                      position: "top-center",
                      duration: 5e3,
                      description: "You are in the form editor",
                    });
                    return;
                  }
                  let o = e.value;
                  r((0, d.ga5)(o)), o !== l ? _(o) : _(void 0);
                }
              },
              options: y.map((e) => ({ value: e.value, label: e.label })),
              activeTheme: a,
              roundedFull: !1,
              isSearchable: !1,
              backgroundColor: a.inputBackgroundColor,
              controlStyles: {
                paddingLeft: "12px",
                paddingRight: "12px",
                minHeight: "30px",
              },
              components: {
                Control: C,
                DropdownIndicator: () =>
                  (0, t.jsx)("div", {
                    className: "pr-0 flex items-center",
                    children: (0, t.jsx)(h.Z, {
                      style: { color: a.answersColor },
                      className: "h-3 w-3 -mr-1 opacity-60",
                    }),
                  }),
                IndicatorSeparator: () => null,
              },
            }),
          }),
        });
      };
    },
    771066: function (e, o, r) {
      var l = r(835477),
        n = r(805010),
        a = r(232),
        t = r(824246),
        i = r(719356),
        d = r(140823),
        s = r(577844),
        c = r(727124),
        u = r.n(c),
        h = r(478113),
        m = r(871866),
        v = r.n(m),
        p = r(905362),
        g = r(458835),
        x = r(827378);
      let f = (e) =>
          (0, t.jsx)(
            i.c.Input,
            (0, n._)((0, l._)({}, e), {
              inputClassName:
                "outline-none border-none shadow-none focus:ring-transparent",
            })
          ),
        C = (e) => (o) =>
          (0, t.jsx)("button", {
            onClick: o.clearValue,
            "aria-label": "Clear ".concat(e || ""),
            children: (0, t.jsx)(i.c.ClearIndicator, (0, l._)({}, o)),
          }),
        { Option: b, ValueContainer: _ } = i.c,
        w = (e) =>
          (0, t.jsx)(
            b,
            (0, n._)((0, l._)({}, e), {
              children: (0, t.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-icon-option",
                children: [
                  e.data.Icon && (0, t.jsx)("div", { children: e.data.Icon }),
                  (0, t.jsxs)("div", {
                    children: [
                      e.data.label,
                      e.data.description &&
                        (0, t.jsxs)("span", {
                          className: "text-sm opacity-70 ml-2",
                          children: ["(", e.data.description, ")"],
                        }),
                    ],
                  }),
                ],
              }),
            })
          ),
        y = (e) =>
          (0, t.jsx)(
            b,
            (0, n._)((0, l._)({}, e), {
              children: (0, t.jsxs)("div", {
                className: "flex flex-col",
                children: [
                  (0, t.jsx)("div", {
                    className: "text-gray-800",
                    children: e.data.label,
                  }),
                  (0, t.jsx)("div", {
                    className: "text-xs text-gray-500",
                    children: e.data.caption,
                  }),
                ],
              }),
            })
          ),
        j = (e) => (o) => {
          var r,
            { children: i } = o,
            d = (0, a._)(o, ["children"]);
          let { getValue: s } = d,
            c = null === (r = s()) || void 0 === r ? void 0 : r[0];
          return (0, t.jsx)(
            _,
            (0, n._)((0, l._)({ className: "!inline-block" }, d), {
              children: (0, t.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-value-container",
                children: [
                  (null == c ? void 0 : c.Icon) &&
                    (0, t.jsx)("div", { className: "", children: c.Icon }),
                  e
                    ? (0, t.jsx)(h.Z, {
                        title: e,
                        mouseEnterDelay: 0.5,
                        disableInlineBlock: !0,
                        className: "flex items-center w-full",
                        innerClassName: "flex w-full contents",
                        children: i,
                      })
                    : (0, t.jsx)(t.Fragment, { children: i }),
                  (null == c ? void 0 : c.description) &&
                    (0, t.jsxs)("div", {
                      className:
                        "text-sm text-gray-400 flex-shrink flex-grow-0 ml-2 truncate",
                      children: ["(", c.description, ")"],
                    }),
                ],
              }),
            })
          );
        },
        N = (e) =>
          (0, t.jsx)(
            i.c.SingleValue,
            (0, n._)((0, l._)({}, e), {
              children: (0, t.jsx)("div", {
                className: "truncate",
                children: e.data.label,
              }),
            })
          );
      o.Z = (e) => {
        var o;
        let {
            activeTheme: r,
            primaryColorOverride: a,
            slim: i,
            rounded: c,
            roundedFull: h,
            focusedBackgroundColor: m,
            autoSelectFirstOption: b,
            options: _,
            isClearable: k,
            onChange: I,
            value: S,
            optionsWithCaptions: T,
          } = e,
          O = (null == r ? void 0 : r.inputStyle) === "underline";
        return (
          (0, x.useEffect)(() => {
            b && !k && !S && _ && _.length > 0 && I(_[0], "auto-select");
          }, [b, _, I, S, k]),
          (0, t.jsx)(
            d.ZP,
            (0, n._)((0, l._)({ isLoading: e.loading }, e), {
              "aria-label": e.ariaLabel,
              "aria-describedby": e.ariaDescribedBy,
              placeholder:
                "object" == typeof e.placeholder
                  ? JSON.stringify(e.placeholder)
                  : e.placeholder,
              menuPortalTarget: e.inModal ? document.body : void 0,
              onChange: e.onChange,
              components: (0, l._)(
                { Input: f, ClearIndicator: C(e.ariaLabel), Option: T ? y : w },
                e.showIconInValueContainer && {
                  ValueContainer: j(e.showOnHover),
                  SingleValue: N,
                },
                e.components
              ),
              filterOption: e.filterOption
                ? e.filterOption
                : e.matchFromStart
                ? (0, s.c)({ matchFrom: "start" })
                : void 0,
              menuPlacement:
                null !== (o = e.menuPlacement) && void 0 !== o ? o : "auto",
              styles: {
                menu: (o) =>
                  (0, l._)(
                    (0, n._)((0, l._)({}, o), { zIndex: 9999999999 }),
                    r && {
                      backgroundColor: r.questionsBackgroundColorNoOpacity,
                      borderColor: r.borderColor,
                      borderWidth: 1,
                    },
                    e.width && { width: e.width },
                    e.menuWidth && { width: e.menuWidth }
                  ),
                menuPortal: (e) =>
                  (0, n._)((0, l._)({}, e), { zIndex: 9999999998 }),
                singleValue: (o) => {
                  var r;
                  return (0, n._)((0, l._)({}, o), {
                    color:
                      (null === (r = e.activeTheme) || void 0 === r
                        ? void 0
                        : r.answersColor) || v().gray[700],
                  });
                },
                clearIndicator: (o, n) =>
                  (0, l._)(
                    {},
                    o,
                    r && {
                      color: r.borderColor,
                      "&:hover": { color: r.slightlyFadedAnswersColor },
                    },
                    e.absolutePositionClearIcon && {
                      position: "absolute",
                      top: "50%",
                      right:
                        (null == r ? void 0 : r.formSizing) === "large"
                          ? "15%"
                          : (null == r ? void 0 : r.formSizing) === "medium"
                          ? "17%"
                          : "20%",
                      transform: "translateY(-50%)",
                    }
                  ),
                input: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { color: r.answersColor },
                    i && { marginTop: 0, marginBottom: 0 }
                  ),
                placeholder: (e) =>
                  (0, n._)(
                    (0, l._)({}, e, r && { color: r.mediumFadedAnswersColor }),
                    {
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }
                  ),
                dropdownIndicator: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && {
                      color: r.borderColor,
                      "&:hover": { color: r.slightlyFadedAnswersColor },
                    },
                    i && { paddingTop: 0, paddingBottom: 0 }
                  ),
                control: (o, r) => {
                  var a, t, d, s;
                  let { isFocused: u } = r,
                    m = u
                      ? null === (a = e.activeTheme) || void 0 === a
                        ? void 0
                        : a.focusColor
                      : null === (t = e.activeTheme) || void 0 === t
                      ? void 0
                      : t.borderColor,
                    p = u
                      ? null === (d = e.activeTheme) || void 0 === d
                        ? void 0
                        : d.focusColor
                      : null === (s = e.activeTheme) || void 0 === s
                      ? void 0
                      : s.borderColor;
                  return (0, l._)(
                    (0, n._)(
                      (0, l._)(
                        (0, n._)((0, l._)({}, o), {
                          borderColor: m || v().gray[300],
                          color: "white",
                          background: e.backgroundColor || "white",
                        }),
                        e.controlStyles || {}
                      ),
                      { "&:hover": { borderColor: p || v().gray[300] } }
                    ),
                    i && { minHeight: 34 },
                    c && { borderRadius: "0.375rem" },
                    O && {
                      borderTop: "none !important",
                      borderLeft: "none !important",
                      borderRight: "none !important",
                      outline: "none !important",
                      borderRadius: 0,
                      boxShadow: "none !important",
                      borderWidth: u ? 2 : 1,
                    },
                    h && { borderRadius: "9999px" },
                    void 0 !== e.minWidth && { width: e.minWidth },
                    void 0 !== e.maxWidth && { maxWidth: e.maxWidth },
                    e.width && { width: e.width }
                  );
                },
                menuList: (e) =>
                  (0, l._)(
                    {},
                    e,
                    (0, g.zd)() && {
                      maxHeight: Math.min(window.innerHeight / 3, 300),
                    }
                  ),
                multiValue: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { backgroundColor: a || r.primaryColor }
                  ),
                multiValueLabel: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { color: (0, p.nD)(a || r.primaryColor) }
                  ),
                indicatorSeparator: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { backgroundColor: r.extremelyFadedAnswersColor }
                  ),
                noOptionsMessage: (e, o) =>
                  (0, l._)({}, e, r && { color: r.questionsColor }),
                option: (e, o) => {
                  let {
                    data: a,
                    isDisabled: t,
                    isFocused: i,
                    isSelected: d,
                  } = o;
                  if (!r) return e;
                  let s = m || u()(r.answersColor).fade(0.8).hsl().string();
                  return (0, n._)((0, l._)({}, e), {
                    backgroundColor: i ? s : r.inputBackgroundColor,
                    color: r.answersColor,
                  });
                },
                valueContainer: (e) =>
                  (0, l._)({}, e, i && { paddingTop: 0, paddingBottom: 0 }),
                container: (e) => (0, l._)({}, e, i && { display: "flex" }),
              },
              theme: (o) => {
                var r;
                return (0, n._)((0, l._)({}, o), {
                  borderRadius: 3,
                  colors: (0, n._)((0, l._)({}, o.colors), {
                    primary:
                      (null === (r = e.activeTheme) || void 0 === r
                        ? void 0
                        : r.focusColor) || v().blue[500],
                  }),
                });
              },
            })
          )
        );
      };
    },
    140823: function (e, o, r) {
      r.d(o, {
        ZP: function () {
          return i;
        },
      });
      var l = r(538097),
        n = r(925773),
        a = r(827378),
        t = r(577844);
      r(667399), r(331542), r(392486);
      var i = (0, a.forwardRef)(function (e, o) {
        var r = (0, l.u)(e);
        return a.createElement(t.S, (0, n.Z)({ ref: o }, r));
      });
    },
    813135: function (e, o, r) {
      var l = r(827378);
      o.Z = function (e) {
        return l.createElement(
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
          l.createElement("path", {
            fillRule: "evenodd",
            d: "M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z",
            clipRule: "evenodd",
          })
        );
      };
    },
    447404: function (e, o, r) {
      var l = r(827378);
      o.Z = function (e) {
        return l.createElement(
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
          l.createElement("path", {
            fillRule: "evenodd",
            d: "M7 2a1 1 0 011 1v1h3a1 1 0 110 2H9.578a18.87 18.87 0 01-1.724 4.78c.29.354.596.696.914 1.026a1 1 0 11-1.44 1.389c-.188-.196-.373-.396-.554-.6a19.098 19.098 0 01-3.107 3.567 1 1 0 01-1.334-1.49 17.087 17.087 0 003.13-3.733 18.992 18.992 0 01-1.487-2.494 1 1 0 111.79-.89c.234.47.489.928.764 1.372.417-.934.752-1.913.997-2.927H3a1 1 0 110-2h3V3a1 1 0 011-1zm6 6a1 1 0 01.894.553l2.991 5.982a.869.869 0 01.02.037l.99 1.98a1 1 0 11-1.79.895L15.383 16h-4.764l-.724 1.447a1 1 0 11-1.788-.894l.99-1.98.019-.038 2.99-5.982A1 1 0 0113 8zm-1.382 6h2.764L13 11.236 11.618 14z",
            clipRule: "evenodd",
          })
        );
      };
    },
  },
]);
