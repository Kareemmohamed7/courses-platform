import reactImg from '@/assets/img/course-react.jpg'
import javascriptImg from '@/assets/img/course-javascript.jpg'
import typescriptImg from '@/assets/img/course-typescript.jpg'
import nodeImg from '@/assets/img/course-node.jpg'
import pythonImg from '@/assets/img/course-python.jpg'
import htmlcssImg from '@/assets/img/course-htmlcss.jpg'
import gitImg from '@/assets/img/course-git.jpg'
import uiuxImg from '@/assets/img/course-uiux.jpg'
import figmaImg from '@/assets/img/course-figma.jpg'
import graphicImg from '@/assets/img/course-graphic-design.jpg'
import videoImg from '@/assets/img/course-video-editing.jpg'
import afterEffectsImg from '@/assets/img/course-aftereffects.jpg'
import heroImg from '@/assets/img/hero-learning.jpg'
import designerImg from '@/assets/img/scene-designer.jpg'
import studentImg from '@/assets/img/scene-student.jpg'
import person1 from '@/assets/img/person-1.jpg'
import person2 from '@/assets/img/person-2.jpg'
import person3 from '@/assets/img/person-3.jpg'
import person4 from '@/assets/img/person-4.jpg'
import person5 from '@/assets/img/person-5.jpg'
import person6 from '@/assets/img/person-6.jpg'
import person7 from '@/assets/img/person-7.jpg'

export const images = { hero: heroImg, designer: designerImg, student: studentImg }

export const courseImages = [
  { id: 'react', label: 'كود React', src: reactImg },
  { id: 'javascript', label: 'كود JavaScript', src: javascriptImg },
  { id: 'typescript', label: 'كود TypeScript', src: typescriptImg },
  { id: 'node', label: 'سيرفرات Node', src: nodeImg },
  { id: 'python', label: 'كتاب بايثون', src: pythonImg },
  { id: 'htmlcss', label: 'شاشات تطوير', src: htmlcssImg },
  { id: 'git', label: 'كود على شاشة', src: gitImg },
  { id: 'uiux', label: 'Wireframes', src: uiuxImg },
  { id: 'figma', label: 'تصميم واجهات', src: figmaImg },
  { id: 'graphic', label: 'مكتب تصميم', src: graphicImg },
  { id: 'video', label: 'مونتاج فيديو', src: videoImg },
  { id: 'aftereffects', label: 'موشن جرافيك', src: afterEffectsImg },
]

export const categories = [
  {
    id: 'programming',
    label: 'برمجة',
    icon: 'code',
    description: 'من أول سطر كود لحد بناء تطبيق كامل، بمشاريع عملية على كل خطوة.',
  },
  {
    id: 'design',
    label: 'تصميم',
    icon: 'palette',
    description: 'تصميم واجهات وهوية بصرية بأدوات الشغل الحقيقية زي Figma.',
  },
  {
    id: 'editing',
    label: 'مونتاج',
    icon: 'film',
    description: 'قص ومونتاج وموشن جرافيك يخلي الفيديو بتاعك يبان احترافي.',
  },
]

export const instructors = [
  {
    id: 'ahmed',
    name: 'أحمد سامي',
    title: 'مهندس واجهات أمامية',
    bio: 'بيشتغل على واجهات React و TypeScript من 7 سنين، ودرّب أكتر من 2,000 مطور على بناء مشاريع حقيقية.',
    image: person1,
    courses: 4,
    students: 2400,
    rating: 4.9,
  },
  {
    id: 'mona',
    name: 'منى عبد الله',
    title: 'مصممة منتجات رقمية',
    bio: 'مصممة UI/UX اشتغلت على منتجات SaaS وموبايل، وبتهتم إن التصميم يتحلّ مشكلة المستخدم مش الشكل بس.',
    image: person2,
    courses: 4,
    students: 1850,
    rating: 4.8,
  },
  {
    id: 'karim',
    name: 'كريم فؤاد',
    title: 'مونتير وموشن ديزاينر',
    bio: 'منتج محتوى ومونتير فيديو لعلامات تجارية، متخصص في المونتاج السريع والموشن جرافيك.',
    image: person3,
    courses: 3,
    students: 1320,
    rating: 4.7,
  },
]

