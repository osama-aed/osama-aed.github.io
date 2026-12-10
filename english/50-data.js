window.DAYS = window.DAYS || [];
window.DAYS.push(
{
 n:1, theme:{ar:"الشغل والصيدلية", en:"Work & the pharmacy"},
 idiom:{en:"on the same page", ar:"متّفقين / فاهمين نفس الحاجة", ex:"Before we start, let's make sure we are all on the same page.", exAr:"قبل ما نبدأ، خلينا نتأكد إن كلنا فاهمين نفس الحاجة."},
 words:[
  {en:"shift", ar:"وردية (شيفت)", pos:"noun", ex:"I work the night shift twice a week.", exAr:"بشتغل وردية الليل مرتين في الأسبوع."},
  {en:"customer", ar:"عميل / زبون", pos:"noun", ex:"The customer asked for a discount.", exAr:"العميل طلب خصم."},
  {en:"prescription", ar:"روشتة / وصفة طبية", pos:"noun", ex:"I read the prescription carefully before I gave him the medicine.", exAr:"قريت الروشتة كويس قبل ما أديله الدوا."},
  {en:"stock", ar:"مخزون", pos:"noun", ex:"We are out of stock of that medicine.", exAr:"الدوا ده مش موجود في المخزون عندنا."},
  {en:"counter", ar:"الكاونتر / المنضدة", pos:"noun", ex:"Please wait at the counter.", exAr:"استنى عند الكاونتر لو سمحت."},
  {en:"deliver", ar:"يوصّل", pos:"verb", ex:"We deliver medicine to homes in the area.", exAr:"بنوصّل الدوا للبيوت في المنطقة."},
  {en:"manage", ar:"يدير / يتحمّل", pos:"verb", ex:"She manages the pharmacy when the boss is away.", exAr:"هي بتدير الصيدلية لما المدير يكون مش موجود."},
  {en:"colleague", ar:"زميل", pos:"noun", ex:"My colleague covered my shift yesterday.", exAr:"زميلي غطّى ورديتي امبارح."},
  {en:"handle", ar:"يتعامل مع / يتولّى", pos:"verb", ex:"He handles difficult customers calmly.", exAr:"هو بيتعامل مع العملاء الصعبين بهدوء."},
  {en:"busy", ar:"مشغول", pos:"adj", ex:"Saturdays are always busy at work.", exAr:"السبت دايماً مشغول في الشغل."}
 ],
 grammar:{
  title_en:"Present Simple vs Present Continuous", title_ar:"المضارع البسيط والمضارع المستمر",
  rule_ar:"المضارع البسيط للروتين والحاجات المتكررة: I work, he works. المضارع المستمر للحاجة اللي بتحصل دلوقتي: I am working, she is working. علامات البسيط: every day, usually, always, sometimes. علامات المستمر: now, right now, at the moment, look!, listen!",
  ex:[
   {en:"I open the pharmacy every morning.", ar:"بفتح الصيدلية كل صباح."},
   {en:"Right now I am helping a customer.", ar:"دلوقتي بمساعدة عميل."},
   {en:"She works the night shift twice a week.", ar:"هي بتشتغل وردية الليل مرتين في الأسبوع."},
   {en:"Look! The manager is coming.", ar:"بص! المدير جاي."}
  ],
  tip_ar:"خد بالك: he / she / it بياخدوا s في المضارع البسيط (works, goes, watches)."
 },
 mcq:[
  {q:"I ___ at the pharmacy every day.", opts:["work","am working","working"], a:0, why:"كلمة every day = روتين، يبقى مضارع بسيط: work."},
  {q:"Right now I ___ a customer.", opts:["help","am helping","helps"], a:1, why:"right now = دلوقتي، يبقى مضارع مستمر: am helping."},
  {q:"She ___ the night shift twice a week.", opts:["work","works","is working"], a:1, why:"she + مضارع بسيط = works (بنزود s)."},
  {q:"We ___ out of stock at the moment.", opts:["are","is","be"], a:0, why:"we معاها are. at the moment = دلوقتي."},
  {q:"Listen! The phone ___.", opts:["rings","is ringing","ring"], a:1, why:"listen! بتحصل دلوقتي، يبقى is ringing."},
  {q:"He ___ his job.", opts:["don't like","doesn't like","not like"], a:1, why:"he في النفي بنستخدم doesn't + الفعل الأساسي."}
 ],
 fill:[
  {q:"My shift ___ (start) at 9 every morning.", a:"starts", why:"every morning = روتين، و my shift = it، يبقى starts."},
  {q:"Be quiet, I ___ (count) the stock now.", a:"am counting", why:"now = دلوقتي، يبقى am + counting."}
 ],
 tr:[
  {ar:"بشتغل في الصيدلية كل يوم.", a:"I work in the pharmacy every day.", alt:["I work at the pharmacy every day."], why:"روتين، يبقى مضارع بسيط work."},
  {ar:"دلوقتي بجهّز روشتة.", a:"I am preparing a prescription now.", alt:["I'm preparing a prescription now.","Right now I am preparing a prescription."], why:"دلوقتي، يبقى am preparing."},
  {ar:"زميلي بيدير الصيدلية النهاردة.", a:"My colleague is managing the pharmacy today.", alt:["My colleague manages the pharmacy today."], why:"today لوحدها ممكن تبقى مستمر لو المقصود النهاردة بس."}
 ],
 write:{prompt_ar:"اكتب 3 جمل عن يومك في الشغل: بتبدأ امتى، بتعمل إيه، وإيه اللي بتعمله دلوقتي.", hints:["I usually start my shift at ...","I work as ...","Right now I am ..."]}
},
{
 n:2, theme:{ar:"المكالمات والكول سنتر", en:"Phone calls & the call center"},
 idiom:{en:"get through to someone", ar:"تقدر توصل لحد على التليفون", ex:"I tried three times but I couldn't get through to the manager.", exAr:"حاولت تلات مرات بس معرفتش أوصل للمدير."},
 words:[
  {en:"caller", ar:"المتصل", pos:"noun", ex:"The caller wanted to know our opening hours.", exAr:"المتصل كان عايز يعرف مواعيد الفتح."},
  {en:"hold on", ar:"استنى لحظة (على التليفون)", pos:"phrase", ex:"Could you hold on for a moment, please?", exAr:"ممكن تستنى لحظة لو سمحت؟"},
  {en:"transfer", ar:"يحوّل المكالمة", pos:"verb", ex:"I'll transfer you to the right department.", exAr:"هحوّلك للقسم الصح."},
  {en:"extension", ar:"تحويلة / رقم داخلي", pos:"noun", ex:"His extension is 204.", exAr:"رقمه الداخلي 204."},
  {en:"complaint", ar:"شكوى", pos:"noun", ex:"We received a complaint about the delivery time.", exAr:"استلمنا شكوى عن وقت التوصيل."},
  {en:"respond", ar:"يرد", pos:"verb", ex:"Please respond to the customer within 24 hours.", exAr:"من فضلك رد على العميل في خلال 24 ساعة."},
  {en:"apologize", ar:"يعتذر", pos:"verb", ex:"I apologize for the delay.", exAr:"أنا بعتذر عن التأخير."},
  {en:"provide", ar:"يوفّر / يقدّم", pos:"verb", ex:"Can you provide your order number?", exAr:"ممكن تديني رقم الأوردر بتاعك؟"},
  {en:"details", ar:"تفاصيل", pos:"noun", ex:"Could you repeat your details, please?", exAr:"ممكن تعيد تفاصيلك لو سمحت؟"},
  {en:"available", ar:"متاح", pos:"adj", ex:"The manager isn't available right now.", exAr:"المدير مش متاح دلوقتي."}
 ],
 grammar:{
  title_en:"Question forms", title_ar:"صيغة السؤال",
  rule_ar:"السؤال في المضارع البسيط: Do/Does + الفاعل + الفعل الأساسي؟ (Do you work here? Does he speak English?). في الماضي: Did + الفاعل + الفعل الأساسي (Did you call him?). مع am/is/are: بنقدّمهم على الفاعل (Are you available?). كلمات السؤال (what, where, when, why, how) بتيجي الأول.",
  ex:[
   {en:"Do you have your order number?", ar:"معاك رقم الأوردر؟"},
   {en:"Does she work in the sales department?", ar:"هي بتشتغل في قسم المبيعات؟"},
   {en:"Did you receive my email?", ar:"استلمت الإيميل بتاعي؟"},
   {en:"Where can I find the price list?", ar:"ألاقي قائمة الأسعار فين؟"}
  ],
  tip_ar:"أشهر غلطة: did you went؟ الصح did you go، لأن did واخدة الماضي خلاص."
 },
 mcq:[
  {q:"___ you have a minute?", opts:["Do","Are","Does"], a:0, why:"have هنا فعل عادي، يبقى Do you have."},
  {q:"___ he speak English?", opts:["Do","Does","Is"], a:1, why:"he = مفرد غايب، يبقى Does."},
  {q:"___ you call the customer yesterday?", opts:["Did","Do","Were"], a:0, why:"yesterday = ماضي، يبقى Did + الفعل الأساسي."},
  {q:"___ she available now?", opts:["Do","Does","Is"], a:2, why:"available صفة، يبقى نحتاج is: Is she available?"},
  {q:"___ is your order number?", opts:["What","Who","How"], a:0, why:"بنسأل عن رقم، يبقى What."},
  {q:"Could you ___ that again, please?", opts:["repeat","repeats","repeating"], a:0, why:"بعد could بنستخدم الفعل الأساسي."}
 ],
 fill:[
  {q:"___ (Do/Does) your colleague work on Fridays?", a:"Does", why:"colleague = he/she، يبقى Does."},
  {q:"Where ___ (be) the price list?", a:"is", why:"price list = it، يبقى is."}
 ],
 tr:[
  {ar:"معاك رقم الأوردر؟", a:"Do you have your order number?", alt:["Do you have the order number?"], why:"سؤال بمضارع بسيط: Do you have."},
  {ar:"ممكن تستنى لحظة؟", a:"Could you hold on for a moment?", alt:["Can you hold on a moment?","Could you hold on a moment?"], why:"Could you + الفعل = طلب مؤدب."},
  {ar:"هحوّلك للقسم المختص.", a:"I'll transfer you to the right department.", alt:["I will transfer you to the right department.","I'll transfer you to the correct department."], why:"transfer someone to = يحوّله لـ."}
 ],
 write:{prompt_ar:"اكتب مكالمة قصيرة: عميل بيسأل عن دوا مش موجود، وانت بترد عليه.", hints:["Thank you for calling ...","Could you hold on ...","I'm afraid it's out of stock ..."]}
},
{
 n:3, theme:{ar:"العملاء والشكاوى", en:"Customers & complaints"},
 idiom:{en:"at the end of the day", ar:"في الآخر / في المحصلة", ex:"At the end of the day, the customer just wants a solution.", exAr:"في الآخر، العميل عايز حل وخلاص."},
 words:[
  {en:"refund", ar:"استرداد فلوس", pos:"noun/verb", ex:"He asked for a refund because the medicine was damaged.", exAr:"طلب استرداد فلوس لأن الدوا كان تالف."},
  {en:"exchange", ar:"يستبدل / تبديل", pos:"verb/noun", ex:"Can I exchange this for another size?", exAr:"ممكن أستبدل ده بمقاس تاني؟"},
  {en:"warranty", ar:"ضمان", pos:"noun", ex:"The device is still under warranty.", exAr:"الجهاز لسه في الضمان."},
  {en:"receipt", ar:"إيصال / فاتورة", pos:"noun", ex:"Please keep the receipt.", exAr:"من فضلك احتفظ بالإيصال."},
  {en:"delay", ar:"تأخير", pos:"noun", ex:"Sorry for the delay in delivery.", exAr:"آسف على التأخير في التوصيل."},
  {en:"damaged", ar:"تالف", pos:"adj", ex:"The box arrived damaged.", exAr:"العلبة وصلت تالفة."},
  {en:"resolve", ar:"يحلّ", pos:"verb", ex:"We will resolve the problem today.", exAr:"هنحل المشكلة النهاردة."},
  {en:"policy", ar:"سياسة / لائحة", pos:"noun", ex:"Our return policy allows 14 days.", exAr:"سياسة الاسترجاع عندنا بتسمح بـ14 يوم."},
  {en:"escalate", ar:"يصعّد المشكلة لمستوى أعلى", pos:"verb", ex:"I'll escalate this to my supervisor.", exAr:"هصعّد الموضوع للمشرف بتاعي."},
  {en:"satisfaction", ar:"رضا", pos:"noun", ex:"Customer satisfaction is our priority.", exAr:"رضا العميل هو أولويتنا."}
 ],
 grammar:{
  title_en:"Modals of obligation: must / have to / should", title_ar:"أفعال الالتزام: must / have to / should",
  rule_ar:"must و have to = لازم (إلزام). should = المفروض / نصيحة. mustn't = ممنوع. don't have to = مش لازم (اختياري). بعد كل الأفعال دي بنستخدم الفعل الأساسي من غير to (must go، should call) ما عدا have to.",
  ex:[
   {en:"You must check the prescription before you give the medicine.", ar:"لازم تراجع الروشتة قبل ما تدّي الدوا."},
   {en:"I have to wear a uniform at work.", ar:"لازم ألبس يونيفورم في الشغل."},
   {en:"You should apologize to the customer.", ar:"المفروض تعتذر للعميل."},
   {en:"You don't have to pay now.", ar:"مش لازم تدفع دلوقتي."}
  ],
  tip_ar:"must to و should to غلط. الصح must go و should call من غير to."
 },
 mcq:[
  {q:"You ___ check the receipt before you give a refund.", opts:["must","must to","should to"], a:0, why:"must + فعل أساسي من غير to."},
  {q:"I ___ work on Friday, but I can change it.", opts:["have to","must to","should to"], a:0, why:"have to = لازم، وبنستخدمها كتير في الشغل."},
  {q:"You look tired. You ___ take a break.", opts:["should","must","have to"], a:0, why:"نصيحة، يبقى should."},
  {q:"You ___ smoke here. It's not allowed.", opts:["mustn't","don't have to","shouldn't to"], a:0, why:"mustn't = ممنوع تماماً."},
  {q:"It's a holiday, so you ___ come to work.", opts:["don't have to","mustn't","shouldn't"], a:0, why:"don't have to = مش لازم، مسموح تيجي لكن مش مطلوب."},
  {q:"The company ___ a clear refund policy.", opts:["has","have","is have"], a:0, why:"company = it، يبقى has."}
 ],
 fill:[
  {q:"You ___ (should) apologize to the customer right away.", a:"should", why:"نصيحة: should + فعل أساسي."},
  {q:"We ___ (have to) check every box before delivery.", a:"have to", why:"إلزام: have to."}
 ],
 tr:[
  {ar:"لازم أراجع الإيصال قبل الاسترجاع.", a:"I must check the receipt before the refund.", alt:["I have to check the receipt before the refund."], why:"لازم = must / have to."},
  {ar:"المفروض تعتذر للعميل.", a:"You should apologize to the customer.", alt:["You should say sorry to the customer."], why:"المفروض = should."},
  {ar:"مش لازم تدفع دلوقتي.", a:"You don't have to pay now.", alt:["You do not have to pay now."], why:"مش لازم = don't have to، مش mustn't."}
 ],
 write:{prompt_ar:"اكتب رد على عميل غاضب إن دوا وصل متأخر، وانت بتعتذر وبتقول الحل.", hints:["I'm sorry about ...","I understand how you feel ...","What I can do is ..."]}
},
{
 n:4, theme:{ar:"اليوم والروتين", en:"Daily routine & habits"},
 idiom:{en:"call it a day", ar:"نوقف الشغل خلاص ونخلص لليوم", ex:"We finished the stock check, so let's call it a day.", exAr:"خلصنا جرد المخزون، يبقى خلاص نقفل على كده."},
 words:[
  {en:"routine", ar:"روتين", pos:"noun", ex:"My morning routine takes about 30 minutes.", exAr:"الروتين الصباحي بتاعي بياخد حوالي 30 دقيقة."},
  {en:"commute", ar:"المواصلات للشغل", pos:"noun/verb", ex:"My commute takes 20 minutes by bus.", exAr:"المواصلات بتاعتي بتاخد 20 دقيقة بالأتوبيس."},
  {en:"chores", ar:"شغل البيت", pos:"noun", ex:"I do the house chores on Friday.", exAr:"بعمل شغل البيت يوم الجمعة."},
  {en:"break", ar:"استراحة", pos:"noun", ex:"I take a short break after two hours.", exAr:"باخد استراحة قصيرة بعد ساعتين."},
  {en:"energy", ar:"طاقة / نشاط", pos:"noun", ex:"I have more energy in the morning.", exAr:"عندي طاقة أكتر في الصبح."},
  {en:"habit", ar:"عادة", pos:"noun", ex:"Reading before bed is a good habit.", exAr:"القراية قبل النوم عادة حلوة."},
  {en:"improve", ar:"يحسّن", pos:"verb", ex:"I want to improve my English this year.", exAr:"عايز أحسّن إنجليزي السنة دي."},
  {en:"spare time", ar:"وقت فراغ", pos:"phrase", ex:"In my spare time I go to the gym.", exAr:"في وقت فراغي بروح الجيم."},
  {en:"relax", ar:"يرتاح / يسترخي", pos:"verb", ex:"I relax by watching a match.", exAr:"برتاح بمشاهدة ماتش."},
  {en:"early", ar:"مبكر", pos:"adj/adv", ex:"I wake up early on weekdays.", exAr:"بصحى بدري في أيام الأسبوع."}
 ],
 grammar:{
  title_en:"Adverbs of frequency + used to", title_ar:"ظروف التكرار + used to",
  rule_ar:"always, usually, often, sometimes, rarely, never بتيجي قبل الفعل الأساسي وبعد فعل الكون: I usually work / I am usually busy. used to + فعل أساسي = حاجة كنت بتعملها زمان وبطلتها: I used to play football.",
  ex:[
   {en:"I usually start work at 9.", ar:"عادة ببدأ الشغل الساعة 9."},
   {en:"She is always busy on Saturdays.", ar:"هي دايماً مشغولة يوم السبت."},
   {en:"I used to sleep late, but now I sleep early.", ar:"كنت بنام متأخر، بس دلوقتي بنام بدري."},
   {en:"He never drinks coffee at night.", ar:"هو عمره ما بيشرب قهوة بالليل."}
  ],
  tip_ar:"بعد used to بنستخدم الفعل الأساسي: used to play، مش used to played."
 },
 mcq:[
  {q:"I ___ work at 9 a.m.", opts:["usually start","start usually","am usually start"], a:0, why:"ظرف التكرار بييجي قبل الفعل الأساسي."},
  {q:"She is ___ late.", opts:["never","always","rarely"], a:1, why:"بعد is بنستخدم الظرف: she is always late. never مش منطقية مع is في السياق ده."},
  {q:"I ___ play tennis, but I stopped.", opts:["used to","use to","am used to"], a:0, why:"used to + فعل أساسي = حاجة كنت بتعملها زمان."},
  {q:"He ___ coffee in the evening.", opts:["never drinks","drinks never","never drink"], a:0, why:"he + ظرف + فعل بـ s: never drinks."},
  {q:"My commute ___ about 20 minutes.", opts:["takes","take","is take"], a:0, why:"commute = it، يبقى takes."},
  {q:"In my ___ time I read a lot.", opts:["spare","free","empty"], a:0, why:"spare time = وقت الفراغ."}
 ],
 fill:[
  {q:"I ___ (used to) go to the gym every day, but now I'm busy.", a:"used to", why:"used to + فعل أساسي."},
  {q:"She ___ (be) usually tired after work.", a:"is", why:"usually بين is والفاعل: she is usually tired."}
 ],
 tr:[
  {ar:"عادة بصحى الساعة 8.", a:"I usually wake up at 8.", alt:["I usually get up at 8."], why:"ظرف التكرار قبل الفعل: usually wake up."},
  {ar:"كنت بلعب كورة زمان.", a:"I used to play football.", alt:["I used to play soccer."], why:"used to + play."},
  {ar:"في وقت فراغي بقرا كتاب.", a:"In my spare time I read a book.", alt:["In my free time I read a book."], why:"spare time / free time = وقت الفراغ."}
 ],
 write:{prompt_ar:"اكتب 4 جمل عن روتينك اليومي، استخدم usually و sometimes و used to.", hints:["I usually ...","Sometimes I ...","I used to ..."]}
},
{
 n:5, theme:{ar:"مقابلة الشغل", en:"The job interview"},
 idiom:{en:"break the ice", ar:"يكسر الحرج ويبدأ الكلام", ex:"He told a small joke to break the ice.", exAr:"قال نكتة صغيرة عشان يكسر الحرج."},
 words:[
  {en:"apply", ar:"يتقدّم (لوظيفة)", pos:"verb", ex:"I applied for a call center job last week.", exAr:"قدّمت على وظيفة كول سنتر الأسبوع اللي فات."},
  {en:"CV", ar:"السيرة الذاتية", pos:"noun", ex:"Send your CV to this email address.", exAr:"ابعت السيرة الذاتية على الإيميل ده."},
  {en:"experience", ar:"خبرة", pos:"noun", ex:"I have two years of experience in sales.", exAr:"عندي سنتين خبرة في المبيعات."},
  {en:"skills", ar:"مهارات", pos:"noun", ex:"Good communication skills are important.", exAr:"مهارات التواصل الكويسة مهمة."},
  {en:"confident", ar:"واثق", pos:"adj", ex:"Speak slowly and look confident.", exAr:"اتكلم بهدوء وخليك واثق."},
  {en:"punctual", ar:"ملتزم بالمواعيد", pos:"adj", ex:"She is always punctual.", exAr:"هي دايماً بتحترم المواعيد."},
  {en:"teamwork", ar:"شغل جماعي", pos:"noun", ex:"Teamwork is part of the job.", exAr:"الشغل الجماعي جزء من الوظيفة."},
  {en:"salary", ar:"راتب", pos:"noun", ex:"What is the salary for this position?", exAr:"الراتب للوظيفة دي قد إيه؟"},
  {en:"position", ar:"وظيفة / منصب", pos:"noun", ex:"I'm interested in the sales position.", exAr:"أنا مهتم بوظيفة المبيعات."},
  {en:"hire", ar:"يوظّف", pos:"verb", ex:"We want to hire two people this month.", exAr:"عايزين نوظّف شخصين الشهر ده."}
 ],
 grammar:{
  title_en:"Present Perfect for experience", title_ar:"المضارع التام للخبرات",
  rule_ar:"have/has + التصريف الثالث للفعل = خبرة في حياتك من غير زمن محدد: I have worked in sales. سؤال الخبرة: Have you ever ...? الرد: I have / I haven't. لو ذكرت وقت محدد (yesterday, in 2024) استخدم الماضي البسيط.",
  ex:[
   {en:"I have worked in a pharmacy for two years.", ar:"اشتغلت في صيدلية لمدة سنتين."},
   {en:"Have you ever used a CRM system?", ar:"اشتغلت قبل كده بنظام CRM؟"},
   {en:"She has never done night shifts.", ar:"هي عمرها ما عملت ورديات ليل."},
   {en:"I worked in sales in 2024.", ar:"اشتغلت في المبيعات سنة 2024."}
  ],
  tip_ar:"التصريف الثالث: work → worked، see → seen، be → been، do → done، go → gone."
 },
 mcq:[
  {q:"I ___ in sales for three years.", opts:["have worked","worked","am working"], a:0, why:"for three years + خبرة مستمرة = have worked."},
  {q:"___ you ever worked in a call center?", opts:["Have","Did","Are"], a:0, why:"ever مع الخبرة: Have you ever worked."},
  {q:"She ___ never done night shifts.", opts:["has","have","is"], a:0, why:"she = has."},
  {q:"I worked in sales ___ 2024.", opts:["in","for","since"], a:0, why:"سنة محددة = in. لو since 2024 يبقى مع المضارع التام."},
  {q:"What are your ___?", opts:["skills","skils","skill"], a:0, why:"الجمع skills."},
  {q:"I'm interested ___ the position.", opts:["in","on","for"], a:0, why:"interested in."}
 ],
 fill:[
  {q:"I ___ (be) working here since 2023.", a:"have been", why:"since + المضارع التام: have been working."},
  {q:"___ (Have) he ever worked at night?", a:"Has", why:"he = Has."}
 ],
 tr:[
  {ar:"عندي سنتين خبرة في خدمة العملاء.", a:"I have two years of experience in customer service.", alt:["I have got two years of experience in customer service."], why:"experience in = خبرة في."},
  {ar:"اشتغلت قبل كده في الكول سنتر؟", a:"Have you ever worked in a call center?", alt:["Have you worked in a call center before?"], why:"سؤال خبرة: Have you ever worked."},
  {ar:"أنا مهتم بالوظيفة دي.", a:"I am interested in this position.", alt:["I'm interested in this job."], why:"interested in + position/job."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل تعريف بنفسك لمقابلة شغل كول سنتر: اسمك، دراستك، خبرتك، ومميزاتك.", hints:["My name is ... and I'm a final-year student ...","I have worked ...","I'm good at ...","I'm looking for ..."]}
}
);
window.DAYS.push(
{
 n:6, theme:{ar:"الجامعة والمذاكرة", en:"University & studying"},
 idiom:{en:"hit the books", ar:"يذاكر بجد", ex:"Exams start next week, so I have to hit the books.", exAr:"الامتحانات بتبدأ الأسبوع الجاي، يبقى لازم أذاكر بجد."},
 words:[
  {en:"lecture", ar:"محاضرة", pos:"noun", ex:"The lecture starts at 8 in the morning.", exAr:"المحاضرة بتبدأ الساعة 8 الصبح."},
  {en:"assignment", ar:"تكليف / واجب", pos:"noun", ex:"I finished the assignment last night.", exAr:"خلصت التكليف امبارح بالليل."},
  {en:"deadline", ar:"آخر ميعاد للتسليم", pos:"noun", ex:"The deadline is on Sunday.", exAr:"آخر ميعاد للتسليم يوم الحد."},
  {en:"revise", ar:"يراجع", pos:"verb", ex:"I revise two hours every day before exams.", exAr:"براجع ساعتين كل يوم قبل الامتحانات."},
  {en:"notes", ar:"ملاحظات / نوتس", pos:"noun", ex:"I take notes during the lecture.", exAr:"بكتب نوتس أثناء المحاضرة."},
  {en:"pass", ar:"ينجح", pos:"verb", ex:"I hope I pass all my subjects.", exAr:"أتمنى أنجح في كل المواد."},
  {en:"fail", ar:"يرسب", pos:"verb", ex:"He failed the test because he didn't study.", exAr:"رسب في الاختبار لأنه مذاكرش."},
  {en:"semester", ar:"ترم دراسي", pos:"noun", ex:"This semester is harder than the last one.", exAr:"الترم ده أصعب من اللي فات."},
  {en:"research", ar:"بحث", pos:"noun/verb", ex:"I'm doing research about information systems.", exAr:"بعمل بحث عن نظم المعلومات."},
  {en:"concentrate", ar:"يركّز", pos:"verb", ex:"I can't concentrate when my phone is on.", exAr:"مش بعرف أركّز لما الموبايل يبقى شغال."}
 ],
 grammar:{
  title_en:"Present Perfect vs Past Simple", title_ar:"المضارع التام مقابل الماضي البسيط",
  rule_ar:"المضارع التام (have/has + تصريف تالت) لما الزمن مش محدد أو لسه مرتبط بالحاضر: I have finished my assignment. الماضي البسيط لما الزمن محدد: I finished it yesterday. علامات الماضي: yesterday, last week, in 2024, two days ago. علامات التام: just, already, yet, ever, never, since, for.",
  ex:[
   {en:"I have already revised unit 3.", ar:"أنا راجعت الوحدة 3 خلاص."},
   {en:"I revised unit 3 last night.", ar:"راجعت الوحدة 3 امبارح بالليل."},
   {en:"She has just sent the assignment.", ar:"هي بعتت التكليف حالاً."},
   {en:"I didn't study for the last exam.", ar:"مذاكرتش للامتحان اللي فات."}
  ],
  tip_ar:"لو الجملة فيها yesterday أو last ... يبقى ماضي بسيط، مينفعش have + تصريف تالت."
 },
 mcq:[
  {q:"I ___ my assignment yesterday.", opts:["finished","have finished","finish"], a:0, why:"yesterday = ماضي بسيط finished."},
  {q:"I ___ my assignment. Can you check it?", opts:["have finished","finished","finish"], a:0, why:"النتيجة مهمة دلوقتي، من غير وقت محدد: have finished."},
  {q:"She has ___ sent the email.", opts:["just","yesterday","ago"], a:0, why:"just بييجي مع المضارع التام."},
  {q:"I have studied here ___ 2023.", opts:["since","for","from"], a:0, why:"since + نقطة بداية. for + مدة."},
  {q:"I have studied English ___ five years.", opts:["for","since","during"], a:0, why:"for + مدة (five years)."},
  {q:"I can't ___ when it's noisy.", opts:["concentrate","concentrates","concentrating"], a:0, why:"بعد can بنستخدم الفعل الأساسي."}
 ],
 fill:[
  {q:"I ___ (not finish) the assignment yet.", a:"haven't finished", alt:["have not finished"], why:"yet + المضارع التام المنفي."},
  {q:"We ___ (have) a lecture yesterday morning.", a:"had", why:"yesterday = ماضي بسيط."}
 ],
 tr:[
  {ar:"خلصت التكليف خلاص.", a:"I have already finished the assignment.", alt:["I have finished the assignment.","I've finished the assignment."], why:"خلاص = already مع المضارع التام."},
  {ar:"راجعت امبارح ساعتين.", a:"I revised for two hours yesterday.", alt:["Yesterday I revised for two hours."], why:"امبارح = ماضي بسيط."},
  {ar:"آخر ميعاد للتسليم يوم الحد.", a:"The deadline is on Sunday.", alt:["The deadline is Sunday."], why:"deadline = آخر ميعاد."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن مذاكرتك: عملت إيه خلاص، وعملت إيه امبارح، وإيه اللي لسه.", hints:["I have already ...","Yesterday I ...","I haven't ... yet"]}
},
{
 n:7, theme:{ar:"العيلة والأصحاب", en:"Family & friends"},
 idiom:{en:"get along with someone", ar:"يتفاهم/يتوافق مع حد", ex:"I get along with all my colleagues.", exAr:"بتفاهم مع كل زمايلي."},
 words:[
  {en:"relative", ar:"قريب (من العيلة)", pos:"noun", ex:"All my relatives came to the wedding.", exAr:"كل قرايبي جم الفرح."},
  {en:"cousin", ar:"ابن/بنت العم أو الخال", pos:"noun", ex:"My cousin lives in Alexandria.", exAr:"ابن عمي ساكن في إسكندرية."},
  {en:"trust", ar:"يثق", pos:"verb", ex:"I trust him completely.", exAr:"أنا واثق فيه تماماً."},
  {en:"support", ar:"يدعم / يساند", pos:"verb/noun", ex:"My family supports my decisions.", exAr:"عيلتي بتدعم قراراتي."},
  {en:"argue", ar:"يتخانق / يجادل", pos:"verb", ex:"We argue sometimes, but we make up quickly.", exAr:"بنختلف ساعات، بس بنتصالح بسرعة."},
  {en:"close friend", ar:"صاحب قريب", pos:"phrase", ex:"He is my closest friend.", exAr:"هو أقرب صاحب ليّا."},
  {en:"gather", ar:"يتجمعوا", pos:"verb", ex:"We gather at my grandmother's house on Fridays.", exAr:"بنتجمع في بيت تيتي يوم الجمعة."},
  {en:"wedding", ar:"فرح / جواز", pos:"noun", ex:"The wedding was last month.", exAr:"الفرح كان الشهر اللي فات."},
  {en:"remind", ar:"يفكّر حد بحاجة", pos:"verb", ex:"Remind me to call my uncle.", exAr:"فكّرني أكلم عمي."},
  {en:"honest", ar:"صادق", pos:"adj", ex:"A good friend is honest with you.", exAr:"الصاحب الحقيقي بيبقى صادق معاك."}
 ],
 grammar:{
  title_en:"Possessives: 's, of, my/his/her", title_ar:"الملكية: 's و of والضمائر",
  rule_ar:"للملكية: my, your, his, her, its, our, their + اسم (my phone). أو اسم + 's للأشخاص (my brother's car). أو اسم + of للأشياء (the door of the car). خد بالك: its (ملكية) مش it's (it is).",
  ex:[
   {en:"This is my cousin's phone.", ar:"ده موبايل ابن عمي."},
   {en:"The colour of the car is red.", ar:"لون العربية أحمر."},
   {en:"Their house is near ours.", ar:"بيتهم قريب من بيتنا."},
   {en:"The company has changed its policy.", ar:"الشركة غيّرت سياستها."}
  ],
  tip_ar:"its = ملكية، it's = it is. غلطة شائعة جداً."
 },
 mcq:[
  {q:"This is my ___ car.", opts:["brother's","brothers","brother"], a:0, why:"الملكية للأشخاص: brother's."},
  {q:"The door ___ the room is open.", opts:["of","'s","from"], a:0, why:"مع الأشياء بنستخدم of."},
  {q:"The company changed ___ name.", opts:["its","it's","his"], a:0, why:"its = ملكية الشركة."},
  {q:"___ house is very big.", opts:["Their","There","They're"], a:0, why:"Their = ملكية. There = مكان. They're = they are."},
  {q:"I get ___ with my sister.", opts:["along","on well","up"], a:0, why:"get along with = يتفاهم مع."},
  {q:"We ___ at my grandmother's house every Friday.", opts:["gather","gathers","are gather"], a:0, why:"we + الفعل الأساسي: gather."}
 ],
 fill:[
  {q:"This is ___ (I) book, not yours.", a:"my", why:"صفة ملكية قبل الاسم: my book."},
  {q:"She is a friend of ___ (we).", a:"ours", why:"a friend of + ضمير ملكية: ours."}
 ],
 tr:[
  {ar:"ده موبايل ابن عمي.", a:"This is my cousin's phone.", alt:["This is the phone of my cousin."], why:"'s للملكية مع الأشخاص."},
  {ar:"بتفاهم مع زمايلي كلهم.", a:"I get along with all my colleagues.", alt:["I get on well with all my colleagues."], why:"get along with = يتفاهم مع."},
  {ar:"عيلتي بتدعمني.", a:"My family supports me.", alt:["My family support me."], why:"family كوحدة = supports."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن عيلتك وأصحابك: مين أقرب حد ليك، وبتعملوا إيه مع بعض.", hints:["My closest friend is ...","We usually ...","He/she always ..."]}
},
{
 n:8, theme:{ar:"الصحة والجيم", en:"Health & the gym"},
 idiom:{en:"under the weather", ar:"تعبان شوية / مش في مزاجه", ex:"I'm feeling under the weather today.", exAr:"حاسس إني تعبان شوية النهاردة."},
 words:[
  {en:"work out", ar:"يتمرّن", pos:"verb", ex:"I work out three times a week.", exAr:"بتمرن تلات مرات في الأسبوع."},
  {en:"sore", ar:"متألم / بوجع", pos:"adj", ex:"My legs are sore after the gym.", exAr:"رجليّا بتوجعني بعد الجيم."},
  {en:"injury", ar:"إصابة", pos:"noun", ex:"He had a small injury in his shoulder.", exAr:"كان عنده إصابة صغيرة في كتفه."},
  {en:"recover", ar:"يتعافى", pos:"verb", ex:"It takes a week to recover from a cold.", exAr:"البرد بياخد أسبوع لحد ما تتعافى."},
  {en:"diet", ar:"نظام أكل", pos:"noun", ex:"I'm on a simple diet: less sugar.", exAr:"أنا على نظام أكل بسيط: سكر أقل."},
  {en:"stretch", ar:"يتمدد / إطالة", pos:"verb", ex:"Stretch before you lift weights.", exAr:"اعمل إطالة قبل ما تشيل أوزان."},
  {en:"tiring", ar:"مُتعب (للحاجة)", pos:"adj", ex:"The workout was tiring.", exAr:"التمرين كان متعب."},
  {en:"exhausted", ar:"مرهق جداً", pos:"adj", ex:"I was exhausted after the match.", exAr:"كنت مرهق بعد الماتش."},
  {en:"sleep well", ar:"ينام كويس", pos:"phrase", ex:"If you sleep well, you have more energy.", exAr:"لو نمت كويس، هيكون عندك طاقة أكتر."},
  {en:"appointment", ar:"ميعاد (عند دكتور)", pos:"noun", ex:"I have a doctor's appointment on Monday.", exAr:"عندي ميعاد عند الدكتور يوم الاتنين."}
 ],
 grammar:{
  title_en:"-ed vs -ing adjectives", title_ar:"صفات -ed و -ing",
  rule_ar:"لو بتتكلم عن إحساسك انت: I'm bored / tired / interested / excited. لو بتتكلم عن الحاجة اللي بتعملك الإحساس: The lesson is boring / tiring / interesting. يعني: -ed للناس، -ing للأشياء.",
  ex:[
   {en:"I'm tired after the gym.", ar:"أنا تعبان بعد الجيم."},
   {en:"The workout was tiring.", ar:"التمرين كان متعب."},
   {en:"I'm interested in fitness.", ar:"أنا مهتم باللياقة."},
   {en:"The film was boring, so I was bored.", ar:"الفيلم كان ممل، فكنت زهقان."}
  ],
  tip_ar:"قول I'm boring معناها \"أنا شخص ممل\". عشان تقول زهقان: I'm bored."
 },
 mcq:[
  {q:"I'm ___ after work.", opts:["exhausted","exhausting","exhaust"], a:0, why:"إحساسك انت = -ed."},
  {q:"The training was ___.", opts:["tiring","tired","tire"], a:0, why:"الحاجة اللي بتتعب = -ing."},
  {q:"I'm ___ in learning English.", opts:["interested","interesting","interest"], a:0, why:"interested in = مهتم بـ."},
  {q:"That film was really ___.", opts:["boring","bored","bore"], a:0, why:"الفيلم ممل = boring."},
  {q:"My legs are ___ after the gym.", opts:["sore","sour","sorrow"], a:0, why:"sore = متألم."},
  {q:"I work ___ three times a week.", opts:["out","on","up"], a:0, why:"work out = يتمرّن."}
 ],
 fill:[
  {q:"I was ___ (surprise) by the result.", a:"surprised", why:"إحساسك = surprised."},
  {q:"The news was ___ (surprise).", a:"surprising", why:"الخبر هو اللي بيفاجئ = surprising."}
 ],
 tr:[
  {ar:"بتمرن تلات مرات في الأسبوع.", a:"I work out three times a week.", alt:["I exercise three times a week."], why:"work out = يتمرن."},
  {ar:"التمرين كان متعب جداً.", a:"The workout was very tiring.", alt:["The training was very tiring."], why:"-ing للحاجة."},
  {ar:"أنا مرهق بعد الشغل.", a:"I am exhausted after work.", alt:["I'm exhausted after work.","I am very tired after work."], why:"exhausted = مرهق."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن صحتك ورياضتك: بتتمرن إمتى، بتحس بإيه بعدها، وإيه اللي عايز تحسنه.", hints:["I work out ...","After the gym I feel ...","The workout is ..."]}
},
{
 n:9, theme:{ar:"الأكل والطلبات", en:"Food & ordering"},
 idiom:{en:"a piece of cake", ar:"حاجة سهلة جداً", ex:"The test was a piece of cake.", exAr:"الاختبار كان سهل جداً."},
 words:[
  {en:"order", ar:"يطلب / طلب", pos:"verb/noun", ex:"I'd like to order a chicken sandwich.", exAr:"عايز أطلب ساندوتش فراخ."},
  {en:"menu", ar:"قائمة الطعام", pos:"noun", ex:"Could I see the menu, please?", exAr:"ممكن أشوف المنيو لو سمحت؟"},
  {en:"bill", ar:"الحساب / الفاتورة", pos:"noun", ex:"Could we have the bill, please?", exAr:"ممكن الحساب لو سمحت؟"},
  {en:"delicious", ar:"لذيذ", pos:"adj", ex:"The food was delicious.", exAr:"الأكل كان لذيذ."},
  {en:"fresh", ar:"طازج", pos:"adj", ex:"I prefer fresh bread.", exAr:"بفضّل العيش الطازج."},
  {en:"portion", ar:"حصة / كمية الأكل", pos:"noun", ex:"The portion was too small.", exAr:"الحصة كانت صغيرة أوي."},
  {en:"takeaway", ar:"أكل برة (تيك أواي)", pos:"noun", ex:"We ordered takeaway last night.", exAr:"طلبنا تيك أواي امبارح بالليل."},
  {en:"recipe", ar:"وصفة أكل", pos:"noun", ex:"My mother's recipe is the best.", exAr:"وصفة أمي هي الأحسن."},
  {en:"sugar", ar:"سكر", pos:"noun", ex:"I take my tea without sugar.", exAr:"بشرب الشاي بدون سكر."},
  {en:"taste", ar:"طعم / يتذوق", pos:"noun/verb", ex:"It tastes a bit salty.", exAr:"طعمه مالح شوية."}
 ],
 grammar:{
  title_en:"Countable, uncountable & quantifiers", title_ar:"المعدود وغير المعدود والكميات",
  rule_ar:"الأسماء المعدودة بتاخد a/an وجمع (an apple, two apples). غير المعدودة مالهاش جمع: water, bread, money, information, advice, homework. الكميات: many + معدود، much + غير معدود، a lot of للاتنين، a little + غير معدود، a few + معدود، some في الإيجاب، any في النفي والسؤال.",
  ex:[
   {en:"I need some information about the order.", ar:"محتاج معلومات عن الأوردر."},
   {en:"How many sandwiches do you want?", ar:"عايز كام ساندوتش؟"},
   {en:"How much sugar do you take?", ar:"بتاخد سكر قد إيه؟"},
   {en:"There are a few tables free.", ar:"فيه كام طربيزة فاضية."}
  ],
  tip_ar:"information و advice و homework مالهمش جمع: informations غلط. الصح: some information / a piece of advice."
 },
 mcq:[
  {q:"I need some ___ about the menu.", opts:["information","informations","information's"], a:0, why:"information غير معدود، مفيش جمع."},
  {q:"How ___ sugar do you take?", opts:["much","many","few"], a:0, why:"sugar غير معدود = much."},
  {q:"How ___ sandwiches did you order?", opts:["many","much","any"], a:0, why:"sandwiches معدود = many."},
  {q:"There isn't ___ bread left.", opts:["any","some","many"], a:0, why:"في النفي بنستخدم any."},
  {q:"Can I have ___ water, please?", opts:["some","many","a"], a:0, why:"some للطلب المؤدب مع غير المعدود."},
  {q:"The food ___ delicious.", opts:["tastes","taste","is taste"], a:0, why:"food = it، يبقى tastes."}
 ],
 fill:[
  {q:"I'd like ___ (a) apple, please.", a:"an", why:"قبل حرف متحرك: an apple."},
  {q:"We have ___ (a few / a little) time, so hurry up.", a:"a little", why:"time غير معدود = a little."}
 ],
 tr:[
  {ar:"ممكن أشوف المنيو؟", a:"Could I see the menu, please?", alt:["Can I see the menu, please?"], why:"طلب مؤدب: Could I ...?"},
  {ar:"عايز أطلب ساندوتش فراخ.", a:"I'd like to order a chicken sandwich.", alt:["I would like to order a chicken sandwich.","I want to order a chicken sandwich."], why:"I'd like = عايز بأسلوب مؤدب."},
  {ar:"الأكل كان لذيذ جداً.", a:"The food was delicious.", alt:["The food was very tasty."], why:"delicious = لذيذ."}
 ],
 write:{prompt_ar:"اكتب طلب في مطعم: عايز إيه، بتسأل عن إيه، وبتقول رأيك في الأكل.", hints:["I'd like ...","Could I have ...","It was ..."]}
},
{
 n:10, theme:{ar:"السفر والمواصلات", en:"Travel & transport"},
 idiom:{en:"look forward to", ar:"متشوق لـ / مستني بفارغ الصبر", ex:"I'm looking forward to the trip.", exAr:"أنا متشوق للرحلة."},
 words:[
  {en:"book", ar:"يحجز", pos:"verb", ex:"I booked the ticket online.", exAr:"حجزت التذكرة أونلاين."},
  {en:"departure", ar:"مغادرة / قيام", pos:"noun", ex:"The departure time is 7 p.m.", exAr:"وقت المغادرة 7 بالليل."},
  {en:"arrival", ar:"وصول", pos:"noun", ex:"Our arrival is at 10 p.m.", exAr:"وصولنا الساعة 10 بالليل."},
  {en:"luggage", ar:"شنط السفر", pos:"noun", ex:"My luggage was too heavy.", exAr:"شنطة سفري كانت تقيلة أوي."},
  {en:"delay", ar:"تأخير", pos:"noun", ex:"The flight had a two-hour delay.", exAr:"الطيران كان متأخر ساعتين."},
  {en:"platform", ar:"رصيف القطر", pos:"noun", ex:"The train leaves from platform 3.", exAr:"القطر بيقوم من رصيف 3."},
  {en:"return ticket", ar:"تذكرة ذهاب وعودة", pos:"phrase", ex:"I bought a return ticket to Cairo.", exAr:"اشتريت تذكرة ذهاب وعودة للقاهرة."},
  {en:"crowded", ar:"مزدحم", pos:"adj", ex:"The bus was very crowded.", exAr:"الأتوبيس كان مزدحم جداً."},
  {en:"on time", ar:"في الميعاد", pos:"phrase", ex:"The train arrived on time.", exAr:"القطر وصل في الميعاد."},
  {en:"trip", ar:"رحلة", pos:"noun", ex:"The trip takes four hours.", exAr:"الرحلة بتاخد أربع ساعات."}
 ],
 grammar:{
  title_en:"Future: will vs going to", title_ar:"المستقبل: will و going to",
  rule_ar:"going to = نية أو خطة قررتها قبل الكلام: I'm going to book a ticket. will = قرار في نفس اللحظة أو وعد أو توقع: I'll help you. للترتيبات المؤكدة بنستخدم المضارع المستمر: I'm meeting him at 8.",
  ex:[
   {en:"I'm going to travel to Alexandria next month.", ar:"هسافر إسكندرية الشهر الجاي (خطة)."},
   {en:"Don't worry, I'll call you.", ar:"متقلقش، هكلمك (وعد)."},
   {en:"Look at those clouds. It's going to rain.", ar:"بص على السحاب، الدنيا هتمطر (توقع مبني على دليل)."},
   {en:"The train leaves at 6 tomorrow.", ar:"القطر بيقوم 6 بكرة (جدول ثابت)."}
  ],
  tip_ar:"لو خطة متفق عليها استخدم المضارع المستمر: I'm flying tomorrow، مش I will fly."
 },
 mcq:[
  {q:"I ___ visit my uncle next week. I already bought the ticket.", opts:["am going to","will","go to"], a:0, why:"خطة مؤكدة = going to."},
  {q:"Don't worry, I ___ help you with the luggage.", opts:["will","am going to","would"], a:0, why:"وعد في نفس اللحظة = will."},
  {q:"The flight ___ at 7 a.m. tomorrow.", opts:["departs","is departing","will depart"], a:0, why:"جدول ثابت = مضارع بسيط."},
  {q:"The train arrived ___ time.", opts:["on","in","at"], a:0, why:"on time = في الميعاد."},
  {q:"I bought a ___ ticket to Cairo.", opts:["return","returns","returning"], a:0, why:"return ticket = ذهاب وعودة."},
  {q:"The bus was very ___.", opts:["crowded","crowd","crowding"], a:0, why:"صفة = crowded."}
 ],
 fill:[
  {q:"Look at the sky! It ___ (going to) rain.", a:"is going to", why:"توقع بدليل = is going to."},
  {q:"I ___ (will) call you when I arrive.", a:"will", why:"وعد = will."}
 ],
 tr:[
  {ar:"هحجز التذكرة بكرة.", a:"I am going to book the ticket tomorrow.", alt:["I'm going to book the ticket tomorrow.","I will book the ticket tomorrow."], why:"خطة = going to (أو will لو قرار لحظي)."},
  {ar:"القطر كان متأخر ساعتين.", a:"The train was two hours late.", alt:["The train had a two-hour delay."], why:"متأخر = late / delay."},
  {ar:"أنا متشوق للرحلة.", a:"I'm looking forward to the trip.", alt:["I am looking forward to the trip."], why:"look forward to + اسم."}
 ],
 write:{prompt_ar:"اكتب 3 جمل عن خطة سفر أو رحلة جاية: هتعمل إيه، مع مين، وإمتى.", hints:["I'm going to ...","We're travelling by ...","I'm looking forward to ..."]}
}
);
window.DAYS.push(
{
 n:11, theme:{ar:"الفلوس والشرا", en:"Money & shopping"},
 idiom:{en:"cost an arm and a leg", ar:"غالي جداً", ex:"That phone costs an arm and a leg.", exAr:"الموبايل ده غالي جداً."},
 words:[
  {en:"afford", ar:"يقدر يدفع / يتحمّل التكلفة", pos:"verb", ex:"I can't afford a new laptop now.", exAr:"مش قادر أدفع لابتوب جديد دلوقتي."},
  {en:"discount", ar:"خصم", pos:"noun", ex:"They gave me a 20% discount.", exAr:"عملولي خصم 20%."},
  {en:"save", ar:"يوفّر / يدّخر", pos:"verb", ex:"I save 500 pounds every month.", exAr:"بوفر 500 جنيه كل شهر."},
  {en:"borrow", ar:"يستلف (ياخد)", pos:"verb", ex:"Can I borrow 100 pounds?", exAr:"ممكن أستلف 100 جنيه؟"},
  {en:"lend", ar:"يسلّف (يدّي)", pos:"verb", ex:"He lent me his car for a day.", exAr:"سلّفني عربيته ليوم."},
  {en:"spend", ar:"يصرف", pos:"verb", ex:"I spend too much on coffee.", exAr:"بصرف كتير على القهوة."},
  {en:"budget", ar:"ميزانية", pos:"noun", ex:"My monthly budget is tight.", exAr:"ميزانيتي الشهرية مضغوطة."},
  {en:"bargain", ar:"حاجة بسعر كويس / فصال", pos:"noun", ex:"This jacket was a real bargain.", exAr:"الجاكيت ده كان صفقة كويسة جداً."},
  {en:"expensive", ar:"غالي", pos:"adj", ex:"The medicine is a bit expensive.", exAr:"الدوا غالي شوية."},
  {en:"waste", ar:"يضيّع / إهدار", pos:"verb/noun", ex:"Don't waste your money on that.", exAr:"متضيعش فلوسك على ده."}
 ],
 grammar:{
  title_en:"Comparatives", title_ar:"المقارنة",
  rule_ar:"الصفة القصيرة + er + than: cheaper than. الصفة الطويلة: more + صفة + than: more expensive than. شواذ: good → better, bad → worse, far → farther/further. وللتساوي: as cheap as. وأشهر غلطة: more cheaper غلط.",
  ex:[
   {en:"This shop is cheaper than the other one.", ar:"المحل ده أرخص من التاني."},
   {en:"Online prices are usually better.", ar:"أسعار الأونلاين عادةً أحسن."},
   {en:"My phone is as fast as yours.", ar:"موبايلي بنفس سرعة موبايلك."},
   {en:"Gold is more expensive than silver.", ar:"الدهب أغلى من الفضة."}
  ],
  tip_ar:"مينفعش تجمع more مع er: more cheaper غلط، الصح cheaper."
 },
 mcq:[
  {q:"This shop is ___ than that one.", opts:["cheaper","more cheap","cheapest"], a:0, why:"صفة قصيرة + er: cheaper than."},
  {q:"A laptop is ___ than a phone.", opts:["more expensive","expensiver","most expensive"], a:0, why:"صفة طويلة: more expensive."},
  {q:"My English is ___ than last year.", opts:["better","more better","gooder"], a:0, why:"good → better."},
  {q:"I can't ___ a new phone this month.", opts:["afford","afford to","affording"], a:0, why:"afford = يقدر يدفع."},
  {q:"Can you ___ me 50 pounds?", opts:["lend","borrow","save"], a:0, why:"lend = تسلّف حد. borrow = تستلف انت."},
  {q:"I ___ 500 pounds every month.", opts:["save","spend","waste"], a:0, why:"save = يدّخر."}
 ],
 fill:[
  {q:"This jacket is ___ (cheap) than that one.", a:"cheaper", why:"صفة قصيرة: cheaper."},
  {q:"Gold is ___ (expensive) than silver.", a:"more expensive", why:"صفة طويلة: more expensive."}
 ],
 tr:[
  {ar:"مش قادر أدفع موبايل جديد.", a:"I can't afford a new phone.", alt:["I cannot afford a new phone."], why:"afford = يقدر يدفع."},
  {ar:"المحل ده أرخص من التاني.", a:"This shop is cheaper than the other one.", alt:["This shop is cheaper than the other."], why:"cheaper than."},
  {ar:"بوفر 500 جنيه كل شهر.", a:"I save 500 pounds every month.", alt:["I save five hundred pounds every month."], why:"save = يدّخر."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن فلوسك: بتصرف على إيه، بتوفر إزاي، وإيه أغلى حاجة اشتريتها.", hints:["I spend most of my money on ...","I try to save ...","The most expensive thing I bought was ..."]}
},
{
 n:12, theme:{ar:"المشاكل والحلول", en:"Problems & solutions"},
 idiom:{en:"back to square one", ar:"نرجع من الأول خالص", ex:"The system crashed, so we're back to square one.", exAr:"السيستم وقع، فرجعنا من الأول."},
 words:[
  {en:"issue", ar:"مشكلة / موضوع", pos:"noun", ex:"We have an issue with the delivery.", exAr:"عندنا مشكلة في التوصيل."},
  {en:"solution", ar:"حل", pos:"noun", ex:"What is the best solution for this?", exAr:"إيه أحسن حل للموضوع ده؟"},
  {en:"fix", ar:"يصلّح", pos:"verb", ex:"The IT team fixed the problem.", exAr:"فريق الـIT صلّح المشكلة."},
  {en:"prevent", ar:"يمنع", pos:"verb", ex:"Good training prevents mistakes.", exAr:"التدريب الكويس بيمنع الأخطاء."},
  {en:"cause", ar:"سبب / يسبّب", pos:"noun/verb", ex:"The delay was caused by traffic.", exAr:"التأخير كان بسبب الزحمة."},
  {en:"replace", ar:"يستبدل", pos:"verb", ex:"We will replace the damaged item.", exAr:"هناستبدل الحاجة التالفة."},
  {en:"urgent", ar:"عاجل", pos:"adj", ex:"This is an urgent case, please hurry.", exAr:"دي حالة عاجلة، من فضلك استعجل."},
  {en:"check", ar:"يتأكد / يراجع", pos:"verb", ex:"Let me check the order number.", exAr:"خليني أتأكد من رقم الأوردر."},
  {en:"follow up", ar:"يتابع", pos:"verb", ex:"I'll follow up with the customer tomorrow.", exAr:"هتابع مع العميل بكرة."},
  {en:"solve", ar:"يحلّ", pos:"verb", ex:"We solved the problem in ten minutes.", exAr:"حلينا المشكلة في عشر دقايق."}
 ],
 grammar:{
  title_en:"First conditional", title_ar:"الشرط الأول (If + مضارع، will)",
  rule_ar:"If + مضارع بسيط, will + فعل أساسي = لو حصل كذا، هيحصل كذا. بنستخدمها في المواقف الواقعية المستقبلية. مينفعش will بعد if: If it rains, I will stay، مش If it will rain.",
  ex:[
   {en:"If you send the receipt, I will process the refund.", ar:"لو بعتت الإيصال، هعمل الاسترجاع."},
   {en:"If the item is damaged, we will replace it.", ar:"لو الحاجة تالفة، هناستبدلها."},
   {en:"I'll call you if I find a solution.", ar:"هكلمك لو لقيت حل."},
   {en:"If you don't hurry, we will miss the train.", ar:"لو مستعجلتش، هيفوتنا القطر."}
  ],
  tip_ar:"بعد if بنستخدم المضارع، مش will: If it rains (مش If it will rain)."
 },
 mcq:[
  {q:"If you ___ the receipt, I will process the refund.", opts:["send","will send","sent"], a:0, why:"بعد if مضارع بسيط."},
  {q:"If the item is damaged, we ___ it.", opts:["will replace","replace","would replace"], a:0, why:"الجزء التاني will + فعل."},
  {q:"I'll call you if I ___ a solution.", opts:["find","will find","found"], a:0, why:"بعد if مضارع بسيط: find."},
  {q:"This is an ___ case, so please hurry.", opts:["urgent","urgency","urgently"], a:0, why:"صفة قبل الاسم: urgent."},
  {q:"The delay was ___ by traffic.", opts:["caused","cause","causing"], a:0, why:"المبني للمجهول: was caused by."},
  {q:"I'll ___ up with the customer tomorrow.", opts:["follow","make","do"], a:0, why:"follow up = يتابع."}
 ],
 fill:[
  {q:"If it ___ (rain), we will cancel the trip.", a:"rains", why:"بعد if مضارع بسيط مع it → rains."},
  {q:"If you don't hurry, we ___ (miss) the train.", a:"will miss", why:"النتيجة: will + فعل."}
 ],
 tr:[
  {ar:"لو بعتت الإيصال، هعمل الاسترجاع.", a:"If you send the receipt, I will process the refund.", alt:["If you send the receipt, I'll process the refund."], why:"شرط أول: if + مضارع, will + فعل."},
  {ar:"عندنا مشكلة في التوصيل.", a:"We have an issue with the delivery.", alt:["We have a problem with the delivery."], why:"issue = مشكلة."},
  {ar:"هتابع مع العميل بكرة.", a:"I will follow up with the customer tomorrow.", alt:["I'll follow up with the customer tomorrow."], why:"follow up with = يتابع مع."}
 ],
 write:{prompt_ar:"اكتب عن مشكلة حصلت في شغلك: إيه المشكلة، إيه سببها، وإيه الحل.", hints:["There was an issue with ...","The cause was ...","We solved it by ..."]}
},
{
 n:13, theme:{ar:"الاعتذار بأدب", en:"Apologizing politely"},
 idiom:{en:"sort out", ar:"يحل / يرتب الموضوع", ex:"Don't worry, I'll sort it out for you.", exAr:"متقلقش، هحلها لك."},
 words:[
  {en:"apologize for", ar:"يعتذر عن", pos:"verb", ex:"I apologize for the mistake.", exAr:"بعتذر عن الغلط."},
  {en:"inconvenience", ar:"إزعاج / مضايقة", pos:"noun", ex:"I'm sorry for the inconvenience.", exAr:"آسف على الإزعاج."},
  {en:"patience", ar:"صبر", pos:"noun", ex:"Thank you for your patience.", exAr:"شكراً على صبرك."},
  {en:"arrange", ar:"يرتّب / ينظّم", pos:"verb", ex:"I'll arrange a new delivery for you.", exAr:"هرتّبلك توصيل جديد."},
  {en:"offer", ar:"يعرض / عرض", pos:"verb/noun", ex:"We can offer you a free replacement.", exAr:"ممكن نعرض عليك استبدال مجاني."},
  {en:"alternative", ar:"بديل", pos:"noun/adj", ex:"Is there an alternative solution?", exAr:"فيه حل بديل؟"},
  {en:"appreciate", ar:"يقدّر", pos:"verb", ex:"I really appreciate your help.", exAr:"أنا مقدّر مساعدتك جداً."},
  {en:"assure", ar:"يطمّن", pos:"verb", ex:"I assure you this won't happen again.", exAr:"أطمنك إن ده مش هيحصل تاني."},
  {en:"complaint", ar:"شكوى", pos:"noun", ex:"Your complaint has been registered.", exAr:"شكوتك اتسجلت."},
  {en:"supervisor", ar:"مشرف", pos:"noun", ex:"I'll ask my supervisor to call you back.", exAr:"هطلب من المشرف يكلمك تاني."}
 ],
 grammar:{
  title_en:"Polite requests: could / would / may", title_ar:"الطلبات المؤدبة",
  rule_ar:"Could you ...? و Would you ...? = طلب مؤدب. May I ...? = استئذان. Do you mind + فعل بـ ing؟ = لو مش مشكلة. الرد المؤدب: Certainly / Of course / I'm afraid not. وبعد could/would بنستخدم الفعل الأساسي من غير to.",
  ex:[
   {en:"Could you hold on a moment, please?", ar:"ممكن تستنى لحظة؟"},
   {en:"Would you mind sending it again?", ar:"لو مش مشكلة تبعتّه تاني؟"},
   {en:"May I have your order number?", ar:"ممكن آخد رقم الأوردر؟"},
   {en:"I'm afraid the manager isn't available.", ar:"للأسف المدير مش متاح."}
  ],
  tip_ar:"Would you mind + ing: Would you mind waiting? مش Would you mind to wait."
 },
 mcq:[
  {q:"___ you hold on a moment, please?", opts:["Could","Are","Do"], a:0, why:"طلب مؤدب: Could you + فعل."},
  {q:"Would you mind ___ a few minutes?", opts:["waiting","to wait","wait"], a:0, why:"Would you mind + ing."},
  {q:"___ I have your name, please?", opts:["May","Do","Am"], a:0, why:"May I = استئذان مؤدب."},
  {q:"I apologize ___ the delay.", opts:["for","of","about"], a:0, why:"apologize for."},
  {q:"Thank you for your ___.", opts:["patience","patient","patiently"], a:0, why:"اسم بعد your: patience."},
  {q:"I'll ___ a new delivery for you.", opts:["arrange","arrangement","arranging"], a:0, why:"بعد will الفعل الأساسي: arrange."}
 ],
 fill:[
  {q:"___ you mind opening the window?", a:"Would", why:"Would you mind + ing = طلب مؤدب."},
  {q:"I'm sorry ___ the inconvenience.", a:"for", why:"sorry for + اسم."}
 ],
 tr:[
  {ar:"بعتذر عن التأخير.", a:"I apologize for the delay.", alt:["I'm sorry for the delay."], why:"apologize for."},
  {ar:"ممكن تستنى لحظة؟", a:"Could you hold on a moment?", alt:["Could you wait a moment?","Would you hold on a moment?"], why:"Could you + فعل أساسي."},
  {ar:"شكراً على صبرك.", a:"Thank you for your patience.", alt:["Thanks for your patience."], why:"patience = صبر."}
 ],
 write:{prompt_ar:"اكتب رد على عميل زعلان من تأخير الأوردر: اعتذار، تفسير قصير، وحل.", hints:["I'm really sorry about ...","I understand why you're upset ...","What I can do is ..."]}
},
{
 n:14, theme:{ar:"الجو والخطط", en:"Weather & plans"},
 idiom:{en:"in the same boat", ar:"في نفس الظرف الصعب", ex:"We're all in the same boat with these exams.", exAr:"كلنا في نفس الظرف مع الامتحانات دي."},
 words:[
  {en:"forecast", ar:"توقعات الجو", pos:"noun", ex:"The forecast says it will rain tomorrow.", exAr:"التوقعات بتقول هتمطر بكرة."},
  {en:"humid", ar:"رطب", pos:"adj", ex:"It's very humid in summer here.", exAr:"الجو رطب جداً هنا في الصيف."},
  {en:"temperature", ar:"درجة الحرارة", pos:"noun", ex:"The temperature is 30 degrees.", exAr:"درجة الحرارة 30 درجة."},
  {en:"mild", ar:"معتدل", pos:"adj", ex:"The weather is mild in October.", exAr:"الجو معتدل في أكتوبر."},
  {en:"storm", ar:"عاصفة", pos:"noun", ex:"The storm stopped the flights.", exAr:"العاصفة وقّفت الرحلات."},
  {en:"cancel", ar:"يلغي", pos:"verb", ex:"They cancelled the match.", exAr:"ألغوا الماتش."},
  {en:"postpone", ar:"يأجّل", pos:"verb", ex:"We postponed the meeting to Sunday.", exAr:"أجّلنا الاجتماع للحد."},
  {en:"outdoors", ar:"في الهوا الطلق", pos:"adv", ex:"We had dinner outdoors.", exAr:"اتعشينا في الهوا الطلق."},
  {en:"umbrella", ar:"شمسية", pos:"noun", ex:"Take an umbrella with you.", exAr:"خد شمسية معاك."},
  {en:"season", ar:"فصل / موسم", pos:"noun", ex:"Winter is my favourite season.", exAr:"الشتا فصلي المفضل."}
 ],
 grammar:{
  title_en:"Present continuous for future plans", title_ar:"المضارع المستمر للخطط المستقبلية",
  rule_ar:"للترتيبات المؤكدة في المستقبل بنستخدم المضارع المستمر + وقت: I'm meeting Ali tomorrow. We're travelling on Friday. وبنستخدمه كتير مع أفعال الحركة: go, come, meet, travel, leave, arrive.",
  ex:[
   {en:"I'm meeting my friend at 6 tomorrow.", ar:"هقابل صاحبي الساعة 6 بكرة."},
   {en:"We're travelling to Cairo on Friday.", ar:"مسافرين القاهرة يوم الجمعة."},
   {en:"She's leaving at 8 in the morning.", ar:"هي ماشية الساعة 8 الصبح."},
   {en:"What are you doing this weekend?", ar:"بتعمل إيه الويك إند ده؟"}
  ],
  tip_ar:"الترتيب المؤكد ≠ مجرد نية. نية = going to، ترتيب متفق عليه = مضارع مستمر."
 },
 mcq:[
  {q:"I ___ my friend at 6 tomorrow.", opts:["am meeting","meet","will meet"], a:0, why:"ترتيب مؤكد بوقت = مضارع مستمر."},
  {q:"We ___ to Cairo on Friday.", opts:["are travelling","travel","travelled"], a:0, why:"ترتيب مستقبلي = are travelling."},
  {q:"They ___ the match because of the storm.", opts:["cancelled","cancel","cancelling"], a:0, why:"حدث في الماضي = cancelled."},
  {q:"The forecast ___ it will rain.", opts:["says","say","is say"], a:0, why:"forecast = it، يبقى says."},
  {q:"It's very ___ today, I'm sweating.", opts:["humid","humidity","humidly"], a:0, why:"صفة: humid."},
  {q:"We postponed the meeting ___ Sunday.", opts:["to","in","at"], a:0, why:"postpone something to a time."}
 ],
 fill:[
  {q:"What ___ you ___ (do) this weekend?", a:"are doing", why:"سؤال عن ترتيب: are you doing."},
  {q:"She ___ (leave) at 8 tomorrow morning.", a:"is leaving", why:"ترتيب مؤكد: is leaving."}
 ],
 tr:[
  {ar:"هقابل صاحبي بكرة الساعة 6.", a:"I'm meeting my friend at 6 tomorrow.", alt:["I am meeting my friend at 6 tomorrow."], why:"مضارع مستمر للترتيب."},
  {ar:"التوقعات بتقول هتمطر بكرة.", a:"The forecast says it will rain tomorrow.", alt:["The forecast says it's going to rain tomorrow."], why:"forecast says + مستقبل."},
  {ar:"الجو رطب جداً النهاردة.", a:"It's very humid today.", alt:["It is very humid today."], why:"humid = رطب."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن خططك الأسبوع الجاي، ولو الجو وحش هتعمل إيه.", hints:["On Monday I'm ...","If it rains, I'll ...","The forecast says ..."]}
},
{
 n:15, theme:{ar:"التكنولوجيا والتطبيقات", en:"Technology & apps"},
 idiom:{en:"get the hang of it", ar:"تتعوّد عليه وتفهمه", ex:"Don't worry, you'll get the hang of it after a few days.", exAr:"متقلقش، هتتعوّد عليه بعد كام يوم."},
 words:[
  {en:"download", ar:"ينزّل / تحميل", pos:"verb", ex:"Download the app from the store.", exAr:"نزّل التطبيق من المتجر."},
  {en:"update", ar:"يحدّث / تحديث", pos:"verb/noun", ex:"I updated the app yesterday.", exAr:"حدّثت التطبيق امبارح."},
  {en:"install", ar:"يثبّت", pos:"verb", ex:"Install it once and it works offline.", exAr:"ثبّته مرة واحدة وبيشتغل أوفلاين."},
  {en:"connect", ar:"يتصل / يوصّل", pos:"verb", ex:"The phone can't connect to the internet.", exAr:"الموبايل مش قادر يتصل بالنت."},
  {en:"device", ar:"جهاز", pos:"noun", ex:"This app works on any device.", exAr:"التطبيق ده بيشتغل على أي جهاز."},
  {en:"battery", ar:"بطارية", pos:"noun", ex:"The battery lasts all day.", exAr:"البطارية بتقعد اليوم كله."},
  {en:"charge", ar:"يشحن", pos:"verb", ex:"I need to charge my phone.", exAr:"محتاج أشحن موبايلي."},
  {en:"crash", ar:"يقع / يتوقف فجأة", pos:"verb", ex:"The app crashed twice today.", exAr:"التطبيق وقع مرتين النهاردة."},
  {en:"settings", ar:"الإعدادات", pos:"noun", ex:"You can change the language in settings.", exAr:"تقدر تغيّر اللغة من الإعدادات."},
  {en:"offline", ar:"بدون نت", pos:"adj/adv", ex:"The lesson works offline.", exAr:"الدرس بيشتغل بدون نت."}
 ],
 grammar:{
  title_en:"Passive voice (present & past)", title_ar:"المبني للمجهول",
  rule_ar:"المبني للمجهول: be + التصريف الثالث. المضارع: The app is updated every month. الماضي: The problem was solved. لو عايز تقول مين عملها: by + الفاعل. بنستخدمه لما الفاعل مش مهم أو مش معروف.",
  ex:[
   {en:"The app is updated every month.", ar:"التطبيق بيتحدّث كل شهر."},
   {en:"The problem was solved yesterday.", ar:"المشكلة اتحلّت امبارح."},
   {en:"English is spoken in many countries.", ar:"الإنجليزي بيتكلم في بلاد كتير."},
   {en:"The message was sent by the supervisor.", ar:"الرسالة اتبعتت من المشرف."}
  ],
  tip_ar:"خد بالك: is update غلط. الصح is updated (be + تصريف تالت)."
 },
 mcq:[
  {q:"The app ___ every month.", opts:["is updated","is update","updates"], a:0, why:"مبني للمجهول: is + updated."},
  {q:"The problem ___ yesterday.", opts:["was solved","is solved","solved"], a:0, why:"ماضي مجهول: was solved."},
  {q:"English ___ in many countries.", opts:["is spoken","is speak","speaks"], a:0, why:"is spoken = بيتكلم."},
  {q:"I need to ___ my phone.", opts:["charge","charge it","charging"], a:0, why:"بعد to الفعل الأساسي."},
  {q:"The app works ___ without internet.", opts:["offline","online","outline"], a:0, why:"offline = بدون نت."},
  {q:"You can change it in the ___.", opts:["settings","setting","set"], a:0, why:"settings = الإعدادات."}
 ],
 fill:[
  {q:"The message ___ (send) by the manager yesterday.", a:"was sent", why:"ماضي مجهول: was sent."},
  {q:"This medicine ___ (sell) in every pharmacy.", a:"is sold", why:"مضارع مجهول: is sold."}
 ],
 tr:[
  {ar:"التطبيق بيتحدّث كل شهر.", a:"The app is updated every month.", alt:["The app gets updated every month."], why:"مبني للمجهول: is updated."},
  {ar:"المشكلة اتحلّت امبارح.", a:"The problem was solved yesterday.", alt:["The problem was fixed yesterday."], why:"was solved."},
  {ar:"التطبيق ده بيشتغل بدون نت.", a:"This app works offline.", alt:["This app works without internet."], why:"offline = بدون نت."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن موبايلك: بتنزّل إيه، بيشتغل إمتى أوفلاين، وإيه مشاكله.", hints:["I use my phone for ...","It works offline when ...","The battery ..."]}
}
);
window.DAYS.push(
{
 n:16, theme:{ar:"السوشيال ميديا", en:"Social media"},
 idiom:{en:"out of the blue", ar:"من غير مقدمات / فجأة", ex:"He called me out of the blue yesterday.", exAr:"كلمني فجأة من غير مقدمات امبارح."},
 words:[
  {en:"post", ar:"ينشر / بوست", pos:"verb/noun", ex:"He posted a photo of his trip.", exAr:"نشر صورة من رحلته."},
  {en:"share", ar:"يشارك", pos:"verb", ex:"Please don't share my number.", exAr:"من فضلك متشاركش رقمي."},
  {en:"follower", ar:"متابع", pos:"noun", ex:"She has 10,000 followers.", exAr:"عندها 10 آلاف متابع."},
  {en:"comment", ar:"تعليق / يعلّق", pos:"noun/verb", ex:"He left a nice comment on my post.", exAr:"ساب تعليق حلو على البوست بتاعي."},
  {en:"content", ar:"محتوى", pos:"noun", ex:"I make short English content.", exAr:"بعمل محتوى إنجليزي قصير."},
  {en:"viral", ar:"انتشر بسرعة", pos:"adj", ex:"The video went viral.", exAr:"الفيديو انتشر بسرعة."},
  {en:"privacy", ar:"خصوصية", pos:"noun", ex:"Check your privacy settings.", exAr:"راجع إعدادات الخصوصية بتاعتك."},
  {en:"account", ar:"حساب", pos:"noun", ex:"I created a new account.", exAr:"عملت حساب جديد."},
  {en:"screen time", ar:"وقت قدام الشاشة", pos:"phrase", ex:"My screen time is too high.", exAr:"وقتي قدام الشاشة عالي أوي."},
  {en:"block", ar:"يحظر", pos:"verb", ex:"I blocked that page.", exAr:"عملت بلوك للصفحة دي."}
 ],
 grammar:{
  title_en:"Relative clauses: who / which / that / where", title_ar:"جمل الوصل: who / which / that / where",
  rule_ar:"who للناس: the man who called me. which/that للأشياء: the app which I use. where للأماكن: the shop where I work. اللي بيتوصف اسم، وبعدها جملة كاملة.",
  ex:[
   {en:"The friend who helped me is a doctor.", ar:"الصاحب اللي ساعدني دكتور."},
   {en:"The app which I use is free.", ar:"التطبيق اللي بستخدمه مجاني."},
   {en:"This is the shop where I work.", ar:"ده المحل اللي بشتغل فيه."},
   {en:"People who post every day get more followers.", ar:"الناس اللي بتنشر كل يوم بيجيبوا متابعين أكتر."}
  ],
  tip_ar:"مينفعش تقول the man which. الناس دايماً who أو that."
 },
 mcq:[
  {q:"The friend ___ helped me is a doctor.", opts:["who","which","where"], a:0, why:"للناس: who."},
  {q:"The app ___ I use is free.", opts:["which","who","where"], a:0, why:"للأشياء: which / that."},
  {q:"This is the shop ___ I work.", opts:["where","which","who"], a:0, why:"للمكان: where."},
  {q:"He ___ a photo of his trip yesterday.", opts:["posted","post","posting"], a:0, why:"ماضي: posted."},
  {q:"The video went ___.", opts:["viral","virus","virally"], a:0, why:"go viral = ينتشر."},
  {q:"My ___ time is too high.", opts:["screen","screens","screening"], a:0, why:"screen time."}
 ],
 fill:[
  {q:"The woman ___ works here is my aunt.", a:"who", why:"للناس: who."},
  {q:"That's the café ___ we met.", a:"where", why:"للمكان: where."}
 ],
 tr:[
  {ar:"الصاحب اللي ساعدني دكتور.", a:"The friend who helped me is a doctor.", alt:["The friend that helped me is a doctor."], why:"who للناس."},
  {ar:"ده المحل اللي بشتغل فيه.", a:"This is the shop where I work.", alt:["This is the shop in which I work."], why:"where للمكان."},
  {ar:"الفيديو انتشر بسرعة.", a:"The video went viral.", alt:["The video became viral."], why:"go viral."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن السوشيال ميديا: بتستخدم إيه، مين بتتابعه، وإيه اللي بيتعبك فيها.", hints:["I use ... every day.","I follow people who ...","The app which I like most is ..."]}
},
{
 n:17, theme:{ar:"إدارة الوقت", en:"Time management"},
 idiom:{en:"on top of things", ar:"مسيطر على شغله ومتابعه", ex:"She is always on top of her work.", exAr:"هي دايماً ماسكة شغلها ومتابعة كل حاجة."},
 words:[
  {en:"priority", ar:"أولوية", pos:"noun", ex:"My first priority is my exams.", exAr:"أولويتي الأولى امتحاناتي."},
  {en:"task", ar:"مهمة", pos:"noun", ex:"I finished all my tasks today.", exAr:"خلصت كل مهامي النهاردة."},
  {en:"schedule", ar:"جدول / يحدد موعد", pos:"noun/verb", ex:"I made a study schedule.", exAr:"عملت جدول مذاكرة."},
  {en:"distract", ar:"يشوّش / يلهي", pos:"verb", ex:"My phone distracts me while I study.", exAr:"موبايلي بيشوش عليّا وأنا بذاكر."},
  {en:"focus", ar:"يركّز", pos:"verb", ex:"I focus better in the morning.", exAr:"بركز أحسن في الصبح."},
  {en:"productive", ar:"منتج / مثمر", pos:"adj", ex:"Today was a productive day.", exAr:"النهاردة كان يوم منتج."},
  {en:"procrastinate", ar:"يأجّل الشغل", pos:"verb", ex:"I procrastinate when the task is hard.", exAr:"بأجّل لما المهمة تبقى صعبة."},
  {en:"plan ahead", ar:"يخطّط من الأول", pos:"phrase", ex:"Plan ahead for exam week.", exAr:"خطّط من الأول لأسبوع الامتحانات."},
  {en:"in a hurry", ar:"مستعجل", pos:"phrase", ex:"I was in a hurry this morning.", exAr:"كنت مستعجل الصبح."},
  {en:"break down", ar:"يقسّم لمهام صغيرة", pos:"phrase", ex:"Break the project down into small steps.", exAr:"قسّم المشروع لخطوات صغيرة."}
 ],
 grammar:{
  title_en:"too / enough", title_ar:"too و enough",
  rule_ar:"too + صفة = أكتر من اللازم (سلبي): too tired, too expensive. enough = كفاية، وبييجي بعد الصفة: good enough، وقبل الاسم: enough time. صيغة: too ... to (too tired to study) و ... enough to (strong enough to carry it).",
  ex:[
   {en:"I'm too tired to study tonight.", ar:"أنا تعبان أوي عشان أذاكر الليلة."},
   {en:"This task is too difficult for me.", ar:"المهمة دي صعبة أوي عليّا."},
   {en:"I don't have enough time.", ar:"معنديش وقت كفاية."},
   {en:"The room is big enough for ten people.", ar:"الأوضة كبيرة كفاية لعشرة."}
  ],
  tip_ar:"الصفة قبل enough: good enough (مش enough good)."
 },
 mcq:[
  {q:"I'm ___ tired to study tonight.", opts:["too","enough","very"], a:0, why:"too + صفة + to."},
  {q:"I don't have ___ time.", opts:["enough","too","much"], a:0, why:"enough قبل الاسم."},
  {q:"The room is big ___ for ten people.", opts:["enough","too","more"], a:0, why:"صفة + enough."},
  {q:"My first ___ is my exams.", opts:["priority","prior","prioritise"], a:0, why:"priority = أولوية."},
  {q:"My phone ___ me while I study.", opts:["distracts","distract","distracting"], a:0, why:"phone = it، يبقى distracts."},
  {q:"I ___ better in the morning.", opts:["focus","focuses","focusing"], a:0, why:"I + فعل أساسي."}
 ],
 fill:[
  {q:"This bag is ___ (too / enough) heavy for me.", a:"too", why:"أكتر من اللازم: too heavy."},
  {q:"He is old ___ to drive.", a:"enough", why:"صفة + enough + to."}
 ],
 tr:[
  {ar:"أنا تعبان أوي عشان أذاكر.", a:"I'm too tired to study.", alt:["I am too tired to study."], why:"too + صفة + to."},
  {ar:"معنديش وقت كفاية.", a:"I don't have enough time.", alt:["I do not have enough time."], why:"enough قبل الاسم."},
  {ar:"أولويتي الأولى امتحاناتي.", a:"My first priority is my exams.", alt:["My main priority is my exams."], why:"priority = أولوية."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن تنظيم وقتك: بتذاكر إزاي، وإيه اللي بيلهيك، وإيه اللي هتغيّره.", hints:["I try to focus on ...","I get distracted when ...","Next week I'm going to ..."]}
},
{
 n:18, theme:{ar:"المشاعر والضغط", en:"Emotions & stress"},
 idiom:{en:"pull yourself together", ar:"لمّ نفسك واهدى", ex:"Pull yourself together, the interview is in ten minutes.", exAr:"لمّ نفسك، المقابلة بعد عشر دقايق."},
 words:[
  {en:"stressed", ar:"متوتر / تحت ضغط", pos:"adj", ex:"I'm stressed about the exams.", exAr:"أنا متوتر بسبب الامتحانات."},
  {en:"calm", ar:"هادي", pos:"adj", ex:"Stay calm and listen to the customer.", exAr:"خليك هادي واسمع العميل."},
  {en:"nervous", ar:"متوتر (قبل حاجة)", pos:"adj", ex:"I was nervous before the interview.", exAr:"كنت متوتر قبل المقابلة."},
  {en:"relieved", ar:"مرتاح (بعد قلق)", pos:"adj", ex:"I felt relieved after the exam.", exAr:"حسيت براحة بعد الامتحان."},
  {en:"frustrated", ar:"محبَط / متضايق", pos:"adj", ex:"He was frustrated with the system.", exAr:"كان محبط من السيستم."},
  {en:"pressure", ar:"ضغط", pos:"noun", ex:"I work well under pressure.", exAr:"بشتغل كويس تحت ضغط."},
  {en:"mood", ar:"مزاج", pos:"noun", ex:"I'm in a good mood today.", exAr:"مزاجي حلو النهاردة."},
  {en:"deal with", ar:"يتعامل مع", pos:"phrase", ex:"I deal with angry customers every day.", exAr:"بتعامل مع عملاء غاضبين كل يوم."},
  {en:"breathe", ar:"يتنفس", pos:"verb", ex:"Breathe slowly and count to ten.", exAr:"اتنفس بهدوء واعدّ لعشرة."},
  {en:"supportive", ar:"داعم", pos:"adj", ex:"My manager is very supportive.", exAr:"مديري داعم جداً."}
 ],
 grammar:{
  title_en:"Second conditional", title_ar:"الشرط التاني (لو خيالي)",
  rule_ar:"If + ماضي بسيط, would + فعل أساسي = موقف خيالي أو غير حقيقي في الحاضر: If I had more time, I would study more. ومينفعش would بعد if.",
  ex:[
   {en:"If I had more time, I would practise English every day.", ar:"لو كان عندي وقت أكتر، كنت هتمرن إنجليزي كل يوم."},
   {en:"If I were you, I would talk to the manager.", ar:"لو كنت مكانك، كنت هكلم المدير."},
   {en:"If he didn't work, he would study full time.", ar:"لو ماكانش بيشتغل، كان هيتفرغ للمذاكرة."},
   {en:"What would you do if you lost your job?", ar:"هتعمل إيه لو فقدت شغلك؟"}
  ],
  tip_ar:"مع I بنقول If I were (مش If I was) في الشرط التاني الرسمي."
 },
 mcq:[
  {q:"If I ___ more time, I would study more.", opts:["had","have","will have"], a:0, why:"الشرط التاني: if + ماضي بسيط."},
  {q:"If I were you, I ___ talk to the manager.", opts:["would","will","did"], a:0, why:"النتيجة: would + فعل."},
  {q:"I work well ___ pressure.", opts:["under","in","on"], a:0, why:"under pressure = تحت ضغط."},
  {q:"I'm ___ about the exams.", opts:["stressed","stress","stressing"], a:0, why:"صفة: stressed."},
  {q:"I felt ___ after the exam.", opts:["relieved","relief","relieving"], a:0, why:"إحساسك = relieved."},
  {q:"He was ___ with the system.", opts:["frustrated","frustrating","frustrate"], a:0, why:"إحساس الشخص = frustrated."}
 ],
 fill:[
  {q:"If I ___ (be) you, I would apologize.", a:"were", why:"If I were you."},
  {q:"If she had time, she ___ (help) you.", a:"would help", why:"النتيجة: would + فعل."}
 ],
 tr:[
  {ar:"لو كان عندي وقت أكتر، كنت هتمرن إنجليزي كل يوم.", a:"If I had more time, I would practise English every day.", alt:["If I had more time, I would practice English every day."], why:"شرط تاني: had / would practise."},
  {ar:"أنا متوتر بسبب الامتحانات.", a:"I'm stressed about the exams.", alt:["I am stressed about the exams."], why:"stressed about."},
  {ar:"بشتغل كويس تحت ضغط.", a:"I work well under pressure.", alt:["I work well when I'm under pressure."], why:"under pressure."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن حاجة بتضايقك وانت شغال، وبتتعامل معاها إزاي.", hints:["I get stressed when ...","I usually deal with it by ...","If I had more time, I would ..."]}
},
{
 n:19, theme:{ar:"الكورة والرياضة", en:"Sport & football"},
 idiom:{en:"call the shots", ar:"هو اللي بياخد القرار", ex:"The coach calls the shots in the team.", exAr:"المدرب هو اللي بياخد القرار في الفريق."},
 words:[
  {en:"match", ar:"ماتش / مباراة", pos:"noun", ex:"The match starts at 8 tonight.", exAr:"الماتش بيبدأ الساعة 8 بالليل."},
  {en:"score", ar:"يسجّل / النتيجة", pos:"verb/noun", ex:"He scored in the last minute.", exAr:"سجّل في الدقيقة الأخيرة."},
  {en:"team", ar:"فريق", pos:"noun", ex:"Our team won the cup.", exAr:"فريقنا كسب الكأس."},
  {en:"coach", ar:"مدرّب", pos:"noun", ex:"The coach changed the plan.", exAr:"المدرب غيّر الخطة."},
  {en:"fan", ar:"مشجع", pos:"noun", ex:"I'm a big fan of Al Ahly.", exAr:"أنا مشجع كبير للأهلي."},
  {en:"referee", ar:"حكم", pos:"noun", ex:"The referee gave a penalty.", exAr:"الحكم احتسب بلنتي."},
  {en:"goal", ar:"هدف / جون", pos:"noun", ex:"The second goal was amazing.", exAr:"الجون التاني كان رائع."},
  {en:"train", ar:"يتدرّب", pos:"verb", ex:"They train five days a week.", exAr:"بيتدربوا خمسة أيام في الأسبوع."},
  {en:"cheer", ar:"يشجّع بالهتاف", pos:"verb", ex:"The fans cheered loudly.", exAr:"المشجعين هتفوا بصوت عالي."},
  {en:"lose", ar:"يخسر", pos:"verb", ex:"We lost the match 2-1.", exAr:"خسرنا الماتش 2-1."}
 ],
 grammar:{
  title_en:"Past continuous vs past simple", title_ar:"الماضي المستمر والماضي البسيط",
  rule_ar:"الماضي المستمر (was/were + ing) لحاجة كانت شغالة في وقت معين، والماضي البسيط لحاجة قطعتها: I was watching the match when he called. كمان بنستخدم while مع المستمر: While I was studying, the lights went out.",
  ex:[
   {en:"I was watching the match when my friend called.", ar:"كنت بتفرج على الماتش لما صاحبي كلمني."},
   {en:"While they were training, it started to rain.", ar:"وهم بيتدربوا، الدنيا بدأت تمطر."},
   {en:"He scored while the goalkeeper was looking away.", ar:"سجّل والحارس بيبص في حتة تانية."},
   {en:"We were cheering when the referee stopped the game.", ar:"كنا بنهتف لما الحكم وقف الماتش."}
  ],
  tip_ar:"الحدث القصير اللي بيقطع = ماضي بسيط. الحدث الطويل في الخلفية = ماضي مستمر."
 },
 mcq:[
  {q:"I ___ the match when my friend called.", opts:["was watching","watched","am watching"], a:0, why:"حدث في الخلفية: was watching."},
  {q:"While they ___ , it started to rain.", opts:["were training","trained","train"], a:0, why:"while + ماضي مستمر."},
  {q:"He ___ in the last minute.", opts:["scored","was scoring","scores"], a:0, why:"حدث قصير في الماضي: scored."},
  {q:"The referee ___ a penalty.", opts:["gave","give","given"], a:0, why:"ماضي بسيط: gave."},
  {q:"I'm a big ___ of Al Ahly.", opts:["fan","fun","fans"], a:0, why:"fan = مشجع."},
  {q:"We ___ the match 2-1.", opts:["lost","lose","losing"], a:0, why:"ماضي: lost."}
 ],
 fill:[
  {q:"They ___ (train) when the coach arrived.", a:"were training", why:"حدث في الخلفية: were training."},
  {q:"The fans ___ (cheer) loudly after the goal.", a:"cheered", why:"حدث قصير: cheered."}
 ],
 tr:[
  {ar:"كنت بتفرج على الماتش لما صاحبي كلمني.", a:"I was watching the match when my friend called.", alt:["I was watching the match when my friend phoned me."], why:"was watching + called."},
  {ar:"فريقنا كسب الكأس.", a:"Our team won the cup.", alt:["Our team won the trophy."], why:"won = كسب."},
  {ar:"المشجعين هتفوا بصوت عالي.", a:"The fans cheered loudly.", alt:["The fans were cheering loudly."], why:"cheered loudly."}
 ],
 write:{prompt_ar:"احكي عن ماتش شفته: كنت بتعمل إيه، حصل إيه، وإيه النتيجة.", hints:["I was watching ... when ...","The referee ...","In the end, ..."]}
},
{
 n:20, theme:{ar:"المدينة والاتجاهات", en:"City & directions"},
 idiom:{en:"lose your way", ar:"تضيع الطريق", ex:"I lost my way in the new city.", exAr:"ضعت في المدينة الجديدة."},
 words:[
  {en:"corner", ar:"ناصية / ركن", pos:"noun", ex:"The pharmacy is on the corner.", exAr:"الصيدلية على الناصية."},
  {en:"opposite", ar:"مقابل", pos:"prep/adj", ex:"The bank is opposite the mosque.", exAr:"البنك مقابل الجامع."},
  {en:"next to", ar:"جنب", pos:"phrase", ex:"It's next to the supermarket.", exAr:"جنب السوبر ماركت."},
  {en:"roundabout", ar:"ميدان / دوّار", pos:"noun", ex:"Go straight at the roundabout.", exAr:"خد على طول عند الميدان."},
  {en:"traffic lights", ar:"إشارة المرور", pos:"noun", ex:"Turn left after the traffic lights.", exAr:"خد شمال بعد الإشارة."},
  {en:"cross", ar:"يعدّي / يعبر", pos:"verb", ex:"Cross the street carefully.", exAr:"عدّي الشارع بحرص."},
  {en:"nearby", ar:"قريب", pos:"adj/adv", ex:"There is a pharmacy nearby.", exAr:"فيه صيدلية قريبة."},
  {en:"district", ar:"منطقة / حي", pos:"noun", ex:"I live in a quiet district.", exAr:"ساكن في حي هادي."},
  {en:"distance", ar:"مسافة", pos:"noun", ex:"The distance is about two kilometres.", exAr:"المسافة حوالي كيلومترين."},
  {en:"get lost", ar:"يتوه", pos:"phrase", ex:"Don't worry, you won't get lost.", exAr:"متقلقش، مش هتتوه."}
 ],
 grammar:{
  title_en:"Prepositions of place & movement", title_ar:"حروف المكان والحركة",
  rule_ar:"المكان: in (داخل), on (على/في شارع), at (نقطة محددة), next to, between, opposite, behind, in front of, near. الحركة: to, into, from, across, along, past, through. خد بالك: on Monday, in the morning, at night.",
  ex:[
   {en:"The pharmacy is on Tahrir Street.", ar:"الصيدلية في شارع التحرير."},
   {en:"I'll meet you at the bus stop.", ar:"هقابلك عند محطة الأتوبيس."},
   {en:"Walk along this street, then turn right.", ar:"امشي في الشارع ده، وبعدين خد يمين."},
   {en:"The bank is between the café and the school.", ar:"البنك بين الكافيه والمدرسة."}
  ],
  tip_ar:"in the morning / on Monday / at night. دي تركيبات ثابتة لازم تحفظها."
 },
 mcq:[
  {q:"The pharmacy is ___ Tahrir Street.", opts:["on","in","at"], a:0, why:"مع الشوارع: on."},
  {q:"I'll meet you ___ the bus stop.", opts:["at","on","in"], a:0, why:"نقطة محددة: at."},
  {q:"Walk ___ this street and turn right.", opts:["along","across","through"], a:0, why:"along = على طول الشارع."},
  {q:"The bank is ___ the café and the school.", opts:["between","opposite","next"], a:0, why:"between ... and."},
  {q:"There is a pharmacy ___.", opts:["nearby","near by","nearly"], a:0, why:"nearby = قريب."},
  {q:"I live in a quiet ___.", opts:["district","districts","distinct"], a:0, why:"district = حي."}
 ],
 fill:[
  {q:"The shop is ___ the corner.", a:"on", why:"on the corner = على الناصية."},
  {q:"Turn left ___ the traffic lights.", a:"after", why:"after = بعد."}
 ],
 tr:[
  {ar:"الصيدلية على الناصية.", a:"The pharmacy is on the corner.", alt:["The pharmacy is at the corner."], why:"on the corner."},
  {ar:"البنك مقابل الجامع.", a:"The bank is opposite the mosque.", alt:["The bank is across from the mosque."], why:"opposite = مقابل."},
  {ar:"فيه صيدلية قريبة من هنا.", a:"There is a pharmacy nearby.", alt:["There's a pharmacy near here."], why:"nearby."}
 ],
 write:{prompt_ar:"اكتب اتجاهات لحد: من بيتك للصيدلية إزاي يروح، استخدم turn left / opposite / next to.", hints:["Go straight ...","Turn right at ...","It's opposite ..."]}
}
);
window.DAYS.push(
{
 n:21, theme:{ar:"وصف الناس", en:"Describing people"},
 idiom:{en:"a people person", ar:"شخص بيحب التعامل مع الناس", ex:"For a call center job, you need to be a people person.", exAr:"لوظيفة كول سنتر، لازم تكون شخص بيحب التعامل مع الناس."},
 words:[
  {en:"generous", ar:"كريم", pos:"adj", ex:"My uncle is very generous.", exAr:"عمي كريم جداً."},
  {en:"shy", ar:"خجول", pos:"adj", ex:"He is shy with new people.", exAr:"هو خجول مع الناس الجديدة."},
  {en:"hardworking", ar:"مجتهد", pos:"adj", ex:"She is a hardworking student.", exAr:"هي طالبة مجتهدة."},
  {en:"reliable", ar:"موثوق / بيعتمد عليه", pos:"adj", ex:"I need a reliable colleague on my shift.", exAr:"محتاج زميل بيعتمد عليه في ورديتي."},
  {en:"sense of humour", ar:"حس فكاهي", pos:"phrase", ex:"He has a great sense of humour.", exAr:"عنده حس فكاهي حلو."},
  {en:"appearance", ar:"المظهر", pos:"noun", ex:"Appearance matters in an interview.", exAr:"المظهر مهم في المقابلة."},
  {en:"similar", ar:"مشابه", pos:"adj", ex:"We have similar personalities.", exAr:"شخصياتنا متشابهة."},
  {en:"personality", ar:"شخصية", pos:"noun", ex:"He has a strong personality.", exAr:"عنده شخصية قوية."},
  {en:"polite", ar:"مؤدب", pos:"adj", ex:"Always be polite on the phone.", exAr:"خليك مؤدب دايماً على التليفون."},
  {en:"confident", ar:"واثق", pos:"adj", ex:"She sounds confident when she speaks.", exAr:"صوتها واثق لما بتتكلم."}
 ],
 grammar:{
  title_en:"Adjective order + look like / be like", title_ar:"ترتيب الصفات و look like / be like",
  rule_ar:"ترتيب الصفات: رأي + حجم + عمر + لون + أصل: a nice small old brown table. What does he look like? = شكله إيه؟ What is he like? = شخصيته إيه؟ He looks like his father = بيشبه أبوه.",
  ex:[
   {en:"She is a friendly young Egyptian woman.", ar:"هي بنت مصرية شابة ودودة."},
   {en:"What is he like? He is very funny.", ar:"شخصيته إيه؟ هو مضحك جداً."},
   {en:"What does she look like? She is tall with long hair.", ar:"شكلها إيه؟ طويلة وشعرها طويل."},
   {en:"He looks like his brother.", ar:"هو بيشبه أخوه."}
  ],
  tip_ar:"What is he like? مش معناها شكله، دي عن الشخصية. الشكل: What does he look like?"
 },
 mcq:[
  {q:"She is a ___ woman.", opts:["friendly young Egyptian","young friendly Egyptian","Egyptian friendly young"], a:0, why:"الترتيب: رأي + عمر + أصل."},
  {q:"What ___ he look like?", opts:["does","is","do"], a:0, why:"look like للسؤال عن الشكل: does he look like."},
  {q:"What is she ___? She is very kind.", opts:["like","look","looks"], a:0, why:"be like = الشخصية."},
  {q:"He ___ his brother.", opts:["looks like","looks","is look like"], a:0, why:"looks like = بيشبه."},
  {q:"He has a great sense of ___.", opts:["humour","humorist","humourous"], a:0, why:"sense of humour."},
  {q:"I need a ___ colleague on my shift.", opts:["reliable","rely","reliably"], a:0, why:"صفة: reliable."}
 ],
 fill:[
  {q:"What ___ he like? He's very quiet.", a:"is", why:"be like للشخصية: What is he like?"},
  {q:"She ___ like her mother.", a:"looks", why:"looks like = بتشبه."}
 ],
 tr:[
  {ar:"هو شخص بيحب التعامل مع الناس.", a:"He is a people person.", alt:["He's a people person."], why:"people person = بيحب الناس."},
  {ar:"شخصيته إيه؟", a:"What is he like?", alt:["What's he like?"], why:"be like للشخصية."},
  {ar:"عنده حس فكاهي حلو.", a:"He has a great sense of humour.", alt:["He has a good sense of humor."], why:"sense of humour."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل توصف حد بتحبه: شكله وشخصيته ومميزاته.", hints:["He is a ... person.","He looks ...","What I like about him is ..."]}
},
{
 n:22, theme:{ar:"الاجتماعات والشغل الجماعي", en:"Meetings & teamwork"},
 idiom:{en:"get the ball rolling", ar:"يبدأ الموضوع ويحرّكه", ex:"Let's get the ball rolling with the first item.", exAr:"خلينا نبدأ بأول نقطة."},
 words:[
  {en:"agenda", ar:"جدول أعمال", pos:"noun", ex:"The agenda has five points.", exAr:"جدول الأعمال فيه خمس نقط."},
  {en:"discuss", ar:"يناقش", pos:"verb", ex:"We discussed the new prices.", exAr:"ناقشنا الأسعار الجديدة."},
  {en:"suggest", ar:"يقترح", pos:"verb", ex:"I suggest we meet on Sunday.", exAr:"أقترح نتقابل يوم الحد."},
  {en:"agree", ar:"يوافق", pos:"verb", ex:"Everyone agreed with the plan.", exAr:"الكل وافق على الخطة."},
  {en:"decision", ar:"قرار", pos:"noun", ex:"We made a decision quickly.", exAr:"خدنا قرار بسرعة."},
  {en:"in charge of", ar:"مسؤول عن", pos:"phrase", ex:"She is in charge of the night team.", exAr:"هي مسؤولة عن فريق الليل."},
  {en:"contribute", ar:"يساهم", pos:"verb", ex:"Everyone contributed an idea.", exAr:"كل واحد ساهم بفكرة."},
  {en:"update", ar:"تحديث / يحدّث", pos:"noun/verb", ex:"Can you give me a quick update?", exAr:"ممكن تديني تحديث سريع؟"},
  {en:"meeting", ar:"اجتماع", pos:"noun", ex:"The meeting starts at 10.", exAr:"الاجتماع بيبدأ الساعة 10."},
  {en:"on time", ar:"في الميعاد", pos:"phrase", ex:"Please arrive on time for the meeting.", exAr:"من فضلك اجي في الميعاد للاجتماع."}
 ],
 grammar:{
  title_en:"Gerunds vs infinitives", title_ar:"المصدر بـ ing و to",
  rule_ar:"أفعال بيجي بعدها ing: enjoy, finish, avoid, suggest, mind, keep: I enjoy working. أفعال بيجي بعدها to: want, need, decide, hope, plan, agree, promise: I decided to study. وبعضها الاتنين بنفس المعنى: like, start, begin.",
  ex:[
   {en:"I enjoy working with people.", ar:"أنا بستمتع بالشغل مع الناس."},
   {en:"We decided to change the plan.", ar:"قررنا نغيّر الخطة."},
   {en:"I suggest meeting at 10.", ar:"أقترح نتقابل الساعة 10."},
   {en:"She avoided answering the question.", ar:"تجنّبت تجاوب على السؤال."}
  ],
  tip_ar:"بعد suggest بنستخدم ing: I suggest meeting، مش I suggest to meet."
 },
 mcq:[
  {q:"I enjoy ___ with people.", opts:["working","to work","work"], a:0, why:"enjoy + ing."},
  {q:"We decided ___ the plan.", opts:["to change","changing","change"], a:0, why:"decide + to."},
  {q:"I suggest ___ at 10.", opts:["meeting","to meet","meet"], a:0, why:"suggest + ing."},
  {q:"She is ___ charge of the night team.", opts:["in","on","at"], a:0, why:"in charge of."},
  {q:"Everyone ___ with the plan.", opts:["agreed","agree","agreeing"], a:0, why:"ماضي: agreed."},
  {q:"Can you give me a quick ___?", opts:["update","updated","updating"], a:0, why:"اسم: update."}
 ],
 fill:[
  {q:"I need ___ (send) this email today.", a:"to send", why:"need + to."},
  {q:"He finished ___ (write) the report.", a:"writing", why:"finish + ing."}
 ],
 tr:[
  {ar:"أقترح نتقابل يوم الحد.", a:"I suggest meeting on Sunday.", alt:["I suggest that we meet on Sunday."], why:"suggest + ing."},
  {ar:"هي مسؤولة عن فريق الليل.", a:"She is in charge of the night team.", alt:["She's in charge of the night team."], why:"in charge of."},
  {ar:"خدنا قرار بسرعة.", a:"We made a decision quickly.", alt:["We took a decision quickly."], why:"make a decision."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن اجتماع في شغلك: ناقشتوا إيه، مين كان مسؤول، وإيه القرار.", hints:["We had a meeting about ...","I suggested ...","In the end, we decided to ..."]}
},
{
 n:23, theme:{ar:"الأرقام والأسعار", en:"Numbers & prices"},
 idiom:{en:"in the black", ar:"في مكسب (مش خسران)", ex:"The shop was in the black last month.", exAr:"المحل كان في مكسب الشهر اللي فات."},
 words:[
  {en:"total", ar:"الإجمالي", pos:"noun/adj", ex:"The total is 250 pounds.", exAr:"الإجمالي 250 جنيه."},
  {en:"roughly", ar:"تقريباً", pos:"adv", ex:"It costs roughly 100 pounds.", exAr:"تكلفته حوالي 100 جنيه."},
  {en:"exactly", ar:"بالظبط", pos:"adv", ex:"It's exactly 99 pounds.", exAr:"بالظبط 99 جنيه."},
  {en:"half", ar:"نص", pos:"noun", ex:"I paid half of the price.", exAr:"دفعت نص السعر."},
  {en:"double", ar:"ضعف / مضاعف", pos:"adj/verb", ex:"The price is double now.", exAr:"السعر بقى الضعف دلوقتي."},
  {en:"average", ar:"متوسط", pos:"noun/adj", ex:"The average price is 60 pounds.", exAr:"متوسط السعر 60 جنيه."},
  {en:"increase", ar:"يزيد", pos:"verb/noun", ex:"Prices increased by 10%.", exAr:"الأسعار زادت 10%."},
  {en:"decrease", ar:"يقل", pos:"verb/noun", ex:"Sales decreased last month.", exAr:"المبيعات قلت الشهر اللي فات."},
  {en:"percentage", ar:"نسبة مئوية", pos:"noun", ex:"What percentage of customers pay cash?", exAr:"كام في المية من العملاء بيدفعوا كاش؟"},
  {en:"fee", ar:"رسم / عمولة", pos:"noun", ex:"There is a small delivery fee.", exAr:"فيه رسم توصيل صغير."}
 ],
 grammar:{
  title_en:"Articles: a / an / the", title_ar:"أدوات التعريف a / an / the",
  rule_ar:"a/an لأول مرة وللأشياء العامة (a customer = أي عميل). the للحاجة المعروفة أو المحددة (the customer who called). مفيش a/the قبل الجمع العام أو غير المعدود: I like customers، مش I like the customers (لو مش محددين).",
  ex:[
   {en:"A customer called about a refund.", ar:"عميل كلم عن استرجاع."},
   {en:"The customer who called was angry.", ar:"العميل اللي كلم كان غاضب."},
   {en:"The price increased by 10%.", ar:"السعر زاد 10%."},
   {en:"I need information about the fee.", ar:"محتاج معلومات عن الرسم."}
  ],
  tip_ar:"الأسعار والمواقف المحددة بتاخد the: the price, the total, the fee."
 },
 mcq:[
  {q:"___ customer called about a refund.", opts:["A","The","Some"], a:0, why:"أول ذكر وغير محدد: A customer."},
  {q:"___ customer who called was angry.", opts:["The","A","An"], a:0, why:"محدد بجملة وصل: The customer."},
  {q:"The price increased ___ 10%.", opts:["by","in","of"], a:0, why:"increase by 10%."},
  {q:"There is a small delivery ___.", opts:["fee","fees","feed"], a:0, why:"fee = رسم."},
  {q:"The ___ price is 60 pounds.", opts:["average","averaged","averaging"], a:0, why:"صفة: average."},
  {q:"Sales ___ last month.", opts:["decreased","decrease","decreasing"], a:0, why:"ماضي: decreased."}
 ],
 fill:[
  {q:"I need ___ information about the fee.", a:"some", why:"information غير معدود ومش محدد: some (أو مفيش أداة)."},
  {q:"___ total is 250 pounds.", a:"The", why:"محدد: The total."}
 ],
 tr:[
  {ar:"الإجمالي 250 جنيه.", a:"The total is 250 pounds.", alt:["The total is two hundred and fifty pounds."], why:"the total."},
  {ar:"الأسعار زادت 10%.", a:"Prices increased by 10%.", alt:["The prices increased by ten percent."], why:"increase by."},
  {ar:"فيه رسم توصيل صغير.", a:"There is a small delivery fee.", alt:["There's a small delivery fee."], why:"fee = رسم."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل بأرقام: أسعار، متوسط، ونسبة زيادة.", hints:["The total is ...","The average price is ...","Prices increased by ..."]}
},
{
 n:24, theme:{ar:"الإيميل والإنجليزي المكتوب", en:"Emails & written English"},
 idiom:{en:"keep me posted", ar:"خلّيني على علم / بلّغني", ex:"Keep me posted about the delivery.", exAr:"بلّغني بأي جديد في التوصيل."},
 words:[
  {en:"attach", ar:"يرفق", pos:"verb", ex:"I attached the invoice to the email.", exAr:"أرفقت الفاتورة بالإيميل."},
  {en:"regarding", ar:"بخصوص", pos:"prep", ex:"I'm writing regarding my order.", exAr:"بكتب بخصوص الأوردر بتاعي."},
  {en:"reply", ar:"يرد", pos:"verb/noun", ex:"Please reply before Friday.", exAr:"من فضلك رد قبل الجمعة."},
  {en:"confirm", ar:"يؤكد", pos:"verb", ex:"Please confirm the delivery date.", exAr:"من فضلك أكّد ميعاد التوصيل."},
  {en:"request", ar:"طلب / يطلب", pos:"noun/verb", ex:"I sent a request for a refund.", exAr:"بعتت طلب استرجاع."},
  {en:"notify", ar:"يبلّغ", pos:"verb", ex:"We will notify you by email.", exAr:"هنبلغك بالإيميل."},
  {en:"subject", ar:"موضوع الرسالة", pos:"noun", ex:"Write a clear subject line.", exAr:"اكتب عنوان واضح للرسالة."},
  {en:"signature", ar:"توقيع", pos:"noun", ex:"Add your signature at the end.", exAr:"ضيف توقيعك في الآخر."},
  {en:"formal", ar:"رسمي", pos:"adj", ex:"Use formal English in work emails.", exAr:"استخدم إنجليزي رسمي في إيميلات الشغل."},
  {en:"follow-up", ar:"متابعة", pos:"noun", ex:"I sent a follow-up email.", exAr:"بعتت إيميل متابعة."}
 ],
 grammar:{
  title_en:"Linking words: however, therefore, also", title_ar:"أدوات الربط",
  rule_ar:"also = كمان (إضافة). however = لكن (تعارض، وبييجي في بداية جملة جديدة). therefore = عشان كده (نتيجة). in addition = بالإضافة. on the other hand = من ناحية تانية. because = لأن. although = على الرغم من إن.",
  ex:[
   {en:"The order was late. However, the customer was patient.", ar:"الأوردر كان متأخر. لكن العميل كان صبور."},
   {en:"The item was damaged. Therefore, we sent a new one.", ar:"الحاجة كانت تالفة. عشان كده بعتنا واحدة جديدة."},
   {en:"Please confirm the date. Also, send your address.", ar:"أكّد التاريخ. وكمان ابعت عنوانك."},
   {en:"Although it was late, he answered the call.", ar:"على الرغم من إنه كان متأخر، رد على المكالمة."}
  ],
  tip_ar:"however مش زي but في نفس الجملة: متقولش ... however the customer ... من غير نقطة قبلها."
 },
 mcq:[
  {q:"The order was late. ___, the customer was patient.", opts:["However","Therefore","Also"], a:0, why:"تعارض: However."},
  {q:"The item was damaged. ___, we sent a new one.", opts:["Therefore","However","Although"], a:0, why:"نتيجة: Therefore."},
  {q:"Please confirm the date. ___, send your address.", opts:["Also","However","Therefore"], a:0, why:"إضافة: Also."},
  {q:"___ it was late, he answered the call.", opts:["Although","However","Therefore"], a:0, why:"Although + جملة = على الرغم من."},
  {q:"I'm writing ___ my order.", opts:["regarding","regard","regards to"], a:0, why:"regarding = بخصوص."},
  {q:"I ___ the invoice to the email.", opts:["attached","attach to","attaching"], a:0, why:"ماضي: attached."}
 ],
 fill:[
  {q:"Please ___ (confirm) the delivery date.", a:"confirm", why:"بعد please الفعل الأساسي."},
  {q:"We will ___ (notify) you by email.", a:"notify", why:"بعد will الفعل الأساسي."}
 ],
 tr:[
  {ar:"بكتب بخصوص الأوردر بتاعي.", a:"I'm writing regarding my order.", alt:["I am writing regarding my order.","I am writing about my order."], why:"regarding = بخصوص."},
  {ar:"من فضلك أكّد ميعاد التوصيل.", a:"Please confirm the delivery date.", alt:["Please confirm the delivery time."], why:"confirm = يؤكد."},
  {ar:"هنبلغك بالإيميل.", a:"We will notify you by email.", alt:["We'll notify you by email."], why:"notify by email."}
 ],
 write:{prompt_ar:"اكتب إيميل شغل قصير: بخصوص أوردر متأخر، عايز تعرف إمتى هيوصل.", hints:["Dear Sir/Madam,","I am writing regarding ...","Could you please confirm ...","Best regards,"]}
},
{
 n:25, theme:{ar:"الخبرات والحكايات", en:"Past experiences & stories"},
 idiom:{en:"long story short", ar:"باختصار", ex:"Long story short, we found the keys under the seat.", exAr:"باختصار، لقينا المفاتيح تحت الكرسي."},
 words:[
  {en:"realize", ar:"يدرك / يلاحظ", pos:"verb", ex:"I realized I had left my keys at home.", exAr:"لاحظت إني سايب مفاتيحي في البيت."},
  {en:"happen", ar:"يحصل", pos:"verb", ex:"What happened yesterday?", exAr:"حصل إيه امبارح؟"},
  {en:"suddenly", ar:"فجأة", pos:"adv", ex:"Suddenly, the lights went out.", exAr:"فجأة، النور قطع."},
  {en:"adventure", ar:"مغامرة", pos:"noun", ex:"The trip was a real adventure.", exAr:"الرحلة كانت مغامرة حقيقية."},
  {en:"mistake", ar:"غلطة", pos:"noun", ex:"I made a mistake in the order.", exAr:"عملت غلطة في الأوردر."},
  {en:"luckily", ar:"لحسن الحظ", pos:"adv", ex:"Luckily, nobody was hurt.", exAr:"لحسن الحظ، محدش اتأذى."},
  {en:"memory", ar:"ذكرى", pos:"noun", ex:"I have good memories of that summer.", exAr:"عندي ذكريات حلوة عن الصيف ده."},
  {en:"in the end", ar:"في الآخر", pos:"phrase", ex:"In the end, everything was fine.", exAr:"في الآخر، كل حاجة بقت تمام."},
  {en:"turn out", ar:"يطلع (النتيجة)", pos:"phrase", ex:"It turned out to be a small problem.", exAr:"طلع إنها مشكلة صغيرة."},
  {en:"remind", ar:"يفكّر", pos:"verb", ex:"That song reminds me of school.", exAr:"الأغنية دي بتفكرني بالمدرسة."}
 ],
 grammar:{
  title_en:"Past perfect", title_ar:"الماضي التام",
  rule_ar:"had + التصريف الثالث = حاجة حصلت قبل حاجة تانية في الماضي: When I arrived, the train had left. (= القطر مشي قبل ما أوصل). بنستخدمه كتير مع before, after, when, already.",
  ex:[
   {en:"When I arrived, the train had left.", ar:"لما وصلت، القطر كان مشي خلاص."},
   {en:"I had forgotten my keys, so I went back.", ar:"كنت نسيت مفاتيحي، فرجعت."},
   {en:"She had finished the report before the meeting.", ar:"كانت خلصت التقرير قبل الاجتماع."},
   {en:"After he had eaten, he went out.", ar:"بعد ما أكل، خرج."}
  ],
  tip_ar:"الأقدم = had + تصريف تالت. الأحدث = ماضي بسيط. الترتيب في الجملة مش مهم، الزمن هو اللي بيحدد."
 },
 mcq:[
  {q:"When I arrived, the train ___.", opts:["had left","left","has left"], a:0, why:"القطر مشي قبل الوصول: had left."},
  {q:"I had forgotten my keys, so I ___ back.", opts:["went","had gone","go"], a:0, why:"الحدث الأحدث = ماضي بسيط went."},
  {q:"She had finished the report ___ the meeting.", opts:["before","after","since"], a:0, why:"before + الحدث المتأخر."},
  {q:"I ___ I had left my keys at home.", opts:["realized","realize","realizing"], a:0, why:"ماضي: realized."},
  {q:"___, the lights went out.", opts:["Suddenly","Sudden","Suddenness"], a:0, why:"ظرف: Suddenly."},
  {q:"I made a ___ in the order.", opts:["mistake","mistakes","mistaken"], a:0, why:"a mistake."}
 ],
 fill:[
  {q:"He ___ (already/finish) when I called.", a:"had already finished", why:"ماضي تام: had already finished."},
  {q:"I ___ (not/see) the film before that night.", a:"hadn't seen", alt:["had not seen"], why:"ماضي تام منفي."}
 ],
 tr:[
  {ar:"لما وصلت، القطر كان مشي خلاص.", a:"When I arrived, the train had left.", alt:["The train had left when I arrived."], why:"had left للحدث الأقدم."},
  {ar:"باختصار، لقينا المفاتيح.", a:"Long story short, we found the keys.", alt:["To cut a long story short, we found the keys."], why:"long story short = باختصار."},
  {ar:"لحسن الحظ، محدش اتأذى.", a:"Luckily, nobody was hurt.", alt:["Luckily, no one was hurt."], why:"luckily + nobody was hurt."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن موقف حصل لك: كنت بتعمل إيه، حصل إيه الأول، وإيه النتيجة.", hints:["I was ... when ...","I had ... before ...","In the end, ..."]}
}
);
window.DAYS.push(
{
 n:26, theme:{ar:"الطموح والأهداف", en:"Dreams & goals"},
 idiom:{en:"the sky is the limit", ar:"مفيش حدود لطموحك", ex:"Work hard and remember: the sky is the limit.", exAr:"اشتغل بجد وافتكر: مفيش حدود لطموحك."},
 words:[
  {en:"goal", ar:"هدف", pos:"noun", ex:"My goal is to reach B2 this year.", exAr:"هدفي إني أوصل B2 السنة دي."},
  {en:"achieve", ar:"يحقق", pos:"verb", ex:"I want to achieve my goals step by step.", exAr:"عايز أحقق أهدافي خطوة بخطوة."},
  {en:"ambition", ar:"طموح", pos:"noun", ex:"Her ambition is to work abroad.", exAr:"طموحها إنها تشتغل برة."},
  {en:"succeed", ar:"ينجح", pos:"verb", ex:"He succeeded after many tries.", exAr:"نجح بعد محاولات كتير."},
  {en:"opportunity", ar:"فرصة", pos:"noun", ex:"This job is a great opportunity.", exAr:"الوظيفة دي فرصة عظيمة."},
  {en:"challenge", ar:"تحدي", pos:"noun", ex:"Speaking English is my biggest challenge.", exAr:"الكلام بالإنجليزي أكبر تحدي عندي."},
  {en:"eventually", ar:"في النهاية (بعد وقت)", pos:"adv", ex:"Eventually, I found a better job.", exAr:"في النهاية لقيت شغل أحسن."},
  {en:"step by step", ar:"خطوة بخطوة", pos:"phrase", ex:"Learn it step by step.", exAr:"اتعلمه خطوة بخطوة."},
  {en:"determined", ar:"مصمم / عنده إصرار", pos:"adj", ex:"She is determined to finish her studies.", exAr:"هي مصممة تخلص دراستها."},
  {en:"dream", ar:"حلم / يحلم", pos:"noun/verb", ex:"My dream is to open my own pharmacy.", exAr:"حلمي إني أفتح صيدلية بتاعتي."}
 ],
 grammar:{
  title_en:"wish + past simple, hope", title_ar:"wish و hope",
  rule_ar:"wish + ماضي بسيط = أتمنى حاجة مختلفة دلوقتي (غير حقيقية): I wish I had more time. hope + مضارع = أتمنى حاجة ممكن تحصل: I hope I pass the exam. wish + had + تصريف تالت = أتمنى إني كنت عملت حاجة (ندم).",
  ex:[
   {en:"I wish I spoke English fluently.", ar:"أتمنى أكون بتكلم إنجليزي بطلاقة (مش بتكلم دلوقتي)."},
   {en:"I hope I get the job.", ar:"أتمنى أخذ الوظيفة (ممكن تحصل)."},
   {en:"I wish I had studied harder.", ar:"أتمنى إني كنت ذاكرت أكتر."},
   {en:"I hope you feel better soon.", ar:"أتمنى تحس بأحسن قريب."}
  ],
  tip_ar:"wish عن حاجة مستحيلة أو غير حقيقية دلوقتي، hope عن حاجة ممكنة."
 },
 mcq:[
  {q:"I wish I ___ English fluently.", opts:["spoke","speak","will speak"], a:0, why:"wish + ماضي بسيط."},
  {q:"I hope I ___ the job.", opts:["get","got","would get"], a:0, why:"hope + مضارع لحاجة ممكنة."},
  {q:"I wish I ___ harder before the exam.", opts:["had studied","studied","study"], a:0, why:"ندم على الماضي: had studied."},
  {q:"___ , I found a better job.", opts:["Eventually","Eventual","Event"], a:0, why:"ظرف: Eventually."},
  {q:"This job is a great ___.", opts:["opportunity","opportune","opportunities"], a:0, why:"a great opportunity."},
  {q:"She is ___ to finish her studies.", opts:["determined","determine","determination"], a:0, why:"صفة: determined."}
 ],
 fill:[
  {q:"I ___ (wish) I had more free time.", a:"wish", why:"wish + ماضي بسيط للتخيل."},
  {q:"I hope she ___ (come) tomorrow.", a:"comes", alt:["will come"], why:"hope + مضارع/مستقبل."}
 ],
 tr:[
  {ar:"هدفي إني أوصل B2 السنة دي.", a:"My goal is to reach B2 this year.", alt:["My goal is to get to B2 this year."], why:"goal is to + فعل."},
  {ar:"الوظيفة دي فرصة عظيمة.", a:"This job is a great opportunity.", alt:["This job is a big opportunity."], why:"opportunity = فرصة."},
  {ar:"أتمنى أكون بتكلم إنجليزي بطلاقة.", a:"I wish I spoke English fluently.", alt:["I wish I could speak English fluently."], why:"wish + ماضي بسيط."}
 ],
 write:{prompt_ar:"اكتب 3-4 جمل عن أهدافك: هدفك السنة دي، إيه أصعب تحدي، وهتعمله إزاي.", hints:["My goal is to ...","My biggest challenge is ...","I hope that ..."]}
},
{
 n:27, theme:{ar:"النصيحة", en:"Giving advice"},
 idiom:{en:"take it easy", ar:"خد الأمور بهدوء / ارتاح", ex:"Take it easy, you have plenty of time.", exAr:"خدها بهدوء، معاك وقت كتير."},
 words:[
  {en:"advise", ar:"ينصح", pos:"verb", ex:"I advise you to practise every day.", exAr:"بنصحك تتمرن كل يوم."},
  {en:"recommend", ar:"يوصي / يقترح", pos:"verb", ex:"I recommend this app.", exAr:"بوصي بالتطبيق ده."},
  {en:"regret", ar:"يندم", pos:"verb/noun", ex:"I regret not studying earlier.", exAr:"بندم إني مذاكرتش من بدري."},
  {en:"instead", ar:"بدل من كده", pos:"adv", ex:"Instead of coffee, drink water.", exAr:"بدل القهوة، اشرب مياه."},
  {en:"avoid", ar:"يتجنّب", pos:"verb", ex:"Avoid using your phone at night.", exAr:"تجنّب تستخدم موبايلك بالليل."},
  {en:"careful", ar:"حريص / حذر", pos:"adj", ex:"Be careful with that medicine.", exAr:"خلي بالك من الدوا ده."},
  {en:"risk", ar:"خطر / مخاطرة", pos:"noun", ex:"There is a risk of losing customers.", exAr:"فيه خطر إننا نخسر عملاء."},
  {en:"consider", ar:"يفكر في / يعتبر", pos:"verb", ex:"You should consider a night shift.", exAr:"لازم تفكر في وردية ليل."},
  {en:"worth", ar:"يستحق", pos:"adj", ex:"It's worth trying.", exAr:"يستحق المحاولة."},
  {en:"in my opinion", ar:"في رأيي", pos:"phrase", ex:"In my opinion, you should start today.", exAr:"في رأيي، لازم تبدأ النهاردة."}
 ],
 grammar:{
  title_en:"should have / could have (past regrets)", title_ar:"كان المفروض (ندم على الماضي)",
  rule_ar:"should have + تصريف تالت = كان المفروض تعمل كذا (ومعملتهاش). shouldn't have = كان المفروض متعملش. could have = كان ممكن تعملها. all of them عن الماضي.",
  ex:[
   {en:"I should have studied more.", ar:"كان المفروض أذاكر أكتر."},
   {en:"You shouldn't have told him.", ar:"كان المفروض متقولش له."},
   {en:"I could have finished it yesterday.", ar:"كان ممكن أخلصه امبارح."},
   {en:"We should have booked earlier.", ar:"كان المفروض نحجز من بدري."}
  ],
  tip_ar:"should have went غلط. الصح should have gone (تصريف تالت)."
 },
 mcq:[
  {q:"I should ___ studied more.", opts:["have","has","had"], a:0, why:"should have + تصريف تالت."},
  {q:"You shouldn't have ___ him.", opts:["told","tell","telling"], a:0, why:"تصريف تالت: told."},
  {q:"I could have ___ it yesterday.", opts:["finished","finish","finishing"], a:0, why:"could have + تصريف تالت."},
  {q:"I advise you ___ practise every day.", opts:["to","for","that"], a:0, why:"advise someone to do."},
  {q:"___ of coffee, drink water.", opts:["Instead","In spite","Rather"], a:0, why:"Instead of."},
  {q:"It's worth ___.", opts:["trying","to try","try"], a:0, why:"worth + ing."}
 ],
 fill:[
  {q:"I should ___ (tell) him the truth.", a:"have told", why:"should have told."},
  {q:"You should ___ (avoid) sugar at night.", a:"avoid", why:"بعد should الفعل الأساسي."}
 ],
 tr:[
  {ar:"كان المفروض أذاكر أكتر.", a:"I should have studied more.", alt:["I should've studied more."], why:"should have + تصريف تالت."},
  {ar:"بنصحك تتمرن كل يوم.", a:"I advise you to practise every day.", alt:["I advise you to practice every day."], why:"advise someone to."},
  {ar:"في رأيي، لازم تبدأ النهاردة.", a:"In my opinion, you should start today.", alt:["In my opinion, you have to start today."], why:"in my opinion + should."}
 ],
 write:{prompt_ar:"اكتب نصيحة لصاحبك اللي عايز يحسّن إنجليزيه: 3 نصائح عملية، واستخدم should و avoid.", hints:["You should ...","Try to avoid ...","It's worth ..."]}
},
{
 n:28, theme:{ar:"المقارنة بين الاختيارات", en:"Comparing options"},
 idiom:{en:"weigh the pros and cons", ar:"يوازن بين المميزات والعيوب", ex:"Weigh the pros and cons before you decide.", exAr:"وازن بين المميزات والعيوب قبل ما تقرر."},
 words:[
  {en:"option", ar:"خيار", pos:"noun", ex:"There are two options for you.", exAr:"فيه اختيارين قدامك."},
  {en:"advantage", ar:"ميزة", pos:"noun", ex:"The main advantage is the salary.", exAr:"أهم ميزة هي الراتب."},
  {en:"disadvantage", ar:"عيب", pos:"noun", ex:"The disadvantage is the long commute.", exAr:"العيب هو المواصلات الطويلة."},
  {en:"value", ar:"قيمة / قيمة مقابل السعر", pos:"noun", ex:"This one gives better value.", exAr:"ده بيدي قيمة أحسن."},
  {en:"quality", ar:"جودة", pos:"noun", ex:"The quality is much better.", exAr:"الجودة أحسن بكتير."},
  {en:"service", ar:"خدمة", pos:"noun", ex:"The service in that shop is slow.", exAr:"الخدمة في المحل ده بطيئة."},
  {en:"compare", ar:"يقارن", pos:"verb", ex:"Compare the prices before you buy.", exAr:"قارن الأسعار قبل ما تشتري."},
  {en:"prefer", ar:"يفضّل", pos:"verb", ex:"I prefer the smaller one.", exAr:"بفضّل الأصغر."},
  {en:"choice", ar:"اختيار", pos:"noun", ex:"You made a good choice.", exAr:"انت عملت اختيار كويس."},
  {en:"suitable", ar:"مناسب", pos:"adj", ex:"This course is suitable for B1 learners.", exAr:"الكورس ده مناسب لمستوى B1."}
 ],
 grammar:{
  title_en:"Superlatives + as ... as", title_ar:"التفضيل والمقارنة بالتساوي",
  rule_ar:"أفضل: the + صفة قصيرة + est (the cheapest) أو the most + صفة طويلة (the most expensive). غير منتظم: the best, the worst, the furthest. التساوي: as + صفة + as (as good as).",
  ex:[
   {en:"This is the cheapest option.", ar:"ده أرخص اختيار."},
   {en:"It is the most suitable course for me.", ar:"ده أنسب كورس ليّا."},
   {en:"This shop is as good as the other one.", ar:"المحل ده كويس زي التاني."},
   {en:"It was the best decision I made.", ar:"كان أحسن قرار خدته."}
  ],
  tip_ar:"the most cheapest غلط. يا the cheapest يا the most expensive."
 },
 mcq:[
  {q:"This is the ___ option.", opts:["cheapest","most cheapest","cheaper"], a:0, why:"صفة قصيرة + est: the cheapest."},
  {q:"It is the ___ suitable course for me.", opts:["most","more","much"], a:0, why:"صفة طويلة: the most suitable."},
  {q:"This shop is as ___ as the other one.", opts:["good","better","best"], a:0, why:"as good as."},
  {q:"I ___ the smaller one.", opts:["prefer","prefer to","preferring"], a:0, why:"prefer + اسم."},
  {q:"The main ___ is the salary.", opts:["advantage","advantages","advantageous"], a:0, why:"advantage = ميزة."},
  {q:"This one gives better ___.", opts:["value","valued","valuable"], a:0, why:"value = قيمة."}
 ],
 fill:[
  {q:"It was the ___ (bad) day of the week.", a:"worst", why:"bad → the worst."},
  {q:"My phone is as fast ___ yours.", a:"as", why:"as ... as."}
 ],
 tr:[
  {ar:"ده أرخص اختيار.", a:"This is the cheapest option.", alt:["This is the cheapest choice."], why:"the cheapest."},
  {ar:"قارن الأسعار قبل ما تشتري.", a:"Compare the prices before you buy.", alt:["Compare prices before buying."], why:"compare + اسم."},
  {ar:"الكورس ده مناسب لمستوى B1.", a:"This course is suitable for B1 learners.", alt:["This course is suitable for B1."], why:"suitable for."}
 ],
 write:{prompt_ar:"قارن بين اختيارين (مثلاً وظيفتين أو موبايلين): مميزات وعيوب وانت تفضّل إيه.", hints:["The first option ...","The second one is more ...","In my opinion, ..."]}
},
{
 n:29, theme:{ar:"التفاوض والرفض بأدب", en:"Negotiating & refusing politely"},
 idiom:{en:"meet someone halfway", ar:"تلاقي حل وسط", ex:"Let's meet halfway on the price.", exAr:"خلينا نتفق على حل وسط في السعر."},
 words:[
  {en:"negotiate", ar:"يتفاوض", pos:"verb", ex:"We negotiated a better price.", exAr:"تفاوضنا على سعر أحسن."},
  {en:"accept", ar:"يقبل", pos:"verb", ex:"I accept your offer.", exAr:"أنا بقبل عرضك."},
  {en:"refuse", ar:"يرفض", pos:"verb", ex:"He refused to pay the fee.", exAr:"رفض يدفع الرسم."},
  {en:"decline", ar:"يعتذر عن / يرفض بأدب", pos:"verb", ex:"I'm afraid I have to decline.", exAr:"للأسف لازم أعتذر."},
  {en:"deal", ar:"اتفاق / صفقة", pos:"noun", ex:"We made a deal.", exAr:"عملنا اتفاق."},
  {en:"agreement", ar:"اتفاق", pos:"noun", ex:"We reached an agreement.", exAr:"وصلنا لاتفاق."},
  {en:"terms", ar:"شروط", pos:"noun", ex:"The terms are not clear.", exAr:"الشروط مش واضحة."},
  {en:"compromise", ar:"حل وسط", pos:"noun/verb", ex:"A compromise is the best solution.", exAr:"الحل الوسط هو أحسن حل."},
  {en:"insist", ar:"يصرّ", pos:"verb", ex:"They insist on a one-year contract.", exAr:"بيصروا على عقد سنة."},
  {en:"unfortunately", ar:"للأسف", pos:"adv", ex:"Unfortunately, we can't offer that.", exAr:"للأسف، مش نقدر نقدم ده."}
 ],
 grammar:{
  title_en:"Reported speech", title_ar:"الكلام المنقول",
  rule_ar:"لما تنقل كلام حد: المضارع بيرجع ماضي (I am busy → He said he was busy). will → would, can → could, past simple → past perfect. said + جملة، told + الشخص: He told me he was busy.",
  ex:[
   {en:"He said he was busy.", ar:"قال إنه كان مشغول."},
   {en:"She told me she would call later.", ar:"قالت لي إنها هتكلم بعدين."},
   {en:"They said the price was too high.", ar:"قالوا إن السعر عالي أوي."},
   {en:"He said he couldn't accept the offer.", ar:"قال إنه مش قادر يقبل العرض."}
  ],
  tip_ar:"said me غلط. الصح told me أو said to me."
 },
 mcq:[
  {q:"He said he ___ busy.", opts:["was","is","be"], a:0, why:"في الكلام المنقول المضارع بيرجع ماضي."},
  {q:"She told ___ she would call.", opts:["me","to me","my"], a:0, why:"told + الشخص."},
  {q:"They said the price ___ too high.", opts:["was","is","will be"], a:0, why:"was بعد said."},
  {q:"We reached an ___ yesterday.", opts:["agreement","agree","agreed"], a:0, why:"اسم: agreement."},
  {q:"I'm afraid I have to ___.", opts:["decline","declined","declining"], a:0, why:"بعد to الفعل الأساسي: decline."},
  {q:"They ___ on a one-year contract.", opts:["insist","insists","insisting"], a:0, why:"they + insist."}
 ],
 fill:[
  {q:"He said he ___ (can) help us.", a:"could", why:"can → could في الكلام المنقول."},
  {q:"She told me she ___ (will) call later.", a:"would", why:"will → would."}
 ],
 tr:[
  {ar:"قال إنه كان مشغول.", a:"He said he was busy.", alt:["He said that he was busy."], why:"said + جملة، المضارع بقى ماضي."},
  {ar:"قالت لي إنها هتكلم بعدين.", a:"She told me she would call later.", alt:["She told me that she would call later."], why:"told me + would."},
  {ar:"للأسف مش نقدر نقدم ده.", a:"Unfortunately, we can't offer that.", alt:["Unfortunately, we cannot offer that."], why:"Unfortunately + can't."}
 ],
 write:{prompt_ar:"اكتب رد مؤدب على عميل طالب خصم مش ممكن: اعتذر، اشرح السبب، واعرض بديل.", hints:["Thank you for ...","Unfortunately, ...","What I can offer instead is ..."]}
},
{
 n:30, theme:{ar:"المراجعة والثقة", en:"Review & confidence"},
 idiom:{en:"keep your chin up", ar:"خليك متفائل وكمّل", ex:"Keep your chin up, your English is improving.", exAr:"خليك متفائل، إنجليزيك بيتحسن."},
 words:[
  {en:"review", ar:"يراجع", pos:"verb/noun", ex:"Review your notes every Sunday.", exAr:"راجع نوتسك كل حد."},
  {en:"progress", ar:"تقدّم", pos:"noun", ex:"I can see progress in my speaking.", exAr:"بشوف تقدم في كلامي."},
  {en:"confidence", ar:"ثقة", pos:"noun", ex:"Practice builds confidence.", exAr:"التمرين بيبني الثقة."},
  {en:"fluency", ar:"طلاقة", pos:"noun", ex:"Fluency comes from speaking, not from grammar rules.", exAr:"الطلاقة بتيجي من الكلام، مش من القواعد."},
  {en:"practice", ar:"يتمرن / تمرين", pos:"verb/noun", ex:"I practise English twenty minutes a day.", exAr:"بتمرن إنجليزي عشرين دقيقة في اليوم."},
  {en:"determined", ar:"مصمم", pos:"adj", ex:"I'm determined to reach B2.", exAr:"أنا مصمم أوصل B2."},
  {en:"proud", ar:"فخور", pos:"adj", ex:"I'm proud of my progress.", exAr:"أنا فخور بتقدمي."},
  {en:"milestone", ar:"محطة مهمة / إنجاز", pos:"noun", ex:"Finishing 30 days is a milestone.", exAr:"إنك تخلص 30 يوم ده إنجاز."},
  {en:"keep going", ar:"كمّل", pos:"phrase", ex:"Keep going, even ten minutes a day.", exAr:"كمّل، حتى عشر دقايق في اليوم."},
  {en:"improve", ar:"يحسّن", pos:"verb", ex:"My listening has improved a lot.", exAr:"استماعي اتحسن كتير."}
 ],
 grammar:{
  title_en:"Tag questions + quick review", title_ar:"الأسئلة المذيّلة + مراجعة سريعة",
  rule_ar:"السؤال المذيّل: جملة + سؤال قصير بالعكس. الجملة مثبتة → السؤال منفي: You speak English, don't you? الجملة منفية → السؤال مثبت: He doesn't work here, does he? ومراجعة: كل زمن ليه علامته (every day = مضارع، yesterday = ماضي، since/for = تام، tomorrow = مستقبل).",
  ex:[
   {en:"You work in a pharmacy, don't you?", ar:"انت بتشتغل في صيدلية، صح؟"},
   {en:"She doesn't like night shifts, does she?", ar:"هي مش بتحب ورديات الليل، صح؟"},
   {en:"You've finished the lesson, haven't you?", ar:"خلصت الدرس، صح؟"},
   {en:"It was a good day, wasn't it?", ar:"كان يوم حلو، مش كده؟"}
  ],
  tip_ar:"لو الجملة فيها not، السؤال المذيّل بيبقى مثبت، والعكس."
 },
 mcq:[
  {q:"You work in a pharmacy, ___ you?", opts:["don't","do","aren't"], a:0, why:"جملة مثبتة → سؤال منفي: don't you."},
  {q:"She doesn't like night shifts, ___ she?", opts:["does","doesn't","is"], a:0, why:"جملة منفية → سؤال مثبت: does she."},
  {q:"You've finished, ___ you?", opts:["haven't","have","didn't"], a:0, why:"have → haven't."},
  {q:"I can see ___ in my speaking.", opts:["progress","progresses","progressive"], a:0, why:"اسم غير معدود: progress."},
  {q:"I'm proud ___ my progress.", opts:["of","for","in"], a:0, why:"proud of."},
  {q:"My listening has ___ a lot.", opts:["improved","improve","improving"], a:0, why:"has + تصريف تالت: improved."}
 ],
 fill:[
  {q:"It was a good day, ___ it?", a:"wasn't", why:"was → wasn't."},
  {q:"You practise every day, ___ you?", a:"don't", why:"مضارع مثبت → don't."}
 ],
 tr:[
  {ar:"أنا فخور بتقدمي.", a:"I'm proud of my progress.", alt:["I am proud of my progress."], why:"proud of."},
  {ar:"بتمرن إنجليزي عشرين دقيقة في اليوم.", a:"I practise English twenty minutes a day.", alt:["I practice English for twenty minutes a day."], why:"practise = يتمرن."},
  {ar:"كمّل، حتى عشر دقايق في اليوم.", a:"Keep going, even ten minutes a day.", alt:["Keep going even ten minutes a day."], why:"keep going = كمّل."}
 ],
 write:{prompt_ar:"اكتب 5 جمل عن أول 30 يوم: إيه اللي اتحسن، إيه أصعب حاجة، وإيه خطتك بعد كده.", hints:["In 30 days I have ...","The hardest part was ...","From now on I'm going to ..."]}
}
);
