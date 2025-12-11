"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [56827],
  {
    345780: function (e, t, a) {
      a.d(t, {
        t: function () {
          return n;
        },
        u: function () {
          return i;
        },
      });
      let n = {
          textColor: "rgb(0, 0, 0)",
          pageBackground: "rgb(250, 250, 250)",
          fontFamily:
            "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
          inputBorderColor: "#e5e5e5",
          inputBackground: "#ffffff",
          inputFocusBorder: "#000000",
          successIconColor: "#00a67e",
          errorTextColor: "#e5484d",
          errorBackgroundColor: "#fef3f4",
          errorBorderColor: "#ffe4e7",
          cardBackground: "rgb(255, 255, 255)",
          cardTopLeftRadius: 12,
          cardTopRightRadius: 12,
          cardBottomLeftRadius: 12,
          cardBottomRightRadius: 12,
          cardShadow:
            "0px 4px 8px rgba(0, 0, 0, 0.03), 0px 12px 32px rgba(0, 0, 0, 0.03)",
          primaryColor: "rgb(255, 199, 56)",
          controlTopLeftRadius: 8,
          controlTopRightRadius: 8,
          controlBottomLeftRadius: 8,
          controlBottomRightRadius: 8,
        },
        i = "zite-themeable";
    },
    237846: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ACTION_NAMES =
          t.ZITE_ENDPOINT_DELETE_TAG =
          t.ZITE_ENDPOINT_TAG =
          t.ZITE_FILE_FIND_AND_REPLACE_TAG =
          t.ZITE_FILE_DELETE_TAG =
          t.ZITE_FILE_UPDATE_TAG =
          t.ZITE_FILE_CREATE_TAG =
          t.ARTIFACT_NAME =
            void 0),
        (t.ARTIFACT_NAME = "ziteArtifact"),
        (t.ZITE_FILE_CREATE_TAG = "ziteCreate"),
        (t.ZITE_FILE_UPDATE_TAG = "ziteUpdate"),
        (t.ZITE_FILE_DELETE_TAG = "ziteDelete"),
        (t.ZITE_FILE_FIND_AND_REPLACE_TAG = "ziteFindAndReplace"),
        (t.ZITE_ENDPOINT_TAG = "ziteEndpoint"),
        (t.ZITE_ENDPOINT_DELETE_TAG = "ziteEndpointDelete"),
        (t.ACTION_NAMES = [
          t.ZITE_FILE_CREATE_TAG,
          t.ZITE_FILE_UPDATE_TAG,
          t.ZITE_FILE_DELETE_TAG,
          t.ZITE_FILE_FIND_AND_REPLACE_TAG,
          t.ZITE_ENDPOINT_TAG,
          t.ZITE_ENDPOINT_DELETE_TAG,
        ]);
    },
    67942: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.convertFindAndReplaceToUpdates =
          t.handleFindAndReplaceWithRetry =
          t.__internal___handleFindAndReplace =
          t.getErrMessage =
            void 0),
        (t.getErrMessage = (e) => {
          let { errorType: t, oldStr: a, content: n } = e;
          return "notFound" === t
            ? 'String "'.concat(a, '" not found in content')
            : 'String "'.concat(a, '" found multiple times in content');
        }),
        (t.__internal___handleFindAndReplace = (e) => {
          let {
            fileContent: a,
            newStr: n,
            oldStr: i,
            ignoreLeadingAndTrailingSpaces: r = !1,
          } = e;
          if (!i) return { newFileContent: a };
          if (r) {
            let e = a.split("\n"),
              r = i.split("\n"),
              o = -1;
            for (let t = 0; t <= e.length - r.length; t++) {
              let a = !0;
              for (let n = 0; n < r.length; n++)
                if (e[t + n].trim() !== r[n].trim()) {
                  a = !1;
                  break;
                }
              if (a) {
                o = t;
                break;
              }
            }
            if (-1 === o)
              throw Error(
                (0, t.getErrMessage)({
                  errorType: "notFound",
                  oldStr: i,
                  content: a,
                })
              );
            let s = 0;
            for (let t = 0; t <= e.length - r.length; t++) {
              let a = !0;
              for (let n = 0; n < r.length; n++)
                if (e[t + n].trim() !== r[n].trim()) {
                  a = !1;
                  break;
                }
              a && s++;
            }
            if (s > 1)
              throw Error(
                (0, t.getErrMessage)({
                  errorType: "multipleTimes",
                  oldStr: i,
                  content: a,
                })
              );
            let l = n.split("\n");
            return {
              newFileContent: [
                ...e.slice(0, o),
                ...l,
                ...e.slice(o + r.length),
              ].join("\n"),
            };
          }
          let o = RegExp(i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
            s = a.match(o);
          if (!s)
            throw Error(
              (0, t.getErrMessage)({
                errorType: "notFound",
                oldStr: i,
                content: a,
              })
            );
          if (s.length > 1)
            throw Error(
              (0, t.getErrMessage)({
                errorType: "multipleTimes",
                oldStr: i,
                content: a,
              })
            );
          return { newFileContent: a.replace(i, n) };
        }),
        (t.handleFindAndReplaceWithRetry = (e) => {
          let { fileContent: a, newStr: n, oldStr: i } = e;
          try {
            return (0, t.__internal___handleFindAndReplace)({
              fileContent: a,
              newStr: n,
              oldStr: i,
            });
          } catch (e) {
            if (
              e instanceof Error &&
              e.message ===
                (0, t.getErrMessage)({
                  errorType: "notFound",
                  oldStr: i,
                  content: a,
                })
            )
              return (0, t.__internal___handleFindAndReplace)({
                fileContent: a,
                newStr: n,
                oldStr: i,
                ignoreLeadingAndTrailingSpaces: !0,
              });
            throw e;
          }
        }),
        (t.convertFindAndReplaceToUpdates = (e) => {
          let { fileChanges: a, currentFiles: n } = e,
            i = {};
          for (let e of a) {
            if (!e) {
              console.log(
                "------------------------------ UNEXPECTED MISSING FILE -------------------------------------"
              );
              continue;
            }
            if ("findAndReplace" === e.type) {
              var r;
              let a =
                i[e.filePath] ||
                (null === (r = n[e.filePath]) || void 0 === r
                  ? void 0
                  : r.content);
              if ("string" != typeof a) {
                console.log(
                  "------------------------------ UNEXPECTED MISSING FILE CONTENT -------------------------------------"
                );
                continue;
              }
              try {
                let { newFileContent: n } = (0,
                t.handleFindAndReplaceWithRetry)({
                  fileContent: a,
                  newStr: e.content,
                  oldStr: e.oldStr || "",
                });
                i[e.filePath] = n;
              } catch (e) {
                console.log(
                  "------------------------------ ERROR CONVERTING FIND AND REPLACE -------------------------------------",
                  e,
                  "------------------------------------------------------------------------------------------------------"
                );
              }
            }
          }
          return [
            ...a.filter((e) => e && "findAndReplace" !== e.type),
            ...Object.entries(i).map((e) => {
              let [t, a] = e;
              return { type: "update", filePath: t, content: a };
            }),
          ];
        });
    },
    377219: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = a(835477);
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.computeTotalCreditsUsed =
          t.__evals_only_getZiteTemplateFromActions =
          t.applyActionToTemplate =
          t.wrapInTag =
          t.removeZiteArtifacts =
            void 0);
      let i = a(298784),
        r = a(182159),
        o = a(67942);
      (t.removeZiteArtifacts = (e) =>
        e.replace(/<ziteArtifact>[\s\S]*?<\/ziteArtifact>/g, "").trim()),
        (t.wrapInTag = (e, t) =>
          "<".concat(t, ">\n").concat(e, "\n</").concat(t, ">"));
      let s = (e) => {
        let { files: t, changes: a } = e,
          n = (0, i.cloneDeep)(t);
        return (
          a &&
            a.files &&
            a.files.forEach((e) => {
              if ("delete" === e.type) delete n[e.filePath];
              else if ("create" === e.type)
                n[e.filePath] = { content: e.content };
              else if ("update" === e.type)
                n[e.filePath] = { content: e.content };
              else if ("findAndReplace" === e.type)
                try {
                  var a, i;
                  let r = (0, o.handleFindAndReplaceWithRetry)({
                    fileContent:
                      (null === (a = n[e.filePath]) || void 0 === a
                        ? void 0
                        : a.content) ||
                      (null === (i = t[e.filePath]) || void 0 === i
                        ? void 0
                        : i.content),
                    newStr: e.content,
                    oldStr: e.oldStr || "",
                  }).newFileContent;
                  n[e.filePath] = { content: r };
                } catch (e) {}
            }),
          { files: n }
        );
      };
      (t.applyActionToTemplate = (e, t) => {
        var a, r;
        let o = (0, i.cloneDeep)(e),
          { files: l } = s({ files: o.files, changes: t.changes });
        o.files = l;
        let { changes: d } = t;
        if (
          ((null == d ? void 0 : d.integrations) &&
            (o.integrations = d.integrations),
          null === (r = t.changes) ||
            void 0 === r ||
            null === (a = r.workflows) ||
            void 0 === a ||
            a.forEach((e) => {
              let { type: t, id: a, workflow: n } = e;
              "delete" === t
                ? delete o.workflows[a]
                : n && (o.workflows[a] = n);
            }),
          null == d ? void 0 : d.authenticationThemeOverrides)
        ) {
          let e = n._(
            {},
            o.authenticationThemeOverrides,
            d.authenticationThemeOverrides
          );
          null === d.authenticationThemeOverrides.logoUrl && delete e.logoUrl,
            (o.authenticationThemeOverrides = e);
        }
        return (
          "user_message" !== t.type &&
            (null == d ? void 0 : d.authenticationSettings) &&
            (o.authenticationSettings = d.authenticationSettings),
          o
        );
      }),
        (t.__evals_only_getZiteTemplateFromActions = (e) => {
          let a = (0, i.cloneDeep)((0, r.getInitialZiteTemplate)());
          return (
            e.forEach((e) => {
              a = (0, t.applyActionToTemplate)(a, e);
            }),
            a
          );
        }),
        (t.computeTotalCreditsUsed = (e) => {
          let {
            inputTokens: t,
            outputTokens: a,
            cachedReadInputTokens: n,
            cacheCreationInputTokens: i,
          } = e;
          return t + 2 * a + 0.1 * n + 1.25 * i;
        });
    },
    687202: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.parseZiteArtifactFromMessage = t.extractArtifactContent = void 0);
      let n = a(237846);
      t.extractArtifactContent = (e, t) => {
        let a = new RegExp(
          "<".concat(t, ">([\\s\\S]*?)<\\/").concat(t, ">")
        ).exec(e);
        return a ? a[1] : null;
      };
      let i = (e, t, a, n) => {
        let i;
        let r = RegExp(
          "<".concat(t, "\\s+") +
            "([^>]+?)" +
            "(?:/>|>([\\s\\S]*?)</".concat(t, ">)"),
          "gs"
        );
        for (; null !== (i = r.exec(e)); ) {
          var o;
          let e = i[1],
            t = null === (o = i[2]) || void 0 === o ? void 0 : o.trim(),
            r = {};
          a.forEach((t) => {
            let a = RegExp("".concat(t, '="([^"]*)"'), "i"),
              n = e.match(a);
            n && (r[t] = n[1]);
          }),
            n(r, t);
        }
      };
      t.parseZiteArtifactFromMessage = (e, a) => {
        let r = (0, t.extractArtifactContent)(e, a || n.ARTIFACT_NAME);
        if (!r) return null;
        let o = { files: [], workflows: [] };
        return (
          i(r, n.ZITE_FILE_CREATE_TAG, ["filePath"], (e, t) => {
            let a = e.filePath;
            t && a && o.files.push({ type: "create", filePath: a, content: t });
          }),
          i(r, n.ZITE_FILE_UPDATE_TAG, ["filePath"], (e, t) => {
            let a = e.filePath;
            t && a && o.files.push({ type: "update", filePath: a, content: t });
          }),
          i(r, n.ZITE_FILE_DELETE_TAG, ["filePath"], (e) => {
            let t = e.filePath;
            t && o.files.push({ type: "delete", filePath: t, content: "" });
          }),
          i(r, n.ZITE_ENDPOINT_TAG, ["function"], (e, t) => {
            let a = e.function;
            t && a && o.workflows.push({ type: "update", name: a, content: t });
          }),
          i(r, n.ZITE_ENDPOINT_DELETE_TAG, ["function"], (e) => {
            let t = e.function;
            t && o.workflows.push({ type: "delete", name: t });
          }),
          i(r, n.ZITE_FILE_FIND_AND_REPLACE_TAG, ["filePath"], (e, t) => {
            let a = e.filePath;
            if (!t || !a) return;
            let n = (t = t
                .replace(/<oldStr>\n/g, "<oldStr>")
                .replace(/\n<\/oldStr>/g, "</oldStr>")
                .replace(/<newStr>\n/g, "<newStr>")
                .replace(/\n<\/newStr>/g, "</newStr>")).match(
                /<oldStr>([\s\S]*?)<\/oldStr>/
              ),
              i = t.match(/<newStr>([\s\S]*?)<\/newStr>/);
            if (!n || !i) return;
            let r = n[1],
              s = i[1];
            o.files.push({
              type: "findAndReplace",
              filePath: a,
              content: s,
              oldStr: r,
            });
          }),
          o
        );
      };
    },
    706006: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.TAILWIND_SHADOW_SIZES = t.TAILWIND_SHADOW_SIZE_MAP = void 0),
        (t.TAILWIND_SHADOW_SIZE_MAP = {
          "2xs": "Double XS",
          xs: "Extra small",
          sm: "Small",
          md: "Medium",
          lg: "Large",
          xl: "Extra Large",
          "2xl": "Double XL",
          none: "None",
        }),
        (t.TAILWIND_SHADOW_SIZES = Object.keys(t.TAILWIND_SHADOW_SIZE_MAP));
    },
    182159: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ZITE_PROD_SANDBOX_DOMAIN =
          t.ZITE_DEV_SANDBOX_DOMAIN =
          t.ZITE_APP_EDITOR_SANDBOX_HOSTNAME_PREFIX =
          t.ZITE_APP_EDITOR_HOSTNAME_PREFIX =
          t.ZITE_APP_ACTION_HOSTNAME_PREFIX =
          t.getInitialZiteTemplate =
          t.TAILWIND_TS_CONFIG_FILEPATH =
          t.INDEX_CSS_FILEPATH =
          t.DEFAULT_TAILWIND_TS_CONFIG =
          t.DEFAULT_INDEX_CSS =
            void 0),
        (t.DEFAULT_INDEX_CSS =
          '\n@import url("https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap");\n\n@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n@layer base {\n  :root {\n    --background: 0 0% 100%;\n    --foreground: 222.2 47.4% 11.2%;\n    --muted: 210 40% 96.1%;\n    --muted-foreground: 215.4 16.3% 46.9%;\n    --popover: 0 0% 100%;\n    --popover-foreground: 222.2 47.4% 11.2%;\n    --border: 214.3 31.8% 91.4%;\n    --input: 214.3 31.8% 91.4%;\n    --card: 0 0% 100%;\n    --card-foreground: 222.2 47.4% 11.2%;\n    --primary: 222.2 47.4% 11.2%;\n    --primary-foreground: 210 40% 98%;\n    --secondary: 210 40% 96.1%;\n    --secondary-foreground: 222.2 47.4% 11.2%;\n    --accent: 210 40% 96.1%;\n    --accent-foreground: 222.2 47.4% 11.2%;\n    --destructive: 0 100% 50%;\n    --destructive-foreground: 210 40% 98%;\n    --ring: 215 20.2% 65.1%;\n    --radius: 0.5rem;\n    --sidebar-background: 0 0% 98%;\n    --sidebar-foreground: 240 5.3% 26.1%;\n    --sidebar-primary: 240 5.9% 10%;\n    --sidebar-primary-foreground: 0 0% 98%;\n    --sidebar-accent: 240 4.8% 95.9%;\n    --sidebar-accent-foreground: 240 5.9% 10%;\n    --sidebar-border: 220 13% 91%;\n    --sidebar-ring: 217.2 91.2% 59.8%;\n  }\n}\n\n@layer base {\n  * {\n    @apply border-border outline-ring/50;\n  }\n  body {\n    @apply font-sans antialiased bg-background text-foreground;\n  }\n}\n'),
        (t.DEFAULT_TAILWIND_TS_CONFIG =
          '\nimport { Config } from "tailwindcss";\nimport defaultTheme from "tailwindcss/defaultTheme";\n\nconst tailwindConfig: Config = {\n  darkMode: ["class"],\n  content: ["src/**/*.{ts,tsx,css}"],\n  theme: {\n    extend: {\n      fontFamily: {\n        sans: ["Inter", ...defaultTheme.fontFamily.sans],\n      },\n      colors: {\n        border: "hsl(var(--border))",\n        input: "hsl(var(--input))",\n        ring: "hsl(var(--ring))",\n        background: "hsl(var(--background))",\n        foreground: "hsl(var(--foreground))",\n        primary: {\n          DEFAULT: "hsl(var(--primary))",\n          foreground: "hsl(var(--primary-foreground))",\n        },\n        secondary: {\n          DEFAULT: "hsl(var(--secondary))",\n          foreground: "hsl(var(--secondary-foreground))",\n        },\n        destructive: {\n          DEFAULT: "hsl(var(--destructive))",\n          foreground: "hsl(var(--destructive-foreground))",\n        },\n        muted: {\n          DEFAULT: "hsl(var(--muted))",\n          foreground: "hsl(var(--muted-foreground))",\n        },\n        accent: {\n          DEFAULT: "hsl(var(--accent))",\n          foreground: "hsl(var(--accent-foreground))",\n        },\n        popover: {\n          DEFAULT: "hsl(var(--popover))",\n          foreground: "hsl(var(--popover-foreground))",\n        },\n        card: {\n          DEFAULT: "hsl(var(--card))",\n          foreground: "hsl(var(--card-foreground))",\n        },\n        sidebar: {\n          DEFAULT: "hsl(var(--sidebar-background))",\n          foreground: "hsl(var(--sidebar-foreground))",\n          primary: "hsl(var(--sidebar-primary))",\n          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",\n          accent: "hsl(var(--sidebar-accent))",\n          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",\n          border: "hsl(var(--sidebar-border))",\n          ring: "hsl(var(--sidebar-ring))",\n        },\n      },\n    },\n  },\n  plugins: [require("tailwindcss-animate")],\n};\n\nexport default tailwindConfig;'),
        (t.INDEX_CSS_FILEPATH = "src/index.css"),
        (t.TAILWIND_TS_CONFIG_FILEPATH = "tailwind.config.ts"),
        (t.getInitialZiteTemplate = () => ({
          files: {
            [t.INDEX_CSS_FILEPATH]: { content: t.DEFAULT_INDEX_CSS },
            [t.TAILWIND_TS_CONFIG_FILEPATH]: {
              content: t.DEFAULT_TAILWIND_TS_CONFIG,
            },
          },
          integrations: {},
          workflows: {},
        })),
        (t.ZITE_APP_ACTION_HOSTNAME_PREFIX = "zite-action-"),
        (t.ZITE_APP_EDITOR_HOSTNAME_PREFIX = "zite-editor-"),
        (t.ZITE_APP_EDITOR_SANDBOX_HOSTNAME_PREFIX = "zite-editor-sandbox-"),
        (t.ZITE_DEV_SANDBOX_DOMAIN = "zitedev.com"),
        (t.ZITE_PROD_SANDBOX_DOMAIN = "ziteapp.com");
    },
    986060: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.getUsersIntegrationAndIdFromZiteTemplate = void 0),
        (t.getUsersIntegrationAndIdFromZiteTemplate = (e, t) => {
          var a, n, i;
          let r;
          if (
            !(null === (a = e.authenticationSettings) || void 0 === a
              ? void 0
              : a.enabled)
          ) {
            let a = Object.keys(e.integrations).find(
                (t) => "airtable" === e.integrations[t].serviceType
              ),
              i = a ? e.integrations[a] : void 0,
              r = null == i ? void 0 : i.settings;
            if (
              (null == r ? void 0 : r.usersTableId) &&
              (null == r ? void 0 : r.usersEmailFieldId)
            ) {
              let e =
                null == t
                  ? void 0
                  : null ===
                      (n = t.metadata.find(
                        (e) =>
                          e.serviceId === (null == i ? void 0 : i.serviceId)
                      )) || void 0 === n
                  ? void 0
                  : n.metadata;
              if (!e) return;
              return {
                integrationId: a,
                integration: i,
                usersTableId: r.usersTableId,
                usersEmailFieldId: r.usersEmailFieldId,
                metadata: e,
              };
            }
            return;
          }
          let {
              integrationId: o,
              usersTableId: s,
              usersEmailFieldId: l,
            } = e.authenticationSettings,
            d = e.integrations[o];
          if (d && t) {
            if ("databases" === d.serviceType) {
              let e = d.settings;
              r =
                null === (i = t.databases) || void 0 === i
                  ? void 0
                  : i.find((t) => t.id === e.basePublicIdentifier);
            } else {
              let e = t.metadata.find((e) => e.serviceId === d.serviceId);
              if (!e) return;
              r = e.metadata;
            }
            if (r)
              return {
                integrationId: o,
                integration: d,
                usersTableId: s,
                usersEmailFieldId: l,
                metadata: r,
              };
          }
        });
    },
    427032: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.createChannel = void 0);
      class a {
        send(e, t) {
          let a = { type: e };
          return (
            t && (a.data = t),
            new Promise((e) => {
              let t = Math.random().toString(36).substring(2);
              this.pendingRequests.set(t, e),
                (a.__requestId = t),
                this.target.postMessage(a, "*");
            })
          );
        }
        on(e, t) {
          this.handlers.set(e, t);
        }
        start() {
          this.started ||
            (window.addEventListener("message", this.handleMessage),
            (this.started = !0));
        }
        destroy() {
          window.removeEventListener("message", this.handleMessage),
            this.handlers.clear(),
            this.pendingRequests.clear(),
            (this.started = !1);
        }
        constructor(e) {
          (this.started = !1),
            (this.handleMessage = async (e) => {
              let {
                type: t,
                data: a,
                __requestId: n,
                __responseId: i,
              } = e.data;
              if (i) {
                let e = this.pendingRequests.get(i);
                e && (e(a), this.pendingRequests.delete(i));
                return;
              }
              let r = this.handlers.get(t);
              if (r && n) {
                let e = await Promise.resolve(r(a));
                this.target.postMessage(
                  { __responseId: n, data: null != e ? e : void 0 },
                  "*"
                );
              }
            }),
            (this.target = e),
            (this.handlers = new Map()),
            (this.pendingRequests = new Map());
        }
      }
      t.createChannel = (e) => new a(e);
    },
    307898: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.getZiteActionPaginationLimit =
          t.AUTH_ERROR_ALLOWLIST =
          t.NO_ZITE_ACCESS_ERROR_MESSAGE =
          t.ALLOWED_IMAGE_UPLOAD_MIME_TYPES =
          t.ZITE_CUSTOM_DOMAINS_CNAME =
          t.ZITE_CUSTOM_DOMAINS_IP_ADDRESS =
          t.DEBUG_QUERY_PARAM =
          t.ZITE_WORKFLOW_SDK_IMPORT =
          t.ZITE_INTEGRATIONS_SDK_IMPORT =
          t.ZITE_FRONTEND_AUTH_SDK_IMPORT =
          t.ZITE_BACKEND_REQUEST_SDK_IMPORT =
          t.DEFAULT_TABLE_EXAMPLES =
          t.DEFAULT_APP_EXAMPLES =
          t.USAGE_LIMIT_REACHED_MESSAGE =
          t.formattedCreditLimit =
          t.formatCredits =
          t.USAGE_CREDIT_DIVISOR =
          t.getCreditUsageLimit =
          t.getDailyMessageUsageLimit =
          t.getMaybeZiteMultiplierFromFeatureFlags =
          t.BASE_DAILY_MESSAGE_LIMIT =
          t.STREAM_CHUNK_PREFIX =
          t.END_STREAM_TEXT =
          t.TYPESCRIPT_ERROR_PREFIX =
          t.ALLOWED_EXTERNAL_MODULES =
          t.USAGE_TOKEN_QUERY_PARAM =
          t.DEFAULT_ENTRY_POINT_FILEPATH =
            void 0);
      let n = a(734100);
      (t.DEFAULT_ENTRY_POINT_FILEPATH = "src/App.tsx"),
        (t.USAGE_TOKEN_QUERY_PARAM = "usageToken"),
        (t.ALLOWED_EXTERNAL_MODULES = [
          "react",
          "react/jsx-runtime",
          "@/components/ui/button",
          "@/components/ui/input",
          "@/components/ui/label",
          "@/components/ui/checkbox",
          "@/components/ui/table",
          "@/components/ui/alert-dialog",
          "@/components/ui/form",
          "react-hook-form",
          "@/components/ui/textarea",
          "@/components/ui/progress",
          "@/components/ui/alert",
          "@/components/ui/separator",
          "@/components/ui/card",
          "@/components/ui/radio-group",
          "@/components/ui/switch",
          "@/components/ui/avatar",
          "@/components/ui/tabs",
          "@/components/ui/skeleton",
          "@/components/ui/dialog",
          "@/components/ui/toast",
          "@/components/ui/drawer",
          "@/components/ui/toaster",
          "@/components/ui/scroll-area",
          "@/components/ui/dropdown-menu",
          "@/components/ui/accordion",
          "@/components/ui/popover",
          "@/components/ui/tooltip",
          "@/components/ui/slider",
          "@/components/ui/toggle",
          "@/components/ui/badge",
          "@/hooks/use-toast",
          "@/components/ui/select",
          "@/components/ui/command",
          "@/components/ui/calendar",
          "lucide-react",
          "recharts",
          "framer-motion",
          "@/lib/utils",
          "zod",
          "@zite/utils",
          "date-fns",
          "react-router-dom",
        ]),
        (t.TYPESCRIPT_ERROR_PREFIX = "TypeScript type errors:"),
        (t.END_STREAM_TEXT = "[DONE]"),
        (t.STREAM_CHUNK_PREFIX = "data: "),
        (t.BASE_DAILY_MESSAGE_LIMIT = 15),
        (t.getMaybeZiteMultiplierFromFeatureFlags = (e) => {
          for (let t of e)
            if (t in n.FEATURE_FLAG_TO_BUSINESS_PLAN_MULTIPLIER)
              return n.FEATURE_FLAG_TO_BUSINESS_PLAN_MULTIPLIER[t];
        }),
        (t.getDailyMessageUsageLimit = (e) => {
          let { organization: a } = e,
            n = (0, t.getMaybeZiteMultiplierFromFeatureFlags)(
              a.extra_feature_flags
            );
          return t.BASE_DAILY_MESSAGE_LIMIT * (n || 1);
        }),
        (t.getCreditUsageLimit = (e) => {
          let { organization: a } = e;
          return (
            i *
            ((0, t.getMaybeZiteMultiplierFromFeatureFlags)(
              a.extra_feature_flags
            ) || 1)
          );
        });
      let i = 3e6;
      (t.USAGE_CREDIT_DIVISOR = 1e3),
        (t.formatCredits = (e) =>
          "".concat(
            Math.round((e || 0) / t.USAGE_CREDIT_DIVISOR).toLocaleString()
          )),
        (t.formattedCreditLimit = (e) => {
          let a = (0, t.getCreditUsageLimit)({ organization: e });
          return "".concat((a / t.USAGE_CREDIT_DIVISOR).toLocaleString());
        }),
        (t.USAGE_LIMIT_REACHED_MESSAGE = "Usage limit reached"),
        (t.DEFAULT_APP_EXAMPLES = {
          "Event registration": {
            description:
              "Create a website where users can browse upcoming events, view information about each event, and register to attend. The site should include a homepage listing events, individual event pages and a contact form for inquiries.",
          },
          "Business website": {
            description:
              "Create a professional business website that showcases services, client testimonials, and company information. The site should have a hero banner, services overview, about section, and client reviews, along with a contact form.",
          },
          "Employee onboarding": {
            description:
              "Make an employee onboarding site. The site should include a welcome screen, an onboarding checklist to track tasks, access to company resources, and a progress tracker to monitor completion.",
          },
          "Order management": {
            description:
              "Build an order management system that lets users view and manage customer orders. The app should include a dashboard with recent orders, a detailed order list and analytics to track sales performance over time.",
          },
          "Job board": {
            description:
              "Develop a job board platform for browsing and applying to jobs at no-code companies. Include job listings with filters, a company directory, and a submission form for new postings.",
          },
          "Quote calculator": {
            description:
              "Build an interactive quote calculator to estimate event costs with a multi-step quiz. Include a progress indicator, question screens with options, and a summary page for cost breakdown.",
          },
        }),
        (t.DEFAULT_TABLE_EXAMPLES = {
          "Blank table": {
            description: "Create a blank table to get started",
            icon: "Table",
          },
          "Import from 3rd party": {
            description: "Import data from CSV, Excel, or other sources",
            icon: "FileSpreadsheet",
          },
          CRM: {
            description: "Create a customer relationship management system",
            icon: "Database",
          },
          "Applicant tracker": {
            description: "Track job applications and candidate information",
            icon: "ClipboardList",
          },
          "Employee directory": {
            description: "Manage employee information and contacts",
            icon: "Users",
          },
        }),
        (t.ZITE_BACKEND_REQUEST_SDK_IMPORT = "zite-backend-request-sdk"),
        (t.ZITE_FRONTEND_AUTH_SDK_IMPORT = "zite-auth-sdk"),
        (t.ZITE_INTEGRATIONS_SDK_IMPORT = "zite-integrations-backend-sdk"),
        (t.ZITE_WORKFLOW_SDK_IMPORT = "zite-endpoints-sdk"),
        (t.DEBUG_QUERY_PARAM = "_debugparamDWPLDS"),
        (t.ZITE_CUSTOM_DOMAINS_IP_ADDRESS = "34.214.61.222"),
        (t.ZITE_CUSTOM_DOMAINS_CNAME = "sites.zite.com"),
        (t.ALLOWED_IMAGE_UPLOAD_MIME_TYPES = [
          "image/jpeg",
          "image/png",
          "image/gif",
          "image/webp",
        ]),
        (t.NO_ZITE_ACCESS_ERROR_MESSAGE = "App not found"),
        (t.AUTH_ERROR_ALLOWLIST = {
          invalidToken: "Invalid token",
          invalidDomain: "Email domain not allowed",
          userNotFound: "No user found with that email",
        }),
        (t.getZiteActionPaginationLimit = (e) => {
          let { isLocalDev: t } = e;
          return t ? 20 : 100;
        });
    },
    983526: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    707934: function (e, t, a) {
      var n = Object.create
          ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var i = Object.getOwnPropertyDescriptor(t, a);
              (!i ||
                ("get" in i ? !t.__esModule : i.writable || i.configurable)) &&
                (i = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, i);
            }
          : function (e, t, a, n) {
              void 0 === n && (n = a), (e[n] = t[a]);
            },
        i = function (e, t) {
          for (var a in e)
            "default" === a ||
              Object.prototype.hasOwnProperty.call(t, a) ||
              n(t, e, a);
        };
      Object.defineProperty(t, "__esModule", { value: !0 }),
        i(a(983526), t),
        i(a(182159), t),
        i(a(11685), t),
        i(a(741847), t),
        i(a(23365), t),
        i(a(25246), t),
        i(a(49974), t),
        i(a(742157), t),
        i(a(307898), t),
        i(a(41639), t),
        i(a(273254), t),
        i(a(215609), t),
        i(a(377219), t),
        i(a(706006), t),
        i(a(67942), t),
        i(a(687202), t),
        i(a(237846), t),
        i(a(79421), t),
        i(a(39945), t),
        i(a(29993), t),
        i(a(214682), t),
        i(a(427032), t),
        i(a(431644), t),
        i(a(307258), t),
        i(a(836032), t),
        i(a(986060), t);
    },
    23365: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.WIDGET_INTEGRATION_TYPES =
          t.UNIQUE_UPDATE_RECORD_QUERY_ID =
          t.DEFAULT_RECORD_ID_URL_PARAM =
            void 0),
        (t.isWidgetIntegrationType = function (e) {
          return t.WIDGET_INTEGRATION_TYPES.includes(e);
        }),
        (t.DEFAULT_RECORD_ID_URL_PARAM = "id"),
        (t.UNIQUE_UPDATE_RECORD_QUERY_ID = "___fillout_db_update_fetch_id"),
        (t.WIDGET_INTEGRATION_TYPES = ["fillout"]);
    },
    741847: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    435595: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = a(835477);
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.airtableFieldSchema =
          t.PRETTY_SUGGESTED_AIRTABLE_FIELDS =
          t.SUGGESTED_AIRTABLE_FIELDS =
          t.WRITE_AIRTABLE_FIELDS =
          t.READ_ONLY_AIRTABLE_FIELDS =
            void 0),
        (t.generateJsonSchemaFromFields = function (e) {
          let t = {},
            a = [];
          for (let i of e)
            (t[i.name] = n._(
              {},
              {
                barcode: { type: "string" },
                checkbox: { type: "boolean" },
                currency: { type: "number" },
                date: { type: "string", format: "date" },
                dateTime: { type: "string", format: "date-time" },
                duration: { type: "number" },
                email: { type: "string", format: "email" },
                multilineText: { type: "string" },
                multipleAttachments: {
                  type: "array",
                  items: { type: "string", format: "uri" },
                },
                multipleSelects: { type: "array", items: { type: "string" } },
                multipleRecordLinks: {
                  type: "array",
                  items: { type: "string" },
                },
                number: { type: "number" },
                percent: { type: "number" },
                phoneNumber: { type: "string" },
                rating: { type: "number" },
                richText: { type: "string" },
                singleLineText: { type: "string" },
                singleSelect: { type: "string" },
                url: { type: "string", format: "uri" },
              }[i.type] || { type: "string" },
              i.description ? { description: i.description } : {}
            )),
              a.push(i.name);
          return { type: "object", properties: t, required: a };
        });
      let i = a(266434);
      (t.READ_ONLY_AIRTABLE_FIELDS = [
        "autoNumber",
        "button",
        "createdBy",
        "createdTime",
        "externalSyncSource",
        "formula",
        "lastModifiedBy",
        "lastModifiedTime",
        "multipleLookupValues",
        "rollup",
        "count",
        "aiText",
      ]),
        (t.WRITE_AIRTABLE_FIELDS = [
          "barcode",
          "checkbox",
          "currency",
          "date",
          "dateTime",
          "duration",
          "email",
          "multilineText",
          "multipleAttachments",
          "multipleCollaborators",
          "multipleRecordLinks",
          "multipleSelects",
          "number",
          "percent",
          "phoneNumber",
          "rating",
          "richText",
          "singleCollaborator",
          "singleLineText",
          "singleSelect",
          "url",
        ]),
        (t.SUGGESTED_AIRTABLE_FIELDS = [
          "barcode",
          "checkbox",
          "currency",
          "date",
          "dateTime",
          "duration",
          "email",
          "multilineText",
          "multipleAttachments",
          "multipleRecordLinks",
          "multipleSelects",
          "number",
          "percent",
          "phoneNumber",
          "rating",
          "richText",
          "singleLineText",
          "singleSelect",
          "url",
        ]),
        (t.PRETTY_SUGGESTED_AIRTABLE_FIELDS = {
          barcode: "Barcode",
          checkbox: "Checkbox",
          currency: "Currency",
          date: "Date",
          dateTime: "Date & time",
          duration: "Duration",
          email: "Email",
          multilineText: "Long text",
          multipleAttachments: "Attachment",
          multipleRecordLinks: "Link to another record",
          multipleSelects: "Multiple select",
          number: "Number",
          percent: "Percent",
          phoneNumber: "Phone Number",
          rating: "Rating",
          richText: "Rich text",
          singleLineText: "Single line text",
          singleSelect: "Single select",
          url: "URL",
        }),
        (t.airtableFieldSchema = i.z.object({
          id: i.z.string(),
          name: i.z.string(),
          description: i.z.string().optional(),
          type: i.z.enum(t.SUGGESTED_AIRTABLE_FIELDS),
          linkedTableId: i.z.string().optional(),
        }));
    },
    116196: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    191828: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    403531: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.convertSheetHeadersToZodSchema =
          t.GOOGLE_SHEET_COLUMN_TYPE_OPTIONS =
          t.GOOGLE_SHEETS_COLUMN_TYPES =
            void 0),
        (t.determineGoogleSheetsColumnType = function (e) {
          if (null == e) return { type: "string" };
          if (
            !0 === e ||
            !1 === e ||
            "TRUE" === e ||
            "FALSE" === e ||
            "True" === e ||
            "False" === e
          )
            return { type: "boolean" };
          if (!isNaN(Number(e)) && "" !== e) return { type: "number" };
          if (
            /^\d{1,4}[-/\.]\d{1,2}[-/\.]\d{1,4}(?: \d{1,2}:\d{1,2}(?::\d{1,2})?)?$/.test(
              e
            ) ||
            /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?Z?$/.test(e) ||
            /^[a-zA-Z]{3}\s\d{1,2},\s\d{4}/.test(e) ||
            ("string" == typeof e &&
              e.includes("/") &&
              3 === e.split("/").length)
          )
            try {
              let t = new Date(e);
              if (
                !isNaN(t.getTime()) &&
                t.getFullYear() > 1900 &&
                2100 > t.getFullYear()
              )
                return { type: "date" };
            } catch (e) {}
          return { type: "string" };
        });
      let n = a(266434);
      (t.GOOGLE_SHEETS_COLUMN_TYPES = [
        "string",
        "number",
        "date",
        "dropdown",
        "boolean",
      ]),
        (t.GOOGLE_SHEET_COLUMN_TYPE_OPTIONS = [
          { label: "Text", value: "string" },
          { label: "Number", value: "number" },
          { label: "Date", value: "date" },
          { label: "Dropdown", value: "dropdown" },
          { label: "True/False", value: "boolean" },
        ]),
        (t.convertSheetHeadersToZodSchema = (e) => {
          let t = {
              string: n.z.string(),
              number: n.z.number(),
              boolean: n.z.boolean(),
              date: n.z.string(),
              dropdown: n.z.string(),
            },
            a = {};
          for (let n of e) a[n.name] = t[n.type];
          return n.z.object(a);
        });
    },
    674325: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    49974: function (e, t, a) {
      var n = Object.create
          ? function (e, t, a, n) {
              void 0 === n && (n = a);
              var i = Object.getOwnPropertyDescriptor(t, a);
              (!i ||
                ("get" in i ? !t.__esModule : i.writable || i.configurable)) &&
                (i = {
                  enumerable: !0,
                  get: function () {
                    return t[a];
                  },
                }),
                Object.defineProperty(e, n, i);
            }
          : function (e, t, a, n) {
              void 0 === n && (n = a), (e[n] = t[a]);
            },
        i = function (e, t) {
          for (var a in e)
            "default" === a ||
              Object.prototype.hasOwnProperty.call(t, a) ||
              n(t, e, a);
        };
      Object.defineProperty(t, "__esModule", { value: !0 }),
        i(a(435595), t),
        i(a(403531), t),
        i(a(116196), t),
        i(a(191828), t),
        i(a(1442), t),
        i(a(198300), t),
        i(a(472210), t),
        i(a(674325), t),
        i(a(540359), t);
    },
    1442: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    472210: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    540359: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    198300: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    742157: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.getZiteMetadataRequestForIntegration = void 0),
        (t.getZiteMetadataRequestForIntegration = (e, t) => {
          if ("airtable" === t.type) {
            let a = Object.values(e.integrations)
              .filter((e) => "airtable" === e.serviceType)
              .map((e) => e.settings.baseId)
              .filter(Boolean);
            return {
              serviceId: t.id,
              serviceType: t.type,
              settings: { baseIds: a },
            };
          }
          if ("googlesheets" === t.type) {
            let a = Object.values(e.integrations)
              .filter((e) => "googlesheets" === e.serviceType)
              .map((e) => e.settings.spreadsheetId)
              .filter(Boolean);
            return {
              serviceId: t.id,
              serviceType: t.type,
              settings: { spreadsheetIds: a },
            };
          }
          return { serviceId: t.id, serviceType: t.type, settings: {} };
        });
    },
    25246: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 });
      let n = a(835477),
        i = a(805010);
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.hasActualChanges =
          t.hasInvalidFieldName =
          t.getOnlyZiteIntegrationOfServiceType =
          t.getAllZiteIntegrationsWithServiceType =
          t.isValidApiKey =
          t.isValidIntegration =
          t.getGoogleSheetsNameMappingsFromMetadata =
          t.getAirtableBaseNameMappingsFromMetadata =
          t.getDatabasesBaseNameMappingsFromMetadata =
          t.getIntegrationNameMapping =
          t.sanitizeAsSafeJavascriptIdentifier =
          t.INTEGRATION_UTILS =
          t.removeObsoleteMappings =
            void 0);
      let r = a(298784),
        o = /^key[a-zA-Z0-9]{14}$/;
      (t.removeObsoleteMappings = (e, t) =>
        Object.fromEntries(
          Object.entries(e).filter((e) => {
            let [a] = e;
            return a in t;
          })
        )),
        (t.INTEGRATION_UTILS = {
          databases: {
            name: "Zite database",
            requiresMetadata: !0,
            hideDoneButton: !1,
            getIsIntegrationValid: (e) => {
              let { basePublicIdentifier: t } = e;
              return !!t;
            },
            updateIntegrationSettingsAfterMetadataUpdate: (e, a) => {
              let r = e.nameMappings,
                o = (0, t.getDatabasesBaseNameMappingsFromMetadata)(a),
                s = n._({}, r);
              if (!o) return e;
              for (let e in o.tables) {
                let a = o.tables[e],
                  n = r.tables[e];
                if (!n) {
                  s.tables[e] = a;
                  continue;
                }
                let i = { mapping: n.mapping || a.mapping, fields: {} };
                for (let e in a.fields) {
                  var l;
                  let t = a.fields[e],
                    r = null === (l = n.fields) || void 0 === l ? void 0 : l[e];
                  i.fields[e] = r || t;
                }
                (i.fields = (0, t.removeObsoleteMappings)(i.fields, a.fields)),
                  (s.tables[e] = i);
              }
              return (
                (s.tables = (0, t.removeObsoleteMappings)(s.tables, o.tables)),
                i._(n._({}, e), {
                  nameMappings: {
                    mapping:
                      e.basePublicIdentifier === a.id && s.mapping.sdkName
                        ? e.nameMappings.mapping
                        : o.mapping,
                    tables: s.tables,
                  },
                })
              );
            },
            requiredTemplateFields: ["basePublicIdentifier"],
          },
          fillout: {
            name: "Fillout",
            getIsIntegrationValid: (e) => {
              let { formId: t } = e;
              return !!t;
            },
            requiresMetadata: !1,
            updateIntegrationSettingsAfterMetadataUpdate: void 0,
            requiredTemplateFields: ["formId", "formTitle"],
          },
          airtable: {
            name: "Airtable",
            getIsIntegrationValid: (e) => {
              let { baseId: t, nameMappings: a } = e;
              return (
                !!t &&
                !!(null == a ? void 0 : a.bases) &&
                Object.keys(a.bases).length > 0
              );
            },
            requiresMetadata: !0,
            updateIntegrationSettingsAfterMetadataUpdate: (e, a) => {
              let r = (0, t.getAirtableBaseNameMappingsFromMetadata)(
                a,
                e.baseId
              );
              if (!r) return e;
              let o = ((e, a) => {
                let i = n._({}, e);
                for (let n in a) {
                  let s = a[n],
                    l = e[n];
                  if (!l) {
                    i[n] = s;
                    continue;
                  }
                  let d = { mapping: l.mapping || s.mapping, tables: {} };
                  for (let e in s.tables) {
                    var r, o;
                    let a = s.tables[e],
                      n =
                        null === (r = l.tables) || void 0 === r ? void 0 : r[e];
                    if (!n) {
                      d.tables[e] = a;
                      continue;
                    }
                    let i = { mapping: n.mapping || a.mapping, fields: {} };
                    for (let e in a.fields) {
                      let t = a.fields[e],
                        r =
                          null === (o = n.fields) || void 0 === o
                            ? void 0
                            : o[e];
                      i.fields[e] = r || t;
                    }
                    (i.fields = (0, t.removeObsoleteMappings)(
                      i.fields,
                      a.fields
                    )),
                      (d.tables[e] = i);
                  }
                  (d.tables = (0, t.removeObsoleteMappings)(
                    d.tables,
                    s.tables
                  )),
                    (i[n] = d);
                }
                return (0, t.removeObsoleteMappings)(i, a);
              })(e.nameMappings.bases, { [e.baseId]: r });
              return i._(n._({}, e), { nameMappings: { bases: o } });
            },
            requiredTemplateFields: ["baseId"],
          },
          slack: {
            name: "Slack",
            getIsIntegrationValid: (e) => {
              let {} = e;
              return !0;
            },
            requiresMetadata: !1,
            updateIntegrationSettingsAfterMetadataUpdate: void 0,
            requiredTemplateFields: ["channelId", "channel"],
          },
          openai: {
            name: "OpenAI",
            getIsIntegrationValid: () => !0,
            requiresMetadata: !1,
            updateIntegrationSettingsAfterMetadataUpdate: void 0,
            requiredTemplateFields: [],
          },
          googlesheets: {
            name: "Google Sheets",
            getIsIntegrationValid: (e) => {
              let { spreadsheetId: t, nameMappings: a } = e;
              return (
                !!t &&
                !!(null == a ? void 0 : a.spreadsheets) &&
                Object.keys(a.spreadsheets).length > 0
              );
            },
            updateIntegrationSettingsAfterMetadataUpdate: (e, a) => {
              let r = (0, t.getGoogleSheetsNameMappingsFromMetadata)(
                a,
                e.spreadsheetId
              );
              if (!r) return e;
              let o = ((e, a) => {
                let i = n._({}, e);
                for (let n in a) {
                  let s = a[n],
                    l = e[n];
                  if (!l) {
                    i[n] = s;
                    continue;
                  }
                  let d = { mapping: l.mapping || s.mapping, sheets: {} };
                  for (let e in s.sheets) {
                    var r, o;
                    let a = s.sheets[e],
                      n =
                        null === (r = l.sheets) || void 0 === r ? void 0 : r[e];
                    if (!n) {
                      d.sheets[e] = a;
                      continue;
                    }
                    let i = { mapping: n.mapping || a.mapping, columns: {} };
                    for (let e in a.columns) {
                      let t = a.columns[e],
                        r =
                          null === (o = n.columns) || void 0 === o
                            ? void 0
                            : o[e];
                      i.columns[e] = r || t;
                    }
                    (i.columns = (0, t.removeObsoleteMappings)(
                      i.columns,
                      a.columns
                    )),
                      (d.sheets[e] = i);
                  }
                  (d.sheets = (0, t.removeObsoleteMappings)(
                    d.sheets,
                    s.sheets
                  )),
                    (i[n] = d);
                }
                return (0, t.removeObsoleteMappings)(i, a);
              })(e.nameMappings.spreadsheets || {}, { [e.spreadsheetId]: r });
              return i._(n._({}, e), { nameMappings: { spreadsheets: o } });
            },
            requiresMetadata: !0,
            requiredTemplateFields: [],
          },
        });
      let s = (e) => (e ? e.charAt(0).toUpperCase() + e.slice(1) : ""),
        l = new Set([
          "break",
          "case",
          "catch",
          "class",
          "const",
          "continue",
          "debugger",
          "default",
          "delete",
          "do",
          "else",
          "export",
          "extends",
          "finally",
          "for",
          "function",
          "if",
          "import",
          "in",
          "instanceof",
          "new",
          "return",
          "super",
          "switch",
          "this",
          "throw",
          "try",
          "typeof",
          "var",
          "void",
          "while",
          "with",
          "yield",
          "enum",
          "await",
          "implements",
          "package",
          "protected",
          "interface",
          "private",
          "public",
        ]);
      (t.sanitizeAsSafeJavascriptIdentifier = (e) => {
        if (!e || "string" != typeof e) return "_";
        let t = e.replace(/[^\w$]/g, "_").replace(/^(\d)/, "_$1");
        return l.has(t) && (t = "_".concat(t)), t || "_";
      }),
        (t.getIntegrationNameMapping = (e, a, n) => {
          if (!e || "string" != typeof e)
            return { originalName: "", sdkName: "_" };
          let i = e
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-zA-Z0-9_ $]/g, "")
              .trim(),
            o = (0, t.sanitizeAsSafeJavascriptIdentifier)((0, r.camelCase)(i));
          if (null == n ? void 0 : n.includes(o)) {
            let t = n.filter((e) => e.startsWith(o)).length,
              i = "".concat(o).concat(t);
            return { originalName: e, sdkName: a ? s(i) : i };
          }
          return { originalName: e, sdkName: a ? s(o) : o };
        }),
        (t.getDatabasesBaseNameMappingsFromMetadata = (e) => {
          let a = [],
            n = [],
            i = {
              mapping: (0, t.getIntegrationNameMapping)(e.name, !0),
              tables: {},
            };
          for (let r of e.tables || []) {
            let e = (0, t.getIntegrationNameMapping)(r.name, !0, n);
            n.push(e.sdkName);
            let o = { mapping: e, fields: {} };
            for (let e of r.fields || []) {
              let n = (0, t.getIntegrationNameMapping)(e.name, !1, a);
              a.push(n.sdkName), (o.fields[e.id] = { mapping: n });
            }
            i.tables[r.id] = o;
          }
          return i;
        }),
        (t.getAirtableBaseNameMappingsFromMetadata = (e, a) => {
          var n;
          let i = e[a];
          if (!i) return;
          let r = [],
            o = [],
            s = {
              mapping: (0, t.getIntegrationNameMapping)(i.name, !0),
              tables: {},
            };
          for (let e of (null === (n = i.info) || void 0 === n
            ? void 0
            : n.tables) || []) {
            let a = (0, t.getIntegrationNameMapping)(e.name, !0, o);
            o.push(a.sdkName);
            let n = { mapping: a, fields: {} };
            for (let a of e.fields || []) {
              let e = (0, t.getIntegrationNameMapping)(a.name, !1, r);
              r.push(e.sdkName), (n.fields[a.id] = { mapping: e });
            }
            s.tables[e.id] = n;
          }
          return s;
        }),
        (t.getGoogleSheetsNameMappingsFromMetadata = (e, a) => {
          let n = e.schema[a];
          if (!n) return;
          let i = [],
            r = [],
            o = {
              mapping: (0, t.getIntegrationNameMapping)(n.name, !0),
              sheets: {},
            };
          for (let e of n.sheets || []) {
            let a = (0, t.getIntegrationNameMapping)(e.title, !0, r);
            r.push(a.sdkName);
            let n = { mapping: a, columns: {} };
            for (let a of e.columnHeaders || []) {
              let e = (0, t.getIntegrationNameMapping)(a.name, !1, i);
              i.push(e.sdkName),
                (n.columns[a.developerMetadataId] = { mapping: e });
            }
            o.sheets[e.sheetId] = n;
          }
          return o;
        }),
        (t.isValidIntegration = (e, a) =>
          t.INTEGRATION_UTILS[e].getIsIntegrationValid(a.settings)),
        (t.isValidApiKey = (e) => "" !== e && (!!e.match(o) || e.length > 50)),
        (t.getAllZiteIntegrationsWithServiceType = (e, t) => {
          let a = {};
          return (
            Object.keys(e)
              .filter((a) => (e[a].serviceType || a) === t)
              .forEach((t) => {
                a[t] = e[t];
              }),
            a
          );
        }),
        (t.getOnlyZiteIntegrationOfServiceType = (e, a) => {
          let n = (0, t.getAllZiteIntegrationsWithServiceType)(e, a),
            i = Object.keys(n).length >= 1 ? Object.keys(n)[0] : void 0;
          return { integration: i ? n[i] : void 0, integrationId: i };
        }),
        (t.hasInvalidFieldName = (e) => e.includes("_") && !/[a-zA-Z]/.test(e)),
        (t.hasActualChanges = (e) => {
          if (
            e.integrations ||
            e.authConfiguration ||
            e.authenticationThemeOverrides ||
            e.authenticationSettings
          )
            return !0;
          let t = e.files && e.files.length > 0,
            a = e.workflows && e.workflows.length > 0;
          return !!(t || a);
        });
    },
    307258: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    431644: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    79421: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.___ZITE_EXPORT_VERSION___ = void 0),
        (t.___ZITE_EXPORT_VERSION___ = 3);
    },
    836032: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.groupModelsByCompany =
          t.getModelsByCompany =
          t.getModelConfig =
          t.USER_SELECTABLE_MODELS =
            void 0),
        (t.USER_SELECTABLE_MODELS = [
          {
            id: "claude-4-sonnet-20250514",
            name: "Claude Sonnet 4",
            company: "anthropic",
            displayName: "Claude Sonnet 4",
            shortName: "Sonnet 4",
            description:
              "Balanced quality and speed, recommended for most tasks",
            strengths: ["Best overall balance", "Code generation"],
            isExpensive: !1,
            speed: 4,
            intelligence: 4,
            costRating: 3,
          },
          {
            id: "gpt-5",
            name: "GPT-5",
            company: "openai",
            displayName: "GPT-5",
            shortName: "GPT-5",
            description: "OpenAI's most advanced model",
            strengths: [
              "Superior reasoning",
              "Advanced code generation",
              "Complex problem solving",
            ],
            weaknesses: ["Slower response times"],
            isExpensive: !1,
            speed: 3,
            intelligence: 5,
            costRating: 3,
          },
        ]),
        (t.getModelConfig = (e) =>
          t.USER_SELECTABLE_MODELS.find((t) => t.id === e)),
        (t.getModelsByCompany = (e) =>
          t.USER_SELECTABLE_MODELS.filter((t) => t.company === e)),
        (t.groupModelsByCompany = () => {
          let e = { anthropic: [], openai: [], groq: [] };
          for (let a of ["anthropic", "openai", "groq"])
            e[a] = (0, t.getModelsByCompany)(a);
          return e;
        });
    },
    214682: function (e, t, a) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.parseLocationInfo = t.SandboxSchema = void 0);
      let n = a(266434);
      (t.SandboxSchema = n.z.object({
        url: n.z.string(),
        machineId: n.z.string(),
        sandboxId: n.z.string(),
        expires: n.z.number(),
      })),
        (t.parseLocationInfo = (e) => {
          let [t, a, n] = e.split("|");
          return {
            fileName: t,
            line: parseInt(a || "0", 10),
            column: parseInt(n || "0", 10),
          };
        });
    },
    11685: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ZITE_SERVICE_TYPES_WITH_METADATA_REFRESH =
          t.ZITE_OAUTH_SERVICE_TYPES =
          t.ZITE_OAUTH_SERVICE_TYPES_WITH_REFRESH =
          t.ZITE_SERVICE_TYPES =
            void 0),
        (t.ZITE_SERVICE_TYPES = [
          "slack",
          "airtable",
          "openai",
          "googlesheets",
          "fillout",
          "databases",
        ]),
        (t.ZITE_OAUTH_SERVICE_TYPES_WITH_REFRESH = [
          "airtable",
          "googlesheets",
        ]),
        (t.ZITE_OAUTH_SERVICE_TYPES = [
          ...t.ZITE_OAUTH_SERVICE_TYPES_WITH_REFRESH,
          "fillout",
          "slack",
        ]),
        (t.ZITE_SERVICE_TYPES_WITH_METADATA_REFRESH = [
          "airtable",
          "googlesheets",
          "databases",
        ]);
    },
    273254: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.ZITE_CLONEABLE_TEMPLATE_CATEGORIES = void 0),
        (t.ZITE_CLONEABLE_TEMPLATE_CATEGORIES = {
          apps: { name: "Apps" },
          sites: { name: "Sites" },
          dashboards: { name: "Dashboards" },
          portals: { name: "Portals" },
          internalTools: { name: "Internal Tools" },
        });
    },
    41639: function (e, t) {
      Object.defineProperty(t, "__esModule", { value: !0 });
    },
    29993: function (e, t, a) {
      var n;
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.OLD_PLAIN_FALLBACK_THEME = void 0);
      let i = (n = a(871866)) && n.__esModule ? n : { default: n };
      t.OLD_PLAIN_FALLBACK_THEME = {
        theme: {
          formSizing: "small",
          backgroundColor: i.default.gray[100],
          formPosition: "center",
          imageBrightness: 1,
          questionsBackgroundColor: i.default.white,
          primaryColor: i.default.blue[500],
          questionsColor: i.default.gray[700],
          answersColor: i.default.gray[600],
        },
        displayName: "Light",
        galleryThemeId: "plain",
      };
    },
    39945: function (e, t, a) {
      var n;
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.THEMES_CONFIG =
          t.themeToPrompt =
          t.getRandomThemeFromCategory =
          t.getThemesByCategory =
          t.THEMES =
            void 0);
      let i = (n = a(727124)) && n.__esModule ? n : { default: n };
      t.THEMES = [
        "light-shadcn",
        "linear",
        "stripe",
        "attio",
        "cyberpunk",
        "apple",
        "brutalist",
        "glassmorphism",
        "retroCounter",
        "neumorphism",
        "claymorphism",
        "retro",
        "nordic",
        "spaceAge",
        "biophilic",
      ];
      let r = (e) => {
        if (e.includes("gradient")) {
          let t = e.match(/#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}|rgba?\([^)]+\)/);
          if (t) {
            let e = t[0];
            try {
              let t = (0, i.default)(e).hsl(),
                a = parseFloat((t.hue() || 0).toFixed(1)),
                n = parseFloat(t.saturationl().toFixed(1)),
                r = parseFloat(t.lightness().toFixed(1));
              return "hsl("
                .concat(a, ", ")
                .concat(n, "%, ")
                .concat(r, "%) (gradient background)");
            } catch (e) {}
          }
          return "gradient background (multiple colors)";
        }
        try {
          let t = (0, i.default)(e).hsl(),
            a = parseFloat((t.hue() || 0).toFixed(1)),
            n = parseFloat(t.saturationl().toFixed(1)),
            r = parseFloat(t.lightness().toFixed(1));
          return "hsl(".concat(a, ", ").concat(n, "%, ").concat(r, "%)");
        } catch (t) {
          return console.warn("Unable to parse color: ".concat(e)), e;
        }
      };
      (t.getThemesByCategory = (e) =>
        t.THEMES.filter((a) => t.THEMES_CONFIG[a].categories.includes(e))),
        (t.getRandomThemeFromCategory = (e) => {
          let a = (0, t.getThemesByCategory)(e);
          if (0 === a.length) return null;
          let n = Math.floor(Math.random() * a.length);
          return a[n];
        }),
        (t.themeToPrompt = (e) => {
          let a = t.THEMES_CONFIG[e],
            n = r(a.primaryColor),
            i = r(a.backgroundColor),
            o = r(a.textColor),
            s = a.accentColor ? r(a.accentColor) : void 0,
            l = a.secondaryColor ? r(a.secondaryColor) : void 0;
          return "\nTheme: "
            .concat(a.name, "\nDescription: ")
            .concat(a.description, "\n\nCore Color Palette:\n- Primary Color: ")
            .concat(n, "\n- Background Color: ")
            .concat(i, "\n- Text Color: ")
            .concat(o, "\n")
            .concat(s ? "- Accent Color (use sparingly): ".concat(s) : "", "\n")
            .concat(
              l ? "- Secondary Color (use sparingly): ".concat(l) : "",
              "\n\nDesign Elements:\n- Border Radius: "
            )
            .concat(a.borderRadius, "\n- Font Family: ")
            .concat(a.fontFamily, "\n\nStyle Guidance:\n")
            .concat(a.styleNotes, "\n  ");
        }),
        (t.THEMES_CONFIG = {
          "light-shadcn": {
            displayName: "Light Modern",
            displayDescription:
              "Clean and minimal with soft shadows for a professional interface.",
            name: "Light Mode",
            description:
              "A clean, minimal light theme with subtle shadows and soft contrast. Perfect for professional applications that need a bright, accessible interface.",
            categories: ["professional", "modern", "minimalist"],
            primaryColor: "#0070f3",
            backgroundColor: "#ffffff",
            textColor: "#111827",
            accentColor: "#10B981",
            borderRadius: "medium",
            fontFamily: "Inter, system-ui, sans-serif",
            styleNotes:
              "Focus on a monochromatic palette based on the primary color with minimal color usage. Use ample white space, subtle shadows for elevation, and minimal decorative elements. Prioritize readability and clarity.",
          },
          retro: {
            displayName: "Terminal Retro",
            displayDescription:
              "Nostalgic green-on-dark theme with pixel-perfect details and monospace fonts.",
            name: "Retro Computing",
            description:
              "A nostalgic theme inspired by early computing interfaces. Features pixel-perfect details, monospaced fonts, and a vintage color palette.",
            categories: ["retro", "technical"],
            primaryColor: "#33FF33",
            backgroundColor: "#000033",
            textColor: "#33FF33",
            accentColor: "#FFCC00",
            borderRadius: "none",
            fontFamily: "JetBrains Mono, monospace",
            styleNotes:
              "Focus on the classic terminal green-on-dark aesthetic. Use the accent color only for critical interactive elements or alerts. Employ monospaced typography, pixel art decorations, and sharp edges. Consider subtle scanline effects and cursor animations, but maintain the two-color (green-on-dark) foundation for most UI elements.",
          },
          linear: {
            displayName: "Dark Minimal",
            displayDescription:
              "Sophisticated dark theme with blue accents for a distraction-free experience.",
            name: "Dark Minimal",
            description:
              "A sophisticated, minimalist theme with a sleek product interface aesthetic. Features a clean dark aesthetic with subtle blue accents, precise typography, and ultra-minimal UI elements designed for focus and productivity. Emphasizes negative space and purposeful interactions.",
            categories: ["professional", "minimalist", "modern"],
            primaryColor: "#5E6AD2",
            backgroundColor: "#222326",
            textColor: "#F4F5F8",
            accentColor: "#5E6AD2",
            borderRadius: "medium",
            fontFamily: "Inter, system-ui, sans-serif",
            styleNotes:
              "Design for focus and clarity with generous whitespace and purposeful restraint. Use minimal decoration and subtle transitions. Prefer monochromatic UI with the blue accent used sparingly for interactive states. Typography should be clean, precise, and lightweight with balanced hierarchies. Interface elements should feel weightless and intentional, with refined shadows only for necessary depth. Prioritize content over chrome - every element must serve a functional purpose.",
          },
          stripe: {
            displayName: "Gradient Vibrant",
            displayDescription:
              "Modern theme with smooth purple-blue-coral gradients on a clean interface.",
            name: "Gradient Vibrant",
            description:
              "A modern, vibrant theme with dynamic gradient aesthetics. Features smooth purple-to-blue-to-coral gradients, clean geometric forms, and premium fintech-inspired styling. Combines professional credibility with contemporary visual flair and subtle animations.",
            categories: ["modern", "professional", "creative"],
            primaryColor: "#635BFF",
            backgroundColor: "#FFFFFF",
            textColor: "#1A1F36",
            accentColor: "#00D4FF",
            secondaryColor: "#FF6B6C",
            borderRadius: "medium",
            fontFamily: "Inter, system-ui, sans-serif",
            styleNotes:
              "Emphasize the sleek, modern feel with subtle purple-to-blue-to-coral gradients as visual accents and payment-inspired confidence. Main content should use clean white backgrounds with ample spacing. Use the primary purple for interactive elements, and the accent blue and secondary coral sparingly for highlights. Typography should be crisp with clear hierarchies. Elements should have subtle shadows and refined animations for a premium fintech feel. Design should convey trust and professionalism while maintaining a contemporary, forward-thinking edge.",
          },
          apple: {
            displayName: "Refined Minimal",
            displayDescription:
              "Elegant light theme with subtle shadows and understated animations.",
            name: "Refined Minimal",
            description:
              "A refined, elegant theme with premium hardware-inspired design language. Features ultra-clean typography, subtle depth through layering, translucent overlays, and meticulously crafted micro-interactions. Emphasizes restraint, precision, and understated luxury.",
            categories: ["minimalist", "modern"],
            primaryColor: "#0066CC",
            backgroundColor: "#F5F5F7",
            textColor: "#1D1D1F",
            accentColor: "#007AFF",
            secondaryColor: "#86868B",
            borderRadius: "large",
            fontFamily:
              "SF Pro Display, -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
            styleNotes:
              "Embrace a minimalist aesthetic with ample white space and razor-focused content presentation. Use thin dividers and subtle depth through layering rather than bold shadows. Employ translucency for UI elements that overlay content, creating a sense of premium materiality. Prefer monochromatic color schemes with the blue accent used only for important interactive elements. Typography should be clean, lightweight, and precisely aligned with meticulous attention to spacing. Animations should be subtle, purposeful, and fluid - adding delight without drawing attention. The interface should feel effortless, responsive, and refined, with obsessive attention to micro-details creating an impression of premium quality.",
          },
          brutalist: {
            displayName: "Raw Brutalist",
            displayDescription:
              "Bold, uncompromising design with high contrast and unconventional layouts.",
            name: "Brutalist",
            description:
              'A raw, uncompromising design inspired by Brutalist architecture and web design. Features high contrast, exposed structures, unconventional layouts, and an intentionally "undesigned" aesthetic.',
            categories: ["bold", "creative"],
            primaryColor: "#000000",
            backgroundColor: "#FFFFFF",
            textColor: "#000000",
            accentColor: "#FF0000",
            secondaryColor: "#0000FF",
            borderRadius: "none",
            fontFamily: "Helvetica Neue, Arial, sans-serif",
            styleNotes:
              'Embrace raw, unpolished aesthetics with exposed structures and functional elements. Use stark contrasts, asymmetrical layouts, and overlapping elements. Typography should be bold, oversized, and often set in unexpected positions. Favor monochrome with occasional harsh color accents. Avoid decorative elements, shadows, or gradients - instead use thick borders, visible grid systems, and intentionally "broken" layouts. Interactive elements should be obvious and utilitarian rather than elegant. The overall aesthetic should feel bold, challenging, and deliberately against conventional design principles.',
          },
          glassmorphism: {
            displayName: "Frosted Glass",
            displayDescription:
              "Modern interface with translucent elements and subtle blur effects.",
            name: "Glassmorphism",
            description:
              "A modern interface style featuring translucent, frosted glass effects. Elements appear as if made from transparent materials with subtle blur effects and thin borders creating depth and hierarchy.",
            categories: ["creative"],
            primaryColor: "rgba(255, 255, 255, 0.7)",
            backgroundColor:
              "linear-gradient(135deg, #A8BFFF 0%, #884DFF 100%)",
            textColor: "#2A2A3A",
            accentColor: "rgba(255, 255, 255, 0.9)",
            secondaryColor: "rgba(138, 130, 247, 0.5)",
            borderRadius: "large",
            fontFamily: "Poppins, sans-serif",
            styleNotes:
              "Create a sense of depth using layered transparency with backdrop filters for frosted glass effects. Use subtle, thin borders (1px) with low opacity white to define element boundaries. Employ gentle shadows and highlights to enhance the glass-like appearance. Background should feature subtle gradients or blurred imagery. Typography should be clean and medium-weight for readability against variable backgrounds. Element overlapping should create interesting visual effects through transparency. Colors should appear to blend where elements overlap. The interface should feel light, modern, and have a sense of depth without heavy shadows.",
          },
          cyberpunk: {
            displayName: "Neon Futuristic",
            displayDescription:
              "High-contrast theme with glowing neon accents and immersive digital aesthetic.",
            name: "Cyberpunk",
            description:
              "A high-contrast, neon-infused futuristic theme inspired by cyberpunk aesthetics. Features dark backgrounds with vibrant, glowing accents, sharp angles, and technological motifs creating an immersive digital world.",
            categories: ["bold", "creative", "retro"],
            primaryColor: "#FF00FF",
            backgroundColor: "#0A0B17",
            textColor: "#E0E0F0",
            accentColor: "#00FFFF",
            secondaryColor: "#FFFC00",
            borderRadius: "small",
            fontFamily: "Chakra Petch, Orbitron, monospace",
            styleNotes:
              "Create a futuristic, digital aesthetic with glowing neon elements against dark backgrounds. Use RGB split/glitch effects and scan lines sparingly. Employ angular, geometric shapes with occasional diagonal elements. Typography should feature tech-inspired fonts with variable weights. Add subtle green/blue/purple color shifts to deep backgrounds. Interface elements should appear to glow or have illuminated edges. Consider subtle background animations resembling code or data flows. Use grid-based layouts with sharp, precise alignment. The overall feel should be immersive, high-tech, and slightly dystopian, like a futuristic computer interface.",
          },
          neumorphism: {
            displayName: "Soft UI",
            displayDescription:
              "Tactile design with soft shadows creating extruded or inset elements.",
            name: "Neumorphism",
            description:
              'A subtle, tactile design system featuring soft shadows and highlights that create the illusion of extruded or inset elements. This "soft UI" creates interfaces that appear physically touchable with a monochromatic, minimalist aesthetic.',
            categories: [],
            primaryColor: "#4D7CFE",
            backgroundColor: "#E0E5EC",
            textColor: "#444452",
            accentColor: "#FF3860",
            secondaryColor: "#3AE374",
            borderRadius: "large",
            fontFamily: "Nunito, system-ui, sans-serif",
            styleNotes:
              "Create the illusion of physical, dimensional surfaces through carefully balanced light and shadow. Elements should appear either extruded from the surface or pressed into it. Use paired shadows (dark on bottom-right, light on top-left) to create this effect. Keep color usage minimal - the interface should be largely monochromatic with accent colors used sparingly. Avoid strong gradients or harsh contrasts. Elements should have generous spacing and padding. Border radius should be consistent across all elements. Active states should appear pressed in (inset). The interface should feel soft, calm, and physically interactive, with a sense of tactile dimension.",
          },
          claymorphism: {
            displayName: "Soft Clay",
            displayDescription:
              "Playful design with puffy elements, rounded corners, and soft shadows.",
            name: "Claymorphism",
            description:
              "A playful, tactile design featuring soft, puffy elements that appear to be made of clay or soft material. Elements have depth, rounded corners, and soft shadows creating a friendly, approachable interface.",
            categories: ["playful", "creative"],
            primaryColor: "#FF7D9C",
            backgroundColor: "#FFF7FA",
            textColor: "#5E4362",
            accentColor: "#7AC9FF",
            secondaryColor: "#FFDE89",
            borderRadius: "full",
            fontFamily: "Quicksand, system-ui, sans-serif",
            styleNotes:
              "Create a soft, playful aesthetic with elements that appear puffy and three-dimensional. Use multiple soft shadows (both outer and inner) to create a clay-like appearance. Elements should have very rounded corners, generous padding, and appear slightly inflated. Colors should be soft and warm, like pastel or candy tones. Typography should be rounded and friendly. Buttons and interactive elements should appear to depress slightly when activated. Add subtle background patterns or shapes that also follow the soft, clay-like aesthetic. The interface should feel inviting, playful, and physically interactive - like toys or soft clay that can be molded.",
          },
          attio: {
            displayName: "Data Professional",
            displayDescription:
              "Clean interface with thoughtful information hierarchy and subtle accent colors.",
            name: "Data Professional",
            description:
              "A clean, professional theme optimized for data-dense interfaces. Features crisp typography, compact layouts with excellent information hierarchy, subtle purple accents, and CRM-style organization. Designed for productivity with efficient use of space and clear visual relationships.",
            categories: ["professional", "minimalist"],
            primaryColor: "#2A2F45",
            backgroundColor: "#FFFFFF",
            textColor: "#2A2F45",
            accentColor: "#5E6AD2",
            secondaryColor: "#F5F6F8",
            borderRadius: "medium",
            fontFamily: "Inter, system-ui, sans-serif",
            styleNotes:
              "Design for clarity and data density with a focus on information hierarchy. Use a clean, minimal aesthetic with subtle separators between content sections. Interface elements should be compact but with sufficient breathing room. Reserved use of color - primarily monochromatic with accent colors used for status indicators, interactive elements, and data visualization. Typography should be crisp with clear hierarchies - use weight variations more than size changes. Cards and containers should have subtle borders or background changes rather than heavy shadows. Buttons should be simple with minimal styling except for primary actions. The overall interface should feel efficient, organized, and business-appropriate while maintaining visual appeal through thoughtful spacing and alignment rather than decorative elements.",
          },
          nordic: {
            displayName: "Nordic Minimalism",
            displayDescription:
              "Serene, functional design with muted colors and natural textures.",
            name: "Nordic Minimalism",
            description:
              "A serene, functional design inspired by Scandinavian aesthetics. Features muted colors, clean lines, and natural textures creating a calm, purposeful interface that balances beauty and utility.",
            categories: ["minimalist", "professional"],
            primaryColor: "#5C6E77",
            backgroundColor: "#F8F9FA",
            textColor: "#2E3A42",
            accentColor: "#D2836C",
            secondaryColor: "#8BA891",
            borderRadius: "small",
            fontFamily: "Neue Haas Grotesk, system-ui, sans-serif",
            styleNotes:
              "Embrace minimalist principles with ample white space and deliberate restraint. Use muted, natural colors inspired by Nordic landscapes. Elements should appear light and unobtrusive with clean, functional forms and subtle textures. Typography should be clean and legible with careful attention to hierarchy. Favor understated elegance over bold statements, with minimal decorative elements. The interface should feel calm, intentional, and timeless, using contrast and spatial relationships rather than ornamentation to create visual interest.",
          },
          spaceAge: {
            displayName: "Space Age",
            displayDescription:
              "Retro-futuristic design inspired by 1960s space exploration aesthetics.",
            name: "Space Age",
            description:
              "A retro-futuristic theme inspired by 1960s space exploration aesthetics. Features rounded forms, optimistic colors, and a blend of vintage and futuristic elements creating an interface that feels both nostalgic and forward-looking.",
            categories: ["retro", "playful", "creative"],
            primaryColor: "#FF4D4D",
            backgroundColor: "#F4F6FC",
            textColor: "#11216B",
            accentColor: "#FF9900",
            secondaryColor: "#55CFCF",
            borderRadius: "full",
            fontFamily: 'Eurostile, "Space Grotesk", sans-serif',
            styleNotes:
              "Create an optimistic retro-futuristic feel with rounded forms and circular elements. Use atomic-era colors and smooth gradients. Design elements should be bold yet playful with strong geometric forms. Typography should feature modern sans-serif fonts with rounded terminals and slightly extended characters. Consider subtle starburst patterns, orbital motifs, or atomic illustrations as decorative elements. The interface should feel both nostalgic and forward-looking, capturing the optimistic futurism of the early space age while maintaining usability.",
          },
          retroCounter: {
            displayName: "Retro Playful",
            displayDescription:
              "Playful vintage-inspired design with warm cream background and colorful retro elements.",
            name: "Retro Playful",
            description:
              "A playful, colorful retro theme inspired by vintage electronic devices. Features a warm cream background with vibrant retro colors, rounded elements, and a nostalgic aesthetic reminiscent of 1970s consumer electronics.",
            categories: ["retro", "playful", "creative"],
            primaryColor: "#E74C3C",
            backgroundColor: "#F5E6D3",
            textColor: "#2C3E50",
            accentColor: "#27AE60",
            secondaryColor: "#F39C12",
            borderRadius: "large",
            fontFamily: "Courier New, monospace",
            styleNotes:
              "Create a warm, nostalgic feel with vintage electronic device aesthetics. Use the cream background as the foundation with colorful buttons and elements in retro red, green, and orange. Elements should have rounded corners and subtle depth like physical buttons or displays. Typography should use monospace fonts to evoke digital displays and early computers. Add subtle shadows and highlights to create a tactile, three-dimensional appearance. Use the accent green sparingly for positive actions, red for primary actions, and orange for secondary highlights. The interface should feel playful, warm, and reminiscent of beloved vintage electronics with a friendly, approachable character.",
          },
          biophilic: {
            displayName: "Organic Nature",
            displayDescription:
              "Nature-inspired design with organic shapes and earth tones.",
            name: "Biophilic Design",
            description:
              "A nature-inspired theme that incorporates organic shapes, natural textures, and earth tones. Creates a calming interface that mimics natural environments to reduce stress and improve focus.",
            categories: ["minimalist", "creative"],
            primaryColor: "#3A5A40",
            backgroundColor: "#F6F7F0",
            textColor: "#2F3E46",
            accentColor: "#A98467",
            secondaryColor: "#DDA15E",
            borderRadius: "medium",
            fontFamily: "Niveau Grotesk, system-ui, sans-serif",
            styleNotes:
              "Incorporate organic shapes, subtle natural textures, and earth tones throughout the interface. Avoid perfectly straight lines and geometric precision in favor of slightly irregular, natural forms. Use gentle shadows and subtle gradients inspired by natural lighting. Consider nature-inspired patterns like leaf textures or wood grain as subtle backgrounds. Typography should be clean but with a slight organic quality. The interface should feel grounded, calming, and connected to nature, creating a sense of harmony and reducing visual stress.",
          },
        });
    },
    215609: function (e, t, a) {
      var n;
      Object.defineProperty(t, "__esModule", { value: !0 }),
        (t.generateShortUUID =
          t.getUserFriendlyName =
          t.isCustomDomainRootDomain =
          t.toPascalCase =
          t.toCamelCase =
          t.toKebabCase =
            void 0),
        (t.splitPath = function (e) {
          if (!e) return [];
          let t = [],
            a = "",
            n = !1;
          for (let i = 0; i < e.length; i++) {
            let r = e[i];
            if ("[" === r) {
              a && (t.push(a), (a = "")), (n = !0);
              continue;
            }
            if (n) {
              if ("'" === r || '"' === r) continue;
              if ("]" === r) {
                n = !1;
                continue;
              }
              a += r;
              continue;
            }
            if ("." === r) {
              a && (t.push(a), (a = ""));
              continue;
            }
            a += r;
          }
          return a && t.push(a), t;
        }),
        (t.pascalOrCamelToSentenceCase = o);
      let i = (n = a(214126)) && n.__esModule ? n : { default: n },
        r = a(669243);
      function o(e) {
        return e
          .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
          .replace(/([a-z\d])([A-Z])/g, "$1 $2")
          .trim()
          .split(" ")
          .join(" ")
          .toLowerCase();
      }
      (t.toKebabCase = (e) =>
        e
          .replace(/([A-Z])([A-Z])/g, "$1-$2")
          .replace(/([a-z])([A-Z])/g, "$1-$2")
          .replace(/([a-zA-Z])(\d)/g, "$1-$2")
          .toLowerCase()),
        (t.toCamelCase = (e) =>
          e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, a) =>
            a ? a.toUpperCase() : t.toLowerCase()
          )),
        (t.toPascalCase = (e) => {
          let a = (0, t.toCamelCase)(e);
          return a.charAt(0).toUpperCase() + a.slice(1);
        }),
        (t.isCustomDomainRootDomain = (e) => {
          if (!e) return !1;
          try {
            let { subdomain: t } = (0, r.parse)(e);
            return !t;
          } catch (e) {
            return !0;
          }
        }),
        (t.getUserFriendlyName = (e) => {
          if ("src/App.tsx" === e) return "app layout";
          if ("src/index.css" === e) return "styles";
          if ("tailwind.config.ts" === e) return "color palette";
          if (!e.includes("/")) return o(e);
          {
            let t = e.split("/");
            return ""
              .concat(o(t[t.length - 1].replace(/\.[^/.]+$/, "")))
              .concat("components" === t[1] ? " component" : "");
          }
        }),
        (t.generateShortUUID = () => i.default.generate());
    },
  },
]);