const lesson = (id, title, minutes) => ({ id, title, minutes, video: '' })

export const seedCourses = [
  {
    id: 'react',
    title: 'React من الصفر للاحتراف',
    tagline: 'ابنِ تطبيقات واجهة حقيقية بـ React 19 و Hooks',
    category: 'programming',
    level: 'متوسط',
    price: 599,
    oldPrice: 899,
    rating: 4.9,
    reviews: 412,
    students: 1840,
    image: reactImg,
    instructorId: 'ahmed',
    featured: true,
    published: true,
    description:
      'كورس عملي بيبدأ من أساسيات React ويوصلك لبناء تطبيق كامل بمكونات قابلة لإعادة الاستخدام، إدارة حالة، Routing، وربط مع API. كل وحدة فيها تمرين ومشروع صغير، وفي الآخر تبني مشروع تخرج كامل.',
    outcomes: [
      'تفهم JSX والمكونات والـ Props من الأساس',
      'تستخدم Hooks في إدارة الحالة والآثار الجانبية',
      'تبني تطبيق متعدد الصفحات بـ React Router',
      'تتعامل مع APIs وتدير حالات التحميل والأخطاء',
      'تنظّم المشروع في مكونات صغيرة قابلة للاختبار',
      'تنشر المشروع على استضافة ثابتة',
    ],
    requirements: ['معرفة أساسيات HTML و CSS', 'مستوى مبدئي في JavaScript'],
    lessons: [
      lesson('react-1', 'إيه هي React وليه بنستخدمها', 14),
      lesson('react-2', 'إعداد المشروع بـ Vite', 18),
      lesson('react-3', 'JSX والمكونات والـ Props', 22),
      lesson('react-4', 'الحالة useState وأحداث المستخدم', 25),
      lesson('react-5', 'useEffect وجلب البيانات', 24),
      lesson('react-6', 'النماذج والتحقق من المدخلات', 19),
      lesson('react-7', 'React Router والصفحات', 21),
      lesson('react-8', 'إدارة الحالة بـ Context', 23),
      lesson('react-9', 'مشروع التخرج: تطبيق كامل', 38),
    ],
  },
  {
    id: 'javascript',
    title: 'JavaScript من الأساسيات للمشاريع',
    tagline: 'أساس متين في اللغة يخلي أي إطار عمل سهل',
    category: 'programming',
    level: 'مبتدئ',
    price: 449,
    oldPrice: 649,
    rating: 4.8,
    reviews: 356,
    students: 2210,
    image: javascriptImg,
    instructorId: 'ahmed',
    featured: true,
    published: true,
    description:
      'الكورس اللي بتبني عليه كل حاجة بعد كده. شرح واضح للغة JavaScript من المتغيرات للدوال غير المتزامنة، مع تمارين بعد كل درس ومشاريع صغيرة تطبق فيها اللي اتعلمته.',
    outcomes: [
      'تكتب كود JavaScript واضح وسهل الصيانة',
      'تفهم المصفوفات والكائنات والتفكيك',
      'تتعامل مع الـ DOM والأحداث',
      'تفهم async/await و Fetch',
      'تستخدم أدوات المتصفح في اكتشاف الأخطاء',
    ],
    requirements: ['معرفة بسيطة بـ HTML'],
    lessons: [
      lesson('js-1', 'مقدمة وإعداد بيئة العمل', 12),
      lesson('js-2', 'المتغيرات وأنواع البيانات', 20),
      lesson('js-3', 'الدوال والـ Scope', 24),
      lesson('js-4', 'المصفوفات والكائنات', 26),
      lesson('js-5', 'التعامل مع الـ DOM', 22),
      lesson('js-6', 'الأحداث والنماذج', 18),
      lesson('js-7', 'async/await و Fetch', 27),
      lesson('js-8', 'مشروع: تطبيق قائمة مهام', 32),
    ],
  },
  {
    id: 'typescript',
    title: 'TypeScript للمشاريع الكبيرة',
    tagline: 'كود أقل أخطاء وأنواع واضحة من أول يوم',
    category: 'programming',
    level: 'متقدم',
    price: 399,
    oldPrice: 0,
    rating: 4.7,
    reviews: 168,
    students: 940,
    image: typescriptImg,
    instructorId: 'ahmed',
    featured: false,
    published: true,
    description:
      'لو المشروع كبر وبدأت الأخطاء تظهر في وقت التشغيل، فـ TypeScript هو الحل. الكورس بيغطي الأنواع الأساسية والمتقدمة، Generics، وتكامل TypeScript مع React.',
    outcomes: [
      'تعرّف الأنواع والواجهات بشكل صح',
      'تستخدم Generics من غير تعقيد',
      'تضيّق الأنواع وتتعامل مع Union Types',
      'تكتب مكونات React معرّفة الأنواع',
      'تنظّم إعدادات tsconfig للمشروع',
    ],
    requirements: ['خبرة عملية بـ JavaScript', 'معرفة أساسية بـ React'],
    lessons: [
      lesson('ts-1', 'ليه TypeScript أصلاً', 15),
      lesson('ts-2', 'الأنواع الأساسية والاستنتاج', 21),
      lesson('ts-3', 'Interfaces و Type Aliases', 23),
      lesson('ts-4', 'Generics خطوة بخطوة', 26),
      lesson('ts-5', 'Union و Narrowing', 22),
      lesson('ts-6', 'TypeScript مع React', 28),
      lesson('ts-7', 'إعدادات المشروع وملف tsconfig', 17),
    ],
  },
  {
    id: 'node',
    title: 'Node.js وبناء الـ APIs',
    tagline: 'من أول Route لحد API منشور ومحمي',
    category: 'programming',
    level: 'متوسط',
    price: 549,
    oldPrice: 749,
    rating: 4.8,
    reviews: 241,
    students: 1130,
    image: nodeImg,
    instructorId: 'ahmed',
    featured: true,
    published: true,
    description:
      'كورس الباك إند العملي: تبدأ بـ Node.js و Express، وتوصل لبناء API كامل بقاعدة بيانات ومصادقة، مع اختبار الـ endpoints وتوثيقها.',
    outcomes: [
      'تفهم event loop ووحدات Node',
      'تبني REST API بـ Express',
      'تربط قاعدة بيانات وتكتب استعلامات',
      'تضيف تسجيل دخول وتوكنات JWT',
      'تتعامل مع الأخطاء وتسجّل الطلبات',
    ],
    requirements: ['JavaScript جيدة', 'معرفة أساسية بالـ HTTP'],
    lessons: [
      lesson('node-1', 'مقدمة Node.js و event loop', 18),
      lesson('node-2', 'الوحدات و npm', 16),
      lesson('node-3', 'أول سيرفر بـ Express', 24),
      lesson('node-4', 'التوجيه والـ Middleware', 26),
      lesson('node-5', 'قاعدة البيانات والاستعلامات', 30),
      lesson('node-6', 'المصادقة و JWT', 28),
      lesson('node-7', 'معالجة الأخطاء والتسجيل', 20),
      lesson('node-8', 'اختبار وتوثيق الـ API', 25),
    ],
  },
  {
    id: 'python',
    title: 'بايثون للمبتدئين',
    tagline: 'أول لغة برمجة بأسلوب سهل وعملي',
    category: 'programming',
    level: 'مبتدئ',
    price: 349,
    oldPrice: 499,
    rating: 4.7,
    reviews: 289,
    students: 1960,
    image: pythonImg,
    instructorId: 'ahmed',
    featured: false,
    published: true,
    description:
      'لو أول مرة تكتب كود، الكورس ده معمول لك. شرح بسيط لأساسيات بايثون مع تمارين قصيرة بعد كل درس، وفي النهاية تبني أداتين صغيرتين تستخدمهم فعلاً.',
    outcomes: [
      'تثبت بايثون وتشتغل ببيئة افتراضية',
      'تستخدم الشروط والحلقات والدوال',
      'تتعامل مع الملفات والمكتبات',
      'تفهم أساسيات الكائنات',
      'تبني سكربت أتمتة بسيط',
    ],
    requirements: ['مفيش خبرة برمجية مطلوبة'],
    lessons: [
      lesson('py-1', 'التثبيت وأول برنامج', 12),
      lesson('py-2', 'المتغيرات والمدخلات', 18),
      lesson('py-3', 'الشروط والحلقات', 22),
      lesson('py-4', 'الدوال والوحدات', 20),
      lesson('py-5', 'القوائم والقواميس', 24),
      lesson('py-6', 'الملفات والمكتبات', 19),
      lesson('py-7', 'مقدمة في OOP', 26),
      lesson('py-8', 'مشروع: سكربت أتمتة', 28),
    ],
  },
  {
    id: 'htmlcss',
    title: 'HTML و CSS: بناء الواجهات',
    tagline: 'الصفحة اللي بتشوفها في المتصفح، من أول وسم',
    category: 'programming',
    level: 'مبتدئ',
    price: 299,
    oldPrice: 399,
    rating: 4.8,
    reviews: 334,
    students: 2480,
    image: htmlcssImg,
    instructorId: 'ahmed',
    featured: false,
    published: true,
    description:
      'أساس الويب كله. الكورس بيشرح HTML الدلالي و CSS الحديث: Flexbox و Grid، التصميم المتجاوب، والحركات البسيطة، مع مشروع صفحة هبوط كاملة.',
    outcomes: [
      'تكتب HTML دلالي وسهل الوصول',
      'تستخدم Flexbox و Grid بثقة',
      'تعمل تصميم متجاوب لكل المقاسات',
      'تستخدم المتغيرات في CSS وتنظّم الملفات',
      'تبني صفحة هبوط كاملة من الصفر',
    ],
    requirements: ['مفيش خبرة سابقة'],
    lessons: [
      lesson('html-1', 'إزاي المتصفح بيقرأ الصفحة', 11),
      lesson('html-2', 'وسوم HTML المهمة', 19),
      lesson('html-3', 'النماذج والجداول', 17),
      lesson('html-4', 'مقدمة CSS والانتقاء', 21),
      lesson('html-5', 'Flexbox بالتفصيل', 25),
      lesson('html-6', 'Grid والتصميم المتجاوب', 27),
      lesson('html-7', 'مشروع: صفحة هبوط', 34),
    ],
  },
  {
    id: 'git',
    title: 'Git و GitHub خطوة بخطوة',
    tagline: 'احفظ شغلك، اشتغل بفروع، وشارك مشاريعك',
    category: 'programming',
    level: 'مبتدئ',
    price: 149,
    oldPrice: 249,
    rating: 4.6,
    reviews: 198,
    students: 1520,
    image: gitImg,
    instructorId: 'ahmed',
    featured: false,
    published: true,
    description:
      'الكورس القصير اللي بيوفر عليك ساعات ضايعة: تتعلم Git من أول commit، الفروع والدمج، وحل التعارضات، وتشتغل مع GitHub في مشاريع جماعية.',
    outcomes: [
      'تعمل commits واضحة ومنظمة',
      'تشتغل بفروع وتدمجها بأمان',
      'تحل التعارضات من غير قلق',
      'ترفع مشروعك على GitHub',
      'تتعامل مع Pull Requests والمراجعات',
    ],
    requirements: ['معرفة أساسية بالطرفية (Terminal)'],
    lessons: [
      lesson('git-1', 'ليه محتاج Git', 10),
      lesson('git-2', 'أول مستودع وأول commit', 16),
      lesson('git-3', 'الفروع والدمج', 22),
      lesson('git-4', 'حل التعارضات', 20),
      lesson('git-5', 'GitHub و Pull Requests', 24),
      lesson('git-6', 'روتين شغل يومي نظيف', 15),
    ],
  },
  {
    id: 'uiux',
    title: 'تصميم UI/UX من الفكرة للنموذج',
    tagline: 'تصميم بيحل مشكلة، مش بس بيبان حلو',
    category: 'design',
    level: 'متوسط',
    price: 499,
    oldPrice: 699,
    rating: 4.9,
    reviews: 276,
    students: 1240,
    image: uiuxImg,
    instructorId: 'mona',
    featured: true,
    published: true,
    description:
      'الكورس بياخدك في رحلة التصميم كاملة: فهم المستخدم، رسم الـ Wireframes، بناء نظام تصميم، وتجربة النموذج التفاعلي مع اختبار قابلية الاستخدام.',
    outcomes: [
      'تعمل بحث مستخدم وتحوّله لقرارات تصميم',
      'ترسم Wireframes واضحة قبل الشكل النهائي',
      'تبني Design System متسق',
      'تصمم رحلة مستخدم من أول شاشة للنهاية',
      'تختبر التصميم وتعدّل على أساس الملاحظات',
    ],
    requirements: ['مفيش خبرة سابقة في التصميم'],
    lessons: [
      lesson('ux-1', 'الفرق بين UI و UX', 13),
      lesson('ux-2', 'فهم المستخدم والمشكلة', 21),
      lesson('ux-3', 'Wireframes و Information Architecture', 25),
      lesson('ux-4', 'نظام التصميم والألوان والخطوط', 27),
      lesson('ux-5', 'النموذج التفاعلي', 23),
      lesson('ux-6', 'اختبار قابلية الاستخدام', 19),
      lesson('ux-7', 'مشروع: تطبيق كامل من الصفر', 40),
    ],
  },
  {
    id: 'figma',
    title: 'Figma: تصميم واجهات احترافية',
    tagline: 'الأداة اللي بتشتغل بيها فرق المنتجات',
    category: 'design',
    level: 'مبتدئ',
    price: 349,
    oldPrice: 0,
    rating: 4.7,
    reviews: 205,
    students: 1610,
    image: figmaImg,
    instructorId: 'mona',
    featured: false,
    published: true,
    description:
      'من أول فريم لحد تسليم التصميم للمطور. الكورس بيغطي الأدوات الأساسية في Figma، المكونات والـ Variants، والـ Auto Layout اللي بيوفر وقت كبير.',
    outcomes: [
      'تشتغل بثقة على واجهة Figma',
      'تستخدم Auto Layout في كل تصميم',
      'تبني Components و Variants',
      'تعمل Prototype تفاعلي',
      'تسلّم التصميم للمطور بشكل منظم',
    ],
    requirements: ['مفيش خبرة سابقة'],
    lessons: [
      lesson('fig-1', 'جولة في واجهة Figma', 14),
      lesson('fig-2', 'الفريمز والشبكات', 18),
      lesson('fig-3', 'Auto Layout خطوة بخطوة', 26),
      lesson('fig-4', 'المكونات والـ Variants', 24),
      lesson('fig-5', 'الـ Prototype والتفاعل', 20),
      lesson('fig-6', 'التسليم للمطور', 16),
    ],
  },
  {
    id: 'graphic',
    title: 'أساسيات التصميم الجرافيكي',
    tagline: 'ألوان وخطوط وتكوين بيبني هوية بصرية',
    category: 'design',
    level: 'مبتدئ',
    price: 399,
    oldPrice: 549,
    rating: 4.6,
    reviews: 174,
    students: 1080,
    image: graphicImg,
    instructorId: 'mona',
    featured: false,
    published: true,
    description:
      'قبل أي برنامج، لازم تفهم قواعد التصميم. الكورس بيشرح نظرية الألوان، التايبوغرافي، التكوين، وبناء هوية بصرية بسيطة ومتسقة.',
    outcomes: [
      'تختار ألوان متناسقة وتفهم التباين',
      'تستخدم الخطوط صح في التصميم العربي',
      'تعمل تكوين متوازن للبوسترات',
      'تبني هوية بصرية بسيطة لعلامة',
      'تجهّز ملفات طباعة ورقمية صح',
    ],
    requirements: ['مفيش خبرة سابقة'],
    lessons: [
      lesson('gr-1', 'مبادئ التصميم الستة', 15),
      lesson('gr-2', 'نظرية الألوان عمليًا', 22),
      lesson('gr-3', 'التايبوغرافي العربي', 24),
      lesson('gr-4', 'التكوين والتوازن', 20),
      lesson('gr-5', 'الهوية البصرية', 26),
      lesson('gr-6', 'مشروع: هوية لعلامة صغيرة', 32),
    ],
  },
  {
    id: 'video',
    title: 'مونتاج الفيديو للسوشيال ميديا',
    tagline: 'فيديو يمسك المتابع من أول ثانية',
    category: 'editing',
    level: 'متوسط',
    price: 449,
    oldPrice: 599,
    rating: 4.8,
    reviews: 231,
    students: 1390,
    image: videoImg,
    instructorId: 'karim',
    featured: true,
    published: true,
    description:
      'كورس عملي في المونتاج: ترتيب المشاهد، الإيقاع، الصوت، الترجمة، والتصدير للإعدادات الصح لكل منصة. كل درس بينتهي بتمرين على مادة حقيقية.',
    outcomes: [
      'تنظّم المشاهد وتبني إيقاع مشدود',
      'تصلّح الصوت وتضيف موسيقى مناسبة',
      'تعمل ترجمة وتايتلات واضحة',
      'تصدّر الفيديو بإعدادات كل منصة',
      'تشتغل بسرعة على فيديوهات قصيرة',
    ],
    requirements: ['جهاز يقدر يشغل برنامج مونتاج'],
    lessons: [
      lesson('vid-1', 'اختيار البرنامج وإعداد المشروع', 14),
      lesson('vid-2', 'القص وترتيب المشاهد', 24),
      lesson('vid-3', 'الإيقاع والمؤثرات الانتقالية', 22),
      lesson('vid-4', 'الصوت والموسيقى', 20),
      lesson('vid-5', 'الترجمة والتايتلات', 18),
      lesson('vid-6', 'التصدير لكل منصة', 16),
      lesson('vid-7', 'مشروع: فيديو كامل', 35),
    ],
  },
  {
    id: 'aftereffects',
    title: 'After Effects: موشن جرافيك',
    tagline: 'حركة ونصوص متحركة بمستوى احترافي',
    category: 'editing',
    level: 'متقدم',
    price: 549,
    oldPrice: 799,
    rating: 4.7,
    reviews: 152,
    students: 780,
    image: afterEffectsImg,
    instructorId: 'karim',
    featured: false,
    published: true,
    description:
      'لما المونتاج العادي مبقاش كفاية. تتعلم الكيرفات والـ Expressions، تحريك النصوص والشعارات، وبناء قوالب موشن جرافيك تقدر تعيد استخدامها.',
    outcomes: [
      'تفهم الكيرفات وتتحكم في سرعة الحركة',
      'تعمل Motion Graphics للنصوص والشعارات',
      'تستخدم Expressions في الأتمتة',
      'تبني قوالب قابلة لإعادة الاستخدام',
      'تصدّر بحجم مناسب للمنصات',
    ],
    requirements: ['خبرة أساسية في المونتاج', 'جهاز يشغل After Effects'],
    lessons: [
      lesson('ae-1', 'واجهة After Effects والمشروع', 18),
      lesson('ae-2', 'الكيرفات والحركة الناعمة', 26),
      lesson('ae-3', 'تحريك النصوص', 24),
      lesson('ae-4', 'تحريك الشعارات', 28),
      lesson('ae-5', 'Expressions مفيدة', 22),
      lesson('ae-6', 'قوالب قابلة لإعادة الاستخدام', 25),
      lesson('ae-7', 'مشروع: إنترو كامل', 36),
    ],
  },
]

