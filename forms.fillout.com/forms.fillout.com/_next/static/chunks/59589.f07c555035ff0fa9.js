"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [59589, 13566],
  {
    61076: function (e, o, r) {
      r.d(o, {
        kb: function () {
          return j;
        },
        K_: function () {
          return w;
        },
        XY: function () {
          return N;
        },
        gU: function () {
          return _;
        },
        Y$: function () {
          return C;
        },
      });
      var l = r(824246),
        n = r(316671),
        t = r(495174),
        i = r(475605),
        a = r(199316),
        s = r(136776),
        d = r(738858),
        c = r(734100),
        u = r(374959),
        m = r(161320),
        h = r.n(m);
      r(492604);
      var x = r(463713),
        p = r(905362),
        v = r(478113),
        g = r(871866),
        f = r.n(g),
        b = r(569363),
        y = r(502825);
      let C = (e) => {
          let { profile: o } = e,
            r = (0, u.C)(d.VU),
            { t: n } = (0, x.T)();
          return Array.isArray(o)
            ? (0, l.jsx)("div", {
                className:
                  "flex w-full flex-none gap-x-4 items-center pb-2 h-[52px] mt-[2px]",
                children: (0, l.jsxs)("dt", {
                  className: "flex-none",
                  children: [
                    (0, l.jsx)("span", {
                      className: "sr-only",
                      children: "Organizer avatars",
                    }),
                    (0, l.jsx)(v.Z, {
                      title: o
                        .map((e) =>
                          [e.firstName, e.lastName].filter(Boolean).join(" ")
                        )
                        .join(", "),
                      children: (0, l.jsxs)("div", {
                        className: "flex space-x-1",
                        children: [
                          o
                            .slice(0, 4)
                            .map((e, o) =>
                              (0, l.jsx)(
                                s.Z,
                                {
                                  style: { color: (0, p.nD)(r.primaryColor) },
                                  author: {
                                    firstName: null == e ? void 0 : e.firstName,
                                    lastName: null == e ? void 0 : e.lastName,
                                    profilePictureUrl:
                                      null == e ? void 0 : e.imageUrl,
                                  },
                                  noShadow: !0,
                                },
                                ""
                                  .concat(e.firstName, "-")
                                  .concat(e.lastName, "-")
                                  .concat(o)
                              )
                            ),
                          o.length > 4 &&
                            (0, l.jsxs)("div", {
                              className: "flex text-base pl-1 items-center",
                              style: { color: r.questionsColor },
                              children: ["+", o.length - 4],
                            }),
                        ],
                      }),
                    }),
                  ],
                }),
              })
            : (0, l.jsxs)("div", {
                className: "flex w-full flex-none gap-x-4 items-center pb-2",
                children: [
                  (0, l.jsxs)("dt", {
                    className: "flex-none",
                    children: [
                      (0, l.jsx)("span", {
                        className: "sr-only",
                        children: "Organizer avatar",
                      }),
                      (0, l.jsx)(s.Z, {
                        style: { color: (0, p.nD)(r.primaryColor) },
                        author: {
                          firstName: null == o ? void 0 : o.firstName,
                          lastName: null == o ? void 0 : o.lastName,
                          profilePictureUrl: null == o ? void 0 : o.imageUrl,
                        },
                        noShadow: !0,
                      }),
                    ],
                  }),
                  (0, l.jsxs)("div", {
                    className: "flex flex-col",
                    children: [
                      (0, l.jsx)("dd", {
                        className: "text-sm font-medium leading-6 mb-0",
                        style: { color: r.questionsColor },
                        children: [
                          null == o ? void 0 : o.firstName,
                          null == o ? void 0 : o.lastName,
                        ]
                          .filter(Boolean)
                          .join(" "),
                      }),
                      (0, l.jsx)("p", {
                        className: "text-sm mb-0 pb-0",
                        style: { color: r.slightlyFadedQuestionsColor },
                        children: n("Organizer"),
                      }),
                    ],
                  }),
                ],
              });
        },
        j = (e) => {
          let {
              selectedEventStartTime: o,
              strikeThrough: r,
              currentTimezone: t,
            } = e,
            i = (0, u.C)(d.VU),
            { formLanguage: a } = (0, x.T)();
          return (0, l.jsxs)("div", {
            className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-4",
            children: [
              (0, l.jsxs)("dt", {
                className: "flex-none",
                children: [
                  (0, l.jsx)("span", {
                    className: "sr-only",
                    children: "Date",
                  }),
                  (0, l.jsx)(n.Z, {
                    className: "h-6 w-5 ml-[6px]",
                    style: { color: i.slightlyFadedQuestionsColor },
                    "aria-hidden": "true",
                  }),
                ],
              }),
              (0, l.jsx)("dd", {
                className: (0, b.A)(
                  "text-sm leading-6  mb-0",
                  r && "line-through"
                ),
                style: { color: i.slightlyFadedQuestionsColor },
                children: o
                  ? h()(o).tz(t).locale(a).format("lll")
                  : "Chosen date",
              }),
            ],
          });
        },
        w = (e) => {
          let {
              eventStartTime: o,
              eventEndTime: r,
              className: t,
              timezone: i,
            } = e,
            a = (0, u.C)(d.VU);
          return (0, l.jsxs)("div", {
            className: (0, b.A)(
              "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
              t
            ),
            children: [
              (0, l.jsxs)("dt", {
                className: "flex-none",
                children: [
                  (0, l.jsx)("span", {
                    className: "sr-only",
                    children: "Date",
                  }),
                  (0, l.jsx)(n.Z, {
                    className: "h-6 w-5 ml-[6px]",
                    style: { color: a.slightlyFadedQuestionsColor },
                    "aria-hidden": "true",
                  }),
                ],
              }),
              (0, l.jsx)("dd", {
                className: "text-sm leading-6  mb-0",
                style: { color: a.slightlyFadedQuestionsColor },
                children: ((e, o) => {
                  if (!e || !o) return "Chosen date";
                  let r = h()(e).tz(i),
                    l = h()(o).tz(i);
                  return r.isSame(l, "day")
                    ? "".concat(r.format("lll"), " - ").concat(l.format("LT"))
                    : "".concat(r.format("lll"), " - ").concat(l.format("lll"));
                })(o, r),
              }),
            ],
          });
        },
        N = (e) => {
          let { locations: o } = e,
            r = (0, u.C)(d.VU);
          if (1 !== o.length) return null;
          let n = o[0];
          if ("google_meets" === n.type || "zoom" === n.type)
            return (0, l.jsxs)("div", {
              className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
              children: [
                (0, l.jsxs)("dt", {
                  className: "flex-none",
                  children: [
                    (0, l.jsx)("span", {
                      className: "sr-only",
                      children: "Date",
                    }),
                    (0, l.jsx)(a.Z, {
                      className: "h-6 w-5 ml-[6px]",
                      style: { color: r.slightlyFadedQuestionsColor },
                      "aria-hidden": "true",
                    }),
                  ],
                }),
                (0, l.jsx)("dd", {
                  className: "text-sm leading-6  mb-0",
                  style: { color: r.slightlyFadedQuestionsColor },
                  children: "google_meets" === n.type ? "Google Meet" : "Zoom",
                }),
              ],
            });
          if ("invitee_phone" === n.type || "organizer_phone" === n.type) {
            let e = "organizer_phone" === n.type ? n.template.phone : void 0;
            return (0, l.jsxs)("div", {
              className: "flex gap-x-4 mt-4 items-center",
              children: [
                (0, l.jsx)(i.Z, {
                  className: "h-5 w-5 ml-[6px] ",
                  color: r.slightlyFadedQuestionsColor,
                }),
                (0, l.jsx)("div", {
                  className: "text-sm leading-6 mb-0",
                  style: { color: r.slightlyFadedQuestionsColor },
                  children: e || "Phone Call",
                }),
              ],
            });
          }
          if ("in_person" === n.type || "custom" === n.type) {
            let e = n.template.text;
            return e
              ? (0, l.jsxs)("div", {
                  className: "flex gap-x-4 mt-4",
                  children: [
                    (0, l.jsx)(t.Z, {
                      className: "h-5 w-5 ml-[6px] flex-shrink-0",
                      color: r.slightlyFadedQuestionsColor,
                    }),
                    (0, l.jsx)("div", {
                      className: "text-sm leading-5 mb-0 whitespace-pre-wrap",
                      style: { color: r.slightlyFadedQuestionsColor },
                      children: e,
                    }),
                  ],
                })
              : null;
          }
          return null;
        },
        _ = (e) => {
          let {
              profile: o,
              eventStartTime: r,
              eventEndTime: n,
              eventTitle: t,
              locations: i,
              timezone: a,
              avatarType: s,
              customAvatarTitle: m,
              customAvatarImageUrl: h,
            } = e,
            x = (0, u.C)(d.VU),
            p = (0, c.isNearWhite)(x.questionsBackgroundColor)
              ? f().gray[50]
              : x.inputBackgroundColor;
          return (0, l.jsx)("div", {
            className: " shadow-sm rounded-lg border sm:mx-6 mt-7",
            style: { background: p, borderColor: x.extremelyFadedAnswersColor },
            children: (0, l.jsxs)("div", {
              className: (0, b.A)(
                "flex flex-col  h-full px-8 py-6",
                "min-w-[280px]"
              ),
              style: { borderColor: x.borderColor },
              children: [
                (0, l.jsx)("h2", {
                  className: "text-xl font-semibold mb-4",
                  style: { color: x.questionsColor },
                  children: t,
                }),
                (0, l.jsx)(C, {
                  profile:
                    "custom" === s
                      ? { firstName: m, imageUrl: h, lastName: "" }
                      : o,
                }),
                (0, l.jsx)(y.Z, { currentTimezone: a }),
                (0, l.jsx)(w, {
                  eventStartTime: r,
                  eventEndTime: n,
                  timezone: a,
                }),
                (0, l.jsx)(N, { locations: i }),
              ],
            }),
          });
        };
    },
    502825: function (e, o, r) {
      var l = r(824246),
        n = r(374959),
        t = r(738858),
        i = r(429136);
      o.Z = (e) => {
        let { currentTimezone: o } = e,
          r = (0, n.C)(t.VU);
        return (0, l.jsxs)("div", {
          className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
          children: [
            (0, l.jsxs)("dt", {
              className: "flex-none",
              children: [
                (0, l.jsx)("span", {
                  className: "sr-only",
                  children: "Timezone",
                }),
                (0, l.jsx)(i.I, {
                  className: "h-6 w-5 ml-[6px]",
                  style: { color: r.slightlyFadedQuestionsColor },
                  "aria-hidden": "true",
                }),
              ],
            }),
            (0, l.jsx)("dd", {
              className: "text-sm leading-6  mb-0",
              style: { color: r.slightlyFadedQuestionsColor },
              children: o,
            }),
          ],
        });
      };
    },
    224747: function (e, o, r) {
      r.d(o, {
        VJ: function () {
          return a;
        },
        nY: function () {
          return d;
        },
        ug: function () {
          return s;
        },
      });
      var l = r(835477),
        n = r(374959),
        t = r(195389),
        i = r(757332);
      let a = (e) => {
          var o;
          let r = e.locations.some((e) => "invitee_phone" === e.type);
          return (
            "round_robin" === e.eventType &&
              (null === (o = e.roundRobinSettings) || void 0 === o
                ? void 0
                : o.locationType) === "individual" &&
              e.roundRobinSettings.individualLocations &&
              (r = !!Object.values(
                e.roundRobinSettings.individualLocations
              ).find((e) => e.find((e) => "invitee_phone" === e.type))),
            r
          );
        },
        s = (e, o) => {
          if ("round_robin" === e.eventType) {
            var r, l;
            let n =
              (null === (r = e.roundRobinSettings) || void 0 === r
                ? void 0
                : r.individualLocations) &&
              o &&
              o in e.roundRobinSettings.individualLocations
                ? e.roundRobinSettings.individualLocations[o]
                : [];
            return (null === (l = e.roundRobinSettings) || void 0 === l
              ? void 0
              : l.locationType) === "individual"
              ? n
              : e.locations;
          }
          return e.locations;
        },
        d = () => {
          let e = (0, n.T)(),
            o = (0, n.C)(t.AH),
            r = null == o ? void 0 : o.template;
          return (n) => {
            if (!r || !o) return;
            let t = (0, l._)({}, r, n);
            e((0, i.QBs)({ stepId: o.id, stepTemplate: t }));
          };
        };
    },
    300074: function (e, o, r) {
      var l = r(827378),
        n = r(396409);
      o.Z = (e) => {
        let [o, r] = (0, l.useState)(),
          t = new URLSearchParams();
        (null == e ? void 0 : e.includeUserIds) &&
          t.append("includeUserIds", e.includeUserIds.join(","));
        let {
            request: i,
            loading: a,
            error: s,
          } = (0, n.Q)(
            "/admin/services/scheduling/hosts?".concat(t.toString()),
            "GET"
          ),
          d = (0, l.useCallback)(() => {
            i()
              .then((e) => {
                e && r(e.hosts);
              })
              .catch((e) => {
                console.error(e);
              });
          }, [i]);
        return (
          (0, l.useEffect)(() => {
            d();
          }, [d]),
          { hosts: o, loadingHosts: a, hostsError: s, reloadHosts: d }
        );
      };
    },
    771066: function (e, o, r) {
      var l = r(835477),
        n = r(805010),
        t = r(232),
        i = r(824246),
        a = r(719356),
        s = r(140823),
        d = r(577844),
        c = r(727124),
        u = r.n(c),
        m = r(478113),
        h = r(871866),
        x = r.n(h),
        p = r(905362),
        v = r(458835),
        g = r(827378);
      let f = (e) =>
          (0, i.jsx)(
            a.c.Input,
            (0, n._)((0, l._)({}, e), {
              inputClassName:
                "outline-none border-none shadow-none focus:ring-transparent",
            })
          ),
        b = (e) => (o) =>
          (0, i.jsx)("button", {
            onClick: o.clearValue,
            "aria-label": "Clear ".concat(e || ""),
            children: (0, i.jsx)(a.c.ClearIndicator, (0, l._)({}, o)),
          }),
        { Option: y, ValueContainer: C } = a.c,
        j = (e) =>
          (0, i.jsx)(
            y,
            (0, n._)((0, l._)({}, e), {
              children: (0, i.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-icon-option",
                children: [
                  e.data.Icon && (0, i.jsx)("div", { children: e.data.Icon }),
                  (0, i.jsxs)("div", {
                    children: [
                      e.data.label,
                      e.data.description &&
                        (0, i.jsxs)("span", {
                          className: "text-sm opacity-70 ml-2",
                          children: ["(", e.data.description, ")"],
                        }),
                    ],
                  }),
                ],
              }),
            })
          ),
        w = (e) =>
          (0, i.jsx)(
            y,
            (0, n._)((0, l._)({}, e), {
              children: (0, i.jsxs)("div", {
                className: "flex flex-col",
                children: [
                  (0, i.jsx)("div", {
                    className: "text-gray-800",
                    children: e.data.label,
                  }),
                  (0, i.jsx)("div", {
                    className: "text-xs text-gray-500",
                    children: e.data.caption,
                  }),
                ],
              }),
            })
          ),
        N = (e) => (o) => {
          var r,
            { children: a } = o,
            s = (0, t._)(o, ["children"]);
          let { getValue: d } = s,
            c = null === (r = d()) || void 0 === r ? void 0 : r[0];
          return (0, i.jsx)(
            C,
            (0, n._)((0, l._)({ className: "!inline-block" }, s), {
              children: (0, i.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-value-container",
                children: [
                  (null == c ? void 0 : c.Icon) &&
                    (0, i.jsx)("div", { className: "", children: c.Icon }),
                  e
                    ? (0, i.jsx)(m.Z, {
                        title: e,
                        mouseEnterDelay: 0.5,
                        disableInlineBlock: !0,
                        className: "flex items-center w-full",
                        innerClassName: "flex w-full contents",
                        children: a,
                      })
                    : (0, i.jsx)(i.Fragment, { children: a }),
                  (null == c ? void 0 : c.description) &&
                    (0, i.jsxs)("div", {
                      className:
                        "text-sm text-gray-400 flex-shrink flex-grow-0 ml-2 truncate",
                      children: ["(", c.description, ")"],
                    }),
                ],
              }),
            })
          );
        },
        _ = (e) =>
          (0, i.jsx)(
            a.c.SingleValue,
            (0, n._)((0, l._)({}, e), {
              children: (0, i.jsx)("div", {
                className: "truncate",
                children: e.data.label,
              }),
            })
          );
      o.Z = (e) => {
        var o;
        let {
            activeTheme: r,
            primaryColorOverride: t,
            slim: a,
            rounded: c,
            roundedFull: m,
            focusedBackgroundColor: h,
            autoSelectFirstOption: y,
            options: C,
            isClearable: T,
            onChange: S,
            value: k,
            optionsWithCaptions: z,
          } = e,
          I = (null == r ? void 0 : r.inputStyle) === "underline";
        return (
          (0, g.useEffect)(() => {
            y && !T && !k && C && C.length > 0 && S(C[0], "auto-select");
          }, [y, C, S, k, T]),
          (0, i.jsx)(
            s.ZP,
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
                { Input: f, ClearIndicator: b(e.ariaLabel), Option: z ? w : j },
                e.showIconInValueContainer && {
                  ValueContainer: N(e.showOnHover),
                  SingleValue: _,
                },
                e.components
              ),
              filterOption: e.filterOption
                ? e.filterOption
                : e.matchFromStart
                ? (0, d.c)({ matchFrom: "start" })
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
                        : r.answersColor) || x().gray[700],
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
                    a && { marginTop: 0, marginBottom: 0 }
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
                    a && { paddingTop: 0, paddingBottom: 0 }
                  ),
                control: (o, r) => {
                  var t, i, s, d;
                  let { isFocused: u } = r,
                    h = u
                      ? null === (t = e.activeTheme) || void 0 === t
                        ? void 0
                        : t.focusColor
                      : null === (i = e.activeTheme) || void 0 === i
                      ? void 0
                      : i.borderColor,
                    p = u
                      ? null === (s = e.activeTheme) || void 0 === s
                        ? void 0
                        : s.focusColor
                      : null === (d = e.activeTheme) || void 0 === d
                      ? void 0
                      : d.borderColor;
                  return (0, l._)(
                    (0, n._)(
                      (0, l._)(
                        (0, n._)((0, l._)({}, o), {
                          borderColor: h || x().gray[300],
                          color: "white",
                          background: e.backgroundColor || "white",
                        }),
                        e.controlStyles || {}
                      ),
                      { "&:hover": { borderColor: p || x().gray[300] } }
                    ),
                    a && { minHeight: 34 },
                    c && { borderRadius: "0.375rem" },
                    I && {
                      borderTop: "none !important",
                      borderLeft: "none !important",
                      borderRight: "none !important",
                      outline: "none !important",
                      borderRadius: 0,
                      boxShadow: "none !important",
                      borderWidth: u ? 2 : 1,
                    },
                    m && { borderRadius: "9999px" },
                    void 0 !== e.minWidth && { width: e.minWidth },
                    void 0 !== e.maxWidth && { maxWidth: e.maxWidth },
                    e.width && { width: e.width }
                  );
                },
                menuList: (e) =>
                  (0, l._)(
                    {},
                    e,
                    (0, v.zd)() && {
                      maxHeight: Math.min(window.innerHeight / 3, 300),
                    }
                  ),
                multiValue: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { backgroundColor: t || r.primaryColor }
                  ),
                multiValueLabel: (e, o) =>
                  (0, l._)(
                    {},
                    e,
                    r && { color: (0, p.nD)(t || r.primaryColor) }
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
                    data: t,
                    isDisabled: i,
                    isFocused: a,
                    isSelected: s,
                  } = o;
                  if (!r) return e;
                  let d = h || u()(r.answersColor).fade(0.8).hsl().string();
                  return (0, n._)((0, l._)({}, e), {
                    backgroundColor: a ? d : r.inputBackgroundColor,
                    color: r.answersColor,
                  });
                },
                valueContainer: (e) =>
                  (0, l._)({}, e, a && { paddingTop: 0, paddingBottom: 0 }),
                container: (e) => (0, l._)({}, e, a && { display: "flex" }),
              },
              theme: (o) => {
                var r;
                return (0, n._)((0, l._)({}, o), {
                  borderRadius: 3,
                  colors: (0, n._)((0, l._)({}, o.colors), {
                    primary:
                      (null === (r = e.activeTheme) || void 0 === r
                        ? void 0
                        : r.focusColor) || x().blue[500],
                  }),
                });
              },
            })
          )
        );
      };
    },
    554350: function (e, o, r) {
      var l = r(824246),
        n = r(770432),
        t = r.n(n),
        i = r(39997),
        a = r(871866),
        s = r.n(a),
        d = r(905362);
      let c = (e) =>
          "green" === e
            ? {
                background: s().green[50],
                border: s().green[300],
                text: s().green[900],
                x: s().green[500],
              }
            : {
                background: s().blue[50],
                border: s().blue[300],
                text: s().blue[900],
                x: s().blue[500],
              },
        u = i.ZP.div.withConfig({ componentId: "sc-b3844e8c-0" })(
          [
            ".react-tagsinput{background-color:",
            ";border:1px solid ",
            ";overflow:hidden;padding-left:5px;padding-top:5px;border-radius:",
            ";cursor:text;",
            " ",
            "}.react-tagsinput--focused{}.react-tagsinput-tag{background-color:",
            ";border-radius:",
            ";border:1px solid ",
            ";color:",
            ";display:inline-block;font-size:13px;font-weight:400;margin-bottom:5px;margin-right:5px;padding:5px;}.react-tagsinput-remove{cursor:pointer;font-weight:bold;}.react-tagsinput-tag a::before{content:' \xd7';}.react-tagsinput-remove{color:",
            ";}.react-tagsinput-input{height:30px;display:",
            ";background:transparent;border:1.5px solid transparent;color:",
            ";border-radius:2px;font-size:13px;font-weight:400;margin-bottom:6px;margin-top:1px;outline:none;padding:5px;width:150px;}.react-tagsinput-input:focus{border:1.5px solid ",
            " !important;outline:none !important;border-color:inherit;-webkit-box-shadow:none;box-shadow:none;}",
          ],
          (e) => {
            var o;
            return (
              (null === (o = e.activeTheme) || void 0 === o
                ? void 0
                : o.inputBackgroundColor) || "#fff"
            );
          },
          (e) => {
            var o;
            return (
              (null === (o = e.activeTheme) || void 0 === o
                ? void 0
                : o.borderColor) || s().gray[300]
            );
          },
          (e) => {
            var o;
            return (null === (o = e.activeTheme) || void 0 === o
              ? void 0
              : o.inputStyle) === "rounded"
              ? "20px"
              : "3px";
          },
          (e) => {
            var o;
            return (
              null === (o = e.inputStyle) || void 0 === o ? void 0 : o.minHeight
            )
              ? "min-height: ".concat(e.inputStyle.minHeight, "px;")
              : "";
          },
          (e) => {
            var o;
            return (
              null === (o = e.inputStyle) || void 0 === o ? void 0 : o.maxHeight
            )
              ? "max-height: ".concat(
                  e.inputStyle.maxHeight,
                  "px; overflow-y: auto"
                )
              : "";
          },
          (e) => {
            var o;
            return (
              (null === (o = e.activeTheme) || void 0 === o
                ? void 0
                : o.fadedPrimaryColor) || e.themeColors.background
            );
          },
          (e) => {
            var o;
            return (null === (o = e.activeTheme) || void 0 === o
              ? void 0
              : o.inputStyle) === "rounded"
              ? "20px"
              : "2px";
          },
          (e) => {
            var o;
            return (
              (null === (o = e.activeTheme) || void 0 === o
                ? void 0
                : o.primaryColor) || e.themeColors.border
            );
          },
          (e) =>
            e.activeTheme
              ? (0, d.nD)(e.activeTheme.fadedPrimaryColor)
              : e.themeColors.text,
          (e) =>
            e.activeTheme
              ? (0, d.nD)(e.activeTheme.fadedPrimaryColor)
              : e.themeColors.x,
          (e) => (e.canAdd ? void 0 : "none"),
          s().gray[600],
          (e) => {
            var o;
            return (
              (null === (o = e.activeTheme) || void 0 === o
                ? void 0
                : o.focusColor) || e.themeColors.border
            );
          }
        );
      o.Z = (e) => {
        let {
            value: o,
            onChange: r,
            placeholder: n,
            maxTags: i,
            theme: a = "default",
            activeTheme: s,
            inputStyle: d,
            className: m,
          } = e,
          h = o
            .split(",")
            .map((e) => e.trim())
            .filter((e) => e),
          x = c(a);
        return (0, l.jsx)(u, {
          canAdd: h.length < i,
          themeColors: x,
          activeTheme: s,
          className: m,
          inputStyle: d,
          children: (0, l.jsx)(t(), {
            addOnBlur: !0,
            value: h,
            inputProps: { placeholder: n },
            maxTags: i,
            onChange: (e) => {
              r(e.join(","));
            },
            addKeys: [9, 13, ","],
          }),
        });
      };
    },
    429136: function (e, o, r) {
      r.d(o, {
        I: function () {
          return l.Z;
        },
      });
      var l = r(860995);
    },
    140823: function (e, o, r) {
      r.d(o, {
        ZP: function () {
          return a;
        },
      });
      var l = r(538097),
        n = r(925773),
        t = r(827378),
        i = r(577844);
      r(667399), r(331542), r(392486);
      var a = (0, t.forwardRef)(function (e, o) {
        var r = (0, l.u)(e);
        return t.createElement(i.S, (0, n.Z)({ ref: o }, r));
      });
    },
    860995: function (e, o, r) {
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
            d: "M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z",
            clipRule: "evenodd",
          })
        );
      };
    },
    199316: function (e, o, r) {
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
            d: "M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z",
          })
        );
      };
    },
  },
]);
