import type { Lang } from "@/context/LanguageContext"
import type { MenuCategory, MenuItem } from "@/types/menu"

export const UI_TEXT = {
  fr: {
    nav: {
      home: "Accueil",
      menu: "Menu",
      about: "À propos",
      cart: "Panier",
      openCity: "Ouvert · Marrakech",
      closed: "Fermé",
    },
    status: {
      open: "Ouvert",
      closed: "Fermé",
      openNow: "Ouvert maintenant",
      closedNow: "Fermé actuellement",
    },
    home: {
      intro:
        "Cuisine marocaine 100% fait maison avec la touche de grand-mère : tajines mijotés en terre cuite, couscous royal, salades beldi, pastilla Johara et boissons pressées minute.",
      ctaMenu: "Découvrir le menu",
      ctaWeekly: "Menu de la semaine",
      specialtiesTitle: "Nos spécialités",
      specialtiesSub:
        "Explorez nos univers culinaires préparés chaque jour dans notre cuisine.",
      allMenuLink: "Tout le menu",
      featuredTitle: "Plats vedettes",
      featuredSub:
        "Les coups de cœur de nos clients, prêts à commander en un clic.",
      seeAllDishes: (count: number) => `Voir les ${count} plats du menu`,
      ctaBannerTitle: "Envie d'un bon repas fait maison ?",
      ctaBannerSub:
        "Commandez directement en ligne pour un retrait rapide au comptoir ou une livraison chaude partout à Marrakech.",
      ctaOrderNow: "Commander maintenant",
      ctaStory: "Découvrir notre histoire",
    },
    menu: {
      title: "Notre Menu",
      all: "Tout",
      subtitle: (cats: number, items: number) =>
        `Cuisine Mima · ${cats} catégories et ${items} spécialités préparées chaque jour. Cliquez sur un plat pour voir les ingrédients et options.`,
      priceLabel: "Prix",
      addToCart: "Ajouter au panier",
    },
    about: {
      eyebrow: "NOTRE HISTOIRE · MARRAKECH",
      heroTitle: "À propos de Cuisine Mima",
      storyTitle:
        "La cuisine familiale d'une grand-mère marrakchie, dans un cadre chaleureux et lumineux.",
      storyLead:
        "Chez Cuisine Mima, chaque assiette rend hommage aux gestes patients transmis de génération en génération : épices fraîchement sélectionnées, cuissons douces en terre cuite et accueil sincère.",
      storyP1:
        "Installée à la Résidence Amir (n° 5, quartier Izdihar, 40000 Marrakech), notre maison marie l'authenticité de la cuisine marocaine faite maison à un lieu contemporain clair, apaisant et ouvert sur une terrasse boisée.",
      storyP2:
        "Du tajine poulet au citron confit mijoté dès le matin jusqu'au couscous royal du vendredi, en passant par notre formule déjeuner École Elaraki, nos salades beldi et notre pastilla Johara montée minute, nous cuisinons pour vous comme pour notre propre famille.",
      quote:
        "« Une vraie table marocaine commence toujours par la patience du feu doux et le sourire à l'accueil. »",
      valuesEyebrow: "NOS ENGAGEMENTS",
      valuesTitle: "Nos valeurs",
      valuesSub:
        "Quatre piliers simples qui guident notre cuisine, notre accueil et chacune de vos commandes au quotidien.",
      galleryEyebrow: "AMBIANCE & TABLE",
      galleryTitle: "Galerie",
      gallerySub:
        "Un aperçu de notre façade, de notre terrasse et de notre salle lumineuse.",
      visitTitle: "Venez nous rendre visite à Marrakech",
      visitHours: "Lun - Sam : 12h00 - 23h30 · Dim : 14h30 - 23h30",
      openMaps: "Ouvrir Google Maps",
    },
    atmosphere: {
      title: "Notre atmosphère",
      subtitle:
        "Découvrez la cuisine, la terrasse et l'ambiance chaleureuse de Cuisine Mima à Marrakech.",
    },
    reviews: {
      title: "Ce que disent nos clients sur Google",
      readMore: "Lire la suite",
      readLess: "Réduire",
      ratingLabel: "Google Rating",
      basedOn: (count: number) => `Basé sur ${count} avis · Cuisine Mima`,
    },
    productModal: {
      ingredients: "Ingrédients",
      chooseOne: "Choisissez 1 option",
      addPrefix: "Ajouter",
      forWord: "pour",
      close: "Fermer",
    },
    cart: {
      title: "Votre Panier",
      emptyTitle: "Votre panier est vide",
      emptySub: "Ajoutez des plats du menu pour passer commande.",
      browseMenu: "Parcourir le menu",
      orderLabel: "Commande",
      clearAll: "Tout supprimer",
      showOptions: "voir options",
      hideOptions: "masquer options",
      total: "Total",
      plusDelivery: "+ Frais de livraison",
      checkout: "Commander",
      addedToast: (name: string) => `${name} ajouté au panier`,
      addedQtyToast: (qty: number, name: string) =>
        `${qty}× ${name} ajouté au panier`,
    },
    checkout: {
      title: "Checkout",
      back: "Retour",
      yourInfo: "VOS INFOS",
      fullName: "Nom complet",
      phone: "Numéro de téléphone",
      phonePlaceholder: "06 XXXX",
      deliveryDetails: "DÉTAILS DE LIVRAISON",
      pickup: "À emporter",
      delivery: "Livraison",
      pickupTitle: "Retrait sur place · Cuisine Mima",
      deliveryAddress: "Adresse de livraison",
      addressPlaceholder: "Rue ou quartier, Marrakech",
      locateMe: "Me localiser",
      gpsSearching: "Recherche de votre position...",
      gpsDetected: "Position GPS détectée ✓ Elle sera envoyée sur WhatsApp.",
      gpsDenied:
        "Autorisation refusée. Autorisez la localisation dans votre navigateur puis réessayez.",
      gpsHttpsRequired:
        "Le GPS nécessite HTTPS (il fonctionnera automatiquement sur Vercel).",
      gpsUnavailable:
        "GPS indisponible sur cet appareil. Cliquez sur la carte pour placer votre repère ou saisissez votre adresse.",
      mapHint: "Cliquez sur la carte ou déplacez le repère",
      pinSelected: "Position sélectionnée sur la carte ✓",
      searchingAddress: "Recherche...",
      noSearchResults: "Aucun lieu trouvé. Placez directement le repère sur la carte.",
      yourOrder: "VOTRE COMMANDE",
      commentLabel: "Commentaire (optionnel)",
      commentPlaceholder: "Allergies, instructions de livraison, couverts...",
      promoTitle: "CODE PROMO",
      promoPlaceholder: "Saisir un code promo",
      apply: "APPLIQUER",
      promoApplied: "Code MIMA10 appliqué (-10%)",
      promoInvalid: "Code promo invalide ou expiré.",
      paymentTitle: "MOYEN DE PAIEMENT",
      cash: "Espèce",
      summaryTitle: "RÉCAPITULATIF",
      subtotal: "Sous-total",
      discount: "Réduction",
      deliveryFee: "Frais de livraison",
      free: "Gratuit",
      toCalculate: "À calculer",
      total: "Total",
      chooseAddress: "Choisissez une adresse",
      fillInfo: "Renseignez vos informations",
      confirmBtn: (total: string) => `Confirmer la commande · ${total}`,
      confirmedTitle: "Commande confirmée !",
      refLabel: "Référence",
      viewMaps: "Voir la position Maps",
      sendWhatsapp: "Envoyer le récapitulatif sur WhatsApp",
      backToMenu: "Retour au menu",
    },
    footer: {
      contact: "CONTACT",
      hours: "HORAIRES",
      rights: "Tous droits réservés.",
      country: "Marrakech, Maroc",
    },
    days: [
      "Dimanche",
      "Lundi",
      "Mardi",
      "Mercredi",
      "Jeudi",
      "Vendredi",
      "Samedi",
    ],
  },
  en: {
    nav: {
      home: "Home",
      menu: "Menu",
      about: "About Us",
      cart: "Cart",
      openCity: "Open · Marrakech",
      closed: "Closed",
    },
    status: {
      open: "Open",
      closed: "Closed",
      openNow: "Open now",
      closedNow: "Currently closed",
    },
    home: {
      intro:
        "100% homemade Moroccan cuisine with a grandmother's touch: slow-cooked clay-pot tagines, royal couscous, beldi salads, almond pastilla Johara, and fresh-pressed juices.",
      ctaMenu: "Explore the Menu",
      ctaWeekly: "Weekly Menu",
      specialtiesTitle: "Our Specialties",
      specialtiesSub:
        "Explore our signature homemade Moroccan dishes cooked fresh every day.",
      allMenuLink: "Full menu",
      featuredTitle: "Featured Dishes",
      featuredSub: "Guest favorites ready to order in one click.",
      seeAllDishes: (count: number) => `See all ${count} dishes`,
      ctaBannerTitle: "Craving authentic homemade Moroccan food?",
      ctaBannerSub:
        "Order online for fast counter pickup or hot delivery anywhere in Marrakech.",
      ctaOrderNow: "Order now",
      ctaStory: "Discover our story",
    },
    menu: {
      title: "Our Menu",
      all: "All",
      subtitle: (cats: number, items: number) =>
        `Cuisine Mima · ${cats} categories and ${items} daily specialties. Click any dish to view ingredients and options.`,
      priceLabel: "Price",
      addToCart: "Add to cart",
    },
    about: {
      eyebrow: "OUR STORY · MARRAKECH",
      heroTitle: "About Cuisine Mima",
      storyTitle:
        "A Marrakchi grandmother's family kitchen in a warm, sunlit setting.",
      storyLead:
        "At Cuisine Mima, every plate honors patient culinary gestures passed down through generations: freshly selected spices, gentle clay-pot simmering, and heartfelt hospitality.",
      storyP1:
        "Located at Résidence Amir, No. 5, Izdihar district (40000 Marrakech), our kitchen blends authentic homemade Moroccan cooking with a bright, welcoming dining room and leafy wooden terrace.",
      storyP2:
        "From slow-cooked preserved lemon chicken tagine and Friday royal couscous to our École Elaraki daily lunch formulas, Moroccan salads, and made-to-order almond Johara pastilla, we cook for you just as we cook for family.",
      quote:
        "“A true Moroccan table always begins with the patience of a gentle flame and a warm smile at the door.”",
      valuesEyebrow: "OUR COMMITMENTS",
      valuesTitle: "Our Values",
      valuesSub:
        "Four simple pillars guiding our kitchen, our welcome, and every order you place.",
      galleryEyebrow: "SPACE & AMBIANCE",
      galleryTitle: "Gallery",
      gallerySub:
        "A glimpse of our storefront, sunlit terrace, and welcoming dining room.",
      visitTitle: "Visit us in Marrakech",
      visitHours: "Mon - Sat: 12:00 - 23:30 · Sun: 14:30 - 23:30",
      openMaps: "Open Google Maps",
    },
    atmosphere: {
      title: "Our Atmosphere",
      subtitle:
        "Step inside the kitchen, terrace, and warm ambiance of Cuisine Mima in Marrakech.",
    },
    reviews: {
      title: "What our guests say on Google",
      readMore: "Read more",
      readLess: "Show less",
      ratingLabel: "Google Rating",
      basedOn: (count: number) => `Based on ${count} reviews · Cuisine Mima`,
    },
    productModal: {
      ingredients: "Ingredients",
      chooseOne: "Choose 1 option",
      addPrefix: "Add",
      forWord: "for",
      close: "Close",
    },
    cart: {
      title: "Your Cart",
      emptyTitle: "Your cart is empty",
      emptySub: "Add dishes from the menu to place your order.",
      browseMenu: "Browse menu",
      orderLabel: "Order",
      clearAll: "Clear all",
      showOptions: "view options",
      hideOptions: "hide options",
      total: "Total",
      plusDelivery: "+ Delivery fee",
      checkout: "Checkout",
      addedToast: (name: string) => `${name} added to cart`,
      addedQtyToast: (qty: number, name: string) =>
        `${qty}× ${name} added to cart`,
    },
    checkout: {
      title: "Checkout",
      back: "Back",
      yourInfo: "YOUR INFO",
      fullName: "Full name",
      phone: "Phone number",
      phonePlaceholder: "06 XXXX",
      deliveryDetails: "DELIVERY DETAILS",
      pickup: "Pickup",
      delivery: "Delivery",
      pickupTitle: "Counter pickup · Cuisine Mima",
      deliveryAddress: "Delivery address",
      addressPlaceholder: "Street or neighborhood, Marrakech",
      locateMe: "Locate me",
      gpsSearching: "Finding your location...",
      gpsDetected: "GPS location detected ✓ It will be sent on WhatsApp.",
      gpsDenied:
        "Location permission denied. Please allow location in your browser and try again.",
      gpsHttpsRequired:
        "GPS requires HTTPS (it works automatically once deployed on Vercel).",
      gpsUnavailable:
        "GPS unavailable on this device. Click the map to place your pin or enter your address.",
      mapHint: "Click the map or drag the pin",
      pinSelected: "Location selected on map ✓",
      searchingAddress: "Searching...",
      noSearchResults: "No match found. Drop the pin directly on the map.",
      yourOrder: "YOUR ORDER",
      commentLabel: "Comment (optional)",
      commentPlaceholder: "Allergies, delivery notes, cutlery...",
      promoTitle: "PROMO CODE",
      promoPlaceholder: "Enter a promo code",
      apply: "APPLY",
      promoApplied: "Code MIMA10 applied (-10%)",
      promoInvalid: "Invalid or expired promo code.",
      paymentTitle: "PAYMENT METHOD",
      cash: "Cash",
      summaryTitle: "SUMMARY",
      subtotal: "Subtotal",
      discount: "Discount",
      deliveryFee: "Delivery fee",
      free: "Free",
      toCalculate: "Calculated at address",
      total: "Total",
      chooseAddress: "Choose an address",
      fillInfo: "Complete your details",
      confirmBtn: (total: string) => `Confirm order · ${total}`,
      confirmedTitle: "Order confirmed!",
      refLabel: "Reference",
      viewMaps: "View Maps pin",
      sendWhatsapp: "Send order summary on WhatsApp",
      backToMenu: "Back to menu",
    },
    footer: {
      contact: "CONTACT",
      hours: "OPENING HOURS",
      rights: "All rights reserved.",
      country: "Marrakech, Morocco",
    },
    days: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
  },
  ar: {
    nav: {
      home: "الرئيسية",
      menu: "القائمة",
      about: "من نحن",
      cart: "السلة",
      openCity: "مفتوح · مراكش",
      closed: "مغلق",
    },
    status: {
      open: "مفتوح",
      closed: "مغلق",
      openNow: "مفتوح الآن",
      closedNow: "مغلق حاليا",
    },
    home: {
      intro:
        "مطبخ مغربي منزلي 100% بلمسة الجدة : طواجن مطهوة على نار هادئة في الفخار، كسكس ملكي، سلطات بلدية، بسطيلة جوهرة باللوز وعصائر طازجة.",
      ctaMenu: "اكتشف القائمة",
      ctaWeekly: "قائمة الأسبوع",
      specialtiesTitle: "أطباقنا المميزة",
      specialtiesSub: "اكتشف أشهى الأطباق المغربية المحضرة يوميا في مطبخنا.",
      allMenuLink: "القائمة الكاملة",
      featuredTitle: "الأطباق الأكثر طلبا",
      featuredSub: "اختيارات زبنائنا المفضلة، جاهزة للطلب بنقرة واحدة.",
      seeAllDishes: (count: number) => `عرض جميع الأطباق (${count})`,
      ctaBannerTitle: "تشتهي وجبة منزلية مغربية أصيلة؟",
      ctaBannerSub:
        "اطلب مباشرة عبر الإنترنت للاستلام السريع أو التوصيل الساخن في جميع أنحاء مراكش.",
      ctaOrderNow: "اطلب الآن",
      ctaStory: "اكتشف قصتنا",
    },
    menu: {
      title: "قائمة الطعام",
      all: "الكل",
      subtitle: (cats: number, items: number) =>
        `كويزين ميما · ${cats} أصناف و ${items} طبقا محضرا يوميا. اضغط على أي طبق لعرض المكونات والخيارات.`,
      priceLabel: "الثمن",
      addToCart: "أضف إلى السلة",
    },
    about: {
      eyebrow: "قصتنا · مراكش",
      heroTitle: "عن كويزين ميما",
      storyTitle: "مطبخ عائلي مغربي بلمسة الجدة المراكشية في أجواء دافئة ومشرقة.",
      storyLead:
        "في كويزين ميما، كل طبق يكرّم أسرار الطبخ المغربي المتوارثة عبر الأجيال : توابل منتقاة بعناية، طهي بطيء في الفخار، وترحيب صادق.",
      storyP1:
        "في إقامة أمير، رقم 5، حي الازدهار (40000 مراكش)، يجمع مطعمنا بين أصالة الطبخ المغربي المنزلي وفضاء عصري هادئ ومشرق مع شرفة خشبية محاطة بالخضرة.",
      storyP2:
        "من طاجين الدجاج بالحامض المصير والزيتون إلى الكسكس الملكي ليوم الجمعة، مرورا بقائمة الغداء الأسبوعية لمدرسة العراقي والسلطات البلدية وبسطيلة جوهرة، نطبخ لكم كما نطبخ لعائلتنا.",
      quote:
        "« المائدة المغربية الأصيلة تبدأ دائما بصبر النار الهادئة وابتسامة الترحيب. »",
      valuesEyebrow: "التزاماتنا",
      valuesTitle: "قيمنا",
      valuesSub: "أربع ركائز بسيطة توجه مطبخنا واستقبالنا وكل طلب يصلكم يوميا.",
      galleryEyebrow: "الأجواء والمكان",
      galleryTitle: "معرض الصور",
      gallerySub: "لمحة عن واجهتنا، شرفتنا المشمسة وقاعتنا الدافئة.",
      visitTitle: "تفضلوا بزيارتنا في مراكش",
      visitHours: "الاثنين - السبت : 12:00 - 23:30 · الأحد : 14:30 - 23:30",
      openMaps: "فتح خرائط Google",
    },
    atmosphere: {
      title: "أجواؤنا",
      subtitle: "اكتشف مطبخ وشرفة وأجواء كويزين ميما الدافئة في مراكش.",
    },
    reviews: {
      title: "آراء زبنائنا على Google",
      readMore: "اقرأ المزيد",
      readLess: "إخفاء",
      ratingLabel: "تقييم Google",
      basedOn: (count: number) => `بناء على ${count} تقييما · Cuisine Mima`,
    },
    productModal: {
      ingredients: "المكونات",
      chooseOne: "اختر خيارا واحدا",
      addPrefix: "أضف",
      forWord: "بـ",
      close: "إغلاق",
    },
    cart: {
      title: "سلة الطلبات",
      emptyTitle: "سلتك فارغة",
      emptySub: "أضف أطباقا من القائمة لإتمام طلبك.",
      browseMenu: "تصفح القائمة",
      orderLabel: "الطلب",
      clearAll: "حذف الكل",
      showOptions: "عرض الخيارات",
      hideOptions: "إخفاء الخيارات",
      total: "المجموع",
      plusDelivery: "+ رسوم التوصيل",
      checkout: "إتمام الطلب",
      addedToast: (name: string) => `تمت إضافة ${name} إلى السلة`,
      addedQtyToast: (qty: number, name: string) =>
        `تمت إضافة ${qty}× ${name} إلى السلة`,
    },
    checkout: {
      title: "تأكيد الطلب",
      back: "رجوع",
      yourInfo: "معلوماتك",
      fullName: "الاسم الكامل",
      phone: "رقم الهاتف",
      phonePlaceholder: "06 XXXX",
      deliveryDetails: "تفاصيل التوصيل",
      pickup: "الاستلام من المطعم",
      delivery: "توصيل",
      pickupTitle: "الاستلام من المطعم · Cuisine Mima",
      deliveryAddress: "عنوان التوصيل",
      addressPlaceholder: "الشارع أو الحي، مراكش",
      locateMe: "تحديد موقعي",
      gpsSearching: "جاري تحديد موقعك...",
      gpsDetected: "تم تحديد موقعك بنجاح ✓ سيتم إرساله عبر واتساب.",
      gpsDenied:
        "تم رفض إذن الموقع. يرجى تفعيل الموقع في المتصفح والمحاولة مجددا.",
      gpsHttpsRequired:
        "تحديد الموقع يتطلب HTTPS (يعمل تلقائيا عند النشر على Vercel).",
      gpsUnavailable:
        "تعذر تحديد الموقع تلقائيا. اضغط على الخريطة لوضع العلامة أو اكتب عنوانك.",
      mapHint: "اضغط على الخريطة أو اسحب العلامة",
      pinSelected: "تم تحديد الموقع على الخريطة ✓",
      searchingAddress: "جاري البحث...",
      noSearchResults: "لم يتم العثور على نتائج. ضع العلامة مباشرة على الخريطة.",
      yourOrder: "طلبك",
      commentLabel: "ملاحظة (اختياري)",
      commentPlaceholder: "حساسية، تعليمات التوصيل، ملاحظات...",
      promoTitle: "رمز تخفيض",
      promoPlaceholder: "أدخل الرمز",
      apply: "تطبيق",
      promoApplied: "تم تطبيق الرمز (-10%)",
      promoInvalid: "رمز غير صالح.",
      paymentTitle: "طريقة الدفع",
      cash: "نقدا عند الاستلام",
      summaryTitle: "الملخص",
      subtotal: "المجموع الفرعي",
      discount: "تخفيض",
      deliveryFee: "رسوم التوصيل",
      free: "مجاني",
      toCalculate: "يُحسب حسب العنوان",
      total: "المجموع الكلي",
      chooseAddress: "اختر عنوانا",
      fillInfo: "أكمل معلوماتك",
      confirmBtn: (total: string) => `تأكيد الطلب · ${total}`,
      confirmedTitle: "تم تأكيد طلبك!",
      refLabel: "المرجع",
      viewMaps: "عرض الموقع على الخريطة",
      sendWhatsapp: "إرسال تفاصيل الطلب عبر واتساب",
      backToMenu: "العودة إلى القائمة",
    },
    footer: {
      contact: "التواصل",
      hours: "أوقات العمل",
      rights: "جميع الحقوق محفوظة.",
      country: "مراكش، المغرب",
    },
    days: [
      "الأحد",
      "الاثنين",
      "الثلاثاء",
      "الأربعاء",
      "الخميس",
      "الجمعة",
      "السبت",
    ],
  },
} as const

