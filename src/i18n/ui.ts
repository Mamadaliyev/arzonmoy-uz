export type Lang = 'uz' | 'ru';

export const languages: Record<Lang, { label: string; short: string; href: string; htmlLang: string }> = {
  uz: { label: "O‘zbekcha", short: "UZ", href: "/", htmlLang: "uz" },
  ru: { label: "Русский", short: "RU", href: "/ru/", htmlLang: "ru" },
};

export const phone = "+998 98 128 2288";
export const phoneHref = "tel:+998981282288";
export const phone2 = "+998 97 819 55 55";
export const phone2Href = "tel:+998978195555";
export const telegram = "@matchanov_servis";
export const telegramHref = "https://t.me/matchanov_servis";
export const instagram = "@arzonmoy_uz";
export const instagramHref = "https://www.instagram.com/arzonmoy_uz/";
export const addressLine = "Toshkent, Sergeli tumani, No‘g‘oyqo‘rg‘on MFY";

export const branches = [
  {
    id: "sergeli",
    name: { uz: "Sergeli filiali", ru: "Филиал в Сергели" },
    address: {
      uz: "Toshkent, Sergeli tumani, No‘g‘oyqo‘rg‘on MFY",
      ru: "Ташкент, Сергелийский район, махаллинский сход граждан Нугайкургон",
    },
    phone: "+998 98 128 2288",
    phoneHref: "tel:+998981282288",
    hours: {
      uz: "Dush–Shan 08:00–20:00 · Yak 08:00–19:00",
      ru: "Пн–Сб 08:00–20:00 · Вс 08:00–19:00",
    },
    map: "https://yandex.uz/maps/org/arzonmoy_uz/137580611857/",
    rating: "5.0",
    reviews: 31,
  },
  {
    id: "yashnobod",
    name: { uz: "Yashnobod filiali", ru: "Филиал в Яшнабаде" },
    address: {
      uz: "Toshkent, Yashnobod tumani, Katta Qo‘yliq MFY",
      ru: "Ташкент, Яшнабадский район, махаллинский сход граждан Катта Куйлик",
    },
    phone: "+998 97 819 55 55",
    phoneHref: "tel:+998978195555",
    hours: {
      uz: "Har kuni 08:00–20:00",
      ru: "Ежедневно 08:00–20:00",
    },
    map: "https://yandex.uz/maps/org/arzonmoy_uz/204598070218/",
    rating: "5.0",
    reviews: 21,
  },
] as const;

