"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [50867],
  {
    344368: function (e, t, n) {
      n.d(t, {
        CH: function () {
          return c;
        },
        EP: function () {
          return S;
        },
        W0: function () {
          return l;
        },
        q0: function () {
          return d;
        },
        vC: function () {
          return u;
        },
      });
      var i = n(661748),
        o = n(64043),
        a = n(116205);
      let s = (e) => {
          if (!e) return "";
          try {
            let t = (0, a.dF)(e),
              n = "rgba(".concat(t.join(", "), ")");
            return (0, a.NC)(n);
          } catch (t) {
            return console.error("Invalid color format:", e), "";
          }
        },
        r = (e, t) =>
          ({
            none: "none",
            "2xs": "0 0 0 1px ".concat(t || "rgba(0, 0, 0, 0.05)"),
            xs: "0 1px 2px 0 ".concat(t || "rgba(0, 0, 0, 0.05)"),
            sm: "0 1px 3px 0 "
              .concat(t || "rgba(0, 0, 0, 0.1)", ", 0 1px 2px -1px ")
              .concat(t || "rgba(0, 0, 0, 0.1)"),
            md: "0 4px 6px -1px "
              .concat(t || "rgba(0, 0, 0, 0.1)", ", 0 2px 4px -2px ")
              .concat(t || "rgba(0, 0, 0, 0.1)"),
            lg: "0 10px 15px -3px "
              .concat(t || "rgba(0, 0, 0, 0.1)", ", 0 4px 6px -4px ")
              .concat(t || "rgba(0, 0, 0, 0.1)"),
            xl: "0 20px 25px -5px "
              .concat(t || "rgba(0, 0, 0, 0.1)", ", 0 8px 10px -6px ")
              .concat(t || "rgba(0, 0, 0, 0.1)"),
            "2xl": "0 25px 50px -12px ".concat(t || "rgba(0, 0, 0, 0.25)"),
            shadow: "0 1px 3px 0 "
              .concat(t || "rgba(0, 0, 0, 0.1)", ", 0 1px 2px -1px ")
              .concat(t || "rgba(0, 0, 0, 0.1)"),
          }[e]),
        l = {
          0: 0,
          1: 4,
          2: 8,
          3: 12,
          4: 16,
          5: 20,
          6: 24,
          8: 32,
          10: 40,
          12: 48,
          16: 64,
          20: 80,
          24: 96,
          32: 128,
        },
        d = {
          none: 0,
          sm: 2,
          DEFAULT: 4,
          md: 6,
          lg: 8,
          xl: 12,
          "2xl": 16,
          "3xl": 24,
          full: 9999,
        },
        u = [
          { value: "100", label: "Thin", className: "font-thin" },
          { value: "200", label: "Extra Light", className: "font-extralight" },
          { value: "300", label: "Light", className: "font-light" },
          { value: "400", label: "Regular", className: "font-normal" },
          { value: "500", label: "Medium", className: "font-medium" },
          { value: "600", label: "Semi Bold", className: "font-semibold" },
          { value: "700", label: "Bold", className: "font-bold" },
          { value: "800", label: "Extra Bold", className: "font-extrabold" },
          { value: "900", label: "Black", className: "font-black" },
        ],
        c = {
          12: "xs",
          14: "sm",
          16: "base",
          18: "lg",
          20: "xl",
          24: "2xl",
          30: "3xl",
          36: "4xl",
          48: "5xl",
          60: "6xl",
          72: "7xl",
          96: "8xl",
          128: "9xl",
        },
        g = {
          12: 1.625,
          14: 1.428,
          16: 1.5,
          18: 1.555,
          20: 1.5,
          24: 1.333,
          30: 1.2,
          36: 1,
          48: 1,
          60: 1,
          72: 1,
          96: 1,
          128: 1,
        },
        p = ["italic", "underline", "strikethrough"];
      function m(e, t) {
        let n = Object.keys(l).find((e) => l[e] === t);
        return n
          ? "".concat(e, "-").concat(n)
          : "".concat(e, "-[").concat(t, "px]");
      }
      function f(e, t) {
        let n = Object.keys(d).find((e) => d[e] === t);
        return n
          ? "".concat(e).concat("DEFAULT" !== n ? "-".concat(n) : "")
          : "".concat(e, "-[").concat(t, "px]");
      }
      function h(e, t, n) {
        void 0 !== n && (e[t] = n);
      }
      let v = (e) =>
        e.replace(/\bshadow-\[[^\]]+\]|\bshadow-[a-zA-Z]+-\d{3}/g, "").trim();
      function S(e, t, n) {
        var a, l, d, S;
        let {
            margin: b,
            padding: x,
            fontWeight: w,
            textAlign: I,
            modifiers: L,
            fontSize: _,
            textColor: T,
            backgroundColor: E,
            rounding: M,
            shadowColor: A,
            shadowSize: y,
          } = e,
          O = {};
        if ((void 0 !== w && (O.fontWeight = w), L)) {
          for (let e of L)
            switch (e) {
              case "italic":
                O.fontStyle = "italic";
                break;
              case "underline":
                O.textDecoration = "underline";
                break;
              case "strikethrough":
                O.textDecoration = "line-through";
            }
          L.find((e) => "underline" === e || "strikethrough" === e) ||
            (O.textDecoration = "none"),
            L.includes("italic") || (O.fontStyle = "normal");
        }
        if (
          (I && (O.textAlign = I),
          _ &&
            ((O.fontSize = "".concat(_, "px")),
            (O.lineHeight = "".concat(g[_]))),
          T && (O.color = T),
          y)
        ) {
          let e = r(y, "default" === A ? void 0 : A);
          e && (O.boxShadow = e);
        }
        E && (O.backgroundColor = E);
        let C = [];
        if (
          (x &&
            (h(O, "paddingLeft", x.left),
            h(O, "paddingRight", x.right),
            h(O, "paddingBottom", x.bottom),
            h(O, "paddingTop", x.top),
            x.left && x.left === x.right
              ? C.push(m("px", x.left))
              : (x.left && C.push(m("pl", x.left)),
                x.right && C.push(m("pr", x.right))),
            x.top && x.top === x.bottom
              ? C.push(m("py", x.top))
              : (x.top && C.push(m("pt", x.top)),
                x.bottom && C.push(m("pb", x.bottom)))),
          b &&
            (h(O, "marginLeft", b.left),
            h(O, "marginRight", b.right),
            h(O, "marginBottom", b.bottom),
            h(O, "marginTop", b.top),
            b.left && b.left === b.right
              ? C.push(m("mx", b.left))
              : (b.left && C.push(m("ml", b.left)),
                b.right && C.push(m("mr", b.right))),
            b.top && b.top === b.bottom
              ? C.push(m("my", b.top))
              : (b.top && C.push(m("mt", b.top)),
                b.bottom && C.push(m("mb", b.bottom)))),
          M)
        ) {
          let e =
            M.topLeft === M.topRight &&
            M.topRight === M.bottomLeft &&
            M.bottomLeft === M.bottomRight;
          if (
            (h(O, "borderTopLeftRadius", M.topLeft),
            h(O, "borderTopRightRadius", M.topRight),
            h(O, "borderBottomLeftRadius", M.bottomLeft),
            h(O, "borderBottomRightRadius", M.bottomRight),
            e)
          )
            void 0 !== M.topLeft && C.push(f("rounded", M.topLeft || 0));
          else {
            let e = M.topLeft === M.bottomLeft,
              t = M.topRight === M.bottomRight,
              n = M.bottomLeft === M.bottomRight,
              i = M.topLeft === M.topRight;
            i && void 0 !== M.topLeft && C.push(f("rounded-t", M.topLeft)),
              n &&
                void 0 !== M.bottomLeft &&
                C.push(f("rounded-b", M.bottomLeft)),
              e && void 0 !== M.topLeft && C.push(f("rounded-l", M.topLeft)),
              t && void 0 !== M.topRight && C.push(f("rounded-r", M.topRight)),
              i ||
                (e ||
                  void 0 === M.topLeft ||
                  C.push(f("rounded-tl", M.topLeft)),
                t ||
                  void 0 === M.topRight ||
                  C.push(f("rounded-tr", M.topRight))),
              n ||
                (e ||
                  void 0 === M.bottomLeft ||
                  C.push(f("rounded-bl", M.bottomLeft)),
                t ||
                  void 0 === M.bottomRight ||
                  C.push(f("rounded-br", M.bottomRight)));
          }
        }
        if (w) {
          let e = u.find((e) => e.value === w);
          e && C.push(e.className);
        }
        if (L)
          for (let e of L)
            switch (e) {
              case "italic":
                C.push("italic");
                break;
              case "underline":
                C.push("underline");
                break;
              case "strikethrough":
                C.push("strikethrough");
            }
        if (
          (I && C.push("text-".concat(I)), _ && C.push("text-".concat(c[_])), T)
        ) {
          let e = s(T);
          e && C.push("text-[".concat(e, "]"));
        }
        if (
          (y && C.push("shadow-".concat(y)),
          A && "default" !== A && C.push("shadow-[".concat(s(A), "]")),
          E)
        ) {
          let e = s(E);
          e && C.push("bg-[".concat(e, "]"));
        }
        let R = t;
        if (("default" === A && R && (R = v(R)), L)) {
          let e = (e, t) => !L.includes(e) && t.includes(e);
          R =
            null == t
              ? void 0
              : t
                  .split(" ")
                  .filter((t) => !p.find((n) => e(n, t)))
                  .join(" ");
        }
        let k = (null == n ? void 0 : n.editable)
          ? e.textContent || (null == n ? void 0 : n.textContent)
          : void 0;
        return (
          (null == n ? void 0 : n.editable) &&
            (null == k ? void 0 : k.includes("\n")) &&
            (C.push("whitespace-pre-wrap"), (O.whiteSpace = "pre-wrap")),
          {
            textContent: k,
            className: (0, i.cn)(R, ...C),
            style: (null == n ? void 0 : n.cssText) + (0, o.i)(O),
            href:
              null !== (l = e.href) && void 0 !== l
                ? l
                : null == n
                ? void 0
                : n.href,
            src: (
              null == n
                ? void 0
                : null === (a = n.childInfo) || void 0 === a
                ? void 0
                : a.isImgWithStringSrc
            )
              ? null !== (d = e.src) && void 0 !== d
                ? d
                : n.src
              : void 0,
            lucideIcon:
              null !== (S = e.lucideIcon) && void 0 !== S
                ? S
                : null == n
                ? void 0
                : n.lucideIcon,
          }
        );
      }
    },
    47143: function (e, t, n) {
      var i = n(824246),
        o = n(963152),
        a = n(569363),
        s = n(877814);
      t.Z = (e) => {
        let {
          checked: t,
          onChange: n,
          loading: r,
          style: l,
          disabled: d,
          className: u,
          theme: c,
          size: g = "normal",
          loadingClassName: p,
        } = e;
        return r
          ? (0, i.jsx)(s.Z, { size: "small", className: p })
          : (0, i.jsxs)(o.r, {
              checked: t,
              disabled: d,
              onChange: n,
              className: (0, a.A)(
                t &&
                  ("green" === c
                    ? "bg-green-500"
                    : "pink" === c
                    ? "bg-pink-500"
                    : "black" === c
                    ? "bg-black"
                    : "bg-blue-500"),
                !t && "bg-gray-400",
                "relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                "small" === g
                  ? "h-3 w-6"
                  : "medium" === g
                  ? "h-4 w-8"
                  : "h-5 w-9",
                u
              ),
              style: l,
              children: [
                (0, i.jsx)("span", {
                  className: "sr-only",
                  children: "Use setting",
                }),
                (0, i.jsx)("span", {
                  "aria-hidden": "true",
                  className: (0, a.A)(
                    t
                      ? "small" === g
                        ? "translate-x-3"
                        : "translate-x-4"
                      : "translate-x-0",
                    "pointer-events-none inline-block transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                    "small" === g
                      ? "h-2 w-2"
                      : "medium" === g
                      ? "h-3 w-3"
                      : "h-4 w-4"
                  ),
                }),
              ],
            });
      };
    },
    382257: function (e, t, n) {
      n.d(t, {
        $S: function () {
          return W;
        },
        $o: function () {
          return ey;
        },
        AN: function () {
          return eP;
        },
        AQ: function () {
          return y;
        },
        A_: function () {
          return eS;
        },
        Bz: function () {
          return em;
        },
        Cf: function () {
          return ee;
        },
        DG: function () {
          return P;
        },
        Dg: function () {
          return C;
        },
        E8: function () {
          return B;
        },
        Fx: function () {
          return ef;
        },
        HA: function () {
          return eo;
        },
        JE: function () {
          return eE;
        },
        KJ: function () {
          return eu;
        },
        Kd: function () {
          return H;
        },
        Kj: function () {
          return ea;
        },
        N1: function () {
          return ev;
        },
        No: function () {
          return es;
        },
        OK: function () {
          return eN;
        },
        Pn: function () {
          return X;
        },
        Qr: function () {
          return ex;
        },
        R1: function () {
          return F;
        },
        SQ: function () {
          return eI;
        },
        T9: function () {
          return en;
        },
        TJ: function () {
          return eL;
        },
        UV: function () {
          return O;
        },
        VK: function () {
          return J;
        },
        VZ: function () {
          return ep;
        },
        Wu: function () {
          return eg;
        },
        YB: function () {
          return D;
        },
        ZG: function () {
          return eJ;
        },
        aL: function () {
          return N;
        },
        aO: function () {
          return eH;
        },
        bX: function () {
          return q;
        },
        bf: function () {
          return eW;
        },
        cE: function () {
          return $;
        },
        cH: function () {
          return eR;
        },
        d0: function () {
          return G;
        },
        dD: function () {
          return et;
        },
        dX: function () {
          return V;
        },
        e7: function () {
          return U;
        },
        ei: function () {
          return er;
        },
        f5: function () {
          return ew;
        },
        f9: function () {
          return eK;
        },
        fJ: function () {
          return eF;
        },
        ft: function () {
          return K;
        },
        g6: function () {
          return ez;
        },
        gA: function () {
          return Z;
        },
        gR: function () {
          return eO;
        },
        he: function () {
          return ei;
        },
        iu: function () {
          return eT;
        },
        l_: function () {
          return e_;
        },
        m0: function () {
          return Q;
        },
        mA: function () {
          return eX;
        },
        oK: function () {
          return eB;
        },
        pb: function () {
          return eU;
        },
        ps: function () {
          return eh;
        },
        pz: function () {
          return ed;
        },
        rb: function () {
          return ek;
        },
        rx: function () {
          return eq;
        },
        s3: function () {
          return eC;
        },
        sU: function () {
          return eb;
        },
        sg: function () {
          return el;
        },
        u3: function () {
          return ej;
        },
        u9: function () {
          return eV;
        },
        uC: function () {
          return Y;
        },
        wD: function () {
          return z;
        },
        wu: function () {
          return eD;
        },
        xJ: function () {
          return k;
        },
        xP: function () {
          return R;
        },
        xt: function () {
          return ec;
        },
        yd: function () {
          return j;
        },
        zS: function () {
          return eZ;
        },
      });
      var i = n(835477),
        o = n(805010),
        a = n(232),
        s = n(734100),
        r = n(707934),
        l = n(345780),
        d = n(344368),
        u = n(719023),
        c = n(530454),
        g = n.n(c),
        p = n(90104),
        m = n.n(p),
        f = n(156141),
        h = n.n(f),
        v = n(588894),
        S = n(458835),
        b = n(462452),
        x = n(481307),
        w = n(590978),
        I = n(545028),
        L = n(550203);
      let _ = (0, r.getZiteActionPaginationLimit)({ isLocalDev: u.DL }),
        T = (e) => {
          if (e)
            return "".concat("__zite_pendingIntegrationsTemplate_").concat(e);
        },
        E = (e) => {
          if (!e) return;
          let t = T(e);
          if (!t) return;
          let n = (0, v.$o)(t);
          try {
            return n ? JSON.parse(n) : void 0;
          } catch (e) {
            return;
          }
        },
        M = (e) => (
          e.settings || (e.settings = (0, s.getInitialZiteSettings)()),
          e.settings.visibility ||
            (e.settings.visibility = (0,
            s.getInitialZiteSettings)().visibility),
          e
        ),
        A = {
          flow: void 0,
          ziteSnapshot: void 0,
          usersModalOpen: !1,
          mobileSandboxOpen: !1,
          actions: void 0,
          isDebugging: !1,
          shouldShowSandbox: !1,
          logs: [],
          flows: [],
          customDomains: [],
          accessLevelForFlowId: {},
          isChatScrolledToBottom: !0,
          isAnyMobileSandboxDialogOpen: !1,
          showMobileDeviceScreen: !1,
          isRenameFlowModalOpen: !1,
          likelyHasZiteTemplateChanges: !0,
          isAutoFixing: !1,
          undoPrimary: !1,
          selectiveEdits: {},
          sandboxOriginalElementStates: {},
          pendingIntegrationsTemplate: void 0,
          isRebuilding: !1,
          isFixingFatalError: !1,
          services: {
            isLoadingAllServiceMetadata: !1,
            servicesLoadingMetadata: {},
            metadata: void 0,
          },
          chatModeResponseStreaming: void 0,
          isVersionHistoryOpen: !1,
          versionHistoryActionId: void 0,
          shouldConfirmIntegrationSettings: !1,
          authThemeEdits: {},
          isAddLoginModalOpen: !1,
        },
        y = (0, L.F)((e, t) =>
          (0, o._)((0, i._)({}, A), {
            setFlow: (t) => e({ flow: M(t.flow) }),
            setUsersModalOpen: (t) => e({ usersModalOpen: t.open }),
            setFlowAndSnapshot: (t) => {
              let n = t.flow.publicIdentifier;
              e({
                flow: M(t.flow),
                ziteSnapshot: t.ziteSnapshot,
                sdk: t.sdk,
                integrationsSdk: t.integrationsSdk,
                usageToken: t.usageToken,
                flowAccessLevel: t.flowAccessLevel,
                customDomains: t.customDomains,
                pendingIntegrationsTemplate: E(n),
              });
            },
            setIsDebugging: (t) => e({ isDebugging: t }),
            setZites: (t) =>
              e({
                flows: t.flows,
                accessLevelForFlowId: t.accessLevelForFlowId,
              }),
            clearCurrentZite: () =>
              e({
                flow: void 0,
                ziteSnapshot: void 0,
                usageToken: void 0,
                actions: void 0,
                actionsPagination: void 0,
                sdk: void 0,
                integrationsSdk: void 0,
                flowAccessLevel: void 0,
                isDebugging: !1,
                selectedElement: void 0,
                focusChatInput: !1,
                selectiveEdits: {},
                editWithAiEnabled: !1,
                logs: [],
                shouldShowSandbox: !1,
                shouldAbortChatMessage: !0,
                pendingLoadingMessages: void 0,
                isThinking: !1,
                services: A.services,
                chatModeResponseStreaming: void 0,
                pendingIntegrationsTemplate: void 0,
              }),
            setLoadingStage: (t) => e({ loadingStage: t.stage }),
            setShouldContinueChat: (t) => e({ shouldContinueChat: t }),
            clearLogs: () => e({ logs: [] }),
            setLogs: (t) => e({ logs: t.logs }),
            addLog: (t) => e((e) => ({ logs: [...e.logs, t.log] })),
            setIsChatScrolledToBottom: (t) =>
              e({ isChatScrolledToBottom: t.scrolledToBottom }),
            setIsRebuilding: (t) => e({ isRebuilding: t.isRebuilding }),
            setSummarizingUserMessageId: (t) =>
              e({ summarizingUserMessageId: t.id }),
            appendToNonDevSummaryStream: (t) =>
              e((e) => ({
                nonDevSummaryStream: (e.nonDevSummaryStream || "") + t.text,
              })),
            setNonDevSummaryStream: (t) => e({ nonDevSummaryStream: t.text }),
            setPendingIntegration: (t) =>
              e({ pendingIntegration: t.integration }),
            updatePendingZiteIntegrationTemplate: (n) => {
              let { integrationId: o, integration: a } = n,
                s = t();
              if (!s.pendingIntegrationsTemplate) {
                var r;
                let t =
                  g()(
                    null === (r = s.ziteSnapshot) || void 0 === r
                      ? void 0
                      : r.template.integrations
                  ) || {};
                a ? (t[o] = a) : delete t[o],
                  e({ pendingIntegrationsTemplate: t });
                return;
              }
              let l = (0, i._)({}, s.pendingIntegrationsTemplate);
              a ? (l[o] = a) : delete l[o],
                e({ pendingIntegrationsTemplate: l });
            },
            setPendingIntegrationsTemplate: (t) =>
              e({ pendingIntegrationsTemplate: t.integrations }),
            updateZiteSettings: (n) => {
              let a = t();
              a.flow &&
                e({
                  flow: (0, o._)((0, i._)({}, a.flow), {
                    settings: n.settings,
                  }),
                });
            },
            updateIsOnboarding: (t) => e({ isOnboarding: t.isOnboarding }),
            setIsLoadingZiteSettings: (n) => {
              t().flow && e({ isSavingZiteSettings: n.saving });
            },
            setIntegrationConnectionScreen: (t) =>
              e({ integrationConnectionScreen: t.screen }),
            deleteFlow: (t) =>
              e((e) => ({
                flows: e.flows.filter(
                  (e) => e.publicIdentifier !== t.flowPublicIdentifier
                ),
              })),
            updateFlow: (n) => {
              let { newFlow: a, newSnapshotId: s } = n,
                r = t();
              e({
                flow: a,
                ziteSnapshot: r.ziteSnapshot
                  ? (0, o._)((0, i._)({}, r.ziteSnapshot), { id: s })
                  : void 0,
              });
            },
            setIsAddLoginModalOpen: (t) => e({ isAddLoginModalOpen: t }),
            renameFlow: (n) => {
              let a = t();
              a.flow &&
                e({
                  flow: (0, o._)((0, i._)({}, a.flow), { name: n.newName }),
                  flows: a.flows.map((e) => {
                    var t;
                    return e.publicIdentifier ===
                      (null === (t = a.flow) || void 0 === t
                        ? void 0
                        : t.publicIdentifier)
                      ? (0, o._)((0, i._)({}, e), { name: n.newName })
                      : e;
                  }),
                });
            },
            removeIntegration: (n) => {
              let a = t();
              if (!a.ziteSnapshot) return;
              let s = (0, i._)({}, a.ziteSnapshot.template.integrations);
              delete s[n.integrationId],
                e({
                  ziteSnapshot: (0, o._)((0, i._)({}, a.ziteSnapshot), {
                    template: (0, o._)((0, i._)({}, a.ziteSnapshot.template), {
                      integrations: s,
                    }),
                  }),
                });
            },
            setIsRenameFlowModalOpen: (t) =>
              e({ isRenameFlowModalOpen: t.isOpen }),
            setLikelyHasZiteTemplateChanges: (t) =>
              e({ likelyHasZiteTemplateChanges: t }),
            setShouldScrollToBottom: (t) =>
              e({ shouldScrollToBottom: t.scrollToBottom }),
            updateAction: (n) => {
              let i = t();
              i.actions &&
                e({
                  actions: i.actions.map((e) =>
                    e.id === n.actionId ? n.action : e
                  ),
                });
            },
            onAbortUpdateActions: () => {
              let n = t();
              if (!n.actions) return;
              let a = n.actions.filter(
                  (e) => "in_progress_assistant_message" !== e.type
                ),
                s = a.findLastIndex((e) => "user_message" === e.type);
              if (null == s || s < 0) {
                e({ actions: a });
                return;
              }
              let r = [...a];
              (r[s] = (0, o._)((0, i._)({}, r[s]), {
                errors: { type: "canceled", message: "User aborted request" },
              })),
                e({ actions: r });
            },
            updateActionPartial: (n) => {
              let o = t();
              o.actions &&
                e({
                  actions: o.actions.map((e) =>
                    e.id === n.actionId ? (0, i._)({}, e, n.action) : e
                  ),
                });
            },
            setCurrentPath: (t) => e({ currentPath: t.currentPath }),
            setCloneableTemplateId: (n) => {
              let a = t();
              a.flow &&
                e({
                  flow: (0, o._)((0, i._)({}, a.flow), {
                    cloneableTemplateId: n.cloneableTemplateId,
                  }),
                });
            },
            addAction: (n) => {
              var o;
              let { action: a, id: s, newSnapshot: r } = n,
                l = t();
              if (!l.flow || !l.ziteSnapshot) return;
              let d = [
                ...(l.actions || []),
                (0, i._)(
                  {
                    flowId: l.flow.id,
                    id:
                      s ||
                      "".concat(
                        (null === (o = l.actions) || void 0 === o
                          ? void 0
                          : o.length) || 0
                      ),
                    organizationId: l.flow.organizationId,
                    userId: l.flow.ownerUserId,
                    contentBlocks: void 0,
                  },
                  a
                ),
              ];
              e((0, i._)({ actions: d }, r ? { ziteSnapshot: r } : {}));
            },
            removeAction: (n) => {
              let i = t();
              i.actions &&
                e({ actions: i.actions.filter((e) => e.id !== n.id) });
            },
            clearFlows: () => e({ flows: [] }),
            doSetCustomSubdomain: (n) => {
              let a = t();
              a.flow &&
                e({
                  flow: (0, o._)((0, i._)({}, a.flow), {
                    customSubdomain: n.customSubdomain,
                  }),
                });
            },
            setLatestPaginatedActions: (n) => {
              var a;
              let s;
              let r = t();
              r.flow &&
                (null === (a = r.actionsPagination) ||
                  void 0 === a ||
                  a.hasMore,
                n.actions.length < _ || (s = { hasMore: !0 }),
                e(
                  (0, o._)(
                    (0, i._)(
                      { actions: [...n.actions] },
                      n.ziteSnapshot && { ziteSnapshot: n.ziteSnapshot }
                    ),
                    { actionsPagination: s }
                  )
                ));
            },
            setIsAutoFixing: (t) => e({ isAutoFixing: t }),
            setPendingSchemaSuggestion: (t) =>
              e({ pendingSchemaSuggestion: t.suggestion }),
            setUndoPrimary: (t) => e({ undoPrimary: t }),
            optimisticallySetFlowStarred: (n) => {
              e({
                flows: t().flows.map((e) =>
                  e.publicIdentifier === n.id
                    ? (0, o._)((0, i._)({}, e), { isStarred: n.isStarred })
                    : e
                ),
              });
            },
            setSelectedElement: (t) =>
              e({ selectedElement: t.selectedElement }),
            setFocusChatInput: (t) => e({ focusChatInput: t }),
            setShouldHighlightChatInput: (t) =>
              e({ shouldHighlightChatInput: t }),
            setChatInputText: (t) => e({ chatInputText: t }),
            discardSelectiveEdits: () => {
              let n = t();
              e({
                elementEditsToDiscard: Object.keys(n.selectiveEdits).map(
                  (e) => {
                    let t = n.sandboxOriginalElementStates[e];
                    return { id: e, elementState: t };
                  }
                ),
                selectiveEdits: {},
                editWithAiEnabled: !1,
              });
            },
            discardThemeEdits: () => {
              t(), e({ authThemeEdits: {} });
            },
            updateAuthThemeEdits: (n) => {
              let o = t();
              e({ authThemeEdits: (0, i._)({}, o.authThemeEdits, n) });
            },
            restoreInlineStyles: () => {
              let n = t();
              e({
                inlineStylesToRestore: Object.keys(
                  n.sandboxOriginalElementStates
                ).map((e) => {
                  let t = n.sandboxOriginalElementStates[e];
                  return { id: e, originalInlineStyles: t.cssText };
                }),
                selectiveEdits: {},
                editWithAiEnabled: !1,
              });
            },
            updateSandboxElementState: (n) => {
              let a = t();
              e({
                sandboxOriginalElementStates: (0, o._)(
                  (0, i._)({}, a.sandboxOriginalElementStates),
                  { [n.id]: n.elementState }
                ),
              });
            },
            updateSelectiveEdit: (n) => {
              let { id: s } = n,
                r = (0, a._)(n, ["id"]),
                l = t();
              h()(l.selectiveEdits[s], r) ||
                e({
                  selectiveEdits: (0, o._)((0, i._)({}, l.selectiveEdits), {
                    [s]: r,
                  }),
                });
            },
            clearSandboxOriginalElementStates: () =>
              e({ sandboxOriginalElementStates: {} }),
            setEditWithAiEnabled: (t) => e({ editWithAiEnabled: t }),
            setElementEditsToDiscard: (t) => e({ elementEditsToDiscard: t }),
            setShouldAbortChatMessage: (t) => e({ shouldAbortChatMessage: t }),
            setDidFailAutoFix: (t) => e({ didFailAutoFix: t }),
            setShouldShowSandbox: (t) => e({ shouldShowSandbox: t }),
            setIsFixingFatalError: (t) => e({ isFixingFatalError: t }),
            setSnapshot: (t) => e({ ziteSnapshot: t.snapshot }),
            clearPendingLoadingMessages: () =>
              e({ pendingLoadingMessages: void 0 }),
            upsertPendingLoadingMessage: (n) => {
              let i = t().pendingLoadingMessages || [],
                o = i.findIndex(
                  (e) =>
                    h()(e.params, n.params) &&
                    e.action === n.action &&
                    1e3 > Math.abs(e.timestamp - n.timestamp)
                );
              if (o >= 0) {
                let t = [...i];
                (t[o] = n), e({ pendingLoadingMessages: t });
              } else e({ pendingLoadingMessages: [...i, n] });
            },
            setIsThinking: (t) => e({ isThinking: t }),
            setShouldResetPreviewUrl: (t) => e({ shouldResetPreviewUrl: t }),
            addCustomDomain: (n) => {
              e({ customDomains: [...t().customDomains, n] });
            },
            removeCustomDomain: (n) => {
              e({
                customDomains: t().customDomains.filter((e) => e.id !== n.id),
              });
            },
            setMobileSandboxOpen: (t) => e({ mobileSandboxOpen: t }),
            setIsAnyMobileSandboxDialogOpen: (t) =>
              e({ isAnyMobileSandboxDialogOpen: t }),
            setShowMobileDeviceScreen: (t) => e({ showMobileDeviceScreen: t }),
            setIsLoadingMetadata: (n) => {
              let a = t(),
                { serviceIds: s, value: r } = n;
              if (null != s) {
                let t = (0, i._)({}, a.services.servicesLoadingMetadata);
                s.forEach((e) => {
                  r ? (t[e] = r) : delete t[e];
                }),
                  e({
                    services: (0, o._)((0, i._)({}, a.services), {
                      servicesLoadingMetadata: t,
                      isLoadingAllServiceMetadata: !1,
                    }),
                  });
              } else
                e({
                  services: (0, o._)((0, i._)({}, a.services), {
                    servicesLoadingMetadata: {},
                    isLoadingAllServiceMetadata: r,
                  }),
                });
            },
            updateServiceMetadata: (n) => {
              let a = t(),
                s = n.metadataResponse.metadata;
              if (s.length > 0) {
                if (!a.services.metadata) {
                  e({
                    services: (0, o._)((0, i._)({}, a.services), {
                      metadata: { metadata: [...s] },
                      servicesLoadingMetadata: {},
                      isLoadingAllServiceMetadata: !1,
                    }),
                  });
                  return;
                }
                let t = [...a.services.metadata.metadata],
                  n = (0, i._)({}, a.services.servicesLoadingMetadata);
                s.forEach((e) => {
                  let i = t.findIndex((t) => t.serviceId === e.serviceId);
                  i < 0 ? t.push(e) : (t[i] = e), delete n[e.serviceId];
                }),
                  e({
                    services: (0, o._)((0, i._)({}, a.services), {
                      metadata: (0, o._)((0, i._)({}, a.services.metadata), {
                        metadata: t,
                      }),
                      servicesLoadingMetadata: n,
                      isLoadingAllServiceMetadata: !1,
                    }),
                  });
              } else
                e({
                  services: (0, o._)((0, i._)({}, a.services), {
                    servicesLoadingMetadata: {},
                    isLoadingAllServiceMetadata: !1,
                  }),
                });
            },
            setChatModeResponseStreaming: (t) =>
              e({ chatModeResponseStreaming: t.text }),
            appendToChatModeResponseStreaming: (n) => {
              let i = t();
              e({
                chatModeResponseStreaming: ""
                  .concat(i.chatModeResponseStreaming || "")
                  .concat(n.text),
              });
            },
            clearChatModeResponseStreaming: () => {
              e({ chatModeResponseStreaming: void 0 });
            },
            setIsVersionHistoryOpen: (t) =>
              e({
                isVersionHistoryOpen: t.isOpen,
                versionHistoryActionId: t.isOpen ? t.actionId : void 0,
              }),
            setShouldConfirmIntegrationSettings: (t) =>
              e({ shouldConfirmIntegrationSettings: t }),
            setIsLoadingMoreActions: (t) => e({ isLoadingMoreActions: t }),
            setActionsWithPagination: (t) => {
              e({ actions: t.actions, actionsPagination: t.pagination });
            },
            prependActions: (n) => {
              let i = t().actions || [];
              e({
                actions: [...n.actions, ...i],
                actionsPagination: n.pagination,
              });
            },
            fetchZiteServiceMetadataAsync: async (e) => {
              try {
                let { metadataRequest: t, isInit: n } = e,
                  i = await (0, b.WY)(
                    "/admin/zite/services/metadata",
                    "POST",
                    t
                  );
                return (
                  n ||
                    Object.values(i.metadata).forEach((e) => {
                      e.error &&
                        (t.forceRefresh ||
                          (0, S.je)(
                            "Error while fetching metadata for integrations: ".concat(
                              e.error
                            )
                          ),
                        (0, x.p)(Error(e.error)));
                    }),
                  { metadata: i }
                );
              } catch (e) {
                return (0, x.p)(e), { metadata: {} };
              }
            },
            fetchUsageStatsAsync: async () => {
              let t = await (0, b.WY)("/admin/zite/usageStats");
              return e({ usageStats: t }), t;
            },
            updateIntegration: (n) => {
              var a;
              let { integrationId: s, integrationTemplate: r } = n,
                l = t();
              l.ziteSnapshot &&
                e({
                  ziteSnapshot: (0, o._)((0, i._)({}, l.ziteSnapshot), {
                    template: (0, o._)(
                      (0, i._)(
                        {},
                        null === (a = l.ziteSnapshot) || void 0 === a
                          ? void 0
                          : a.template
                      ),
                      {
                        integrations: (0, o._)(
                          (0, i._)({}, l.ziteSnapshot.template.integrations),
                          { [s]: r }
                        ),
                      }
                    ),
                  }),
                });
            },
          })
        ),
        O = (e) => y((0, I.N)(e)),
        C = (e) => e.flow,
        R = (e) => {
          var t;
          return null === (t = e.flow) || void 0 === t
            ? void 0
            : t.publicIdentifier;
        },
        k = (e) => e.ziteSnapshot,
        z = (e) => e.actions,
        D = (e) => {
          let t = z(e);
          return (
            !!t &&
            void 0 ==
              t.find(
                (e) =>
                  "assistant_message" === e.type ||
                  "in_progress_assistant_message" === e.type
              )
          );
        },
        F = (e) => {
          var t;
          let n = z(e);
          if (n) return null === (t = n[0]) || void 0 === t ? void 0 : t.id;
        },
        P = (e) => {
          let t = z(e);
          if (!t) return !1;
          let n = t[t.length - 1];
          return (null == n ? void 0 : n.type) ===
            "in_progress_assistant_message"
            ? n
            : void 0;
        },
        N = (e) => {
          var t, n, i;
          let o = P(e);
          return (
            !!o &&
            null !==
              (i =
                null === (n = o.changes) || void 0 === n
                  ? void 0
                  : null === (t = n.humanInTheLoopRequests) || void 0 === t
                  ? void 0
                  : t.some((e) => !e.actionTaken)) &&
            void 0 !== i &&
            i
          );
        },
        B = (e) => e.isDebugging && !e.loadingStage,
        Z = (e) => e.selectedElement,
        U = (e) => e.focusChatInput,
        H = (e) => e.shouldHighlightChatInput,
        j = (e) => e.chatInputText,
        W = (e) => e.didFailAutoFix,
        J = (e) => {
          var t, n;
          return h()(
            (null === (n = e.ziteSnapshot) || void 0 === n
              ? void 0
              : null === (t = n.template) || void 0 === t
              ? void 0
              : t.files) || {},
            (0, r.getInitialZiteTemplate)().files
          );
        },
        V = (e) => {
          var t;
          return null === (t = e.ziteSnapshot) || void 0 === t
            ? void 0
            : t.template;
        },
        K = (e) => e.pendingIntegrationsTemplate,
        X = (e) => e.isFixingFatalError,
        q = (e) => {
          var t, n;
          return (
            e.pendingIntegrationsTemplate ||
            (null === (n = e.ziteSnapshot) || void 0 === n
              ? void 0
              : null === (t = n.template) || void 0 === t
              ? void 0
              : t.integrations)
          );
        },
        Q = (e) => {
          var t;
          return null === (t = e.flow) || void 0 === t ? void 0 : t.id;
        },
        Y = (e) => {
          var t;
          return null === (t = e.flow) || void 0 === t
            ? void 0
            : t.publicIdentifier;
        },
        $ = (e) => e.customDomains,
        G = (e) => e.pendingIntegration,
        ee = (e) => {
          var t;
          return (
            (null === (t = e.flow) || void 0 === t ? void 0 : t.settings) ||
            (0, s.getInitialZiteSettings)()
          );
        },
        et = (e) => e.isOnboarding,
        en = (e) => e.editedServiceIdOnIntegrationId,
        ei = (e) => e.shouldScrollToBottom,
        eo = (e) =>
          !!e.flow &&
          !!e.ziteSnapshot &&
          e.ziteSnapshot.id !== e.flow.publishedSnapshotId,
        ea = (e) => {
          var t;
          return (
            (null === (t = e.flow) || void 0 === t
              ? void 0
              : t.publishedSnapshotId) != null
          );
        },
        es = (e) => e.usageToken,
        er = (e) => e.undoPrimary,
        el = (e) => e.pendingSchemaSuggestion,
        ed = (e) => e.logs,
        eu = (e) => e.isChatScrolledToBottom,
        ec = (e) => e.loadingStage,
        eg = (e) => "continuing" === e.loadingStage,
        ep = (e) => e.isAnyMobileSandboxDialogOpen,
        em = (e) => e.flowAccessLevel,
        ef = (e) => e.currentPath,
        eh = (e) => e.nonDevSummaryStream,
        ev = (e) => e.selectiveEdits,
        eS = (e) => e.summarizingUserMessageId,
        eb = (e) => e.shouldAbortChatMessage,
        ex = (e) => e.editWithAiEnabled,
        ew = (e) => e.isRebuilding,
        eI = (e) => e.elementEditsToDiscard,
        eL = (e) => e.inlineStylesToRestore,
        e_ = (e) => {
          var t;
          return null === (t = e.flow) || void 0 === t
            ? void 0
            : t.cloneableTemplateId;
        },
        eT = (e) => e.sandboxOriginalElementStates,
        eE = (e) => e.shouldShowSandbox,
        eM = (e) =>
          Object.keys(e.selectiveEdits).some((t) => {
            var n;
            let i = e.selectiveEdits[t],
              o = e.sandboxOriginalElementStates[t],
              { fileName: a, line: s, column: l } = (0, r.parseLocationInfo)(t),
              u =
                (null === (n = e.ziteSnapshot) || void 0 === n
                  ? void 0
                  : n.template.files[a].content) || "",
              c = (0, w.g)(u, s, l) || "",
              g = (0, d.EP)(i, c, o),
              p = (0, d.EP)({}, c, o);
            return delete g.style, delete p.style, !h()(g, p);
          }),
        eA = (e) => {
          var t;
          let n = e.authThemeEdits,
            i = e.ziteSnapshot;
          return (
            !m()(n) &&
            !h()(
              n,
              null == i
                ? void 0
                : null === (t = i.template) || void 0 === t
                ? void 0
                : t.authenticationThemeOverrides
            )
          );
        },
        ey = (e) => eM(e) || eA(e),
        eO = (e) => {
          var t;
          return null === (t = e.pendingLoadingMessages) || void 0 === t
            ? void 0
            : t.some((e) => "savingFiles" === e.action);
        },
        eC = (e) => e.pendingLoadingMessages,
        eR = (e) => e.isThinking,
        ek = (e) => e.shouldResetPreviewUrl,
        ez = (e) => e.usersModalOpen,
        eD = (e) => e.mobileSandboxOpen,
        eF = (e) => e.services.metadata,
        eP = (e) =>
          Object.keys(e.services.servicesLoadingMetadata).length > 0 ||
          e.services.isLoadingAllServiceMetadata,
        eN = (e) => e.usageStats,
        eB = (e) => e.loadingUsageStats,
        eZ = (e) => e.showMobileDeviceScreen,
        eU = (e) => e.chatModeResponseStreaming,
        eH = (e) => e.actionsPagination,
        ej = (e) => e.isLoadingMoreActions,
        eW = (e) => e.isVersionHistoryOpen,
        eJ = (e) => e.versionHistoryActionId,
        eV = (e) => e.shouldConfirmIntegrationSettings,
        eK = (e) => {
          var t;
          let n = e.ziteSnapshot,
            o = e.authThemeEdits;
          return (0, i._)(
            {},
            l.t,
            null == n
              ? void 0
              : null === (t = n.template) || void 0 === t
              ? void 0
              : t.authenticationThemeOverrides,
            o
          );
        },
        eX = (e) => e.shouldContinueChat,
        eq = (e) => e.isAddLoginModalOpen;
    },
    590978: function (e, t, n) {
      n.d(t, {
        g: function () {
          return s;
        },
      });
      var i = n(870383),
        o = n(364933),
        a = n(646325);
      function s(e, t, n) {
        let s = i.parse(e, {
            sourceType: "module",
            plugins: ["typescript", "jsx"],
          }),
          r = null;
        return (
          (0, o.default)(s, {
            JSXElement(e) {
              let { node: i } = e,
                { loc: o } = i;
              if (o && o.start.line === t && o.start.column === n) {
                let { openingElement: t } = i,
                  n = t.attributes.find(
                    (e) => a.isJSXAttribute(e) && "className" === e.name.name
                  );
                (null == n ? void 0 : n.value) &&
                  (a.isStringLiteral(n.value)
                    ? (r = n.value.value)
                    : a.isJSXExpressionContainer(n.value) &&
                      a.isStringLiteral(n.value.expression) &&
                      (r = n.value.expression.value)),
                  e.stop();
              }
            },
          }),
          r
        );
      }
    },
  },
]);
