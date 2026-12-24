(function () {
  "use strict";

  var S = window.SITE || {};
  var P = S.profile || {};
  var works = S.works || [];
  var locale = document.documentElement.lang;
  var labels = {
    "zh-CN": {
      types: { project: "项目", research: "研究" }, all: "全部", email: "邮件联系",
      empty: "暂无匹配的项目", updated: "最后更新", back: "返回项目与研究",
      period: "时间", role: "角色", topics: "技术与关键词", related: "其他项目",
      previous: "上一个", next: "下一个"
    },
    en: {
      types: { project: "Project", research: "Research" }, all: "All", email: "Email me",
      empty: "No matching work", updated: "Last updated", back: "Back to research and projects",
      period: "Date", role: "My role", topics: "Methods and topics", related: "Other work",
      previous: "Previous", next: "Next"
    },
    ja: {
      types: { project: "開発", research: "研究" }, all: "すべて", email: "メールを送る",
      empty: "該当する項目はありません", updated: "最終更新", back: "研究・開発一覧に戻る",
      period: "時期・発表先", role: "役割", topics: "キーワード", related: "その他の研究・開発",
      previous: "前へ", next: "次へ"
    }
  }[locale];
  var TYPE_LABEL = labels.types;

  var $ = function (id) { return document.getElementById(id); };

  // 创建元素。所有文字都以文本节点插入，content.js 里的内容不会被当作 HTML 执行。
  function h(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in attrs || {}) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k.slice(0, 2) === "on") el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v);
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c == null || c === false || c === "" || c === 0) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }

  function link(label, url, cls) {
    var external = /^https?:/.test(url);
    return h("a", {
      href: url,
      class: [cls, external ? "ext" : ""].join(" ").trim() || null,
      target: external ? "_blank" : null,
      rel: external ? "noopener" : null,
    }, label);
  }
  function validLinks(list) {
    return (list || []).filter(function (l) { return l && l.url; });
  }
  function facts(list) {
    var items = (list || []).filter(function (f) { return f && f.value; });
    if (!items.length) return null;
    return h("dl", { class: "facts" }, items.map(function (f) {
      return h("div", null, h("dt", null, f.label), h("dd", null, f.value));
    }));
  }

  /* ---------- 首页各板块 ---------- */

  function renderHero() {
    $("brand").textContent = P.name || "";
    var actions = [];
    if (P.email) actions.push(h("a", { class: "btn primary", href: "mailto:" + P.email }, labels.email));
    validLinks(P.links).forEach(function (l) { actions.push(link(l.label, l.url)); });

    append($("top"), [
      P.status && h("span", { class: "status" }, P.status),
      h("h1", null, P.name),
      P.title && h("p", { class: "title" }, P.title),
      P.tagline && h("p", { class: "tagline" }, P.tagline),
      actions.length && h("div", { class: "actions" }, actions),
      facts(P.facts),
    ]);
  }

  function renderAbout() {
    var paras = S.about || [];
    if (!paras.length) return hideSection("about");
    append($("about-body"), paras.map(function (t) { return h("p", null, t); }));
  }

  var requestedFilter = new URLSearchParams(location.search).get("type");
  var activeFilter = works.some(function (w) { return w.type === requestedFilter; })
    ? requestedFilter : "all";

  // Language links remain copyable and keep the current section or project.
  var languages = document.querySelectorAll(".languages a");
  function syncLanguageLinks() {
    languages.forEach(function (a) {
      var target = new URL(a.href);
      if (activeFilter === "all") target.searchParams.delete("type");
      else target.searchParams.set("type", activeFilter);
      target.hash = location.hash;
      a.href = target.href;
    });
  }

  function renderFilters() {
    var box = $("filters");
    box.replaceChildren();
    var types = Object.keys(TYPE_LABEL).filter(function (t) {
      return works.some(function (w) { return w.type === t; });
    });
    if (types.length < 2) return; // 只有一种类型时不需要筛选
    [["all", labels.all, works.length]].concat(types.map(function (t) {
      var label = locale === "en" && t === "project" ? "Projects" : TYPE_LABEL[t];
      return [t, label, works.filter(function (w) { return w.type === t; }).length];
    })).forEach(function (f) {
      box.append(h("button", {
        class: "chip", type: "button",
        "aria-pressed": String(activeFilter === f[0]),
        onclick: function () {
          activeFilter = f[0];
          var url = new URL(location.href);
          if (activeFilter === "all") url.searchParams.delete("type");
          else url.searchParams.set("type", activeFilter);
          url.hash = "works";
          history.replaceState(null, "", url.href);
          syncLanguageLinks();
          box.querySelectorAll("button").forEach(function (button) {
            button.setAttribute("aria-pressed", String(button.value === activeFilter));
          });
          renderWorks();
        },
        value: f[0],
      }, f[1], h("span", { class: "count" }, f[2])));
    });
  }

  function renderWorks() {
    var grid = $("work-grid");
    var list = works.filter(function (w) { return activeFilter === "all" || w.type === activeFilter; });
    if (!list.length) {
      grid.replaceChildren(h("p", { class: "empty" }, labels.empty));
      return;
    }
    grid.replaceChildren.apply(grid, list.map(function (w) {
      return h("article", { class: "card" },
        w.cover && h("img", { src: w.cover, alt: "", loading: "lazy" }),
        h("div", { class: "card-body" },
          h("div", { class: "meta label" },
            h("span", { class: "type" }, TYPE_LABEL[w.type] || w.type),
            h("span", null, w.period)),
          h("h3", null, h("a", { href: "#/work/" + w.id }, w.title)),
          w.summary && h("p", null, w.summary),
          (w.tags || []).length && h("ul", { class: "tags" }, w.tags.map(function (t) { return h("li", null, t); }))
        ));
    }));
  }

  function renderPublications() {
    var pubs = S.publications || [];
    if (!pubs.length) return hideSection("publications");
    append($("pub-list"), pubs.map(function (p) {
      return h("li", null,
        h("p", { class: "pub-title" }, p.url ? link(p.title, p.url) : p.title),
        h("p", { class: "pub-meta" }, [p.authors, p.venue, p.year].filter(Boolean).join(" · ")));
    }));
  }

  function renderExperience() {
    var exp = S.experience || [], skills = S.skills || [];
    if (!exp.length && !skills.length) return hideSection("experience");
    append($("timeline"), exp.map(function (e) {
      return h("li", null,
        h("span", { class: "label" }, e.period),
        h("div", null,
          h("h3", null, e.org),
          e.role && h("p", { class: "role" }, e.role),
          e.desc && h("p", { class: "desc" }, e.desc)));
    }));
    append($("skills"), skills.map(function (s) {
      return h("div", null, h("dt", { class: "label" }, s.group), h("dd", null, (s.items || []).join(" · ")));
    }));
  }

  function renderContact() {
    var links = validLinks(P.links);
    if (!P.email && !links.length) return hideSection("contact");
    append($("contact-body"), [
      P.email && h("a", { class: "contact-mail", href: "mailto:" + P.email }, P.email),
      links.length && h("div", { class: "contact-links" }, links.map(function (l) { return link(l.label, l.url); })),
    ]);
  }

  function renderFooter() {
    append($("footer"), [
      h("span", null, "© " + new Date().getFullYear() + " " + (P.name || "")),
      S.updated && h("span", null, labels.updated + " " +
        new Intl.DateTimeFormat(locale, { year: "numeric", month: "long" })
          .format(new Date(S.updated + "-15T12:00:00Z"))),
    ]);
  }

  function hideSection(id) {
    $(id).hidden = true;
    var nav = document.querySelector('nav a[href="#' + id + '"]');
    if (nav) nav.hidden = true;
  }

  /* ---------- 项目详情页 ---------- */

  function renderDetail(w) {
    var i = works.indexOf(w), prev = works[i - 1], next = works[i + 1];
    var links = validLinks(w.links);
    $("detail").replaceChildren(
      h("a", { class: "back", href: "#works" }, "← " + labels.back),
      h("span", { class: "type label" }, TYPE_LABEL[w.type] || w.type),
      h("h1", null, w.title),
      w.summary ? h("p", { class: "lede" }, w.summary) : "",
      facts([{ label: labels.period, value: w.period }, { label: labels.role, value: w.role },
             { label: labels.topics, value: (w.tags || []).join(" · ") }]) || "",
      links.length ? h("div", { class: "actions" }, links.map(function (l, n) {
        return link(l.label, l.url, "btn" + (n === 0 ? " primary" : ""));
      })) : "",
      w.cover ? h("img", { class: "cover", src: w.cover, alt: "" }) : "",
      h("div", null, (w.sections || []).map(function (s) {
        return h("section", null,
          h("h2", null, s.heading),
          s.text && h("p", null, s.text),
          (s.list || []).length && h("ul", null, s.list.map(function (t) { return h("li", null, t); })));
      })),
      h("nav", { class: "pager", "aria-label": labels.related },
        prev && h("a", { href: "#/work/" + prev.id }, h("span", { class: "label" }, "← " + labels.previous), prev.title),
        next && h("a", { class: "next", href: "#/work/" + next.id }, h("span", { class: "label" }, labels.next + " →"), next.title))
    );
  }

  /* ---------- 路由：#/work/<id> 显示详情，其余显示首页 ---------- */

  function route() {
    syncLanguageLinks();
    var m = location.hash.match(/^#\/work\/(.+)$/);
    var w = m && works.find(function (x) { return x.id === m[1]; });
    var wasDetail = !$("detail").hidden;
    $("detail").hidden = !w;
    $("home").hidden = !!w;
    document.title = w ? w.title + " · " + P.name : [P.name, P.title].filter(Boolean).join(" · ");
    if (w) {
      renderDetail(w);
      window.scrollTo(0, 0);
    } else if (wasDetail || m) {
      var target = document.getElementById(location.hash.slice(1)) || (m && $("works"));
      if (target) target.scrollIntoView();
    }
  }

  /* ---------- 主题切换 ---------- */

  $("theme-toggle").addEventListener("click", function () {
    var root = document.documentElement;
    var dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  renderHero();
  renderAbout();
  renderFilters();
  renderWorks();
  renderPublications();
  renderExperience();
  renderContact();
  renderFooter();
  window.addEventListener("hashchange", route);
  route();
})();
