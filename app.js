'use strict';

/* ---------- icons (24x24 stroke set) ---------- */
const ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/><path d="M9 21v-6h6v6"/>',
    zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    exam: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/>',
    key: '<circle cx="7.5" cy="16.5" r="4.5"/><path d="m10.9 13.1 9.1-9.1"/><path d="m15 4 3 3"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M12 18h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    trophy: '<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.5 2 3.5 4 4"/><path d="M17 6h3a1 1 0 0 1 1 1c0 2.5-2 3.5-4 4"/>',
    book: '<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2V4z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7V4z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.6-3 4"/><path d="M12 17h.01"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    atom: '<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
    check: '<path d="m5 13 4 4L19 7"/>',
    play: '<path d="m6 4 14 8-14 8V4z"/>',
    wa: '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.7l.4-.5c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.8 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.6-.4z"/>',
};
function icon(name, size = 20, filled = false) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="' + (filled ? 'currentColor' : 'none') +
        '" stroke="currentColor" stroke-width="' + (filled ? 0 : 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">' +
        ICON_PATHS[name] + '</svg>';
}
const ATOM_LOGO = '<svg width="30" height="30" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="24" cy="24" r="3" fill="currentColor" stroke="none"/><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/><circle cx="44" cy="24" r="2.4" fill="currentColor" stroke="none"/><circle cx="14" cy="6.7" r="2.4" fill="currentColor" stroke="none"/><circle cx="14" cy="41.3" r="2.4" fill="currentColor" stroke="none"/></svg>';

/* ---------- constants ---------- */
const WA = '01279614762';
const WA_LINK = 'https://wa.me/201279614762';
const DEMO_CODE = '1234';
const GRADE_ORDER = ['g1', 'g2', 'g3'];

/* ---------- curriculum data (Egyptian ministry book order, 2026/2027) ---------- */
const GRADES = [
    { id: 'g1', title: 'الصف الأول الثانوي', short: 'أولى ثانوي', desc: 'نبني الأساس الصح: القياس والحركة والطاقة بأمثلة من حياتنا اليومية.' },
    { id: 'g2', title: 'الصف الثاني الثانوي', short: 'تانية ثانوي', desc: 'الحركة والقوى وخواص المادة والحرارة، بمسائل متدرجة لمستوى الامتحان.' },
    { id: 'g3', title: 'الصف الثالث الثانوي', short: 'تالتة ثانوي', desc: 'منهج الثانوية العامة كاملًا: الكهربية والمغناطيسية والفيزياء الحديثة مع بنك أسئلة.' },
];

const CHAPTERS = [
    { id: 'ch-g1-1', grade: 'g1', order: 1, title: 'الكميات الفيزيائية ووحدات القياس' },
    { id: 'ch-g1-2', grade: 'g1', order: 2, title: 'الحركة الخطية' },
    { id: 'ch-g1-3', grade: 'g1', order: 3, title: 'الحركة الدائرية' },
    { id: 'ch-g1-4', grade: 'g1', order: 4, title: 'الشغل والطاقة في حياتنا اليومية' },
    { id: 'ch-g2-1', grade: 'g2', order: 1, title: 'الكميات الفيزيائية ووحدات القياس' },
    { id: 'ch-g2-2', grade: 'g2', order: 2, title: 'الحركة الخطية' },
    { id: 'ch-g2-3', grade: 'g2', order: 3, title: 'خواص المادة: الموائع الساكنة والمتحركة' },
    { id: 'ch-g2-4', grade: 'g2', order: 4, title: 'الحرارة وقوانين الغازات' },
    { id: 'ch-g3-1', grade: 'g3', order: 1, title: 'التيار الكهربي وقانون أوم وقانونا كيرشوف' },
    { id: 'ch-g3-2', grade: 'g3', order: 2, title: 'التأثير المغناطيسي للتيار الكهربي وأجهزة القياس' },
    { id: 'ch-g3-3', grade: 'g3', order: 3, title: 'الحث الكهرومغناطيسي' },
    { id: 'ch-g3-4', grade: 'g3', order: 4, title: 'دوائر التيار المتردد' },
    { id: 'ch-g3-5', grade: 'g3', order: 5, title: 'ازدواجية الموجة والجسيم' },
    { id: 'ch-g3-6', grade: 'g3', order: 6, title: 'الأطياف الذرية' },
    { id: 'ch-g3-7', grade: 'g3', order: 7, title: 'الليزر' },
    { id: 'ch-g3-8', grade: 'g3', order: 8, title: 'الإلكترونيات الحديثة' },
];

const LECTURES = [
    { id: 'lec-1', chapterId: 'ch-g3-1', title: 'الحصة الأولى: التيار الكهربي وقانون أوم', detail: 'الشحنة والتيار وفرق الجهد وقانون أوم مع مسائل محلولة', minutes: 45, free: true },
    { id: 'lec-2', chapterId: 'ch-g3-1', title: 'الحصة الثانية: قانونا كيرشوف', detail: 'قانون التيار وقانون الجهد وتطبيقاتهم على الدوائر الكهربية', minutes: 50 },
    { id: 'lec-3', chapterId: 'ch-g3-1', title: 'الحصة الثالثة: المقاومات على التوالي والتوازي', detail: 'حساب المقاومة المكافئة بكل الطرق المختصرة', minutes: 40 },
    { id: 'lec-4', chapterId: 'ch-g3-1', title: 'الحصة الرابعة: التأثير المغناطيسي للتيار الكهربي', detail: 'القوة المغناطيسية على سلك يمر به تيار وقاعدة فلمنج', minutes: 55 },
    { id: 'lec-5', chapterId: 'ch-g3-1', title: 'مراجعة: امتحانات السنوات السابقة على الفصل الأول', detail: 'حل امتحانات 2023 و 2024 و 2025 خطوة بخطوة', minutes: 60 },
];