export const EN_CATEGORIES: Record<
  string,
  { name: string; subtitle?: string }
> = {
  "menu-de-la-semaine": {
    name: "Weekly Menu",
    subtitle: "École Elaraki · Monday, Wednesday & Friday lunch formula · 35 Dhs / meal",
  },
  "tajines-plats": { name: "Tagines & Moroccan Mains" },
  "entrees-salades": { name: "Starters & Salads" },
  "grillades-wraps": { name: "Grills & Wraps" },
  "desserts-maison": { name: "Homemade Desserts" },
  "boissons-cafes": {
    name: "Drinks & Coffee",
    subtitle:
      "All coffees are brewed with Nespresso capsules and served with a bottle of Sidi Ali water",
  },
}

export const EN_ITEMS: Record<
  string,
  {
    name: string
    description?: string
    badge?: string
    ingredients?: string[]
  }
> = {
  "menu-semaine-lundi": {
    name: "Monday: Chicken Tagine or Skewers & Pasta",
    description:
      "Chicken tagine, homemade fries + Yogurt (or Chicken skewers, tomato sauce pasta + Yogurt).",
    badge: "Mon · 35 Dhs",
  },
  "menu-semaine-mercredi": {
    name: "Wednesday: Mash & Kefta or Chicken Tagine",
    description:
      "Homemade mashed potatoes, kefta, fresh veggies + Fruit (or Chicken tagine, homemade fries + Fruit).",
    badge: "Wed · 35 Dhs",
  },
  "menu-semaine-vendredi": {
    name: "Friday: Homemade Burger or Chicken Sandwich",
    description:
      "Homemade burger or chicken sandwich, homemade fries + Homemade cake included.",
    badge: "Fri · 35 Dhs",
  },
  "menu-semaine-pack-3-jours": {
    name: "Full Week Pack (Mon / Wed / Fri)",
    description:
      "All 3 complete lunch meals of the week (École Elaraki) with dessert included · 35 Dhs / meal.",
    badge: "École Elaraki",
  },
  "tajine-poulet-citron-confit-olives": {
    name: "Chicken Tagine with Preserved Lemon & Olives",
    description:
      "Free-range chicken slow-cooked in a clay pot with saffron sauce, beldi preserved lemons, and Marrakech purple olives.",
    badge: "Mima Signature",
    ingredients: [
      "Free-range chicken",
      "Beldi preserved lemons",
      "Purple olives",
      "Saffron & ginger",
      "Homemade khobz bread",
    ],
  },
  "tajine-kefta-oeufs-tomate": {
    name: "Kefta & Egg Tagine in Tomato Sauce",
    description:
      "Spiced beef meatballs seasoned with cumin and sweet paprika, simmered in homemade tomato sauce with soft eggs and fresh cilantro.",
    badge: "Popular",
    ingredients: [
      "Spiced beef kefta",
      "Ripe tomatoes",
      "Farm eggs",
      "Cilantro & parsley",
      "Beldi cumin",
    ],
  },
  "couscous-royal-7-legumes-tfaya": {
    name: "Royal 7-Vegetable & Tfaya Couscous",
    description:
      "Triple-steamed fine semolina topped with seven tender market vegetables, chickpeas, and caramelized onion-raisin tfaya.",
    badge: "Friday Special",
    ingredients: [
      "Fine steamed semolina",
      "7 market vegetables",
      "Chickpeas",
      "Caramelized onion tfaya",
      "Raisins & cinnamon",
    ],
  },
  "harira-marocaine-traditionnelle": {
    name: "Traditional Moroccan Harira",
    description:
      "Authentic Moroccan tomato, lentil, chickpea, and fresh herb soup served with dates, lemon, and warm khobz bread.",
    badge: "Homemade",
  },
  "assortiment-salades-marocaines": {
    name: "Moroccan Salad Assortment",
    description:
      "Five ceramic bowls of cooked and fresh salads: eggplant zaalouk, roasted pepper taktouka, chermoula carrots, and beets.",
    badge: "5 Flavors",
  },
  "assortiment-briouates-cigares-maison": {
    name: "Homemade Briouates & Cigars Assortment",
    description:
      "Hand-rolled crispy pastilla pastry triangles and cigars fried golden to order.",
    badge: "Crispy",
  },
  "assiette-brochettes-mixtes": {
    name: "Mixed Grill Skewers Plate (Kefta & Chicken)",
    description:
      "Four flame-grilled skewers (seasoned kefta and marinated chicken), served with golden homemade fries, fresh salad, and sauces.",
    badge: "Grilled",
  },
  "wrap-mima-poulet-frites": {
    name: "Mima Chicken Wrap & Homemade Fries",
    description:
      "Lightly toasted artisan flatbread filled with marinated chicken, grilled vegetables, and house sauce, served with crispy fries.",
  },
  "pastilla-amandes-fleur-oranger-johara": {
    name: "Almond & Orange Blossom Milk Pastilla (Johara)",
    description:
      "Crispy layered pastilla sheets filled with silky orange-blossom milk cream, roasted crushed almonds, and powdered sugar.",
    badge: "Mima Signature",
    ingredients: [
      "Crispy pastilla sheets",
      "Orange blossom cream",
      "Roasted almonds",
      "Cinnamon & icing sugar",
    ],
  },
  "tiramisu-classique": {
    name: "Classic Tiramisu",
    description:
      "Whipped mascarpone cream layered over Nespresso-soaked ladyfingers and pure cocoa powder.",
  },
  "tiramisu-pistache": {
    name: "Pistachio Tiramisu",
    description:
      "Homemade tiramisu enriched with roasted pistachio cream and crunchy pistachio crumble.",
    badge: "Guest Favorite",
  },
  "cheesecake-parfums": {
    name: "Cheesecake (Daily Flavors)",
    description:
      "Creamy cheesecake on a golden biscuit crust. Choose your daily flavor.",
  },
  "lotus-bowl": {
    name: "Lotus Bowl",
    description:
      "Creamy dessert bowl layered with caramelized Lotus Biscoff spread and biscuit crumble.",
  },
  "lemon-bowl": {
    name: "Lemon Bowl",
    description:
      "Fresh tangy lemon cream layered with crisp butter crumble and citrus zest.",
  },
  "san-sebastian": {
    name: "San Sebastian Cheesecake",
    description:
      "Basque burnt cheesecake with a caramelized top and rich, creamy center.",
    badge: "Homemade",
  },
  "flan-parisien": {
    name: "Parisian Flan",
    description:
      "Silky baked vanilla custard tart on golden pastry, made fresh in-house.",
  },
  "panna-cotta": {
    name: "Panna Cotta",
    description:
      "Delicate vanilla Italian cream topped with homemade fruit coulis.",
  },
  "citronnade-menthe-fraiche": {
    name: "Fresh Mint Lemonade",
    description:
      "Freshly squeezed lemons, Marrakech garden mint leaves, and crushed ice.",
    badge: "Freshly Made",
  },
  "jus-frais-maison": {
    name: "Freshly Pressed Juice of the Day",
    description: "100% pure seasonal fruit juice pressed to order with no additives.",
    badge: "100% Pure Juice",
  },
  "cafe-nespresso": {
    name: "Nespresso Espresso",
    description: "Rich Nespresso capsule espresso served with a bottle of Sidi Ali water.",
  },
  "cafe-allongee": {
    name: "Lungo Coffee",
    description: "Balanced Nespresso Lungo served with a bottle of Sidi Ali water.",
  },
  "cafe-nos-nos": {
    name: "Moroccan Nos Nos Coffee",
    description:
      "Classic half Nespresso espresso, half steamed milk, served with Sidi Ali water.",
  },
  "chocolat-chaud": {
    name: "Hot Chocolate",
    description: "Rich, velvety hot chocolate pairing perfectly with our homemade desserts.",
  },
  "the-a-la-menthe": {
    name: "Moroccan Mint Tea (Small / Medium)",
    description:
      "Green tea infused with fresh nanah mint. Choose small pot (12 Dhs) or medium pot (19 Dhs).",
    badge: "Tradition",
  },
}

