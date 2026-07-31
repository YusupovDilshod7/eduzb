export interface ShowcaseFood {
  id: string;
  image: string;
  name: {
    uz: string;
    ru: string;
    en: string;
  };
  category: {
    uz: string;
    ru: string;
    en: string;
  };
  weight: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  description: {
    uz: string;
    ru: string;
    en: string;
  };
  ingredients: {
    uz: string[];
    ru: string[];
    en: string[];
  };
  benefits: {
    uz: string[];
    ru: string[];
    en: string[];
  };
  bestTime: {
    uz: string;
    ru: string;
    en: string;
  };
}

export const SHOWCASE_FOODS: ShowcaseFood[] = [
  {
    id: 'chicken-salad',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Dimlangan Tovuq va Sabzavot Salat",
      ru: "Салат с куриной грудкой и овощами",
      en: "Grilled Chicken & Veggie Salad",
    },
    category: {
      uz: "Tushlik / Kechki ovqat",
      ru: "Обед / Ужин",
      en: "Lunch / Dinner",
    },
    weight: "220 gramm",
    calories: 280,
    protein: 34,
    carbs: 12,
    fat: 8,
    description: {
      uz: "Parxezli tovuq ko'krak go'shti, yangi bodring, pomidor, zaytun moyi va limon sharbati bilan tayyorlangan vitamin va oqsilga boy taom.",
      ru: "Низкокалорийная диетическая куриная грудка со свежими огурцами, томатами, оливковым маслом и лимонным соком.",
      en: "Lean grilled chicken breast with fresh cucumbers, cherry tomatoes, olive oil, and lemon dressing rich in protein and micronutrients.",
    },
    ingredients: {
      uz: ["Tovuq ko'krak go'shti (150g)", "Yangi bodring va pomidor (80g)", "Zaytun moyi (5g)", "Limon sharbati va ko'katlar"],
      ru: ["Куриная грудка (150г)", "Огурцы и томаты (80г)", "Оливковое масло (5г)", "Лимонный сок и зелень"],
      en: ["Chicken Breast (150g)", "Fresh Cucumber & Tomatoes (80g)", "Olive Oil (5g)", "Lemon Juice & Fresh Herbs"],
    },
    benefits: {
      uz: [
        "Muskullarni tiklaydi va saqlaydi",
        "Yog' to'planishini oldini oladi va to'qlik hissini beradi",
        "Metabolizmni tezlashtiradi va immun tizimini mustahkamlaydi"
      ],
      ru: [
        "Восстанавливает и сохраняет мышечную массу",
        "Обеспечивает долгое чувство сытости без лишних калорий",
        "Ускоряет обмен веществ и укрепляет иммунитет"
      ],
      en: [
        "Supports muscle recovery and retention",
        "Provides long-lasting satiety with low calories",
        "Boosts metabolic rate and supports immunity"
      ],
    },
    bestTime: {
      uz: "Tushlikda (12:00 - 14:00) yoki kechki ovqatda iste'mol qilish tavsiya etiladi.",
      ru: "Рекомендуется употреблять на обед (12:00 - 14:00) или легкий ужин.",
      en: "Best consumed for lunch (12:00 - 14:00) or a light dinner.",
    },
  },
  {
    id: 'oatmeal-berries',
    image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Suli Bo'tqasi va Rezavor Meva",
      ru: "Овсянка со свежими ягодами",
      en: "Oatmeal with Fresh Berries",
    },
    category: {
      uz: "Nonushta",
      ru: "Завтрак",
      en: "Breakfast",
    },
    weight: "180 gramm",
    calories: 220,
    protein: 9,
    carbs: 38,
    fat: 4,
    description: {
      uz: "Suvda yoki yog'siz sutda pishirilgan suli yormasi, smorodina, malina va yong'oq bo'lakchalari qo'shilgan mukammal tonggi energiya manbai.",
      ru: "Овсяная каша на воде или нежирном молоке со свежими ягодами черники, малины и орехами — идеальный заряд энергии на утро.",
      en: "Rolled oats cooked with water or skim milk, topped with fresh berries and almonds — the perfect morning energy booster.",
    },
    ingredients: {
      uz: ["Suli yormasi / Gerkules (50g)", "Yangi rezavor mevalar (50g)", "Bodom yoki yong'oq (10g)", "Tabiiy asal (5g)"],
      ru: ["Овсяные хлопья (50г)", "Свежие ягоды (50г)", "Миндаль или грецкий орех (10г)", "Натуральный мед (5г)"],
      en: ["Rolled Oats (50g)", "Fresh Berries (50g)", "Almonds / Walnuts (10g)", "Natural Honey (5g)"],
    },
    benefits: {
      uz: [
        "Oshqozon-ichak tizimi faoliyatini yaxshilaydi (kletchatka)",
        "Qondagi shakar darajasini bir maromda ushlaydi",
        "Kuni bilan uzoq davom etuvchi energiya beradi"
      ],
      ru: [
        "Улучшает работу ЖКТ благодаря клетчатке",
        "Поддерживает стабильный уровень сахара в крови",
        "Дает длительную энергию на всю первую половину дня"
      ],
      en: [
        "Promotes healthy digestion with rich soluble fiber",
        "Stabilizes blood sugar levels without spikes",
        "Delivers sustained energy throughout the morning"
      ],
    },
    bestTime: {
      uz: "Ertalab nonushtada (07:30 - 09:00) iste'mol qilish ideal.",
      ru: "Идеально подходит для завтрака (07:30 - 09:00).",
      en: "Ideal for breakfast between 07:30 and 09:00.",
    },
  },
  {
    id: 'steamed-salmon',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Bug'da Pishgan Baliq va Kinoa",
      ru: "Лосось на пару и киноа",
      en: "Steamed Salmon & Quinoa",
    },
    category: {
      uz: "Tushlik / Kechki ovqat",
      ru: "Обед / Ужин",
      en: "Lunch / Dinner",
    },
    weight: "200 gramm",
    calories: 320,
    protein: 28,
    carbs: 22,
    fat: 12,
    description: {
      uz: "Omega-3 yog' kislotalariga boy bug'da pishirilgan baliq fileti va foydali organik kinoa doni.",
      ru: "Филе лосося на пару, богатое Омега-3 жирными кислотами, в сочетании с органическим киноа.",
      en: "Steamed salmon fillet rich in Omega-3 fatty acids paired with nutrient-dense organic quinoa.",
    },
    ingredients: {
      uz: ["Toshbaliq yoki Qizil baliq (120g)", "Kinoa bo'tqasi (70g)", "Limon bo'lagi va dengiz tuzi"],
      ru: ["Лосось или красная рыба (120г)", "Каша киноа (70г)", "Долька лимона и морская соль"],
      en: ["Salmon fillet (120g)", "Cooked Quinoa (70g)", "Lemon slice & sea salt"],
    },
    benefits: {
      uz: [
        "Yurak va miya faoliyatini yaxshilaydi (Omega-3)",
        "Teri va soch holatini go'zallashtiradi",
        "Organizmni barcha muhim aminokislotalar bilan ta'minlaydi"
      ],
      ru: [
        "Улучшает работу сердца и мозга (Омега-3)",
        "Благотворно влияет на состояние кожи и волос",
        "Снабжает организм всеми незаменимыми аминокислотами"
      ],
      en: [
        "Enhances heart and brain health with Omega-3s",
        "Promotes glowing skin and healthy hair",
        "Delivers complete amino acid protein profile"
      ],
    },
    bestTime: {
      uz: "Tushlik yoki kechki ovqat uchun juda mos keladi.",
      ru: "Прекрасный выбор для сытного обеда или ужина.",
      en: "Great choice for a balanced lunch or dinner.",
    },
  },
  {
    id: 'green-smoothie',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Yashil Vitaminga Boy Smuzi",
      ru: "Зеленый витаминный смузи",
      en: "Green Nutrient Smoothie",
    },
    category: {
      uz: "Tamaddi (Snack)",
      ru: "Перекус",
      en: "Snack",
    },
    weight: "250 gramm",
    calories: 150,
    protein: 4,
    carbs: 28,
    fat: 2,
    description: {
      uz: "Ismaloq, yashil olma, kivi va seldereydan yangi tayyorlangan organizmni tozalovchi detoks smuzi.",
      ru: "Освежающий детокс-смузи из шпината, зеленого яблока, киви и сельдерея для очищения организма.",
      en: "Refreshing detox smoothie made from spinach, green apple, kiwi, and celery for vitality and cleanse.",
    },
    ingredients: {
      uz: ["Yangi ismaloq barglari (40g)", "Yashil olma (1 dona)", "Kivi (1 dona)", "Selderey va limon sharbati"],
      ru: ["Листья шпината (40г)", "Зеленое яблоко (1 шт)", "Киви (1 шт)", "Сельдерей и лимонный сок"],
      en: ["Fresh Spinach (40g)", "Green Apple (1 pc)", "Kiwi (1 pc)", "Celery & Lemon Juice"],
    },
    benefits: {
      uz: [
        "Organizmdan toksin va ortiqcha suyuqlikni chiqaradi",
        "Yuz terisini tozalaydi va tiniqlashtiradi",
        "Moddalar almashinuvini (metabolizmni) teziatadi"
      ],
      ru: [
        "Выводит токсины и лишнюю жидкость из организма",
        "Улучшает цвет лица и состояние кожи",
        "Активизирует обмен веществ"
      ],
      en: [
        "Flushes out toxins and excess fluid retention",
        "Promotes clear skin and natural glow",
        "Spurs metabolism and aids digestion"
      ],
    },
    bestTime: {
      uz: "Kunning ikkinchi yarmida tamaddi (16:00) yoki mashg'ulotdan so'ng.",
      ru: "Отлично подходит для полдника (16:00) или после тренировки.",
      en: "Perfect afternoon snack around 16:00 or post-workout.",
    },
  },
  {
    id: 'avocado-egg-toast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Avokado va Poshot Tuxumli Tost",
      ru: "Тост с авокадо и яйцом пашот",
      en: "Avocado & Poached Egg Toast",
    },
    category: {
      uz: "Nonushta / Tamaddi",
      ru: "Завтрак / Перекус",
      en: "Breakfast / Snack",
    },
    weight: "160 gramm",
    calories: 260,
    protein: 12,
    carbs: 22,
    fat: 14,
    description: {
      uz: "Qora bug'doy noni, sarxil avokado ezmasi, qaynatilgan poshot tuxum va kunchut urug'lari bilan to'yimli parxez tost.",
      ru: "Цельнозерновой тост с мякотью авокадо, яйцом пашот и кунжутом — питательный и здоровый завтрак.",
      en: "Whole grain toast topped with mashed avocado, a poached egg, and sesame seeds.",
    },
    ingredients: {
      uz: ["Qora bug'doy noni (40g)", "Avokado (60g)", "Tuxum (1 dona)", "Kunchut va kunjut moyi"],
      ru: ["Цельнозерновой хлеб (40г)", "Авокадо (60г)", "Яйцо (1 шт)", "Кунжут"],
      en: ["Whole Grain Bread (40g)", "Avocado (60g)", "Egg (1 pc)", "Sesame Seeds"],
    },
    benefits: {
      uz: [
        "Miyani va asab tizimini to'yintiradi (foydali yog'lar)",
        "Ishtahani 4-5 soatga jilovlaydi",
        "Yurak-qon tomir tizimini quvvatlaydi"
      ],
      ru: [
        "Питает мозг полезными жирами",
        "Контролирует аппетит на 4-5 часов",
        "Поддерживает сердечно-сосудистую систему"
      ],
      en: [
        "Nourishes the brain with healthy unsaturated fats",
        "Keeps hunger satisfied for 4-5 hours",
        "Supports cardiovascular system"
      ],
    },
    bestTime: {
      uz: "Ertalabki nonushtada yoki tushlikka yaqin tamaddida.",
      ru: "Идеально на завтрак или второй завтрак.",
      en: "Great for breakfast or mid-morning brunch.",
    },
  },
  {
    id: 'beef-tenderloin-veg',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Duxovkada Pishgan Mol Go'shti va Brokoli",
      ru: "Запеченная говядина с брокколи",
      en: "Baked Beef Tenderloin & Broccoli",
    },
    category: {
      uz: "Tushlik / Kechki ovqat",
      ru: "Обед / Ужин",
      en: "Lunch / Dinner",
    },
    weight: "240 gramm",
    calories: 340,
    protein: 38,
    carbs: 10,
    fat: 14,
    description: {
      uz: "Yog'siz mol go'shti lahm qismi, bug'da pishgan brokoli va sabzi bilan past kaloriyali to'yimli tushlik.",
      ru: "Нежная нежирная говядина с брокколи и морковью на пару — богатый железом и белком обед.",
      en: "Tender lean beef cutlet served with steamed broccoli and carrots, packed with iron and protein.",
    },
    ingredients: {
      uz: ["Mol go'shti lahmi (160g)", "Brokoli (60g)", "Sabzi va ziravorlar (20g)"],
      ru: ["Говядина вырезка (160г)", "Брокколи (60г)", "Морковь и специи (20г)"],
      en: ["Lean Beef Tenderloin (160g)", "Broccoli (60g)", "Carrots & Seasoning (20g)"],
    },
    benefits: {
      uz: [
        "Qondagi gemoglobin darajasini oshiradi (temir)",
        "Kuchli va baquvvat muskullarni shakllantiradi",
        "Yog'larni tezroq parchalashga yordam beradi"
      ],
      ru: [
        "Повышает уровень гемоглобина (железо)",
        "Способствует строительству сухой мышечной массы",
        "Помогает в эффективном сжигании жира"
      ],
      en: [
        "Boosts hemoglobin levels with natural iron",
        "Builds and repairs lean muscle tissue",
        "Enhances fat oxidation"
      ],
    },
    bestTime: {
      uz: "Tushlik vaqtida (13:00 - 15:00) eng yuqori foyda beradi.",
      ru: "Наибольшая польза в обеденное время (13:00 - 15:00).",
      en: "Optimal when eaten during lunch hours (13:00 - 15:00).",
    },
  },
  {
    id: 'turkey-wrap',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Indyushka va Sabzavotli Parxez Roll",
      ru: "Диетический ролл с индейкой",
      en: "Lean Turkey & Fresh Veggie Wrap",
    },
    category: {
      uz: "Tushlik / Tamaddi",
      ru: "Обед / Перекус",
      en: "Lunch / Wrap",
    },
    weight: "210 gramm",
    calories: 270,
    protein: 29,
    carbs: 26,
    fat: 6,
    description: {
      uz: "Lavash o'rnida yupqa lavash bargi, pishirilgan indyushka go'shti, salat bargi, pomidor va past kaloriya sousi.",
      ru: "Тонкий цельнозерновой лаваш с запеченным филе индейки, хрустящим салатом и томатами.",
      en: "Whole wheat wrap packed with roasted turkey breast, crisp lettuce, tomatoes, and light yogurt dressing.",
    },
    ingredients: {
      uz: ["Indyushka ko'kragisi (130g)", "Yupqa lavash (40g)", "Bodring va pomidor (35g)", "Yogurti sous"],
      ru: ["Филе индейки (130г)", "Лаваш (40г)", "Огурцы и томаты (35г)", "Йогуртовый соус"],
      en: ["Turkey Breast (130g)", "Wheat Wrap (40g)", "Cucumber & Tomato (35g)", "Light Yogurt Sauce"],
    },
    benefits: {
      uz: [
        "Juda past yog' miqdori va yuqori oqsil",
        "Triptofan moddasi tufayli kayfiyatni ko'taradi",
        "Yo'lda va ishda yeyish uchun juda qulay"
      ],
      ru: [
        "Минимум жира и максимум диетического белка",
        "Содержит триптофан, улучшающий настроение",
        "Удобный формат для обеда на работе или в дороге"
      ],
      en: [
        "Low fat content with rich lean protein",
        "High tryptophan boosts mood and lowers stress",
        "Ultra-convenient healthy meal on the go"
      ],
    },
    bestTime: {
      uz: "Tushlik vaqtida yoki aktiv tamaddi sifatida.",
      ru: "На обед или сытный дневной перекус.",
      en: "Great for a healthy lunch or mid-day energizer.",
    },
  },
  {
    id: 'tuna-salad',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Tuna Baliqli Yengil Salat",
      ru: "Легкий салат с тунцом",
      en: "Fresh Tuna & Protein Salad",
    },
    category: {
      uz: "Kechki ovqat / Salat",
      ru: "Ужин / Салат",
      en: "Dinner / Salad",
    },
    weight: "230 gramm",
    calories: 230,
    protein: 31,
    carbs: 8,
    fat: 7,
    description: {
      uz: "O'z sharbatidagi konservalangan tuna baliq go'shti, rukola, bildirchin tuxumi va zaytun bilan boyitilgan fitnes-salat.",
      ru: "Фитнес-салат с тунцом в собственном соку, свежей руколой, перепелиными яйцами и маслинами.",
      en: "Protein-rich fitness salad featuring albacore tuna, fresh arugula, quail eggs, and black olives.",
    },
    ingredients: {
      uz: ["Tuna baliq go'shti (120g)", "Rukola va salat barglari (60g)", "Bildirchin tuxumi (2 dona)", "Zaytun moyi (5g)"],
      ru: ["Тунец в с/с (120г)", "Рукола и листья салата (60г)", "Перепелиные яйца (2 шт)", "Оливковое масло (5г)"],
      en: ["Tuna in own juice (120g)", "Arugula & Salad Greens (60g)", "Quail Eggs (2 pcs)", "Olive Oil (5g)"],
    },
    benefits: {
      uz: [
        "Deyarli uglevod va shakar tutmaydi",
        "Kechqurun oshqozonni og'irlashtirmaydi",
        "Mushak massasini tiklash uchun a'lo manba"
      ],
      ru: [
        "Практически не содержит углеводов и сахара",
        "Не создает тяжести в желудке перед сном",
        "Идеален для вечернего восстановления мышц"
      ],
      en: [
        "Ultra low carbs with virtually zero sugar",
        "Light on the stomach before sleeping",
        "Excellent muscle recovery fuel"
      ],
    },
    bestTime: {
      uz: "Kechki ovqatga (18:30 - 20:00) juda tavsiya etiladi.",
      ru: "Идеален на ужин (18:30 - 20:00).",
      en: "Recommended for a healthy dinner (18:30 - 20:00).",
    },
  },
  {
    id: 'cottage-cheese-pancake',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Pechda Pishgan Parxez Syrniki",
      ru: "ПП сырники запеченные в духовке",
      en: "Oven Baked Cottage Cheese Syrniki",
    },
    category: {
      uz: "Nonushta / Shirinlik",
      ru: "Завтрак / Десерт",
      en: "Breakfast / Fitness Dessert",
    },
    weight: "180 gramm",
    calories: 240,
    protein: 26,
    carbs: 18,
    fat: 5,
    description: {
      uz: "Yog'siz tvorog, guruch uni va tuxum bilan duxovkada yog'siz pishirilgan va asal bilan tortiladigan mazali sirniklar.",
      ru: "Воздушные диетические сырники из обезжиренного творога и рисовой муки, запеченные без жира.",
      en: "Baked high-protein cottage cheese pancakes prepared with rice flour and no added oil.",
    },
    ingredients: {
      uz: ["Yog'siz tvorog 2% (150g)", "Guruch uni (20g)", "Tuxum sarig'i (1 dona)", "Tabiiy asal (10g)"],
      ru: ["Творог 2% (150г)", "Рисовая мука (20г)", "Яичный желток (1 шт)", "Мед (10г)"],
      en: ["Low-fat Cottage Cheese (150g)", "Rice Flour (20g)", "Egg Yolk (1 pc)", "Natural Honey (10g)"],
    },
    benefits: {
      uz: [
        "Kazein oqsili hisobiga uzoq to'qlik beradi",
        "Tishlar va suyaklarni kalsiy bilan quvvatlaydi",
        "Tavsiya etilgan eng mazali va foydali nonushta"
      ],
      ru: [
        "Долгое насыщение благодаря казеиновому белку",
        "Обогащает организм кальцием",
        "Вкусная и полезная альтернатива сладостям"
      ],
      en: [
        "Sustained protein release via casein",
        "Strengthens teeth and bones with calcium",
        "Delightful healthy alternative to sweets"
      ],
    },
    bestTime: {
      uz: "Ertalabki nonushtada sevimli choy yoki kofe bilan.",
      ru: "На утро вместе с чаем или кофе.",
      en: "Perfect morning start with tea or coffee.",
    },
  },
  {
    id: 'buckwheat-mushrooms',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Grechka va Qo'ziqorinli Bug'li Taom",
      ru: "Гречка с шампиньонами и зеленью",
      en: "Steamed Buckwheat & Mushrooms",
    },
    category: {
      uz: "Tushlik",
      ru: "Обед",
      en: "Lunch",
    },
    weight: "220 gramm",
    calories: 250,
    protein: 11,
    carbs: 42,
    fat: 4,
    description: {
      uz: "Bug'da pishirilgan grechka yormasi, qovurilmagan shampinyon qo'ziqorini, piyoz va yangi kashnich bilan.",
      ru: "Рассыпчатая гречневая каша с тушеными шампиньонами, луком и ароматной зеленью.",
      en: "Fluffy steamed buckwheat cooked with sautéed button mushrooms, onions, and fresh cilantro.",
    },
    ingredients: {
      uz: ["Grechka (60g quruq)", "Shampinyon (80g)", "Piyoz va ko'katlar (30g)", "Zaytun moyi (3g)"],
      ru: ["Гречка (60г сух)", "Шампиньоны (80г)", "Лук и зелень (30г)", "Оливковое масло (3г)"],
      en: ["Buckwheat (60g dry)", "Button Mushrooms (80g)", "Onions & Herbs (30g)", "Olive Oil (3g)"],
    },
    benefits: {
      uz: [
        "Glikemik indeksi juda past — qandli diabet oldini oladi",
        "Organizmga barcha B-guruh vitaminlarini beradi",
        "Ozish uchun eng samarali murakkab uglevod"
      ],
      ru: [
        "Низкий гликемический индекс",
        "Снабжает организм витаминами группы B",
        "Лучший сложный углевод для снижения веса"
      ],
      en: [
        "Low glycemic index prevents insulin spikes",
        "Rich in B-complex vitamins and minerals",
        "Top complex carb choice for weight loss"
      ],
    },
    bestTime: {
      uz: "Tushlik vaqtida murakkab uglevod zaxirasi sifatida.",
      ru: "На обед для восполнения сложных углеводов.",
      en: "Ideal lunch component for steady energy.",
    },
  },
  {
    id: 'chia-pudding-mango',
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Chiya Urug'li Mango Pudinq",
      ru: "Чиа-пудинг с пюре манго",
      en: "Chia Seed Mango Parfait",
    },
    category: {
      uz: "Tamaddi / Dessert",
      ru: "Десерт / Перекус",
      en: "Snack / Dessert",
    },
    weight: "170 gramm",
    calories: 190,
    protein: 6,
    carbs: 26,
    fat: 7,
    description: {
      uz: "Bodosm sutida ivitilgan chia urug'lari va yangi tabiiy mango pyuresi bilan qatlamli vitaminli desert.",
      ru: "Нежный пудинг из семян чиа на миндальном молоке с прослойкой из натурального пюре манго.",
      en: "Creamy chia seed pudding soaked in almond milk topped with fresh mango puree.",
    },
    ingredients: {
      uz: ["Chia urug'i (25g)", "Bodom suti (100ml)", "Mango pyuresi (45g)", "Kokon qirindisi"],
      ru: ["Семена чиа (25г)", "Миндальное молоко (100мл)", "Пюре манго (45г)", "Кокосовая стружка"],
      en: ["Chia Seeds (25g)", "Almond Milk (100ml)", "Mango Puree (45g)", "Coconut flakes"],
    },
    benefits: {
      uz: [
        "O'simlikka asoslangan super-food manbai",
        "Teri yoshligini saqlaydi va immunitetni ko'taradi",
        "Oshqozon shilliq qavatini himoya qiladi"
      ],
      ru: [
        "Растительный суперфуд с антиоксидантами",
        "Поддерживает молодость кожи и иммунитет",
        "Защищает слизистую оболочку желудка"
      ],
      en: [
        "Plant-based superfood packed with antioxidants",
        "Promotes youthful skin and cell health",
        "Gentle on gastric lining"
      ],
    },
    bestTime: {
      uz: "Tushdan keyingi tamaddi (16:00 - 17:00) uchun ideal.",
      ru: "Идеально на полдник (16:00 - 17:00).",
      en: "Perfect afternoon snack (16:00 - 17:00).",
    },
  },
  {
    id: 'baked-cod-asparagus',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Duxovkada Tretska va Sparsa",
      ru: "Запеченная треска со спаржей",
      en: "Baked Cod & Fresh Asparagus",
    },
    category: {
      uz: "Kechki ovqat",
      ru: "Ужин",
      en: "Dinner",
    },
    weight: "210 gramm",
    calories: 220,
    protein: 33,
    carbs: 6,
    fat: 6,
    description: {
      uz: "Oq balig' fileti (tretska), yashil sparsa (aspargus) va limon ziravori bilan o'ta parxezli oqsil taom.",
      ru: "Нежное филе белой рыбы (треска) с запеченной зеленой спаржей и долькой лимона.",
      en: "Mild white cod fillet baked alongside green asparagus spears and lemon zest.",
    },
    ingredients: {
      uz: ["Tretska oq baliq (150g)", "Yashil sparsa (50g)", "Limon va Provence o'tlari"],
      ru: ["Треска филе (150г)", "Спаржа зеленая (50г)", "Лимон и прованские травы"],
      en: ["Cod Fillet (150g)", "Green Asparagus (50g)", "Lemon & Herbs"],
    },
    benefits: {
      uz: [
        "Minimal kaloriya va maksimall oqsil darajasi",
        "Shishlarni qaytaradi (buyraklar uchun foydali)",
        "Ozish tezligini 20% ga oshiradi"
      ],
      ru: [
        "Минимум калорий при максимальном белке",
        "Выводит лишнюю жидкость из организма",
        "Ускоряет процес снижения веса"
      ],
      en: [
        "Ultra-low calorie density with maximum protein",
        "Reduces water retention naturally",
        "Supports rapid weight loss goals"
      ],
    },
    bestTime: {
      uz: "Kechki payt (19:00 ga yaqin).",
      ru: "Отличный вариант на ужин (около 19:00).",
      en: "Optimal lightweight dinner option around 19:00.",
    },
  },
  {
    id: 'buddha-bowl-tofu',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Tofu va Avokadolu Budda Bouli",
      ru: "Будда-боул с тофу и авокадо",
      en: "Tofu & Avocado Buddha Bowl",
    },
    category: {
      uz: "Tushlik / Fitnes",
      ru: "Обед / Веган",
      en: "Lunch / Vegan",
    },
    weight: "260 gramm",
    calories: 290,
    protein: 18,
    carbs: 28,
    fat: 12,
    description: {
      uz: "Gridda pishirilgan tofu pishlog'i, avokado, edamame noxati, qizil karam va jigarrang guruch bilan to'la vitamin kompozitsiyasi.",
      ru: "Питательный боул с обжаренным тофу, авокадо, бобами эдамаме, краснокочанной капустой и бурым рисом.",
      en: "Nutrient-packed bowl featuring grilled tofu, sliced avocado, edamame, red cabbage, and brown rice.",
    },
    ingredients: {
      uz: ["Tofu (100g)", "Avokado (40g)", "Edamame noxati (30g)", "Jigarrang guruch (60g)", "Kunjut"],
      ru: ["Тофу (100г)", "Авокадо (40г)", "Бобы эдамаме (30г)", "Бурый рис (60г)", "Кунжут"],
      en: ["Tofu (100g)", "Avocado (40g)", "Edamame (30g)", "Brown Rice (60g)", "Sesame"],
    },
    benefits: {
      uz: [
        "100% vegetarian oqsil va mineral kompleksi",
        "Xolesterin darajasini pasaytiradi",
        "Uzoq vaqt tetiklik va energiya beradi"
      ],
      ru: [
        "100% растительный белок и минеральный комплекс",
        "Снижает уровень холестерина в крови",
        "Обеспечивает легкое и бодрое самочувствие"
      ],
      en: [
        "100% plant-based protein & mineral power",
        "Helps lower blood cholesterol",
        "Provides clean, non-sluggish stamina"
      ],
    },
    bestTime: {
      uz: "Tushlikda yoki tushdan keyingi kuch yig'ishda.",
      ru: "Прекрасный полноценный обед.",
      en: "Ideal full-nutrition lunch.",
    },
  },
  {
    id: 'lentil-soup',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    name: {
      uz: "Yasmıq (Lentil) Xushbüy Sho'rvasi",
      ru: "Пюре-суп из чечевицы",
      en: "Creamy Red Lentil Soup",
    },
    category: {
      uz: "Tushlik",
      ru: "Обед",
      en: "Lunch",
    },
    weight: "250 gramm",
    calories: 200,
    protein: 14,
    carbs: 30,
    fat: 3,
    description: {
      uz: "Qizil yasmıq (chechevisa), sabzi, pomidor va kunjut bilan pyure qilingan isituvchi va hazmi yengil sho'rva.",
      ru: "Ароматный крем-суп из красной чечевицы с морковью, томатами и лимоном.",
      en: "Warming creamy red lentil soup cooked with carrots, tomatoes, cumin, and fresh lemon.",
    },
    ingredients: {
      uz: ["Qizil yasmıq (50g quruq)", "Sabzi va pomidor (60g)", "Zira va limon sharbati"],
      ru: ["Красная чечевица (50г сух)", "Морковь и томаты (60г)", "Зира и лимонный сок"],
      en: ["Red Lentils (50g dry)", "Carrot & Tomato (60g)", "Cumin & Lemon"],
    },
    benefits: {
      uz: [
        "Oshqozon va ichaklarni iliq tozalaydi",
        "Folat kislotasi va temirga juda boy",
        "Kam kaloriyali va o'ta to'yimli"
      ],
      ru: [
        "Улучшает пищеварение и согревает",
        "Богат фолиевой кислотой и железом",
        "Низкокалорийный и очень питательный"
      ],
      en: [
        "Soothes stomach and supports healthy digestion",
        "High in folate and iron",
        "Highly satisfying with very low fat"
      ],
    },
    bestTime: {
      uz: "Tushlik vaqtida birinchi taom sifatida.",
      ru: "На обед в качестве горячего первого блюда.",
      en: "Great first course for lunch.",
    },
  },
];