const EXAMS = [
    /* ---- الصف الأول الثانوي ---- */
    { id: 'ex-g1c1', chapterId: 'ch-g1-1', title: 'امتحان باب الكميات الفيزيائية', minutes: 5, questions: [
        { q: 'الوحدة الأساسية لقياس الطول في النظام الدولي (SI) هي؟', c: ['السنتيمتر', 'المتر', 'الكيلومتر', 'القدم'], a: 1, why: 'المتر هو وحدة الطول الأساسية في النظام الدولي.' },
        { q: 'أي الكميات التالية كمية متجهة؟', c: ['الكتلة', 'الطول', 'القوة', 'درجة الحرارة'], a: 2, why: 'القوة لها مقدار واتجاه، فهي كمية متجهة. الباقي كميات قياسية.' },
        { q: 'صيغة أبعاد السرعة هي؟', c: ['L T', 'L T⁻¹', 'L T⁻²', 'M L T⁻¹'], a: 1, why: 'السرعة = مسافة ÷ زمن، فأبعادها L T⁻¹.' },
    ]},
    { id: 'ex-g1c2', chapterId: 'ch-g1-2', title: 'امتحان باب الحركة الخطية', minutes: 5, questions: [
        { q: 'العجلة هي معدل تغير ... بالنسبة للزمن.', c: ['الإزاحة', 'السرعة', 'المسافة', 'القوة'], a: 1, why: 'a = Δv ÷ Δt.' },
        { q: 'جسم بدأ من السكون وتحرك بعجلة منتظمة 2 m/s². سرعته بعد 5 ثوانٍ تساوي؟', c: ['5 m/s', '10 m/s', '25 m/s', '2.5 m/s'], a: 1, why: 'v = v₀ + a·t = 0 + 2 × 5 = 10 m/s.' },
        { q: 'الصيغة الرياضية لقانون نيوتن الثاني هي؟', c: ['F = m ÷ a', 'F = m × a', 'F = a ÷ m', 'F = m × v'], a: 1, why: 'محصلة القوة = الكتلة × العجلة.' },
    ]},
    { id: 'ex-g1c3', chapterId: 'ch-g1-3', title: 'امتحان باب الحركة الدائرية', minutes: 5, questions: [
        { q: 'القوة الجاذبة المركزية في الحركة الدائرية المنتظمة اتجاهها دائمًا نحو؟', c: ['مماس المسار', 'مركز الدائرة', 'خارج الدائرة', 'اتجاه الحركة'], a: 1, why: 'القوة المركزية تعمل دائمًا نحو المركز وتغير اتجاه السرعة فقط.' },
        { q: 'العجلة المركزية لجسم يتحرك بسرعة v في دائرة نصف قطرها r تساوي؟', c: ['v × r', 'v² × r', 'v² ÷ r', 'v ÷ r'], a: 2, why: 'a = v² ÷ r، وتتجه نحو المركز.' },
        { q: 'قانون الجذب العام لنيوتن ينص على أن قوة التجاذب بين جسمين تتناسب عكسيًا مع؟', c: ['المسافة بينهما', 'مربع المسافة بينهما', 'حاصل ضرب الكتلتين', 'مربع الكتلتين'], a: 1, why: 'F = G·m₁·m₂ ÷ d²، فالقوة تتناسب عكسيًا مع مربع المسافة.' },
    ]},
    { id: 'ex-g1c4', chapterId: 'ch-g1-4', title: 'امتحان باب الشغل والطاقة', minutes: 5, questions: [
        { q: 'وحدة قياس الشغل في النظام الدولي هي؟', c: ['النيوتن', 'الواط', 'الجول', 'الباسكال'], a: 2, why: 'الشغل = قوة × إزاحة، ووحدته الجول = نيوتن × متر.' },
        { q: 'طاقة حركة جسم كتلته m ويتحرك بسرعة v تساوي؟', c: ['m × v', '½ m v²', 'm v²', '½ m v'], a: 1, why: 'KE = ½ m v².' },
        { q: 'قانون بقاء الطاقة ينص على أن الطاقة؟', c: ['تفنى مع الاستخدام', 'تستحدث من العدم', 'لا تفنى ولا تستحدث بل تتحول من صورة لأخرى', 'تزداد باستمرار'], a: 2, why: 'الطاقة كمية محفوظة: تتحول بين الصور ويبقى مجموعها ثابتًا.' },
    ]},
    /* ---- الصف الثاني الثانوي ---- */
    { id: 'ex-g2c1', chapterId: 'ch-g2-1', title: 'امتحان باب الكميات الفيزيائية', minutes: 5, questions: [
        { q: 'الوحدة الأساسية لقياس الكتلة في النظام الدولي هي؟', c: ['الجرام', 'الكيلوجرام', 'الطن', 'النيوتن'], a: 1, why: 'الكيلوجرام هو وحدة الكتلة الأساسية في SI.' },
        { q: 'أي الكميات التالية كمية قياسية (ليست متجهة)؟', c: ['القوة', 'العجلة', 'الإزاحة', 'درجة الحرارة'], a: 3, why: 'درجة الحرارة لها مقدار فقط بلا اتجاه.' },
        { q: 'صيغة أبعاد القوة هي؟', c: ['M L T⁻¹', 'M L T⁻²', 'L T⁻²', 'M L² T⁻²'], a: 1, why: 'F = m·a ⇒ M × L T⁻² = M L T⁻².' },
    ]},
    { id: 'ex-g2c2', chapterId: 'ch-g2-2', title: 'امتحان باب الحركة الخطية', minutes: 5, questions: [
        { q: 'قانون نيوتن الأول ينص على أن الجسم؟', c: ['يتحرك دائمًا بعجلة', 'يبقى على حالته من السكون أو الحركة المنتظمة ما لم تؤثر عليه قوة محصلة', 'يتوقف عند رفع القوة', 'يكتسب طاقة باستمرار'], a: 1, why: 'هو قانون القصور الذاتي.' },
        { q: 'كمية التحرك (الزخم) لجسم كتلته m وسرعته v تساوي؟', c: ['m ÷ v', 'm × v', '½ m v²', 'm × a'], a: 1, why: 'p = m × v، ووحدتها kg·m/s.' },
        { q: 'وزن جسم كتلته m في مجال الجاذبية g يساوي؟', c: ['m ÷ g', 'm × g', 'g ÷ m', 'm + g'], a: 1, why: 'الوزن قوة: W = m × g.' },
    ]},
    { id: 'ex-g2c3', chapterId: 'ch-g2-3', title: 'امتحان باب خواص المادة', minutes: 5, questions: [
        { q: 'قاعدة باسكال تنص على أن الضغط المؤثر على سائل محصور؟', c: ['يقل كلما انتقل', 'ينتقل بتمامه إلى جميع أجزاء السائل وجدران الوعاء', 'ينتقل لأسفل فقط', 'يتوقف عند قاع الوعاء'], a: 1, why: 'لهذا تعمل الرافعة الهيدروليكية.' },
        { q: 'وحدة قياس الضغط في النظام الدولي هي؟', c: ['الجول', 'النيوتن', 'الباسكال', 'البار فقط'], a: 2, why: 'الباسكال = نيوتن ÷ متر مربع.' },
        { q: 'ضغط عمود سائل كثافته ρ وارتفاعه h عند نقطة في باطن السائل يساوي؟', c: ['ρ × h ÷ g', 'ρ × g × h', 'g × h ÷ ρ', 'ρ ÷ (g × h)'], a: 1, why: 'P = ρ g h، ويزداد بزيادة العمق.' },
    ]},
    { id: 'ex-g2c4', chapterId: 'ch-g2-4', title: 'امتحان باب الحرارة وقوانين الغازات', minutes: 5, questions: [
        { q: 'قانون بويل ينص على أنه عند ثبات درجة الحرارة؟', c: ['الحجم يتناسب طرديًا مع الضغط', 'الحجم يتناسب عكسيًا مع الضغط', 'الضغط ثابت دائمًا', 'الحجم لا يتغير'], a: 1, why: 'P₁V₁ = P₂V₂ عند ثبات T.' },
        { q: 'قانون شارل يربط بين حجم الغاز ودرجة حرارته عند ثبات؟', c: ['الضغط', 'الحجم', 'الكتلة فقط', 'الكثافة'], a: 0, why: 'V ÷ T = ثابت عند ثبات الضغط.' },
        { q: 'الصفر المطلق على تدريج سيليزيوس يساوي تقريبًا؟', c: ['0 °C', '-100 °C', '-273 °C', '273 °C'], a: 2, why: '0 كلفن = -273.15 °C.' },
    ]},
    /* ---- الصف الثالث الثانوي ---- */
    { id: 'ex-g3c1', chapterId: 'ch-g3-1', title: 'امتحان الفصل الأول: الكهربية التيارية', minutes: 10, questions: [
        { q: 'وحدة قياس المقاومة الكهربائية هي؟', c: ['الفولت', 'الأمبير', 'الأوم', 'الواط'], a: 2, why: 'المقاومة تُقاس بالأوم (Ω).' },
        { q: 'عند ثبات المقاومة، العلاقة بين فرق الجهد وشدة التيار؟', c: ['علاقة عكسية', 'علاقة طردية', 'لا علاقة بينهما', 'علاقة تربيعية'], a: 1, why: 'قانون أوم: V = I × R، فكلما زاد V زاد I بنفس النسبة.' },
        { q: 'سلك مقاومته 10 أوم يمر به تيار 2 أمبير، فرق الجهد بين طرفيه؟', c: ['5 فولت', '20 فولت', '12 فولت', '0.2 فولت'], a: 1, why: 'V = I × R = 2 × 10 = 20 فولت.' },
        { q: 'عند توصيل مقاومتين 6 أوم و 3 أوم على التوازي، المقاومة المكافئة؟', c: ['9 أوم', '2 أوم', '4.5 أوم', '18 أوم'], a: 1, why: 'R = (6 × 3) ÷ (6 + 3) = 2 أوم.' },
        { q: 'قانون كيرشوف الأول (قانون التيار) يعبّر عن حفظ؟', c: ['الطاقة', 'الشحنة الكهربية', 'الجهد', 'المقاومة'], a: 1, why: 'مجموع التيارات الداخلة لنقطة التفرع = مجموع الخارجة منها.' },
        { q: 'المقاومة النوعية للموصل تتوقف على؟', c: ['طول السلك فقط', 'مساحة مقطعه فقط', 'نوع مادة السلك ودرجة حرارته', 'شدة التيار المار'], a: 2, why: 'المقاومة النوعية خاصية للمادة وتتغير بدرجة الحرارة.' },
    ]},
    { id: 'ex-g3c1b', chapterId: 'ch-g3-1', title: 'اختبار سريع: قانون أوم', minutes: 5, questions: [
        { q: 'قانون أوم للدائرة المغلقة: I = ؟', c: ['V ÷ (R + r)', 'V × (R + r)', '(R + r) ÷ V', 'V ÷ R فقط'], a: 0, why: 'التيار = القوة الدافعة ÷ (المقاومة الخارجية + الداخلية).' },
        { q: 'مقاومة 4 أوم يمر بها تيار 3 أمبير، القدرة المستهلكة فيها؟', c: ['12 واط', '36 واط', '48 واط', '7 واط'], a: 1, why: 'P = I² × R = 9 × 4 = 36 واط.' },
        { q: 'عند توصيل مقاومتين متساويتين على التوالي تتضاعف المقاومة المكافئة. إذا كانت كل واحدة 5 أوم فالمكافئة؟', c: ['2.5 أوم', '5 أوم', '10 أوم', '25 أوم'], a: 2, why: 'على التوالي: R = 5 + 5 = 10 أوم.' },
        { q: 'وحدة قياس شدة التيار الكهربي هي؟', c: ['الفولت', 'الأمبير', 'الكولوم', 'الأوم'], a: 1, why: 'الأمبير = كولوم ÷ ثانية.' },
    ]},
    { id: 'ex-g3c2', chapterId: 'ch-g3-2', title: 'امتحان التأثير المغناطيسي وأجهزة القياس', minutes: 5, questions: [
        { q: 'وحدة قياس كثافة الفيض المغناطيسي هي؟', c: ['الأمبير', 'التسلا', 'الويبر فقط', 'الهنري'], a: 1, why: 'كثافة الفيض B تقاس بالتسلا.' },
        { q: 'قاعدة فلمنج لليد اليسرى تُستخدم لتحديد اتجاه؟', c: ['التيار المستحث', 'القوة المغناطيسية على سلك يمر به تيار', 'الفيض حول سلك', 'الجهد'], a: 1, why: 'السبابة: الفيض، الوسطى: التيار، الإبهام: القوة (الحركة).' },
        { q: 'الجلفانومتر ذو الملف المتحرك يُحوَّل إلى أميتر بتوصيل؟', c: ['مقاومة كبيرة على التوالي', 'مقاومة صغيرة على التوازي', 'مكثف على التوالي', 'ملف حث على التوازي'], a: 1, why: 'مجزئ التيار (Shunt) يوصل على التوازي بمقاومة صغيرة.' },
    ]},
    { id: 'ex-g3c3', chapterId: 'ch-g3-3', title: 'امتحان الحث الكهرومغناطيسي', minutes: 5, questions: [
        { q: 'قانون فاراداي: القوة الدافعة الكهربية المستحثة تتناسب طرديًا مع؟', c: ['قيمة الفيض الثابتة', 'معدل تغير الفيض المغناطيسي بالنسبة للزمن', 'مقاومة الملف', 'طول السلك فقط'], a: 1, why: 'emf = -N × ΔΦ ÷ Δt.' },
        { q: 'قاعدة لنز تنص على أن التيار المستحث؟', c: ['يساعد السبب المولد له', 'يعاكس السبب المولد له', 'يساوي دائمًا التيار الأصلي', 'يتجه مع عقارب الساعة'], a: 1, why: 'وهي تطبيق لقانون حفظ الطاقة.' },
        { q: 'المحول الكهربي يعمل على تيار؟', c: ['مستمر فقط', 'متردد فقط', 'كليهما معًا', 'لا يعمل على أي تيار'], a: 1, why: 'المحول يعتمد على الحث المتبادل الذي يتطلب فيضًا متغيرًا.' },
    ]},
    { id: 'ex-g3c4', chapterId: 'ch-g3-4', title: 'امتحان دوائر التيار المتردد', minutes: 5, questions: [
        { q: 'الأميتر الحراري يقيس؟', c: ['أقصى قيمة للتيار', 'القيمة الفعالة (المؤثرة) للتيار المتردد', 'متوسط التيار', 'فرق الجهد'], a: 1, why: 'يعتمد على التأثير الحراري الذي يتناسب مع مربع القيمة الفعالة.' },
        { q: 'في دائرة تيار متردد تحتوي على ملف حث نقي فقط، الجهد؟', c: ['يتأخر عن التيار 90°', 'يتقدم على التيار 90°', 'في نفس الطور مع التيار', 'يعاكس التيار 180°'], a: 1, why: 'في الملف الحثي: الجهد يتقدم التيار بربع دورة.' },
        { q: 'في دائرة تحتوي على مكثف ومصدر تيار متردد، التيار؟', c: ['يتأخر عن الجهد 90°', 'يتقدم على الجهد 90°', 'في نفس الطور مع الجهد', 'يساوي صفرًا'], a: 1, why: 'في المكثف: التيار يتقدم الجهد بربع دورة.' },
    ]},
    { id: 'ex-g3c5', chapterId: 'ch-g3-5', title: 'امتحان ازدواجية الموجة والجسيم', minutes: 5, questions: [
        { q: 'الظاهرة التي تُفسَّر بالطبيعة الجسيمية للضوء هي؟', c: ['التداخل', 'الحيود', 'الظاهرة الكهروضوئية', 'الاستقطاب'], a: 2, why: 'انبعاث الإلكترونات يعتمد على تردد الضوء لا شدته.' },
        { q: 'طاقة الفوتون تساوي؟', c: ['h ÷ f', 'h × f', 'f ÷ h', 'h × λ'], a: 1, why: 'E = h f حيث h ثابت بلانك.' },
        { q: 'فرضية دي برولي تنص على أن؟', c: ['الضوء موجة فقط', 'لكل جسيم متحرك موجة مصاحبة طولها λ = h ÷ p', 'الإلكترون لا يتحرك', 'الفوتون بلا طاقة'], a: 1, why: 'λ = h ÷ (m × v).' },
    ]},
    { id: 'ex-g3c6', chapterId: 'ch-g3-6', title: 'امتحان الأطياف الذرية', minutes: 5, questions: [
        { q: 'طيف الانبعاث الخطي لعنصر ما يُعد بصمة مميزة له لأنه؟', c: ['متصل بلا خطوط', 'يختلف من عنصر لآخر', 'واحد لكل العناصر', 'لا يتغير بالتسخين'], a: 1, why: 'لكل عنصر مستويات طاقة خاصة، فتختلف أطواله الموجية.' },
        { q: 'في نموذج بور، يدور الإلكترون حول النواة في؟', c: ['أي مسار عشوائي', 'مستويات طاقة محددة (مكمّاة) دون أن يشع', 'مدار لولبي دائمًا', 'مسار يفقد فيه طاقته'], a: 1, why: 'الإلكترون لا يشع طاقة وهو في نفس المستوى.' },
        { q: 'عند انتقال الإلكترون من مستوى طاقة أعلى إلى أدنى فإنه؟', c: ['يمتص فوتونًا', 'يبعث فوتونًا طاقته تساوي الفرق بين المستويين', 'يفقد شحنته', 'يخرج من الذرة حتمًا'], a: 1, why: 'h f = E₂ - E₁.' },
    ]},
    { id: 'ex-g3c7', chapterId: 'ch-g3-7', title: 'امتحان الليزر', minutes: 5, questions: [
        { q: 'من خصائص ضوء الليزر أنه؟', c: ['غير مترابط', 'مترابط وأحادي اللون وشديد التوازي', 'منتشر في كل الاتجاهات', 'عديم الطاقة'], a: 1, why: 'فوتونات الليزر لها نفس الطور والتردد والاتجاه.' },
        { q: 'الشرط الأساسي لتضخيم الليزر هو حدوث؟', c: ['الانبعاث التلقائي فقط', 'الانبعاث المستحث مع قلب مستويات التشغيل', 'الامتصاص الكامل', 'التسخين الشديد'], a: 1, why: 'لا بد أن يتجاوز عدد الذرات في المستوى الأعلى عددها في الأدنى.' },
        { q: 'من تطبيقات الليزر؟', c: ['قياس المسافات بدقة', 'العمليات الجراحية', 'نقل البيانات في الألياف الضوئية', 'جميع ما سبق'], a: 3, why: 'دقته وترابطه يجعلانه مفيدًا في القياس والطب والاتصالات.' },
    ]},
    { id: 'ex-g3c8', chapterId: 'ch-g3-8', title: 'امتحان الإلكترونيات الحديثة', minutes: 5, questions: [
        { q: 'من أمثلة أشباه الموصلات النقية؟', c: ['النحاس', 'السيليكون', 'الألومنيوم', 'الزجاج'], a: 1, why: 'السيليكون والجرمانيوم أشباه موصلات رباعية التكافؤ.' },
        { q: 'بلورة شبه موصل من النوع N تنتج من تطعيم السيليكون بعنصر؟', c: ['ثلاثي التكافؤ كالبورون', 'خماسي التكافؤ كالفوسفور', 'ثنائي التكافؤ', 'غاز خامل'], a: 1, why: 'العنصر الخماسي يضيف إلكترونًا حرًا زائدًا.' },
        { q: 'الدايود (البلورة الثنائية) يسمح بمرور التيار؟', c: ['في الاتجاهين معًا', 'في اتجاه واحد عند الانحياز الأمامي', 'لا يسمح بالتيار أبدًا', 'عند الانحياز العكسي فقط'], a: 1, why: 'لهذا يُستخدم في تقويم التيار المتردد.' },
    ]},
];

