"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [52427],
  {
    652427: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return ee;
        },
      });
      var i = s(835477),
        n = s(824246),
        r = s(757332),
        l = s(950609),
        a = s(386593),
        o = s(221320),
        d = s(957545),
        c = s(374959),
        u = s(827378),
        m = s(551474),
        p = s(294945),
        f = s(734100),
        h = s(640693),
        v = s(346125),
        g = s(214126),
        x = s.n(g),
        y = s(195389),
        w = s(156141),
        j = s.n(w),
        C = s(321906),
        N = s(520721),
        b = s(60074);
      let S = (0, u.memo)(() => {
        let e = (0, c.C)(y.AT),
          t = (0, u.useMemo)(() => {
            let t = new Set();
            return (
              Object.keys(e.steps).forEach((s) => {
                let i = e.steps[s].template.widgets;
                Object.keys(i).forEach((e) => {
                  let s = i[e],
                    n = s.type;
                  h.C[n].isDynamicallyLoaded && t.add(s.type);
                });
              }),
              Array.from(t)
            );
          }, [e]);
        return (0, n.jsx)("div", {
          className: "opacity-0 absolute w-0 h-0 overflow-hidden",
          style: {
            display: "none",
            visibility: "hidden",
            left: "-9999px",
            top: "-9999px",
            clipPath: "polygon(0 0, 0 0, 0 0, 0 0)",
            pointerEvents: "none",
          },
          "data-cy": "hidden-widget-preload-div",
          children: (0, n.jsx)(C.SV, {
            fallback: (0, n.jsx)(n.Fragment, {}),
            onError: (e) => {
              b.Tb(e);
            },
            children: t.map((e) => {
              let t = h.C[e].Component,
                s = v.wY[e].getInitialTemplate(),
                i = x().generate();
              return (0, n.jsx)(
                t,
                {
                  dontRenderLabel: !1,
                  evaluatedTemplate: (0, f.evaluateGenericObject)(
                    s,
                    {},
                    { timezone: (0, N.v)(), language: void 0 }
                  ),
                  unevaluatedTemplate: s,
                  isReadonlyMode: !0,
                  setValue: () => {},
                  value: f.SHARED_WIDGETS[e].docs.emptyValue,
                  widgetId: i,
                },
                i
              );
            }),
          }),
        });
      }, j());
      var k = s(508379),
        T = s(950755),
        I = s(907242),
        E = s(198843),
        _ = s(413186),
        F = s(192879),
        O = s(996178),
        M = s(727124),
        P = s.n(M),
        z = s(354513),
        R = s(573787),
        V = s(738858),
        A = s(135050),
        U = s(255070),
        B = () => {
          let e = (0, c.C)(V.VU),
            t = (0, c.C)(l.gh),
            s = (0, c.C)(l.kf),
            i = (0, c.T)(),
            {
              schedulingStepIdWithConflict: r,
              schedulingConflictType: a = "conflict",
            } = (0, c.C)(A.q5),
            o = (0, U.d7)();
          if (!r || "edit" === t) return null;
          let d = () => {
              i((0, A.Of)({ stepId: void 0 }));
            },
            m = P()(e.primaryColor).fade(0.85).hsl().string();
          return (0, n.jsx)(_.u.Root, {
            show: void 0 !== r,
            as: u.Fragment,
            children: (0, n.jsxs)(F.V, {
              as: "div",
              className: "relative z-[12]",
              onClose: () => {},
              children: [
                (0, n.jsx)(_.u.Child, {
                  as: u.Fragment,
                  enter: "ease-out duration-300",
                  enterFrom: "opacity-0",
                  enterTo: "opacity-100",
                  leave: "ease-in duration-200",
                  leaveFrom: "opacity-100",
                  leaveTo: "opacity-0",
                  children: (0, n.jsx)("div", {
                    className:
                      "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity",
                  }),
                }),
                (0, n.jsx)("div", {
                  className: "fixed z-[12] inset-0 overflow-y-auto",
                  children: (0, n.jsx)("div", {
                    className:
                      "flex items-end sm:items-start justify-center min-h-full p-4 text-center sm:p-0",
                    children: (0, n.jsx)(_.u.Child, {
                      as: u.Fragment,
                      enter: "ease-out duration-300",
                      enterFrom:
                        "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                      enterTo: "opacity-100 translate-y-0 sm:scale-100",
                      leave: "ease-in duration-200",
                      leaveFrom: "opacity-100 translate-y-0 sm:scale-100",
                      leaveTo:
                        "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                      children: (0, n.jsx)("div", {
                        children: (0, n.jsx)(z.NB, {
                          children: (0, n.jsxs)(F.V.Panel, {
                            className:
                              "relative  rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-lg sm:w-full sm:p-6 !mt-28 fillout-in-progress-modal",
                            style: {
                              background: e.questionsBackgroundColorNoOpacity,
                            },
                            children: [
                              (0, n.jsxs)("div", {
                                children: [
                                  (0, n.jsx)("div", {
                                    className:
                                      "mx-auto flex items-center justify-center h-12 w-12 rounded-full ",
                                    style: { backgroundColor: m },
                                    children: (0, n.jsx)(O.Q, {
                                      className: "h-6 w-6 ",
                                      "aria-hidden": "true",
                                      style: { color: e.primaryColor },
                                    }),
                                  }),
                                  (0, n.jsx)("div", {
                                    className: "mt-3 text-center sm:mt-5",
                                    children: (0, n.jsx)(F.V.Title, {
                                      as: "h3",
                                      className:
                                        "text-lg leading-5 font-medium ",
                                      style: {
                                        color: e.questionsColorOnNoOpacity,
                                      },
                                      children: (() => {
                                        switch (a) {
                                          case "conflict":
                                            return "Your time slot was just taken. Please choose another time.";
                                          case "already_attending":
                                            return "You are already attending this event.";
                                        }
                                      })(),
                                    }),
                                  }),
                                ],
                              }),
                              (0, n.jsx)("div", {
                                className: "mt-3 sm:mt-4",
                                children: (0, n.jsx)(R.g8, {
                                  alignment: "full",
                                  text: (() => {
                                    switch (a) {
                                      case "conflict":
                                        return "Pick time";
                                      case "already_attending":
                                        return "Continue";
                                    }
                                  })(),
                                  sizingOverride: "small",
                                  onClick: async () => {
                                    d(), s !== r && o(r);
                                  },
                                }),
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
        },
        H = s(42503),
        q = s(858461),
        D = s(905362),
        L = s(235042),
        Z = s(972069),
        G = s(463713),
        W = s(569363),
        Y = () => {
          let [e, t] = (0, u.useState)(!1),
            s = (0, c.C)(r.uCB),
            { t: i } = (0, G.T)(),
            a = (0, c.C)(V.VU),
            [o, d] = (0, u.useState)(!1),
            m = (0, Z.gg)(),
            p = (0, c.C)(l.gh),
            f = (0, c.C)(y.Wt),
            h = (0, c.C)(r.urh),
            v = (0, c.C)(y.Fd),
            g = (0, c.C)(l.nx);
          if (m || "edit" === p || !g || !h || "ending" === f)
            return (0, n.jsx)(n.Fragment, {});
          let x = P()(a.primaryColor).fade(0.85).hsl().string();
          return (0, n.jsx)(_.u.Root, {
            show: h,
            as: u.Fragment,
            children: (0, n.jsxs)(F.V, {
              as: "div",
              className: "relative z-[12]",
              onClose: () => {},
              children: [
                (0, n.jsx)(_.u.Child, {
                  as: u.Fragment,
                  enter: "ease-out duration-300",
                  enterFrom: "opacity-0",
                  enterTo: "opacity-100",
                  leave: "ease-in duration-200",
                  leaveFrom: "opacity-100",
                  leaveTo: "opacity-0",
                  children: (0, n.jsx)("div", {
                    className:
                      "fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity",
                  }),
                }),
                (0, n.jsx)("div", {
                  className: "fixed z-[12] inset-0 overflow-y-auto",
                  children: (0, n.jsx)("div", {
                    className:
                      "flex items-end sm:items-start justify-center min-h-full p-4 text-center sm:p-0",
                    children: (0, n.jsx)(_.u.Child, {
                      as: u.Fragment,
                      enter: "ease-out duration-300",
                      enterFrom:
                        "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                      enterTo: "opacity-100 translate-y-0 sm:scale-100",
                      leave: "ease-in duration-200",
                      leaveFrom: "opacity-100 translate-y-0 sm:scale-100",
                      leaveTo:
                        "opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95",
                      children: (0, n.jsx)("div", {
                        children: (0, n.jsx)(z.NB, {
                          children: (0, n.jsxs)(F.V.Panel, {
                            className:
                              "relative  rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:max-w-xl sm:w-full sm:p-6 !mt-28 sm:min-w-[512px]",
                            style: {
                              background: a.questionsBackgroundColorNoOpacity,
                            },
                            children: [
                              (0, n.jsxs)("div", {
                                children: [
                                  (0, n.jsx)("div", {
                                    className:
                                      "mx-auto flex items-center justify-center h-12 w-12 rounded-full ",
                                    style: { backgroundColor: x },
                                    children: (0, n.jsx)(q.K, {
                                      className: "h-6 w-6 ",
                                      "aria-hidden": "true",
                                      style: { color: a.primaryColor },
                                    }),
                                  }),
                                  (0, n.jsx)("div", {
                                    className: "mt-3 text-center sm:mt-5",
                                    children: (0, n.jsx)(F.V.Title, {
                                      as: "h3",
                                      className:
                                        "text-lg leading-5 font-medium ",
                                      style: {
                                        color: a.questionsColorOnNoOpacity,
                                      },
                                      children: i(
                                        "This response was already submitted"
                                      ),
                                    }),
                                  }),
                                ],
                              }),
                              (0, n.jsxs)("div", {
                                className: (0, W.A)(
                                  "mt-5 sm:mt-6  ",
                                  v
                                    ? "sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense"
                                    : " flex justify-center w-full"
                                ),
                                children: [
                                  (0, n.jsx)("div", {
                                    children: (0, n.jsx)(R.g8, {
                                      removeRingOffset: !0,
                                      customHoverColor: a.inputBackgroundColor,
                                      alignment: "full",
                                      text: i("New submission"),
                                      isLoading: o,
                                      sizingOverride: "small",
                                      style: v
                                        ? {
                                            background:
                                              a.questionsBackgroundColor,
                                            borderColor: a.borderColor,
                                            color: (0, D.$)(
                                              a.slightlyFadedAnswersColor,
                                              a.questionsBackgroundColor
                                            ),
                                          }
                                        : {},
                                      onClick: async () => {
                                        d(!0),
                                          (0, L.Z3)(p, s),
                                          window.location.reload();
                                      },
                                    }),
                                  }),
                                  v &&
                                    (0, n.jsx)("div", {
                                      className: "mt-4 sm:mt-0",
                                      "data-cy": "continue-form-button",
                                      children: (0, n.jsx)(R.g8, {
                                        alignment: "full",
                                        isLoading: e,
                                        text: i("Edit submission"),
                                        sizingOverride: "small",
                                        onClick: async () => {
                                          t(!0), (0, L.Z3)(p, s), (0, Z.H_)(g);
                                        },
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
        },
        Q = s(929788),
        K = s(528425),
        $ = () => {
          let e = (0, c.C)(r.m0e),
            t = (0, c.C)(r.GDi),
            s = (0, c.C)(l.gh),
            i = (0, c.C)(r.$Zm),
            a = (0, c.C)(V.VU),
            [o, d] = (0, u.useState)(!1);
          if (null == e || "live" !== s || o) return (0, n.jsx)(n.Fragment, {});
          let m = (0, K.Ad)(e);
          return null == m ||
            m.lastSavedSnapshotTime <= i ||
            m.lastSavedSnapshotId === t
            ? (0, n.jsx)(n.Fragment, {})
            : (0, n.jsx)("div", {
                className: "fixed bottom-0 left-1/2   -translate-x-1/2 z-50",
                children: (0, n.jsxs)("div", {
                  className: (0, W.A)(
                    "flex flex-col mb-1 sm:mb-3 shadow-md sm:shadow-lg rounded py-2 pl-4 pr-4 sm:pl-5 sm:pr-7 font-medium ",
                    a.isDark
                      ? "bg-white text-gray-800"
                      : "bg-gray-800 text-white"
                  ),
                  children: [
                    (0, n.jsxs)("div", {
                      className: "flex",
                      children: [
                        (0, n.jsx)("div", {
                          className: "inline-flex font-semibold mr-1",
                        }),
                        "This form has unpublished changes",
                      ],
                    }),
                    (0, n.jsx)("div", {
                      className:
                        "flex items-center justify-center text-xs text-gray-400 mt-0 sm:mt-[2px]",
                      children: "This note is only visible to you",
                    }),
                    (0, n.jsx)("div", {
                      className: "absolute top-0 right-0 mr-1 mt-1 sm:mt-[5px]",
                      children: (0, n.jsx)(Q.b, {
                        onClick: () => {
                          (0, K.a6)(e), d(!0);
                        },
                        className: (0, W.A)(
                          "flex z-[10] cursor-pointer",
                          "h-4 w-4",
                          a.isDark
                            ? "text-gray-500 hover:text-gray-600"
                            : "text-gray-400 hover:text-gray-500"
                        ),
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                }),
              });
        },
        J = s(151692),
        X = s(847739),
        ee = (e) => {
          var t;
          let {
              children: s,
              flowPublicIdentifier: f,
              mode: h,
              liveFlowResponse: v,
              previewFlowResponse: g,
            } = e,
            x = "undefined" === f ? void 0 : f,
            w = (0, c.C)(r.Bnf),
            j = (0, c.T)(),
            C = (0, c.C)(y.AT),
            N = (0, c.C)(r.vMx),
            b = (0, c.C)(l.gh),
            _ = (0, c.C)(r.QwE),
            F = (0, a.C)();
          (0, E.ax)();
          let { initializeSession: O, loading: M } = (0, J.Z)();
          if (
            ((0, u.useEffect)(() => {
              x &&
                (async () => {
                  try {
                    var e, t;
                    let s = await O({
                      flowPublicIdentifier: x,
                      mode: h,
                      liveFlowResponse: v,
                      previewFlowResponse: g,
                    });
                    g
                      ? j(
                          (0, l.IZ)({
                            flow: g.flow,
                            flowSnapshot: g.flowSnapshot,
                            mode: "preview",
                          })
                        )
                      : j((0, d.M4)((0, i._)({ mode: h }, s))),
                      j(
                        (0, r.P_y)({
                          flowPublicIdentifier: x,
                          mode: h,
                          flowTemplate:
                            null == s
                              ? void 0
                              : null === (e = s.flowSnapshot) || void 0 === e
                              ? void 0
                              : e.template,
                          liveModeGetFlowResponse: v,
                          agentLocation: (0, p.o)(
                            (null == s ? void 0 : s.features) ||
                              (null == g ? void 0 : g.features) ||
                              []
                          ),
                        })
                      ),
                      (0, T.l7)((null == v ? void 0 : v.features) || []) &&
                        (0, o.u)(
                          null == s
                            ? void 0
                            : null === (t = s.flowSnapshot) || void 0 === t
                            ? void 0
                            : t.template,
                          x,
                          h,
                          F.length
                        ),
                      j((0, r.iis)({ flowInitializationState: "done" }));
                  } catch (e) {
                    j((0, r.iis)({ flowInitializationState: "error" }));
                  }
                })();
            }, [j, x, h, O]),
            (0, u.useEffect)(() => {
              j((0, l.PM)({ mode: h }));
            }, [h, j]),
            (0, X.c)({ flowPublicIdentifier: x }),
            (0, u.useEffect)(() => {
              if (x && N) {
                let e = (0, m.vl)();
                j((0, l.Ky)({ urlParams: e, registeredUrlParams: N }));
              }
            }, [h, x, j, N]),
            C && !_)
          )
            return (0, n.jsx)("div", {
              className: "flex justify-center mt-20",
              children: (0, n.jsx)("div", {
                className: "text-red-500 text-2xl",
                children: "You must select a first step in the flow editor",
              }),
            });
          let P = C && w && b && !M;
          return (0, n.jsxs)(n.Fragment, {
            children: [
              P
                ? (0, n.jsx)(n.Fragment, { children: s })
                : (0, n.jsx)(k.Z, {
                    activeTheme:
                      null == v
                        ? void 0
                        : null === (t = v.theme) || void 0 === t
                        ? void 0
                        : t.theme,
                  }),
              (0, n.jsx)(H.Z, {}),
              (0, n.jsx)(Y, {}),
              (0, n.jsx)($, {}),
              (0, n.jsx)(I.w, {}),
              (0, n.jsx)(B, {}),
              P && (0, n.jsx)(S, {}),
            ],
          });
        };
    },
    151692: function (e, t, s) {
      s.d(t, {
        Z: function () {
          return E;
        },
      });
      var i = s(835477),
        n = s(805010),
        r = s(551474),
        l = s(462452),
        a = s(734100),
        o = s(458835),
        d = s(827378),
        c = s(972069),
        u = s(757332),
        m = s(950609),
        p = s(374959),
        f = s(214126),
        h = s.n(f),
        v = s(750033),
        g = s(982425),
        x = s(908715),
        y = s(235042),
        w = s(686677),
        j = s(255070),
        C = s(704578),
        N = s(15151);
      let b = (e, t) => {
        let s =
            Object.keys((0, u.peT)(e.integrations)).length > 0 || (0, c._N)(),
          i = !!(t && t === e.firstStep),
          { loginTemplate: n } = (0, a.getLoginStepTemplate)(e);
        return i && s && !n;
      };
      var S = () => {
          let { flowPublicIdentifier: e } = (0, w.useRouter)().query,
            t = (0, j.BJ)();
          return (0, d.useCallback)(
            async (s) => {
              var i;
              let n,
                {
                  mode: l,
                  flowTemplate: a,
                  sessionToken: d,
                  currentStepId: u,
                  submissionId: m,
                  localStorageModel: p,
                  agentLocation: f,
                } = s;
              if (null == e) throw Error("No flowPublicIdentifier");
              if (!a.firstStep)
                return (0, o.je)("No first step set for form"), { didRun: !1 };
              if (!b(a, u)) return { didRun: !1 };
              let h = {
                mode: l,
                sessionToken: d,
                stepId: u,
                submissionId: m,
                urlParams: (0, r.vl)(),
                version: "v2",
              };
              try {
                n = await (0, C.UX)(
                  f,
                  "/v1/flow/".concat(e, "/runReadIntegrations"),
                  "POST",
                  h
                );
              } catch (t) {
                return (0, c.sf)(t, d, e, u, l);
              }
              if (n.error) throw Error(n.error.error);
              let v =
                  (null === (i = n.model.stepHistory) || void 0 === i
                    ? void 0
                    : i.path) || [],
                g = v.length ? v[v.length - 1] : a.firstStep,
                x = (0, N.i)({
                  backendModel: n.model,
                  flowTemplate: a,
                  localStorageModel: p,
                  stepToStartFrom: g,
                });
              return (
                Object.keys(x)
                  .filter((e) => (0, c._N)() || "stepHistory" !== e)
                  .forEach((s) => {
                    let i = x[s];
                    t({
                      mode: l,
                      flowPublicIdentifier: e,
                      stepId: s,
                      registeredUrlParams: a.urlParams,
                      stepModel: i,
                    });
                  }),
                {
                  didRun: !0,
                  existingUpdateSequenceNumber: n.currentUpdateSequenceNumber,
                  stepToStartFrom: (0, c._N)() ? g : void 0,
                  newStepHistory: (0, c._N)() ? v : void 0,
                }
              );
            },
            [e, t]
          );
        },
        k = s(801844),
        T = s(294945),
        I = s(522398),
        E = () => {
          let [e, t] = (0, d.useState)(!1),
            s = (0, p.C)(u.q13),
            f = (0, p.C)(u.C2z),
            w = (0, p.T)(),
            j = S();
          return {
            initializeSession: (0, d.useCallback)(
              async (e) => {
                let d,
                  {
                    flowPublicIdentifier: p,
                    mode: C,
                    liveFlowResponse: N,
                    previewFlowResponse: b,
                    ignorePreviewFromCurrentStep: S,
                  } = e;
                t(!0);
                try {
                  var E, _, F, O;
                  let e = (d =
                      "live" === C && N
                        ? N
                        : "preview" === C
                        ? b ||
                          (await (0, l.WY)("/admin/flows/fetch/".concat(p)))
                        : await (0, l.WY)(
                            "/public/flows/".concat(p, "?mode=").concat(C)
                          )).flowSnapshot.template,
                    t = (0, v.bH)(),
                    o =
                      d.flow.settings.disableResumingSubmissions ||
                      !!d.flow.parentFlowPublicIdentifier ||
                      t ||
                      (0, c._N)(),
                    M = o ? void 0 : (0, y.Gg)(C, p),
                    P = (0, T.o)(d.features);
                  o && (0, y.Gg)(C, p) && !(0, c._N)() && (0, c.HN)(p, C, P),
                    M &&
                      ((M.currentStepId && M.currentStepId in e.steps) ||
                        ((M.currentStepId = e.firstStep),
                        (0, y.CT)(
                          C,
                          p,
                          (0, n._)((0, i._)({}, M), {
                            currentStepId: e.firstStep,
                          })
                        )),
                      (e.firstStep === M.currentStepId &&
                        0 === Object.keys((0, u.peT)(e.integrations)).length) ||
                        w((0, u.sWD)({ open: !0 })));
                  let z = (0, c.pf)(C, p);
                  w((0, m.ZB)({ mode: C, sessionToken: z.token })),
                    ("live" !== C && "preview" !== C) ||
                      (null == N
                        ? void 0
                        : N.features.includes("MINIMIZE_NETWORK_REQUESTS")) ||
                      (0, k.x)({
                        flowOwnerUserId:
                          null == N ? void 0 : N.flow.ownerUserId,
                        flowPublicIdentifier: p,
                        dispatch: w,
                        sessionToken: z.token,
                        agentLocation: P,
                        mode: C,
                        organizationId:
                          null == N ? void 0 : N.flow.organizationId,
                      });
                  let R = (0, g.SN)(p, C),
                    V = (null == M ? void 0 : M.currentStepId) || e.firstStep;
                  if (!V)
                    throw Error(
                      "Missing a desired step to go to when initializing the form"
                    );
                  let A =
                      (null == R
                        ? void 0
                        : null === (E = R.globals) || void 0 === E
                        ? void 0
                        : E.submissionId) || h().uuid(),
                    U = (0, n._)((0, i._)({}, R), {
                      urlParams: (0, r.nv)((0, r.vl)(), e.urlParams),
                      globals: { submissionId: A },
                    });
                  w(
                    (0, m.QB)({ flowPublicIdentifier: p, mode: C, newModel: U })
                  );
                  let B = !1;
                  if (window.location.hash) {
                    let t = decodeURIComponent(
                      window.location.hash.split("#")[1] || ""
                    );
                    t &&
                      (B = Object.values(e.steps).reduce(
                        (e, t) => (0, n._)((0, i._)({}, e), { [t.name]: t.id }),
                        {}
                      )[t]);
                  }
                  w(
                    (0, m.D7)({
                      flowPublicIdentifier: p,
                      stepId: (f && !S && s) || B || V,
                      existingStepHistory:
                        null == R
                          ? void 0
                          : null === (_ = R.stepHistory) || void 0 === _
                          ? void 0
                          : _.path,
                      mode: C,
                    })
                  );
                  let {
                    existingUpdateSequenceNumber: H,
                    stepToStartFrom: q,
                    newStepHistory: D,
                  } = await j({
                    mode: C,
                    flowTemplate: e,
                    currentStepId: V,
                    sessionToken: z.token,
                    submissionId: A,
                    localStorageModel: U,
                    agentLocation: P,
                  });
                  (0, c._N)() &&
                    q &&
                    w(
                      (0, m.D7)({
                        flowPublicIdentifier: p,
                        stepId: q,
                        existingStepHistory:
                          D ||
                          (null == R
                            ? void 0
                            : null === (O = R.stepHistory) || void 0 === O
                            ? void 0
                            : O.path),
                        mode: C,
                      })
                    ),
                    w(
                      (0, m.Rp)({
                        mode: C,
                        flowPublicIdentifier: p,
                        sequenceNumber: H || z.sequenceNumber || 0,
                      })
                    );
                  let { loginTemplate: L, stepId: Z } = (0,
                  a.getLoginStepTemplate)(e);
                  if (
                    L &&
                    Z &&
                    ("email" === L.loginType || "sso" === L.loginType)
                  )
                    try {
                      await (0, x.Fj)({
                        model: U,
                        sessionUuid: A,
                        mode: C,
                        flowPublicIdentifier: p,
                        dispatch: w,
                        loginStepId: Z,
                        sessionToken: z.token,
                        flowTemplate: e,
                        agentLocation: P,
                      });
                    } catch (e) {
                      if (!(null == e ? void 0 : e.message)) {
                        console.error(e);
                        return;
                      }
                      if (401 === e.statusCode) {
                        w(
                          (0, m.mK)({
                            error:
                              e.message === a.DEFAULT_NOT_LOGGED_IN_MESSAGE
                                ? void 0
                                : e.message,
                          })
                        );
                        return;
                      }
                      console.error(e);
                    }
                  let G = {
                    type: "form_init",
                    embedId: (0, I.Fw)(),
                    submissionUuid: A,
                  };
                  null === (F = window.parent) ||
                    void 0 === F ||
                    F.postMessage(G, "*");
                } catch (e) {
                  throw (
                    ("LIVE_FORM_MAINTENANCE_MODE_ENABLED" === e.message
                      ? (0, o.hP)("Form is undergoing scheduled maintenance", {
                          position: "top-center",
                          autoClose: !1,
                          description:
                            "Please try refreshing the page in a few minutes",
                        })
                      : c.dI.includes(e.message)
                      ? (0, o.hP)("Oops! Couldn't seem to fetch this form", {
                          position: "top-center",
                          autoClose: !1,
                          description:
                            "Please try refreshing the page and checking your internet connectivity",
                        })
                      : (0, o.je)(e.message, {
                          duration: 6e3,
                          autoClose: !1,
                          position: "top-center",
                        }),
                    e)
                  );
                }
                return t(!1), (0, i._)({}, d);
              },
              [j, w]
            ),
            loading: e,
          };
        };
    },
    847739: function (e, t, s) {
      s.d(t, {
        c: function () {
          return d;
        },
      });
      var i = s(827378),
        n = s(374959),
        r = s(757332),
        l = s(950609),
        a = s(659915),
        o = s(700291);
      let d = (e) => {
        let { flowPublicIdentifier: t } = e,
          s = (0, n.T)(),
          d = (0, n.C)(r.Nad),
          c = (0, n.C)(l.F9),
          u = (0, n.C)(r.Akz),
          m = (0, n.C)(r.VyW),
          p = (0, n.C)(r.H7w);
        (0, i.useEffect)(() => {
          if (!d || !t) return;
          let { hasChanged: e, newCalculationsModel: i } = (0, a.UI)(c, d, m);
          e && s((0, l.VI)({ flowPublicIdentifier: t, calculationsModel: i }));
        }, [d, c, t, s, m]),
          (0, i.useEffect)(() => {
            if (!u || !t || !p) return;
            let { hasChanged: e, score: i, maxScore: n } = (0, o.ri)(c, u);
            e &&
              s((0, l.ec)({ flowPublicIdentifier: t, score: i, maxScore: n }));
          }, [u, c, t, s, p]);
      };
    },
    996178: function (e, t, s) {
      s.d(t, {
        Q: function () {
          return i.Z;
        },
      });
      var i = s(925582);
    },
    925582: function (e, t, s) {
      var i = s(827378);
      t.Z = function (e) {
        return i.createElement(
          "svg",
          Object.assign(
            {
              xmlns: "http://www.w3.org/2000/svg",
              fill: "none",
              viewBox: "0 0 24 24",
              stroke: "currentColor",
              "aria-hidden": "true",
            },
            e
          ),
          i.createElement("path", {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            strokeWidth: 2,
            d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
          })
        );
      };
    },
  },
]);
