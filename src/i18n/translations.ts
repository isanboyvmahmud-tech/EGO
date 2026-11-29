import { Language } from '../types';

export interface TranslationTree {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    products: string;
    about: string;
    contact: string;
    wishlist: string;
    cart: string;
    searchPlaceholder: string;
    searchOpen: string;
    searchNoResults: string;
    searchViewAll: string;
    themeDark: string;
    themeLight: string;
    menu: string;
  };
  announcement: {
    text: string;
  };
  home: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCtaPrimary: string;
    heroCtaSecondary: string;
    heroTrust1: string;
    heroTrust2: string;
    heroTrust3: string;
    categoriesEyebrow: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    topProductsEyebrow: string;
    topProductsTitle: string;
    topProductsSubtitle: string;
    viewAllProducts: string;
    deliveryEyebrow: string;
    deliveryTitle: string;
    deliverySubtitle: string;
    deliveryFeatures: {
      title: string;
      desc: string;
    }[];
    deliveryCta: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    verifiedBuyer: string;
    purchasedLabel: string;
  };
  product: {
    addToCart: string;
    addedToCart: string;
    addToWishlist: string;
    removeFromWishlist: string;
    quickView: string;
    volume: string;
    topNotes: string;
    heartNotes: string;
    baseNotes: string;
    longevity: string;
    sillage: string;
    inStock: string;
    currency: string;
    badges: {
      bestseller: string;
      new: string;
      exclusive: string;
      sale: string;
    };
    genderLabels: {
      women: string;
      men: string;
      unisex: string;
    };
  };
  productDetail: {
    backToCatalog: string;
    genderTarget: string;
    status: string;
    goToCart: string;
    authenticity: string;
    fastDelivery: string;
    freeSample: string;
    relatedTitle: string;
    relatedSubtitle: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  productsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    allGenders: string;
    sortLabel: string;
    sortFeatured: string;
    sortPriceAsc: string;
    sortPriceDesc: string;
    sortRating: string;
    resultsCount: string;
    resetFilters: string;
    emptyTitle: string;
    emptyDesc: string;
    searchFilterActive: string;
    clearSearch: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    stats: {
      value: string;
      label: string;
    }[];
    valuesTitle: string;
    values: {
      title: string;
      desc: string;
    }[];
    ctaTitle: string;
    ctaButton: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    branchesTitle: string;
    branches: {
      name: string;
      address: string;
      hours: string;
      phone: string;
    }[];
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    topicLabel: string;
    topicOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    successTitle: string;
    successDesc: string;
    sendAnother: string;
  };
  wishlistPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moveAllToCart: string;
    moveToCart: string;
    remove: string;
    emptyTitle: string;
    emptyDesc: string;
    browseProducts: string;
  };
  cartPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    browseProducts: string;
    freeDeliveryUnlocked: string;
    freeDeliveryRemaining: string;
    promoPlaceholder: string;
    promoApply: string;
    promoApplied: string;
    promoInvalid: string;
    promoHint: string;
    giftWrapLabel: string;
    giftWrapPrice: string;
    summaryTitle: string;
    subtotal: string;
    discount: string;
    deliveryFee: string;
    freeLabel: string;
    total: string;
    checkoutTitle: string;
    fullName: string;
    fullNamePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    deliveryMethod: string;
    deliveryOptions: {
      courier: string;
      courierSub: string;
      regional: string;
      regionalSub: string;
      pickup: string;
      pickupSub: string;
    };
    address: string;
    addressPlaceholder: string;
    paymentMethod: string;
    paymentOptions: {
      cash: string;
      payme: string;
      click: string;
      card: string;
    };
    placeOrder: string;
    placingOrder: string;
    validationError: string;
    orderSuccessTitle: string;
    orderSuccessSubtitle: string;
    orderNumberLabel: string;
    telegramSentBadge: string;
    telegramFailedBadge: string;
    continueShopping: string;
    clearCart: string;
  };
  footer: {
    description: string;
    navTitle: string;
    categoriesTitle: string;
    contactTitle: string;
    workingHours: string;
    copyright: string;
    authenticityBadge: string;
  };
  qr: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    urlLabel: string;
    copyBtn: string;
    copiedToast: string;
    wifiHint: string;
    footerBadge: string;
    currentPage: string;
    homePage: string;
  };
}