const PACKS = [
    { id: 'pkg-1', title: 'كورس التأسيس المجاني', detail: 'مدخل مجاني للمنهج: أهم المفاهيم الأساسية', lessons: 8, free: true, price: 'مجاني', badge: 'ابدأ من هنا' },
    { id: 'pkg-2', title: 'كورس شهر أكتوبر', detail: 'شرح دروس الشهر كاملة + امتحاناتها', lessons: 12, price: '250 ج', badge: 'الأكثر اشتراكًا' },
    { id: 'pkg-3', title: 'كورس الباب الأول كامل', detail: 'الكهربية التيارية: شرح + تدريبات + مراجعة', lessons: 24, price: '650 ج', badge: 'موفّر' },
    { id: 'pkg-4', title: 'مراجعة امتحانات السنوات', detail: 'حل امتحانات السنوات السابقة نموذج بنموذج', lessons: 10, price: '150 ج' },
];

/* ---------- state ---------- */
function getStudent() { try { return JSON.parse(localStorage.getItem('mp.student') || 'null'); } catch (e) { return null; } }
function setStudent(s) { localStorage.setItem('mp.student', JSON.stringify(s)); }
function getScores() { try { return JSON.parse(localStorage.getItem('mp.scores') || '{}'); } catch (e) { return {}; } }
function saveScore(examId, score, total) {
    const s = getScores();
    const cur = s[examId];
    if (!cur || score > cur.score) s[examId] = { score, total, at: Date.now() };
    localStorage.setItem('mp.scores', JSON.stringify(s));
}
let examSession = null;
let examTimer = null;

