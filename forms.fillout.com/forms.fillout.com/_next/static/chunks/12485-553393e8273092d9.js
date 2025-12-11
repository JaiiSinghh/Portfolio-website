"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [12485],
  {
    26114: function (e, t, l) {
      var r = l(824246),
        a = l(266726),
        i = l.n(a),
        s = l(915964),
        n = l(368082),
        o = l(827378),
        d = l(396409);
      t.Z = (e) => {
        let { onChoose: t } = e,
          [l, a] = (0, o.useState)(""),
          [c, u] = (0, o.useState)([]),
          { loading: h, request: m } = (0, d.Q)("/admin/images", "GET"),
          { request: x } = (0, d.Q)("/admin/unsplash/download", "POST"),
          [g, f] = (0, o.useState)(!1),
          v = (0, o.useCallback)(
            i()(async (e) => {
              if (e) {
                let t = await m(void 0, void 0, "?query=".concat(e));
                t && u(t.images), f(!1);
              }
            }, 700),
            [m]
          );
        return (
          (0, o.useEffect)(() => {
            (async () => {
              if (!l) {
                let e = await m();
                e && u(e.images);
              }
            })();
          }, [l, m]),
          (0, o.useEffect)(() => {
            f(l.length > 0), v(l);
          }, [l, v]),
          (0, r.jsxs)("div", {
            className: "flex max-h-full flex-col",
            children: [
              (0, r.jsx)("div", {
                className: "p-1",
                children: (0, r.jsxs)("div", {
                  className:
                    "mb-2 flex w-full items-center gap-2 rounded-lg border border-gray-200 bg-white text-sm transition focus-within:border-gray-400",
                  children: [
                    g
                      ? (0, r.jsx)(s.default, {
                          className:
                            "pointer-events-none absolute ml-2 h-4 w-4 animate-spin text-gray-400",
                        })
                      : (0, r.jsx)(n.default, {
                          className:
                            "pointer-events-none absolute ml-2 h-4 w-4 text-gray-400",
                        }),
                    (0, r.jsx)("input", {
                      autoFocus: !0,
                      className:
                        "w-full rounded-lg py-2 pl-8 pr-3 focus:outline-none",
                      placeholder: "Search images",
                      value: l,
                      onChange: (e) => a(e.target.value),
                    }),
                  ],
                }),
              }),
              (0, r.jsxs)("div", {
                className: "mb-3 ml-2 text-xs text-gray-400",
                children: [
                  "Images by",
                  " ",
                  (0, r.jsx)("a", {
                    href: "https://unsplash.com/?utm_source=Fillout&utm_medium=referral",
                    className: "text-gray-400 underline",
                    target: "_blank",
                    rel: "noreferrer",
                    children: "Unsplash",
                  }),
                ],
              }),
              (0, r.jsx)("div", {
                className: "flex h-[400px] flex-col overflow-y-auto",
                children:
                  h && 0 === c.length
                    ? (0, r.jsx)("div", {
                        className: "mt-5 flex justify-center",
                        children: (0, r.jsx)(s.default, {
                          className: "h-4 w-4 animate-spin text-gray-400",
                        }),
                      })
                    : (0, r.jsx)("div", {
                        className: "grid grid-cols-3 gap-2",
                        children: c.map((e) =>
                          (0, r.jsxs)(
                            "div",
                            {
                              className:
                                "group relative cursor-pointer transition hover:opacity-90",
                              onClick: () => {
                                t(e.url),
                                  x({ downloadLocation: e.downloadLocation });
                              },
                              children: [
                                (0, r.jsx)("a", {
                                  href: "".concat(
                                    e.authorUrl,
                                    "?utm_source=fillout&utm_medium=referral"
                                  ),
                                  onClick: (e) => e.stopPropagation(),
                                  target: "_blank",
                                  className:
                                    "absolute bottom-0 hidden w-full justify-center rounded-b-lg bg-black/40 py-0.5 text-xs text-gray-200 hover:underline group-hover:flex",
                                  rel: "noreferrer",
                                  children: e.authorName,
                                }),
                                (0, r.jsx)("img", {
                                  src: "".concat(e.url, "&h=120"),
                                  alt: "Image from Unsplash",
                                  className:
                                    "h-[100px] w-full rounded-lg object-cover",
                                }),
                              ],
                            },
                            e.url
                          )
                        ),
                      }),
              }),
            ],
          })
        );
      };
    },
    26613: function (e, t, l) {
      var r = l(824246),
        a = l(757332),
        i = l(660790),
        s = l(374959),
        n = l(214126),
        o = l.n(n),
        d = l(719023),
        c = l(455953);
      t.Z = (e) => {
        var t;
        let {
            onChoose: l,
            onProcessFiles: n,
            acceptedFileTypes: u,
            fileTypeValidationErrorMessage: h,
            widgetIdFileUploadOverrideString: m,
            flowPublicIdOverrideString: x,
            useRawFileUrl: g,
            allowMultiple: f,
          } = e,
          v = (0, s.C)(i.mT),
          p = (0, s.C)(a.zRe),
          j = (0, s.C)(a.uCB);
        return (0, r.jsx)("div", {
          className: "",
          children: (0, r.jsx)(c.Z, {
            server: {
              process: {
                withCredentials: !0,
                url: "".concat(d.LB, "/admin/fileupload"),
                headers: {
                  "organization-id":
                    (null == v
                      ? void 0
                      : null === (t = v.id) || void 0 === t
                      ? void 0
                      : t.toString()) || "",
                  "flow-public-id": x || j,
                  "field-id": m || p,
                },
              },
            },
            allowFileTypeValidation: !0,
            fileValidateTypeLabelExpectedTypes: h,
            acceptedFileTypes: u,
            maxFiles: f ? 20 : 1,
            allowMultiple: f,
            maxFileSizeText: "File is too large",
            maxFileSizeSubText: "Max file size is 10 MB",
            maxFileSizeOverride: "10MB",
            allowReorder: !1,
            onprocessfile: (e, t) => {
              if (t && t.serverId) {
                let e = JSON.parse(t.serverId);
                e.url &&
                  l(
                    g
                      ? "".concat(e.url)
                      : "".concat(e.url, "?a=").concat(o().generate()),
                    t
                  );
              }
            },
            onProcessFiles: n,
          }),
        });
      };
    },
    533379: function (e, t, l) {
      var r = l(824246),
        a = l(719023);
      l(795440), l(827378);
      let i = (e) => {
          let { size: t, color: l } = e;
          return (0, r.jsxs)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: t,
            height: t,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: l,
            strokeWidth: 1.5,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              (0, r.jsx)("path", { d: "M4 4l11.733 16h4.267l-11.733 -16z" }),
              (0, r.jsx)("path", {
                d: "M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772",
              }),
            ],
          });
        },
        s = (e) => {
          let { size: t, color: l } = e;
          return (0, r.jsx)("svg", {
            xmlns: "http://www.w3.org/2000/svg",
            width: t,
            height: t,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: l,
            strokeWidth: 1.5,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: (0, r.jsx)("path", {
              d: "M19 7.5c-1.333 -3 -3.667 -4.5 -7 -4.5c-5 0 -8 2.5 -8 9s3.5 9 8 9s7 -3 7 -5s-1 -5 -7 -5c-2.5 0 -3 1.25 -3 2.5c0 1.5 1 2.5 2.5 2.5c2.5 0 3.5 -1.5 3.5 -5s-2 -4 -3 -4s-1.833 .333 -2.5 1",
            }),
          });
        };
      t.Z = (e) => {
        let { iconId: t, size: l, color: n } = e;
        if ("brand-x" === t) return (0, r.jsx)(i, { size: l, color: n });
        if ("brand-threads" === t) return (0, r.jsx)(s, { size: l, color: n });
        let o = ""
          .concat(a.rZ, "/icons/tabler/")
          .concat(encodeURIComponent(t), ".svg");
        return (0, r.jsx)("svg", {
          "data-src": o,
          color: n,
          style: { height: l, width: l },
          strokeWidth: 1.5,
        });
      };
    },
    260995: function (e, t, l) {
      l.d(t, {
        Z: function () {
          return O;
        },
      });
      var r = l(835477),
        a = l(805010),
        i = l(824246),
        s = l(295969),
        n = l(72263),
        o = l(614857),
        d = l(819010),
        c = l(987794),
        u = l(866919),
        h = l(871866),
        m = l.n(h),
        x = l(101704),
        g = l(518602),
        f = l(394009),
        v = l(629861),
        p = l(950609),
        j = l(734100),
        b = l(374959),
        y = l(827378),
        w = l(569363),
        N = l(818190),
        C = l(533379),
        k = l(165218);
      let I = l.n(k)()(
        () => Promise.all([l.e(88785), l.e(83796)]).then(l.bind(l, 586873)),
        { loadableGenerated: { webpack: () => [586873] }, ssr: !1 }
      );
      var S = l(179274),
        Z = l(26114),
        F = l(520721),
        T = l(757332);
      let z = (e) => {
        var t;
        let {
            templateValue: l,
            setModalTab: r,
            image: a,
            className: s,
            selectedIconId: n,
            allowRemovingImage: o,
            onRemove: h,
            customCtaText: x,
            showCtaOnlyOnHover: g,
            hideIconChangeButton: f,
            defaultInitialTab: v,
            boxEmptyState: y,
            customEmptyState: k,
            fill: I,
            maxHeight: S,
          } = e,
          Z = (0, b.C)(p.F9),
          z = (0, b.C)(T.VyW),
          O = (0, N.J)(
            null ===
              (t = (0, j.evaluateGenericObject)({ email: l }, Z, {
                timezone: (0, F.v)(),
                language: z,
              })) || void 0 === t
              ? void 0
              : t.email
          );
        if (n)
          return (0, i.jsxs)("div", {
            className: "flex items-center mt-3",
            children: [
              (0, i.jsx)("div", {
                className: "text-7xl mr-4 cursor-pointer",
                onClick: () => r("icon"),
                children:
                  a ||
                  (0, i.jsx)(C.Z, {
                    iconId: n,
                    color: m().gray[500],
                    size: 150,
                  }),
              }),
              !f &&
                (0, i.jsx)(u.z, {
                  variant: "outline",
                  onClick: () => r("icon"),
                  children: "Change",
                }),
            ],
          });
        let P = O.startsWith("https://images.unsplash.com/"),
          E = Object.entries(l.logic.references).length > 0;
        return (0, i.jsx)(i.Fragment, {
          children: O
            ? (0, i.jsxs)("div", {
                className: (0, w.A)(
                  "relative cursor-pointer flex justify-start border-2  border-gray-200 hover:border-blue-400 rounded group",
                  s,
                  !a && !I && "max-h-[90px] mt-1 mx-3",
                  g && "!border-transparent hover:!border-blue-400 px-2"
                ),
                style: S ? { maxHeight: S } : {},
                onClick: () => {
                  r(v || (P ? "unsplash" : E ? "link" : "upload"));
                },
                children: [
                  (0, i.jsx)("div", {
                    className: (0, w.A)(
                      " absolute  w-full h-full top-0 left-0 opacity-40 bg-gray-900 flex justify-center items-center rounded-xs",
                      g && "!hidden group-hover:!flex"
                    ),
                  }),
                  (0, i.jsx)("div", {
                    className: (0, w.A)(
                      "absolute   w-full h-full top-0 left-0  flex justify-center items-center text-white  font-medium text-sm group-hover:text-blue-300 group-hover:underline text-center whitespace-nowrap",
                      g && "!hidden group-hover:!flex"
                    ),
                    children: "Change image",
                  }),
                  a ||
                    (0, i.jsx)("img", {
                      src: O,
                      alt: "",
                      className:
                        "max-h-full max-w-full overflow-hidden object-cover rounded-xs",
                    }),
                  o &&
                    (0, i.jsx)("div", {
                      className:
                        " h-full absolute right-[-8px] cursor-pointer group-hover:block hidden top-[-8px] z-[100]",
                      children: (0, i.jsx)(c.Z, {
                        onClick: (e) => {
                          h(), e.stopPropagation();
                        },
                        className: (0, w.A)(
                          "flex text-gray-500 hover:text-gray-600 z-[10] bg-white rounded-full !transition-none h-5 w-5"
                        ),
                        "aria-hidden": "true",
                      }),
                    }),
                ],
              })
            : k
            ? k({ openModal: () => r(v || "unsplash") })
            : y
            ? (0, i.jsxs)("div", {
                className:
                  "cursor-pointer h-32 w-32   hover:bg-gray-50 rounded-lg flex flex-col items-center justify-center border-2 border-dashed border-gray-200 bg-white ",
                onClick: () => {
                  r(v || "unsplash");
                },
                children: [
                  (0, i.jsx)(d.Z, {
                    className: "h-6 w-6 text-gray-800 mx-auto",
                  }),
                  (0, i.jsx)("div", {
                    className: "mt-2 text-gray-800 text-sm",
                    children: "Upload",
                  }),
                ],
              })
            : (0, i.jsx)("div", {
                children: (0, i.jsx)(u.z, {
                  variant: "primary",
                  onClick: () => {
                    r(v || "unsplash");
                  },
                  children: x || "Add image",
                }),
              }),
        });
      };
      var O = (e) => {
        var t;
        let {
            configs: l,
            templateValue: c,
            updateTemplate: h,
            boldLabel: m,
            image: p,
            hideLabel: b,
            className: w,
            disableGallery: N,
            allowIcons: C,
            onChooseIcon: k,
            widgetIdFileUploadOverrideString: F,
            selectedIconId: T,
            defaultInitialTab: O,
            flowPublicIdOverrideString: P,
            disableDynamicLink: E,
            hideLink: L,
            modalZindex: M,
            boxEmptyState: U,
            customEmptyState: _,
            fill: B,
            maxHeight: A,
          } = e,
          [R, W] = (0, y.useState)(!1),
          [q, V] = (0, y.useState)(O),
          J = (e) => {
            e ? (W(!0), V(e)) : W(!1);
          },
          D = (e) => {
            h(
              (0, j.getInitialPickerStringValueGeneric)(["string", "object"], e)
            );
          },
          G = (0, i.jsx)(z, {
            fill: B,
            maxHeight: A,
            boxEmptyState: U,
            defaultInitialTab: O,
            hideIconChangeButton: l.hideIconChangeButton,
            customCtaText: l.customCtaText,
            showCtaOnlyOnHover: l.showCtaOnlyOnHover,
            templateValue: c,
            selectedIconId: T,
            setModalTab: J,
            image: p,
            className: w,
            allowRemovingImage: l.allowRemovingImage,
            customEmptyState: _,
            onRemove: () => {
              D("");
            },
          });
        return (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsxs)(g.Z, {
              dontAnimateScale: !0,
              isOpen: !!R,
              onClose: () => W(!1),
              style: { zIndex: M || void 0 },
              className: "p-6 w-full sm:w-[600px]",
              innerClassname: "lg:!pt-[80px]",
              children: [
                q &&
                  (0, i.jsx)(f.ZP, {
                    tabs: [
                      ...(N
                        ? []
                        : [{ name: "Unsplash", Icon: o.Z, value: "unsplash" }]),
                      ...(L
                        ? []
                        : [{ name: "Link", Icon: n.Z, value: "link" }]),
                      ...(C && k
                        ? [{ name: "Icon", Icon: s.Z, value: "icon" }]
                        : []),
                      { name: "Uploads", Icon: d.Z, value: "upload" },
                    ].filter(Boolean),
                    currentTab: q,
                    setTab: J,
                  }),
                (0, i.jsx)("div", {
                  className: "pt-5",
                  children:
                    "link" === q
                      ? (0, i.jsx)(x.Z, {
                          placeholder:
                            "Paste any image link from the web or reference a field",
                          disableReferencePicking: E,
                          hideReferencePicking: E,
                          value:
                            c.logic ||
                            (0, j.getInitialPickerStringValueStr)("").logic,
                          onChange: (e) =>
                            h((0, a._)((0, r._)({}, c), { logic: e })),
                        })
                      : "unsplash" === q
                      ? (0, i.jsx)(Z.Z, {
                          onChoose: (e) => {
                            D(e), J(void 0);
                          },
                        })
                      : "icon" === q && k
                      ? (0, i.jsx)(I, {
                          onChoose: (e) => {
                            k(e), J(void 0);
                          },
                        })
                      : (0, i.jsx)(S.r, {
                          url: c.logic.value,
                          setUrl: (e) => {
                            D(e), J(void 0);
                          },
                          widgetIdFileUploadOverrideString: F,
                          flowPublicIdOverrideString: P,
                        }),
                }),
                "link" === q &&
                  (0, i.jsx)("div", {
                    className: "flex justify-end mt-3",
                    children: (0, i.jsx)(u.z, {
                      variant: "brand",
                      disabled: !(null == c
                        ? void 0
                        : null === (t = c.logic) || void 0 === t
                        ? void 0
                        : t.value),
                      onClick: () => {
                        h(c), J(void 0);
                      },
                      children: "Set image",
                    }),
                  }),
              ],
            }),
            b
              ? (0, i.jsx)(i.Fragment, { children: G })
              : (0, i.jsx)(v.Z, {
                  label: l.label,
                  hint: l.hint,
                  isRequired: l.required,
                  bold: m,
                  children: G,
                }),
          ],
        });
      };
    },
    179274: function (e, t, l) {
      l.d(t, {
        r: function () {
          return f;
        },
      });
      var r = l(824246),
        a = l(827378),
        i = l(569363),
        s = l(26613),
        n = l(374959),
        o = l(660790),
        d = l(957545),
        c = l(396409),
        u = l(877814),
        h = l(776884),
        m = l(462452),
        x = l(313271),
        g = l(478113);
      let f = (e) => {
          let {
              url: t,
              setUrl: l,
              widgetIdFileUploadOverrideString: i,
              flowPublicIdOverrideString: s,
            } = e,
            h = (0, n.T)(),
            m = (0, n.C)(o.JT),
            [x, g] = (0, a.useState)(),
            { request: f } = (0, c.Q)("/admin/assets");
          (0, a.useEffect)(() => {
            h((0, d.dN)()),
              f().then((e) => {
                e && g(e.assets);
              });
          }, []);
          let j = (null == x ? void 0 : x.length) === 0;
          return x && m
            ? (0, r.jsxs)(r.Fragment, {
                children: [
                  (0, r.jsx)(v, {
                    setUrl: l,
                    widgetIdFileUploadOverrideString: i,
                    flowPublicIdOverrideString: s,
                  }),
                  !j &&
                    (0, r.jsxs)(r.Fragment, {
                      children: [
                        (0, r.jsxs)("div", {
                          className: "relative",
                          children: [
                            (0, r.jsx)("div", {
                              "aria-hidden": "true",
                              className: "absolute inset-0 flex items-center ",
                              children: (0, r.jsx)("div", {
                                className: "w-full border-t border-gray-300",
                              }),
                            }),
                            (0, r.jsx)("div", {
                              className: "relative flex justify-center ",
                              children: (0, r.jsx)("span", {
                                className:
                                  "bg-white px-2 text-sm text-gray-500",
                                children: "or",
                              }),
                            }),
                          ],
                        }),
                        (0, r.jsx)(p, {
                          url: t,
                          setUrl: l,
                          deleteFile: (e) => {
                            let t = [...x];
                            t.splice(e, 1), g(t);
                          },
                          assets: x,
                        }),
                      ],
                    }),
                ],
              })
            : (0, r.jsx)("div", {
                className: "w-full flex justify-center my-24",
                children: (0, r.jsx)(u.Z, {}),
              });
        },
        v = (e) => {
          let {
              setUrl: t,
              widgetIdFileUploadOverrideString: l,
              flowPublicIdOverrideString: a,
            } = e,
            { request: i } = (0, c.Q)("/admin/assets", "POST");
          return (0, r.jsx)("div", {
            children: (0, r.jsx)(s.Z, {
              acceptedFileTypes: ["image/*"],
              fileTypeValidationErrorMessage: "Expected .png, .jpg, .gif, etc.",
              flowPublicIdOverrideString: a,
              widgetIdFileUploadOverrideString: l,
              onChoose: (e, l) => {
                t(e);
                let r = document.createElement("img");
                (r.src = e),
                  (r.onload = () => {
                    i({
                      filename: l.filename,
                      url: e,
                      width: r.width,
                      height: r.height,
                    });
                  });
              },
            }),
          });
        },
        p = (e) => {
          let { url: t, setUrl: l, deleteFile: s, assets: d } = e,
            c = (0, n.C)(o.JT),
            u = (0, n.C)(o.dy),
            [f, v] = (0, a.useState)(""),
            p = d.filter((e) =>
              e.filename.toLowerCase().includes(f.toLowerCase())
            );
          return (0, r.jsxs)("div", {
            className:
              "space-y-4 mt-5 bg-gray-50 border border-gray-200 px-2 pr-4 rounded-lg pb-4 max-h-[360px] overflow-auto",
            children: [
              (0, r.jsxs)("div", {
                className: "flex justify-between items-center w-full mt-5",
                children: [
                  (0, r.jsx)("div", {
                    className:
                      "text-gray-500 text-lg font-semibold whitespace-nowrap ml-3",
                    children: "My gallery",
                  }),
                  (0, r.jsx)("div", {
                    className: "w-[200px]",
                    children: (0, r.jsx)(x.Z, {
                      isClearable: !0,
                      filloutBrand: !0,
                      Icon: h.W,
                      className: "h-[34px]",
                      customSize: "extra_small",
                      value: f,
                      placeholder: "Search...",
                      onChange: v,
                    }),
                  }),
                ],
              }),
              0 === p.length
                ? (0, r.jsxs)("div", {
                    className: "flex flex-col items-center py-10",
                    children: [
                      (0, r.jsx)(h.W, { className: "h-10 w-10 text-gray-300" }),
                      (0, r.jsx)("h3", {
                        className:
                          "mt-5 text-sm font-medium text-gray-400 mb-0 max-w-[210px] text-center",
                        children: "No images match your search",
                      }),
                    ],
                  })
                : (0, r.jsx)("div", {
                    className: "grid grid-cols-3 gap-4 items-center",
                    children: p.map((e, a) => {
                      let n =
                          null == c ? void 0 : c.find((t) => t.id === e.userId),
                        o =
                          (null == u ? void 0 : u.id) === e.userId
                            ? "You"
                            : n
                            ? "".concat(n.firstName, " ").concat(n.lastName)
                            : "Deleted user";
                      return (0, r.jsxs)(
                        "div",
                        {
                          className:
                            "group relative flex flex-col items-center",
                          children: [
                            (0, r.jsxs)("button", {
                              onClick: () => l(e.url),
                              className:
                                "flex justify-center  items-center relative",
                              children: [
                                (0, r.jsx)("img", {
                                  src: e.url,
                                  alt: e.filename,
                                  title: e.filename,
                                  width: e.width,
                                  height: e.height,
                                  className: (0, i.A)(
                                    e.url === t
                                      ? "border-2 border-blue-500"
                                      : "border border-gray-100",
                                    "shadow-lg rounded-md overflow-hidden w-full max-h-[110px] flex"
                                  ),
                                }),
                                (0, r.jsx)("div", {
                                  className: "absolute -top-2 -right-2 ",
                                  children: (0, r.jsx)(g.Z, {
                                    placement: "right",
                                    title: "Remove from gallery",
                                    mouseLeaveDelay: 0,
                                    children: (0, r.jsx)("button", {
                                      onClick: (t) => {
                                        t.stopPropagation(),
                                          s(a),
                                          (0, m.WY)(
                                            "/admin/assets/".concat(e.id),
                                            "DELETE"
                                          );
                                      },
                                      className:
                                        "w-5 h-5 rounded-full bg-gray-100 border border-gray-200 opacity-0 group-hover:opacity-100 duration-100 flex justify-center items-center hover:text-gray-500",
                                      children: (0, r.jsx)(h.b, {
                                        className: "w-4 h-4 text-gray-500",
                                      }),
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            (0, r.jsxs)("div", {
                              className:
                                "text-center text-[10px] text-gray-400 mt-2 font-light opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 duration-100 truncate",
                              children: [
                                "Uploaded by",
                                " ",
                                (0, r.jsx)("span", {
                                  className: "font-medium text-gray-500",
                                  children: o,
                                }),
                              ],
                            }),
                          ],
                        },
                        e.id
                      );
                    }),
                  }),
            ],
          });
        };
    },
    818190: function (e, t, l) {
      l.d(t, {
        J: function () {
          return s;
        },
        f: function () {
          return n;
        },
      });
      var r = l(458835),
        a = l(911611),
        i = l.n(a);
      let s = (e) => {
          if ("string" == typeof e) return e;
          if (i()(e)) {
            var t, l, a, s, n, o;
            let d =
                null == e
                  ? void 0
                  : null === (t = e[0]) || void 0 === t
                  ? void 0
                  : t.url,
              c =
                null == e
                  ? void 0
                  : null === (l = e[0]) || void 0 === l
                  ? void 0
                  : l.filename,
              u =
                null == e
                  ? void 0
                  : null === (a = e[0]) || void 0 === a
                  ? void 0
                  : a.type;
            if (
              d &&
              "string" == typeof d &&
              ((0, r.bC)(c) || (0, r.bC)("string" == typeof u ? u : ""))
            )
              return d;
            let h =
              null == e
                ? void 0
                : null === (s = e[0]) || void 0 === s
                ? void 0
                : s.thumbnails;
            if (h && i()(h)) {
              let e =
                (null === (n = h.large) || void 0 === n ? void 0 : n.url) ||
                (null === (o = h.small) || void 0 === o ? void 0 : o.url);
              if ("string" == typeof e) return e;
            }
          }
          return "";
        },
        n = (e) => {
          if ("string" == typeof e) return [e];
          if (Array.isArray(e)) {
            let t = [];
            return (
              e.forEach((e) => {
                let l = e.url;
                l && "string" == typeof l && t.push(l);
              }),
              t
            );
          }
          return [];
        };
    },
    345575: function (e, t, l) {
      l.d(t, {
        AP: function () {
          return i;
        },
        BF: function () {
          return a;
        },
        zr: function () {
          return s;
        },
      });
      var r = l(719023);
      let a = (e, t) =>
        "".concat(r.D$, "/editor/").concat(e, "/results?sessionId=").concat(t);
      function i(e, t) {
        let l = [...e],
          r = l.length,
          a,
          i;
        for (; r; )
          (i = Math.floor(
            (function (e) {
              let t = 1e4 * Math.sin(e++);
              return t - Math.floor(t);
            })(t) * r--
          )),
            (a = l[r]),
            (l[r] = l[i]),
            (l[i] = a),
            ++t;
        return l;
      }
      let s = (e) => {
        if (window.top)
          try {
            window.top.location.href = e;
          } catch (t) {
            window.location.href = e;
          }
        else window.location.href = e;
      };
    },
    356426: function (e, t, l) {
      l.d(t, {
        L: function () {
          return a.Z;
        },
        Y: function () {
          return r.Z;
        },
      });
      var r = l(18160),
        a = l(166597);
    },
    776884: function (e, t, l) {
      l.d(t, {
        W: function () {
          return r.Z;
        },
        b: function () {
          return a.Z;
        },
      });
      var r = l(337783),
        a = l(575905);
    },
  },
]);
