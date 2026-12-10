/* مصحح محلي بقواعد ثابتة — مش ذكاء اصطناعي.
   بيغطي أشهر أخطاء B1: الأزمنة، اتفاق الفاعل، الجمع، حروف الجر، الإملاء، علامات الترقيم. */
window.Corrector = (function () {
  var TYPOS = {
    "alot": "a lot", "becuase": "because", "becuse": "because", "becasue": "because",
    "becaues": "because", "recieve": "receive", "recieved": "received", "seperate": "separate",
    "definately": "definitely", "definetly": "definitely", "goverment": "government",
    "tommorow": "tomorrow", "tomorow": "tomorrow", "tommorrow": "tomorrow",
    "englsih": "English", "englih": "English", "englsh": "English", "english": "English",
    "pepole": "people", "peaple": "people", "wich": "which", "thier": "their",
    "teh": "the", "iam": "I am", "im": "I'm", "dont": "don't", "doesnt": "doesn't",
    "cant": "can't", "didnt": "didn't", "isnt": "isn't", "wasnt": "wasn't",
    "werent": "weren't", "wouldnt": "wouldn't", "couldnt": "couldn't",
    "shouldnt": "shouldn't", "youre": "you're", "theyre": "they're", "ive": "I've",
    "gonna": "going to", "wanna": "want to", "pls": "please", "thx": "thanks",
    "freind": "friend", "wether": "whether", "untill": "until", "allways": "always",
    "beleive": "believe", "achive": "achieve", "adress": "address", "similiar": "similar",
    "diffrent": "different", "becaus": "because", "themself": "themselves",
    "informations": "information", "advices": "advice", "furnitures": "furniture",
    "equipments": "equipment", "homeworks": "homework", "peoples": "people",
    "moneys": "money", "newses": "news", "knowledges": "knowledge", "softwares": "software",
    "researchs": "research", "childs": "children", "womans": "women", "mans": "men",
    "feet": "feet"
  };

  var PAST = {
    "go": "went", "come": "came", "work": "worked", "eat": "ate", "take": "took",
    "make": "made", "see": "saw", "get": "got", "do": "did", "have": "had",
    "is": "was", "am": "was", "are": "were", "say": "said", "tell": "told",
    "give": "gave", "buy": "bought", "read": "read", "watch": "watched",
    "play": "played", "study": "studied", "feel": "felt", "meet": "met"
  };
  var BASE = {
    "went": "go", "saw": "see", "ate": "eat", "took": "take", "made": "make",
    "got": "get", "came": "come", "gave": "give", "wrote": "write", "spoke": "speak",
    "knew": "know", "thought": "think", "found": "find", "said": "say", "told": "tell",
    "bought": "buy", "brought": "bring", "began": "begin", "ran": "run", "met": "meet",
    "paid": "pay", "left": "leave", "felt": "feel", "kept": "keep", "slept": "sleep",
    "lost": "lose", "won": "win", "heard": "hear", "read": "read", "drank": "drink"
  };
  var PP = {
    "went": "gone", "saw": "seen", "ate": "eaten", "took": "taken", "made": "made",
    "got": "got", "came": "come", "gave": "given", "wrote": "written", "spoke": "spoken",
    "knew": "known", "thought": "thought", "found": "found", "said": "said", "told": "told",
    "bought": "bought", "began": "begun", "ran": "run", "met": "met", "paid": "paid",
    "left": "left", "felt": "felt", "kept": "kept", "slept": "slept", "lost": "lost",
    "won": "won", "heard": "heard", "drank": "drunk", "do": "done", "go": "gone"
  };
  var S_VERBS = ["go", "come", "make", "take", "do", "like", "want", "need", "work",
    "live", "study", "watch", "read", "play", "eat", "drink", "say", "tell", "think",
    "know", "help", "start", "finish", "open", "close", "speak", "write", "see", "get",
    "give", "use", "call", "ask", "answer", "try", "feel", "look", "seem", "keep",
    "leave", "arrive", "return", "send", "check", "handle", "manage", "deliver"];

  function addS(v) {
    if (/(s|sh|ch|x|o)$/.test(v)) return v + "es";
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
    return v + "s";
  }

  var RULES = [
    { re: /\b(he|she|it)\s+don't\b/gi, fix: function (m, s) { return s + " doesn't"; }, why: "مع he / she / it بنقول doesn't مش don't." },
    { re: /\b(i|you|we|they)\s+doesn't\b/gi, fix: function (m, s) { return (s.toLowerCase() === "i" ? "I" : s) + " don't"; }, why: "مع I / you / we / they بنقول don't مش doesn't." },
    { re: /\b(he|she|it)\s+have\b/gi, fix: function (m, s) { return s + " has"; }, why: "مع he / she / it بنقول has." },
    { re: /\b(i|you|we|they)\s+has\b/gi, fix: function (m, s) { return (s.toLowerCase() === "i" ? "I" : s) + " have"; }, why: "مع I / you / we / they بنقول have." },
    { re: new RegExp("\\b(he|she|it)\\s+(" + S_VERBS.join("|") + ")\\b", "gi"), fix: function (m, s, v) { return s + " " + addS(v.toLowerCase()); }, why: "المضارع البسيط مع he / she / it بياخد s." },
    { re: /\b(didn't|did not)\s+(went|saw|ate|took|made|got|came|gave|wrote|spoke|knew|thought|found|said|told|bought|brought|began|ran|met|paid|left|felt|kept|slept|lost|won|heard|read)\b/gi, fix: function (m, a, v) { return a + " " + (BASE[v.toLowerCase()] || v); }, why: "بعد didn't الفعل بيرجع للمصدر: didn't go مش didn't went." },
    { re: /\b(have|has|had)\s+(went|saw|ate|took|gave|wrote|spoke|knew|began|ran|drank|do|go)\b/gi, fix: function (m, a, v) { return a + " " + (PP[v.toLowerCase()] || v); }, why: "بعد have / has بنستخدم التصريف التالت: have gone مش have went." },
    { re: /\b(yesterday|last night|last week|last month|last year)\s+(?:i|I)\s+(go|come|work|eat|take|make|see|get|do|have|is|am|are)\b/g, fix: function (m, t, v) { return t + " I " + (PAST[v.toLowerCase()] || v); }, why: "مع yesterday / last ... بنستخدم الماضي: yesterday I went." },
    { re: /\b(i|I)\s+have\s+(\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|twenty-one|twenty-two)\s+years?\s+old\b/g, fix: function (m, p, n) { return "I am " + n + " years old"; }, why: "العمر بنقوله بـ am: I am 21 years old، مش I have 21 years." },
    { re: /\b(i|we|they)\s+am\s+agree\b/gi, fix: function (m, p) { return (p.toLowerCase() === "i" ? "I" : p) + " agree"; }, why: "بنقول I agree، مش I am agree." },
    { re: /\b(he|she|it)\s+is\s+agree\b/gi, fix: function (m, p) { return p + " agrees"; }, why: "بنقول he agrees، مش he is agree." },
    { re: /\bmore\s+(better|worse|bigger|smaller|easier|harder|cheaper|faster|slower|older|younger|earlier|later)\b/gi, fix: function (m, w) { return w; }, why: "مينفعش more مع صفة أصلاً في صيغة المقارنة: better مش more better." },
    { re: /\bmost\s+(best|worst)\b/gi, fix: function (m, w) { return w; }, why: "the best مش most best." },
    { re: /\b(can|could|must|should|will|would|may|might)\s+to\s+(\w+)\b/gi, fix: function (m, a, v) { return a + " " + v; }, why: "بعد الأفعال الناقصة (can / must / should) بنستخدم الفعل من غير to." },
    { re: /\b(he|she|it)\s+were\b/gi, fix: function (m, p) { return p + " was"; }, why: "he / she / it معاها was." },
    { re: /\b(you|we|they)\s+was\b/gi, fix: function (m, p) { return p + " were"; }, why: "you / we / they معاها were." },
    { re: /\b(a|an)\s+(advice|information|news|furniture|equipment|homework|money|bread|water|rice|research)\b/gi, fix: function (m, a, n) { return "some " + n; }, why: "advice / information / news أسماء غير معدودة، بنقول some advice أو a piece of advice." },
    { re: /\bmany\s+(money|water|bread|time|information|advice|homework|sugar|rice|coffee|tea|traffic)\b/gi, fix: function (m, n) { return "much " + n; }, why: "الكلمات دي غير معدودة، بنستخدم معاها much مش many." },
    { re: /\bmuch\s+(people|things|books|friends|students|cars|days|times|hours|customers|questions)\b/gi, fix: function (m, n) { return "many " + n; }, why: "الكلمات دي معدودة، بنستخدم معاها many مش much." },
    { re: /\bhow\s+much\s+(people|things|books|friends|students|customers|questions)\b/gi, fix: function (m, n) { return "how many " + n; }, why: "how many + اسم معدود." },
    { re: /\bdiscuss\s+about\b/gi, fix: function () { return "discuss"; }, why: "بنقول discuss something، من غير about." },
    { re: /\bexplain\s+me\b/gi, fix: function () { return "explain to me"; }, why: "بنقول explain to me." },
    { re: /\bdepends?\s+(of|from)\b/gi, fix: function (m, w) { return (m.toLowerCase().indexOf("depends") === 0 ? "depends" : "depend") + " on"; }, why: "بنقول depend on." },
    { re: /\bmarried\s+with\b/gi, fix: function () { return "married to"; }, why: "بنقول married to." },
    { re: /\bin\s+the\s+same\s+time\b/gi, fix: function () { return "at the same time"; }, why: "بنقول at the same time." },
    { re: /\bin\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, fix: function (m, d) { return "on " + d; }, why: "مع أيام الأسبوع بنستخدم on: on Monday." },
    { re: /\bon\s+the\s+(morning|afternoon|evening)\b/gi, fix: function (m, t) { return "in the " + t; }, why: "بنقول in the morning / in the afternoon / in the evening." },
    { re: /\bin\s+night\b/gi, fix: function () { return "at night"; }, why: "بنقول at night." },
    { re: /\b(go|going|went|come|came)\s+to\s+home\b/gi, fix: function (m, v) { return v + " home"; }, why: "بنقول go home، مش go to home." },
    { re: /\barrive\s+to\b/gi, fix: function () { return "arrive at"; }, why: "بنقول arrive at (مكان) / arrive in (مدينة)." },
    { re: /\binterested\s+(about|for)\b/gi, fix: function () { return "interested in"; }, why: "بنقول interested in." },
    { re: /\bgood\s+in\s+(english|maths|math|science|sales|speaking)\b/gi, fix: function (m, s) { return "good at " + s; }, why: "بنقول good at something." },
    { re: /\bsince\s+(\d+)\s+(years|months|days|weeks|hours)\b/gi, fix: function (m, n, u) { return "for " + n + " " + u; }, why: "المدة بنقولها بـ for، و since مع نقطة البداية." },
    { re: /\bfor\s+(19\d\d|20\d\d)\b/g, fix: function (m, y) { return "since " + y; }, why: "سنة البداية بنقولها بـ since." },
    { re: /\breturned\s+back\b/gi, fix: function () { return "went back"; }, why: "returned معناها رجع، مش محتاجة back." },
    { re: /\bentered\s+(the\s+)?(bathroom|toilet|room)\b/gi, fix: function (m, a, r) { return "went to the " + r; }, why: "في الإنجليزي بنقول went to the bathroom أكتر من entered." },
    { re: /\b(i|we)\s+am\s+(boring|interesting|exciting|tiring|confusing|surprising|exhausting)\b/gi, fix: function (m, p, adj) { return (p.toLowerCase() === "i" ? "I" : p) + " am " + adj.replace(/ing$/, "ed"); }, why: "لو بتتكلم عن إحساسك انت استخدم -ed: I am bored مش I am boring." },
    { re: /\b(i'm|im)\s+(boring|interesting|exciting|tiring|confusing|surprising|exhausting)\b/gi, fix: function (m, p, adj) { return "I'm " + adj.replace(/ing$/, "ed"); }, why: "لو بتتكلم عن إحساسك انت استخدم -ed: I'm bored." },
    { re: /\bplay\s+(gym|sport)\b/gi, fix: function (m, n) { return n === "gym" ? "go to the gym" : "do sport"; }, why: "بنقول go to the gym و do sport." },
    { re: /\bmake\s+(sport|exercise)\b/gi, fix: function (m, n) { return "do " + n; }, why: "بنقول do exercise / do sport." },
    { re: /\bhow\s+is\s+the\s+name\b/gi, fix: function () { return "what is your name"; }, why: "السؤال الصح: What is your name?" },
    { re: /\b(because|after|when)\s+(i|he|she|we|they)\s+(forgotten|seen|gone|done|eaten|taken|been|lost|left|broken|written)\b/gi, fix: function (m, c, p, v) { return c + " " + (p.toLowerCase() === "i" ? "I" : p) + " had " + v; }, why: "حاجة حصلت قبل حاجة تانية في الماضي: had + التصريف التالت (because I had forgotten)." }
  ];

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  function correct(input) {
    var issues = [];
    var s = String(input || "");
    if (!s.trim()) return { fixed: "", issues: issues, empty: true };
    var arabic = (s.match(/[\u0600-\u06FF]/g) || []).length;
    var latin = (s.match(/[A-Za-z]/g) || []).length;
    var arabicOnly = arabic > 0 && latin < 3;

    // 1. إملاء
    s = s.replace(/\b([A-Za-z']+)\b/g, function (w) {
      var low = w.toLowerCase();
      if (TYPOS[low] && TYPOS[low] !== w) {
        var fixed = TYPOS[low];
        if (w[0] === w[0].toUpperCase() && fixed.length > 1) fixed = fixed[0].toUpperCase() + fixed.slice(1);
        if (low === "english" && w === "English") return w;
        issues.push({ kind: "spelling", before: w, after: fixed, why: "إملاء: " + fixed + " هي الكتابة الصح." });
        return fixed;
      }
      return w;
    });

    // 2. قواعد
    RULES.forEach(function (r) {
      s = s.replace(r.re, function () {
        var args = Array.prototype.slice.call(arguments);
        var m = args[0];
        var out = r.fix.apply(null, args);
        if (out && out !== m) {
          issues.push({ kind: "grammar", before: m, after: out, why: r.why });
        }
        return out || m;
      });
    });

    // 3. i → I
    s = s.replace(/\bi\b/g, "I").replace(/\bi'(m|ve|ll|d)\b/g, function (m) { return "I'" + m.slice(2); });

    // 4. مسافات وترقيم
    var before = s;
    s = s.replace(/\s+/g, " ");
    s = s.replace(/\s+([,.!?;:])/g, "$1");
    s = s.replace(/([,.!?;:])(?=[A-Za-z])/g, "$1 ");
    if (s !== before) issues.push({ kind: "punctuation", before: "", after: "", why: "مسافات زيادة أو ناقصة حول علامات الترقيم." });

    // 4b. أيام وشهور بحرف كبير
    s = s.replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|june|july|august|september|october|november|december)\b/gi, function (m) { return m[0].toUpperCase() + m.slice(1).toLowerCase(); });

    // 5. حرف كبير في أول كل جملة
    var capBefore = s;
    s = s.replace(/(^|[.!?]\s+)([a-z])/g, function (m, p, c) { return p + c.toUpperCase(); });
    if (s !== capBefore) issues.push({ kind: "punctuation", before: "", after: "", why: "أول حرف في كل جملة بيبقى كبير (Capital)." });

    // 6. نقطة في الآخر
    s = s.trim();
    if (s && !/[.!?]$/.test(s)) { s += "."; }

    return { fixed: s, issues: issues, arabicOnly: arabicOnly, empty: false };
  }

  function countWords(t) {
    var m = String(t || "").trim().match(/[A-Za-z']+/g);
    return m ? m.length : 0;
  }

  return { correct: correct, countWords: countWords };
})();
