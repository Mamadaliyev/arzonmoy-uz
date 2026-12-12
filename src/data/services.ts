import type { Lang } from "../i18n/ui";

interface ServiceText {
  slug: string;
  /** Qisqa nom: breadcrumb va havolalar uchun. */
  name: string;
  /** Havola kartasidagi bir jumlalik izoh. */
  short: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: { title: string; text: string; list?: string[] }[];
  faq: { q: string; a: string }[];
}

export interface ServicePage extends Record<Lang, ServiceText> {
  id: string;
}

export const servicePages: ServicePage[] = [
  {
    id: "change",
    uz: {
      slug: "moy-almashtirish",
      name: "Moy almashtirish",
      short: "Moy, motor va salon filtrlari — odatda 15–20 daqiqada.",
      title: "Arzon moy almashtirish Toshkentda — 15–20 daqiqa | ArzonMoy",
      description:
        "Moy almashtirish Sergeli va Yashnobodda: odatda 15–20 daqiqa, moy va filtrlar bir joyda. Yandex reytingi 5.0. Naqd, karta, Click yoki Payme bilan to‘lang.",
      h1: "Moy almashtirish — odatda 15–20 daqiqada",
      intro:
        "Sergeli va Yashnobod filiallarimizda moyni do‘kondan tanlaysiz va shu yerning o‘zida almashtirasiz. Motor va salon filtrlari ham bor, boshqa joydan qidirish shart emas.",
      sections: [
        {
          title: "Nimalar qilinadi",
          text: "Bir tashrifda quyidagilarni hal qilish mumkin:",
          list: [
            "mashina markasi va yurgan masofasiga qarab moy tanlash",
            "eski moyni to‘kish va yangisini quyish",
            "moy filtrini almashtirish",
            "zarur bo‘lsa, salon filtrini yangilash va motor chistka",
          ],
        },
        {
          title: "Kelishdan oldin nima qilish kerak",
          text: "Telegramda mashina modeli, yili va dvigatel hajmini yozib yuboring. Mos moyni va narxini oldindan aytamiz, siz esa tayyor javob bilan kelasiz. Oldindan to‘lov talab qilinmaydi.",
        },
        {
          title: "Motor chistka har doim kerakmi?",
          text: "Yo‘q. Moy o‘z vaqtida almashtirilib kelgan bo‘lsa, odatda zarurat bo‘lmaydi. Moy turi o‘zgarayotgan, oldingi muddat o‘tib ketgan yoki mashina tarixi noma’lum bo‘lsa, bu haqda usta bilan maslahatlashing: juda iflos motorda yuvish har doim ham foydali emas.",
        },
      ],
      faq: [
        {
          q: "Oldindan yozilish kerakmi?",
          a: "Ro‘yxatdan o‘tish shart emas. Vaqtni tejash uchun filialga qo‘ng‘iroq qilib, bandligini so‘rasangiz bo‘ladi.",
        },
        {
          q: "Moy almashtirish narxi qancha?",
          a: "Narx tanlangan moy, uning hajmi va filtrga bog‘liq. Modelni yozing — aniq summani oldindan aytamiz.",
        },
        {
          q: "Yakshanba kuni ishlaysizmi?",
          a: "Ha. Yakshanba kuni Sergeli filiali 08:00–19:00, Yashnobod filiali 08:00–20:00 ishlaydi.",
        },
      ],
    },
    ru: {
      slug: "zamena-masla",
      name: "Замена масла",
      short: "Масло, моторный и салонный фильтры — обычно за 15–20 минут.",
      title: "Недорогая замена масла в Ташкенте — 15–20 минут | ArzonMoy",
      description:
        "Замена масла в Сергели и Яшнабаде: обычно 15–20 минут, масло и фильтры в одном месте. Рейтинг 5.0 на Яндексе. Оплата наличными, картой, Click или Payme.",
      h1: "Замена масла — обычно за 15–20 минут",
      intro:
        "В филиалах в Сергели и Яшнабаде вы выбираете масло в магазине и сразу меняете его на месте. Моторные и салонные фильтры тоже в наличии — искать их отдельно не нужно.",
      sections: [
        {
          title: "Что входит в работу",
          text: "За один визит можно сделать следующее:",
          list: [
            "подобрать масло по марке и пробегу автомобиля",
            "слить старое масло и залить новое",
            "заменить масляный фильтр",
            "при необходимости обновить салонный фильтр и промыть двигатель",
          ],
        },
        {
          title: "Что сделать перед приездом",
          text: "Напишите в Telegram модель, год и объём двигателя. Мы заранее назовём подходящее масло и цену, и вы приедете с готовым решением. Предоплата не нужна.",
        },
        {
          title: "Всегда ли нужна промывка двигателя?",
          text: "Нет. Если масло меняли вовремя, обычно она не требуется. Если вы меняете тип масла, просрочили замену или не знаете историю машины, посоветуйтесь с мастером: в сильно загрязнённом моторе промывка не всегда полезна.",
        },
      ],
      faq: [
        {
          q: "Нужно ли записываться заранее?",
          a: "Регистрация не нужна. Чтобы сэкономить время, можно позвонить в филиал и спросить о загруженности.",
        },
        {
          q: "Сколько стоит замена масла?",
          a: "Цена зависит от выбранного масла, его объёма и фильтра. Напишите модель — назовём точную сумму заранее.",
        },
        {
          q: "Работаете ли вы в воскресенье?",
          a: "Да. В воскресенье филиал в Сергели работает 08:00–19:00, в Яшнабаде — 08:00–20:00.",
        },
      ],
    },
  },
  {
    id: "oils",
    uz: {
      slug: "motor-moylari",
      name: "Motor moylari do‘koni",
      short: "Mobil, Castrol, Shell, MANNOL va boshqalar. Yetkazib berish bor.",
      title: "Motor moylari Toshkentda arzon narxda — do‘kon | ArzonMoy",
      description:
        "Original motor moylari: Mobil, Castrol, Shell, MANNOL, Liqui Moly, Kixx, Lukoil, AUSTER. Bepul maslahat, Toshkent bo‘ylab yetkazib berish, 2 ta do‘kon.",
      h1: "Motor moylari Toshkentda arzon narxda",
      intro:
        "Moyni distribyutordan to‘g‘ridan-to‘g‘ri olamiz, shu sababli narxda vositachi ustamasi yo‘q. Do‘kondan olib ketishingiz, joyida almashtirishingiz yoki yetkazib berishga buyurtma qilishingiz mumkin.",
      sections: [
        {
          title: "Qaysi brendlar bor",
          text: "AUSTER, GERMAN GOLD, MANNOL, Mobil, Castrol, Shell, Liqui Moly, Kixx, Lukoil, WEZER, ALPET va Total. Kerakli qovushqoqlik va hajm hozir bor-yo‘qligini Telegramda so‘rang.",
        },
        {
          title: "Arzon moy olishda nimada tejash mumkin",
          text: "Qimmat moy har doim ham sizga kerak bo‘lgan moy emas. Muhimi — qovushqoqlik va ruxsatnomaning qo‘llanmaga mosligi. Shu talabga javob beradigan bir nechta brend orasidan hamyonbopini tanlash mumkin. Faqat talabning o‘zidan voz kechib tejash to‘g‘ri emas.",
        },
        {
          title: "Necha litr kerak",
          text: "Hajm dvigatelga bog‘liq va qo‘llanmada yoziladi, ko‘p yengil avtomobillarda u taxminan 3,5–5 litr oralig‘ida. Filtr bilan almashtirilganda biroz ko‘proq ketadi. Ortiqcha quyish ham kam quyish kabi zararli, shuning uchun oxirida daraja shchup bilan tekshiriladi.",
        },
      ],
      faq: [
        {
          q: "Yetkazib berasizmi?",
          a: "Ha, Toshkent bo‘ylab yetkazib beramiz. Vaqti va shartlarini telefon yoki Telegram orqali kelishamiz.",
        },
        {
          q: "Moy originalligini qanday tekshiraman?",
          a: "Idishda seriya raqami bor, sertifikatini esa do‘konda ko‘rishingiz mumkin. To‘lashdan oldin mahsulotni bemalol ko‘zdan kechiring.",
        },
        {
          q: "Boshqa joyda arzonroq topsam-chi?",
          a: "Telegramda yozing: brend, hajm va topgan narxingizni ayting. Qanday taklif bera olishimizni aytamiz.",
        },
      ],
    },
    ru: {
      slug: "motornye-masla",
      name: "Магазин моторных масел",
      short: "Mobil, Castrol, Shell, MANNOL и другие. Есть доставка.",
      title: "Моторные масла в Ташкенте недорого — магазин | ArzonMoy",
      description:
        "Оригинальные моторные масла: Mobil, Castrol, Shell, MANNOL, Liqui Moly, Kixx, Lukoil, AUSTER. Бесплатный подбор, доставка по Ташкенту, 2 магазина.",
      h1: "Моторные масла в Ташкенте недорого",
      intro:
        "Берём масло напрямую у дистрибьютора, поэтому в цене нет наценки посредников. Можно забрать в магазине, заменить на месте или заказать доставку.",
      sections: [
        {
          title: "Какие бренды есть",
          text: "AUSTER, GERMAN GOLD, MANNOL, Mobil, Castrol, Shell, Liqui Moly, Kixx, Lukoil, WEZER, ALPET и Total. Наличие нужной вязкости и объёма уточните в Telegram.",
        },
        {
          title: "На чём можно сэкономить",
          text: "Дорогое масло — не всегда то, которое нужно вашей машине. Главное, чтобы вязкость и допуск соответствовали руководству. Среди брендов, которые отвечают этому требованию, можно выбрать более доступный. А вот экономить на самом требовании не стоит.",
        },
        {
          title: "Сколько литров нужно",
          text: "Объём зависит от двигателя и указан в руководстве; у многих легковых автомобилей это примерно 3,5–5 литров. При замене с фильтром уходит чуть больше. Перелив так же вреден, как и недолив, поэтому в конце уровень проверяют щупом.",
        },
      ],
      faq: [
        {
          q: "Есть ли доставка?",
          a: "Да, доставляем по Ташкенту. Время и условия согласуем по телефону или в Telegram.",
        },
        {
          q: "Как проверить, что масло оригинальное?",
          a: "На канистре есть номер партии, а сертификат можно посмотреть в магазине. Спокойно осмотрите товар до оплаты.",
        },
        {
          q: "А если я найду дешевле?",
          a: "Напишите в Telegram бренд, объём и найденную цену. Скажем, что сможем предложить.",
        },
      ],
    },
  },
  {
    id: "wholesale",
    uz: {
      slug: "ulgurji-motor-moyi",
      name: "Ulgurji motor moylari",
      short: "Servis va do‘konlar uchun alohida narxlar.",
      title: "Ulgurji (optom) motor moylari Toshkentda | ArzonMoy",
      description:
        "Avtoservis va do‘konlar uchun optom motor moylari: MANNOL, Mobil, Castrol, Shell, AUSTER va boshqalar. Narx hajm va brendga qarab. Telegram orqali kelishamiz.",
      h1: "Ulgurji motor moylari — servis va do‘konlar uchun",
      intro:
        "Avtoservis, moyxona va do‘konlar uchun alohida ulgurji narxlarimiz bor. Brend va hajmni yozing, shunga qarab taklif tayyorlaymiz.",
      sections: [
        {
          title: "So‘rovda nimalarni yozish kerak",
          text: "Javob tez va aniq bo‘lishi uchun bir xabarda yuboring:",
          list: [
            "kerakli brend va qovushqoqlik (masalan, 5W-30, 10W-40)",
            "idish hajmi va soni",
            "bir martalikmi yoki muntazam xaridmi",
            "manzil va bog‘lanish uchun telefon",
          ],
        },
        {
          title: "Assortimentni qanday tuzish qulay",
          text: "Kichik servis uchun mijozlaringiz mashinalarida ko‘p uchraydigan 2–3 qovushqoqlikdan boshlash amaliy: sarmoya kam uchraydigan moylarda turib qolmaydi. Keyin sotuvga qarab ro‘yxat kengaytiriladi.",
        },
        {
          title: "Saqlash bo‘yicha maslahat",
          text: "Moyni yopiq idishda, quyosh tushmaydigan va harorati keskin o‘zgarmaydigan joyda saqlang. Avval kelgan partiyani avval soting va yorliqdagi sanani kuzatib boring.",
        },
      ],
      faq: [
        {
          q: "Eng kam buyurtma qancha?",
          a: "Bu brend va hajmga bog‘liq. Telegramda yozing, shartlarni aytamiz.",
        },
        {
          q: "Sertifikat berasizmi?",
          a: "Mahsulotlar sifat sertifikati bilan keladi. Sizga kerakli hujjatlarni buyurtma paytida ayting.",
        },
      ],
    },
    ru: {
      slug: "motornoe-maslo-optom",
      name: "Моторные масла оптом",
      short: "Отдельные цены для сервисов и магазинов.",
      title: "Моторное масло оптом в Ташкенте | ArzonMoy",
      description:
        "Моторные масла оптом для автосервисов и магазинов: MANNOL, Mobil, Castrol, Shell, AUSTER и другие. Цена зависит от объёма и бренда. Обсудим в Telegram.",
      h1: "Моторное масло оптом — для сервисов и магазинов",
      intro:
        "Для автосервисов, пунктов замены масла и магазинов у нас отдельные оптовые цены. Напишите бренд и объём — подготовим предложение.",
      sections: [
        {
          title: "Что указать в запросе",
          text: "Чтобы ответ был быстрым и точным, отправьте одним сообщением:",
          list: [
            "нужный бренд и вязкость (например, 5W-30, 10W-40)",
            "объём тары и количество",
            "разовая это закупка или регулярная",
            "адрес и телефон для связи",
          ],
        },
        {
          title: "Как составить ассортимент",
          text: "Небольшому сервису практично начать с 2–3 вязкостей, которые чаще всего нужны машинам ваших клиентов: деньги не зависнут в редких маслах. Затем список расширяют по продажам.",
        },
        {
          title: "Как хранить масло",
          text: "Держите масло в закрытой таре, без прямого солнца и резких перепадов температуры. Сначала продавайте более раннюю партию и следите за датой на этикетке.",
        },
      ],
      faq: [
        {
          q: "Какой минимальный заказ?",
          a: "Зависит от бренда и объёма. Напишите в Telegram — расскажем условия.",
        },
        {
          q: "Предоставляете ли сертификаты?",
          a: "Продукция поставляется с сертификатом качества. Какие документы нужны вам, сообщите при заказе.",
        },
      ],
    },
  },
];