/* ---------- helpers ---------- */
const $ = (sel, root) => (root || document).querySelector(sel);
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function gradeOf(id) { return GRADES.find(g => g.id === id); }
function chapterOf(id) { return CHAPTERS.find(c => c.id === id); }
function examOf(id) { return EXAMS.find(e => e.id === id); }
function chaptersOf(gid) { return CHAPTERS.filter(c => c.grade === gid).sort((a, b) => a.order - b.order); }
function examsOfChapter(cid) { return EXAMS.filter(e => e.chapterId === cid); }
function lecturesOfChapter(cid) { return LECTURES.filter(l => l.chapterId === cid); }
function navHash() { return location.hash || '#/'; }
function go(hash) { location.hash = hash; }

/* ---------- topbar / footer / floating ---------- */
function topbar(active) {
    const s = getStudent();
    const links = [
        ['#/', 'home', 'الرئيسية'],
        ['#/chapters', 'book', 'الفصول'],
        ['#/exams', 'exam', 'الامتحانات'],
        ['#/packages', 'box', 'الباقات'],
        ['#/teacher', 'cap', 'عن المدرس'],
    ];
    return '<div class="topbar"><div class="wrap topbar-in">' +
        '<a class="brand" href="#/"><span class="brand-logo">' + ATOM_LOGO + '</span><span><strong>منصة أ/ متولي الجمل</strong><span class="brand-sub">فيزياء الثانوية العامة</span></span></a>' +
        '<nav class="nav">' + links.map(l =>
            '<a class="nav-link' + (active === l[0] ? ' active' : '') + '" href="' + l[0] + '">' + icon(l[1], 16) + '<span>' + l[2] + '</span></a>'
        ).join('') + '</nav>' +
        (s
            ? '<div class="student-pill">' + icon('shield', 14) + '<span>' + esc(s.name) + '</span></div>'
            : '<a class="btn btn-sm btn-primary" href="#/packages">اشترك الآن</a>') +
        '</div></div>';
}
function footer() {
    return '<div class="footer"><div class="wrap">' +
        '<div class="foot-grid">' +
        '<div><div class="brand" style="margin-bottom:10px"><span class="brand-logo">' + ATOM_LOGO + '</span><strong>منصة أ/ متولي الجمل</strong></div>' +
        '<p class="muted">شرح فيزياء الثانوية العامة بأسلوب بسيط، مع امتحانات وتصحيح فوري لكل درس.</p></div>' +
        '<div><h4>روابط سريعة</h4><a href="#/chapters">الفصول الدراسية</a><a href="#/exams">الامتحانات</a><a href="#/packages">الباقات والاشتراك</a></div>' +
        '<div><h4>تواصل معنا</h4><p class="muted">للاشتراك والاستفسار راسلنا على واتساب:</p>' +
        '<a class="btn btn-wa" href="' + WA_LINK + '" target="_blank" rel="noopener">' + icon('wa', 18) + ' ' + WA + '</a></div>' +
        '</div>' +
        '<div class="foot-line">© ' + new Date().getFullYear() + ' منصة أ/ متولي الجمل — جميع الحقوق محفوظة. المحتوى محمي لكل طالب مشترك.</div>' +
        '</div></div>';
}
function waFloat() {
    return '<a class="wa-float" href="' + WA_LINK + '" target="_blank" rel="noopener" aria-label="تواصل واتساب">' + icon('wa', 26) + '</a>';
}