export const ui = {
  uz: {
    meta: {
      title: "Motor moylari va moy almashtirish Toshkentda | ArzonMoy",
      description:
        "Original motor moylari va moy almashtirish: Mobil, Castrol, Shell, MANNOL, AUSTER, GERMAN GOLD. Toshkentda 2 ta filial — Sergeli va Yashnobod. Arzon narx, kafolat.",
    },
    brand: { name: "ARZON", accent: "MOY", tagline: "Original motor moylari va servis" },
    nav: [
      { href: "#store", label: "Do‘kon" },
      { href: "#features", label: "Afzalliklar" },
      { href: "#how", label: "Qanday ishlaydi" },
      { href: "#reviews", label: "Fikrlar" },
      { href: "#faq", label: "Savollar" },
    ],
    header: {
      cta: "Buyurtma berish",
      menu: "Menyu",
      langLabel: "Til",
    },
    hero: {
      badge: "Yandexda 5.0 reyting · 52 ta sharh",
      titleTop: "Motor moyi",
      titleAccent: "arzon narxda",
      subtitle:
        "Original moylar va moy almashtirish — Toshkentda 2 ta filial: Sergeli va Yashnobod. Moydan tashqari motor va salon filtrlari ham bor.",
      primary: "Buyurtma berish",
      secondary: "Telegramda yozish",
      note: "Qaysi moy mos kelishini bilmasangiz — bepul maslahat beramiz",
      stats: [
        { value: "5.0★", label: "Yandex reytingi" },
        { value: "2", label: "Toshkentda filial" },
        { value: "100%", label: "original mahsulot" },
      ],
      floating: ["Moy almashtirish", "100% original", "2 filial"],
      imageAlt: "ArzonMoy do‘koni — Toshkent, Sergeli filiali",
      storeLabel: "Sergeli filiali",
      storeLink: "Do‘konni ko‘rish",
    },
    brands: {
      label: "Do‘konimizda bor brendlar",
      items: [
        "AUSTER",
        "GERMAN GOLD",
        "MANNOL",
        "MOBIL",
        "CASTROL",
        "SHELL",
        "LIQUI MOLY",
        "KIXX",
        "LUKOIL",
        "WEZER",
        "ALPET",
        "TOTAL",
      ],
    },
    features: {
      eyebrow: "Nega ArzonMoy?",
      title: "Sifat ham, narx ham",
      subtitle:
        "Moyni to‘g‘ridan-to‘g‘ri distribyutordan olamiz — shuning uchun original va arzon. O‘z servisimizda bir zumda almashtirib beramiz.",
      items: [
        {
          icon: "shield",
          title: "100% original",
          text: "Har bir mahsulot seriya raqami va sifat sertifikati bilan birga keladi.",
        },
        {
          icon: "tag",
          title: "Bozordan arzon",
          text: "Vositachilarsiz narx. Boshqa joyda qimmatroq topsangiz — farqni qaytaramiz.",
        },
        {
          icon: "wrench",
          title: "Moy almashtirish",
          text: "Sergeli va Yashnobodda o‘z servisimiz: moy, filtrlar va motor chistka.",
        },
        {
          icon: "chat",
          title: "Bepul maslahat",
          text: "Mashina markasi va yurgan masofasiga qarab eng mos moyni tanlab beramiz.",
        },
      ],
    },
    store: {
      eyebrow: "Bizning do‘kon",
      title: "Toshkentdagi 2 ta filial",
      subtitle:
        "Sergeli va Yashnobodda o‘z do‘konimiz va moy almashtirish servisimiz bor. Moyni joyida ko‘rib tanlang — bir zumda almashtirib beramiz.",
      photos: {
        exterior: "ArzonMoy do‘koni tashqaridan — Sergeli filiali",
        interior: "Do‘kon ichidagi savdo zali va kassa",
        bottles: "Original motor moylari javoni",
      },
      photoCaption: "Sergeli filiali",
      badge: "Yandex 5.0 · 52 ta sharh",
      branchesTitle: "Filiallar va ish vaqti",
      route: "Xaritada ko‘rish",
      call: "Qo‘ng‘iroq qilish",
      reviews: "ta sharh",
      note: "Rasmlar Yandex Xaritadan olingan — do‘konimizning haqiqiy ko‘rinishi.",
    },
    steps: {
      eyebrow: "Qanday ishlaydi",
      title: "4 qadamda moyingiz qo‘lingizda",
      subtitle: "Ro‘yxatdan o‘tish shart emas. Bir qo‘ng‘iroq yoki xabar — tamom.",
      items: [
        { title: "Tanlang", text: "Bizga yozing yoki qo‘ng‘iroq qiling — mashinangizga mos moyni tanlab beramiz." },
        { title: "Buyurtma bering", text: "Telefon yoki Telegram orqali. Oldindan to‘lov shart emas." },
        {
          title: "Keling yoki yetkazamiz",
          text: "Filialga keling — 15 daqiqada almashtiramiz. Toshkent bo‘ylab yetkazib ham beramiz.",
        },
        {
          title: "O‘zgartiring",
          text: "Moy, motor va salon filtrlari — hammasi bir joyda, o‘z servisimizda.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Mijozlar fikri",
      title: "Ular allaqachon ishonishadi",
      subtitle: "Yandex Xaritadagi haqiqiy sharhlar — ikkala filialda ham 5.0 reyting.",
      items: [
        {
          name: "Shahzod Berdiyorov",
          source: "Yandex Xarita · Sergeli",
          text: "Yaqinda moy almashtirdim. Xizmat yaxshi: xodimlar darhol javob berishdi, salon filtrini ham almashtirib berishdi. Qo‘shimcha to‘lov so‘rashmadi.",
        },
        {
          name: "Begzod Bakoev",
          source: "Yandex Xarita · Sergeli",
          text: "Xizmat yaxshi, narxlar hamyonbop. Ba’zilar moy sifati haqida gapirishadi, lekin men 4 yildan beri shu yerdan foydalanaman 👍",
        },
        {
          name: "Otabek Abduxalilov",
          source: "Yandex Xarita · Sergeli",
          text: "Ajoyib servis. Hammaga tavsiya qilaman. Narxlar ulgurji darajada.",
        },
        {
          name: "Sanatbek Matlatipov",
          source: "Yandex Xarita · Sergeli",
          text: "Zo‘r va haqiqatan arzon joy. Sotuvchilar muomalasi yaxshi, to‘g‘ri maslahat berishadi. Bundan keyin ham shu yerda moy almashtiraman.",
        },
        {
          name: "Muhiddin Zuhurov",
          source: "Yandex Xarita · Sergeli",
          text: "Yaxshi moyxona: motor chistka bonus, moy almashtirish tekin. Narxlar hamyonbop, sifat yuqori darajada.",
        },
        {
          name: "Artur Akilov",
          source: "Yandex Xarita · Sergeli",
          text: "Sifatli moylari bor, narxi ham juda maqbul. Tavsiya qilaman, yaqinda o‘zim ham almashtirdim.",
        },
      ],
    },
    faq: {
      eyebrow: "Savol-javob",
      title: "Ko‘p so‘raladigan savollar",
      subtitle: "Javobini topa olmadingizmi? Telegramda yozing — 5 daqiqada javob beramiz.",
      items: [
        {
          q: "Do‘konlar qayerda joylashgan?",
          a: "Ikki filial: Sergeli tumani, No‘g‘oyqo‘rg‘on MFY (dush–shanba 08:00–20:00, yakshanba 08:00–19:00) va Yashnobod tumani, Katta Qo‘yliq MFY (har kuni 08:00–20:00).",
        },
        {
          q: "Moylar originalmi?",
          a: "Ha. Barcha mahsulotlar rasmiy distribyutorlardan olinadi. Har bir idishda seriya raqami va sifat sertifikati bor — istalgan payt tekshirishingiz mumkin.",
        },
        {
          q: "Moyni joyida almashtirsam bo‘ladimi?",
          a: "Albatta. Ikkala filialda ham moy almashtirish xizmati bor: moy, motor va salon filtrlari. Odatda 15–20 daqiqada bajariladi.",
        },
        {
          q: "Qaysi moyni tanlashni bilmayman, nima qilay?",
          a: "Telegram yoki telefon orqali yozing: mashina markasi, modeli, yili va dvigatel hajmini ayting. Ishlab chiqaruvchi tavsiyasiga mos moyni tanlab beramiz.",
        },
        {
          q: "To‘lov qanday amalga oshiriladi?",
          a: "Naqd, plastik karta yoki Click / Payme orqali. Oldindan to‘lov talab qilinmaydi — mahsulotni qo‘lingizda ko‘rib, keyin to‘laysiz.",
        },
        {
          q: "Ulgurji xarid qilsam bo‘ladimi?",
          a: "Ha, servis va do‘konlar uchun alohida ulgurji narxlarimiz bor. Hajm va brend bo‘yicha Telegram orqali kelishamiz.",
        },
      ],
    },
    contact: {
      eyebrow: "Aloqa",
      title: "Buyurtma bering yoki savol bering",
      subtitle: "Har kuni 08:00–20:00 ishlaymiz. Odatda 5 daqiqada javob beramiz.",
      labels: {
        phone: "Telefon",
        telegram: "Telegram",
        instagram: "Instagram",
        address: "Manzil",
        hours: "Ish vaqti",
      },
      address: "Sergeli tumani, No‘g‘oyqo‘rg‘on MFY",
      hours: "Dush–Shan 08:00–20:00 · Yak 08:00–19:00",
      branchesTitle: "Filiallarimiz",
      form: {
        name: "Ismingiz",
        namePlaceholder: "Masalan: Sardor",
        phone: "Telefon raqamingiz",
        phonePlaceholder: "+998 90 000 00 00",
        message: "Xabar (ixtiyoriy)",
        messagePlaceholder: "Qaysi mashina va qanday moy kerak?",
        submit: "Yuborish",
        success: "Rahmat! Tez orada bog‘lanamiz.",
        privacy: "Ma’lumotlaringiz uchinchi shaxslarga berilmaydi.",
      },
    },
    subpage: {
      breadcrumb: "Sahifa yo‘li",
      home: "Bosh sahifa",
      services: "Xizmatlar",
      branches: "Filiallar",
      details: "Manzil va ish vaqti",
      rating: "Yandex reytingi",
      otherServices: "Boshqa xizmatlar",
      branchServices: "Filialda nimalar bor",
      otherBranch: "Ikkinchi filial",
      branch: {
        sergeli: {
          title: "Moy almashtirish Sergelida — No‘g‘oyqo‘rg‘on | ArzonMoy",
          description:
            "Sergelida moy almashtirish va motor moylari do‘koni: No‘g‘oyqo‘rg‘on MFY. Dush–Shan 08:00–20:00, Yak 08:00–19:00. Yandex 5.0. Tel: +998 98 128 2288.",
          h1: "Sergelida moy almashtirish va moy do‘koni",
          intro:
            "No‘g‘oyqo‘rg‘ondagi filialimizda motor moylari do‘koni va almashtirish servisi bir joyda. Moyni javondan tanlab, shu yerda quydirib ketasiz.",
        },
        yashnobod: {
          title: "Moy almashtirish Yashnobodda — Katta Qo‘yliq | ArzonMoy",
          description:
            "Yashnobodda, Qo‘yliq yaqinida moy almashtirish va motor moylari: Katta Qo‘yliq MFY. Har kuni 08:00–20:00. Yandex reytingi 5.0. Tel: +998 97 819 55 55.",
          h1: "Yashnobodda moy almashtirish — Katta Qo‘yliq",
          intro:
            "Katta Qo‘yliqdagi filialimiz haftaning yetti kuni 08:00 dan 20:00 gacha ochiq. Moy, motor va salon filtrlarini joyida almashtirib beramiz.",
        },
      },
    },
    footer: {
      about:
        "Original motor moylari va moy almashtirish — Toshkentda 2 ta filial. Arzon narx, kafolat.",
      colSections: "Bo‘limlar",
      colContact: "Aloqa",
      copyright: "© 2026 ArzonMoy. Barcha huquqlar himoyalangan.",
    },
  },

  ru: {
    meta: {
      title: "Моторные масла и замена масла в Ташкенте | ArzonMoy",
      description:
        "Оригинальные моторные масла и замена масла: Mobil, Castrol, Shell, MANNOL, AUSTER, GERMAN GOLD. 2 филиала в Ташкенте — Сергели и Яшнабад. Недорого, с гарантией.",
    },
    brand: { name: "ARZON", accent: "MOY", tagline: "Оригинальные моторные масла и сервис" },
    nav: [
      { href: "#store", label: "Магазин" },
      { href: "#features", label: "Преимущества" },
      { href: "#how", label: "Как это работает" },
      { href: "#reviews", label: "Отзывы" },
      { href: "#faq", label: "Вопросы" },
    ],
    header: {
      cta: "Заказать",
      menu: "Меню",
      langLabel: "Язык",
    },
    hero: {
      badge: "Рейтинг 5.0 на Яндексе · 52 отзыва",
      titleTop: "Моторное масло",
      titleAccent: "по низкой цене",
      subtitle:
        "Оригинальные масла и замена масла — 2 филиала в Ташкенте: Сергели и Яшнабад. Кроме масел — моторные и салонные фильтры.",
      primary: "Заказать",
      secondary: "Написать в Telegram",
      note: "Не знаете, какое масло подойдёт? Бесплатно подскажем",
      stats: [
        { value: "5.0★", label: "рейтинг на Яндексе" },
        { value: "2", label: "филиала в Ташкенте" },
        { value: "100%", label: "оригинал" },
      ],
      floating: ["Замена масла", "100% оригинал", "2 филиала"],
      imageAlt: "Магазин ArzonMoy — Ташкент, филиал в Сергели",
      storeLabel: "Филиал в Сергели",
      storeLink: "Посмотреть магазин",
    },
    brands: {
      label: "Бренды в нашем магазине",
      items: [
        "AUSTER",
        "GERMAN GOLD",
        "MANNOL",
        "MOBIL",
        "CASTROL",
        "SHELL",
        "LIQUI MOLY",
        "KIXX",
        "LUKOIL",
        "WEZER",
        "ALPET",
        "TOTAL",
      ],
    },
    features: {
      eyebrow: "Почему ArzonMoy?",
      title: "Качество и цена",
      subtitle:
        "Берём масло напрямую у дистрибьютора — поэтому оригинал и дешевле. Заменим масло в своём сервисе за пару минут.",
      items: [
        {
          icon: "shield",
          title: "100% оригинал",
          text: "Каждая канистра идёт с номером партии и сертификатом качества.",
        },
        {
          icon: "tag",
          title: "Дешевле рынка",
          text: "Цена без посредников. Найдёте дороже — вернём разницу.",
        },
        {
          icon: "wrench",
          title: "Замена масла",
          text: "Свой сервис в Сергели и Яшнабаде: масло, фильтры и промывка двигателя.",
        },
        {
          icon: "chat",
          title: "Бесплатная консультация",
          text: "Подберём масло по марке, модели и пробегу вашего автомобиля.",
        },
      ],
    },
    store: {
      eyebrow: "Наш магазин",
      title: "Два филиала в Ташкенте",
      subtitle:
        "В Сергели и Яшнабаде — свой магазин и сервис по замене масла. Посмотрите масло на месте и сразу замените.",
      photos: {
        exterior: "Магазин ArzonMoy снаружи — филиал в Сергели",
        interior: "Торговый зал и касса",
        bottles: "Полка с оригинальными моторными маслами",
      },
      photoCaption: "Филиал в Сергели",
      badge: "Яндекс 5.0 · 52 отзыва",
      branchesTitle: "Филиалы и часы работы",
      route: "Посмотреть на карте",
      call: "Позвонить",
      reviews: "отзывов",
      note: "Фото взяты из Яндекс Карт — реальный вид нашего магазина.",
    },
    steps: {
      eyebrow: "Как это работает",
      title: "Ваше масло в 4 шага",
      subtitle: "Регистрация не нужна. Один звонок или сообщение — и готово.",
      items: [
        { title: "Выберите", text: "Напишите нам или позвоните — подберём масло для вашего автомобиля." },
        { title: "Оформите заказ", text: "По телефону или в Telegram. Предоплата не нужна." },
        {
          title: "Приезжайте или доставим",
          text: "Приезжайте в филиал — заменим за 15 минут. По Ташкенту также доставляем.",
        },
        {
          title: "Замените",
          text: "Масло, моторные и салонные фильтры — всё в одном месте, в нашем сервисе.",
        },
      ],
    },
    testimonials: {
      eyebrow: "Отзывы клиентов",
      title: "Нам уже доверяют",
      subtitle: "Реальные отзывы из Яндекс Карт — рейтинг 5.0 у обоих филиалов.",
      items: [
        {
          name: "Шахзод Бердиёров",
          source: "Яндекс Карты · Сергели",
          text: "Недавно менял масло. Сервис хороший: работники сразу реагировали и всё заменили, салонный фильтр тоже поставили. Дополнительных плат не просили.",
        },
        {
          name: "Бегзод Бакоев",
          source: "Яндекс Карты · Сергели",
          text: "Сервис хороший и цены доступные. Некоторые говорят, что масло некачественное, но я лично уже 4 года пользуюсь услугами этого сервиса 👍",
        },
        {
          name: "Отабек Абдухалилов",
          source: "Яндекс Карты · Сергели",
          text: "Классный сервис. Рекомендую всем. Цена оптовая.",
        },
        {
          name: "Санатбек Матлатипов",
          source: "Яндекс Карты · Сергели",
          text: "Отличное и действительно недорогое место. Продавцы вежливые, дают правильный совет. Теперь всегда буду менять масло здесь.",
        },
        {
          name: "Мухиддин Зухуров",
          source: "Яндекс Карты · Сергели",
          text: "Хорошая маслёнка: промывка двигателя бонусом, замена масла бесплатно. Цены доступные, качество на высоком уровне.",
        },
        {
          name: "Артур Акилов",
          source: "Яндекс Карты · Сергели",
          text: "Качественные масла, и цена очень приемлемая. Советую, недавно там менял — всё было супер.",
        },
      ],
    },
    faq: {
      eyebrow: "Вопросы и ответы",
      title: "Частые вопросы",
      subtitle: "Не нашли ответ? Напишите в Telegram — ответим за 5 минут.",
      items: [
        {
          q: "Где находятся магазины?",
          a: "Два филиала: Сергелийский район, махаллинский сход граждан Нугайкургон (пн–сб 08:00–20:00, вс 08:00–19:00) и Яшнабадский район, махаллинский сход граждан Катта Куйлик (ежедневно 08:00–20:00).",
        },
        {
          q: "Масла оригинальные?",
          a: "Да. Все товары закупаем у официальных дистрибьюторов. На каждой канистре есть номер партии и сертификат качества — можете проверить в любой момент.",
        },
        {
          q: "Можно заменить масло на месте?",
          a: "Конечно. В обоих филиалах есть услуга замены масла: масло, моторные и салонные фильтры. Обычно занимает 15–20 минут.",
        },
        {
          q: "Не знаю, какое масло выбрать, что делать?",
          a: "Напишите в Telegram или позвоните: укажите марку, модель, год и объём двигателя. Подберём масло по рекомендации производителя.",
        },
        {
          q: "Как происходит оплата?",
          a: "Наличными, картой или через Click / Payme. Предоплата не требуется — сначала смотрите товар, потом платите.",
        },
        {
          q: "Можно купить оптом?",
          a: "Да, для сервисов и магазинов есть отдельные оптовые цены. Объём и бренд обсудим в Telegram.",
        },
      ],
    },
    contact: {
      eyebrow: "Контакты",
      title: "Закажите или задайте вопрос",
      subtitle: "Работаем ежедневно 08:00–20:00. Обычно отвечаем за 5 минут.",
      labels: {
        phone: "Телефон",
        telegram: "Telegram",
        instagram: "Instagram",
        address: "Адрес",
        hours: "Часы работы",
      },
      address: "Сергелийский район, сход граждан Нугайкургон",
      hours: "Пн–Сб 08:00–20:00 · Вс 08:00–19:00",
      branchesTitle: "Наши филиалы",
      form: {
        name: "Ваше имя",
        namePlaceholder: "Например: Сардор",
        phone: "Ваш телефон",
        phonePlaceholder: "+998 90 000 00 00",
        message: "Сообщение (необязательно)",
        messagePlaceholder: "Какая машина и какое масло нужно?",
        submit: "Отправить",
        success: "Спасибо! Скоро свяжемся.",
        privacy: "Ваши данные не передаются третьим лицам.",
      },
    },
    subpage: {
      breadcrumb: "Навигационная цепочка",
      home: "Главная",
      services: "Услуги",
      branches: "Филиалы",
      details: "Адрес и время работы",
      rating: "Рейтинг на Яндексе",
      otherServices: "Другие услуги",
      branchServices: "Что есть в филиале",
      otherBranch: "Второй филиал",
      branch: {
        sergeli: {
          title: "Замена масла в Сергели — Нугайкурган | ArzonMoy",
          description:
            "Замена масла и магазин моторных масел в Сергели, Нугайкурган. Пн–Сб 08:00–20:00, Вс 08:00–19:00. Рейтинг 5.0 на Яндексе. Тел.: +998 98 128 2288.",
          h1: "Замена масла и магазин масел в Сергели",
          intro:
            "В филиале в Нугайкургане магазин моторных масел и сервис замены находятся в одном месте. Выбираете масло на полке — и сразу меняете.",
        },
        yashnobod: {
          title: "Замена масла в Яшнабаде — Куйлюк | ArzonMoy",
          description:
            "Замена масла и моторные масла в Яшнабадском районе, рядом с Куйлюком: Катта Куйлик. Ежедневно 08:00–20:00. Рейтинг 5.0. Тел.: +998 97 819 55 55.",
          h1: "Замена масла в Яшнабаде — Катта Куйлюк",
          intro:
            "Филиал в Катта Куйлюке открыт семь дней в неделю с 08:00 до 20:00. Масло, моторные и салонные фильтры заменим на месте.",
        },
      },
    },
    footer: {
      about:
        "Оригинальные моторные масла и замена масла — 2 филиала в Ташкенте. Недорого, с гарантией.",
      colSections: "Разделы",
      colContact: "Контакты",
      copyright: "© 2026 ArzonMoy. Все права защищены.",
    },
  },
} as const;

export type Dict = (typeof ui)[Lang];