export const EN_OPTION_GROUPS: Record<string, string> = {
  "lundi-choix": "Monday Option",
  "mercredi-choix": "Wednesday Option",
  "vendredi-choix": "Main Course",
  "semaine-programme": "Weekly Plan",
  pain: "Bread Side",
  piment: "Spice Level",
  "bouillon-couscous": "Serving Style",
  "sauce-grill": "Sauce Choice",
  "parfum-cheesecake": "Flavor of the Day",
  "eau-citronnade": "Water Choice",
  "parfum-jus": "Fruit Choice",
  "format-the": "Teapot Size",
  "sucre-the": "Sweetness",
}

export const EN_SPECIALTIES: Record<
  string,
  { title: string; subtitle: string; tag: string }
> = {
  "spec-tajines": {
    title: "Tagines & Couscous",
    subtitle: "Slow-simmered in clay pots with traditional Marrakech spices",
    tag: "Slow-Cooked",
  },
  "spec-entrees": {
    title: "Starters & Salads",
    subtitle: "Homemade harira, 5 Moroccan salads, and crispy briouates",
    tag: "Fresh",
  },
  "spec-semaine": {
    title: "Weekly Menu",
    subtitle: "Complete École Elaraki lunch formulas at 35 Dhs / meal",
    tag: "35 Dhs",
  },
  "spec-desserts": {
    title: "Desserts & Coffee",
    subtitle: "Almond Johara pastilla, San Sebastian, Tiramisu & Nespresso",
    tag: "Homemade",
  },
}

