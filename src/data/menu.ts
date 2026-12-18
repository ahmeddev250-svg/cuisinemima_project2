import type {
  AtmospherePhoto,
  AtmosphereReel,
  GoogleReview,
  MenuCategory,
  OpeningHour,
  OptionGroup,
  RestaurantValue,
  SpecialtyHighlight,
} from "@/types/menu"

export const RESTAURANT_INFO = {
  name: "Cuisine Mima",
  tagline: "Cuisine Marocaine Fait Maison",
  country: "Maroc",
  city: "Marrakech",
  address: "Résidence Amir, n° 5, quartier Izdihar, 40000 Marrakech, Maroc",
  neighborhood: "Quartier Izdihar · Marrakech",
  mapsUrl:
    "https://www.google.com/maps?q=Cuisine+Mima+Marrakech&ftid=0xdafed8fd3d67acf:0xb5bea256ace59de0",
  instagramUrl: "https://www.instagram.com/cuisinemima.ma/?hl=en",
  tripadvisorUrl:
    "https://www.tripadvisor.com/Restaurant_Review-g293734-d33362309-Reviews-Cuisine_Mima-Marrakech_Marrakech_Safi.html",
  telRaw: "+212524200089",
  telFormatted: "05 24 20 00 89",
  phoneRaw: "+212621855260",
  phoneFormatted: "06 21 85 52 60",
  whatsappUrl: "https://wa.me/212621855260",
  timezone: "Africa/Casablanca",
  coverImage: "/media/cover.webp",
  logoImage: "/media/logo.jpg",
  coordinates: { lat: 31.6562, lng: -8.0031 },
}

export const OPENING_HOURS: OpeningHour[] = [
  {
    dayIndex: 1,
    dayName: "Lundi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 2,
    dayName: "Mardi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 3,
    dayName: "Mercredi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 4,
    dayName: "Jeudi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 5,
    dayName: "Vendredi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 6,
    dayName: "Samedi",
    hours: "12h00 - 23h30",
    openMinutes: 12 * 60,
    closeMinutes: 23 * 60 + 30,
  },
  {
    dayIndex: 0,
    dayName: "Dimanche",
    hours: "14h30 - 23h30",
    openMinutes: 14 * 60 + 30,
    closeMinutes: 23 * 60 + 30,
  },
]

const PAIN_GROUP: OptionGroup = {
  id: "pain",
  title: "Accompagnement pain",
  required: true,
  choices: [
    { id: "khobz-maison", label: "Pain khobz maison (inclus)" },
    { id: "pain-complet", label: "Pain complet beldi" },
    { id: "sans-pain", label: "Sans pain" },
  ],
}

const HARISSA_GROUP: OptionGroup = {
  id: "piment",
  title: "Assaisonnement",
  required: true,
  choices: [
    { id: "doux", label: "Doux (classique)" },
    { id: "harissa-apart", label: "Avec harissa à part" },
  ],
}

