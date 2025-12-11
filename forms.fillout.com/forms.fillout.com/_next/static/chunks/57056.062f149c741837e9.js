(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [57056],
  {
    86809: function (e, t, n) {
      "use strict";
      var a = n(824246),
        i = n(994874),
        r = n(950609),
        l = n(374959),
        o = n(981841),
        s = n(61076),
        u = n(569363),
        c = n(747075),
        d = n(738858);
      let p = () => {
        let e = (0, l.T)();
        return (0, a.jsx)(a.Fragment, {
          children: (0, a.jsxs)("div", {
            className: (0, u.A)(
              "absolute w-full h-full inset-0 justify-center items-center text-white font-medium text-sm group-hover:underline text-center hidden group-hover:!flex bg-gray-700/50 py-2 z-[21] !cursor-pointer min-h-[40px]  rounded  -mt-1 right-0 "
            ),
            onClick: (t) => {
              e((0, c.KD)({ isEditing: !0 }));
            },
            children: [
              (0, a.jsx)("span", {
                className: "mr-1",
                children: (0, a.jsx)(i.s, { className: "h-4 w-4" }),
              }),
              "Customize",
            ],
          }),
        });
      };
      t.Z = (e) => {
        let {
            profile: t,
            avatarType: n,
            customAvatarTitle: i,
            customAvatarImageUrl: u,
          } = e,
          c = (0, l.C)(r.gh),
          h = (0, l.C)(d.VU);
        return (0, a.jsx)("div", {
          className: "h-[52px]",
          children: (0, a.jsxs)("div", {
            className: "group relative",
            children: [
              "edit" === c && (0, a.jsx)(p, {}),
              "custom" === n
                ? (0, a.jsx)(s.Y$, {
                    profile: { firstName: i, imageUrl: u, lastName: "" },
                  })
                : t
                ? (0, a.jsx)(s.Y$, { profile: t })
                : (0, a.jsx)(o.Z, {
                    count: 1,
                    height: 25,
                    highlightColor: h.extremelyFadedAnswersColor,
                    baseColor: h.onHoverColor,
                    className: "mt-2",
                  }),
            ],
          }),
        });
      };
    },
    43631: function (e, t, n) {
      "use strict";
      n.d(t, {
        k: function () {
          return N;
        },
      });
      var a = n(835477),
        i = n(805010),
        r = n(824246),
        l = n(656836),
        o = n(463713),
        s = n(841956),
        u = n(544098),
        c = n(750329),
        d = n(771066),
        p = n(757332),
        h = n(950609),
        f = n(738858),
        v = n(734100),
        m = n(374959),
        g = n(951154),
        y = n.n(g);
      n(827378), n(492604);
      var b = n(569363),
        T = n(86809),
        x = n(61076),
        C = n(502825),
        _ = n(663121),
        k = n(577844),
        S = n(513116);
      let N = (0, k.c)({
          ignoreCase: !0,
          ignoreAccents: !0,
          stringify: (e) => {
            let { label: t, data: n } = e;
            return ""
              .concat(t, " ")
              .concat(n.abbreviation, " ")
              .concat(n.longName);
          },
        }),
        j = (e) => {
          let { currentTimezone: t, onTimezoneChange: n } = e,
            l = (0, m.C)(f.VU),
            o = (0, _.V)();
          return (0, r.jsx)(c.lf, {
            activeTheme: l,
            className: "mr-2",
            children: (0, r.jsx)(d.Z, {
              options: o,
              backgroundColor: l.questionsBackgroundColor,
              activeTheme: (0, i._)((0, a._)({}, l), {
                answersColor: l.slightlyFadedQuestionsColor,
              }),
              value: o.find((e) => e.value === t),
              onChange: (e) => e && n(e.value),
              className: "my-4 !text-sm",
              filterOption: N,
            }),
          });
        },
        w = (e) => {
          let { t } = (0, o.T)(),
            n = y().duration(e, "minutes"),
            a = Math.floor(n.asHours()),
            i = n.minutes();
          return t("{hours} hours and {minutes} minutes")(a, i);
        };
      t.Z = (e) => {
        var t;
        let {
            currentTimezone: n,
            setCurrentTimezone: a,
            evaluatedSchedulingTemplate: i,
            durationMins: o,
            profile: c,
            wide: d,
            noBorder: g,
            reschedulingEvent: y,
            schedulingLayout: _,
          } = e,
          k = (0, m.C)(f.VU),
          N = (0, m.C)(p.nBG),
          D = (0, m.C)(h.UY).eventStartTime,
          I = w(o),
          O =
            "round_robin" === i.eventType &&
            (null === (t = i.roundRobinSettings) || void 0 === t
              ? void 0
              : t.locationType) === "individual";
        return (0, r.jsxs)("div", {
          className: (0, b.A)(
            "flex flex-col  h-full py-6 ",
            "middle" === _ ? "px-0 max-w-[480px] " : "px-8 pr-6",
            "wide" === _ && "max-w-[320px] w-full",
            "wide" !== _ && "w-full ",
            "min-w-[280px] ",
            !g && "wide" === _ && "border-r"
          ),
          style: { borderColor: k.borderColor },
          "data-cy": "native-scheduler-event-details",
          children: [
            (0, r.jsx)("h2", {
              className: "text-xl font-semibold mb-4 line-clamp-6 shrink-0",
              style: { color: k.questionsColor },
              children: i.title,
            }),
            (0, r.jsx)(T.Z, {
              avatarType: i.avatarType,
              customAvatarImageUrl: i.customAvatarImageUrl,
              customAvatarTitle: i.customAvatarTitle,
              profile: c,
            }),
            (0, r.jsxs)("div", {
              className: "mt-3 flex w-full flex-none gap-x-4 items-center pb-1",
              children: [
                (0, r.jsxs)("dt", {
                  className: "flex-none",
                  children: [
                    (0, r.jsx)("span", {
                      className: "sr-only",
                      children: "Event date",
                    }),
                    (0, r.jsx)(l.Q, {
                      className: "h-6 w-5 ml-[6px]",
                      style: { color: k.slightlyFadedQuestionsColor },
                      "aria-hidden": "true",
                    }),
                  ],
                }),
                (0, r.jsx)("dd", {
                  className: "text-sm leading-6  mb-0",
                  style: { color: k.slightlyFadedQuestionsColor },
                  children: I,
                }),
              ],
            }),
            !O && (0, r.jsx)(x.XY, { locations: i.locations }),
            D
              ? (0, r.jsx)(C.Z, { currentTimezone: n })
              : (0, r.jsx)(j, { currentTimezone: n, onTimezoneChange: a }),
            D &&
              (0, r.jsx)(x.kb, {
                selectedEventStartTime: D,
                currentTimezone: n,
              }),
            y &&
              (0, r.jsxs)("div", {
                className: "!space-y-2 mt-2",
                children: [
                  (0, r.jsx)("div", {
                    style: { color: k.slightlyFadedQuestionsColor },
                    children: "Former time:",
                  }),
                  (0, r.jsx)(x.kb, {
                    selectedEventStartTime: y.startTime,
                    strikeThrough: !0,
                    currentTimezone: n,
                  }),
                ],
              }),
            !(0, v.isRichLabelEmpty)(i.description) &&
              (0, r.jsx)("div", {
                className:
                  " flex overflow-y-auto lg:max-h-[500px] mt-1 mb-5 flex-shrink",
                children: (0, r.jsx)(u.ZP, {
                  defaultColorOverride: k.slightlyFadedQuestionsColor,
                  textSizingOverride: { pSize: { fontSize: (0, s.hD)(14) } },
                  readonly: !0,
                  makeBoldSemiBold: !0,
                  evaluatedLabel: i.description,
                  unevaluatedLabel: N.description,
                  widgetKey: "description",
                }),
              }),
            (0, r.jsx)("div", {
              className: "flex w-fit mr-1",
              children: (0, r.jsx)(S.Z, {}),
            }),
          ],
        });
      };
    },
    663121: function (e, t, n) {
      "use strict";
      n.d(t, {
        V: function () {
          return c;
        },
      });
      var a = n(827378);
      n(492604);
      var i = n(951154),
        r = n.n(i),
        l = n(520721),
        o = n(734100);
      let s = (e) => {
          let t = Math.floor(Math.abs(e) / 60),
            n = ""
              .concat(e >= 0 ? "+" : "-")
              .concat(t < 10 ? "0".concat(t) : t);
          return "GMT".concat(n);
        },
        u = (e) => {
          let t = e.split("/");
          return t.shift(), t.join("/").replaceAll("_", " ");
        },
        c = () => {
          let [e, t] = (0, a.useState)([]);
          return (
            (0, a.useEffect)(() => {
              let e = [];
              "function" == typeof Intl.supportedValuesOf
                ? (e = Intl.supportedValuesOf("timeZone")
                    .map((e) => {
                      let t = new Intl.DateTimeFormat("en-US", {
                          timeZone: e,
                          timeZoneName: "longGeneric",
                        })
                          .formatToParts(new Date())
                          .find((e) => "timeZoneName" === e.type),
                        n = (0, o.getValidTimezone)(e);
                      return {
                        value: e,
                        offset: r().tz(n).utcOffset(),
                        label: u(e),
                        abbreviation: r().tz(n).format("z"),
                        longName: (null == t ? void 0 : t.value) || "",
                      };
                    })
                    .filter((e) => e.label && !e.value.startsWith("Etc/"))
                    .sort((e, t) =>
                      e.offset > t.offset
                        ? 1
                        : e.offset < t.offset
                        ? -1
                        : e.label.localeCompare(t.label)
                    )
                    .map((e) => {
                      let t = s(e.offset),
                        n = "".concat(e.label, " (").concat(t, ")");
                      return {
                        value: e.value,
                        label: n,
                        abbreviation: e.abbreviation,
                        longName: e.longName,
                      };
                    }))
                : (e = [
                    {
                      value: (0, l.v)(),
                      label: "Local Timezone",
                      abbreviation: "",
                      longName: "",
                    },
                    {
                      value: "UTC",
                      label: "UTC",
                      abbreviation: "UTC",
                      longName: "Coordinated Universal Time",
                    },
                    {
                      value: "America/New_York",
                      label: "America/New York (EST)",
                      abbreviation: "EST",
                      longName: "Eastern Standard Time",
                    },
                    {
                      value: "Europe/London",
                      label: "Europe/London (GMT)",
                      abbreviation: "GMT",
                      longName: "Greenwich Mean Time",
                    },
                    {
                      value: "Asia/Tokyo",
                      label: "Asia/Tokyo (JST)",
                      abbreviation: "JST",
                      longName: "Japan Standard Time",
                    },
                    {
                      value: "Australia/Sydney",
                      label: "Australia/Sydney (AEDT)",
                      abbreviation: "AEDT",
                      longName: "Australian Eastern Daylight Time",
                    },
                  ]),
                t(e);
            }, []),
            e
          );
        };
    },
    611178: function (e, t, n) {
      "use strict";
      n.d(t, {
        H: function () {
          return s;
        },
        N: function () {
          return u;
        },
      });
      var a = n(835477),
        i = n(805010),
        r = n(950609),
        l = n(374959),
        o = n(757332);
      let s = () => {
          let e = (0, l.T)(),
            t = (0, l.C)(r.kf),
            n = (0, l.C)(r.gh),
            a = (0, l.C)(r.UY),
            i = (0, l.C)(o.uCB);
          return {
            updateSchedulingModel: (a) => {
              e(
                (0, r.hS)({
                  stepId: t,
                  newModel: a,
                  flowPublicIdentifier: i,
                  mode: n,
                })
              );
            },
            schedulingModel: a,
            partiallyUpdateSchedulingModel: (a) => {
              e(
                (0, r.gi)({
                  stepId: t,
                  updates: a,
                  flowPublicIdentifier: i,
                  mode: n,
                })
              );
            },
          };
        },
        u = () => {
          let { updateSchedulingModel: e, schedulingModel: t } = s();
          return {
            setSelectedTime: (n, r) => {
              if (null == n) {
                e(
                  (0, i._)((0, a._)({}, t), {
                    eventStartTime: null,
                    eventEndTime: null,
                  })
                );
                return;
              }
              let l = new Date(n),
                o = new Date(l.getTime() + 6e4 * r),
                s = l.toISOString(),
                u = o.toISOString();
              e(
                (0, i._)((0, a._)({}, t), {
                  eventStartTime: s,
                  eventEndTime: u,
                })
              );
            },
          };
        };
    },
    240132: function (e, t, n) {
      "use strict";
      n.d(t, {
        IX: function () {
          return d;
        },
        ST: function () {
          return p;
        },
        TY: function () {
          return h;
        },
      });
      var a = n(835477),
        i = n(805010),
        r = n(734100),
        l = n(374959),
        o = n(272588),
        s = n(660790),
        u = n(827378),
        c = n(916179);
      let d = (e) => {
          if ("round_robin" === e.eventType) {
            if (!e.roundRobinUserIds || 0 === e.roundRobinUserIds.length)
              return;
          } else if (null == e.userId || e.userId < 0) return;
          let t = e.eventTitle
            ? e.eventTitle
            : "collective" === e.eventType
            ? "Meet with us"
            : "".concat(e.eventDuration, " min meeting");
          return (0, i._)((0, a._)({}, (0, c.N)()), {
            eventType: e.eventType || "individual",
            durationMins: e.eventDuration,
            title: (0, r.getInitialPickerStringValueStr)(t),
            userId: e.userId,
            widgets: {},
            customDuration: (0, r.getInitialPickerStringValueNum)(
              e.customDuration || 10
            ),
            locations: e.locations
              .filter((e) => e.type && e.template)
              .map((e) => e),
            collectiveUserIds: e.collectiveUserIds,
            maxSeats: "group" === e.eventType ? 5 : void 0,
            showRemainingSeats: "group" === e.eventType,
            roundRobinSettings: e.roundRobinUserIds
              ? { userIds: e.roundRobinUserIds }
              : void 0,
          });
        },
        p = () => {
          let e = (0, l.C)(o.M2),
            t = (0, l.C)(s.dy);
          return (0, u.useMemo)(() => {
            if (null == e || !t)
              return { loadingCalendars: !0, hasConnected: !1 };
            let n = e.filter(
              (e) =>
                !!(0, r.isCalendarService)(e) &&
                !!e.session_state &&
                e.userId === t.id
            );
            if (0 === n.length) return { hasConnected: !1 };
            let { calendarService: a } = (0, r.getCalendarToWriteTo)(
              n,
              t.settings.calendarToWriteTo
            );
            return a
              ? { hasConnected: !0, accountCalendarService: a }
              : { hasConnected: !0, notEnoughScopes: !0 };
          }, [e, t]);
        },
        h = (e) => {
          let t = (0, r.getShortId)([]),
            n = (0, r.getShortId)([t]);
          return {
            firstStep: t,
            steps: {
              [t]: {
                id: t,
                name: "Schedule",
                type: "native_scheduling",
                template: e,
                nextStep: (0, i._)(
                  (0, a._)({}, (0, r.getDefaultNextStepTemplate)()),
                  { defaultNextStep: n }
                ),
              },
              [n]: {
                id: n,
                name: "Confirmation",
                type: "ending",
                template: (0, r.getDefaultEndingStepTemplate)(),
                nextStep: (0, r.getFinalDefaultNextStepTemplate)(),
              },
            },
            integrations: {},
            urlParams: [],
            settings: {},
            calculations: {},
            quizzes: (0, r.getInitialQuizTemplate)(),
          };
        };
    },
    770432: function (e, t, n) {
      var a, i, r;
      (r = function (t, n, a) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = r(n);
        function r(e) {
          return e && e.__esModule ? e : { default: e };
        }
        r(a);
        var l = (function () {
            function e(e, t) {
              for (var n = 0; n < t.length; n++) {
                var a = t[n];
                (a.enumerable = a.enumerable || !1),
                  (a.configurable = !0),
                  "value" in a && (a.writable = !0),
                  Object.defineProperty(e, a.key, a);
              }
            }
            return function (t, n, a) {
              return n && e(t.prototype, n), a && e(t, a), t;
            };
          })(),
          o =
            Object.assign ||
            function (e) {
              for (var t = 1; t < arguments.length; t++) {
                var n = arguments[t];
                for (var a in n)
                  Object.prototype.hasOwnProperty.call(n, a) && (e[a] = n[a]);
              }
              return e;
            };
        function s(e, t) {
          var n = {};
          for (var a in e)
            !(t.indexOf(a) >= 0) &&
              Object.prototype.hasOwnProperty.call(e, a) &&
              (n[a] = e[a]);
          return n;
        }
        var u = {
            className: "react-tagsinput-input",
            placeholder: "Add a tag",
          },
          c = (function (e) {
            function t() {
              !(function (e, t) {
                if (!(e instanceof t))
                  throw TypeError("Cannot call a class as a function");
              })(this, t);
              var e = (function (e, t) {
                if (!e)
                  throw ReferenceError(
                    "this hasn't been initialised - super() hasn't been called"
                  );
                return t && ("object" == typeof t || "function" == typeof t)
                  ? t
                  : e;
              })(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
              return (
                (e.state = { tag: "", isFocused: !1 }),
                (e.focus = e.focus.bind(e)),
                (e.blur = e.blur.bind(e)),
                (e.accept = e.accept.bind(e)),
                e
              );
            }
            return (
              (function (e, t) {
                if ("function" != typeof t && null !== t)
                  throw TypeError(
                    "Super expression must either be null or a function, not " +
                      typeof t
                  );
                (e.prototype = Object.create(t && t.prototype, {
                  constructor: {
                    value: e,
                    enumerable: !1,
                    writable: !0,
                    configurable: !0,
                  },
                })),
                  t &&
                    (Object.setPrototypeOf
                      ? Object.setPrototypeOf(e, t)
                      : (e.__proto__ = t));
              })(t, e),
              l(t, [
                {
                  key: "_getTagDisplayValue",
                  value: function (e) {
                    var t = this.props.tagDisplayProp;
                    return t ? e[t] : e;
                  },
                },
                {
                  key: "_makeTag",
                  value: function (e) {
                    var t,
                      n = this.props.tagDisplayProp;
                    return n
                      ? (n in (t = {})
                          ? Object.defineProperty(t, n, {
                              value: e,
                              enumerable: !0,
                              configurable: !0,
                              writable: !0,
                            })
                          : (t[n] = e),
                        t)
                      : e;
                  },
                },
                {
                  key: "_removeTag",
                  value: function (e) {
                    var t = this.props.value.concat([]);
                    if (e > -1 && e < t.length) {
                      var n = t.splice(e, 1);
                      this.props.onChange(t, n, [e]);
                    }
                  },
                },
                {
                  key: "_clearInput",
                  value: function () {
                    this.hasControlledInput()
                      ? this.props.onChangeInput("")
                      : this.setState({ tag: "" });
                  },
                },
                {
                  key: "_tag",
                  value: function () {
                    return this.hasControlledInput()
                      ? this.props.inputValue
                      : this.state.tag;
                  },
                },
                {
                  key: "_addTags",
                  value: function (e) {
                    var t = this,
                      n = this.props,
                      a = n.onChange,
                      i = n.onValidationReject,
                      r = n.onlyUnique,
                      l = n.maxTags,
                      o = n.value;
                    r &&
                      (e = (e = (function (e) {
                        for (var t = [], n = 0; n < e.length; n++)
                          -1 === t.indexOf(e[n]) &&
                            t.push(
                              "string" == typeof e[n] ? e[n].trim() : e[n]
                            );
                        return t;
                      })(e)).filter(function (e) {
                        return o.every(function (n) {
                          return (
                            t._getTagDisplayValue(n) !==
                            t._getTagDisplayValue(e)
                          );
                        });
                      }));
                    var s = e.filter(function (e) {
                      return !t._validate(t._getTagDisplayValue(e));
                    });
                    if (
                      ((e = (e = e.filter(function (e) {
                        return t._validate(t._getTagDisplayValue(e));
                      })).filter(function (e) {
                        var n = t._getTagDisplayValue(e);
                        return "function" == typeof n.trim
                          ? n.trim().length >= 0
                          : n;
                      })),
                      l >= 0)
                    ) {
                      var u = Math.max(l - o.length, 0);
                      e = e.slice(0, u);
                    }
                    if ((i && s.length > 0 && i(s), e.length > 0)) {
                      for (
                        var c = o.concat(e), d = [], p = 0;
                        p < e.length;
                        p++
                      )
                        d.push(o.length + p);
                      return a(c, e, d), this._clearInput(), !0;
                    }
                    return !(s.length > 0) && (this._clearInput(), !1);
                  },
                },
                {
                  key: "_validate",
                  value: function (e) {
                    var t = this.props,
                      n = t.validate,
                      a = t.validationRegex;
                    return n(e) && a.test(e);
                  },
                },
                {
                  key: "_shouldPreventDefaultEventOnAdd",
                  value: function (e, t, n) {
                    return (
                      !!e ||
                      ("Enter" === n &&
                        (this.props.preventSubmit ||
                          (!this.props.preventSubmit && !t)))
                    );
                  },
                },
                {
                  key: "focus",
                  value: function () {
                    this.input &&
                      "function" == typeof this.input.focus &&
                      this.input.focus(),
                      this.handleOnFocus();
                  },
                },
                {
                  key: "blur",
                  value: function () {
                    this.input &&
                      "function" == typeof this.input.blur &&
                      this.input.blur(),
                      this.handleOnBlur();
                  },
                },
                {
                  key: "accept",
                  value: function () {
                    var e = this.props.preventSubmit,
                      t = this._tag();
                    return (
                      ("" !== t || !e) &&
                      ((t = this._makeTag(t)), this._addTags([t]))
                    );
                  },
                },
                {
                  key: "addTag",
                  value: function (e) {
                    return this._addTags([e]);
                  },
                },
                {
                  key: "clearInput",
                  value: function () {
                    this._clearInput();
                  },
                },
                {
                  key: "handlePaste",
                  value: function (e) {
                    var t = this,
                      n = this.props,
                      a = n.addOnPaste,
                      i = n.pasteSplit;
                    if (a) {
                      e.preventDefault();
                      var r = i(
                        window.clipboardData
                          ? window.clipboardData.getData("Text")
                          : e.clipboardData
                          ? e.clipboardData.getData("text/plain")
                          : ""
                      ).map(function (e) {
                        return t._makeTag(e);
                      });
                      this._addTags(r);
                    }
                  },
                },
                {
                  key: "handleKeyDown",
                  value: function (e) {
                    if (!e.defaultPrevented) {
                      var t = this.props,
                        n = t.value,
                        a = t.removeKeys,
                        i = t.addKeys,
                        r = "" === this._tag(),
                        l = e.keyCode,
                        o = e.key,
                        s = -1 !== i.indexOf(l) || -1 !== i.indexOf(o),
                        u = -1 !== a.indexOf(l) || -1 !== a.indexOf(o);
                      if (s) {
                        var c = this.accept();
                        this._shouldPreventDefaultEventOnAdd(c, r, o) &&
                          e.preventDefault();
                      }
                      u &&
                        n.length > 0 &&
                        r &&
                        (e.preventDefault(), this._removeTag(n.length - 1));
                    }
                  },
                },
                {
                  key: "handleClick",
                  value: function (e) {
                    var t = e.target,
                      n = e.target && e.target.parentElement;
                    (t === this.div || n === this.div) && this.focus();
                  },
                },
                {
                  key: "handleChange",
                  value: function (e) {
                    var t = this.props.onChangeInput,
                      n = this.props.inputProps.onChange,
                      a = e.target.value;
                    n && n(e),
                      this.hasControlledInput()
                        ? t(a)
                        : this.setState({ tag: a });
                  },
                },
                {
                  key: "handleOnFocus",
                  value: function (e) {
                    var t = this.props.inputProps.onFocus;
                    t && t(e), this.setState({ isFocused: !0 });
                  },
                },
                {
                  key: "handleOnBlur",
                  value: function (e) {
                    var t = this.props.inputProps.onBlur;
                    if (
                      (this.setState({ isFocused: !1 }),
                      null != e &&
                        (t && t(e), this.props.addOnBlur && e.target.value))
                    ) {
                      var n = this._makeTag(e.target.value);
                      this._addTags([n]);
                    }
                  },
                },
                {
                  key: "handleRemove",
                  value: function (e) {
                    this._removeTag(e);
                  },
                },
                {
                  key: "inputProps",
                  value: function () {
                    var e = this.props.inputProps,
                      t = o(
                        {},
                        u,
                        (e.onChange,
                        e.onFocus,
                        e.onBlur,
                        s(e, ["onChange", "onFocus", "onBlur"]))
                      );
                    return this.props.disabled && (t.disabled = !0), t;
                  },
                },
                {
                  key: "inputValue",
                  value: function (e) {
                    return e.currentValue || e.inputValue || "";
                  },
                },
                {
                  key: "hasControlledInput",
                  value: function () {
                    var e = this.props,
                      t = e.inputValue;
                    return (
                      "function" == typeof e.onChangeInput &&
                      "string" == typeof t
                    );
                  },
                },
                {
                  key: "componentDidMount",
                  value: function () {
                    this.hasControlledInput() ||
                      this.setState({ tag: this.inputValue(this.props) });
                  },
                },
                {
                  key: "componentDidUpdate",
                  value: function (e) {
                    !this.hasControlledInput() &&
                      this.inputValue(this.props) &&
                      this.inputValue(e) !== this.inputValue(this.props) &&
                      this.setState({ tag: this.inputValue(this.props) });
                  },
                },
                {
                  key: "render",
                  value: function () {
                    var e = this,
                      t = this.props,
                      n = t.value,
                      a = t.tagProps,
                      r = t.renderLayout,
                      l = t.renderTag,
                      s = t.renderInput,
                      u = t.className,
                      c = t.focusedClassName,
                      d = t.disabled,
                      p = this.state.isFocused,
                      h = n.map(function (t, n) {
                        return l(
                          o(
                            {
                              key: n,
                              tag: t,
                              onRemove: e.handleRemove.bind(e),
                              disabled: d,
                              getTagDisplayValue: e._getTagDisplayValue.bind(e),
                            },
                            a
                          )
                        );
                      }),
                      f = s(
                        o(
                          {
                            ref: function (t) {
                              e.input = t;
                            },
                            value: this._tag(),
                            onPaste: this.handlePaste.bind(this),
                            onKeyDown: this.handleKeyDown.bind(this),
                            onChange: this.handleChange.bind(this),
                            onFocus: this.handleOnFocus.bind(this),
                            onBlur: this.handleOnBlur.bind(this),
                            addTag: this.addTag.bind(this),
                          },
                          this.inputProps()
                        )
                      );
                    return i.default.createElement(
                      "div",
                      {
                        ref: function (t) {
                          e.div = t;
                        },
                        onClick: this.handleClick.bind(this),
                        className: u + (p ? " " + c : ""),
                      },
                      r(h, f)
                    );
                  },
                },
              ]),
              t
            );
          })(i.default.Component);
        (c.defaultProps = {
          className: "react-tagsinput",
          focusedClassName: "react-tagsinput--focused",
          addKeys: ["Tab", "Enter"],
          addOnBlur: !1,
          addOnPaste: !1,
          inputProps: {},
          removeKeys: ["Backspace"],
          renderInput: function (e) {
            e.addTag;
            var t = s(e, ["addTag"]),
              n = t.onChange,
              a = t.value,
              r = s(t, ["onChange", "value"]);
            return i.default.createElement(
              "input",
              o({ type: "text", onChange: n, value: a }, r)
            );
          },
          renderTag: function (e) {
            var t = e.tag,
              n = e.key,
              a = e.disabled,
              r = e.onRemove,
              l = e.classNameRemove,
              u = e.getTagDisplayValue,
              c = s(e, [
                "tag",
                "key",
                "disabled",
                "onRemove",
                "classNameRemove",
                "getTagDisplayValue",
              ]);
            return i.default.createElement(
              "span",
              o({ key: n }, c),
              u(t),
              !a &&
                i.default.createElement("a", {
                  className: l,
                  onClick: function (e) {
                    return r(n);
                  },
                })
            );
          },
          renderLayout: function (e, t) {
            return i.default.createElement("span", null, e, t);
          },
          pasteSplit: function (e) {
            return e.split(" ").map(function (e) {
              return e.trim();
            });
          },
          tagProps: {
            className: "react-tagsinput-tag",
            classNameRemove: "react-tagsinput-remove",
          },
          onlyUnique: !1,
          maxTags: -1,
          validate: function () {
            return !0;
          },
          validationRegex: /.*/,
          disabled: !1,
          tagDisplayProp: null,
          preventSubmit: !0,
        }),
          (t.default = c),
          (e.exports = t.default);
      }),
        (a = [t, n(827378), n(723615)]),
        void 0 !== (i = r.apply(t, a)) && (e.exports = i);
    },
  },
]);
