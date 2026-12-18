export type CategoryId =
  "bbq" | "karahi" | "traditional" | "rice" | "breads" | "desserts" | "drinks";

export type MenuItem = {
  id: string;
  name: string;
  urdu?: string;
  description: string;
  price: number;
  category: CategoryId;
  tags?: string[];
  image?: string;
  veg?: boolean;
  spicy?: boolean;
};

export type MenuCategory = {
  id: CategoryId;
  label: string;
  urdu: string;
  blurb: string;
  image: string;
};

const IMG = {
  bbq: "https://vibe.filesafe.space/1797566298354735780/assets/34518605-7fce-4e9b-9a9f-dd87833db2bc.png",
  karahi:
    "https://vibe.filesafe.space/1797566298354735780/assets/9799b1e9-b3c3-454f-8403-3c8b77402911.png",
  saag: "https://vibe.filesafe.space/1797566298354735780/assets/5a3412bc-d409-487f-8aa3-8ac1e2285436.png",
  naan: "https://vibe.filesafe.space/1797566298354735780/assets/3f9474da-ded8-45f5-aa15-7ad41e515ae4.png",
  hall: "https://vibe.filesafe.space/1797566298354735780/assets/8e9de266-221f-45e3-b085-f074a323111d.png",
  hero: "https://vibe.filesafe.space/1797566298354735780/assets/0deb47e4-76be-40b5-ae38-0c2c0c16259d.png",
  rice: "https://vibe.filesafe.space/1797566298354735780/assets/fbed9a62-e4ec-4ce1-8245-7119344eda8c.png",
  dessert:
    "https://vibe.filesafe.space/1797566298354735780/assets/e02b90ec-74a3-446d-9bd1-8117629ad558.png",
  drinks:
    "https://vibe.filesafe.space/1797566298354735780/assets/cd9946ac-2d2c-43f5-8695-0cbbfa00b07d.png",
};

export const images = IMG;

export const categories: MenuCategory[] = [
  {
    id: "bbq",
    label: "BBQ & Grill",
    urdu: "بار بی کیو",
    blurb: "Coal-fired skewers off the open grill, served with mint chutney and salad.",
    image: IMG.bbq,
  },
  {
    id: "karahi",
    label: "Karahi & Handi",
    urdu: "کڑاہی",
    blurb: "Cooked to order in black iron karahis — tomatoes, green chilli, no shortcuts.",
    image: IMG.karahi,
  },
  {
    id: "traditional",
    label: "Traditional Punjabi",
    urdu: "پنجابی کھانا",
    blurb: "Slow-cooked nihari, haleem and paya — the dishes our grandfathers queued for.",
    image: IMG.saag,
  },
  {
    id: "rice",
    label: "Rice",
    urdu: "چاول",
    blurb: "Long-grain basmati, layered dum biryani and Kabuli pulao with raisins.",
    image: IMG.rice,
  },
  {
    id: "breads",
    label: "Breads",
    urdu: "روٹی",
    blurb: "Straight from the clay tandoor to your table, still blistering hot.",
    image: IMG.naan,
  },
  {
    id: "desserts",
    label: "Desserts",
    urdu: "میٹھا",
    blurb: "Kheer set in clay bowls, gajar ka halwa in winter, kulfi all year.",
    image: IMG.dessert,
  },
  {
    id: "drinks",
    label: "Drinks",
    urdu: "مشروبات",
    blurb: "Lassi churned fresh, doodh patti boiled the long way, Kashmiri chai in pink.",
    image: IMG.drinks,
  },
];

