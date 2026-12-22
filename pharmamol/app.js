(function () {
  'use strict';

  var D = window.PM || { r: [], c: [], a: [], g: [], u: [] };
  var R = D.r, CO = D.c, AC = D.a, CL = D.g, US = D.u;

  var WEB_VER = '3.7';
  var LANG = 'ar';
  var LIMIT = 40;
  var idxName = null;
  var idxHay = null;
  var vocab = null;
  var favs = [];
  var curRow = -1;
  var lastList = [];
  var lastTotal = 0;
  var lastFix = '';
  var timer = null;

  var TXT = {
    ar: {
      tag: 'دليل أدويتك .. بكل سهولة',
      ph: 'بحث بالاسم التجاري أو العربي',
      hint: 'اكتب أول حرفين من اسم الدواء',
      res: 'نتيجة',
      first: 'ببيان أول',
      of: 'من',
      did: 'هل تقصد:',
      none: 'مفيش نتائج. جرّب حروف أقل أو اسم تاني.',
      price: 'السعر',
      na: 'السعر غير متاح',
      cur: 'ج.م',
      act: 'المادة الفعالة',
      co: 'الشركة',
      cls: 'التصنيف',
      uses: 'الاستخدامات',
      alts: 'البدائل',
      addFav: 'أضف للمفضلة',
      inFav: 'في المفضلة',
      favs: 'المفضلة',
      back: 'رجوع',
      noFav: 'مفيش مفضلة لسه. اضغط على ☆ جوه أي صنف.',
      units: 'عدد الوحدات',
      unitP: 'سعر الوحدة',
      lastRev: 'آخر مراجعة للأسعار: 22 ديسمبر 2026',
      more: 'المزيد',
      langBtn: 'EN',
      loading: 'بيحمّل الداتا...',
      webv: 'نسخة الويب',
      disc: 'الأسعار استرشادية فقط وليست إلزامية على الصيدلية · راجع الصيدلي قبل الشراء',
      total: 'دواء',
      prepping: 'بجهّز البحث...'
    },
    en: {
      tag: 'Your medicines guide, made simple',
      ph: 'Search by brand or Arabic name',
      hint: 'Type at least two letters of the name',
      res: 'results',
      first: 'showing first',
      of: 'of',
      did: 'Did you mean:',
      none: 'No results. Try fewer letters or another name.',
      price: 'Price',
      na: 'Price not available',
      cur: 'L.E.',
      act: 'Active ingredient',
      co: 'Company',
      cls: 'Class',
      uses: 'Uses',
      alts: 'Alternatives',
      addFav: 'Add to favourites',
      inFav: 'In favourites',
      favs: 'Favourites',
      back: 'Back',
      noFav: 'No favourites yet. Tap the star on any item.',
      units: 'Units',
      unitP: 'Unit price',
      lastRev: 'Last price review: 22 December 2026',
      more: 'More',
      langBtn: 'ع',
      loading: 'Loading data...',
      webv: 'Web version',
      disc: 'Prices are indicative only · always confirm with the pharmacist',
      total: 'medicines',
      prepping: 'Preparing search...'
    }
  };

  function T() { return TXT[LANG]; }

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    if (s === null || s === undefined) { return ''; }
    s = String(s);
    s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    return s;
  }

  function fmt(n) {
    if (n === null || n === undefined || n === 0) { return ''; }
    var s = String(Math.round(n * 100) / 100);
    var parts = s.split('.');
    var whole = parts[0];
    var out = '';
    var c = 0;
    for (var i = whole.length - 1; i >= 0; i--) {
      out = whole.charAt(i) + out;
      c++;
      if (c % 3 === 0 && i > 0) { out = ',' + out; }
    }
    return parts.length > 1 ? out + '.' + parts[1] : out;
  }

  function norm(s) {
    if (!s) { return ''; }
    s = String(s).toLowerCase();
    s = s.replace(/[\u064B-\u0652\u0670\u0640\u200B-\u200F\uFEFF]/g, '');
    s = s.replace(/[\u0660-\u0669]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 1632); });
    s = s.replace(/[\u06F0-\u06F9]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 1776); });
    s = s.replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627');
    s = s.replace(/\u0649/g, '\u064A');
    s = s.replace(/\u0624/g, '\u0648');
    s = s.replace(/\u0626/g, '\u064A');
    s = s.replace(/\u0629/g, '\u0647');
    s = s.replace(/[^a-z0-9\u0600-\u06FF]+/g, ' ');
    s = s.replace(/^\s+/, '').replace(/\s+$/, '');
    return s;
  }

  function tokens(q) {
    var parts = norm(q).split(' ');
    var out = [];
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (!w) { continue; }
      if (w.length > 4 && w.substring(0, 2) === '\u0627\u0644') { w = w.substring(2); }
      out.push(w);
    }
    return out;
  }

  function variants(w) {
    var out = [w];
    if (/^[\u0600-\u06FF]+$/.test(w)) {
      if (w.length >= 5 && /ات$/.test(w)) { out.push(w.substring(0, w.length - 2) + '\u0647'); }
      if (w.length >= 4 && /(\u064A\u0646|\u0648\u0646)$/.test(w)) { out.push(w.substring(0, w.length - 2)); }
      if (w.length >= 5 && /\u0647$/.test(w)) { out.push(w.substring(0, w.length - 1)); }
    }
    return out;
  }

  function buildIndex() {
    if (idxHay) { return; }
    var n = R.length;
    idxName = [];
    idxHay = [];
    for (var i = 0; i < n; i++) {
      var r = R[i];
      var nm = norm(r[0] + ' ' + (r[1] || ''));
      idxName[i] = nm;
      var co = CO[r[3]] || '';
      var ac = AC[r[2]] || '';
      var cl = CL[r[6]] || '';
      var us = (r[7] >= 0 && US[r[7]]) ? US[r[7]] : '';
      idxHay[i] = nm + ' ' + norm(co) + ' ' + norm(ac) + ' ' + norm(cl) + ' ' + norm(us);
    }
  }

  function buildVocab() {
    if (vocab) { return; }
    vocab = {};
    var seen = {};
    for (var i = 0; i < R.length; i++) {
      var parts = idxName[i].split(' ');
      for (var j = 0; j < parts.length; j++) {
        var w = parts[j];
        if (w.length < 4 || seen[w]) { continue; }
        seen[w] = 1;
        var k = w.charAt(0);
        if (!vocab[k]) { vocab[k] = []; }
        vocab[k].push(w);
      }
    }
  }

  function lev(a, b, max) {
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) { return max + 1; }
    var prev = [], cur = [], i, j;
    for (j = 0; j <= lb; j++) { prev[j] = j; }
    for (i = 1; i <= la; i++) {
      cur = [i];
      var best = i;
      for (j = 1; j <= lb; j++) {
        var cost = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        var v = prev[j] + 1;
        if (cur[j - 1] + 1 < v) { v = cur[j - 1] + 1; }
        if (prev[j - 1] + cost < v) { v = prev[j - 1] + cost; }
        cur[j] = v;
        if (v < best) { best = v; }
      }
      if (best > max) { return max + 1; }
      prev = cur;
    }
    return prev[lb];
  }

  function fixTokens(tk) {
    buildVocab();
    var out = tk.slice(0);
    var changed = false;
    for (var i = 0; i < out.length; i++) {
      var w = out[i];
      if (w.length < 4) { continue; }
      var bucket = vocab[w.charAt(0)] || [];
      var best = null, bd = 99;
      for (var j = 0; j < bucket.length; j++) {
        var v = bucket[j];
        if (Math.abs(v.length - w.length) > 2) { continue; }
        var d = lev(w, v, 2);
        if (d < bd) { bd = d; best = v; if (d === 1) { break; } }
      }
      var allow = w.length >= 8 ? 2 : 1;
      if (best && bd <= allow && best !== w) { out[i] = best; changed = true; }
    }
    return changed ? out : null;
  }

  function score(i, tk, full) {
    var nm = idxName[i];
    var s = 0;
    if (nm.indexOf(full) === 0) { s = 100; }
    else if (nm.indexOf(full) > -1) { s = 80; }
    else if ((' ' + nm).indexOf(' ' + tk[0]) > -1) { s = 60; }
    else if (nm.indexOf(tk[0]) > -1) { s = 45; }
    else if (norm(AC[R[i][2]] || '').indexOf(tk[0]) > -1) { s = 20; }
    else if (norm(CO[R[i][3]] || '').indexOf(tk[0]) > -1) { s = 15; }
    else { s = 10; }
    var all = true;
    for (var j = 0; j < tk.length; j++) { if (nm.indexOf(tk[j]) < 0) { all = false; break; } }
    if (all) { s += 25; }
    return s;
  }

  function matchRow(i, tkv) {
    var hay = idxHay[i];
    for (var j = 0; j < tkv.length; j++) {
      var alt = tkv[j], ok = false;
      for (var k = 0; k < alt.length; k++) {
        if (hay.indexOf(alt[k]) > -1) { ok = true; break; }
      }
      if (!ok) { return false; }
    }
    return true;
  }

  function runSearch(q) {
    buildIndex();
    var full = norm(q);
    if (full.length < 2) { return { list: [], total: 0, fix: '' }; }
    var tk = tokens(q);
    if (!tk.length) { return { list: [], total: 0, fix: '' }; }
    var tkv = [];
    for (var a = 0; a < tk.length; a++) { tkv.push(variants(tk[a])); }
    var hits = [];
    for (var i = 0; i < R.length; i++) {
      if (matchRow(i, tkv)) { hits.push([i, score(i, tk, full)]); }
    }
    var fix = '';
    if (!hits.length) {
      var ft = fixTokens(tk);
      if (ft) {
        fix = ft.join(' ');
        var ff = norm(fix);
        var ftv = [];
        for (var b = 0; b < ft.length; b++) { ftv.push(variants(ft[b])); }
        for (var m = 0; m < R.length; m++) {
          if (matchRow(m, ftv)) { hits.push([m, score(m, ft, ff)]); }
        }
      }
    }
    hits.sort(function (x, y) { return (y[1] - x[1]) || (x[0] - y[0]); });
    var list = [];
    for (var z = 0; z < hits.length; z++) { list.push(hits[z][0]); }
    return { list: list, total: list.length, fix: fix };
  }

  function priceHtml(r) {
    var t = T();
    if (!r[4]) { return '<div class="rp"><span class="na">' + t.na + '</span></div>'; }
    var h = '<div class="rp">' + fmt(r[4]) + ' <span class="cur">' + t.cur + '</span>';
    if (r[5] && r[4] && r[5] > r[4]) { h += ' <span class="rpo">' + fmt(r[5]) + '</span>'; }
    h += '</div>';
    return h;
  }

  function rowHtml(i) {
    var r = R[i];
    var h = '<div class="row" data-i="' + i + '">';
    h += '<div class="rn"><bdi>' + esc(r[0]) + '</bdi></div>';
    if (r[1]) { h += '<div class="ra">' + esc(r[1]) + '</div>'; }
    h += priceHtml(r);
    var ac = AC[r[2]] || '';
    var co = CO[r[3]] || '';
    if (ac && ac !== '\u063A\u064A\u0631 \u0645\u062D\u062F\u062F') {
      var meta = esc(ac);
      if (meta.length > 70) { meta = meta.substring(0, 70) + '\u2026'; }
      if (co) { meta += ' <span style="color:#98a7b4">(' + esc(co) + ')</span>'; }
      h += '<div class="rm">' + meta + '</div>';
    }
    h += '</div>';
    return h;
  }

  function renderList() {
    var t = T();
    var list = el('list');
    var hint = el('hint');
    var q = el('q').value;
    if (norm(q).length < 2) {
      hint.style.display = 'block';
      hint.innerHTML = t.hint;
      list.innerHTML = favBlock();
      bindRows();
      return;
    }
    var res = runSearch(q);
    lastList = res.list;
    lastTotal = res.total;
    lastFix = res.fix;
    hint.style.display = 'block';
    var head = '';
    if (res.fix) { head += '<div class="fix">' + t.did + ' <bdi>' + esc(res.fix) + '</bdi></div>'; }
    if (!res.total) {
      hint.innerHTML = head;
      list.innerHTML = '<div class="empty">' + t.none + '</div>';
      return;
    }
    head += '<div class="count">' + fmt(res.total) + ' ' + t.res;
    if (res.total > LIMIT) { head += ' &middot; ' + t.first + ' ' + LIMIT + ' ' + t.of + ' ' + fmt(res.total); }
    head += '</div>';
    hint.innerHTML = head;
    var h = '';
    var n = res.list.length < LIMIT ? res.list.length : LIMIT;
    for (var i = 0; i < n; i++) { h += rowHtml(res.list[i]); }
    if (res.list.length > n) {
      h += '<button class="favbtn" id="more" type="button">' + t.more + '</button>';
    }
    list.innerHTML = h;
    bindRows();
    var mb = el('more');
    if (mb) {
      mb.onclick = function () {
        LIMIT = LIMIT + 40;
        renderList();
      };
    }
  }

  function favBlock() {
    var t = T();
    if (!favs.length) { return '<div class="empty">' + t.noFav + '</div>'; }
    var h = '<div class="sec">' + t.favs + ' (' + favs.length + ')</div>';
    for (var i = 0; i < favs.length; i++) {
      if (favs[i] >= 0 && favs[i] < R.length) { h += rowHtml(favs[i]); }
    }
    return h;
  }

  function bindRows() {
    var nodes = el('list').getElementsByTagName('div');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].className === 'row') {
        nodes[i].onclick = function () {
          var idx = parseInt(this.getAttribute('data-i'), 10);
          openDetail(idx);
        };
      }
    }
  }

  function openDetail(i) {
    var t = T();
    var r = R[i];
    curRow = i;
    var h = '<div class="dhead">';
    h += '<button class="back" id="back" type="button">' + t.back + '</button>';
    h += '<div class="dtitle"><bdi>' + esc(r[0]) + '</bdi></div>';
    if (r[1]) { h += '<div class="ra" style="color:#dce9f7">' + esc(r[1]) + '</div>'; }
    h += '</div><div class="dbody">';
    h += '<div class="dprice">';
    if (r[4]) {
      h += '<div class="dnow">' + fmt(r[4]) + ' <span class="cur">' + t.cur + '</span></div>';
      if (r[5] && r[5] > r[4]) { h += '<div class="dold">' + fmt(r[5]) + ' ' + t.cur + '</div>'; }
    } else {
      h += '<div class="dnow"><span class="na" style="font-size:15px">' + t.na + '</span></div>';
    }
    h += '<div class="dnote">' + t.lastRev + '</div></div>';
    h += '<table class="kv">';
    h += '<tr><td class="k">' + t.act + '</td><td>' + (AC[r[2]] ? esc(AC[r[2]]) : '&mdash;') + '</td></tr>';
    h += '<tr><td class="k">' + t.co + '</td><td>' + (CO[r[3]] ? esc(CO[r[3]]) : '&mdash;') + '</td></tr>';
    h += '<tr><td class="k">' + t.cls + '</td><td>' + (CL[r[6]] ? esc(CL[r[6]]) : '&mdash;') + '</td></tr>';
    if (r[8]) {
      h += '<tr><td class="k">' + t.units + '</td><td>' + r[8] + '</td></tr>';
      if (r[4]) { h += '<tr><td class="k">' + t.unitP + '</td><td>' + fmt(r[4] / r[8]) + ' ' + t.cur + '</td></tr>'; }
    }
    h += '</table>';
    if (r[7] >= 0 && US[r[7]]) {
      h += '<div class="sec">' + t.uses + '</div><div class="uses">' + esc(US[r[7]]) + '</div>';
    }
    var isFav = inFav(i);
    h += '<button class="favbtn' + (isFav ? ' on' : '') + '" id="favb" type="button">' + (isFav ? t.inFav : t.addFav) + '</button>';
    var alts = altsOf(i);
    if (alts.length) {
      h += '<div class="sec">' + t.alts + ' (' + alts.length + ')</div>';
      for (var k = 0; k < alts.length && k < 40; k++) { h += rowHtml(alts[k]); }
    }
    h += '</div>';
    el('detail').innerHTML = h;
    el('detail').style.display = 'block';
    el('list').style.display = 'none';
    el('hint').style.display = 'none';
    el('q').parentNode.style.display = 'none';
    window.scrollTo(0, 0);
    el('back').onclick = function () {
      el('detail').style.display = 'none';
      el('list').style.display = 'block';
      el('q').parentNode.style.display = 'block';
      renderList();
      window.scrollTo(0, 0);
    };
    el('favb').onclick = function () {
      toggleFav(curRow);
      openDetail(curRow);
    };
    var nodes = el('detail').getElementsByTagName('div');
    for (var z = 0; z < nodes.length; z++) {
      if (nodes[z].className === 'row') {
        nodes[z].onclick = function () {
          openDetail(parseInt(this.getAttribute('data-i'), 10));
        };
      }
    }
  }

  function altsOf(i) {
    var aid = R[i][2];
    var out = [];
    if (aid === null || aid === undefined) { return out; }
    for (var k = 0; k < R.length; k++) {
      if (k !== i && R[k][2] === aid) { out.push(k); }
    }
    out.sort(function (a, b) {
      var x = R[a][0].toLowerCase(), y = R[b][0].toLowerCase();
      return x < y ? -1 : (x > y ? 1 : 0);
    });
    return out;
  }

  function loadFavs() {
    try {
      var s = window.localStorage.getItem('pm-fav');
      if (s) { favs = JSON.parse(s); }
    } catch (e) { favs = []; }
    if (!favs || !favs.length) { favs = []; }
  }

  function saveFavs() {
    try { window.localStorage.setItem('pm-fav', JSON.stringify(favs)); } catch (e) {}
  }

  function inFav(i) {
    for (var k = 0; k < favs.length; k++) { if (favs[k] === i) { return true; } }
    return false;
  }

  function toggleFav(i) {
    var out = [];
    var had = false;
    for (var k = 0; k < favs.length; k++) {
      if (favs[k] === i) { had = true; } else { out.push(favs[k]); }
    }
    if (!had) { out.unshift(i); }
    favs = out;
    saveFavs();
  }

  function setLang(l) {
    LANG = l;
    try { window.localStorage.setItem('pm-lang', l); } catch (e) {}
    document.documentElement.lang = l === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var t = T();
    el('sub').innerHTML = t.tag + ' &middot; ' + fmt(R.length) + ' ' + t.total;
    el('q').placeholder = t.ph;
    el('lang').innerHTML = t.langBtn;
    if (el('foot')) {
      el('foot').innerHTML = t.webv + ' ' + WEB_VER + ' &middot; ' + t.lastRev + '<br>' + t.disc;
    }
    if (el('detail').style.display !== 'none' && curRow >= 0) { openDetail(curRow); }
    else { renderList(); }
  }

  function checkUpdate() {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'version.json?t=' + (new Date()).getTime(), true);
      x.onreadystatechange = function () {
        if (x.readyState !== 4 || x.status !== 200) { return; }
        var j = null;
        try { j = JSON.parse(x.responseText); } catch (e) { return; }
        if (!j || !j.version) { return; }
        if (String(j.version) === WEB_VER) { return; }
        var q = '?v=' + encodeURIComponent(j.version);
        if (window.location.search === q) { return; }
        try { window.location.replace(window.location.pathname + q); } catch (e) {}
      };
      x.send(null);
    } catch (e) {}
  }

  function init() {
    loadFavs();
    try {
      var sl = window.localStorage.getItem('pm-lang');
      if (sl) { LANG = sl; }
    } catch (e) {}
    el('lang').onclick = function () { setLang(LANG === 'ar' ? 'en' : 'ar'); };
    el('q').onkeyup = function () {
      if (timer) { clearTimeout(timer); }
      timer = setTimeout(function () { LIMIT = 40; renderList(); }, 180);
    };
    el('q').onchange = function () { LIMIT = 40; renderList(); };
    setLang(LANG);
    checkUpdate();
    setInterval(checkUpdate, 1800000);
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(init, 0);
  } else {
    document.addEventListener('DOMContentLoaded', init, false);
  }
})();