export const testimonials = [
  {
    id: 't1',
    name: 'سارة محمود',
    role: 'طالبة هندسة',
    image: person4,
    rating: 5,
    quote:
      'أول مرة أحس إن الشرح موجه لمبتدئ فعلاً. خطوة بخطوة، وكل درس فيه تمرين صغير يثبت المعلومة.',
  },
  {
    id: 't2',
    name: 'يوسف عادل',
    role: 'مطور واجهات',
    image: person5,
    rating: 5,
    quote:
      'كنت بستخدم React من غير ما أفهم ليه. الكورس رتّب ليّ الأفكار، ومشروع التخرج بقى أول حاجة في البورتفوليو بتاعي.',
  },
  {
    id: 't3',
    name: 'نهى إبراهيم',
    role: 'مصممة جرافيك',
    image: person6,
    rating: 4,
    quote:
      'جزء الـ Auto Layout وفّر عليّ وقت كبير في الشغل اليومي، والتسليم للمطور بقى أسهل بكتير.',
  },
  {
    id: 't4',
    name: 'محمود حسن',
    role: 'صانع محتوى',
    image: person7,
    rating: 5,
    quote:
      'المونتاج بقى أسرع عندي بشكل واضح، خصوصًا بعد دروس الإيقاع والتصدير لكل منصة.',
  },
]