const SAUCE_GRILL_GROUP: OptionGroup = {
  id: "sauce-grill",
  title: "Sauce au choix",
  required: true,
  choices: [
    { id: "maison", label: "Sauce maison" },
    { id: "ketchup-moutarde", label: "Ketchup & Moutarde" },
    { id: "harissa-citron", label: "Harissa & Citron" },
    { id: "sans-sauce", label: "Sans sauce" },
  ],
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "menu-de-la-semaine",
    name: "Menu de la semaine",
    subtitle:
      "École Elaraki · Formule déjeuner Lundi, Mercredi & Vendredi · 35 Dhs / repas",
    items: [
      {
        id: "menu-semaine-lundi",
        categoryId: "menu-de-la-semaine",
        name: "Lundi : Tajine Poulet ou Brochettes Pâtes",
        description:
          "Tajine de poulet, frites maison + Yaourt (ou Brochettes poulet, pâtes sauce tomates + Yaourt).",
        price: 35,
        badge: "Lundi · 35 Dhs",
        image: "/media/tajine-poulet-citron.jpg",
        optionGroups: [
          {
            id: "lundi-choix",
            title: "Formule Lundi",
            required: true,
            choices: [
              {
                id: "lundi-tajine",
                label: "Tajine de poulet, frites maison + Yaourt",
              },
              {
                id: "lundi-brochettes",
                label: "Brochettes poulet, pâtes sauce tomates + Yaourt",
              },
            ],
          },
        ],
      },
      {
        id: "menu-semaine-mercredi",
        categoryId: "menu-de-la-semaine",
        name: "Mercredi : Purée Kefta ou Tajine Poulet",
        description:
          "Purée maison, kefta, crudités + Fruit (ou Tajine poulet, frites maison + Fruit).",
        price: 35,
        badge: "Mercredi · 35 Dhs",
        image: "/media/tajine-kefta-oeufs.jpg",
        optionGroups: [
          {
            id: "mercredi-choix",
            title: "Formule Mercredi",
            required: true,
            choices: [
              {
                id: "mercredi-puree",
                label: "Purée maison, kefta, crudités + Fruit",
              },
              {
                id: "mercredi-tajine",
                label: "Tajine poulet, frites maison + Fruit",
              },
            ],
          },
        ],
      },
      {
        id: "menu-semaine-vendredi",
        categoryId: "menu-de-la-semaine",
        name: "Vendredi : Burger Maison ou Sandwich Poulet",
        description:
          "Burger maison ou sandwich poulet, frites maison + Cake inclus.",
        price: 35,
        badge: "Vendredi · 35 Dhs",
        image: "/media/wrap-poulet-frites.jpg",
        optionGroups: [
          {
            id: "vendredi-choix",
            title: "Plat principal",
            required: true,
            choices: [
              {
                id: "vendredi-burger",
                label: "Burger maison - frites maison + Cake",
              },
              {
                id: "vendredi-sandwich",
                label: "Sandwich poulet - frites maison + Cake",
              },
            ],
          },
        ],
      },
      {
        id: "menu-semaine-pack-3-jours",
        categoryId: "menu-de-la-semaine",
        name: "Pack Semaine Complète (Lun / Mer / Ven)",
        description:
          "Les 3 repas complets de la semaine (École Elaraki) avec dessert inclus · 35 Dhs / repas.",
        price: 105,
        badge: "École Elaraki",
        image: "/media/brochettes-mixtes.jpg",
        optionGroups: [
          {
            id: "semaine-programme",
            title: "Programme de la semaine",
            required: true,
            choices: [
              {
                id: "semaine-1",
                label:
                  "Semaine 1 : Tajine poulet / Purée kefta / Burger ou Sandwich",
              },
              {
                id: "semaine-2",
                label:
                  "Semaine 2 : Brochettes pâtes / Tajine poulet / Burger ou Sandwich",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "tajines-plats",
    name: "Tajines & Plats Marocains",
    items: [
      {
        id: "tajine-poulet-citron-confit-olives",
        categoryId: "tajines-plats",
        name: "Tajine Poulet au Citron Confit & Olives",
        description:
          "Poulet fermier mijoté en terre cuite dans une sauce onctueuse au safran, citrons confits beldi et olives violettes de Marrakech.",
        ingredients: [
          "Poulet fermier",
          "Citrons confits beldi",
          "Olives violettes",
          "Safran & gingembre",
          "Pain khobz maison",
        ],
        price: 68,
        badge: "Signature Mima",
        featured: true,
        image: "/media/tajine-poulet-citron.jpg",
        optionGroups: [PAIN_GROUP, HARISSA_GROUP],
      },
      {
        id: "tajine-kefta-oeufs-tomate",
        categoryId: "tajines-plats",
        name: "Tajine Kefta aux Œufs & Sauce Tomate",
        description:
          "Boulettes de viande hachée parfumées au cumin et paprika doux, nappées d'une sauce tomate maison réduite, œufs coulants et coriandre fraîche.",
        ingredients: [
          "Kefta de bœuf épicée",
          "Tomates mûres",
          "Œufs fermiers",
          "Coriandre & persil",
          "Cumin beldi",
        ],
        price: 65,
        badge: "Populaire",
        featured: true,
        image: "/media/tajine-kefta-oeufs.jpg",
        optionGroups: [PAIN_GROUP, HARISSA_GROUP],
      },
      {
        id: "couscous-royal-7-legumes-tfaya",
        categoryId: "tajines-plats",
        name: "Couscous Royal aux 7 Légumes & Tfaya",
        description:
          "Semoule fine roulée et cuite à la vapeur trois fois, couronnée de sept légumes fondants, pois chiches et tfaya caramélisée aux oignons et raisins secs.",
        ingredients: [
          "Semoule fine vapeur",
          "7 légumes du marché",
          "Pois chiches",
          "Oignons caramélisés Tfaya",
          "Raisins secs & cannelle",
        ],
        price: 75,
        badge: "Spécial Vendredi",
        featured: true,
        image: "/media/couscous-royal.jpg",
        optionGroups: [
          {
            id: "bouillon-couscous",
            title: "Service",
            required: true,
            choices: [
              { id: "bouillon-separe", label: "Bouillon & tfaya à part (recommandé)" },
              { id: "arrose", label: "Déjà arrosé prêt à déguster" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "entrees-salades",
    name: "Entrées & Salades",
    items: [
      {
        id: "harira-marocaine-traditionnelle",
        categoryId: "entrees-salades",
        name: "Harira Marocaine Traditionnelle",
        description:
          "Velouté authentique aux tomates fraîches, lentilles, pois chiches, céleri et herbes aromatiques, servi avec dattes fondantes, citron et pain khobz.",
        price: 28,
        badge: "Fait Maison",
        image: "/media/harira.jpg",
      },
      {
        id: "assortiment-salades-marocaines",
        categoryId: "entrees-salades",
        name: "Assortiment de Salades Marocaines",
        description:
          "Cinq petits bols garnis de nos salades cuites et fraîches : zaalouk d'aubergines, taktouka aux poivrons grillés, carottes chermoula et betteraves.",
        price: 45,
        badge: "5 Saveurs",
        image: "/media/salades-marocaines.jpg",
      },
      {
        id: "assortiment-briouates-cigares-maison",
        categoryId: "entrees-salades",
        name: "Assortiment de Briouates & Cigares Maison",
        description:
          "Feuilles de pastilla finement roulées à la main et dorées minute : deux briouates triangulaires et deux cigares croustillants aux garnitures savoureuses.",
        price: 42,
        badge: "Croustillant",
        image: "/media/briouates-cigares.jpg",
      },
    ],
  },
  {
    id: "grillades-wraps",
    name: "Grillades & Wraps",
    items: [
      {
        id: "assiette-brochettes-mixtes",
        categoryId: "grillades-wraps",
        name: "Assiette Brochettes Mixtes (Kefta & Poulet)",
        description:
          "Quatre brochettes grillées à la flamme (kefta parfumée et blancs de poulet marinés), accompagnées de frites maison dorées, salade croquante et sauces.",
        price: 72,
        badge: "Grillade",
        image: "/media/brochettes-mixtes.jpg",
        optionGroups: [SAUCE_GRILL_GROUP],
      },
      {
        id: "wrap-mima-poulet-frites",
        categoryId: "grillades-wraps",
        name: "Wrap Mima Poulet & Frites Maison",
        description:
          "Galette artisanale légèrement toastée garnie de poulet mariné sauté, légumes grillés fondants et sauce maison, servie avec frites croustillantes.",
        price: 48,
        image: "/media/wrap-poulet-frites.jpg",
        optionGroups: [SAUCE_GRILL_GROUP],
      },
    ],
  },
  {
    id: "desserts-maison",
    name: "Desserts Fait Maison",
    items: [
      {
        id: "pastilla-amandes-fleur-oranger-johara",
        categoryId: "desserts-maison",
        name: "Pastilla aux amandes et lait fleur d'oranger (Johara)",
        description:
          "Feuilles de pastilla croustillantes, crème veloutée au lait et fleur d'oranger, amandes concassées torréfiées et sucre glace.",
        ingredients: [
          "Feuilles de pastilla",
          "Crème fleur d'oranger",
          "Amandes torréfiées",
          "Cannelle & sucre glace",
        ],
        price: 29,
        badge: "Signature Mima",
        featured: true,
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "tiramisu-classique",
        categoryId: "desserts-maison",
        name: "Tiramisu Classique",
        description:
          "Crème mascarpone légère montée minute, biscuits imbibés au café Nespresso et voile de cacao amer.",
        price: 29,
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "tiramisu-pistache",
        categoryId: "desserts-maison",
        name: "Tiramisu Pistache",
        description:
          "Tiramisu maison enrichi d'une crème à la pistache torréfiée et éclats croquants.",
        price: 30,
        badge: "Coup de Cœur",
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "cheesecake-parfums",
        categoryId: "desserts-maison",
        name: "Cheesecake (Parfums disponibles)",
        description:
          "Cheesecake onctueux sur base biscuitée dorée. Choisissez votre parfum du jour.",
        price: 29,
        image: "/media/pastilla-johara.jpg",
        optionGroups: [
          {
            id: "parfum-cheesecake",
            title: "Parfum du jour",
            required: true,
            choices: [
              { id: "fruits-rouges", label: "Fruits rouges" },
              { id: "caramel", label: "Caramel beurre salé" },
              { id: "lotus", label: "Lotus Spéculoos" },
              { id: "citron", label: "Citron" },
            ],
          },
        ],
      },
      {
        id: "lotus-bowl",
        categoryId: "desserts-maison",
        name: "Lotus bowl",
        description:
          "Coupe gourmande alliant crème douce, spéculoos Lotus caramélisé et biscuit émietté.",
        price: 29,
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "lemon-bowl",
        categoryId: "desserts-maison",
        name: "Lemon bowl",
        description:
          "Dessert frais et acidulé à la crème de citron jaune, biscuit sablé et zeste parfumé.",
        price: 29,
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "san-sebastian",
        categoryId: "desserts-maison",
        name: "San Sebastian",
        description:
          "Cheesecake basque cuit à haute température au cœur crémeux et à la croûte délicatement caramélisée.",
        price: 30,
        badge: "Fait Maison",
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "flan-parisien",
        categoryId: "desserts-maison",
        name: "Flan parisien",
        description:
          "Flan pâtissier fondant à la vanille sur pâte dorée, préparé dans la pure tradition artisanale.",
        price: 25,
        image: "/media/pastilla-johara.jpg",
      },
      {
        id: "panna-cotta",
        categoryId: "desserts-maison",
        name: "Panna cotta",
        description:
          "Crème italienne délicatement vanillée et soyeuse, accompagnée de son coulis maison.",
        price: 29,
        image: "/media/pastilla-johara.jpg",
      },
    ],
  },
  {
    id: "boissons-cafes",
    name: "Boissons & Cafés",
    subtitle:
      "Tous nos cafés sont à base de capsule Nespresso et servis avec une bouteille d'eau Sidi Ali",
    items: [
      {
        id: "citronnade-menthe-fraiche",
        categoryId: "boissons-cafes",
        name: "Citronnade Menthe Fraîche",
        description:
          "Citrons pressés minute, feuilles de menthe fraîche de Marrakech et glace pilée.",
        price: 24,
        badge: "Frais Minute",
        image: "/media/citronnade-menthe.jpg",
        optionGroups: [
          {
            id: "eau-citronnade",
            title: "Préparation",
            required: true,
            choices: [
              { id: "plate", label: "À l'eau plate" },
              { id: "petillante", label: "À l'eau pétillante" },
            ],
          },
        ],
      },
      {
        id: "jus-frais-maison",
        categoryId: "boissons-cafes",
        name: "Jus Frais Maison du Jour",
        description:
          "100% pur jus de fruits de saison pressé à la demande sans additifs.",
        price: 26,
        badge: "100% Pur Jus",
        image: "/media/jus-frais.jpg",
        optionGroups: [
          {
            id: "parfum-jus",
            title: "Fruit au choix",
            required: true,
            choices: [
              { id: "orange", label: "Orange de Marrakech" },
              { id: "citron-gingembre", label: "Citron Gingembre" },
              { id: "mangue", label: "Mangue fraîche" },
            ],
          },
        ],
      },
      {
        id: "cafe-nespresso",
        categoryId: "boissons-cafes",
        name: "Café Nespresso",
        description:
          "Espresso intense à base de capsule Nespresso, servi avec une bouteille d'eau Sidi Ali.",
        price: 17,
        image: "/media/boissons-terrasse.jpg",
      },
      {
        id: "cafe-allongee",
        categoryId: "boissons-cafes",
        name: "Café allongée",
        description:
          "Café allongé équilibré à base de capsule Nespresso, servi avec une bouteille d'eau Sidi Ali.",
        price: 19,
        image: "/media/boissons-terrasse.jpg",
      },
      {
        id: "cafe-nos-nos",
        categoryId: "boissons-cafes",
        name: "Café Nos Nos",
        description:
          "Moitié espresso Nespresso, moitié lait chaud moussé, servi avec une bouteille d'eau Sidi Ali.",
        price: 19,
        image: "/media/boissons-terrasse.jpg",
      },
      {
        id: "chocolat-chaud",
        categoryId: "boissons-cafes",
        name: "Chocolat chaud",
        description:
          "Chocolat chaud onctueux et réconfortant, idéal avec nos desserts maison.",
        price: 20,
        image: "/media/boissons-terrasse.jpg",
      },
      {
        id: "the-a-la-menthe",
        categoryId: "boissons-cafes",
        name: "Thé à la menthe petit/moyen",
        description:
          "Thé vert marocain infusé à la menthe fraîche nanah. Choisissez le format petit (12 Dhs) ou moyen (19 Dhs).",
        price: 12,
        priceLabel: "12 / 19 Dhs",
        badge: "Tradition",
        image: "/media/boissons-terrasse.jpg",
        optionGroups: [
          {
            id: "format-the",
            title: "Format de théière",
            required: true,
            choices: [
              { id: "petit", label: "Petit (12,00 Dhs)", priceDelta: 0 },
              { id: "moyen", label: "Moyen (19,00 Dhs)", priceDelta: 7 },
            ],
          },
          {
            id: "sucre-the",
            title: "Sucre",
            required: true,
            choices: [
              { id: "normal", label: "Normal" },
              { id: "peu-sucre", label: "Peu sucré" },
              { id: "sans-sucre", label: "Sans sucre" },
            ],
          },
        ],
      },
    ],
  },
]

export const ATMOSPHERE_REELS: AtmosphereReel[] = [
  {
    id: "reel-1",
    title: "Mijotage en Terre Cuite",
    caption: "Nos tajines fumants sortent directement du feu doux vers votre table.",
    videoSrc: "/media/videos/reel-1.mp4",
    poster: "/media/tajine-poulet-citron.jpg",
    tag: "Cuisine",
  },
  {
    id: "reel-2",
    title: "L'Art du Couscous & Salades",
    caption: "Semoule fine, légumes frais du marché et assiettes généreuses.",
    videoSrc: "/media/videos/reel-2.mp4",
    poster: "/media/couscous-royal.jpg",
    tag: "Tradition",
  },
  {
    id: "reel-3",
    title: "Terrasse Ensoleillée",
    caption: "Pastilla Johara, jus frais pressés minute et moments conviviaux.",
    videoSrc: "/media/videos/reel-3.mp4",
    poster: "/media/terrasse.webp",
    tag: "Terrasse",
  },
  {
    id: "reel-4",
    title: "Saveurs de Mima",
    caption: "Recettes familiales marocaines préparées chaque matin à Marrakech.",
    videoSrc: "/media/videos/reel-4.mp4",
    poster: "/media/tajine-kefta-oeufs.jpg",
    tag: "Fait Maison",
  },
  {
    id: "reel-5",
    title: "Ambiance en Salle",
    caption: "Murs ocre, rotin tressé et accueil chaleureux au quartier Izdihar.",
    videoSrc: "/media/videos/reel-5.mp4",
    poster: "/media/interieur.webp",
    tag: "Salle",
  },
  {
    id: "reel-6",
    title: "La Table de Mima",
    caption: "Brochettes grillées, harira chaude et pâtisseries aux amandes.",
    videoSrc: "/media/videos/reel-6.mp4",
    poster: "/media/brochettes-mixtes.jpg",
    tag: "À Table",
  },
]

export const SPECIALTY_HIGHLIGHTS: SpecialtyHighlight[] = [
  {
    id: "spec-tajines",
    categoryId: "tajines-plats",
    title: "Tajines & Couscous",
    subtitle: "Mijotés lentement en terre cuite aux épices de Marrakech",
    image: "/media/tajine-poulet-citron.jpg",
    tag: "Mijotés",
  },
  {
    id: "spec-entrees",
    categoryId: "entrees-salades",
    title: "Entrées & Salades",
    subtitle: "Harira maison, 5 salades marocaines et briouates dorées minute",
    image: "/media/salades-marocaines.jpg",
    tag: "Fraîcheur",
  },
  {
    id: "spec-semaine",
    categoryId: "menu-de-la-semaine",
    title: "Menu de la semaine",
    subtitle: "Formules déjeuner École Elaraki complètes à 35 Dhs / repas",
    image: "/media/wrap-poulet-frites.jpg",
    tag: "35 Dhs",
  },
  {
    id: "spec-desserts",
    categoryId: "desserts-maison",
    title: "Desserts & Cafés",
    subtitle: "Pastilla Johara, San Sebastian, Tiramisu et cafés Nespresso",
    image: "/media/pastilla-johara.jpg",
    tag: "Fait Maison",
  },
]

export const ABOUT_STORY = {
  eyebrow: "NOTRE HISTOIRE · MARRAKECH",
  title:
    "La cuisine familiale d'une grand-mère marrakchie, dans un cadre chaleureux et lumineux.",
  lead: "Chez Cuisine Mima, chaque assiette rend hommage aux gestes patients transmis de génération en génération : épices fraîchement sélectionnées, cuissons douces en terre cuite et accueil sincère.",
  paragraphs: [
    "Installée à la Résidence Amir (n° 5, quartier Izdihar, 40000 Marrakech), notre maison marie l'authenticité de la cuisine marocaine faite maison à un lieu contemporain clair, apaisant et ouvert sur une terrasse boisée.",
    "Du tajine poulet au citron confit mijoté dès le matin jusqu'au couscous royal du vendredi, en passant par notre formule déjeuner École Elaraki, nos salades beldi et notre pastilla Johara montée minute, nous cuisinons pour vous comme pour notre propre famille.",
  ],
  quote:
    "« Une vraie table marocaine commence toujours par la patience du feu doux et le sourire à l'accueil. »",
}

export const OUR_VALUES: RestaurantValue[] = [
  {
    id: "val-marche",
    number: "01",
    title: "Produits frais du marché",
    description:
      "Légumes de saison, herbes parfumées, citrons confits beldi et épices choisis chaque matin auprès de nos fournisseurs à Marrakech.",
    icon: "leaf",
  },
  {
    id: "val-terre-cuite",
    number: "02",
    title: "100% fait maison & feu doux",
    description:
      "Tajines mijotés en terre cuite, harira traditionnelle, frites maison et desserts préparés chaque jour dans notre cuisine.",
    icon: "flame",
  },
  {
    id: "val-hospitalite",
    number: "03",
    title: "Hospitalité & prix justes",
    description:
      "Un accueil chaleureux, des assiettes généreuses et des tarifs accessibles pour profiter d'un vrai repas maison au quotidien.",
    icon: "heart",
  },
  {
    id: "val-exigence",
    number: "04",
    title: "Fraîcheur & exigence continue",
    description:
      "Une cuisine propre et soignée, ouverte 7j/7 (Lun - Sam 12h00 - 23h30, Dim 14h30 - 23h30), sur place en terrasse, à emporter ou livrée chaude chez vous.",
    icon: "shield",
  },
]

export const GALLERY_PHOTOS: AtmospherePhoto[] = [
  {
    id: "gal-facade",
    src: "/media/cover.webp",
    title: "Notre façade au quartier Izdihar",
    subtitle: "Résidence Amir, n° 5, quartier Izdihar, 40000 Marrakech",
  },
  {
    id: "gal-terrasse",
    src: "/media/terrasse.webp",
    title: "La terrasse ensoleillée",
    subtitle: "Suspensions en argile, bois chaud & verdure",
  },
  {
    id: "gal-interieur",
    src: "/media/interieur.webp",
    title: "La salle lumineuse",
    subtitle: "Rotin tressé, murs ocre & commandes prêtes à emporter",
  },
]

export const ATMOSPHERE_PHOTOS: AtmospherePhoto[] = [
  {
    id: "photo-facade",
    src: "/media/cover.webp",
    title: "Notre façade au quartier Izdihar",
    subtitle: "Résidence Amir, n° 5, quartier Izdihar, Marrakech",
  },
  {
    id: "photo-terrasse",
    src: "/media/terrasse.webp",
    title: "La terrasse boisée",
    subtitle: "Suspensions en argile & fraîcheur végétale",
  },
  {
    id: "photo-interieur",
    src: "/media/interieur.webp",
    title: "La salle lumineuse",
    subtitle: "Sur place ou commandes prêtes à emporter",
  },
]

export const GOOGLE_RATING_SUMMARY = {
  rating: 4.8,
  reviewCount: 177,
  subtitle: "Basé sur 177 avis · Cuisine Mima",
}

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "rev-madison",
    author: "Madison Billaud",
    dateLabel: "il y a 3 mois",
    rating: 5,
    text: "Une accueil très chaleureuse, nous avons énormément apprécié le service ainsi que la cuisine qui est excellente avec des prix très raisonnables. Je recommande cette adresse.",
    avatarColor: "#8D6E63",
  },
  {
    id: "rev-farah",
    author: "farah ET-TOUBI",
    dateLabel: "il y a un mois",
    rating: 5,
    text: "Très bon, calme et propre, le tajine au poulet est excellent, le zaalouk est excellent. Bon accueil.",
    avatarColor: "#546E7A",
  },
  {
    id: "rev-mouss",
    author: "Mouss Botbazate",
    dateLabel: "il y a 4 mois",
    rating: 5,
    text: "Accueil top, service top et repas top. J'ai mangé un sandwich poulet enrobé dans un Msemen c'était délicieux et en plus les prix ne sont pas du tout excessif.",
    avatarColor: "#6A1B9A",
  },
  {
    id: "rev-salma",
    author: "Salma B.",
    dateLabel: "il y a 2 mois",
    rating: 5,
    text: "On retrouve exactement le goût de la vraie cuisine marocaine faite à la maison. Le tajine poulet citron confit et la pastilla Johara sont incroyables.",
    avatarColor: "#00897B",
  },
  {
    id: "rev-thomas",
    author: "Thomas & Claire M.",
    dateLabel: "il y a 3 mois",
    rating: 5,
    text: "Une très belle découverte à Marrakech ! Cadre propre, lumineux et terrasse très agréable. Les salades marocaines et la harira étaient parfaitement assaisonnées.",
    avatarColor: "#1E88E5",
  },
  {
    id: "rev-youssef",
    author: "Youssef E.",
    dateLabel: "il y a 5 mois",
    rating: 5,
    text: "Commande livrée chaude et soigneusement emballée. Le couscous du vendredi et les briouates maison sont d'une générosité rare.",
    avatarColor: "#E65100",
  },
]

export const MARRAKECH_ZONES = [
  {
    label: "Les Trois Palmiers / Majorelle, Marrakech",
    fee: 15,
    lat: 31.6442,
    lng: -8.0067,
  },
  { label: "Guéliz, Marrakech", fee: 15, lat: 31.6347, lng: -8.0104 },
  { label: "Semlalia / Amerchich, Marrakech", fee: 15, lat: 31.6499, lng: -8.0158 },
  { label: "Daoudiate / Izdihar, Marrakech", fee: 15, lat: 31.6562, lng: -8.0031 },
  { label: "Hivernage, Marrakech", fee: 20, lat: 31.6248, lng: -8.0138 },
  { label: "Médina / Jemaa el-Fna, Marrakech", fee: 20, lat: 31.6258, lng: -7.9891 },
  { label: "Targa, Marrakech", fee: 25, lat: 31.6502, lng: -8.0462 },
  { label: "Agdal, Marrakech", fee: 25, lat: 31.5944, lng: -7.9822 },
  { label: "Mhamid, Marrakech", fee: 25, lat: 31.6012, lng: -8.0372 },
  { label: "Palmeraie, Marrakech", fee: 30, lat: 31.6742, lng: -7.9634 },
]

export function formatPrice(amount: number): string {
  const fixed = amount.toFixed(2).replace(".", ",")
  const [intPart, decPart] = fixed.split(",")
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ")
  return `${formattedInt},${decPart} Dhs`
}
