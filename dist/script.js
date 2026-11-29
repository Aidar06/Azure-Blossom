const API_BASE = "https://x8ki-letl-twmt.n7.xano.io/api:X8-e2j1w/priglosi";
const routeParts = location.pathname.split("/").filter(Boolean);
const previewMode = routeParts.includes("preview");
const publicId = previewMode ? "preview" : (routeParts[0] || new URLSearchParams(location.search).get("public_id") || "12");

const translations = {
  ru: {
    htmlLang: "ru",
    locale: "ru_RU",
    title: "Бекзат & Алина — свадебное приглашение",
    description: "Приглашаем вас разделить с нами этот особенный день — 12 июня 2027 года.",
    languageLabel: "Выбор языка",
    dateLabel: "12 июня 2027 года",
    scroll: "Листайте вниз",
    letterTitle: "Дорогие родные<br />и друзья!",
    letterText: "Мы будем счастливы разделить с вами этот особенный день. Приглашаем вас стать частью нашего свадебного торжества!",
    calendarLabel: "Календарь на июнь 2027 года",
    calendarKicker: "Сохраните эту дату",
    month: "июня",
    weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    locationKicker: "Место торжества",
    locationType: "Банкетный зал",
    address: "г. Бишкек, ул. Чуй, 123",
    map: "Открыть на карте",
    eventsKicker: "Этот особенный день",
    eventsTitle: "Программа дня",
    events: ["Встреча гостей", "Свадебная церемония", "Праздничный ужин", "Танцы и веселье", "Завершение вечера"],
    wishesKicker: "От всего сердца",
    wishesTitle: "Наши пожелания",
    wishesText: "Самый ценный подарок для нас — ваше присутствие, улыбки и хорошее настроение!",
    rsvpKicker: "Ваш ответ поможет нам",
    rsvpTitle: "Будете ли вы с нами?",
    nameLabel: "Ваше имя",
    namePlaceholder: "Как к вам обращаться?",
    attendanceLegend: "Вы сможете прийти?",
    attendYes: "С радостью приду",
    attendNo: "К сожалению, не смогу",
    guestCount: "Количество гостей",
    guestCountAria: "Количество гостей",
    decreaseGuests: "Уменьшить количество гостей",
    increaseGuests: "Увеличить количество гостей",
    wishLabel: "Пожелание молодожёнам",
    wishPlaceholder: "Напишите несколько тёплых слов",
    submit: "Отправить ответ",
    sending: "Отправляем…",
    success: "Спасибо! Ваш ответ сохранён.",
    error: "Не удалось отправить ответ. Попробуйте ещё раз.",
    countdownAria: "Обратный отсчёт до свадьбы",
    countdownPre: "До",
    countdownTitle: "нашей свадьбы",
    units: ["дней", "часов", "минут", "секунд"],
    love: "С любовью,"
  },
  ky: {
    htmlLang: "ky",
    locale: "ky_KG",
    title: "Бекзат & Алина — үйлөнүү тоюна чакыруу",
    description: "2027-жылдын 12-июнунда өтө турган өзгөчө күнүбүздү биз менен бөлүшүүгө чакырабыз.",
    languageLabel: "Тилди тандоо",
    dateLabel: "2027-жылдын 12-июну",
    scroll: "Төмөн сүрүңүз",
    letterTitle: "Кымбаттуу туугандар<br />жана достор!",
    letterText: "Бул өзгөчө күндү сиздер менен бөлүшүүгө кубанычтабыз. Сиздерди үйлөнүү тоюбуздун бир бөлүгү болууга чакырабыз!",
    calendarLabel: "2027-жылдын июнь айынын календары",
    calendarKicker: "Бул күндү сактап коюңуз",
    month: "июнь",
    weekdays: ["Дш", "Шш", "Шр", "Бш", "Жм", "Иш", "Жк"],
    locationKicker: "Той өтүүчү жер",
    locationType: "Банкеттик зал",
    address: "Бишкек ш., Чүй көч., 123",
    map: "Картадан ачуу",
    eventsKicker: "Бул өзгөчө күн",
    eventsTitle: "Күндүн программасы",
    events: ["Конокторду тосуп алуу", "Нике кыюу аземи", "Майрамдык кечки тамак", "Бий жана көңүл ачуу", "Кеченин аякташы"],
    wishesKicker: "Чын жүрөктөн",
    wishesTitle: "Биздин каалоолор",
    wishesText: "Биз үчүн эң баалуу белек — сиздердин катышууңуздар, жылмаюуңуздар жана жакшы маанайыңыздар!",
    rsvpKicker: "Жообуңуз бизге жардам берет",
    rsvpTitle: "Биз менен болосузбу?",
    nameLabel: "Сиздин атыңыз",
    namePlaceholder: "Сизге кантип кайрылалы?",
    attendanceLegend: "Тойго келе аласызбы?",
    attendYes: "Кубаныч менен келем",
    attendNo: "Тилекке каршы, келе албайм",
    guestCount: "Коноктордун саны",
    guestCountAria: "Коноктордун саны",
    decreaseGuests: "Коноктордун санын азайтуу",
    increaseGuests: "Коноктордун санын көбөйтүү",
    wishLabel: "Жаңы үйлөнгөндөргө каалоо",
    wishPlaceholder: "Бир нече жылуу сөз жазыңыз",
    submit: "Жоопту жөнөтүү",
    sending: "Жөнөтүлүүдө…",
    success: "Рахмат! Жообуңуз сакталды.",
    error: "Жооп жөнөтүлгөн жок. Кайра аракет кылыңыз.",
    countdownAria: "Үйлөнүү тоюна чейинки убакыт",
    countdownPre: "Биздин",
    countdownTitle: "үйлөнүү тоюбузга чейин",
    units: ["күн", "саат", "мүнөт", "секунд"],
    love: "Сүйүү менен,"
  },
  kk: {
    htmlLang: "kk",
    locale: "kk_KZ",
    title: "Бекзат & Алина — үйлену тойына шақыру",
    description: "2027 жылғы 12 маусымда өтетін ерекше күнімізді бізбен бөлісуге шақырамыз.",
    languageLabel: "Тілді таңдау",
    dateLabel: "2027 жылғы 12 маусым",
    scroll: "Төмен жылжытыңыз",
    letterTitle: "Құрметті туыстар<br />мен достар!",
    letterText: "Осы ерекше күнді сіздермен бірге өткізуге қуаныштымыз. Сіздерді үйлену тойымыздың бір бөлігі болуға шақырамыз!",
    calendarLabel: "2027 жылғы маусым күнтізбесі",
    calendarKicker: "Бұл күнді сақтаңыз",
    month: "маусым",
    weekdays: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"],
    locationKicker: "Той өтетін орын",
    locationType: "Банкет залы",
    address: "Бішкек қ., Чүй көш., 123",
    map: "Картадан ашу",
    eventsKicker: "Осы ерекше күн",
    eventsTitle: "Күн бағдарламасы",
    events: ["Қонақтарды қарсы алу", "Неке қию рәсімі", "Мерекелік кешкі ас", "Би және көңіл көтеру", "Кештің аяқталуы"],
    wishesKicker: "Шын жүректен",
    wishesTitle: "Біздің тілегіміз",
    wishesText: "Біз үшін ең қымбат сыйлық — сіздердің қатысуларыңыз, күлкілеріңіз және жақсы көңіл күйлеріңіз!",
    rsvpKicker: "Жауабыңыз бізге көмектеседі",
    rsvpTitle: "Бізбен бірге боласыз ба?",
    nameLabel: "Сіздің атыңыз",
    namePlaceholder: "Атыңызды енгізіңіз",
    attendanceLegend: "Тойға келе аласыз ба?",
    attendYes: "Қуана келемін",
    attendNo: "Өкінішке қарай, келе алмаймын",
    guestCount: "Қонақтар саны",
    guestCountAria: "Қонақтар саны",
    decreaseGuests: "Қонақтар санын азайту",
    increaseGuests: "Қонақтар санын көбейту",
    wishLabel: "Жас жұбайларға тілек",
    wishPlaceholder: "Жылы лебізіңізді жазыңыз",
    submit: "Жауапты жіберу",
    sending: "Жіберілуде…",
    success: "Рақмет! Жауабыңыз сақталды.",
    error: "Жауап жіберілмеді. Қайта көріңіз.",
    countdownAria: "Үйлену тойына дейінгі уақыт",
    countdownPre: "Біздің",
    countdownTitle: "тойымызға дейін",
    units: ["күн", "сағат", "минут", "секунд"],
    love: "Сүйіспеншілікпен,"
  }
};

