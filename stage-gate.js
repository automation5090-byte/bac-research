/* stage-gate.js — قفل مخرجات المشروع على مراحل الوزارة الست.
   بيشتغل فوق app.js من غير ما يغيّر فيه:
   - المشروع الكامل + العرض التقديمي + الملف المجموع: مقفولين لحد ما تخلّص الجلسات 1–5 (الجلسة ٦).
   - خطة البحث: بتفتح في الجلسة 3 (بعد جمع المصادر).
   - الاستبيان ونتائجه: بيفتحوا في الجلسة 4 (بعد المسودة الأولى).
   - إغلاق أي جلسة بيطلب تأكيد إن مهامها خلصت. */
(function () {
  "use strict";

  var PLAN_STAGE = 3;   // خطة البحث
  var SURVEY_STAGE = 4; // الاستبيان ونتائجه
  var FULL_STAGE = 6;   // المشروع الكامل + العرض + الملف المجموع

  var LOCKED_ROWS = {
    planRow: { min: PLAN_STAGE, msg: "خطة البحث بتفتح في الجلسة 3، بعد جمع المصادر." },
    projectRow: { min: FULL_STAGE, msg: "المشروع الكامل بيفتح بعد ما تخلّصوا مهام الجلسات 1–5، في الجلسة 6." },
    slidesRow: { min: FULL_STAGE, msg: "العرض التقديمي بيفتح بعد ما تخلّصوا مهام الجلسات 1–5، في الجلسة 6." },
    allRow: { min: FULL_STAGE, msg: "الملف المجموع بيفتح بعد ما تخلّصوا مهام الجلسات 1–5، في الجلسة 6." }
  };
  var ROWS = ["stageRow", "sheetRow", "planRow", "projectRow", "slidesRow", "allRow"];

  function esc(t) {
    return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function curStage() {
    var s = window.__savedStage;
    if (!s) {
      try { s = parseInt(localStorage.getItem("bac_stage"), 10) || 1; } catch (e) { s = 1; }
    }
    s = Math.floor(s) || 1;
    if (s < 1) s = 1;
    if (s > 6) s = 6;
    return s;
  }

  function dueText(st) {
    var d = window.STAGE_DUE;
    return d && d[st - 1] ? d[st - 1] : "";
  }

  function say(msg) {
    var c = document.getElementById("pErr");
    if (!c) return;
    c.textContent = msg;
    c.classList.add("on");
    c.classList.remove("info");
  }

  function injectCss() {
    if (document.getElementById("gateCss")) return;
    var st = document.createElement("style");
    st.id = "gateCss";
    st.textContent =
      ".docrow.gate-lock .ic{opacity:.5}" +
      ".docrow.gate-lock .txt b{color:#5c6b63}" +
      ".docrow.gate-lock .acts .mini{opacity:.45;cursor:not-allowed;pointer-events:none}" +
      ".docrow.gate-lock{cursor:not-allowed}" +
      ".gate-note{display:block;margin-top:5px;font-size:11.5px;line-height:1.6;color:#6b7d74}" +
      ".gate-note.gate-flash{font-weight:700;color:#12463a}" +
      ".gate-ov{position:fixed;inset:0;background:rgba(18,25,21,.45);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}" +
      ".gate-dlg{background:#fff;border:1px solid #cfd8d2;border-radius:10px;max-width:430px;width:100%;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.18);font:inherit;direction:rtl;text-align:right}" +
      ".gate-dlg h3{margin:0 0 10px;font-size:16px;color:#12463a}" +
      ".gate-dlg p{margin:0 0 10px;font-size:13px;line-height:1.75;color:#3d5149}" +
      ".gate-dlg .gate-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}" +
      ".gate-dlg .gate-btns .btn{margin:0}";
    document.head.appendChild(st);
  }

  function setVisible(el, on) {
    el.style.setProperty("display", on ? "flex" : "none", "important");
  }

  var applying = false;
  function apply() {
    if (applying) return;
    var out = document.getElementById("out");
    if (!out) return;
    applying = true;
    try { applyInner(out); } finally { applying = false; }
  }

  function applyInner(out) {
    var st = curStage();

    ROWS.forEach(function (id) {
      var row = document.getElementById(id);
      if (!row) return;
      var visible = id === "sheetRow" ? st <= 2 : true;
      setVisible(row, visible);
      if (!visible) return;

      var cfg = LOCKED_ROWS[id];
      var locked = !!cfg && st < cfg.min;
      row.classList.toggle("gate-lock", locked);

      var btns = row.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        btns[i].disabled = locked;
        if (locked) btns[i].setAttribute("aria-disabled", "true");
        else btns[i].removeAttribute("aria-disabled");
      }

      var note = row.querySelector(".gate-note");
      if (locked) {
        if (!note) {
          note = document.createElement("span");
          note.className = "gate-note";
          var txt = row.querySelector(".txt") || row;
          txt.appendChild(note);
        }
        var msg = "مقفول — انت في الجلسة " + st + " من 6. " + cfg.msg;
        if (note.textContent !== msg) note.textContent = msg;
      } else if (note && note.parentNode) {
        note.parentNode.removeChild(note);
      }
    });

    // الاستبيان ونتائجه
    var sv = document.getElementById("survey");
    if (sv) {
      if (st < SURVEY_STAGE) sv.style.setProperty("display", "none", "important");
      else sv.style.removeProperty("display");
    }
    var svNote = document.getElementById("gateSurveyNote");
    var svBtn = document.getElementById("btnToSurvey");
    if (st < SURVEY_STAGE) {
      if (!svNote && svBtn) {
        svNote = document.createElement("p");
        svNote.id = "gateSurveyNote";
        svNote.className = "gate-note";
        svBtn.parentNode.insertBefore(svNote, svBtn.nextSibling);
      }
      if (svNote) {
        var smsg = "الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + "، بعد ما تخلّصوا المسودة الأولى. انت في الجلسة " + st + ".";
        if (svNote.textContent !== smsg) svNote.textContent = smsg;
      }
    } else if (svNote && svNote.parentNode) {
      svNote.parentNode.removeChild(svNote);
    }
  }

  function closeDialog() {
    var ov = document.getElementById("gateOv");
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
  }

  function askConfirm(st, onYes) {
    injectCss();
    closeDialog();
    var due = dueText(st);
    var ov = document.createElement("div");
    ov.className = "gate-ov";
    ov.id = "gateOv";
    ov.innerHTML =
      '<div class="gate-dlg" role="dialog" aria-modal="true" aria-labelledby="gateDlgTitle">' +
      '<h3 id="gateDlgTitle">تأكيد إغلاق الجلسة ' + st + '</h3>' +
      (due ? '<p><b>المطلوب في الجلسة ' + st + ':</b> ' + esc(due) + "</p>" : "") +
      '<p>متأكد إن مهام الجلسة خلصت واتعرضت على المعلم؟ لما تأكد، الجلسة هتقفل واللي بعدها هيفتح بنفس الكود ونفس البيانات، وملفات الجلسة دي تفضل زي ما هي.</p>' +
      '<div class="gate-btns"><button class="btn" id="gateYes" type="button">أيوه، خلّصت المهام</button>' +
      '<button class="btn alt" id="gateNo" type="button">لسه، رجّعني</button></div></div>';
    document.body.appendChild(ov);
    document.getElementById("gateYes").addEventListener("click", function () {
      closeDialog();
      onYes();
    });
    document.getElementById("gateNo").addEventListener("click", closeDialog);
    ov.addEventListener("click", function (e) {
      if (e.target === ov) closeDialog();
    });
  }

  function hook() {
    document.addEventListener("click", function (ev) {
      if (ev.__gatePass) return;
      var t = ev.target;
      if (!t || !t.closest) return;

      var row = t.closest(".docrow");
      if (row && row.classList.contains("gate-lock")) {
        var cfg = LOCKED_ROWS[row.id];
        ev.preventDefault();
        ev.stopPropagation();
        say("الملف ده لسه مقفول. " + (cfg ? cfg.msg : "") + " انت في الجلسة " + curStage() + " من 6.");
        var nt = row.querySelector(".gate-note");
        if (nt) {
          nt.classList.add("gate-flash");
          setTimeout(function () { nt.classList.remove("gate-flash"); }, 1400);
        }
        return;
      }

      var done = t.closest("#btnDoneStage");
      if (done) {
        ev.preventDefault();
        ev.stopPropagation();
        var st = curStage();
        askConfirm(st, function () {
          var ev2 = new MouseEvent("click", { bubbles: true, cancelable: true });
          ev2.__gatePass = true;
          done.dispatchEvent(ev2);
          setTimeout(apply, 60);
          setTimeout(apply, 400);
        });
        return;
      }

      var toSurvey = t.closest("#btnToSurvey");
      if (toSurvey) {
        var st2 = curStage();
        if (st2 < SURVEY_STAGE) {
          ev.preventDefault();
          ev.stopPropagation();
          say("الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + ". انت في الجلسة " + st2 + " من 6.");
          return;
        }
        var sv = document.getElementById("survey");
        if (sv) {
          sv.classList.add("on");
          sv.style.removeProperty("display");
          setTimeout(function () { sv.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
        }
      }
    }, true);
  }

  function boot() {
    injectCss();
    hook();
    apply();
    var out = document.getElementById("out");
    if (out && window.MutationObserver) {
      var mo = new MutationObserver(function () { apply(); });
      mo.observe(out, { attributes: true, subtree: true, childList: true, attributeFilter: ["style", "class"] });
      var sv = document.getElementById("survey");
      if (sv) mo.observe(sv, { attributes: true, attributeFilter: ["class", "style"] });
    }
    var n = 0;
    var iv = setInterval(function () {
      apply();
      if (++n > 120) clearInterval(iv);
    }, 500);
    window.__gateApply = apply;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
  function dueText(st) {
    var d = window.STAGE_DUE;
    return d && d[st - 1] ? d[st - 1] : "";
  }

  function say(msg) {
    var c = document.getElementById("pErr");
    if (!c) return;
    c.textContent = msg;
    c.classList.add("on");
    c.classList.remove("info");
  }

  function injectCss() {
    if (document.getElementById("gateCss")) return;
    var st = document.createElement("style");
    st.id = "gateCss";
    st.textContent =
      ".docrow.gate-lock .ic{opacity:.5}" +
      ".docrow.gate-lock .txt b{color:#5c6b63}" +
      ".docrow.gate-lock .acts .mini{opacity:.45;cursor:not-allowed;pointer-events:none}" +
      ".docrow.gate-lock{cursor:not-allowed}" +
      ".gate-note{display:block;margin-top:5px;font-size:11.5px;line-height:1.6;color:#6b7d74}" +
      ".gate-note.gate-flash{font-weight:700;color:#12463a}" +
      ".gate-ov{position:fixed;inset:0;background:rgba(18,25,21,.45);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}" +
      ".gate-dlg{background:#fff;border:1px solid #cfd8d2;border-radius:10px;max-width:430px;width:100%;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.18);font:inherit;direction:rtl;text-align:right}" +
      ".gate-dlg h3{margin:0 0 10px;font-size:16px;color:#12463a}" +
      ".gate-dlg p{margin:0 0 10px;font-size:13px;line-height:1.75;color:#3d5149}" +
      ".gate-dlg .gate-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}" +
      ".gate-dlg .gate-btns .btn{margin:0}";
    document.head.appendChild(st);
  }

  function setVisible(el, on) {
    el.style.setProperty("display", on ? "flex" : "none", "important");
  }

  var applying = false;
  function apply() {
    if (applying) return;
    var out = document.getElementById("out");
    if (!out) return;
    applying = true;
    try { applyInner(out); } finally { applying = false; }
  }

  function applyInner(out) {
    var st = curStage();

    ROWS.forEach(function (id) {
      var row = document.getElementById(id);
      if (!row) return;
      var visible = id === "sheetRow" ? st <= 2 : true;
      setVisible(row, visible);
      if (!visible) return;

      var cfg = LOCKED_ROWS[id];
      var locked = !!cfg && st < cfg.min;
      row.classList.toggle("gate-lock", locked);

      var btns = row.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        btns[i].disabled = locked;
        if (locked) btns[i].setAttribute("aria-disabled", "true");
        else btns[i].removeAttribute("aria-disabled");
      }

      var note = row.querySelector(".gate-note");
      if (locked) {
        if (!note) {
          note = document.createElement("span");
          note.className = "gate-note";
          var txt = row.querySelector(".txt") || row;
          txt.appendChild(note);
        }
        var msg = "مقفول — انت في الجلسة " + st + " من 6. " + cfg.msg;
        if (note.textContent !== msg) note.textContent = msg;
      } else if (note && note.parentNode) {
        note.parentNode.removeChild(note);
      }
    });

    // الاستبيان ونتائجه
    var sv = document.getElementById("survey");
    if (sv) {
      if (st < SURVEY_STAGE) sv.style.setProperty("display", "none", "important");
      else sv.style.removeProperty("display");
    }
    var svNote = document.getElementById("gateSurveyNote");
    var svBtn = document.getElementById("btnToSurvey");
    if (st < SURVEY_STAGE) {
      if (!svNote && svBtn) {
        svNote = document.createElement("p");
        svNote.id = "gateSurveyNote";
        svNote.className = "gate-note";
        svBtn.parentNode.insertBefore(svNote, svBtn.nextSibling);
      }
      if (svNote) {
        var smsg = "الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + "، بعد ما تخلّصوا المسودة الأولى. انت في الجلسة " + st + ".";
        if (svNote.textContent !== smsg) svNote.textContent = smsg;
      }
    } else if (svNote && svNote.parentNode) {
      svNote.parentNode.removeChild(svNote);
    }
  }

  function closeDialog() {
    var ov = document.getElementById("gateOv");
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
  }

  function askConfirm(st, onYes) {
    injectCss();
    closeDialog();
    var due = dueText(st);
    var ov = document.createElement("div");
    ov.className = "gate-ov";
    ov.id = "gateOv";
    ov.innerHTML =
      '<div class="gate-dlg" role="dialog" aria-modal="true" aria-labelledby="gateDlgTitle">' +
      '<h3 id="gateDlgTitle">تأكيد إغلاق الجلسة ' + st + '</h3>' +
      (due ? '<p><b>المطلوب في الجلسة ' + st + ':</b> ' + esc(due) + "</p>" : "") +
      '<p>متأكد إن مهام الجلسة خلصت واتعرضت على المعلم؟ لما تأكد، الجلسة هتقفل واللي بعدها هيفتح بنفس الكود ونفس البيانات، وملفات الجلسة دي تفضل زي ما هي.</p>' +
      '<div class="gate-btns"><button class="btn" id="gateYes" type="button">أيوه، خلّصت المهام</button>' +
      '<button class="btn alt" id="gateNo" type="button">لسه، رجّعني</button></div></div>';
    document.body.appendChild(ov);
    document.getElementById("gateYes").addEventListener("click", function () {
      closeDialog();
      onYes();
    });
    document.getElementById("gateNo").addEventListener("click", closeDialog);
    ov.addEventListener("click", function (e) {
      if (e.target === ov) closeDialog();
    });
  }

  function hook() {
    document.addEventListener("click", function (ev) {
      if (ev.__gatePass) return;
      var t = ev.target;
      if (!t || !t.closest) return;

      var row = t.closest(".docrow");
      if (row && row.classList.contains("gate-lock")) {
        var cfg = LOCKED_ROWS[row.id];
        ev.preventDefault();
        ev.stopPropagation();
        say("الملف ده لسه مقفول. " + (cfg ? cfg.msg : "") + " انت في الجلسة " + curStage() + " من 6.");
        var nt = row.querySelector(".gate-note");
        if (nt) {
          nt.classList.add("gate-flash");
          setTimeout(function () { nt.classList.remove("gate-flash"); }, 1400);
        }
        return;
      }

      var done = t.closest("#btnDoneStage");
      if (done) {
        ev.preventDefault();
        ev.stopPropagation();
        var st = curStage();
        askConfirm(st, function () {
          var ev2 = new MouseEvent("click", { bubbles: true, cancelable: true });
          ev2.__gatePass = true;
          done.dispatchEvent(ev2);
          setTimeout(apply, 60);
          setTimeout(apply, 400);
        });
        return;
      }

      var toSurvey = t.closest("#btnToSurvey");
      if (toSurvey) {
        var st2 = curStage();
        if (st2 < SURVEY_STAGE) {
          ev.preventDefault();
          ev.stopPropagation();
          say("الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + ". انت في الجلسة " + st2 + " من 6.");
          return;
        }
        var sv = document.getElementById("survey");
        if (sv) {
          sv.classList.add("on");
          sv.style.removeProperty("display");
          setTimeout(function () { sv.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
        }
      }
    }, true);
  }

  function boot() {
    injectCss();
    hook();
    apply();
    var out = document.getElementById("out");
    if (out && window.MutationObserver) {
      var mo = new MutationObserver(function () { apply(); });
      mo.observe(out, { attributes: true, subtree: true, childList: true, attributeFilter: ["style", "class"] });
      var sv = document.getElementById("survey");
      if (sv) mo.observe(sv, { attributes: true, attributeFilter: ["class", "style"] });
    }
    var n = 0;
    var iv = setInterval(function () {
      apply();
      if (++n > 120) clearInterval(iv);
    }, 500);
    window.__gateApply = apply;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
  function dueText(st) {
    var d = window.STAGE_DUE;
    return d && d[st - 1] ? d[st - 1] : "";
  }

  function say(msg) {
    var c = document.getElementById("pErr");
    if (!c) return;
    c.textContent = msg;
    c.classList.add("on");
    c.classList.remove("info");
  }

  function injectCss() {
    if (document.getElementById("gateCss")) return;
    var st = document.createElement("style");
    st.id = "gateCss";
    st.textContent =
      ".docrow.gate-lock .ic{opacity:.5}" +
      ".docrow.gate-lock .txt b{color:#5c6b63}" +
      ".docrow.gate-lock .acts .mini{opacity:.45;cursor:not-allowed;pointer-events:none}" +
      ".docrow.gate-lock{cursor:not-allowed}" +
      ".gate-note{display:block;margin-top:5px;font-size:11.5px;line-height:1.6;color:#6b7d74}" +
      ".gate-note.gate-flash{font-weight:700;color:#12463a}" +
      ".gate-ov{position:fixed;inset:0;background:rgba(18,25,21,.45);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999}" +
      ".gate-dlg{background:#fff;border:1px solid #cfd8d2;border-radius:10px;max-width:430px;width:100%;padding:18px;box-shadow:0 12px 40px rgba(0,0,0,.18);font:inherit;direction:rtl;text-align:right}" +
      ".gate-dlg h3{margin:0 0 10px;font-size:16px;color:#12463a}" +
      ".gate-dlg p{margin:0 0 10px;font-size:13px;line-height:1.75;color:#3d5149}" +
      ".gate-dlg .gate-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}" +
      ".gate-dlg .gate-btns .btn{margin:0}";
    document.head.appendChild(st);
  }

  function setVisible(el, on) {
    el.style.setProperty("display", on ? "flex" : "none", "important");
  }

  var applying = false;
  function apply() {
    if (applying) return;
    var out = document.getElementById("out");
    if (!out) return;
    applying = true;
    try { applyInner(out); } finally { applying = false; }
  }

  function applyInner(out) {
    var st = curStage();

    ROWS.forEach(function (id) {
      var row = document.getElementById(id);
      if (!row) return;
      var visible = id === "sheetRow" ? st <= 2 : true;
      setVisible(row, visible);
      if (!visible) return;

      var cfg = LOCKED_ROWS[id];
      var locked = !!cfg && st < cfg.min;
      row.classList.toggle("gate-lock", locked);

      var btns = row.querySelectorAll("button");
      for (var i = 0; i < btns.length; i++) {
        btns[i].disabled = locked;
        if (locked) btns[i].setAttribute("aria-disabled", "true");
        else btns[i].removeAttribute("aria-disabled");
      }

      var note = row.querySelector(".gate-note");
      if (locked) {
        if (!note) {
          note = document.createElement("span");
          note.className = "gate-note";
          var txt = row.querySelector(".txt") || row;
          txt.appendChild(note);
        }
        var msg = "مقفول — انت في الجلسة " + st + " من 6. " + cfg.msg;
        if (note.textContent !== msg) note.textContent = msg;
      } else if (note && note.parentNode) {
        note.parentNode.removeChild(note);
      }
    });

    // الاستبيان ونتائجه
    var sv = document.getElementById("survey");
    if (sv) {
      if (st < SURVEY_STAGE) sv.style.setProperty("display", "none", "important");
      else sv.style.removeProperty("display");
    }
    var svNote = document.getElementById("gateSurveyNote");
    var svBtn = document.getElementById("btnToSurvey");
    if (st < SURVEY_STAGE) {
      if (!svNote && svBtn) {
        svNote = document.createElement("p");
        svNote.id = "gateSurveyNote";
        svNote.className = "gate-note";
        svBtn.parentNode.insertBefore(svNote, svBtn.nextSibling);
      }
      if (svNote) {
        var smsg = "الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + "، بعد ما تخلّصوا المسودة الأولى. انت في الجلسة " + st + ".";
        if (svNote.textContent !== smsg) svNote.textContent = smsg;
      }
    } else if (svNote && svNote.parentNode) {
      svNote.parentNode.removeChild(svNote);
    }
  }

  function closeDialog() {
    var ov = document.getElementById("gateOv");
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
  }

  function askConfirm(st, onYes) {
    injectCss();
    closeDialog();
    var due = dueText(st);
    var ov = document.createElement("div");
    ov.className = "gate-ov";
    ov.id = "gateOv";
    ov.innerHTML =
      '<div class="gate-dlg" role="dialog" aria-modal="true" aria-labelledby="gateDlgTitle">' +
      '<h3 id="gateDlgTitle">تأكيد إغلاق الجلسة ' + st + '</h3>' +
      (due ? '<p><b>المطلوب في الجلسة ' + st + ':</b> ' + esc(due) + "</p>" : "") +
      '<p>متأكد إن مهام الجلسة خلصت واتعرضت على المعلم؟ لما تأكد، الجلسة هتقفل واللي بعدها هيفتح بنفس الكود ونفس البيانات، وملفات الجلسة دي تفضل زي ما هي.</p>' +
      '<div class="gate-btns"><button class="btn" id="gateYes" type="button">أيوه، خلّصت المهام</button>' +
      '<button class="btn alt" id="gateNo" type="button">لسه، رجّعني</button></div></div>';
    document.body.appendChild(ov);
    document.getElementById("gateYes").addEventListener("click", function () {
      closeDialog();
      onYes();
    });
    document.getElementById("gateNo").addEventListener("click", closeDialog);
    ov.addEventListener("click", function (e) {
      if (e.target === ov) closeDialog();
    });
  }

  function hook() {
    document.addEventListener("click", function (ev) {
      if (ev.__gatePass) return;
      var t = ev.target;
      if (!t || !t.closest) return;

      var row = t.closest(".docrow");
      if (row && row.classList.contains("gate-lock")) {
        var cfg = LOCKED_ROWS[row.id];
        ev.preventDefault();
        ev.stopPropagation();
        say("الملف ده لسه مقفول. " + (cfg ? cfg.msg : "") + " انت في الجلسة " + curStage() + " من 6.");
        var nt = row.querySelector(".gate-note");
        if (nt) {
          nt.classList.add("gate-flash");
          setTimeout(function () { nt.classList.remove("gate-flash"); }, 1400);
        }
        return;
      }

      var done = t.closest("#btnDoneStage");
      if (done) {
        ev.preventDefault();
        ev.stopPropagation();
        var st = curStage();
        askConfirm(st, function () {
          var ev2 = new MouseEvent("click", { bubbles: true, cancelable: true });
          ev2.__gatePass = true;
          done.dispatchEvent(ev2);
          setTimeout(apply, 60);
          setTimeout(apply, 400);
        });
        return;
      }

      var toSurvey = t.closest("#btnToSurvey");
      if (toSurvey) {
        var st2 = curStage();
        if (st2 < SURVEY_STAGE) {
          ev.preventDefault();
          ev.stopPropagation();
          say("الاستبيان ونتائجه بيفتحوا في الجلسة " + SURVEY_STAGE + ". انت في الجلسة " + st2 + " من 6.");
          return;
        }
        var sv = document.getElementById("survey");
        if (sv) {
          sv.classList.add("on");
          sv.style.removeProperty("display");
          setTimeout(function () { sv.scrollIntoView({ behavior: "smooth", block: "start" }); }, 30);
        }
      }
    }, true);
  }

  function boot() {
    injectCss();
    hook();
    apply();
    var out = document.getElementById("out");
    if (out && window.MutationObserver) {
      var mo = new MutationObserver(function () { apply(); });
      mo.observe(out, { attributes: true, subtree: true, childList: true, attributeFilter: ["style", "class"] });
      var sv = document.getElementById("survey");
      if (sv) mo.observe(sv, { attributes: true, attributeFilter: ["class", "style"] });
    }
    var n = 0;
    var iv = setInterval(function () {
      apply();
      if (++n > 120) clearInterval(iv);
    }, 500);
    window.__gateApply = apply;
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