export const translations: Record<Language, TranslationTree> = {
  uz: {
    brand: {
      name: 'NAFIS PARFUM',
      tagline: 'Haute Parfumerie Toshkent',
    },
    nav: {
      home: 'Asosiy',
      products: 'Mahsulotlar',
      about: 'Do‘kon haqida',
      contact: 'Aloqa',
      wishlist: 'Sevimlilar',
      cart: 'Savat',
      searchPlaceholder: 'Atir nomi, brend yoki nota bo‘yicha qidirish...',
      searchOpen: 'Qidiruv',
      searchNoResults: 'So‘rovingiz bo‘yicha atir topilmadi.',
      searchViewAll: 'Barcha natijalarni katalogda ko‘rish',
      themeDark: 'Tungi rejim',
      themeLight: 'Kunduzgi rejim',
      menu: 'Menyu',
    },
    announcement: {
      text: '100% original Fransuz va Sharqona parfyumeriya • 1 500 000 so‘mdan oshgan buyurtmalarga Toshkent bo‘ylab BEPUL yetkazib berish • Promokod: Mahmud',
    },
    home: {
      heroEyebrow: 'KOLLEKSIYA 2026 • HAUTE PARFUMERIE',
      heroTitle: 'Har bir tomchida unutilmas taassurot va nafosat',
      heroSubtitle:
        'Parij, Grasse va Yaqin Sharqning eng sara parfyumeriya uylaridan original atirlar to‘plami. O‘zingizga xos shleyfni bugun kashf eting.',
      heroCtaPrimary: 'Katalogni ko‘rish',
      heroCtaSecondary: 'Bizning falsafamiz',
      heroTrust1: '100% Original sertifikat',
      heroTrust2: '2 soatda tezkor yetkazish',
      heroTrust3: 'Bepul sovg‘a o‘rami',
      categoriesEyebrow: 'OLAMINGIZNI TANLANG',
      categoriesTitle: 'Atir kategoriyalari',
      categoriesSubtitle:
        'Kayfiyatingiz, mavsum va shaxsiy uslubingizga mos hid yo‘nalishini birgina teginish bilan tanlang.',
      topProductsEyebrow: 'MIJOZLAR TANLOVI',
      topProductsTitle: 'Do‘kondagi Top 8 mahsulot',
      topProductsSubtitle:
        'Eng ko‘p xarid qilingan, barqaror shleyfi va noyob notalari bilan ajralib turuvchi sara atirlarimiz.',
      viewAllProducts: 'Barcha mahsulotlarga o‘tish',
      deliveryEyebrow: 'QULAY VA ISHONCHLI XIZMAT',
      deliveryTitle: 'Butun O‘zbekiston bo‘ylab tezkor yetkazib berish xizmati',
      deliverySubtitle:
        'Buyurtmangizni ehtiyotkorlik bilan maxsus himoya qutisida va brend sovg‘a paketida yetkazib beramiz.',
      deliveryFeatures: [
        {
          title: 'Toshkent bo‘ylab 2 soatda',
          desc: 'Soat 21:00 gacha berilgan buyurtmalarni shahar ichida tezkor kuryer orqali eshigingizgacha yetkazamiz. 1 500 000 so‘mdan boshlab — bepul.',
        },
        {
          title: 'Barcha viloyatlarga 1–3 kunda',
          desc: 'Samarqand, Buxoro, Farg‘ona, Namangan, Xorazm va boshqa barcha hududlarga BTS hamda Fargo ekspress pochtasi orqali ishonchli yetkazish.',
        },
        {
          title: 'Sinov testeri va sovg‘a qadoqlash',
          desc: 'Har bir xaridga 2 ml bepul atir namunasi qo‘shib beriladi. Sovg‘a uchun lenta va tabriknoma bepul tayyorlanadi.',
        },
        {
          title: 'Qulay to‘lov turlari',
          desc: 'Kuryerga naqd pul, Uzcard/Humo terminali, shuningdek Payme va Click orqali xavfsiz to‘lov imkoniyati.',
        },
      ],
      deliveryCta: 'Hoziroq buyurtma berish',
      reviewsEyebrow: 'SAMIMIY TAVSIYALAR',
      reviewsTitle: 'Mijozlarimiz fikri',
      reviewsSubtitle:
        'Nafis Parfum bilan o‘z sevimli atirini topgan doimiy xaridorlarimizning taassurotlari.',
      verifiedBuyer: 'Tasdiqlangan xaridor',
      purchasedLabel: 'Xarid qilingan:',
    },
    product: {
      addToCart: 'Savatga qo‘shish',
      addedToCart: 'Savatga qo‘shildi',
      addToWishlist: 'Sevimlilarga qo‘shish',
      removeFromWishlist: 'Sevimlilardan olish',
      quickView: 'Batafsil',
      volume: 'Hajmi',
      topNotes: 'Yuqori notalar',
      heartNotes: 'Yurak notalari',
      baseNotes: 'Asosiy notalar (Shleyf)',
      longevity: 'Barqarorligi',
      sillage: 'Shleyf darajasi',
      inStock: 'Sotuvda mavjud',
      currency: 'so‘m',
      badges: {
        bestseller: 'Top savdo',
        new: 'Yangi',
        exclusive: 'Eksklyuziv',
        sale: 'Chegirma',
      },
      genderLabels: {
        women: 'Ayollar',
        men: 'Erkaklar',
        unisex: 'Ayol va erkaklar uchun',
      },
    },
    productDetail: {
      backToCatalog: 'Katalogga qaytish',
      genderTarget: 'Kimlar uchun',
      status: 'Holati',
      goToCart: 'Savatga o‘tish',
      authenticity: '100% Original batch-kod bilan',
      fastDelivery: 'Toshkent bo‘ylab 2 soatda yetkazib berish',
      freeSample: 'Har bir buyurtmaga 2 ml tester va sovg‘a o‘rami',
      relatedTitle: 'O‘xshash atirlar',
      relatedSubtitle: 'Ushbu yo‘nalishdagi sizga yoqishi mumkin bo‘lgan boshqa sara kompozitsiyalar.',
      notFoundTitle: 'Mahsulot topilmadi',
      notFoundDesc: 'Kechirasiz, siz izlayotgan atir katalogda mavjud emas yoki manzili o‘zgargan.',
    },
    productsPage: {
      eyebrow: 'TO‘LIQ KATALOG',
      title: 'Barcha atirlar kolleksiyasi',
      subtitle:
        'Do‘konimizdagi barcha original parfyumeriya mahsulotlari. Kategoriya, jins yoki narx bo‘yicha qulay saralang.',
      allCategories: 'Barchasi',
      allGenders: 'Barcha yo‘nalishlar',
      sortLabel: 'Saralash:',
      sortFeatured: 'Tavsiya etilgan',
      sortPriceAsc: 'Avval arzonroq',
      sortPriceDesc: 'Avval qimmatroq',
      sortRating: 'Eng yuqori reyting',
      resultsCount: 'ta atir topildi',
      resetFilters: 'Filtrlarni tozalash',
      emptyTitle: 'Hech qanday mahsulot topilmadi',
      emptyDesc: 'Qidiruv so‘zini yoki tanlangan kategoriyani o‘zgartirib ko‘ring.',
      searchFilterActive: 'Qidiruv natijasi:',
      clearSearch: 'Qidiruvni tozalash',
    },
    aboutPage: {
      eyebrow: 'BIZ HAQIMIZDA',
      title: 'Nafis Parfum — hid san’ati va haqiqiy sifat makoni',
      subtitle:
        '2019-yildan buyon O‘zbekistonda asl nish va lyuks parfyumeriya madaniyatini rivojlantirib kelmoqdamiz.',
      storyTitle: 'Bizning hikoyamiz va qadriyatlarimiz',
      storyP1:
        'Nafis Parfum do‘koni har bir insonning xotirasida qoladigan noyob hidni topishiga yordam berish maqsadida tashkil etilgan. Biz Yevropa va Yaqin Sharqning nufuzli parfyumeriya uylari bilan to‘g‘ridan-to‘g‘ri hamkorlik qilamiz va har bir flakonning asl kelib chiqishini batch-kod orqali kafolatlaymiz.',
      storyP2:
        'Butiklarimizda siz shoshilmasdan o‘nlab notalarni sinab ko‘rishingiz, professional parfyumer-maslahatchilarimizdan individual tavsiya olishingiz yoki onlayn tarzda bir necha daqiqada buyurtma rasmiylashtirishingiz mumkin.',
      stats: [
        { value: '100%', label: 'Original batch-kod kafolati' },
        { value: '12 000+', label: 'Mamnun mijozlarimiz' },
        { value: '180+', label: 'Noyob nish va lyuks atirlar' },
        { value: '2 soat', label: 'Toshkent bo‘ylab tezkor yetkazish' },
      ],
      valuesTitle: 'Nima uchun mijozlar bizni tanlashadi?',
      values: [
        {
          title: 'Faqat asl mahsulotlar',
          desc: 'Har bir flakon zavod muhrlangan holatda keladi va rasmiy distribyutor sertifikatiga ega.',
        },
        {
          title: 'To‘g‘ri saqlash sharoiti',
          desc: 'Atirlar maxsus harorat va yorug‘likdan himoyalangan omborlarda saqlanadi, shuning uchun ularning tarkibi o‘zgarmaydi.',
        },
        {
          title: 'Individual atir tanlash',
          desc: 'Fasl, tadbir va teri kimyosiga mos keluvchi eng ideal kompozitsiyani tanlashda bepul yordam beramiz.',
        },
      ],
      ctaTitle: 'O‘zingizning imzo hidingizni tanlashga tayyormisiz?',
      ctaButton: 'Katalogga o‘tish',
    },
    contactPage: {
      eyebrow: 'ALOQA VA MANZILLAR',
      title: 'Biz bilan bog‘laning',
      subtitle:
        'Atir tanlashda maslahat kerakmi yoki buyurtmangiz bo‘yicha savolingiz bormi? Biz har kuni siz uchun xizmatdamiz.',
      branchesTitle: 'Butiklarimiz manzili',
      branches: [
        {
          name: 'Markaziy Butik — Amir Temur',
          address: 'Toshkent sh., Yunusobod tumani, Amir Temur shoh ko‘chasi, 88-uy',
          hours: 'Har kuni: 10:00 – 22:00',
          phone: '+998 71 200 45 00',
        },
        {
          name: 'Tashkent City Mall Shourumi',
          address: 'Toshkent sh., Shayxontohur tumani, Botir Zokirov ko‘chasi, 7, 2-qavat',
          hours: 'Har kuni: 10:00 – 23:00',
          phone: '+998 90 950 45 00',
        },
      ],
      formTitle: 'Xabar yuborish yoki maslahat olish',
      formSubtitle:
        'Ma’lumotlaringizni qoldiring — parfyumer-konsultantimiz 15 daqiqa ichida siz bilan bog‘lanadi.',
      nameLabel: 'Ismingiz',
      namePlaceholder: 'Masalan, Madina Karimova',
      phoneLabel: 'Telefon raqamingiz',
      phonePlaceholder: '+998 90 123 45 67',
      topicLabel: 'Murojaat mavzusi',
      topicOptions: [
        'Atir tanlash bo‘yicha maslahat',
        'Buyurtma va yetkazib berish',
        'Sovg‘a sertifikati va korporativ buyurtma',
        'Hamkorlik taklifi',
      ],
      messageLabel: 'Xabaringiz',
      messagePlaceholder: 'Qanday hid yo‘nalishlari sizga yoqishini yozing...',
      submitButton: 'Xabarni yuborish',
      successTitle: 'Murojaatingiz qabul qilindi!',
      successDesc:
        'Rahmat! Mutaxassisimiz tez orada ko‘rsatilgan telefon raqami orqali siz bilan bog‘lanadi.',
      sendAnother: 'Yana xabar yuborish',
    },
    wishlistPage: {
      eyebrow: 'SHAXSIY TANLOV',
      title: 'Sevimli atirlaringiz',
      subtitle: 'Keyinroq xarid qilish uchun saqlab qo‘ygan sara parfyumeriya mahsulotlari.',
      moveAllToCart: 'Barchasini savatga qo‘shish',
      moveToCart: 'Savatga o‘tkazish',
      remove: 'O‘chirish',
      emptyTitle: 'Sevimlilar ro‘yxatingiz bo‘sh',
      emptyDesc:
        'Yoqtirgan atirlaringizdagi yurakcha belgisini bosing — ular shu yerda saqlanadi.',
      browseProducts: 'Atirlarni ko‘rish',
    },
    cartPage: {
      eyebrow: 'XARID SAVATCHASI',
      title: 'Savat va buyurtma berish',
      subtitle: 'Tanlangan mahsulotlarni tekshiring va buyurtmani rasmiylashtiring.',
      emptyTitle: 'Savatchangiz hozircha bo‘sh',
      emptyDesc:
        'O‘zingizga yoqqan atirlarni tanlab savatga qo‘shing va qulay yetkazib berish bilan sotib oling.',
      browseProducts: 'Katalogga o‘tish',
      freeDeliveryUnlocked: 'Tabriklaymiz! Buyurtmangiz uchun BEPUL yetkazib berish faollashtirildi.',
      freeDeliveryRemaining: 'Bepul yetkazib berish uchun yana {amount} so‘mlik xarid qiling.',
      promoPlaceholder: 'Promokod (masalan: Mahmud)',
      promoApply: 'Qo‘llash',
      promoApplied: 'Mahmud promokodi qo‘llandi (-10%)',
      promoInvalid: 'Promokod topilmadi. Sinab ko‘ring: Mahmud',
      promoHint: '10% chegirma uchun Mahmud kodidan foydalaning',
      giftWrapLabel: 'Premium sovg‘a qutisi va tabriknoma qo‘shish',
      giftWrapPrice: 'Bepul',
      summaryTitle: 'Buyurtma xulosasi',
      subtotal: 'Mahsulotlar summasi',
      discount: 'Chegirma',
      deliveryFee: 'Yetkazib berish',
      freeLabel: 'Bepul',
      total: 'Jami to‘lov',
      checkoutTitle: 'Xaridor ma’lumotlari va yetkazish',
      fullName: 'Ism va familiya',
      fullNamePlaceholder: 'Masalan, Azizbek Tursunov',
      phone: 'Telefon raqami',
      phonePlaceholder: '+998 90 123 45 67',
      deliveryMethod: 'Yetkazib berish usuli',
      deliveryOptions: {
        courier: 'Toshkent bo‘ylab kuryer',
        courierSub: '2 soat ichida • 35 000 so‘m (1.5 mln dan bepul)',
        regional: 'Viloyatlarga ekspress pochta',
        regionalSub: '1–3 ish kuni • 45 000 so‘m (1.5 mln dan bepul)',
        pickup: 'Do‘kondan olib ketish',
        pickupSub: 'Amir Temur 88 • Bepul',
      },
      address: 'Yetkazib berish manzili',
      addressPlaceholder: 'Shahar/tuman, ko‘cha, uy va xonadon raqami',
      paymentMethod: 'To‘lov turi',
      paymentOptions: {
        cash: 'Naqd (qabul qilishda)',
        payme: 'Payme',
        click: 'Click',
        card: 'Uzcard / Humo',
      },
      placeOrder: 'Buyurtmani tasdiqlash',
      placingOrder: 'Yuborilmoqda...',
      validationError: 'Iltimos, ism, telefon raqami va manzil maydonlarini to‘ldiring.',
      orderSuccessTitle: 'Buyurtmangiz muvaffaqiyatli qabul qilindi!',
      orderSuccessSubtitle:
        'Tez orada operatorimiz buyurtma tafsilotlarini tasdiqlash uchun siz bilan bog‘lanadi.',
      orderNumberLabel: 'Buyurtma raqami',
      telegramSentBadge: 'Buyurtma Telegram botga yuborildi',
      telegramFailedBadge: 'Buyurtma qabul qilindi, lekin Telegramga yuborilmadi',
      continueShopping: 'Xaridni davom ettirish',
      clearCart: 'Savatni tozalash',
    },
    footer: {
      description:
        'Toshkent va O‘zbekiston bo‘ylab asl Fransuz, Italiya va Sharqona atirlar butigi. Har bir tomchida sifat va nafosat kafolati.',
      navTitle: 'Sahifalar',
      categoriesTitle: 'Kategoriyalar',
      contactTitle: 'Aloqa ma’lumotlari',
      workingHours: 'Har kuni: 10:00 – 22:00',
      copyright: '© 2026 NAFIS PARFUM. Barcha huquqlar himoyalangan.',
      authenticityBadge: '100% Original Parfyumeriya Kafolati',
    },
    qr: {
      buttonLabel: 'Telefonda ochish (QR)',
      title: 'Telefonda kirish uchun QR-kod',
      subtitle:
        'Telefon kamerasi bilan QR-kodni skanerlang — sayt darhol telefoningizda ochiladi.',
      urlLabel: 'Telefon uchun havola',
      copyBtn: 'Nusxa olish',
      copiedToast: 'Havola nusxalandi',
      wifiHint:
        'Mahalliy tarmoqda ochish uchun telefon va kompyuter bitta Wi-Fi ga ulangan bo‘lishi kerak.',
      footerBadge: 'Telefonda ochish (QR)',
      currentPage: 'Joriy sahifa',
      homePage: 'Bosh sahifa',
    },
  },
  ru: {
    brand: {
      name: 'NAFIS PARFUM',
      tagline: 'Haute Parfumerie Ташкент',
    },
    nav: {
      home: 'Главная',
      products: 'Каталог',
      about: 'О магазине',
      contact: 'Контакты',
      wishlist: 'Избранное',
      cart: 'Корзина',
      searchPlaceholder: 'Поиск по названию, бренду или нотам...',
      searchOpen: 'Поиск',
      searchNoResults: 'По вашему запросу ароматы не найдены.',
      searchViewAll: 'Посмотреть все результаты в каталоге',
      themeDark: 'Тёмная тема',
      themeLight: 'Светлая тема',
      menu: 'Меню',
    },
    announcement: {
      text: '100% оригинальная французская и восточная парфюмерия • БЕСПЛАТНАЯ доставка по Ташкенту от 1 500 000 сум • Промокод: Mahmud',
    },
    home: {
      heroEyebrow: 'КОЛЛЕКЦИЯ 2026 • HAUTE PARFUMERIE',
      heroTitle: 'Незабываемый шлейф и изысканность в каждой капле',
      heroSubtitle:
        'Оригинальные ароматы от ведущих парфюмерных домов Парижа, Грасса и Ближнего Востока. Найдите своё уникальное звучание уже сегодня.',
      heroCtaPrimary: 'Открыть каталог',
      heroCtaSecondary: 'О нашем доме',
      heroTrust1: '100% Оригинал и батч-код',
      heroTrust2: 'Экспресс-доставка за 2 часа',
      heroTrust3: 'Подарочная упаковка бесплатно',
      categoriesEyebrow: 'ВЫБЕРИТЕ НАПРАВЛЕНИЕ',
      categoriesTitle: 'Категории ароматов',
      categoriesSubtitle:
        'Откройте ольфакторную семью, которая идеально подчеркнёт ваш характер, сезон и настроение.',
      topProductsEyebrow: 'ВЫБОР ПОКУПАТЕЛЕЙ',
      topProductsTitle: 'Топ-8 ароматов магазина',
      topProductsSubtitle:
        'Наши главные бестселлеры с безупречной стойкостью, глубоким раскрытием и благородным шлейфом.',
      viewAllProducts: 'Перейти ко всем товарам',
      deliveryEyebrow: 'УДОБНЫЙ И НАДЁЖНЫЙ СЕРВИС',
      deliveryTitle: 'Быстрая доставка по всему Узбекистану',
      deliverySubtitle:
        'Бережно упаковываем каждый заказ в защитный бокс и фирменный подарочный пакет с пробником.',
      deliveryFeatures: [
        {
          title: 'По Ташкенту за 2 часа',
          desc: 'Заказы, оформленные до 21:00, доставляем курьером прямо до двери в тот же день. От 1 500 000 сум — бесплатно.',
        },
        {
          title: 'Во все регионы за 1–3 дня',
          desc: 'Надёжная отправка в Самарканд, Бухару, Фергану, Наманган, Хорезм и другие области через BTS и Fargo Express.',
        },
        {
          title: 'Пробник и подарочный бокс',
          desc: 'К каждому заказу дарим фирменный семпл 2 мл и оформляем праздничную упаковку с открыткой бесплатно.',
        },
        {
          title: 'Любой удобный способ оплаты',
          desc: 'Наличными курьеру, терминалом Uzcard/Humo, а также быстрая онлайн-оплата через Payme и Click.',
        },
      ],
      deliveryCta: 'Оформить заказ сейчас',
      reviewsEyebrow: 'ЧЕСТНЫЕ ОТЗЫВЫ',
      reviewsTitle: 'Мнения наших клиентов',
      reviewsSubtitle:
        'Впечатления постоянных покупателей, которые уже нашли свой любимый аромат в Nafis Parfum.',
      verifiedBuyer: 'Подтверждённая покупка',
      purchasedLabel: 'Покупка:',
    },
    product: {
      addToCart: 'В корзину',
      addedToCart: 'Добавлено',
      addToWishlist: 'Добавить в избранное',
      removeFromWishlist: 'Убрать из избранного',
      quickView: 'Подробнее',
      volume: 'Объём',
      topNotes: 'Верхние ноты',
      heartNotes: 'Ноты сердца',
      baseNotes: 'Базовые ноты (Шлейф)',
      longevity: 'Стойкость',
      sillage: 'Шлейф',
      inStock: 'В наличии',
      currency: 'сум',
      badges: {
        bestseller: 'Хит продаж',
        new: 'Новинка',
        exclusive: 'Эксклюзив',
        sale: 'Скидка',
      },
      genderLabels: {
        women: 'Женские',
        men: 'Мужские',
        unisex: 'Унисекс',
      },
    },
    productDetail: {
      backToCatalog: 'Назад в каталог',
      genderTarget: 'Для кого',
      status: 'Наличие',
      goToCart: 'Перейти в корзину',
      authenticity: '100% Оригинал с проверкой батч-кода',
      fastDelivery: 'Доставка по Ташкенту за 2 часа',
      freeSample: 'Пробник 2 мл и подарочная упаковка к заказу',
      relatedTitle: 'Похожие ароматы',
      relatedSubtitle: 'Другие композиции из нашей коллекции, которые могут вам понравиться.',
      notFoundTitle: 'Аромат не найден',
      notFoundDesc: 'К сожалению, запрашиваемый аромат не найден в каталоге.',
    },
    productsPage: {
      eyebrow: 'ПОЛНЫЙ КАТАЛОГ',
      title: 'Вся коллекция парфюмерии',
      subtitle:
        'Все оригинальные ароматы нашего бутика. Фильтруйте по категориям, направлению или стоимости.',
      allCategories: 'Все',
      allGenders: 'Все направления',
      sortLabel: 'Сортировка:',
      sortFeatured: 'Рекомендуемые',
      sortPriceAsc: 'Сначала дешевле',
      sortPriceDesc: 'Сначала дороже',
      sortRating: 'Высокий рейтинг',
      resultsCount: 'ароматов найдено',
      resetFilters: 'Сбросить фильтры',
      emptyTitle: 'Ароматы не найдены',
      emptyDesc: 'Попробуйте изменить поисковый запрос или выбрать другую категорию.',
      searchFilterActive: 'Поиск:',
      clearSearch: 'Очистить поиск',
    },
    aboutPage: {
      eyebrow: 'О НАШЕМ ДОМЕ',
      title: 'Nafis Parfum — пространство высокой парфюмерии',
      subtitle:
        'С 2019 года мы развиваем культуру оригинальных нишевых и люксовых ароматов в Узбекистане.',
      storyTitle: 'Наша история и ценности',
      storyP1:
        'Бутик Nafis Parfum создан для тех, кто ищет свой подлинный парфюмерный почерк. Мы сотрудничаем напрямую с официальными дистрибьюторами Европы и Ближнего Востока, гарантируя подлинность каждого флакона по заводскому батч-коду.',
      storyP2:
        'В наших салонах вы можете неспешно познакомиться с композициями, получить консультацию опытного парфюмерного стилиста или оформить заказ онлайн с бережной доставкой до двери.',
      stats: [
        { value: '100%', label: 'Гарантия оригинала по батч-коду' },
        { value: '12 000+', label: 'Довольных покупателей' },
        { value: '180+', label: 'Нишевых и люксовых ароматов' },
        { value: '2 часа', label: 'Экспресс-доставка по Ташкенту' },
      ],
      valuesTitle: 'Почему выбирают именно нас?',
      values: [
        {
          title: 'Безупречная подлинность',
          desc: 'Каждый флакон поступает в заводской слюде и сопровождается подтверждённой документацией.',
        },
        {
          title: 'Идеальные условия хранения',
          desc: 'Мы соблюдаем строгий температурный и световой режим, сохраняя чистоту и глубину каждой ноты.',
        },
        {
          title: 'Персональный подбор',
          desc: 'Поможем подобрать аромат под сезон, деловой образ, особое событие или в подарок близким.',
        },
      ],
      ctaTitle: 'Готовы выбрать свой фирменный аромат?',
      ctaButton: 'Перейти в каталог',
    },
    contactPage: {
      eyebrow: 'КОНТАКТЫ И АДРЕСА',
      title: 'Свяжитесь с нами',
      subtitle:
        'Нужна помощь с выбором аромата или уточнение по заказу? Мы на связи каждый день без выходных.',
      branchesTitle: 'Адреса наших бутиков',
      branches: [
        {
          name: 'Центральный бутик — Амир Темур',
          address: 'г. Ташкент, Юнусабадский район, пр. Амира Темура, 88',
          hours: 'Ежедневно: 10:00 – 22:00',
          phone: '+998 71 200 45 00',
        },
        {
          name: 'Шоурум Tashkent City Mall',
          address: 'г. Ташкент, Шайхантахурский район, ул. Ботира Закирова, 7, 2 этаж',
          hours: 'Ежедневно: 10:00 – 23:00',
          phone: '+998 90 950 45 00',
        },
      ],
      formTitle: 'Написать нам или заказать консультацию',
      formSubtitle:
        'Оставьте ваши контакты — парфюмерный консультант свяжется с вами в течение 15 минут.',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Мадина Каримова',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+998 90 123 45 67',
      topicLabel: 'Тема обращения',
      topicOptions: [
        'Консультация по подбору аромата',
        'Заказ и доставка',
        'Подарочные сертификаты и корпоративные заказы',
        'Предложение о сотрудничестве',
      ],
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Расскажите, какие ноты или ароматы вам нравятся...',
      submitButton: 'Отправить сообщение',
      successTitle: 'Ваше сообщение отправлено!',
      successDesc: 'Спасибо! Наш специалист свяжется с вами по указанному номеру в ближайшее время.',
      sendAnother: 'Отправить ещё одно сообщение',
    },
    wishlistPage: {
      eyebrow: 'ЛИЧНАЯ ПОДБОРКА',
      title: 'Избранные ароматы',
      subtitle: 'Сохранённые парфюмерные композиции, к которым вы хотите вернуться позже.',
      moveAllToCart: 'Перенести всё в корзину',
      moveToCart: 'В корзину',
      remove: 'Удалить',
      emptyTitle: 'Список избранного пуст',
      emptyDesc: 'Нажмите на значок сердца на карточке аромата, чтобы сохранить его здесь.',
      browseProducts: 'Смотреть ароматы',
    },
    cartPage: {
      eyebrow: 'КОРЗИНА ПОКУПАТЕЛЯ',
      title: 'Корзина и оформление заказа',
      subtitle: 'Проверьте выбранные позиции и заполните данные для быстрой доставки.',
      emptyTitle: 'Ваша корзина пока пуста',
      emptyDesc:
        'Добавьте понравившиеся ароматы из каталога и оформите покупку с доставкой до двери.',
      browseProducts: 'Перейти в каталог',
      freeDeliveryUnlocked: 'Поздравляем! Для вашего заказа активирована БЕСПЛАТНАЯ доставка.',
      freeDeliveryRemaining: 'Добавьте товаров ещё на {amount} сум для бесплатной доставки.',
      promoPlaceholder: 'Промокод (например: Mahmud)',
      promoApply: 'Применить',
      promoApplied: 'Промокод Mahmud применён (-10%)',
      promoInvalid: 'Промокод не найден. Попробуйте: Mahmud',
      promoHint: 'Используйте код Mahmud для скидки 10%',
      giftWrapLabel: 'Добавить премиальную подарочную коробку и открытку',
      giftWrapPrice: 'Бесплатно',
      summaryTitle: 'Детали заказа',
      subtotal: 'Сумма товаров',
      discount: 'Скидка',
      deliveryFee: 'Доставка',
      freeLabel: 'Бесплатно',
      total: 'Итого к оплате',
      checkoutTitle: 'Данные получателя и доставка',
      fullName: 'Имя и фамилия',
      fullNamePlaceholder: 'Например, Азизбек Турсунов',
      phone: 'Телефон',
      phonePlaceholder: '+998 90 123 45 67',
      deliveryMethod: 'Способ получения',
      deliveryOptions: {
        courier: 'Курьером по Ташкенту',
        courierSub: 'За 2 часа • 35 000 сум (от 1.5 млн бесплатно)',
        regional: 'Экспресс-почта по регионам',
        regionalSub: '1–3 рабочих дня • 45 000 сум (от 1.5 млн бесплатно)',
        pickup: 'Самовывоз из бутика',
        pickupSub: 'Амир Темур 88 • Бесплатно',
      },
      address: 'Адрес доставки',
      addressPlaceholder: 'Город/район, улица, дом и квартира',
      paymentMethod: 'Способ оплаты',
      paymentOptions: {
        cash: 'Наличными при получении',
        payme: 'Payme',
        click: 'Click',
        card: 'Uzcard / Humo',
      },
      placeOrder: 'Подтвердить заказ',
      placingOrder: 'Отправка...',
      validationError: 'Пожалуйста, заполните имя, телефон и адрес доставки.',
      orderSuccessTitle: 'Ваш заказ успешно оформлен!',
      orderSuccessSubtitle:
        'В ближайшее время наш оператор свяжется с вами для подтверждения деталей доставки.',
      orderNumberLabel: 'Номер заказа',
      telegramSentBadge: 'Заказ отправлен в Telegram-бот',
      telegramFailedBadge: 'Заказ оформлен, но не удалось отправить в Telegram',
      continueShopping: 'Продолжить покупки',
      clearCart: 'Очистить корзину',
    },
    footer: {
      description:
        'Бутик оригинальной французской, итальянской и восточной парфюмерии в Ташкенте с доставкой по всему Узбекистану.',
      navTitle: 'Навигация',
      categoriesTitle: 'Категории',
      contactTitle: 'Контакты',
      workingHours: 'Ежедневно: 10:00 – 22:00',
      copyright: '© 2026 NAFIS PARFUM. Все права защищены.',
      authenticityBadge: 'Гарантия 100% оригинальной парфюмерии',
    },
    qr: {
      buttonLabel: 'Открыть на телефоне (QR)',
      title: 'QR-код для входа с телефона',
      subtitle:
        'Наведите камеру смартфона на QR-код, чтобы сразу открыть сайт на телефоне.',
      urlLabel: 'Ссылка для телефона',
      copyBtn: 'Копировать',
      copiedToast: 'Ссылка скопирована',
      wifiHint:
        'Для локального доступа телефон и компьютер должны быть подключены к одному Wi-Fi.',
      footerBadge: 'Открыть с телефона (QR)',
      currentPage: 'Текущая страница',
      homePage: 'Главная',
    },
  },
};