const FALLBACK = {
  public_id: "12",
  languages: { enabled: ["ru", "ky", "kk"], default: "ru" },
  names: { groom: "Бекзат", bride: "Алина" },
  date: "2027-06-12T16:30:00+06:00",
  invitation: {
    ru: { title: "Дорогие родные и друзья!", text: translations.ru.letterText },
    ky: { title: "Кымбаттуу туугандар жана достор!", text: translations.ky.letterText },
    kk: { title: "Құрметті туыстар мен достар!", text: translations.kk.letterText }
  },
  wish_block: {
    enabled: true,
    content: {
      ru: { title: translations.ru.wishesTitle, text: translations.ru.wishesText },
      ky: { title: translations.ky.wishesTitle, text: translations.ky.wishesText },
      kk: { title: translations.kk.wishesTitle, text: translations.kk.wishesText }
    }
  },
  ceremonies: [
    { time: "16:30", sort_order: 1, content: { ru: { title: translations.ru.events[0] }, ky: { title: translations.ky.events[0] }, kk: { title: translations.kk.events[0] } } },
    { time: "17:00", sort_order: 2, content: { ru: { title: translations.ru.events[1] }, ky: { title: translations.ky.events[1] }, kk: { title: translations.kk.events[1] } } },
    { time: "18:00", sort_order: 3, content: { ru: { title: translations.ru.events[2] }, ky: { title: translations.ky.events[2] }, kk: { title: translations.kk.events[2] } } },
    { time: "20:00", sort_order: 4, content: { ru: { title: translations.ru.events[3] }, ky: { title: translations.ky.events[3] }, kk: { title: translations.kk.events[3] } } },
    { time: "23:00", sort_order: 5, content: { ru: { title: translations.ru.events[4] }, ky: { title: translations.ky.events[4] }, kk: { title: translations.kk.events[4] } } }
  ],
  venue: {
    content: {
      ru: { name: "Изумруд", type: translations.ru.locationType, address: translations.ru.address },
      ky: { name: "Изумруд", type: translations.ky.locationType, address: translations.ky.address },
      kk: { name: "Изумруд", type: translations.kk.locationType, address: translations.kk.address }
    },
    map: { enabled: true, google_url: "", two_gis_url: "" }
  },
  rsvp: { enabled: true, allow_guest_wish: true, max_guests: 10 }
};

