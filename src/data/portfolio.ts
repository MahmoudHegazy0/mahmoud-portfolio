import yummyImg from '../assets/yummy.jpg';
import reactSpaImg from '../assets/react-spa.jpg';
import bookmarkImg from '../assets/bookmark.jpg';
import authUiImg from '../assets/auth-ui.jpg';

export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';
export type ProjectCategory = 'all' | 'react' | 'api' | 'javascript';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  description: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  tech: string[];
  year: string;
  image: string;
  repoUrl: string;
  liveUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  company: LocalizedText;
  period: LocalizedText;
  location?: LocalizedText;
  type: 'work' | 'training' | 'education';
  current?: boolean;
  bullets: {
    en: string[];
    ar: string[];
  };
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  icon: 'code' | 'layers' | 'server' | 'users';
  items: string[];
}

export interface CertItem {
  title: LocalizedText;
  issuer: LocalizedText;
  badge?: LocalizedText;
}

/**
 * ============================================================
 *  QUICK EDIT CONFIG — ملف البيانات الرئيسي للموقع
 *  - لتحديث اسم شركة العمل الحالية أو المهام: عدّل أول عنصر
 *    في قائمة `experience` بالأسفل.
 * ============================================================
 */
export const PROFILE = {
  monogram: 'MH',
  /** Optional background image for the Hero section (e.g. import heroBg from '../assets/hero-bg.jpg'). */
  heroBgUrl: '',
  name: {
    en: 'Mahmoud Hegazy',
    ar: 'محمود حجازي',
  },
  firstName: {
    en: 'Mahmoud',
    ar: 'محمود',
  },
  lastName: {
    en: 'Hegazy',
    ar: 'حجازي',
  },
  headlineRole: {
    en: 'IT Specialist · Computer Science Graduate',
    ar: 'أخصائي تقنية معلومات (IT) · خريج علوم الحاسب',
  },
  typedNames: {
    en: ['Mahmoud Hegazy'],
    ar: ['محمود حجازي'],
  },
  typedRoles: {
    en: [
      'IT Specialist',
      'Technical support',
      'Computer Science graduate',
      'Systems and operations',
    ],
    ar: [
      'أخصائي تقنية معلومات (IT)',
      'أخصائي إدارة الأنظمة والبنية التحتية',
      'خريج علوم الحاسب',
      'أخصائي تشغيل الأنظمة ومعالجة التحديات التقنية',
    ],
  },
  availability: {
    en: 'Working in IT now. Open to connect.',
    ar: 'أعمل حالياً في مجال تقنية المعلومات · متاح للتواصل المهني',
  },
  tagline: {
    en: 'Computer Science graduate working in IT operations and support. I troubleshoot in a fixed order, keep systems documented, and explain things in plain language.',
    ar: 'خريج علوم الحاسب، أركز على إدارة عمليات تقنية المعلومات وتشغيل الأنظمة، وأجمع بين المنهجية الدقيقة في حل المشكلات التقنية، والفهم المتكامل للبنية التحتية، ومهارات التواصل المهني الواضح.',
  },
  location: {
    en: 'Ain Shams, Cairo, Egypt',
    ar: 'عين شمس، القاهرة، مصر',
  },
  shortLocation: {
    en: 'Ain Shams, Cairo',
    ar: 'عين شمس، القاهرة',
  },
  email: 'Mahmoudhegazy1090@gmail.com',
  phoneDisplay: '+20 109 014 7084',
  phoneRaw: '01090147084',
  whatsappUrl: 'https://wa.me/201090147084',
  githubUrl: 'https://github.com/MahmoudHegazy0',
  linkedinUrl: 'https://www.linkedin.com/in/mahmoud-hegazy-7a400122b',
  summaryRows: [
    {
      label: { en: 'Current Role', ar: 'المسمى الحالي' },
      value: { en: 'IT Specialist', ar: 'أخصائي تقنية معلومات (IT)' },
    },
    {
      label: { en: 'Education', ar: 'المؤهل العلمي' },
      value: { en: 'B.Sc. Computer Science (2024)', ar: 'بكالوريوس علوم الحاسب (2024)' },
    },
    {
      label: { en: 'Institution', ar: 'الجامعة' },
      value: { en: 'Thebes Academy, Cairo', ar: 'أكاديمية طيبة، القاهرة' },
    },
    {
      label: { en: 'Core Focus', ar: 'مجال التركيز' },
      value: { en: 'IT operations and technical support', ar: 'تشغيل الأنظمة وإدارة بيئة العمل (IT Operations)' },
    },
    {
      label: { en: 'Languages', ar: 'اللغات' },
      value: { en: 'Arabic (native), English (advanced)', ar: 'العربية (اللغة الأم) · الإنجليزية (متقدم)' },
    },
  ],
  stats: [
    {
      value: '2024',
      label: { en: 'B.Sc. Computer Science', ar: 'بكالوريوس علوم الحاسب' },
    },
    {
      value: '2 Yr',
      label: { en: 'Technical instruction', ar: 'خبرة في التدريب التقني' },
    },
    {
      value: '1 Yr',
      label: { en: 'Route intensive diploma', ar: 'برنامج تدريبي مكثف — Route' },
    },
    {
      value: '4',
      label: { en: 'GitHub projects', ar: 'مشاريع تقنية منشورة' },
    },
  ],
  about: {
    lead: {
      en: 'I do IT support, and I studied computer science, so I know what is happening under the software.',
      ar: 'أخصائي تقنية معلومات أجمع بين إدارة الأنظمة وتشغيلها وفهم البرمجيات من الجذور.',
    },
    paragraphs: {
      en: [
        'When something breaks, I check one layer at a time: the hardware, the Windows Server services, the network, then the software. Once I find the cause, I fix it properly so the same problem does not come back next week.',
        'Day to day that means Active Directory, DNS, DHCP and user permissions on Windows Server, plus TCP/IP and LAN/Wi-Fi problems. The CS background helps me talk to developers, and my notes are written for whoever reads them next.',
      ],
      ar: [
        'أتعامل مع التحديات التقنية بشكل عملي ومنظم؛ أبدأ بتحديد السبب الجذري للمشكلة سواء في الأجهزة، أو خدمات Windows Server، أو أساسيات الشبكات والاتصال، ثم أطبّق حلاً مستقراً يمنع تكرارها.',
        'ومع خبرتي العملية في إدارة Windows Server (مثل Active Directory وDNS وDHCP وإدارة الصلاحيات)، وأساسيات الشبكات (TCP/IP وحل مشكلات الاتصال)، إلى جانب دراستي لعلوم الحاسب، أستطيع مسانَدة المستخدمين والفرق التقنية بكفاءة وتوثيق واضح.',
      ],
    },
    highlights: {
      en: [
        { label: 'Degree', value: 'B.Sc. Computer Science, Thebes Academy, 2024' },
        { label: 'Core IT focus', value: 'Windows Server (AD, DNS, DHCP), networking basics, technical support' },
        { label: 'Training and teaching', value: 'Route Academy, 1 year. Front-end instructor at Top Web, 2 years.' },
        { label: 'Languages', value: 'Arabic (native), English (advanced)' },
      ],
      ar: [
        { label: 'المؤهل العلمي', value: 'بكالوريوس علوم الحاسب — أكاديمية طيبة (2024)' },
        { label: 'التخصص والأنظمة', value: 'Windows Server (AD / DNS / DHCP)، أساسيات الشبكات، وتشغيل الأنظمة' },
        { label: 'التدريب والخبرة', value: 'خريج Route Academy (عام) + مدرب تقني Top Web (عام)' },
        { label: 'اللغات', value: 'العربية (اللغة الأم) · الإنجليزية (متقدم)' },
      ],
    },
    pillars: [
      {
        title: { en: 'Finding the cause', ar: 'تحليل وحل المشكلات التقنية' },
        desc: {
          en: 'I narrow it down layer by layer, so the fix holds.',
          ar: 'تحديد منهجي وسريع لجذور المشكلات في الأجهزة والأنظمة والبرمجيات للحفاظ على استقرار بيئة العمل.',
        },
      },
      {
        title: { en: 'Developer context', ar: 'فهم البرمجيات والأنظمة' },
        desc: {
          en: 'I have built web apps, worked with APIs and Git, and used Jira in a team.',
          ar: 'إلمام عملي بتطبيقات الويب، وواجهات البرمجة (APIs)، وGit، وأدوات العمل المنظم مثل Jira.',
        },
      },
      {
        title: { en: 'Clear writing and teaching', ar: 'التوثيق وتوجيه المستخدمين' },
        desc: {
          en: 'I taught this for two years, and I write fixes down so they can be reused.',
          ar: 'قدرة مثبتة على مساعدة المستخدمين بصبر ووضوح، وإعداد تقارير وتوثيق تقني منظم.',
        },
      },
    ],
  },
  experience: [
    {
      id: 'it-role',
      role: { en: 'IT Specialist', ar: 'أخصائي تقنية معلومات (IT)' },
      company: { en: 'Current Organization', ar: 'جهة العمل الحالية' },
      period: { en: 'Present', ar: 'حتى الآن' },
      location: { en: 'Egypt', ar: 'مصر' },
      type: 'work',
      current: true,
      bullets: {
        en: [
          'I handle day-to-day IT support and fix problems for staff in a live workplace.',
          'I keep workstations and internal tools running, so people do not lose time.',
          'Every fix gets written down, and I coordinate with colleagues when a job needs more than one person.',
        ],
        ar: [
          'إدارة عمليات تقنية المعلومات اليومية، ومعالجة التحديات التقنية، ومسانَدة المستخدمين في بيئة عمل فعلية.',
          'ضمان جاهزية واستقرار الأجهزة والبرمجيات وأدوات الإنتاجية الداخلية لضمان استمرارية العمل.',
          'توثيق الحلول التقنية بدقة، والتنسيق مع الزملاء وفقاً لأولويات التشغيل.',
        ],
      },
    },
    {
      id: 'top-web',
      role: { en: 'Front-End Instructor', ar: 'مدرب تقني (Front-End)' },
      company: { en: 'Top Web', ar: 'Top Web' },
      period: { en: '2 Years', ar: 'عام واحد' },
      type: 'work',
      bullets: {
        en: [
          'Taught front-end courses to adults and to kids.',
          'Turned hard topics into lessons people could follow and use.',
          'Built the exercises and projects students worked through.',
          'Adjusted the pace for complete beginners and for people who already coded.',
        ],
        ar: [
          'تقديم برامج تدريبية تقنية منظمة للبالغين والناشئين.',
          'تبسيط المفاهيم التقنية المعقدة وتحويلها إلى دروس عملية واضحة وقابلة للتطبيق.',
          'إعداد تطبيقات ومشاريع عملية لتعزيز الكفاءة التقنية للمتدربين.',
          'تكييف أساليب الشرح والتواصل بما يتناسب مع تنوع الفئات والمستويات.',
          'تنمية مهارات العرض، والإرشاد المهني، والتواصل الفعّال مع المتدربين.',
        ],
      },
    },
    {
      id: 'route-training',
      role: { en: 'Front-End Training Program', ar: 'برنامج التدريب المكثف (Front-End)' },
      company: { en: 'Route Academy', ar: 'أكاديمية Route' },
      period: { en: '1 Year', ar: 'عام واحد' },
      type: 'training',
      bullets: {
        en: [
          'One-year intensive program: HTML, CSS, JavaScript, React.',
          'Built responsive apps that pull data from REST APIs.',
          'Used Git and GitHub on every project, and kept the code readable.',
          'Worked in Scrum and tracked tasks in Jira.',
        ],
        ar: [
          'إتمام برنامج تدريبي مكثف لمدة عام شمل أساسيات HTML وCSS وJavaScript وReact.',
          'تنفيذ تطبيقات ويب متجاوبة ومنظمة مع دمج واجهات برمجة التطبيقات (REST APIs).',
          'ممارسة إدارة الإصدارات عبر Git وGitHub، ومعايير كتابة الكود النظيف، وحل المشكلات التحليلي.',
          'اكتساب خبرة عملية في منهجية Agile (Scrum) وتتبع المهام باستخدام Jira.',
        ],
      },
    },
    {
      id: 'thebes',
      role: { en: 'Bachelor of Computer Science', ar: 'بكالوريوس علوم الحاسب' },
      company: { en: 'Thebes Academy', ar: 'أكاديمية طيبة' },
      period: { en: 'Oct 2020 to Jul 2024', ar: 'أكتوبر 2020 — يوليو 2024' },
      location: { en: 'Giza, Cairo, Egypt', ar: 'الجيزة — القاهرة، مصر' },
      type: 'education',
      bullets: {
        en: [
          'Coursework in algorithms, software engineering and web systems.',
          'Graduated in 2024.',
        ],
        ar: [
          'دراسة أكاديمية شاملة للخوارزميات، وهندسة البرمجيات، وأنظمة الويب.',
          'التخرج عام 2024 مع أساس تحليلي وتقني متين.',
        ],
      },
    },
  ] as ExperienceItem[],
  certifications: [
    {
      title: { en: 'Front-End Development Diploma', ar: 'دبلوم تطوير الواجهات الأمامية' },
      issuer: { en: 'Route Academy', ar: 'أكاديمية Route' },
      badge: { en: 'Apr 2024', ar: 'أبريل 2024' },
    },
    {
      title: { en: 'Front-End Development Track', ar: 'مسار تطوير الواجهات الأمامية' },
      issuer: { en: 'Route Academy', ar: 'أكاديمية Route' },
    },
    {
      title: { en: 'UX / UI Fundamentals', ar: 'أساسيات تجربة وواجهة المستخدم (UX/UI)' },
      issuer: { en: 'Route Academy', ar: 'أكاديمية Route' },
    },
    {
      title: { en: 'Systems & APIs', ar: 'الأنظمة وواجهات البرمجة (APIs)' },
      issuer: { en: 'Route Academy', ar: 'أكاديمية Route' },
    },
  ] as CertItem[],
  projects: [
    {
      id: 'yummy',
      index: '01',
      title: { en: 'Yummy', ar: 'Yummy — تطبيق استكشاف الوصفات' },
      subtitle: { en: 'Meal explorer built on an API', ar: 'تطبيق تفاعلي يعتمد على واجهة برمجة تطبيقات (API)' },
      category: 'api',
      categoryLabel: { en: 'API', ar: 'API' },
      description: {
        en: 'Recipe app built on TheMealDB. Search by name or first letter, filter by category, area or ingredient, and open any meal for the full recipe.',
        ar: 'تطبيق ويب ديناميكي لاستكشاف الوصفات بالاعتماد على TheMealDB API. يتيح البحث بالاسم أو الحرف الأول، والتصفية حسب التصنيف أو الدولة أو المكونات، وعرض تفاصيل التحضير، ونموذج تواصل مزود بآلية تحقق دقيقة.',
      },
      highlights: {
        en: [
          'Search by meal name or first letter',
          'Filter by category, area or ingredient',
          'Meal page with a sliding side menu',
          'Every contact field checked with a regex',
        ],
        ar: [
          'بحث فوري باسم الوجبة أو الحرف الأول منها',
          'تصفية متكاملة حسب التصنيف والدولة والمكونات',
          'صفحة تفاصيل شاملة للوجبة مع قائمة جانبية تفاعلية',
          'التحقق من صحة جميع مدخلات نموذج التواصل باستخدام Regex',
        ],
      },
      tech: ['JavaScript', 'jQuery', 'TheMealDB API', 'Bootstrap', 'CSS3'],
      year: '2024',
      image: yummyImg,
      repoUrl: 'https://github.com/MahmoudHegazy0/Yummy',
      liveUrl: 'https://mahmoudhegazy0.github.io/Yummy/',
    },
    {
      id: 'task1-react',
      index: '02',
      title: { en: 'React Multi-Page SPA', ar: 'تطبيق React متعدد الصفحات' },
      subtitle: { en: 'Multi-page React app', ar: 'بنية برمجية قائمة على المكونات القابلة لإعادة الاستخدام' },
      category: 'react',
      categoryLabel: { en: 'React', ar: 'React' },
      description: {
        en: 'React 18 app with React Router v6. Shared layout, reusable components, and separate routes for Home, About, Portfolio, Contact and Admin.',
        ar: 'تطبيق ويب أحادي الصفحة (SPA) مطوّر باستخدام React 18 وReact Router v6، يعتمد على مكونات برمجية منظمة وقابلة لإعادة الاستخدام، وهيكل موحد، ومسارات مستقلة لكل من الرئيسية، عنّي، الأعمال، التواصل، والإدارة.',
      },
      highlights: {
        en: [
          'Routing handled by React Router v6',
          'One layout with a shared navbar and footer',
          'Components reused across pages',
          'Bootstrap 5 grid with FontAwesome icons',
        ],
        ar: [
          'تنقل فوري بين الصفحات عبر React Router v6',
          'هيكل ثابت وموحد يضم شريط التنقل والتذييل',
          'تقسيم برمجي منظم للواجهات والمكونات',
          'تصميم متجاوب باستخدام Bootstrap 5 وFontAwesome',
        ],
      },
      tech: ['React 18', 'React Router v6', 'JavaScript', 'Bootstrap 5', 'FontAwesome'],
      year: '2024',
      image: reactSpaImg,
      repoUrl: 'https://github.com/MahmoudHegazy0/task1_react',
      liveUrl: 'https://mahmoudhegazy0.github.io/task1_react/',
    },
    {
      id: 'book-mark',
      index: '03',
      title: { en: 'Book-Mark', ar: 'Book-Mark — أداة إدارة الروابط' },
      subtitle: { en: 'Bookmark manager', ar: 'تطبيق لإدارة وحفظ الروابط المفضلة' },
      category: 'javascript',
      categoryLabel: { en: 'JavaScript', ar: 'JavaScript' },
      description: {
        en: 'A small tool to save, open and delete bookmarks. The URL is checked with a regex as you type, and the list survives a reload through localStorage.',
        ar: 'أداة ويب عملية لحفظ المواقع المفضلة وتنظيمها وزيارتها وحذفها، مع التحقق الفوري من صحة صيغة الروابط باستخدام Regex، وحفظ البيانات محلياً في المتصفح عبر localStorage.',
      },
      highlights: {
        en: [
          'Add, open and delete bookmarks',
          'URL checked with a regex before it is saved',
          'List stays after a reload (localStorage)',
          'Table that works on a phone',
        ],
        ar: [
          'دورة عمل متكاملة لإضافة الروابط وزيارتها وحذفها',
          'تحقق فوري عبر Regex لضمان سلامة صيغة الروابط',
          'تخزين مستمر للبيانات باستخدام localStorage',
          'واجهة جدول منظمة ومتجاوبة مع مختلف الشاشات',
        ],
      },
      tech: ['HTML5', 'CSS3', 'JavaScript', 'localStorage', 'Bootstrap'],
      year: '2023',
      image: bookmarkImg,
      repoUrl: 'https://github.com/MahmoudHegazy0/Book-Mark',
      liveUrl: 'https://mahmoudhegazy0.github.io/Book-Mark/',
    },
    {
      id: 'smart-login',
      index: '04',
      title: { en: 'Smart Auth Flow', ar: 'نظام المصادقة وتسجيل الدخول' },
      subtitle: { en: 'Login and sign-up pages', ar: 'واجهة متعددة الصفحات لتسجيل الدخول وإنشاء الحسابات' },
      category: 'javascript',
      categoryLabel: { en: 'JavaScript', ar: 'JavaScript' },
      description: {
        en: 'Sign-up, sign-in and a welcome page that only shows after login. Users are stored in localStorage, and bad input gets a clear error.',
        ar: 'واجهة تسجيل دخول وإنشاء حساب متعددة الصفحات تشمل صفحات التسجيل، والدخول، والترحيب، مع إدارة بيانات المستخدمين وعرض رسائل التحقق من المدخلات عبر localStorage.',
      },
      highlights: {
        en: [
          'Sign-up, sign-in and welcome pages',
          'Login checked in the browser with localStorage',
          'Clear error message on bad input',
          'Plain HTML, CSS and JavaScript',
        ],
        ar: [
          'فصل واضح بين صفحات التسجيل والدخول والترحيب',
          'التحقق من بيانات المستخدم وحفظها عبر localStorage',
          'رسائل تنبيه دقيقة للمدخلات غير الصحيحة أو الفارغة',
          'بناء خفيف باستخدام HTML وCSS وJavaScript',
        ],
      },
      tech: ['HTML5', 'CSS3', 'JavaScript', 'localStorage'],
      year: '2023',
      image: authUiImg,
      repoUrl: 'https://github.com/MahmoudHegazy0/login-',
      liveUrl: 'https://mahmoudhegazy0.github.io/login-/',
    },
  ] as ProjectItem[],
  skills: [
    {
      id: 'it',
      title: { en: 'IT and operations', ar: 'تقنية المعلومات وتشغيل الأنظمة' },
      subtitle: { en: 'Main focus', ar: 'مجال التركيز الأساسي' },
      icon: 'server',
      items: [
        'Windows Server (AD / GPO)',
        'DNS & DHCP',
        'Networking Basics (TCP/IP)',
        'IT Technical Support',
        'Troubleshooting',
        'Systems & Software Setup',
        'Microsoft Office',
        'Technical Documentation',
      ],
    },
    {
      id: 'apis',
      title: { en: 'Systems and workflow', ar: 'الأنظمة ومنهجيات العمل' },
      subtitle: { en: 'How I run work', ar: 'تنفيذ منظم وممنهج' },
      icon: 'layers',
      items: ['Systems & APIs', 'Agile (Scrum)', 'Jira', 'Git & GitHub', 'Problem solving'],
    },
    {
      id: 'soft',
      title: { en: 'Instruction and communication', ar: 'التدريب والتواصل المهني' },
      subtitle: { en: 'How I work with people', ar: 'الوضوح والعمل الجماعي' },
      icon: 'users',
      items: ['Technical Instruction', 'Mentoring', 'Professional Communication', 'Presentation', 'Adaptability', 'Team Collaboration'],
    },
    {
      id: 'frontend',
      title: { en: 'Web background', ar: 'الخلفية التقنية للويب' },
      subtitle: { en: 'From training and coursework', ar: 'التدريب والمشاريع السابقة' },
      icon: 'code',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js Fundamentals', 'Responsive Design', 'Bootstrap 5', 'UX / UI Fundamentals'],
    },
  ] as SkillGroup[],
  languages: [
    { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' }, dots: 5 },
    { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'Advanced', ar: 'متقدم' }, dots: 4 },
  ],
};

