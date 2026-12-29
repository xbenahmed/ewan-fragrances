/* Smart search for Arabic/English product lists. No dependencies.
   Usage:
     var search = SmartSearch(
       [{ item: product, title: [nameAr, nameEn], more: [desc, category, options...] }],
       [['فستق', 'بستاشيو', 'pistachio'], ...]   // words with the same meaning
     );
     var r = search('تراميسو');
     r.items  -> products, best match first
     r.exact  -> false means "no real match, these are the closest": show them as «يمكن تقصد»
*/
(function (g) {
  'use strict';
  var MAP = { 'أ':'ا','إ':'ا','آ':'ا','ٱ':'ا','ى':'ي','ئ':'ي','ؤ':'و','ة':'ه','ڤ':'ف','پ':'ب','چ':'ج','گ':'ج' };
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFC').replace(/[أإآٱىئؤةڤپچگ]/g, function (c) { return MAP[c]; })
      .normalize('NFD').replace(/[\u0300-\u036f\u0610-\u061a\u064b-\u065f\u0670\u0640]/g, '')
      .replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; })
      .replace(/ء/g, '').replace(/[^\u0621-\u064aa-z0-9]+/g, ' ').replace(/([^0-9 ])\1+/g, '$1').trim();
  }
  function bare(w) { return w.length > 4 && w.slice(0, 2) === 'ال' ? w.slice(2) : w; }
  function words(s) { return norm(s).split(' ').filter(Boolean).map(bare); }
  // Damerau-Levenshtein: wrong, missing, extra and swapped letters
  function dist(a, b) {
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1);
    }
    return d[a.length][b.length];
  }
  function allowed(n) { return n < 3 ? 0 : n < 6 ? 1 : n < 9 ? 2 : 3; }
  function wordScore(q, w) {
    if (q === w) return 100;
    if (q.length > 1 && w.indexOf(q) === 0) return 85;
    if (q.length > 2 && w.indexOf(q) > 0) return 65;
    var max = allowed(q.length); if (!max) return 0;
    var k = dist(q, w); if (k <= max) return 60 - k * 10;
    if (q.length > 3 && w.length > q.length) { k = dist(q, w.slice(0, q.length)); if (k <= max) return 50 - k * 10; }
    return 0;
  }
  function grams(s) { s = ' ' + s.replace(/ /g, '') + ' '; var o = []; for (var i = 0; i < s.length - 1; i++) o.push(s.substr(i, 2)); return o; }
  function near(a, b) { var x = grams(a), y = grams(b), n = 0; x.forEach(function (t) { var i = y.indexOf(t); if (i > -1) { n++; y.splice(i, 1); } }); return 2 * n / (x.length + grams(b).length); }
  // items: [{ item, title: [..], more: [..] }], synonyms: [[..same meaning..], ..]
  g.SmartSearch = function (items, synonyms) {
    var syn = {}; (synonyms || []).forEach(function (gr) { var n = gr.map(function (x) { return words(x).join(' '); }); n.forEach(function (x) { syn[x] = n; }); });
    // joined pairs let «ريدبول» find «ريد بول»
    var withPairs = function (list) { var o = []; list.forEach(function (x) { var w = words(x); o = o.concat(w); for (var i = 0; i < w.length - 1; i++) o.push(w[i] + w[i + 1]); }); return o; };
    var idx = items.map(function (r) { return { item: r.item, t: withPairs(r.title), plain: ' ' + r.title.map(function (x) { return words(x).join(' '); }).join(' ') + ' ', m: words((r.more || []).join(' ')), names: r.title.map(function (x) { return words(x).join(' '); }) }; });
    function best(q, r) {
      var s = 0, alts = [q].concat(syn[q] || []);
      alts.forEach(function (a, i) {
        // a synonym must match a whole word, only the typed word may be fuzzy
        var f = function (w) { return i ? (w === a ? 90 : 0) : wordScore(a, w); };
        if (i && a.indexOf(' ') > -1) { if (r.plain.indexOf(' ' + a + ' ') > -1) s = Math.max(s, 90); return; }
        r.t.forEach(function (w) { s = Math.max(s, f(w)); });
        r.m.forEach(function (w) { s = Math.max(s, f(w) * 0.6); });
      });
      return s;
    }
    return function (query) {
      var qs = words(query); if (!qs.length) return { exact: true, items: items.map(function (r) { return r.item; }) };
      var full = qs.join(' '), hit = [];
      idx.forEach(function (r) {
        var sum = 0, ok = qs.every(function (q) { var s = best(q, r); sum += s; return s > 0; });
        if (!ok) { var j = qs.join(''); if (qs.length > 1 && r.t.some(function (w) { return wordScore(j, w) >= 50; })) { ok = true; sum = 50 * qs.length; } }
        if (ok) hit.push({ r: r, s: sum / qs.length + (r.names.indexOf(full) > -1 ? 30 : r.names.some(function (n) { return n.indexOf(full) === 0; }) ? 10 : 0) });
      });
      if (hit.length) {
        hit.sort(function (a, b) { return b.s - a.s; });
        var top = Math.min(hit[0].s, 90); // drop weak guesses; a weak best match is only a suggestion
        return { exact: top > 40, items: hit.filter(function (h) { return h.s >= top * 0.6 - 0.01; }).map(function (h) { return h.r.item; }) };
      }
      var close = idx.map(function (r) { return { r: r, s: Math.max.apply(null, r.t.concat(r.names).map(function (n) { return near(full, n); })) }; })
        .filter(function (x) { return x.s >= 0.2; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 6);
      return { exact: false, items: close.map(function (x) { return x.r.item; }) };
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
