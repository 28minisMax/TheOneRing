/* Moving a hero between devices: the whole hero travels inside a link, or a QR code of that link.
   Everything after the # stays on the devices: it is never sent to the website. */
var Move = (function () {
  function b64(bytes) { var s = ""; bytes.forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function un64(t) { return Uint8Array.from(atob(t.replace(/-/g, "+").replace(/_/g, "/")), function (c) { return c.charCodeAt(0); }); }
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }
  function code(text) { try { var q = qrcode(0, "L"); q.addData(text, "Byte"); q.make(); return q.createSvgTag({ cellSize: 4, margin: 16, scalable: true }); } catch (e) { return ""; } }
  function extra(o) { return (o.join ? "&join=" + o.join : "") + (o.from ? "&from=" + o.from : ""); }
  /* o: { state, join: session code, from: the id this hero had in that session }. Gives { link, qr } */
  async function make(o) {
    var bytes = new TextEncoder().encode(JSON.stringify({ app: "fellowship-sheet", format: 1, saved: new Date().toISOString(), state: o.state })), base = new URL("ring.html", location.href); base.search = "";
    base.hash = "hero=" + b64(bytes) + extra(o); var link = base.href, small = link, svg = "";
    if (window.CompressionStream) try { base.hash = "heroz=" + b64(await pipe(bytes, new CompressionStream("deflate"))) + extra(o); small = base.href; } catch (e) {}
    /* long session notes make a code too fine for a camera: then only the link is offered */
    if (small.length < 1300) svg = code(small);
    return { link: link, qr: svg, size: small.length };
  }
  /* null: no hero in this address. false: there is one, but it can't be read */
  async function read(hash) {
    var m = /[#&](heroz?)=([\w-]+)/.exec(hash); if (!m) return null;
    var g = function (k) { var x = new RegExp("[#&]" + k + "=([\\w-]+)").exec(hash); return x ? x[1] : ""; };
    try {
      var bytes = un64(m[2]); if (m[1] === "heroz") bytes = await pipe(bytes, new DecompressionStream("deflate"));
      var o = JSON.parse(new TextDecoder().decode(bytes)); if (o.app !== "fellowship-sheet" || !o.state || typeof o.state !== "object") return false;
      return { state: o.state, join: g("join"), from: g("from") };
    } catch (e) { return false; }
  }
  return { make: make, read: read, code: code };
})();
