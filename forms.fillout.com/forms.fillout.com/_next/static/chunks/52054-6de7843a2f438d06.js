"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [52054],
  {
    61076: function (e, l, t) {
      t.d(l, {
        kb: function () {
          return C;
        },
        K_: function () {
          return b;
        },
        XY: function () {
          return w;
        },
        gU: function () {
          return T;
        },
        Y$: function () {
          return j;
        },
      });
      var n = t(824246),
        s = t(316671),
        o = t(495174),
        i = t(475605),
        r = t(199316),
        a = t(136776),
        d = t(738858),
        c = t(734100),
        u = t(374959),
        m = t(161320),
        x = t.n(m);
      t(492604);
      var v = t(463713),
        h = t(905362),
        f = t(478113),
        p = t(871866),
        g = t.n(p),
        y = t(569363),
        N = t(502825);
      let j = (e) => {
          let { profile: l } = e,
            t = (0, u.C)(d.VU),
            { t: s } = (0, v.T)();
          return Array.isArray(l)
            ? (0, n.jsx)("div", {
                className:
                  "flex w-full flex-none gap-x-4 items-center pb-2 h-[52px] mt-[2px]",
                children: (0, n.jsxs)("dt", {
                  className: "flex-none",
                  children: [
                    (0, n.jsx)("span", {
                      className: "sr-only",
                      children: "Organizer avatars",
                    }),
                    (0, n.jsx)(f.Z, {
                      title: l
                        .map((e) =>
                          [e.firstName, e.lastName].filter(Boolean).join(" ")
                        )
                        .join(", "),
                      children: (0, n.jsxs)("div", {
                        className: "flex space-x-1",
                        children: [
                          l
                            .slice(0, 4)
                            .map((e, l) =>
                              (0, n.jsx)(
                                a.Z,
                                {
                                  style: { color: (0, h.nD)(t.primaryColor) },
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
                                  .concat(l)
                              )
                            ),
                          l.length > 4 &&
                            (0, n.jsxs)("div", {
                              className: "flex text-base pl-1 items-center",
                              style: { color: t.questionsColor },
                              children: ["+", l.length - 4],
                            }),
                        ],
                      }),
                    }),
                  ],
                }),
              })
            : (0, n.jsxs)("div", {
                className: "flex w-full flex-none gap-x-4 items-center pb-2",
                children: [
                  (0, n.jsxs)("dt", {
                    className: "flex-none",
                    children: [
                      (0, n.jsx)("span", {
                        className: "sr-only",
                        children: "Organizer avatar",
                      }),
                      (0, n.jsx)(a.Z, {
                        style: { color: (0, h.nD)(t.primaryColor) },
                        author: {
                          firstName: null == l ? void 0 : l.firstName,
                          lastName: null == l ? void 0 : l.lastName,
                          profilePictureUrl: null == l ? void 0 : l.imageUrl,
                        },
                        noShadow: !0,
                      }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className: "flex flex-col",
                    children: [
                      (0, n.jsx)("dd", {
                        className: "text-sm font-medium leading-6 mb-0",
                        style: { color: t.questionsColor },
                        children: [
                          null == l ? void 0 : l.firstName,
                          null == l ? void 0 : l.lastName,
                        ]
                          .filter(Boolean)
                          .join(" "),
                      }),
                      (0, n.jsx)("p", {
                        className: "text-sm mb-0 pb-0",
                        style: { color: t.slightlyFadedQuestionsColor },
                        children: s("Organizer"),
                      }),
                    ],
                  }),
                ],
              });
        },
        C = (e) => {
          let {
              selectedEventStartTime: l,
              strikeThrough: t,
              currentTimezone: o,
            } = e,
            i = (0, u.C)(d.VU),
            { formLanguage: r } = (0, v.T)();
          return (0, n.jsxs)("div", {
            className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-4",
            children: [
              (0, n.jsxs)("dt", {
                className: "flex-none",
                children: [
                  (0, n.jsx)("span", {
                    className: "sr-only",
                    children: "Date",
                  }),
                  (0, n.jsx)(s.Z, {
                    className: "h-6 w-5 ml-[6px]",
                    style: { color: i.slightlyFadedQuestionsColor },
                    "aria-hidden": "true",
                  }),
                ],
              }),
              (0, n.jsx)("dd", {
                className: (0, y.A)(
                  "text-sm leading-6  mb-0",
                  t && "line-through"
                ),
                style: { color: i.slightlyFadedQuestionsColor },
                children: l
                  ? x()(l).tz(o).locale(r).format("lll")
                  : "Chosen date",
              }),
            ],
          });
        },
        b = (e) => {
          let {
              eventStartTime: l,
              eventEndTime: t,
              className: o,
              timezone: i,
            } = e,
            r = (0, u.C)(d.VU);
          return (0, n.jsxs)("div", {
            className: (0, y.A)(
              "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
              o
            ),
            children: [
              (0, n.jsxs)("dt", {
                className: "flex-none",
                children: [
                  (0, n.jsx)("span", {
                    className: "sr-only",
                    children: "Date",
                  }),
                  (0, n.jsx)(s.Z, {
                    className: "h-6 w-5 ml-[6px]",
                    style: { color: r.slightlyFadedQuestionsColor },
                    "aria-hidden": "true",
                  }),
                ],
              }),
              (0, n.jsx)("dd", {
                className: "text-sm leading-6  mb-0",
                style: { color: r.slightlyFadedQuestionsColor },
                children: ((e, l) => {
                  if (!e || !l) return "Chosen date";
                  let t = x()(e).tz(i),
                    n = x()(l).tz(i);
                  return t.isSame(n, "day")
                    ? "".concat(t.format("lll"), " - ").concat(n.format("LT"))
                    : "".concat(t.format("lll"), " - ").concat(n.format("lll"));
                })(l, t),
              }),
            ],
          });
        },
        w = (e) => {
          let { locations: l } = e,
            t = (0, u.C)(d.VU);
          if (1 !== l.length) return null;
          let s = l[0];
          if ("google_meets" === s.type || "zoom" === s.type)
            return (0, n.jsxs)("div", {
              className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
              children: [
                (0, n.jsxs)("dt", {
                  className: "flex-none",
                  children: [
                    (0, n.jsx)("span", {
                      className: "sr-only",
                      children: "Date",
                    }),
                    (0, n.jsx)(r.Z, {
                      className: "h-6 w-5 ml-[6px]",
                      style: { color: t.slightlyFadedQuestionsColor },
                      "aria-hidden": "true",
                    }),
                  ],
                }),
                (0, n.jsx)("dd", {
                  className: "text-sm leading-6  mb-0",
                  style: { color: t.slightlyFadedQuestionsColor },
                  children: "google_meets" === s.type ? "Google Meet" : "Zoom",
                }),
              ],
            });
          if ("invitee_phone" === s.type || "organizer_phone" === s.type) {
            let e = "organizer_phone" === s.type ? s.template.phone : void 0;
            return (0, n.jsxs)("div", {
              className: "flex gap-x-4 mt-4 items-center",
              children: [
                (0, n.jsx)(i.Z, {
                  className: "h-5 w-5 ml-[6px] ",
                  color: t.slightlyFadedQuestionsColor,
                }),
                (0, n.jsx)("div", {
                  className: "text-sm leading-6 mb-0",
                  style: { color: t.slightlyFadedQuestionsColor },
                  children: e || "Phone Call",
                }),
              ],
            });
          }
          if ("in_person" === s.type || "custom" === s.type) {
            let e = s.template.text;
            return e
              ? (0, n.jsxs)("div", {
                  className: "flex gap-x-4 mt-4",
                  children: [
                    (0, n.jsx)(o.Z, {
                      className: "h-5 w-5 ml-[6px] flex-shrink-0",
                      color: t.slightlyFadedQuestionsColor,
                    }),
                    (0, n.jsx)("div", {
                      className: "text-sm leading-5 mb-0 whitespace-pre-wrap",
                      style: { color: t.slightlyFadedQuestionsColor },
                      children: e,
                    }),
                  ],
                })
              : null;
          }
          return null;
        },
        T = (e) => {
          let {
              profile: l,
              eventStartTime: t,
              eventEndTime: s,
              eventTitle: o,
              locations: i,
              timezone: r,
              avatarType: a,
              customAvatarTitle: m,
              customAvatarImageUrl: x,
            } = e,
            v = (0, u.C)(d.VU),
            h = (0, c.isNearWhite)(v.questionsBackgroundColor)
              ? g().gray[50]
              : v.inputBackgroundColor;
          return (0, n.jsx)("div", {
            className: " shadow-sm rounded-lg border sm:mx-6 mt-7",
            style: { background: h, borderColor: v.extremelyFadedAnswersColor },
            children: (0, n.jsxs)("div", {
              className: (0, y.A)(
                "flex flex-col  h-full px-8 py-6",
                "min-w-[280px]"
              ),
              style: { borderColor: v.borderColor },
              children: [
                (0, n.jsx)("h2", {
                  className: "text-xl font-semibold mb-4",
                  style: { color: v.questionsColor },
                  children: o,
                }),
                (0, n.jsx)(j, {
                  profile:
                    "custom" === a
                      ? { firstName: m, imageUrl: x, lastName: "" }
                      : l,
                }),
                (0, n.jsx)(N.Z, { currentTimezone: r }),
                (0, n.jsx)(b, {
                  eventStartTime: t,
                  eventEndTime: s,
                  timezone: r,
                }),
                (0, n.jsx)(w, { locations: i }),
              ],
            }),
          });
        };
    },
    502825: function (e, l, t) {
      var n = t(824246),
        s = t(374959),
        o = t(738858),
        i = t(429136);
      l.Z = (e) => {
        let { currentTimezone: l } = e,
          t = (0, s.C)(o.VU);
        return (0, n.jsxs)("div", {
          className: "mt-4 flex w-full flex-none gap-x-4 items-center pb-1",
          children: [
            (0, n.jsxs)("dt", {
              className: "flex-none",
              children: [
                (0, n.jsx)("span", {
                  className: "sr-only",
                  children: "Timezone",
                }),
                (0, n.jsx)(i.I, {
                  className: "h-6 w-5 ml-[6px]",
                  style: { color: t.slightlyFadedQuestionsColor },
                  "aria-hidden": "true",
                }),
              ],
            }),
            (0, n.jsx)("dd", {
              className: "text-sm leading-6  mb-0",
              style: { color: t.slightlyFadedQuestionsColor },
              children: l,
            }),
          ],
        });
      };
    },
    224747: function (e, l, t) {
      t.d(l, {
        VJ: function () {
          return r;
        },
        nY: function () {
          return d;
        },
        ug: function () {
          return a;
        },
      });
      var n = t(835477),
        s = t(374959),
        o = t(195389),
        i = t(757332);
      let r = (e) => {
          var l;
          let t = e.locations.some((e) => "invitee_phone" === e.type);
          return (
            "round_robin" === e.eventType &&
              (null === (l = e.roundRobinSettings) || void 0 === l
                ? void 0
                : l.locationType) === "individual" &&
              e.roundRobinSettings.individualLocations &&
              (t = !!Object.values(
                e.roundRobinSettings.individualLocations
              ).find((e) => e.find((e) => "invitee_phone" === e.type))),
            t
          );
        },
        a = (e, l) => {
          if ("round_robin" === e.eventType) {
            var t, n;
            let s =
              (null === (t = e.roundRobinSettings) || void 0 === t
                ? void 0
                : t.individualLocations) &&
              l &&
              l in e.roundRobinSettings.individualLocations
                ? e.roundRobinSettings.individualLocations[l]
                : [];
            return (null === (n = e.roundRobinSettings) || void 0 === n
              ? void 0
              : n.locationType) === "individual"
              ? s
              : e.locations;
          }
          return e.locations;
        },
        d = () => {
          let e = (0, s.T)(),
            l = (0, s.C)(o.AH),
            t = null == l ? void 0 : l.template;
          return (s) => {
            if (!t || !l) return;
            let o = (0, n._)({}, t, s);
            e((0, i.QBs)({ stepId: l.id, stepTemplate: o }));
          };
        };
    },
    452054: function (e, l, t) {
      t.d(l, {
        V: function () {
          return v;
        },
      });
      var n = t(824246),
        s = t(61076),
        o = t(195389),
        i = t(950609),
        r = t(135050),
        a = t(374959),
        d = t(827378),
        c = t(520721),
        u = t(757332),
        m = t(224747),
        x = t(974681);
      let v = (e) => {
        let {
            startTimeOverride: l,
            endTimeOverride: t,
            profileOverride: v,
            scheduledEventDetails: h,
          } = e,
          f = (0, a.C)(o.AT),
          p = "edit" === (0, a.C)(i.gh),
          {
            schedulingModel: g,
            schedulingStepId: y,
            nativeSchedulingStepIds: N,
          } = (0, a.C)(o.ZI),
          j = (null == h ? void 0 : h.stepId) || y,
          C = (null == h ? void 0 : h.model) || g,
          b = (0, a.C)(r.B6),
          w = (0, a.C)(i.F9),
          T = j ? b[j] : void 0,
          z = f.steps[j || N[0]].template,
          A = (0, a.C)(u.VyW),
          _ = (0, a.C)(u.Ajl),
          F = (0, a.C)(u.nbF),
          S = (0, d.useMemo)(
            () =>
              (0, x.SB)(z, j, w, {
                translations: F,
                currentLanguage: _,
                defaultLanguage: A,
              }),
            [z, w, A, _, F, j]
          ),
          { profile: U, avatarType: Z } = (0, d.useMemo)(() => {
            if (
              (null == S ? void 0 : S.eventType) === "round_robin" &&
              Array.isArray(null == T ? void 0 : T.profile) &&
              (null == C ? void 0 : C.userId)
            ) {
              let e =
                null == T
                  ? void 0
                  : T.profile.find(
                      (e) => e.userId === (null == C ? void 0 : C.userId)
                    );
              if (e) return { profile: e, avatarType: "default" };
            }
            return {
              profile: v || (null == T ? void 0 : T.profile),
              avatarType: S.avatarType,
            };
          }, [
            null == C ? void 0 : C.userId,
            null == S ? void 0 : S.eventType,
            null == T ? void 0 : T.profile,
            v,
            S.avatarType,
          ]);
        if (
          !(null == C ? void 0 : C.eventStartTime) &&
          !(null == C ? void 0 : C.eventEndTime) &&
          !p
        )
          return null;
        let Q = p && N.length > 1 ? "Event name" : S.title,
          I = null == C ? void 0 : C.userId,
          E = (0, m.ug)(S, I || null);
        return (0, n.jsx)(s.gU, {
          profile: U,
          eventStartTime:
            l || (null == C ? void 0 : C.eventStartTime) || void 0,
          eventEndTime: t || (null == C ? void 0 : C.eventEndTime) || void 0,
          eventTitle: Q,
          locations: E,
          timezone: (null == C ? void 0 : C.timezone) || (0, c.v)(),
          avatarType: Z,
          customAvatarImageUrl: S.customAvatarImageUrl,
          customAvatarTitle: S.customAvatarTitle,
        });
      };
    },
    429136: function (e, l, t) {
      t.d(l, {
        I: function () {
          return n.Z;
        },
      });
      var n = t(860995);
    },
    860995: function (e, l, t) {
      var n = t(827378);
      l.Z = function (e) {
        return n.createElement(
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
          n.createElement("path", {
            fillRule: "evenodd",
            d: "M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z",
            clipRule: "evenodd",
          })
        );
      };
    },
    199316: function (e, l, t) {
      var n = t(827378);
      l.Z = function (e) {
        return n.createElement(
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
          n.createElement("path", {
            d: "M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z",
          })
        );
      };
    },
  },
]);