export const EN_VALUES: Record<string, { title: string; description: string }> =
  {
    "val-marche": {
      title: "Fresh Market Ingredients",
      description:
        "Seasonal vegetables, fragrant herbs, beldi preserved lemons, and spices selected every morning in Marrakech.",
    },
    "val-terre-cuite": {
      title: "100% Homemade & Slow-Cooked",
      description:
        "Clay-pot tagines, traditional harira, hand-cut fries, and pastries crafted fresh in our kitchen every day.",
    },
    "val-hospitalite": {
      title: "Warm Hospitality & Fair Prices",
      description:
        "A genuine family welcome, generous plates, and accessible everyday pricing for everyone.",
    },
    "val-exigence": {
      title: "Daily Quality & Consistency",
      description:
        "Spotless kitchen standards, cooked-to-order dishes, and continuous service 7 days a week for dine-in, pickup, or delivery.",
    },
  }

export const EN_GALLERY: Record<string, { title: string; subtitle: string }> = {
  "gal-facade": {
    title: "Our Storefront in Izdihar",
    subtitle: "Résidence Amir, No. 5, Izdihar, 40000 Marrakech",
  },
  "gal-terrasse": {
    title: "The Sunlit Terrace",
    subtitle: "Clay pendant lamps, warm wood & lush greenery",
  },
  "gal-interieur": {
    title: "The Bright Dining Room",
    subtitle: "Woven rattan chairs, ochre walls & takeaway counter",
  },
}