export const faqs = [
  {
    id: 'faq-1',
    q: 'الكورس بيتفتح لمدة قد إيه؟',
    a: 'الاشتراك بيفتح لك كل دروس الكورس بشكل دائم على حسابك، وتقدر ترجع لأي درس في أي وقت من صفحة «كورساتي».',
  },
  {
    id: 'faq-2',
    q: 'أنا مبتدئ خالص، أبدأ بكورس إيه؟',
    a: 'ابدأ بكورس «HTML و CSS» لو هدفك واجهات، أو «بايثون للمبتدئين» لو أول مرة تكتب كود. الاتنين مابيفترضوش أي خبرة سابقة.',
  },
  {
    id: 'faq-3',
    q: 'في شهادة بعد ما أخلص الكورس؟',
    a: 'أيوه. لما توصل 100% في دروس الكورس بتظهر لك شهادة إتمام جوه حسابك فيها اسمك واسم الكورس.',
  },
  {
    id: 'faq-4',
    q: 'الدفع إزاي؟',
    a: 'النسخة الحالية من الموقع للعرض: الاشتراك بيتسجل في حسابك على المتصفح من غير أي عملية دفع حقيقية، ومفيش بيانات بطاقات بتتخزن.',
  },
  {
    id: 'faq-5',
    q: 'أقدر أتابع من الموبايل؟',
    a: 'أيوه، المنصة متجاوبة بالكامل وبتشتغل على الموبايل والتابلت بنفس التجربة.',
  },
  {
    id: 'faq-6',
    q: 'لو وقفت في نص الكورس؟',
    a: 'تقدّمك بيتحفظ تلقائيًا في حسابك، وترجع تكمّل من نفس الدرس اللي وقفت عنده.',
  },
]

export const getInstructor = (id) => instructors.find((item) => item.id === id)

export const totalLessons = (course) => (course?.lessons?.length ?? 0)

export const totalMinutes = (course) =>
  (course?.lessons ?? []).reduce((sum, item) => sum + (Number(item.minutes) || 0), 0)

export const courseStats = (courses) => {
  const list = courses ?? []
  const students = list.reduce((sum, item) => sum + (Number(item.students) || 0), 0)
  const minutes = list.reduce((sum, item) => sum + totalMinutes(item), 0)
  const rating =
    list.length > 0
      ? list.reduce((sum, item) => sum + (Number(item.rating) || 0), 0) / list.length
      : 0
  return { courses: list.length, students, hours: Math.round(minutes / 60), rating }
}