/* ---------- landing ---------- */
function viewLanding() {
    const s = getStudent();
    return '<section class="hero"><div class="wrap hero-in">' +
        '<div class="hero-photo"><img src="assets/metwally.jpg" alt="أ/ متولي الجمل"></div>' +
        '<h1 class="hero-name">أ/ متولي الجمل</h1>' +
        '<p class="hero-title">مدرس الفيزياء للثانوية العامة</p>' +
        '<a class="hero-wa" href="' + WA_LINK + '" target="_blank" rel="noopener">' + icon('wa', 20) + ' <span dir="ltr">' + WA + '</span> — للاشتراك والاستفسار</a>' +
        '<p class="hero-lead">شرح المنهج كاملًا فيديو، وامتحان بعد كل درس بتصحيح فوري وشرح الإجابة، ومتابعة لمستواك في كل باب.</p>' +
        '<div class="hero-cta">' +
        '<a class="btn btn-primary" href="#/chapters">ابدأ المذاكرة</a>' +
        '<a class="btn btn-ghost" href="#/packages">الباقات والأسعار</a>' +
        '</div>' +
        (s ? '' :
        '<div class="login-card" id="loginCard">' +
        '<h3>' + icon('key', 18) + ' دخول الطالب</h3>' +
        '<p class="muted">اكتب اسمك وكود التفعيل الذي وصلك بعد الاشتراك.</p>' +
        '<input id="loginName" type="text" placeholder="اسم الطالب" autocomplete="off">' +
        '<input id="loginCode" type="text" placeholder="كود التفعيل" inputmode="numeric" autocomplete="off">' +
        '<button class="btn btn-primary" id="loginBtn">دخول</button>' +
        '<p class="login-err" id="loginErr" hidden>تأكد من الاسم والكود. للحصول على كود جديد راسلنا على واتساب.</p>' +
        '</div>') +
        '</div></section>' +
        '<section class="section"><div class="wrap">' +
        '<h2 class="section-title">اختر صفك الدراسي</h2>' +
        '<p class="section-sub">المنهج منظم بترتيب كتاب الوزارة الجديد لكل صف.</p>' +
        '<div class="grade-grid">' + GRADES.map(g => {
            const ch = chaptersOf(g.id);
            return '<a class="grade-card" href="#/chapters/' + g.id + '">' +
                '<span class="grade-icon">' + icon('cap', 26) + '</span>' +
                '<h3>' + g.title + '</h3>' +
                '<p>' + g.desc + '</p>' +
                '<span class="grade-meta">' + ch.length + ' أبواب دراسية</span>' +
                '</a>';
        }).join('') + '</div>' +
        '</div></section>' +
        '<section class="section section-alt"><div class="wrap">' +
        '<h2 class="section-title">لماذا المنصة؟</h2>' +
        '<div class="feat-grid">' +
        [['book', 'شرح منظم', 'فيديوهات مرتبة بابًا بابًا ودرسًا درسًا حسب ترتيب الكتاب.'],
         ['exam', 'امتحان بعد كل درس', 'أسئلة اختيار من متعدد بتصحيح فوري وشرح لسبب الإجابة الصحيحة.'],
         ['chart', 'متابعة المستوى', 'درجاتك في كل امتحان محفوظة لتعرف موقفك أولًا بأول.'],
         ['shield', 'حماية المحتوى', 'الفيديوهات باسم كل طالب مشترك ولا يمكن تحميلها؛ المحتوى لك أنت فقط.']]
        .map(f => '<div class="feat-card"><span class="feat-icon">' + icon(f[0], 22) + '</span><h3>' + f[1] + '</h3><p>' + f[2] + '</p></div>').join('') +
        '</div></div></section>' +
        '<section class="section"><div class="wrap">' +
        '<h2 class="section-title">الاشتراك في ٣ خطوات</h2>' +
        '<div class="steps">' +
        '<div class="step"><span class="step-num">1</span><h3>اختر الباقة</h3><p>من صفحة الباقات اختر الكورس المناسب لصفك.</p></div>' +
        '<div class="step"><span class="step-num">2</span><h3>راسلنا على واتساب</h3><p>اضغط زر الاشتراك وسنرد عليك بخطوات الدفع وتفعيل حسابك.</p></div>' +
        '<div class="step"><span class="step-num">3</span><h3>استلم كودك وابدأ</h3><p>سجل دخولك بكود التفعيل وابدأ الشرح والامتحانات فورًا.</p></div>' +
        '</div></div></section>' +
        faqSection();
}
function faqSection() {
    const faqs = [
        ['هل أحتاج إلى تطبيق؟', 'لا، المنصة تعمل من المتصفح مباشرة على الموبايل والكمبيوتر بدون تحميل أي تطبيق.'],
        ['كيف أشترك في كورس؟', 'اختر الباقة من صفحة الباقات واضغط زر الاشتراك على واتساب، وسنوافيك بطريقة الدفع وكود التفعيل.'],
        ['هل الفيديوهات محمية؟', 'نعم، كل فيديو يظهر عليه اسم الطالب المشترك ولا يمكن تحميله، حتى يبقى المحتوى لصالح المشتركين فقط.'],
        ['نسيت كود التفعيل، ماذا أفعل؟', 'راسلنا على واتساب من رقمك المسجل وسنعيد إرسال الكود لك.'],
    ];
    return '<section class="section section-alt"><div class="wrap">' +
        '<h2 class="section-title">أسئلة شائعة</h2>' +
        faqs.map(f => '<details class="faq"><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>').join('') +
        '</div></section>';
}

