"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [64651],
  {
    116274: function (e, r, t) {
      t.d(r, {
        Z: function () {
          return b;
        },
        V: function () {
          return m;
        },
      });
      var i = t(835477),
        n = t(805010),
        a = t(824246),
        s = t(14943),
        l = t(438579),
        c = t.n(l),
        o = t(313271),
        d = {
          src: "/_next/static/media/airtableSetup.310fcdab.png",
          height: 1134,
          width: 1848,
          blurDataURL:
            "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAFCAMAAABPT11nAAAAHlBMVEX09PX6+vr9/v7i5eT37+nr5eXQ0szNzMKbmIjEw7sLkFdTAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAKUlEQVQImRXIsREAIAwDsbedBNh/YaDTCRrLAUqiJwhXrX0eZIU/2JlcCDgAYSAyG2UAAAAASUVORK5CYII=",
          blurWidth: 8,
          blurHeight: 5,
        },
        u = t(629861),
        h = t(47143);
      let f = /^key[a-zA-Z0-9]{14}$/,
        v = (e) => e && "" !== e && (!!e.match(f) || e.length > 50),
        m = (e) => {
          if (null != e.session_state) return !0;
          let r = e.config;
          return v(r.apiKey) || (r.pat && v(r.pat));
        };
      var b = {
        View: (e) => {
          let { config: r, hasConnectedOAuth: t, onChange: l } = e,
            f = "" !== r.apiKey && !v(r.apiKey),
            m = window.location.href.includes("/home/integrations");
          return (0, a.jsxs)("div", {
            className: "flex flex-col",
            children: [
              m &&
                (0, a.jsx)("div", {
                  className: "flex justify-end mr-3",
                  children: (0, a.jsx)(u.W, {
                    label: "Use personal access token?",
                    children: (0, a.jsx)(h.Z, {
                      className: "ml-2",
                      checked: null != r.pat,
                      onChange: (e) => {
                        e
                          ? l((0, n._)((0, i._)({}, r), { pat: "" }))
                          : l((0, n._)((0, i._)({}, r), { pat: void 0 }));
                      },
                    }),
                  }),
                }),
              null != r.pat
                ? (0, a.jsxs)("div", {
                    className: "flex flex-col mb-3",
                    children: [
                      (0, a.jsx)(u.Z, {
                        label: "Personal access token",
                        className: "mb-3",
                        bold: !0,
                        children: (0, a.jsx)(o.Z, {
                          value: r.pat || "",
                          onChange: (e) => {
                            l((0, n._)((0, i._)({}, r), { pat: e }));
                          },
                          placeholder: "pat...",
                        }),
                      }),
                      (0, a.jsxs)("div", {
                        className:
                          "flex flex-col bg-sky-50 border border-blue-200 rounded p-4",
                        children: [
                          (0, a.jsxs)("div", {
                            className: "flex text-blue-500",
                            children: [
                              "You can create a personal access token",
                              " ",
                              (0, a.jsx)("a", {
                                className:
                                  "inline-flex underline text-blue-400 hover:text-blue-500 font-semibold ml-1",
                                href: "https://airtable.com/create/tokens",
                                target: "_blank",
                                rel: "noreferrer",
                                children: "here",
                              }),
                              ". Make sure to share these scopes:",
                            ],
                          }),
                          (0, a.jsx)("div", {
                            className: "flex ml-8 text-blue-400 mt-1",
                            children: (0, a.jsxs)("ul", {
                              className: "list-disc",
                              children: [
                                (0, a.jsx)("li", {
                                  children: "data.records:read",
                                }),
                                (0, a.jsx)("li", {
                                  children: "data.records:write",
                                }),
                                (0, a.jsx)("li", {
                                  children: "schema.bases:read",
                                }),
                              ],
                            }),
                          }),
                          (0, a.jsx)("div", {
                            className: "flex text-blue-500",
                            children:
                              "And select the base(s) that you'd like to share with Fillout. Then hit \"Save\" once you're done.",
                          }),
                        ],
                      }),
                    ],
                  })
                : r.apiKey && !t
                ? (0, a.jsxs)("div", {
                    className: "flex flex-col",
                    children: [
                      (0, a.jsx)(u.Z, {
                        label: "API Key",
                        bold: !0,
                        subLabelIsError: !0,
                        subLabel: (0, a.jsx)(a.Fragment, {
                          children:
                            f &&
                            (0, a.jsx)(a.Fragment, {
                              children:
                                'API Key should be an alphanumeric string starting with "key", from your Airtable account.',
                            }),
                        }),
                        children: (0, a.jsx)(o.Z, {
                          placeholder: "Your Airtable API Key",
                          value: r.apiKey,
                          onChange: (e) => {
                            l((0, n._)((0, i._)({}, r), { apiKey: e }));
                          },
                        }),
                      }),
                      (0, a.jsx)(s.Z, {
                        className: "mt-2 mb-3",
                        type: "warning",
                        title: (0, a.jsx)("strong", {
                          children:
                            'Please press "Reconnect Airtable" below, or use a personal access token instead',
                        }),
                        children: (0, a.jsx)("div", {
                          children:
                            "Airtable will be deprecating API keys by the end of January 2024. Your current forms will continue to work after connecting with OAuth via the button below.",
                        }),
                      }),
                    ],
                  })
                : (0, a.jsx)("div", {
                    className: "  flex justify-center ",
                    children: (0, a.jsx)("div", {
                      className:
                        "-top-10 max-w-[650px] shadow-2xl rounded-2xl border-gray-200 border overflow-hidden my-6 mt-0 p-2 bg-white hidden lgHeight:block",
                      children: (0, a.jsx)(c(), { src: d, alt: "newForm" }),
                    }),
                  }),
            ],
          });
        },
        serviceType: "airtable",
        initialValues: { apiKey: "" },
        isOAuth: (e) => null == e.pat,
      };
    },
    476409: function (e, r, t) {
      var i = t(165218);
      let n = t.n(i)()(
        () => Promise.all([t.e(3176), t.e(55981)]).then(t.bind(t, 155981)),
        { loadableGenerated: { webpack: () => [155981] }, ssr: !1 }
      );
      r.Z = n;
    },
    355013: function (e, r, t) {
      t.d(r, {
        $O: function () {
          return R;
        },
        $_: function () {
          return T;
        },
        LD: function () {
          return S;
        },
        Pg: function () {
          return E;
        },
        bu: function () {
          return _;
        },
        hk: function () {
          return k;
        },
        ur: function () {
          return C;
        },
      });
      var i = t(835477),
        n = t(805010),
        a = t(60074),
        s = t(950755),
        l = t(195389),
        c = t(757332),
        o = t(660790),
        d = t(272588),
        u = t(957545),
        h = t(734100),
        f = t(374959),
        v = t(827378),
        m = t(214126),
        b = t.n(m),
        A = t(458835),
        g = t(462452),
        p = t(294945),
        x = t(950609),
        I = t(704578),
        y = t(520721),
        w = t(463984);
      let j = (e, r, t, i, n) => {
        let a = {};
        if (!e) return { serviceRequests: a };
        i && ((a[i] = { serviceId: i }), t && (a[i].schemas = t));
        let s = (e, r) => {
            if (t) {
              a[e].schemas = t;
              return;
            }
            if ("" !== r) {
              let t = a[e].schemas || [];
              t.includes(r) || (t = [...t, r]), (a[e].schemas = t);
            }
          },
          l = (e, t) => {
            if (null == e) return;
            let i = r.find((r) => r.id === e);
            if (!i) return;
            let n = i.type;
            if (!h.DBLikeIntegrations.includes(n)) return;
            void 0 === a[e] && (a[e] = { serviceId: e });
            let l = h.DB_SERVICE_UTILS[n];
            t.forEach((r) => {
              let t = l.getGenericSchemaLocation(r);
              s(e, t.schema),
                t.schema &&
                  t.table &&
                  (a[e].tables = [
                    ...(a[e].tables || []),
                    { schemaId: t.schema, tableId: t.table },
                  ]);
            });
          };
        return (
          Object.keys(e.steps).forEach((r) => {
            let t = e.steps[r];
            if ("login" === t.type) {
              let e = t.template.email.serviceColumn;
              e && l(e.serviceId, [e.config]);
            }
          }),
          Object.keys(e.integrations).forEach((r) => {
            let t = e.integrations[r];
            l(t.serviceId, [
              t.writeQuery.config,
              ...Object.values(t.readQueries).map((e) => e.config),
            ]);
          }),
          n &&
            l(n.serviceId, [
              n.writeQuery.config,
              ...Object.values(n.readQueries).map((e) => e.config),
            ]),
          { serviceRequests: a }
        );
      };
      function C() {
        let e = (0, f.T)();
        return (r, t, i, n, a) => {
          let { serviceRequests: s } = j(r, t);
          0 !== Object.keys(s).length &&
            (e((0, d.A4)({ value: !0 })),
            e(
              (0, u.vR)({
                agentLocation: a,
                sid: n,
                services: Object.values(s),
              })
            ),
            e(
              (0, u.vR)({
                agentLocation: a,
                sid: n,
                services: Object.values(s),
                forceRefresh: !0,
                isInit: !0,
              })
            ));
        };
      }
      function k() {
        let e = (0, f.C)(o.Pf),
          r = (0, f.C)(c.Bnf),
          t = (0, f.C)(o.mT),
          i = (0, f.C)(l.AT),
          n = (0, f.C)(c.d0O),
          a = (0, f.C)(s.Je),
          h = (0, f.C)(d.M2),
          v = (0, f.C)(c.dD),
          m = (0, f.T)();
        return async (s) => {
          if (!e || !a || !t || !h) return !1;
          if (
            ((null == s ? void 0 : s.dontShowLoadingIcon) ||
              m(
                (0, d.A4)({
                  value: !0,
                  serviceId: null == s ? void 0 : s.serviceId,
                })
              ),
            v && (null == s ? void 0 : s.serviceId))
          )
            return (
              await m(
                (0, u.vR)({
                  agentLocation: (0, p.o)(a),
                  sid: e,
                  services: [{ serviceId: s.serviceId, schemas: s.schemas }],
                  forceRefresh: null == s ? void 0 : s.forceRefresh,
                })
              ),
              !0
            );
          if (!r || !i)
            return (
              m(
                (0, d.A4)({
                  value: !1,
                  serviceId: null == s ? void 0 : s.serviceId,
                })
              ),
              !1
            );
          let { serviceRequests: l } = j(
              i,
              h,
              null == s ? void 0 : s.schemas,
              null == s ? void 0 : s.serviceId,
              n
            ),
            c = Object.values(l).filter(
              (e) =>
                !(null == s ? void 0 : s.serviceId) ||
                e.serviceId === s.serviceId
            );
          return (
            await m(
              (0, u.vR)({
                agentLocation: (0, p.o)(a),
                sid: e,
                services: c,
                forceRefresh: null == s ? void 0 : s.forceRefresh,
              })
            ),
            !0
          );
        };
      }
      function T() {
        let e = (0, f.T)();
        return async (r) => {
          await (0, g.WY)("/admin/services/delete/".concat(r), "DELETE", {}),
            e((0, d.wo)({ serviceId: r }));
        };
      }
      let N = () => {
          let e = (0, w.yB)((e) => e.workspaceSlug);
          try {
            if (e) return Number(e.split("-")[0]);
          } catch (e) {}
        },
        _ = () => {
          var e;
          let r = (0, f.C)(d.M2),
            t = (0, f.C)(o.W$),
            i = (0, f.T)(),
            n = (0, f.C)(c.Bnf),
            s =
              null == t
                ? void 0
                : null === (e = t.security) || void 0 === e
                ? void 0
                : e.restrictServicesToCurrentWorkspace,
            l = N(),
            u = s ? l || (null == n ? void 0 : n.workspaceId) : void 0;
          return async (e) => {
            let {
              serviceType: t,
              serviceName: n,
              config: s,
              redirectUri: l,
              failureRedirectUri: c,
              source: o,
            } = e;
            if (s)
              try {
                let e = (0, h.uniqueName)(
                    (null == r ? void 0 : r.map((e) => e.name)) || [],
                    n || "".concat(h.INTEGRATION_UTILS[t].name, " connection"),
                    (e) => " (".concat(e, ")")
                  ),
                  a = { config: s, serviceName: e, source: o, workspaceId: u };
                l
                  ? (a.redirectUri = l)
                  : (a.redirectUri = "/home/integrations"),
                  (a.failureRedirectUri = c);
                let f = await (0, g.WY)(
                  "/admin/services/create/".concat(t),
                  "POST",
                  a
                );
                return (
                  f.service && i((0, d.M3)({ service: f.service })), f.service
                );
              } catch (e) {
                a.Tb(e), (0, A.je)("".concat(e));
                return;
              }
          };
        },
        E = async (e) => {
          let { serviceId: r, serviceName: t, config: i, redirectUri: n } = e;
          try {
            let e = { config: i, serviceName: t };
            return (
              n && (e.redirectUri = n),
              (await (0, g.WY)("/admin/services/edit/".concat(r), "POST", e))
                .service
            );
          } catch (e) {
            a.Tb(e), (0, A.je)("".concat(e));
          }
        },
        R = (e, r, t) => {
          let i = t || h.INITIAL_SERVICE_QUERY_VALUES[e];
          return {
            serviceId: r,
            serviceType: e,
            writeQuery: { id: b().generate().slice(0, 10), config: i },
            readQueries: {},
          };
        };
      function S() {
        let [e, r] = (0, v.useState)(!1),
          [t, l] = (0, v.useState)(),
          d = (0, f.T)(),
          u = (0, f.C)(x.F9),
          h = (0, f.C)(c.Bnf),
          m = (0, f.C)(o.Pf),
          b = (0, f.C)(o.mT),
          g = (0, f.C)(c.uCB),
          p = (0, f.C)(s.te);
        return {
          runIntegration: async (e) => {
            let {
              serviceType: t,
              serviceId: s,
              config: c,
              queryId: o,
              customModelFormat: f,
              isPrefetch: v,
            } = e;
            if (!h || !b) return {};
            r(!0), l(void 0);
            try {
              let e;
              let a = {
                  serviceType: t,
                  serviceId: s,
                  config: c,
                  organizationId: b.id,
                  model: u,
                  flowId: h.id,
                  timezone: (0, y.v)(),
                },
                A = await (0, I.UX)(
                  p,
                  "/v1/admin/integrations/".concat(g, "/test?mode=edit"),
                  "POST",
                  a,
                  { "fillout-run-as-admin": "yes", authorization: m }
                );
              if (A.error) return r(!1), l(A.error), { error: A.error };
              (e = f
                ? f(A.data)
                : {
                    data: A.data ? A.data : A.error,
                    statusCode: A.statusCode,
                  }),
                d(
                  (0, x.hr)({
                    queryId: o,
                    newValue: e,
                    flowPublicIdentifier: h.publicIdentifier,
                  })
                );
              let w = (0, n._)((0, i._)({}, u), { [o]: e });
              return (
                "rest" === t && v && d((0, x.It)({ queryId: o, model: e })),
                r(!1),
                { newModel: w }
              );
            } catch (e) {
              return (
                a.Tb(e),
                (0, A.QZ)("Unknown error running query: ".concat(e)),
                r(!1),
                { error: e }
              );
            }
          },
          isLoading: e,
          error: t,
        };
      }
    },
  },
]);
