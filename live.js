/* Talks to a Firebase Realtime Database over its plain web interface: no Google code, no keys, just the address in live-config.js.
   Everything lives under /rooms/CODE:
     meta    { t: when it started }
     heroes  { heroId: { s: the hero as text, t: when, r: the round they last chose a stance for } }
     table   what every player may see, as text: foes that are shown, the round, the council
     inbox   { heroId: { id: { k: kind, j: details as text, t: when } } }   messages to one phone, deleted once dealt with
     lm      { id: { k: kind, h: heroId, j: details as text, t: when } }    messages to the Loremaster, deleted once dealt with
     route   "24.39-0500-3" (start hex, one digit per step, where the Company is) */
window.Live = (function () {
  "use strict";
  var raw = String(window.LIVE_DB || "").trim().replace(/\/+$/, "");
  var ok = /^https:\/\/[a-z0-9.-]+\.(firebaseio\.com|firebasedatabase\.app)$/i.test(raw) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(raw);
  var ROOM = /^[A-Z]{3,10}-[A-Z0-9]{6}$/, SAFE = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; /* no letters that look alike */
  var WORDS = ["BREE", "SHIRE", "MORIA", "ROHAN", "GONDOR", "EREBOR", "ANGMAR", "LORIEN", "FORNOST", "THARBAD"];

  function rnd(n, from) { var a = new Uint32Array(n), o = ""; crypto.getRandomValues(a); a.forEach(function (x) { o += from[x % from.length]; }); return o; }
  function newRoom() { return WORDS[parseInt(rnd(1, "0123456789"), 10)] + "-" + rnd(6, SAFE); }
  function newId() { return rnd(16, "abcdefghijklmnopqrstuvwxyz0123456789"); }
  function cleanCode(s) { s = String(s || "").toUpperCase().replace(/[^A-Z0-9-]/g, ""); return ROOM.test(s) ? s : ""; }
  function url(path) { return raw + "/rooms/" + path + ".json"; }

  /* ---- one-off reads ---- */
  function get(path) { return fetch(url(path), { cache: "no-store" }).then(function (r) { if (!r.ok) throw new Error(r.status === 401 || r.status === 403 ? "rules" : "http"); return r.json(); }); }

  /* ---- writes: only the newest value for each path is kept, and it is retried until it gets through ---- */
  var queue = {}, busy = false, wait = 0, onWrite = function () {};
  function put(path, value) { queue[path] = JSON.stringify(value === undefined ? null : value); flush(); }
  function flush() {
    var path = Object.keys(queue)[0]; if (busy || !path) return;
    var body = queue[path]; busy = true;
    fetch(url(path), { method: "PUT", body: body }).then(function (r) {
      /* 4xx means it will never be accepted (wrong rules, or the session has ended), so don't try for ever */
      if (r.status >= 500 || r.status === 429) throw new Error("busy");
      if (queue[path] === body) delete queue[path];
      wait = 0; onWrite(r.ok ? "ok" : "refused");
    }).catch(function () { wait = Math.min(20000, (wait || 1000) * 2); onWrite("waiting"); }).then(function () { busy = false; if (wait) setTimeout(flush, wait); else flush(); });
  }
  window.addEventListener("online", function () { wait = 0; flush(); });
  function drop(prefix) { Object.keys(queue).forEach(function (k) { if (k.indexOf(prefix) === 0) delete queue[k]; }); }

  /* ---- listening: the database streams every change ---- */
  function listen(path, cb, status) {
    var es = null, data = null, last = Date.now(), dead = false, timer = 0;
    function set(p, v, merge) {
      var k = p.split("/").filter(Boolean);
      if (!k.length && !merge) { data = v; return; }
      if (data === null || typeof data !== "object") data = {};
      var o = data; k.forEach(function (x, i) { if (i === k.length - 1 && !merge) { if (v === null) delete o[x]; else o[x] = v; } else { if (o[x] === null || typeof o[x] !== "object") o[x] = {}; o = o[x]; } });
      if (merge) Object.keys(v || {}).forEach(function (x) { if (v[x] === null) delete o[x]; else o[x] = v[x]; });
    }
    function on(merge) { return function (e) { last = Date.now(); var m; try { m = JSON.parse(e.data); } catch (x) { return; } if (!m) return; set(m.path, m.data, merge); status("live"); cb(data); }; }
    function open() {
      if (dead) return; if (es) es.close(); clearTimeout(timer); last = Date.now();
      es = new EventSource(url(path)); var me = es;
      es.addEventListener("put", on(false)); es.addEventListener("patch", on(true));
      es.addEventListener("keep-alive", function () { last = Date.now(); status("live"); });
      es.addEventListener("cancel", function () { status("rules"); me.close(); });
      es.onerror = function () {
        if (dead || me !== es) return; status("waiting");
        if (me.readyState !== 2) return; /* 2 = given up: find out why, then try again */
        get(path).catch(function (e) { if (!dead && e.message === "rules") status("rules"); }); timer = setTimeout(open, 5000);
      };
    }
    /* phones freeze pages in the background: check the line is still alive when they wake */
    function check() { if (!dead && Date.now() - last > 75000) open(); }
    function wake() { if (document.visibilityState === "visible" && Date.now() - last > 35000) open(); }
    var beat = setInterval(check, 15000); document.addEventListener("visibilitychange", wake); window.addEventListener("online", open);
    open();
    return function () { dead = true; clearInterval(beat); clearTimeout(timer); document.removeEventListener("visibilitychange", wake); window.removeEventListener("online", open); if (es) es.close(); };
  }

  /* keep the screen on during a session, where the browser allows it */
  var awake = false, lock = null;
  function hold() {
    if (!awake || lock || !navigator.wakeLock || document.visibilityState !== "visible") return;
    lock = "asking"; navigator.wakeLock.request("screen").then(function (l) { lock = l; l.addEventListener("release", function () { lock = null; }); if (!awake) l.release(); }, function () { lock = null; });
  }
  function keepAwake(on) { awake = !!on; if (awake) hold(); else if (lock && lock.release) lock.release(); }
  document.addEventListener("visibilitychange", hold); document.addEventListener("click", hold);

  return { canStayAwake: !!navigator.wakeLock, keepAwake: keepAwake, ready: ok, wrong: !!raw && !ok, newRoom: newRoom, newId: newId, cleanCode: cleanCode, get: get, put: put, drop: drop, listen: listen, onWrite: function (f) { onWrite = f; } };
})();
