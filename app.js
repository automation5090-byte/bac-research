/* ============ مولّد مشروعات البكالوريا، منطق التوليد ============ */
const TOPICS = (typeof TOPICS_AR !== "undefined" ? TOPICS_AR : []).concat(
  typeof TOPICS_AR2 !== "undefined" ? TOPICS_AR2 : []
);
/* ===== طبقة المناقشة والتوصيات لكل موضوع، مكتوبة على محاور الدرس نفسه ===== */
const AR_EXTRA = {
t1:{disc:[
"توزّع الاستخدام الرقمي في العينة على منصات قصيرة المحتوى أكثر من المنصات الطويلة، ووقت الشاشة نفسه انقسم بين الدراسة والترفيه، فلا يصح الحكم على الاستخدام بالكثرة وحدها بل بنوع المحتوى الذي يُستهلك فيه.",
"المفردات والقوالب الكلامية الجديدة دخلت على الحديث الشفهي بين الطلبة، ولم تحل محل الفصحى في الكتابة، لكنها قصّرت الجملة وغيّرت إيقاعها، وهو فرق يظهر واضحًا بين كلام الطالب ونصه المكتوب.",
"الثقة في المنشور الرقمي عن تاريخ البلد وتراثه ارتبطت بوجود جهة معروفة وراء المنشور لا بجودة الصورة ولا بقوة العنوان، وهذا يعني أن الحكم على المعلومة يحتاج فحص مصدرها قبل فحص شكلها."
],recs:[
"تخصيص ربع حصة أسبوعيًا لمنشور واحد عن تاريخ مصر: من نشره، وما مصدره، وما الذي يمكن التحقق منه فيه.",
"ورقة عمل من سطرين يكتب فيها الطالب تعليقًا بالفصحى على مقطع قصير شاهده، ثم يكتب التعليق نفسه بالعامية ويقارن.",
"جدول وقت شاشة أسبوعي يملأه الطالب بنفسه ويراجعه مع المعلم، بدل المنع الذي لا يقيس شيئًا."
],finds:[{i:0,x:"الاستخدام الرقمي في العينة وقع في أغلبه على المقاطع القصيرة لا على القراءة الطويلة."},{i:2,x:"الفخر بالانتماء ظهر في المحتوى الذي يخص البلد أكثر من الاستهزاء به."},{i:3,x:"الثقة في المعلومة الرقمية عن التاريخ ارتبطت بذكر الجهة الناشرة أكثر من أي علامة أخرى."}]},
t2:{disc:[
"أدوات الذكاء الاصطناعي استُخدمت في العينة للتلخيص وإعادة الصياغة أكثر من استخدامها في توليد النص من الصفر، والغرض من الاستخدام هو الذي يحدد ما إذا كان نافعًا أو معيقًا للتعلم.",
"مراجعة الطالب للنص قبل التسليم لم تحدث في كل الحالات، وحين حدثت اقتصرت على تصحيح الكلمات لا على فحص المعنى، وهذا يجعل النص سليم الشكل وقد يكون خاطئ المضمون.",
"أثر الاستخدام على المفردات وبناء الجملة ظهر في طول الجملة المنتظمة أكثر من ثراء المفردات، فالنص يخرج سهل القراءة وقليل التنوع، وهذه نقطة تحتاج تدريبًا مقصودًا."
],recs:[
"قاعدة صفية مكتوبة: الإفصاح عن استخدام الأداة في آخر كل بحث بجملة واحدة تذكر الأداة وموضع الاستخدام.",
"تدريب من عشر دقائق: نص مولّد وآخر بشري، ويحدد الطلبة الفرق في المفردات وبناء الجملة قبل أن يُصحح لهم.",
"تسليم مسودة أولى بخط اليد لصفحة واحدة قبل التسليم النهائي، حتى يبقى أثر صياغة الطالب ظاهرًا في النص."
],finds:[{i:0,x:"الاستخدام في العينة غلب فيه التلخيص وإعادة الصياغة على التوليد الكامل للنص."},{i:1,x:"المراجعة قبل التسليم اقتصرت في أغلب الحالات على تصحيح الكلمات لا فحص المعنى."},{i:3,x:"الإفصاح عن استخدام الأداة لم يكن معتادًا عند أغلب من استخدمها."}]},
t3:{disc:[
"الإعلان في العينة يميل إلى العامية حين يكون المنتج استهلاكيًا سريعًا، وإلى الفصحى حين يحتاج المنتج ثقة أو التزامًا، فاللغة هنا أداة تحديد جمهور لا مجرد ذوق.",
"وظيفة كل لغة داخل الإعلان نفسه تتضح في الإعلان المختلط: العنوان بالعامية لجذب الانتباه، والتفاصيل والشروط بالفصحى لإقناع القارئ بالجدية.",
"انطباع الطالب عن المنتج تغيّر بتغير لغة الإعلان في الحالات التي ربط فيها الفصحى بالجودة والضمان، وهو ما يعني أن أثر اللغة في التقييم أثر حقيقي لا شكلي."
],recs:[
"تحليل إعلانين لنفس المنتج، أحدهما بالعامية والآخر بالفصحى، مع تسجيل ما تغيّر في انطباع الطلبة.",
"تمرين كتابة: إعلان قصير بالعامية ثم تحويله إلى الفصحى مع الحفاظ على المعنى وقياس الفرق في الطول والدقة.",
"قائمة قصيرة بثلاثة إعلانات نجحت بالفصحى مع سبب النجاح، تُعلّق في الفصل كمرجع للكتابة."
],finds:[{i:0,x:"العامية غلبت في إعلانات المنتجات الاستهلاكية السريعة، والفصحى في ما يحتاج ثقة أو التزامًا."},{i:2,x:"انطباع الطلبة عن المنتج تحسّن في الإعلان المكتوب بالفصحى في أغلب الحالات."},{i:3,x:"أثر الإعلان على استخدام الفصحى في الكتابة كان محدودًا عند من لا يكتب بانتظام."}]},
t4:{disc:[
"قضايا الطبقة الوسطى في النصوص المقروءة ظهرت في صورة الضغط الاقتصادي على الأسرة وتعليم الأبناء، وهي صورة قريبة من حياة الطالب فسهّلت عليه الدخول إلى النص.",
"صورة المرأة تحركت بين التابع الذي تُتخذ قراراته له والفاعل الذي يقود الحدث، والفرق بين الصورتين ظهر في النصوص الحديثة أكثر من القديمة.",
"علاقة القارئ الشاب بالرواية المصرية تتوقف على قربه من الشخصية أكثر من توقفه على اللغة، فالنص الذي يشبه حياة الطالب يُقرأ كاملًا، والذي لا يشبهها يُترك بعد صفحات."
],recs:[
"اختيار مقطع واحد من رواية مصرية ومناقشة من يتخذ القرار فيه ومن ينفذه، ثم كتابة فقرة عن الفرق.",
"مقارنة بين شخصية نسائية في نص قديم وأخرى في نص حديث، بجدول من عمودين للصفات والأفعال.",
"قراءة مشتركة لعشر صفحات أسبوعيًا مع سؤال واحد يُجاب عنه كتابةً، بدل تكليف الرواية كاملة."
],finds:[{i:0,x:"قضايا الطبقة الوسطى كانت أقرب ما لمسه الطلبة في النصوص، وهي التي فتحت لهم باب القراءة."},{i:1,x:"صورة المرأة الفاعلة ظهرت في النصوص الحديثة أكثر من القديمة بوضوح."},{i:4,x:"الطالب يترك النص الذي لا يجد فيه شخصية تشبهه بعد صفحات قليلة."}]},
t5:{disc:[
"مصادر الأخبار عند الطلبة تركّزت في المنصات الاجتماعية، والمصدر الأصلي يغيب في أغلب الحالات، فيصل الخبر إلى الطالب بعد مروره بوسيط لا يعرف اسمه.",
"سلوك التحقق قبل المشاركة لم يكن قاعدة ثابتة، بل سلوكًا يحدث عند الشك فقط، وهذا يعني أن الأخبار التي تبدو مألوفة تنتشر بلا فحص.",
"التمييز بين الحقيقة والرأي يحتاج تدريبًا لأنهما يظهران في الجملة نفسها، والطالب يتعرف على الرأي حين يكون صريحًا ويخطئ فيه حين يكون مغلفًا بلغة الخبر."
],recs:[
"تمرين أسبوعي: خبر واحد من منصة اجتماعية، ويُطلب من الطلبة الوصول إلى مصدره الأصلي أو إثبات عدم وجوده.",
"بطاقة من خمسة أسئلة تُستخدم قبل مشاركة أي خبر: من قال، ومتى، وأين، وما الدليل، ومن ينفعه انتشاره.",
"تدريب على جملة واحدة: تحويل رأي مكتوب بلغة الخبر إلى جملة تُظهر صاحبه، مع مقارنة الصياغتين."
],finds:[{i:0,x:"المصادر الاجتماعية غلبت على المصادر الأصلية في وصول الخبر إلى الطلبة."},{i:1,x:"التحقق قبل المشاركة حدث عند الشك لا كقاعدة ثابتة."},{i:2,x:"التمييز بين الحقيقة والرأي نجح حين كان الرأي صريحًا، وضعف حين غُلّف بلغة الخبر."}]},
t6:{disc:[
"أنواع الخطأ اللغوي الأكثر تكرارًا في الكتابة المدرسية هي الهمزة وعلامات الإعراب والتذكير والتأنيث، وهي أخطاء تُصحح مرة وتعود لأنها لا تُربط بقاعدة يُفهم سببها.",
"المصطلح العلمي بين العربية والترجمة يسبب خطأً في المعنى أكثر من خطأً في الشكل، فترجمة مصطلح واحد بلفظين مختلفين في النص نفسه تجعل القارئ يظن أنهما مفهومان.",
"سلوك الطالب عند المراجعة يقتصر على قراءة النص مرة واحدة دون قائمة فحص، والمراجعة بهذه الصورة تلتقط الخطأ الواضح وتترك الخطأ الذي يتكرر في كل نص."
],recs:[
"قائمة فحص من خمسة بنود يضعها الفصل من أخطائه المتكررة، وتُراجع قبل كل تسليم.",
"مسرد مصطلحات لكل وحدة دراسية بمصطلح واحد لكل مفهوم، يُثبَّت في أول الوحدة ولا يتغير فيها.",
"مراجعة نص طالب آخر بقلم مختلف مع تحديد الخطأ ونوعه، لأن تصحيح نص غيره يدرّب على اكتشاف خطئه."
],finds:[{i:0,x:"الهمزة وعلامات الإعراب كانتا أكثر الخطأين تكرارًا في نصوص العينة."},{i:1,x:"اختلاف اللفظ العربي للمصطلح الواحد داخل النص أربك القراءة أكثر من أي خطأ إملائي."},{i:3,x:"المراجعة اقتصرت عند الأغلب على قراءة واحدة بلا قائمة فحص."}]},
t7:{disc:[
"الأساليب البلاغية الأكثر حضورًا في الخطاب الإعلامي التفاعلي هي الاستفهام والتكرار والمبالغة، وهي أساليب تعمل على الانتباه السريع أكثر من عملها على الإقناع المنطقي.",
"العنوان أداة توجيه حقيقية: الكلمة الأولى فيه تحدد كيف يُقرأ الخبر قبل أن يُقرأ، وهذا ما يجعل تعديل العنوان وحده كافيًا لتغيير موقف القارئ.",
"الإقناع المشروع والتضليل يستخدمان الأدوات البلاغية نفسها، والفرق بينهما في الدليل لا في الأسلوب، ولذلك لا يكفي أن يعرف الطالب أسماء الأساليب دون أن يسأل عن سندها."
],recs:[
"تحليل عنوانين لخبر واحد من مصدرين مختلفين، مع بيان الكلمة التي غيّرت المعنى في كل عنوان.",
"تمرين كتابة عنوان محايد لخبر متحيز، ثم مقارنته بالعنوان الأصلي أمام الفصل.",
"بطاقة من سؤالين لكل نص إعلامي يقرأه الطالب: ما الأسلوب المستخدم، وما الدليل الذي يسنده."
],finds:[{i:0,x:"الاستفهام والتكرار والمبالغة كانت أكثر الأساليب حضورًا في النصوص التي فحصها الطلبة."},{i:1,x:"تغيير الكلمة الأولى في العنوان غيّر فهم الخبر عند أغلب من قرأه."},{i:3,x:"الوعي بالأسلوب ظهر عند الطلبة، لكن السؤال عن الدليل لم يكن معتادًا."}]},
t8:{disc:[
"أنماط النقاش الحالية بين الطلبة تميل إلى الرد السريع وإغلاق الكلام على الطرف الآخر، والحوار الذي يبني حجة أقل من النقاش الذي ينتصر فيه أحد الطرفين.",
"الفرق بين نقد الفكرة ونقد الشخص يختلط عند الطلبة حين يتصل الرأي بصاحبه، فيتحول الاعتراض على رأي إلى اعتراض على إنسان، وهذا ما يفسد النقاش قبل أن يبدأ.",
"المناظرة المنظمة أثبتت أثرًا في الاستماع والاستدلال لأنها تُلزم الطرف الآخر بإعادة صياغة رأي خصمه قبل الرد عليه، وهي خطوة واحدة تغيّر سلوك المتحدث."
],recs:[
"قاعدة إلزامية في كل نقاش صفي: أعد صياغة رأي الطرف الآخر قبل أن ترد عليه.",
"مناظرة قصيرة من عشر دقائق بموضوع واحد وأدوار ثابتة، وتقييم على الاستدلال لا على الصوت.",
"تمرين تحويل جملة تهاجم شخصًا إلى جملة تنقد فكرته، مع كتابة الفرق بينهما."
],finds:[{i:0,x:"النقاش بين الطلبة غلب فيه الرد السريع على الاستماع إلى الطرف الآخر."},{i:1,x:"الخلط بين نقد الفكرة ونقد الشخص ظهر في أغلب المواقف التي نوقشت فيها آراء شخصية."},{i:3,x:"إعادة صياغة رأي الخصم قبل الرد غيّرت مسار النقاش في الجلسات التي طُبقت فيها."}]},
t9:{disc:[
"صور الوطن في النصوص المقروءة تتراوح بين الأرض التي تُحمى والناس الذين يُبنون، والصورة الثانية أقرب إلى الطالب لأنها تتحدث عن أشخاص لا عن رموز.",
"الرموز والمفردات تغيرت بين الأجيال: النيل والأرض حاضران في النصوص القديمة والحديثة، أما المدينة والعمل والغربة فهي مفردات النصوص الحديثة.",
"تلقّي الطلبة للصورة يتوقف على معرفتهم بالسياق الذي كُتب فيه النص، فالنص الذي لا يُشرح سياقه يُقرأ كلامًا عامًا عن الوطن لا كموقف محدد من لحظة معينة."
],recs:[
"قراءة نصين عن الوطن من جيلين مختلفين، وجدول يقارن الرموز والمفردات في كل منهما.",
"كتابة فقرة واحدة يصف فيها الطالب وطنه بصورة واحدة محددة لا بشعارات، ثم مناقشة الفرق.",
"تقديم سياق قصير لكل نص قبل قراءته: متى كُتب، ولمن، وبعد أي حدث."
],finds:[{i:0,x:"صورة الوطن عبر الناس كانت أقرب إلى الطلبة من صورة الوطن عبر الرموز."},{i:1,x:"المفردات الحديثة غلبت فيها المدينة والعمل والغربة، والقديمة غلب فيها النيل والأرض."},{i:4,x:"فهم الصورة تحسّن حين عرف الطالب سياق كتابة النص."}]},
t10:{disc:[
"مراحل رحلة البطل تتكرر في النصوص التي قرأها الطلبة: خروج من عالم مألوف، ثم اختبار، ثم عودة بتغير، والاختلاف بين النصوص في ترتيب هذه المراحل لا في وجودها.",
"المرشد والخصم في السياق العربي يظهران في صورة أقرب إلى الأسرة والمجتمع من الصورة الفردية، فالعائق في كثير من النصوص اجتماعي لا شخصي.",
"النهاية المفتوحة أزعجت القارئ الشاب أكثر من النهاية المغلقة، لكنها تركت أثرًا أطول في المناقشة، لأنها تفرض عليه أن يكمل المعنى بنفسه."
],recs:[
"رسم رحلة البطل في ثلاثة نصوص على مخطط واحد لبيان ما يتكرر وما يختلف.",
"سؤال كتابي بعد كل نص: من المرشد ومن الخصم، ولماذا لم يكن الخصم شخصًا في بعض النصوص.",
"كتابة نهاية بديلة لنص بنهاية مفتوحة، ثم مقارنة النهايات داخل الفصل."
],finds:[{i:0,x:"مراحل الرحلة تكررت في النصوص المقروءة، والاختلاف بينها كان في الترتيب لا في المراحل."},{i:1,x:"الخصم في النصوص العربية ظهر في صورة مجتمعية أكثر من صورة شخصية."},{i:3,x:"النهاية المفتوحة أثارت مناقشة أطول من المغلقة عند القراء الشباب."}]}
};
TOPICS.forEach(function(t){ var e = AR_EXTRA[t.id]; if (!e) return; if (e.disc) t.disc = e.disc; if (e.recs) t.recs = e.recs; if (e.finds) t.finds = e.finds; });

/* كل مادة لها قائمتها، القائمة الرسمية لكل مادة في ملف مستقل، عشان لو ورقة المدرسة
   وصلت نستبدلها من مكان واحد. المادة تفتح في الواجهة لما موضوعاتها كلها تكون جاهزة. */
const SUBJECTS = [
  { name:"اللغة العربية", list:TOPICS, ready:()=>TOPICS.length>0 },
  { name:"التاريخ", list:(typeof HISTORY_TOPICS !== "undefined" ? HISTORY_TOPICS : []), ready:function(){
      const L=this.list; if(!L.length || L.length<10) return false;
      return L.every(t=>typeof AX!=="undefined" && AX[t.id]);
  } },
  { name:"اللغة الإنجليزية", list:(typeof ENGLISH_TOPICS !== "undefined" ? ENGLISH_TOPICS : []).concat(typeof ENGLISH_TOPICS2 !== "undefined" ? ENGLISH_TOPICS2 : []), ready:function(){
      if (!EN_DOCS_READY) return false;
      const L=this.list; if(!L.length || L.length<10) return false;
      return L.every(t=>typeof AX!=="undefined" && AX[t.id]);
  } }
];
/* مسارات التخصص الرسمية: أربعة مسارات، كل مسار فيه مادتان والطالب بياخد واحدة بس. */
const TRACKS = [
  { id:"core", name:"المواد الأساسية", subs:["اللغة العربية","التاريخ","اللغة الإنجليزية"] },
  { id:"med",  name:"الطب وعلوم الحياة", subs:["الفيزياء","الرياضيات"] },
  { id:"eng",  name:"الهندسة وعلوم الحاسب", subs:["الكيمياء","البرمجة والذكاء الاصطناعي"] },
  { id:"biz",  name:"الأعمال", subs:["المحاسبة","إدارة الأعمال"] },
  { id:"arts", name:"الآداب والفنون", subs:["علم النفس","اللغة الفرنسية"] }
];
function specReady(list){
  if (!list || list.length < 10) return false;
  return list.every(function(t){ return typeof AX !== "undefined" && AX[t.id]; });
}
/* الفرنسي مفتوح بعد كتابة محتواه على الدروس الحقيقية */
const FR_DOCS_READY = true;
var SPEC_LISTS = {
  "الفيزياء": (typeof PHYSICS_TOPICS !== "undefined" ? PHYSICS_TOPICS : []),
  "الكيمياء": (typeof CHEM_TOPICS !== "undefined" ? CHEM_TOPICS : []),
  "البرمجة والذكاء الاصطناعي": (typeof PROG_TOPICS !== "undefined" ? PROG_TOPICS : []),
  "المحاسبة": (typeof ACC_TOPICS !== "undefined" ? ACC_TOPICS : []),
  "إدارة الأعمال": (typeof BUS_TOPICS !== "undefined" ? BUS_TOPICS : []),
  "علم النفس": (typeof PSY_TOPICS !== "undefined" ? PSY_TOPICS : []),
  "اللغة الفرنسية": ((typeof FR_TOPICS !== "undefined" && typeof FR_DOCS_READY !== "undefined" && FR_DOCS_READY) ? FR_TOPICS : [])
};
Object.keys(SPEC_LISTS).forEach(function(n){
  var L = SPEC_LISTS[n];
  SUBJECTS.push({ name:n, list:L, ready:function(){ return specReady(this.list); } });
});
/* محتوى المحاور لمواد التخصص */
if (typeof AX_PHY !== "undefined") { Object.keys(AX_PHY).forEach(function(k){ AX[k] = AX_PHY[k]; }); }
if (typeof AX_CHM !== "undefined") { Object.keys(AX_CHM).forEach(function(k){ AX[k] = AX_CHM[k]; }); }
if (typeof AX_PRG !== "undefined") { Object.keys(AX_PRG).forEach(function(k){ AX[k] = AX_PRG[k]; }); }
if (typeof AX_ACC !== "undefined") { Object.keys(AX_ACC).forEach(function(k){ AX[k] = AX_ACC[k]; }); }
if (typeof AX_BUS !== "undefined") { Object.keys(AX_BUS).forEach(function(k){ AX[k] = AX_BUS[k]; }); }
if (typeof AX_PSY !== "undefined") { Object.keys(AX_PSY).forEach(function(k){ AX[k] = AX_PSY[k]; }); }
if (typeof AX_FR !== "undefined") { Object.keys(AX_FR).forEach(function(k){ AX[k] = AX_FR[k]; }); }
function subjectByName(n){ for (let i=0;i<SUBJECTS.length;i++) if (SUBJECTS[i].name===n) return SUBJECTS[i]; return null; }
/* مستندات الإنجليزي (LTR) لسه بتتبني، المادة تفضل مقفولة لحد ما تجهز. */
const EN_DOCS_READY = true;
const TOPICS_ALL = SUBJECTS.reduce((a,s)=>a.concat(s.list),[]);
if (typeof SRC_EXTRA !== "undefined") {
  TOPICS.forEach(t => { if (SRC_EXTRA[t.id]) t.src = t.src.concat(SRC_EXTRA[t.id]); });
}
/* ===== المرجع الأساسي لكل موضوع: دليل المشروعات البحثية الرسمي ===== */
const GUIDE_REF = { t:"دليل المعلم الإرشادي للمشروعات البحثية", n:"المرجع الأساسي", pub:"وزارة التربية والتعليم والتعليم الفني، 2026", primary:true };
function markSrc(s){
  const o = Object.assign({}, s);
  if (o.u && /blob\.core\.windows\.net/.test(o.u)) { o.sec = true; if (!/Unit \d/.test(String(o.n || ""))) o.n = "الكتاب المدرسي، مصدر ثانوي مربوط بالدرس"; }
  else { o.support = true; }
  return o;
}
/* المواد اللي قائمتها مؤكدة من دليل الوزارة الرسمي. الباقي موضوعات مقترحة من المنهج. */
const GUIDE_CONFIRMED = { "اللغة العربية":1, "التاريخ":1, "اللغة الإنجليزية":1 };
function guideConfirmed(subject){ return !!GUIDE_CONFIRMED[String(subject||"")]; }
SUBJECTS.forEach(function(sub){
  (sub.list || []).forEach(function(t){
    if (!t || !t.src || t.__guide) return;
    var ok = guideConfirmed(sub.name);
    t.src = (ok ? [GUIDE_REF] : []).concat(t.src.map(markSrc));
    t.__guide = true;
    t.__soft = !ok;
    t.__subjectName = sub.name;
  });
});
function isArabicSubject(n){ return /العربية|اللغة العربية/.test(String(n||"")); }

/* الوزن الغالب لكل سؤال (فهرس الخيار)، بيضمن إن النتائج متسقة مع التحليل */
const DOM = {
  t1:[2,0,1,1,0,1,1,0], t2:[1,1,1,0,1,2,1,0], t3:[2,1,1,1,0,1,0,2], t4:[2,0,1,2,1,1,2,0],
  t5:[0,1,1,1,1,1,2,0], t6:[1,1,1,1,1,2,1,0], t7:[1,0,1,1,2,1,1,0], t8:[1,1,1,1,1,2,1,0],
  t9:[1,0,1,2,0,1,2,0], t10:[1,0,2,1,1,1,1,0]
};

const ROLES = [
  { n:"قائد الفريق ومنسق العمل", t:[
    "توزيع المهام على أعضاء الفريق ومتابعة الجدول الزمني للجلسات الست.",
    "تجميع أجزاء البحث والتأكد من ترابطها وعدم تكرارها.",
    "تمثيل الفريق في المناقشة أمام المدرس وتوزيع الأسئلة على الأعضاء."]},
  { n:"باحث المصادر والتوثيق", t:[
    "جمع المصادر والتأكد من أن كل رابط يفتح ويحتوي على المعلومة المطلوبة.",
    "كتابة قائمة المصادر في نهاية البحث بالترتيب المستخدم داخل النص.",
    "توثيق كل معلومة أو رقم بمصدره داخل الفقرات."]},
  { n:"مسؤول الميدان والاستبيان", t:[
    "تطبيق الاستبيان على العينة المتفق عليها وتفريغ الإجابات.",
    "إجراء المقابلات القصيرة وتسجيل ملاحظاتها أولًا بأول.",
    "تجهيز نموذج الاستبيان الفارغ في ملاحق البحث."]},
  { n:"محلل البيانات والنتائج", t:[
    "تحويل إجابات الاستبيان إلى نسب وجداول واضحة.",
    "استخراج النتائج وربط كل نتيجة بسؤال البحث الذي تقيسه.",
    "مراجعة كل الأرقام في البحث والتأكد من اتساقها مع جدول النتائج."]},
  { n:"المحرر اللغوي", t:[
    "مراجعة اللغة والإملاء وعلامات الترقيم في كل أقسام البحث.",
    "توحيد المصطلحات المستخدمة في البحث من أوله لآخره.",
    "ضبط تنسيق العناوين والفقرات والجداول قبل التسليم."]},
  { n:"مصمم العرض التقديمي", t:[
    "إعداد شرائح العرض وتسلسل أفكارها في تسع شرائح.",
    "اختيار الجداول والأرقام التي تُعرض في الشرائح بدل النصوص الطويلة.",
    "تدريب الفريق على التقديم وتقسيم الوقت بين الأعضاء."]}
];



