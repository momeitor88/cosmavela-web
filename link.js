// Reads a Cosmavela challenge or invitation link and fills the page.
// The rules mirror Challenge.fromLink in the app (lib/platform/share/challenge.dart):
// anything out of shape is ignored and the page falls back to the plain invitation.
// Every value is written with textContent, never as HTML.
(function () {
  "use strict";

  var PLAY = "https://play.google.com/store/apps/details?id=com.rkill.cosmavela";
  var GLYPHS = { d: "◆", h: "◇", r: "✦" };
  var WORLD = /^[a-z][a-z0-9-]{0,31}$/;

  // Control characters and the marks that turn text around, which could disguise a name.
  function hides(s) {
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c < 0x20 || (c >= 0x7f && c <= 0x9f) || c === 0x200e || c === 0x200f ||
          (c >= 0x202a && c <= 0x202e) || (c >= 0x2066 && c <= 0x2069)) return true;
    }
    return false;
  }

  function cleanName(n) {
    if (n === null) return null;
    if (n.trim() === "" || n.length > 60 || hides(n)) return null;
    return n;
  }

  function minutes(seconds) {
    var m = Math.max(1, Math.round(seconds / 60));
    if (m < 60) return m + " min de juego";
    var h = Math.floor(m / 60), r = m % 60;
    return h + " h" + (r ? " " + (r < 10 ? "0" + r : r) + " min" : "") + " de juego";
  }

  function read() {
    var parts = location.pathname.split("/").filter(Boolean);
    if (parts.length !== 2 || (parts[0] !== "reto" && parts[0] !== "i")) return null;
    var world = parts[1];
    if (!WORLD.test(world)) return null;
    var q = new URLSearchParams(location.search);
    var link = { kind: parts[0], world: world, name: cleanName(q.get("n")) };
    if (link.kind === "i") return link;

    var tier = q.get("t") || "", s = parseInt(q.get("s") || "", 10), g = q.get("g") || "";
    var r = /^(\d{1,2})-(\d{1,2})$/.exec(q.get("r") || "");
    var info = (window.COSMAVELA_WORLDS || {})[world];
    var tierName = info && info.tiers ? info.tiers[tier] : null;
    if (!tierName || !(s >= 0 && s <= 360000) || !/^[dhr]{1,40}$/.test(g) || !r ||
        +r[1] > +r[2]) {
      link.kind = "i"; // a broken challenge still invites to the adventure
      return link;
    }
    link.tier = tierName;
    link.seconds = s;
    link.glyphs = g.split("").map(function (c) { return GLYPHS[c]; }).join("");
    return link;
  }

  function set(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function show(id, on) {
    var el = document.getElementById(id);
    if (el) el.hidden = !on;
  }

  var link = read();
  var worlds = window.COSMAVELA_WORLDS || {};
  var info = link ? worlds[link.world] : null;

  document.getElementById("play").href = PLAY;
  if (info) {
    set("title", info.title);
    document.title = info.title + " · Cosmavela";
  }

  if (link && link.kind === "reto") {
    set("who-label", "Un reto de");
    set("who", link.name || "otro jugador");
    set("glyphs", link.glyphs);
    var meta = document.getElementById("meta");
    meta.textContent = "";
    var b = document.createElement("b");
    b.textContent = link.tier;
    meta.appendChild(b);
    meta.appendChild(document.createTextNode(" · " + minutes(link.seconds)));
    show("band", true);
    show("glyphs", true);
    show("meta", true);
  } else if (link && link.name) {
    set("who-label", "Te la manda");
    set("who", link.name);
    show("band", true);
  }
})();
