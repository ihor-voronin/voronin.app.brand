/* voronin.app brand components: window.Voronin (React 18 as window.React). Styles: css/components.css. */
(function () {
  var React = window.React;
  var h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }

  /* Monogram IV on a 512 grid: I = bar, V = truncated chevron. Below 25 px the 16 px grid version is drawn. */
  var V512 = "183.5,152 230.5,152 285,297.3 339.5,152 386.5,152 308.5,360 261.5,360";
  var V16 = "6,4 8.1,4 9.5,8.8 10.9,4 13,4 10.5,12 8.5,12";
  function tile512() {
    return [
      h("rect", { key: "t", width: 512, height: 512, rx: 112, className: "vo-f-tile" }),
      h("rect", { key: "l", x: 16, y: 16, width: 480, height: 480, rx: 98, fill: "none", strokeWidth: 4, className: "vo-s-tileline" }),
      h("rect", { key: "i", x: 125, y: 152, width: 44, height: 208, className: "vo-f-ice" }),
      h("polygon", { key: "v", points: V512, className: "vo-f-frost" })
    ];
  }
  function tile16() {
    return [
      h("rect", { key: "t", width: 16, height: 16, rx: 3, className: "vo-f-tile" }),
      h("rect", { key: "i", x: 3, y: 4, width: 2, height: 8, className: "vo-f-ice" }),
      h("polygon", { key: "v", points: V16, className: "vo-f-frost" })
    ];
  }
  var WM_REST = [
    ["c", 140], ["p", "M218 100V0M218 42A34 34 0 0 1 269 12.6"], ["c", 340],
    ["p", "M418 100V0M418 42A34 34 0 0 1 486 42V100"], ["p", "M522 100V0"],
    ["p", "M558 100V0M558 42A34 34 0 0 1 626 42V100"], ["c", 740], ["p", "M782 0V100"],
    ["p", "M818 145V0"], ["c", 860], ["p", "M938 145V0"], ["c", 980]
  ];
  var uid = 0;
  function wordmark(clipId) {
    return [
      h("defs", { key: "d" }, h("clipPath", { id: clipId }, h("rect", { x: -10, y: 0, width: 120, height: 100 }))),
      h("g", { key: "v", clipPath: "url(#" + clipId + ")", fill: "none", strokeWidth: 16, strokeLinecap: "square", strokeLinejoin: "miter", className: "vo-s-ink" },
        h("path", { d: "M6 -12L46 100L86 -12" })),
      h("g", { key: "r", transform: "translate(22 0)" },
        h("g", { fill: "none", strokeWidth: 16, strokeLinecap: "butt", className: "vo-s-ink" },
          WM_REST.map(function (p, i) {
            return p[0] === "c" ? h("circle", { key: i, cx: p[1], cy: 50, r: 42 }) : h("path", { key: i, d: p[1] });
          })),
        h("rect", { x: 513, y: -38, width: 18, height: 18, className: "vo-f-ink" }),
        h("rect", { x: 652, y: 82, width: 18, height: 18, className: "vo-f-accent" }))
    ];
  }

  function Mark(props) {
    var variant = props.variant || "icon";
    var size = props.size || 32;
    /* title="" marks the logo decorative (it sits next to its own text). */
    var a11y = props.title === "" ? { "aria-hidden": true, focusable: "false" } : { role: "img", "aria-label": props.title || "voronin.app" };
    if (variant === "icon") {
      var small = size <= 24;
      return h("svg", Object.assign({ className: cx("vo-mark", props.className), viewBox: small ? "0 0 16 16" : "0 0 512 512", width: size, height: size }, a11y), small ? tile16() : tile512());
    }
    var id = "vo-wm-" + (++uid);
    if (variant === "wordmark") {
      return h("svg", Object.assign({ className: cx("vo-mark", props.className), viewBox: "-4 -42 1056 196", height: size, width: size * 1056 / 196 }, a11y), wordmark(id));
    }
    return h("svg", Object.assign({ className: cx("vo-mark", props.className), viewBox: "0 0 1052 160", height: size, width: size * 1052 / 160 }, a11y),
      h("g", { transform: "scale(0.3125)" }, tile512()),
      h("g", { transform: "translate(208 40) scale(0.8)" }, wordmark(id)));
  }

  function Button(props) {
    var variant = props.variant || "secondary";
    var rest = Object.assign({}, props);
    delete rest.variant; delete rest.full; delete rest.className;
    return h("button", Object.assign({ type: "button" }, rest, {
      className: cx("vo-btn", "vo-btn-" + variant, props.full && "vo-full", props.className)
    }), props.children);
  }

  function GoogleG() {
    return h("svg", { viewBox: "0 0 48 48", width: 20, height: 20, "aria-hidden": true, className: "vo-idp-logo" },
      h("path", { fill: "#EA4335", d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" }),
      h("path", { fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" }),
      h("path", { fill: "#FBBC05", d: "M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" }),
      h("path", { fill: "#34A853", d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" }));
  }
  function TelegramLogo() {
    return h("svg", { viewBox: "0 0 240 240", width: 20, height: 20, "aria-hidden": true, className: "vo-idp-logo" },
      h("circle", { cx: 120, cy: 120, r: 120, fill: "#2AABEE" }),
      h("path", { fill: "#FFFFFF", d: "M54.3 118.8c35-15.2 58.3-25.3 70-30.2 33.3-13.9 40.3-16.3 44.8-16.4 1 0 3.2.2 4.7 1.4 1.2 1 1.5 2.3 1.7 3.3s.4 3.1.2 4.7c-1.8 19-9.6 65.1-13.6 86.3-1.7 9-5 12-8.2 12.3-7 .6-12.3-4.6-19-9-10.6-6.9-16.5-11.2-26.8-18-11.9-7.8-4.2-12.1 2.6-19.1 1.8-1.8 32.5-29.8 33.1-32.3.1-.3.1-1.5-.6-2.1-.7-.6-1.7-.4-2.5-.2-1.1.2-17.9 11.4-50.6 33.5-4.8 3.3-9.1 4.9-13 4.8-4.3-.1-12.5-2.4-18.7-4.4-7.5-2.4-13.5-3.7-13-7.9.3-2.2 3.3-4.4 8.9-6.7z" }));
  }
  var PROVIDERS = {
    google: { name: "Google", Logo: GoogleG },
    telegram: { name: "Telegram", Logo: TelegramLogo }
  };
  var VERBS = { signin: "Увійти через ", "continue": "Продовжити з " };

  function ProviderButton(props) {
    var p = PROVIDERS[props.provider] || PROVIDERS.google;
    var verb = VERBS[props.action] || VERBS.signin;
    var full = props.full !== false;
    return h("button", {
      type: "button", className: cx("vo-idp", full && "vo-full", props.className),
      onClick: props.onClick, disabled: props.disabled
    }, h(p.Logo), h("span", null, verb + p.name));
  }

  var NOTICE_ICON = {
    info: "M10 9v5M10 6.2v.1",
    error: "M10 6v5M10 13.8v.1",
    ok: "M6.5 10.2l2.4 2.4 4.6-5",
    warn: "M10 7v4M10 13.8v.1"
  };
  function Notice(props) {
    var tone = props.tone || "info";
    return h("div", { className: cx("vo-notice", "vo-notice-" + tone, props.className), role: tone === "error" ? "alert" : "status" },
      h("svg", { viewBox: "0 0 20 20", width: 20, height: 20, "aria-hidden": true, className: "vo-notice-icon" },
        tone === "warn"
          ? h("path", { d: "M10 2.5L18 17H2z", fill: "none", strokeWidth: 1.75, strokeLinejoin: "round" })
          : h("circle", { cx: 10, cy: 10, r: 8, fill: "none", strokeWidth: 1.75 }),
        h("path", { d: NOTICE_ICON[tone], fill: "none", strokeWidth: 1.75, strokeLinecap: "square" })),
      h("div", { className: "vo-notice-body" },
        props.title ? h("p", { className: "vo-notice-title" }, props.title) : null,
        props.children ? h("div", { className: "vo-notice-text" }, props.children) : null));
  }

  function ServiceBadge(props) {
    return h("span", { className: cx("vo-svc", props.className) },
      h("span", { className: "vo-svc-dot", style: props.color ? { background: props.color } : undefined, "aria-hidden": true }),
      h("span", { className: "vo-svc-host" }, props.host));
  }

  function MethodRow(props) {
    var p = PROVIDERS[props.provider] || PROVIDERS.google;
    var linked = !!props.linked;
    return h("div", { className: cx("vo-method", props.className) },
      h(p.Logo),
      h("div", { className: "vo-method-main" },
        h("p", { className: "vo-method-name" }, p.name),
        h("p", { className: "vo-method-detail" }, linked ? (props.account || "") : "Не прив'язано")),
      linked ? h("span", { className: "vo-method-state" }, "Прив'язано") : null,
      linked
        ? h(Button, { variant: "ghost", onClick: props.onUnlink, disabled: props.canUnlink === false, title: props.canUnlink === false ? "Це єдиний спосіб входу" : undefined }, "Відв'язати")
        : h(Button, { variant: "secondary", onClick: props.onLink }, "Прив'язати"));
  }

  function LoginCard(props) {
    var providers = props.providers || ["google", "telegram"];
    var svc = props.service;
    return h("section", { className: cx("vo-login", props.className), "aria-labelledby": "vo-login-h" },
      h("div", { className: "vo-login-brand" }, h(Mark, { variant: "logo", size: 28 })),
      svc ? h("div", { className: "vo-login-for" },
        h("span", { className: "vo-eyebrow" }, "Після входу повернетесь на"),
        h(ServiceBadge, svc)) : null,
      h("h1", { id: "vo-login-h", className: "vo-login-title" }, props.title || "Вхід"),
      h("p", { className: "vo-login-lead" }, props.lead || "Один акаунт для всіх сервісів voronin.app. Пароль не потрібен."),
      props.error ? h(Notice, { tone: "error", title: props.error.title }, props.error.text) : null,
      h("div", { className: "vo-login-idps" }, providers.map(function (id) {
        return h(ProviderButton, { key: id, provider: id, onClick: props.onSelect ? function () { props.onSelect(id); } : undefined });
      })),
      h("p", { className: "vo-login-fine" },
        "Входячи, ви погоджуєтесь з ",
        h("a", { href: props.termsHref || "https://voronin.app/terms" }, "умовами"),
        " і ",
        h("a", { href: props.privacyHref || "https://voronin.app/privacy" }, "політикою конфіденційності"),
        "."));
  }

  function SiteFooter(props) {
    var year = props.year || new Date().getFullYear();
    if (props.variant === "signature") {
      return h("footer", { className: cx("vo-footer", "vo-footer-sig", props.className) },
        h("a", { href: "https://voronin.app", className: "vo-footer-sig-link" },
          h(Mark, { variant: "icon", size: 16, title: "" }), h("span", null, "частина voronin.app")));
    }
    var links = props.links || [
      { label: "Акаунт", href: "https://id.voronin.app/account" },
      { label: "Конфіденційність", href: "https://voronin.app/privacy" }
    ];
    return h("footer", { className: cx("vo-footer", props.className) },
      h("a", { href: "https://voronin.app", className: "vo-footer-home" }, h(Mark, { variant: "icon", size: 20, title: "" }), h("span", null, "voronin.app")),
      h("nav", { className: "vo-footer-links", "aria-label": "Посилання voronin.app" }, links.map(function (l) {
        return h("a", { key: l.href, href: l.href }, l.label);
      })),
      h("span", { className: "vo-footer-owner" }, "© " + year + " " + (props.owner || "Ігор Воронін")));
  }

  window.Voronin = Object.assign(window.Voronin || {}, {
    Mark: Mark, Button: Button, ProviderButton: ProviderButton, Notice: Notice,
    ServiceBadge: ServiceBadge, MethodRow: MethodRow, LoginCard: LoginCard, SiteFooter: SiteFooter
  });
})();
