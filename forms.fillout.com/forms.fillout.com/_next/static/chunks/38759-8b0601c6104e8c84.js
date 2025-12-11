"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [38759],
  {
    463984: function (e, t, r) {
      r.d(t, {
        Aq: function () {
          return N;
        },
        VU: function () {
          return D;
        },
        yU: function () {
          return O;
        },
        yB: function () {
          return A;
        },
      });
      var o = r(824246),
        a = r(686677),
        s = r(827378),
        n = r(835477),
        l = r(218520),
        i = r(805010);
      let d = (e) => (t, r) =>
        (0, i._)((0, n._)({}, e), {
          updateUrlStore: (e) => t((0, n._)({}, e)),
        });
      var c = r(734100),
        u = r(915409),
        w = r.n(u),
        f = r(57217);
      let h = (e) => {
          let {
            pageContainsWorkspaceFlows: t,
            pageContainsStarredFlows: r,
            pageContainsRecentFlows: o,
          } = (0, f.e)(e);
          return (e) => ({
            workspace: {
              workspaceId: void 0,
              isSchedulingPage: !1,
              isLoading: t,
              flows: [],
              notFound: !1,
              didLoad: !1,
            },
            starred: { isLoading: r, flows: [], didLoad: !1 },
            recents: { isLoading: o, flows: [], didLoad: !1 },
            schedulingMetadata: {
              loadingSchedulingMetadata: !1,
              schedulingMetadata: {},
            },
            sessionCounts: void 0,
            setLoading: (t) => {
              let {
                loadingWorkspaceFlows: r,
                loadingStarredFlows: o,
                loadingRecentFlows: a,
              } = t;
              e((e) => ({
                workspace: r
                  ? (0, i._)((0, n._)({}, e.workspace), {
                      isLoading: !0,
                      notFound: !1,
                    })
                  : e.workspace,
                starred: o
                  ? (0, i._)((0, n._)({}, e.starred), { isLoading: !0 })
                  : e.starred,
                recents: a
                  ? (0, i._)((0, n._)({}, e.recents), { isLoading: !0 })
                  : e.recents,
              }));
            },
            workspaceFlowsLoaded: (t) => {
              e({
                workspace: {
                  workspaceId: t.workspaceId,
                  isSchedulingPage: t.isSchedulingPage,
                  isLoading: !1,
                  flows: t.flows,
                  notFound: !1,
                  didLoad: !0,
                },
              });
            },
            workspaceFlowsNotFound: () => {
              e({
                workspace: {
                  workspaceId: void 0,
                  isSchedulingPage: !1,
                  flows: [],
                  notFound: !0,
                  isLoading: !1,
                  didLoad: !0,
                },
              });
            },
            setStarredFlows: (t) => {
              e((e) => ({ starred: (0, n._)({}, e.starred, t) }));
            },
            setRecentFlows: (t) => {
              e((e) => ({ recents: (0, n._)({}, e.recents, t) }));
            },
            setSchedulingMetadata: (t) => {
              e((e) => ({
                schedulingMetadata: (0, n._)({}, e.schedulingMetadata, t),
              }));
            },
            onUpdateFlow: (t, r) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: e.workspace.flows.map((e) =>
                    e.id === t.id ? w()({}, e, r) : e
                  ),
                }),
                starred: (0, i._)((0, n._)({}, e.starred), {
                  flows:
                    void 0 !== r.starred
                      ? !1 === r.starred
                        ? e.starred.flows.filter((e) => e.id !== t.id)
                        : [...e.starred.flows, w()({}, t, r)]
                      : e.starred.flows.map((e) =>
                          e.id === t.id ? w()({}, e, r) : e
                        ),
                }),
                recents: (0, i._)((0, n._)({}, e.recents), {
                  flows: e.recents.flows.map((e) =>
                    e.id === t.id ? w()({}, e, r) : e
                  ),
                }),
              }));
            },
            onWorkspaceChange: (t, r) => {
              let o = "number" == typeof t ? t : t.id;
              e(
                (e) => (
                  console.log("move", e.workspace.workspaceId, r),
                  {
                    workspace: (0, i._)((0, n._)({}, e.workspace), {
                      flows:
                        "number" != typeof t &&
                        e.workspace.workspaceId === c.HOME_WORKSPACE_ID &&
                        r === c.HOME_WORKSPACE_ID
                          ? [...e.workspace.flows, t]
                          : e.workspace.flows.filter((e) => e.id !== o),
                    }),
                    starred: (0, i._)((0, n._)({}, e.starred), {
                      flows: e.starred.flows.map((e) =>
                        e.id === o ? w()({}, e, { workspaceId: r }) : e
                      ),
                    }),
                    recents: (0, i._)((0, n._)({}, e.recents), {
                      flows: e.recents.flows.map((e) =>
                        e.id === o ? w()({}, e, { workspaceId: r }) : e
                      ),
                    }),
                  }
                )
              );
            },
            onDuplicateFlow: (t) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: [...e.workspace.flows, t],
                }),
              }));
            },
            onTrashFlow: (t) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: e.workspace.flows.filter((e) => e.id !== t.id),
                }),
                starred: (0, i._)((0, n._)({}, e.starred), {
                  flows: e.starred.flows.filter((e) => e.id !== t.id),
                }),
                recents: (0, i._)((0, n._)({}, e.recents), {
                  flows: e.recents.flows.filter((e) => e.id !== t.id),
                }),
              }));
            },
            onBulkStatusChange: (t, r) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: e.workspace.flows.map((e) =>
                    t.includes(e.publicIdentifier)
                      ? (0, i._)((0, n._)({}, e), {
                          settings: (0, i._)((0, n._)({}, e.settings), {
                            disabledForm: r,
                          }),
                        })
                      : e
                  ),
                }),
                starred: (0, i._)((0, n._)({}, e.starred), {
                  flows: e.starred.flows.map((e) =>
                    t.includes(e.publicIdentifier)
                      ? (0, i._)((0, n._)({}, e), {
                          settings: (0, i._)((0, n._)({}, e.settings), {
                            disabledForm: r,
                          }),
                        })
                      : e
                  ),
                }),
                recents: (0, i._)((0, n._)({}, e.recents), {
                  flows: e.recents.flows.map((e) =>
                    t.includes(e.publicIdentifier)
                      ? (0, i._)((0, n._)({}, e), {
                          settings: (0, i._)((0, n._)({}, e.settings), {
                            disabledForm: r,
                          }),
                        })
                      : e
                  ),
                }),
              }));
            },
            onBulkAddToWorkspace: (t) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: e.workspace.flows.filter((e) => !t.includes(e.id)),
                }),
              }));
            },
            onBulkDelete: (t) => {
              e((e) => ({
                workspace: (0, i._)((0, n._)({}, e.workspace), {
                  flows: e.workspace.flows.filter((e) => !t.includes(e.id)),
                }),
                starred: (0, i._)((0, n._)({}, e.starred), {
                  flows: e.starred.flows.filter((e) => !t.includes(e.id)),
                }),
                recents: (0, i._)((0, n._)({}, e.recents), {
                  flows: e.recents.flows.filter((e) => !t.includes(e.id)),
                }),
              }));
            },
          });
        },
        p = (e) =>
          (0, l.U)(function () {
            for (var t = arguments.length, r = Array(t), o = 0; o < t; o++)
              r[o] = arguments[o];
            return (0, n._)({}, d(e)(...r), h(e)(...r));
          });
      var g = r(704578);
      let m = () => {
        let { request: e } = (0, g.OR)("/v1/admin/sessionCounts");
        return e;
      };
      var _ = r(992876),
        v = r(462452);
      let k = () => {
          let e = D((e) => e.setStarredFlows);
          return {
            refreshStarredFlows: (0, s.useCallback)(async () => {
              try {
                let t = await (0, v.WY)("/admin/flows/starred", "GET");
                e({ flows: t.starredFlows, isLoading: !1, didLoad: !0 });
              } catch (t) {
                e({ isLoading: !1, didLoad: !0 });
              }
            }, [e]),
          };
        },
        b = () => {
          let e = D((e) => e.setRecentFlows);
          return {
            refreshRecentFlows: (0, s.useCallback)(
              async (t) => {
                try {
                  let r = await (0, v.WY)(
                    "/admin/flows/recent?limit=".concat(t),
                    "GET"
                  );
                  e({ flows: r.recentFlows, isLoading: !1, didLoad: !0 });
                } catch (t) {
                  e({ isLoading: !1, didLoad: !0 });
                }
              },
              [e]
            ),
          };
        };
      var C = r(16480);
      let x = () => {
        let e = D((e) => e.setSchedulingMetadata);
        return {
          refreshSchedulingMetadata: (0, s.useCallback)(
            async (t) => {
              if (t) {
                e({ loadingSchedulingMetadata: !0 });
                try {
                  let r = await (0, v.WY)("/admin/flows/scheduling?".concat(t));
                  r.schedulingMetadata &&
                    e({
                      schedulingMetadata: r.schedulingMetadata,
                      loadingSchedulingMetadata: !1,
                    });
                } catch (t) {
                  e({ loadingSchedulingMetadata: !1 });
                }
              }
            },
            [e]
          ),
        };
      };
      var S = () => {
        let e = D((e) => e.workspaceFlowsLoaded),
          t = D((e) => e.workspaceFlowsNotFound),
          { refreshSchedulingMetadata: r } = x();
        return {
          refreshWorkspacesFlows: (0, s.useCallback)(
            async (o, a) => {
              try {
                let s = await (0, v.WY)(
                  "/workspaces/".concat(o).concat(a ? "?tab=scheduling" : ""),
                  "GET"
                );
                if ((null == s ? void 0 : s.flows) != null) {
                  e({ workspaceId: o, isSchedulingPage: a, flows: s.flows });
                  let t = s.flows.filter((e) => (0, C.b7)(e));
                  if (a && t.length > 0) {
                    let e = new URLSearchParams({
                      flows: t.map((e) => e.id).join(","),
                    });
                    r(e.toString());
                  }
                } else t();
              } catch (e) {
                t();
              }
            },
            [r, e, t]
          ),
        };
      };
      let y = () => {
          let e = D((e) => e.setLoading),
            { refreshWorkspacesFlows: t } = S(),
            { refreshStarredFlows: r } = k(),
            { refreshRecentFlows: o } = b(),
            a = O();
          return (0, s.useCallback)(
            (s) => {
              var n, l;
              let {
                  pageContainsWorkspaceFlows: i,
                  pageContainsStarredFlows: d,
                  pageContainsRecentFlows: u,
                } = (0, f.e)(s),
                w = s.isHomePage ? 6 : s.isRecentsPage ? 20 : 0,
                h = a.getState(),
                p = h.workspace.workspaceId,
                g = h.workspace.isSchedulingPage,
                m =
                  p ===
                    (null !== (n = s.workspaceId) && void 0 !== n
                      ? n
                      : c.HOME_WORKSPACE_ID) && g === s.isSchedulingPage,
                _ = h.starred.didLoad,
                v = h.recents.didLoad && h.recents.flows.length >= w,
                k = i && !m,
                b = d && !_,
                C = u && !v;
              e({
                loadingWorkspaceFlows: k,
                loadingStarredFlows: b,
                loadingRecentFlows: C,
              });
              let x = [];
              k &&
                x.push(
                  t(
                    null !== (l = s.workspaceId) && void 0 !== l
                      ? l
                      : c.HOME_WORKSPACE_ID,
                    s.isSchedulingPage
                  )
                ),
                b && x.push(r()),
                C && x.push(o(w)),
                Promise.all(x);
            },
            [e, t, r, o, a]
          );
        },
        F = () => {
          let e = (0, a.useRouter)(),
            t = O(),
            r = y(),
            o = (0, s.useRef)(!1);
          (0, s.useEffect)(() => {
            if (!o.current) {
              o.current = !0;
              let t = (0, f.Q)(e.asPath);
              t.isDashboard && r(t);
            }
          }, [e.asPath, r]);
          let n = (0, _.g)(),
            l = m();
          (0, s.useEffect)(() => {
            let r = async () => {
                let e = await l();
                t.setState({ sessionCounts: e });
              },
              o = (0, f.Q)(e.asPath);
            n && o.isDashboard && r();
          }, [n, l, t, e]);
        };
      var L = r(374959),
        P = r(757332),
        I = r(950609),
        R = r(382257);
      let W = () => {
        let e = (0, a.useRouter)(),
          t = D((e) => e.updateUrlStore),
          r = y(),
          o = (0, L.T)(),
          n = (0, R.AQ)((e) => e.clearCurrentZite),
          l = (0, s.useCallback)(
            (e) => {
              if (e.startsWith("/editor/zite/")) {
                n();
                return;
              }
              if (e.startsWith("/editor/")) {
                let t = e.split("/")[2];
                o((0, P.Di5)({})),
                  o((0, I.D7)({ stepId: void 0, flowPublicIdentifier: t }));
              }
            },
            [o, n]
          );
        (0, s.useEffect)(() => {
          let o = (e, o) => {
            let { shallow: a } = o,
              s = e.startsWith("/home") || e.startsWith("/new");
            if (a && s) {
              let o = (0, f.Q)(e);
              t(o), o.isDashboard && r(o);
            } else l(e);
          };
          return (
            e.events.on("routeChangeStart", o),
            () => {
              e.events.off("routeChangeStart", o);
            }
          );
        }, [e, l, t, r]);
      };
      var j = r(242185);
      let E = () => {
          let e = (0, a.useRouter)(),
            t = y(),
            r = (0, L.C)(j.tt),
            o = (0, L.T)();
          (0, s.useEffect)(() => {
            if (r) {
              let r = (0, f.Q)(e.asPath);
              r.isDashboard && t(r), o((0, j.cR)({ shouldRefresh: !1 }));
            }
          }, [r, o, t, e]);
        },
        M = (0, s.createContext)(void 0),
        N = (e) => {
          let { children: t, serverPathname: r } = e,
            n = (0, a.useRouter)(),
            l = n.isReady ? n.asPath : r,
            i = (0, f.Q)(l),
            d = (0, s.useRef)(null);
          return (
            null === d.current && (d.current = p(i)),
            (0, o.jsx)(M.Provider, {
              value: d.current,
              children: (0, o.jsx)(T, { children: t }),
            })
          );
        },
        T = (e) => {
          let { children: t } = e;
          return F(), W(), E(), (0, o.jsx)(o.Fragment, { children: t });
        };
      function O() {
        let e = (0, s.useContext)(M);
        if (!e)
          throw Error(
            "useHomePageStore must be used within a HomePageStoreProvider"
          );
        return e;
      }
      let D = (e) => {
          let t = O();
          return (0, l.o)(t, e);
        },
        H = (0, l.U)(() => ({})),
        A = (e) => {
          let t = (0, s.useContext)(M);
          return (0, l.o)(t || H, t ? e : () => void 0);
        };
    },
    57217: function (e, t, r) {
      r.d(t, {
        Q: function () {
          return s;
        },
        e: function () {
          return n;
        },
      });
      var o = r(734100),
        a = r(917888);
      let s = (e) => {
          let t, r, o, s;
          let [n, i] = e.split("?"),
            d = n.split("/").filter(Boolean),
            c = d.includes("new"),
            u = d.includes("referrals"),
            w = "home" === d[0] && "settings" !== d[1],
            f = "home" === d[0] && "settings" === d[1],
            h = "new" === d[0],
            p = n.split("/").filter(Boolean),
            g = "choose",
            m = l(p),
            _ = m.workspaceId,
            v = m.workspaceSlug;
          if (!h) {
            let e = p[1];
            s = a.YH.includes(e) ? e : "forms";
          }
          if (c) {
            h && ((_ = void 0), (v = void 0));
            let e = p.slice(p.indexOf("new") + 1);
            [g = "scheduling" === s ? "scheduling" : "choose", o, t, r] = e;
          }
          let k = w && ("forms" === s || "zite" === s) && void 0 === _,
            b = w && "starred" === s,
            C = w && "recents" === s,
            x = w && "scheduling" === s;
          return {
            newFlowModalOpen: c,
            referralModalOpen: u,
            workspaceId: _,
            workspaceSlug: v,
            homePageTab: s,
            isOnboarding: h,
            newFlowStage: g,
            selectedServiceType: t,
            selectedServiceId: r,
            selectedTheme: o,
            isDashboard: w,
            isHomePage: k,
            isStarredPage: b,
            isRecentsPage: C,
            isSchedulingPage: x,
            isSettings: f,
          };
        },
        n = (e) =>
          e.isDashboard
            ? {
                pageContainsWorkspaceFlows: !e.isRecentsPage,
                pageContainsStarredFlows: e.isHomePage || e.isStarredPage,
                pageContainsRecentFlows: e.isHomePage || e.isRecentsPage,
              }
            : {
                pageContainsWorkspaceFlows: !1,
                pageContainsStarredFlows: !1,
                pageContainsRecentFlows: !1,
              },
        l = (e) => {
          let t, r, o;
          let s = e[1];
          return (
            (t = a.YH.includes(s) ? e[2] : s) &&
              i(t) &&
              ((r = t), (o = Number(t.split("-")[0]))),
            { workspaceSlug: r, workspaceId: o }
          );
        },
        i = (e) => {
          let t = e.split("-")[0];
          return (0, o.isNumeric)(t);
        };
    },
    917888: function (e, t, r) {
      r.d(t, {
        YH: function () {
          return o;
        },
        aP: function () {
          return a;
        },
        sG: function () {
          return s;
        },
      });
      let o = [
          "forms",
          "scheduling",
          "starred",
          "recents",
          "workflows",
          "payments",
          "pdf",
          "zite",
          "tables",
        ],
        a = [
          "Created date",
          "Last viewed",
          "Alphabetical",
          "Last edited",
          "Submission count",
          "Unread",
        ],
        s = "__fillout_homepage_sorting";
    },
    771066: function (e, t, r) {
      var o = r(835477),
        a = r(805010),
        s = r(232),
        n = r(824246),
        l = r(719356),
        i = r(140823),
        d = r(577844),
        c = r(727124),
        u = r.n(c),
        w = r(478113),
        f = r(871866),
        h = r.n(f),
        p = r(905362),
        g = r(458835),
        m = r(827378);
      let _ = (e) =>
          (0, n.jsx)(
            l.c.Input,
            (0, a._)((0, o._)({}, e), {
              inputClassName:
                "outline-none border-none shadow-none focus:ring-transparent",
            })
          ),
        v = (e) => (t) =>
          (0, n.jsx)("button", {
            onClick: t.clearValue,
            "aria-label": "Clear ".concat(e || ""),
            children: (0, n.jsx)(l.c.ClearIndicator, (0, o._)({}, t)),
          }),
        { Option: k, ValueContainer: b } = l.c,
        C = (e) =>
          (0, n.jsx)(
            k,
            (0, a._)((0, o._)({}, e), {
              children: (0, n.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-icon-option",
                children: [
                  e.data.Icon && (0, n.jsx)("div", { children: e.data.Icon }),
                  (0, n.jsxs)("div", {
                    children: [
                      e.data.label,
                      e.data.description &&
                        (0, n.jsxs)("span", {
                          className: "text-sm opacity-70 ml-2",
                          children: ["(", e.data.description, ")"],
                        }),
                    ],
                  }),
                ],
              }),
            })
          ),
        x = (e) =>
          (0, n.jsx)(
            k,
            (0, a._)((0, o._)({}, e), {
              children: (0, n.jsxs)("div", {
                className: "flex flex-col",
                children: [
                  (0, n.jsx)("div", {
                    className: "text-gray-800",
                    children: e.data.label,
                  }),
                  (0, n.jsx)("div", {
                    className: "text-xs text-gray-500",
                    children: e.data.caption,
                  }),
                ],
              }),
            })
          ),
        S = (e) => (t) => {
          var r,
            { children: l } = t,
            i = (0, s._)(t, ["children"]);
          let { getValue: d } = i,
            c = null === (r = d()) || void 0 === r ? void 0 : r[0];
          return (0, n.jsx)(
            b,
            (0, a._)((0, o._)({ className: "!inline-block" }, i), {
              children: (0, n.jsxs)("div", {
                className: "flex flex-row items-center",
                "data-cy": "select-value-container",
                children: [
                  (null == c ? void 0 : c.Icon) &&
                    (0, n.jsx)("div", { className: "", children: c.Icon }),
                  e
                    ? (0, n.jsx)(w.Z, {
                        title: e,
                        mouseEnterDelay: 0.5,
                        disableInlineBlock: !0,
                        className: "flex items-center w-full",
                        innerClassName: "flex w-full contents",
                        children: l,
                      })
                    : (0, n.jsx)(n.Fragment, { children: l }),
                  (null == c ? void 0 : c.description) &&
                    (0, n.jsxs)("div", {
                      className:
                        "text-sm text-gray-400 flex-shrink flex-grow-0 ml-2 truncate",
                      children: ["(", c.description, ")"],
                    }),
                ],
              }),
            })
          );
        },
        y = (e) =>
          (0, n.jsx)(
            l.c.SingleValue,
            (0, a._)((0, o._)({}, e), {
              children: (0, n.jsx)("div", {
                className: "truncate",
                children: e.data.label,
              }),
            })
          );
      t.Z = (e) => {
        var t;
        let {
            activeTheme: r,
            primaryColorOverride: s,
            slim: l,
            rounded: c,
            roundedFull: w,
            focusedBackgroundColor: f,
            autoSelectFirstOption: k,
            options: b,
            isClearable: F,
            onChange: L,
            value: P,
            optionsWithCaptions: I,
          } = e,
          R = (null == r ? void 0 : r.inputStyle) === "underline";
        return (
          (0, m.useEffect)(() => {
            k && !F && !P && b && b.length > 0 && L(b[0], "auto-select");
          }, [k, b, L, P, F]),
          (0, n.jsx)(
            i.ZP,
            (0, a._)((0, o._)({ isLoading: e.loading }, e), {
              "aria-label": e.ariaLabel,
              "aria-describedby": e.ariaDescribedBy,
              placeholder:
                "object" == typeof e.placeholder
                  ? JSON.stringify(e.placeholder)
                  : e.placeholder,
              menuPortalTarget: e.inModal ? document.body : void 0,
              onChange: e.onChange,
              components: (0, o._)(
                { Input: _, ClearIndicator: v(e.ariaLabel), Option: I ? x : C },
                e.showIconInValueContainer && {
                  ValueContainer: S(e.showOnHover),
                  SingleValue: y,
                },
                e.components
              ),
              filterOption: e.filterOption
                ? e.filterOption
                : e.matchFromStart
                ? (0, d.c)({ matchFrom: "start" })
                : void 0,
              menuPlacement:
                null !== (t = e.menuPlacement) && void 0 !== t ? t : "auto",
              styles: {
                menu: (t) =>
                  (0, o._)(
                    (0, a._)((0, o._)({}, t), { zIndex: 9999999999 }),
                    r && {
                      backgroundColor: r.questionsBackgroundColorNoOpacity,
                      borderColor: r.borderColor,
                      borderWidth: 1,
                    },
                    e.width && { width: e.width },
                    e.menuWidth && { width: e.menuWidth }
                  ),
                menuPortal: (e) =>
                  (0, a._)((0, o._)({}, e), { zIndex: 9999999998 }),
                singleValue: (t) => {
                  var r;
                  return (0, a._)((0, o._)({}, t), {
                    color:
                      (null === (r = e.activeTheme) || void 0 === r
                        ? void 0
                        : r.answersColor) || h().gray[700],
                  });
                },
                clearIndicator: (t, a) =>
                  (0, o._)(
                    {},
                    t,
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
                input: (e, t) =>
                  (0, o._)(
                    {},
                    e,
                    r && { color: r.answersColor },
                    l && { marginTop: 0, marginBottom: 0 }
                  ),
                placeholder: (e) =>
                  (0, a._)(
                    (0, o._)({}, e, r && { color: r.mediumFadedAnswersColor }),
                    {
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                    }
                  ),
                dropdownIndicator: (e, t) =>
                  (0, o._)(
                    {},
                    e,
                    r && {
                      color: r.borderColor,
                      "&:hover": { color: r.slightlyFadedAnswersColor },
                    },
                    l && { paddingTop: 0, paddingBottom: 0 }
                  ),
                control: (t, r) => {
                  var s, n, i, d;
                  let { isFocused: u } = r,
                    f = u
                      ? null === (s = e.activeTheme) || void 0 === s
                        ? void 0
                        : s.focusColor
                      : null === (n = e.activeTheme) || void 0 === n
                      ? void 0
                      : n.borderColor,
                    p = u
                      ? null === (i = e.activeTheme) || void 0 === i
                        ? void 0
                        : i.focusColor
                      : null === (d = e.activeTheme) || void 0 === d
                      ? void 0
                      : d.borderColor;
                  return (0, o._)(
                    (0, a._)(
                      (0, o._)(
                        (0, a._)((0, o._)({}, t), {
                          borderColor: f || h().gray[300],
                          color: "white",
                          background: e.backgroundColor || "white",
                        }),
                        e.controlStyles || {}
                      ),
                      { "&:hover": { borderColor: p || h().gray[300] } }
                    ),
                    l && { minHeight: 34 },
                    c && { borderRadius: "0.375rem" },
                    R && {
                      borderTop: "none !important",
                      borderLeft: "none !important",
                      borderRight: "none !important",
                      outline: "none !important",
                      borderRadius: 0,
                      boxShadow: "none !important",
                      borderWidth: u ? 2 : 1,
                    },
                    w && { borderRadius: "9999px" },
                    void 0 !== e.minWidth && { width: e.minWidth },
                    void 0 !== e.maxWidth && { maxWidth: e.maxWidth },
                    e.width && { width: e.width }
                  );
                },
                menuList: (e) =>
                  (0, o._)(
                    {},
                    e,
                    (0, g.zd)() && {
                      maxHeight: Math.min(window.innerHeight / 3, 300),
                    }
                  ),
                multiValue: (e, t) =>
                  (0, o._)(
                    {},
                    e,
                    r && { backgroundColor: s || r.primaryColor }
                  ),
                multiValueLabel: (e, t) =>
                  (0, o._)(
                    {},
                    e,
                    r && { color: (0, p.nD)(s || r.primaryColor) }
                  ),
                indicatorSeparator: (e, t) =>
                  (0, o._)(
                    {},
                    e,
                    r && { backgroundColor: r.extremelyFadedAnswersColor }
                  ),
                noOptionsMessage: (e, t) =>
                  (0, o._)({}, e, r && { color: r.questionsColor }),
                option: (e, t) => {
                  let {
                    data: s,
                    isDisabled: n,
                    isFocused: l,
                    isSelected: i,
                  } = t;
                  if (!r) return e;
                  let d = f || u()(r.answersColor).fade(0.8).hsl().string();
                  return (0, a._)((0, o._)({}, e), {
                    backgroundColor: l ? d : r.inputBackgroundColor,
                    color: r.answersColor,
                  });
                },
                valueContainer: (e) =>
                  (0, o._)({}, e, l && { paddingTop: 0, paddingBottom: 0 }),
                container: (e) => (0, o._)({}, e, l && { display: "flex" }),
              },
              theme: (t) => {
                var r;
                return (0, a._)((0, o._)({}, t), {
                  borderRadius: 3,
                  colors: (0, a._)((0, o._)({}, t.colors), {
                    primary:
                      (null === (r = e.activeTheme) || void 0 === r
                        ? void 0
                        : r.focusColor) || h().blue[500],
                  }),
                });
              },
            })
          )
        );
      };
    },
    16480: function (e, t, r) {
      r.d(t, {
        UR: function () {
          return l;
        },
        b7: function () {
          return n;
        },
        qW: function () {
          return s;
        },
      });
      var o = r(827378),
        a = r(396409);
      let s = (e, t) => {
          let [r, s] = (0, o.useState)(),
            n = new URLSearchParams();
          e && n.set("includeZite", "true"), t && n.set("type", t);
          let { loading: l, request: i } = (0, a.Q)(
              "/admin/flows?".concat(n.toString()),
              "GET"
            ),
            d = (0, o.useCallback)(async () => {
              let e = await i();
              e && s(e.flows);
            }, [i]);
          return (
            (0, o.useEffect)(() => {
              d();
            }, [d]),
            { loadingFlows: l, flows: r, refresh: d }
          );
        },
        n = (e) =>
          !!e &&
          (("scheduling" === e.type && e.tags.includes("scheduling")) ||
            (1 === e.tags.length && e.tags.includes("scheduling"))),
        l = (e, t) => {
          let [r, s] = (0, o.useState)(),
            n = new URLSearchParams();
          t && n.set("type", t);
          let {
              loading: l,
              request: i,
              error: d,
            } = (0, a.Q)(
              "/admin/flows/flow/".concat(e, "?").concat(n.toString()),
              "GET"
            ),
            c = (0, o.useCallback)(async () => {
              let e = await i();
              e && s(e.flow);
            }, [i]);
          return (
            (0, o.useEffect)(() => {
              c();
            }, [c]),
            { loadingFlow: l, flow: r, refresh: c, error: d }
          );
        };
    },
    517968: function (e, t, r) {
      r.d(t, {
        X: function () {
          return o.Z;
        },
      });
      var o = r(465922);
    },
  },
]);