export const EN_REELS: Record<
  string,
  { title: string; caption: string; tag: string }
> = {
  "reel-1": {
    title: "Clay-Pot Simmering",
    caption: "Steaming tagines served straight from gentle fire to your table.",
    tag: "Kitchen",
  },
  "reel-2": {
    title: "Couscous & Salads Craft",
    caption: "Hand-rolled semolina, market vegetables, and generous plates.",
    tag: "Tradition",
  },
  "reel-3": {
    title: "Sunlit Terrace Moments",
    caption: "Johara pastilla, fresh-pressed juices, and warm gatherings.",
    tag: "Terrace",
  },
  "reel-4": {
    title: "Flavors of Mima",
    caption: "Moroccan family recipes prepared every morning in Marrakech.",
    tag: "Homemade",
  },
  "reel-5": {
    title: "Dining Room Ambiance",
    caption: "Ochre walls, woven rattan, and heartfelt hospitality.",
    tag: "Dining",
  },
  "reel-6": {
    title: "Around Mima's Table",
    caption: "Grilled skewers, hot harira, and almond pastries.",
    tag: "Table",
  },
}

export const AR_CATEGORIES: Record<
  string,
  { name: string; subtitle?: string }
> = {
  "menu-de-la-semaine": {
    name: "قائمة الأسبوع",
    subtitle: "مدرسة العراقي · وجبة غداء الاثنين، الأربعاء والجمعة · 35 درهم / وجبة",
  },
  "tajines-plats": { name: "الطواجن والأطباق المغربية" },
  "entrees-salades": { name: "المقبلات والسلطات" },
  "grillades-wraps": { name: "المشويات والسندويتشات" },
  "desserts-maison": { name: "حلويات منزلية" },
  "boissons-cafes": {
    name: "المشروبات والقهوة",
    subtitle: "جميع أنواع القهوة بكبسولات Nespresso وتقدم مع قنينة ماء سيدي علي",
  },
}