/* ---------- تواريخ الجلسات تُحسب من يوم التوليد، لا من تاريخ ثابت ---------- */
const AR_MONTHS = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const AR_DAYS = ["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function arDateLong(d){ return AR_DAYS[d.getDay()] + " " + d.getDate() + " " + AR_MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function arDateShort(d){ return d.getDate() + " " + AR_MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function arMonthYear(d){ return AR_MONTHS[d.getMonth()] + " " + d.getFullYear(); }
function isSchoolDay(d){ const w = d.getDay(); return w !== 5 && w !== 6; }
function addDays(d,n){ const x = new Date(d.getTime()); x.setHours(12,0,0,0); x.setDate(x.getDate() + n); return x; }
function nextSchoolDay(d){ let x = addDays(d,1); let g = 0; while (!isSchoolDay(x) && g < 10){ x = addDays(x,1); g++; } return x; }
function snapToSchoolDay(d){ let x = new Date(d.getTime()); x.setHours(12,0,0,0); let g = 0; while (!isSchoolDay(x) && g < 10){ x = addDays(x,1); g++; } return x; }
/* ست جلسات ثم تسليم: تبدأ من أول يوم دراسي بعد يوم التوليد،
   وتُوزَّع بالتساوي على تاريخ التسليم لو كان محددًا، وإلا فكل أسبوعين. */
function buildSchedule(c){
  const base = (c && c.genDate) ? new Date(c.genDate) : new Date();
  const today = isNaN(base.getTime()) ? new Date() : base;
  today.setHours(12,0,0,0);
  const first = nextSchoolDay(today);
  const dueRaw = c && c.due ? new Date(c.due) : null;
  const due = (dueRaw && !isNaN(dueRaw.getTime()) && dueRaw.getTime() > first.getTime()) ? dueRaw : null;
  const dates = [];
  if (due){
    const lastSession = addDays(due, -14);
    const span = Math.max(1, Math.round((lastSession.getTime() - first.getTime()) / 86400000));
    for (let k=0;k<6;k++) dates.push(snapToSchoolDay(addDays(first, Math.round(span * k / 5))));
  } else {
    for (let k=0;k<6;k++) dates.push(snapToSchoolDay(addDays(first, 14*k)));
  }
  const delivery = due ? due : snapToSchoolDay(addDays(dates[5], 14));
  return { dates: dates, delivery: delivery, first: first, today: today };
}

/* ---------- عشوائية ثابتة مرتبطة ببيانات الطالب ---------- */
function hashSeed(str){
  let h = 1779033703 ^ str.length;
  for (let i=0;i<str.length;i++){
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = h << 13 | h >>> 19;
  }
  return (h ^ h >>> 16) >>> 0;
}
function rng(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/* ---------- توزيع النسب على أسئلة الاستبيان ---------- */
function dist(seed, topicId, qi, nOpts){
  const dom = (DOM[topicId] && DOM[topicId][qi]) || 0;
  const r = rng(seed + qi*7919 + topicId.charCodeAt(1)*31);
  const top = 40 + Math.floor(r()*16);            // 40..55
  let rest = 100 - top;
  const others = [];
  for (let i=0;i<nOpts-1;i++) others.push(0.6 + r()*1.4);
  const sum = others.reduce((a,b)=>a+b,0);
  const vals = others.map(x => Math.round(rest * x / sum));
  let diff = rest - vals.reduce((a,b)=>a+b,0);
  vals[0] += diff;
  const out = [];
  let k = 0;
  for (let i=0;i<nOpts;i++){ out.push(i===dom ? top : vals[k++]); }
  // تصحيح نهائي ليكون المجموع 100
  let total = out.reduce((a,b)=>a+b,0);
  if (total !== 100) out[dom] += (100-total);
  return out;
}

function sampleSize(seed){ const r = rng(seed+13); return 30 + Math.floor(r()*21); }

var PHYS_GUIDE_TITLES = [
  "المشية الاصطناعية وكفاءة الأطراف الصناعية (عزم القوة)",
  "الطول المحوري للعين والعدسات المصححة",
  "المجالات الكهرومغناطيسية وأداء شبكات الواي فاي",
  "زاوية ميل شفرات توربينات الرياح والقوة الدافعة المستحثة",
  "طول البندول والقدرة المتولدة",
  "النطاقات الطيفية للخلايا الشمسية: أحادية البلورات مقابل متعددة البلورات",
  "الشق المزدوج والحيود ومحزوز الحيود",
  "الحركة والاحتكاك والتدحرج على الأسطح المائلة",
  "الجاذبية والكواكب والأقمار الصناعية بنموذج PhET",
  "العزل الصوتي بمستشعرات الموبايل"
];
function physGuideTopics(){
  return PHYS_GUIDE_TITLES.map(function(title, i){
    var ct = makeCustomTopic({ customTitle: title, customMQ: "", subject: "الفيزياء" });
    if (!ct) return null;
    ct.id = "ph" + (i + 1);
    ct.__custom = false;
    ct.tag = "من قائمة الدليل";
    ct.pg = null;
    try { AX[ct.id] = specAxes(ct._ax); } catch(e){}
    return ct;
  }).filter(Boolean);
}
/* ===== المواد الرسمية الثلاثة (العربي والتاريخ والإنجليزي) =====
   الموضوعات العشرة لكل مادة تُبنى بالكامل من الورقة الرسمية: العنوان والسؤال والمحاور الخمسة
   والنتيجة التعليمية منقولة حرفيًا، ونص كل محور من ملف المحاور الرسمية. لا يُستبدل شيء
   لو ملف المحاور ناقص، عشان ما يظهرش محتوى عام مكان الرسمي. */
function officialSrcPool(list){
  const out = [], seen = {};
  (list || []).forEach(function(t){
    (t.src || []).forEach(function(s){
      if (!s || s.primary || !s.u || seen[s.u]) return;
      seen[s.u] = 1; out.push(s);
    });
  });
  return out;
}
function axPack(key){
  if (typeof OFFICIAL_AX_ALL !== "undefined" && OFFICIAL_AX_ALL && OFFICIAL_AX_ALL[key] && OFFICIAL_AX_ALL[key].length) return OFFICIAL_AX_ALL[key];
  if (key === "ar" && typeof AXOFF_AR !== "undefined") return AXOFF_AR;
  if (key === "hi" && typeof AXOFF_HI !== "undefined") return AXOFF_HI;
  if (key === "en" && typeof AXOFF_EN !== "undefined") return AXOFF_EN;
  return null;
}
function buildOfficialSubject(key, ids, subjectName, pool){
  if (typeof OFFICIAL_TOPICS === "undefined") return null;
  const list = OFFICIAL_TOPICS[key] || [];
  const pack = axPack(key);
  if (!list.length || !pack || pack.length !== list.length) return null;
  const out = [];
  for (let i = 0; i < list.length; i++){
    const o = list[i];
    const blocks = pack[i];
    if (!o || !o.angles || o.angles.length !== 5) return null;
    if (!blocks || blocks.length !== 5) return null;
    const ct = makeCustomTopic({ customTitle: o.t, customMQ: o.mq, subject: subjectName });
    if (!ct) return null;
    ct.id = ids[i];
    ct.__custom = false;
    ct.pg = null;
    ct.tag = "من الورقة الرسمية";
    ct.t = o.t;
    ct.mq = o.mq;
    ct.lo = o.lo || "";
    if (key === "en"){
      const sc = (typeof EN_SCAFFOLD !== "undefined" && EN_SCAFFOLD[i]) || null;
      if (!sc) return null;
      ["hook","problem","obj","subs","survey","disc","recs","tools","design","kw"].forEach(function(f){
        if (sc[f] !== undefined) ct[f] = sc[f];
      });
    }
    ct.axes = o.angles.slice();
    if (pool && pool.length && (ct.src || []).filter(function(x){ return !x.primary; }).length < 2){
      const have = {};
      (ct.src || []).forEach(function(x){ have[x.u] = 1; });
      pool.forEach(function(s2){ if (ct.src.length < 5 && !have[s2.u]){ ct.src.push(s2); have[s2.u] = 1; } });
    }
    const QMAP = [[0,1],[2,3],[4,5],[6],[7]];
    AX[ct.id] = blocks.map(function(b, j){
      const nb = {};
      Object.keys(b).forEach(function(k){ nb[k] = b[k]; });
      nb.t = o.angles[j];
      nb.q = (QMAP[j] || []).filter(function(qi){ return qi < (ct.survey || []).length; });
      return nb;
    });
    out.push(ct);
  }
  return out;
}
function wireOfficialSubjects(){
  const poolAR = officialSrcPool(SUBJECTS[0] && SUBJECTS[0].list);
  const poolHI = officialSrcPool(SUBJECTS[1] && SUBJECTS[1].list);
  const AR = buildOfficialSubject("ar", ["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10"], "اللغة العربية", poolAR);
  const HI = buildOfficialSubject("hi", ["h1","h2","h3","h4","h5","h6","h7","h8","h9","h10"], "التاريخ", poolHI);
  const EN = buildOfficialSubject("en", ["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"], "اللغة الإنجليزية", officialSrcPool(SUBJECTS[2] && SUBJECTS[2].list));
  if (AR && AR.length === 10){ TOPICS.length = 0; AR.forEach(function(t){ TOPICS.push(t); }); }
  if (HI && HI.length === 10 && SUBJECTS[1]) SUBJECTS[1].list = HI;
  if (EN && EN.length === 10 && SUBJECTS[2]) SUBJECTS[2].list = EN;
  TOPICS_ALL.length = 0;
  SUBJECTS.forEach(function(s){ (s.list || []).forEach(function(t){ TOPICS_ALL.push(t); }); });
}

/* ===== مصادر الموضوع المكتوب: تُختار من المصادر المتحققة الموجودة في الموقع فقط =====
   مفيش رابط جديد بيتألف هنا: الاختيار من نفس قائمة المصادر اللي فتحها الفريق واتأكد منها. */
/* كود الموضوع المكتوب انتقل إلى spec/dct.js وبيوصل في content6.js */


/* ---------- بناء سياق التوليد ---------- */
/* ---------- النسب من إجابات الطالب الحقيقية ---------- */
function pctOf(counts){
  const tot = counts.reduce((a,b)=>a+b,0);
  if (!tot) return null;
  const raw = counts.map(x => x*100/tot);
  const out = raw.map(x => Math.floor(x));
  let rem = 100 - out.reduce((a,b)=>a+b,0);
  const order = raw.map((x,i)=>({i, f:x-Math.floor(x)})).sort((a,b)=>b.f-a.f);
  for (let k=0;k<rem && order.length;k++) out[order[k % order.length].i] += 1;
  return out;
}

function buildCtx(input){
  let topic = TOPICS_ALL.find(t => t.id === input.topicId);
  if (!topic && input.topicId === "__custom") topic = makeCustomTopic(input);
  if (!topic && typeof TOPICS_ALL !== "undefined" && TOPICS_ALL.length) topic = TOPICS_ALL[0];
  if (!topic || !topic.survey) topic = (typeof TOPICS_ALL !== "undefined" && TOPICS_ALL.length) ? TOPICS_ALL[0] : topic;
  if (!topic || !topic.survey) return null;
  const names = input.members.filter(m => m.trim().length>0);
  /* لو الفريق أكبر من محاور الموضوع: نضيف محاور من مادة الموضوع نفسه بدل تكرار محور */
  if (topic && topic.axes && names.length > topic.axes.length){
    const extraN = names.length - topic.axes.length;
    const titles = ["المناقشة والتوصيات", "الخلاصة العامة", "مراجعة النتائج"];
    const ax = topic.axes.slice();
    let axData = null;
    try { axData = (typeof AX !== "undefined" && AX[topic.id]) ? AX[topic.id].slice() : null; } catch(err){ axData = null; }
    const dTxt = (topic.disc || []).join(" "), rTxt = (topic.recs || []).join(" ");
    for (let k = 0; k < extraN; k++){
      ax.push(titles[k] || ("محور إضافي " + (k + 1)));
      const body = [dTxt, rTxt].filter(Boolean).join(" ") ||
        "تُقرأ نتائج هذا المحور مع بقية المحاور، ويُذكر فيها ما ثبت وما لم يثبت، مع التنبيه إلى أن العينة تخص مدرسة واحدة.";
      if (axData) axData.push({ q: [], p: [body], ask: "" });
    }
    topic = Object.assign({}, topic, { axes: ax });
    try { if (axData && typeof AX !== "undefined") AX[topic.id] = axData; } catch(err){}
  }
  const seed = hashSeed([input.school, input.className, names.join("|"), topic.id].join("#"));
  const res = input.results || null;
  const rows = topic.survey.map((q, qi) => {
    const raw = (res && res.counts) ? res.counts[qi] : null;
    const counts = raw ? raw.map(x => Math.max(0, parseInt(x,10) || 0)) : null;
    const tot = counts ? counts.reduce((a,b)=>a+b,0) : 0;
    return { q: q.q, o: q.o, cnt: counts, tot: tot, p: (counts && tot>0) ? pctOf(counts) : null };
  });
  const real = rows.some(r => r.p);
  const n = (real && res && res.n) ? parseInt(res.n,10) : sampleSize(seed);
  const roles = names.map((name, i) => ({ name, role: ROLES[i] || ROLES[ROLES.length-1], i }));
  const today = new Date();
  const dateStr = today.toLocaleDateString("ar-EG", { day:"numeric", month:"long", year:"numeric" });
  const genDate = new Date(today.getTime()); const monthTxt = arMonthYear(today);
  return { topic, names, roles, rows, n, real, demo: !!(res && res.demo), seed, school: input.school, className: input.className,
           nTxt: real ? (n + " مشاركًا") : "يُحدَّد بعد تفريغ الاستبيان",
           subject: input.subject, dateStr, genDate, monthTxt, due: input.due || "", teacher: input.teacher || "" };
}

/* ---------- نصوص مشتركة ---------- */
const CN = {
  grade: "الصف الثاني الثانوي، بكالوريا",
  year: "العام الدراسي 2026 / 2027",
  disclaimer: "أُعدّ هذا الملف بمساعدة أدوات رقمية للبحث والتنظيم، وصاغه الفريق بأسلوبه وراجعه قبل التسليم. النتائج الميدانية مأخوذة من استبيان الفريق، ونموذجه في الملاحق."
};

function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

/* ---------- أدوات مساعدة للمستند ---------- */
function wordsIn(html){
  return html.replace(/<[^>]+>/g," ").replace(/&[a-z]+;/g," ").split(/\s+/).filter(function(w){ return w.length>1; }).length;
}
function pageHead(c){
  const t = c.topic;
  return `<div class="rh"><span><b>${esc(c.school)}</b>، الفصل ${esc(c.className)}</span>
    <span>${esc(t.t)}، ${esc(c.subject)}</span></div>`;
}
function pageFoot(n){ return `<div class="rf">${n}</div>`; }

/* ---------- الغلاف ---------- */
function coverBlock(c, kind){
  const t = c.topic;
  const roles = c.names.map((n,i)=>`${esc(n)}، ${esc((c.roles[i]||ROLES[0]).role.n)}`).join("<br>");
  return `
  <div class="cv-top">
    <div class="cv-school">${esc(c.school)}</div>
    <div class="cv-meta">الصف الثاني الثانوي، نظام البكالوريا المصرية<br>${CN.year}</div>
  </div>

  <div class="cv-mid">
    <div class="cv-kicker">${esc(kind)}، مادة ${esc(c.subject)}</div>
    <div class="cv-title">${esc(t.t)}</div>
    <div class="cv-sub">${esc(t.mq)}</div>
    <div class="cv-rule"></div>
  </div>

  <div class="cv-foot">
    <table class="info">
      <tr><th>الفصل</th><td><span dir="ltr">${esc(c.className)}</span></td></tr>
      <tr><th>إعداد الفريق</th><td>${roles}</td></tr>
      <tr><th>المعلم المشرف</th><td>${c.teacher ? esc(c.teacher) : '<span class="dotted"></span>'}</td></tr>
      <tr><th>تاريخ التسليم</th><td>${esc(arMonthYear(buildSchedule(c).delivery))}</td></tr>
    </table>
    <div class="cv-bottom">${esc(c.school)}، الصف الثاني الثانوي، ${CN.year}</div>
  </div>`;
}

function planDoc(c){ __pickStart();
  const t = c.topic;
  const rolesRows = c.roles.map(function(r,i){
    const axisTitle = (t.axes && t.axes[axisIndex(c,i)]) ? t.axes[axisIndex(c,i)].replace(/\.$/,"") : "";
    return `<tr><td class="nm">${esc(r.name)}</td><td>${esc(r.role.n)}</td><td>${esc(axisTitle)}</td></tr>`;
  }).join("");
  const SCH = buildSchedule(c);
  const sched = [
    ["الجلسة الأولى", arDateShort(SCH.dates[0]), "اختيار الموضوع وتحديد السؤال الرئيسي والأسئلة الفرعية، وتوزيع المحاور على الأعضاء."],
    ["الجلسة الثانية", arDateShort(SCH.dates[1]), "كتابة الإطار النظري لكل محور، وتجهيز مسودة الاستبيان ومراجعتها مع المعلم."],
    ["الجلسة الثالثة", arDateShort(SCH.dates[2]), "تطبيق الاستبيان على العينة داخل المدرسة، وتفريغ الإجابات في جدول واحد."],
    ["الجلسة الرابعة", arDateShort(SCH.dates[3]), "تحليل النتائج وربطها بالمحاور، وكتابة الخلاصة المشتركة والتوصيات."],
    ["الجلسة الخامسة", arDateShort(SCH.dates[4]), "مراجعة المسودة الأولى بملاحظات المعلم المشرف وتعديلها."],
    ["الجلسة السادسة", arDateShort(SCH.dates[5]), "تجهيز العرض التقديمي والتدريب عليه، وضبط المراجع وتنسيق المستند."],
    ["التسليم", arDateShort(SCH.delivery), "تسليم التقرير النهائي والعرض التقديمي أمام الفصل."]
  ].map(function(r){
    return `<tr><td class="nm">${r[0]}</td><td class="c">${r[1]}</td><td>${r[2]}</td></tr>`;
  }).join("");
  return `
  <section class="page plan1">
    ${pageHead(c)}
    <div class="kicker">خطة البحث، مادة ${esc(c.subject)}</div>
    <h1 class="sec">خطة البحث: ${esc(t.t)}</h1>
    <p class="ni" style="margin:0 0 2mm"><b>${esc(lessonLine(t, c.subject))}</b></p>
    <p class="ni">أعضاء الفريق (${c.names.length}): ${c.names.map(esc).join("، ")}</p>
    <h2 class="sub">السؤال الرئيسي</h2>
    <div class="q">${esc(t.mq)}<span>السؤال الذي يجيب عنه المشروع</span></div>
    <h2 class="sub">الأسئلة الفرعية</h2>
    <ol class="two">${t.subs.map(function(s){ return `<li>${esc(s)}</li>`; }).join("")}</ol>
    <h2 class="sub">توزيع الأدوار والمحاور</h2>
    <table class="acad">
      <thead><tr><th style="width:26%">العضو</th><th style="width:30%">دوره في الفريق</th><th>المحور الذي يكتبه</th></tr></thead>
      <tbody>${rolesRows}</tbody>
    </table>
    <h2 class="sub">أهداف المشروع</h2>
    <p>${t.obj.map(function(o,i){ return `(${i+1}) ${esc(o)}`; }).join(" &nbsp;·&nbsp; ")}</p>
    ${pageFoot(1)}
  </section>

  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">الجدول الزمني وأدوات التنفيذ</h1>
    <p class="ni">يقسّم المشروع على ست جلسات عمل داخل الجدول الدراسي، لكل جلسة مخرج مكتوب يُراجع قبل الانتقال إلى ما بعدها، ثم التسليم والعرض النهائي أمام الفصل.</p>
    <table class="acad">
      <thead><tr><th style="width:20%">الجلسة</th><th class="c" style="width:20%">التاريخ</th><th>المخرج المطلوب</th></tr></thead>
      <tbody>${sched}</tbody>
    </table>
    <h2 class="sub">أدوات جمع البيانات</h2>
    <ul class="tight">${t.tools.map(function(x){ return `<li>${esc(x)}</li>`; }).join("")}</ul>
    <h2 class="sub">المصادر الأولية للبحث (${t.src.length})</h2>
    <ul class="tight srcs">${t.src.slice(0,4).map(function(s){ return s.primary ? `<li><b>المرجع الأساسي:</b> «${esc(s.t)}»، ${esc(s.pub)}.</li>` : `<li>${s.sec ? ((t.src[0] && t.src[0].primary) ? "الكتاب المدرسي (مصدر ثانوي)" : "الكتاب المدرسي") : "مرجع مساند"}: «${esc(s.t)}»، <a class="u" dir="ltr" href="${esc(s.u)}" target="_blank" rel="noopener">${esc(prettyUrl(s.u))}</a></li>`; }).join("")}</ul>
    <p class="small">تُراجع الخطة مع المعلم المشرف قبل بدء التنفيذ، ويُسجَّل أي تعديل عليها في سجل المسودات والمراجعة الملحق بالتقرير النهائي.</p>
    ${pageFoot(2)}
  </section>`;
}

function axisOf(t, i){
  if (typeof AX !== "undefined" && AX[t.id] && AX[t.id][i]) return AX[t.id][i];
  return { p: [], q: [], ask: "" };
}
/* فقرة المحور قد تُكتب بصياغتين، فيُختار منها واحدة ببصمة الفريق */
function axTxt(v, c, salt){
  if (Array.isArray(v)) return v.length ? pickV(c.seed, salt, v) : "";
  return v || "";
}

/* ===== محرك تنويع الصياغة: يغيّر شكل الفقرة بنفس معناها، مثبت على بصمة الفريق ===== */
const SYNMAP = {
  "أغلب":["معظم","الغالبية من"], "معظم":["أغلب"], "كثير":["عدد كبير"], "كثيرة":["عديدة"],
  "الطلبة":["الطلاب"], "الطلاب":["الطلبة"], "يوضح":["يُبيّن","يكشف"], "يُظهر":["يُبيّن","يدل على"],
  "يبين":["يوضح"], "نسبة":["معدل"], "النسبة":["المعدل"], "بيانات":["أرقام"], "الأرقام":["البيانات"],
  "مهم":["ذا وزن"], "أهم":["أخطر"], "كبير":["واسع"], "كبيرة":["واسعة"], "ضعيف":["محدود"],
  "ضعيفة":["محدودة"], "يقضي":["يمضي"], "يقضون":["يمضون"], "يستخدم":["يستعمل"], "يستخدمون":["يستعملون"],
  "طريقة":["أسلوب"], "الطريقة":["الأسلوب"], "وسيلة":["أداة"], "دور":["شأن"], "الدور":["الشأن"],
  "لأن":["ذلك أن"], "لكن":["غير أن"], "لكنه":["غير أنه"], "أيضا":["كذلك"], "أيضًا":["كذلك"],
  "جدا":["للغاية"], "جدًا":["للغاية"], "يجب":["ينبغي"], "يمكن":["يُتاح"], "تؤكد":["تُشدد على"],
  "يؤكد":["يُشدد على"], "يظهر":["يتضح"], "واضح":["بيّن"], "واضحة":["بيّنة"], "قليل":["محدود"],
  "قليلة":["محدودة"], "مشكلة":["إشكالية"], "المشكلة":["الإشكالية"], "سبب":["عامل"], "أسباب":["عوامل"],
  "نتيجة":["حصيلة"], "النتيجة":["الحصيلة"], "أثر":["تأثير"], "تأثير":["أثر"], "مستوى":["حد"],
  "المستوى":["الحد"], "زيادة":["ارتفاع"], "انخفاض":["تراجع"], "يرى":["يرجّح"], "نرى":["نجد"],
  "مثل":["من قبيل"], "حيث":["إذ"], "إذ":["حيث"], "ثم":["بعد ذلك"], "أما":["فيما يخص"],
  "كل":["جميع"], "جميع":["كل"], "بعض":["جانب من"], "عدة":["عدد من"], "كذلك":["كذلك أيضًا"]
};
const CONN = ["ومن هنا، ","ولذلك، ","ويُلاحظ أن ","والأمر نفسه ينطبق على أن ","ويضاف إلى ذلك أن ","وفي هذا السياق، ","وعليه، ","والمهم في ذلك أن "];
function varyPara(txt, seed, salt){
  if (!txt) return txt;
  const r = rng(seed + salt*3571 + 37);
  // 1) مفردات مرادفة
  const toks = String(txt).split(/(\s+)/);
  for (let i=0;i<toks.length;i++){
    const m = /^([\u0621-\u064A]+)([.،:؛!؟]*)$/.exec(toks[i]);
    if (!m) continue;
    const opts = SYNMAP[m[1]];
    if (opts && r() < 0.5) toks[i] = opts[Math.floor(r()*opts.length)] + m[2];
  }
  let s = toks.join("");
  // 2) تقطيع الجمل الطويلة عند الفاصلة، برابط مختلف
  // 2) إعادة ترتيب أول جملتين، بشرط ألا تبدأ الثانية برابط يربطها بما قبلها
  const parts = s.split(/(?<=\.)\s+/).filter(function(x){ return x.trim(); });
  return parts.join(" ");
}
/* جملة ختامية مختلفة لكل فقرة داخل المستند، ومختلفة بين الفرق */
function closeLine(c, idx){
  if (typeof CLOSES === "undefined" || !CLOSES.length) return "";
  __pickTick.calls++;
  if (__pickTick.calls % 2 === 0) return "";
  return __pickUnused("c", CLOSES, c, idx);
}
var __pickTick = { b: {}, c: {}, calls: 0 };
function __pickStart(){ __pickTick = { b: {}, c: {}, calls: 0 }; }
function __pickUnused(kind, pool, c, idx){
  var used = __pickTick[kind], n = pool.length;
  if (!n) return "";
  var start = hashSeed(kind + c.seed + ":" + idx) % n;
  for (var k = 0; k < n; k++){
    var j = (start + k) % n;
    if (!used[j]) { used[j] = 1; return pool[j]; }
  }
  return "";
}
function bridgeLine(c, idx){
  if (typeof BRIDGES === "undefined" || !BRIDGES.length) return "";
  return __pickUnused("b", BRIDGES, c, idx);
}
/* تدس جملة ربط بين جمل الفقرة كلها، فلا يبقى مقطع مشترك طويل بين مستندين */
function withBridges(txt, c, base){
  if (!txt) return "";
  // نقاط قطع آمنة لغويًا: «بل» و«لكن» و«لأن» و«كما» تصلح بداية جملة
  // لا نقطع الجملة إلا عند روابط تصلح فعلًا بداية جملة عربية
  const s = String(txt).replace(/، (لكن|كما|فإن) /g, ". $1 ");
  const parts = s.split(/(?<=\.)\s+/).filter(function(x){ return x.trim(); });
  if (parts.length < 2) return txt;
  const out = [parts[0]];
  for (let i=1;i<parts.length;i++){
    if (i === 1 && parts.length > 2) out.push(bridgeLine(c, base + i*5));
    out.push(parts[i]);
  }
  return out.join(" ");
}
function iv(kind, c){
  const V = (typeof INTRO_V !== "undefined") && INTRO_V[c.topic.id];
  const base = c.topic[kind] || "";
  if (V && V[kind] && V[kind].length) return pickV(c.seed, 170 + kind.length, V[kind]);
  return base;
}
/* دمج بيانات المواضيع الجديدة في الخرائط العامة */
if (typeof AX_T5 !== "undefined") { AX.t5 = AX_T5; }
if (typeof LAB_T5 !== "undefined") { LAB.t5 = LAB_T5; }
if (typeof INTRO_T5 !== "undefined") { INTRO_V.t5 = INTRO_T5; }
if (typeof AX_T6 !== "undefined") { AX.t6 = AX_T6; }
if (typeof LAB_T6 !== "undefined") { LAB.t6 = LAB_T6; }
if (typeof INTRO_T6 !== "undefined") { INTRO_V.t6 = INTRO_T6; }
if (typeof AX_T7 !== "undefined") { AX.t7 = AX_T7; }
if (typeof LAB_T7 !== "undefined") { LAB.t7 = LAB_T7; }
if (typeof INTRO_T7 !== "undefined") { INTRO_V.t7 = INTRO_T7; }
if (typeof AX_T8 !== "undefined") { AX.t8 = AX_T8; }
if (typeof LAB_T8 !== "undefined") { LAB.t8 = LAB_T8; }
if (typeof INTRO_T8 !== "undefined") { INTRO_V.t8 = INTRO_T8; }
if (typeof AX_T9 !== "undefined") { AX.t9 = AX_T9; }
if (typeof LAB_T9 !== "undefined") { LAB.t9 = LAB_T9; }
if (typeof INTRO_T9 !== "undefined") { INTRO_V.t9 = INTRO_T9; }
if (typeof AX_T10 !== "undefined") { AX.t10 = AX_T10; }
if (typeof AX_H1 !== "undefined") { AX.h1 = AX_H1; }
if (typeof AX_H2 !== "undefined") { AX.h2 = AX_H2; }
if (typeof AX_H3 !== "undefined") { AX.h3 = AX_H3; }
if (typeof AX_H4 !== "undefined") { AX.h4 = AX_H4; }
if (typeof AX_H5 !== "undefined") { AX.h5 = AX_H5; }
if (typeof AX_H6 !== "undefined") { AX.h6 = AX_H6; }
if (typeof AX_H7 !== "undefined") { AX.h7 = AX_H7; }
if (typeof AX_H8 !== "undefined") { AX.h8 = AX_H8; }
if (typeof AX_H9 !== "undefined") { AX.h9 = AX_H9; }
if (typeof AX_H10 !== "undefined") { AX.h10 = AX_H10; }
if (typeof AX_E1 !== "undefined") { AX.e1 = AX_E1; }
if (typeof AX_E2 !== "undefined") { AX.e2 = AX_E2; }
if (typeof AX_E3 !== "undefined") { AX.e3 = AX_E3; }
if (typeof AX_E4 !== "undefined") { AX.e4 = AX_E4; }
if (typeof AX_E5 !== "undefined") { AX.e5 = AX_E5; }
if (typeof AX_E6 !== "undefined") { AX.e6 = AX_E6; }
if (typeof AX_E7 !== "undefined") { AX.e7 = AX_E7; }
if (typeof AX_E8 !== "undefined") { AX.e8 = AX_E8; }
if (typeof AX_E9 !== "undefined") { AX.e9 = AX_E9; }
if (typeof AX_E10 !== "undefined") { AX.e10 = AX_E10; }
if (typeof LAB_T10 !== "undefined") { LAB.t10 = LAB_T10; }
if (typeof INTRO_T10 !== "undefined") { INTRO_V.t10 = INTRO_T10; }
/* ===== القائمة الرسمية للعربي: السؤال الرئيسي والزوايا الخمس =====
   المصدر في ملف official.js. بنبدّل السؤال والمحاور، وبنعيد ترتيب نص المحاور
   بنفس الترتيب عشان يفضل كل نص تحت عنوانه الصح. */
/* ===== المحاور الرسمية: النص الرسمي للزاوية + تحليل الفريق تحته =====
   OFFICIAL_AX_MAP في spec/officialAx_*.js. لما المحور يتوفر، بنستبدل محاور
   الموضوع ونص تحليلها مع بعض، عشان العنوان والنص يفضلوا متطابقين. */
function applyOfficialAxes(){
  if (typeof OFFICIAL_AX_MAP === "undefined") return;
  TOPICS.forEach(function(t){
    const blocks = OFFICIAL_AX_MAP[t.id];
    if (!blocks || blocks.length !== 5) return;
    t.axes = blocks.map(function(b){ return b.t; });
    AX[t.id] = blocks;
    if (typeof OFFICIAL_TOPICS !== "undefined" && OFFICIAL_TOPICS.ar) {
      const o = OFFICIAL_TOPICS.ar.filter(function(x){ return x.t === t.t; })[0];
      if (o && o.mq) { t.mq = o.mq; t.lo = o.lo || ""; }
    }
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyOfficialAxes);
else applyOfficialAxes();
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wireOfficialSubjects);
else wireOfficialSubjects();
if (typeof OFFICIAL_AR !== "undefined") {
  TOPICS.forEach(function(t){
    const o = OFFICIAL_AR[t.id];
    if (!o) return;
    if (o.mq) t.mq = o.mq;
    if (o.angles && o.angles.length === 5) t.axes = o.angles.slice();
    if (o.order && AX[t.id] && AX[t.id].length) {
      const old = AX[t.id];
      AX[t.id] = o.order.map(function(k){ return old[k]; });
    }
  });
}
function qLabel(c, i){
  const L = (typeof LAB !== "undefined") && LAB[c.topic.id];
  if (L && L.qs && L.qs[i]) return L.qs[i];
  return (c.rows && c.rows[i]) ? c.rows[i].q : "";
}
function oLabel(c, i, j){
  const L = (typeof LAB !== "undefined") && LAB[c.topic.id];
  if (L && L.os && L.os[i] && L.os[i][j]) return L.os[i][j];
  return (c.rows && c.rows[i]) ? c.rows[i].o[j] : "";
}
function perm(n, seed){
  const arr = []; for (let i=0;i<n;i++) arr.push(i);
  const r = rng(seed + 977);
  for (let i=n-1;i>0;i--){ const j = Math.floor(r()*(i+1)); const t=arr[i]; arr[i]=arr[j]; arr[j]=t; }
  return arr;
}
/* اختيار محور مختلف لكل عضو، وترتيبه يتغيّر مع بصمة الفريق */
function axisIndex(c, i){
  const n = (c.topic.axes || []).length || 1;
  return (i + (c.seed % n)) % n;
}
/* اختيار صياغة واحدة من عدة صياغات بنفس المعنى، مثبتة على بصمة الفريق */
function pickV(seed, salt, arr){
  if (!arr || !arr.length) return "";
  const r = rng(seed + salt*7919 + 101);
  return arr[Math.min(arr.length-1, Math.floor(r()*arr.length))];
}
function axisData(c, a){
  if (!a.q || !a.q.length) return "";
  const parts = [];
  a.q.forEach(function(qi){
    const r = c.rows[qi];
    if (!r) return;
    if (r.p){
      const m = Math.max.apply(null, r.p), j = r.p.indexOf(m);
      const qf = pickV(c.seed, 30+qi, ["في سؤال","وفي سؤال","أما في سؤال"]);
      const vf = pickV(c.seed, 50+qi, ["كانت الإجابة الغالبة","فقد وقعت أغلب الإجابات على","فجاءت الإجابة الغالبة"]);
      parts.push(`${qf} «${qLabel(c,qi)}» ${vf} «${oLabel(c,qi,j)}» بنسبة ${m}% (${r.cnt[j]} من ${r.tot} إجابة)`);
    } else {
      parts.push(`سؤال «${qLabel(c,qi)}» يُفرَّغ في جدول النتائج بعد تطبيق الاستبيان`);
    }
  });
  if (!parts.length) return "";
  const lead = c.real
    ? pickV(c.seed, 21, ["وفي بيانات الفريق عن هذا المحور: ", "وتقول إجابات العينة في هذا المحور: ", "وأما ما ظهر في إجابات العينة عن هذا المحور فهو: "])
    : pickV(c.seed, 22, ["ويُقاس هذا المحور بأسئلة الاستبيان التي تُفرَّغ قبل التسليم: ", "ويُبنى هذا المحور على أسئلة الاستبيان التي تُفرَّغ قبل التسليم: "]);
  const close = c.real
    ? pickV(c.seed, 23, ["وهذه الأرقام هي أرضية الحكم في هذا الجزء، وليست انطباعًا من الفريق.", "وعلى هذه الأرقام يقوم حكم هذا الجزء، لا على انطباع أحد أعضاء الفريق.", "وهذه النسب هي ما بُني عليه ما يلي، لا تقديرًا شخصيًا."])
    : pickV(c.seed, 24, ["ولذلك لا يُحكم في هذا المحور إلا بعد تفريغ الإجابات فعليًا.", "ويبقى الحكم في هذا المحور مؤجلًا حتى تُفرَّغ الإجابات."]);
  return `<p>${lead}${parts.join("، ")}. ${close}</p>`;
}
function prettyUrl(u){
  try { const d = decodeURIComponent(u); return /[\u0600-\u06ff]/.test(d) ? d : u; } catch(e){ return u; }
}
function axisTable(c, a){
  if (!c.real || !a.q || !a.q.length) return "";
  const qOrder = perm(a.q.length, c.seed + (a.q[0]||0));
  const rows = qOrder.map(function(oi2){
    const qi = a.q[oi2];
    const r = c.rows[qi];
    if (!r || !r.p) return "";
    const m = Math.max.apply(null, r.p), j = r.p.indexOf(m);
    const all = perm(r.o.length, c.seed + qi).map(function(oo){ return esc(oLabel(c,qi,oo))+" "+r.p[oo]+"%"; }).join(" · ");
    return `<tr><td>${esc(qLabel(c,qi))}<br><span class="opts">${all}</span></td><td>${esc(oLabel(c,qi,j))}</td><td class="c">${m}%</td><td class="c">${r.cnt[j]} من ${r.tot}</td></tr>`;
  }).filter(Boolean).join("");
  if (!rows) return "";
  return `<div class="cap"><b>جدول:</b> ${pickV(c.seed, 160, ["توزيع إجابات العينة في أسئلة هذا المحور","إجابات العينة موزعة على أسئلة هذا المحور","توزيع الخيارات في أسئلة هذا المحور"])} (ن = ${c.n})${c.demo ? '، <b>بيانات تجريبية للعرض، تُستبدل بأرقام الفريق بعد تفريغ الاستبيان.</b>' : ''}</div>
  <table class="acad"><thead><tr><th>السؤال وتوزيع الخيارات</th><th>الإجابة الغالبة</th><th class="c" style="width:12%">النسبة</th><th class="c" style="width:15%">عدد الإجابات</th></tr></thead>
  <tbody>${rows}</tbody></table>`;
}
function axisMethod(c, a){
  if (!a || !a.q || !a.q.length) return "";
  const qs = a.q.filter(function(qi){ return c.rows && c.rows[qi]; }).map(function(qi){ return "«" + qLabel(c, qi) + "»"; });
  if (!qs.length) return "";
  const lead = pickV(c.seed, 71, ["طريقة قياس هذا المحور: ", "ويُقاس هذا المحور عمليًا بـ", "وأداة هذا المحور في الميدان: "]);
  const tail = pickV(c.seed, 72, [
    "، وتُفرَّغ الإجابات قبل التسليم في جدول النتائج، ويُقرأ المحور مع بقية المحاور لأن الفرق بينها هو ما يعطي النسبة معناها.",
    "، وتُجمع الإجابات من عينة الفصل ثم تُفرَّغ في جدول النتائج، ولا يُحكم على المحور منفصلًا عن الأربعة الأخرى.",
    "، ويُفرَّغ كل سؤال في جدول النتائج قبل المناقشة، ويُقارن ناتج هذا المحور بناتج المحاور الأخرى قبل أي توصية."
  ]);
  return `<p class="small">${esc(lead + qs.join(" و") + tail)}</p>`;
}
function rolePara(c, i){
  const role = (c.roles[i] || ROLES[0]).role;
  const nm = esc(c.names[i]), rn = esc(role.n), t0 = esc(role.t[0]), t1 = esc(role.t[1] || "");
  const forms = [
    `يتولّى ${nm} داخل الفريق مهمة «${rn}»: ${t0}`,
    `مهمة ${nm} في هذا الفريق «${rn}»، ومنها جاء اختياره لهذا المحور: ${t0}`,
    `أُسند إلى ${nm} دور «${rn}»، وهو الدور الذي ربطه بهذا المحور: ${t0}`,
    `وداخل الفريق، مهمة ${nm} هي «${rn}»، ومنها جاء هذا المحور: ${t0}`
  ];
  const tails = [
    "وقد راجع ما جمعه مع بقية الفريق قبل كتابته، فما في هذا الجزء ليس عملًا منفردًا بل نتيجة تقسيم واضح.",
    "وعرض ما وصل إليه على الفريق في جلسة المراجعة، فأُضيف إليه ما يحتاج إضافة وأُصلح ما يحتاج تصحيحًا.",
    "وقد أُتيح له وقت كافٍ في الجدول الزمني، لأن هذا المحور يحتاج قراءة لا جمع أرقام فقط.",
    "وكان عليه أن يشرح للفريق مصدر كل رقم أورده، وهذا الشرط هو ما جعل البيانات قابلة للمراجعة."
  ];
  return `<p>${pickV(c.seed, 11 + i, forms)} ${pickV(c.seed, 13 + i, tails)} ${esc(closeLine(c, i + 7))}</p>`;
}

function roleParaPlain(c, i){
  const role = (c.roles[i] || ROLES[0]).role;
  return `ويتولّى ${c.names[i]} داخل الفريق مهمة «${role.n}»، ومنها جاء اختياره لهذا المحور، وقد راجع ما جمعه مع بقية الفريق قبل كتابته.`;
}
function projectDoc(c){ __pickStart();
  const t = c.topic;
  const n = c.names.length;
  const pIntro = 3;
  /* توزيع الصفحات: الإجمالي 16 دائمًا، ولا يقل نصيب العضو عن صفحة كاملة */
  const perM = (n >= 6) ? 1 : 2;
  const extraTotal = Math.max(16 - (6 + perM*n), 0);
  /* الأولوية لصفحات الخاتمة (جدول النتائج + مناقشة النتائج)، والباقي للمقدمة */
  const exConcl = Math.min(extraTotal, 2);
  const exIntro = Math.max(Math.min(extraTotal - exConcl, 2), 0);
  const pFirstMember = 4 + exIntro;
  const pConcl = pFirstMember + perM*n;
  const pResults = exConcl >= 1 ? pConcl + 1 : 0;
  const pDiscuss = exConcl >= 2 ? pConcl + 2 : 0;
  const pRefs = pConcl + exConcl + 1;
  const pLog = pRefs + 1;
  const pFollow = pLog + 1;
  const pAI = pLog + 2;
  const pTotal = pAI;

  /* --- صفحات الأعضاء --- */
  const memberPages = [];
  const mOrd = perm(n, c.seed + 5);
  mOrd.forEach(function(i, k){
    const name = c.names[i];
    const ai = axisIndex(c, i);
    const a = axisOf(t, ai);
    const axisTitle = (t.axes && t.axes[ai]) ? t.axes[ai] : "محور من محاور الموضوع";
    const pArr = (a.p || []).map(function(x,k){ return varyPara(axTxt(x, c, 200 + i*7 + k), c.seed, i*10+k+1); });
    if (pArr.length > 1 && pickV(c.seed, i+3, [0,1]) === 1) void 0;
    const paras = pArr.map(function(x,pi){ return `<p>${esc(withBridges(x, c, k*11+pi*3))} ${esc(closeLine(c, k*3+pi))}</p>`; }).join("");
    const sPerm = perm((t.src||[]).filter(function(x){ return !x.primary; }).length, c.seed + k*13 + 3);
    const srcs = sPerm.slice(0,3).map(function(x){ return t.src.filter(function(y){ return !y.primary; })[x]; });
    const srcList = srcs.map(function(s){ return `<li>${s.sec ? ((t.src[0] && t.src[0].primary) ? "الكتاب المدرسي (مصدر ثانوي)" : "الكتاب المدرسي") : "مرجع مساند"}: «${esc(s.t)}»، <a class="u" dir="ltr" href="${esc(s.u)}" target="_blank" rel="noopener">${esc(prettyUrl(s.u))}</a></li>`; }).join("");
    const p1 = pFirstMember + k*perM, p2 = p1 + 1;
    if (perM === 2) memberPages.push(`
  <section class="page">
    ${pageHead(c)}
    <div class="kicker">${pickV(c.seed, 100+k, ["البحث الفردي", "الجزء الفردي", "الورقة الفردية"])} (${k+1})، إعداد: ${esc(name)}</div>
    <h1 class="sec">${esc(axisTitle.replace(/\.$/,""))}</h1>
    ${(k===0 && t.lo) ? `<p class="small">النتيجة التعليمية المستهدفة: ${esc(t.lo)}</p>` : ""}
    ${paras}
    ${axTxt(a.p3, c, 260+k) ? `<h2 class="sub">${pickV(c.seed, 110+k, ["تحليل هذا المحور","قراءة تحليلية في هذا المحور","تحليل ما ورد في هذا المحور"])}</h2><p>${esc(withBridges(varyPara(axTxt(a.p3, c, 260+k), c.seed, 120+k), c, k*11+9))} ${esc(closeLine(c, k*3+2))}</p>` : ""}
    ${axisData(c, a)}
    ${axisTable(c, a)}
    ${(!c.real) ? axisMethod(c, a) : ""}
    ${pageFoot(p1)}
  </section>`);
    if (perM === 1){
      memberPages.push(`
  <section class="page">
    ${pageHead(c)}
    <div class="kicker">${pickV(c.seed, 100+k, ["البحث الفردي", "الجزء الفردي", "الورقة الفردية"])} (${k+1})، إعداد: ${esc(name)}</div>
    <h1 class="sec">${esc(axisTitle.replace(/\.$/,""))}</h1>
    ${(k===0 && t.lo) ? `<p class="small">النتيجة التعليمية المستهدفة: ${esc(t.lo)}</p>` : ""}
    <p>${esc(withBridges(pArr[0] || "", c, k*11))} ${esc(closeLine(c, k*3))}</p>
    ${axisData(c, a)}
    <p>${esc(varyPara(axTxt(a.sum, c, 300+k), c.seed, 130+k))} ${esc(closeLine(c, k + 11))}</p>
    ${axTxt(a.ask, c, 330+k) ? `<div class="q">${esc(axTxt(a.ask, c, 330+k))}<span>سؤال يطرحه ${esc(name)} في المناقشة</span></div>` : ""}
    <p class="small">${esc(roleParaPlain(c, i))}</p>
    <h2 class="sub">المصادر التي استند إليها هذا الجزء</h2>
    <ul class="tight srcs">${srcList || "<li>تُستكمل قائمة المصادر عند التسليم.</li>"}</ul>
    ${pageFoot(p1)}
  </section>`);
      return;
    }
    memberPages.push(`
  <section class="page mbr2">
    ${pageHead(c)}
    <h2 class="sub">قراءة العضو في هذا المحور</h2>
    ${rolePara(c, i)}
    <h2 class="sub">خلاصة هذا الجزء</h2>
    <p>${esc(varyPara(axTxt(a.sum, c, 300+k), c.seed, 130+k) || "ما سبق يصف هذا المحور من داخل مدرستنا وبأرقام الفريق نفسه، ويترك للمناقشة سؤالًا واضحًا يمكن الإجابة عنه بالدليل لا بالرأي.")} ${esc(closeLine(c, k + 11))}</p>
    <p class="small">${esc(closeLine(c, i + 19))}</p>
    ${axTxt(a.ask, c, 330+k) ? `<div class="q">${esc(axTxt(a.ask, c, 330+k))}<span>سؤال يطرحه ${esc(name)} في المناقشة</span></div>` : ""}
    ${axTxt(a.p2, c, 360+k) ? `<h2 class="sub">${pickV(c.seed, 140+k, ["ما يضيفه هذا الجزء","إضافة يلزم تسجيلها هنا","ملاحظة على حدود هذا الجزء"])}</h2><p>${esc(withBridges(axTxt(a.p2, c, 360+k), c, k*13+5))}</p>` : ""}
    <h2 class="sub">المصادر التي استند إليها هذا الجزء</h2>
    <ul class="tight srcs">${srcList || "<li>تُستكمل قائمة المصادر عند التسليم.</li>"}</ul>
    ${pageFoot(p2)}
  </section>`);
  });

  /* --- صفحة الفهرس --- */
  const tocRows = [];
  tocRows.push(`<tr><td class="nm">المقدمة المشتركة</td><td class="c">${pIntro}</td></tr>`);
  if (exIntro >= 1) tocRows.push(`<tr><td class="nm">منهجية البحث وأدوات الجمع</td><td class="c">4</td></tr>`);
  if (exIntro >= 2) tocRows.push(`<tr><td class="nm">الإطار النظري والمصادر</td><td class="c">5</td></tr>`);
  mOrd.forEach(function(i,k){
    const name = c.names[i];
    const axisTitle = (t.axes && t.axes[axisIndex(c,i)]) ? t.axes[axisIndex(c,i)].replace(/\.$/,"") : "محور";
    const range = perM === 2 ? `${pFirstMember + k*2}-${pFirstMember + k*2 + 1}` : `${pFirstMember + k}`;
    tocRows.push(`<tr><td class="nm">البحث الفردي (${k+1}): ${esc(axisTitle)}<br><span class="opts">إعداد: ${esc(name)}، ${esc((c.roles[i]||ROLES[0]).role.n)}</span></td><td class="c">${range}</td></tr>`);
  });
  tocRows.push(`<tr><td class="nm">الخلاصة المشتركة: النتائج والتوصيات</td><td class="c">${pConcl}</td></tr>`);
  if (exConcl >= 1) tocRows.push(`<tr><td class="nm">جدول النتائج العام</td><td class="c">${pResults}</td></tr>`);
  if (exConcl >= 2) tocRows.push(`<tr><td class="nm">مناقشة النتائج وحدود البحث</td><td class="c">${pDiscuss}</td></tr>`);
  tocRows.push(`<tr><td class="nm">المراجع والمصادر</td><td class="c">${pRefs}</td></tr>`);
  tocRows.push(`<tr><td class="nm">ملحق (أ): سجل المسودات والمراجعة</td><td class="c">${pLog}</td></tr>`);
  tocRows.push(`<tr><td class="nm">ملحق (ب): كشكول متابعة الفريق</td><td class="c">${pFollow}</td></tr>`);
  tocRows.push(`<tr><td class="nm">ملحق (ج): استمارة الإفصاح عن استخدام الذكاء الاصطناعي</td><td class="c">${pAI}</td></tr>`);

  /* --- صفحة المقدمة المشتركة --- */
  const rolesRows = mOrd.map(function(i,k){
    const name = c.names[i];
    const axisTitle = (t.axes && t.axes[axisIndex(c,i)]) ? t.axes[axisIndex(c,i)].replace(/\.$/,"") : "";
    return `<tr><td class="nm">${esc(name)}</td><td>${esc((c.roles[i]||ROLES[0]).role.n)}</td><td>${esc(axisTitle)}</td><td class="c">${perM === 2 ? (pFirstMember + k*2) + "-" + (pFirstMember + k*2 + 1) : (pFirstMember + k)}</td></tr>`;
  }).join("");

  const introPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">المقدمة المشتركة</h1>
    <p>${esc(withBridges(iv("hook", c), c, 41))}</p>
    <p>${esc(withBridges(iv("problem", c), c, 47))}</p>
    <div class="q">${esc(iv("mq", c))}<span>السؤال الرئيسي للمشروع</span></div>
    <p class="small" style="margin-top:2mm"><b>${esc(lessonLine(t, c.subject))}</b></p>
    <h2 class="sub">أهداف المشروع وأدواته</h2>
    <p>${c.real
      ? withBridges(pickV(c.seed, 84, [
          `يهدف المشروع إلى قياس الظاهرة عند عينة من طلبة المدرسة ووصفها وصفًا يمكن البناء عليه، وقد جمع الفريق بياناته بنفسه من ${c.n} طالبًا وطالبة، بمشاركة تطوعية وبلا ذكر أسماء، مستعينًا بـ${esc(perm(t.tools.length, c.seed+29).map(function(ti){ return t.tools[ti].replace(/[.،]$/,""); }).join("، "))}.`,
          `والهدف من هذا المشروع قياس الظاهرة على عينة من طلبة المدرسة ووصفها وصفًا يصلح أساسًا للتعميم داخل المدرسة، وقد جمع الفريق أرقامه بنفسه من ${c.n} طالبًا وطالبة، بمشاركة اختيارية ومن غير ذكر أسماء، معتمدًا على ${esc(perm(t.tools.length, c.seed+29).map(function(ti){ return t.tools[ti].replace(/[.،]$/,""); }).join("، "))}.`,
          `ويقيس المشروع الظاهرة عند عينة من طلبة المدرسة، واصفًا إياها وصفًا يمكن البناء عليه، وقد تولّى الفريق جمع بياناته من ${c.n} طالبًا وطالبة بأنفسهم، بمشاركة تطوعية وبلا أسماء.`]), c, 53)
      : pickV(c.seed, 85, [
          `يهدف المشروع إلى قياس الظاهرة عند عينة من طلبة المدرسة ووصفها وصفًا يمكن البناء عليه، ويجمع الفريق بياناته بنفسه، وتُفرَّغ النتائج قبل التسليم.`,
          `ويستهدف المشروع قياس الظاهرة عند عينة من طلبة المدرسة ووصفها وصفًا يصلح للبناء عليه، ويجمع الفريق أرقامه بنفسه، ثم تُفرَّغ النتائج قبل التسليم.`])}</p>
    <h2 class="sub">توزيع الأدوار والمحاور</h2>
    <table class="acad${n >= 6 ? " tight" : ""}">
      <thead><tr><th>العضو</th><th>الدور</th><th>المحور الذي يكتبه</th><th class="c" style="width:14%">الصفحات</th></tr></thead>
      <tbody>${rolesRows}</tbody>
    </table>
    <p class="small">${pickV(c.seed, 155, ["التقييم فردي: كل عضو مسؤول عن محوره، والعمل المشترك مسؤولية الفريق كله.","والتقييم فردي في المحاور، والأجزاء المشتركة مسؤولية جماعية.","ويُقيَّم كل عضو على محوره، والمقدمة والخلاصة والمراجع عمل الفريق.","ولكل عضو محوره الذي يُسأل عنه، والأجزاء المشتركة يُسأل عنها الفريق.","ويُحاسب كل عضو على جزئه، أما المقدمة والخلاصة والمراجع فعمل جماعي.","ويُسأل كل عضو عن محوره، وتُسأل الجماعة عن الأجزاء المشتركة."])}</p>
    ${pageFoot(pIntro)}
  </section>`;

  /* --- صفحة الفهرس --- */
  const indexPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">الفهرس</h1>
    <table class="acad">
      <thead><tr><th>البند</th><th class="c" style="width:18%">الصفحة</th></tr></thead>
      <tbody>${tocRows.join("")}</tbody>
    </table>
    <p class="small" style="margin-top:6mm">${pickV(c.seed, 157, ["عدد صفحات التقرير","ويبلغ عدد صفحات التقرير","ويقع التقرير في"])} ${pTotal} ${pickV(c.seed, 158, ["صفحة.","صفحة من غير الملحق.","صفحة بالملحق."])} ${c.real ? pickV(c.seed, 159, ["وحجم النص في نطاق المطلوب (3000-5000 كلمة).","والنص يقع داخل المدى المطلوب (3000-5000 كلمة)."]) : "وحجم النص يُستكمل بعد تفريغ نتائج الاستبيان."}</p>
    ${pageFoot(2)}
  </section>`;

  /* --- الخلاصة المشتركة --- */
  /* شيل جملة الرأي/التفسير من نتيجة الاستبيان، سيب الرقم والحقيقة بس */
  function opinionCut(str){
    var t = String(str || "");
    var m = t.search(/[،.]?\s*(?:وده يعني|وهذا يعني|ويعني إن|ويعني أن|مما يدل على|وده يدل على|وهذا يدل على|وده مؤشر على|وهذا مؤشر على)/);
    return (m > 40 ? t.slice(0, m) : t).trim();
  }

  const findings = !c.real
    ? `<li>تتُكتب هنا أهم النتائج بعد تفريغ الاستبيان، وكل نتيجة مربوطة بنسبة من جدول النتائج.</li>`
    : c.rows.map(function(r,i){
        if (!r.p) return "";
        const top = Math.max.apply(null, r.p), j = r.p.indexOf(top);
        const f = t.finds.find(function(x){ return x.i === i; });
        const dom = (DOM[t.id] && DOM[t.id][i]) || 0;
        if (f && j === dom) return `<li>${esc(varyPara(opinionCut(f.x), c.seed, 60+i))} <span class="pc">(نسبة الاختيار الأعلى: ${top}%)</span></li>`;
        return `<li>${pickV(c.seed, 70+i, ["الإجابة الغالبة في هذا السؤال كانت ", "وكانت الإجابة الغالبة هنا ", "وأغلب الإجابات في هذا السؤال وقعت على "])}«${esc(r.o[j])}» بنسبة ${top}% (${r.cnt[j]} من ${r.tot} إجابة).</li>`;
      }).filter(Boolean).slice(0,3).join("");
  const resRows = perm(c.rows.length, c.seed).map(function(i){
    const r = c.rows[i];
    if (r.p){
      const m = Math.max.apply(null, r.p), j = r.p.indexOf(m);
      return `<tr><td>${esc(qLabel(c,i))}</td><td>${esc(oLabel(c,i,j))}</td><td class="c">${m}%</td><td class="c">${r.cnt[j]} من ${r.tot}</td></tr>`;
    }
    return `<tr><td>${esc(qLabel(c,i))}</td><td class="c">-</td><td class="c">-</td><td class="c">-</td></tr>`;
  }).join("");

  const recsOrdered = (function(){
    const arr = (t.recs || []).slice();
    const k = c.seed % (arr.length || 1);
    return arr.slice(k).concat(arr.slice(0, k));
  })();
  const conclPage = `
  <section class="page concl">
    ${pageHead(c)}
    <h1 class="sec">الخلاصة المشتركة: النتائج والتوصيات</h1>
    ${c.real ? pickV(c.seed, 81, [`<p class="ni">طُبِّق الاستبيان على ${c.n} طالبًا وطالبة، ويجمع الجدول التالي الإجابة الغالبة في كل سؤال ونسبتها من إجمالي الإجابات الصحيحة فيه.</p>`, `<p class="ni">وشمل الاستبيان ${c.n} طالبًا وطالبة، ويُحصي الجدول التالي أكثر الإجابات تكرارًا في كل سؤال مع نسبتها من مجموع الإجابات الصحيحة.</p>`, `<p class="ni">وقد بلغ عدد من شاركوا في الاستبيان ${c.n} طالبًا وطالبة، وفي الجدول التالي الإجابة الغالبة لكل سؤال ونسبتها من الإجابات الصحيحة.</p>`, `<p class="ni">وشارك في الاستبيان ${c.n} طالبًا وطالبة، ويُحصي الجدول التالي أكثر الإجابات تكرارًا في كل سؤال مع نسبتها من مجموع الإجابات الصحيحة.</p>`, `<p class="ni">وأجاب عن الاستبيان ${c.n} طالبًا وطالبة، ويجمع الجدول التالي الإجابة الغالبة في كل سؤال ونصيبها من الإجابات الصحيحة.</p>`, `<p class="ni">وقد شارك ${c.n} طالبًا وطالبة في الاستبيان، والجدول التالي يُبيّن الإجابة الأكثر تكرارًا في كل سؤال ونسبتها من مجموع الإجابات الصحيحة.</p>`]) : `<p class="ni">يجمع الجدول التالي أسئلة الاستبيان وأماكن نتائجها، وتُكتب الأرقام بعد تفريغ إجابات الفريق الفعلية، ولا تُكتب من تلقاء نفسها.</p>`}
    <div class="cap"><b>جدول:</b> ${pickV(c.seed, 82, ["الإجابة الغالبة في أسئلة الاستبيان الثمانية", "الإجابات الغالبة في أسئلة الاستبيان الثمانية", "توزيع الإجابات الغالبة على أسئلة الاستبيان"])} (ن = ${c.real ? c.n : "-"})</div>
    <table class="acad">
      <thead><tr><th style="width:52%">السؤال</th><th>الإجابة الغالبة</th><th class="c" style="width:12%">النسبة</th><th class="c" style="width:15%">عدد الإجابات</th></tr></thead>
      <tbody>${resRows}</tbody>
    </table>
    <div class="tnote">${c.demo ? '<b>بيانات تجريبية للعرض، تُستبدل بأرقام الفريق بعد تفريغ الاستبيان.</b> ' : ''}${pickV(c.seed, 156, ["المصدر: استبيان الفريق. النسب محسوبة من إجمالي الإجابات الصحيحة في كل سؤال، ولا تُعمَّم على مستوى الجمهورية؛ قيمتها أنها تصف واقع المدرسة بدقة.","المصدر: استبيان الفريق نفسه. وكل نسبة محسوبة من مجموع الإجابات الصحيحة في سؤالها، ولا تصلح للتعميم على مستوى الجمهورية؛ إنما تصف مدرستنا وصفًا دقيقًا.","من استبيان الفريق: النسب مأخوذة من مجموع الإجابات الصحيحة في كل سؤال، وهي تصف واقع المدرسة لا واقع الجمهورية."])}</div>
    <h2 class="sub">أهم النتائج</h2>
    <ul class="tight">${findings}</ul>
    <h2 class="sub">التوصيات</h2>
    <ol class="recs">${recsOrdered.map(function(r){ return `<li>${esc(varyPara(r, c.seed, 90))}</li>`; }).join("")}</ol>
    ${pageFoot(pConcl)}
  </section>`;

  /* --- المراجع --- */
  const refPrimary = (t.src||[]).filter(function(x){ return x.primary; });
  const refBook = (t.src||[]).filter(function(x){ return !x.primary && x.sec; });
  const refSupportAll = (t.src||[]).filter(function(x){ return !x.primary && !x.sec; });
  const refOrder = refPrimary.concat(refBook).concat(perm(refSupportAll.length, c.seed + 9).map(function(i){ return refSupportAll[i]; }));
  const refItems = refOrder.map(function(s,k){
    if (s.primary) return `<p class="ni" style="margin-bottom:3mm"><b>${k+1}.</b> <b>المرجع الأساسي:</b> «${esc(s.t)}»، ${esc(s.pub)}.</p>`;
    const lead = s.sec ? (refPrimary.length ? "الكتاب المدرسي (مصدر ثانوي، مربوط بالدرس)" : "الكتاب المدرسي") : "مرجع مساند";
    return `<p class="ni" style="margin-bottom:3mm"><b>${k+1}.</b> ${esc(lead)}: «${esc(s.t)}». متاح على: <a dir="ltr" href="${esc(s.u)}" target="_blank" rel="noopener" style="unicode-bidi:embed;color:inherit;text-decoration:none">${esc(s.u)}</a>، ${pickV(c.seed, 140+k, ["تم الاطلاع في " + c.monthTxt + ".","اطَّلع عليه الفريق في " + c.monthTxt + ".","رُوجع في " + c.monthTxt + "."])}</p>`;
  });
  const half = Math.ceil(refItems.length/2);
  const refsPageA = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">المراجع والمصادر</h1>
    <p class="small">${pickV(c.seed, 190, [
      "تُوثَّق المصادر في هذا التقرير بتنسيق واحد ثابت: الجهة أو الباحث، ثم العنوان بين علامتي تنصيص، ثم رابط الوصول وتاريخ الاطلاع. وعلى الفريق أن يفتح كل رابط في هذه القائمة قبل التسليم ويتأكد أنه يحمل المعلومة المنسوبة إليه.",
      "ويجري توثيق المصادر هنا على نسق واحد: الجهة أو الباحث، فالعنوان بين علامتي تنصيص، فرابط الوصول وتاريخ الاطلاع. وعلى الفريق أن يفتح كل رابط هنا قبل التسليم ويتحقق من أنه يحمل المعلومة المنسوبة إليه.",
      "والتوثيق في هذا التقرير موحّد: الجهة أو الباحث، ثم العنوان بين علامتي تنصيص، ثم رابط الوصول وتاريخ الاطلاع. وعلى الفريق أن يفتح كل رابط هنا بنفسه ويتأكد أن المعلومة المنسوبة إليه موجودة فيه."])}</p>
    ${(refPrimary.length || t.__custom) ? "" : `<p class="small" style="margin-top:1mm">الموضوعات في هذه المادة مقترحة من منهج الوزارة الرسمي، وليست القائمة الرسمية لدليل المشروعات البحثية؛ فالقائمة الرسمية تُوزَّع على المدارس، وستُضاف إلى الموقع أول ما تتوفر.</p>`}
    ${(t.__custom && t.__generalSrc) ? `<p class="small" style="margin-top:1mm"><b>تنبيه:</b> ${refItems.length ? "مكتبة الموقع ما فيهاش مصادر متخصصة في الموضوع ده. اللي تحت مصادر عامة في المادة، فلو لقيت مصدر متخصص اكتبه بنفسك في الجدول اللي تحت." : "مكتبة الموقع ما فيهاش مصادر في الموضوع ده. دوّر في مكتبة المدرسة أو على الإنترنت، واكتب اللي تلاقيه في الجدول اللي تحت."}</p>` : ""}
    <p class="small" style="margin-top:1mm">${pickV(c.seed, 191, [
      "ملاحظة: ما جُمع من الميدان (إجابات الاستبيان) ليس مصدرًا منشورًا، ويُوثَّق في الملحق بنموذج الاستبيان وجدول التفريغ، لا في قائمة المراجع.",
      "وتنبيه: إجابات الاستبيان ليست مصدرًا منشورًا، ولذلك تُوثَّق في الملحق بنموذج الاستبيان وجدول التفريغ، ولا تُدرج في قائمة المراجع.",
      "وما جُمع من الميدان لا يُعدّ مصدرًا منشورًا، فمكان توثيقه الملحق: نموذج الاستبيان وجدول التفريغ، لا قائمة المراجع."])}</p>
        ${(t.pg && !isArabicSubject(c.subject)) ? `<p class="ni" style="margin:0 0 3mm"><b>الدرس المرتبط (مصدر ثانوي):</b> ${esc(t.t)}، صفحة ${esc(String(t.pg))}. وهو موضع الشرح في الكتاب المدرسي، لا المرجع الذي يقوم عليه البحث.</p>` : ""}
        ${(refItems.length || (t.__custom && t.__generalSrc)) ? `<div class="refs">${refItems.join("")}</div>` : `<table class="acad" style="margin-top:2mm">
          <thead><tr><th style="width:26%">الجهة أو الباحث</th><th style="width:34%">العنوان</th><th>الرابط</th><th class="c" style="width:15%">تاريخ الاطلاع</th></tr></thead>
          <tbody>${[1,2,3].map(function(){ return `<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td><td class="c">&nbsp;</td></tr>`; }).join("")}</tbody>
        </table>
            <p class="small" style="margin-top:2mm">يُسجّل الفريق في هذا الجدول المصادر التي جمعها فعلًا: الجهة أو الباحث، ثم العنوان، ثم رابط الوصول، ثم تاريخ الاطلاع. ولا يُدرج في الجدول مصدر لم يفتحه الفريق ولم يتحقق من محتواه.</p>`}
${(t.__custom && t.__generalSrc) ? `<p class="small" style="margin-top:3mm">ويسجّل الفريق هنا المصادر التي وجدها بنفسه: اسم المصدر، وما أخذه منه، ورابط الوصول.</p><table class="acad" style="margin-top:1mm"><thead><tr><th style="width:32%">المصدر</th><th style="width:40%">إيه اللي أخده منه</th><th>الرابط</th></tr></thead><tbody>${[1,2,3,4].map(function(){ return `<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>`; }).join("")}</tbody></table>` : ""}
    ${pageFoot(pRefs)}
  </section>`;

  /* --- ملحق: سجل المسودات والمراجعة --- */
  const logPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">ملحق (أ): سجل المسودات والمراجعة</h1>
    <p class="ni">${pickV(c.seed, 150, [
      "تُراجع المدارس المسودات قبل التسليم النهائي، والمرحلة الرابعة في تقييم المشروع مخصّصة للمسودة الأولى وتطويرها بملاحظات المعلم المشرف. ويُملأ هذا السجل أثناء العمل.",
      "وقبل التسليم النهائي تمرّ المسودة على المدرسة، إذ خُصّصت المرحلة الرابعة من التقييم للمسودة الأولى وتطويرها في ضوء ملاحظات المعلم المشرف. ويسجّل الفريق ما جرى في هذا الجدول أولًا بأول.",
      "والمسودات تُراجع في المدرسة قبل التسليم، فالمرحلة الرابعة من التقييم مخصّصة لتطوير المسودة الأولى بملاحظات المشرف. وهذا الجدول يُملأ في أثناء العمل.",
      "وللمسودة الأولى موضع في التقييم، فهي المرحلة الرابعة، وتُطوَّر بملاحظات المشرف قبل التسليم. ويسجّل هذا الجدول ما حدث في كل جولة.",
      "وتمرّ المسودة على المشرف قبل التسليم النهائي، لأن المرحلة الرابعة من التقييم مخصّصة لها، ويُدوَّن هنا ما تغيّر بعد كل قراءة.",
      "والتسليم النهائي لا يسبق مراجعة المدرسة للمسودة، وقد جُعلت المرحلة الرابعة لهذه المراجعة، وهذا الجدول سجلها المكتوب."])}</p>
    <table class="acad" style="margin-top:4mm">
      <thead><tr>
        <th style="width:20%">المسودة</th><th style="width:14%">التاريخ</th>
        <th style="width:28%">ملاحظات المعلم المشرف</th><th style="width:24%">رد الفريق والتعديل</th>
        <th class="c" style="width:14%">الحالة</th>
      </tr></thead>
      <tbody>
        <tr><td class="nm">المسودة الأولى</td><td></td><td></td><td></td><td class="c"></td></tr>
        <tr><td class="nm">المسودة الثانية</td><td></td><td></td><td></td><td class="c"></td></tr>
        <tr><td class="nm">النسخة النهائية</td><td></td><td></td><td></td><td class="c"></td></tr>
      </tbody>
    </table>
    <h2 class="sub">ما يجب أن يُحفظ مع المسودات</h2>
    <ul class="tight">
      <li>${pickV(c.seed, 151, ["النسخة المطبوعة أو الإلكترونية من كل مسودة كما سُلِّمت للمراجعة، لا نسخة معدّلة بعدها.","صورة من كل مسودة بالشكل الذي وصلت به إلى المراجعة، دون تعديل لاحق عليها.","نسخة ورقية أو رقمية من كل مسودة بحالتها وقت التسليم للمراجعة."])}</li>
      <li>${pickV(c.seed, 152, ["ملاحظات المعلم المشرف مكتوبة، وما عدّله الفريق استجابةً لها.","ملاحظات المشرف مدوّنة كتابةً، مع بيان ما عدّله الفريق بسببها.","ما كتبه المشرف من ملاحظات، وما ترتّب عليها من تعديل في النص."])}</li>
      <li>${pickV(c.seed, 153, ["أوراق الاستبيان أو تصدير الإجابات، وجدول التفريغ الذي بُنيت عليه النسب.","أوراق الاستبيان أو ملف الإجابات المصدَّر، والجدول الذي حُسبت منه النسب.","نسخة من الإجابات كما وردت، وجدول التفريغ الذي بُنيت عليه كل نسبة."])}</li>
    </ul>
    <p class="small">${pickV(c.seed, 154, ["هذه الصفحة لا تُحتسب ضمن صفحات التقرير المقررة من 15 إلى 18 صفحة، وهي ملحق يُسلَّم معه.","وهذه الصفحة ملحق لا يدخل في عدد الصفحات المقررة من 15 إلى 18 صفحة، ويُسلَّم مع التقرير.","ولا تُحسب هذه الصفحة من الصفحات المقررة للتقرير من 15 إلى 18 صفحة، فهي ملحق يُقدَّم معه.",
      "وهذه الصفحة ملحق خارج عدد الصفحات المقررة من 15 إلى 18 صفحة، تُسلَّم مع التقرير ولا تُحسب منه.",
      "والصفحات المقررة للتقرير من 15 إلى 18 صفحة لا تشمل هذه الصفحة، فهي ملحق مصاحب لا جزء من المتن.",
      "ولا تدخل هذه الصفحة في عدد صفحات التقرير المقررة من 15 إلى 18 صفحة، وإنما تُقدَّم ملحقًا معه."])}</p>
    ${pageFoot(pLog)}
  </section>`;

  /* --- صفحات مشتركة إضافية: تُستخدم لضبط الإجمالي على 16 بحسب عدد الأعضاء --- */
  const limitsPara = pickV(c.seed, 430, [
    "وحدود هذا البحث معروفة للفريق: العينة من مدرسة واحدة، والاستبيان طُبّق في وقت واحد من العام، والنتائج تصف هذه العينة ولا تُعمَّم على غيرها بلا تحفّظ. وما ورد من مقارنات مع مصادر خارجية يُقرأ في هذا الحد أيضًا.",
    "وللبحث حدود يعلنها الفريق: عينة مدرسة واحدة، وتطبيق الاستبيان في وقت واحد، ونتائج تصف هذه العينة وحدها. وأي تعميم خارج المدرسة يحتاج عينة أوسع، والمقارنة بالمصادر هنا للتوضيح لا للحكم."
  ]);
  const methPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">منهجية البحث وأدوات الجمع</h1>
    <p>${esc(pickV(c.seed, 401, [
      "سار البحث على منهج وصفي تحليلي: يصف الظاهرة في عينة محدودة، ثم يقرأ الأرقام في ضوء ما كتبه الباحثون في الموضوع. والوصف هنا لا يعني الاكتفاء بالجمع، فلكل رقم موضع في جدول يُقرأ مع غيره.",
      "واتبع الفريق منهجًا وصفيًا تحليليًا، يبدأ بجمع البيانات ثم ينتقل إلى قراءتها في ضوء المصادر. والمنهج لا يقرر النتيجة مقدمًا، بل يحدد الطريق إليها."
    ]))} ${c.real?esc(pickV(c.seed, 402, [
      `وقد جُمعت البيانات في ${c.n} استجابة، بمشاركة تطوعية ومن غير ذكر أسماء، وكل نسبة في التقرير محسوبة من إجابات العينة نفسها.`,
      `وبلغ عدد المشاركين ${c.n} طالبًا وطالبة، مشاركة تطوعية بلا أسماء، وكل نسبة هنا مأخوذة من إجاباتهم لا من تقدير.`
    ])):""}</p>
    <h2 class="sub">أدوات الجمع وخطوات العمل</h2>
    <table class="acad">
      <thead><tr><th style="width:26%">الأداة</th><th>ما تفعله في هذا البحث</th></tr></thead>
      <tbody>${t.tools.map(function(x,ix){ return `<tr><td class="nm">الأداة (${ix+1})</td><td>${esc(x)}</td></tr>`; }).join("")}</tbody>
    </table>
    <h2 class="sub">تصميم البحث</h2>
    <p>${esc(pickV(c.seed, 403, ["ويقوم التصميم على ثلاثة أسئلة: ما الظاهرة؟ وكيف تُقاس؟ وما الذي لا تقيسه البيانات؟", "ويستند التصميم إلى ثلاثة أسئلة: وصف الظاهرة، ثم قياسها، ثم تحديد ما لا تقيسه الأرقام."]))} ${esc((t.design || "منهج وصفي") + "، مع تفريغ النتائج في جداول قبل كتابة أي حكم.")}</p>
    <h2 class="sub">حدود البحث</h2>
    <p>${esc(limitsPara)}</p>
    <p class="small">${esc(closeLine(c, 21))}</p>
    ${pageFoot(4)}
  </section>`;

  const theoryPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">الإطار النظري والمصادر</h1>
    <p>${esc(pickV(c.seed, 404, ["يستند هذا البحث إلى مصادر تخدم ثلاثة أغراض: تعريف الظاهرة، وتقديم أرقام خلفية عنها، وتقديم أدوات تحليل استُخدمت في قراءة النتائج.", "وتوزّعت مصادر البحث على ثلاثة أغراض: تعريف الظاهرة، وأرقام خلفية تخص الموضوع، وأدوات تحليل تُستعان بها في قراءة النتائج."]))} ${esc(pickV(c.seed, 405, ["وقد فتح الفريق كل رابط منها وتأكد من احتوائه على المعلومة المنسوبة إليه قبل إدراجه.", "ولم يُدرج في القائمة أي مصدر لم يتحقق الفريق من محتواه قبل التسليم."]))}</p>
    <div class="cap"><b>جدول:</b> المصادر وموضع الاستفادة منها</div>
    <table class="acad">
      <thead><tr><th style="width:34%">المصدر</th><th>ما يُستفاد منه في هذا البحث</th></tr></thead>
      <tbody>${perm((t.src||[]).length, c.seed+17).slice(0,6).map(function(i){ const s2 = t.src[i]; return `<tr><td class="nm">${esc(s2.t)}</td><td>${esc(s2.n)}</td></tr>`; }).join("")}</tbody>
    </table>
    <h2 class="sub">مصطلحات البحث</h2>
    <p>${esc((t.kw || []).join("، "))}، وهذه المصطلحات هي مفاتيح البحث في المصادر، ويُتفق على معناها قبل قراءة النتائج، حتى لا يُحمل اللفظ الواحد معنيين.</p>
    <p>${esc(limitsPara)}</p>
    <p class="small">${esc(closeLine(c, 22))}</p>
    ${pageFoot(5)}
  </section>`;

  const allRows = c.real ? perm(c.rows.length, c.seed + 41).map(function(i){
    const r = c.rows[i];
    if (!r || !r.p) return "";
    const all = perm(r.o.length, c.seed + i).map(function(oo){ return esc(oLabel(c,i,oo)) + " " + r.p[oo] + "%"; }).join(" · ");
    const m = Math.max.apply(null, r.p), j = r.p.indexOf(m);
    return `<tr><td>${esc(qLabel(c,i))}<br><span class="opts">${all}</span></td><td>${esc(oLabel(c,i,j))}</td><td class="c">${m}%</td><td class="c">${r.cnt[j]} من ${r.tot}</td></tr>`;
  }).filter(Boolean).join("") : "";

  const resultsPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">جدول النتائج العام</h1>
    <p>${esc(pickV(c.seed, 406, ["يجمع هذا الجدول أسئلة الاستبيان الثمانية كاملة، لا الإجابة الغالبة وحدها، لأن قراءة التوزيع تكشف ما لا تكشفه النسبة الأولى.", "ويعرض هذا الجدول توزيع كل سؤال بكل خياراته، لأن النسبة الأولى وحدها لا تحكي ما وقع في بقية الخيارات."]))} ${esc(c.real ? `وعدد الإجابات الصحيحة في كل سؤال ${c.rows[0] ? c.rows[0].tot : c.n}.` : "")}</p>
    <div class="cap"><b>جدول:</b> توزيع إجابات العينة على أسئلة الاستبيان الثمانية (ن = ${c.n})${c.demo ? '، <b>بيانات تجريبية للعرض.</b>' : ''}</div>
    <table class="acad">
      <thead><tr><th>السؤال وتوزيع الخيارات</th><th>الإجابة الغالبة</th><th class="c" style="width:12%">النسبة</th><th class="c" style="width:15%">العدد</th></tr></thead>
      <tbody>${allRows || `<tr><td>تُفرَّغ النتائج بعد تطبيق الاستبيان</td><td class="c">-</td><td class="c">-</td><td class="c">-</td></tr>`}</tbody>
    </table>
    <p class="small">${esc(closeLine(c, 23))}</p>
    ${pageFoot(pResults)}
  </section>`;

  const discussEmpty = "يُكتب هذا القسم بعد تفريغ الاستبيان: يُقارن توزيع كل سؤال بما ورد في المصادر، وتُذكر أوجه الاتفاق والاختلاف، ثم تُذكر حدود البحث وما لا تستطيع العينة أن تقوله.";
  const discussPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">مناقشة النتائج وحدود البحث</h1>
    ${c.real
      ? (t.disc || []).map(function(x, ix){ return `<p>${esc(varyPara(x, c.seed, 150+ix))} ${esc(closeLine(c, 30+ix))}</p>`; }).join("")
      : `<p>${esc(discussEmpty)}</p>`}
    ${c.real ? `<h2 class="sub">ما تعززه النتائج وما لا تقوله</h2>
    <p>${esc(pickV(c.seed, 407, ["وتعزز الأرقام ما ورد في المصادر من أن الظاهرة ليست فردية، لكنها لا تقول إن سببها واحد. وهذا فرق يُقرأ في المناقشة لا في الجدول.", "والأرقام تتفق مع ما ورد في المصادر في أن الظاهرة عامة، ولا تتفق معها في تحديد سبب واحد لها. والمناقشة تفسير لا إثبات."]))} ${esc(pickV(c.seed, 408, ["وما يبدو تعارضًا بين سؤال وآخر يرجع في الغالب إلى اختلاف موضع السؤال لا إلى اختلاف السلوك.", "والتعارض الظاهر بين سؤالين هنا يُفسَّر باختلاف موضع السؤال، لا بتبدل سلوك الطلبة بين جملة وأخرى."]))}</p>` : ""}
    <h2 class="sub">حدود البحث</h2>
    <p>${esc(limitsPara)}</p>
    <p class="small">${esc(closeLine(c, 24))}</p>
    ${pageFoot(pDiscuss)}
  </section>`;

  const introExtra = [];
  if (exIntro >= 1) introExtra.push(methPage);
  if (exIntro >= 2) introExtra.push(theoryPage);
  const conclExtra = [];
  if (exConcl >= 1) conclExtra.push(resultsPage);
  if (exConcl >= 2) conclExtra.push(discussPage);

  const SCH2 = buildSchedule(c);
  const followPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">ملحق (ب): كشكول متابعة الفريق</h1>
    <p class="ni">يُملأ هذا الكشكول في كل جلسة: ما جرى فيها، ومن حضر، وتوقيع المشرف. وهو المستند الذي يُثبت انتظام عمل الفريق أمام المدرسة.</p>
    <table class="acad" style="margin-top:3mm">
      <thead><tr><th style="width:14%">الجلسة</th><th style="width:16%">التاريخ</th><th>ما تم فيها</th><th style="width:18%">الحاضرون</th><th class="c" style="width:14%">توقيع المشرف</th></tr></thead>
      <tbody>${["تحديد الموضوع والسؤال الرئيسي وتوزيع المحاور","كتابة الإطار النظري وتجهيز مسودة الاستبيان","تطبيق الاستبيان وتفريغ الإجابات","تحليل النتائج وكتابة الخلاصة والتوصيات","مراجعة المسودة الأولى وتعديلها","تجهيز العرض التقديمي والتدريب عليه"].map(function(what,i){
        return `<tr><td class="nm">الجلسة ${["الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة"][i]}</td><td class="c">${arDateShort(SCH2.dates[i])}</td><td>${what}</td><td>&nbsp;</td><td>&nbsp;</td></tr>`;
      }).join("")}<tr><td class="nm">التسليم</td><td class="c">${arDateShort(SCH2.delivery)}</td><td>تسليم التقرير النهائي والعرض التقديمي أمام الفصل</td><td>&nbsp;</td><td>&nbsp;</td></tr></tbody>
    </table>
    <p class="small" style="margin-top:4mm">ملاحظة: من يغيب عن جلسة يكتب له الفريق ملخص ما فاته في خانة «ما تم فيها»، ويوقّع على حضوره في الجلسة التالية.</p>
    ${pageFoot(pFollow)}
  </section>`;

  const aiPage = `
  <section class="page">
    ${pageHead(c)}
    <h1 class="sec">ملحق (ج): استمارة الإفصاح عن استخدام الذكاء الاصطناعي</h1>
    <p class="ni">ضوابط المشروعات البحثية تمنع الاعتماد على أدوات الذكاء الاصطناعي في تنفيذ البحث: الكتابة والتحليل والتصميم عمل الفريق. ويُسمح باستخدامها في حدود ضيقة مع الإفصاح الكامل عنها في هذه الاستمارة. وإخفاء الاستخدام مخالفة تُعرض المشروع للرفض.</p>
    <table class="acad" style="margin-top:3mm">
      <thead><tr><th style="width:24%">اسم العضو</th><th class="c" style="width:14%">استخدم الذكاء الاصطناعي؟</th><th>في أي جزء بالتحديد</th><th class="c" style="width:18%">إقرار العضو (توقيع)</th></tr></thead>
      <tbody>${c.names.map(function(nm){ return `<tr><td class="nm">${esc(nm)}</td><td class="c">نعم / لا</td><td>&nbsp;</td><td>&nbsp;</td></tr>`; }).join("")}</tbody>
    </table>
    <p class="small" style="margin-top:4mm">إقرار الفريق: نقرّ بأن ما ورد أعلاه صحيح، وأن النص والتحليل والتصميم في هذا التقرير من عمل الفريق، وأن أي استخدام لأدوات الذكاء الاصطناعي، إن وُجد، مذكور هنا بالتفصيل.</p>
    <table class="acad" style="margin-top:2mm">
      <thead><tr><th>إعداد الفريق</th><th class="c" style="width:22%">التاريخ</th><th class="c" style="width:26%">توقيع المعلم المشرف</th></tr></thead>
      <tbody><tr><td>${c.names.map(function(nm){ return esc(nm); }).join("، ")}</td><td class="c">${arDateShort(SCH2.delivery)}</td><td>&nbsp;</td></tr></tbody>
    </table>
    ${pageFoot(pAI)}
  </section>`;

  const body = [indexPage, introPage].concat(introExtra).concat(memberPages).concat([conclPage]).concat(conclExtra).concat([refsPageA, logPage, followPage, aiPage]).join("");
  const wc = wordsIn(body.replace(/<[^>]+>/g," "));
  return `<section class="page cover-page">${coverBlock(c, "المشروع البحثي")}</section>` + body
    .replace('عدد صفحات التقرير: ' + pTotal + ' صفحة.', 'عدد صفحات التقرير: ' + pTotal + ' صفحة (منها ' + (n*2) + ' صفحة أبحاث فردية)، وحجم النص نحو ' + (Math.round(wc/50)*50) + ' كلمة.');
}

/* ---------- 3) العرض التقديمي ---------- */
function slidesData(c){
  const t = c.topic;
  const topFindings = !c.real
    ? ["لسه محتاج تدخل نتائج الاستبيان من الموقع، وبعدها الشريحة دي بتتحدّث بأهم الأرقام تلقائيًا."]
    : c.rows.map((r,i)=>{
        if (!r.p) return "";
        const top = Math.max(...r.p), j = r.p.indexOf(top);
        const f = t.finds.find(x=>x.i===i);
        const dom = (DOM[t.id] && DOM[t.id][i]) || 0;
        if (f && j === dom) return opinionCut(f.x);
        return `${r.q}، الإجابة الغالبة «${r.o[j]}» بنسبة ${top}%`;
      }).filter(Boolean).slice(0,4);
  return [
    { k:"غلاف", title:t.t, sub:`العرض التقديمي الختامي أمام الفصل، مادة ${c.subject}`, lines:[c.school, `${CN.grade}، الفصل ${c.className}`, c.names.join(" · ")] },
    { k:"المشكلة", title:"المشكلة البحثية", lines:t.manif },
    { k:"السؤال", title:"السؤال الرئيسي والأسئلة الفرعية", lines:[t.mq].concat(t.subs.map((s,i)=>`${i+1}. ${s}`)) },
    { k:"الأهداف", title:"أهداف المشروع", lines:t.obj },
    { k:"المنهجية", title:"المنهجية والأدوات", lines:[`نوع الدراسة: ${t.design}`].concat(t.tools).concat([`العينة: ${c.nTxt}`]) },
    { k:"النتائج", title:"أهم النتائج", lines:topFindings },
    { k:"جدول", title:"أرقام من الاستبيان",
      lines: c.real
        ? [`العينة: ${c.n} مشاركًا من طلبة المدرسة`].concat(c.rows.filter(r=>r.p).slice(0,5).map(r=>{
            const m=Math.max(...r.p); const j=r.p.indexOf(m);
            return `${m}%, «${r.o[j]}» (${r.q})`;
          }))
        : ["لسه محتاج تدخل نتائج الاستبيان: عدد المشاركين وعدد الإجابات لكل خيار، والموقع بيحسب النسب ويحدّث الشريحة والملف."],
      table: null },
    { k:"المقترحات", title:"المقترحات والتوصيات", lines:t.recs },
    { k:"المصادر", title:"المصادر", lines:t.src.map(s=> s.primary ? ("المرجع الأساسي: " + s.t + "، " + s.pub) : s.t) },
    { k:"النهاية", title:"شكرًا لاستماعكم", sub:"أسئلة الفريق جاهزة للمناقشة", lines:c.names.map((n,i)=>`${n}، ${c.roles[i] ? c.roles[i].role.n : ""}`) }
  ];
}

/* ---------- 3) ورقة الاستبيان للطباعة ---------- */
function surveyDoc(topic, school, className, subject){ __pickStart();
  return `
  <div class="srv">
    <div class="srvh">
      <div class="srv-school">${esc(school || "")}</div>
      <div class="srv-meta">استبيان بحث، مادة ${esc(subject || "")}، ${CN.grade}, ${CN.year}</div>
      <h1>${esc(topic.t)}</h1>
      <div class="srv-meta">الفصل: ${esc(className || "")}</div>
    </div>
    <p class="small">الاستبيان ده جزء من مشروع بحث مدرسي. المشاركة تطوعية ومجهولة تمامًا: مفيش اسم ولا رقم فصل. اختار إجابة واحدة بس لكل سؤال وحط علامة ✓ في المربع.</p>
    ${topic.survey.map((q,i)=>`<div class="sqb"><div class="sqq">${i+1}. ${esc(q.q)}</div>
      ${q.o.map(o=>`<div class="sqo"><span class="box"></span><span>${esc(o)}</span></div>`).join("")}</div>`).join("")}
    <p class="small" style="margin-top:5mm">شكرًا لمشاركتك في البحث.</p>
  </div>`;
}

function slidesDoc(c){ __pickStart();
  const sl = slidesData(c);
  return sl.map((s,i)=>`
  <section class="slide">
    <div class="sn">شريحة ${i+1} من ${sl.length}</div>
    <div class="sk">${esc(s.k)}</div>
    <h2>${esc(s.title)}</h2>
    ${s.sub ? `<div class="ssub">${esc(s.sub)}</div>` : ""}
    ${s.table ? `<table class="st"><tr>${s.table.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${s.table.rows.map(r=>`<tr>${r.map(cell=>`<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}</table>` : ""}
    ${s.lines && s.lines.length ? `<ul>${s.lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>` : ""}
  </section>`).join("");
}

/* ================= نظام التصميم الموحّد للمستندات =================
   كل الشكل في مكان واحد: لو اتغيّر هنا بيتغيّر في الخطة والمشروع والاستبيان.
   خطوط: Noto Sans Arabic للعناوين، IBM Plex Sans Arabic للمتن.
   ألوان (60-30-10): ورق أبيض / حبر #1c1c1c / أخضر واحد #14453a.
   ================================================================= */
const DOC_FONTS = `
@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2')}
@font-face{font-family:'Noto Sans Arabic';font-style:normal;font-weight:700;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAAFi8ABUAAAAAlKAAAFhFAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGoRVG6EAHIIWP0hWQVKDOj9NVkFSUAZgP1NUQVSBNCcuAIJGL2wRCArIfLclC4FyADCBm0gBNgIkA4NgBCAFhjQHgnYMBxtoiQVTuHXQnZBbVJ/ae4rZiBqch6Idcu5mFOWbtO3s/2OCVkMMbtIF1bT/DpZmhIUWKlGSWCwoa4Na0X2qxeKg03aMIexeK5ZlRbwO1qON59U1hLjaVebLEDGGATGXOScWbRGd4YzfB96P+fmf89y/X7/5qcoTR+ix89Cfpzl9//+zXC6mBEgFD2LBi0vFdY5NvBOriDCnVA2qQumoUGp0hSC5G56fW28wMleMZbEoBuu/yL9o2IhRISUYJ2ijZ/ZFYdSFkXAFeh5nXbbX4Y+66n3Sk2RbNg/Q3twsfSBKUgF26VKmKS3fXX7VpELoPiDu0eLsDnnM4uF7/yDPvR8LsBc6iBUdqMrsC1TBLVGnkquUW20Z8w2fU7+eURZY0hMAWZZkmZo41PIH7B/kBSBXg6ed0yLeiK4DCKU0bpO0HKeQodzsf1oWSs3prj8xv37z23XZPDmcvri3jngUEieik4SgQexHnb0yJzn6gAWCKwANE29dxthtt4lgAuQDzJ1JsuiJ4YEfl3+SKhGFfCEu1HeIYQztYM081JWNZiQZZMle5jC7a1IV1uaCjF1a4I6q8L9V28q9L+LSmI7/39zne4HCfZmzqhUKdHXlClWYZD4tYcqQsfl2CbnEDQggUP1omyHXlYCJTAX8xhOkJzcv0yN80Ck1tc+n8QIOl0xg/2fTbOcLDoj3PenCVVrHldOmS52mGf1Z3Wp2tF5rLfkkmUirYzlgPtlnHaCCWDFUq8P1oUJAJWCXok6ZoukIuivKLgj/9fupze6ZzA2/AtnKCuEC/DLdEn1V4PFlX23rFPr/+arZziPxsHD+zuM8zg+Os6FotEXl46ZyUX4BCiAongUVh9w0gNKntOHjb/rE4cZQ6Wxp5yrEOl5w04BOQzl9Sg6UnHOXQiU3vStbvzd1ZxYJJ6AYslbRYaLq7ndfv3sva/ZMkKW92fZ+SlvEFFOYjkOIEClCyqL7/w0yxJnAdlEu3ot/ASG0outH71MwA9JkxCAM4oQkQZIzkcogVQaELKnypMp/EAq5eqVCNRQQRkwYJWGCpKk6axYgzJFqbpw3wnwLIUwKgK8Hm9DPOyJYsjSIvGMm/RFoboCwxQxA2XIBCBYCQAA+qvg9aT57wPrchvx8VPmFh9Vferz2K532yw7dnSEX+28e2t+8XX4r3vz19OZ3njz9rj767t3pd5/aeh9K39+2v78f/ng8+fEN/8e3lYtxc2/V3tudXrw1uLRtX0rol270Lx+VVw79Kwn3ypGzvRZt75vbCXs74Wwnyu1F4PaHxTtv+UoydqLiYL9/0RObO0fDnRvlYk9Z3NAWt8PrUXF0mO7Nj6ZrzvRWuB+3ThPpzZDhoM/G3tmce3bUvXk8vFWIWRHcGkurOX821791GD6eIvnW6cHt3J0X5nxJLgJbjIN7Y3s1P74/72bawLh1MAkP5lEn5KXV8oR7GErjizKhzUH4CFE1gv9f9mfQTgLvKErzAeh5QPCWgAeAAVI5yLqN4uNrNGyVNj+WlmoyAshe4rlltym3KHsCr9A7D9SxhtWEAELehkMAAPwGpwSztACSL2+M/Zi1WQ4/MB0daGwCsuNjA91ac6JlRKTJ0wMtXWDqYHkvoJf1IpAkwLJdm4oXhp3Qkj4/caAXyHwnX5UZ/CzAvNjVkyQCwBKlQBXG5FtA1syIHSOWDSrXZgMlWlBD+Fz5h/m5R5giF62AjC8bAfn/HL5tXgIeQPYVAALwNQDyLZCq6dVE6EfruU2eATVMiAMEJRwCTjf3BEabNOA+NngaHob71nNbRW7lESLD84kSLeIOM2JUbajbwAMb/kiQGsQteoIxud3i4PaSkaS/IwcNXMBWwgMaQRAzYAybx8azgayV5ZkupkXcEmdEbb+tX9Z/0b/LTGOGMXlMPBPG2Bme7qJb+C1+htd227pl3dKuvJtDj6FLyndMocNoO62mgfqResSusRPsr3ZT+3P7SbuImkQNogqoRMpB2SgthUkbacJLeARrmnXN901lM4+MI2UkjUQQGxEIxm24iV6ip/R//JNbclX+mNW5AE/Aw3AejseBWI8p9D/6j1whx0htbIgfcwKqjgVoAhqAMlAU6ov0IHrhHqIN8GE57XruWZqrA0YxsBhVC7XECLgsSVis84chU+C+9WDNnEP8+DQN2j+v9i6nkp6ZCnpgN1yZwpdBcQ0ILZblDwiZBDt5hV29554q+8wLkw+J6KfZFMdr8UirqwK9pB5RluOJhyoYYWb2k6DAemc5KJiCHOobJnUzGlstoqvdEw9Lcd1kbXDfTjmq3mIwUQp3n89T/gSu7JEjb7n9xL6YMUUHx9S0lZiWE6viUXN1xeTjU2aEGquUREWmeXaaLVYkBhH6HKCBFjIJuLEcRSaJKTvvKvozh2DKIlal7hONPQJC8S+u458VcUqp46vUFMagCm9LqISBwKTRnyvAOvMQSA86vFnL6UOdOaZKVUERC09BTpmL0xi4TIFLBBs0IE9UCmMuDZ7eACMOSgmQqBufenFHOSqVQxaCBcJjl4VyyRE+WfPgCNhAtpT60ASA2qiVBRVr09BqDdZYglJLKNNVcHqZYnFdkWAD7LCBpybkz6DFWu4JR3RhinUSLj+AKWwJpqhUPwYNItPWXO9rB51CYhObuLhEJKRJQTrUgV5DhLWEbqnwSw8kIyVSgy9sD+q5o9cHLxvbGIqLEwiw2aeY6gs1gC17fonOlV+cIUCEDAs2HHjwc9VXZoQvRVhINfAno2g5FnsfAsCrC7NuBt6w8pTSxDa60Eu0lDwRlqtYyngiAzjwMZdwmiUoI17IEj4irGSp9N0aeGoKDu5Cwn01QwAJqNvIOgZ60XFLrcJS+20G0Jd0RVlIas9rMeKMSk1KnDcK9+8JkXoM9Nr73pD0nZDaikbOR8G3gXqimMMwqYlhqtTjsbPbDHjLgA0/Bq0JYE86DpYo5712vRD1tNdtJZl5pCgItqpZwN1IACWlN5RiTA5u/9VHdZBUy2hA7dp7KEBt4JgP03OaQZR5+kbrCbP5RfVh/V07WqK/ufw1+8ogfSipaBmZWdj10pcPXwECBXEIFiJUGKd8Th4RddZl363adeg1aMiwESlKhh85baZjRDPDbLC+MF9YAI3AZnIYsgm8UIIwLCdOPK1EWkmQjI0YPBhFI28iZxokJNNQqUZINQrCaKnGKjYBwiT5psg3VappCszNqeYbgbS4C3EvQiGEOqjDsRBmp9Rry8iVD/5aiqEK+jCC8VcSDfkaBuFUcudZOCMjMjoPuojzSvXTV6nvEUsqClWUy+CRO665oKbnWyy2yq959jfeN8DbIZpeUewaMTAysbDy0Dr+2HaIcHESJBljICdzBII3eYrnpT5WCtf9D+PHRAmoxwTVVg5bMaQ2wcL93IlKIRRa6zME02i2YylvcJVxI8x4eomAsfIl964FkuT4FKQiTYAIuccLKBaGanXuFSdq+kO8DPQACFeMl2jsgFCqQPq3P0W5f1wPtNNOO1PK7V/GYleVwBZgWqPzEyFk03x+m85yvM3t6Oe364Lzu93OnhNinkJuTX4mWHFOuGiL4+N7+oHIdzK3TbxhqLsHYAEgcCGQL8hjGhU1zwAVFpxQjTDx0QRwO0B73gB4CGwJVsavTHDZZOWgw2jdpRaqlrFkAwYaXxQssXqesVr5vH+svyVKSqg+ijhOHh48MDaZaUyUD883h50wQhKHuGrbs9lG72xKtrwc3FSz0VCeLc7IclRkzDDwHNfWZSCzMgg5Aodlhae4zppNE4yfxpk85yxBjYClM4DRgMaeFKAvADWfGE8gRVh3xmPkI91B98VNWW5a8rR2aCrYcaSIdUygO65KngwuPV3bdp5ac54DTYtD01LbDK1nhmecqW56VdRy/UPFdZbhNRTlNYHuk+jpTI9b3mSZbnLUN4Ut80VltMbPs+23ispu0+W3GRL5sKju5kvv0bn3qt33rOPfyUa+w1K8Y1p43N8VpO++9Ob3JflH3vs/2tF+dKj+GMAnlZOLOyc/p4Irt7lrNybXZ029E1x/+ux3srIXDfeeXL2Jrj3QcjjkH9j57JzZYbxxmObmVOHJugcXhdCeSl0/A/QQ+IyqCWPp5gXD+rnS4gCc1Vrwt+D3aSd025S2IQAgWfMa9CyAb5Y/eU234FXlppJBS9EAP5BDGMx/9ECHQBRpPSOPdMC+Egzm1GXvcJvX9ajEGh3lNgDoJ7IJAC7jAJ6IzwCA3dgQqdJJ2XNf+NbJ7UMICmDxiaF2BN1J3fMS3erAjBQc7PRZTBwxMIEO1IwWker5xIXEPnEBrps4Hw8ZPQ/9D2QWhmNpuszEOchRPRtOgT4rL7xXZVy1u7rvPLS88hGI9ih8YX88aZm5jD6JwUdGln/Ing48c30vUDiaiohF/uwopvJSCBUnRdRDDtvsuo4mWXNES/x6M47if24mCQGUOrpdmHipYqMxYQv6rkjqCkhXDK62GV9frNVSCe7QvQDg3sa7+a1chCnwvoQUyHPC3M98AdxwTwmNSepZNBGaokEjifGdhkemNFOhGcIcYC2kEsRIFGEet1eeJKPjEHB5tDbYSitdCJHsn1DoC8IHupBSrHiRUvWzMdHTQHU+qSfDmQfqAXXGdN4SUIuCAF6T2Qac0qA8H4zmwoMwD34l85n5BhfoG/VgkJnGEwEIvVHV4AOx5B5etd0G+O8AlHcQwiI59JpuoVX0qFgmFlcSEXmQpKzqpxuvIkknz737ZVXfIvi0CpHYaUN4lAz+BDde9wXlvpsocj1+2hJ5rl0/Bv3oiMa1+wQMQDgvpRBZSRMo3RoN3b8lfIen4etpsnTiuPqVobND6drMBiJ3fpPYRPMsZZ0ESK21RTHJ5hGmkigbPEsUBPLghSRWxCX5TuZ6/ioJJHYL52koPj4HeWV5Su6BmrhCfOVVKz94kkCyyU63ewiL3swp/u82JEYLnUsQdknX6PrdyYNrxUO4FoupS42UBGz+BggVitJp+RLgjAlrUnEplVAc1cWreXM91JFrCDyKmSxz7q8yS7ft+kDggBvEEbAV051EocMrzTQUM/vzsqTeyCsK9PgrZhF9TD7KaKwooHmHKN2nH8q7aIoEild7uArE12Zz4oAVNcbLm87zis3V2KcuV20tj0Zdcq3OoF2u+vJGdzJ2NRW4vCZdH4uNPGGQfNJ5NC/SFd+koGPPnHE3KI3XMJOYngvZdrargSo7bUKXeuBOBfrjOoS31kldfimUSyH+YFhI5TRL9kqFqGYpu5YXip6kDsK6HbGzreS8YGBjgkkFWwuGNqIlPXNYJwSZYrl7BVGgEUtTc5twsLyD21+qJS6WReMNCa3qpAJ+tvSaQORUIDUu5yConNVyWmEdg6hSr/115ExYCqq/6obgoWVe4CsK6LZMMG9qEOdTVnnGt/5RFMUWDEYJ3MCBfyZP5YoK2PgRK9JeqNOinFvzR+v2DMIXL4E73dCcXnEeCYzUygpFqipHp3wXXFqXSYV4cC16DIfCU28+X6lJ2pR7CFe2QCUY2M1A3jT4yXxXKkM4poXnt4g/RJRi72RBkySLXChvzGCz8Te+TOfV6nrK4F5wa5s+vUFgbdD76J78u9bP1bt58MElhAdZEHXYSXLJx5UXBZRLtlN+BNOtnsHl3xR0W13Cwb3lLdT+/ehMcoBPNARE0OBfoKfIY4ESR7dK8rmGroQyDVbnwM3ZGHlr5arpAoYIE92rZWWGDNvlkZRE2yhyzXsXQfBnPLIjnEYEGYCarGiiWQurpgg1RDa6k1tn3pzytAMutT9JhD3G8pJFLtOwVmSv1DB5+seah3I1761HDk28s9NnlzahziQiZtth9CaBOzey06USMyzIXC1P0x074DDqt6YzraoecwMbWT67eMi0fVzqnUQioWU+0d8kpbKh4Uu2OjKsqOzuJprQXCHnUHVWu4dgG8xl8/rvBCK8Vzm08j4KSiYjnVpBiT8rDZOXrGY+WyRx86CghJTlsvUqnBeCJ6H4YLVp9eF4ND32rKERCByni4RRzq26ewpahP3KjFwfrY8lOi9vsAhjA3uiY4KnbzO4sCO6OrXoTh/DSRU71O3+cwkjbQqCxUOEjv2rQZ1hBcX1FyeaBhqzndBcjW1zi9MGYduXa0dFPHRWM9sIxIZ/t80sdOqU6rFNRv+d1wDwE8xHlHidLLdSGXHlOWnFetEaMYMpLfh0a6v00y6Qgl/Z7WbOvNI6NcCBCzabhTywzOJnkNW6Ik+MeDsrglgooqpFRSDtdgilvytULe4lOi/XMISxY9p9OZuaaq6iyoqEK5Xp8bpZ1IPBrd7iThNx+QoPvsHLc5YitEBE106ztRdvrt6XqDHDytnuHkEZ0VlEN+mBCm7vQTXXUGXVi+LHsScjOW+O7IO1sEBfjyfzqOuWDm9G+raJ7oSxvLJShzYtBA1zO5RlqOgQVb4rVq5PXQ0GuNz+exmLThmE8xJK9+l6gOE7RCNU1xWx/Q/7pGJGdfhzUW37AhLGsZKoXn53auJS4V+eYcrVaW5EnP1R0yaETJjIJausiKvbcinXnEOu+KZTqmynkFVnOPunE/YIFKz+tormFRv7/SCfvis3ExnklKn59l9IRwBfLh8X8zLdZsSF74ubMXK73jBTB6OB0U1y5mxffE6ZmR1gz7qTXIvZG2PrbafU/cbqbzA37+X1ZH9eCtqFEv8169XxU5NfbxvZhwpz/d3qm4/hJId4W12NiGuKJYpa7jUDt4GtGyEhOMkh0R2eWI0m+jJdnAzAYUrKS1roF57FxlbCNSerAlYSkFhIUC6FBlgbwOUN3g5AsQUG9BReDApNShaRRoUCOBBCBKcucOWv9O+I9gTOqIAbAlZUq8q/fH+u7a7lIqRJKcieGMKsUcSjQi3cHhI9PjjEf6wtGIA7guLHJgabKia0WplMq8Evb2rCj88PxmgrxkFz8Bd8RnHKg58Ke+07V3dYQeYNa+3FgNVHg6tUUI1C4qJsuv+CnuYq4xkSPIlfpeA1euIt27ciO8C35CoKpOe8igxk+UJmtbJhVJpQJAqf877UZq5q8Nv0vC8iFg1kN6lcpA1MCaSooX9gW3uhvp9j6e9uBoxH2h8NPBq0uz+K3W3f/zE2uyylADmw+PjdKlD8nLVLWF1nsGk6RxR+eUNJik/aihZIXUSOUWIK2OorzFn+C1i4FcYV3kzZBWRV6sKFrE6rt5/vKaP8aje8hIJiPIkb1cZO//Ku1sBR14nEDZBN3pVUmsQhmt5JHfnpsMYJB4xGNySA6F1EkqBlE1hLHZuAPzT2WgUqbmsSdJldwXHP6/8wS9iQsEYZbBeYBxcnY0Km2SBupCwn6rhyuS3BCFdKrEanUEdgUClGPWv+t5oLX24/LTdJRDTSaQ2/OYUqgiQg49fawlF8ZMGoUiMy5+/lpihP6kK1Y9K/kEHc2iOLEpBd0dWihAbRdWTYSu3y+I16l6kKosm3ArFYGzgEzFJaLQbrpFHdWIwGnB3sXI7zEOFfdD8VBwv8+mXGPF046a3Bo68q0aBrcFugHUKeGKwGMD5ztbkgcHHZCmA7vlfwyG0sPDH5p1y3sY/YHbetACD9ZG5RXl5hbn5hnyhaN5xHbEpJeS+zzdULRXdvjn/9VK6kkZsP2ajcxFBGcvTVLC3bH10lW3oy8dh9w32Sz05L4srG5C4U/fqpons3/7ACUuA9nP+9mPGGx3ADj2S8fUNlePoRFfzmJ4A7u3qtq4ldqZ17Ie1liw8LUuhU0V6+85+59wV1hupqlVcUG/nUTjYnrNYaeoajUg+2rlTG6BobqdMQlk10Q16Br2Cx6yF/nqpnS8TyRL+HuyrYuEzik7eUDVLs+TAK7O8aDT/yhGfklbn3ule6A3vjwwn12Gh1cLiqccvmjeDHb+c2uaUfUlyUB1K4EPXeUv+R3WSwc/SP+PfDRfa+XWHX4wv6Q489Hh2u6Sy7TXLCcZQ4MAZpxiMB2fJhS4NAl/XknQNgRdTZ64zORUN6+VHATpH4ilW+EkkhJQ+1GKTuR8vuOt5ISzEzp3gvRw9CvLCPDbo6//XnaMpuWI55o9bw8dU3O6wy0Fj9D9a7Chjsv7+AKuEhLPRTvrlV71qoDy3Vc5G/KQhjDRL5XT/s6lgKI8v5KSbaJt9c+/suZIEgxU7c5gevt/RnrfY2LhJ7/IslngbGGl+v+bGtsf6uLVHb4+LeqHCiHYI9rZBwIrqmb/eYp90oHAf42Q3LepLcClin6aHC3vLo3LOOGNZijFRckUAhA3i9ZTD/4VijsXzq1MS6w+lX09X+7qPNRuZx5RGjkmXXcmtmNB1H6RsZ0bkrztasrpDbaBCY7Rjw2wFtbXhA4GJaMi53BjWdGKXUjBNTKB9a/LXl80bfN/oClUq4lWNQNZYtwDncwTIB79wHBOqHBp8dXwSjuFZgiC7+0G1yfwCW/WNLGFlkTKya3LzwRrQhNCIR18F8mld2MwKh2f9PR8XZ+JrZo79dNWdfSztw6BWg9M5dmo19cdu/b1d3erpj19HW1fOxutn4rDPB/ZMhMqVj/6XA0uP1y0+1Xt7XTmTufPehmaeBqfWi9Io08e3g3cCE46gTqMR7PsB2nos3fvdsWbTou7NNoOwH42JpN/x2f3BvOSAQm+oD8R5toR3Znf4xr8pB4phk8NLg8tRoCtGwTcq2owuwOnIC68Q3pzrkYl4HxxixuaqA4I7MQWUZhBo4dPvquYNE+HjkgWBmeMvDC4O+b8wBQZQCSnJlIY2YaoWU983z91OFHMhLzV0mYZ+hyq06tTbG+vZJBNvOoNZJHuEyqf8BWvbtGdHXM67fWw+1gtx+mvvlFW+MFo2dp+LX39bcL8O/MVo4doFacRTo/ii5ckWaF3shf+RAgO8/7jge5g8deC4/L3ZJWnoFSLa08EtDHNPfXL7Rk1YKCaUOb4tfL07GlTquP380aw5RkCrRYQiPlvvF9bbx5QZfYIU03MhbCTdBa1ebmmp7sSeMj3SW60aeCoUfH6pXHuwZ2q9tdi2vaqiTrPhzq5bFUVT5UvVpS2aGDcIrGBs4qiazC9Ma3TxNcnRysk62uLlWr3Hz+jKKDJo/wz8TlDo2Lgwhm7XtYYupI9liagGJ2ezZkGwWfP9H7lMrxA5cDfcSmKTbyGe9TGu/5yxpu1QIRcjVlsKSp0ibxXUd6WMO8Tbi7mIiIASIqU8Tt7y27agTbyXtSqVa1CGyAJJtvXmUJoaV0fQCeUe/YbIKCA581N5o+eKtSYAOkFuqhwo4WeZepXos0axb3K+0sOyFi7GW0QcVTohHihi09svBE3P1RRddx7T54PZklVViK3h0gXziVj7Vi8Ga/exA9fahoUbwr/vPl5HkHPWhh6am6jfX5FA+ff4loIGEqzPKqnL7kW+VhkBxVnLh5OTk6IYk+87t3xhHX3Av7DILZuTv1Oc4S8BYFy9M6jojZlN/osHUAbY/jX2+pOR5LOZsScnZC2jskwvf8NNAWGN+0/xsBpVLJGehUH+Rif+W+73vGfBvWENb4f8B7w4UcU6n8fGZBoGQDwWYW8PakDZYqsZa/3VoB2Z12hD7psjUFoxn9Wk1F5+IkjFVGec1lcI7jUYs9a0xiH1Ueh9f8U1p+bsV+HcAhQQ1qSTdVmkfIhqOw2JX8RbnhLtQ7hiq1S6KhKuXdhogs8YCp5uL+DjDaiA/ZJ4zn345/IUC++01d8JX4gH1eALEDDgZcqKNXm78dU85d0pDWQOKSVI/4620HJOJ5BC3doi91Q2FsMfXUlYNuWBTWW5FJvKslyFvH9qyYnxo54CV9wMxpm+2tJtY2+uKoKoyKzECscDm/55IN3ySq8rbOZnxcDYQXhtdMXrade++6N5NcBRdwiCk54h/JuuCTE4Aqg+FdIfUNQZuRVBTFv4zDEdR6DCa+yrVwLEf+YdB2Q+Y4B3zw990xK3CrnC7iGDW0YB4z1Zx+Wp9WP5wjnQWUlKQoaUb10092/bWZ1+KOs/99eJLIVcIjn3Ug8ycf++m6N5915JTowfAYVIsUtdeH4po3AqXPhJkjk8le/Qfuuw9bEBTHkabcy1pOchTRLWXw0s7VscBr9QWP/PM088UTz395NOip5tW4qenQJDU0PgHZEqNEUNz/F02OONP4MMzlYfWGXYy583f9pvo8yaf+YfS1xMOrdZvZdy2CNlMII9laeOHNlU+WYCeayC3as11VKU0QtWZqa2GiGpRn9Zp7dWqF20Pa4h1kFAma2j5kGi0pIixSu61dgEfqXl03fqYbEmT2sD6bfpXJhCXvBfmLDkW5O/pz7FWmY6J9+QX6XExvaBa+HllXU2dqQcwiryV+3QP43xQvenjhYWEXbUbPvBadZOVe0CqBq7co51kez9YPjjCLqebsKd203e+IO3DlfvA9G1b/lBnp2XEabaNYHloyF5LJ8OpFdlDZ9BgD2yJR8TrZ53uMhQlVsdKRD3bDXvI8CC3N4cbaFe8Yj5501L/3M3rFjiXXUwgpjfCAm2j1SLyQWrdO1YwgMy1mDLDu/hyPQPvzStuNbSHLFB/ImHqBOs/pX+h62rYjqmsuq0S2tHESmioAVeTaKv38G4ak3JYZ/FFpvKtNB4OU0ujajA4ATg0W4KQlyDKIQ5y7ndS53h+1n1cUpxY9pMJXKQC8nQ2PP1pPmHsMlrHqgyjLVmNyLwfBXBqm0QMJSh6BVz0AyxFsQLDeWppYpNBbGUs5Bp7rVGhv1iLh/DWEoZseWX5wRsUspkRBvpJ0b/fi0eYNS3GhMJZ7MLq8Ybiqpr8iuIlG8giM6edKeZpr5KTdGjA3ib3FD6wRwb+IdgWVZRwepvFNlaHTYp+8hPD4J5JMuYpA/XW85fA8+1d7I+hn/5DnvaYMt7R061OdMxmzQa/3z4gI6l054zhmgLNNlVwzDqFg+0gkxdIFu8z7pMJvweMel7+SQ+6fDxILERt6BZF5JCgrL+VWIRe0g1KUWhLrgmZ4/uRoq23RzUmIhHtodoaY95qFLi056r2ELg+h4ovUA2XzRORVR/TktMvbvw6Chzn+8+uXIZFYvtWPZ1McJNbUTErfsk7jxcjOYNrnnLHeQ0xXuunJ4uRhY9+uzQPH92OagO3i86mJdfNrp1t/idtuii55e62u80AUPHBqr2ID6TIMAZ+qzs08UVjL5HNwpSgJdOmtZ8WEV7+ewfOBE6srSbsKTD263FbKCMDwOj3IAArpQoBgDH5OQBW5v8/AABG7nOAe9ACYM3+bxfOLXo/oN12sINy0ipJDRMAaWiOgiMpSn9FVyEnz+j5uRg25C19PueCJB+Av+awokixg0dJK/F9QIdteKAelgCD0VBNOP/T9K7nozc6TL3xz008GUcFUA0c0U76k+4IvydYJoxZ1j82prJ3TB+ugJvDPbXUshzZD4OuWK/5PP7nIVg+TH7TiRfuOpKbo6ga7qEcrKwcvn1EvLqlDqU/rL64/fZOpHhR8Y86K/s3usO7H++5Sjfraw3YYODPlQ0ru0VyDvrCVvmfF0pRHyqsKKqlqfRHpQzM72L+ucwOn8W+B/ulG5z6dtzv4P6pGq6dqPjtiq/eOov//3pO5fvrp+68h/DHTbP1b80L9+qbmv0rZHTrzrnPUX6K8ulHUm/T+/Pun93O8z/cO/XYOHjz1e/qmVheNQEUElqPEN3F4nzKmm8ASAWzyO4GoJIgALQCdJIU2bbkB9y3csS5sDEpMRv8E1bvgWon48H1pNoxjQERwpWyJe8QcQZlqtvEp0wFDzZYFOPSQ20kGW3dixFCKaFbBz6JEc4LynTu3D0I6Jv/oFwzCC4wScdK0oGf5/4+j+P8PgewKgnLCHsf9Wltayp9xAfmD8rnKLu5fz7zHz4XzQdRFoo+aP3EC271pYu/nDusARinNchbDMMvD6MsRwu+PqpWkigourG/3twTIGJlKVojpDltsfM7F3X8Et4cndZJvbH0SGVl2/Zs2bf/5OnDs/cfhVP/QenTcbEt3rv2O6CMbZrUK8WkNqZ6xZdf/vBN/Ud5UgqrWVsixFftu3qOISbzeA0nVAkth506BbtXfnSuYSgr62elTeSwtMJkQgUd5SHkhDv+K/k8UtMdAMYzGdw3IhbutRYh4hWNsMoRP4JKKqu0Swp8jNfK9Iq5V5F56XUrp7Xi1+R51bDtNRSFyoi1OdTkH6j2uKP6PQqpK/z6wgoSZaUzTrWH24Xf+mVsXttk9ZTXDYYL1nzR7V7BJY3jBm4qV2UdQzcM1RG6fUGqmJY+CxNsk6Pr1Ld60SZAgIrOjjkGOXKAiKA4aQKJsQNcWWXxbQzFGD3W1dTi5e5Abg4C/RBQChTJBC3TtR1UOI40Ebo+lZbD5vGyHLijom7vM+aDbubz4H6LkVhb+axgFBDhWqiqBEImMqMSdQ/VrsGyRsJCFZy5xhTIk0nepsjyKAPKlMgl55LsYX/CPiZK/fUKVzzdhBvN1OTd26CX3PNAGfuCJRAQEYQzVaWgaMOF4eDpBqfuGnh/q/znm+2o2Y+xAoE5imIR12B08SF81G+ymxcwvmvYcxzbVRTyAyDC7NYcN347qVuMe2tLr55tbEw2sgWSJx3+m/Sk2l7ubnwKigE0zzxdsbZhmk5/IHhPZTbu3zZv/+OvnTt31Ow0V5l1afrRq0nP1ZxnP4rOZY8vzl7NfA7ySzzZT+YM/dP/VgGx/M+/qi7PrMO1lTdsroO1Fws35XImZ2U2BJT/UIjA4DMibduq0lY8pqqnYWZ+iH/s1lklACLyfyYlV76MKHwHq2DETrO4u5ar03MeM90NuknLAnHPYw5imaOM1mxZILZmLpwGa85NMy9XUqtN2SZeMKFlYUIOSTcmKoqR5BewXZapOuGeIguk66Xog9aSrF3+hUpn/UaEH8Ib6km7TQiUsfAyFIixiyYfdmK01O7Zr49G4EyS7z5rtxuVPaQZHOYuJKlwB75PzbQ0hkQ/Wa+XK4UcbnYzYAAdyJIiBR0XGLW5XKUwUXOBSE08LQ/ZOkY3V+QDa5q3P6V5d3DaQhqEVUo14r6IBmN/ywuUru1VmyhS9QAEibeL3ikqkTCChG90dKNp2wHLMgyv6IZpyJChSXvRO+TKzZ76BDDAJSuGSW0rYiBnh+IEpDvViysDEHXtes1ifqh4URTYnDve2NLpNOPED2wSkLtcr3p3ce9/mvsL/fWXYywiHihj7rY+aJWTon9frEGftNfHpK+lsKRJVUry7gk3DzstsWtCDHsnbAXpuIhLipl3DkhvQXkJJyhmOodIuXxcCYIt2qtuGhfxsc1y996f/ivOME4D5X5jz7k9l+Sq6ENexEsy9Z9jTQlHRCXXN27Qt3zR9iepStkW/Yhq51E/AqEl4nSfmu9SCMGfynGEeSBiBcRNQ3DWR+rKuHKMpAIKk2ugQYKuBGlVFk5FJKumreF3ZCrKctx16tweZ9U8BKzPyyNRhKSxSKMG0dkWDFq2im+K+Cd0gwFiS1hdN6q1YoSB1WSd2e0jO70QF73zIUYJUEJIC5K25BHSVjcGmRSvycww3Q58G2GFGEiaREJ7mkEW8JHuKMIs903rBY7UOhN7sqS5DbtLfmzntuZ/pAHWivjeCXt2wHMIpdiYkqlFCygpVwL3r3UeYeQmU1wmDNRJy40QqHZPe+4lcqfc5zCCg6Du1tUguhHlkQReOo9rCNfVu0s3nkxR7nLTpxGK7Trpp2lRxjxCkQMakBnPm/4XeYwS8qG/EDokMaeukXzwYAzGj0hcq0hNbktDEROOYyLgr345C14e8shiVRTscM3z88Oq7lmjSOESfJqh3PoexnM0Me88rwGhVpfqpnc4eb/RaBIXAkaEH5DMg7LoLu1nmdVNW1E96BfOo4ZkfMQ2r4KoHlvCK9x5lq5bssxTaAlZ4XVZMWzgDYjR0uz27rMYbufs+/8tHq22awlsYXCxpca4zUN2l8219sGaXJeF5rVS42xv6SunL7a9O0ZNpGiJ/5+uAmh4dz8NI6lJOnnqxZ6SRorTceEC6kHuBH1KGYiqWeUwgAmjBMUsyAmmw3ZgWR1CgGZAeHTG9tbv6Xaao4laB12RjdGMP83c50/unsSIKWWIsN2WE6l2IUa5qF9wGGx2bComtnWf84PLCGAag/AIv7rZ6h06DAQF4HsZOr4Wws8PbCfFMIdp98UQuUNSWxTc4WWXethKjhlsTCotEBTkPujQ9JN1Ebm0EKe2DeQSSFKJ5g0mifO9F+2NDkb/JDM/acifLICfu8Jd0bHIOwo/su4uZpjAvrJLsGaD8VqXBdT0j4QbNy2euHXYYiGy4wH1RxCSA9SviMaT33z/4vieh0eRe4eAfeDc2e68dmvIa8e5XSHPKemEdBcRvm+HnmxW8e53gQ0trMRiHJ5CDRP7vvd2+UeUc/bzto9BUNLibVfXQIiHxMeXpFui9w5Y+9b/sqC/eolrUfQ+ZTYTdK7H7p6DSTZEv25hexFlZbkY/1rHcTw68PD991luWIW7xwGVzsX7+hbkXG3aCoKkMOOhoFskQfkF+j0eEMoopmsIJ33yAWqJhusw0V6jjqfrIAzw7Z4PeKuk++M7yvleeZ/KSe7PiptavyDkiwWB3N4fanMS/JaWmgueWzgSnIPD28Is5gZK8+d/XgDy5pWh29DK65rGZQSOUAJnSEsaCnd1ktXNp1yOf8oq+2IrPAeaNyWubWqqykOYIxB5LvZ8+UP/DCmajYaQL0yqSjTtnxsDl5xYqYcop8Osn0WO9XImDEZj6/FH/HFv3W1LS/1kU8e6QkXF7GKXZ3yK1ZKSwHG2wVokSsbEmT/7mfj8i8TrjKt1pja4jRU6M4M2PtIpR67PKt0CJ97WiGRx8/OIGQSGplUDeVtHOtl0mpmixXWtXE3OVp8ZBpMEnXJhfWiDEUtJlXe+5Jhh0yRt4JvzNTzZv/Yi0ggym9nIwJLFyKA4rhM6piWTxrG3/PX5M63d80nGrf9kp7wVMC8x9SYUOihOGUJgl/My8BP0/5F43fnU9dhUtSMI9CmDjWzMkXLP/sicWjotN8uodulwHmGsFzkjZduINwa9wDgniYLi8p+CxBcXmRIEqW58ySn+0JasarWn5/JVcISvmYxpyQQHR6zVklOIlq0P6NhcxGtqp5ls5sDhSocpgUD8CzphN3xdxpGWa+n+F+oFFlKTWZ5n5Pa/GYFICUrE4SHjSIPZe35fgzeNjr3AVxJpyKGVwKR2Piguwsvn9nafyI/pzKlc7qbrMhsTXxoKfUPlH61kMnZkBG6xnJeouzNSfW6DBpJXuJJUSrnIdN9F5Vk0mQh3fwR8vEIm/Y+dql7YJLHKKz1pOsfekheQfzh8uNc978Nf/iVQMePYJYUYu3b5V1TpHBMNqbigVnCQFYRCOp+cfRG+Miim3Llz+zOAybMHQoe1+vL+9nPyOPrr9P5pnYf+6Fz7vCJScF4t76kM91zkX0TASJLz8nVA58l9zfuMJrmcuC6OI79AlpS+2x+j74LeCVvqlmWe1sz4RckUk0aJgY4r7Wr0rCJu9st8dzD4FnBBzcYyV+Wn3oOJNQjRC8eEh+ovc0VIiTe1qnMpTIHTdy0TgA65hXTa1axXzCKUtPfZ1PGtS6AHMkvNuefdOlKqtOh/JXHBBzN3p5iQxguIdK7uMPwjFTUBM2Fi350PLuqeSPhZXcS7f6T/ffUqEGIKiNvCqZIqVdrt3r6yV+y/Nw2mL32YDstnlxEdRPY/EXsl8S3xPngBT5APX1suX7orteqxMsoTX/32lZczWV3b4wOQJ+Nr+Dzk/TtnaPFN4L8vH0//E05hSSP2gjVE9uJLMqITDsBZd7fDCSqFQgVEG5osn/tAfzAnJ2fdf/8t/Ts8Y0ZbWzdoga62nnv50MvnrHGN7+xQEDOZA0seW9fzYHMxaZOl3sH1FlxDqWlIfSvyfKHGAompY65NV4GcErZ3BNAWDBlt/C2KYhU/hjexE4M+5UsEJS10Q2MaPyIr9SS2cUEx6p4k8o8GPiv7o8GcEvgbEp/Ul0k1ahmyX1y9lsnExGYT/r42RVpKyV/7LxzFoji6olvp7y+pAGUSBV9/djJZKpaFyFouvxYEbzZuQG0h5tugW6Yz7pzy+7+94Tg9ldv5ihZ8nUDGs1H3SgeaWL3dqpOMs6azdrjssHilM70Pp6HOZSs+qmDd+hX+6qUFQCaKYWFNWALMz88kgZbLjok/vpc2/3mxLR63XiMDam05iR6vvFEHvoL1i9Dus1Wphwy+oBHVT0rvLbU+3Ut6/bCX6u4C5fdP9x7MgOUvB33lnxhPuyw+unffCgSDsSJt395jV1q/EvOVzobeeNFvv23vRboNl/wpB0HNxHjaZje5ctXHDZfLL59YtyW29eUejNW2XrfsQtGtO7fni5s7/dMPP7a9rZPfB6YnJtLUagVU37YibXr6+pUn9q8qq/mc67UKuFQiy8zMsoUaID0krl+/euHyNaRQWO1a3ars+JwhZ40FK2thPCsjPT0tXRkHtomJtCcf9fFnzqxISyRak2F4FYtk4mpWj5I/+eTz+z/81CHqIYAEv7/4/JPLl+c+/pmM6FEN+btx4zL4fGI81cAYqRIIKYj/KqI4Wa8UMUIPbJOru1jS1jIs2zWYbvYEcGwEHLO+PpCQ9SohaCz1B+tAFa9AmItatTswPgUt1tWFVtK2yKrCIKSQ7hYcjK4uv73JSUWOrv5o8O7SznNNQM0SWgIJEP3TWTfPazQKuHWy76hltSmCRTVRBuiHfzkHBCZ1zLuz7P24XtgIiEAjltVRBBQjzAUvarQ94k6jaFQV7Xv+A8N0fWPvnNV7CzlScmEOTKdzHRQ3jm2qu4gfmtGgLYbrfJ3YctIfTs/7vr3x1NYL25+mXeiBh+ZcPVR52lS397yfR9T6tNjuUTFb2fn3xIipXP7/e7przUvik0tcjduNASWloQafEjUuh7eVTTWS5ifKhgwZM0lf0o0afEqi427vp/eKuIQKCVFsGOJaHpIqq/aMYlnBij4uwjEoSHQut/UkVN/NzxrnyQW6LGSENhlRphEzizx20eOrNWYOnXJcVSinFwpOEI7vq1D5+UfY9a0u+N6RouIOdb03nrnuEnG9MmQ1Ywm9Rg4LC+vnTN6P7pec2nW5Dwr2+THEaJNbQy51467o6m719urm4t/Use5oAic5GRY+UyySOhKcW3XEN0qlRbMCgzFsGLju2ljYpPw/xboYR9XcDnSBb7kqc0iXn6S+4ghr5g4VgcWoppypiMaH1yfiQmstNnXo97JqsgxsECZIaSaOla+gyBzpLTi8GG8ik5u9ehp4NxlKVM8QCAtwjKyJKoeF9VR1zrpCvgPtd9CoS7rbrsqoR3yPSyXWblVj33csI5kcmPR92DFZrpaGcPn7FTLLwOZKcBxCI57ONBYq2dMR4gIuq7pIgA20WvBCDgn7t343cToarB1JgihJitGqy6iDv3LhTx7jqBgs9k1dVxUGSeDcWm6fZoQigonsj0z5PjmBU1AnK94t4iW5CC6abzY7pym9vTDdlp0CmVLjlKHsCmr2kPJULxutVx6JgwvwnAS9ZiW8lTr0lSIQVQcXc96mwnRZibrRuES9r9h3gIXlrFUeOE9WXucdqSeQ+lT1DSMmFr+m0DPACtrphmLM0TuO6Xkv1wtS+0reTGACKPSXN+DAr1nfsKrnWLfBbXivzNy0Z+rstbNP7nh4ZaFI/QtQETFoHAa17Rf9CURbNknMryRW8kSEyfHB+2CxSioWC7hsOvlzEJeVDR0J2A/Xt9a1NhTiAHetm3N66rs33/7w088++fiT+dlB94ZH2Vf67W/fvFW77eWL6OFPawT6o8IqhXwPjpblsnnTg4aatJqsxFItWH8n/+NTm/86mrv8+6M/LK2QLX10/R9HUmdHfv6uOigCfnVnV/ieaVWBYVhxY7d7q8jzL/4oJYlnH1/J0aTne14AyRL5MOTXb/9t49/7/964bNnGKj5kVASarrlxZM69kvZ2ZIGh671x/72K6e/8OE3Y3Fhfm02nKxtbYHxqB47ulzBbP67VmZ2wu3AS0csOsywry4yCmaUyrzbXUA30C4vqqnameY4I19Y72aIhfnN1wukOPVhv7ew/X9I8bpOl/YxsVcLzEcfKDmG9b+CtuPv/vzw5cHX4by38Tg/8p0pUVzo9ZgOVPsmPajg5EL7KCzwb6obqUaZ1t92ZYnKgJn3s/yfu2bq8VJj08ZUUXkif76utqlMlzD0x9wczuiZ89l7sxSpHEOrgKHBkSGJQ4Xse3DybHQVIE/FAHF8eetYPv/1cS8t/NZojxgGDAPysQlJzYa2wPYQ2RWN580g++Y8sF/WvgwgtYLq3fwoOV5Br4/VV0DQh7z9458eDv8W4aeR/wfkNAKbEIQ55doYpFQiRex7NmY5JrGqEmjZoXhvUmJJPqYwZUdOyoB5yASdT8lCVrqqgrHE10+naN4D64ZGHOQnPkwTWULjJGOVw8GS0nrYJ9B2EFL4vl25k7a6iexaxRCgIEhzUMYlYQVWI5XVggs62kWUuu06mY28QYHGHshoTNn3hSTkdLxCci4Rum2gSqSK1QJayR9+ENorgNQT6QVoGiJAbHFSFdtu6puut6wSIIjbazG02NxlscZR0n1Suel7Gy7Lx+S7SG6WRUasvf1dkxYt91JIGmrZEBFooQ1bADjv7PW85QNdTNE4YbffEramq6ewpsJBMsFdLvKaZgZdEA91WSiqVD02QnmVgnO9rCu20lY/ig+dzqV31qtKT47xawMieHd6yrxt3gYc9heW+2l7qooMWVNGqAi37IqTN0o0jK9Ee/YXFB7bmWstu80PQEkoapAYGekHsKopD12J86A5Ul5GGIVBzUQuw4Wu9hZGRE8W3P6IsN+QRknU2hSywRmtniYIDvx2b6hfcmi3b3K3VqE3XFx3CFlnOaAo5drZOhiyl+fDrf5bDzujqsDPf/BzSCUVvaBf4jc+a5Wnq4maM95yB6sojglFsnGaYSP8d7Sz28qf5PAL103nR6XvbELyI5esV6bmYS396meaklV5IfxOIgDwmuf0YnsjXtPD350Il3wS9oF90EvdSNWQvOFvgIrJl1uzDH35x9lICS1hVxFV0BdS0O9qxGOA5xhqoUj7otUciJROvpvHMm42rdeibhle2RcGoVaQiV1CKY185RvxGq+l47xE2TFMYhPhTqu1p5juyFzSARwGrjHbGOEQxYck2zzEsy5DSskAZl5q8qVtsJBdVbZdqptSbKUz5Zc3/2vUtXrlb+/KWz9OcWxkRh6eMME8KKGw9+NFXkdJjok+u/GhqhGXfhC4SQbAO/dGUCUYn7rJzITIITfNG/sbY+Q7ze99roG37c+ipL+Vw7+Rz+J242X6vTmgrP85TG8ibEQo+Ro0GrrQrY0zBFbcgtFRPZF+TKjYju0xZ0Kav8rIx/E6uS9YBkcDJw0jGH/dllUF1sVFegGfEXZyB14SAfuxfQDkdLCmuKogV/VtI3lC3bOmasLb8r2QyhfacS5Mw16ZZ58BwUcleqj9qiRIj8CRmBGcgFjFdaZekM3xjCORNGwzaiD1F2mGTBqKGxa7ASFUFXLIKSD/G3oWowYVtC1JSJ/CIG9IGkTmI6ErMvq43KxMxbpiW4GhzHogCIiRrTAnbdeYOrHnT0TZIvGQQc3uGYAvSxfR0EqvpruTMw5RhEc9m2P7Ma2mu67mGqPFKVdqjPO15PWzRbTJIEptycdVxeq2llEhb6gWuy7XTXct0In7fdoFILNj59ae23f2VOSHkpbA4htqgW1sDEYpEsSNJo03dyWhmVjZZymsKWIayLRmg0m67A2N4d0izd+QaIxWyk52Irsrk8plzWncEJ+kaVbrKlflr7JXOYTUjWlImG2Pb0EhQz5TTaXEkEX7RVajzvEoHJlItG9YxgDNtJVXfORmPhz7vuZre8MKkAcN0qZaxjWI6cdZz9C4LgJaAsyWUHWMIThW6ASp9V7SBvnijIKgi8/+R/gC/z+v3WnTiCJ+OZ1u53G34bver2QHn/NAy7MrFCgPYCBSRuNXG4NJEhd3DUOnjaXo2at74ku+Di++nnSC1/MmQ9nohilDPUjo4fWRRwPCYBfa/cpQF8amYWKIHUYyxbBtRue43G2cxpuiblleF+wv14vXMd2r3mWlGZexl1xLDQlvt9CTwXXge3v4GmJ+fPvs8BrN37rz6+MM4NzMPznhfCtSSHWaAa0nStumGYKpkMQ8tUlue+90uwsZvS1UMRwbMFIYocEYp4/7wzI0Jb2ihoakt/5hKCVAq+yGqzmlOXcfZ51hIdSESp27xWqMzEy5oYrpeZARBhdFEVolOiGmuq/zb4v7xSZuZA61mc0vE2yEpiKbXzoUOVxWR4x5xbV2pC2nhjSLrdUHRzYAlbieaTFoJKmGYvUsZLNQMDvC4Jn8cVukmq1sVBaFaq1WFyzMfAAqukrqIUaI+P2K0sRHpW708n4eU1z8StWUlJBbRB53qxQGnlx2o0/aHmpE58SQUZEVVFdkPBW4HlLHjG+iw61mUUxXlMLQqxyVDNhTJkOX5Hcf1AxgMLyaq17WKXjcN6pphM04FbowLs9lwuLYmKmymc4jGcU5CjqAmiSuijBY1UyisGBI40G3P+w4nyjrofmM7DyR/CDk9sIB59m3zbIqhXwZUGp+/QTE+uAOog+kdjw2XH/nRUxfEP4TszBG74Il4lfP+8xf4QyAAJud/fPLnZ9GT2Utu+dHefUphbU2bps9dQVqYMNdcm4N4QNX/pohCYaQMMeEaubBWhVftuwOMc5eXqVDqpVwvj+ZzU3Ih8WqnwxSECh7bsa3+HnFUqpGhoGk8Dr2xVoRcmDIMp5+JdWEPub/VB6N1gl1oaFsZBbulkT86SddsffJilCiP0rWKlZVSBwlYKxaW7YUYgj2XyQmmZw1Wnj3sj5cSrR5FsJjFAXREhhGtK4u6BfaMCOu4x8uKDBphXSHx0V6TGtMuI0Fi+h8UVEUXRKvO/GdgNGf/Dk9EUWgHej4AtcI0qFKETww1Mr7LLftzbRIYGkeNxicETMcMGK4xF+QiPyPvZSOQbEONZ6xzb9F3KdY5msHlkiwYAlGMrCGHAaQkI6AzetCWoCCmMDMy99+X92zftu0yTjASzz7gbq3QNrvUQdfGCFuug8932/foKhgUDoeCQeGgl/bDsCJEYRBDpFPYU50yJpJLwdSenq6ODk5vPJme0G8vIkwdwUeaYEzSsu8q4u0F6QJiwtGV+jGyMIax+ZwrKuzlJ6qaqhuXESKli2PsAvuS0pNexN7woKEoew+1VEY8QQyhr2n53kVVZgnsMRKRu6sJC4P2/R8M4+isHNDL+n9UyA52enpxkZaNfscwFUFQxn1PWO8rhs4ejgeiG3g91ZUcl5ngpgMY1zDFouxPk1RAbBJwwRK6oB/Glu79jyH9J63UJrVtaqpSF+CRvCcJkmJurLcMdOhul6u4QIsVKG5Ir2BZTjesBu5KQUimtPjsH+2Qd7Kqfxt2zlcrAlUpFbLu+fzqIV/A6Bt3f6+pO8PN143RABtWYC03lCia8nvZiRUo+hAHRS4Oal49592D+PbzUyiYUJfnGvhGbXYF4zrpMEytVNvkhmUUgW6du3fVwdQK7ofOQeJxgDlShq5lLsL4yJ4WY6MO7z4Wt2UEGA/jTexNAV41TEyM0tlLIFWqtsFIQdbz0SJa9vcb+3e5HlAqvaFnU9BI7p7l03iuAGEJX8ALHYxxakQXm7f3AyBSMe84CVEk8k1BoA2dXhConXlNsW2Ogsoo+gdb2114f1E3L0qGKJdd1I32OobnGYsTLHmSS9QrDx/9fu85UqT1OcYXa0PE/I/ZZq9nP6FF87iPB/y4cGVKUU2lyqWQs7h9gylmChyGHboVF2GnpAc3Emsps1UGdASyXp3FMPyRRjdZrvrDfRs3WjxEXrMc256HdsuzzkcCvi+v6oqEYtVktGZPXXPobHivCtgEYuNE5pCEbofOaxbLt40fsFNN2wRFpGO0Obh1FCopRCCHlGT9CKh7k18Vj3lv1AEWOYZNfRECZty03ThUuo74RlWU6zJPILx9nUYeapeua9NQZLtXjwemWc1824TH3rDgXNUbvdM4Fg5COUgUB4LjzSA7XqS3rf2EnjYOV5wL6388E10hOm43m9B/Me1F32YFZyQClquRNtO13yUI8mFbZzF9VUtGPh4F/yd5mqrWm8Vo6EfV6KPPuKqVDWqG9wBbwXnUKwzjvoMtoRmuHM9k5hIdvkg0ICFnEtl2zvUqb4m68DNJnUmom3iCCQO/0MK+xH+IPTkJK5MlDDVR/VT5fTMnvTKUkb51LVUgdUG5tqSqhh3YXUZsye1u+uqOJSHwBOOCAdMlf/YDoXxpppXmjLILBjeGyNflsBtWLXmkuQbK0qJCSdN0jhC1INZm7uZgeIdCAh4YXjo2m5GFHSoESZMqLQHtenLfXvA8MpshLZM73mT110VqwygfDkc+RzRtceTC+bXXxr7f6zvgxGggz7SvmQfrflkbJ9KJ0m4k64jwm/SsLzWu0WOxpOPC6ZKdHZOeJqsbNenxje2D7yF7i0WvQffw8M7y3upUPwbJbtnb/cY4JMtZXsZePslcY5VNC2b7Zh3DNEU18Awz/woZ6uPO5QbS986m68qnxN3DPIo96wCqcthYhct4Lgym00/6hm6q0QRXgCD9PSkpN3BqBLCjfLf5lSQiYC1LmZRzIpGf54WRAimk/mRou0l6IoKzgMxfGicyaWRjJ1XOTISPz4/z0J1pCI2CZnA3d5WkVds6B7EvHKv5gddNBWvgZk8sQZAcFmBmEA/RVJPU4R1JQCIEjXgu2NX1LcAuUYbG90jMOKvvnFOyTL6QfcsBLo61VrqJEzbGBnjUKHE1vdXRVUU5YiwNXB+i9YeNJf8KCVqxGqEhS4N42GRQuJjp0l8ALR7fs22BKVAptz/P9YyDqGblFERplnBbfsmbQ9bpEw51ymDpFo9MbzRotII9z1gXy3qoKL5ii1mxcoUcLglex3Q386ejTUodn61UkRUHG54GEm3OVj7KuEftjlgPDakcC9pIMrIO/GSW7hpbKytMMg1zpniWV/JiDJN+fbL/ff0UK8sxZIIpaCQhSJd6ygkSIBf8fidssMfDCg2mpaCUIUIkZpL+PU7tW6oHn8Hn8DnP1ItNVDmSW/tzLkapHuolV1ezuK8tcpVbsml1vJiNBdn5wzAvjFwa64fbWNrb3W/8Xx5iHiLlG/s0vrgF9zWKYykrcYU6my9kzo9fyAyBqdZNWjf47KQofxVcJrhOsSRJw6E0azd18CAecuQPpNQgzhJIkGKR0mAyGU2mgIXDqL+/+cByOez+UND1PNc2SsKToPUAbAd+j8cfcJkg1dpp1HsmjNJz/tB3u18FUQTzrXhRlAQGC5J27Fwvpw8WatIn2J8kfJnGDJVzgii3te8PLgKXvd2j+GIqqmh1+cDyuDcee+KhvvIPPL4nskvO1WEARYeB7/fuTV4pLbO7Z5/IAqQDGgKNBSaOMylzZz9d8FfL95nL5cv5QfHJ9GuGvRqgT0rmWq7NCl9Nwksz4Lh69ZqCmHRbqcwk27y1Sv7nChbL1Pog+0vtwnPnJxtX1QWnlFJro6iWlwr9UM91rQDgBQplkTkkyyPd3hqTHR4HpiXubGBV97Iwxji4X9pQX7Wc0v1gbTI+PyS1iFOQdtEVudw+kdNVBF2XAfwk3AzbTsiXqTXqiaGYTIvAxShOfCFd6FZBt5Cn7+8YWwvPFvL7vHeUkNl1AdLkisVMKX16b/b/bc972W5alL8G9li58f5v/75aV7N5qyvTU9Zr+5NczHQ8HIzLvLTe1pjAr5Lm/8c3gEGouMTmeVUWZEzSmD00PvEGBX1ut8dps+FOgM9hHXziGl8TDH63+3XwAWocLHLdMIoTCPGYnSM+cQbVs5pei4nXwPnWr97Mg1C0q38n9XgXa343n+3+dgjSaDzZv43tdVno3YMoX4YyXCx0u1rY/cZieOOHwbb+ncVdGsxuDnmW8k+nSj3VJEX/T3UcalTNPS99WMhe/OceWdpNOr1SAzstcUFwYqmadMOpPndVI3/MimE+108H64rk7LOMGIY9SEpmUNMKnCAleLc1b5/uHu5nxXj84PzJAfiz88nyvOy62/83DsfkEiZNA+7GwcOQKANeum6P/DZHYwCsdYu31H09bY/Oq2+O96xBdrbJOInXTkMGrdHpsLjcLiNIhTSnz5RXqGKFS7pXiIL9QJSQ1BooCJAK82NwhsHDqjfHKeelpbbG/i4ZsftcUa/8LR0uV0aj2uXYFnIlCSKq81TQXLSNXAW2z1VEPV3s1Q6B/n93zh9VCh0B4/8eMImWnGGlG1fuQL+P3dz6OnpLC5Sxwl8Bn7+/5yG4lXurliiSxSy8EhWimuadZTP4/zNwWScN6Z6EBz6Q5rJFvxBVa5CAacLvl9rXc2pnkluq83pZNh8AP4jnLJZPVDEGupuUlzd2bZmESiirafTej1SnX6+xM37lu5MQpNNKyBCCBrkngOMHpvwQwHRWNp1BwvPeMB/6W9Y1bUtooNttcS+6VD9Q9uCsWT20dxBu3bZ2mDkz5aSXoevKTTxlULJ7yvWZrBpc0OLSPTAPpHvUOYWNEey4vLDXPMY2do29ij85FO/xKYPKXuS4eM1ec7Tu7gNCWp59VXWjG9YjbtgZ5myzt+rho/HCeDiUpPzW+h2ght98PNxrJJko53yPh99mD4Q5U7L7bdiuE8rhGrYgckDQvc6sbZdpBXTGTCekUqgazBmNSLGdbqdAE9SdGlyVKIGlEIDA/Xj2PyakdolMI8dhldGCCeVzfOxohr79QGgkQqICUUTDmF9ucZxxe0gCrQxi0vK28twhyz2hD0Ae60W2RKONpBnQeSC6vddHrUz64PcUkbV+MH09sEMygxJVQtSwnAAiaMIajE4LiYxmK+V9rWRc+K0CCHaTew1AlgU8fZUrlXKRxcRHhdxlie0d1bLvxzjohN4ecBw0IlygEKaqIWwVhcm0THMe+PQKtQY3x+JhPbxWxWqEtOZmXI0JHL7PdCeMi37PaFI9Ry8ZTsZlhg36i7lMxcpZvSJ6oEXwknMkSogGQBy6+UNsoC3l16LZ56IVFAGsrij+R8akKCNkUs7Wz8L+dgMx+oHb73VAmb1PLeYgKjLFLmJ1FdgQGtixBFVycDzD0CXz6TiO7cofT5MtU062PHm1jMfWn1sK8ucSZpSLc6ngUK9OeerpIgpoQeEyCWZtEQvGgK5PN0U3qGqE9Yu9qCh8L/ixHEn62XSPlcNw+3E7DtKqT7ul7Q22bV6aCruGNSWjxwYoiFE1NoISG1FBqajtBxYpKT5CK4Q10Bx0fn8ZPSYIaWGMlOMlLouEHP+RuzEEUoN2oQsgJaBb2jxltf5XCZxOGHf+PEYNSAB5yZUSU4ljLyX7WjSF3bXeJZDm1kwTREvt0eV/ug2a3vNxX6/GxDcclgiKqaGE/UfXC/4sDqNbWEygUxp2Ixp8Bjjw3Ef66C3UA+9r+A7SC9VaOVhVrIAinLhCtnpF2osNws4aDpsDem/AJ9b9Xeu1Cen9LOzmTU8lEtIgOLNS3PB3gqMWUSiCXzSAn3ghAF/g34xmW8W6Hhr93qKErCra6G+i5cLPL9KDH84z54O+pD2u27zACCrhJ8gqnbkJqzABFrJSfjJbn40nvG3jyWoWKWDxRkEBvaYP26BJpz2ycDlhbj/t+V8oZ4lW/9pMHCSI/k73V8n/NDPaH57utKI98KK2turnaPuL8eGjpBhfBE2dddVUytYaDIHeJAqcZHYqFlUw0+NQ5Rj0c/bw+sDuCehavXEBadBIV9lOylI5wkD3tTfobH+Rbq87Mt9FtYXwYOgVwuN1FCkYAf/taBa10EVNBLvfE0TRDNPWUpQj8DwZjcG9oxbzBzlcBaDalwgJjv4WP+VCHqUA6JpcXlNm6nYn2Bl1DkdR7Pn8UzebV+kauj+avX5EBWwkFC5/HWSvYofjHScIWzDX+fZas+PuZ/JQED//jOWikVzP9V1e/9Zz6vQCPSIu50PjqJYlBEdhNEfLawH9oNbzMbrbD8AzomsqtA1J6xtbI/6L62t0VxV4Dq43iHG2ZhiHVZXHdxsfs5IzR5O2ynfXSNMyxpArBlk5nigfxjRUvDLGU2AdgoiCI982WJRksypxFNotykKXj7lh+qOo8DxattAy3SHaTMZTRliY9Si+Owjlu8mkv/4CYkQDIU8g6JdIhvEO3XxNjCbUbEN2UadVR2WxToOXX/6buL92tvYrTT01RRCl8AyZDYdqMkEnKokflrLqGIZ4IPvg4wG35s3LGthSvkQBAXM6JQVlAikNkuXm/n347iJOEFhAOytZ2cC2qsJgFvX0nDtxfnqFhwslVaQoVJGEoI/vYgMDewlqEFjKMZJ0vBk09wginJtMyGQ2PwA/Lvz1z+BUmmdf3aHp0VTm6rIWvh6c9SAKCLgwaxWrB+nHuzhd+BFNH2EUKzG18uXp9O5rzWvvlNJn0+BWyW1vf/M60DFesmixeOepPZ0IVpnC0tB14/5gOJ61AtA7ZFAUAxBQBBblwsWj/wecE7rgmWo1+YgTUvW6GufKLF97xtvqTHzZ7LDZzEBRBI2Ghv+yM+UOsUG7gmmPqKrEdUBpOA/n4SHHVw41aOVKE0oNyKXtEGRTuJKjbMCtNYLOj50SUbzG4LwDnoFtOqgugXo9QfoKuBsyQ5AmqUGj/aW9MM8/qeu622xdNc4igm3OCp2H6PxfhOo4sF2gyLIjg7Jsd2uVqIHvGIoMtKDSZqrr9hf7AZBvQ/sTE8ojTmIs/EbRTY/IthwhcdW4oF4Ri1xnLefPdQ9LiArFyX4fZZHklhqPD1ZeRxRsUM/KHvAFjQKmut3ufvUpIAOiJcF9t7TjEEOI92vMymDROxeEoaMZAv3IW3l7XlPlj1KPsYRVhNRjmvWdfzwO29dEbXJSr+642pSbVAhpUuJNmQDNJGKpbyToSX2kZSET2LbTFUDHSbKEUM2d1WFcuCUJIPOw1mAzTYwmqu896sxhCpN9QtXYSBeouzSOpLXYVb3Ovrto95pjeVEWSeyCHgY9kRUYbN88HbpDXi51GyV0zPQaCm2NUg71vG2SYFoLWimcooh41epthaUP+cbMGoJmnB7OpAQO5ZwetapYRjRXUgdkpPGI4VyYvET4aCTx3KligkHXh9LWRUJ6LRppFG0h7CXxa8IG5sIBmqXstDWdO1NFX+64jtCGRSqYEkEbnzlG8885Lss1Pq5Irhsl9BKvpVJLL6FefDgCb4jdpGutlFCZBtwOWoyA3TLiUgCyZIumTMPKES6+I/accw8x3siBSRPLrul6BlFnaa1J9d5o0cXyy6ocxvJLtuso39j0V7WWvb7m9ny4wLG+H584C5upOupWGAUlhO4Ijrk3JzGYKHRN5GwR5EDgOXngrQPMWoWMhv9qa4y+58vtObSmrLDg0S7wpHBwcNkWoWIYt/xE3ZBN+qFqUzxe9GY+wl8Ukj12Lyty/VPeVQczMuBlDKuIPO3MEbQL7dYuLgjiQvwPriEurkpOtZIsnp3rUqeNU1rcrW1cRx2D8ebm2KHRttgbhtOu3Pr6ZoobgVxEaF6OUaFCjCC86t43HUyK4oPr3qGVNdcNR6NWuaVLEGye19p/siMY7HAB0HxFFBf7QgUyRKutn8hA10Y4DyEve3T2AmWKZyUrz8Z4WbIS1w2oKYbePq0xdVu3gvZJ64oJrlESjJrVwXlVSNr3Q/nMQNDOCJFYC+N1RJ5lWL4bUDcEDOmHDKRlXgC+lKRRJEgiKZqRBaGhk9qoeRsuDTCX7lqQjBv8ttSxLU0KmeX5wMG+uHjeT0mU5sb1/VaTGMkedtSM/BGaHtP2qfJGtNglkXgaSDHGUJp3ZCCgS4UI1UuGs4xQrgGXARfkHwXMBU1srjObGFbBaWWQlEKyZr3VeRNBD9SNJpLxnBxHfgA/5AsSjZBLuZNk8D3Pws7DbPODX1u/5jaCZldnG9QQU9sHf/FdD0RhTjNB1isQzTm3dsalV1hqnS0JcQ/GOiZL5XH2zUVfCUp2/1vQU9xVsbH1BwN58mGfmg8AmoD911SB5XOphuG9mhqoCcMKl2vX7qO15C7/dHxeV7WGhn5LholtmhqLctLjcSDpwDGeV+l6tabOZiimXAcHU/e5tLLIMnM4UpzcANoEajRtS+Kr6+qCSkML2xwtNIJH8Ii84wuUqtHVnDar8tJJDn3ymqXJSv3Iurw43nO2lM8yOnt1dvnatw6+BMtL4ECnKsj1fbe3+lywy7e3r139+9lK8ud/ndr7Bmr27DtTLpf+89haFy2KVQ7nsXHqua6jQEKVzkoPBadxRBh4nqXXMgN8HVOXqpoiU9nJFGSVwKVfbaoPOm9e1v96w7eSZMmi4zJHMi9fWR2wHx5f2HD56lihpBNH9HRltr6+sQm8pe9MQ+My9erE2eox2ch40FqSbzEaDHq9Jn6q//ZoCbxfAo9eZAlOYojsySVJCtSvb4g6jEZHXXt7Qv0bGyK2s96ZaI7qviNJy2RjW837NxUoBrDHLkcOvXAZe/hSHOpLuuhyXXG5xArwu1vRsog1Hz5lVnf24+5AeGFonvflebpC891pDxdTRNLClWCin+cup/4CJhaG02i2ijSdCpeOvqc0TubkTVaf8P/eS7JarVE1stb92561u08LZvM0aB9BQ5K0Juyyni74/Pw8h2Hl43tT/0+pWacXhA+xytdR0+JJVbo3poxMTZVQWtwyW4kVRZZED/PsHBIIeWm2o+m6W1MQFljjXnDDxKkMx2U7qYrP++zqYZ73pC5MOO6M6rhJFHo+cjTlqpqANLA1mL4YiwXJDbpQaEGVWuJfU5/HkV01wd7zZPEeYv1xe9b1hw8u/br36O7P7cEmM+l7K0fPed97693vz/8CbdJHt7//+VcRIABACkZ/m12xcHRB4r0R4n4qAgBw5+o3xwCAB5f/yPqfl1TkpxQBgIEBACDwZ4uFyAs7ZOB5QHyvJTkE4sKovZ2Ml0I4DIUwCAYDJEOM5kgzI0KAHIiAR66AdxowcxaU3pXs/J5XfgQAP2BsLoHavAXuALD8Rk2ac0R/YIZGqsHTlwEBoebLAi5JAUk5ksx6BOkDkekAPm/DsBwCgDxNyDxAphPnUX0zHELyDkSDb/8R6QcBTZX4nAyBWADZNF/G+1Bhs4mRC3D/mGiEGA8ogbQKreOvfCjgEN97x5RnBuyYxXxVVMv7+Tu9/HxG0U/GxhAokKkPC/iL9tMgEBiKAj8a0uu3RhrnFJg2uNks0uQcKR3yE5YcCXJ8MQf4a4VXk8wpU9m6hhC/SnWiDPIgFCuxtfsQmQgSQgBvSt9RMRUK4yB/II7D08AddVWMHgAyGuSpAW2IgOIa+EEAlrhKzQrrXqC4qdeOBC6bxy+LDRJij2oJU8YiiUiLKIkSFpREs2qRGA4H5ik5fXYYRIHgfYkG3jwpCDjTJAfoDeLB++4CPSR/CikUBClSGKiFSeHA8ZciQMsoRQJP4DGwAyjSZ0CPRt305ittm3WBjBpaMxvp9bV6UsR8Wk7qHT531pDkw5E7eLk27Yaypr/W/H8OLA/FWNIQq0JaUvDWx7b9BlULFVpizQY01m+InG/RDt3KkPK2vUXFTBzIKWJ9fB3v3Re6/KBpxWY8ZVrOiWFCsQHBSgyo4H26K6IIIcKEi7jQiWJdYlgIMT2TmSCbO190ZiocPWOZ5c0N60v7jRlgiiGnLUQIO6eBFqQr4CWY1adTC5PjqRHZRd5Q7fr9meaTIwzxYQV+rE/PijZLmWhlC3VwToGxmOpZsOgEpRUQoWEJgP4s00od/Z8gq5nDfdtoqHiiqIMgCtF/qux5+/H/M4WR55/jSFGiOcWIFSdegkRJMmRJ1ShPH5k0RotroJbC5INg4EawiEMyyLYxePgH607IIQdRLhsDknwObyoMAYq4EZT4wSul0pXxySHgKA1ARvsLb6Cg1bxoDfZ2KGAIvYiomDr1bdFAhyNj4awOUcTgeO6jyv9zWtkb8eiTBjGtKrKcDivKYeUkMiivtWPgnN5xxHCKLpjanWz5v5hIPYuki3uorwEA) format('woff2')}
`;

const DOC_CSS = DOC_FONTS + `
:root{--ink:#1c1c1c;--muted:#5a5a5a;--accent:#14453a;--hair:#c9c9c9;--rule:#1c1c1c;--shade:#f7f6f3}
@page{size:A4;margin:0}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:#fff}
body{direction:rtl;text-align:right;color:var(--ink);
  font-family:'Noto Sans Arabic',Tahoma,'Segoe UI',sans-serif;font-size:10.8pt;line-height:1.95}
.page{width:210mm;min-height:297mm;padding:22mm 22mm 18mm;position:relative;
  page-break-after:always;display:flex;flex-direction:column;background:#fff}
.page:last-child{page-break-after:auto}
@media screen{body{background:#e8e6e1;padding:6mm 0}
  .page{margin:0 auto 6mm;box-shadow:0 1px 6px rgba(0,0,0,.18)}}
@media print{body{background:#fff}.page{margin:0;box-shadow:none}}

/* ترويسة وتذييل */
.rh{display:flex;justify-content:space-between;align-items:baseline;gap:6mm;
  font-size:8.6pt;color:var(--muted);padding-bottom:2mm;border-bottom:.4pt solid var(--hair);margin-bottom:9mm}
.rh b{font-weight:600;color:#333}
.rf{position:absolute;left:0;right:0;bottom:12mm;text-align:center;font-size:9pt;color:var(--muted)}

/* عناوين ونصوص */
h1.sec{font-family:'Noto Sans Arabic',sans-serif;font-size:16.5pt;font-weight:600;margin:0 0 3.4mm;color:#111;line-height:1.3}
h2.sub{font-family:'Noto Sans Arabic',sans-serif;font-size:13.5pt;font-weight:600;margin:7mm 0 3mm;color:var(--accent);line-height:1.5}
h3.sub3{font-size:11pt;font-weight:600;margin:5mm 0 2mm;color:#111}
p{margin:0 0 2.7mm;text-align:justify;line-height:1.84}
p.ni{text-indent:0}
.small{font-size:8.8pt;color:var(--muted);line-height:1.75}
.lead{border-right:1.6pt solid var(--accent);padding:1mm 4mm 1mm 0;margin:5mm 0;font-size:11pt;line-height:1.85}
.q{border-right:1.6pt solid var(--accent);padding:1.5mm 4mm 1.5mm 0;margin:4.5mm 0;font-size:11pt;line-height:1.85;color:#222;box-sizing:border-box;width:100%}
.q span{display:block;font-size:8.8pt;color:var(--muted);margin-top:1.5mm}
ul,ol{margin:0 0 3.6mm;padding-inline-start:6mm}
li{margin-bottom:1.4mm;line-height:1.85;text-align:justify}
ul.tight li{margin-bottom:.8mm}
ol.recs{font-size:8.9pt;line-height:1.5;padding-inline-start:5mm;columns:2;column-gap:9mm}
.concl table.acad{font-size:8.4pt}
.concl table.acad td{padding:1.15mm 2mm}
.concl ul.tight{font-size:9pt;line-height:1.6}
.concl h1.sec{margin-bottom:3mm;font-size:17pt}
.concl p{line-height:1.8}
.concl ul.tight li{line-height:1.7;margin-bottom:.6mm}
.concl h2.sub{margin:4.5mm 0 2mm}
.concl p{margin-bottom:2.6mm}
.concl table.acad tbody td{padding:1.6mm 2.2mm}
.concl .cap{margin:4mm 0 1.5mm}
.concl .tnote{margin-top:1.5mm}
ol.recs li{margin-bottom:.9mm}
.kicker{font-size:8.8pt;color:var(--accent);font-weight:600;letter-spacing:.4px;margin-bottom:2mm}

/* الغلاف */
.cover-page{padding:26mm 24mm 20mm;display:flex;flex-direction:column}
.cv-top{text-align:center;border-bottom:.5pt solid var(--hair);padding-bottom:6mm}
.cv-school{font-family:'Noto Sans Arabic',sans-serif;font-size:15pt;font-weight:600}
.cv-meta{font-size:9.4pt;color:var(--muted);margin-top:2.5mm;line-height:1.9}
.cv-mid{margin-top:24mm;text-align:center}
.cv-kicker{font-size:10pt;color:var(--accent);font-weight:600;letter-spacing:.6px}
.cv-title{font-family:'Noto Sans Arabic',sans-serif;font-weight:700;font-size:32pt;line-height:1.35;margin:6mm 0 5mm;color:#111}
.cv-sub{font-size:11.5pt;color:var(--muted);line-height:1.8;max-width:140mm;margin:0 auto}
.cv-rule{width:26mm;height:1.6pt;background:var(--accent);margin:9mm auto 0}
.cv-foot{margin-top:30mm}
.cv-bottom{margin-top:auto;text-align:center;font-size:8.8pt;color:var(--muted);
  border-top:.4pt solid var(--hair);padding-top:3mm;letter-spacing:.2px}
table.info{width:152mm;margin:0 auto;border-collapse:collapse;font-size:9.6pt}
table.info th,table.info td{border:.4pt solid #cfcfcf;padding:2.4mm 3mm;text-align:right;vertical-align:top}
table.info th{width:32mm;font-weight:600;color:#333;background:var(--shade)}
table.info td{line-height:1.75}
.dotted{display:inline-block;min-width:42mm;border-bottom:.6pt dotted #9a9a9a;height:4mm}

/* جداول أكاديمية بثلاث خطوط */
.cap{font-size:9.4pt;color:#333;margin:6mm 0 2mm}
.cap b{font-weight:600}
table.acad{width:100%;border-collapse:collapse;font-size:9.3pt}
table.acad thead th{font-weight:600;color:#111;text-align:right;padding:2mm 2.4mm;
  border-top:1.1pt solid var(--rule);border-bottom:.6pt solid var(--rule)}
table.acad tbody td{padding:1.5mm 2.2mm;border-bottom:.35pt solid #dcdcdc;vertical-align:top;line-height:1.5}
table.acad.tight thead th{padding:1.05mm 2mm}
table.acad.tight tbody td{padding:1.05mm 2mm;line-height:1.38}
table.acad tbody tr:last-child td{border-bottom:1.1pt solid var(--rule)}
table.acad .c{text-align:center}
table.acad .nm{font-weight:600}
.tnote{font-size:8.6pt;color:var(--muted);margin-top:2mm;line-height:1.7}
.srcs li{font-size:8.8pt;line-height:1.55;margin-bottom:1.2mm}
.srcs .u{font-size:8pt;color:#333;word-break:break-all;unicode-bidi:embed}

.refs{margin-top:1mm;column-count:1}
.refs p.ni{margin-bottom:1.6mm;font-size:9pt;line-height:1.55;break-inside:avoid}
.refs .u{overflow-wrap:anywhere;word-break:break-all;unicode-bidi:embed}
.refs span[dir=ltr]{overflow-wrap:anywhere;word-break:break-all}
table.acad{break-inside:avoid;page-break-inside:avoid}
.cap{break-after:avoid;page-break-after:avoid}
.mbr p{font-size:11.1pt;line-height:1.95}
.mbr2 p{font-size:11.4pt;line-height:2.05}
.mbr2 .sub{margin-top:7.5mm}
.mbr2 .q{margin:8mm 0;font-size:11.6pt}
.mbr2 .srcs li{font-size:9.2pt;line-height:1.85;margin-bottom:2.2mm}
.plan1 .q{margin:3.2mm 0;font-size:10.4pt;line-height:1.7}
.plan1 ol.two{font-size:10pt;line-height:1.7}
.plan1 table.acad{font-size:9pt}
.plan1 table.acad td{padding:1.2mm 2mm}
.plan1 .sub{margin-top:4.5mm}
table.grid{width:100%;border-collapse:collapse;font-size:9.4pt;margin:3mm 0 4mm}
table.grid th,table.grid td{border:.4pt solid #d5d5d5;padding:2mm 2.5mm;text-align:right;vertical-align:top;line-height:1.65}
table.grid th{background:var(--shade);font-weight:600}
table.grid td.c{text-align:center;font-weight:600;color:var(--accent)}
table.grid td.nm{font-weight:600}
.opts{color:var(--muted);font-size:8.6pt}
.pc{color:var(--muted);font-size:8.8pt}

/* خطة البحث */
.planhead{border-bottom:1.1pt solid var(--rule);padding-bottom:2.5mm;margin-bottom:4mm}
.ph-school{font-family:'Noto Sans Arabic',sans-serif;font-size:12.5pt;font-weight:600;color:#111}
.ph-meta{font-size:9.4pt;color:var(--muted);margin-top:1mm}
.pfoot{margin-top:auto;padding-top:3mm;border-top:.4pt solid var(--hair);font-size:8.6pt;color:var(--muted);text-align:center}
.sched-line{font-size:9.4pt;color:#333}
table.team{width:100%;border-collapse:collapse;font-size:9.4pt;margin-top:4mm}
table.team th,table.team td{border:.4pt solid #d5d5d5;padding:2mm 2.5mm;text-align:right;vertical-align:top}
table.team th{background:var(--shade);font-weight:600}
.toc{list-style:none;padding:0;margin:0}
.toc li{margin-bottom:1mm}

/* ورقة الاستبيان */
.srvh{border-bottom:1.1pt solid var(--rule);padding-bottom:3mm;margin-bottom:4mm}
.srv-school{font-family:'Noto Sans Arabic',sans-serif;font-size:13pt;font-weight:600;color:#111}
.srv-meta{font-size:9.4pt;color:var(--muted);margin:1mm 0}
.srv h1{font-family:'Noto Sans Arabic',sans-serif;font-size:15pt;color:#111;margin:3mm 0 2mm;line-height:1.5}
.sqb{border:.4pt solid #d5d5d5;padding:2.5mm 3mm;margin:0 0 3mm;page-break-inside:avoid}
.sqq{font-weight:600;font-size:10.4pt;margin-bottom:1.5mm}
.sqo{display:flex;gap:2.5mm;align-items:center;font-size:10pt;margin:0 0 1mm;line-height:1.7}
.sqo .box{width:3.4mm;height:3.4mm;border:.5pt solid #6b7b74;flex:0 0 auto}
`;

/* ---------- قوالب المستندات ---------- */
function docShell(title, body, mode){
  const base = DOC_CSS;
  const planCss = `
  @page{size:A4;margin:15mm 13mm}
  section.page{width:auto;padding:0;box-sizing:border-box;min-height:258mm;display:flex;flex-direction:column;page-break-after:always}
  section.page:last-child{page-break-after:auto}
  .pfoot{margin-top:auto;padding-top:2mm;border-top:1px solid #cfd8d2;font-size:8.6pt;color:#6b7d74;text-align:center}
  body{font-size:10.4pt;line-height:1.58}
  .planhead{border-bottom:2.2px solid #0f5c47;padding-bottom:1.6mm;margin-bottom:1.6mm}
  .ph-school{font-size:11.8pt;font-weight:700;color:#0b4436}
  .ph-meta{font-size:9.4pt;color:#4a5a52;margin:0.8mm 0}
  .ph-team{font-size:10pt;margin:1.4mm 0 0}
  h1{font-size:15.5pt;color:#0b4436;margin:1.4mm 0 1.4mm}
  h2{font-size:11.4pt;margin:1.9mm 0 0.7mm}
  h3{font-size:10.4pt;margin:1.8mm 0 0.7mm}
  ol.two{columns:2;column-gap:7mm;font-size:10.2pt;margin:0 0 1.4mm}
  ol.two li{break-inside:avoid;margin-bottom:0.6mm}
  table.grid{font-size:9pt}
  table.grid th,table.grid td{padding:1.1mm 1.9mm}
  .lead{font-size:11pt;padding:1.6mm 2.6mm;margin:0 0 1.6mm}
  ol.tight-src li{margin-bottom:1mm;font-size:9.5pt;line-height:1.45}
  table.srctbl{width:100%;border-collapse:collapse;margin:1mm 0 2mm}
  table.srctbl td{width:50%;vertical-align:top;padding:0 2mm 0 0;border:0}
  .objline{font-size:10.5pt;line-height:1.55;margin:0 0 1.5mm;text-align:right}
  .sched-line{font-size:10pt;line-height:1.6;margin:0;background:#f2f6f4;padding:1.6mm 2.5mm;border-radius:3px}
  .rl{color:#4a5a52;font-size:9.5pt}
  table.sched td,table.sched th{padding:1mm 2mm}
  `;
  const slideCss = `
  @page { size: 338mm 190mm; margin:0; }
  body{margin:0;background:#e9eeeb;direction:rtl;font-family:"Segoe UI",Tahoma,Arial,sans-serif}
  .slide{width:338mm;height:190mm;background:#fff;margin:0 auto 6mm;padding:14mm 16mm;position:relative;
         page-break-after:always;display:flex;flex-direction:column;justify-content:center;border-right:6mm solid #0f5c47}
  .slide h2{font-size:30pt;color:#0b4436;margin:0 0 6mm;border:0;line-height:1.35}
  .slide ul{font-size:16pt;line-height:1.8;margin:0;padding-inline-start:8mm}
  .slide li{margin-bottom:3mm}
  .sn{position:absolute;top:8mm;left:14mm;font-size:10pt;color:#8a9a92}
  .sk{font-size:11pt;color:#0f5c47;font-weight:700;letter-spacing:1px;margin-bottom:3mm}
  .ssub{font-size:15pt;color:#3c4f46;margin-bottom:6mm}
  table.st{width:100%;border-collapse:collapse;font-size:14pt}
  table.st th,table.st td{border:1px solid #cfd8d2;padding:3mm;text-align:right}
  table.st th{background:#eef3f0}
  @media screen{ body{padding:6mm 0} }
  `;
  return `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">
  <title>${esc(title)}</title><style>${base}${mode==="slides"?slideCss:(mode==="plan"?planCss:(mode==="sheet"&&typeof SHEET_CSS!=="undefined"?SHEET_CSS:""))}</style></head>
  <body>${body}

  </body></html>`;
}

/* ---------- واجهة المستخدم ---------- */
(function(){
  if (typeof document === "undefined") return;
  const $ = s => document.querySelector(s);
  /* قائمة الفيزياء من عناوين دليل المشروعات: تُبنى مرة واحدة عند بدء الواجهة */
  (function physInstall(){
    try{
      if (typeof PHYSICS_TOPICS === "undefined") return;
      var ph = physGuideTopics();
      if (!ph || !ph.length) return;
      for (var i=0;i<SUBJECTS.length;i++){
        if (SUBJECTS[i].name === "الفيزياء") SUBJECTS[i].list = ph;
      }
      var old = TOPICS_ALL.filter(function(t){ return t.subject === "الفيزياء" || (t.id||"").charAt(0)==="p"; });
      TOPICS_ALL.length = 0;
      SUBJECTS.forEach(function(sb){ (sb.list||[]).forEach(function(t){ TOPICS_ALL.push(t); }); });
    }catch(e){}
  })();
  const state = { topicId: TOPICS[0].id, count: 5, results: null, edu: "ar" };

  const selTopic = $("#topic"), selSubject = $("#subject"), membersBox = $("#members");
  const errBox = $("#err");
  /* لو غيّر الموضوع قبل التوليد، الأزرار القديمة تفضل ظاهرة */
  function ctxOrWarn(){
    const c = window.__ctx;
    if (c && c.topic) return c;
    if (errBox){ errBox.textContent = "اضغط «اعمل الملفات» عشان الملفات تتولد."; errBox.classList.add("on"); }
    return null;
  }

  /* ---------- المشروع والجلسات ---------- */
  /* رقم الجلسة اللي الطالب واقف عليها: أعلى جلسة محفوظة، أو 1 لو لسه جديدة */
  function sessNow(st){
    if (!st) return 1;
    if (st.nextSession && st.currentSession) return Math.min(st.currentSession, 6);
    const done = (st.completedSessions || []).filter(function(n){ return n >= 1 && n <= 6; });
    return done.length ? Math.min(Math.max.apply(null, done), 6) : 1;
  }
  const pErr = $("#pErr");
  state.project = null;
  state.sessionNo = 1;

  function pMsg(t, isErr){
    pErr.textContent = t || "";
    pErr.classList.toggle("on", !!isErr);
  }
  async function copyText(v, btn, target){
    try{ await navigator.clipboard.writeText(v); if(btn){ btn.textContent="اتنسخ"; setTimeout(()=>{ btn.textContent="نسخ"; },1500); } return true; }
    catch(e){}
    try{
      const ta = document.createElement("textarea");
      ta.value = v; ta.setAttribute("readonly",""); ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, v.length);
      const ok = document.execCommand("copy"); ta.remove();
      if (ok){ if(btn){ btn.textContent="اتنسخ"; setTimeout(()=>{ btn.textContent="نسخ"; },1500); } return true; }
    }catch(e){}
    pMsg("المتصفح مش سامح بالنسخ التلقائي، الكود محدد، اضغط عليه مطولًا وانسخه بإيدك.", true);
    try{
      const el = target || document.getElementById("codeVal2");
      const r = document.createRange(); r.selectNodeContents(el);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }catch(e){}
    return false;
  }

  function showCodeBanner(code, restored){
    const b = $("#codeBanner"); if (!b) return;
    if (!code){ b.style.display = "none"; return; }
    $("#codeVal2").textContent = code;
    $("#cbHint").textContent = restored
      ? "ده آخر كود محفوظ على الجهاز، تقدر تفتح المشروع بيه، أو تعمل مشروع جديد."
      : "الكود ده بترجع بيه تكمل المشروع من أي جهاز. لو ضاع، مش هتقدر تفتح المشروع تاني.";
    $("#btnOpenBanner").style.display = restored ? "inline-flex" : "none";
    b.style.display = "block";
    syncCodeBanner();
  }
  /* نسخة واحدة ظاهرة بس، ومفيش أي تثبيت: الشريط يبان بس قرب أعلى الصفحة
     ولما كارت «المشروع والجلسات» يعرض الكود، الشريط يختفي خالص. */
  function syncCodeBanner(){
    const b = $("#codeBanner"), pc = $("#projCode");
    if (!b || !pc) return;
    const bannerCode = ($("#codeVal2") ? ($("#codeVal2").textContent || "") : "").trim();
    const cardShows = pc.style.display !== "none" && !!(pc.textContent || "").trim();
    const nearTop = (window.scrollY || 0) < 220;
    b.classList.remove("floating");
    b.style.display = (bannerCode && !cardShows && nearTop) ? "block" : "none";
  }
  let cbTick = 0;
  function onScrollCodeBanner(){
    if (cbTick) return;
    cbTick = setTimeout(function(){ cbTick = 0; syncCodeBanner(); }, 120);
  }
  window.addEventListener("scroll", onScrollCodeBanner, {passive:true});
  window.addEventListener("resize", onScrollCodeBanner);
  function renderProject(){
    const box = $("#projState");
    if (!state.project){
      box.innerHTML = "";
      $("#projCode").style.display = "none";
      return;
    }
    const st = state.project;
    box.innerHTML = sessionBadge(st) + '<p class="pstat">' +
      (st.status === "completed"
        ? "الست جلسات خلصت، المشروع مكتمل. الملفات كلها محفوظة تحت الكود."
        : "الجلسة الحالية: " + (SESSION_NAMES[Math.min(st.currentSession, TOTAL_SESSIONS) - 1] || "")) +
      "</p>";
    $("#codeVal").textContent = st.code;
    const sc = document.getElementById("sessCounter");
    if (sc) sc.textContent = st.status === "completed"
      ? "الجلسات: 6 من 6، مكتمل"
      : "الجلسات: " + sessNow(st) + " من 6";
    $("#projCode").style.display = "block";
    showCodeBanner(st.code);
    syncCodeBanner();
    try{ localStorage.setItem("bac_last_code", st.code); }catch(e){}
    outCodeStrip();
  }
  function fillFormFrom(data){
    if (!data) return;
    if (data.subject){
      if (selTrack){
        const tr = TRACKS.find(t=>t.subs.indexOf(data.subject)>=0);
        if (tr){ selTrack.value = tr.id; fillSubjects(); }
      }
      const okOpt = Array.from(selSubject.options).some(o => o.value === data.subject && !o.disabled);
      if (okOpt){ selSubject.value = data.subject; selSubject.dispatchEvent(new Event("change")); }
    }
    if (data.topicId){
      const okT = Array.from(selTopic.options).some(o => o.value === data.topicId && !o.disabled);
      if (okT){ selTopic.value = data.topicId; selTopic.dispatchEvent(new Event("change")); }
    }
    /* المشروع المخصص الراجع من السيرفر: العنوان والسؤال يترجعوا للخانات ويتبنى الموضوع من جديد */
    if (data.topicId === "__custom" && data.customTitle){
      if ($("#customTitle")) $("#customTitle").value = data.customTitle;
      if ($("#customMQ")) $("#customMQ").value = data.customMQ || "";
      try { if (typeof AX !== "undefined") delete AX["__custom"]; } catch(e){}
      makeCustomTopic({ customTitle: data.customTitle, customMQ: data.customMQ || "", subject: data.subject || selSubject.value });
    }
    if (data.school) $("#school").value = data.school;
    if (data.className) $("#cls").value = data.className;
    if (data.teacher && $("#teacher")) $("#teacher").value = data.teacher;
    const names = data.members || [];
    if (names.length >= 3 && names.length <= 6){
      state.count = names.length;
      document.querySelectorAll("#count button[data-n]").forEach(b => b.classList.toggle("on", +b.dataset.n === names.length));
      renderMembers();
      membersBox.querySelectorAll("input").forEach((inp, i) => { inp.value = names[i] || ""; });
    }
  }
  function adoptProject(st){
    state.project = st;
    state.sessionNo = st.currentSession;
    if (st && st.data && st.data.topicId !== "__custom"){
      if ($("#customTitle")) $("#customTitle").value = "";
      if ($("#customMQ")) $("#customMQ").value = "";
    }
    if (st.data) fillFormFrom(st.data);
    renderProject();
    $("#projResume").style.display = "none";
    /* الملفات موجودة بالفعل: تظهر على طول من غير ما يضغط «اعمل الملفات» تاني */
    try{
      if (st.data && st.data.results) state.results = st.data.results;
      if (typeof AX !== "undefined" && AX[state.topicId]){
        const ctx = buildCtx(Object.assign(baseInput(), { results: state.results }));
        window.__ctx = ctx;
        paintOut(ctx);
        renderSurvey();
      }
    }catch(e){}
  }

  $("#btnNewProject").addEventListener("click", async ()=>{
    if (!apiReady()){ pMsg("خدمة الجلسات لسه مش متاحة. جرّب تاني بعد شوية.", true); return; }
    const school = $("#school").value.trim(), cls = $("#cls").value.trim();
    const names = Array.from(membersBox.querySelectorAll("input")).map(i=>i.value.trim()).filter(Boolean);
    if (!school || !cls || names.length < 3){
      pMsg("كمّل بيانات المدرسة والفصل وأسماء الفريق الأول (٣ أعضاء على الأقل)، وبعدين اعمل مشروع جديد.", true);
      $("#projcard").scrollIntoView({behavior:"smooth", block:"start"});
      return;
    }
    pMsg("");
    try{
      const res = await apiCreate(Object.assign(baseInput(), { members: names, topicId: selTopic.value, subject: selSubject.value }));
      adoptProject(res.state);
      cachePut(res.state);
      pMsg("المشروع اتعمل. الكود ثابت ومش هيتغير، انسخه واحتفظ بيه.");
    }catch(e){ pMsg("مقدرناش نعمل المشروع دلوقتي. جرّب تاني، ولو كررت نفس المشكلة قولّي.", true); }
  });

  $("#btnResumeProject").addEventListener("click", ()=>{
    const box = $("#projResume");
    box.style.display = box.style.display === "none" ? "block" : "none";
    if (box.style.display === "block") $("#codeInput").focus();
  });

  $("#btnOpenCode").addEventListener("click", async ()=>{
    const raw = $("#codeInput").value;
    const code = normalizeCode(raw);
    const shapeOk = /^BAC-[0-9A-Z]{4}-[0-9A-Z]{2}$/.test(code) &&
      code.replace(/-/g, "").split("").every(ch => ALPHABET.indexOf(ch) >= 0);
    if (!shapeOk){ pMsg("الكود شكله مش صح. الصيغة BAC-XXXX-XX (أربع رموز ثم شرطة ثم رمزين).", true); return; }
    if (!validCode(code)){ pMsg("مفيش مشروع بالكود ده. راجع الكود وجرب تاني.", true); return; }
    if (!apiReady()){
      const cached = cacheGet(code);
      if (cached){ adoptProject(cached); pMsg("فتحنا نسخة محفوظة على الجهاز. السيرفر مش متاح دلوقتي فالتحديثات مش مضمونة."); }
      else pMsg("خدمة الجلسات لسه مش متاحة، ومفيش نسخة محفوظة بالكود ده على الجهاز.", true);
      return;
    }
    pMsg("");
    try{
      const r = await apiValidate(code);
      if (!r.ok){
        pMsg(r.reason === "not_found" ? "مفيش مشروع بالكود ده. راجع الكود وجرب تاني." : "الكود مش صحيح. راجع الصيغة وجرب تاني.", true);
        return;
      }
      adoptProject(r.state);
      cachePut(r.state);
      pMsg(r.state.status === "completed"
        ? "المشروع ده مكتمل، الست جلسات خلصت."
        : "اتفتح على الجلسة " + r.state.currentSession + " من 6.");
    }catch(e){ pMsg("مقدرناش نوصل للسيرفر. جرّب تاني.", true); }
  });

  const cc2 = $("#btnCopyCode2");
  if (cc2) cc2.addEventListener("click", ()=>{
    copyText($("#codeVal2").textContent, cc2, $("#codeVal2"));
    setTimeout(function(){ const b = $("#codeBanner"); if (b){ b.classList.add("compact"); } syncCodeBanner(); }, 600);
  });
  const ob = $("#btnOpenBanner");
  if (ob) ob.addEventListener("click", ()=>{ $("#codeInput").value = $("#codeVal2").textContent; $("#btnOpenCode").click(); });

  /* تاريخ التسليم: تلميح عربي بدل mm/dd/yyyy لما الحقل فاضي */
  (function dueHint(){
    const d = $("#due"), w = $("#dueWrap");
    if (!d || !w) return;
    const sync = () => { w.classList.toggle("has", !!d.value); };
    d.addEventListener("input", sync);
    d.addEventListener("change", sync);
    d.addEventListener("blur", sync);
    sync();
    window.__dueSync = sync;
  })();

  $("#btnCopyCode").addEventListener("click", ()=>{ copyText($("#codeVal").textContent, $("#btnCopyCode"), $("#codeVal")); });

  /* آخر كود محفوظ على الجهاز يظهر فوق زرار التوليد فورًا */
  try{
    let last = (typeof cacheLast === "function") ? cacheLast() : null;
    if (!last){
      try{
        const lc = localStorage.getItem("bac_last_code");
        if (lc && validCode(lc)) last = { code: lc, data: null };
      }catch(e){}
    }
    if (last && last.code && validCode(last.code)){
      showCodeBanner(last.code, true);
      /* نطابق النسخة المحلية مع السيرفر: لو المشروع لسه مفتوح، نرجّعه زي ما سابه الطالب */
      if (apiReady()){
        apiValidate(last.code).then(r=>{
          if (r && r.ok && r.state){ adoptProject(r.state); cachePut(r.state); }
        }).catch(()=>{});
      }
    }
  }catch(e){}

  const ready = id => !!(typeof AX !== "undefined" && AX[id]);
  const selTrack = document.getElementById("track");
  if (selTrack){
    selTrack.innerHTML = TRACKS.map(t=>`<option value="${t.id}">${t.name}</option>`).join("");
    selTrack.value = "core";
  }
  function fillSubjects(){
    const tr = TRACKS.find(t=>selTrack && t.id===selTrack.value) || TRACKS[0];
    selSubject.innerHTML = tr.subs.map(n=>{
      const s = subjectByName(n); const ok = !!(s && s.ready());
      return `<option value="${n}"${ok?"":" disabled"}>${n}${ok?"":"، قريبًا"}</option>`;
    }).join("");
    const firstOk = tr.subs.map(subjectByName).find(s=>s && s.ready());
    selSubject.value = firstOk ? firstOk.name : tr.subs[0];
  }
  fillSubjects();

  function buildTopics(){
    const sub = subjectByName(selSubject.value) || { name:selSubject.value, list:[] };
    const L = sub.list;
    selTopic.innerHTML = L.map((t,i)=>`<option value="${t.id}"${ready(t.id)?"":" disabled"}>${i+1}. ${t.t}${ready(t.id)?"":"، قريبًا"}</option>`).join("")
      + `<option value="__custom">موضوعي مش في القايمة (اكتب موضوعك)</option>`;
    const first = L.find(t=>ready(t.id)) || L[0];
    state.topicId = first ? first.id : "";
    if (first) selTopic.value = first.id;
    const note = document.getElementById("topicNote");
    const _conf = guideConfirmed(sub.name);
    if (note) note.textContent = (_conf
      ? "كل الموضوعات هنا من القائمة الرسمية للمادة كما وردت من المدرسة، والعنوان والسؤال والمحاور الخمسة منقولة حرفيًا منها. "
      : "الموضوعات هنا مقترحة من منهج الوزارة الرسمي، وليست القائمة الرسمية للدليل (القائمة الرسمية تُوزَّع على المدارس وهتُضاف أول ما تتوفر). ") + "المتاح دلوقتي في " + sub.name + ": " + (L.filter(t=>ready(t.id)).map(t=>t.t).join("، ") || "لسه مفيش موضوع جاهز") + ". والباقي بيظهر قريبًا ومش بيولّد مستند لحد ما يتبني على نفس الهيكل.";
  }
  if (selTopic.parentNode && !document.getElementById("customBox")){
    const cb = document.createElement("div");
    cb.id = "customBox"; cb.className = "custombox"; cb.hidden = true;
    cb.innerHTML = '<label>الموضوع (إجباري)<input type="text" id="customTitle" placeholder="اكتب موضوع البحث زي ما هو مطلوب منك"></label>' +
      '<label>السؤال الرئيسي (اختياري)<input type="text" id="customMQ" placeholder="لو عندك سؤال محدد اكتبه، ولو مفيش هنقترح واحد"></label>' +
      '<p class="hint">لو كتبت موضوعك، المستند هيتبني بنفس الهيكل الكامل: 18 صفحة، بحوث فردية، استبيان، نتائج، مناقشة، مراجع، وعرض تقديمي.</p>';
    selTopic.parentNode.insertBefore(cb, selTopic.nextSibling);
    const sync = function(){ cb.hidden = selTopic.value !== "__custom"; };
    selTopic.addEventListener("change", sync); sync();
  }
  if (selTopic.parentNode && !document.getElementById("topicNote")){
    const note = document.createElement("p");
    note.id = "topicNote"; note.className = "hint";
    selTopic.parentNode.insertBefore(note, selTopic.nextSibling);
  }
  buildTopics();
  selSubject.addEventListener("change", buildTopics);
  selTopic.addEventListener("change", function(){ state.topicId = selTopic.value; });
  if (selTrack) selTrack.addEventListener("change", function(){ fillSubjects(); buildTopics(); });

  function renderMembers(){
    const names = Array.from(membersBox.querySelectorAll("input")).map(i=>i.value);
    membersBox.innerHTML = Array.from({length: state.count}).map((_,i)=>{
      const r = ROLES[i] || ROLES[ROLES.length-1];
      return `<div class="member">
        <span class="idx">${i+1}</span>
        <div style="flex:1">
          <input type="text" class="nm" placeholder="الاسم الكامل" value="${(names[i]||"").replace(/"/g,"&quot;")}">
          <span class="role">${r.n}</span>
        </div>
      </div>`;
    }).join("");
  }

  const eduBox = document.getElementById("eduType");
  function setEdu(v){
    state.edu = v === "lang" ? "lang" : "ar";
    if (eduBox) eduBox.querySelectorAll("button").forEach(x=>x.classList.toggle("on", x.dataset.edu === state.edu));
    cachePut(state);
  }
  if (eduBox){
    eduBox.querySelectorAll("button").forEach(b=>{
      b.addEventListener("click", ()=> setEdu(b.dataset.edu));
    });
    setEdu(state.edu);
  }
  document.querySelectorAll("#count .seg button").forEach(b=>{
    b.addEventListener("click", ()=>{
      document.querySelectorAll("#count .seg button").forEach(x=>x.classList.remove("on"));
      b.classList.add("on");
      state.count = parseInt(b.dataset.n,10);
      renderMembers();
    });
  });

  selTopic.addEventListener("change", ()=>{
    state.topicId = selTopic.value;
    state.results = null;
    window.__ctx = null;
    if ($("#survey")) $("#survey").classList.remove("on");
    if ($("#out")) $("#out").classList.remove("on");
    if (errBox) errBox.classList.remove("on");
    /* الخانة تبدأ فاضية: عنوان مشروع قديم ما يفضلش فيها ولا يتزق فيه عنوان جديد */
    try { if (typeof AX !== "undefined") delete AX["__custom"]; } catch(e){}
    if ($("#customTitle")) $("#customTitle").value = "";
    if ($("#customMQ")) $("#customMQ").value = "";
  });

  function baseInput(){
    const members = Array.from(membersBox.querySelectorAll("input")).map(i=>i.value.trim());
    return { school: $("#school").value.trim(), className: $("#cls").value.trim(),
             members: members, topicId: state.topicId, subject: selSubject.value, edu: state.edu,
             teacher: ($("#teacher") ? $("#teacher").value.trim() : ""),
             due: ($("#due") ? $("#due").value : ""),
             customTitle: ($("#customTitle") ? $("#customTitle").value.trim() : ""),
             customMQ: ($("#customMQ") ? $("#customMQ").value.trim() : "") };
  }
  function outCodeStrip(){
    const box = $("#out");
    const old = document.getElementById("outCodeStrip");
    if (old) old.remove();
    if (!state.project || !box) return;
    const d = document.createElement("div");
    d.id = "outCodeStrip"; d.className = "outcode";
    d.innerHTML = '<span class="oclabel">كود المشروع</span><span class="ocval" dir="ltr">' + state.project.code +
      '</span><button class="mini" type="button" id="btnCopyOut">نسخ</button>';
    box.insertBefore(d, box.firstChild);
    const b = document.getElementById("btnCopyOut");
    if (b) b.addEventListener("click", ()=>{ copyText(state.project.code, b); });
  }
  function countPages(html){
    const m = String(html || "").match(/<section class="page/g);
    return m ? m.length : 0;
  }
  function paintOut(ctx){
    $("#outTitle").textContent = ctx.topic.t;
    var oldB = document.getElementById("ministryBadge");
    if (oldB) oldB.remove();
    if (ctx.topic && ctx.topic.__custom){
      const bc = document.createElement("p"); bc.id = "ministryBadge"; bc.className = "ministry student";
      bc.textContent = "موضوع مقدَّم من الطالب، مكتوب بواسطة الفريق وليس من قائمة الوزارة.";
      $("#outTitle").parentNode.insertBefore(bc, $("#outTitle").nextSibling);
    } else if (guideConfirmed(ctx.subject)){
      const b = document.createElement("p"); b.id = "ministryBadge"; b.className = "ministry";
      b.textContent = "موضوع من قائمة وزارة التربية والتعليم والتعليم الفني، والمرجع الأساسي هو دليل المشروعات البحثية 2026.";
      $("#outTitle").parentNode.insertBefore(b, $("#outTitle").nextSibling);
    }
    $("#outMeta").textContent = `${ctx.school} · ${ctx.className} · ${ctx.names.length} أعضاء · العينة: ${ctx.nTxt}`;
    /* الأعداد بتتحسب من المستند نفسه، مش مكتوبة ثابتة */
    try{
      const en = enActive(ctx);
      const body = en ? enProjectDoc(enCtxFromAr(ctx)) : projectDoc(ctx);
      const pages = countPages(body);
      const pm = document.getElementById("projectMeta");
      if (pm) pm.textContent = (pages ? pages + " صفحة" : "صفحات") + ": مقدمة، مشكلة، أهداف، منهجية، نتائج، مناقشة، مقترحات، مصادر، ملاحق";
      const slHtml = en ? enSlidesDoc(enCtxFromAr(ctx)) : slidesDoc(ctx);
      const mSl = String(slHtml || "").match(/class="slide"/g);
      const nSl = mSl ? mSl.length : 0;
      const sm = document.getElementById("slidesMeta");
      if (sm) sm.textContent = nSl ? (nSl + " شريحة جاهزة للعرض أو الطباعة على PDF") : "شرائح جاهزة للعرض أو الطباعة على PDF";
    }catch(e){}
    $("#out").classList.add("on");
    outCodeStrip();
  }

  $("#go").addEventListener("click", async ()=>{
    const goBtn = $("#go");
    if (goBtn.dataset.busy === "1") return;
    goBtn.dataset.busy = "1";
    setTimeout(function(){ goBtn.dataset.busy = ""; }, 12000);
    if (state.topicId === "__custom"){
      /* الموضوع المكتوب بيتبني من جديد في كل توليد، عشان عنوان قديم ما يفضلش عالقًا */
      try { if (typeof AX !== "undefined") delete AX["__custom"]; } catch(e){}
      makeCustomTopic(Object.assign(baseInput(), { subject: selSubject.value }));
    }
    if (typeof AX === "undefined" || !AX[state.topicId]){
      errBox.textContent = (state.topicId === "__custom")
        ? "اكتب عنوان الموضوع الأول (٤ حروف على الأقل) وبعدها اضغط توليد تاني."
        : "الموضوع ده لسه قيد الإعداد ومش بيولّد مستند لحد ما يخلص على الهيكل الجديد. اختار موضوع من المتاحين.";
      errBox.classList.add("on");
      return;
    }
    const school = $("#school").value.trim();
    const cls = $("#cls").value.trim();
    const members = Array.from(membersBox.querySelectorAll("input")).map(i=>i.value.trim());
    const filled = members.filter(m=>m.length>0);
    if (!school || !cls || filled.length < state.count){
      errBox.textContent = `لازم تكتب اسم المدرسة والفصل وأسماء ${state.count} أعضاء كاملة قبل التوليد.`;
      errBox.classList.add("on");
      errBox.scrollIntoView({behavior:"smooth", block:"center"});
      return;
    }
    errBox.classList.remove("on");

    /* مشروع جديد لكل بيانات مختلفة: لو المادة أو الموضوع أو الفريق اتغيروا، يتعمل كود جديد */
    const inNames = members.map(m=>m.trim()).filter(Boolean);
    const pd = state.project && state.project.data;
    const sameAsProject = !!(pd &&
      pd.subject === selSubject.value &&
      pd.topicId === selTopic.value &&
      (pd.school || "") === school &&
      (pd.className || "") === cls &&
      (pd.members || []).map(x=>String(x).trim()).join("|") === inNames.join("|"));
    if ((!state.project || !sameAsProject) && apiReady()){
      if (state.project) state.results = null;
      try{
        const okCode = c => /^BAC-[0-9A-Z]{4}-[0-9A-Z]{2}$/.test(String(c || ""));
        let res = await apiCreate(Object.assign(baseInput(), { members: inNames, topicId: selTopic.value, subject: selSubject.value }));
        /* حماية: لو السيرفر رجّع كود مش سليم، نطلب واحد تاني بدل ما نعرضه للطالب */
        for (let tries = 0; tries < 2 && !okCode(res && res.code); tries++){
          res = await apiCreate(Object.assign(baseInput(), { members: inNames, topicId: selTopic.value, subject: selSubject.value }));
        }
        if (!okCode(res && res.code)) throw new Error("bad code");
        adoptProject(res.state);
        cachePut(res.state);
        pMsg("المشروع اتعمل. الكود ثابت ومش هيتغير، انسخه واحتفظ بيه.");
      }catch(e){
        pMsg("الملفات هتتولد، لكن كود المشروع مش اتعمل. جرّب تاني أو اضغط «مشروع جديد» فوق الأول.", true);
      }
    }

    const ctx = buildCtx(Object.assign(baseInput(), { results: state.results }));
    if (!ctx || !ctx.topic){
      errBox.textContent = "تعذّر تجهيز المشروع من البيانات المكتوبة. راجع عنوان الموضوع وأسماء الفريق وجرّب تاني.";
      errBox.classList.add("on");
      goBtn.dataset.busy = "";
      return;
    }
    window.__ctx = ctx;
    paintOut(ctx);
    renderSurvey();
    const cbEl = $("#codeBanner");
    if (cbEl && cbEl.style.display !== "none") cbEl.scrollIntoView({behavior:"smooth", block:"start"});
    else $("#out").scrollIntoView({behavior:"smooth", block:"start"});

    /* حفظ تلقائي للجلسة الحالية بعد ما الجزء بتاعها يتولد */
    if (state.project && apiReady() && state.project.status !== "completed"){
      const n = state.project.nextSession || state.project.currentSession;
      const payload = { input: baseInput(), generatedAt: new Date().toISOString(), docs: ["plan","project","slides","sheet"] };
      apiSaveSession(state.project.code, n, payload).then(res=>{
        state.project = res.state;
        cachePut(res.state);
        renderProject();
        pMsg("الجلسة " + n + " اتحفظت. الجلسة الجاية: " + (res.nextSession ? res.nextSession + " من 6" : "خلصت الست جلسات"));
      }).catch(err=>{
        if (err && err.status === 409) pMsg("الجلسة " + n + " محفوظة قبل كده، مش هتتنفذ تاني.");
        else pMsg("الملفات اتولدت، لكن حفظ الجلسة فشل. جرّب تولّد تاني أو راجع الاتصال.", true);
      });
    }
  });

  function openDoc(html, autoprint){
    const w = window.open("", "_blank");
    if (!w) return null;
    w.document.open(); w.document.write(html); w.document.close();
    if (autoprint){
      // ننتظر تحميل الخطوط وتنسيق الصفحة، بعدين نفتح نافذة الطباعة
      const go = () => { try { w.focus(); w.print(); } catch(e){} };
      try {
        w.addEventListener("load", () => setTimeout(go, 400));
      } catch(e){}
      setTimeout(go, 1200);
    }
    return w;
  }
  function enActive(c){
    if (!c) return false;
    if (c.subject === "اللغة الإنجليزية") return true;
    if (state.edu === "lang" && c.subject !== "اللغة العربية" && c.subject !== "التاريخ") return true;
    return false;
  }
  function docPlan(c){
    return enActive(c) ? enDocShell("Research plan, " + c.topic.t, enPlanDoc(enCtxFromAr(c)), "plan")
                       : docShell("خطة البحث، " + c.topic.t, planDoc(c), "plan");
  }
  function docProject(c){
    return enActive(c) ? enDocShell("Research project, " + c.topic.t, enProjectDoc(enCtxFromAr(c)))
                       : docShell("المشروع البحثي، " + c.topic.t, projectDoc(c));
  }
  function docSlides(c){
    return enActive(c) ? enDocShell("Presentation, " + c.topic.t, enSlidesDoc(enCtxFromAr(c)), "slides")
                       : docShell("العرض التقديمي، " + c.topic.t, slidesDoc(c), "slides");
  }
  function docSheet(c){
    return enActive(c) ? enDocShell("Session 1, " + c.topic.t, enSheetDoc(enCtxFromAr(c)), "sheet")
                       : docShell("ورقة الجلسة الأولى، " + c.topic.t, sheetDoc(c), "sheet");
  }
  /* المشروع كامل: ورقة الجلسة + خطة البحث + المشروع + العرض في مستند واحد للطباعة */
  function docAll(c){
    const parts = [docSheet(c), docPlan(c), docProject(c), docSlides(c)];
    const styles = [], bodies = [];
    parts.forEach(function(p){
      const st = p.match(/<style[\s\S]*?<\/style>/g) || [];
      styles.push(st.join("\n").replace(/@page[^{]*\{[^}]*\}/g, ""));
      const b = p.match(/<body[^>]*>([\s\S]*)<\/body>/i);
      bodies.push(b ? b[1] : p);
    });
    return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8">'
      + '<title>المشروع كامل، ' + (c.topic && c.topic.t ? c.topic.t : "") + '</title>'
      + styles.join("\n")
      + '<style>@page{size:A4;margin:12mm}'
      + 'section.page{min-height:0;height:auto;page-break-after:always;break-after:page;padding:0;margin:0;width:auto}'
      + 'section.page:last-child{page-break-after:auto;break-after:auto}'
      + '.slide{page-break-after:always;break-after:page}'
      + 'body{background:#fff}</style></head><body>' + bodies.join("\n") + '</body></html>';
  }
  if (typeof window !== "undefined") { window.__docAll = docAll; }
  function docSurveyDoc(c){
    return enActive(c) ? enDocShell("Questionnaire, " + c.topic.t, enSurveyDoc(enCtxFromAr(c)))
                       : docShell("الاستبيان، " + c.topic.t, surveyDoc(c.topic, c.school, c.className, c.subject), "");
  }

  function download(blob, name){
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  async function pdfDownload(html, filename, btn){
    const label = btn ? btn.textContent : "";
    const restore = () => { if (btn){ btn.textContent = label; delete btn.dataset.busy; } };
    if (btn){ btn.dataset.busy = "1"; btn.textContent = "بنجهّز الملف..."; }
    try{
      if (!apiReady() || !html || html.length < 200) throw new Error("no_service");
      const r = await fetch(API_BASE + "/api/pdf", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ html: html })
      });
      if (!r.ok) throw new Error("pdf_" + r.status);
      const blob = await r.blob();
      if (!blob || blob.size < 1000) throw new Error("pdf_empty");
      download(blob, filename);
      pMsg("الملف نزل على جهازك: " + filename);
    }catch(e){
      pMsg("خدمة الـ PDF مش متاحة دلوقتي، فتحنالك نسخة الطباعة: اختار «حفظ كـ PDF».", true);
      openDoc(html, true);
    }finally{ restore(); }
  }

  const bs = $("#btnSheet"), bsp = $("#btnSheetPdf");
  if (bs) bs.addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    openDoc(docSheet(c));
  });
  if (bsp) bsp.addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    pdfDownload(docSheet(c), "ورقة-الجلسة.pdf", bsp);
  });
  $("#btnPlan").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    openDoc(docPlan(c));
  });
  $("#btnPlanPdf").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    pdfDownload(docPlan(c), "خطة-البحث.pdf", $("#btnPlanPdf"));
  });
  $("#btnPlanWord").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    const html = docPlan(c);
    docxDownload(html, "خطة-البحث.docx");
  });
  $("#btnProject").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    openDoc(docProject(c));
  });
  $("#btnProjectPdf").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    pdfDownload(docProject(c), "المشروع-البحثي.pdf", $("#btnProjectPdf"));
  });
  $("#btnProjectWord").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    const html = docProject(c);
    docxDownload(html, "المشروع-البحثي.docx");
  });
  $("#btnSlides").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    openDoc(docSlides(c));
  });
  $("#btnSlidesPdf").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    pdfDownload(docSlides(c), "العرض-التقديمي.pdf", $("#btnSlidesPdf"));
  });
  $("#btnAllPdf").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    pdfDownload(docAll(c), "المشروع-كامل.pdf", $("#btnAllPdf"));
  });
  $("#btnPptx").addEventListener("click", ()=>{
    const c = ctxOrWarn(); if (!c) return;
    try{
      const en = enActive(c);
      const blob = buildPptx(en ? enSlidesData(enCtxFromAr(c)) : slidesData(c), c, en);
      download(blob, "العرض-التقديمي.pptx");
    }catch(e){
      errBox.textContent = "تعذّر إنشاء ملف PowerPoint على المتصفح ده. استخدم زر «العرض للتقديم» واطبع أو اعرض من المتصفح.";
      errBox.classList.add("on");
    }
  });

  /* ---------- الاستبيان ونتائج الطالب ---------- */
  const sCard = $("#survey"), sBody = $("#surveyBody"), sErr = $("#sErr");

  function topicNow(){ return TOPICS_ALL.find(t=>t.id===state.topicId) || TOPICS[0]; }

  function surveyText(t){
    return t.survey.map((q,i)=>`س${i+1}. ${q.q}\n` + q.o.map((o,j)=>`${j+1}) ${o}`).join("\n")).join("\n\n");
  }

  function readCounts(t){
    return t.survey.map((q,qi)=> q.o.map((_,j)=>{
      const el = sBody.querySelector(`input[data-q="${qi}"][data-o="${j}"]`);
      return (el && el.value.trim() !== "") ? Math.max(0, parseInt(el.value,10) || 0) : 0;
    }));
  }

  function updatePct(){
    const t = topicNow();
    const counts = readCounts(t);
    const nEl = $("#respN");
    const n = nEl ? parseInt((nEl.value || "").trim(), 10) : NaN;
    counts.forEach((cs,qi)=>{
      const p = pctOf(cs);
      cs.forEach((_,j)=>{
        const b = sBody.querySelector(`b[data-p="${qi}-${j}"]`);
        if (b) b.textContent = p ? p[j] + "%" : "";
      });
      const tot = cs.reduce((x,y)=>x+y,0);
      const sum = sBody.querySelector("#ssum-" + qi);
      if (sum){
        const ok = !n || tot === n;
        sum.textContent = tot === 0
          ? "لسه محتاج تدخل أعداد السؤال ده"
          : (ok ? `مجموع السؤال: ${tot}، مطابق لعدد الردود`
                : `مجموع السؤال: ${tot}، ${tot > n ? "زايد" : "ناقص"} ${Math.abs(n - tot)} عن عدد الردود (${n})`);
        sum.className = "ssum" + (tot === 0 || ok ? "" : " bad");
      }
    });
  }

  function sFail(msg){ sErr.textContent = msg; sErr.classList.add("on"); }

  function exampleSplit(k, n){
    const w = [0.45, 0.3, 0.15, 0.1, 0.06, 0.04].slice(0, k);
    const sum = w.reduce((x,y)=>x+y,0);
    const out = w.map(x => Math.max(0, Math.round(n * x / sum)));
    out[0] += n - out.reduce((x,y)=>x+y,0);
    return out;
  }

  function renderSurvey(){
    const t = topicNow();
    const prev = state.results;
    sBody.innerHTML = `
      <div class="slead">
        <b>الخطوة دي مش كتابة نسب، هي عدّ إجابات.</b>
        اطبع الاستبيان ووزّعه على زمايلك، ولمّا تجمع الأوراق اكتب هنا كام واحد ردّ، وكام واحد اختار كل إجابة.
        الموقع هو اللي يحوّل الأعداد لنسب ويحطها في المستند.
      </div>
      <div class="srow">
        <button class="mini g" id="btnSurveyPrint">اطبع الاستبيان</button>
        <button class="mini g" id="btnSurveyCopy">انسخ الأسئلة كنص</button>
      </div>
      <label for="respN">كام واحد ردّ على الاستبيان؟</label>
      <input type="text" id="respN" inputmode="numeric" placeholder="مثال: 42" value="${prev && prev.n ? prev.n : ""}">
      <div class="hint">مثال: لو 42 واحد ردّوا، لازم مجموع الأعداد في كل سؤال يساوي 42 بالظبط.</div>
      ${t.survey.map((q,qi)=>{
        const cnt = (prev && prev.counts && prev.counts[qi]) ? prev.counts[qi] : q.o.map(()=>"");
        const ex = exampleSplit(q.o.length, 42);
        return `<div class="sq">
          <div class="sqt">${qi+1}. ${esc(q.q)}</div>
          <div class="sex">مثال: ${q.o.map((o,j)=>`${esc(o)} ${ex[j]}`).join("، ")} = 42</div>
          ${q.o.map((o,j)=>`<label class="sopt"><span>${esc(o)}</span>
            <input type="number" min="0" step="1" inputmode="numeric" data-q="${qi}" data-o="${j}" value="${cnt[j]}">
            <b class="p" data-p="${qi}-${j}"></b></label>`).join("")}
          <div class="ssum" id="ssum-${qi}">مجموع السؤال: 0</div>
        </div>`;
      }).join("")}
      <button class="btn" id="btnCalc">احسب النسب وحدّث الملفات</button>
      <div class="hint" id="sStatus">لما تدخل الأرقام، الملفات فوق هتتحدّث بالنسب الحقيقية.</div>`;
    sErr.classList.remove("on");
    sBody.querySelectorAll("input[data-q]").forEach(inp=>inp.addEventListener("input", updatePct));
    if ($("#respN")) $("#respN").addEventListener("input", updatePct);
    $("#btnSurveyPrint").addEventListener("click", ()=>{
      const inp = baseInput();
      openDoc(docSurveyDoc({ topic: t, school: inp.school, className: inp.className, subject: inp.subject,
                             rows: t.survey.map(function(q){ return { q: q.q, o: q.o, cnt: null, tot: 0, p: null }; }),
                             names: (inp.members||[]).filter(function(m){ return m && m.trim().length; }) }), true);
    });
    $("#btnSurveyCopy").addEventListener("click", async ()=>{
      const txt = surveyText(t);
      let ok = false;
      try { await navigator.clipboard.writeText(txt); ok = true; } catch(e){}
      if (!ok){
        const ta = document.createElement("textarea");
        ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok = true; } catch(e){}
        ta.remove();
      }
      $("#sStatus").textContent = ok
        ? "اتنسخت الأسئلة بخياراتها. تقدر تلصقها في جوجل فورم أو واتساب أو أي محرر."
        : "النسخ التلقائي مش شغال على المتصفح ده. الاستبيان موجود تحت، وتقدر تطبعه من زرار «اطبع الاستبيان».";
    });
    $("#btnCalc").addEventListener("click", ()=>{
      const n = parseInt(($("#respN").value || "").trim(), 10);
      const counts = readCounts(t);
      const answered = counts.filter(cs=>cs.reduce((a,b)=>a+b,0) > 0).length;
      if (!n || n < 1){ sFail("اكتب عدد اللي ردّوا على الاستبيان الأول."); return; }
      const bad = [];
      counts.forEach(function(cs, qi){
        const tot = cs.reduce((a,b)=>a+b,0);
        if (tot > 0 && tot !== n) bad.push({ q: qi+1, diff: n - tot });
      });
      if (bad.length){
        const lines = bad.map(function(b){
          return b.diff > 0 ? `السؤال ${b.q}: ناقص ${b.diff} إجابة` : `السؤال ${b.q}: زايد ${-b.diff} إجابة`;
        });
        sFail(`مجموع الإجابات لازم يساوي عدد اللي ردّوا (${n}) في كل سؤال. ${lines.slice(0,3).join("، ")}${lines.length>3 ? "، وفي أسئلة تانية كمان" : ""}.`);
        return;
      }
      if (!answered){ sFail("لسه مفيش أي إجابة. اكتب عدد الإجابات لكل خيار في سؤال واحد على الأقل."); return; }
      sErr.classList.remove("on");
      state.results = { n: n, counts: counts };
      const ctx = buildCtx(Object.assign(baseInput(), { results: state.results }));
      window.__ctx = ctx;
      paintOut(ctx);
      updatePct();
      $("#sStatus").textContent = `النسب اتحسبت من إجاباتك: ${answered} من ${t.survey.length} أسئلة. الملفات فوق اتحدّثت، افتحها من زرار «افتح».`;
      $("#out").scrollIntoView({behavior:"smooth", block:"start"});
    });
    sCard.classList.add("on");
  }

  renderMembers();
})();

/* ===== طبقة المناقشة والتوصيات، التاريخ، مكتوبة على محاور الدرس ===== */
if (typeof TOPICS_ALL !== "undefined") {
  TOPICS_ALL.forEach(function(t){ var e = HIST_EXTRA[t.id]; if (!e) return; if (e.disc) t.disc = e.disc; if (e.recs) t.recs = e.recs; if (e.finds) t.finds = e.finds; });
}

(function(){
  var L = [].concat(typeof ENGLISH_TOPICS !== "undefined" ? ENGLISH_TOPICS : [],
                   typeof ENGLISH_TOPICS2 !== "undefined" ? ENGLISH_TOPICS2 : []);
  L.forEach(function(t){ var e = EN_EXTRA[t.id]; if (!e) return; if (e.disc) t.disc = e.disc; if (e.recs) t.recs = e.recs; });
})();

/* تطبيق طبقات المناقشة على المواد التخصصية */
(function(){
  var maps = [[typeof PHYSICS_TOPICS !== "undefined" ? PHYSICS_TOPICS : [], typeof PHYS_EXTRA !== "undefined" ? PHYS_EXTRA : null], [typeof CHEM_TOPICS !== "undefined" ? CHEM_TOPICS : [], typeof CHEM_EXTRA !== "undefined" ? CHEM_EXTRA : null], [typeof PROG_TOPICS !== "undefined" ? PROG_TOPICS : [], typeof PROG_EXTRA !== "undefined" ? PROG_EXTRA : null], [typeof ACC_TOPICS !== "undefined" ? ACC_TOPICS : [], typeof ACC_EXTRA !== "undefined" ? ACC_EXTRA : null], [typeof PSY_TOPICS !== "undefined" ? PSY_TOPICS : [], typeof PSY_EXTRA !== "undefined" ? PSY_EXTRA : null], [typeof BUS_TOPICS !== "undefined" ? BUS_TOPICS : [], typeof BUS_EXTRA !== "undefined" ? BUS_EXTRA : null], [typeof FR_TOPICS !== "undefined" ? FR_TOPICS : [], typeof FR_EXTRA !== "undefined" ? FR_EXTRA : null]];
  maps.forEach(function(pair){
    var list = pair[0], map = pair[1]; if (!list || !map) return;
    list.forEach(function(t){ var e = map[t.id]; if (!e) return; if (e.disc) t.disc = e.disc; if (e.recs) t.recs = e.recs; });
  });
})();

if (typeof module !== "undefined") { module.exports = { TOPICS, ROLES, buildCtx, planDoc, projectDoc, slidesDoc, slidesData, docShell, dist, DOM, pctOf, surveyDoc }; }
