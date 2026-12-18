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
        "Installée au cœur de la Résidence Les Trois Palmiers (Rue Ibn Habous à Marrakech), notre maison marie l'authenticité de la cuisine marocaine faite maison à un lieu contemporain clair, apaisant et ouvert sur une terrasse boisée.",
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
      visitHours: "Tous les jours · 12h00 - 00h00",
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
        "Located in the heart of Résidence Les Trois Palmiers (Rue Ibn Habous, Marrakech), our kitchen blends authentic homemade Moroccan cooking with a bright, welcoming dining room and leafy wooden terrace.",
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
      visitHours: "Open daily · 12:00 PM - 12:00 AM",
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
    title: "Our Storefront at Les Trois Palmiers",
    subtitle: "Shop 1, Rue Ibn Habous, Marrakech",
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

export function getLocalizedItem(item: MenuItem, lang: Lang): MenuItem {
  if (lang === "fr") return item
  const tr = EN_ITEMS[item.id]
  return {
    ...item,
    name: tr?.name ?? item.name,
    description: tr?.description ?? item.description,
    badge: tr?.badge ?? item.badge,
    ingredients: tr?.ingredients ?? item.ingredients,
    optionGroups: item.optionGroups?.map((g) => ({
      ...g,
      title: EN_OPTION_GROUPS[g.id] ?? g.title,
    })),
  }
}

export function getLocalizedCategory(
  cat: MenuCategory,
  lang: Lang
): MenuCategory {
  if (lang === "fr") return cat
  const tr = EN_CATEGORIES[cat.id]
  return {
    ...cat,
    name: tr?.name ?? cat.name,
    subtitle: tr?.subtitle ?? cat.subtitle,
    items: cat.items.map((item) => getLocalizedItem(item, lang)),
  }
}
