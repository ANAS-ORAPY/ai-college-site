import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Compass, Atom, FlaskConical, Dna, Calculator,
  GraduationCap, CheckCircle2, ChevronDown, ChevronUp,
  Quote, Clock, Play, Pause, RotateCcw, Sparkles,
  Volume2, VolumeX, Target, Sliders, Maximize2, Minimize2,
  AlertTriangle, TrendingUp, X, Smile, Zap, Coffee, Sunset,
  Sunrise, Check, Search, Flame, Calendar
} from 'lucide-react';

const TIMELINE_DAYS = [
  { id: 1, date: '2026-05-13', label: '١٣ مايو', phase: 1, title: 'الانطلاق والتأسيس الأول', quran: 'البقرة (١-٢٥)', hadith: 'الحديث ١-٢', science: 'كيمياء: الفيديو ١ (العناصر الانتقالية)', sharia: 'فقه: كتاب النكاح (أركان وشروط)' },
  { id: 2, date: '2026-05-14', label: '١٤ مايو', phase: 1, title: 'بناء الهيكل والتحصين', quran: 'البقرة (٢٦-٥٠)', hadith: 'الحديث ٣-٤', science: 'كيمياء: الفيديو ٢ (التحليل الكيميائي)', sharia: 'فقه: المحرمات من النساء والطلاق' },
  { id: 3, date: '2026-05-15', label: '١٥ مايو', phase: 1, title: 'الاستقرار المعرفي المتين', quran: 'البقرة (٥١-٧٥)', hadith: 'الحديث ٥-٦', science: 'كيمياء: الفيديو ٣ (الاتزان الكيميائي)', sharia: 'مواريث: الوارثون من الرجال والنساء' },
  { id: 4, date: '2026-05-16', label: '١٦ مايو', phase: 1, title: 'مضاعفة الجهد والتركيز', quran: 'البقرة (٧٦-١٠٠)', hadith: 'الحديث ٧-٨', science: 'كيمياء: الفيديو ٤ (الكهربية والخلايا)', sharia: 'فقه: الرجعة والظهار والخلع' },
  { id: 5, date: '2026-05-17', label: '١٧ مايو', phase: 1, title: 'تكامل المواد الشرعية', quran: 'البقرة (١٠١-١٣٠)', hadith: 'الحديث ٩-١٠', science: 'كيمياء: الفيديو ٥ (العضوية: الهيدروكربونات)', sharia: 'فقه: كتاب الجنايات (القتل وأنواعه)' },
  { id: 6, date: '2026-05-18', label: '١٨ مايو', phase: 1, title: 'منتصف التأسيس الشرعي', quran: 'البقرة (١٣١-١٦٥)', hadith: 'الحديث ١١-١٢', science: 'كيمياء: الفيديو ٦ (العضوية: مشتقات الهيدروكربونات)', sharia: 'مواريث: فروض النصف والربع والثمن' },
  { id: 7, date: '2026-05-19', label: '١٩ مايو', phase: 1, title: 'الربط العلمي والشرعي', quran: 'البقرة (١٦٦-٢٠٠)', hadith: 'الحديث ١٣-١٤', science: 'كيمياء: الفيديو ٧ (المراجعة الشاملة للباب ١ و٢)', sharia: 'فقه: الديات والقصاص والقسامة' },
  { id: 8, date: '2026-05-20', label: '٢٠ مايو', phase: 1, title: 'توهج الهمة الأزهري', quran: 'البقرة (٢٠١-٢٣٥)', hadith: 'الحديث ١٥-١٦', science: 'كيمياء: الفيديو ٨ (المراجعة الشاملة للباب ٣ و٤)', sharia: 'فقه: كتاب الحدود (حد الزنا والقذف)' },
  { id: 9, date: '2026-05-21', label: '٢١ مايو', phase: 1, title: 'قرب نهاية البقرة العظيمة', quran: 'البقرة (٢٣٦-٢٦٥)', hadith: 'الحديث ١٧-١٨', science: 'كيمياء: الفيديو ٩ (مراجعة العضوية ج١)', sharia: 'مواريث: فرض الثلثين والثلث والسدس' },
  { id: 10, date: '2026-05-22', label: '٢٢ مايو', phase: 1, title: 'العاشر من رمضان والختام المبدئي', quran: 'البقرة (٢٦٦-٢٨٦)', hadith: 'الحديث ١٩-٢٠', science: 'كيمياء: الفيديو ١٠ (مراجعة العضوية ج٢)', sharia: 'فقه: حد السرقة وشرب الخمر والتعزير' },
  { id: 11, date: '2026-05-23', label: '٢٣ مايو', phase: 1, title: 'الانتقال لآل عمران والحديث ٢١', quran: 'آل عمران (١-٣٥)', hadith: 'الحديث ٢١ (الشامل والختامي)', science: 'كيمياء: الفيديو ١١ (حل أسئلة بنك الأسئلة)', sharia: 'فقه: كتاب الأطعمة والذبائح والضحايا' },
  { id: 12, date: '2026-05-24', label: '٢٤ مايو', phase: 1, title: 'تعميق الحفظ والمراجعة', quran: 'آل عمران (٣٦-٧٠)', hadith: 'مراجعة الأحاديث ١-١٠', science: 'كيمياء: الفيديو ١٢ (امتحانات البوكليت التجريبية)', sharia: 'فقه: كتاب الأيمان والنذور والقضاء' },
  { id: 13, date: '2026-05-25', label: '٢٥ مايو', phase: 1, title: 'مسك ختام التأسيس الشامل', quran: 'آل عمران (٧١-٩٢)', hadith: 'مراجعة الأحاديث ١١-٢١', science: 'فيزياء: مراجعة الكهربية والحديثة بالفيديو التلخيصي', sharia: 'مواريث: الحجب وتطبيقات عملية شاملة' },
  { id: 14, date: '2026-05-26', label: '٢٦ مايو', phase: 2, title: 'انطلاق ماراثون الـ ١٠ امتحانات', quran: 'تثبيت البقرة (الجزء ١)', hadith: 'تسميع الأحاديث ١-٥ غيبًا', science: 'امتحان بوكليت فيزياء ١ + بوكليت كيمياء ١', sharia: 'مراجعة البلاغة (المجاز المرسل وعلاقاته)' },
  { id: 15, date: '2026-05-27', label: '٢٧ مايو', phase: 2, title: 'ثاني أيام الماراثون', quran: 'تثبيت البقرة (الجزء ٢)', hadith: 'تسميع الأحاديث ٦-١٠ غيبًا', science: 'امتحان بوكليت أحياء ١ + بوكليت رياضيات ١', sharia: 'مراجعة النحو (الفاعل والمفاعيل والمرفوعات)' },
  { id: 16, date: '2026-05-28', label: '٢٨ مايو', phase: 2, title: 'تصاعد وتيرة الحل السريع', quran: 'تثبيت البقرة (الجزء ٣)', hadith: 'تسميع الأحاديث ١١-١٥ غيبًا', science: 'امتحان بوكليت فيزياء ٢ + بوكليت كيمياء ٢', sharia: 'مراجعة الصرف (همزة الوصل والقطع وإبدال حروف العلة)' },
  { id: 17, date: '2026-05-29', label: '٢٩ مايو', phase: 2, title: 'رسوخ الحفظ وزيادة الدقة', quran: 'تثبيت آل عمران (١-٤٥)', hadith: 'تسميع الأحاديث ١١-١٥ غيبًا', science: 'امتحان بوكليت أحياء ٢ + بوكليت رياضيات ٢', sharia: 'مراجعة البلاغة (الاستعارة المكنية والتصريحية)' },
  { id: 18, date: '2026-05-30', label: '٣٠ مايو', phase: 2, title: 'منتصف ماراثون الامتحانات', quran: 'تثبيت آل عمران (٤٦-٩٢)', hadith: 'مراجعة شاملة وسريعة للأحاديث ١-٢١', science: 'امتحان بوكليت فيزياء ٣ + بوكليت كيمياء ٣', sharia: 'مراجعة النحو (المنادى والترخيم والاختصاص)' },
  { id: 19, date: '2026-05-31', label: '٣١ مايو', phase: 2, title: 'التحليق عاليًا نحو الختم', quran: 'مراجعة التوبة والأنفال والأنعام غيبًا', hadith: 'تسميع عشوائي سريع ومراجعة المتون', science: 'امتحان بوكليت أحياء ٣ + بوكليت رياضيات ٣', sharia: 'مراجعة التفسير والتوحيد (السمعيات والملائكة)' },
  { id: 20, date: '2026-06-01', label: '١ يونيو', phase: 2, title: 'خط النهاية يقترب بقوة', quran: 'مراجعة الأعراف ويونس وهود غيبًا', hadith: 'مراجعة أحاديث المعاملات والجنايات', science: 'امتحان بوكليت فيزياء ٤ + بوكليت كيمياء ٤', sharia: 'مراجعة الصرف (إبدال حروف العلة والقلب المكاني)' },
  { id: 21, date: '2026-06-02', label: '٢ يونيو', phase: 2, title: 'ترسيخ الامتحانات الشاملة', quran: 'مراجعة يوسف والرعد وإبراهيم غيبًا', hadith: 'تثبيت معاني مفردات الأحاديث كاملة', science: 'امتحان بوكليت أحياء ٤ + بوكليت رياضيات ٤', sharia: 'مراجعة الأدب والنصوص والمدارس الشعرية والمحافظين' },
  { id: 22, date: '2026-06-03', label: '٣ يونيو', phase: 2, title: 'اليوم الذهبي قبل الختم', quran: 'مراجعة الحجر والنحل والإسراء والكهف غيبًا', hadith: 'مراجعة الأسئلة المقالية ومقاصد الأحاديث الشريفة', science: 'حل بوكليت الوزارة الاسترشادي النهائي (فيزياء وكيمياء)', sharia: 'مراجعة التوحيد (الغيبيات والجن والشياطين وعصمة الأنبياء)' },
  { id: 23, date: '2026-06-04', label: '٤ يونيو', phase: 2, title: 'الاستعداد والتهيئة النفسية للأزهر', quran: 'المراجعة الشاملة الختامية للشفهي', hadith: 'مراجعة المسائل الفقهية الحرجة وعلم المواريث المتبقي', science: 'حل نموذج بوكليت شامل أخير ومراجعة قوانين الفيزياء', sharia: 'قراءة سريعة لملخص المواريث والفقه والتوحيد والبلاغة' },
];