/* ---------- chapters (grade switcher) ---------- */
function viewChapters(gid) {
    if (!gid || !gradeOf(gid)) gid = 'g3';
    const ch = chaptersOf(gid);
    return '<div class="page"><div class="wrap">' +
        '<h1 class="page-title">الفصول الدراسية</h1>' +
        '<p class="page-sub">اختر صفك، ثم الباب لتشاهد دروسه وامتحاناته.</p>' +
        '<div class="switcher">' + GRADES.map(g =>
            '<button class="switch' + (g.id === gid ? ' active' : '') + '" data-go="#/chapters/' + g.id + '">' + g.short + '</button>'
        ).join('') + '</div>' +
        '<div class="row-list">' + ch.map(c => {
            const exs = examsOfChapter(c.id);
            const lecs = lecturesOfChapter(c.id);
            return '<a class="row" href="#/chapter/' + c.id + '">' +
                '<span class="row-num">' + c.order + '</span>' +
                '<div class="row-body"><h3>' + c.title + '</h3>' +
                '<p class="muted">' + (lecs.length ? lecs.length + ' درس مسجل' : 'الدروس تُرفع تباعًا') + ' · ' + exs.length + ' امتحان' + (exs.length > 2 ? 'ات' : '') + '</p></div>' +
                '<span class="row-arrow">←</span></a>';
        }).join('') + '</div>' +
        '</div></div>';
}

/* ---------- single chapter ---------- */
function viewChapter(cid) {
    const c = chapterOf(cid);
    if (!c) return notFound();
    const g = gradeOf(c.grade);
    const lecs = lecturesOfChapter(cid);
    const exs = examsOfChapter(cid);
    return '<div class="page"><div class="wrap">' +
        '<p class="crumb"><a href="#/chapters/' + g.id + '">' + g.title + '</a> / باب ' + c.order + '</p>' +
        '<h1 class="page-title">' + c.title + '</h1>' +
        '<h2 class="block-title">' + icon('play', 18) + ' الدروس</h2>' +
        (lecs.length
            ? '<div class="row-list">' + lecs.map((l, i) =>
                '<a class="row" href="#/watch/' + l.id + '">' +
                '<span class="row-icon">' + icon('play', 18) + '</span>' +
                '<div class="row-body"><h3>' + l.title + '</h3><p class="muted">' + l.detail + ' · ' + l.minutes + ' دقيقة</p></div>' +
                (l.free ? '<span class="tag tag-free">مجاني</span>' : '<span class="tag">' + icon('lock', 12) + '</span>') +
                '</a>').join('') + '</div>'
            : '<div class="empty">' + icon('clock', 20) + ' دروس هذا الباب تُرفع تباعًا. تابعنا على واتساب لمعرفة كل جديد.</div>') +
        '<h2 class="block-title">' + icon('exam', 18) + ' الامتحانات</h2>' +
        '<div class="row-list">' + exs.map(e => {
            const best = getScores()[e.id];
            return '<a class="row" href="#/exam/' + e.id + '">' +
                '<span class="row-icon">' + icon('exam', 18) + '</span>' +
                '<div class="row-body"><h3>' + e.title + '</h3><p class="muted">' + e.questions.length + ' أسئلة · ' + e.minutes + ' دقائق · تصحيح فوري مع الشرح</p></div>' +
                (best ? '<span class="tag tag-score">' + best.score + '/' + best.total + '</span>' : '<span class="tag">ابدأ</span>') +
                '</a>';
        }).join('') + '</div>' +
        '</div></div>';
}

