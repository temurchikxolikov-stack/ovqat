import React, { useState, useEffect, useMemo } from 'react';
import {
  ChefHat,
  Sparkles,
  Clock,
  Users,
  Flame,
  ShoppingCart,
  Check,
  Copy,
  Trash2,
  Plus,
  Minus,
  Utensils,
  Wallet,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  CheckCircle2,
  Circle,
  Search,
  X,
  Share2
} from 'lucide-react';

// ==========================================
// 1. БРЕНД-ТОКЕНЫ, ДАННЫЕ БЛЮД И ЦЕНЫ (ТАШКЕНТ / UZS)
// ==========================================

const USD_RATE = 12850;
const STORAGE_KEY = 'kuhnyadnya_state_v2';

// Кастомный геометрический логотип «КухняДня» (SVG)
function BrandMark() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="0 0 42 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 drop-shadow-xs"
      aria-hidden="true"
    >
      <rect width="42" height="42" rx="13" fill="#1E1B18" />
      <circle cx="21" cy="21" r="12.5" stroke="#C85A32" strokeWidth="2" />
      <path
        d="M14.5 24.5C15.8 20.5 18.2 18.5 21 18.5C23.8 18.5 26.2 20.5 27.5 24.5"
        stroke="#F6F2EA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="14.5" r="2.2" fill="#3F6F58" />
    </svg>
  );
}

// Подборка фотографий для блюд (Unsplash Food Photography)
const DISH_IMAGES = {
  shakshuka: 'https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80',
  'avocado-toast-egg': 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
  'creamy-chicken-pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
  'buckwheat-beef-bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  'garlic-butter-shrimp-rice': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80',
  'baked-salmon-potatoes': 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  'pilaf-express': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  'quesadilla-cheese-chicken': 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80',
  'greek-yogurt-bowl': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
  'oatmeal-berries': 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?auto=format&fit=crop&w=800&q=80',
  'syrniki-sour-cream': 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
  'lagman-express': 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&w=800&q=80',
  'lentil-cream-soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  'teriyaki-chicken-rice': 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
  'caesar-salad': 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=800&q=80',
  'omelette-cheese-spinach': 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
  'blini-condensed-milk': 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80',
  'rice-porridge-pumpkin': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
  'banana-pancakes': 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=800&q=80',
  'scrambled-salmon-toast': 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=800&q=80',
  'french-toast-cinnamon': 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80',
  'mastava-soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  'borscht-classic': 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80',
  'chicken-noodle-soup': 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
  'manti-beef': 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=800&q=80',
  'shorpa-beef': 'https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80',
  'spaghetti-bolognese': 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
  'chicken-cutlets-mash': 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=80',
  'beef-stroganoff': 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  'baked-chicken-potatoes': 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=800&q=80',
  'wok-noodles-chicken': 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80',
  'stuffed-peppers': 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
  'fried-fish-rice': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80',
  'shawarma-homemade': 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80',
  'bruschetta-tomato': 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80',
  'greek-salad': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  'club-sandwich': 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',
  'hummus-veggies': 'https://images.unsplash.com/photo-1577906096429-f73c2c312435?auto=format&fit=crop&w=800&q=80',
  'smoothie-banana-berry': 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
  'achichuk-salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80'
};