const INITIAL_SUBJECTS = [
  {
    id: 'quran', title: 'القرآن الكريم والأوراد الشفهية', category: 'sharia', icon: 'quran', color: 'emerald',
    chapters: [
      { id: 'q-1', name: 'سورة البقرة (الجزء الأول)', completed: false },
      { id: 'q-2', name: 'سورة البقرة (الجزء الثاني)', completed: false },
      { id: 'q-3', name: 'سورة البقرة (الجزء الثالث)', completed: false },
      { id: 'q-4', name: 'سورة آل عمران (حتى آية 92)', completed: false },
      { id: 'q-5', name: 'مراجعة التوبة إلى الناس والامترنت الشفهي بالكامل', completed: false },
    ]
  },
  {
    id: 'hadith', title: 'الحديث الشريف (شرح فتح المبدي)', category: 'sharia', icon: 'book', color: 'emerald',
    chapters: [
      { id: 'h-1', name: 'الحديث 1 - 5 (تبدأ بـ فضل إطعام الطعام)', completed: false },
      { id: 'h-2', name: 'الحديث 6 - 10', completed: false },
      { id: 'h-3', name: 'الحديث 11 - 15', completed: false },
      { id: 'h-4', name: 'الحديث 16 - 21 ومعاني الكلمات والفوائد البلاغية والتربوية', completed: false },
    ]
  },
  {
    id: 'fiqh', title: 'الفقه الشافعي والمواريث للعلمي', category: 'sharia', icon: 'sharia', color: 'emerald',
    chapters: [
      { id: 'f-1', name: 'كتاب النكاح وتوابعه كاملة من شروط وموانع وأحكام الفراق والرجعة', completed: false },
      { id: 'f-2', name: 'كتاب الجنايات (القتل العمد وشبه العمد والخطأ وأحكام القصاص والديات)', completed: false },
      { id: 'f-3', name: 'كتاب الحدود (حد الزنا، حد القذف، السرقة، الحرابة، شرب الخمر، والتعزير)', completed: false },
      { id: 'f-4', name: 'كتاب الأطعمة والذكاة والضحايا والأيمان والنذور وأدب القاضي والشاهد', completed: false },
      { id: 'f-5', name: 'علم المواريث (مقدمات وعلم الفروض وأصحاب النصف والربع والثلثين والثلث والسدس)', completed: false },
      { id: 'f-6', name: 'علم المواريث (أحكام العصبة ومسائل الحجب وتطبيقات التركات العملية والشاملة)', completed: false },
    ]
  },
  {
    id: 'tafsir', title: 'التفسير والتوحيد والسمعيات', category: 'sharia', icon: 'compass', color: 'emerald',
    chapters: [
      { id: 'tf-1', name: 'التفسير: السور المقررة على العلمي وإعراب الآيات ووجوه البلاغة والفوائد', completed: false },
      { id: 'tf-2', name: 'التوحيد: قضايا السمعيات، الملائكة والجن، الشياطين وعصمة الأنبياء عليهم السلام', completed: false },
      { id: 'tf-3', name: 'التوحيد: أحكام الموت وعذاب القبر والبعث والنشور والحشر والحساب والجنة والنار', completed: false },
    ]
  },
  {
    id: 'balagha', title: 'البلاغة العربية للعلمي', category: 'arabic', icon: 'pen', color: 'purple',
    chapters: [
      { id: 'b-1', name: 'المجاز المرسل وعلاقاته المفردة والمركبة والأمثلة الواردة بالمنهج', completed: false },
      { id: 'b-2', name: 'الاستعارة (المكنية والتصريحية، الاستعارة الأصلية والتبعية والأمثلة البلاغية)', completed: false },
      { id: 'b-3', name: 'الكناية (كناية عن صفة، موصوف، ونسبة بلاغية وجمالياتها الفنية)', completed: false },
      { id: 'b-4', name: 'المحسنات البديعية المقررة للعلمي (الجناس، السجع، الطباق، والمقابلة ومواقعها الأثرية)', completed: false },
    ]
  },
  {
    id: 'nahw_sarf', title: 'النحو والصرف والأدب والنصوص', category: 'arabic', icon: 'feather', color: 'purple',
    chapters: [
      { id: 'ns-1', name: 'النحو: الفاعل ونائب الفاعل، المفاعيل الخمسة والتوابع وأبواب النداء والاستغاثة والندبة', completed: false },
      { id: 'ns-2', name: 'النحو: الترخيم، الاختصاص، التحذير والإغراء، أسماء الأفعال والأصوات والأعداد', completed: false },
      { id: 'ns-3', name: 'الصرف: همزة الوصل والقطع، إبدال حروف العلة والقلب المكاني وحالات التصحيح الشاذة والقياسية', completed: false },
      { id: 'ns-4', name: 'الأدب والنصوص: عوامل النهضة الأدبية، مدارس الشعر العربي المعاصرة وحفظ وشرح النصوص المقررة', completed: false },
    ]
  },
  {
    id: 'physics', title: 'الفيزياء الحديثة والكهربية', category: 'sciences', icon: 'atom', color: 'cyan',
    chapters: [
      { id: 'p-1', name: 'الفصل الأول: التيار الكهربي وقانون أوم وقانونا كيرشوف وحساب المقاومة المكافئة', completed: false },
      { id: 'p-2', name: 'الفصل الثاني: التأثير المغناطيسي للتيار الكهربي وأجهزة القياس التناظرية والدقيقة', completed: false },
      { id: 'p-3', name: 'الفصل الثالث: الحث الكهرومغناطيسي، قانون فاراداي ودينامو التيار المتردد والمحرك والمحول', completed: false },
      { id: 'p-4', name: 'الفصل الرابع: دوائر التيار المتردد (دائرة المكثف والملف والمقاومة، دائرة الرنين والاهتزاز)', completed: false },
      { id: 'p-5', name: 'الفصل الخامس: ازدواجية الموجة والجسيم، إشعاع الجسم الأسود والتأثير الكهروضوئي وكومبتون', completed: false },
      { id: 'p-6', name: 'الفصل السادس والسابع: الأطياف الذرية، طيف الهيدروجين، أشعة إكس وجهاز الليزر وتطبيقات الهولوغرام', completed: false },
      { id: 'p-7', name: 'الفصل الثامن: الإلكترونيات الحديثة، أشباه الموصلات، الوصلة الثنائية والترانزستور والبوابات المنطقية', completed: false },
    ]
  },
  {
    id: 'chemistry', title: 'الكيمياء للعلمي والمراجعات الشاملة', category: 'sciences', icon: 'flask', color: 'cyan',
    chapters: [
      { id: 'c-1', name: 'الباب الأول: العناصر الانتقالية والحديد وصناعة الصلب ومستويات الأكسدة والمعادلات الكيميائية', completed: false },
      { id: 'c-2', name: 'الباب الثاني: التحليل الكيميائي (الكيفي للكاتيونات والأنيونات، والكمي بالمعايرة والترسيب والتطاير)', completed: false },
      { id: 'c-3', name: 'الباب الثالث: الاتزان الكيميائي والفيزيائي وقانون فعل الكتلة وقاعدة لوشاتيليه وحساب الأس الهيدروجيني', completed: false },
      { id: 'c-4', name: 'الباب الرابع: الكيمياء الكهربية, الخلايا الجلفانية، التحليلية وقوانين فاراداي وتطبيقات حماية وتآكل المعادن', completed: false },
      { id: 'c-5', name: 'الباب الخامس: الكيمياء العضوية كاملة (الهيدروكربونات الأليفاتية، الحلقية، الأروماتية وتفاعلات البوليمرات والمشتقات)', completed: false },
    ]
  },
  {
    id: 'biology', title: 'الأحياء والبيولوجية الجزيئية', category: 'sciences', icon: 'dna', color: 'cyan',
    chapters: [
      { id: 'bio-1', name: 'الفصل الأول والثاني: الدعامة والحركة في النبات والإنسان، وآليات التنسيق الهرموني والغدد الصماء', completed: false },
      { id: 'bio-2', name: 'الفصل الثالث: التكاثر في الكائنات الحية (اللا جنسي والجنسي، تعاقب الأجيال، دورة الطمث، تكاثر الإنسان وجنينه)', completed: false },
      { id: 'bio-3', name: 'الفصل الرابع: المناعة في الكائنات الحية، المناعة في النبات، الجهاز المناعي البشري وآليات عمل الأجسام المضادة', completed: false },
      { id: 'bio-4', name: 'الفصل الخامس والسادس: البيولوجية الجزيئية، الحمض النووي DNA، تركيب الصبغيات، تخليق البروتين وآليات RNA الجزيئي', completed: false },
    ]
  },
  {
    id: 'math', title: 'الرياضيات البحتة والتطبيقية للهندسة', category: 'sciences', icon: 'calculator', color: 'cyan',
    chapters: [
      { id: 'm-1', name: 'الجبر والهندسة الفراغية: مبدأ العد، ذات الحدين، المحددات والمصفوفات، متجهات الفراغ والخط المستقيم والمستوي', completed: false },
      { id: 'm-2', name: 'التفاضل والتكامل: مشتقات الدوال المثلثية والأسية واللوغاريتمية، رسم المنحنيات وتكاملات الحجوم والمساحات الشاملة', completed: false },
      { id: 'm-3', name: 'الاستاتيكا التطبيقية: الاحتكاك على مستويات خشنة، العزوم في ثنائي وثلاثي الأبعاد، الاتزان العام والازدواجات الميكانيكية', completed: false },
      { id: 'm-4', name: 'الديناميكا والحركة: قوانين نيوتن للحركة، البكرات البسيطة، الدفع والتصادم المرن وغير المرن، الشغل وطاقة الحركة والقدرة', completed: false },
    ]
  },
];

