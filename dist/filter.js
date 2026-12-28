function k(a, b) {
  var e = a, c = l(e), f = 0, d = b(a, null, -1, f / 3), g = -1;
  a = [a, c, g];
  if (Infinity !== d && -Infinity !== d && 0 < e.length - c) {
    for (;;) {
      ++g;
      var h = e[g + c];
      if (null != h) {
        d = b(h, e, g + c, f / 3 + 1);
        if (Infinity === d) {
          break;
        }
        -Infinity !== d && (-1 >= d ? g += d : (1 <= d && (g += d), l(h) < h.length && (a.splice(f + 2, 1, g, e = h, c = l(h), g = -1), f += 3)));
      } else {
        if (0 === f) {
          break;
        }
        a.splice(f, 3);
        f -= 3;
        e = a[f];
        c = a[f + 1];
        g = a[f + 2];
      }
    }
  }
}
;var n = {caption:{article:!0, section:!0, nav:!0, aside:!0, h1:!0, h2:!0, h3:!0, h4:!0, h5:!0, h6:!0, header:!0, footer:!0, address:!0, p:!0, hr:!0, pre:!0, blockquote:!0, ol:!0, ul:!0, dl:!0, figure:!0, div:!0, a:!0, em:!0, strong:!0, small:!0, s:!0, cite:!0, q:!0, dfn:!0, abbr:!0, data:!0, time:!0, code:!0, "var":!0, samp:!0, kbd:!0, sub:!0, sup:!0, i:!0, b:!0, u:!0, mark:!0, ruby:!0, bdi:!0, bdo:!0, span:!0, br:!0, wbr:!0, ins:!0, del:!0, picture:!0, img:!0, iframe:!0, embed:!0, object:!0, video:!0, 
audio:!0, map:!0, area:!0, math:!0, svg:!0, form:!0, label:!0, input:!0, button:!0, select:!0, datalist:!0, textarea:!0, output:!0, progress:!0, meter:!0, fieldset:!0, details:!0, dialog:!0, script:!0, noscript:!0, template:!0, canvas:!0}, dd:{article:!0, section:!0, nav:!0, aside:!0, h1:!0, h2:!0, h3:!0, h4:!0, h5:!0, h6:!0, header:!0, footer:!0, address:!0, p:!0, hr:!0, pre:!0, blockquote:!0, ol:!0, ul:!0, dl:!0, figure:!0, div:!0, a:!0, em:!0, strong:!0, small:!0, s:!0, cite:!0, q:!0, dfn:!0, 
abbr:!0, data:!0, time:!0, code:!0, "var":!0, samp:!0, kbd:!0, sub:!0, sup:!0, i:!0, b:!0, u:!0, mark:!0, ruby:!0, bdi:!0, bdo:!0, span:!0, br:!0, wbr:!0, ins:!0, del:!0, picture:!0, img:!0, iframe:!0, embed:!0, object:!0, video:!0, audio:!0, map:!0, area:!0, math:!0, svg:!0, table:!0, form:!0, label:!0, input:!0, button:!0, select:!0, datalist:!0, textarea:!0, output:!0, progress:!0, meter:!0, fieldset:!0, details:!0, dialog:!0, script:!0, noscript:!0, template:!0, canvas:!0}, dt:{address:!0, p:!0, 
hr:!0, pre:!0, blockquote:!0, ol:!0, ul:!0, dl:!0, figure:!0, div:!0, a:!0, em:!0, strong:!0, small:!0, s:!0, cite:!0, q:!0, dfn:!0, abbr:!0, data:!0, time:!0, code:!0, "var":!0, samp:!0, kbd:!0, sub:!0, sup:!0, i:!0, b:!0, u:!0, mark:!0, ruby:!0, bdi:!0, bdo:!0, span:!0, br:!0, wbr:!0, ins:!0, del:!0, picture:!0, img:!0, iframe:!0, embed:!0, object:!0, video:!0, audio:!0, map:!0, area:!0, math:!0, svg:!0, table:!0, form:!0, label:!0, input:!0, button:!0, select:!0, datalist:!0, textarea:!0, output:!0, 
progress:!0, meter:!0, fieldset:!0, details:!0, dialog:!0, script:!0, noscript:!0, template:!0, canvas:!0}, p:{a:!0, em:!0, strong:!0, small:!0, s:!0, cite:!0, q:!0, dfn:!0, abbr:!0, data:!0, time:!0, code:!0, "var":!0, samp:!0, kbd:!0, sub:!0, sup:!0, i:!0, b:!0, u:!0, mark:!0, ruby:!0, bdi:!0, bdo:!0, span:!0, br:!0, wbr:!0, ins:!0, del:!0, picture:!0, img:!0, iframe:!0, embed:!0, object:!0, video:!0, audio:!0, map:!0, area:!0, math:!0, svg:!0, label:!0, input:!0, button:!0, select:!0, datalist:!0, 
textarea:!0, output:!0, progress:!0, meter:!0, script:!0, noscript:!0, template:!0, canvas:!0}, html:{head:!0, body:!0}, head:{title:!0, base:!0, link:!0, meta:!0, style:!0, script:!0, noscript:!0, template:!0}, colgroup:{col:!0}, optgroup:{option:!0}, option:{}, tbody:{tr:!0}, tr:{th:!0, td:!0}};
n.li = n.td = n.dd;
n.th = n.dt;
n.rp = n.rt = n.p;
n.tfoot = n.thead = n.tbody;
function q(a) {
  if (a === "" + a || a === +a) {
    a = 3;
  } else {
    if (a && a.constructor === Array) {
      var b = a[0];
      b === "" + b ? a = 1 : (b = a[0], a = b === +b ? a[0] : -1);
    } else {
      a = -1;
    }
  }
  return a;
}
function l(a) {
  var b = a[0], e = q(a);
  return 1 === e || 17 === e ? (b = b === +b ? 2 : 1, (a = a[b]) && a.constructor === Array || !a || "object" !== typeof a ? b : b + 1) : 11 === b ? 1 : 9 === b || 13 === b || 16 === b ? 2 : Infinity;
}
;function r(a, b) {
  var e = !0;
  k(a, function(c) {
    var f = c[0], d = 1, g;
    switch(q(c)) {
      case 7:
        return e = !1, Infinity;
      case 1:
      case 17:
        if (f === +f && (d = 2), c = c[d], (!c || c.constructor !== Array) && c && "object" === typeof c) {
          for (g in c) {
            if (0 === g.indexOf(b)) {
              return e = !1, Infinity;
            }
          }
        }
    }
  });
  return e;
}
;module.exports = {STATIC:1, DYNAMIC:2};
module.exports.gulp = function(a, b) {
  const e = require("plugin-error"), c = require("through2"), f = b && b.instructionAttrPrefix || ":";
  return c.obj(function(d, g, h) {
    if (d.isNull()) {
      return h();
    }
    if (d.isStream()) {
      return this.emit("error", new e("filter", "Streaming not supported")), h();
    }
    if (".json" === d.extname) {
      try {
        const m = JSON.parse(d.contents.toString(g)), p = r(m, f);
        if (!p && a & 1 || p && a & 2) {
          return h();
        }
      } catch (m) {
        this.emit("error", new e("filter", m));
      }
    }
    h(null, d);
  });
};