export const AR_ITEMS: Record<
  string,
  {
    name: string
    description?: string
    badge?: string
    ingredients?: string[]
  }
> = {
  "menu-semaine-lundi": {
    name: "الاثنين : طاجين دجاج أو بروشيط ومعكرونة",
    description:
      "طاجين دجاج مع بطاطس مقلية منزلية + ياغورت (أو بروشيط دجاج، معكرونة بصلصة الطماطم + ياغورت).",
    badge: "الاثنين · 35 د.م",
  },
  "menu-semaine-mercredi": {
    name: "الأربعاء : بوري كفتة أو طاجين دجاج",
    description:
      "بوري منزلية، كفتة وسلطة خضار + فاكهة (أو طاجين دجاج مع بطاطس منزلية + فاكهة).",
    badge: "الأربعاء · 35 د.م",
  },
  "menu-semaine-vendredi": {
    name: "الجمعة : برغر منزلي أو سندويتش دجاج",
    description: "برغر منزلي أو سندويتش دجاج مع بطاطس مقلية منزلية + كيك منزلي.",
    badge: "الجمعة · 35 د.م",
  },
  "menu-semaine-pack-3-jours": {
    name: "باقة الأسبوع الكامل (الاثنين / الأربعاء / الجمعة)",
    description:
      "3 وجبات غداء متكاملة (مدرسة العراقي) مع التحلية · 35 درهم للوجبة.",
    badge: "مدرسة العراقي",
  },
  "tajine-poulet-citron-confit-olives": {
    name: "طاجين الدجاج بالحامض المصير والزيتون",
    description:
      "دجاج مطهو ببطء في الفخار بصلصة الزعفران والحامض المصير البلدي وزيتون مراكش.",
    badge: "توقيع ميما",
    ingredients: [
      "دجاج بلدي",
      "حامض مصير",
      "زيتون بنفسجي",
      "زعفران وزنجبيل",
      "خبز الدار",
    ],
  },
  "tajine-kefta-oeufs-tomate": {
    name: "طاجين الكفتة بالبيض وصلصة الطماطم",
    description:
      "كرات اللحم المفروم المتبلة بالكمون والتحميرة في صلصة طماطم منزلية مع البيض والكزبرة الطازجة.",
    badge: "الأكثر طلبا",
    ingredients: [
      "كفتة بقر متبلة",
      "طماطم طازجة",
      "بيض بلدي",
      "كزبرة وبقدونس",
      "كمون بلدي",
    ],
  },
  "couscous-royal-7-legumes-tfaya": {
    name: "كسكس ملكي بسبع خضار والتفاية",
    description:
      "سميد ناعم مطهو على البخار ثلاث مرات، مزين بسبع خضار موسمية وحمص وتفاية البصل والزبيب المعسلة.",
    badge: "طبق الجمعة",
    ingredients: [
      "سميد فاخر على البخار",
      "7 خضار موسمية",
      "حمص",
      "تفاية بصل معسل",
      "زبيب وقرفة",
    ],
  },
  "harira-marocaine-traditionnelle": {
    name: "حريرة مغربية تقليدية",
    description:
      "حريرة أصيلة بالطماطم والعدس والحمص والكرفس والأعشاب، تقدم مع التمر والحامض وخبز الدار.",
    badge: "محضر منزليا",
  },
  "assortiment-salades-marocaines": {
    name: "تشكيلة سلطات مغربية",
    description:
      "خمس أطباق من السلطات المغربية : زعلوك الباذنجان، تكتوكة الفلفل المشوي، جزر مشرمل وباربا.",
    badge: "5 نكهات",
  },
  "assortiment-briouates-cigares-maison": {
    name: "تشكيلة بريوات وسيغار منزلي",
    description: "أوراق بسطيلة مقرمشة ملفوفة يدويا ومقلية عند الطلب.",
    badge: "مقرمش",
  },
  "assiette-brochettes-mixtes": {
    name: "طبق مشويات مشكلة (كفتة ودجاج)",
    description:
      "أربعة أسياخ مشوية على النار (كفتة متبلة ودجاج متبل) مع بطاطس منزلية وسلطة وصلصات.",
    badge: "مشويات",
  },
  "wrap-mima-poulet-frites": {
    name: "راب ميما بالدجاج وبطاطس منزلية",
    description:
      "خبز محمص محشو بدجاج متبل وخضار مشوية وصلصة منزلية، يقدم مع بطاطس مقرمشة.",
  },
  "pastilla-amandes-fleur-oranger-johara": {
    name: "بسطيلة جوهرة باللوز وماء الزهر",
    description:
      "رقائق بسطيلة مقرمشة بكريمة الحليب وماء الزهر واللوز المحمص والسكر الصقيل.",
    badge: "توقيع ميما",
    ingredients: [
      "ورقة البسطيلة",
      "كريمة ماء الزهر",
      "لوز محمص",
      "قرفة وسكر صقيل",
    ],
  },
  "tiramisu-classique": {
    name: "تيراميسو كلاسيكي",
    description: "كريمة ماسكاربوني خفيفة وبسكويت مشرب بقهوة Nespresso مع الكاكاو.",
  },
  "tiramisu-pistache": {
    name: "تيراميسو بالفستق",
    description: "تيراميسو منزلي غني بكريمة الفستق المحمص ورقائق الفستق المقرمشة.",
    badge: "مفضل الزبناء",
  },
  "cheesecake-parfums": {
    name: "تشيز كيك (نكهات اليوم)",
    description: "تشيز كيك كريمي على قاعدة بسكويت ذهبية. اختر نكهتك المفضلة.",
  },
  "lotus-bowl": {
    name: "لوتس بول",
    description: "تحلية كريمية بنكهة بسكويت لوتس الكراميل اللذيذ.",
  },
  "lemon-bowl": {
    name: "ليمون بول",
    description: "تحلية منعشة بكريمة الليمون الحامض والبسكويت المقرمش.",
  },
  "san-sebastian": {
    name: "سان سيباستيان",
    description: "تشيز كيك باسكي مخبوز بقلب كريمي وطبقة كراميل ذهبية.",
    badge: "محضر منزليا",
  },
  "flan-parisien": {
    name: "فلان باريسي",
    description: "فلان الفانيليا الكريمي التقليدي على عجينة ذهبية.",
  },
  "panna-cotta": {
    name: "بانا كوتا",
    description: "كريمة إيطالية ناعمة بالفانيليا مع صلصة فواكه منزلية.",
  },
  "citronnade-menthe-fraiche": {
    name: "عصير حامض بالنعناع الطازج",
    description: "حامض معصور طازج مع أوراق النعناع المراكشي والثلج.",
    badge: "طازج",
  },
  "jus-frais-maison": {
    name: "عصير فواكه طازج لليوم",
    description: "عصير فواكه موسمية طبيعي 100% بدون إضافات.",
    badge: "طبيعي 100%",
  },
  "cafe-nespresso": {
    name: "قهوة Nespresso",
    description: "إسبريسو غني بكبسولة Nespresso، يقدم مع قنينة ماء سيدي علي.",
  },
  "cafe-allongee": {
    name: "قهوة ألونجي",
    description: "قهوة متوازنة بكبسولة Nespresso، تقدم مع قنينة ماء سيدي علي.",
  },
  "cafe-nos-nos": {
    name: "قهوة نص نص",
    description: "الكلاسيكية المغربية نصف قهوة Nespresso ونصف حليب ساخن، مع سيدي علي.",
  },
  "chocolat-chaud": {
    name: "شوكولاتة ساخنة",
    description: "شوكولاتة ساخنة غنية ولذيذة مثالية مع الحلويات المنزلية.",
  },
  "the-a-la-menthe": {
    name: "شاي مغربي بالنعناع (صغير / متوسط)",
    description: "شاي أخضر مغربي بالنعناع الطازج، براد صغير (12 د.م) أو متوسط (19 د.م).",
    badge: "أصيل",
  },
}