// Компонент фотографии блюда с плавной загрузкой и резервным фоном
function DishImage({ dish, className = 'h-48 w-full', imgClassName = '' }) {
  const [hasError, setHasError] = useState(false);
  const src = DISH_IMAGES[dish.id];

  if (!src || hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br ${dish.accent} ${className}`}
      >
        <span className="text-4xl" role="img" aria-label={dish.name}>
          {dish.emoji}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EDE6DA] ${className}`}>
      <img
        src={src}
        alt={dish.name}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${imgClassName}`}
      />
    </div>
  );
}

const DISHES = [
  {
    id: 'shakshuka',
    name: 'Шакшука с томатами и зеленью',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 20,
    budgetTier: 'budget',
    calories: 380,
    servingsBase: 2,
    emoji: '🍳',
    accent: 'from-amber-100 to-orange-50',
    description: 'Ароматные яйца в пряном томатно-перечном соусе с кинзой и хрустящим хлебом.',
    steps: [
      'Нарежьте лук, болгарский перец и чеснок, обжарьте на оливковом масле 5 минут.',
      'Добавьте томаты в собственном соку, зиру и паприку, тушите до загустения.',
      'Сделайте углубления, вбейте яйца, накройте крышкой и готовьте 5–7 минут.',
      'Посыпьте зеленью и подавайте с лепёшкой или хлебом.'
    ],
    ingredients: [
      { id: 'eggs', name: 'Яйца куриные', amountBase: 4, unit: 'шт', priceBaseUzs: 7200 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 400, unit: 'г', priceBaseUzs: 10000 },
      { id: 'pepper', name: 'Перец болгарский', amountBase: 150, unit: 'г', priceBaseUzs: 5500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'bread', name: 'Хлеб / лепёшка', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 },
      { id: 'herbs', name: 'Кинза и зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'avocado-toast-egg',
    name: 'Тосты с авокадо и яйцом пашот',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 12,
    budgetTier: 'medium',
    calories: 440,
    servingsBase: 2,
    emoji: '🥑',
    accent: 'from-emerald-100 to-lime-50',
    description: 'Нежный крем из спелого авокадо с лимоном на поджаренном хлебе и яйца.',
    steps: [
      'Подсушите ломтики хлеба на сухой сковороде или в тостере.',
      'Разомните авокадо вилкой с солью, перцем и каплей лимонного сока.',
      'Сварите яйца в кипящей воде с уксусом 3–4 минуты или пожарьте глазунью.',
      'Выложите пюре на тосты, сверху — яйцо и кунжут.'
    ],
    ingredients: [
      { id: 'avocado', name: 'Авокадо Хаас', amountBase: 1.5, unit: 'шт', priceBaseUzs: 33000 },
      { id: 'eggs', name: 'Яйца куриные', amountBase: 2, unit: 'шт', priceBaseUzs: 3600 },
      { id: 'bread', name: 'Хлеб тостовый', amountBase: 4, unit: 'ломт', priceBaseUzs: 5000 },
      { id: 'lemon', name: 'Лимон', amountBase: 0.25, unit: 'шт', priceBaseUzs: 1500 }
    ]
  },
  {
    id: 'creamy-chicken-pasta',
    name: 'Сливочная паста с курицей и грибами',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 30,
    budgetTier: 'medium',
    calories: 620,
    servingsBase: 2,
    emoji: '🍝',
    accent: 'from-yellow-100 to-amber-50',
    description: 'Классический сытный обед: аль-денте паста, сочное филе и бархатный соус.',
    steps: [
      'Отварите пасту в подсоленной воде до состояния al dente.',
      'Обжарьте кусочки куриного филе до золотистой корочки, добавьте шампиньоны.',
      'Влейте сливки, добавьте чеснок и тёртый сыр, прогрейте 3 минуты.',
      'Соедините пасту с соусом и перемешайте.'
    ],
    ingredients: [
      { id: 'pasta', name: 'Паста (пенне/феттучине)', amountBase: 220, unit: 'г', priceBaseUzs: 9500 },
      { id: 'chicken', name: 'Куриное филе', amountBase: 350, unit: 'г', priceBaseUzs: 19500 },
      { id: 'mushrooms', name: 'Шампиньоны', amountBase: 200, unit: 'г', priceBaseUzs: 12000 },
      { id: 'cream', name: 'Сливки 20%', amountBase: 200, unit: 'мл', priceBaseUzs: 14000 },
      { id: 'cheese', name: 'Сыр твёрдый', amountBase: 60, unit: 'г', priceBaseUzs: 9000 }
    ]
  },
  {
    id: 'buckwheat-beef-bowl',
    name: 'Гречка с говядиной и овощами',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 45,
    budgetTier: 'medium',
    calories: 590,
    servingsBase: 2,
    emoji: '🥩',
    accent: 'from-stone-200 to-amber-50',
    description: 'Домашний сбалансированный боул с мягкой говядиной, морковью и рассыпчатой гречкой.',
    steps: [
      'Промойте гречку и сварите в соотношении 1:2 до готовности.',
      'Нарежьте говядину полосками и обжарьте на сильном огне.',
      'Добавьте лук и морковь, тушите под крышкой 25–30 минут до мягкости.',
      'Подавайте гречку с мясом и свежим огурцом.'
    ],
    ingredients: [
      { id: 'buckwheat', name: 'Гречка ядрица', amountBase: 200, unit: 'г', priceBaseUzs: 6000 },
      { id: 'beef', name: 'Говядина мякоть', amountBase: 300, unit: 'г', priceBaseUzs: 33000 },
      { id: 'carrot', name: 'Морковь', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'cucumber', name: 'Огурцы свежие', amountBase: 150, unit: 'г', priceBaseUzs: 5500 }
    ]
  },
  {
    id: 'garlic-butter-shrimp-rice',
    name: 'Рис с креветками в чесночном масле',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 25,
    budgetTier: 'premium',
    calories: 540,
    servingsBase: 2,
    emoji: '🍤',
    accent: 'from-rose-100 to-orange-50',
    description: 'Быстрый ресторанный ужин с ароматным рисом басмати, креветками и лаймом.',
    steps: [
      'Отварите рис до готовности и сохраните тёплым.',
      'Растопите сливочное масло с измельчённым чесноком.',
      'Обжарьте очищенные креветки по 2 минуты с каждой стороны.',
      'Выложите на рис, сбрызните лимоном и посыпьте зеленью.'
    ],
    ingredients: [
      { id: 'shrimp', name: 'Креветки очищенные', amountBase: 300, unit: 'г', priceBaseUzs: 54000 },
      { id: 'rice', name: 'Рис басмати', amountBase: 200, unit: 'г', priceBaseUzs: 8500 },
      { id: 'butter', name: 'Масло сливочное', amountBase: 50, unit: 'г', priceBaseUzs: 7500 },
      { id: 'lemon', name: 'Лимон', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 },
      { id: 'herbs', name: 'Петрушка / укроп', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'baked-salmon-potatoes',
    name: 'Запечённый лосось с картофелем и брокколи',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 45,
    budgetTier: 'premium',
    calories: 650,
    servingsBase: 2,
    emoji: '🐟',
    accent: 'from-sky-100 to-orange-50',
    description: 'Минимум возни на кухне: всё запекается на одном противне с травами.',
    steps: [
      'Нарежьте картофель дольками, смешайте с маслом и солью, отправьте в духовку на 20 минут.',
      'Добавьте соцветия брокколи и стейки лосося.',
      'Сбрызните лимоном и запекайте ещё 15–18 минут при 190°C.'
    ],
    ingredients: [
      { id: 'salmon', name: 'Филе лосося', amountBase: 350, unit: 'г', priceBaseUzs: 77000 },
      { id: 'potato', name: 'Картофель', amountBase: 350, unit: 'г', priceBaseUzs: 3500 },
      { id: 'broccoli', name: 'Брокколи', amountBase: 250, unit: 'г', priceBaseUzs: 11000 },
      { id: 'lemon', name: 'Лимон', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 }
    ]
  },
  {
    id: 'pilaf-express',
    name: 'Домашний плов в казане (лайт)',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 60,
    budgetTier: 'budget',
    calories: 710,
    servingsBase: 2,
    emoji: '🍲',
    accent: 'from-amber-200 to-yellow-50',
    description: 'Наваристый и сытный ужин с говядиной, жёлтой морковью, зирой и рисом девзира.',
    steps: [
      'Раскалите масло, обжарьте мясо до румяной корочки, добавьте лук.',
      'Всыпьте морковь соломкой, зиру и соль, слегка обжарьте.',
      'Залейте водой (зирвак), томите 20 минут, затем выложите рис и доведите до готовности.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина для плова', amountBase: 250, unit: 'г', priceBaseUzs: 27500 },
      { id: 'rice-devzira', name: 'Рис (девзира/лазер)', amountBase: 250, unit: 'г', priceBaseUzs: 11000 },
      { id: 'carrot', name: 'Морковь жёлтая/красная', amountBase: 300, unit: 'г', priceBaseUzs: 3000 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'oil', name: 'Масло растительное', amountBase: 100, unit: 'мл', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'quesadilla-cheese-chicken',
    name: 'Кесадилья с курицей и сыром',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 12,
    budgetTier: 'budget',
    calories: 460,
    servingsBase: 2,
    emoji: '🌮',
    accent: 'from-orange-100 to-amber-50',
    description: 'Хрустящая лепёшка с тягучим сыром, кукурузой и кусочками курицы за 10 минут.',
    steps: [
      'Смешайте тёртый сыр, кукурузу и мелко нарезанную отварную/обжаренную курицу.',
      'Выложите начинку на половину тортильи и сложите пополам.',
      'Обжарьте на сухой сковороде по 2–3 минуты с каждой стороны.'
    ],
    ingredients: [
      { id: 'tortilla', name: 'Тортилья / лаваш', amountBase: 2, unit: 'шт', priceBaseUzs: 7000 },
      { id: 'cheese', name: 'Сыр моцарелла/гауда', amountBase: 140, unit: 'г', priceBaseUzs: 21000 },
      { id: 'chicken', name: 'Куриное филе', amountBase: 180, unit: 'г', priceBaseUzs: 10000 },
      { id: 'corn', name: 'Кукуруза консервированная', amountBase: 100, unit: 'г', priceBaseUzs: 5000 }
    ]
  },
  {
    id: 'greek-yogurt-bowl',
    name: 'Боул с йогуртом, бананом и орехами',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 5,
    budgetTier: 'budget',
    calories: 320,
    servingsBase: 2,
    emoji: '🥣',
    accent: 'from-purple-100 to-pink-50',
    description: 'Лёгкий и быстрый перекус без готовки: густой йогурт, сладость банана и хруст орехов.',
    steps: [
      'Разложите греческий йогурт по мискам.',
      'Нарежьте банан кружочками, добавьте орехи и мёд по вкусу.'
    ],
    ingredients: [
      { id: 'yogurt', name: 'Йогурт натуральный', amountBase: 300, unit: 'г', priceBaseUzs: 13500 },
      { id: 'banana', name: 'Бананы', amountBase: 2, unit: 'шт', priceBaseUzs: 8000 },
      { id: 'nuts', name: 'Грецкие орехи / миндаль', amountBase: 50, unit: 'г', priceBaseUzs: 10000 }
    ]
  },
  {
    id: 'oatmeal-berries',
    name: 'Овсянка на молоке с мёдом и яблоком',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 10,
    budgetTier: 'budget',
    calories: 340,
    servingsBase: 2,
    emoji: '🍎',
    accent: 'from-rose-100 to-amber-50',
    description: 'Тёплый и уютный завтрак с карамелизированным яблоком, корицей и грецким орехом.',
    steps: [
      'Сварите овсяные хлопья на молоке в течение 5–7 минут на медленном огне.',
      'Нарежьте яблоко кубиками и слегка прогрейте с щепоткой корицы.',
      'Выложите яблоко поверх каши, полейте мёдом и посыпьте орехами.'
    ],
    ingredients: [
      { id: 'oats', name: 'Овсяные хлопья', amountBase: 120, unit: 'г', priceBaseUzs: 3000 },
      { id: 'milk', name: 'Молоко', amountBase: 400, unit: 'мл', priceBaseUzs: 5600 },
      { id: 'apple', name: 'Яблоки', amountBase: 2, unit: 'шт', priceBaseUzs: 6000 },
      { id: 'nuts', name: 'Грецкие орехи / миндаль', amountBase: 30, unit: 'г', priceBaseUzs: 6000 },
      { id: 'honey', name: 'Мёд', amountBase: 30, unit: 'г', priceBaseUzs: 4500 }
    ]
  },
  {
    id: 'syrniki-sour-cream',
    name: 'Сырники со сметаной',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 20,
    budgetTier: 'budget',
    calories: 410,
    servingsBase: 2,
    emoji: '🥞',
    accent: 'from-amber-100 to-yellow-50',
    description: 'Нежные творожные сырники с хрустящей золотистой корочкой и густой сметаной.',
    steps: [
      'Смешайте творог, яйцо, сахар и муку до однородной массы.',
      'Сформируйте аккуратные шайбочки и обваляйте в муке.',
      'Обжарьте на среднем огне по 3–4 минуты с каждой стороны под крышкой.',
      'Подавайте тёплыми со сметаной.'
    ],
    ingredients: [
      { id: 'cottage-cheese', name: 'Творог 9%', amountBase: 350, unit: 'г', priceBaseUzs: 16000 },
      { id: 'eggs', name: 'Яйца куриные', amountBase: 1, unit: 'шт', priceBaseUzs: 1800 },
      { id: 'flour', name: 'Мука пшеничная', amountBase: 60, unit: 'г', priceBaseUzs: 1000 },
      { id: 'sour-cream', name: 'Сметана 20%', amountBase: 100, unit: 'г', priceBaseUzs: 6500 }
    ]
  },
  {
    id: 'lagman-express',
    name: 'Жареный лагман по-домашнему',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 35,
    budgetTier: 'medium',
    calories: 640,
    servingsBase: 2,
    emoji: '🍜',
    accent: 'from-orange-100 to-red-50',
    description: 'Ароматная лапша с сочной говядиной, болгарским перцем, сельдереем и томатами.',
    steps: [
      'Обжарьте нарезанную говядину на сильном огне с луком и чесноком.',
      'Добавьте болгарский перец, помидоры и томатную пасту, тушите 10 минут.',
      'Отварите лапшу для лагмана и смешайте её с горячей поджаркой.',
      'Украсьте свежей кинзой перед подачей.'
    ],
    ingredients: [
      { id: 'lagman-noodles', name: 'Лапша для лагмана', amountBase: 300, unit: 'г', priceBaseUzs: 9000 },
      { id: 'beef', name: 'Говядина мякоть', amountBase: 250, unit: 'г', priceBaseUzs: 27500 },
      { id: 'pepper', name: 'Перец болгарский', amountBase: 200, unit: 'г', priceBaseUzs: 7500 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 250, unit: 'г', priceBaseUzs: 6500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'herbs', name: 'Кинза и зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'lentil-cream-soup',
    name: 'Крем-суп из красной чечевицы',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 25,
    budgetTier: 'budget',
    calories: 390,
    servingsBase: 2,
    emoji: '🥣',
    accent: 'from-amber-200 to-orange-50',
    description: 'Сытный, бархатистый турецкий суп-пюре с морковью, лимоном и хрустящими сухариками.',
    steps: [
      'Обжарьте лук и морковь в кастрюле с небольшим количеством масла.',
      'Добавьте промытую красную чечевицу и залейте водой (около 800 мл).',
      'Варите 15–20 минут до мягкости, затем пюрируйте блендером.',
      'Подавайте с долькой лимона и подсушенным хлебом.'
    ],
    ingredients: [
      { id: 'lentils', name: 'Чечевица красная', amountBase: 200, unit: 'г', priceBaseUzs: 7500 },
      { id: 'carrot', name: 'Морковь', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'lemon', name: 'Лимон', amountBase: 0.25, unit: 'шт', priceBaseUzs: 1500 },
      { id: 'bread', name: 'Хлеб / лепёшка', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 }
    ]
  },
  {
    id: 'teriyaki-chicken-rice',
    name: 'Курица терияки с рисом и кунжутом',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 25,
    budgetTier: 'budget',
    calories: 560,
    servingsBase: 2,
    emoji: '🍗',
    accent: 'from-amber-100 to-stone-100',
    description: 'Сочное куриное филе в сладковато-солёном соусе с рассыпчатым рисом и зелёным луком.',
    steps: [
      'Отварите рис до готовности.',
      'Нарежьте куриное филе кубиками и обжарьте до румяности.',
      'Влейте соус терияки и прогрейте 3–4 минуты до карамелизации.',
      'Подавайте на рисе, посыпав кунжутом и зеленью.'
    ],
    ingredients: [
      { id: 'chicken', name: 'Куриное филе', amountBase: 350, unit: 'г', priceBaseUzs: 19500 },
      { id: 'rice', name: 'Рис басмати', amountBase: 200, unit: 'г', priceBaseUzs: 8500 },
      { id: 'teriyaki-sauce', name: 'Соус терияки', amountBase: 80, unit: 'мл', priceBaseUzs: 9000 },
      { id: 'sesame', name: 'Кунжут', amountBase: 15, unit: 'г', priceBaseUzs: 2000 }
    ]
  },
  {
    id: 'caesar-salad',
    name: 'Салат Цезарь с курицей',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 15,
    budgetTier: 'medium',
    calories: 430,
    servingsBase: 2,
    emoji: '🥗',
    accent: 'from-emerald-100 to-green-50',
    description: 'Хрустящие листья салата, тёплая курица, помидоры черри, сухарики и тёртый сыр.',
    steps: [
      'Обжарьте куриное филе со специями и нарежьте ломтиками.',
      'Порвите листья салата руками и выложите на тарелку.',
      'Добавьте половинки помидоров черри, сухарики и курицу.',
      'Полейте соусом и щедро посыпьте тёртым сыром.'
    ],
    ingredients: [
      { id: 'chicken', name: 'Куриное филе', amountBase: 220, unit: 'г', priceBaseUzs: 12000 },
      { id: 'lettuce', name: 'Салат Айсберг / Ромэн', amountBase: 200, unit: 'г', priceBaseUzs: 9000 },
      { id: 'tomatoes', name: 'Помидоры черри', amountBase: 150, unit: 'г', priceBaseUzs: 7500 },
      { id: 'cheese', name: 'Сыр твёрдый', amountBase: 50, unit: 'г', priceBaseUzs: 7500 },
      { id: 'bread', name: 'Хлеб для сухариков', amountBase: 2, unit: 'ломт', priceBaseUzs: 2500 }
    ]
  },
  // === ДОПОЛНИТЕЛЬНЫЕ ЗАВТРАКИ (+6, итого 10) ===
  {
    id: 'omelette-cheese-spinach',
    name: 'Пышный омлет с сыром и шпинатом',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 10,
    budgetTier: 'budget',
    calories: 360,
    servingsBase: 2,
    emoji: '🥚',
    accent: 'from-yellow-100 to-green-50',
    description: 'Нежный воздушный омлет с расплавленным сыром и свежим шпинатом.',
    steps: [
      'Взбейте яйца с молоком, солью и перцем.',
      'Слегка припустите шпинат на сковороде со сливочным маслом.',
      'Влейте яичную смесь, посыпьте тёртым сыром и готовьте под крышкой 5 минут.'
    ],
    ingredients: [
      { id: 'eggs', name: 'Яйца куриные', amountBase: 4, unit: 'шт', priceBaseUzs: 7200 },
      { id: 'milk', name: 'Молоко', amountBase: 80, unit: 'мл', priceBaseUzs: 1200 },
      { id: 'cheese', name: 'Сыр твёрдый', amountBase: 50, unit: 'г', priceBaseUzs: 7500 },
      { id: 'spinach', name: 'Шпинат свежий', amountBase: 70, unit: 'г', priceBaseUzs: 4000 }
    ]
  },
  {
    id: 'blini-condensed-milk',
    name: 'Тонкие блинчики со сгущёнкой',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 25,
    budgetTier: 'budget',
    calories: 480,
    servingsBase: 2,
    emoji: '🥞',
    accent: 'from-amber-100 to-orange-50',
    description: 'Ажурные домашние блинчики на молоке с классической сгущёнкой.',
    steps: [
      'Смешайте яйца, сахар, соль, молоко и муку до гладкого теста без комочков.',
      'Добавьте ложку растительного масла и дайте тесту постоять 10 минут.',
      'Выпекайте тонкие блинчики на разогретой сковороде по 1 минуте с каждой стороны.'
    ],
    ingredients: [
      { id: 'milk', name: 'Молоко', amountBase: 400, unit: 'мл', priceBaseUzs: 5600 },
      { id: 'flour', name: 'Мука пшеничная', amountBase: 160, unit: 'г', priceBaseUzs: 2000 },
      { id: 'eggs', name: 'Яйца куриные', amountBase: 2, unit: 'шт', priceBaseUzs: 3600 },
      { id: 'condensed-milk', name: 'Сгущённое молоко', amountBase: 100, unit: 'г', priceBaseUzs: 8000 }
    ]
  },
  {
    id: 'rice-porridge-pumpkin',
    name: 'Рисовая каша с тыквой и маслом',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 30,
    budgetTier: 'budget',
    calories: 350,
    servingsBase: 2,
    emoji: '🎃',
    accent: 'from-orange-100 to-amber-50',
    description: 'Сладкая молочная рисовая каша с мягкими кусочками ароматной тыквы.',
    steps: [
      'Нарежьте тыкву мелкими кубиками и отварите в воде 10 минут.',
      'Добавьте промытый рис, залейте молоком и варите 15–20 минут на слабом огне.',
      'Заправьте сливочным маслом и щепоткой сахара.'
    ],
    ingredients: [
      { id: 'rice', name: 'Рис круглозёрный', amountBase: 120, unit: 'г', priceBaseUzs: 4500 },
      { id: 'pumpkin', name: 'Тыква', amountBase: 200, unit: 'г', priceBaseUzs: 3000 },
      { id: 'milk', name: 'Молоко', amountBase: 400, unit: 'мл', priceBaseUzs: 5600 },
      { id: 'butter', name: 'Масло сливочное', amountBase: 30, unit: 'г', priceBaseUzs: 4500 }
    ]
  },
  {
    id: 'banana-pancakes',
    name: 'Банановые панкейки на завтрак',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 15,
    budgetTier: 'budget',
    calories: 420,
    servingsBase: 2,
    emoji: '🍌',
    accent: 'from-yellow-100 to-amber-50',
    description: 'Пышные американские оладьи с ароматом спелого банана и мёдом.',
    steps: [
      'Разомните банан вилкой в пюре, добавьте яйцо, молоко и муку с разрыхлителем.',
      'Выпекайте небольшие панкейки на сухой сковороде до пузырьков и переверните.',
      'Подавайте стопкой, полив мёдом.'
    ],
    ingredients: [
      { id: 'banana', name: 'Бананы', amountBase: 2, unit: 'шт', priceBaseUzs: 8000 },
      { id: 'eggs', name: 'Яйца куриные', amountBase: 2, unit: 'шт', priceBaseUzs: 3600 },
      { id: 'flour', name: 'Мука пшеничная', amountBase: 120, unit: 'г', priceBaseUzs: 1800 },
      { id: 'milk', name: 'Молоко', amountBase: 120, unit: 'мл', priceBaseUzs: 1800 },
      { id: 'honey', name: 'Мёд', amountBase: 30, unit: 'г', priceBaseUzs: 4500 }
    ]
  },
  {
    id: 'scrambled-salmon-toast',
    name: 'Скрэмбл со слабосолёным лососем',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 10,
    budgetTier: 'premium',
    calories: 490,
    servingsBase: 2,
    emoji: '🥐',
    accent: 'from-rose-100 to-orange-50',
    description: 'Кремовый скрэмбл на сливочном масле с творожным сыром и ломтиками лосося.',
    steps: [
      'Поджарьте ломтики хлеба и намажьте творожным сыром.',
      'Приготовьте нежный скрэмбл из яиц на сливочном масле на медленном огне.',
      'Выложите яйца на тосты, сверху добавьте ломтики лосося и зелень.'
    ],
    ingredients: [
      { id: 'eggs', name: 'Яйца куриные', amountBase: 4, unit: 'шт', priceBaseUzs: 7200 },
      { id: 'salmon-salted', name: 'Лосось с/с', amountBase: 120, unit: 'г', priceBaseUzs: 32000 },
      { id: 'cream-cheese', name: 'Творожный сыр', amountBase: 80, unit: 'г', priceBaseUzs: 12000 },
      { id: 'bread', name: 'Хлеб тостовый', amountBase: 4, unit: 'ломт', priceBaseUzs: 5000 }
    ]
  },
  {
    id: 'french-toast-cinnamon',
    name: 'Французские тосты с корицей',
    mealType: 'breakfast',
    mealLabel: 'Завтрак',
    timeMinutes: 12,
    budgetTier: 'budget',
    calories: 410,
    servingsBase: 2,
    emoji: '🍞',
    accent: 'from-amber-100 to-stone-100',
    description: 'Золотистые ломтики хлеба, пропитанные молочно-яичной смесью с корицей.',
    steps: [
      'Взбейте яйцо с молоком, сахаром и щепоткой корицы.',
      'Окуните ломтики хлеба в смесь на несколько секунд.',
      'Обжарьте на сливочном масле по 2 минуты с каждой стороны до золотистой корочки.'
    ],
    ingredients: [
      { id: 'bread', name: 'Хлеб тостовый / батон', amountBase: 6, unit: 'ломт', priceBaseUzs: 6000 },
      { id: 'eggs', name: 'Яйца куриные', amountBase: 2, unit: 'шт', priceBaseUzs: 3600 },
      { id: 'milk', name: 'Молоко', amountBase: 150, unit: 'мл', priceBaseUzs: 2200 },
      { id: 'butter', name: 'Масло сливочное', amountBase: 30, unit: 'г', priceBaseUzs: 4500 }
    ]
  },
  // === ДОПОЛНИТЕЛЬНЫЕ ОБЕДЫ (+6, итого 10) ===
  {
    id: 'mastava-soup',
    name: 'Мастава с говядиной и рисом',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 45,
    budgetTier: 'medium',
    calories: 480,
    servingsBase: 2,
    emoji: '🍲',
    accent: 'from-orange-100 to-amber-50',
    description: 'Наваристый узбекский рисовый суп с говядиной, овощами, зирой и катыком.',
    steps: [
      'Обжарьте кубики говядины с луком, морковью, перцем и томатами.',
      'Добавьте картофель, залейте водой и варите 20 минут.',
      'Всыпьте промытый рис и готовьте ещё 15 минут. Подавайте с катыком и зеленью.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина мякоть', amountBase: 250, unit: 'г', priceBaseUzs: 27500 },
      { id: 'rice', name: 'Рис круглозёрный', amountBase: 100, unit: 'г', priceBaseUzs: 3800 },
      { id: 'potato', name: 'Картофель', amountBase: 200, unit: 'г', priceBaseUzs: 2000 },
      { id: 'carrot', name: 'Морковь', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 150, unit: 'г', priceBaseUzs: 4000 },
      { id: 'herbs', name: 'Кинза и зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'borscht-classic',
    name: 'Классический борщ со сметаной',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 60,
    budgetTier: 'budget',
    calories: 420,
    servingsBase: 2,
    emoji: '🥣',
    accent: 'from-rose-100 to-red-50',
    description: 'Насыщенный рубиновый борщ со свёклой, капустой, говядиной и зеленью.',
    steps: [
      'Сварите лёгкий бульон из говядины, добавьте картофель и нашинкованную капусту.',
      'Спассеруйте лук, морковь и тёртую свёклу с ложкой томатной пасты.',
      'Соедините зажарку с бульоном, варите 15 минут и подавайте со сметаной.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина мякоть', amountBase: 250, unit: 'г', priceBaseUzs: 27500 },
      { id: 'beetroot', name: 'Свёкла', amountBase: 200, unit: 'г', priceBaseUzs: 2500 },
      { id: 'cabbage', name: 'Капуста белокочанная', amountBase: 250, unit: 'г', priceBaseUzs: 2500 },
      { id: 'potato', name: 'Картофель', amountBase: 200, unit: 'г', priceBaseUzs: 2000 },
      { id: 'sour-cream', name: 'Сметана 20%', amountBase: 80, unit: 'г', priceBaseUzs: 5200 }
    ]
  },
  {
    id: 'chicken-noodle-soup',
    name: 'Куриный суп с лапшой и зеленью',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 30,
    budgetTier: 'budget',
    calories: 320,
    servingsBase: 2,
    emoji: '🍜',
    accent: 'from-yellow-100 to-amber-50',
    description: 'Лёгкий и согревающий домашний бульон с мягкой курицей, морковью и лапшой.',
    steps: [
      'Отварите куриное филе в воде 20 минут, снимите пену и нарежьте мясо.',
      'Добавьте тёртую морковь, лук и картофель, варите 10 минут.',
      'Всыпьте лапшу и готовьте ещё 5–7 минут, перед подачей добавьте укроп.'
    ],
    ingredients: [
      { id: 'chicken', name: 'Куриное филе', amountBase: 250, unit: 'г', priceBaseUzs: 14000 },
      { id: 'noodles', name: 'Лапша яичная', amountBase: 100, unit: 'г', priceBaseUzs: 4500 },
      { id: 'carrot', name: 'Морковь', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'potato', name: 'Картофель', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'herbs', name: 'Укроп и зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'manti-beef',
    name: 'Манты с говядиной и луком',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 55,
    budgetTier: 'medium',
    calories: 650,
    servingsBase: 2,
    emoji: '🥟',
    accent: 'from-stone-100 to-amber-50',
    description: 'Сочные манты на пару с тонким тестом, рубленой говядиной, луком и зирой.',
    steps: [
      'Замесите крутое пресное тесто и дайте ему отдохнуть 20 минут.',
      'Смешайте мелко нарезанную говядину, много лука, соль, перец и зиру.',
      'Слепите манты и готовьте в мантоварке на пару 40–45 минут.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина мякоть', amountBase: 300, unit: 'г', priceBaseUzs: 33000 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 300, unit: 'г', priceBaseUzs: 3000 },
      { id: 'flour', name: 'Мука пшеничная', amountBase: 250, unit: 'г', priceBaseUzs: 3200 },
      { id: 'butter', name: 'Масло сливочное', amountBase: 30, unit: 'г', priceBaseUzs: 4500 }
    ]
  },
  {
    id: 'shorpa-beef',
    name: 'Шурпа с говядиной и нутом',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 70,
    budgetTier: 'medium',
    calories: 520,
    servingsBase: 2,
    emoji: '🥘',
    accent: 'from-amber-100 to-orange-50',
    description: 'Прозрачный, очень ароматный суп с крупными овощами, нежным мясом и нутом.',
    steps: [
      'Поставьте вариться говядину вместе с заранее замоченным нутом.',
      'Через 30 минут добавьте крупно нарезанный картофель, морковь и лук.',
      'За 10 минут до готовности положите помидоры, перец и специи.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина на кости/мякоть', amountBase: 300, unit: 'г', priceBaseUzs: 33000 },
      { id: 'chickpeas', name: 'Нут (нохат)', amountBase: 80, unit: 'г', priceBaseUzs: 3500 },
      { id: 'potato', name: 'Картофель', amountBase: 250, unit: 'г', priceBaseUzs: 2500 },
      { id: 'carrot', name: 'Морковь', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'pepper', name: 'Перец болгарский', amountBase: 100, unit: 'г', priceBaseUzs: 3800 }
    ]
  },
  {
    id: 'spaghetti-bolognese',
    name: 'Спагетти болоньезе с фаршем',
    mealType: 'lunch',
    mealLabel: 'Обед',
    timeMinutes: 30,
    budgetTier: 'medium',
    calories: 630,
    servingsBase: 2,
    emoji: '🍝',
    accent: 'from-red-100 to-orange-50',
    description: 'Сытная итальянская классика с томатно-мясным соусом и тёртым сыром.',
    steps: [
      'Обжарьте лук и чеснок, добавьте говяжий фарш и готовьте до рассыпчатости.',
      'Влейте протёртые томаты, добавьте специи и тушите 15 минут.',
      'Отварите спагетти, выложите сверху соус и посыпьте тёртым сыром.'
    ],
    ingredients: [
      { id: 'pasta', name: 'Спагетти', amountBase: 220, unit: 'г', priceBaseUzs: 9500 },
      { id: 'minced-beef', name: 'Фарш говяжий', amountBase: 250, unit: 'г', priceBaseUzs: 26000 },
      { id: 'tomatoes', name: 'Помидоры / пассата', amountBase: 250, unit: 'г', priceBaseUzs: 6500 },
      { id: 'cheese', name: 'Сыр твёрдый', amountBase: 50, unit: 'г', priceBaseUzs: 7500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 }
    ]
  },
  // === ДОПОЛНИТЕЛЬНЫЕ УЖИНЫ (+6, итого 10) ===
  {
    id: 'chicken-cutlets-mash',
    name: 'Куриные котлеты с пюре',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 35,
    budgetTier: 'budget',
    calories: 580,
    servingsBase: 2,
    emoji: '🥔',
    accent: 'from-amber-100 to-yellow-50',
    description: 'Сочные домашние котлеты из куриного фарша и нежное картофельное пюре.',
    steps: [
      'Смешайте куриный фарш, тёртый лук, яйцо и специи, сформируйте котлеты.',
      'Обжарьте котлеты по 5 минут с каждой стороны до готовности.',
      'Отварите картофель и разомните его со сливочным маслом и тёплым молоком.'
    ],
    ingredients: [
      { id: 'chicken-mince', name: 'Фарш куриный', amountBase: 350, unit: 'г', priceBaseUzs: 18500 },
      { id: 'potato', name: 'Картофель', amountBase: 450, unit: 'г', priceBaseUzs: 4500 },
      { id: 'butter', name: 'Масло сливочное', amountBase: 40, unit: 'г', priceBaseUzs: 6000 },
      { id: 'milk', name: 'Молоко', amountBase: 100, unit: 'мл', priceBaseUzs: 1500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 }
    ]
  },
  {
    id: 'beef-stroganoff',
    name: 'Бефстроганов в сметанном соусе',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 35,
    budgetTier: 'medium',
    calories: 610,
    servingsBase: 2,
    emoji: '🥩',
    accent: 'from-stone-200 to-amber-50',
    description: 'Нежные полоски говядины в сливочно-сметанном соусе с рисом или пюре.',
    steps: [
      'Нарежьте говядину тонкими полосками и быстро обжарьте на сильном огне.',
      'Добавьте лук, ложку муки и сметану, немного воды.',
      'Тушите под крышкой 15–20 минут до мягкости мяса.'
    ],
    ingredients: [
      { id: 'beef', name: 'Говядина мякоть', amountBase: 350, unit: 'г', priceBaseUzs: 38500 },
      { id: 'sour-cream', name: 'Сметана 20%', amountBase: 150, unit: 'г', priceBaseUzs: 9500 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 120, unit: 'г', priceBaseUzs: 1200 },
      { id: 'rice', name: 'Рис басмати', amountBase: 180, unit: 'г', priceBaseUzs: 7500 }
    ]
  },
  {
    id: 'baked-chicken-potatoes',
    name: 'Запечённая курица с картофелем',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 50,
    budgetTier: 'budget',
    calories: 590,
    servingsBase: 2,
    emoji: '🍗',
    accent: 'from-orange-100 to-amber-50',
    description: 'Ароматная курица с чесноком, паприкой и румяными картофельными дольками.',
    steps: [
      'Замаринуйте кусочки курицы с паприкой, чесноком, солью и маслом.',
      'Выложите в форму вместе с дольками картофеля.',
      'Запекайте при 190°C около 40–45 минут до золотистой корочки.'
    ],
    ingredients: [
      { id: 'chicken-legs', name: 'Куриные окорочка / голени', amountBase: 450, unit: 'г', priceBaseUzs: 18000 },
      { id: 'potato', name: 'Картофель', amountBase: 450, unit: 'г', priceBaseUzs: 4500 },
      { id: 'oil', name: 'Масло растительное', amountBase: 50, unit: 'мл', priceBaseUzs: 1500 },
      { id: 'herbs', name: 'Зелень свежая', amountBase: 30, unit: 'г', priceBaseUzs: 2500 }
    ]
  },
  {
    id: 'wok-noodles-chicken',
    name: 'Вок-лапша с курицей и овощами',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 20,
    budgetTier: 'medium',
    calories: 550,
    servingsBase: 2,
    emoji: '🥢',
    accent: 'from-emerald-100 to-amber-50',
    description: 'Яркая азиатская лапша удон с хрустящими овощами, курицей и соевым соусом.',
    steps: [
      'Отварите лапшу удон до готовности.',
      'Обжарьте на сильном огне кусочки курицы, затем добавьте морковь и болгарский перец.',
      'Выложите лапшу, полейте соевым соусом и прогрейте 2 минуты.'
    ],
    ingredients: [
      { id: 'udon', name: 'Лапша удон', amountBase: 200, unit: 'г', priceBaseUzs: 11000 },
      { id: 'chicken', name: 'Куриное филе', amountBase: 250, unit: 'г', priceBaseUzs: 14000 },
      { id: 'pepper', name: 'Перец болгарский', amountBase: 150, unit: 'г', priceBaseUzs: 5500 },
      { id: 'carrot', name: 'Морковь', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'soy-sauce', name: 'Соевый соус', amountBase: 50, unit: 'мл', priceBaseUzs: 3500 }
    ]
  },
  {
    id: 'stuffed-peppers',
    name: 'Фаршированные перцы с мясом и рисом',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 55,
    budgetTier: 'medium',
    calories: 510,
    servingsBase: 2,
    emoji: '🫑',
    accent: 'from-green-100 to-amber-50',
    description: 'Сочные болгарские перцы с начинкой из фарша и риса в томатном соусе.',
    steps: [
      'Очистите перцы от семян. Смешайте фарш с полуготовым рисом, луком и специями.',
      'Нафаршируйте перцы и плотно уложите их в кастрюлю.',
      'Залейте водой с томатной пастой и тушите под крышкой 40 минут.'
    ],
    ingredients: [
      { id: 'pepper', name: 'Перец болгарский', amountBase: 400, unit: 'г', priceBaseUzs: 15000 },
      { id: 'minced-beef', name: 'Фарш говяжий', amountBase: 250, unit: 'г', priceBaseUzs: 26000 },
      { id: 'rice', name: 'Рис круглозёрный', amountBase: 100, unit: 'г', priceBaseUzs: 3800 },
      { id: 'tomatoes', name: 'Помидоры / соус', amountBase: 200, unit: 'г', priceBaseUzs: 5000 }
    ]
  },
  {
    id: 'fried-fish-rice',
    name: 'Жареное филе судака с рисом',
    mealType: 'dinner',
    mealLabel: 'Ужин',
    timeMinutes: 25,
    budgetTier: 'medium',
    calories: 470,
    servingsBase: 2,
    emoji: '🐟',
    accent: 'from-sky-100 to-lime-50',
    description: 'Хрустящее снаружи и нежное внутри филе рыбы с лимоном и рассыпчатым рисом.',
    steps: [
      'Обваляйте кусочки филе судака в муке с солью и перцем.',
      'Обжарьте на сковороде по 3–4 минуты с каждой стороны до румяной корочки.',
      'Подавайте с отварным рисом и долькой лимона.'
    ],
    ingredients: [
      { id: 'pike-perch', name: 'Филе судака', amountBase: 350, unit: 'г', priceBaseUzs: 35000 },
      { id: 'rice', name: 'Рис басмати', amountBase: 200, unit: 'г', priceBaseUzs: 8500 },
      { id: 'lemon', name: 'Лимон', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 },
      { id: 'flour', name: 'Мука пшеничная', amountBase: 50, unit: 'г', priceBaseUzs: 800 }
    ]
  },
  // === ДОПОЛНИТЕЛЬНЫЕ ПЕРЕКУСЫ (+7, итого 10) ===
  {
    id: 'shawarma-homemade',
    name: 'Домашняя шаурма с курицей',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 15,
    budgetTier: 'budget',
    calories: 520,
    servingsBase: 2,
    emoji: '🌯',
    accent: 'from-orange-100 to-amber-50',
    description: 'Хрустящий лаваш с обжаренной курицей, свежими овощами и чесночным соусом.',
    steps: [
      'Нарежьте куриное филе и обжарьте со специями.',
      'Смажьте лаваш соусом из сметаны с чесноком, выложите капусту, огурцы, помидоры и курицу.',
      'Сверните плотным рулетом и поджарьте на сухой сковороде по 2 минуты.'
    ],
    ingredients: [
      { id: 'lavash', name: 'Лаваш тонкий', amountBase: 2, unit: 'шт', priceBaseUzs: 6000 },
      { id: 'chicken', name: 'Куриное филе', amountBase: 220, unit: 'г', priceBaseUzs: 12000 },
      { id: 'cucumber', name: 'Огурцы свежие', amountBase: 120, unit: 'г', priceBaseUzs: 4500 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 120, unit: 'г', priceBaseUzs: 3500 },
      { id: 'sour-cream', name: 'Сметана 20%', amountBase: 80, unit: 'г', priceBaseUzs: 5200 }
    ]
  },
  {
    id: 'bruschetta-tomato',
    name: 'Брускетта с томатами и базиликом',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 10,
    budgetTier: 'budget',
    calories: 290,
    servingsBase: 2,
    emoji: '🍅',
    accent: 'from-red-100 to-amber-50',
    description: 'Хрустящий багет с ароматными томатами, чесноком, зеленью и оливковым маслом.',
    steps: [
      'Подсушите ломтики багета на сковороде и слегка натрите зубчиком чеснока.',
      'Нарежьте помидоры мелкими кубиками, смешайте с зеленью и маслом.',
      'Выложите томатную смесь на тёплый хлеб и сразу подавайте.'
    ],
    ingredients: [
      { id: 'baguette', name: 'Багет / чиабатта', amountBase: 1, unit: 'шт', priceBaseUzs: 7000 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 250, unit: 'г', priceBaseUzs: 6500 },
      { id: 'herbs', name: 'Базилик / зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 },
      { id: 'oil', name: 'Масло оливковое', amountBase: 30, unit: 'мл', priceBaseUzs: 4000 }
    ]
  },
  {
    id: 'greek-salad',
    name: 'Греческий салат с фетой',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 10,
    budgetTier: 'medium',
    calories: 310,
    servingsBase: 2,
    emoji: '🥗',
    accent: 'from-emerald-100 to-lime-50',
    description: 'Свежие огурцы, помидоры, сладкий перец, маслины и солоноватый сыр фета.',
    steps: [
      'Крупно нарежьте огурцы, помидоры, болгарский перец и красный лук.',
      'Добавьте маслины и кубики сыра фета.',
      'Заправьте маслом с орегано и каплей лимонного сока.'
    ],
    ingredients: [
      { id: 'feta', name: 'Сыр фета / брынза', amountBase: 120, unit: 'г', priceBaseUzs: 14000 },
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 200, unit: 'г', priceBaseUzs: 5000 },
      { id: 'cucumber', name: 'Огурцы свежие', amountBase: 200, unit: 'г', priceBaseUzs: 7200 },
      { id: 'pepper', name: 'Перец болгарский', amountBase: 120, unit: 'г', priceBaseUzs: 4500 },
      { id: 'olives', name: 'Маслины без косточки', amountBase: 60, unit: 'г', priceBaseUzs: 6500 }
    ]
  },
  {
    id: 'club-sandwich',
    name: 'Горячий клаб-сэндвич с сыром',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 12,
    budgetTier: 'budget',
    calories: 470,
    servingsBase: 2,
    emoji: '🥪',
    accent: 'from-amber-100 to-yellow-50',
    description: 'Многослойный тост с курицей, расплавленным сыром, свежим огурцом и листом салата.',
    steps: [
      'Подрумяньте ломтики тостового хлеба на сковороде.',
      'Соберите сэндвич: хлеб, лист салата, ломтики курицы, сыр, помидор и второй ломтик хлеба.',
      'Разрежьте по диагонали и подавайте.'
    ],
    ingredients: [
      { id: 'bread', name: 'Хлеб тостовый', amountBase: 4, unit: 'ломт', priceBaseUzs: 5000 },
      { id: 'chicken', name: 'Куриное филе', amountBase: 150, unit: 'г', priceBaseUzs: 8500 },
      { id: 'cheese', name: 'Сыр твёрдый', amountBase: 60, unit: 'г', priceBaseUzs: 9000 },
      { id: 'lettuce', name: 'Листья салата', amountBase: 60, unit: 'г', priceBaseUzs: 3000 }
    ]
  },
  {
    id: 'hummus-veggies',
    name: 'Хумус с морковью и лепёшкой',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 8,
    budgetTier: 'medium',
    calories: 340,
    servingsBase: 2,
    emoji: '🥕',
    accent: 'from-orange-100 to-stone-100',
    description: 'Нежная нутовая закуска с хрустящими овощными палочками и тёплой лепёшкой.',
    steps: [
      'Выложите хумус на тарелку, сделайте ложкой углубление и сбрызните маслом.',
      'Нарежьте морковь и огурцы аккуратными палочками.',
      'Подавайте с тёплой лепёшкой или тостами.'
    ],
    ingredients: [
      { id: 'hummus', name: 'Хумус готовый', amountBase: 180, unit: 'г', priceBaseUzs: 18000 },
      { id: 'carrot', name: 'Морковь', amountBase: 150, unit: 'г', priceBaseUzs: 1500 },
      { id: 'cucumber', name: 'Огурцы свежие', amountBase: 150, unit: 'г', priceBaseUzs: 5500 },
      { id: 'bread', name: 'Хлеб / лепёшка', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 }
    ]
  },
  {
    id: 'smoothie-banana-berry',
    name: 'Смузи с бананом и ягодами',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 5,
    budgetTier: 'budget',
    calories: 260,
    servingsBase: 2,
    emoji: '🥤',
    accent: 'from-purple-100 to-pink-50',
    description: 'Освежающий густой смузи на молоке или йогурте со спелым бананом и ягодами.',
    steps: [
      'Сложите в блендер нарезанный банан, ягоды и молоко или йогурт.',
      'Взбивайте 1 минуту до однородной воздушной текстуры.',
      'Разлейте по стаканам и сразу подавайте.'
    ],
    ingredients: [
      { id: 'banana', name: 'Бананы', amountBase: 2, unit: 'шт', priceBaseUzs: 8000 },
      { id: 'berries', name: 'Ягоды (замороженные/свежие)', amountBase: 150, unit: 'г', priceBaseUzs: 12000 },
      { id: 'milk', name: 'Молоко', amountBase: 300, unit: 'мл', priceBaseUzs: 4200 }
    ]
  },
  {
    id: 'achichuk-salad',
    name: 'Салат Ачичук с лепёшкой',
    mealType: 'snack',
    mealLabel: 'Перекус',
    timeMinutes: 7,
    budgetTier: 'budget',
    calories: 210,
    servingsBase: 2,
    emoji: '🧅',
    accent: 'from-rose-100 to-amber-50',
    description: 'Классический узбекский салат из тонко нарезанных помидоров, лука и базилика.',
    steps: [
      'Тонко нарежьте спелые помидоры и полукольца лука.',
      'Добавьте свежий базилик (райхон) или зелень, посолите и поперчите.',
      'Подавайте сразу со свежей лепёшкой.'
    ],
    ingredients: [
      { id: 'tomatoes', name: 'Помидоры свежие', amountBase: 350, unit: 'г', priceBaseUzs: 8800 },
      { id: 'onion', name: 'Лук репчатый', amountBase: 100, unit: 'г', priceBaseUzs: 1000 },
      { id: 'herbs', name: 'Райхон / зелень', amountBase: 30, unit: 'г', priceBaseUzs: 2500 },
      { id: 'bread', name: 'Хлеб / лепёшка', amountBase: 0.5, unit: 'шт', priceBaseUzs: 3000 }
    ]
  }
];

const TIME_FILTERS = [
  { id: 'all', label: 'Любое время' },
  { id: '15', label: 'До 15 мин' },
  { id: '30', label: 'До 30 мин' },
  { id: '45+', label: '45+ мин' }
];

const BUDGET_FILTERS = [
  { id: 'all', label: 'Любой бюджет' },
  { id: 'budget', label: 'Эконом' },
  { id: 'medium', label: 'Средний' },
  { id: 'premium', label: 'Премиум' }
];

const MEAL_FILTERS = [
  { id: 'all', label: 'Все' },
  { id: 'breakfast', label: 'Завтрак' },
  { id: 'lunch', label: 'Обед' },
  { id: 'dinner', label: 'Ужин' },
  { id: 'snack', label: 'Перекус' }
];

// Форматирование цены
function formatPrice(priceUzs, currency) {
  if (currency === 'USD') {
    const usd = priceUzs / USD_RATE;
    return `$${usd.toFixed(2)}`;
  }
  return `${Math.round(priceUzs).toLocaleString('ru-RU')} сум`;
}

// Форматирование количества с учётом масштабирования порций
function formatAmount(amount) {
  const rounded = Math.round(amount * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export default function App() {
  // Загрузка сохранённого состояния из localStorage
  const savedState = useMemo(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  // Выбранные блюда: { [dishId]: servings (1..6) }
  const [selectedMeals, setSelectedMeals] = useState(
    savedState?.selectedMeals || { shakshuka: 2 }
  );

  // Пользовательские позиции в корзине: [{ id, name, amount, unit, priceUzs }]
  const [customItems, setCustomItems] = useState(savedState?.customItems || []);
  const [customName, setCustomName] = useState('');
  const [customPriceUzs, setCustomPriceUzs] = useState('');

  // Продукты, которые уже есть дома (отмечены галочкой)
  const [checkedIngredients, setCheckedIngredients] = useState(
    savedState?.checkedIngredients || {}
  );

  // Валюта ('UZS' | 'USD')
  const [currency, setCurrency] = useState(savedState?.currency || 'UZS');

  // Фильтры и поиск
  const [mealType, setMealType] = useState('all');
  const [timeFilter, setTimeFilter] = useState('all');
  const [budgetFilter, setBudgetFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Раскрытые карточки рецептов
  const [expandedDishId, setExpandedDishId] = useState(null);

  // Модальное окно «Рулетка дня»
  const [rouletteOpen, setRouletteOpen] = useState(false);
  const [rouletteDish, setRouletteDish] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);

  // Копирование/шаринг списка
  const [copied, setCopied] = useState(false);

  // Сохранение в localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ selectedMeals, checkedIngredients, customItems, currency })
      );
    } catch {
      // Игнорируем ошибки квоты хранилища
    }
  }, [selectedMeals, checkedIngredients, customItems, currency]);

  // Фильтрация блюд
  const filteredDishes = useMemo(() => {
    return DISHES.filter((dish) => {
      if (mealType !== 'all' && dish.mealType !== mealType) return false;
      if (budgetFilter !== 'all' && dish.budgetTier !== budgetFilter) return false;
      if (timeFilter === '15' && dish.timeMinutes > 15) return false;
      if (timeFilter === '30' && dish.timeMinutes > 30) return false;
      if (timeFilter === '45+' && dish.timeMinutes < 45) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = dish.name.toLowerCase().includes(q);
        const matchIng = dish.ingredients.some((i) => i.name.toLowerCase().includes(q));
        if (!matchName && !matchIng) return false;
      }
      return true;
    });
  }, [mealType, timeFilter, budgetFilter, searchQuery]);

  // Агрегированный список покупок по всем выбранным блюдам
  const shoppingList = useMemo(() => {
    const map = new Map();

    Object.entries(selectedMeals).forEach(([dishId, servings]) => {
      if (!servings || servings <= 0) return;
      const dish = DISHES.find((d) => d.id === dishId);
      if (!dish) return;

      const ratio = servings / dish.servingsBase;

      dish.ingredients.forEach((ing) => {
        const scaledAmount = ing.amountBase * ratio;
        const scaledPriceUzs = ing.priceBaseUzs * ratio;

        if (map.has(ing.id)) {
          const existing = map.get(ing.id);
          existing.amount += scaledAmount;
          existing.priceUzs += scaledPriceUzs;
          if (!existing.dishes.includes(dish.name)) {
            existing.dishes.push(dish.name);
          }
        } else {
          map.set(ing.id, {
            id: ing.id,
            name: ing.name,
            unit: ing.unit,
            amount: scaledAmount,
            priceUzs: scaledPriceUzs,
            dishes: [dish.name]
          });
        }
      });
    });

    return Array.from(map.values());
  }, [selectedMeals]);

  // Объединённый список корзины (рецепты + пользовательские позиции)
  const combinedBasket = useMemo(() => {
    const customMapped = customItems.map((c) => ({
      ...c,
      isCustom: true,
      dishes: ['Свой товар']
    }));
    return [...shoppingList, ...customMapped];
  }, [shoppingList, customItems]);

  // Итоговые суммы
  const totals = useMemo(() => {
    let totalUzs = 0;
    let inFridgeUzs = 0;
    let toBuyUzs = 0;
    let checkedCount = 0;

    combinedBasket.forEach((item) => {
      totalUzs += item.priceUzs;
      if (checkedIngredients[item.id]) {
        inFridgeUzs += item.priceUzs;
        checkedCount += 1;
      } else {
        toBuyUzs += item.priceUzs;
      }
    });

    return {
      totalUzs,
      inFridgeUzs,
      toBuyUzs,
      checkedCount,
      totalCount: combinedBasket.length
    };
  }, [combinedBasket, checkedIngredients]);

  // Переключение выбора блюда
  const toggleDishSelection = (dishId) => {
    setSelectedMeals((prev) => {
      const next = { ...prev };
      if (next[dishId]) {
        delete next[dishId];
      } else {
        next[dishId] = 2;
      }
      return next;
    });
  };

  // Изменение количества порций (1..6)
  const updateServings = (dishId, delta) => {
    setSelectedMeals((prev) => {
      const current = prev[dishId] || 2;
      const nextVal = Math.min(6, Math.max(1, current + delta));
      return { ...prev, [dishId]: nextVal };
    });
  };

  // Добавление своего товара в корзину
  const handleAddCustomItem = (e) => {
    e.preventDefault();
    const trimmedName = customName.trim();
    const numericPrice = Number(customPriceUzs);
    if (!trimmedName) return;

    const priceUzs = Number.isFinite(numericPrice) && numericPrice > 0
      ? (currency === 'USD' ? numericPrice * USD_RATE : numericPrice)
      : 8000;

    const newItem = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      amount: 1,
      unit: 'шт',
      priceUzs
    };

    setCustomItems((prev) => [newItem, ...prev]);
    setCustomName('');
    setCustomPriceUzs('');
  };

  const removeCustomItem = (id) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
    setCheckedIngredients((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // Отметка «уже есть дома»
  const toggleIngredientCheck = (ingId) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [ingId]: !prev[ingId]
    }));
  };

  // «Рулетка дня» в модальном окне
  const runRouletteSpin = () => {
    const pool = filteredDishes.length > 0 ? filteredDishes : DISHES;
    if (pool.length === 0 || isSpinning) return;

    setIsSpinning(true);
    let ticks = 0;
    const maxTicks = 12;

    const interval = setInterval(() => {
      const randomDish = pool[Math.floor(Math.random() * pool.length)];
      setRouletteDish(randomDish);
      ticks += 1;

      if (ticks >= maxTicks) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 95);
  };

  const handleSurpriseMe = () => {
    setRouletteOpen(true);
    runRouletteSpin();
  };

  // Копирование/шаринг списка покупок
  const handleCopyList = async () => {
    if (combinedBasket.length === 0) return;

    const lines = [
      '🛒 КухняДня — Список покупок',
      ...combinedBasket.map((item) => {
        const mark = checkedIngredients[item.id] ? '[✓ дома]' : '[ ]';
        return `${mark} ${item.name} — ${formatAmount(item.amount)} ${item.unit} (${formatPrice(item.priceUzs, currency)})`;
      }),
      '---',
      `К покупке: ${formatPrice(totals.toBuyUzs, currency)} (Полный рецепт: ${formatPrice(totals.totalUzs, currency)})`
    ];

    const text = lines.join('\n');
    try {
      if (navigator.share && window.innerWidth < 640) {
        await navigator.share({ title: 'КухняДня — Список покупок', text });
      } else {
        await navigator.clipboard.writeText(text);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  // Сброс фильтров
  const resetFilters = () => {
    setMealType('all');
    setTimeFilter('all');
    setBudgetFilter('all');
    setSearchQuery('');
  };

  // Очистка выбранных блюд и кастомных товаров
  const clearSelectedMeals = () => {
    setSelectedMeals({});
    setCustomItems([]);
    setCheckedIngredients({});
  };

  const selectedCount = Object.keys(selectedMeals).length;

  return (
    <div className="min-h-screen bg-[#F6F2EA] text-[#1E1B18] selection:bg-[#C85A32]/20 selection:text-[#1E1B18]">
      {/* Подключение редакционной типографики */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
        body { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; }
      `}</style>

      {/* Верхняя редакционная панель */}
      <header className="sticky top-0 z-30 border-b border-[#E3DACB] bg-[#F6F2EA]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3.5">
            <BrandMark />
            <div>
              <div className="flex items-baseline gap-2">
                <h1 className="font-editorial text-2xl leading-none font-bold tracking-tight text-[#1E1B18] sm:text-3xl">
                  КухняДня
                </h1>
                <span className="hidden rounded-full bg-[#3F6F58]/12 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#3F6F58] uppercase sm:inline-block">
                  Editorial
                </span>
              </div>
              <p className="mt-1 text-xs text-[#6A6158]">
                Умный выбор ужина и честный расчёт продуктов
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Переключатель валюты */}
            <div className="flex items-center rounded-xl border border-[#DDD3C3] bg-white p-1 shadow-2xs">
              <button
                type="button"
                onClick={() => setCurrency('UZS')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  currency === 'UZS'
                    ? 'bg-[#1E1B18] text-[#F6F2EA]'
                    : 'text-[#6A6158] hover:text-[#1E1B18]'
                }`}
              >
                UZS
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  currency === 'USD'
                    ? 'bg-[#1E1B18] text-[#F6F2EA]'
                    : 'text-[#6A6158] hover:text-[#1E1B18]'
                }`}
              >
                USD
              </button>
            </div>

            {/* Кнопка «Рулетка дня» */}
            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C85A32] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#B24D29] active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Рулетка дня</span>
            </button>
          </div>
        </div>
      </header>

      {/* Основной контейнер */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Блок быстрых фильтров */}
        <section className="mb-8 rounded-3xl border border-[#E3DACB] bg-white/95 p-5 shadow-[0_10px_30px_-18px_rgba(30,27,24,0.28)] sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-editorial text-2xl font-bold text-[#1E1B18]">
                Подборка блюд на сегодня
              </h2>
              <p className="text-sm text-[#6A6158]">
                Фильтруйте по времени, бюджету или откройте «Рулетку дня», чтобы снять усталость от выбора.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#8C827A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск блюда или продукта..."
                className="w-full rounded-xl border border-[#DDD3C3] bg-[#F6F2EA]/70 py-2 pr-3 pl-9 text-sm outline-none transition focus:border-[#C85A32] focus:bg-white"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {/* Тип приёма пищи */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6E655F] uppercase">
                <Utensils className="h-3.5 w-3.5" /> Приём пищи
              </span>
              <div className="flex flex-wrap gap-1.5">
                {MEAL_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setMealType(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      mealType === f.id
                        ? 'bg-[#1E1B18] text-[#F6F2EA]'
                        : 'bg-[#F3EDE3] text-[#4A433E] hover:bg-[#E7DFD2]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Время готовки */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6A6158] uppercase">
                <Clock className="h-3.5 w-3.5" /> Время готовки
              </span>
              <div className="flex flex-wrap gap-1.5">
                {TIME_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setTimeFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      timeFilter === f.id
                        ? 'bg-[#1E1B18] text-[#F6F2EA]'
                        : 'bg-[#F3EDE3] text-[#4A433E] hover:bg-[#E7DFD2]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Бюджет */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6A6158] uppercase">
                <Wallet className="h-3.5 w-3.5" /> Бюджет
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BUDGET_FILTERS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBudgetFilter(f.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      budgetFilter === f.id
                        ? 'bg-[#1E1B18] text-[#F6F2EA]'
                        : 'bg-[#F3EDE3] text-[#4A433E] hover:bg-[#E7DFD2]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Основная сетка: Карточки блюд (слева) + Список покупок (справа) */}
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Сетка блюд */}
          <section className="lg:col-span-7 xl:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-[#6A6158]">
                Найдено блюд: <span className="font-semibold text-[#1E1B18]">{filteredDishes.length}</span>
              </p>
              {(mealType !== 'all' || timeFilter !== 'all' || budgetFilter !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C85A32] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Сбросить фильтры
                </button>
              )}
            </div>

            {filteredDishes.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[#D8CEC0] bg-white p-10 text-center">
                <p className="font-editorial text-2xl font-bold">Подходящих блюд не нашлось</p>
                <p className="mt-1 text-sm text-[#6A6158]">
                  Попробуйте смягчить фильтры или запустите «Рулетку дня».
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 rounded-xl bg-[#1E1B18] px-4 py-2 text-sm font-medium text-white"
                >
                  Показать все блюда
                </button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                {filteredDishes.map((dish) => {
                  const isSelected = Boolean(selectedMeals[dish.id]);
                  const servings = selectedMeals[dish.id] || dish.servingsBase;
                  const ratio = servings / dish.servingsBase;
                  const dishPriceUzs = dish.ingredients.reduce(
                    (sum, ing) => sum + ing.priceBaseUzs * ratio,
                    0
                  );
                  const isExpanded = expandedDishId === dish.id;
                  const isHighlighted = rouletteDish?.id === dish.id && rouletteOpen;

                  return (
                    <article
                      key={dish.id}
                      className={`group flex flex-col justify-between overflow-hidden rounded-3xl border bg-white transition-all duration-200 ${
                        isHighlighted
                          ? 'border-[#C85A32] ring-4 ring-[#C85A32]/15'
                          : isSelected
                          ? 'border-[#1E1B18] shadow-[0_14px_32px_-20px_rgba(30,27,24,0.35)]'
                          : 'border-[#E3DACB] shadow-[0_8px_24px_-20px_rgba(30,27,24,0.2)] hover:border-[#C8B9A6]'
                      }`}
                    >
                      <div>
                        {/* Шапка карточки с фотографией блюда */}
                        <div className="relative">
                          <DishImage dish={dish} className="h-44 w-full" />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B18]/45 via-transparent to-transparent" />
                          <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1E1B18] shadow-xs backdrop-blur-xs">
                              {dish.mealLabel}
                            </span>
                            <span className="rounded-full bg-[#1E1B18]/90 px-2.5 py-1 text-[11px] font-semibold text-[#F6F2EA] shadow-xs backdrop-blur-xs">
                              {formatPrice(dishPriceUzs, currency)}
                            </span>
                          </div>
                        </div>

                        <div className="px-5 pt-4 pb-3">
                          <h3 className="font-editorial text-2xl leading-tight font-bold text-[#1E1B18]">
                            {dish.name}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-[#524A45]">
                            {dish.description}
                          </p>
                        </div>

                        {/* Метаданные */}
                        <div className="flex flex-wrap items-center gap-3 border-b border-[#EFE9E0] px-5 py-3 text-xs text-[#6A6158]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#C85A32]" />
                            {dish.timeMinutes} мин
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Flame className="h-3.5 w-3.5 text-[#C85A32]" />
                            {dish.calories} ккал
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-[#3F6F58]" />
                            {servings} {servings === 1 ? 'порция' : servings < 5 ? 'порции' : 'порций'}
                          </span>
                        </div>

                        {/* Раскрывающиеся шаги приготовления */}
                        {isExpanded && (
                          <div className="border-b border-[#EFE9E0] bg-[#F6F2EA]/70 px-5 py-4">
                            <h4 className="mb-2 text-xs font-bold tracking-wider text-[#1E1B18] uppercase">
                              Как приготовить
                            </h4>
                            <ol className="space-y-1.5 text-xs leading-relaxed text-[#4A433E]">
                              {dish.steps.map((step, idx) => (
                                <li key={idx} className="flex gap-2">
                                  <span className="font-semibold text-[#C85A32]">{idx + 1}.</span>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ol>
                          </div>
                        )}
                      </div>

                      {/* Управление порциями (1–6) и добавление в список */}
                      <div className="p-4 sm:px-5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center rounded-xl border border-[#DDD3C3] bg-[#F6F2EA]">
                            <button
                              type="button"
                              aria-label="Уменьшить порции"
                              disabled={!isSelected || servings <= 1}
                              onClick={() => updateServings(dish.id, -1)}
                              className="p-2 text-[#4A433E] transition hover:text-[#1E1B18] disabled:opacity-35"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2.6rem] text-center text-xs font-semibold">
                              {servings} п.
                            </span>
                            <button
                              type="button"
                              aria-label="Увеличить порции"
                              disabled={!isSelected || servings >= 6}
                              onClick={() => updateServings(dish.id, 1)}
                              className="p-2 text-[#4A433E] transition hover:text-[#1E1B18] disabled:opacity-35"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedDishId(isExpanded ? null : dish.id)
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-[#DDD3C3] px-3 py-2 text-xs font-semibold text-[#4A433E] transition hover:bg-[#F6F2EA]"
                            >
                              <span>Рецепт</span>
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => toggleDishSelection(dish.id)}
                              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                                isSelected
                                  ? 'bg-[#3F6F58] text-white hover:bg-[#335B48]'
                                  : 'bg-[#1E1B18] text-[#F6F2EA] hover:bg-[#342F2B]'
                              }`}
                            >
                              {isSelected ? (
                                <>
                                  <Check className="h-3.5 w-3.5" />
                                  <span>В списке</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="h-3.5 w-3.5" />
                                  <span>Выбрать</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Панель списка покупок и калькулятора стоимости */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-[#E3DACB] bg-white shadow-[0_14px_34px_-22px_rgba(30,27,24,0.3)]">
              {/* Заголовок корзины */}
              <div className="border-b border-[#342F2B] bg-[#1E1B18] p-5 text-[#F6F2EA]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <ShoppingCart className="h-5 w-5 text-[#C85A32]" />
                    <h2 className="font-editorial text-2xl font-bold">Корзина КухняДня</h2>
                  </div>
                  <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium">
                    {selectedCount} {selectedCount === 1 ? 'блюдо' : selectedCount < 5 ? 'блюда' : 'блюд'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-white/70">
                  Нажмите на продукт, чтобы отметить «уже есть дома».
                </p>
              </div>

              {/* Выбранные блюда */}
              {selectedCount > 0 && (
                <div className="border-b border-[#EFE9E0] bg-[#F6F2EA] px-5 py-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-wider text-[#6A6158] uppercase">
                      Выбранное меню
                    </span>
                    <button
                      type="button"
                      onClick={clearSelectedMeals}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#C85A32] hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Очистить
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {Object.entries(selectedMeals).map(([dishId, servings]) => {
                      const dish = DISHES.find((d) => d.id === dishId);
                      if (!dish) return null;
                      return (
                        <span
                          key={dishId}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDD3C3] bg-white px-2 py-1 text-xs font-medium"
                        >
                          <DishImage
                            dish={dish}
                            className="h-4 w-4 shrink-0 rounded-full"
                          />
                          <span className="max-w-[120px] truncate">{dish.name}</span>
                          <span className="rounded bg-[#C85A32]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#C85A32]">
                            ×{servings}
                          </span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Форма добавления своего товара */}
              <form
                onSubmit={handleAddCustomItem}
                className="flex gap-2 border-b border-[#EFE9E0] bg-[#FAF7F2] px-5 py-3"
              >
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Свой продукт..."
                  className="min-w-0 flex-1 rounded-xl border border-[#DDD3C3] bg-white px-3 py-1.5 text-xs outline-none focus:border-[#C85A32]"
                />
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={customPriceUzs}
                  onChange={(e) => setCustomPriceUzs(e.target.value)}
                  placeholder={currency === 'USD' ? '$' : 'сум'}
                  className="w-20 rounded-xl border border-[#DDD3C3] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#C85A32]"
                />
                <button
                  type="submit"
                  aria-label="Добавить товар"
                  className="inline-flex items-center justify-center rounded-xl bg-[#1E1B18] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#342F2B]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </form>

              {/* Список ингредиентов */}
              <div className="max-h-[400px] overflow-y-auto px-5 py-3">
                {combinedBasket.length === 0 ? (
                  <div className="py-10 text-center">
                    <p className="text-sm font-medium text-[#6A6158]">Корзина пока пуста</p>
                    <p className="mt-1 text-xs text-[#8C827A]">
                      Выберите блюдо слева, добавьте свой продукт или запустите «Рулетку дня».
                    </p>
                  </div>
                ) : (
                  <ul className="divide-y divide-[#F3EDE4]">
                    {combinedBasket.map((item) => {
                      const isChecked = Boolean(checkedIngredients[item.id]);
                      return (
                        <li key={item.id} className="flex items-start justify-between gap-2 py-3">
                          <button
                            type="button"
                            onClick={() => toggleIngredientCheck(item.id)}
                            className="flex flex-1 items-start gap-2.5 text-left transition"
                          >
                            {isChecked ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3F6F58]" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#B8AEA4]" />
                            )}
                            <div>
                              <p
                                className={`text-sm font-medium transition ${
                                  isChecked
                                    ? 'text-[#9A9088] line-through'
                                    : 'text-[#1E1B18]'
                                }`}
                              >
                                {item.name}
                              </p>
                              <p className="text-xs text-[#7D736B]">
                                {formatAmount(item.amount)} {item.unit}
                                {item.isCustom && ' · своё'}
                                {isChecked && ' · есть дома'}
                              </p>
                            </div>
                          </button>

                          <div className="flex items-center gap-2">
                            <span
                              className={`shrink-0 text-xs font-semibold ${
                                isChecked ? 'text-[#A89E96] line-through' : 'text-[#1E1B18]'
                              }`}
                            >
                              {formatPrice(item.priceUzs, currency)}
                            </span>
                            {item.isCustom && (
                              <button
                                type="button"
                                aria-label="Удалить товар"
                                onClick={() => removeCustomItem(item.id)}
                                className="rounded p-1 text-[#9A9088] hover:bg-[#F3EDE3] hover:text-[#C85A32]"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              {/* Итоговый расчёт и экспорт */}
              <div className="border-t border-[#E3DACB] bg-[#F6F2EA] p-5">
                <div className="space-y-1.5 text-xs text-[#6A6158]">
                  <div className="flex justify-between">
                    <span>Полный рецепт</span>
                    <span>{formatPrice(totals.totalUzs, currency)}</span>
                  </div>
                  <div className="flex justify-between text-[#3F6F58]">
                    <span>Уже есть дома ({totals.checkedCount}/{totals.totalCount})</span>
                    <span>−{formatPrice(totals.inFridgeUzs, currency)}</span>
                  </div>
                </div>

                <div className="mt-3 flex items-baseline justify-between border-t border-[#DDD3C3] pt-3">
                  <span className="text-sm font-bold text-[#1E1B18]">К покупке</span>
                  <span className="font-editorial text-3xl font-bold text-[#C85A32]">
                    {formatPrice(totals.toBuyUzs, currency)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyList}
                  disabled={combinedBasket.length === 0}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E1B18] px-4 py-3 text-sm font-semibold text-[#F6F2EA] transition hover:bg-[#342F2B] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#7CC49E]" />
                      <span>Список готов!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>Скопировать / поделиться списком</span>
                    </>
                  )}
                </button>

                <p className="mt-2.5 text-center text-[11px] text-[#8C827A]">
                  Рыночные цены Ташкента · 1 USD ≈ {USD_RATE.toLocaleString('ru-RU')} сум
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Модальное окно «Рулетка дня» */}
      {rouletteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B18]/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#E3DACB] bg-[#F6F2EA] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E3DACB] bg-white px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-[#C85A32]" />
                <h3 className="font-editorial text-2xl font-bold">Рулетка дня</h3>
              </div>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setRouletteOpen(false)}
                className="rounded-lg p-1.5 text-[#6A6158] hover:bg-[#F3EDE3] hover:text-[#1E1B18]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 text-center">
              {rouletteDish ? (
                <div className="overflow-hidden rounded-2xl border border-[#E3DACB] bg-white">
                  <DishImage dish={rouletteDish} className="h-48 w-full" />
                  <div className="p-5">
                    <p className="text-xs font-semibold tracking-wider text-[#3F6F58] uppercase">
                      {rouletteDish.mealLabel} · {rouletteDish.timeMinutes} мин
                    </p>
                    <h4 className="mt-1 font-editorial text-3xl font-bold text-[#1E1B18]">
                      {rouletteDish.name}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#6A6158]">
                      {rouletteDish.description}
                    </p>
                    <p className="mt-3 text-sm font-bold text-[#C85A32]">
                      ~{formatPrice(
                        rouletteDish.ingredients.reduce((s, i) => s + i.priceBaseUzs, 0),
                        currency
                      )}{' '}
                      за 2 порции
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={runRouletteSpin}
                  disabled={isSpinning}
                  className="flex-1 rounded-xl border border-[#DDD3C3] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E1B18] transition hover:bg-[#EFE9E0] disabled:opacity-50"
                >
                  {isSpinning ? 'Крутится...' : 'Крутить ещё'}
                </button>
                <button
                  type="button"
                  disabled={isSpinning || !rouletteDish}
                  onClick={() => {
                    if (!rouletteDish) return;
                    setSelectedMeals((prev) => ({
                      ...prev,
                      [rouletteDish.id]: prev[rouletteDish.id] || 2
                    }));
                    setExpandedDishId(rouletteDish.id);
                    setRouletteOpen(false);
                  }}
                  className="flex-1 rounded-xl bg-[#C85A32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#B24D29] disabled:opacity-50"
                >
                  Добавить в корзину
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}