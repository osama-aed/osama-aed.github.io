/* إنجليزي 30 يوم — تطبيق أوفلاين (PWA) */
(function () {
  'use strict';
  var DAYS = window.DAYS || [];
  var AUDIO = window.AUDIO || { days: {}, chat: {} };
  var CHAT = window.CHAT || [];
  var C = window.Corrector;
  var KEY = 'eng30_v1';

  var L = {
    ar: {
      tab_lesson: 'الدرس', tab_ex: 'تمارين', tab_write: 'كتابة', tab_chat: 'كلام', tab_prog: 'تقدّمي',
      day: 'يوم', of: 'من', idiom: 'الـ Idiom', words: 'كلمات جديدة', grammar: 'قاعدة اليوم',
      exercises: 'التمارين', write_btn: 'اكتب جملة وصحّحها', chat_btn: 'اتكلم معايا',
      prev: 'السابق', next: 'التالي', check: 'تحقق', next_q: 'التالي', retry: 'أعد المحاولة',
      score: 'النتيجة', done_day: 'خلصت الدرس ✓', save_word: 'احفظ الكلمة', saved_word: 'محفوظة',
      my_words: 'كلماتي المحفوظة', my_writing: 'كتاباتي', settings: 'الإعدادات',
      slow: 'الصوت البطيء', voice: 'الصوت', lang: 'اللغة', reset: 'مسح التقدم',
      offline_ready: 'جاهز أوفلاين ✓', offline_loading: 'بينزّل الصوت',
      install: 'ثبّت التطبيق', needs_net: 'محتاجة نت', listening: 'بيسمعك…',
      your_answer: 'كلامك', feedback: 'التصحيح', model: 'إجابة نموذجية',
      next_turn: 'السؤال اللي بعده', finish: 'خلّص', start: 'ابدأ',
      type_instead: 'اكتب بدل ما تتكلم', correct_btn: 'صحّح', fixed: 'النسخة الصح',
      issues: 'الأخطاء', no_issues: 'مفيش أخطاء في القواعد اللي التطبيق بيغطيها 👏',
      no_tts: 'صوت الموبايل مش متاح — استخدم زر الصوت المتضمن 🔊',
      prompt: 'موضوع الكتابة', hints: 'جمل تساعدك', streak: 'أيام متتالية',
      days_done: 'أيام خلصتها', saved_n: 'كلمات محفوظة', offline_note: 'التطبيق شغال بدون نت بالكامل، ما عدا المحادثة الصوتية.',
      limit_note: 'التصحيح هنا قواعد ثابتة مبنية على تمارين وقواعد التطبيق، مش ذكاء اصطناعي. بيصطاد أشهر الأخطاء (الأزمنة، اتفاق الفاعل، الجمع، حروف الجر، الإملاء، الترقيم) ومش بيصحح أي كلام حر زي مدرس.',
      chat_net_note: 'المحادثة الصوتية محتاجة إنترنت: التعرف على صوتك بيتم من جوجل. باقي التطبيق شغال أوفلاين.',
      chat_voice_missing: 'المتصفح ده مش بيدعم التعرف على الصوت. اكتب ردك في الخانة تحت.',
      tap_word: 'دوس على الكلمة تسمعها وتشوف مثال.',
      done_all: 'خلصت 30 يوم! كمّل المراجعة كل يوم.',
      reset_ok: 'تم مسح التقدم.', saved_ok: 'اتحفظت.', install_manual: 'من قايمة المتصفح ⋮ اختار «إضافة إلى الشاشة الرئيسية».',
      no_net_now: 'مفيش نت دلوقتي — المحادثة محتاجة نت.', play: 'اسمع'
    },
    en: {
      tab_lesson: 'Lesson', tab_ex: 'Practice', tab_write: 'Writing', tab_chat: 'Speaking', tab_prog: 'Progress',
      day: 'Day', of: 'of', idiom: 'Idiom', words: 'New words', grammar: 'Grammar',
      exercises: 'Practice', write_btn: 'Write & check', chat_btn: 'Talk to me',
      prev: 'Back', next: 'Next', check: 'Check', next_q: 'Next', retry: 'Try again',
      score: 'Score', done_day: 'Lesson done ✓', save_word: 'Save word', saved_word: 'Saved',
      my_words: 'My saved words', my_writing: 'My writing', settings: 'Settings',
      slow: 'Slow audio', voice: 'Voice', lang: 'Language', reset: 'Reset progress',
      offline_ready: 'Offline ready ✓', offline_loading: 'Downloading audio',
      install: 'Install app', needs_net: 'Needs internet', listening: 'Listening…',
      your_answer: 'You said', feedback: 'Feedback', model: 'Model answer',
      next_turn: 'Next question', finish: 'Finish', start: 'Start',
      type_instead: 'Type instead', correct_btn: 'Check it', fixed: 'Corrected version',
      issues: 'Issues', no_issues: 'No issues from the rules this app covers 👏',
      no_tts: 'No device English voice — use the bundled 🔊 button.',
      prompt: 'Writing task', hints: 'Useful phrases', streak: 'Day streak',
      days_done: 'Days done', saved_n: 'Saved words', offline_note: 'The whole app works offline except the voice chat.',
      limit_note: 'This checker uses fixed rules built from the app’s exercises and grammar, not AI. It catches common B1 errors (tenses, agreement, plurals, prepositions, spelling, punctuation) and will not correct free speech like a teacher.',
      chat_net_note: 'Voice chat needs internet: your speech is recognised by Google. Everything else works offline.',
      chat_voice_missing: 'This browser has no speech recognition. Type your answer below.',
      tap_word: 'Tap a word to hear it and see an example.',
      done_all: 'You finished 30 days! Keep reviewing.',
      reset_ok: 'Progress cleared.', saved_ok: 'Saved.', install_manual: 'Open the browser menu ⋮ and choose “Add to Home screen”.',
      no_net_now: 'You are offline — the chat needs internet.', play: 'Play'
    }
  };
  function t(k) { return (L[S.lang] && L[S.lang][k]) || L.ar[k] || k; }

  var main = document.getElementById('main');
  var toastEl = document.getElementById('toast');
  var deferredPrompt = null;
  var openWords = {};
  var EX = null;
  var CH = null;
  var AP = { el: null, end: 0, btn: null, key: '' };
  var cacheInfo = { done: 0, total: 31, ready: false };

  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function load() {
    var def = { n: 1, tab: 'lesson', startDate: todayISO(), streak: 0, lastDone: null,
      done: {}, scores: {}, saved: [], writes: [], chats: [], lang: 'ar', slow: false };
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return def;
      var s = JSON.parse(raw);
      Object.keys(def).forEach(function (k) { if (s[k] === undefined) s[k] = def[k]; });
      return s;
    } catch (e) { return def; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  var S = load();

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function pad(n) { return String(n).padStart(2, '0'); }
  var AUDIO_NAMES = window.AUDIO_NAMES || {};
  var CHAT_NAME = window.AUDIO_CHAT_NAME || 'chat.mp3';
  function audioName(n) { return AUDIO_NAMES[n] || ('day-' + pad(n) + '.mp3'); }
  function dayData(n) { return DAYS[Math.max(0, Math.min(DAYS.length - 1, (n || S.n) - 1))]; }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('show'); }, 2100);
  }

  /* ---------- صوت ---------- */
  var VOICES = [], VOICE = null;
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    VOICES = window.speechSynthesis.getVoices() || [];
    var en = VOICES.filter(function (v) { return /^en[-_]/i.test(v.lang || ''); });
    var local = en.filter(function (v) { return v.localService; });
    VOICE = local[0] || en[0] || null;
  }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
  function speakText(text, btn) {
    if (!('speechSynthesis' in window)) { toast(t('no_tts')); return false; }
    if (!VOICES.length) loadVoices();
    if (!VOICE) { toast(t('no_tts')); return false; }
    try {
      var u = new SpeechSynthesisUtterance(text);
      u.voice = VOICE; u.lang = VOICE.lang; u.rate = S.slow ? 0.78 : 0.95;
      if (btn) btn.classList.add('playing');
      u.onend = u.onerror = function () { if (btn) btn.classList.remove('playing'); };
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  var AC = null, BUF = {}, BUF_ORDER = [], CURSRC = null, AN = null, ANADATA = null;
  function ctx() {
    if (!AC) {
      var Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      AC = new Ctor();
    }
    if (AC.state === 'suspended' && AC.resume) { try { AC.resume(); } catch (e) {} }
    return AC;
  }
  function stopAudio() {
    if (CURSRC) { try { CURSRC.stop(); } catch (e) {} CURSRC = null; }
    clearPlay();
  }
  function clearPlay() {
    if (AP.btn) AP.btn.classList.remove('playing');
    AP.btn = null; AP.end = 0;
  }
  function loadBuffer(url) {
    if (BUF[url]) return BUF[url];
    var c = ctx();
    if (!c) return Promise.reject(new Error('no audio ctx'));
    BUF[url] = fetch(url).then(function (r) {
      if (!r.ok) throw new Error('fetch ' + r.status);
      return r.arrayBuffer();
    }).then(function (ab) {
      return new Promise(function (res, rej) { c.decodeAudioData(ab, res, rej); });
    }).then(function (buf) {
      BUF_ORDER.push(url);
      while (BUF_ORDER.length > 3) { delete BUF[BUF_ORDER.shift()]; }
      return buf;
    });
    BUF[url].catch(function () { delete BUF[url]; });
    return BUF[url];
  }
  /* تشغيل مقطع من ملف الصوت المتضمن: بيشتغل أوفلاين ومحتاجش أي طلب شبكة */
  function playClip(src, seg, text, btn) {
    if (!seg) return speakText(text, btn);
    var c = ctx();
    if (!c) return speakText(text, btn);
    stopAudio();
    AP.btn = btn || null;
    if (btn) btn.classList.add('playing');
    var start = seg[0] / 1000, dur = Math.max(0.15, (seg[1] - seg[0]) / 1000);
    loadBuffer(src).then(function (buf) {
      var node = c.createBufferSource();
      node.buffer = buf;
      node.playbackRate.value = S.slow ? 0.82 : 1;
      node.connect(c.destination);
      node.onended = function () { if (CURSRC === node) { CURSRC = null; clearPlay(); } };
      if (window.__audioProbe) {
        if (!AN) { AN = c.createAnalyser(); AN.fftSize = 2048; ANADATA = new Float32Array(AN.fftSize); }
        node.connect(AN);
      }
      CURSRC = node;
      AP.last = { url: src, start: start, dur: dur };
      node.start(0, Math.min(start, Math.max(0, buf.duration - 0.05)), dur);
    }).catch(function () {
      clearPlay();
      speakText(text, btn);
    });
  }
  function playWord(i, btn) {
    var d = dayData();
    var map = AUDIO.days[String(d.n)] || {};
    playClip(audioName(d.n), map['w' + i], d.words[i].en, btn);
  }
  function playEx(i, btn) {
    var d = dayData();
    var map = AUDIO.days[String(d.n)] || {};
    playClip(audioName(d.n), map['e' + i], d.words[i].ex, btn);
  }
  function playSeg(key, btn, text) {
    var d = dayData();
    var map = AUDIO.days[String(d.n)] || {};
    playClip(audioName(d.n), map[key], text, btn);
  }
  function playChat(si, ti, btn, text) {
    playClip(CHAT_NAME, (AUDIO.chat || {})['s' + si + 't' + ti], text, btn);
  }

  /* ---------- سويتش الأيام ---------- */
  function nextUndone() {
    for (var i = 1; i <= DAYS.length; i++) if (!S.done[i]) return i;
    return DAYS.length;
  }
  function setDay(n) {
    S.n = Math.max(1, Math.min(DAYS.length, n));
    EX = null; save(); render();
  }
  function markDone(n, score, total) {
    S.done[n] = { date: todayISO(), score: score, total: total };
    S.scores[n] = { score: score, total: total };
    var today = todayISO();
    if (S.lastDone !== today) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yISO = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      S.streak = (S.lastDone === yISO) ? (S.streak + 1) : 1;
      S.lastDone = today;
    }
    save();
  }

  /* ---------- شاشة الدرس ---------- */
  function viewLesson() {
    var d = dayData();
    var savedIdx = {};
    S.saved.forEach(function (w) { if (w.d === d.n) savedIdx[w.i] = 1; });
    var doneTag = S.done[d.n] ? '<span class="tag ok">' + t('done_day') + '</span>' : '';
    var h = '';
    h += '<div class="card">' +
      '<div class="row between"><span class="tag">' + t('day') + ' ' + d.n + ' ' + t('of') + ' 30</span>' + doneTag + '</div>' +
      '<h2 class="en" style="margin:7px 0 2px">' + esc(d.theme.en) + '</h2>' +
      '<div class="muted small">' + esc(d.theme.ar) + '</div>' +
      '<div class="row" style="margin-top:9px">' +
        '<button class="btn small plain" data-act="prevDay">◀ ' + t('prev') + '</button>' +
        '<button class="btn small plain" data-act="nextDay">' + t('next') + ' ▶</button>' +
        '<button class="btn small" data-act="goEx">' + t('exercises') + '</button>' +
      '</div></div>';

    // idiom
    var im = AUDIO.days[String(d.n)] || {};
    h += '<div class="card"><h3>' + t('idiom') + ' <span class="muted small">idiom</span></h3>' +
      '<div class="row between"><div class="big-en en">' + esc(d.idiom.en) + '</div>' +
      '<button class="speaker" data-act="playIdiom">🔊</button></div>' +
      '<div class="word-ar" style="margin-top:4px">' + esc(d.idiom.ar) + '</div>' +
      '<div class="word-ex" style="display:block;margin-top:8px"><div class="en">' + esc(d.idiom.ex) +
      ' <button class="speaker" data-act="playIdiomEx">🔊</button></div>' +
      '<div class="muted small">' + esc(d.idiom.exAr) + '</div></div></div>';

    // words
    h += '<div class="card"><h3>' + t('words') + ' <span class="muted small">(' + d.words.length + ')</span></h3>' +
      '<div class="muted small" style="margin-bottom:4px">' + t('tap_word') + '</div>';
    d.words.forEach(function (w, i) {
      var open = openWords[d.n + ':' + i];
      h += '<div class="word' + (open ? ' open' : '') + '" data-act="toggleWord" data-i="' + i + '">' +
        '<div class="word-top"><div><span class="word-en en">' + esc(w.en) + '</span><span class="pos">' + esc(w.pos) + '</span></div>' +
        '<div class="row" style="gap:5px">' +
          '<button class="speaker" data-act="playWord" data-i="' + i + '">🔊</button>' +
          '<button class="speaker" data-act="saveWord" data-i="' + i + '">' + (savedIdx[i] ? '★' : '☆') + '</button>' +
        '</div></div>' +
        '<div class="word-ar">' + esc(w.ar) + '</div>' +
        '<div class="word-ex"><div class="en">' + esc(w.ex) + ' <button class="speaker" data-act="playEx" data-i="' + i + '">🔊</button></div>' +
        '<div class="muted small">' + esc(w.exAr) + '</div></div></div>';
    });
    h += '</div>';

    // grammar
    h += '<div class="card"><h3>' + t('grammar') + '</h3>' +
      '<div class="en" style="font-weight:750">' + esc(d.grammar.title_en) + '</div>' +
      '<div class="muted small" style="margin-bottom:6px">' + esc(d.grammar.title_ar) + '</div>' +
      '<p>' + esc(d.grammar.rule_ar) + '</p>';
    (d.grammar.ex || []).forEach(function (g, i) {
      h += '<div class="word" style="padding:6px 0"><div class="row between"><div class="en" style="flex:1">' + esc(g.en) + '</div>' +
        '<button class="speaker" data-act="playG" data-i="' + i + '">🔊</button></div>' +
        '<div class="muted small">' + esc(g.ar) + '</div></div>';
    });
    if (d.grammar.tip_ar) h += '<div class="fb ok" style="margin-top:8px">💡 ' + esc(d.grammar.tip_ar) + '</div>';
    h += '</div>';

    // write prompt + actions
    h += '<div class="card"><h3>' + t('prompt') + '</h3><p>' + esc(d.write.prompt_ar) + '</p>' +
      '<div class="muted small">' + esc(t('hints')) + ': <span class="en">' + esc((d.write.hints || []).join(' · ')) + '</span></div>' +
      '<button class="btn" data-act="goWrite">' + t('write_btn') + '</button>' +
      '<button class="btn ghost" data-act="goChat">🎙️ ' + t('chat_btn') + ' <span class="muted small">(' + t('needs_net') + ')</span></button>' +
      '</div>';
    return h;
  }

  /* ---------- التمارين ---------- */
  function buildEx(d) {
    var list = [];
    d.mcq.forEach(function (m) { list.push({ type: 'mcq', q: m.q, opts: m.opts, a: m.a, why: m.why }); });
    d.fill.forEach(function (f) { list.push({ type: 'fill', q: f.q, answers: [f.a].concat(f.alt || []), why: f.why }); });
    d.tr.forEach(function (x) { list.push({ type: 'tr', ar: x.ar, answers: [x.a].concat(x.alt || []), why: x.why }); });
    return { day: d.n, list: list, i: 0, right: 0, answered: 0, state: 'ask', picked: null, userText: '', ok: null, done: false };
  }
  function normTxt(s) { return String(s || '').toLowerCase().replace(/[.,!?;:'"’]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function matchAnswer(user, answers) {
    var u = normTxt(user);
    if (!u) return false;
    for (var i = 0; i < answers.length; i++) if (normTxt(answers[i]) === u) return true;
    var ut = u.split(' ');
    for (var j = 0; j < answers.length; j++) {
      var at = normTxt(answers[j]).split(' ').filter(function (w) {
        return ['a', 'an', 'the', 'to', 'of', 'in', 'is', 'am', 'are', 'and'].indexOf(w) < 0;
      });
      if (!at.length) continue;
      var hit = at.filter(function (w) { return ut.indexOf(w) >= 0; }).length;
      if (hit / at.length >= 0.85 && Math.abs(ut.length - at.length) <= 3) return true;
    }
    return false;
  }
  function viewEx() {
    var d = dayData();
    if (!EX || EX.day !== d.n) EX = buildEx(d);
    var it = EX.list[EX.i];
    var total = EX.list.length;
    var h = '<div class="card"><div class="row between"><span class="tag">' + t('day') + ' ' + d.n + '</span>' +
      '<span class="muted small">' + (EX.i + 1) + ' / ' + total + '</span></div>' +
      '<div class="bar"><i style="width:' + Math.round((EX.i / total) * 100) + '%"></i></div>';
    if (EX.done) {
      var pct = Math.round((EX.right / total) * 100);
      h += '<h2>' + t('score') + ': ' + EX.right + ' / ' + total + '</h2>' +
        '<p class="muted">' + (pct >= 80 ? '👏 ممتاز، مستواك ثابت.' : pct >= 60 ? 'كويس، راجع القاعدة والكلمات تاني.' : 'محتاج مراجعة للدرس قبل التمارين.') + '</p>' +
        '<button class="btn" data-act="retryEx">' + t('retry') + '</button>' +
        '<button class="btn ghost" data-act="goWrite">' + t('write_btn') + '</button>' +
        '<button class="btn plain" data-act="nextDayAfter">' + t('next') + ' ▶</button></div>';
      return h;
    }
    if (it.type === 'mcq') {
      h += '<h3 style="margin-top:8px" class="en">' + esc(it.q) + '</h3>';
      it.opts.forEach(function (o, k) {
        var cls = 'opt';
        if (EX.state === 'done') {
          if (k === it.a) cls += ' pick-ok';
          else if (k === EX.picked) cls += ' pick-bad';
        }
        h += '<button class="' + cls + '" data-act="pick" data-k="' + k + '"' + (EX.state === 'done' ? ' disabled' : '') + '>' + esc(o) + '</button>';
      });
      if (EX.state === 'done') {
        h += '<div class="fb ' + (EX.ok ? 'ok' : 'bad') + '">' + (EX.ok ? '✓ صح. ' : '✗ الصح: ' + esc(it.opts[it.a]) + '. ') + esc(it.why) + '</div>' +
          '<button class="btn" data-act="nextQ">' + t('next_q') + '</button>';
      }
    } else if (it.type === 'fill') {
      h += '<h3 style="margin-top:8px" class="en">' + esc(it.q) + '</h3>' +
        '<input type="text" class="en" id="fillIn" value="' + esc(EX.userText) + '" placeholder="..." autocomplete="off" autocapitalize="off" spellcheck="false">';
      if (EX.state === 'done') {
        h += '<div class="fb ' + (EX.ok ? 'ok' : 'bad') + '">' + (EX.ok ? '✓ صح. ' : '✗ الصح: ' + esc(it.answers[0]) + '. ') + esc(it.why) + '</div>' +
          '<button class="btn" data-act="nextQ">' + t('next_q') + '</button>';
      } else {
        h += '<button class="btn" data-act="checkFill">' + t('check') + '</button>';
      }
    } else {
      h += '<div class="fb ok" style="margin-bottom:8px">ترجم للإنجليزي: <b>' + esc(it.ar) + '</b></div>' +
        '<textarea id="trIn" class="en" rows="3" placeholder="Write the English sentence...">' + esc(EX.userText) + '</textarea>';
      if (EX.state === 'done') {
        h += '<div class="fb ' + (EX.ok ? 'ok' : 'bad') + '">' + (EX.ok ? '✓ ' : '✗ ') + esc(it.why) + '</div>' +
          '<div class="issue"><div class="sw en">' + esc(it.answers[0]) + '</div><div class="why">' + t('model') + '</div></div>';
        if (!EX.ok && !EX.selfMarked) {
          h += '<div class="row"><button class="btn small ghost" data-act="selfOk">إجابتي كانت صح</button>' +
            '<button class="btn small plain" data-act="selfBad">غلط فعلاً</button></div>';
        }
        h += '<button class="btn" data-act="nextQ">' + t('next_q') + '</button>';
      } else {
        h += '<button class="btn" data-act="checkTr">' + t('check') + '</button>';
      }
    }
    h += '</div>';
    return h;
  }
  function exDone() {
    EX.done = true;
    markDone(EX.day, EX.right, EX.list.length);
    render();
  }

  /* ---------- الكتابة ---------- */
  function viewWrite() {
    var d = dayData();
    var h = '<div class="card"><h3>' + t('prompt') + ' <span class="muted small">' + t('day') + ' ' + d.n + '</span></h3>' +
      '<p>' + esc(d.write.prompt_ar) + '</p>' +
      '<div class="muted small" style="margin-bottom:8px">' + esc((d.write.hints || []).join(' · ')) + '</div>' +
      '<textarea id="wIn" class="en" rows="5" placeholder="Write in English..." autocapitalize="off" spellcheck="false"></textarea>' +
      '<button class="btn" data-act="checkWrite">' + t('correct_btn') + '</button>' +
      '<div class="fb bad" style="margin-top:10px;font-size:13px">⚠️ ' + t('limit_note') + '</div>' +
      '<div id="wOut"></div></div>';
    if (S.writes.length) {
      h += '<div class="card"><h3>' + t('my_writing') + '</h3>';
      S.writes.slice(0, 5).forEach(function (w) {
        h += '<div class="issue"><div class="muted small">' + esc(w.date) + ' · ' + t('day') + ' ' + w.day + '</div>' +
          '<div class="en small" style="margin-top:3px">' + esc(w.text.slice(0, 160)) + '</div></div>';
      });
      h += '</div>';
    }
    return h;
  }

  /* ---------- المحادثة ---------- */
  function viewChat() {
    var h = '<div class="banner net">🔴 ' + t('chat_net_note') + '</div>';
    if (!CH) {
      h += '<div class="card"><h3>' + t('chat_btn') + '</h3>';
      CHAT.forEach(function (sc, i) {
        h += '<button class="btn ghost" data-act="startChat" data-i="' + i + '">' + esc(sc.ar) + ' <span class="muted small en">· ' + esc(sc.en) + '</span></button>';
      });
      h += '<div class="muted small" style="margin-top:10px">' + t('offline_note') + '</div></div>';
      if (S.chats.length) {
        h += '<div class="card"><h3>' + t('feedback') + '</h3>';
        S.chats.slice(0, 5).forEach(function (c) {
          h += '<div class="kv"><span>' + esc(c.date) + '</span><b>' + esc(c.name) + ' · ' + c.score + '/' + c.total + '</b></div>';
        });
        h += '</div>';
      }
      return h;
    }
    var sc = CHAT[CH.sc];
    var turn = sc.turns[CH.i];
    h += '<div class="card"><div class="row between"><span class="tag">' + esc(sc.ar) + '</span>' +
      '<span class="muted small">' + (CH.i + 1) + ' / ' + sc.turns.length + '</span></div>' +
      '<div class="bubble app"><div class="en">' + esc(turn.q) + '</div>' +
      '<button class="speaker" style="margin-top:6px" data-act="playQ">🔊</button></div>';
    if (CH.log.length) {
      CH.log.forEach(function (lg) {
        h += '<div class="bubble me"><div class="en small">' + esc(lg.text) + '</div></div>';
      });
    }
    if (!CH.listening && CH.stage === 'ask') {
      h += '<button class="mic" data-act="mic">🎙️</button>' +
        '<div class="muted small" style="text-align:center">' + t('type_instead') + '</div>' +
        '<textarea id="chIn" class="en" rows="2" placeholder="..."></textarea>' +
        '<button class="btn" data-act="sendTyped">' + t('check') + '</button>';
    }
    if (CH.listening) h += '<button class="mic rec" data-act="micStop">⏹</button><div class="muted small" style="text-align:center">' + t('listening') + '</div><div class="fb ok" id="liveTx"></div>';
    if (CH.stage === 'done') {
      var ev = CH.eval;
      h += '<div class="fb ' + (ev.good ? 'ok' : 'bad') + '">' + esc(ev.ar) + '</div>';
      if (ev.issues.length) {
        h += '<div class="issue"><div class="sw">' + t('issues') + '</div>';
        ev.issues.slice(0, 4).forEach(function (is) {
          h += '<div class="why">• <span class="en">' + esc(is.before || '') + (is.after ? ' → ' + esc(is.after) : '') + '</span> — ' + esc(is.why) + '</div>';
        });
        h += '</div>';
      }
      h += '<div class="issue"><div class="sw en">' + esc(turn.model) + '</div><div class="why">' + t('model') +
        ' <button class="speaker" data-act="playModel">🔊</button></div></div>' +
        '<button class="btn" data-act="nextTurn">' + (CH.i + 1 >= sc.turns.length ? t('finish') : t('next_turn')) + '</button>';
    }
    h += '</div>';
    return h;
  }

  /* ---------- التقدم ---------- */
  function viewProgress() {
    var doneCount = Object.keys(S.done).length;
    var h = '<div class="card"><div class="grid2">' +
      '<div><div class="muted small">' + t('streak') + '</div><div style="font-size:26px;font-weight:800">🔥 ' + S.streak + '</div></div>' +
      '<div><div class="muted small">' + t('days_done') + '</div><div style="font-size:26px;font-weight:800">' + doneCount + ' / 30</div></div>' +
      '</div></div>';
    h += '<div class="card"><h3>30 ' + t('day') + '</h3><div class="cal">';
    for (var i = 1; i <= DAYS.length; i++) {
      var cls = S.done[i] ? 'done' : '';
      if (i === S.n) cls += ' cur';
      h += '<button class="' + cls + '" data-act="setDay" data-n="' + i + '">' + i + '</button>';
    }
    h += '</div><div class="muted small" style="margin-top:8px">' + t('offline_note') + '</div></div>';

    h += '<div class="card"><h3>' + t('my_words') + ' (' + S.saved.length + ')</h3>';
    if (!S.saved.length) h += '<div class="muted small">☆ ' + t('save_word') + '</div>';
    S.saved.slice(0, 40).forEach(function (w, k) {
      h += '<div class="word" style="padding:7px 0"><div class="word-top"><div><span class="word-en en">' + esc(w.en) + '</span></div>' +
        '<div class="row" style="gap:5px"><button class="speaker" data-act="playSaved" data-k="' + k + '">🔊</button>' +
        '<button class="speaker" data-act="delSaved" data-k="' + k + '">🗑</button></div></div>' +
        '<div class="word-ar">' + esc(w.ar) + '</div></div>';
    });
    h += '</div>';

    h += '<div class="card"><h3>' + t('settings') + '</h3>' +
      '<div class="switch"><span>' + t('slow') + '</span><button class="toggle' + (S.slow ? ' on' : '') + '" data-act="toggleSlow">' + (S.slow ? 'ON' : 'OFF') + '</button></div>' +
      '<div class="switch"><span>' + t('voice') + '</span><span class="muted small">' + (VOICE ? '✔ ' + esc(VOICE.name || VOICE.lang) : '✖') + '</span></div>' +
      '<div class="switch"><span>' + t('lang') + '</span><button class="toggle' + (S.lang === 'en' ? ' on' : '') + '" data-act="toggleLang">' + (S.lang === 'ar' ? 'عربي' : 'English') + '</button></div>' +
      '<div class="switch"><span>' + t('offline_ready') + '</span><span class="muted small" id="cacheLbl">' + cacheInfo.done + ' / ' + cacheInfo.total + '</span></div>' +
      '<div class="bar"><i id="cacheBar" style="width:' + Math.round((cacheInfo.done / cacheInfo.total) * 100) + '%"></i></div>' +
      '<button class="btn ghost" data-act="install">' + t('install') + '</button>' +
      '<button class="btn bad" data-act="reset">' + t('reset') + '</button></div>';
    return h;
  }

  /* ---------- الرسم ---------- */
  function render() {
    var v = { lesson: viewLesson, ex: viewEx, write: viewWrite, chat: viewChat, progress: viewProgress }[S.tab] || viewLesson;
    main.innerHTML = v();
    document.getElementById('streakChip').textContent = '🔥 ' + S.streak;
    updateHeader();
    document.querySelectorAll('nav button').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === S.tab);
    });
    document.querySelectorAll('[data-lbl]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-lbl'));
    });
    document.getElementById('langBtn').textContent = S.lang === 'ar' ? 'EN' : 'ع';
  }

  /* ---------- أحداث ---------- */
  document.querySelector('nav').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-tab]');
    if (!b) return;
    S.tab = b.getAttribute('data-tab');
    save(); render();
  });
  document.getElementById('langBtn').addEventListener('click', function () {
    S.lang = S.lang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    save(); render();
  });

  main.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var i = parseInt(el.getAttribute('data-i') || '-1', 10);
    var d = dayData();
    switch (act) {
      case 'prevDay': setDay(S.n - 1); break;
      case 'nextDay': setDay(S.n + 1); break;
      case 'setDay': setDay(parseInt(el.getAttribute('data-n'), 10)); S.tab = 'lesson'; save(); render(); break;
      case 'nextDayAfter': setDay(S.n + 1); S.tab = 'lesson'; save(); render(); break;
      case 'goEx': S.tab = 'ex'; EX = null; save(); render(); break;
      case 'goWrite': S.tab = 'write'; save(); render(); break;
      case 'goChat': S.tab = 'chat'; save(); render(); break;
      case 'toggleWord': {
        var key = d.n + ':' + i;
        openWords[key] = !openWords[key];
        var node = el;
        node.classList.toggle('open');
        break;
      }
      case 'playWord': playWord(i, el); break;
      case 'playEx': playEx(i, el); break;
      case 'playIdiom': playSeg('idiom', el, d.idiom.en); break;
      case 'playIdiomEx': playSeg('idiom_ex', el, d.idiom.ex); break;
      case 'playG': playSeg('g' + i, el, (d.grammar.ex[i] || {}).en || ''); break;
      case 'saveWord': {
        var w = d.words[i];
        var exists = S.saved.some(function (x) { return x.d === d.n && x.i === i; });
        if (exists) { S.saved = S.saved.filter(function (x) { return !(x.d === d.n && x.i === i); }); }
        else { S.saved.unshift({ d: d.n, i: i, en: w.en, ar: w.ar }); toast(t('saved_ok')); }
        save(); render(); break;
      }
      case 'playSaved': {
        var sw = S.saved[parseInt(el.getAttribute('data-k'), 10)];
        if (!sw) break;
        var map = AUDIO.days[String(sw.d)] || {};
        playClip(audioName(sw.d), map['w' + sw.i], sw.en, el);
        break;
      }
      case 'delSaved': {
        S.saved.splice(parseInt(el.getAttribute('data-k'), 10), 1);
        save(); render(); break;
      }
      case 'pick': {
        if (EX.state === 'done') break;
        var k = parseInt(el.getAttribute('data-k'), 10);
        var it = EX.list[EX.i];
        EX.picked = k; EX.state = 'done'; EX.answered++;
        EX.ok = (k === it.a);
        if (EX.ok) EX.right++;
        render(); break;
      }
      case 'checkFill': {
        var v = (document.getElementById('fillIn') || {}).value || '';
        var it2 = EX.list[EX.i];
        EX.userText = v; EX.state = 'done'; EX.answered++;
        EX.ok = matchAnswer(v, it2.answers);
        if (EX.ok) EX.right++;
        render(); break;
      }
      case 'checkTr': {
        var v2 = (document.getElementById('trIn') || {}).value || '';
        var it3 = EX.list[EX.i];
        EX.userText = v2; EX.state = 'done'; EX.answered++;
        EX.ok = matchAnswer(v2, it3.answers);
        if (EX.ok) EX.right++;
        EX.selfMarked = false;
        render(); break;
      }
      case 'selfOk': EX.right++; EX.ok = true; EX.selfMarked = true; save(); render(); break;
      case 'selfBad': EX.selfMarked = true; render(); break;
      case 'nextQ': {
        if (EX.i + 1 >= EX.list.length) { exDone(); break; }
        EX.i++; EX.state = 'ask'; EX.picked = null; EX.userText = ''; EX.ok = null; EX.selfMarked = false;
        render(); break;
      }
      case 'retryEx': EX = buildEx(d); render(); break;
      case 'checkWrite': {
        var txt = (document.getElementById('wIn') || {}).value || '';
        if (!txt.trim()) { toast('اكتب جملة الأول.'); break; }
        var r = C.correct(txt);
        var out = document.getElementById('wOut');
        var html = '<div class="card" style="margin-top:12px"><h3>' + t('fixed') + '</h3>' +
          '<div class="fb ok"><div class="en">' + esc(r.fixed) + '</div>' +
          '<button class="speaker" style="margin-top:6px" data-act="speakFixed">🔊</button></div>';
        if (r.arabicOnly) {
          html += '<div class="fb bad">اكتب بالإنجليزي عشان أقدر أصححلك.</div>';
        } else if (!r.issues.length) {
          html += '<div class="fb ok">' + t('no_issues') + '</div>';
        } else {
          html += '<h3 style="margin-top:10px">' + t('issues') + ' (' + r.issues.length + ')</h3>';
          r.issues.forEach(function (is) {
            var sw = is.before ? '<span class="en">' + esc(is.before) + '</span> → <span class="en">' + esc(is.after) + '</span>' : '⚠️';
            html += '<div class="issue"><div class="sw">' + sw + '</div><div class="why">' + esc(is.why) + '</div></div>';
          });
        }
        html += '<div class="muted small">' + C.countWords(txt) + ' words</div></div>';
        out.innerHTML = html;
        S.writes.unshift({ date: todayISO(), day: d.n, text: txt, fixed: r.fixed, n: r.issues.length });
        S.writes = S.writes.slice(0, 40);
        save();
        out.setAttribute('data-fixed', r.fixed);
        break;
      }
      case 'speakFixed': {
        var out2 = document.getElementById('wOut');
        speakText(out2 ? out2.getAttribute('data-fixed') : '', el);
        break;
      }
      case 'startChat': {
        var si = parseInt(el.getAttribute('data-i'), 10);
        CH = { sc: si, i: 0, log: [], stage: 'ask', listening: false, eval: null, right: 0 };
        render(); break;
      }
      case 'playQ': {
        var sc = CHAT[CH.sc];
        playChat(CH.sc, CH.i, el, sc.turns[CH.i].q);
        break;
      }
      case 'playModel': {
        var sc2 = CHAT[CH.sc];
        speakText(sc2.turns[CH.i].model, el);
        break;
      }
      case 'mic': startRec(); break;
      case 'micStop': stopRec(); break;
      case 'sendTyped': {
        var tv = (document.getElementById('chIn') || {}).value || '';
        if (!tv.trim()) { toast('اكتب أو اتكلم الأول.'); break; }
        evalTurn(tv);
        break;
      }
      case 'nextTurn': {
        var sc3 = CHAT[CH.sc];
        if (CH.i + 1 >= sc3.turns.length) {
          S.chats.unshift({ date: todayISO(), name: sc3.ar, score: CH.right, total: sc3.turns.length });
          S.chats = S.chats.slice(0, 30);
          save();
          CH = null;
          toast('خلصت المحادثة 👏');
          render();
          break;
        }
        CH.i++; CH.stage = 'ask'; CH.log = []; CH.eval = null;
        render(); break;
      }
      case 'toggleSlow': S.slow = !S.slow; save(); render(); break;
      case 'toggleLang': S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); render(); break;
      case 'install': doInstall(); break;
      case 'reset': if (confirm('متأكد؟ هتمسح كل التقدم.')) { localStorage.removeItem(KEY); S = load(); EX = null; CH = null; render(); toast(t('reset_ok')); } break;
    }
  });

  /* ---------- التعرف على الصوت ---------- */
  var rec = null;
  function srSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function startRec() {
    if (!navigator.onLine) { toast(t('no_net_now')); return; }
    if (!srSupported()) { toast(t('chat_voice_missing')); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    rec = new SR();
    rec.lang = 'en-US';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    CH.listening = true;
    render();
    rec.onresult = function (ev) {
      var txt = '';
      for (var k = 0; k < ev.results.length; k++) txt += ev.results[k][0].transcript;
      var live = document.getElementById('liveTx');
      if (live) live.textContent = txt;
      if (ev.results[ev.results.length - 1].isFinal) {
        CH.listening = false;
        evalTurn(txt);
      }
    };
    rec.onerror = function () { CH.listening = false; toast('مش سامع كويس، جرّب تاني.'); render(); };
    rec.onend = function () { if (CH && CH.listening) { CH.listening = false; render(); } };
    try { rec.start(); } catch (e) { CH.listening = false; render(); }
  }
  function stopRec() { if (rec) { try { rec.stop(); } catch (e) {} } if (CH) { CH.listening = false; render(); } }

  function evalTurn(text) {
    var sc = CHAT[CH.sc];
    var turn = sc.turns[CH.i];
    var low = ' ' + String(text).toLowerCase() + ' ';
    var hit = (turn.keys || []).filter(function (k) { return low.indexOf(k.toLowerCase()) >= 0; });
    var words = C.countWords(text);
    var iss = C.correct(text).issues || [];
    var good = words >= 8 && iss.length <= 2;
    var msg = '';
    if (words < 5) msg = 'كلامك قصير أوي. جرّب جملة أو جملتين كاملين. ';
    else if (words < 10) msg = 'تمام، بس ممكن تطوّل شوية وتضيف سبب أو مثال. ';
    else msg = 'كلام حلو وطويل كفاية. ';
    if (hit.length) msg += 'استخدمت ' + hit.length + ' كلمة مهمة (' + hit.slice(0, 3).join('، ') + '). ';
    else msg += 'جرّب تستخدم كلمات من الدرس زي: ' + (turn.keys || []).slice(0, 3).join('، ') + '. ';
    if (iss.length) msg += 'فيه ' + iss.length + ' أخطاء تحت.'; else msg += 'مفيش أخطاء في القواعد اللي التطبيق بيغطيها.';
    CH.eval = { ar: msg, issues: iss, good: good, words: words };
    CH.log.push({ text: text });
    CH.stage = 'done';
    if (good) CH.right++;
    render();
  }

  /* ---------- تثبيت + كاش ---------- */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });
  function doInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; });
    } else {
      toast(t('install_manual'));
    }
  }

  var CACHE_NAME = 'eng30-v2';
  function updateHeader() {
    var sub = document.getElementById('hSub');
    if (!sub) return;
    if (cacheInfo.ready) sub.textContent = t('offline_ready');
    else if (cacheInfo.done) sub.textContent = t('offline_loading') + ' ' + Math.round((cacheInfo.done / cacheInfo.total) * 100) + '%';
    else sub.textContent = navigator.onLine ? t('offline_loading') + ' 0%' : 'أوفلاين';
    var lbl = document.getElementById('cacheLbl');
    if (lbl) lbl.textContent = cacheInfo.done + ' / ' + cacheInfo.total;
    var bar = document.getElementById('cacheBar');
    if (bar) bar.style.width = Math.round((cacheInfo.done / cacheInfo.total) * 100) + '%';
  }
  function ensureAudio() {
    var list = window.AUDIO_FILES || [];
    cacheInfo.total = list.length || cacheInfo.total;
    if (!('caches' in window) || !list.length) { cacheInfo.ready = true; updateHeader(); return; }
    caches.open(CACHE_NAME).then(function (c) {
      var done = 0;
      return list.reduce(function (chain, url) {
        return chain.then(function () {
          return c.match(url).then(function (hit) {
            if (hit) return null;
            return fetch(url, { cache: 'no-store' }).then(function (r) {
              if (r && r.ok) return c.put(url, r);
            }).catch(function () { return null; });
          }).then(function () {
            done++;
            cacheInfo.done = done;
            cacheInfo.ready = done >= list.length;
            updateHeader();
          });
        });
      }, Promise.resolve());
    }).catch(function () {});
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function () {
        return navigator.serviceWorker.ready;
      }).then(function () { ensureAudio(); }).catch(function () { ensureAudio(); });
    });
  } else {
    ensureAudio();
  }

  /* ---------- ابدأ ---------- */
  if (!S.done[S.n] && Object.keys(S.done).length) S.n = nextUndone();
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  render();
  window.APP = {
    state: S, correct: C.correct, matchAnswer: matchAnswer, cacheInfo: cacheInfo, save: save,
    last: function () { return AP.last || null; },
    peak: function () {
      if (!AN || !ANADATA) return 0;
      AN.getFloatTimeDomainData(ANADATA);
      var m = 0;
      for (var i = 0; i < ANADATA.length; i++) m = Math.max(m, Math.abs(ANADATA[i]));
      return m;
    },
    playing: function () { return !!CURSRC; }
  };
})();