const normalizeLanguage = (code) => {
  if (code === "kg") return "ky";
  if (code === "kz") return "kk";
  return translations[code] ? code : "ru";
};

const normalizeCeremonies = (value) => {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object") return [];
  for (const key of ["items", "records", "data", "ceremonies", "results"]) {
    if (Array.isArray(value[key])) return value[key];
  }
  if ("time" in value || "content" in value) return [value];
  return Object.values(value).filter((item) => item && typeof item === "object" && ("time" in item || "content" in item));
};

const mergeRecord = (data = {}) => {
  const ceremonies = normalizeCeremonies(data.ceremonies);
  return {
    ...FALLBACK,
    ...data,
    names: { ...FALLBACK.names, ...(data.names || {}) },
    languages: { ...FALLBACK.languages, ...(data.languages || {}) },
    ceremonies: ceremonies.length ? ceremonies : FALLBACK.ceremonies,
    venue: {
      ...FALLBACK.venue,
      ...(data.venue || {}),
      map: { ...FALLBACK.venue.map, ...(data.venue?.map || {}) }
    },
    rsvp: { ...FALLBACK.rsvp, ...(data.rsvp || {}) }
  };
};

const state = {
  record: FALLBACK,
  weddingDate: new Date(FALLBACK.date),
  maxGuests: FALLBACK.rsvp.max_guests
};

const enabledLanguages = () => {
  const source = Array.isArray(state.record.languages?.enabled) ? state.record.languages.enabled : FALLBACK.languages.enabled;
  return [...new Set(source.map(normalizeLanguage).filter((code) => translations[code]))];
};

