/* sources.js — مصادر حقيقية من نطاقات موثوقة (ويكيبيديا العربية + Crossref)، بتتضاف على
   قائمة مصادر المشروع اللي app.js بيستخدمها في المشروع وخطة البحث وصفحة المصادر.
   كل حاجة من المتصفح على APIs عامة مجانية، من غير مفاتيح ومن غير سيرفر. */
(function () {
  "use strict";

  var LS = "bac_real_sources_v1";
  var TRUSTED = ["ar.wikipedia.org", "doi.org", "crossref.org", "who.int", "worldbank.org", "unesco.org", "un.org", "gov.eg", "cu.edu.eg", "alexu.edu.eg", "aljazeera.net", "ahram.org.eg", "bbc.com", "reuters.com", "nature.com", "sciencedirect.com", "springer.com", "tandfonline.com", "ncbi.nlm.nih.gov"];
  var NEWS = {
    "madamasr.com": "مدى مصر", "vetogate.com": "بوابة فيتو", "skynewsarabia.com": "سكاي نيوز عربية",
    "bbc.com": "بي بي سي عربي", "dw.com": "دويتشه فيله", "egyptindependent.com": "Egypt Independent",
    "dailynewsegypt.com": "Daily News Egypt"
  };
  var cache = Object.create(null);

  function allowedHost(h, domain) {
    return h === domain || h.endsWith("." + domain);
  }
  function safeURL(u) {
    try {
      var x = new URL(u);
      return String(u).length <= 1300 && x.protocol === "https:" && !x.username && !x.password && !x.port ? x : null;
    } catch (_) { return null; }
  }
  function clean(s, n) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().slice(0, n); }
  function sourceMetadataDate(s) { return /^\d{4}(?:-\d{2}-\d{2})?$/.test(String(s||"")) ? String(s) : ""; }
  function safeItem(v) {
    if (!v || !trusted(v.u)) return null;
    var pub = clean(v.publisher, 180) || NEWS[host(v.u)] || host(v.u);
    var t = clean(v.t, 500);
    if (!t) return null;
    return {t:t,u:safeURL(v.u).href,publisher:pub,date:sourceMetadataDate(v.date),s:clean(v.s,200),d:host(v.u)};
  }

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function host(u) {
    var x = safeURL(u); return x ? x.hostname.replace(/^www\./, "") : "";
  }
  function trusted(u) {
    var h = host(u);
    if (!h) return false;
    if (Object.keys(NEWS).some(function (d) { return allowedHost(h, d); })) return true;
    for (var i = 0; i < TRUSTED.length; i++) {
      if (h === TRUSTED[i] || h.slice(-TRUSTED[i].length - 1) === "." + TRUSTED[i]) return true;
    }
    return false;
  }
  function strip(html) {
    var d = new DOMParser().parseFromString(String(html || ""), "text/html");
    return (d.body.textContent || "").replace(/\s+/g, " ").trim();
  }
  function cut(s, n) {
    s = String(s || "");
    return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s;
  }

  function ctx() { return window.__ctx && window.__ctx.topic ? window.__ctx : null; }
  function code() {
    var c = document.getElementById("codeVal");
    return (c && c.textContent.trim()) || "local";
  }

  function loadStore() {
    try { return JSON.parse(localStorage.getItem(LS) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveStore(o) {
    try { localStorage.setItem(LS, JSON.stringify(o)); } catch (e) {}
  }
  function mySources() {
    var all = loadStore();
    var raw = all[code()];
    return Array.isArray(raw) ? raw.map(safeItem).filter(Boolean) : [];
  }
  var serverCode = "", remoteRevision = 0, saving = false, status = "";
  function localSet(project, list) {
    var all=loadStore(); all[project]=list; saveStore(all);
  }
  function restore(project, sources, revision, localOnly) {
    serverCode = localOnly ? "" : project;
    remoteRevision = revision || 0;
    status = "";
    if(Array.isArray(sources)) localSet(project,sources.map(safeItem).filter(Boolean));
    applyToCtx(); render();
  }
  async function setMySources(list) {
    if(saving)return;
    var project=code(), revision=remoteRevision;
    if(list.length>24){status="الحد الأقصى 24 مصدرًا للمشروع.";render();return;}
    if(!serverCode || project!==serverCode){
      localSet(project,list);status="حُفظت المصادر على هذا الجهاز فقط.";applyToCtx();render();return;
    }
    saving=true;status="جارٍ حفظ المصادر…";render();
    try {
      var res=await fetch(API_BASE+"/api/projects/"+encodeURIComponent(project)+"/sources",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({revision:revision,sources:list.map(function(x){return {t:x.t,u:x.u,publisher:x.publisher,date:x.date};})})});
      var data=await res.json();
      if(!res.ok||!data.ok){
        if(res.status===409&&Array.isArray(data.sources)&&Number.isSafeInteger(data.revision)){
          localSet(project,data.sources.map(safeItem).filter(Boolean));
          if(project===serverCode)remoteRevision=data.revision;
          status="تغيّرت المراجع في متصفح آخر. راجع القائمة الحالية ثم أعد التعديل.";
        } else status="تعذّر تأكيد حفظ المراجع على الخادم. لم تتغير القائمة؛ أعد المحاولة.";
      } else {
        localSet(project,data.sources.map(safeItem).filter(Boolean));
        if(project===serverCode)remoteRevision=data.revision;
        status="حُفظت المراجع مع المشروع.";
      }
    } catch(_) { status="تعذّر الاتصال بخادم حفظ المراجع. لم تتغير القائمة؛ أعد المحاولة."; }
    finally { saving=false; if(project===code()){applyToCtx();render();} }
  }

  function applyToCtx() {
    var c = ctx();
    if (!c) return;
    var src = (c.topic.src || []).filter(function (x) { return x && !x.__real; });
    mySources().forEach(function (m) {
      if (!src.some(function (x) { return x.u === m.u; }))
        src.push({t:m.t,u:m.u,n:m.t,pub:m.publisher,published:m.date,support:true,__real:true});
    });
    c.topic = Object.assign({}, c.topic, {src:src});
  }

  function addSource(item) {
    if(saving)return;
    item = safeItem(item);
    if (!item) return;
    var list = mySources();
    for (var i = 0; i < list.length; i++) if (list[i].u === item.u) return;
    list.push(item);
    setMySources(list);
  }
  function removeSource(u) {
    if(!saving)setMySources(mySources().filter(function(x){return x.u!==u;}));
  }

  function query() {
    var c = ctx();
    if (!c) return "";
    var t = c.topic;
    var q = (t.t || "") + " " + (t.mq || "");
    return q.replace(/[«»"؟?]/g, " ").replace(/\s+/g, " ").trim().slice(0, 180);
  }

  function timeoutFetch(url, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; reject(new Error("timeout")); } }, ms);
      fetch(url, { mode: "cors", credentials: "omit" }).then(function (r) {
        if (done) return;
        clearTimeout(timer); done = true;
        if (!r.ok) return reject(new Error("http_" + r.status));
        r.json().then(resolve, reject);
      }, function (e) {
        if (done) return;
        clearTimeout(timer); done = true; reject(e);
      });
    });
  }

  function searchWiki(q) {
    var u = "https://ar.wikipedia.org/w/api.php?action=query&list=search&srlimit=4&srsearch=" +
      encodeURIComponent(q) + "&format=json&origin=*";
    return timeoutFetch(u, 7000).then(function (d) {
      var out = (d.query && d.query.search) || [];
      return out.map(function (r) {
        return {
          t: r.title,
          u: "https://ar.wikipedia.org/wiki/" + encodeURIComponent(r.title.replace(/ /g, "_")),
          s: cut(strip(r.snippet), 160),
          d: "ar.wikipedia.org", publisher: "ويكيبيديا العربية", date: ""
        };
      });
    }).catch(function () { return []; });
  }

  function searchCrossref(q) {
    var u = "https://api.crossref.org/works?rows=4&select=title,DOI,container-title,issued,abstract&query.bibliographic=" +
      encodeURIComponent(q);
    return timeoutFetch(u, 8000).then(function (d) {
      var items = (d.message && d.message.items) || [];
      var out = [];
      items.forEach(function (it) {
        var title = (it.title && it.title[0]) || "";
        if (!title || !it.DOI) return;
        var year = it.issued && it.issued["date-parts"] && it.issued["date-parts"][0] && it.issued["date-parts"][0][0];
        var cont = (it["container-title"] && it["container-title"][0]) || "";
        out.push({
          t: title,
          u: "https://doi.org/" + it.DOI,
          s: cut((cont ? cont + ". " : "") + (year ? year + ". " : "") + strip(it.abstract || ""), 160),
          d: "doi.org", publisher: cont || "Crossref", date: year ? String(year) : ""
        });
      });
      return out;
    }).catch(function () { return []; });
  }

  var API_BASE = "https://bac-research-api.automation5090.workers.dev";

  function searchNews(q) {
    var u = API_BASE + "/api/sources?limit=8&q=" + encodeURIComponent(String(q || "").slice(0, 80));
    return timeoutFetch(u, 9000).then(function (d) {
      var items = (d && d.items) || [];
      var out = [];
      items.forEach(function (x) {
        if (!x || !x.u || !x.t) return;
        var h = host(x.u), d = Object.keys(NEWS).find(function (domain) { return allowedHost(h, domain); });
        var doi = h === "doi.org", wiki = h === "ar.wikipedia.org";
        if (d ? String(x.s || "") !== h : !doi && !wiki) return;
        var dt = "";
        if (/^\d{4}$/.test(String(x.p))) dt = String(x.p);
        else if (x.p && !isNaN(Date.parse(x.p))) dt = new Date(x.p).toISOString().slice(0, 10);
        out.push({t:x.t,u:x.u,publisher:d ? NEWS[d] : wiki ? "ويكيبيديا العربية" : clean(x.s,180) || "Crossref",date:dt});
      });
      return out;
    }).catch(function () { return []; });
  }

  function search(q) {
    if (cache[q]) return Promise.resolve(cache[q]);
    return Promise.all([searchNews(q), searchWiki(q), searchCrossref(q)]).then(function (r) {
      var all = r[0].concat(r[1]).concat(r[2]).map(safeItem).filter(Boolean);
      var seen = {}, out = [];
      all.forEach(function (x) { if (!seen[x.u]) { seen[x.u] = 1; out.push(x); } });
      out = out.slice(0, 12);
      cache[q] = out;
      return out;
    }).catch(function () { return []; });
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function css() {
    if (document.getElementById("srcCss")) return;
    var s = document.createElement("style");
    s.id = "srcCss";
    s.textContent =
      "#srcPanel{border-top:1px dashed var(--line,#cfd8d2);margin-top:14px;padding-top:14px}" +
      "#srcPanel h3{margin:0 0 4px;font-size:14px;color:#12463a}" +
      "#srcPanel .srchint{margin:0 0 10px;font-size:11.5px;color:#6b7d74;line-height:1.7}" +
      "#srcPanel .srcbar{display:flex;gap:6px;flex-wrap:wrap}" +
      "#srcPanel input[type=text]{flex:1;min-width:160px;font:inherit;font-size:13px;padding:9px 10px;border:1px solid #cfd8d2;border-radius:8px;background:#fff;color:#1d2b25;direction:rtl}" +
      "#srcPanel .srclist{margin:10px 0 0;padding:0;list-style:none}" +
      "#srcPanel .srclist li{border:1px solid #e3eae5;border-radius:8px;padding:9px 10px;margin-bottom:7px;background:#fff}" +
      "#srcPanel .srclist b{display:block;font-size:12.5px;font-weight:700;color:#1d2b25;line-height:1.6}" +
      "#srcPanel .srclist .u{font-size:11px;color:#6b7d74;word-break:break-all;display:block;margin:2px 0 4px;direction:ltr;text-align:right;unicode-bidi:isolate}" +
      "#srcPanel .srclist .sn{font-size:11.5px;color:#4b6157;line-height:1.7;display:block;margin-bottom:6px}" +
      "#srcPanel .srcmsg{font-size:11.5px;color:#6b7d74;margin:8px 0 0}" +
      "#srcPanel .mini.off{opacity:.5;pointer-events:none}";
    document.head.appendChild(s);
  }

  function row(s, actionLabel, onClick) {
    var li = el("li");
    li.appendChild(el("b", null, esc(s.t)));
    var a = el("a", "u");
    a.href = s.u; a.target = "_blank"; a.rel = "noopener"; a.textContent = s.publisher || s.d || host(s.u);
    li.appendChild(a);
    li.appendChild(el("span", "sn", esc(s.date || "تاريخ النشر غير متاح")));
    if (s.s) li.appendChild(el("span", "sn", esc(s.s)));
    var btn = el("button", "mini", esc(actionLabel));
    btn.type = "button";
    btn.disabled = saving;
    btn.addEventListener("click", onClick);
    li.appendChild(btn);
    return li;
  }

  var lastResults = [];

  function render() {
    var out = document.getElementById("out");
    if (!out) return;
    css();
    var panel = document.getElementById("srcPanel");
    if (!panel) {
      panel = el("div");
      panel.id = "srcPanel";
      var anchor = document.getElementById("allRow");
      var mount = anchor && anchor.parentNode ? anchor.parentNode : out;
      if (mount && mount.parentNode) mount.parentNode.insertBefore(panel, mount.nextSibling);
      else out.appendChild(panel);
    }
    if (!ctx()) { panel.style.display = "none"; return; }
    panel.style.display = "";
    var mine = mySources();
    var html = '<h3>مصادر المشروع</h3>' +
      '<p class="srchint">تأتي النتائج من ناشرين محددين وويكيبيديا العربية وCrossref. اقرأ المصدر قبل اعتماده. تظهر المراجع المضافة في مخرجات المشروع. أضف مراجع بنك المعرفة يدويًا باستخدام حساب المدرسة.</p>' +
      '<div class="srcbar"><input type="text" id="srcQ" placeholder="كلمة أو جملة تدور عليها" value="' + esc(query()) + '">' +
      '<button class="mini p" type="button" id="srcGo">ابحث</button></div>' +
      '<ul class="srclist" id="srcResults"></ul>' +
      '<p class="srcmsg" id="srcMsg"></p>' +
      '<h3 style="margin-top:14px">المصادر المضافة (' + mine.length + ')</h3>' +
      '<p class="srcmsg" role="status">'+esc(status)+'</p><ul class="srclist" id="srcMine"></ul>';
    panel.innerHTML = html;

    var mineUl = panel.querySelector("#srcMine");
    if (!mine.length) mineUl.appendChild(el("li", null, '<span class="sn" style="margin:0">لا توجد مصادر مضافة بعد. ابحث في الأعلى وأضف ما تقرأه.</span>'));
    mine.forEach(function (s) {
      mineUl.appendChild(row(s, "حذف", function () { removeSource(s.u); }));
    });

    var resUl = panel.querySelector("#srcResults");
    lastResults.forEach(function (s) {
      var already = mine.some(function (m) { return m.u === s.u; });
      var b = row(s, already ? "متضاف" : "ضيف", function () { if (!already) addSource(s); });
      if (already) b.querySelector("button").classList.add("off");
      resUl.appendChild(b);
    });

    panel.querySelector("#srcGo").addEventListener("click", function () { run(); });
    panel.querySelector("#srcQ").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); run(); } });
  }

  function run() {
    var panel = document.getElementById("srcPanel");
    if (!panel) return;
    var q = (panel.querySelector("#srcQ").value || "").trim() || query();
    var msg = panel.querySelector("#srcMsg");
    if (!q) { msg.textContent = "اكتب كلمة تدور عليها."; return; }
    msg.textContent = "بندور على مصادر…";
    search(q).then(function (list) {
      lastResults = list;
      render();
      var m = document.querySelector("#srcMsg");
      if (m) m.textContent = list.length ? "هذه نتائج من نطاقات موثوقة. افتح المصدر واقرأه قبل أن تضيفه." : "لا توجد نتائج مطابقة الآن. جرّب كلمات أبسط أو سجّل المصدر يدويًا.";
    });
  }

  function boot() {
    css();
    render();
    applyToCtx();
    var out = document.getElementById("out");
    if (out && window.MutationObserver) {
      var t = null;
      new MutationObserver(function () {
        if (t) return;
        t = setTimeout(function () { t = null; render(); applyToCtx(); }, 400);
      }).observe(out, { attributes: true, attributeFilter: ["class"] });
    }
    window.__srcRestore = restore;
    window.__srcRefresh = function () { applyToCtx(); render(); };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