const MOTIVATIONAL_QUOTES = [
  { text: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ", source: "القرآن الكريم" },
  { text: "طالب العلم تضع له الملائكة أجنحتها رضا بما يصنع. فاعمل لتكون علماً من أعلام أمتك.", source: "الحديث الشريف" },
  { text: "هندسة الذكاء الاصطناعي هي لغة المستقبل، والقرآن والشريعة هما حصن عقلك وهويتك الرصينة.", source: "توجيهات مركز القيادة" },
  { text: "سلسلة الالتزام والمذاكرة اليومية هي السلاح الحاسم لكسب ثقتك يوم الامتحان.", source: "حكمة رواد الهندسة" },
  { text: "من ثبتت همته في البدايات، أضاءت نهاياته بأكاليل النجاح والريادة.", source: "الإمام الشافعي" },
];

export default function App() {
  const [subjects, setSubjects] = useState<typeof INITIAL_SUBJECTS>(() => {
    try {
      const saved = localStorage.getItem('azhar_study_hub_v1_ref');
      return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
    } catch { return INITIAL_SUBJECTS; }
  });

  const [timelineStatus, setTimelineStatus] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('azhar_timeline_status_v1_ref');
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });

  const [streakCount, setStreakCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('azhar_streak_v1_ref');
      return saved ? parseInt(saved) : 5;
    } catch { return 5; }
  });

  const [distractions, setDistractions] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('azhar_distractions_v1_ref');
      return saved ? JSON.parse(saved) : { mobile: 0, fatigue: 0, visit: 0, social: 0 };
    } catch { return { mobile: 0, fatigue: 0, visit: 0, social: 0 }; }
  });

  const [customTasks, setCustomTasks] = useState<Array<{ id: string; text: string; done: boolean; priority: string }>>(() => {
    try {
      const saved = localStorage.getItem('azhar_custom_tasks_v1_ref');
      return saved ? JSON.parse(saved) : [
        { id: 't1', text: 'مراجعة الملاحظات والملخصات الذهبية لقوانين كيرشوف بالفيزياء', done: false, priority: 'must' },
        { id: 't2', text: 'حل البوكليت التجريبي لعام 2024 في الكيمياء العضوية', done: true, priority: 'important' },
      ];
    } catch { return []; }
  });

  const [selectedDayId, setSelectedDayId] = useState<number>(() => {
    try { const s = localStorage.getItem('azhar_selected_day_id_ref'); return s ? parseInt(s) : 13; } catch { return 13; }
  });
  const [activeTab, setActiveTab] = useState<string>(() => {
    try { return localStorage.getItem('azhar_active_tab_ref') || 'timeline'; } catch { return 'timeline'; }
  });
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    try { return localStorage.getItem('azhar_selected_category_ref') || 'all'; } catch { return 'all'; }
  });
  const [selectedPhaseFilter, setSelectedPhaseFilter] = useState<string>(() => {
    try { return localStorage.getItem('azhar_selected_phase_filter_ref') || 'all'; } catch { return 'all'; }
  });
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);
  const [focusTask, setFocusTask] = useState<string>('مذاكرة التفاضل والتكامل التطبيقي للهندسة');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try { return localStorage.getItem('azhar_sound_enabled_ref') !== 'false'; } catch { return true; }
  });
  const [pomoCompletedCount, setPomoCompletedCount] = useState<number>(() => {
    try { const s = localStorage.getItem('azhar_pomo_completed_count_ref'); return s ? parseInt(s) : 0; } catch { return 0; }
  });
  const [newTaskPriority, setNewTaskPriority] = useState('important');
  const [reward, setReward] = useState<{ message: string; detail: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTaskInput, setNewTaskInput] = useState('');
  const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [pomoMinutes, setPomoMinutes] = useState(25);
  const [pomoSeconds, setPomoSeconds] = useState(0);
  const [pomoActive, setPomoActive] = useState(false);
  const [pomoMode, setPomoMode] = useState<'work' | 'break'>('work');
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);

  const targetDate = useMemo(() => new Date('2026-06-06T08:30:00'), []);

  useEffect(() => {
    try {
      localStorage.setItem('azhar_study_hub_v1_ref', JSON.stringify(subjects));
      localStorage.setItem('azhar_timeline_status_v1_ref', JSON.stringify(timelineStatus));
      localStorage.setItem('azhar_streak_v1_ref', streakCount.toString());
      localStorage.setItem('azhar_distractions_v1_ref', JSON.stringify(distractions));
      localStorage.setItem('azhar_custom_tasks_v1_ref', JSON.stringify(customTasks));
      localStorage.setItem('azhar_selected_day_id_ref', selectedDayId.toString());
      localStorage.setItem('azhar_active_tab_ref', activeTab);
      localStorage.setItem('azhar_selected_category_ref', selectedCategory);
      localStorage.setItem('azhar_selected_phase_filter_ref', selectedPhaseFilter);
      localStorage.setItem('azhar_sound_enabled_ref', soundEnabled.toString());
      localStorage.setItem('azhar_pomo_completed_count_ref', pomoCompletedCount.toString());
    } catch {}
  }, [subjects, timelineStatus, streakCount, distractions, customTasks, selectedDayId, activeTab, selectedCategory, selectedPhaseFilter, soundEnabled, pomoCompletedCount]);

  const playSound = (freq = 600, type: OscillatorType = 'sine', duration = 0.08) => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.005, audioCtx.currentTime + duration);
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch {}
  };

  const triggerReward = (msg: string, detail: string) => {
    playSound(880, 'sine', 0.15);
    setTimeout(() => playSound(1320, 'sine', 0.25), 100);
    setReward({ message: msg, detail });
    setTimeout(() => setReward(null), 4500);
  };

  useEffect(() => {
    const calculateTime = () => {
      const difference = +targetDate - +new Date();
      if (difference > 0) {
        setTimeRemaining({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  useEffect(() => {
    const interval = setInterval(() => setQuoteIndex(p => (p + 1) % MOTIVATIONAL_QUOTES.length), 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!pomoActive) return;
    const interval = setInterval(() => {
      if (pomoSeconds > 0) {
        setPomoSeconds(s => s - 1);
      } else if (pomoMinutes === 0) {
        playSound(900, 'square', 0.5);
        if (pomoMode === 'work') {
          setPomoMode('break');
          setPomoMinutes(5);
          setPomoSeconds(0);
          setPomoCompletedCount(c => c + 1);
          setStreakCount(s => s + 1);
          triggerReward("🔥 بطل حقيقي ومثابر!", "تم إنهاء جلسة التركيز المجدولة بنجاح. فخورون بجهدك!");
        } else {
          setPomoMode('work');
          setPomoMinutes(25);
          setPomoSeconds(0);
          triggerReward("⌛ انتهت الاستراحة", "جاهز لبدء جولة تركيز قوية؟");
        }
        setPomoActive(false);
      } else {
        setPomoMinutes(m => m - 1);
        setPomoSeconds(59);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [pomoActive, pomoMinutes, pomoSeconds, pomoMode]);

  const stats = useMemo(() => {
    let totalChapters = 0, completedChapters = 0;
    const categoryProgress: Record<string, { total: number; done: number }> = {
      sharia: { total: 0, done: 0 },
      arabic: { total: 0, done: 0 },
      sciences: { total: 0, done: 0 },
    };
    subjects.forEach(sub => {
      sub.chapters.forEach(ch => {
        totalChapters++;
        if (ch.completed) completedChapters++;
        if (categoryProgress[sub.category]) {
          categoryProgress[sub.category].total++;
          if (ch.completed) categoryProgress[sub.category].done++;
        }
      });
    });
    const overallPercentage = totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;
    return { totalChapters, completedChapters, overallPercentage, categoryProgress };
  }, [subjects]);

  const handleTimelineStatusToggle = (dayId: number, slotKey: string) => {
    playSound(580, 'sine', 0.08);
    const progressKey = `${dayId}_${slotKey}`;
    setTimelineStatus(prev => {
      const current = prev[progressKey] || 'pending';
      let next = 'pending';
      if (current === 'pending') next = 'inprogress';
      else if (current === 'inprogress') {
        next = 'completed';
        triggerReward("✨ رائع! تم إنجاز المهمة", "خطوة إضافية ثابتة تقربك من غايتك السامية.");
      }
      return { ...prev, [progressKey]: next };
    });
  };

  const selectedDayData = useMemo(() => TIMELINE_DAYS.find(d => d.id === selectedDayId) || TIMELINE_DAYS[12], [selectedDayId]);

  const filteredTimelineDays = useMemo(() => TIMELINE_DAYS.filter(d => {
    if (selectedPhaseFilter === 'phase1') return d.phase === 1;
    if (selectedPhaseFilter === 'phase2') return d.phase === 2;
    return true;
  }), [selectedPhaseFilter]);

  const timelineProgressPercentage = useMemo(() => {
    const totalSlots = TIMELINE_DAYS.length * 3;
    let completedSlots = 0;
    TIMELINE_DAYS.forEach(d => {
      ['morning', 'midday', 'night'].forEach(slot => {
        if (timelineStatus[`${d.id}_${slot}`] === 'completed') completedSlots++;
      });
    });
    return Math.round((completedSlots / totalSlots) * 100);
  }, [timelineStatus]);

  const toggleChapter = (subjectId: string, chapterId: string) => {
    playSound(440, 'triangle', 0.1);
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== subjectId) return sub;
      return {
        ...sub,
        chapters: sub.chapters.map(ch => {
          if (ch.id !== chapterId) return ch;
          const nextVal = !ch.completed;
          if (nextVal) triggerReward("🎉 فصل مضاف لقائمة منجزاتك!", `تم بفضل الله ختم: ${ch.name}`);
          return { ...ch, completed: nextVal };
        }),
      };
    }));
  };

  const handleCustomTaskToggle = (id: string, text: string) => {
    playSound(380, 'sine', 0.08);
    setCustomTasks(prev => prev.map(t => {
      if (t.id !== id) return t;
      const nextVal = !t.done;
      if (nextVal) triggerReward("✔ تم إتمام المهمة اليومية!", `أحسنت بإنهاء: ${text}`);
      return { ...t, done: nextVal };
    }));
  };

  const addCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    playSound(720, 'triangle', 0.12);
    setCustomTasks(prev => [...prev, { id: Date.now().toString(), text: newTaskInput.trim(), done: false, priority: newTaskPriority }]);
    setNewTaskInput('');
  };

  const deleteCustomTask = (id: string) => {
    playSound(220, 'sawtooth', 0.08);
    setCustomTasks(prev => prev.filter(t => t.id !== id));
  };

  const logDistraction = (type: string) => {
    playSound(320, 'sawtooth', 0.12);
    setDistractions(prev => ({ ...prev, [type]: (prev[type] || 0) + 1 }));
    triggerReward("⚠️ تسجيل تشتيت خارجي", "تحديد العقبات هو السبيل لكسرها. ضع جوالك على الصامت وتفوق اليوم!");
  };

  const filteredSubjects = useMemo(() => subjects.filter(sub => {
    const matchCat = selectedCategory === 'all' || sub.category === selectedCategory;
    const matchSearch = sub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.chapters.some(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  }), [subjects, selectedCategory, searchQuery]);

  const priorityLabels: Record<string, { label: string; bg: string }> = {
    must: { label: '🔴 أولوية قصوى', bg: 'bg-rose-500/10 border-rose-500/30 text-rose-400' },
    important: { label: '🟡 مهم وعاجل', bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400' },
    optional: { label: '🟢 مرن', bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' },
  };

  const renderSubjectIcon = (iconName: string, colorClass: string) => {
    const cls = `w-5 h-5 text-${colorClass}-400`;
    switch (iconName) {
      case 'quran': return <Compass className={cls} />;
      case 'sharia': return <BookOpen className={cls} />;
      case 'atom': return <Atom className={cls} />;
      case 'flask': return <FlaskConical className={cls} />;
      case 'dna': return <Dna className={cls} />;
      case 'calculator': return <Calculator className={cls} />;
      default: return <GraduationCap className={cls} />;
    }
  };

  const resetAll = () => {
    if (window.confirm("تحذير: هل ترغب في تصفير جميع إحصائيات التقدم ومسح الذاكرة المحلية والبدء من جديد؟")) {
      localStorage.clear();
      setSubjects(INITIAL_SUBJECTS);
      setTimelineStatus({});
      setStreakCount(5);
      setDistractions({ mobile: 0, fatigue: 0, visit: 0, social: 0 });
      setCustomTasks([]);
      setSelectedDayId(13);
      setActiveTab('timeline');
      setSelectedCategory('all');
      setSelectedPhaseFilter('all');
      setIsFocusMode(false);
      setFocusTask('مذاكرة التفاضل والتكامل التطبيقي للهندسة');
      setSoundEnabled(true);
      setPomoCompletedCount(0);
      triggerReward("🔄 تم تصفير البيانات!", "تم مسح الذاكرة المحلية وإعادة تهيئة لوحة التحكم بنجاح.");
    }
  };

  if (isFocusMode) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between items-center p-6 relative select-none" dir="rtl">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse" />

        <div className="w-full max-w-xl flex justify-between items-center py-4 border-b border-slate-900 z-10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            <span className="text-xs font-black tracking-wider text-emerald-400 uppercase font-mono">Mission: AI Engineering — Zen Mode</span>
          </div>
          <button onClick={() => { playSound(350, 'triangle', 0.1); setIsFocusMode(false); }}
            className="px-4 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-xl text-xs font-bold text-slate-300 hover:text-white transition-all flex items-center gap-1.5">
            <Minimize2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>إنهاء وضع التركيز</span>
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-10 max-w-xl w-full text-center z-10">
          <div className="space-y-3">
            <span className="text-xs text-emerald-400 font-extrabold tracking-widest block bg-emerald-500/5 py-1 px-4 border border-emerald-500/20 rounded-full inline-block">المهمة الجارية حالياً بتركيز مطلق</span>
            <h1 className="text-2xl sm:text-4xl font-black text-white leading-relaxed tracking-wide">الآن: {focusTask}</h1>
          </div>

          <div className="relative w-80 h-80 rounded-full border-2 border-emerald-500/10 flex flex-col items-center justify-center bg-slate-950/80 shadow-2xl shadow-emerald-500/5 backdrop-blur-md">
            <div className={`absolute inset-0 rounded-full border-2 border-emerald-500 transition-all duration-1000 ${pomoActive ? 'animate-pulse scale-105 opacity-15' : 'opacity-0'}`} />
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">{pomoMode === 'work' ? '📝 مراجعة وتحصيل' : '☕ استراحة ذهنية'}</span>
            <span className="text-6xl sm:text-7xl font-black font-mono text-white tracking-tighter">
              {String(pomoMinutes).padStart(2, '0')}:{String(pomoSeconds).padStart(2, '0')}
            </span>
            <span className="text-xs text-amber-400 font-black mt-4 flex items-center gap-1.5 bg-amber-500/5 py-1 px-3.5 border border-amber-500/15 rounded-full">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse fill-amber-500" />
              <span>{streakCount} أيام متتالية 🔥</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => { playSound(600); setPomoActive(!pomoActive); }}
              className={`px-10 py-4 rounded-2xl font-black flex items-center gap-2 transition-all shadow-xl text-sm ${pomoActive ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:opacity-90'}`}>
              {pomoActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{pomoActive ? 'إيقاف مؤقت' : 'ابدأ العداد'}</span>
            </button>
            <button onClick={() => { playSound(400); setPomoActive(false); setPomoMinutes(pomoMinutes === 25 ? 50 : 25); setPomoSeconds(0); }}
              className="p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-2xl transition-all font-semibold text-xs flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{pomoMinutes === 25 ? 'تحويل لـ 50 دقيقة' : 'تحويل لـ 25 دقيقة'}</span>
            </button>
          </div>
        </div>

        <div className="w-full text-center py-4 border-t border-slate-900 text-xs text-slate-600 font-mono">
          "مغلق بالكامل أمام الإشعارات والمشتتات الخارجية. فوزك يبدأ من هذه اللحظة."
        </div>

        {reward && (
          <div className="absolute top-8 inset-x-6 mx-auto max-w-md bg-slate-900/95 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3 shadow-2xl shadow-emerald-500/20 animate-bounce">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl"><Sparkles className="w-6 h-6" /></div>
            <div className="text-right">
              <h4 className="text-sm font-black text-white">{reward.message}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{reward.detail}</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased relative overflow-x-hidden" dir="rtl">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-25 pointer-events-none" />

      {reward && (
        <div className="fixed bottom-6 left-6 z-50 max-w-sm bg-slate-900 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3.5 shadow-2xl shadow-emerald-500/10 backdrop-blur-md">
          <div className="p-2.5 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-xl"><Smile className="w-5 h-5 text-emerald-400" /></div>
          <div className="text-right flex-1">
            <h4 className="text-xs font-black text-white">{reward.message}</h4>
            <p className="text-[11px] text-slate-400 mt-0.5">{reward.detail}</p>
          </div>
          <button onClick={() => setReward(null)} className="text-slate-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
        </div>
      )}

      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl blur-md opacity-50 animate-pulse" />
              <div className="relative bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-emerald-400"><GraduationCap className="w-7 h-7" /></div>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="bg-emerald-500/10 text-emerald-400 text-[10px] px-2.5 py-0.5 rounded-full border border-emerald-500/20 font-mono font-black">MISSION: AI ENGINEERING</span>
                <span className="bg-cyan-500/10 text-cyan-400 text-[10px] px-2.5 py-0.5 rounded-full border border-cyan-500/20 font-bold">القسم العلمي</span>
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full py-0.5 px-3 flex items-center gap-1 cursor-pointer hover:bg-amber-500/15 transition-all"
                  onClick={() => { playSound(900, 'sine', 0.1); setStreakCount(s => s + 1); triggerReward("🔥 زيادة سلسلة الالتزام!", "تمنياتنا لك بالمواظبة المستمرة!"); }}>
                  <Flame className="w-3.5 h-3.5 fill-amber-500" />
                  <span className="text-xs font-black font-mono">{streakCount} أيام متتالية</span>
                </div>
              </div>
              <h1 className="text-lg sm:text-xl font-black bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent mt-1">مركز القيادة والتحصيل الدراسي الأزهري 2026</h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end">
            <button onClick={() => { setSoundEnabled(!soundEnabled); playSound(500, 'sine', 0.05); }}
              className={`p-2 rounded-xl border transition-all ${soundEnabled ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400' : 'border-slate-800 bg-slate-900/40 text-slate-500'}`}>
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <div className="bg-slate-900/90 border border-slate-800 p-1 rounded-xl flex items-center shadow-lg">
              {[
                { key: 'timeline', label: 'خطة الطوارئ 23 يوم', icon: <Zap className="w-3.5 h-3.5" />, active: 'from-cyan-600 to-blue-600' },
                { key: 'subjects', label: 'فصول المنهج الأزهري', icon: <BookOpen className="w-3.5 h-3.5" />, active: 'from-emerald-600 to-teal-600' },
                { key: 'pomodoro', label: 'مؤقت بومودورو', icon: <Clock className="w-3.5 h-3.5" />, active: 'from-purple-600 to-indigo-600' },
              ].map(tab => (
                <button key={tab.key} onClick={() => { playSound(); setActiveTab(tab.key); }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all flex items-center gap-1.5 ${activeTab === tab.key ? `bg-gradient-to-r ${tab.active} text-white shadow-sm` : 'text-slate-400 hover:text-white'}`}>
                  {tab.icon}<span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 relative">

        {/* HERO COUNTDOWN */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-900 bg-slate-900/10 backdrop-blur-md p-6 sm:p-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] -ml-20 -mb-20" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 text-center lg:text-right max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 text-xs font-bold">
                <Flame className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>العد التنازلي التكتيكي للنهائيات (شفهي القرآن الكريم)</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                امتحان الشفهي والتحصيل النهائي: <span className="text-emerald-400 underline underline-offset-4 decoration-emerald-500/30">السبت 6 يونيو 2026</span>
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">خطة طوارئ ذكية لمدة 23 يوماً تدمج مراجعة اليوتيوب للعلمي، الحفظ المكثف للشرعي، وماراثون بوكليتات الوزارة للتفوق والهندسة.</p>

              <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-900/60 flex items-start gap-3">
                <Quote className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-slate-200 italic leading-relaxed">"{MOTIVATIONAL_QUOTES[quoteIndex].text}"</p>
                  <span className="text-[10px] text-emerald-400/80 mt-1 block font-mono">— {MOTIVATIONAL_QUOTES[quoteIndex].source}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md w-full shrink-0">
              {[
                { label: 'أيام', val: timeRemaining.days },
                { label: 'ساعات', val: timeRemaining.hours },
                { label: 'دقائق', val: timeRemaining.minutes },
                { label: 'ثواني', val: timeRemaining.seconds },
              ].map((item, i) => (
                <div key={i} className="bg-slate-950/90 border border-slate-900 rounded-2xl p-3.5 sm:p-5 flex flex-col items-center justify-center relative overflow-hidden hover:border-slate-800 transition-colors">
                  <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
                  <span className="text-xl sm:text-3xl font-black font-mono bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">{String(item.val).padStart(2, '0')}</span>
                  <span className="text-[10px] font-bold text-slate-500 mt-1.5">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'سلسلة المذاكرة المتتالية', value: `${streakCount} أيام 🔥`, color: 'text-amber-400', desc: 'حافظ على توهج السلسلة' },
            { label: 'فصول المنهج المكتملة', value: `${stats.completedChapters} فصل`, color: 'text-emerald-400', desc: `من أصل ${stats.totalChapters} مقررة` },
            { label: 'التقدم الكلي العام', value: `${stats.overallPercentage}%`, color: 'text-cyan-400', desc: 'مؤشر الختم النهائي' },
            { label: 'متبقي للختم الزمني', value: `${timeRemaining.days} يوم`, color: 'text-purple-400', desc: 'استغل كل ثانية للفوز' },
          ].map((item, idx) => (
            <div key={idx} className="bg-slate-900/20 border border-slate-900 p-4 rounded-2xl relative overflow-hidden hover:border-slate-800/80 transition-all">
              <span className="text-[10px] text-slate-500 font-bold block mb-1">{item.label}</span>
              <span className={`text-lg sm:text-2xl font-black font-mono ${item.color}`}>{item.value}</span>
              <span className="text-[9px] text-slate-400 block mt-1.5">{item.desc}</span>
            </div>
          ))}
        </section>

        {/* TAB: TIMELINE */}
        {activeTab === 'timeline' && (
          <div className="space-y-6">
            <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 sm:p-6 space-y-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-slate-900 pb-4">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                    <Sliders className="w-5 h-5 text-cyan-400" />
                    <span>خطة الإنقاذ الممنهجة والزمنية لـ 23 يوماً بالتفصيل</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">اختر اليوم من شريط التتبع لعرض مهامك الثلاثية فوراً.</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-400 font-bold ml-1">تصفية المراحل:</span>
                  <div className="bg-slate-950 p-1 rounded-xl border border-slate-900 flex items-center">
                    {[
                      { key: 'all', label: 'الكل' },
                      { key: 'phase1', label: 'التأسيس والحفظ' },
                      { key: 'phase2', label: 'ماراثون الامتحانات' },
                    ].map(btn => (
                      <button key={btn.key} onClick={() => { playSound(500); setSelectedPhaseFilter(btn.key); }}
                        className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${selectedPhaseFilter === btn.key ? 'bg-slate-800 text-cyan-400' : 'text-slate-400 hover:text-slate-200'}`}>
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto pb-4" style={{ scrollbarWidth: 'thin' }}>
                {filteredTimelineDays.map(d => {
                  const isSelected = selectedDayId === d.id;
                  const isToday = d.id === 13;
                  const morningStatus = timelineStatus[`${d.id}_morning`] || 'pending';
                  const middayStatus = timelineStatus[`${d.id}_midday`] || 'pending';
                  const nightStatus = timelineStatus[`${d.id}_night`] || 'pending';
                  return (
                    <button key={d.id} onClick={() => { playSound(650); setSelectedDayId(d.id); }}
                      className={`flex-shrink-0 w-24 p-3 rounded-2xl border transition-all text-center flex flex-col items-center gap-1.5 hover:border-slate-800 ${isSelected ? 'border-cyan-500/60 bg-cyan-950/20' : isToday ? 'border-amber-500/50 bg-slate-900/60' : 'border-slate-900 bg-slate-950/40'}`}>
                      <div className="flex items-center justify-between w-full text-[9px]">
                        <span className={d.phase === 1 ? 'text-cyan-400 font-bold' : 'text-purple-400 font-bold'}>م {d.phase}</span>
                        {isToday && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />}
                      </div>
                      <span className="text-xs font-black font-mono text-white">{d.label}</span>
                      <div className="flex gap-1 mt-1">
                        {[morningStatus, middayStatus, nightStatus].map((st, i) => (
                          <span key={i} className={`w-1.5 h-1.5 rounded-full ${st === 'completed' ? 'bg-emerald-500' : st === 'inprogress' ? 'bg-amber-500' : 'bg-slate-800'}`} />
                        ))}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span className="font-bold flex items-center gap-1"><Target className="w-4 h-4 text-emerald-400" /><span>مؤشر إنهاء خطة الطوارئ الشاملة:</span></span>
                  <span className="font-mono text-cyan-400 font-bold">{timelineProgressPercentage}% مكتمل</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div style={{ width: `${timelineProgressPercentage}%` }} className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-6">
                {/* MISSION SPECS */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold border ${selectedDayData.phase === 1 ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400' : 'bg-purple-500/10 border-purple-500/20 text-purple-400'}`}>
                      {selectedDayData.phase === 1 ? 'المرحلة 1: تأسيس وحفظ مكثف' : 'المرحلة 2: حل بوكليتات شاملة'}
                    </span>
                    <span className="text-slate-500 font-mono font-bold">يوم {selectedDayId} من 23</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-black text-white leading-snug">{selectedDayData.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed">مقسمة بدقة لتناسب فتراتك الذهنية. اضغط على شارات الحالة بالمهام لتبديل الحالة بين (معلق، قيد العمل، مكتمل).</p>
                  <div className="pt-3 border-t border-slate-900/80 space-y-2 text-[11px]">
                    <div className="flex justify-between"><span className="text-slate-500">التاريخ المستهدف:</span><span className="text-slate-200 font-bold font-mono">{selectedDayData.date}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">مقرر القرآن:</span><span className="text-emerald-400 font-bold">{selectedDayData.quran}</span></div>
                  </div>
                </div>

                {/* DISTRACTION LOGGER */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 space-y-4">
                  <h4 className="text-xs font-black text-white flex items-center gap-1"><AlertTriangle className="w-4 h-4 text-rose-500" /><span>لماذا تشتتّ اليوم؟ (حارب العقبات)</span></h4>
                  <p className="text-[11px] text-slate-400 leading-normal">انقر على أي من معوقات التركيز التالية لتسجيل حدوثها:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { key: 'mobile', emoji: '📱', label: 'الهاتف / الموبايل' },
                      { key: 'fatigue', emoji: '🥱', label: 'إرهاق وتعب' },
                      { key: 'visit', emoji: '👥', label: 'زيارات ومشاوير' },
                      { key: 'social', emoji: '🌐', label: 'سوشيال ميديا' },
                    ].map(d => (
                      <button key={d.key} onClick={() => logDistraction(d.key)}
                        className="p-2.5 bg-slate-950/40 hover:bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl text-[11px] font-semibold text-slate-300 flex flex-col items-center gap-1 transition-all">
                        <span className="text-sm">{d.emoji}</span>
                        <span>{d.label}</span>
                        <span className="text-[10px] font-mono text-rose-400 font-bold">({distractions[d.key] || 0} مرات)</span>
                      </button>
                    ))}
                  </div>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-900 flex items-center justify-between text-[11px] text-slate-400">
                    <span className="flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5 text-cyan-400" /><span>المعوق الأكبر لتقدمك:</span></span>
                    <span className="font-bold text-white">
                      {(() => {
                        const maxVal = Math.max(distractions.mobile || 0, distractions.fatigue || 0, distractions.visit || 0, distractions.social || 0);
                        if (maxVal === 0) return 'لا شيء حتى الآن 👍';
                        if (maxVal === distractions.mobile) return '📱 الموبايل';
                        if (maxVal === distractions.fatigue) return '🥱 الإرهاق الجسدي';
                        if (maxVal === distractions.visit) return '👥 الزيارات الاجتماعية';
                        return '🌐 مواقع التواصل الاجتماعي';
                      })()}
                    </span>
                  </div>
                </div>

                {/* CUSTOM TASKS */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-5 space-y-4">
                  <h3 className="text-xs font-black text-white flex items-center gap-1"><Calendar className="w-4 h-4 text-cyan-400" /><span>مفكرة المهام الإضافية والبوكليت</span></h3>
                  <form onSubmit={addCustomTask} className="space-y-3">
                    <div className="flex gap-2">
                      <input type="text" value={newTaskInput} onChange={e => setNewTaskInput(e.target.value)} placeholder="أضف مراجعة أو مهمة خاصة..."
                        className="flex-1 bg-slate-950 border border-slate-900 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-500 placeholder:text-slate-600 text-slate-200" />
                      <button type="submit" className="px-3 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-xs rounded-xl">إضافة</button>
                    </div>
                    <div className="flex items-center justify-between bg-slate-950/60 p-2 rounded-xl border border-slate-900 text-[10px]">
                      <span className="text-slate-500 font-bold">أولوية المهمة:</span>
                      <div className="flex gap-1">
                        {[{ key: 'must', label: '🔴 لازم' }, { key: 'important', label: '🟡 مهم' }, { key: 'optional', label: '🟢 لو فيه وقت' }].map(p => (
                          <button key={p.key} type="button" onClick={() => { playSound(400); setNewTaskPriority(p.key); }}
                            className={`px-2 py-0.5 rounded transition-all border ${newTaskPriority === p.key ? 'bg-slate-800 border-slate-700 text-white font-black' : 'bg-transparent border-transparent text-slate-500'}`}>
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </form>
                  <div className="space-y-2 max-h-[160px] overflow-y-auto">
                    {customTasks.map(task => {
                      const ps = priorityLabels[task.priority || 'important'];
                      return (
                        <div key={task.id} className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${task.done ? 'bg-slate-950/20 border-slate-950 text-slate-500 line-through' : 'bg-slate-950 border-slate-900 text-slate-200'}`}>
                          <div className="flex items-center gap-2 cursor-pointer flex-1" onClick={() => handleCustomTaskToggle(task.id, task.text)}>
                            <div className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${task.done ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400' : 'border-slate-800'}`}>
                              {task.done && <Check className="w-3 h-3" />}
                            </div>
                            <div className="flex flex-col gap-0.5">
                              <span className="text-xs font-bold leading-relaxed">{task.text}</span>
                              <span className={`text-[8px] font-bold px-1 rounded border w-max ${ps.bg}`}>{ps.label}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button onClick={() => { playSound(800, 'sine', 0.15); setFocusTask(task.text); setIsFocusMode(true); }}
                              className="p-1 hover:bg-emerald-500/10 hover:text-emerald-400 rounded text-slate-500 transition-all" title="ابدأ التركيز">
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => deleteCustomTask(task.id)} className="text-slate-600 hover:text-rose-400 p-1"><X className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* KANBAN SLOTS */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { key: 'morning', icon: <Sunrise className="w-4 h-4 text-emerald-400" />, title: 'بعد الفجر (الحفظ والشرعي)', sub: 'الأوراد الشفهية', colorClass: 'text-emerald-400', content: selectedDayData.quran, sub2Label: '🟡 مراجعة وحفظ الحديث', sub2: selectedDayData.hadith },
                  { key: 'midday', icon: <Coffee className="w-4 h-4 text-cyan-400" />, title: 'فترة الظهر (المراجعات للعلمي)', sub: 'مذاكرة اليوتيوب', colorClass: 'text-cyan-400', content: selectedDayData.science, sub2Label: null, sub2: null },
                  { key: 'night', icon: <Sunset className="w-4 h-4 text-purple-400" />, title: 'الفترة المسائية (حل البوكليت والشرعي)', sub: 'تمكين المعارف', colorClass: 'text-purple-400', content: selectedDayData.sharia, sub2Label: null, sub2: null },
                ].map(slot => {
                  const slotStatus = timelineStatus[`${selectedDayId}_${slot.key}`] || 'pending';
                  return (
                    <div key={slot.key} className="bg-slate-900/20 border border-slate-900 rounded-3xl p-4 space-y-4">
                      <div className="flex items-center justify-between border-b border-slate-900 pb-2.5">
                        <div className="flex items-center gap-1.5">{slot.icon}<span className="text-xs font-black text-white">{slot.title}</span></div>
                        <span className="text-[9px] text-slate-500">{slot.sub}</span>
                      </div>
                      <div className="space-y-4">
                        <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 space-y-2">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className={`${slot.colorClass} font-bold`}>🔴 {slot.key === 'morning' ? 'الورد اليومي للقرآن' : slot.key === 'midday' ? 'مراجعات الفيديو والشرح' : 'مراجعة الفقه والمواريث'}</span>
                            <button onClick={() => handleTimelineStatusToggle(selectedDayId, slot.key)}
                              className={`px-2 py-0.5 rounded-full font-bold transition-all text-[10px] ${slotStatus === 'completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : slotStatus === 'inprogress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-900 text-slate-500 border border-slate-800'}`}>
                              {slotStatus === 'completed' ? 'مكتمل' : slotStatus === 'inprogress' ? 'قيد العمل' : 'معلق'}
                            </button>
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-100 leading-relaxed">{slot.content}</p>
                          <div className="pt-2 border-t border-slate-900/60 mt-1">
                            <button onClick={() => { playSound(800, 'sine', 0.15); setFocusTask(slot.content); setIsFocusMode(true); }}
                              className={`text-[10px] ${slot.colorClass} font-bold flex items-center gap-1 hover:underline`}>
                              <Maximize2 className="w-3 h-3" /><span>ابدأ جلسة تركيز</span>
                            </button>
                          </div>
                        </div>
                        {slot.sub2Label && slot.sub2 && (
                          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-4 space-y-1">
                            <span className="text-[9px] text-emerald-400/80 font-bold block mb-1">{slot.sub2Label}</span>
                            <p className="text-xs font-bold text-slate-200 leading-normal">{slot.sub2}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB: SUBJECTS */}
        {activeTab === 'subjects' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 relative overflow-hidden">
                <h3 className="text-base font-black text-white flex items-center gap-2 mb-4"><Target className="w-5 h-5 text-emerald-400" /><span>توزيع المجموع ومؤشر التحصيل الشامل</span></h3>
                <div className="flex flex-col items-center justify-center py-4 relative">
                  <div className="relative w-40 h-40 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" stroke="rgba(15, 23, 42, 0.8)" strokeWidth="6" fill="transparent" />
                      <circle cx="50" cy="50" r="42" stroke="url(#gradientFocus)" strokeWidth="7" fill="transparent"
                        strokeDasharray={263.8} strokeDashoffset={263.8 - (263.8 * stats.overallPercentage) / 100}
                        strokeLinecap="round" className="transition-all duration-700 ease-out" />
                      <defs>
                        <linearGradient id="gradientFocus" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#10b981" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-black font-mono text-white tracking-tighter">{stats.overallPercentage}%</span>
                      <span className="text-[10px] text-slate-500 font-bold mt-1">التقدم المنجز بالكامل</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 w-full mt-6 text-center text-xs">
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-900">
                      <span className="text-[10px] text-slate-500 block">فصول منجزة</span>
                      <span className="text-base font-bold text-emerald-400 font-mono mt-1 block">{stats.completedChapters}</span>
                    </div>
                    <div className="bg-slate-950 p-3 rounded-xl border border-slate-900">
                      <span className="text-[10px] text-slate-500 block">الإجمالي المتبقي</span>
                      <span className="text-base font-bold text-slate-400 font-mono mt-1 block">{stats.totalChapters - stats.completedChapters}</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 mt-6 border-t border-slate-900 pt-4 text-xs">
                  {[
                    { key: 'sharia', label: 'العلوم الشرعية والأصول', color: 'bg-emerald-500' },
                    { key: 'arabic', label: 'اللغة العربية والآداب', color: 'bg-purple-500' },
                    { key: 'sciences', label: 'العلوم الطبيعية والرياضيات', color: 'bg-cyan-500' },
                  ].map((cat) => {
                    const progress = stats.categoryProgress[cat.key];
                    const percent = progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;
                    return (
                      <div key={cat.key} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-300 font-bold">{cat.label}</span>
                          <span className="text-slate-500 font-mono font-bold">{percent}% ({progress.done}/{progress.total})</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                          <div style={{ width: `${percent}%` }} className={`h-full ${cat.color} transition-all duration-500 rounded-full`} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-600 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="ابحث في فصول وموضوعات الشريعة والعلمي..."
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl pr-9 pl-4 py-2 text-xs focus:outline-none focus:border-cyan-500 transition-colors text-slate-200" />
                </div>
                <div className="flex flex-wrap gap-1.5 w-full md:w-auto justify-start">
                  {[{ key: 'all', label: 'الكل' }, { key: 'sharia', label: 'علوم الشرع' }, { key: 'arabic', label: 'لغة عربية' }, { key: 'sciences', label: 'علوم ورياضيات' }].map(btn => (
                    <button key={btn.key} onClick={() => { playSound(500); setSelectedCategory(btn.key); }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${selectedCategory === btn.key ? 'bg-slate-800 text-white border-slate-700' : 'bg-transparent text-slate-400 border-slate-900/40 hover:text-slate-200'}`}>
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredSubjects.map(sub => {
                  const completedCount = sub.chapters.filter(c => c.completed).length;
                  const totalCount = sub.chapters.length;
                  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
                  const isExpanded = expandedSubject === sub.id;
                  const themes: Record<string, { border: string; bg: string; bar: string }> = {
                    emerald: { border: 'hover:border-emerald-500/15', bg: 'bg-emerald-500/5', bar: 'bg-emerald-500' },
                    purple: { border: 'hover:border-purple-500/15', bg: 'bg-purple-500/5', bar: 'bg-purple-500' },
                    cyan: { border: 'hover:border-cyan-500/15', bg: 'bg-cyan-500/5', bar: 'bg-cyan-500' },
                  };
                  const theme = themes[sub.color] || themes.cyan;
                  return (
                    <div key={sub.id} className={`bg-slate-900/40 border border-slate-900 rounded-2xl overflow-hidden transition-all duration-300 ${theme.border} ${isExpanded ? 'border-slate-800 shadow-lg' : ''}`}>
                      <div onClick={() => { playSound(); setExpandedSubject(isExpanded ? null : sub.id); }} className="p-4 sm:p-5 flex items-center justify-between cursor-pointer select-none">
                        <div className="flex items-center gap-3.5">
                          <div className={`p-2 rounded-xl border border-slate-900 ${theme.bg}`}>{renderSubjectIcon(sub.icon, sub.color)}</div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-black text-white tracking-wide">{sub.title}</h4>
                            <div className="flex items-center gap-1.5 mt-1 text-[10px] text-slate-500 font-bold">
                              <span>{completedCount} من أصل {totalCount} فصول كاملة</span>
                              <span>•</span>
                              <span>{sub.category === 'sharia' ? 'شريعة' : sub.category === 'arabic' ? 'لغة عربية' : 'مادة علمية'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-black font-mono text-slate-200 bg-slate-950 px-2 py-1 rounded-md border border-slate-900">{percent}%</span>
                          <div className="p-1 rounded-lg border border-slate-900 text-slate-500">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>
                      <div className="h-[1.5px] w-full bg-slate-950">
                        <div style={{ width: `${percent}%` }} className={`h-full ${theme.bar} transition-all duration-500`} />
                      </div>
                      {isExpanded && (
                        <div className="p-5 bg-slate-950/40 border-t border-slate-900 space-y-2">
                          <span className="text-[10px] font-black text-slate-600 block mb-2 uppercase tracking-widest">تسميع الفصول وتحديد إنجاز المقررات:</span>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {sub.chapters.map(ch => (
                              <div key={ch.id} onClick={() => toggleChapter(sub.id, ch.id)}
                                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${ch.completed ? 'bg-slate-900/30 border-emerald-500/10 text-slate-500' : 'bg-slate-900/80 border-slate-900 hover:border-slate-800 text-slate-100'}`}>
                                <div className="mt-0.5 shrink-0">
                                  <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${ch.completed ? 'bg-emerald-500/20 border-emerald-400 text-emerald-400' : 'border-slate-800 bg-slate-950'}`}>
                                    {ch.completed && <Check className="w-3 h-3" />}
                                  </div>
                                </div>
                                <div className="flex-1 flex justify-between items-center gap-2">
                                  <span className={`text-xs font-bold leading-normal ${ch.completed ? 'line-through text-slate-600' : ''}`}>{ch.name}</span>
                                  {!ch.completed && (
                                    <button onClick={e => { e.stopPropagation(); playSound(800, 'sine', 0.15); setFocusTask(`${sub.title} — ${ch.name}`); setIsFocusMode(true); }}
                                      className="p-1 text-slate-500 hover:text-emerald-400 rounded hover:bg-emerald-500/10 transition-all shrink-0">
                                      <Maximize2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB: POMODORO */}
        {activeTab === 'pomodoro' && (
          <div className="max-w-3xl mx-auto bg-slate-900/20 border border-slate-900 rounded-3xl p-6 sm:p-10 relative overflow-hidden text-center space-y-8">
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-[100px] -ml-40 -mb-40" />

            <div className="space-y-3">
              <span className="bg-purple-500/15 text-purple-400 border border-purple-500/20 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest inline-block">مؤقت بومودورو الأكاديمي للتركيز</span>
              <h3 className="text-xl sm:text-2xl font-black text-white">تدرّب على الفترات الزمنية كعظماء هندسة البرمجيات</h3>
              <p className="text-slate-400 text-xs max-w-lg mx-auto leading-relaxed">قسّم وقتك لـ 25 دقيقة مخصصة للتحصيل بتركيز كامل، متبوعة بـ 5 دقائق راحة لاستعادة توازن الخلايا الذهنية.</p>
            </div>

            <div className="relative py-4 flex flex-col items-center justify-center">
              <div className="w-64 h-64 rounded-full border-4 border-slate-900 flex flex-col items-center justify-center bg-slate-950/80 relative shadow-2xl shadow-purple-500/5 backdrop-blur-md">
                <div className={`absolute inset-0 rounded-full border-4 transition-all duration-1000 ${pomoActive ? 'border-purple-500/35 animate-pulse' : 'border-slate-900'}`} />
                <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-2">{pomoMode === 'work' ? '📝 مراجعة عميقة' : '☕ استراحة قصيرة'}</span>
                <span className="text-5xl font-black font-mono text-white tracking-tighter">{String(pomoMinutes).padStart(2, '0')}:{String(pomoSeconds).padStart(2, '0')}</span>
                <span className="text-[10px] text-purple-400 font-black mt-3">الدورات المكتملة اليوم: {pomoCompletedCount}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <button onClick={() => { playSound(600); setPomoActive(!pomoActive); }}
                className={`px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg text-xs ${pomoActive ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'}`}>
                {pomoActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{pomoActive ? 'إيقاف مؤقت' : 'ابدأ الدورة الآن'}</span>
              </button>
              <button onClick={() => { playSound(900, 'sine', 0.2); setFocusTask("دورة مراجعة حرة مكثفة"); setIsFocusMode(true); }}
                className="px-6 py-3 bg-slate-950 hover:bg-slate-900 border border-slate-900 text-purple-400 hover:text-purple-300 font-bold rounded-2xl text-xs transition-all flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4" /><span>واجهة التركيز المطلق (ZEN)</span>
              </button>
              <button onClick={() => { playSound(400); setPomoActive(false); setPomoMode('work'); setPomoMinutes(25); setPomoSeconds(0); }}
                className="p-3 bg-slate-950 hover:bg-slate-900 border border-slate-900 text-slate-500 hover:text-white rounded-2xl transition-all">
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 border-t border-slate-900 flex items-center justify-center gap-2 flex-wrap">
              {[
                { label: 'مذاكرة (25 د)', mins: 25, mode: 'work' as const },
                { label: 'تحصيل عميق (50 د)', mins: 50, mode: 'work' as const },
                { label: 'استراحة (5 د)', mins: 5, mode: 'break' as const },
              ].map(p => (
                <button key={p.label} onClick={() => { playSound(450); setPomoActive(false); setPomoMode(p.mode); setPomoMinutes(p.mins); setPomoSeconds(0); }}
                  className={`px-3.5 py-1.5 bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl text-[11px] font-bold ${p.mode === 'break' ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        )}

      </main>

      <footer className="border-t border-slate-900 bg-slate-950/40 py-8 mt-16 text-center text-slate-600 text-[11px] sm:text-xs font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-2.5">
          <p className="font-bold text-slate-400">جميع الخطط والمقررات معتمدة بالكامل لتخصص القسم العلمي بالثانوية الأزهرية لعام 2026</p>
          <div className="pt-2 flex items-center justify-center gap-4">
            <button onClick={resetAll} className="text-rose-500/80 hover:text-rose-400 underline decoration-rose-500/30 text-[11px] font-black">تصفير وإعادة تهيئة النظام بالكامل</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