export const UI_COPY = {
  en: {
    nav: {
      about: 'About',
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
    },
    hero: {
      viewWork: 'See the projects',
      contactMe: 'Contact me',
      cardTitle: 'Profile',
      cardStatus: 'In IT now',
    },
    sections: {
      about: { num: '01', eyebrow: 'About', title: 'How I work in IT' },
      experience: {
        num: '02',
        eyebrow: 'Career and education',
        title: 'Experience and education',
        certsTitle: 'Diplomas and training',
      },
      projects: {
        num: '03',
        eyebrow: 'Earlier work',
        title: 'Earlier projects',
        subtitle:
          'Projects I built during my degree and at Route Academy. All of them are still live on GitHub Pages.',
        filters: {
          all: 'All',
          react: 'React',
          api: 'API',
          javascript: 'JavaScript',
        },
        liveDemo: 'Live demo',
        sourceCode: 'Source',
        repoOnly: 'Repository',
        viewDetails: 'Details',
        highlightsLabel: 'Key Highlights',
        techLabel: 'Technologies',
        moreOnGithub: 'My GitHub',
      },
      skills: {
        num: '04',
        eyebrow: 'Skills',
        title: 'Skills and languages',
        languagesLabel: 'Languages',
      },
      contact: {
        num: '05',
        eyebrow: 'Contact',
        title: 'Get in touch',
        subtitle:
          'If you have an IT role, a question, or a project to discuss, email me or use the form.',
        copyEmail: 'Copy email',
        copied: 'Copied',
        whatsapp: 'WhatsApp',
        phone: 'Phone',
        location: 'Location',
        form: {
          name: 'Full name',
          namePlaceholder: 'Your full name',
          email: 'Email',
          emailPlaceholder: 'name@company.com',
          message: 'Message',
          messagePlaceholder: 'Write your message here...',
          send: 'Send message',
          sendingNote: 'This opens your email app with the message filled in.',
          error: 'Add your name, a valid email and a message.',
          success: 'Your message is ready in your email app.',
        },
      },
    },
    footer: {
      rights: '© 2026 Mahmoud Hegazy. All rights reserved.',
      backToTop: 'Back to top',
    },
    langToggle: 'العربية',
    themeLight: 'Switch to light mode',
    themeDark: 'Switch to dark mode',
  },
  ar: {
    nav: {
      about: 'نبذة عني',
      experience: 'الخبرات',
      projects: 'الأعمال السابقة',
      skills: 'المهارات',
      contact: 'التواصل',
    },
    hero: {
      viewWork: 'الأعمال السابقة',
      contactMe: 'تواصل معي',
      cardTitle: 'ملخص الملف المهني',
      cardStatus: 'أعمل في الـ IT',
    },
    sections: {
      about: { num: '01', eyebrow: 'نبذة عني', title: 'أسلوب عملي في مجال الـ IT' },
      experience: {
        num: '02',
        eyebrow: 'المسيرة المهنية والأكاديمية',
        title: 'الخبرات والتعليم.',
        certsTitle: 'الدبلومات والدورات التدريبية',
      },
      projects: {
        num: '03',
        eyebrow: 'الأرشيف التقني',
        title: 'مشاريع تقنية سابقة.',
        subtitle:
          'مشاريع عملية أُنجزت خلال مرحلة الدراسة الأكاديمية وتدريب أكاديمية Route، ولا تزال متاحة للمعاينة على GitHub Pages كمرجع للخلفية التقنية.',
        filters: {
          all: 'الكل',
          react: 'React',
          api: 'API',
          javascript: 'JavaScript',
        },
        liveDemo: 'معاينة مباشرة',
        sourceCode: 'الكود المصدري',
        repoOnly: 'كود مصدري',
        viewDetails: 'التفاصيل',
        highlightsLabel: 'أبرز الخصائص',
        techLabel: 'التقنيات المستخدمة',
        moreOnGithub: 'زيارة حساب GitHub',
      },
      skills: {
        num: '04',
        eyebrow: 'الكفاءات',
        title: 'المهارات واللغات.',
        languagesLabel: 'اللغات',
      },
      contact: {
        num: '05',
        eyebrow: 'التواصل',
        title: 'يسعدني تواصلكم.',
        subtitle:
          'للفرص المهنية في مجال تقنية المعلومات، أو الاستفسارات والتعاون التقني، يمكنكم التواصل مباشرة عبر البريد الإلكتروني أو النموذج أدناه.',
        copyEmail: 'نسخ البريد',
        copied: 'تم النسخ',
        whatsapp: 'واتساب',
        phone: 'الهاتف',
        location: 'الموقع',
        form: {
          name: 'الاسم الكامل',
          namePlaceholder: 'اكتب اسمك الكامل',
          email: 'البريد الإلكتروني',
          emailPlaceholder: 'name@company.com',
          message: 'الرسالة',
          messagePlaceholder: 'اكتب رسالتك هنا...',
          send: 'إرسال الرسالة',
          sendingNote: 'سيتم فتح تطبيق البريد الإلكتروني لديك مع تجهيز الرسالة.',
          error: 'يرجى إدخال الاسم، وبريد إلكتروني صحيح، ونص الرسالة.',
          success: 'تم تجهيز الرسالة في تطبيق البريد الإلكتروني الخاص بك.',
        },
      },
    },
    footer: {
      rights: '© 2026 محمود حجازي. جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى',
    },
    langToggle: 'EN',
    themeLight: 'تفعيل الوضع الفاتح',
    themeDark: 'تفعيل الوضع الداكن',
  },
} as const;
