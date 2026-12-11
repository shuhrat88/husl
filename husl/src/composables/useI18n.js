import { computed, readonly, ref } from 'vue';

const messages = {
  ru: {
    meta: { title: 'HUSL — мужская одежда оптом', description: 'HUSL — оптовый поставщик современной мужской одежды для розничных магазинов и торговых партнёров. Алматы, Казахстан.' },
    nav: { skip: 'Перейти к содержимому', label: 'Основная навигация', assortment: 'Ассортимент', about: 'О компании', partnership: 'Сотрудничество', contact: 'Связаться', menu: 'Открыть меню', closeMenu: 'Закрыть меню', language: 'Язык' },
    hero: { title: 'Мужская одежда оптом.', description: 'HUSL — оптовый поставщик современной мужской одежды для розничных магазинов и торговых партнёров.', catalog: 'Смотреть каталог', partner: 'Стать партнёром', photoAlt: 'Тёмно-синее трикотажное поло' },
    assortment: { title: 'Ассортимент', catalogLink: 'Перейти в каталог', knit: 'Трикотаж', trousers: 'Брюки', alt: { poloFront: 'Тёмно-серое трикотажное поло', poloBack: 'Тёмно-серое трикотажное поло, вид сзади', trousersFront: 'Тёмные брюки', trousersBack: 'Тёмные брюки, вид сзади' } },
    about: { title: 'О HUSL', description: 'HUSL специализируется на оптовых поставках мужской одежды. Мы работаем с розничными магазинами и торговыми партнёрами, предлагая актуальный ассортимент для их бизнеса.' },
    geography: { label: 'География поставок', countries: ['Армения', 'Азербайджан', 'Беларусь', 'Казахстан', 'Кыргызстан', 'Молдова', 'Россия', 'Таджикистан', 'Узбекистан'] },
    cta: { title: 'Станьте партнёром HUSL.', description: 'Свяжитесь с нами, чтобы узнать условия оптовых поставок и начать сотрудничество.', request: 'Оставить заявку', manager: 'Связаться с менеджером' },
    footer: { tagline: 'Мужская одежда оптом', catalog: 'Каталог', location: 'г. Алматы, Казахстан', rights: '© 2026 HUSL. Все права защищены.', social: 'Мы в соцсетях', instagram: 'Instagram', whatsapp: 'WhatsApp' },
    modal: { eyebrow: 'Заявка на сотрудничество', title: 'Получите условия сотрудничества', description: 'Оставьте контакты — менеджер HUSL свяжется с вами, ответит на вопросы и отправит прайс и условия.', name: 'Ваше имя', phone: 'Телефон для связи', country: 'Страна', city: 'Город', selectCountry: 'Выберите страну', selectCity: 'Выберите город', otherCity: 'Другой город', customCity: 'Укажите город', comment: 'О вашем бизнесе', optional: 'необязательно', commentPlaceholder: 'Например: формат магазина, интересующие категории, примерный объём закупки', submit: 'Отправить заявку', sending: 'Отправляем…', required: 'Заполните это поле', phoneInvalid: 'Укажите корректный номер телефона', error: 'Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.', successEyebrow: 'Заявка получена', thanks: 'Спасибо, {name}!', successText: 'Менеджер HUSL свяжется с вами по указанному номеру, ответит на вопросы и расскажет об условиях сотрудничества.', close: 'Закрыть' },
    cities: { yerevan: 'Ереван', gyumri: 'Гюмри', vanadzor: 'Ванадзор', baku: 'Баку', ganja: 'Гянджа', sumgait: 'Сумгаит', minsk: 'Минск', gomel: 'Гомель', brest: 'Брест', almaty: 'Алматы', astana: 'Астана', shymkent: 'Шымкент', karaganda: 'Караганда', bishkek: 'Бишкек', osh: 'Ош', jalalabad: 'Джалал-Абад', chisinau: 'Кишинёв', balti: 'Бельцы', cahul: 'Кагул', moscow: 'Москва', spb: 'Санкт-Петербург', kazan: 'Казань', yekaterinburg: 'Екатеринбург', novosibirsk: 'Новосибирск', dushanbe: 'Душанбе', khujand: 'Худжанд', bokhtar: 'Бохтар', tashkent: 'Ташкент', samarkand: 'Самарканд', namangan: 'Наманган', andijan: 'Андижан' },
  },
  kk: {
    meta: { title: 'HUSL — ерлер киімі көтерме', description: 'HUSL — бөлшек сауда дүкендері мен сауда серіктестеріне арналған заманауи ерлер киімін көтерме жеткізуші. Алматы, Қазақстан.' },
    nav: { skip: 'Мазмұнға өту', label: 'Негізгі навигация', assortment: 'Ассортимент', about: 'Компания туралы', partnership: 'Ынтымақтастық', contact: 'Байланысу', menu: 'Мәзірді ашу', closeMenu: 'Мәзірді жабу', language: 'Тіл' },
    hero: { title: 'Ерлер киімі көтерме.', description: 'HUSL — бөлшек сауда дүкендері мен сауда серіктестеріне арналған заманауи ерлер киімін көтерме жеткізуші.', catalog: 'Каталогты қарау', partner: 'Серіктес болу', photoAlt: 'Қою көк трикотаж поло' },
    assortment: { title: 'Ассортимент', catalogLink: 'Каталогқа өту', knit: 'Трикотаж', trousers: 'Шалбар', alt: { poloFront: 'Қою сұр трикотаж поло', poloBack: 'Қою сұр трикотаж поло, артқы көрінісі', trousersFront: 'Қою түсті шалбар', trousersBack: 'Қою түсті шалбар, артқы көрінісі' } },
    about: { title: 'HUSL туралы', description: 'HUSL ерлер киімін көтерме жеткізумен айналысады. Біз бөлшек сауда дүкендері мен сауда серіктестерімен жұмыс істеп, олардың бизнесіне өзекті ассортимент ұсынамыз.' },
    geography: { label: 'Жеткізілім географиясы', countries: ['Армения', 'Әзербайжан', 'Беларусь', 'Қазақстан', 'Қырғызстан', 'Молдова', 'Ресей', 'Тәжікстан', 'Өзбекстан'] },
    cta: { title: 'HUSL серіктесі болыңыз.', description: 'Көтерме жеткізу шарттарын білу және ынтымақтастықты бастау үшін бізбен байланысыңыз.', request: 'Өтінім қалдыру', manager: 'Менеджермен байланысу' },
    footer: { tagline: 'Ерлер киімі көтерме', catalog: 'Каталог', location: 'Алматы қ., Қазақстан', rights: '© 2026 HUSL. Барлық құқық қорғалған.', social: 'Әлеуметтік желілер', instagram: 'Instagram', whatsapp: 'WhatsApp' },
    modal: { eyebrow: 'Ынтымақтастыққа өтінім', title: 'Ынтымақтастық шарттарын алыңыз', description: 'Байланыс деректерін қалдырыңыз — HUSL менеджері сізбен хабарласып, сұрақтарға жауап береді, баға тізімі мен шарттарды жібереді.', name: 'Атыңыз', phone: 'Байланыс телефоны', country: 'Ел', city: 'Қала', selectCountry: 'Елді таңдаңыз', selectCity: 'Қаланы таңдаңыз', otherCity: 'Басқа қала', customCity: 'Қаланы көрсетіңіз', comment: 'Бизнесіңіз туралы', optional: 'міндетті емес', commentPlaceholder: 'Мысалы: дүкен форматы, қызықтыратын санаттар, шамамен сатып алу көлемі', submit: 'Өтінім жіберу', sending: 'Жіберілуде…', required: 'Бұл өрісті толтырыңыз', phoneInvalid: 'Телефон нөмірін дұрыс көрсетіңіз', error: 'Өтінімді жіберу мүмкін болмады. Байланысты тексеріп, қайталап көріңіз.', successEyebrow: 'Өтінім қабылданды', thanks: 'Рақмет, {name}!', successText: 'HUSL менеджері көрсетілген нөмірге хабарласып, сұрақтарға жауап береді және ынтымақтастық шарттарын айтады.', close: 'Жабу' },
    cities: { yerevan: 'Ереван', gyumri: 'Гюмри', vanadzor: 'Ванадзор', baku: 'Баку', ganja: 'Гянджа', sumgait: 'Сумгайыт', minsk: 'Минск', gomel: 'Гомель', brest: 'Брест', almaty: 'Алматы', astana: 'Астана', shymkent: 'Шымкент', karaganda: 'Қарағанды', bishkek: 'Бишкек', osh: 'Ош', jalalabad: 'Жалалабад', chisinau: 'Кишинев', balti: 'Бельцы', cahul: 'Кагул', moscow: 'Мәскеу', spb: 'Санкт-Петербург', kazan: 'Қазан', yekaterinburg: 'Екатеринбург', novosibirsk: 'Новосибирск', dushanbe: 'Душанбе', khujand: 'Худжанд', bokhtar: 'Бохтар', tashkent: 'Ташкент', samarkand: 'Самарқанд', namangan: 'Наманған', andijan: 'Андижан' },
  },
  en: {
    meta: { title: "HUSL — men's clothing wholesale", description: "HUSL is a wholesale supplier of contemporary men's clothing for retail stores and trade partners. Almaty, Kazakhstan." },
    nav: { skip: 'Skip to content', label: 'Main navigation', assortment: 'Assortment', about: 'About', partnership: 'Partnership', contact: 'Contact us', menu: 'Open menu', closeMenu: 'Close menu', language: 'Language' },
    hero: { title: "Men's clothing wholesale.", description: "HUSL is a wholesale supplier of contemporary men's clothing for retail stores and trade partners.", catalog: 'View catalog', partner: 'Become a partner', photoAlt: 'Navy ribbed knit polo' },
    assortment: { title: 'Assortment', catalogLink: 'Go to catalog', knit: 'Knitwear', trousers: 'Trousers', alt: { poloFront: 'Charcoal ribbed knit polo', poloBack: 'Charcoal ribbed knit polo, back view', trousersFront: 'Dark trousers', trousersBack: 'Dark trousers, back view' } },
    about: { title: 'About HUSL', description: "HUSL specialises in wholesale supplies of men's clothing. We work with retail stores and trade partners, offering a current range for their business." },
    geography: { label: 'Supply geography', countries: ['Armenia', 'Azerbaijan', 'Belarus', 'Kazakhstan', 'Kyrgyzstan', 'Moldova', 'Russia', 'Tajikistan', 'Uzbekistan'] },
    cta: { title: 'Become a HUSL partner.', description: 'Get in touch to learn the wholesale terms and start working together.', request: 'Submit a request', manager: 'Contact a manager' },
    footer: { tagline: "Men's clothing wholesale", catalog: 'Catalog', location: 'Almaty, Kazakhstan', rights: '© 2026 HUSL. All rights reserved.', social: 'Social media', instagram: 'Instagram', whatsapp: 'WhatsApp' },
    modal: { eyebrow: 'Partnership request', title: 'Get partnership terms', description: 'Leave your details and a HUSL manager will contact you, answer your questions and send the price list and terms.', name: 'Your name', phone: 'Contact phone', country: 'Country', city: 'City', selectCountry: 'Choose a country', selectCity: 'Choose a city', otherCity: 'Other city', customCity: 'Enter your city', comment: 'About your business', optional: 'optional', commentPlaceholder: 'For example: store format, categories of interest, approximate order volume', submit: 'Send request', sending: 'Sending…', required: 'Please fill in this field', phoneInvalid: 'Enter a valid phone number', error: 'We could not send your request. Check your connection and try again.', successEyebrow: 'Request received', thanks: 'Thank you, {name}!', successText: 'A HUSL manager will contact you at the number provided, answer your questions and go over the partnership terms.', close: 'Close' },
    cities: { yerevan: 'Yerevan', gyumri: 'Gyumri', vanadzor: 'Vanadzor', baku: 'Baku', ganja: 'Ganja', sumgait: 'Sumgait', minsk: 'Minsk', gomel: 'Gomel', brest: 'Brest', almaty: 'Almaty', astana: 'Astana', shymkent: 'Shymkent', karaganda: 'Karaganda', bishkek: 'Bishkek', osh: 'Osh', jalalabad: 'Jalal-Abad', chisinau: 'Chisinau', balti: 'Balti', cahul: 'Cahul', moscow: 'Moscow', spb: 'Saint Petersburg', kazan: 'Kazan', yekaterinburg: 'Yekaterinburg', novosibirsk: 'Novosibirsk', dushanbe: 'Dushanbe', khujand: 'Khujand', bokhtar: 'Bokhtar', tashkent: 'Tashkent', samarkand: 'Samarkand', namangan: 'Namangan', andijan: 'Andijan' },
  },
  zh: {
    meta: { title: 'HUSL — 男装批发', description: 'HUSL 是面向零售门店和贸易伙伴的现代男装批发供应商。哈萨克斯坦阿拉木图。' },
    nav: { skip: '跳到主要内容', label: '主导航', assortment: '商品系列', about: '关于我们', partnership: '合作', contact: '联系我们', menu: '打开菜单', closeMenu: '关闭菜单', language: '语言' },
    hero: { title: '男装批发。', description: 'HUSL 是面向零售门店和贸易伙伴的现代男装批发供应商。', catalog: '查看商品目录', partner: '成为合作伙伴', photoAlt: '深蓝色罗纹针织 Polo 衫' },
    assortment: { title: '商品系列', catalogLink: '前往商品目录', knit: '针织', trousers: '长裤', alt: { poloFront: '深灰色罗纹针织 Polo 衫', poloBack: '深灰色罗纹针织 Polo 衫，背面', trousersFront: '深色长裤', trousersBack: '深色长裤，背面' } },
    about: { title: '关于 HUSL', description: 'HUSL 专注于男装批发供货。我们与零售门店和贸易伙伴合作，为他们的业务提供当季产品系列。' },
    geography: { label: '供货区域', countries: ['亚美尼亚', '阿塞拜疆', '白俄罗斯', '哈萨克斯坦', '吉尔吉斯斯坦', '摩尔多瓦', '俄罗斯', '塔吉克斯坦', '乌兹别克斯坦'] },
    cta: { title: '成为 HUSL 的合作伙伴。', description: '联系我们，了解批发合作条件并开始合作。', request: '提交申请', manager: '联系经理' },
    footer: { tagline: '男装批发', catalog: '商品目录', location: '哈萨克斯坦 阿拉木图', rights: '© 2026 HUSL. 版权所有。', social: '社交媒体', instagram: 'Instagram', whatsapp: 'WhatsApp' },
    modal: { eyebrow: '合作申请', title: '获取合作条件', description: '请留下您的联系方式，HUSL 经理将与您联系，解答您的问题，并发送价目表和合作条件。', name: '您的姓名', phone: '联系电话', country: '国家', city: '城市', selectCountry: '请选择国家', selectCity: '请选择城市', otherCity: '其他城市', customCity: '请填写城市', comment: '关于您的业务', optional: '选填', commentPlaceholder: '例如：门店类型、感兴趣的品类、大致采购规模', submit: '提交申请', sending: '发送中…', required: '请填写此项', phoneInvalid: '请输入有效的电话号码', error: '申请发送失败。请检查网络连接后重试。', successEyebrow: '申请已收到', thanks: '{name}，感谢您！', successText: 'HUSL 经理将通过您提供的号码与您联系，解答您的问题并介绍合作条件。', close: '关闭' },
    cities: { yerevan: '埃里温', gyumri: '久姆里', vanadzor: '瓦纳佐尔', baku: '巴库', ganja: '甘贾', sumgait: '苏梅盖特', minsk: '明斯克', gomel: '戈梅利', brest: '布列斯特', almaty: '阿拉木图', astana: '阿斯塔纳', shymkent: '奇姆肯特', karaganda: '卡拉干达', bishkek: '比什凯克', osh: '奥什', jalalabad: '贾拉拉巴德', chisinau: '基希讷乌', balti: '别尔齐', cahul: '卡胡尔', moscow: '莫斯科', spb: '圣彼得堡', kazan: '喀山', yekaterinburg: '叶卡捷琳堡', novosibirsk: '新西伯利亚', dushanbe: '杜尚别', khujand: '胡占德', bokhtar: '博赫塔尔', tashkent: '塔什干', samarkand: '撒马尔罕', namangan: '纳曼干', andijan: '安集延' },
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

// t('modal.thanks', { name }) replaces {name} placeholders.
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

// Managers read requests in Russian, so the form sends city names in Russian whatever the page language is.
export const cityNameRu = (id) => messages.ru.cities[id] ?? id;

export const useI18n = () => ({ locale: readonly(locale), setLocale, t, intlLocaleTag });