const localized = (source = {}) => {
  const preferred = normalizeLanguage(state.record.languages?.default);
  return source[currentLanguage] || source[currentLanguage === "ky" ? "kg" : currentLanguage] || source[preferred] || source.ru || Object.values(source)[0] || {};
};

const languageButtons = [...document.querySelectorAll("[data-language]")];
let currentLanguage = "ru";

const text = (selector, value) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
};

const configureLanguageMenu = () => {
  const enabled = enabledLanguages();
  const menu = document.querySelector("#languageMenu");
  languageButtons.forEach((button) => { button.hidden = !enabled.includes(button.dataset.language); });
  if (menu) menu.hidden = previewMode || enabled.length < 2;
  text("#currentLanguage", { ru: "RU", ky: "KG", kk: "KZ" }[currentLanguage]);
};

const renderCalendar = () => {
  const copy = translations[currentLanguage];
  const date = state.weddingDate;
  const year = date.getFullYear();
  const month = date.getMonth();
  const selectedDay = date.getDate();
  const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const title = document.querySelector(".calendar-title");
  if (title) {
    title.querySelector("strong").textContent = String(selectedDay);
    title.querySelector("span").textContent = copy.month;
    title.querySelector("small").textContent = String(year);
  }
  const days = document.querySelector(".calendar-days");
  if (!days) return;
  const nodes = [];
  for (let index = 0; index < firstDay; index += 1) {
    const empty = document.createElement("span");
    empty.className = "empty";
    empty.setAttribute("aria-hidden", "true");
    nodes.push(empty);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const node = document.createElement("span");
    node.textContent = String(day);
    if (day === selectedDay) {
      node.className = "wedding-day";
      node.setAttribute("aria-current", "date");
      const heart = document.createElement("i");
      heart.setAttribute("aria-hidden", "true");
      node.append(heart);
    }
    nodes.push(node);
  }
  days.replaceChildren(...nodes);
};

const renderRecord = () => {
  const record = state.record;
  const copy = translations[currentLanguage];
  const groom = record.names?.groom || FALLBACK.names.groom;
  const bride = record.names?.bride || FALLBACK.names.bride;
  const nameNodes = document.querySelectorAll(".names > span");
  if (nameNodes[0]) nameNodes[0].textContent = groom;
  if (nameNodes[1]) nameNodes[1].textContent = bride;
  text(".countdown-signature strong", `${groom} & ${bride}`);

  const date = state.weddingDate;
  const dateParts = document.querySelectorAll(".date > span");
  if (dateParts[0]) dateParts[0].textContent = String(date.getDate()).padStart(2, "0");
  if (dateParts[1]) dateParts[1].textContent = String(date.getMonth() + 1).padStart(2, "0");
  if (dateParts[2]) dateParts[2].textContent = String(date.getFullYear());
  renderCalendar();

  const invitation = localized(record.invitation);
  text(".letter-heading", invitation.title || copy.letterTitle.replace(/<br \/>/g, " "));
  text(".letter-copy p", invitation.text || copy.letterText);

  const venue = localized(record.venue?.content);
  text(".location-type", venue.type || copy.locationType);
  text(".location-copy h2", venue.name || "");
  text(".location-copy address", venue.address || copy.address);
  const mapLink = document.querySelector(".location-map");
  const map = record.venue?.map || {};
  const query = [venue.name, venue.address].filter(Boolean).join(", ");
  if (mapLink) {
    mapLink.hidden = map.enabled === false;
    mapLink.href = map.google_url || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  const ceremonies = normalizeCeremonies(record.ceremonies).sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0)).slice(0, 5);
  document.querySelectorAll(".event-item").forEach((item, index) => {
    const ceremony = ceremonies[index];
    item.hidden = !ceremony;
    if (!ceremony) return;
    item.querySelector("time").textContent = ceremony.time || "";
    item.querySelector("h3").textContent = localized(ceremony.content).title || copy.events[index] || "";
  });

  const wishSection = document.querySelector(".wishes-section");
  const wish = localized(record.wish_block?.content);
  if (wishSection) wishSection.hidden = record.wish_block?.enabled === false;
  text(".wishes-card h2", wish.title || copy.wishesTitle);
  text(".wishes-text", wish.text || copy.wishesText);

  const rsvp = record.rsvp || {};
  const rsvpSection = document.querySelector(".rsvp-section");
  if (rsvpSection) rsvpSection.hidden = rsvp.enabled === false;
  const wishField = document.querySelectorAll(".rsvp-field")[1];
  if (wishField) wishField.hidden = rsvp.allow_guest_wish === false;
  state.maxGuests = Math.max(1, Math.min(20, Number(rsvp.max_guests) || 10));

  const pageTitle = `${groom} & ${bride} — ${currentLanguage === "ru" ? "свадебное приглашение" : currentLanguage === "ky" ? "үйлөнүү тоюна чакыруу" : "үйлену тойына шақыру"}`;
  document.title = pageTitle;
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", pageTitle);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", pageTitle);
};

