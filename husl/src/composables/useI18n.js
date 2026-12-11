import { computed, readonly, ref } from 'vue';

const messages = {
  ru: {
    meta: { title: 'HUSL — мужская одежда оптом', description: 'HUSL — оптовый поставщик современной мужской одежды для розничных магазинов и торговых партнёров. Алматы, Казахстан.' },
    nav: { catalog: 'Каталог', skip: 'Перейти к содержимому', label: 'Основная навигация', assortment: 'Ассортимент', about: 'О компании', partnership: 'Сотрудничество', contact: 'Связаться', menu: 'Открыть меню', closeMenu: 'Закрыть меню', language: 'Язык' },
    hero: { title: 'Мужская одежда оптом', description: 'Оптовые поставки мужской одежды для розничных магазинов и торговых партнёров.', catalog: 'Смотреть каталог', partner: 'Стать партнёром' },
    assortment: { title: 'Ассортимент', catalogLink: 'Перейти в каталог', blazers: 'Пиджаки', outerwear: 'Верхняя одежда', trousers: 'Брюки', shirts: 'Рубашки', alt: { blazer: 'Тёмно-синий пиджак', outerwear: 'Бордовая куртка на молнии', trousers: 'Чёрные классические брюки со складкой', shirt: 'Белая рубашка' } },
    about: { title: 'О HUSL', description: 'HUSL специализируется на оптовых поставках мужской одежды. Мы работаем с розничными магазинами и торговыми партнёрами, предлагая актуальный ассортимент для их бизнеса.' },
    geography: { label: 'География поставок', countries: ['Армения', 'Азербайджан', 'Беларусь', 'Казахстан', 'Кыргызстан', 'Молдова', 'Россия', 'Таджикистан', 'Узбекистан'] },
    cta: { title: 'Станьте партнёром HUSL.', description: 'Свяжитесь с нами, чтобы узнать условия оптовых поставок и начать сотрудничество.', request: 'Связаться' },
    footer: { tagline: 'Мужская одежда оптом', catalog: 'Каталог', location: 'г. Алматы, Казахстан', rights: '© 2026 HUSL. Все права защищены.', social: 'Мы в соцсетях' },
    modal: { title: 'Связаться с нами', description: 'Выберите удобный мессенджер или соцсеть.', close: 'Закрыть' },
  },
  kk: {
    meta: { title: 'HUSL — ерлер киімі көтерме', description: 'HUSL — бөлшек сауда дүкендері мен сауда серіктестеріне арналған заманауи ерлер киімін көтерме жеткізуші. Алматы, Қазақстан.' },
    nav: { catalog: 'Каталог', skip: 'Мазмұнға өту', label: 'Негізгі навигация', assortment: 'Ассортимент', about: 'Компания туралы', partnership: 'Ынтымақтастық', contact: 'Байланысу', menu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу', language: 'Тіл' },
    hero: { title: 'Ерлер киімі көтерме', description: 'Бөлшек сауда дүкендері мен сауда серіктестеріне ерлер киімін көтерме жеткізу.', catalog: 'Каталогты қарау', partner: 'Серіктес болу' },
    assortment: { title: 'Ассортимент', catalogLink: 'Каталогқа өту', blazers: 'Пиджактар', outerwear: 'Сыртқы киім', trousers: 'Шалбар', shirts: 'Жейделер', alt: { blazer: 'Қою көк пиджак', outerwear: 'Бордо түсті сырғытпалы куртка', trousers: 'Қатпарлы қара классикалық шалбар', shirt: 'Ақ жейде' } },
    about: { title: 'HUSL туралы', description: 'HUSL ерлер киімін көтерме жеткізумен айналысады. Біз бөлшек сауда дүкендері мен сауда серіктестерімен жұмыс істеп, олардың бизнесіне өзекті ассортимент ұсынамыз.' },
    geography: { label: 'Жеткізілім географиясы', countries: ['Армения', 'Әзербайжан', 'Беларусь', 'Қазақстан', 'Қырғызстан', 'Молдова', 'Ресей', 'Тәжікстан', 'Өзбекстан'] },
    cta: { title: 'HUSL серіктесі болыңыз.', description: 'Көтерме жеткізу шарттарын білу және ынтымақтастықты бастау үшін бізбен байланысыңыз.', request: 'Байланысу' },
    footer: { tagline: 'Ерлер киімі көтерме', catalog: 'Каталог', location: 'Алматы қ., Қазақстан', rights: '© 2026 HUSL. Барлық құқық қорғалған.', social: 'Әлеуметтік желілер' },
    modal: { title: 'Бізбен байланысу', description: 'Ыңғайлы мессенджер немесе әлеуметтік желіні таңдаңыз.', close: 'Жабу' },
  },
  en: {
    meta: { title: "HUSL — men's clothing wholesale", description: "HUSL is a wholesale supplier of contemporary men's clothing for retail stores and trade partners. Almaty, Kazakhstan." },
    nav: { catalog: 'Catalog', skip: 'Skip to content', label: 'Main navigation', assortment: 'Assortment', about: 'About', partnership: 'Partnership', contact: 'Contact us', menu: 'Open menu', closeMenu: 'Close menu', language: 'Language' },
    hero: { title: "Men's clothing wholesale", description: "Wholesale supplies of men's clothing for retail stores and trade partners.", catalog: 'View catalog', partner: 'Become a partner' },
    assortment: { title: 'Assortment', catalogLink: 'Go to catalog', blazers: 'Blazers', outerwear: 'Outerwear', trousers: 'Trousers', shirts: 'Shirts', alt: { blazer: 'Navy blazer', outerwear: 'Burgundy zip jacket', trousers: 'Black pleated trousers', shirt: 'White shirt' } },
    about: { title: 'About HUSL', description: "HUSL specialises in wholesale supplies of men's clothing. We work with retail stores and trade partners, offering a current range for their business." },
    geography: { label: 'Supply geography', countries: ['Armenia', 'Azerbaijan', 'Belarus', 'Kazakhstan', 'Kyrgyzstan', 'Moldova', 'Russia', 'Tajikistan', 'Uzbekistan'] },
    cta: { title: 'Become a HUSL partner.', description: 'Get in touch to learn the wholesale terms and start working together.', request: 'Contact us' },
    footer: { tagline: "Men's clothing wholesale", catalog: 'Catalog', location: 'Almaty, Kazakhstan', rights: '© 2026 HUSL. All rights reserved.', social: 'Social media' },
    modal: { title: 'Contact us', description: 'Choose a messenger or social network.', close: 'Close' },
  },
  zh: {
    meta: { title: 'HUSL — 男装批发', description: 'HUSL 是面向零售门店和贸易伙伴的现代男装批发供应商。哈萨克斯坦阿拉木图。' },
    nav: { catalog: '商品目录', skip: '跳到主要内容', label: '主导航', assortment: '商品系列', about: '关于我们', partnership: '合作', contact: '联系我们', menu: '打开菜单', closeMenu: '关闭菜单', language: '语言' },
    hero: { title: '男装批发', description: '为零售门店和贸易伙伴提供男装批发供货。', catalog: '查看商品目录', partner: '成为合作伙伴' },
    assortment: { title: '商品系列', catalogLink: '前往商品目录', blazers: '西装外套', outerwear: '外套', trousers: '长裤', shirts: '衬衫', alt: { blazer: '深蓝色西装外套', outerwear: '酒红色拉链夹克', trousers: '黑色褶裥西裤', shirt: '白色衬衫' } },
    about: { title: '关于 HUSL', description: 'HUSL 专注于男装批发供货。我们与零售门店和贸易伙伴合作，为他们的业务提供当季产品系列。' },
    geography: { label: '供货区域', countries: ['亚美尼亚', '阿塞拜疆', '白俄罗斯', '哈萨克斯坦', '吉尔吉斯斯坦', '摩尔多瓦', '俄罗斯', '塔吉克斯坦', '乌兹别克斯坦'] },
    cta: { title: '成为 HUSL 的合作伙伴。', description: '联系我们，了解批发合作条件并开始合作。', request: '联系我们' },
    footer: { tagline: '男装批发', catalog: '商品目录', location: '哈萨克斯坦 阿拉木图', rights: '© 2026 HUSL. 版权所有。', social: '社交媒体' },
    modal: { title: '联系我们', description: '请选择您方便的联系方式。', close: '关闭' },
  },
};

export const LOCALES = ['ru', 'kk', 'en', 'zh'];

// Value for <html lang> (BCP 47).
const htmlLang = { ru: 'ru', kk: 'kk', en: 'en', zh: 'zh-CN' };
// Locale used by Number.prototype.toLocaleString.
const intlLocale = { ru: 'ru-RU', kk: 'kk-KZ', en: 'en-US', zh: 'zh-CN' };

const savedLocale = typeof window !== 'undefined' ? window.localStorage.getItem('husl-locale') : null;
// Keep one reactive instance while Vite replaces individual components in development.
// Without this, a newly reloaded header can change a different locale ref than the sections.
const locale = globalThis.__huslLocaleRef || ref(LOCALES.includes(savedLocale) ? savedLocale : 'ru');
globalThis.__huslLocaleRef = locale;

const setMeta = (selector, content) => {
  document.querySelector(selector)?.setAttribute('content', content);
};

// Keeps <html lang>, the page title and the SEO tags in step with the chosen language.
const applyDocumentLocale = (code) => {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = htmlLang[code];
  const { title, description } = messages[code].meta;
  document.title = title;
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
};
applyDocumentLocale(locale.value);

const getByPath = (object, path) => path.split('.').reduce((value, key) => value?.[key], object);

// t(path, { name }) replaces {name} placeholders.
const t = (path, params) => {
  const text = getByPath(messages[locale.value], path) ?? getByPath(messages.ru, path) ?? path;
  if (typeof text !== 'string' || !params) return text;
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in params ? params[key] : match));
};

const setLocale = (nextLocale) => {
  if (!LOCALES.includes(nextLocale)) return;
  locale.value = nextLocale;
  applyDocumentLocale(nextLocale);
  try {
    window.localStorage.setItem('husl-locale', nextLocale);
  } catch {
    // Storage can be blocked (private mode); the language still switches for this session.
  }
};

const intlLocaleTag = computed(() => intlLocale[locale.value]);


export const useI18n = () => ({ locale: readonly(locale), setLocale, t, intlLocaleTag });