/* ---------- watch (protected player mock) ---------- */
function viewWatch(lid) {
    const l = LECTURES.find(x => x.id === lid);
    if (!l) return notFound();
    const c = chapterOf(l.chapterId);
    const s = getStudent();
    const wmName = s ? s.name : 'طالب زائر';
    return '<div class="page"><div class="wrap">' +
        '<p class="crumb"><a href="#/chapter/' + c.id + '">' + c.title + '</a></p>' +
        '<h1 class="page-title">' + l.title + '</h1>' +
        '<div class="player" id="player" oncontextmenu="return false">' +
        '<div class="player-stage">' +
        '<span class="player-atom">' + ATOM_LOGO + '</span>' +
        '<p>الفيديو يظهر هنا لكل طالب مشترك</p>' +
        '<p class="player-note">المحتوى مُوثَّق باسم الطالب ولا يمكن تحميله أو مشاركته.</p>' +
        '<div class="watermark" id="watermark">' + esc(wmName) + '</div>' +
        '</div>' +
        '<div class="player-bar"><span>' + icon('shield', 14) + ' حماية المحتوى مفعّلة</span><span>' + icon('clock', 14) + ' ' + l.minutes + ' دقيقة</span></div>' +
        '</div>' +
        (s ? '<p class="muted center">مسجل باسم: <strong>' + esc(s.name) + '</strong></p>'
            : '<div class="notice">' + icon('key', 16) + ' سجل دخولك من <a href="#/">الصفحة الرئيسية</a> ليظهر الفيديو باسمك.</div>') +
        '<div class="notice">' + icon('lock', 16) + ' ملاحظة: الحماية على الويب تشمل علامة اسم الطالب ومنع التحميل؛ المنع الكامل لتسجيل الشاشة يحتاج تطبيق موبايل مخصص.</div>' +
        '</div></div>';
}

/* ---------- exams list ---------- */
function viewExams() {
    return '<div class="page"><div class="wrap">' +
        '<h1 class="page-title">كل الامتحانات</h1>' +
        '<p class="page-sub">امتحان بعد كل درس، بتصحيح فوري وشرح للإجابة الصحيحة.</p>' +
        GRADES.map(g => {
            const ids = chaptersOf(g.id).flatMap(c => examsOfChapter(c.id));
            if (!ids.length) return '';
            return '<h2 class="block-title">' + g.title + '</h2><div class="row-list">' + ids.map(e => {
                const best = getScores()[e.id];
                const ch = chapterOf(e.chapterId);
                return '<a class="row" href="#/exam/' + e.id + '">' +
                    '<span class="row-icon">' + icon('exam', 18) + '</span>' +
                    '<div class="row-body"><h3>' + e.title + '</h3><p class="muted">' + ch.title + ' · ' + e.questions.length + ' أسئلة · ' + e.minutes + ' دقائق</p></div>' +
                    (best ? '<span class="tag tag-score">' + best.score + '/' + best.total + '</span>' : '<span class="tag">ابدأ</span>') +
                    '</a>';
            }).join('') + '</div>';
        }).join('') +
        '</div></div>';
}

/* ---------- exam runner ---------- */
function viewExam(eid) {
    const e = examOf(eid);
    if (!e) return notFound();
    if (examSession && examSession.id === eid && examSession.done) return examResult();
    if (!examSession || examSession.id !== eid) {
        const best = getScores()[eid];
        return '<div class="page"><div class="wrap wrap-narrow">' +
            '<h1 class="page-title">' + e.title + '</h1>' +
            '<div class="exam-start card">' +
            '<p>' + icon('exam', 18) + ' ' + e.questions.length + ' أسئلة اختيار من متعدد</p>' +
            '<p>' + icon('clock', 18) + ' الوقت: ' + e.minutes + ' دقائق</p>' +
            '<p>' + icon('check', 18) + ' تصحيح فوري مع شرح سبب الإجابة الصحيحة</p>' +
            (best ? '<p class="best">' + icon('trophy', 16) + ' أفضل درجة لك: ' + best.score + ' من ' + best.total + '</p>' : '') +
            '<button class="btn btn-primary btn-lg" id="startExam">ابدأ الامتحان</button>' +
            '</div></div></div>';
    }
    const sess = examSession;
    const i = sess.index;
    const q = e.questions[i];
    return '<div class="page"><div class="wrap wrap-narrow">' +
        '<div class="exam-head">' +
        '<span class="tag">سؤال ' + (i + 1) + ' من ' + e.questions.length + '</span>' +
        '<span class="tag tag-time">' + icon('clock', 13) + ' <span id="examClock">--:--</span></span>' +
        '</div>' +
        '<div class="progress"><div class="progress-fill" style="width:' + Math.round(i / e.questions.length * 100) + '%"></div></div>' +
        '<div class="q-card"><h2 class="q-text">' + q.q + '</h2>' +
        '<div class="opts">' + q.c.map((c, ci) => {
            let cls = 'opt';
            if (sess.answers[i] === ci) cls += ' picked';
            return '<button class="' + cls + '" data-q="' + i + '" data-opt="' + ci + '"><span class="opt-letter">' + ['أ', 'ب', 'ج', 'د'][ci] + '</span>' + c + '</button>';
        }).join('') + '</div></div>' +
        '<div class="exam-nav">' +
        (i > 0 ? '<button class="btn btn-ghost" id="prevQ">السابق</button>' : '<span></span>') +
        (i < e.questions.length - 1
            ? '<button class="btn btn-primary" id="nextQ">التالي</button>'
            : '<button class="btn btn-primary" id="finishExam">إنهاء وتصحيح</button>') +
        '</div></div></div>';
}
function examResult() {
    const e = examOf(examSession.id);
    let score = 0;
    e.questions.forEach((q, i) => { if (examSession.answers[i] === q.a) score++; });
    saveScore(e.id, score, e.questions.length);
    const pct = Math.round(score / e.questions.length * 100);
    const verdict = pct >= 85 ? 'ممتاز! استمر على هذا المستوى.' : pct >= 50 ? 'جيد، راجع الأخطاء بالأسفل وستتحسن.' : 'لا بأس، أعد مشاهدة الدروس ثم حاول مرة أخرى.';
    return '<div class="page"><div class="wrap wrap-narrow">' +
        '<div class="result card">' +
        '<div class="result-ring" style="--pct:' + pct + '"><span>' + pct + '%</span></div>' +
        '<h2>' + score + ' من ' + e.questions.length + '</h2>' +
        '<p class="muted">' + verdict + '</p>' +
        '<a class="btn btn-ghost" href="#/chapter/' + e.chapterId + '">عودة إلى الباب</a>' +
        '</div>' +
        '<h2 class="block-title">مراجعة الإجابات</h2>' +
        e.questions.map((q, i) => {
            const mine = examSession.answers[i];
            const ok = mine === q.a;
            return '<div class="review card ' + (ok ? 'ok' : 'no') + '">' +
                '<p class="q-text">' + (i + 1) + '. ' + q.q + '</p>' +
                '<p class="rev-line">' + icon(ok ? 'check' : 'help', 14) + ' إجابتك: ' + (mine == null ? 'لم تُجب' : q.c[mine]) + '</p>' +
                (ok ? '' : '<p class="rev-line rev-right">الصحيحة: ' + q.c[q.a] + '</p>') +
                '<p class="rev-why">' + q.why + '</p></div>';
        }).join('') +
        '</div></div>';
}
function startExam(eid) {
    const e = examOf(eid);
    examSession = { id: eid, index: 0, answers: new Array(e.questions.length).fill(null), endsAt: Date.now() + e.minutes * 60000, done: false };
    if (examTimer) clearInterval(examTimer);
    examTimer = setInterval(() => {
        const clock = $('#examClock');
        const left = Math.max(0, examSession.endsAt - Date.now());
        if (clock) {
            const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000);
            clock.textContent = m + ':' + String(s).padStart(2, '0');
        }
        if (left <= 0) { clearInterval(examTimer); examSession.done = true; render(); }
    }, 1000);
    render();
}