const applyLanguage = (language, persist = true) => {
  currentLanguage = normalizeLanguage(language);
  const copy = translations[currentLanguage];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", copy.description);
  document.querySelector('meta[property="og:locale"]')?.setAttribute("content", copy.locale);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", copy.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", copy.description);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", copy.title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", copy.description);

  const switcher = document.querySelector(".language-menu");
  switcher?.setAttribute("aria-label", copy.languageLabel);
  languageButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage)));

  document.querySelector(".date")?.setAttribute("aria-label", copy.dateLabel);
  text(".scroll-note span", copy.scroll);
  const letterTitle = document.querySelector(".letter-heading");
  if (letterTitle) letterTitle.innerHTML = copy.letterTitle;
  text(".letter-copy p", copy.letterText);
  document.querySelector(".calendar-card")?.setAttribute("aria-label", copy.calendarLabel);
  text(".calendar-kicker", copy.calendarKicker);
  text(".calendar-title span", copy.month);
  document.querySelectorAll(".calendar-weekdays span").forEach((node, index) => { node.textContent = copy.weekdays[index]; });
  text(".location-kicker", copy.locationKicker);
  text(".location-type", copy.locationType);
  text(".location-copy address", copy.address);
  text(".location-map", copy.map);
  text(".events-heading p", copy.eventsKicker);
  text(".events-heading h2", copy.eventsTitle);
  document.querySelectorAll(".event-item h3").forEach((node, index) => { node.textContent = copy.events[index]; });
  text(".wishes-kicker", copy.wishesKicker);
  text(".wishes-card h2", copy.wishesTitle);
  text(".wishes-text", copy.wishesText);
  text(".rsvp-heading p", copy.rsvpKicker);
  text(".rsvp-heading h2", copy.rsvpTitle);
  const fields = document.querySelectorAll(".rsvp-field");
  fields[0]?.querySelector("span")?.replaceChildren(copy.nameLabel);
  fields[0]?.querySelector("input")?.setAttribute("placeholder", copy.namePlaceholder);
  text(".attendance-field legend", copy.attendanceLegend);
  const attendanceLabels = document.querySelectorAll(".attendance-options label span");
  if (attendanceLabels[0]) attendanceLabels[0].textContent = copy.attendYes;
  if (attendanceLabels[1]) attendanceLabels[1].textContent = copy.attendNo;
  text(".guest-count-field > span", copy.guestCount);
  document.querySelector(".guest-counter")?.setAttribute("aria-label", copy.guestCountAria);
  document.querySelector("#guest-count-minus")?.setAttribute("aria-label", copy.decreaseGuests);
  document.querySelector("#guest-count-plus")?.setAttribute("aria-label", copy.increaseGuests);
  fields[1]?.querySelector("span")?.replaceChildren(copy.wishLabel);
  fields[1]?.querySelector("textarea")?.setAttribute("placeholder", copy.wishPlaceholder);
  text(".rsvp-submit", copy.submit);
  document.querySelector(".countdown-grid")?.setAttribute("aria-label", copy.countdownAria);
  text(".countdown-pretitle", copy.countdownPre);
  text(".countdown-copy h2 span:not(.countdown-pretitle)", copy.countdownTitle);
  document.querySelectorAll(".countdown-grid div > span").forEach((node, index) => { node.textContent = copy.units[index]; });
  text(".countdown-signature span", copy.love);
  text("#loaderText", currentLanguage === "ru" ? "Готовим приглашение…" : currentLanguage === "ky" ? "Чакыруу даярдалууда…" : "Шақыру дайындалуда…");
  configureLanguageMenu();
  renderRecord();

  if (persist) {
    try { localStorage.setItem("blue-bird-language", currentLanguage); } catch {}
  }
};