export const menu: MenuItem[] = [
  // ── BBQ & Grill ─────────────────────────────────────────────
  {
    id: "chicken-tikka",
    name: "Chicken Tikka",
    urdu: "چکن تکہ",
    description:
      "Leg piece marinated overnight in yoghurt, red chilli and garam masala, charred on the coal grill.",
    price: 480,
    category: "bbq",
    tags: ["Bestseller"],
    image: IMG.bbq,
    spicy: true,
  },
  {
    id: "chicken-seekh-kabab",
    name: "Chicken Seekh Kabab",
    urdu: "سیخ کباب",
    description: "Four hand-minced skewers with green chilli, coriander and a squeeze of lemon.",
    price: 700,
    category: "bbq",
    tags: ["Bestseller"],
    spicy: true,
  },
  {
    id: "malai-boti",
    name: "Chicken Malai Boti",
    urdu: "ملائی بوٹی",
    description:
      "Cream-and-cheese marinated boneless boti, grilled soft with a smoky finish. Half plate.",
    price: 850,
    category: "bbq",
    tags: ["Chef's pick"],
  },
  {
    id: "reshmi-kabab",
    name: "Reshmi Kabab",
    urdu: "ریشمی کباب",
    description: "Silky chicken kababs finished with butter and cream on the tawa. Four pieces.",
    price: 780,
    category: "bbq",
  },
  {
    id: "chapli-kabab",
    name: "Chapli Kabab",
    urdu: "چپلی کباب",
    description:
      "Peshawari-style flat kabab with tomato, coriander seeds and pomegranate. Two pieces.",
    price: 520,
    category: "bbq",
    tags: ["Peshawari"],
    spicy: true,
  },
  {
    id: "mutton-seekh-kabab",
    name: "Mutton Seekh Kabab",
    urdu: "مٹن سیخ کباب",
    description: "Fat-marbled mutton mince, skewered and grilled over charcoal. Four pieces.",
    price: 1100,
    category: "bbq",
    tags: ["Chef's pick"],
  },
  {
    id: "tandoori-chicken",
    name: "Tandoori Chicken (Full)",
    urdu: "تندوری چکن",
    description:
      "Whole chicken, deep marinade, cooked in the clay tandoor until the skin blisters.",
    price: 1450,
    category: "bbq",
  },
  {
    id: "grill-platter",
    name: "Nisha Grill Platter",
    urdu: "گرل پلیٹر",
    description:
      "Tikka, seekh kabab, malai boti and chapli kabab for two, with naan, chutney and salad.",
    price: 2350,
    category: "bbq",
    tags: ["For two"],
    image: IMG.bbq,
  },

  // ── Karahi & Handi ──────────────────────────────────────────
  {
    id: "chicken-karahi-half",
    name: "Chicken Karahi (Half)",
    urdu: "چکن کڑاہی",
    description:
      "Tomato, green chilli, ginger julienne — cooked in iron, finished with kasuri methi.",
    price: 1450,
    category: "karahi",
    tags: ["Bestseller"],
    image: IMG.karahi,
    spicy: true,
  },
  {
    id: "chicken-karahi-full",
    name: "Chicken Karahi (Full)",
    urdu: "چکن کڑاہی",
    description: "The full karahi for three to four people. Served bubbling with tandoori naan.",
    price: 2750,
    category: "karahi",
    image: IMG.karahi,
    spicy: true,
  },
  {
    id: "mutton-karahi-half",
    name: "Mutton Karahi (Half)",
    urdu: "مٹن کڑاہی",
    description: "Slow-tossed mutton in its own stock with tomatoes and whole spices. Half kilo.",
    price: 2400,
    category: "karahi",
    tags: ["Chef's pick"],
    spicy: true,
  },
  {
    id: "mutton-karahi-full",
    name: "Mutton Karahi (Full)",
    urdu: "مٹن کڑاہی",
    description: "One kilo of mutton, cooked down until the oil separates. For four.",
    price: 4600,
    category: "karahi",
    spicy: true,
  },
  {
    id: "namkeen-karahi",
    name: "Namkeen Karahi (Half)",
    urdu: "نمکین کڑاہی",
    description: "Just salt, tomato and green chilli — no masala, all meat. A Peshawar classic.",
    price: 1550,
    category: "karahi",
    tags: ["No masala"],
    spicy: true,
  },
  {
    id: "chicken-handi",
    name: "Chicken Handi (Half)",
    urdu: "چکن ہانڈی",
    description: "Yoghurt-based white handi with cream, green chilli and roasted cumin.",
    price: 1350,
    category: "karahi",
  },
  {
    id: "chicken-achari-handi",
    name: "Chicken Achari Handi",
    urdu: "اچاری ہانڈی",
    description: "Pickling spices, mustard oil and nigella — tangy, hot and very Punjabi.",
    price: 1450,
    category: "karahi",
    spicy: true,
  },
  {
    id: "mutton-handi",
    name: "Mutton Handi",
    urdu: "مٹن ہانڈی",
    description: "Mutton simmered in a sealed clay handi with browned onion and yoghurt.",
    price: 2600,
    category: "karahi",
  },

  // ── Traditional Punjabi ─────────────────────────────────────
  {
    id: "nihari",
    name: "Beef Nihari",
    urdu: "نہاری",
    description:
      "Overnight shank stew, marrow-rich and glossy, with ginger, green chilli and lemon on the side.",
    price: 950,
    category: "traditional",
    tags: ["Bestseller", "Slow cooked"],
    spicy: true,
  },
  {
    id: "haleem",
    name: "Beef Haleem",
    urdu: "حلیم",
    description:
      "Wheat, barley and lentils pounded with beef for six hours. Topped with fried onion.",
    price: 650,
    category: "traditional",
  },
  {
    id: "paya",
    name: "Mutton Paya",
    urdu: "پایہ",
    description: "Trotters cooked until the broth turns to silk. Two pieces, served with naan.",
    price: 1200,
    category: "traditional",
    tags: ["Winter special"],
  },
  {
    id: "sajji",
    name: "Balochi Sajji (Half)",
    urdu: "سجی",
    description:
      "Whole-leg chicken rubbed with salt and cooked upright beside the fire, with rice.",
    price: 1250,
    category: "traditional",
    tags: ["Chef's pick"],
  },
  {
    id: "daal-makhni",
    name: "Daal Makhni",
    urdu: "دال مکھنی",
    description: "Black urad and kidney beans simmered with butter and cream. Vegetarian.",
    price: 750,
    category: "traditional",
    veg: true,
  },
  {
    id: "saag-roti",
    name: "Saag with Makki di Roti",
    urdu: "ساگ تے مکئی دی روٹی",
    description:
      "Mustard greens tempered with garlic and red chilli, white butter on top, two corn rotis.",
    price: 850,
    category: "traditional",
    tags: ["Bestseller"],
    image: IMG.saag,
    veg: true,
  },
  {
    id: "chana-masala",
    name: "Chana Masala",
    urdu: "چنے مسالہ",
    description: "Chickpeas in a dark, tangy gravy with amchur and anardana. Vegetarian.",
    price: 550,
    category: "traditional",
    veg: true,
  },
  {
    id: "aloo-palak",
    name: "Aloo Palak",
    urdu: "آلو پالک",
    description: "Spinach and potato bhujia with cumin and green chilli. Vegetarian.",
    price: 600,
    category: "traditional",
    veg: true,
  },

  // ── Rice ────────────────────────────────────────────────────
  {
    id: "chicken-biryani",
    name: "Chicken Biryani",
    urdu: "چکن بریانی",
    description: "Layered dum biryani, long-grain basmati, potato, mint and a side of raita.",
    price: 550,
    category: "rice",
    tags: ["Bestseller"],
    spicy: true,
    image: IMG.rice,
  },
  {
    id: "beef-biryani",
    name: "Beef Biryani",
    urdu: "بیف بریانی",
    description: "Sindhi-style beef biryani with aloo bukhara and fried onion.",
    price: 700,
    category: "rice",
    spicy: true,
  },
  {
    id: "mutton-pulao",
    name: "Mutton Pulao",
    urdu: "مٹن پلاؤ",
    description: "Yakhni-cooked pulao with whole spices and soft mutton. Served with shami kabab.",
    price: 950,
    category: "rice",
  },
  {
    id: "kabuli-pulao",
    name: "Kabuli Pulao",
    urdu: "کابلی پلاؤ",
    description: "Carrot, raisin and almond pulao with lamb, cooked in stock not water.",
    price: 1100,
    category: "rice",
    tags: ["Chef's pick"],
    image: IMG.rice,
  },
  {
    id: "chicken-pulao",
    name: "Chicken Pulao",
    urdu: "چکن پلاؤ",
    description: "Light, aromatic chicken pulao with zeera and black cardamom.",
    price: 700,
    category: "rice",
  },
  {
    id: "zeera-rice",
    name: "Zeera Rice",
    urdu: "زیرہ چاول",
    description: "Basmati tossed with cumin and butter. Vegetarian.",
    price: 350,
    category: "rice",
    veg: true,
  },

  // ── Breads ──────────────────────────────────────────────────
  {
    id: "tandoori-naan",
    name: "Tandoori Naan",
    urdu: "تندوری نان",
    description: "Soft, blistered naan straight off the clay tandoor.",
    price: 60,
    category: "breads",
    image: IMG.naan,
    veg: true,
  },
  {
    id: "roghni-naan",
    name: "Roghni Naan",
    urdu: "روغنی نان",
    description: "Enriched with milk, butter and sesame — rich enough to eat on its own.",
    price: 120,
    category: "breads",
    tags: ["Bestseller"],
    veg: true,
  },
  {
    id: "garlic-naan",
    name: "Garlic & Coriander Naan",
    urdu: "لہسن نان",
    description: "Brushed with garlic butter and fresh coriander.",
    price: 150,
    category: "breads",
    veg: true,
  },
  {
    id: "tandoori-roti",
    name: "Tandoori Roti",
    urdu: "تندوری روٹی",
    description: "Whole-wheat roti, thin and smoky.",
    price: 40,
    category: "breads",
    veg: true,
  },
  {
    id: "paratha",
    name: "Lachha Paratha",
    urdu: "پرٹھا",
    description: "Layered, flaky paratha cooked on the tawa with ghee.",
    price: 100,
    category: "breads",
    veg: true,
  },
  {
    id: "makki-roti",
    name: "Makki di Roti",
    urdu: "مکئی دی روٹی",
    description: "Cornmeal roti, best torn into saag with a knob of white butter.",
    price: 90,
    category: "breads",
    veg: true,
  },

  // ── Desserts ────────────────────────────────────────────────
  {
    id: "kheer",
    name: "Rice Kheer",
    urdu: "کھیر",
    description: "Slow-reduced milk, rice, cardamom and pistachio, set in a clay bowl.",
    price: 300,
    category: "desserts",
    tags: ["Bestseller"],
    veg: true,
    image: IMG.dessert,
  },
  {
    id: "gulab-jamun",
    name: "Gulab Jamun (2 pcs)",
    urdu: "گلاب جامن",
    description: "Warm khoya dumplings soaked in rose-cardamom syrup.",
    price: 250,
    category: "desserts",
    veg: true,
    image: IMG.dessert,
  },
  {
    id: "gajar-halwa",
    name: "Gajar ka Halwa",
    urdu: "گاجر کا حلوہ",
    description: "Carrots grated and cooked in ghee and khoya. Winter only, made fresh daily.",
    price: 350,
    category: "desserts",
    tags: ["Seasonal"],
    veg: true,
  },
  {
    id: "kulfi",
    name: "Pista Kulfi",
    urdu: "قلفی",
    description: "Dense, slow-churned kulfi on a stick with pistachio and saffron.",
    price: 250,
    category: "desserts",
    veg: true,
  },
  {
    id: "falooda",
    name: "Special Falooda",
    urdu: "فلودہ",
    description: "Rose syrup, vermicelli, basil seeds, kulfi and cold milk in a tall glass.",
    price: 400,
    category: "desserts",
    tags: ["Chef's pick"],
    veg: true,
  },

  // ── Drinks ──────────────────────────────────────────────────
  {
    id: "sweet-lassi",
    name: "Sweet Lassi",
    urdu: "میٹھی لسی",
    description: "Churned fresh yoghurt, sugar and a little cream. Served in a clay glass.",
    price: 250,
    category: "drinks",
    tags: ["Bestseller"],
    veg: true,
    image: IMG.drinks,
  },
  {
    id: "salted-lassi",
    name: "Salted Lassi",
    urdu: "نمکین لسی",
    description: "Salted yoghurt drink with roasted cumin — the classic karahi partner.",
    price: 220,
    category: "drinks",
    veg: true,
  },
  {
    id: "doodh-patti",
    name: "Doodh Patti Chai",
    urdu: "دودھ پتی",
    description: "Full-cream milk boiled down with loose-leaf tea. Served in a kettle for two.",
    price: 150,
    category: "drinks",
    veg: true,
    image: IMG.drinks,
  },
  {
    id: "kashmiri-chai",
    name: "Kashmiri Chai",
    urdu: "کشمیری چائی",
    description: "Pink tea with pistachio, almond and a pinch of salt. Winter favourite.",
    price: 250,
    category: "drinks",
    veg: true,
  },
  {
    id: "mint-margarita",
    name: "Mint Margarita",
    urdu: "منٹ مارگریٹا",
    description: "Fresh mint, lemon, soda and crushed ice. Non-alcoholic, always.",
    price: 350,
    category: "drinks",
    tags: ["Non-alcoholic"],
    veg: true,
  },
  {
    id: "soft-drink",
    name: "Soft Drink (345 ml)",
    urdu: "سافٹ ڈرنک",
    description: "Chilled bottle — Coke, Sprite or Fanta.",
    price: 120,
    category: "drinks",
    veg: true,
  },
  {
    id: "fresh-lime",
    name: "Fresh Lime Soda",
    urdu: "لیموں سوڈا",
    description: "Sweet or salty, with plenty of ice.",
    price: 200,
    category: "drinks",
    veg: true,
  },
];

export const signatureDishes = ["chicken-karahi-half", "nihari", "grill-platter", "saag-roti"];

export function itemsByCategory(id: CategoryId) {
  return menu.filter((item) => item.category === id);
}

export function findItem(id: string) {
  return menu.find((item) => item.id === id);
}

export function categoryLabel(id: CategoryId) {
  return categories.find((c) => c.id === id)?.label ?? id;
}