/* ---------- packages ---------- */
function viewPackages() {
    return '<div class="page"><div class="wrap">' +
        '<h1 class="page-title">الباقات والاشتراك</h1>' +
        '<p class="page-sub">اختر الباقة المناسبة، وراسلنا على واتساب لاستلام كود التفعيل وبدء المذاكرة.</p>' +
        '<div class="pack-grid">' + PACKS.map(p =>
            '<div class="pack card">' +
            (p.badge ? '<span class="pack-badge">' + p.badge + '</span>' : '') +
            '<h3>' + p.title + '</h3>' +
            '<p class="muted">' + p.detail + '</p>' +
            '<p class="pack-meta">' + icon('play', 14) + ' ' + p.lessons + ' درس مسجل</p>' +
            '<div class="pack-price">' + p.price + '</div>' +
            '<a class="btn ' + (p.free ? 'btn-ghost' : 'btn-wa') + '" href="' + WA_LINK + '?text=' + encodeURIComponent('أريد الاشتراك في ' + p.title) + '" target="_blank" rel="noopener">' +
            (p.free ? 'ابدأ مجانًا عبر واتساب' : icon('wa', 16) + ' اشترك عبر واتساب') + '</a>' +
            '</div>').join('') + '</div>' +
        '<div class="notice">' + icon('key', 16) + ' بعد الاشتراك يصلك كود التفعيل على واتساب لتسجيل الدخول من الصفحة الرئيسية.</div>' +
        '</div></div>';
}

/* ---------- teacher ---------- */
function viewTeacher() {
    return '<div class="page"><div class="wrap wrap-narrow center-wrap">' +
        '<div class="hero-photo small"><img src="assets/metwally.jpg" alt="أ/ متولي الجمل"></div>' +
        '<h1 class="page-title">أ/ متولي الجمل</h1>' +
        '<p class="hero-title">مدرس الفيزياء للثانوية العامة</p>' +
        '<p class="muted lead">هدفنا واحد: أن تفهم الفيزياء لا أن تحفظها. شرح مبسط من الأساس، وتدريب مستمر على أفكار الامتحانات، ومتابعة شخصية لكل طالب حتى يوم الامتحان.</p>' +
        '<a class="btn btn-wa btn-lg" href="' + WA_LINK + '" target="_blank" rel="noopener">' + icon('wa', 20) + ' تواصل: <span dir="ltr">' + WA + '</span></a>' +
        '<div class="feat-grid" style="margin-top:26px">' +
        '<div class="feat-card"><span class="feat-icon">' + icon('cap', 22) + '</span><h3>خبرة بالمنهج</h3><p>شرح مرتب بترتيب كتاب الوزارة الجديد لكل صف.</p></div>' +
        '<div class="feat-card"><span class="feat-icon">' + icon('exam', 22) + '</span><h3>تدريب مستمر</h3><p>امتحانات بعد كل درس وحل امتحانات السنوات السابقة.</p></div>' +
        '<div class="feat-card"><span class="feat-icon">' + icon('phone', 22) + '</span><h3>متابعة شخصية</h3><p>الرد على استفسارات الطلاب ومتابعة مستواهم أولًا بأول.</p></div>' +
        '</div></div></div>';
}

function notFound() {
    return '<div class="page"><div class="wrap center-wrap"><div class="empty" style="margin-top:60px">' + icon('help', 22) +
        ' الصفحة غير موجودة. <a href="#/">عودة للرئيسية</a></div></div></div>';
}

/* ---------- router ---------- */
function render() {
    const h = navHash();
    let active = '#/', body;
    if (h === '#/' || h === '#') { body = viewLanding(); }
    else if (h.startsWith('#/chapters')) { active = '#/chapters'; body = viewChapters(h.split('/')[2]); }
    else if (h.startsWith('#/chapter/')) { body = viewChapter(h.split('/')[2]); }
    else if (h.startsWith('#/watch/')) { body = viewWatch(h.split('/')[2]); }
    else if (h === '#/exams') { active = '#/exams'; body = viewExams(); }
    else if (h.startsWith('#/exam/')) { active = '#/exams'; body = viewExam(h.split('/')[2]); }
    else if (h === '#/packages') { active = '#/packages'; body = viewPackages(); }
    else if (h === '#/teacher') { active = '#/teacher'; body = viewTeacher(); }
    else { body = notFound(); }
    $('#app').innerHTML = topbar(active) + body + footer() + waFloat();
    window.scrollTo(0, 0);
    bind();
}

function bind() {
    document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', () => go(el.dataset.go)));
    const lb = $('#loginBtn');
    if (lb) lb.addEventListener('click', () => {
        const name = $('#loginName').value.trim();
        const code = $('#loginCode').value.trim();
        if (name.length >= 2 && code === DEMO_CODE) { setStudent({ name }); render(); }
        else { $('#loginErr').hidden = false; }
    });
    const se = $('#startExam');
    if (se) se.addEventListener('click', () => startExam(navHash().split('/')[2]));
    document.querySelectorAll('.opt').forEach(el => el.addEventListener('click', () => {
        examSession.answers[+el.dataset.q] = +el.dataset.opt;
        document.querySelectorAll('.opt').forEach(o => o.classList.remove('picked'));
        el.classList.add('picked');
    }));
    const nq = $('#nextQ'); if (nq) nq.addEventListener('click', () => { examSession.index++; render(); });
    const pq = $('#prevQ'); if (pq) pq.addEventListener('click', () => { examSession.index--; render(); });
    const fq = $('#finishExam'); if (fq) fq.addEventListener('click', () => { examSession.done = true; if (examTimer) clearInterval(examTimer); render(); });
    // moving watermark
    const wm = $('#watermark');
    if (wm) {
        let x = 10, y = 15, dx = 1, dy = 1;
        setInterval(() => {
            const stage = wm.parentElement;
            if (!stage) return;
            const maxX = stage.clientWidth - wm.clientWidth - 10;
            const maxY = stage.clientHeight - wm.clientHeight - 10;
            x += dx * 2; y += dy * 1.4;
            if (x <= 8 || x >= maxX) dx = -dx;
            if (y <= 8 || y >= maxY) dy = -dy;
            wm.style.left = Math.max(8, Math.min(x, maxX)) + 'px';
            wm.style.top = Math.max(8, Math.min(y, maxY)) + 'px';
        }, 120);
    }
}

window.addEventListener('hashchange', () => { if (examTimer) { clearInterval(examTimer); examTimer = null; } render(); });
render();