const eventsSection = document.querySelector(".events-section");
const eventsPath = document.querySelector(".events-line-progress");
const eventsReveal = document.querySelector(".events-line-reveal");
const eventsLine = document.querySelector(".events-line");
const eventItems = [...document.querySelectorAll(".event-item")];

if (eventsSection && eventsPath && eventsReveal && eventsLine && eventItems.length) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  eventsReveal.setAttribute("height", reducedMotion ? "100" : "0");

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  const updateTimeline = () => {
    if (reducedMotion) return;

    const rect = eventsSection.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = clamp((viewport * 0.96 - rect.top) / (rect.height + viewport * 0.16));
    const fadeIn = clamp(progress / 0.035);
    const fadeOut = clamp((1 - progress) / 0.1);
    const sectionOpacity = Math.min(fadeIn, fadeOut);

    const eventTops = eventItems.map((item) =>
      (parseFloat(item.style.getPropertyValue("--event-top")) || 50) / 100
    );
    const reveals = eventTops.map((eventTop) => {
      const eventY = rect.top + rect.height * eventTop;
      return clamp((viewport * 0.88 - eventY) / (viewport * 0.12));
    });

    let lineProgress = 0;
    for (let index = 0; index < reveals.length; index += 1) {
      const reveal = reveals[index];
      if (reveal <= 0) break;

      const target = clamp((eventTops[index] - 0.245) / 0.555);
      const origin = index === 0
        ? 0
        : clamp((eventTops[index - 1] - 0.245) / 0.555);

      lineProgress = origin + (target - origin) * reveal;
      if (reveal < 1) break;
    }

    const lineOpacity = Math.min(reveals[0] || 0, fadeOut);

    eventsReveal.setAttribute("height", `${lineProgress * 100}`);
    eventsLine.style.setProperty("--line-opacity", lineOpacity.toFixed(3));

    eventItems.forEach((item, index) => {
      const reveal = reveals[index];
      const opacity = reveal * sectionOpacity;
      item.style.setProperty("--event-opacity", opacity.toFixed(3));
      item.style.setProperty("--event-shift", `${(1 - reveal) * 20}px`);
    });
  };

  let scheduled = false;
  const requestUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateTimeline();
      scheduled = false;
    });
  };

  updateTimeline();
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate);
}

const rsvpForm = document.querySelector("#guest-rsvp-form");

if (rsvpForm) {
  const countField = document.querySelector("#guest-count-field");
  const countInput = document.querySelector("#guest-count");
  const countValue = document.querySelector("#guest-count-value");
  const minusButton = document.querySelector("#guest-count-minus");
  const plusButton = document.querySelector("#guest-count-plus");
  const status = document.querySelector("#rsvp-status");
  const submitButton = rsvpForm.querySelector(".rsvp-submit");
  const attendanceInputs = [...rsvpForm.querySelectorAll('[name="attendance"]')];

  const setCount = (nextValue) => {
    const value = Math.min(state.maxGuests, Math.max(1, Number(nextValue) || 1));
    countInput.value = String(value);
    countValue.textContent = String(value);
    minusButton.disabled = value <= 1;
    plusButton.disabled = value >= state.maxGuests;
  };

  const syncAttendance = () => {
    const attending = rsvpForm.elements.attendance.value === "true";
    countField.classList.toggle("is-disabled", !attending);
    minusButton.disabled = !attending || Number(countInput.value) <= 1;
    plusButton.disabled = !attending || Number(countInput.value) >= state.maxGuests;
  };

  minusButton.addEventListener("click", () => setCount(Number(countInput.value) - 1));
  plusButton.addEventListener("click", () => setCount(Number(countInput.value) + 1));
  attendanceInputs.forEach((input) => input.addEventListener("change", syncAttendance));

  rsvpForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (previewMode) return;
    const data = new FormData(rsvpForm);
    const attendance = data.get("attendance") === "true";
    const payload = {
      name: String(data.get("name") || "").trim(),
      attendance,
      count: attendance ? Number(data.get("count") || 1) : 1,
      wish: String(data.get("wish") || "").trim()
    };

    if (!payload.name) return;

    submitButton.disabled = true;
    submitButton.textContent = translations[currentLanguage].sending;
    status.textContent = "";
    status.classList.remove("is-error");

    try {
      const response = await fetch(`${API_BASE}/${encodeURIComponent(state.record.public_id || publicId)}/rsvp`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      rsvpForm.reset();
      setCount(1);
      syncAttendance();
      status.textContent = translations[currentLanguage].success;
    } catch (error) {
      console.error("RSVP request failed", error);
      status.textContent = translations[currentLanguage].error;
      status.classList.add("is-error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = translations[currentLanguage].submit;
    }
  });

  setCount(1);
  syncAttendance();
}