export const AR_OPTION_GROUPS: Record<string, string> = {
  "lundi-choix": "اختيار الاثنين",
  "mercredi-choix": "اختيار الأربعاء",
  "vendredi-choix": "الطبق الرئيسي",
  "semaine-programme": "برنامج الأسبوع",
  pain: "الخبز المرافق",
  piment: "درجة الحار",
  "bouillon-couscous": "طريقة التقديم",
  "sauce-grill": "اختيار الصلصة",
  "parfum-cheesecake": "نكهة اليوم",
  "eau-citronnade": "نوع الماء",
  "parfum-jus": "اختيار الفاكهة",
  "format-the": "حجم البراد",
  "sucre-the": "السكر",
}

export const AR_SPECIALTIES: Record<
  string,
  { title: string; subtitle: string; tag: string }
> = {
  "spec-tajines": {
    title: "طواجن وكسكس",
    subtitle: "مطهوة ببطء في الفخار بتوابل مراكش الأصيلة",
    tag: "مطبوخ بفخار",
  },
  "spec-entrees": {
    title: "مقبلات وسلطات",
    subtitle: "حريرة منزلية، 5 سلطات مغربية وبريوات مقرمشة",
    tag: "طازج",
  },
  "spec-semaine": {
    title: "قائمة الأسبوع",
    subtitle: "وجبات غداء مدرسة العراقي المتكاملة بـ 35 درهم",
    tag: "35 د.م",
  },
  "spec-desserts": {
    title: "حلويات وقهوة",
    subtitle: "بسطيلة جوهرة، سان سيباستيان، تيراميسو وقهوة Nespresso",
    tag: "محضر منزليا",
  },
}

