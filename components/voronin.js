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
        h("a", { href: props.privacyHref || "https://id.voronin.app/privacy" }, "політикою конфіденційності"),
        "."));
  }

  function SiteFooter(props) {
    var year = props.year || new Date().getFullYear();
    /* consent: true on sites with analytics (consent.js) adds «Налаштування cookies», which reopens the banner. */
    var cookies = props.consent ? h("button", { key: "c", type: "button", className: "vo-footer-btn", "data-consent-open": "" }, "Налаштування cookies") : null;
    if (props.variant === "signature") {
      return h("footer", { className: cx("vo-footer", "vo-footer-sig", props.className) },
        h("a", { href: "https://voronin.app", className: "vo-footer-sig-link" },
          h(Mark, { variant: "icon", size: 16, title: "" }), h("span", null, "частина voronin.app")),
        cookies);
    }
    var links = props.links || [
      { label: "Акаунт", href: "https://id.voronin.app/account" },
      { label: "Конфіденційність", href: "https://id.voronin.app/privacy" }
    ];
    return h("footer", { className: cx("vo-footer", props.className) },
      h("a", { href: "https://voronin.app", className: "vo-footer-home" }, h(Mark, { variant: "icon", size: 20, title: "" }), h("span", null, "voronin.app")),
      h("nav", { className: "vo-footer-links", "aria-label": "Посилання voronin.app" }, links.map(function (l) {
        return h("a", { key: l.href, href: l.href }, l.label);
      }), cookies),
      h("span", { className: "vo-footer-owner" }, "© " + year + " " + (props.owner || "Ігор Воронін")));
  }

  /* ───────── UI kit (css/components.css, «UI kit») ───────── */
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef;
  /* React 18: useId gives stable ids for label/hint/error wiring. */
  function useAutoId(given, prefix) {
    var rid = React.useId();
    return given || prefix + rid.replace(/:/g, "");
  }
  function omit(props, keys) {
    var rest = Object.assign({}, props);
    keys.forEach(function (k) { delete rest[k]; });
    return rest;
  }
  function Icon(props) {
    return h("svg", { viewBox: "0 0 20 20", width: 20, height: 20, "aria-hidden": true, fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "square" },
      props.d.map(function (d, i) { return h("path", { key: i, d: d }); }));
  }
  var EYE = ["M1.8 10S5 4.2 10 4.2 18.2 10 18.2 10 15 15.8 10 15.8 1.8 10 1.8 10z", "M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"];
  var EYE_OFF = ["M3 3l14 14", "M8.2 4.4A8 8 0 0 1 10 4.2c5 0 8.2 5.8 8.2 5.8a14 14 0 0 1-2.3 3", "M5.4 6A14 14 0 0 0 1.8 10S5 15.8 10 15.8a8 8 0 0 0 3.4-.8", "M8.3 8.3a2.5 2.5 0 0 0 3.4 3.4"];

  function SiteHeader(props) {
    var links = props.links || [];
    var mark = props.mark
      ? (typeof props.mark === "string" ? h("img", { src: props.mark, alt: "", width: 28, height: 28 }) : props.mark)
      : h(Mark, { variant: "icon", size: 28, title: "" });
    return h("header", { className: cx("vo-header", props.sticky !== false && "vo-header-sticky", props.className) },
      h("a", { className: "vo-header-brand", href: props.homeHref || "/" },
        mark,
        h("span", { className: "vo-header-name" }, props.name || "voronin.app"),
        props.name ? h("span", { className: "vo-header-domain" }, props.domain || ".voronin.app") : null),
      links.length ? h("nav", { className: "vo-nav", "aria-label": props.navLabel || "Розділи сайту" }, links.map(function (l) {
        return h("a", { key: l.href, href: l.href, "aria-current": l.current ? "page" : undefined }, l.label);
      })) : null,
      props.end ? h("div", { className: "vo-header-end" }, props.end) : null);
  }

  function Section(props) {
    return h("section", { id: props.id, className: cx("vo-section", props.className), "aria-labelledby": props.id ? props.id + "-h" : undefined },
      h("div", { className: "vo-section-head" },
        h("div", { className: "vo-cluster" },
          h("h2", { className: "vo-h2", id: props.id ? props.id + "-h" : undefined }, props.title),
          props.aside || null),
        props.lead ? h("p", { className: "vo-lead" }, props.lead) : null),
      props.children);
  }

  /* Anchors to the sections of one page; marks the section in view unless `current` is given. */
  function SectionNav(props) {
    var items = props.items || [];
    var st = useState(items.length ? items[0].id : null), seen = st[0], setSeen = st[1];
    useEffect(function () {
      if (props.current || typeof IntersectionObserver === "undefined") return;
      var els = items.map(function (it) { return document.getElementById(it.id); }).filter(Boolean);
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) setSeen(e.target.id); });
      }, { rootMargin: "-20% 0px -70% 0px" });
      els.forEach(function (el) { io.observe(el); });
      return function () { io.disconnect(); };
    }, [items.map(function (i) { return i.id; }).join(","), props.current]);
    var current = props.current || seen;
    return h("nav", { className: cx("vo-toc", props.className), "aria-label": props.label || "Розділи сторінки" }, items.map(function (it) {
      return h("a", { key: it.id, href: "#" + it.id, "aria-current": it.id === current ? "true" : undefined }, it.label);
    }));
  }

  /* Label + control + hint + error, wired with ids. type="password" gets a show/hide button. */
  function Field(props) {
    var id = useAutoId(props.id, "vo-f");
    var shown = useState(false), show = shown[0], setShow = shown[1];
    var hintId = props.hint ? id + "-hint" : null, errId = props.error ? id + "-err" : null;
    var described = [errId, hintId].filter(Boolean).join(" ") || undefined;
    var control = omit(props, ["label", "note", "hint", "error", "as", "options", "className", "mono", "children"]);
    var common = Object.assign(control, { id: id, "aria-describedby": described, "aria-invalid": props.error ? "true" : undefined });
    var input;
    if (props.as === "textarea") input = h("textarea", Object.assign(common, { className: "vo-textarea" }));
    else if (props.as === "select") input = h("select", Object.assign(common, { className: "vo-select" }),
      (props.options || []).map(function (o) { var v = typeof o === "string" ? { value: o, label: o } : o; return h("option", { key: v.value, value: v.value }, v.label); }));
    else if (props.type === "password") input = h("div", { className: "vo-input-wrap" },
      h("input", Object.assign(common, { className: "vo-input", type: show ? "text" : "password" })),
      h("button", { type: "button", className: "vo-input-btn", "aria-pressed": show, "aria-label": show ? "Сховати пароль" : "Показати пароль",
        onClick: function () { setShow(!show); } }, h(Icon, { d: show ? EYE_OFF : EYE })));
    else input = h("input", Object.assign(common, { className: cx("vo-input", props.mono && "vo-input-mono"), type: props.type || "text" }));
    return h("div", { className: cx("vo-field", props.className) },
      h("label", { className: "vo-label", htmlFor: id }, props.label, props.note ? h("span", { className: "vo-label-note" }, " " + props.note) : null),
      input,
      props.error ? h("p", { className: "vo-error", id: errId }, props.error) : null,
      props.hint ? h("p", { className: "vo-hint", id: hintId }, props.hint) : null);
  }

  function choice(kind) {
    return function (props) {
      var rest = omit(props, ["label", "hint", "className"]);
      var input = h("input", Object.assign(rest, {
        type: kind === "radio" ? "radio" : "checkbox", role: kind === "switch" ? "switch" : undefined, className: "vo-" + kind
      }));
      return h("label", { className: cx("vo-check", props.className) }, input,
        h("span", { className: "vo-check-text" }, h("span", null, props.label), props.hint ? h("span", { className: "vo-hint" }, props.hint) : null));
    };
  }
  var Checkbox = choice("checkbox"), Radio = choice("radio"), Switch = choice("switch");

  function Tag(props) {
    return h("span", { className: cx("vo-tag", props.tone && "vo-tag-" + props.tone, props.className) }, props.children);
  }
  /* Marks what only the owner (instance admin) sees. */
  function OwnerTag(props) {
    return h("span", { className: cx("vo-tag", "vo-tag-owner", props.className) }, props.children || "лише власник");
  }
  function Status(props) {
    return h("span", { className: cx("vo-status", props.tone && "vo-status-" + props.tone, props.className) }, props.children);
  }

  function Rows(props) {
    return h("ul", { className: cx("vo-rows", props.className), "aria-label": props.label }, props.children);
  }
  function Row(props) {
    var body = [
      props.lead ? h("span", { key: "l", className: "vo-row-lead", "aria-hidden": true }, props.lead) : null,
      h("span", { key: "m", className: "vo-row-main" },
        props.href && props.stretch
          ? h("a", { className: "vo-row-title", href: props.href }, props.title)
          : h("span", { className: "vo-row-title" }, props.title),
        props.text ? h("span", { className: "vo-row-text" }, props.text) : null,
        props.detail ? h("span", { className: "vo-row-detail" }, props.detail) : null),
      props.end ? h("span", { key: "e", className: "vo-row-end" }, props.end) : null
    ];
    var cur = props.current ? "true" : undefined;
    if (props.href && props.stretch) return h("li", { className: cx("vo-row vo-row-link", props.className), "aria-current": cur }, body);
    if (props.href) return h("li", null, h("a", { className: cx("vo-row", props.className), href: props.href, "aria-current": cur }, body));
    return h("li", { className: cx("vo-row", props.className), "aria-current": cur }, body);
  }

  function Card(props) {
    return h("section", { className: cx("vo-card", props.owner && "vo-card-owner", props.className) },
      props.title || props.aside ? h("div", { className: "vo-card-head" },
        props.title ? h("h3", { className: "vo-h3" }, props.title) : null,
        props.owner && !props.aside ? h(OwnerTag) : (props.aside || null)) : null,
      props.children);
  }

  /* Tabs with arrow-key navigation. tabs: [{ id, label, count?, content }]. */
  function Tabs(props) {
    var tabs = props.tabs || [];
    var own = useState(tabs.length ? tabs[0].id : null);
    var value = props.value != null ? props.value : own[0];
    var base = useAutoId(props.id, "vo-tabs");
    function pick(id) { if (props.value == null) own[1](id); if (props.onChange) props.onChange(id); }
    function onKey(e) {
      var i = tabs.findIndex(function (t) { return t.id === value; });
      var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
      if (n == null) return;
      e.preventDefault();
      var t = tabs[(n + tabs.length) % tabs.length];
      pick(t.id);
      var el = document.getElementById(base + "-t-" + t.id);
      if (el) el.focus();
    }
    var active = tabs.find(function (t) { return t.id === value; });
    return h("div", { className: props.className },
      h("div", { className: "vo-tabs", role: "tablist", "aria-label": props.label, onKeyDown: onKey }, tabs.map(function (t) {
        var sel = t.id === value;
        return h("button", { key: t.id, id: base + "-t-" + t.id, type: "button", role: "tab", className: "vo-tab", "aria-selected": sel,
          "aria-controls": base + "-p", tabIndex: sel ? 0 : -1, onClick: function () { pick(t.id); } },
          t.label, t.count != null ? h("span", { className: "vo-tab-count" }, t.count) : null);
      })),
      active ? h("div", { className: "vo-tabpanel", role: "tabpanel", id: base + "-p", "aria-labelledby": base + "-t-" + active.id, tabIndex: 0 }, active.content) : null);
  }

  /* Native <dialog> opened with showModal(); Esc and the backdrop close it. */
  function Dialog(props) {
    var ref = useRef(null);
    var hid = useAutoId(null, "vo-dlg");
    useEffect(function () {
      var d = ref.current;
      if (!d) return;
      if (props.open && !d.open) d.showModal();
      if (!props.open && d.open) d.close();
    }, [props.open]);
    return h("dialog", {
      ref: ref, className: cx("vo-dialog", props.className), "aria-labelledby": hid + "-h",
      onClose: props.onClose, onCancel: props.onClose,
      onClick: function (e) { if (e.target === ref.current && props.onClose) props.onClose(); }
    },
      h("div", { className: "vo-dialog-head" },
        h("h2", { className: "vo-h2", id: hid + "-h" }, props.title),
        props.lead ? h("p", { className: "vo-lead" }, props.lead) : null),
      props.children ? h("div", { className: "vo-dialog-body" }, props.children) : null,
      props.actions ? h("div", { className: "vo-dialog-actions" }, props.actions) : null);
  }

  function EmptyState(props) {
    return h("div", { className: cx("vo-empty", props.className) },
      props.icon ? h("span", { className: "vo-empty-icon", "aria-hidden": true }, props.icon) : null,
      h("h3", { className: "vo-h3" }, props.title),
      props.text ? h("p", { className: "vo-lead" }, props.text) : null,
      props.action ? h("div", { className: "vo-actions" }, props.action) : null);
  }

  function Avatar(props) {
    var size = props.size === "sm" || props.size === "lg" ? "vo-avatar-" + props.size : null;
    var initials = (props.name || "?").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("");
    return h("span", { className: cx("vo-avatar", size, props.className), role: "img", "aria-label": props.name || undefined },
      props.src ? h("img", { src: props.src, alt: "" }) : initials);
  }

  function Spinner(props) {
    return h("span", { className: cx("vo-spinner", props.size === "lg" && "vo-spinner-lg", props.className), role: "status", "aria-label": props.label || "Завантаження" });
  }

  function Toast(props) {
    return h("li", { className: cx("vo-toast", props.className), role: props.tone === "danger" ? "alert" : "status" },
      props.tone ? h(Status, { tone: props.tone }, props.status || "") : null,
      h("span", { className: "vo-toast-text" }, props.children),
      props.action || null);
  }

  window.Voronin = Object.assign(window.Voronin || {}, {
    Mark: Mark, Button: Button, ProviderButton: ProviderButton, Notice: Notice,
    ServiceBadge: ServiceBadge, MethodRow: MethodRow, LoginCard: LoginCard, SiteFooter: SiteFooter,
    SiteHeader: SiteHeader, Section: Section, SectionNav: SectionNav, Field: Field, Checkbox: Checkbox, Radio: Radio, Switch: Switch,
    Tag: Tag, OwnerTag: OwnerTag, Status: Status, Rows: Rows, Row: Row, Card: Card, Tabs: Tabs, Dialog: Dialog,
    EmptyState: EmptyState, Avatar: Avatar, Spinner: Spinner, Toast: Toast
  });
})();