const countdownRoot = document.querySelector(".countdown-grid");

if (countdownRoot) {
  const daysNode = countdownRoot.querySelector("[data-countdown-days]");
  const hoursNode = countdownRoot.querySelector("[data-countdown-hours]");
  const minutesNode = countdownRoot.querySelector("[data-countdown-minutes]");
  const secondsNode = countdownRoot.querySelector("[data-countdown-seconds]");

  const updateCountdown = () => {
    let difference = Math.max(0, state.weddingDate.getTime() - Date.now());
    const days = Math.floor(difference / 86400000);
    difference %= 86400000;
    const hours = Math.floor(difference / 3600000);
    difference %= 3600000;
    const minutes = Math.floor(difference / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    daysNode.textContent = String(days).padStart(3, "0");
    hoursNode.textContent = String(hours).padStart(2, "0");
    minutesNode.textContent = String(minutes).padStart(2, "0");
    secondsNode.textContent = String(seconds).padStart(2, "0");
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

const languageMenu = document.querySelector("#languageMenu");
const languageToggle = document.querySelector("#languageToggle");
const languageOptions = document.querySelector("#languageOptions");

languageToggle?.addEventListener("click", () => {
  const open = languageMenu.classList.toggle("is-open");
  languageToggle.setAttribute("aria-expanded", String(open));
});

languageOptions?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-language]");
  if (!button || button.hidden) return;
  applyLanguage(button.dataset.language);
  languageMenu.classList.remove("is-open");
  languageToggle.setAttribute("aria-expanded", "false");
});

document.addEventListener("click", (event) => {
  if (languageMenu && !languageMenu.contains(event.target)) {
    languageMenu.classList.remove("is-open");
    languageToggle?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    languageMenu?.classList.remove("is-open");
    languageToggle?.setAttribute("aria-expanded", "false");
  }
});

const loadInvitation = async () => {
  let record = FALLBACK;
  if (!previewMode) {
    try {
      const response = await fetch(`${API_BASE}/${encodeURIComponent(publicId)}`, { headers: { Accept: "application/json" }, cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const json = await response.json();
      const data = json?.result || json?.item || (Array.isArray(json) ? json[0] : json);
      if (!data || typeof data !== "object") throw new Error("Invalid invitation data");
      record = mergeRecord(data);
    } catch (error) {
      console.warn("Invitation fallback:", error);
    }
  }

  state.record = mergeRecord(record);
  const parsedDate = new Date(state.record.date);
  state.weddingDate = Number.isNaN(parsedDate.getTime()) ? new Date(FALLBACK.date) : parsedDate;

  const enabled = enabledLanguages();
  let stored = "";
  try {
    const saved = localStorage.getItem("blue-bird-language");
    stored = saved ? normalizeLanguage(saved) : "";
  } catch {}
  const preferred = normalizeLanguage(state.record.languages?.default);
  currentLanguage = enabled.includes(stored) ? stored : (enabled.includes(preferred) ? preferred : enabled[0] || "ru");
  applyLanguage(currentLanguage, false);
  document.body.classList.toggle("preview-mode", previewMode);
  document.querySelector("#siteLoader")?.classList.add("is-hidden");
};

loadInvitation();