export const AR_VALUES: Record<string, { title: string; description: string }> =
  {
    "val-marche": {
      title: "منتجات طازجة من السوق",
      description:
        "خضار موسمية، أعشاب عطرية، حامض مصير وتوابل مختارة كل صباح في مراكش.",
    },
    "val-terre-cuite": {
      title: "محضر منزليا 100% على نار هادئة",
      description:
        "طواجن فخار، حريرة تقليدية، بطاطس منزلية وحلويات تحضر يوميا في مطبخنا.",
    },
    "val-hospitalite": {
      title: "كرم الضيافة وأثمنة مناسبة",
      description:
        "استقبال عائلي دافئ، أطباق سخية وأثمنة في المتناول للاستمتاع بأكل منزلي أصيل كل يوم.",
    },
    "val-exigence": {
      title: "جودة ونظافة مستمرة",
      description:
        "مطبخ نظيف وخدمة طيلة أيام الأسبوع (الاثنين - السبت 12:00 - 23:30، الأحد 14:30 - 23:30)، في المطعم أو للتوصيل.",
    },
  }

export const AR_GALLERY: Record<string, { title: string; subtitle: string }> = {
  "gal-facade": {
    title: "واجهتنا في حي الازدهار",
    subtitle: "إقامة أمير، رقم 5، حي الازدهار، 40000 مراكش",
  },
  "gal-terrasse": {
    title: "الشرفة المشمسة",
    subtitle: "إضاءة فخارية دافئة وأجواء مريحة",
  },
  "gal-interieur": {
    title: "القاعة الداخلية المشرقة",
    subtitle: "ديكور دافئ وطلبات جاهزة للاستلام",
  },
}

export const AR_REELS: Record<
  string,
  { title: string; caption: string; tag: string }
> = {
  "reel-1": {
    title: "طهي في الفخار",
    caption: "طواجن ساخنة مباشرة من النار الهادئة إلى مائدتكم.",
    tag: "المطبخ",
  },
  "reel-2": {
    title: "فن الكسكس والسلطات",
    caption: "سميد فاخر وخضار طازجة وأطباق سخية.",
    tag: "تقاليد",
  },
  "reel-3": {
    title: "لحظات الشرفة المشمسة",
    caption: "بسطيلة جوهرة وعصائر طازجة في أجواء دافئة.",
    tag: "الشرفة",
  },
  "reel-4": {
    title: "نكهات ميما",
    caption: "وصفات مغربية عائلية تحضر كل صباح في مراكش.",
    tag: "منزلي",
  },
  "reel-5": {
    title: "أجواء القاعة",
    caption: "ألوان دافئة وترحيب مغربي أصيل.",
    tag: "القاعة",
  },
  "reel-6": {
    title: "حول مائدة ميما",
    caption: "مشويات وحريرة ساخنة وحلويات باللوز.",
    tag: "المائدة",
  },
}

export function getLocalizedItem(item: MenuItem, lang: Lang): MenuItem {
  if (lang === "fr") return item
  const itemDict = lang === "ar" ? AR_ITEMS : EN_ITEMS
  const groupDict = lang === "ar" ? AR_OPTION_GROUPS : EN_OPTION_GROUPS
  const tr = itemDict[item.id]
  return {
    ...item,
    name: tr?.name ?? item.name,
    description: tr?.description ?? item.description,
    badge: tr?.badge ?? item.badge,
    ingredients: tr?.ingredients ?? item.ingredients,
    optionGroups: item.optionGroups?.map((g) => ({
      ...g,
      title: groupDict[g.id] ?? g.title,
    })),
  }
}

export function getLocalizedCategory(
  cat: MenuCategory,
  lang: Lang
): MenuCategory {
  if (lang === "fr") return cat
  const catDict = lang === "ar" ? AR_CATEGORIES : EN_CATEGORIES
  const tr = catDict[cat.id]
  return {
    ...cat,
    name: tr?.name ?? cat.name,
    subtitle: tr?.subtitle ?? cat.subtitle,
    items: cat.items.map((item) => getLocalizedItem(item, lang)),
  }
}
