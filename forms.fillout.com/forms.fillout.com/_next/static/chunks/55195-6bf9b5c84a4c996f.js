"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [55195],
  {
    510261: function (e, s, t) {
      var l = t(824246),
        r = t(709599),
        n = t(569363),
        i = t(354513),
        a = t(544082),
        o = t(195389),
        c = t(374959),
        d = t(630520),
        u = t(676920),
        m = t(573787),
        x = t(994874);
      let h = (e) => {
        let { children: s } = e;
        return (0, l.jsx)(l.Fragment, { children: s });
      };
      s.Z = (e) => {
        var s, t;
        let {
            activeTheme: f,
            flow: g,
            titleOverride: j,
            subtitleOverride: p,
            onButtonClick: v,
            buttonText: y,
          } = e,
          C = r.m[f.formPosition || "center"].shouldCenter,
          w = (0, c.C)(o.AT),
          N = g.settings;
        return w
          ? (0, l.jsx)("div", {
              id: "flow-view",
              className: (0, n.A)(
                "flex justify-center w-full h-full flex-col items-center",
                !C && "pt-5 sm:pt-10"
              ),
              children: (0, l.jsx)(i.ZP, {
                ImageWrapper: h,
                children: (0, l.jsxs)(a.D_, {
                  children: [
                    (0, l.jsx)(d.Z, {
                      title:
                        j ||
                        (null === (s = N.disabledFormMessage) || void 0 === s
                          ? void 0
                          : s.title),
                      subtitle:
                        p ||
                        (null === (t = N.disabledFormMessage) || void 0 === t
                          ? void 0
                          : t.subtitle),
                    }),
                    v &&
                      y &&
                      (0, l.jsx)("div", {
                        className: "flex justify-center",
                        children: (0, l.jsx)(m.g8, {
                          alignment: "center",
                          text: y,
                          className: "mb-3",
                          icon: (0, l.jsx)(x.s, { className: "w-4 h-4 mr-2" }),
                          sizingOverride: "small",
                          onClick: v,
                        }),
                      }),
                    (0, l.jsx)(u.Z, {}),
                  ],
                }),
              }),
            })
          : null;
      };
    },
    355195: function (e, s, t) {
      t.d(s, {
        Z: function () {
          return eB;
        },
      });
      var l = t(824246),
        r = t(508379),
        n = t(195389),
        i = t(757332),
        a = t(950609),
        o = t(374959),
        c = t(827378),
        d = t(774315),
        u = t(462452);
      let m = () => {
        let e = (0, o.T)(),
          s = (0, o.C)(i.Bnf),
          t = (0, o.C)(i.Ajl),
          l = (0, o.C)(i.VyW),
          r = (0, o.C)((e) => e.flow.translations),
          n = (0, c.useRef)(new Set()),
          a = (0, c.useRef)(!1),
          [m] = (0, d.useQueryParam)("lang", d.StringParam);
        return (
          (0, c.useEffect)(() => {
            m && m !== l && e((0, i.ga5)(m));
          }, [m, l, e]),
          (0, c.useEffect)(() => {
            if ((null == s ? void 0 : s.id) && t) {
              if (t === l) {
                e((0, i.YhS)([])), n.current.clear();
                return;
              }
              (null == r ? void 0 : r.find((e) => e.language === t)) ||
                n.current.has(t) ||
                a.current ||
                (async () => {
                  a.current = !0;
                  try {
                    let l = await (0, u.WY)(
                      "/public/flows/"
                        .concat(s.publicIdentifier, "/translations/")
                        .concat(t),
                      "GET"
                    );
                    if (l) {
                      let s = [...(r || []).filter((e) => e.language !== t), l];
                      e((0, i.YhS)(s)), n.current.add(t);
                    }
                  } catch (e) {
                    console.error("Failed to fetch translations:", e);
                  } finally {
                    a.current = !1;
                  }
                })();
            }
          }, [
            null == s ? void 0 : s.id,
            null == s ? void 0 : s.publicIdentifier,
            t,
            l,
            e,
          ]),
          {
            currentLanguage: t,
            translations: r,
            loading: a.current,
            error: null,
          }
        );
      };
      var x = t(569363),
        h = t(719023),
        f = t(676920),
        g = t(78369),
        j = t.n(g),
        p = t(103393),
        v = t(321906),
        y = () => {
          let e = (0, o.C)(i.$pt),
            { canRunCustomCode: s } = (0, p.Z)(!0);
          return s && e
            ? (0, l.jsx)(v.SV, {
                fallback: (0, l.jsx)(l.Fragment, {}),
                onError: () => {},
                children: (0, l.jsx)("iframe", {
                  sandbox: "allow-scripts",
                  style: { display: "none" },
                  children: (0, l.jsx)(j(), { html: e }),
                }),
              })
            : null;
        },
        C = t(734100),
        w = t(197663),
        N = t.n(w);
      let b = () => {
        var e;
        let s = (0, o.C)(n.AT),
          { canRunCustomCode: t } = (0, p.Z)(!1),
          r =
            null ===
              (e = (0, C.getOnlyIntegrationOfServiceType)(
                s.integrations,
                "googleTagManager"
              )) || void 0 === e
              ? void 0
              : e.integration,
          i = null == r ? void 0 : r.writeQuery.config.containerId;
        return (
          (0, c.useEffect)(() => {
            i && t && N().initialize({ gtmId: i });
          }, [i, t]),
          (0, l.jsx)(l.Fragment, {})
        );
      };
      var k = t(835477),
        F = t(805010),
        _ = t(522398),
        S = t(116042),
        T = () => {
          window.addEventListener("message", async (e) => {
            try {
              var s, t;
              if (
                (null == e
                  ? void 0
                  : null === (s = e.data) || void 0 === s
                  ? void 0
                  : s.type) === "form_resized" &&
                e.data.size > window.innerHeight
              ) {
                let s = (0, F._)((0, k._)({}, e.data), {
                  size: e.data.size + S.YD,
                  relay: !0,
                });
                window.parent.postMessage(s, "*");
              }
              if (
                (null == e
                  ? void 0
                  : null === (t = e.data) || void 0 === t
                  ? void 0
                  : t.type) === "check_scroll_up"
              ) {
                let e = (0, _.Fw)();
                e &&
                  window.parent.postMessage(
                    {
                      type: "check_scroll_up",
                      embedId: e,
                      isFilloutInternalApi: !0,
                    },
                    "*"
                  );
              }
            } catch (e) {
              console.error(e);
            }
          });
        },
        Z = t(735797),
        P = t(255070),
        O = (e) => {
          let s = (0, P.d7)(),
            t = (0, o.C)(i.Wq8);
          "edit" !== e &&
            window.addEventListener("message", async (e) => {
              try {
                if ("string" != typeof e.data) return;
                let l = JSON.parse(e.data);
                if (l.channel === Z.$B) {
                  let e = l.stepId;
                  t.includes(e) && s(e);
                }
              } catch (e) {
                console.error(e);
              }
            });
        },
        A = t(544082),
        E = t(329492),
        I = t(10325),
        B = t(354513),
        L = t(738858),
        R = t(526306),
        z = t(504659),
        U = t(513116);
      let q = (e) => {
        let { children: s } = e;
        return (0, l.jsx)(l.Fragment, { children: s });
      };
      var V = t(14943),
        M = t(950755),
        W = t(232485),
        G = t.n(W),
        D = t(699301),
        Q = t(819913),
        Y = (e) => {
          let { template: s, FormView: t } = e,
            { fire: r, getInstance: n } = (0, D.$)(),
            i = (0, o.C)(L.VU);
          return (
            (0, Q.P)(),
            (0, c.useEffect)(() => {
              let e =
                "true" ===
                new URLSearchParams(window.location.search).get(
                  "__internal__disableConfetti"
                );
              s.confetti && !e && r();
            }, [s.confetti, r]),
            (0, c.useEffect)(() => {
              let e = new URL(window.location.href),
                s = new URLSearchParams(e.search);
              s.has(C.FILLOUT_EDIT_SUBMISSION_URL_PARAM) &&
                (s.delete(C.FILLOUT_EDIT_SUBMISSION_URL_PARAM),
                (e.search = s.toString()),
                window.history.replaceState(null, "", e.toString()));
            }, []),
            (0, l.jsxs)(l.Fragment, {
              children: [
                s.confetti &&
                  (0, l.jsx)(G(), {
                    zIndex: 1e8,
                    refConfetti: n,
                    style: (0, F._)((0, k._)({}, D.R), {
                      left:
                        "left" === i.formPosition
                          ? "-20%"
                          : "right" === i.formPosition
                          ? "20%"
                          : 0,
                    }),
                  }),
                (0, l.jsx)(t, {}),
              ],
            })
          );
        },
        K = t(944881),
        H = t(520721),
        $ = t(175402),
        J = (e) => {
          let { template: s } = e,
            t = (0, o.C)(L.VU),
            n = (0, o.C)(a.F9),
            d = (0, o.C)(a.gh),
            u = (0, o.C)(i.uCB),
            m = (0, o.C)(i.VyW),
            x = (0, o.C)(i.Ajl),
            h = (0, c.useMemo)(
              () =>
                (0, C.evaluateGenericObject)(s, n, {
                  timezone: (0, H.v)(),
                  language: x || m,
                }),
              [n, s, m, x]
            );
          return ((0, c.useEffect)(() => {
            h &&
              u &&
              (0, K.t)({
                evaluatedTemplate: h,
                mode: d,
                flowPublicIdentifier: u,
              });
          }, [h, d, u]),
          "preview" === d)
            ? (0, l.jsx)($.Z, {
                template: s,
                redirectType: "redirect" === h.type ? "redirect" : "new_form",
              })
            : (0, l.jsx)(l.Fragment, {
                children: (0, l.jsx)("div", {
                  className:
                    "flex w-full h-full justify-between bg-gray-100 sm:bg-white",
                  "data-cy": "ending-page-loading-screen",
                  children: (0, l.jsx)(r.Z, { activeTheme: t }),
                }),
              });
        },
        X = t(183674),
        ee = t(165218);
      let es = t.n(ee)()(
          Promise.all([
            t.e(7690),
            t.e(85312),
            t.e(52120),
            t.e(33855),
            t.e(57056),
            t.e(59589),
          ]).then(t.bind(t, 933855)),
          { loadableGenerated: { webpack: () => [933855] }, ssr: !1 }
        ),
        et = (e) => {
          let { children: s } = e;
          return (0, l.jsx)(l.Fragment, { children: s });
        },
        el = {
          form: A.ZP,
          cover: () => {
            let e = (0, o.C)(L.VU),
              s = (0, o.C)(a.gh),
              t = (0, o.C)(R.kf);
            return (
              (0, I.Z)(),
              (0, l.jsx)(
                "div",
                {
                  className: "flex w-full h-full justify-between relative",
                  children: (0, l.jsx)("div", {
                    className: (0, x.A)(
                      "flex flex-col justify-between h-full w-full relative",
                      "edit" === s && "min-w-0"
                    ),
                    children: (0, l.jsx)("div", {
                      className: "flex w-full h-full",
                      children: (0, l.jsxs)(B.ZP, {
                        customBackgroundColor: e.questionsBackgroundColor,
                        ImageWrapper: q,
                        children: [
                          (0, l.jsx)(U.Z, { absolutePositioning: !0 }),
                          (0, l.jsx)(E.Z, { children: (0, l.jsx)(z.Z, {}) }),
                        ],
                      }),
                    }),
                  }),
                },
                t
              )
            );
          },
          ending: () => {
            let e = (0, o.C)(M.gc),
              s = (0, o.C)(i.nBG),
              t = s.type;
            return (0, l.jsx)(l.Fragment, {
              children:
                "thank_you" !== t && e
                  ? (0, l.jsx)(J, { template: s })
                  : (0, l.jsx)(Y, { template: s, FormView: A.ZP }),
            });
          },
          login: () =>
            (0, l.jsx)(l.Fragment, {
              children: (0, l.jsx)(V.Z, {
                type: "warning",
                title: "Your form is misconfigured",
                children:
                  "Make sure your login page is the first page in your form.",
              }),
            }),
          submission_review: () => (0, l.jsx)(A.ZP, {}),
          native_scheduling: () => {
            let e = (0, o.C)(R.kf),
              s = (0, o.C)(a.gh);
            return (
              (0, I.Z)(),
              (0, l.jsx)(
                "div",
                {
                  className: (0, x.A)(
                    "flex w-full h-full justify-between relative",
                    "edit" === s && "min-w-0"
                  ),
                  children: (0, l.jsx)("div", {
                    className:
                      "flex flex-col justify-between h-full w-full relative min-w-0",
                    children: (0, l.jsx)("div", {
                      className: "flex w-full h-full",
                      children: (0, l.jsx)(B.ZP, {
                        ImageWrapper: et,
                        children: (0, l.jsx)(A.D_, {
                          children: (0, l.jsx)(es, {}),
                        }),
                      }),
                    }),
                  }),
                },
                e
              )
            );
          },
          checkout: X.Z,
        };
      var er = t(551474),
        en = t(693024),
        ei = t(686677);
      let ea = () => {
        let e = (0, ei.useRouter)();
        return (0, c.useCallback)(
          (s) => {
            let { pathname: t, query: l } = e,
              r = new URLSearchParams(l);
            r.delete(s),
              e.replace({ pathname: t, query: r.toString() }, void 0, {
                shallow: !0,
              });
          },
          [e]
        );
      };
      var eo = t(463713),
        ec = t(510261),
        ed = t(500256),
        eu = t(255667),
        em = () => {
          let e = (0, o.T)(),
            { t: s } = (0, eo.T)(),
            t = (0, o.C)(L.VU),
            r = (0, o.C)(i.Bnf);
          (0, c.useEffect)(() => {
            e((0, i.YRi)(!0));
          }, []);
          let d = (0, o.C)(n.Fd),
            { title: u, subtitle: m } = (0, o.C)(n.RD);
          return (0, l.jsx)(l.Fragment, {
            children: (0, l.jsxs)(eu.Z, {
              children: [
                (0, l.jsx)("div", {
                  className: (0, x.A)(
                    "w-full",
                    "absolute top-0 z-[15] ",
                    "flex items-center w-full ",
                    "flex h-14 items-center",
                    "justify-end w-full px-4"
                  ),
                  children: (0, l.jsx)(ed.kx, {
                    showLogo: !1,
                    className: "ml-4",
                  }),
                }),
                r &&
                  (0, l.jsx)(ec.Z, {
                    onButtonClick: d
                      ? async () => {
                          e((0, a.B6)({ showing: !0 }));
                        }
                      : void 0,
                    buttonText: d ? s("Edit submission") : void 0,
                    activeTheme: t,
                    flow: r,
                    titleOverride:
                      u || s("You have already submitted this form"),
                    subtitleOverride:
                      m || s("Contact the form owner for more details."),
                  }),
              ],
            }),
          });
        },
        ex = t(587113),
        eh = t(192879),
        ef = t(858461),
        eg = t(42503),
        ej = t(972069),
        ep = t(573787),
        ev = t(727124),
        ey = t.n(ev),
        eC = t(392953),
        ew = t(877814),
        eN = t(518602),
        eb = t(819589);
      function ek(e) {
        let {
            settings: s,
            value: t,
            setValue: r,
            activeTheme: n,
            className: i,
          } = e,
          a = s.find((e) => e.value === t);
        return (0, l.jsxs)(eb.E, {
          value: a,
          onChange: (e) => {
            e && r(e.value);
          },
          children: [
            (0, l.jsx)(eb.E.Label, {
              className: "sr-only",
              children: "Privacy setting",
            }),
            (0, l.jsx)("div", {
              style: { backgroundColor: n.questionsBackgroundColorNoOpacity },
              className: "-space-y-px rounded-md",
              children: s.map((e, t) =>
                (0, l.jsx)(
                  eb.E.Option,
                  {
                    value: e,
                    style: { borderColor: n.borderColor },
                    className: (e) => {
                      let { checked: l } = e;
                      return (0, x.A)(
                        0 === t ? "rounded-tl-md rounded-tr-md" : "",
                        t === s.length - 1 ? "rounded-bl-md rounded-br-md" : "",
                        "relative flex cursor-pointer border p-3 px-4 focus:outline-none",
                        i
                      );
                    },
                    children: (s) => {
                      let { active: t, checked: r } = s;
                      return (0, l.jsxs)("div", {
                        className: "flex items-center justify-between w-full",
                        children: [
                          (0, l.jsxs)("div", {
                            className: "flex items-center",
                            children: [
                              (0, l.jsx)("span", {
                                style: {
                                  backgroundColor: r
                                    ? n.primaryColor
                                    : "transparent",
                                  borderColor: r
                                    ? "transparent"
                                    : n.borderColor,
                                },
                                className:
                                  "mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded-full border flex items-center justify-center",
                                "aria-hidden": "true",
                                children: (0, l.jsx)("span", {
                                  className:
                                    "rounded-full bg-white w-1.5 h-1.5",
                                }),
                              }),
                              (0, l.jsxs)("span", {
                                className: "ml-3 flex flex-col",
                                children: [
                                  (0, l.jsx)(eb.E.Label, {
                                    as: "span",
                                    style: {
                                      color: r
                                        ? n.primaryColor
                                        : n.questionsColor,
                                    },
                                    className: "block text-sm font-medium mr-2",
                                    children: e.title,
                                  }),
                                  e.description &&
                                    (0, l.jsx)(eb.E.Description, {
                                      as: "span",
                                      style: {
                                        color: r
                                          ? n.primaryColor
                                          : n.slightlyFadedQuestionsColor,
                                      },
                                      className: "block text-sm",
                                      children: e.description,
                                    }),
                                ],
                              }),
                            ],
                          }),
                          e.ending &&
                            (0, l.jsx)(l.Fragment, { children: e.ending }),
                        ],
                      });
                    },
                  },
                  e.value
                )
              ),
            }),
          ],
        });
      }
      var eF = t(704578),
        e_ = t(908715);
      let eS = (e) => {
        var s;
        let { isOpen: t } = e,
          [r, n] = (0, c.useState)(!1),
          { doLogout: d, error: u, loading: m } = (0, ed.hU)(),
          { t: h } = (0, eo.T)(),
          f = (0, o.C)(a.q8),
          g = (0, o.C)(L.VU),
          j = (0, o.C)(i.uCB),
          p = (0, o.C)(a.gh),
          v = (0, o.T)(),
          [y, C] = (0, c.useState)([]),
          w = (0, o.C)(M.te),
          {
            request: N,
            error: b,
            loading: k,
          } = (0, eF._r)(
            w,
            "/v1/flow/login/respondent/"
              .concat(j, "/pastSubmissions?mode=")
              .concat(p),
            "GET"
          );
        (0, c.useEffect)(() => {
          (async () => {
            if (t) {
              let e = await N();
              e && C(e.finishedFlowSessions);
            }
          })();
        }, [t, N]);
        let [F, _] = (0, c.useState)(
            (null === (s = y[0]) || void 0 === s ? void 0 : s.uuid) || null
          ),
          S = y.find((e) => e.uuid === F),
          T = ey()(g.primaryColor).fade(0.85).hsl().string(),
          Z = h("Completed"),
          P = (0, c.useMemo)(
            () =>
              y.map((e) => {
                let s = (0, e_.dP)(e.stepUpdatedAt);
                return {
                  title: "".concat(Z, " ").concat(s),
                  value: e.uuid,
                  ending: (0, l.jsx)(eC.Z, {
                    theme: g.isDark ? "transparent" : "green",
                    text: Z,
                    className: "shrink-0",
                  }),
                };
              }),
            [g.isDark, y, Z]
          ),
          O = !F || k;
        return (0, l.jsxs)(l.Fragment, {
          children: [
            (0, l.jsxs)("div", {
              children: [
                (0, l.jsx)("div", {
                  className:
                    "mx-auto flex items-center justify-center h-12 w-12 rounded-full ",
                  style: { backgroundColor: T },
                  children: (0, l.jsx)(ef.K, {
                    className: "h-6 w-6 ",
                    "aria-hidden": "true",
                    style: { color: g.primaryColor },
                  }),
                }),
                (0, l.jsxs)("div", {
                  className: "mt-3 text-center sm:mt-5",
                  children: [
                    (0, l.jsx)(eh.V.Title, {
                      as: "h3",
                      className: "text-lg leading-5 font-medium !mb-[6px]",
                      style: { color: g.questionsColorOnNoOpacity },
                      children: h(
                        k || 0 !== y.length
                          ? "Past submissions"
                          : "No submissions yet"
                      ),
                    }),
                    (0, l.jsxs)("div", {
                      style: { color: g.slightlyFadedQuestionsColor },
                      className: "flex items-center justify-center ",
                      children: [
                        null == f ? void 0 : f.email,
                        m
                          ? (0, l.jsx)("div", {
                              style: { color: g.answersColor },
                              children: (0, l.jsx)(ew.Z, {
                                className: "ml-3",
                                size: "small",
                              }),
                            })
                          : (0, l.jsx)("div", {
                              className: "underline cursor-pointer ml-2",
                              onClick: async () => {
                                v((0, a.B6)({ showing: !1 })),
                                  await d({ removeCurrentSession: !0 });
                              },
                              children: h("Sign out"),
                            }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            k
              ? (0, l.jsx)(l.Fragment, {
                  children: (0, l.jsx)("div", {
                    className: "flex justify-center my-10",
                    children: (0, l.jsx)(ew.Z, {}),
                  }),
                })
              : 0 === y.length
              ? (0, l.jsx)("div", {
                  className: "flex w-full justify-center items-center mt-3",
                  children: (0, l.jsx)("div", {
                    className: "flex justify-center items-center flex-col ",
                    children: (0, l.jsx)("p", {
                      className:
                        "mt-1 text-sm  max-w-lg text-center font-normal",
                      style: { color: g.slightlyFadedQuestionsColor },
                      children:
                        "Submit this form and return here to edit your submission.",
                    }),
                  }),
                })
              : (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("div", {
                      className: (0, x.A)(
                        "mt-5  overflow-hidden overflow-y-auto ",
                        y.length > 4 && "min-h-[200px] max-h-[calc(80vh-300px)]"
                      ),
                      style: { color: g.questionsColor },
                      children: (0, l.jsx)(ek, {
                        settings: P,
                        activeTheme: g,
                        value: F,
                        setValue: (e) => _(e),
                      }),
                    }),
                    (0, l.jsx)("div", {
                      className: "mt-5 sm:mt-6 flex justify-center",
                      children: (0, l.jsx)("div", {
                        className: "mt-4 sm:mt-0",
                        "data-cy": "continue-form-button",
                        children: (0, l.jsx)(ep.g8, {
                          alignment: "full",
                          className: (0, x.A)(
                            "min-w-[240px]",
                            O && "opacity-50 cursor-not-allowed"
                          ),
                          text: h("Edit submission"),
                          isLoading: r,
                          disabled: O,
                          sizingOverride: "small",
                          onClick: async () => {
                            S && (n(!0), (0, ej.H_)(S.sessionToken));
                          },
                        }),
                      }),
                    }),
                  ],
                }),
          ],
        });
      };
      var eT = () => {
          let e = (0, o.C)(i.dBz),
            s = (0, o.T)(),
            t = (0, o.C)(a.um),
            r = (0, o.C)(L.VU),
            c = (0, eg.G)(),
            d = (0, o.C)(i.urh),
            u = (0, o.C)(n.Fd);
          return d ||
            c ||
            !u ||
            (null == e ? void 0 : e.disableResumingSubmissions)
            ? (0, l.jsx)(l.Fragment, {})
            : (0, l.jsx)(l.Fragment, {
                children: (0, l.jsx)(eN.Z, {
                  style: { background: r.questionsBackgroundColor },
                  isOpen: t,
                  onClose: () => {
                    s((0, a.B6)({ showing: !1 }));
                  },
                  children: (0, l.jsx)("div", {
                    className: "p-4 py-5 sm:p-6 sm:py-7 sm:min-w-[600px]",
                    children: (0, l.jsx)(eS, { isOpen: t }),
                  }),
                }),
              });
        },
        eZ = t(662666),
        eP = t(790218),
        eO = t(905362),
        eA = function (e) {
          let { loginPageTemplate: s } = e,
            t = (0, o.C)(a.q8),
            [d, u] = (0, c.useState)(!1),
            { doLogout: m, error: h, loading: f } = (0, ed.hU)(),
            g = (0, o.C)(a.L2),
            { t: j } = (0, eo.T)(),
            p = (0, o.C)(L.VU),
            v = (0, o.C)(n.Fd),
            y = (0, o.T)(),
            C = (0, eP.S8)(),
            [w, N] = (0, c.useState)(!1),
            b = (0, o.C)(i.dBz),
            k = (0, c.useCallback)(async () => {
              w || (N(!0), await C({}));
            }, [C, w]),
            F = async (e) => {},
            _ = !!g;
          if (
            ((0, c.useEffect)(() => {
              (async () => {
                (!_ || (0, ej._N)()) && k();
              })();
            }, [_, k]),
            !g)
          )
            return (0, l.jsx)(r.Z, { activeTheme: p });
          let S = (0, e_.dP)(g.stepUpdatedAt),
            T = null == b ? void 0 : b.disableResumingSubmissions;
          return (0, l.jsx)(l.Fragment, {
            children: (0, l.jsx)(A._0, {
              children: (0, l.jsx)("div", {
                className: "mt-4 mb-6 ",
                children: (0, l.jsx)("div", {
                  className: "mt-4 sm:mx-auto sm:w-full sm:max-w-sm",
                  children: (0, l.jsx)("form", {
                    onSubmit: F,
                    className: "space-y-6",
                    children: (0, l.jsxs)("div", {
                      children: [
                        (0, l.jsxs)("div", {
                          children: [
                            (0, l.jsx)("div", {
                              className:
                                "mx-auto flex items-center justify-center  ",
                              children: (0, l.jsx)(ed.kx, {
                                showLogo: !1,
                                className: "",
                                size: "large",
                              }),
                            }),
                            (0, l.jsxs)("div", {
                              className: "mt-3 text-center sm:mt-5",
                              children: [
                                (0, l.jsx)("h3", {
                                  className:
                                    "text-lg leading-5 font-medium !mb-[6px]",
                                  style: { color: p.questionsColorOnNoOpacity },
                                  children: (0, l.jsx)(l.Fragment, {
                                    children: T
                                      ? "Welcome back"
                                      : j("You have a submission in progress"),
                                  }),
                                }),
                                (0, l.jsx)("div", {
                                  style: {
                                    color: p.slightlyFadedQuestionsColor,
                                  },
                                  className:
                                    "flex items-center justify-center ",
                                  children: v
                                    ? (0, l.jsx)("div", {
                                        className:
                                          "underline cursor-pointer ml-2",
                                        onClick: async () => {
                                          y((0, a.B6)({ showing: !0 }));
                                        },
                                        children: j("View past submissions"),
                                      })
                                    : (0, l.jsxs)(l.Fragment, {
                                        children: [
                                          null == t ? void 0 : t.email,
                                          f
                                            ? (0, l.jsx)("div", {
                                                style: {
                                                  color: p.answersColor,
                                                },
                                                children: (0, l.jsx)(ew.Z, {
                                                  className: "ml-3",
                                                  size: "small",
                                                }),
                                              })
                                            : (0, l.jsx)("div", {
                                                className:
                                                  "underline cursor-pointer ml-2",
                                                onClick: async () => {
                                                  await m({
                                                    removeCurrentSession: !1,
                                                  });
                                                },
                                                children: j("Sign out"),
                                              }),
                                        ],
                                      }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        !T &&
                          (0, l.jsxs)(l.Fragment, {
                            children: [
                              (0, l.jsx)("div", {
                                className: (0, x.A)(
                                  "mt-7  overflow-hidden overflow-y-auto "
                                ),
                                style: { color: p.questionsColor },
                                children: (0, l.jsx)(ek, {
                                  className: "!cursor-default",
                                  settings: [
                                    {
                                      title: ""
                                        .concat(j("Last updated"), " ")
                                        .concat(S),
                                      value: g.uuid,
                                      ending: (0, l.jsx)(eC.Z, {
                                        theme: p.isDark
                                          ? "transparent"
                                          : "amber",
                                        text: j("In progress"),
                                        className: "shrink-0  ",
                                      }),
                                    },
                                  ],
                                  activeTheme: p,
                                  value: g.uuid,
                                  setValue: (e) => {},
                                }),
                              }),
                              (0, l.jsx)(ep.g8, {
                                className: "pt-6",
                                alignment: "full",
                                text: j("Resume submission"),
                                isLoading: d,
                                onClick: async () => {
                                  u(!0), (0, ej.H_)(g.sessionToken);
                                },
                              }),
                            ],
                          }),
                        (0, l.jsx)(ep.g8, {
                          className: (0, x.A)("pt-3 flex", T && "!pt-5"),
                          alignment: "center",
                          customHoverColor: T ? "" : "transparent",
                          text: j("New submission"),
                          sizingOverride: "small",
                          hideShadow: !0,
                          isLoading: w,
                          style: T
                            ? {}
                            : {
                                background: p.questionsBackgroundColor,
                                borderColor: "transparent",
                                color: (0, eO.$)(
                                  p.slightlyFadedAnswersColor,
                                  p.questionsBackgroundColor
                                ),
                              },
                          onClick: async () => {
                            k();
                          },
                        }),
                      ],
                    }),
                  }),
                }),
              }),
            }),
          });
        };
      let eE = (e) => {
        let { children: s } = e,
          t = ea(),
          r = (0, o.C)(n.Wt),
          i = (0, o.C)(a.Jg),
          d = "login" === r,
          u = (0, o.C)(n.b1),
          m = (0, o.C)(n.jn),
          x = (0, o.C)(a.Bp),
          h = (0, o.C)(a.gh),
          { loginTemplate: f, stepId: g } = (0, o.C)(n.dX),
          j = (0, o.C)(n.lr),
          p = (0, o.C)(n.bC),
          v = j && !d,
          y = (0, er.vl)()[C.MAGIC_LINK_LOGIN_TOKEN_PARAMETER];
        return ((0, c.useEffect)(() => {
          j && y && t(C.MAGIC_LINK_LOGIN_TOKEN_PARAMETER);
        }, [t, j, y]),
        v && i)
          ? (0, l.jsxs)(l.Fragment, {
              children: [p && (0, l.jsx)(eT, {}), (0, l.jsx)(em, {}), ";"],
            })
          : v
          ? (0, l.jsxs)(l.Fragment, { children: [p && (0, l.jsx)(eT, {}), s] })
          : "edit" === h
          ? (0, l.jsx)(l.Fragment, { children: s })
          : f && g
          ? u
            ? (0, l.jsx)(E.p, {
                mode: h,
                children: (0, l.jsx)(ex.Z, {
                  loginPageTemplate: f,
                  loginStepId: g,
                }),
              })
            : x
            ? j && d
              ? (0, l.jsxs)(E.p, {
                  mode: h,
                  children: [
                    (0, l.jsx)(eA, { loginPageTemplate: f }),
                    (0, l.jsx)(eT, {}),
                  ],
                })
              : m
              ? (0, l.jsx)(eZ.Z, { loginPageTemplate: f })
              : (0, l.jsx)(en.Z, { loginPageTemplate: f })
            : (0, l.jsx)("div", {
                children: (0, l.jsx)(V.Z, {
                  title: "Unexpected - no submissionId",
                  type: "warning",
                }),
              })
          : (0, l.jsx)("div", {
              children: (0, l.jsx)(V.Z, {
                title: "Form is misconfigured",
                type: "warning",
                children:
                  "Make sure your login page is the first page in your form.",
              }),
            });
      };
      var eI = (e) => {
          let { children: s } = e,
            t = (0, o.C)(n.bC),
            r = (0, o.C)(n.b1);
          return t || r
            ? (0, l.jsx)(eE, { children: s })
            : (0, l.jsx)(l.Fragment, { children: s });
        },
        eB = () => {
          let e = (0, o.C)(a.gh);
          O(e), T(), m();
          let s = (0, o.C)(i.Wt5),
            t = (0, o.C)(a.kf),
            c = (0, o.C)(n.AT),
            u = el[s],
            [g] = (0, d.useQueryParam)(h.zA, d.StringParam);
          return t && t in c.steps
            ? (0, l.jsxs)("div", {
                id: "flow-view",
                className: (0, x.A)(
                  "flex justify-center w-full h-full flex-col items-center"
                ),
                style:
                  "preview" === e && "yes" !== g
                    ? { height: "calc(100vh - ".concat(S.ik, "px)") }
                    : {},
                children: [
                  (0, l.jsx)(eI, { children: u && (0, l.jsx)(u, {}) }),
                  (0, l.jsx)(f.Z, {}),
                  (0, l.jsx)(y, {}),
                  (0, l.jsx)(b, {}),
                ],
              })
            : (0, l.jsx)(r.Z, {});
        };
    },
    513116: function (e, s, t) {
      var l = t(165218);
      let r = t.n(l)()(
        () =>
          Promise.all([t.e(7690), t.e(85312), t.e(69851)]).then(
            t.bind(t, 569851)
          ),
        { loadableGenerated: { webpack: () => [569851] }, ssr: !1 }
      );
      s.Z = r;
    },
    676920: function (e, s, t) {
      t.d(s, {
        Z: function () {
          return x;
        },
      });
      var l = t(824246),
        r = t(463713),
        n = t(299244),
        i = t(127370),
        a = (e) => {
          let { text: s, buttonText: t, onClick: r } = e;
          return (0, l.jsx)("div", {
            className: "fixed bottom-0 inset-x-0 pb-2 sm:pb-5 z-20",
            children: (0, l.jsx)("div", {
              className: "max-w-7xl mx-auto px-2 sm:px-6 lg:px-8",
              children: (0, l.jsx)("div", {
                className: "p-2 rounded-lg bg-gray-600 shadow-lg sm:p-3",
                children: (0, l.jsxs)("div", {
                  className: "flex items-center justify-between flex-wrap",
                  children: [
                    (0, l.jsxs)("div", {
                      className: "w-0 flex-1 flex items-center",
                      children: [
                        (0, l.jsx)("span", {
                          className: "flex p-2 rounded-lg bg-gray-800",
                          children: (0, l.jsx)(n.X, {
                            className: "h-6 w-6 text-gray-200",
                            "aria-hidden": "true",
                          }),
                        }),
                        (0, l.jsxs)("p", {
                          className: "ml-3 font-medium text-white mb-0",
                          children: [
                            (0, l.jsx)("span", {
                              className: "md:hidden",
                              children: s,
                            }),
                            (0, l.jsx)("span", {
                              className: "hidden md:inline",
                              children: s,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, l.jsx)(i.Z, {
                      className:
                        "order-3 mt-4 flex-shrink-0 w-full sm:order-2 sm:mt-0 sm:w-auto",
                      onClick: () => r(),
                      theme: "secondary-light",
                      removeRingOffset: !0,
                      children: t,
                    }),
                    (0, l.jsx)("div", {
                      className: "order-2 flex-shrink-0 sm:order-3 sm:ml-3",
                      children: "\xa0",
                    }),
                  ],
                }),
              }),
            }),
          });
        },
        o = t(757332),
        c = t(950609),
        d = t(374959),
        u = t(671418);
      let m = () => {
        let e = (0, d.C)(o.Bnf),
          { t: s } = (0, r.T)(),
          [t, n] = (0, u._)(
            "explicitCookieAccept-".concat(
              null == e ? void 0 : e.organizationId
            ),
            null
          );
        return t
          ? (0, l.jsx)(l.Fragment, {})
          : (0, l.jsx)(a, {
              onClick: () => {
                n(!0);
              },
              buttonText: s("I accept"),
              text: (0, l.jsxs)("div", {
                className: "text-gray-200",
                children: [
                  s("cookie-message"),
                  " ",
                  (0, l.jsxs)("a", {
                    className: "text-gray-200 underline",
                    href: "https://fillout.com/privacy/",
                    target: "_blank",
                    rel: "noreferrer",
                    children: [s("cookie policy"), "."],
                  }),
                ],
              }),
            });
      };
      var x = () => {
        let e = (0, d.C)(c.gh),
          s = (0, d.C)(o.O7m);
        return (0, l.jsx)(l.Fragment, {
          children:
            "live" === e && s
              ? (0, l.jsx)(m, {})
              : (0, l.jsx)(l.Fragment, { children: " " }),
        });
      };
    },
    42503: function (e, s, t) {
      t.d(s, {
        G: function () {
          return F;
        },
      });
      var l = t(824246),
        r = t(413186),
        n = t(192879),
        i = t(858461),
        a = t(727124),
        o = t.n(a),
        c = t(354513),
        d = t(463713),
        u = t(235042),
        m = t(905362),
        x = t(573787),
        h = t(195389),
        f = t(757332),
        g = t(950609),
        j = t(738858),
        p = t(374959),
        v = t(686677),
        y = t(827378),
        C = t(774315),
        w = t(750033),
        N = t(735797),
        b = t(972069),
        k = t(950755);
      let F = () => {
        let { isPreviewingTemplate: e } = (0, w.fw)(),
          s = (0, p.C)(g.gh),
          { flowPublicIdentifier: t } = (0, v.useRouter)().query,
          l = (0, y.useMemo)(() => {
            if ("edit" === s) return !1;
            let e = (0, u.Gg)(s, t);
            return (
              !!(null == e ? void 0 : e.startAgainStep) &&
              !!e.currentStepId &&
              e.startAgainStep === e.currentStepId
            );
          }, [s, t]),
          [r] = (0, C.useQueryParam)(N.WW, C.StringParam),
          [n] = (0, C.useQueryParam)(N.NO, C.StringParam);
        return "true" === r || "true" === n || l || e;
      };
      s.Z = () => {
        let { flowPublicIdentifier: e } = (0, v.useRouter)().query,
          s = (0, p.C)(j.VU),
          t = (0, p.C)(g.gh),
          { t: a } = (0, d.T)(),
          u = F(),
          C = (0, p.C)(h.bC),
          w = (0, p.T)(),
          N = (0, p.C)(f.B5u),
          _ = (0, p.C)(f.urh),
          S = (0, p.C)(g.Jg),
          T = (0, p.C)(g.q8),
          Z = (0, p.C)(k.te),
          [P, O] = (0, y.useState)(!1);
        if (!e || !N || "edit" === t || u || (C && (!T || S)) || _)
          return (0, l.jsx)(l.Fragment, {});
        let A = () => {
            w((0, f.sWD)({ open: !1 }));
          },
          E = o()(s.primaryColor).fade(0.85).hsl().string();
        return (0, l.jsx)(r.u.Root, {
          show: N,
          as: y.Fragment,
          children: (0, l.jsxs)(n.V, {
            as: "div",
            className: "relative z-[12]",
            onClose: A,
            children: [
              (0, l.jsx)(r.u.Child, {
                as: y.Fragment,
                enter: "ease-out duration-300",
                enterFrom: "opacity-0",
                enterTo: "opacity-100",
                leave: "ease-in duration-200",
                leaveFrom: "opacity-100",
                leaveTo: "opacity-0",
                children: (0, l.jsx)("div", {
                  className:
                    "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity",
                }),
              }),
              (0, l.jsx)("div", {
                className: "fixed z-[12] inset-0 overflow-y-auto",
                children: (0, l.jsx)("div", {
                  className:
                    "flex items-end sm:items-start justify-center min-h-full p-4 text-center sm:p-0",
                  children: (0, l.jsx)(r.u.Child, {
                    as: y.Fragment,
                    enter: "ease-out duration-300",
                    enterFrom:
                      "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                    enterTo: "opacity-100 translate-y-0 sm:scale-100",
                    leave: "ease-in duration-200",
                    leaveFrom: "opacity-100 translate-y-0 sm:scale-100",
                    leaveTo:
                      "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                    children: (0, l.jsx)("div", {
                      children: (0, l.jsx)(c.NB, {
                        children: (0, l.jsxs)(n.V.Panel, {
                          className:
                            "relative  rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full sm:p-6 !mt-28 fillout-in-progress-modal",
                          style: {
                            background: s.questionsBackgroundColorNoOpacity,
                          },
                          children: [
                            (0, l.jsxs)("div", {
                              children: [
                                (0, l.jsx)("div", {
                                  className:
                                    "mx-auto flex items-center justify-center h-12 w-12 rounded-full ",
                                  style: { backgroundColor: E },
                                  children: (0, l.jsx)(i.K, {
                                    className: "h-6 w-6 ",
                                    "aria-hidden": "true",
                                    style: { color: s.primaryColor },
                                  }),
                                }),
                                (0, l.jsx)("div", {
                                  className: "mt-3 text-center sm:mt-5",
                                  children: (0, l.jsx)(n.V.Title, {
                                    as: "h3",
                                    className: "text-lg leading-5 font-medium ",
                                    style: {
                                      color: s.questionsColorOnNoOpacity,
                                    },
                                    children: a(
                                      "You have a submission in progress. Would you like to continue?"
                                    ),
                                  }),
                                }),
                              ],
                            }),
                            (0, l.jsxs)("div", {
                              className:
                                "mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense ",
                              children: [
                                (0, l.jsx)("div", {
                                  "data-cy": "start-again-form-button",
                                  children: (0, l.jsx)(x.g8, {
                                    removeRingOffset: !0,
                                    customHoverColor: s.inputBackgroundColor,
                                    isLoading: P,
                                    alignment: "full",
                                    text: a("Start again"),
                                    sizingOverride: "small",
                                    style: {
                                      background: s.questionsBackgroundColor,
                                      borderColor: s.borderColor,
                                      color: (0, m.$)(
                                        s.slightlyFadedAnswersColor,
                                        s.questionsBackgroundColor
                                      ),
                                    },
                                    onClick: async () => {
                                      O(!0),
                                        await (0, b.HN)(e, t, Z),
                                        window.location.reload();
                                    },
                                  }),
                                }),
                                (0, l.jsx)("div", {
                                  className: "mt-4 sm:mt-0",
                                  "data-cy": "continue-form-button",
                                  children: (0, l.jsx)(x.g8, {
                                    alignment: "full",
                                    text: a("Continue"),
                                    sizingOverride: "small",
                                    onClick: async () => A(),
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    }),
                  }),
                }),
              }),
            ],
          }),
        });
      };
    },
    735797: function (e, s, t) {
      t.d(s, {
        $B: function () {
          return n;
        },
        NO: function () {
          return r;
        },
        WW: function () {
          return l;
        },
      });
      let l = "__internal__dontAllowStartingOver",
        r = "dont-start-over",
        n = "__internal_jump_to_step";
    },
    858461: function (e, s, t) {
      t.d(s, {
        K: function () {
          return l.Z;
        },
      });
      var l = t(810679);
    },
  },
]);
