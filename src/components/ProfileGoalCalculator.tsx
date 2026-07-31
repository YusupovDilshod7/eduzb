import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IoMale, IoFemale } from 'react-icons/io5';
import { FaMars, FaVenus } from 'react-icons/fa6';
import {
  Scale,
  Calendar,
  Ruler,
  Activity,
  Flame,
  Droplets,
  Clock,
  Sparkles,
  CheckCircle2,
  Copy,
  Check,
  UtensilsCrossed,
  Utensils,
  Plus,
  PlusCircle,
  Trash2,
  Info,
  X,
  Maximize2,
  Eye,
  RefreshCw,
  Brain,
  TrendingUp,
  User,
} from 'lucide-react';
import { Language, UserProfile, DailyPlanResult, MealPlanItem } from '../types';
import { translations } from '../data/translations';
import { SHOWCASE_FOODS, ShowcaseFood } from '../data/showcaseFoods';

interface ProfileGoalCalculatorProps {
  lang: Language;
  userProfile: UserProfile;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

interface LoggedFoodItem {
  id: string;
  name: string;
  grams: number;
  calories: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  time: string;
}

export const ProfileGoalCalculator: React.FC<ProfileGoalCalculatorProps> = ({
  lang,
  userProfile,
  setUserProfile,
}) => {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);
  const [activeMealTab, setActiveMealTab] = useState<string>('all');
  const [selectedShowcaseFood, setSelectedShowcaseFood] = useState<ShowcaseFood | null>(null);
  const [showcaseList, setShowcaseList] = useState<ShowcaseFood[]>(SHOWCASE_FOODS);
  const [showcaseStartIndex, setShowcaseStartIndex] = useState<number>(0);
  const [isRefreshingShowcase, setIsRefreshingShowcase] = useState<boolean>(false);
  const [planVariationIndex, setPlanVariationIndex] = useState<number>(0);
  const [isRefreshingPlan, setIsRefreshingPlan] = useState<boolean>(false);
  const [isWaterModalOpen, setIsWaterModalOpen] = useState<boolean>(false);
  const [isMealPlanModalOpen, setIsMealPlanModalOpen] = useState<boolean>(false);
  const [isAddShowcaseOpen, setIsAddShowcaseOpen] = useState<boolean>(false);

  // Local string input states to keep typing smooth, enable decimal commas ("1,67"), and prevent page jumps/scrolling
  const [ageInput, setAgeInput] = useState<string>(userProfile.age ? String(userProfile.age) : '22');
  const [heightInput, setHeightInput] = useState<string>(userProfile.heightMeters ? String(userProfile.heightMeters) : '1.70');
  const [currentWeightInput, setCurrentWeightInput] = useState<string>(userProfile.currentWeightKg ? String(userProfile.currentWeightKg) : '65');
  const [targetWeightInput, setTargetWeightInput] = useState<string>(userProfile.targetWeightKg ? String(userProfile.targetWeightKg) : '58');
  const [showValidationErrors, setShowValidationErrors] = useState<boolean>(false);

  // Keep local string inputs synchronized if userProfile is updated from outside (e.g., Quick Demo)
  useEffect(() => {
    if (userProfile.age && String(userProfile.age) !== ageInput) {
      setAgeInput(String(userProfile.age));
    }
    if (userProfile.heightMeters && String(userProfile.heightMeters) !== heightInput) {
      setHeightInput(String(userProfile.heightMeters));
    }
    if (userProfile.currentWeightKg && String(userProfile.currentWeightKg) !== currentWeightInput) {
      setCurrentWeightInput(String(userProfile.currentWeightKg));
    }
    if (userProfile.targetWeightKg && String(userProfile.targetWeightKg) !== targetWeightInput) {
      setTargetWeightInput(String(userProfile.targetWeightKg));
    }
  }, [userProfile.age, userProfile.heightMeters, userProfile.currentWeightKg, userProfile.targetWeightKg]);

  // Lock body scroll when modals are open to keep performance fast and prevent background scrolling
  useEffect(() => {
    if (isWaterModalOpen || isMealPlanModalOpen || selectedShowcaseFood || isAddShowcaseOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isWaterModalOpen, isMealPlanModalOpen, selectedShowcaseFood, isAddShowcaseOpen]);

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (!target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = 'true';
      target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80';
    }
  };

  const parseNumber = (str: string): number => {
    if (!str) return 0;
    const clean = str.replace(',', '.').trim();
    const val = parseFloat(clean);
    return isNaN(val) ? 0 : val;
  };

  const parseHeightToMeters = (str: string): number => {
    const val = parseNumber(str);
    if (val <= 0) return 0;
    if (val > 3) return parseFloat((val / 100).toFixed(2));
    return val;
  };

  // Modal for adding custom new product to showcase
  const [scFoodName, setScFoodName] = useState('');
  const [scFoodCalories, setScFoodCalories] = useState('');
  const [scFoodWeight, setScFoodWeight] = useState('200 gramm');
  const [scFoodImg, setScFoodImg] = useState('');
  const [scFoodCategory, setScFoodCategory] = useState('Sog\'lom Ovqat');
  const [scFoodProtein, setScFoodProtein] = useState('20');
  const [scFoodCarbs, setScFoodCarbs] = useState('25');
  const [scFoodFat, setScFoodFat] = useState('8');
  const [scFoodDesc, setScFoodDesc] = useState('');

  // Refresh / Shuffle showcase items with random permutation
  const handleRefreshShowcase = () => {
    setIsRefreshingShowcase(true);
    setTimeout(() => {
      setShowcaseList((prevList) => {
        const shuffled = [...prevList];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
      });
      setShowcaseStartIndex(0);
      setIsRefreshingShowcase(false);
    }, 400);
  };

  // Add custom new food item to showcase
  const handleAddCustomShowcaseFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scFoodName.trim()) return;

    const customFood: ShowcaseFood = {
      id: 'custom-' + Date.now(),
      image: scFoodImg.trim() || 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=800&q=80',
      name: {
        uz: scFoodName,
        ru: scFoodName,
        en: scFoodName,
      },
      category: {
        uz: scFoodCategory,
        ru: scFoodCategory,
        en: scFoodCategory,
      },
      weight: scFoodWeight,
      calories: parseInt(scFoodCalories) || 250,
      protein: parseInt(scFoodProtein) || 20,
      carbs: parseInt(scFoodCarbs) || 25,
      fat: parseInt(scFoodFat) || 8,
      description: {
        uz: scFoodDesc || "Sog'lom va muvozanatli ovqatlanish uchun yangi qo'shilgan mahsulot.",
        ru: scFoodDesc || "Новый добавленный продукт для здорового и сбалансированного питания.",
        en: scFoodDesc || "Newly added product for a healthy and balanced meal plan.",
      },
      ingredients: {
        uz: ["Tabiiy masalliqlar (100g)", "Foydali vitaminlar"],
        ru: ["Натуральные ингредиенты (100г)", "Витаминный комплекс"],
        en: ["Natural Ingredients (100g)", "Essential Micronutrients"],
      },
      benefits: {
        uz: ["Organizmni quvvatlaydi", "Sog'lom moddalar almashinuvi"],
        ru: ["Дает энергию организму", "Здоровый обмен веществ"],
        en: ["Provides sustainable energy", "Supports healthy metabolism"],
      },
      bestTime: {
        uz: "Kun davomida qulay vaqtda iste'mol qilish mumkin.",
        ru: "Можно употреблять в удобное время в течение дня.",
        en: "Can be consumed at any convenient time during the day.",
      },
    };

    setShowcaseList((prev) => [customFood, ...prev]);
    setShowcaseStartIndex(0);
    setIsAddShowcaseOpen(false);
    setScFoodName('');
    setScFoodCalories('');
    setScFoodDesc('');
    setScFoodImg('');
  };

  // Daily logged food entries state
  const [loggedFoods, setLoggedFoods] = useState<LoggedFoodItem[]>(() => {
    const saved = localStorage.getItem('eda_logged_foods_today');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return [
      {
        id: '1',
        name: lang === 'en' ? 'Oatmeal with berries' : lang === 'ru' ? 'Овсяная каша с ягодами' : "Suli bo'tqasi va mevalar",
        grams: 180,
        calories: 250,
        mealType: 'breakfast',
        time: '08:30',
      },
      {
        id: '2',
        name: lang === 'en' ? 'Grilled Chicken Breast & Rice' : lang === 'ru' ? 'Куриная грудка с рисом' : "Dimlangan tovuq ko'kragi va guruch",
        grams: 220,
        calories: 340,
        mealType: 'lunch',
        time: '13:15',
      },
    ];
  });

  // Input form state for new food item
  const [newFoodName, setNewFoodName] = useState('');
  const [newFoodGrams, setNewFoodGrams] = useState<number | ''>(150);
  const [newFoodCalories, setNewFoodCalories] = useState<number | ''>(220);
  const [newFoodMealType, setNewFoodMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');

  useEffect(() => {
    localStorage.setItem('eda_logged_foods_today', JSON.stringify(loggedFoods));
  }, [loggedFoods]);

  const handleAddLoggedFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFoodName.trim()) return;
    const newItem: LoggedFoodItem = {
      id: Date.now().toString(),
      name: newFoodName.trim(),
      grams: Number(newFoodGrams) || 100,
      calories: Number(newFoodCalories) || 150,
      mealType: newFoodMealType,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setLoggedFoods((prev) => [newItem, ...prev]);
    setNewFoodName('');
    setNewFoodGrams(150);
    setNewFoodCalories(220);
  };

  const handleRemoveLoggedFood = (id: string) => {
    setLoggedFoods((prev) => prev.filter((item) => item.id !== id));
  };

  // Algorithm to compute exact personalized diet plan
  const calculatePlan = (): DailyPlanResult => {
    const pAge = parseNumber(ageInput);
    const age = (pAge > 0 ? pAge : userProfile.age) || 22;

    const pHeight = parseHeightToMeters(heightInput);
    const heightM = (pHeight > 0 ? pHeight : userProfile.heightMeters) || 1.7;
    const heightCm = heightM * 100;

    const pCurW = parseNumber(currentWeightInput);
    const currentW = (pCurW > 0 ? pCurW : userProfile.currentWeightKg) || 65;

    const pTarW = parseNumber(targetWeightInput);
    const targetW = (pTarW > 0 ? pTarW : userProfile.targetWeightKg) || 58;

    const gender = userProfile.gender || 'male';

    // Precision BMR Calculation
    let bmr = 0;
    if (age < 18) {
      // Schofield Adolescent / Teen formula (10-17 y.o.)
      bmr = gender === 'female'
        ? Math.round(12.2 * currentW + 746)
        : Math.round(17.5 * currentW + 651);
    } else {
      // Mifflin-St Jeor Formula for Adults
      bmr = gender === 'female'
        ? Math.round(10 * currentW + 6.25 * heightCm - 5 * age - 161)
        : Math.round(10 * currentW + 6.25 * heightCm - 5 * age + 5);
    }

    // Activity multiplier
    const actMultipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
    };
    const tdee = Math.round(bmr * actMultipliers[userProfile.activityLevel || 'moderate']);

    // Deficit or surplus
    const weightDiff = currentW - targetW;
    let targetCalories = tdee;
    let estimatedWeeks = 4;

    if (weightDiff > 0) {
      // Weight loss
      const minCal = gender === 'female' ? 1200 : 1350;
      targetCalories = Math.max(minCal, Math.round(tdee - 400));
      estimatedWeeks = Math.max(2, Math.round((weightDiff * 7700) / (400 * 7)));
    } else if (weightDiff < 0) {
      // Weight gain
      targetCalories = Math.round(tdee + 400);
      estimatedWeeks = Math.max(2, Math.round((Math.abs(weightDiff) * 7700) / (400 * 7)));
    } else {
      targetCalories = tdee;
      estimatedWeeks = 0;
    }

    // BMI calculation
    const bmi = parseFloat((currentW / (heightM * heightM)).toFixed(1));

    let bmiStatus = "Normal";
    if (bmi < 18.5) {
      bmiStatus = lang === 'en' ? 'Underweight' : lang === 'ru' ? 'Дефицит массы' : 'Vazn yetarsiz (Nisbatan yengil)';
    } else if (bmi <= 24.9) {
      bmiStatus = lang === 'en' ? 'Normal weight' : lang === 'ru' ? 'Нормальный вес' : 'Sog\'lom va ideal vazn';
    } else if (bmi <= 29.9) {
      bmiStatus = lang === 'en' ? 'Overweight' : lang === 'ru' ? 'Избыточный вес' : 'Ortiqcha vazn';
    } else {
      bmiStatus = lang === 'en' ? 'Obese' : lang === 'ru' ? 'Ожирение' : 'Semizlik';
    }

    // Personalized AI Health Analysis & Advice
    let aiRecommendation = '';
    const userName = userProfile.name && userProfile.name.trim() !== '' ? userProfile.name.trim() : (lang === 'en' ? 'User' : lang === 'ru' ? 'Пользователь' : 'Foydalanuvchi');

    if (lang === 'ru') {
      if (bmi < 18.5 && weightDiff > 0) {
        aiRecommendation = `Здравствуйте, ${userName}! Ваш ИМТ составляет ${bmi} (${bmiStatus}) при росте ${heightM}м и весе ${currentW}кг. Ваш вес уже находится на нижней границе нормы, поэтому интенсивное похудение не рекомендуется. AI подобрал для вас рацион на ${targetCalories} ккал для укрепления мышц, повышения энергии и здорового обмена веществ.`;
      } else if (weightDiff > 0) {
        aiRecommendation = `Здравствуйте, ${userName}! Ваш ИМТ ${bmi} (${bmiStatus}). Для безопасного снижения веса с ${currentW}кг до ${targetW}кг (-${weightDiff}кг) за ${estimatedWeeks} недель создан рациональный план на ${targetCalories} ккал/день.`;
      } else if (weightDiff < 0) {
        aiRecommendation = `Здравствуйте, ${userName}! Ваш ИМТ ${bmi} (${bmiStatus}). Для набора здоровой массы до ${targetW}кг (+${Math.abs(weightDiff)}кг) за ${estimatedWeeks} недель рассчитан калорийный баланс на ${targetCalories} ккал/день.`;
      } else {
        aiRecommendation = `Здравствуйте, ${userName}! Ваш ИМТ ${bmi} (${bmiStatus}). Для поддержания отличной формы и стабильного веса ${currentW}кг рассчитано меню на ${targetCalories} ккал/день.`;
      }
    } else if (lang === 'en') {
      if (bmi < 18.5 && weightDiff > 0) {
        aiRecommendation = `Hello ${userName}! Your BMI is ${bmi} (${bmiStatus}) for height ${heightM}m and weight ${currentW}kg. Since your weight is already lean, strict weight loss is not recommended. AI tailored a rich ${targetCalories} kcal nutrient-dense meal plan to build strength and lean muscle.`;
      } else if (weightDiff > 0) {
        aiRecommendation = `Hello ${userName}! Your BMI is ${bmi} (${bmiStatus}). To reach your target ${targetW}kg (-${weightDiff}kg) in ${estimatedWeeks} weeks, a calibrated ${targetCalories} kcal/day meal plan has been generated.`;
      } else if (weightDiff < 0) {
        aiRecommendation = `Hello ${userName}! Your BMI is ${bmi} (${bmiStatus}). To gain healthy weight up to ${targetW}kg (+${Math.abs(weightDiff)}kg) in ${estimatedWeeks} weeks, a clean ${targetCalories} kcal/day surplus plan is calculated.`;
      } else {
        aiRecommendation = `Hello ${userName}! Your BMI is ${bmi} (${bmiStatus}). To maintain your ideal ${currentW}kg weight, a balanced ${targetCalories} kcal/day daily menu has been calculated.`;
      }
    } else {
      if (bmi < 18.5 && weightDiff > 0) {
        aiRecommendation = `Salom ${userName}! Bo'yingiz ${heightM}m, vazningiz ${currentW}kg va BMI ko'rsatkichingiz ${bmi} (${bmiStatus}). Vazningiz allaqachon me'yoriy quyi chegarada bo'lgani sababli, qat'iy ozish parhezi qilmaslik tavsiya etiladi. AI siz uchun organizmni va suyaklarni mustahkamlaydigan kunlik ${targetCalories} kcal lik maxsus oqsilli taomnoma tayyorladi.`;
      } else if (weightDiff > 0) {
        aiRecommendation = `Salom ${userName}! Bo'yingiz ${heightM}m, hozirgi vazningiz ${currentW}kg (BMI: ${bmi}, ${bmiStatus}). Maqsadingiz ${targetW}kg ga tushish (-${weightDiff}kg). AI siz uchun ${estimatedWeeks} hafta davomida kunlik ${targetCalories} kcal muvozanatli va yog' erituvchi ovqatlanish rejimini belgiladi.`;
      } else if (weightDiff < 0) {
        aiRecommendation = `Salom ${userName}! Bo'yingiz ${heightM}m, hozirgi vazningiz ${currentW}kg (BMI: ${bmi}, ${bmiStatus}). Maqsadingiz ${targetW}kg ga chiqish (+${Math.abs(weightDiff)}kg). AI siz uchun ${estimatedWeeks} hafta davomida kunlik ${targetCalories} kcal muskul va quvvat yig'uvchi taomnoma tayyorladi.`;
      } else {
        aiRecommendation = `Salom ${userName}! Bo'yingiz ${heightM}m va vazningiz ${currentW}kg (BMI: ${bmi}, ${bmiStatus}). Hozirgi ideal vazningizni barqaror ushlab turish uchun kunlik ${targetCalories} kcal muvozanatli ovqatlanish rejimi belgilandi.`;
      }
    }

    // Water Intake (litres): weight * 0.035
    const waterLitres = parseFloat((currentW * 0.035).toFixed(1));

    // Macros distribution: 30% Protein, 45% Carbs, 25% Fat
    const proteinGrams = Math.round((targetCalories * 0.3) / 4);
    const carbsGrams = Math.round((targetCalories * 0.45) / 4);
    const fatGrams = Math.round((targetCalories * 0.25) / 9);

    // Portion scale factor relative to standard 2000 kcal diet
    const portionScale = targetCalories / 2000;

    // Meals calculation breakdown with dynamic variation sets
    const mealSets = [
      {
        badge: {
          uz: "Klassik Muvozanatli Menyu",
          ru: "Классическое сбалансированное меню",
          en: "Classic Balanced Menu"
        },
        breakfast: [
          { name: { uz: "Suli bo'tqasi va rezavor mevalar", ru: "Овсяная каша с ягодами", en: "Oatmeal with fresh berries" }, grams: 180, calRatio: 0.15, power: 15, p: 8, c: 34, f: 4 },
          { name: { uz: "Qaynatilgan tuxum oqlari (2 dona)", ru: "Вареные яичные белки (2 шт)", en: "Boiled Egg Whites (2 pcs)" }, grams: 70, calRatio: 0.06, power: 6, p: 10, c: 1, f: 0 },
          { name: { uz: "Limonli ko'k choy", ru: "Зеленый чай с лимоном", en: "Green Tea with Lemon" }, grams: 200, calRatio: 0.01, power: 1, p: 0, c: 2, f: 0 },
        ],
        lunch: [
          { name: { uz: "Dimlangan tovuq ko'krak go'shti", ru: "Отварная куриная грудка", en: "Grilled Chicken Breast" }, grams: 150, calRatio: 0.20, power: 20, p: 36, c: 0, f: 4 },
          { name: { uz: "Jigarrang guruch yoki Kinoa", ru: "Бурый рис или Киноа", en: "Brown Rice or Quinoa" }, grams: 120, calRatio: 0.12, power: 12, p: 4, c: 28, f: 1 },
          { name: { uz: "Yangi bodring, pomidor va ko'katlar salati", ru: "Салат из свежих огурцов и зелени", en: "Fresh Green Cucumber & Tomato Salad" }, grams: 180, calRatio: 0.08, power: 8, p: 2, c: 8, f: 3 },
        ],
        snack: [
          { name: { uz: "Yashil olma + 5 dona bodom", ru: "Зеленое яблоко + 5 миндаля", en: "Green Apple + 5 Almonds" }, grams: 150, calRatio: 0.12, power: 12, p: 3, c: 22, f: 5 },
        ],
        dinner: [
          { name: { uz: "Bug'da pishgan oq baliq filosi", ru: "Филе белой рыбы на пару", en: "Steamed Salmon / Fish Fillet" }, grams: 140, calRatio: 0.12, power: 12, p: 28, c: 0, f: 6 },
          { name: { uz: "Dimlangan brokkoli va kabachki sabzavotlari", ru: "Тушеная брокколи и кабачки", en: "Steamed Broccoli & Zucchini" }, grams: 160, calRatio: 0.08, power: 8, p: 4, c: 10, f: 1 },
        ],
      },
      {
        badge: {
          uz: "Yuqori Oqsil & Sport Menyu",
          ru: "Высокобелковое фитнес-меню",
          en: "High Protein & Fitness Menu"
        },
        breakfast: [
          { name: { uz: "Ko'katli va pishloqli 3-tuxumli omlet", ru: "Омлет из 3 яиц с зеленью и сыром", en: "3-Egg Omelette with Herbs & Cheese" }, grams: 160, calRatio: 0.16, power: 16, p: 18, c: 3, f: 12 },
          { name: { uz: "Kam yog'li tvorog va rezavorlar", ru: "Обезжиренный творог с ягодами", en: "Low-fat Cottage Cheese & Berries" }, grams: 120, calRatio: 0.08, power: 8, p: 14, c: 10, f: 2 },
          { name: { uz: "Shakarsiz qahva yoki ko'k choy", ru: "Кофе без сахара или зеленый чай", en: "Sugar-free Coffee or Green Tea" }, grams: 180, calRatio: 0.01, power: 1, p: 0, c: 1, f: 0 },
        ],
        lunch: [
          { name: { uz: "Pechda pishirilgan yumshoq mol go'shti", ru: "Запеченная нежная говядина", en: "Baked Tender Beef Steak" }, grams: 160, calRatio: 0.22, power: 22, p: 38, c: 0, f: 7 },
          { name: { uz: "Qaynatilgan grechka bo'tqasi", ru: "Отварная гречневая каша", en: "Boiled Buckwheat" }, grams: 140, calRatio: 0.11, power: 11, p: 5, c: 26, f: 2 },
          { name: { uz: "Zaytun moyli va zaytunli yashil salat", ru: "Зеленый салат с оливковым маслом", en: "Green Salad with Olive Oil" }, grams: 150, calRatio: 0.07, power: 7, p: 2, c: 6, f: 4 },
        ],
        snack: [
          { name: { uz: "Yunon yogurti + 1 choy qoshiq asal va yong'oq", ru: "Греческий йогурт с медом и орехами", en: "Greek Yogurt + Honey & Walnuts" }, grams: 140, calRatio: 0.15, power: 15, p: 10, c: 16, f: 6 },
        ],
        dinner: [
          { name: { uz: "Pechda pishgan indeyka (kuritsa) ko'krag", ru: "Запеченная грудка индейки", en: "Baked Turkey Breast Fillet" }, grams: 150, calRatio: 0.13, power: 13, p: 32, c: 0, f: 3 },
          { name: { uz: "Dimlangan ismaloq va qovoqcha (kabachki)", ru: "Тушеный шпинат и кабачки", en: "Sauteed Spinach & Zucchini" }, grams: 160, calRatio: 0.07, power: 7, p: 3, c: 8, f: 2 },
        ],
      },
      {
        badge: {
          uz: "O'rta Yer Dengizi & Yengil Menyu",
          ru: "Средиземноморское легкое меню",
          en: "Mediterranean Light & Fresh Menu"
        },
        breakfast: [
          { name: { uz: "Avokado va tuxumli butun donli tost", ru: "Цельнозерновой тост с авокадо и яйцом", en: "Whole Grain Toast with Avocado & Egg" }, grams: 150, calRatio: 0.17, power: 17, p: 10, c: 18, f: 10 },
          { name: { uz: "Yangi apelsin sharbati va o'simlik choyi", ru: "Свежевыжатый апельсиновый сок", en: "Fresh Orange Juice / Herbal Tea" }, grams: 180, calRatio: 0.08, power: 8, p: 1, c: 18, f: 0 },
        ],
        lunch: [
          { name: { uz: "Pechda pishgan losos yoki skumbriya baliq", ru: "Запеченный лосось или скумбрия", en: "Baked Salmon / Mackerel Fillet" }, grams: 150, calRatio: 0.22, power: 22, p: 30, c: 0, f: 12 },
          { name: { uz: "Sabzavotli va zaytunli kinoa", ru: "Киноа с овощами и оливками", en: "Quinoa with Vegetables & Olives" }, grams: 130, calRatio: 0.11, power: 11, p: 5, c: 24, f: 3 },
          { name: { uz: "Rukkola va cherry pomidor salati", ru: "Салат из рукколы и черри", en: "Arugula & Cherry Tomato Salad" }, grams: 160, calRatio: 0.07, power: 7, p: 2, c: 6, f: 3 },
        ],
        snack: [
          { name: { uz: "Kivi va 4 dona yong'oq mag'zi", ru: "Киви и 4 грецких ореха", en: "Kiwi Fruit + 4 Walnuts" }, grams: 130, calRatio: 0.12, power: 12, p: 3, c: 18, f: 6 },
        ],
        dinner: [
          { name: { uz: "Tovuq go'shtli va sabzavotli engil sho'rva", ru: "Легкий суп с курицей и овощами", en: "Light Chicken & Veggie Soup" }, grams: 220, calRatio: 0.12, power: 12, p: 22, c: 10, f: 4 },
          { name: { uz: "Dimlangan brokkoli va rangli karam", ru: "Тушеная брокколи и цветная капуста", en: "Steamed Broccoli & Cauliflower" }, grams: 150, calRatio: 0.08, power: 8, p: 4, c: 10, f: 1 },
        ],
      },
      {
        badge: {
          uz: "Milliy Sog'lom & Mazali Menyu",
          ru: "Национальное здоровое меню",
          en: "Healthy Traditional Uzbek Menu"
        },
        breakfast: [
          { name: { uz: "Suli unli pishloqli quymak (oladya)", ru: "Овсяные оладьи с сыром", en: "Oatmeal Pancakes with Cheese" }, grams: 150, calRatio: 0.16, power: 16, p: 12, c: 22, f: 5 },
          { name: { uz: "Tabiiy qatiq yoki kam yog'li suzma", ru: "Натуральный катык или сузьма", en: "Natural Katik Yogurt / Suzma" }, grams: 110, calRatio: 0.08, power: 8, p: 8, c: 5, f: 2 },
          { name: { uz: "Rayhonli va yalpizli ko'k choy", ru: "Зеленый чай с райхоном и мятой", en: "Green Tea with Basil & Mint" }, grams: 200, calRatio: 0.01, power: 1, p: 0, c: 1, f: 0 },
        ],
        lunch: [
          { name: { uz: "Bug'da pishgan yog'siz manti (3 dona, qovoq va go'shtli)", ru: "Манты на пару диетические (3 шт)", en: "Steamed Lean Beef & Pumpkin Manti (3 pcs)" }, grams: 200, calRatio: 0.24, power: 24, p: 22, c: 32, f: 6 },
          { name: { uz: "Achichuk (yangi pomidor va piyoz salat)", ru: "Ачичук (свежий салат с томатами)", en: "Achichuk Fresh Tomato & Onion Salad" }, grams: 170, calRatio: 0.08, power: 8, p: 2, c: 10, f: 2 },
          { name: { uz: "Rayhonli suzma va kashnich qatig'i", ru: "Сузьма с зеленью", en: "Herbed Yogurt Suzma Dip" }, grams: 60, calRatio: 0.08, power: 8, p: 5, c: 3, f: 2 },
        ],
        snack: [
          { name: { uz: "Qurut + 5 dona quritilgan o'rik va bodom", ru: "Курт + курага и миндаль", en: "Kurt Cheese + Dried Apricots & Almonds" }, grams: 110, calRatio: 0.15, power: 15, p: 6, c: 20, f: 5 },
        ],
        dinner: [
          { name: { uz: "Bug'da pishirilgan tovuq va sabzavotli dimlama", ru: "Димлама диетическая с курицей", en: "Steamed Chicken & Veggie Dimlama" }, grams: 220, calRatio: 0.13, power: 13, p: 28, c: 12, f: 4 },
          { name: { uz: "Ko'katli va sabzavotli yangi salat", ru: "Свежий салат с зеленью", en: "Fresh Herb & Green Salad" }, grams: 140, calRatio: 0.07, power: 7, p: 2, c: 6, f: 2 },
        ],
      },
      {
        badge: {
          uz: "Detoks & To'yimli Kletchatka Menyu",
          ru: "Детокс и клетчатка меню",
          en: "Detox & High Fiber Energy Menu"
        },
        breakfast: [
          { name: { uz: "Smuzi-boul (Banan, rezavor, chia va suli)", ru: "Смузи-боул с бананом и ягодами", en: "Berry Banana Chia Smoothie Bowl" }, grams: 220, calRatio: 0.18, power: 18, p: 6, c: 36, f: 4 },
          { name: { uz: "Bodom suti yoki giyohli choy", ru: "Миндальное молоко или травяной чай", en: "Almond Milk or Herbal Tea" }, grams: 150, calRatio: 0.07, power: 7, p: 2, c: 8, f: 2 },
        ],
        lunch: [
          { name: { uz: "Dimlangan indeyka ko'krak go'shti", ru: "Тушеная грудка индейки", en: "Steamed Turkey Breast" }, grams: 150, calRatio: 0.20, power: 20, p: 34, c: 0, f: 3 },
          { name: { uz: "Qaynatilgan jiloli bulg'or guruchi", ru: "Отварной рис дикий", en: "Wild Brown Rice" }, grams: 130, calRatio: 0.12, power: 12, p: 4, c: 26, f: 1 },
          { name: { uz: "Qizil karam, sabzi va limon salati", ru: "Салат из красной капусты и моркови", en: "Red Cabbage, Carrot & Lemon Salad" }, grams: 170, calRatio: 0.08, power: 8, p: 2, c: 10, f: 2 },
        ],
        snack: [
          { name: { uz: "Nok + 1 osh qoshiq qovoq urug'lari", ru: "Груша + тыквенные семечки", en: "Sweet Pear + Pumpkin Seeds" }, grams: 140, calRatio: 0.15, power: 15, p: 4, c: 20, f: 5 },
        ],
        dinner: [
          { name: { uz: "Bug'da pishirilgan tovuq kotleti", ru: "Куриные котлеты на пару", en: "Steamed Chicken Patties" }, grams: 140, calRatio: 0.12, power: 12, p: 26, c: 2, f: 3 },
          { name: { uz: "Dimlangan kabachki, loviya va brokkoli", ru: "Тушеные кабачки и стручковая фасоль", en: "Steamed Zucchini & Green Beans" }, grams: 170, calRatio: 0.08, power: 8, p: 4, c: 12, f: 1 },
        ],
      },
      {
        badge: {
          uz: "Quvvatli Muskul & Energiya Menyu",
          ru: "Силовое фитнес-меню",
          en: "Power Muscle & Energy Menu"
        },
        breakfast: [
          { name: { uz: "Suli bo'tqasi + Banan va yong'oq pastasi", ru: "Овсянка с бананом и арахисовой пастой", en: "Oatmeal with Banana & Peanut Butter" }, grams: 200, calRatio: 0.18, power: 18, p: 10, c: 38, f: 7 },
          { name: { uz: "2 dona qaynatilgan butun tuxum", ru: "2 вареных цельных яйца", en: "2 Boiled Whole Eggs" }, grams: 100, calRatio: 0.07, power: 7, p: 12, c: 1, f: 9 },
        ],
        lunch: [
          { name: { uz: "Zaytun moyida pishgan mol go'shti steyki", ru: "Стейк из говядины на оливковом масле", en: "Pan-seared Beef Tenderloin" }, grams: 170, calRatio: 0.23, power: 23, p: 40, c: 0, f: 8 },
          { name: { uz: "Qaynatilgan kinoa yoki shirin kartoshka", ru: "Отварная киноа или батат", en: "Boiled Quinoa / Sweet Potato" }, grams: 140, calRatio: 0.11, power: 11, p: 5, c: 28, f: 2 },
          { name: { uz: "Avokado, pomidor va ismaloq salati", ru: "Салат с авокадо и томатами", en: "Avocado, Tomato & Spinach Salad" }, grams: 150, calRatio: 0.06, power: 6, p: 2, c: 6, f: 5 },
        ],
        snack: [
          { name: { uz: "Pechda pishgan tvorogli sirniklar", ru: "Запеченные творожные сырники", en: "Baked Cottage Cheese Pancakes (Syrniki)" }, grams: 140, calRatio: 0.15, power: 15, p: 16, c: 14, f: 4 },
        ],
        dinner: [
          { name: { uz: "Bug'da pishgan sudak yoki oq baliq", ru: "Судак или белая рыба на пару", en: "Steamed White Sea Bass" }, grams: 160, calRatio: 0.13, power: 13, p: 30, c: 0, f: 3 },
          { name: { uz: "Yangi bodring, ukrop va zaytun moyli salat", ru: "Салат из огурцов и укропа", en: "Cucumber & Dill Salad" }, grams: 160, calRatio: 0.07, power: 7, p: 2, c: 6, f: 2 },
        ],
      },
    ];

    const currentSetIndex = Math.abs(planVariationIndex) % mealSets.length;
    const selectedSet = mealSets[currentSetIndex];
    const menuBadge = selectedSet.badge[lang] || selectedSet.badge.uz;

    const buildMealItems = (rawItems: Array<{ name: { uz: string; ru: string; en: string }; grams: number; calRatio: number; power: number; p: number; c: number; f: number }>) => {
      return rawItems.map((item) => {
        const itemCalories = Math.max(15, Math.round(targetCalories * item.calRatio));
        const scaledGrams = Math.max(25, Math.round(item.grams * portionScale));
        const scaledProtein = Math.max(1, Math.round(item.p * portionScale));
        const scaledCarbs = Math.max(1, Math.round(item.c * portionScale));
        const scaledFat = Math.max(0, Math.round(item.f * portionScale));

        return {
          name: item.name[lang] || item.name.uz,
          grams: scaledGrams,
          calories: itemCalories,
          powerPercent: item.power,
          protein: scaledProtein,
          carbs: scaledCarbs,
          fat: scaledFat,
        };
      });
    };

    const breakfastItems = buildMealItems(selectedSet.breakfast);
    const lunchItems = buildMealItems(selectedSet.lunch);
    const snackItems = buildMealItems(selectedSet.snack);
    const dinnerItems = buildMealItems(selectedSet.dinner);

    const meals: MealPlanItem[] = [
      {
        mealType: 'breakfast',
        title: t.breakfast,
        time: '08:00 - 08:30',
        powerPercent: 25,
        totalCalories: Math.round(targetCalories * 0.25),
        totalGrams: breakfastItems.reduce((sum, item) => sum + item.grams, 0),
        items: breakfastItems,
      },
      {
        mealType: 'lunch',
        title: t.lunch,
        time: '13:00 - 13:45',
        powerPercent: 40,
        totalCalories: Math.round(targetCalories * 0.40),
        totalGrams: lunchItems.reduce((sum, item) => sum + item.grams, 0),
        items: lunchItems,
      },
      {
        mealType: 'snack',
        title: t.snack,
        time: '16:30 - 17:00',
        powerPercent: 15,
        totalCalories: Math.round(targetCalories * 0.15),
        totalGrams: snackItems.reduce((sum, item) => sum + item.grams, 0),
        items: snackItems,
      },
      {
        mealType: 'dinner',
        title: t.dinner,
        time: '19:00 - 19:30',
        powerPercent: 20,
        totalCalories: Math.round(targetCalories * 0.20),
        totalGrams: dinnerItems.reduce((sum, item) => sum + item.grams, 0),
        items: dinnerItems,
      },
    ];

    return {
      bmr,
      tdee,
      targetCalories,
      waterLitres,
      estimatedWeeks,
      bmi,
      bmiStatus,
      aiRecommendation,
      menuBadge,
      macros: {
        proteinGrams,
        carbsGrams,
        fatGrams,
        proteinPct: 30,
        carbsPct: 45,
        fatPct: 25,
      },
      meals,
    };
  };

  const plan = React.useMemo(
    () => calculatePlan(),
    [userProfile, lang, planVariationIndex, ageInput, heightInput, currentWeightInput, targetWeightInput]
  );

  const handleRefreshMeals = () => {
    setIsRefreshingPlan(true);
    setTimeout(() => {
      setPlanVariationIndex((prev) => prev + 1);
      setIsRefreshingPlan(false);
    }, 450);
  };

  const handleCopyPlan = () => {
    const mealSummaryText = plan.meals
      .map(
        (m) =>
          `${m.title} (${m.powerPercent}% Quvvat): ` +
          m.items.map((i) => `${i.grams}g ${i.name}`).join(' + ')
      )
      .join('\n');

    const text = `=== EDA AI Ovqat Rejimi: ${plan.menuBadge} (${userProfile.currentWeightKg}kg -> ${userProfile.targetWeightKg}kg) ===
Kunlik Kaloriya: ${plan.targetCalories} kcal
Kunlik Suv: ${plan.waterLitres} Litr
Maqsadga erishish davri: ${plan.estimatedWeeks} haftada

${mealSummaryText}`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredMeals =
    activeMealTab === 'all'
      ? plan.meals
      : plan.meals.filter((m) => m.mealType === activeMealTab);

  return (
    <section id="calculator" className="py-12 md:py-20 relative overflow-hidden">
      {/* Background ambient glow circles */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Animated Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold border border-emerald-500/20 shadow-sm mb-3"
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span>AI Diet & Macro Engine</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            <span className="shimmer-text drop-shadow-sm">
              {t.calcTitle}
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-medium">
            {t.calcSubtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Form Column */}
          <div className="lg:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800/90 shadow-2xl shadow-zinc-900/5 backdrop-blur-xl relative overflow-hidden group hover:border-emerald-500/40 transition-colors"
            >
              {/* Subtle card glow accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all pointer-events-none" />

              <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center justify-between mb-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <Scale className="w-5 h-5" />
                  </div>
                  <span>{lang === 'en' ? 'Enter Your Parameters' : lang === 'ru' ? 'Введите Ваши Параметры' : 'Parametrlaringizni Kiriting'}</span>
                </div>
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              </h3>

              <div id="calc-form-container" className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    {lang === 'en' ? 'Your Name' : lang === 'ru' ? 'Ваше имя' : 'Ismingiz'}
                  </label>
                  <input
                    type="text"
                    value={userProfile.name}
                    onChange={(e) => {
                      setUserProfile((p) => ({ ...p, name: e.target.value }));
                      if (e.target.value.trim() !== '') setShowValidationErrors(false);
                    }}
                    placeholder={lang === 'en' ? 'Enter your name' : lang === 'ru' ? 'Введите ваше имя' : 'Ismingizni kiriting'}
                    className={`w-full px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:ring-2 transition-all hover:border-emerald-500/40 ${
                      showValidationErrors && (!userProfile.name || userProfile.name.trim() === '')
                        ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                        : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-emerald-500'
                    }`}
                  />
                  {showValidationErrors && (!userProfile.name || userProfile.name.trim() === '') && (
                    <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                      {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                    </p>
                  )}
                </div>

                {/* Gender iOS Style Segmented Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{lang === 'en' ? 'Gender' : lang === 'ru' ? 'Пол' : 'Jinsingiz'}</span>
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      iOS Design
                    </span>
                  </label>

                  <div className="grid grid-cols-2 gap-3 p-1.5 rounded-2xl bg-zinc-100/90 dark:bg-zinc-800/80 border border-zinc-200/90 dark:border-zinc-700/80 backdrop-blur-md shadow-inner">
                    {/* Male Option */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setUserProfile((p) => ({ ...p, gender: 'male' }))}
                      className={`relative py-3 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2.5 overflow-hidden ${
                        (userProfile.gender || 'male') === 'male'
                          ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-emerald-500/40 shadow-lg shadow-emerald-500/10 ring-2 ring-emerald-500'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-white/50 dark:hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      {/* React Icons Badge */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-inner transition-transform ${
                        (userProfile.gender || 'male') === 'male'
                          ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white scale-110 shadow-emerald-500/30 ring-2 ring-white dark:ring-zinc-900'
                          : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                      }`}>
                        <IoMale size={20} />
                      </div>
                      <span className="font-extrabold tracking-tight">
                        {lang === 'en' ? 'Male' : lang === 'ru' ? 'Мужской' : 'Erkak'}
                      </span>
                      {(userProfile.gender || 'male') === 'male' && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                    </motion.button>

                    {/* Female Option */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setUserProfile((p) => ({ ...p, gender: 'female' }))}
                      className={`relative py-3 px-3.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-2.5 overflow-hidden ${
                        userProfile.gender === 'female'
                          ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white border border-emerald-500/40 shadow-lg shadow-emerald-500/10 ring-2 ring-emerald-500'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-white/50 dark:hover:bg-zinc-800/50 border border-transparent'
                      }`}
                    >
                      {/* React Icons Badge */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-inner transition-transform ${
                        userProfile.gender === 'female'
                          ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-white scale-110 shadow-emerald-500/30 ring-2 ring-white dark:ring-zinc-900'
                          : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
                      }`}>
                        <IoFemale size={20} />
                      </div>
                      <span className="font-extrabold tracking-tight">
                        {lang === 'en' ? 'Female' : lang === 'ru' ? 'Женский' : 'Ayol'}
                      </span>
                      {userProfile.gender === 'female' && (
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                    </motion.button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Age */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t.labelAge}</span>
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="22"
                      value={ageInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setAgeInput(val);
                        const num = parseInt(val, 10);
                        setUserProfile((p) => ({ ...p, age: isNaN(num) ? 0 : num }));
                        if (val.trim() !== '') setShowValidationErrors(false);
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 transition-all hover:border-emerald-500/40 ${
                        showValidationErrors && (!ageInput || ageInput.trim() === '' || userProfile.age <= 0)
                          ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-emerald-500'
                      }`}
                    />
                    {showValidationErrors && (!ageInput || ageInput.trim() === '' || userProfile.age <= 0) && (
                      <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                        {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                      </p>
                    )}
                  </div>

                  {/* Height */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1">
                      <Ruler className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{t.labelHeight}</span>
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="1.70"
                      value={heightInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setHeightInput(val);
                        const meters = parseHeightToMeters(val);
                        if (meters > 0) {
                          setUserProfile((p) => ({ ...p, heightMeters: meters }));
                        }
                        if (val.trim() !== '') setShowValidationErrors(false);
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl text-sm font-bold focus:outline-none focus:ring-2 transition-all hover:border-emerald-500/40 ${
                        showValidationErrors && (!heightInput || heightInput.trim() === '' || userProfile.heightMeters <= 0)
                          ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-emerald-500'
                      }`}
                    />
                    {showValidationErrors && (!heightInput || heightInput.trim() === '' || userProfile.heightMeters <= 0) && (
                      <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                        {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {/* Current Weight */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                      {t.labelCurrentWeight}
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="65"
                      value={currentWeightInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setCurrentWeightInput(val);
                        const num = parseNumber(val);
                        setUserProfile((p) => ({ ...p, currentWeightKg: num }));
                        if (val.trim() !== '') setShowValidationErrors(false);
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl text-base font-extrabold focus:outline-none focus:ring-2 transition-all hover:border-emerald-500/40 ${
                        showValidationErrors && (!currentWeightInput || currentWeightInput.trim() === '' || userProfile.currentWeightKg <= 0)
                          ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-emerald-600 dark:text-emerald-400 focus:ring-emerald-500'
                      }`}
                    />
                    {showValidationErrors && (!currentWeightInput || currentWeightInput.trim() === '' || userProfile.currentWeightKg <= 0) && (
                      <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                        {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                      </p>
                    )}
                  </div>

                  {/* Target Weight */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                      {t.labelTargetWeight}
                    </label>
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="58"
                      value={targetWeightInput}
                      onChange={(e) => {
                        const val = e.target.value;
                        setTargetWeightInput(val);
                        const num = parseNumber(val);
                        setUserProfile((p) => ({ ...p, targetWeightKg: num }));
                        if (val.trim() !== '') setShowValidationErrors(false);
                      }}
                      className={`w-full px-4 py-2.5 rounded-xl text-base font-extrabold focus:outline-none focus:ring-2 transition-all hover:border-emerald-500/40 ${
                        showValidationErrors && (!targetWeightInput || targetWeightInput.trim() === '' || userProfile.targetWeightKg <= 0)
                          ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                          : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-teal-600 dark:text-teal-400 focus:ring-emerald-500'
                      }`}
                    />
                    {showValidationErrors && (!targetWeightInput || targetWeightInput.trim() === '' || userProfile.targetWeightKg <= 0) && (
                      <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                        {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Goal Reason Text */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
                    {t.labelReason}
                  </label>
                  <textarea
                    rows={2}
                    value={userProfile.reason}
                    onChange={(e) => {
                      setUserProfile((p) => ({ ...p, reason: e.target.value }));
                      if (e.target.value.trim() !== '') setShowValidationErrors(false);
                    }}
                    placeholder={t.reasonPlaceholder}
                    className={`w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 resize-none transition-all hover:border-emerald-500/40 ${
                      showValidationErrors && (!userProfile.reason || userProfile.reason.trim() === '')
                        ? 'bg-red-500/10 dark:bg-red-500/10 border-2 border-red-500 text-red-500 dark:text-red-400 focus:ring-red-500'
                        : 'bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white focus:ring-emerald-500'
                    }`}
                  />
                  {showValidationErrors && (!userProfile.reason || userProfile.reason.trim() === '') && (
                    <p className="text-red-500 dark:text-red-400 text-xs font-bold mt-1.5 flex items-center gap-1 animate-pulse">
                      {lang === 'en' ? '⚠️ Please fill this out!' : lang === 'ru' ? '⚠️ Заполните это поле!' : '⚠️ Shu yerni to\'ldiring!'}
                    </p>
                  )}
                </div>

                {/* Activity Level */}
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t.activityLabel}</span>
                  </label>
                  <select
                    value={userProfile.activityLevel}
                    onChange={(e) =>
                      setUserProfile((p) => ({
                        ...p,
                        activityLevel: e.target.value as UserProfile['activityLevel'],
                      }))
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all hover:border-emerald-500/40"
                  >
                    <option value="sedentary">{t.actSedentary}</option>
                    <option value="light">{t.actLight}</option>
                    <option value="moderate">{t.actModerate}</option>
                    <option value="active">{t.actActive}</option>
                  </select>
                </div>

                {/* Calculate Meal Plan Button */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const nameErr = !userProfile.name || userProfile.name.trim() === '';
                    const ageErr = !ageInput || ageInput.trim() === '' || userProfile.age <= 0;
                    const heightErr = !heightInput || heightInput.trim() === '' || userProfile.heightMeters <= 0;
                    const curWeightErr = !currentWeightInput || currentWeightInput.trim() === '' || userProfile.currentWeightKg <= 0;
                    const tarWeightErr = !targetWeightInput || targetWeightInput.trim() === '' || userProfile.targetWeightKg <= 0;
                    const reasonErr = !userProfile.reason || userProfile.reason.trim() === '';

                    if (nameErr || ageErr || heightErr || curWeightErr || tarWeightErr || reasonErr) {
                      setShowValidationErrors(true);
                      const formEl = document.getElementById('calc-form-container');
                      if (formEl) {
                        formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                      return;
                    }

                    setShowValidationErrors(false);
                    const resultEl = document.getElementById('ai-assessment-card') || document.getElementById('today-food-section') || document.getElementById('meal-plan-results');
                    if (resultEl) {
                      resultEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="relative overflow-hidden w-full mt-2 py-3.5 px-5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 text-zinc-950 font-black text-sm shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <motion.div
                    animate={{
                      x: ['-100%', '200%'],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      repeatDelay: 1,
                      ease: 'easeInOut',
                    }}
                    className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent transform -skew-x-12"
                  />
                  <Sparkles className="w-4 h-4 fill-zinc-950 group-hover:rotate-12 transition-transform" />
                  <span>{t.calcSubmitBtn}</span>
                </motion.button>
              </div>
            </motion.div>

            {/* Healthy Foods Showcase & Quick Info Card (Left Column) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
              className="p-6 rounded-3xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800/90 shadow-xl space-y-5 backdrop-blur-xl"
            >
              <div className="pb-3 border-b border-zinc-100 dark:border-zinc-800 flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-emerald-500" />
                    <span>{t.leftFoodsTitle}</span>
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t.leftFoodsSubtitle}
                  </p>
                </div>

                {/* Action Buttons: Refresh & Add Custom */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={handleRefreshShowcase}
                    disabled={isRefreshingShowcase}
                    className="p-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                    title={lang === 'en' ? 'Refresh showcase dishes' : lang === 'ru' ? 'Обновить блюда' : "Boshqa taomlarni ko'rish"}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingShowcase ? 'animate-spin text-emerald-500' : ''}`} />
                    <span className="hidden sm:inline">{lang === 'en' ? 'Refresh' : lang === 'ru' ? 'Обновить' : 'Yangilash'}</span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => setIsAddShowcaseOpen(true)}
                    className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold transition-all cursor-pointer flex items-center gap-1 text-xs shadow-md shadow-emerald-500/20"
                    title={lang === 'en' ? 'Add custom food' : lang === 'ru' ? 'Добавить блюдо' : "Yangi mahsulot qo'shish"}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{lang === 'en' ? 'Add' : lang === 'ru' ? 'Добавить' : 'Qo\'shish'}</span>
                  </motion.button>
                </div>
              </div>

              {/* Food Photos Grid (Clickable & Rotating) - Expanded 6 Items */}
              <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
                {Array.from({ length: Math.min(6, showcaseList.length) }).map((_, i) => {
                  const food = showcaseList[(showcaseStartIndex + i) % showcaseList.length];
                  if (!food) return null;
                  return (
                    <motion.button
                      key={food.id + '-' + i}
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setSelectedShowcaseFood(food)}
                      className="group relative text-left rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition-all hover:shadow-lg hover:shadow-emerald-500/10 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      <div className="relative h-28 sm:h-32 overflow-hidden">
                        <img
                          src={food.image}
                          alt={food.name[lang] || food.name.uz}
                          referrerPolicy="no-referrer"
                          crossOrigin="anonymous"
                          onError={handleImageError}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md text-[9px] font-extrabold text-white border border-white/20">
                          {food.category[lang] || food.category.uz || (lang === 'en' ? 'Healthy' : lang === 'ru' ? 'Полезно' : 'Sog\'lom')}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-zinc-950 font-bold text-[10px] flex items-center gap-1 shadow-md">
                            <Eye className="w-3 h-3" />
                            <span>{lang === 'en' ? 'Details' : lang === 'ru' ? 'Подробнее' : 'Batafsil'}</span>
                          </span>
                        </div>
                      </div>
                      <div className="p-2.5">
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-white truncate group-hover:text-emerald-500 transition-colors">
                          {food.name[lang] || food.name.uz}
                        </h4>
                        <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 flex items-center justify-between">
                          <span>{food.weight}</span>
                          <span className="font-extrabold">{food.calories} kcal</span>
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Results Output Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* AI Diagnostika & Tana Tahlili Summary Card */}
            <motion.div
              id="ai-assessment-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 text-white border border-emerald-500/30 shadow-2xl relative overflow-hidden group scroll-mt-24"
            >
              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 space-y-5">
                {/* Header Badge */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-inner">
                      <Brain className="w-6 h-6 animate-pulse" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                          {lang === 'en' ? 'AI Assessment & Body Analysis' : lang === 'ru' ? 'ИИ Диагностика и Анализ Тела' : 'AI Diagnostika & Tana Tahlili'}
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          {lang === 'en' ? 'Live Analysis' : lang === 'ru' ? 'Живой анализ' : 'Jonli Tahlil'}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {lang === 'en' ? 'Medical-grade formula tailored to your parameters' : lang === 'ru' ? 'Расчет по медицинским формулам на основе ваших данных' : 'Siz kiritgan vazn va bo\'y bo\'yicha aniq hisob-kitob'}
                      </p>
                    </div>
                  </div>

                  {/* Profile Quick Pill */}
                  <div className="px-3.5 py-1.5 rounded-2xl bg-zinc-800/80 border border-zinc-700/80 text-xs font-semibold text-zinc-300 flex items-center gap-2 self-start sm:self-auto">
                    <User className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {userProfile.name || (lang === 'en' ? 'User' : lang === 'ru' ? 'Пользователь' : 'Foydalanuvchi')} • {userProfile.age || 22} {lang === 'en' ? 'years old' : lang === 'ru' ? 'лет' : 'yosh'} ({userProfile.currentWeightKg} kg)
                    </span>
                  </div>
                </div>

                {/* AI Recommendation Message */}
                <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 text-xs sm:text-sm text-emerald-100 font-medium leading-relaxed flex items-start gap-3 shadow-inner">
                  <Sparkles className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <span className="font-bold text-emerald-400 block mb-1">
                      🤖 {lang === 'en' ? 'AI Personal Health & Diet Recommendation:' : lang === 'ru' ? 'Рекомендация ИИ по питанию:' : 'AI Shaxsiy Tavsiyasi:'}
                    </span>
                    {plan.aiRecommendation}
                  </div>
                </div>

                {/* 4 Core Dynamic Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {/* BMI Card */}
                  <div className="p-3.5 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                      <span>BMI Index</span>
                      <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    </span>
                    <div className="mt-2">
                      <div className="text-xl sm:text-2xl font-black text-white">
                        {plan.bmi} <span className="text-xs text-zinc-400 font-normal">kg/m²</span>
                      </div>
                      <span className={`inline-block mt-1 text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                        plan.bmi < 18.5
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                          : plan.bmi <= 24.9
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      }`}>
                        {plan.bmiStatus}
                      </span>
                    </div>
                  </div>

                  {/* Target Calories */}
                  <div className="p-3.5 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                      <span>{lang === 'en' ? 'Target Daily' : lang === 'ru' ? 'Целевой рацион' : 'Kunlik Rejim'}</span>
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                    </span>
                    <div className="mt-2">
                      <div className="text-xl sm:text-2xl font-black text-emerald-400">
                        {plan.targetCalories} <span className="text-xs text-zinc-400 font-normal">kcal</span>
                      </div>
                      <span className="inline-block mt-1 text-[10px] font-semibold text-zinc-400">
                        BMR: {plan.bmr} • TDEE: {plan.tdee}
                      </span>
                    </div>
                  </div>

                  {/* Recommended Water */}
                  <div className="p-3.5 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                      <span>{lang === 'en' ? 'Daily Water' : lang === 'ru' ? 'Вода в день' : 'Kunlik Suv'}</span>
                      <Droplets className="w-3.5 h-3.5 text-sky-400" />
                    </span>
                    <div className="mt-2">
                      <div className="text-xl sm:text-2xl font-black text-sky-400">
                        {plan.waterLitres} <span className="text-xs text-zinc-400 font-normal">{lang === 'en' ? 'Liters' : lang === 'ru' ? 'Литров' : 'Litr'}</span>
                      </div>
                      <span className="inline-block mt-1 text-[10px] font-semibold text-zinc-400">
                        ~{Math.round(plan.waterLitres * 4)} {lang === 'en' ? 'glasses' : lang === 'ru' ? 'стаканов' : 'stakan'}
                      </span>
                    </div>
                  </div>

                  {/* Duration Period */}
                  <div className="p-3.5 rounded-2xl bg-zinc-800/60 border border-zinc-700/60 flex flex-col justify-between">
                    <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider flex items-center justify-between">
                      <span>{lang === 'en' ? 'Duration' : lang === 'ru' ? 'Период' : 'Kutilayotgan Muddat'}</span>
                      <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
                    </span>
                    <div className="mt-2">
                      <div className="text-xl sm:text-2xl font-black text-teal-300">
                        {plan.estimatedWeeks} <span className="text-xs text-zinc-400 font-normal">{lang === 'en' ? 'Weeks' : lang === 'ru' ? 'Недель' : 'Hafta'}</span>
                      </div>
                      <span className="inline-block mt-1 text-[10px] font-semibold text-zinc-400">
                        {userProfile.currentWeightKg}kg ➔ {userProfile.targetWeightKg}kg
                      </span>
                    </div>
                  </div>
                </div>

                {/* Macro Target Distribution */}
                <div className="p-4 rounded-2xl bg-zinc-800/40 border border-zinc-700/40 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-zinc-300">
                    <span>{lang === 'en' ? 'Macro Target Ratio:' : lang === 'ru' ? 'Баланс макронутриентов:' : 'Kunlik Ozuqa Makronutrientlari:'}</span>
                    <span className="text-emerald-400 font-mono">100% {lang === 'en' ? 'Balance' : lang === 'ru' ? 'Баланс' : 'Muvozanat'}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                      <span className="text-[10px] font-extrabold uppercase text-emerald-400 block">{lang === 'en' ? 'Protein' : lang === 'ru' ? 'Белки' : 'Oqsil'} (30%)</span>
                      <span className="text-sm font-black text-white">{plan.macros.proteinGrams}g</span>
                    </div>
                    <div className="p-2 rounded-xl bg-teal-500/10 border border-teal-500/20">
                      <span className="text-[10px] font-extrabold uppercase text-teal-400 block">{lang === 'en' ? 'Carbs' : lang === 'ru' ? 'Углеводы' : 'Uglevod'} (45%)</span>
                      <span className="text-sm font-black text-white">{plan.macros.carbsGrams}g</span>
                    </div>
                    <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                      <span className="text-[10px] font-extrabold uppercase text-amber-400 block">{lang === 'en' ? 'Fats' : lang === 'ru' ? 'Жиры' : 'Yog\'lar'} (25%)</span>
                      <span className="text-sm font-black text-white">{plan.macros.fatGrams}g</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            {/* Today's Eaten Food Logger (Bugun Yegan Ovqatlaringiz) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="p-6 rounded-3xl bg-white/90 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800/90 shadow-xl space-y-5 backdrop-blur-xl relative overflow-hidden group hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-100 dark:border-zinc-800">
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      <Utensils className="w-5 h-5" />
                    </div>
                    <span>{t.todayFoodTitle}</span>
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {t.todayFoodSubtitle}
                  </p>
                </div>

                {/* Animated Progress Badges */}
                <div className="flex items-center gap-2 shrink-0">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold flex items-center gap-1.5 shadow-sm"
                  >
                    <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 animate-bounce-slow" />
                    <span>{t.eatenTotal}: {loggedFoods.reduce((sum, item) => sum + item.calories, 0)} / {plan.targetCalories} kcal</span>
                  </motion.div>
                </div>
              </div>

              {/* Calorie Progress Bar with Glow */}
              {(() => {
                const totalCal = loggedFoods.reduce((sum, item) => sum + item.calories, 0);
                const pct = Math.min(100, Math.round((totalCal / (plan.targetCalories || 1)) * 100));
                const rem = Math.max(0, plan.targetCalories - totalCal);

                return (
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {t.targetCal}: {plan.targetCalories} kcal
                      </span>
                      <span className={pct > 100 ? 'text-red-500 font-extrabold' : 'text-emerald-500 font-extrabold'}>
                        {pct}% ({rem} kcal {t.remainingCal})
                      </span>
                    </div>
                    <div className="h-3.5 w-full bg-zinc-100 dark:bg-zinc-800/90 rounded-full overflow-hidden p-0.5 border border-zinc-200/50 dark:border-zinc-700/50 relative">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
                        className={`h-full rounded-full relative transition-all ${
                          pct > 100
                            ? 'bg-red-500 shadow-sm shadow-red-500/50'
                            : pct > 85
                            ? 'bg-amber-500 shadow-sm shadow-amber-500/50'
                            : 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 shadow-sm shadow-emerald-500/50'
                        }`}
                      >
                        {/* Animated pulsing dot head */}
                        <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-white rounded-full shadow-md animate-pulse" />
                      </motion.div>
                    </div>
                  </div>
                );
              })()}

              {/* Add Food Input Form */}
              <form onSubmit={handleAddLoggedFood} className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                  <PlusCircle className="w-4 h-4 text-emerald-500" />
                  <span>{t.quickAddTitle}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  {/* Food Name */}
                  <div className="sm:col-span-5">
                    <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                      {t.foodNameLabel}
                    </label>
                    <input
                      type="text"
                      value={newFoodName}
                      onChange={(e) => setNewFoodName(e.target.value)}
                      placeholder={lang === 'en' ? 'e.g., Chicken Breast, Osh' : lang === 'ru' ? 'Например: Плов, Грудка' : 'Masalan: Osh, Tovuq go\'shti'}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all hover:border-emerald-500/40"
                      required
                    />
                  </div>

                  {/* Meal Type */}
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                      {t.mealTypeLabel}
                    </label>
                    <select
                      value={newFoodMealType}
                      onChange={(e) => setNewFoodMealType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all hover:border-emerald-500/40"
                    >
                      <option value="breakfast">{t.breakfast}</option>
                      <option value="lunch">{t.lunch}</option>
                      <option value="dinner">{t.dinner}</option>
                      <option value="snack">{t.snack}</option>
                    </select>
                  </div>

                  {/* Grams */}
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-zinc-400 mb-1">
                      {t.gramsLabel}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        min="1"
                        value={newFoodGrams}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : parseInt(e.target.value, 10);
                          setNewFoodGrams(val);
                          if (typeof val === 'number') {
                            setNewFoodCalories(Math.round(val * 1.5));
                          }
                        }}
                        placeholder="150"
                        className="w-full px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-5 transition-all hover:border-emerald-500/40"
                      />
                      <span className="absolute right-2 top-2 text-[10px] font-bold text-zinc-400">g</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="sm:col-span-2 flex items-end">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      className="w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs flex items-center justify-center gap-1 shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.addFoodBtn}</span>
                    </motion.button>
                  </div>
                </div>
              </form>

              {/* Logged Foods List */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-zinc-500 dark:text-zinc-400 px-1">
                  <span>{lang === 'en' ? 'Today\'s Eaten Foods List' : lang === 'ru' ? 'Список съеденных блюд' : 'Bugungi Yegan Ovqatlaringiz Ro\'yxati'} ({loggedFoods.length})</span>
                  <span className="font-bold text-zinc-700 dark:text-zinc-300">
                    {lang === 'en' ? 'Total Weight:' : lang === 'ru' ? 'Общий вес:' : 'Jami Og\'irlik:'} {loggedFoods.reduce((sum, item) => sum + item.grams, 0)}g
                  </span>
                </div>

                {loggedFoods.length === 0 ? (
                  <div className="text-center py-6 px-4 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 text-zinc-400 text-xs font-medium">
                    {t.noFoodsLogged}
                  </div>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                    <AnimatePresence>
                      {loggedFoods.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, y: -10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, x: -30, scale: 0.95 }}
                          transition={{ duration: 0.2 }}
                          whileHover={{ x: 2 }}
                          className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/50 hover:border-emerald-500/40 transition-all group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0">
                              <Utensils className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                                  {item.name}
                                </h4>
                                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                                  {t[item.mealType] || item.mealType}
                                </span>
                              </div>
                              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                                {item.grams} gramm • {item.calories} kcal • {item.time}
                              </p>
                            </div>
                          </div>

                          <motion.button
                            whileTap={{ scale: 0.85 }}
                            type="button"
                            onClick={() => handleRemoveLoggedFood(item.id)}
                            className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-red-500/10 transition-all opacity-80 group-hover:opacity-100 cursor-pointer"
                            title="O'chirish"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Useful Nutrition Info Tips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs leading-relaxed font-medium transition-transform shadow-sm">
                {t.leftTip1}
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-800 dark:text-teal-300 text-xs leading-relaxed font-medium transition-transform shadow-sm">
                {t.leftTip2}
              </motion.div>
              <motion.div whileHover={{ y: -2 }} className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs leading-relaxed font-medium transition-transform shadow-sm">
                {t.leftTip3}
              </motion.div>
            </div>

            {/* 2 Interactive Feature Buttons Side-by-Side Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Button 1: Daily Water & Discipline Routine */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setIsWaterModalOpen(true)}
                className="p-5 rounded-3xl bg-gradient-to-r from-sky-600 via-teal-600 to-emerald-600 text-white shadow-xl hover:shadow-2xl hover:shadow-sky-500/20 transition-all flex items-center justify-between group cursor-pointer border border-sky-400/30 text-left h-full"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md text-white shadow-inner group-hover:scale-110 transition-transform shrink-0">
                    <Droplets className="w-5 h-5 animate-bounce" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-black tracking-tight text-white flex items-center gap-1 truncate">
                      <span className="truncate">{lang === 'en' ? 'Daily Water & Discipline' : lang === 'ru' ? 'График Воды и Интизом' : 'Kunlik Suv va Intizom Tartibi'}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
                    </h3>
                    <p className="text-[11px] text-sky-100/90 font-medium mt-0.5 line-clamp-1">
                      {lang === 'en' ? 'Hydration timeline & rules' : lang === 'ru' ? 'График гидратации и правила' : 'Kunlik suv grafigi va oltin qoidalar'}
                    </p>
                  </div>
                </div>
                <div className="px-2.5 py-1.5 rounded-xl bg-white/20 backdrop-blur-md text-[11px] font-bold text-white border border-white/30 shrink-0 group-hover:bg-white group-hover:text-sky-700 transition-all flex items-center gap-1 ml-2">
                  <span>{lang === 'en' ? 'Open' : lang === 'ru' ? 'Открыть' : 'O\'tish'}</span>
                  <TrendingUp className="w-3 h-3" />
                </div>
              </motion.button>

              {/* Button 2: Daily Personal Meal Plan */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setIsMealPlanModalOpen(true)}
                className="p-5 rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white shadow-xl hover:shadow-2xl hover:shadow-emerald-500/20 transition-all flex items-center justify-between group cursor-pointer border border-emerald-400/30 text-left h-full"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-md text-white shadow-inner group-hover:scale-110 transition-transform shrink-0">
                    <UtensilsCrossed className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-sm font-black tracking-tight text-white flex items-center gap-1 truncate">
                      <span className="truncate">{t.resultTitle}</span>
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse shrink-0" />
                    </h3>
                    <p className="text-[11px] text-emerald-100/90 font-medium mt-0.5 line-clamp-1">
                      {lang === 'en' ? 'Personal meal plan & grams' : lang === 'ru' ? 'Персональный рацион' : 'Kunlik ovqatlanish va grammlar'}
                    </p>
                  </div>
                </div>
                <div className="px-2.5 py-1.5 rounded-xl bg-white/20 backdrop-blur-md text-[11px] font-bold text-white border border-white/30 shrink-0 group-hover:bg-white group-hover:text-emerald-700 transition-all flex items-center gap-1 ml-2">
                  <span>{lang === 'en' ? 'Open' : lang === 'ru' ? 'Открыть' : 'Rejimni Ochish'}</span>
                  <TrendingUp className="w-3 h-3" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Water & Discipline Routine Modal Overlay (Root Level) */}
      <AnimatePresence>
        {isWaterModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWaterModalOpen(false)}
              className="fixed inset-0 bg-black/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-sky-500/30 text-white shadow-2xl space-y-6 z-10 my-auto"
            >
              <button
                type="button"
                onClick={() => setIsWaterModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors cursor-pointer z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 pb-4 border-b border-zinc-800">
                <div className="p-3 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
                  <Droplets className="w-6 h-6 animate-bounce" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-white">
                    {lang === 'en' ? 'AI Hydration & Habit Schedule' : lang === 'ru' ? 'График Гидратации и Привычек' : 'Kunlik Suv va Intizom Tartibi'}
                  </h3>
                  <p className="text-xs text-zinc-400">
                    {lang === 'en' ? 'Optimal daily routine for high metabolism' : lang === 'ru' ? 'Оптимальный режим для ускорения обмена веществ' : 'Metabolizmni maksimal tezlashtiruvchi rejim'}
                  </p>
                </div>
              </div>

              {/* Water Timeline */}
              <div className="space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-sky-400 block">
                  💧 {lang === 'en' ? 'Hydration Timeline:' : lang === 'ru' ? 'График приема воды:' : 'Kunlik Suv Grafigi:'}
                </span>

                <div className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm">
                  <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sky-400 text-sm">07:30</span>
                      <span className="text-zinc-200 font-medium">
                        {lang === 'en' ? '1st glass of warm water (Metabolism kickstart)' : lang === 'ru' ? '1-й стакан теплой воды (Запуск метаболизма)' : '1-stakan iliq suv (Metabolizmni uyg\'otish)'}
                      </span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                  </div>

                  <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sky-400 text-sm">11:30</span>
                      <span className="text-zinc-200 font-medium">
                        {lang === 'en' ? '2nd glass with lemon (Energy & alertness)' : lang === 'ru' ? '2-й стакан воды с лимоном (Бодрость и энергия)' : '2-stakan limonli suv (Tetiklik va energiya)'}
                      </span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                  </div>

                  <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sky-400 text-sm">14:30</span>
                      <span className="text-zinc-200 font-medium">
                        {lang === 'en' ? '3rd glass of fresh water (After lunch)' : lang === 'ru' ? '3-й стакан чистой воды (После обеда)' : '3-stakan toza suv (Tushlikdan keyin)'}
                      </span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                  </div>

                  <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sky-400 text-sm">18:00</span>
                      <span className="text-zinc-200 font-medium">
                        {lang === 'en' ? '4th glass of green tea / water (Metabolic rate)' : lang === 'ru' ? '4-й стакан зеленого чая / воды (Обмен веществ)' : '4-stakan ko\'k choy / suv (Moddalar almashinuvi)'}
                      </span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                  </div>

                  <div className="p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-sky-400 text-sm">20:30</span>
                      <span className="text-zinc-200 font-medium">
                        {lang === 'en' ? '5th glass of warm water (Evening digestion)' : lang === 'ru' ? '5-й стакан теплой воды (Легкое вечернее пищеварение)' : '5-stakan iliq suv (Kechki hazmni yengillatish)'}
                      </span>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-sky-400 shrink-0" />
                  </div>
                </div>
              </div>

              {/* 4 Golden Health Rules */}
              <div className="pt-4 border-t border-zinc-800 space-y-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 block">
                  🌟 {lang === 'en' ? '4 Golden Metabolism Principles:' : lang === 'ru' ? '4 Золотых Правила Метаболизма:' : '4 Oltin Metabolizm Qoidasi:'}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-2xl bg-zinc-800/80 border border-zinc-700/80">
                    <span className="font-bold text-emerald-400 text-sm block mb-1">
                      ⏱️ {lang === 'en' ? '20-Minute Rule' : lang === 'ru' ? 'Правило 20 минут' : '20-Daqiqa Qoidasi'}
                    </span>
                    <span className="text-zinc-300 leading-relaxed">
                      {lang === 'en' ? 'Chewing slowly allows satiety signals to reach your brain on time.' : lang === 'ru' ? 'Медленное пережевывание помогает мозгу вовремя получить сигнал сытости.' : 'Ovqatni sekin chaynash miya to\'qlik signalini o\'z vaqtida olishiga yordam beradi.'}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-800/80 border border-zinc-700/80">
                    <span className="font-bold text-teal-400 text-sm block mb-1">
                      🥗 {lang === 'en' ? '50% Vegetables' : lang === 'ru' ? '50% Овощей' : '50% Sabzavot'}
                    </span>
                    <span className="text-zinc-300 leading-relaxed">
                      {lang === 'en' ? 'Fill 50% of your main meal plate with fresh greens & vegetables.' : lang === 'ru' ? 'Заполните 50% вашей тарелки зеленью и свежими овощами.' : 'Har bir asosiy taom likopchasining 50% qismini ko\'kat va salat egallasiz.'}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-800/80 border border-zinc-700/80">
                    <span className="font-bold text-amber-400 text-sm block mb-1">
                      🌙 {lang === 'en' ? '9 PM Cutoff' : lang === 'ru' ? 'Лимит 21:00' : '21:00 Cheklovi'}
                    </span>
                    <span className="text-zinc-300 leading-relaxed">
                      {lang === 'en' ? 'Stop eating 2-3 hours before sleep to let digestion rest.' : lang === 'ru' ? 'Прекратите прием пищи за 2-3 часа до сна для отдыха ЖКТ.' : 'Uyqudan kamida 2-3 soat oldin ovqatlanish to\'xtatilib, oshqozon dam oladi.'}
                    </span>
                  </div>

                  <div className="p-3 rounded-2xl bg-zinc-800/80 border border-zinc-700/80">
                    <span className="font-bold text-purple-400 text-sm block mb-1">
                      🚶 {lang === 'en' ? '100 Steps Walk' : lang === 'ru' ? '100 Шагов Прогулки' : '100 Qadam Harakat'}
                    </span>
                    <span className="text-zinc-300 leading-relaxed">
                      {lang === 'en' ? 'A 10-15 min light walk post-meal stabilizes blood sugar levels.' : lang === 'ru' ? '10-15 минут прогулки после еды нормализуют уровень сахара в крови.' : 'Ovqatdan so\'ng 10-15 daqiqa piyoda yurish qondagi shakarni mo\'tadil tutadi.'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWaterModalOpen(false)}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                {lang === 'en' ? 'Close Guide' : lang === 'ru' ? 'Закрыть' : 'Tushundim, yopish'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Daily Meal Plan Modal Overlay (Root Level) */}
      <AnimatePresence>
        {isMealPlanModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMealPlanModalOpen(false)}
              className="fixed inset-0 bg-black/80"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-zinc-900 border border-emerald-500/30 text-white shadow-2xl space-y-6 z-10 my-auto"
            >
              <button
                type="button"
                onClick={() => setIsMealPlanModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors z-10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-800 pr-8">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <UtensilsCrossed className="w-5 h-5 text-emerald-400" />
                    <span>{t.resultTitle}</span>
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Aniq grammlar va kuch (energiya) ulushi ko'rsatilgan
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={handleRefreshMeals}
                    disabled={isRefreshingPlan}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs shadow-md shadow-emerald-500/20 transition-all cursor-pointer disabled:opacity-50"
                    title="Yangi muqobil ovqatlar menyusini yuklash"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingPlan ? 'animate-spin' : ''}`} />
                    <span>
                      {isRefreshingPlan
                        ? (lang === 'en' ? 'Generating...' : lang === 'ru' ? 'Обновление...' : 'Yangilanmoqda...')
                        : (lang === 'en' ? 'Refresh Meals 🎲' : lang === 'ru' ? 'Обновить меню 🎲' : 'Ovqatlarni Yangilash 🎲')}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyPlan}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 transition-colors border border-zinc-700 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{lang === 'en' ? 'Copied!' : lang === 'ru' ? 'Скопировано!' : 'Nusxalandi!'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{lang === 'en' ? 'Copy Plan' : lang === 'ru' ? 'Копировать рацион' : 'Rejimni Nusxalash'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Active Menu Variant Badge */}
              <div className="flex items-center justify-between gap-2 p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
                  <span className="text-xs font-bold text-emerald-300">
                    {plan.menuBadge}
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-400 bg-zinc-950 px-2.5 py-0.5 rounded-lg border border-emerald-500/20 shrink-0">
                  {lang === 'en' ? 'Variant' : lang === 'ru' ? 'Вариант' : 'Variant'}: #{(planVariationIndex % 6) + 1}
                </span>
              </div>

              {/* Meal Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
                {['all', 'breakfast', 'lunch', 'snack', 'dinner'].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveMealTab(tab)}
                    className={`px-3.5 py-2 rounded-xl font-bold capitalize whitespace-nowrap transition-all cursor-pointer ${
                      activeMealTab === tab
                        ? 'bg-emerald-500 text-zinc-950 shadow-md shadow-emerald-500/20'
                        : 'bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700'
                    }`}
                  >
                    {tab === 'all'
                      ? (lang === 'en' ? 'All' : lang === 'ru' ? 'Все' : 'Barchasi')
                      : tab === 'breakfast'
                      ? t.breakfast
                      : tab === 'lunch'
                      ? t.lunch
                      : tab === 'snack'
                      ? t.snack
                      : t.dinner}
                  </button>
                ))}
              </div>

              {/* Meal Cards */}
              <div className="space-y-4">
                {filteredMeals.map((meal) => (
                  <div
                    key={meal.mealType}
                    className="p-4 rounded-2xl bg-zinc-800/80 border border-zinc-700/80"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="font-bold text-sm text-white">
                          {meal.title}
                        </span>
                        <span className="text-xs text-zinc-400">
                          ({meal.time})
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                          {meal.powerPercent}% {t.powerPercentLabel}
                        </span>
                        <span className="text-xs font-extrabold text-zinc-200">
                          {meal.totalCalories} kcal
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {meal.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between p-2.5 sm:p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-xs gap-2"
                        >
                          <div className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="font-semibold text-zinc-200">
                              {item.name}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 sm:gap-3 shrink-0 self-end sm:self-auto">
                            <span className="px-2 py-0.5 rounded bg-zinc-800 text-white font-extrabold text-[11px] sm:text-xs">
                              {item.grams} {t.gramsUnit}
                            </span>
                            <span className="text-zinc-400 font-medium text-[11px] sm:text-xs">
                              {item.calories} kcal
                            </span>
                            <span className="text-emerald-400 font-bold text-[11px] sm:text-xs">
                              {item.powerPercent}% {lang === 'en' ? 'Power' : lang === 'ru' ? 'Энергия' : 'Kuch'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsMealPlanModalOpen(false)}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                {lang === 'en' ? 'Close Menu' : lang === 'ru' ? 'Закрыть' : 'Tushundim, yopish'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Food Detail Modal Overlay */}
      <AnimatePresence>
        {selectedShowcaseFood && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedShowcaseFood(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative w-full max-w-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto"
            >
              {/* Header Image with Rich Badges */}
              <div className="relative h-60 sm:h-72 w-full shrink-0 group overflow-hidden bg-zinc-950">
                <img
                  src={selectedShowcaseFood.image}
                  alt={selectedShowcaseFood.name[lang] || selectedShowcaseFood.name.uz}
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onError={handleImageError}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />

                {/* Close button */}
                <button
                  type="button"
                  onClick={() => setSelectedShowcaseFood(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/70 hover:bg-black text-white backdrop-blur-md transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-xl border border-white/20"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Top Left Tag */}
                <div className="absolute top-4 left-4">
                  <span className="px-3.5 py-1.5 rounded-full bg-emerald-500 text-zinc-950 font-black text-xs shadow-lg flex items-center gap-1.5 backdrop-blur-md border border-emerald-400/30">
                    <Sparkles className="w-4 h-4 fill-zinc-950" />
                    <span>{selectedShowcaseFood.category[lang] || selectedShowcaseFood.category.uz}</span>
                  </span>
                </div>

                {/* Header Overlay Text & Badges */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-1 rounded-md bg-white/20 text-white font-extrabold text-[11px] backdrop-blur-md border border-white/30 block w-fit mb-1">
                      ⚖️ {lang === 'en' ? 'Portion:' : lang === 'ru' ? 'Порция:' : 'Portsiya:'} {selectedShowcaseFood.weight}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-md">
                      {selectedShowcaseFood.name[lang] || selectedShowcaseFood.name.uz}
                    </h3>
                  </div>
                  <div className="px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-500 text-zinc-950 font-black text-sm sm:text-base shadow-lg backdrop-blur-md border border-white/30">
                    🔥 {selectedShowcaseFood.calories} kcal
                  </div>
                </div>
              </div>

              {/* Body Details */}
              <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
                {/* Description */}
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium bg-zinc-50 dark:bg-zinc-800/40 p-3.5 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                  {selectedShowcaseFood.description[lang] || selectedShowcaseFood.description.uz}
                </p>

                {/* KBJU / Nutrition Gauges with Progress Bars */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-emerald-500" />
                      <span>{lang === 'en' ? 'Nutritional Value (Macros)' : lang === 'ru' ? 'Пищевая ценность (КБЖУ)' : 'Ozuqaviy Qiymati (KBJU)'}</span>
                    </h4>
                    <span className="text-[11px] font-bold text-emerald-500 font-mono">100% {lang === 'en' ? 'Balance' : lang === 'ru' ? 'Баланс' : 'Balans'}</span>
                  </div>

                  {/* 4 Cards Grid */}
                  <div className="grid grid-cols-4 gap-2 text-center">
                    <div className="p-2.5 sm:p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                      <div className="text-base sm:text-lg font-black text-emerald-600 dark:text-emerald-400">
                        {selectedShowcaseFood.calories}
                      </div>
                      <div className="text-[10px] sm:text-xs font-bold text-zinc-500 dark:text-zinc-400">kcal</div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                      <div className="text-base sm:text-lg font-black text-teal-600 dark:text-teal-400">
                        {selectedShowcaseFood.protein}g
                      </div>
                      <div className="text-[10px] sm:text-xs font-bold text-zinc-500 dark:text-zinc-400">{lang === 'en' ? 'Protein' : lang === 'ru' ? 'Белки' : 'Oqsil'}</div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
                      <div className="text-base sm:text-lg font-black text-amber-600 dark:text-amber-400">
                        {selectedShowcaseFood.carbs}g
                      </div>
                      <div className="text-[10px] sm:text-xs font-bold text-zinc-500 dark:text-zinc-400">{lang === 'en' ? 'Carbs' : lang === 'ru' ? 'Углеводы' : 'Uglevod'}</div>
                    </div>

                    <div className="p-2.5 sm:p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20">
                      <div className="text-base sm:text-lg font-black text-rose-600 dark:text-rose-400">
                        {selectedShowcaseFood.fat}g
                      </div>
                      <div className="text-[10px] sm:text-xs font-bold text-zinc-500 dark:text-zinc-400">{lang === 'en' ? 'Fats' : lang === 'ru' ? 'Жиры' : 'Yog\''}</div>
                    </div>
                  </div>

                  {/* Progress Bars Breakdown */}
                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-800 space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span className="text-zinc-600 dark:text-zinc-400">{lang === 'en' ? 'Protein Share' : lang === 'ru' ? 'Доля белков' : 'Oqsil ulushi'}</span>
                        <span className="text-teal-600 dark:text-teal-400 font-bold">{selectedShowcaseFood.protein}g ({Math.round((selectedShowcaseFood.protein * 4 / Math.max(1, selectedShowcaseFood.calories)) * 100)}%)</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-400 rounded-full" style={{ width: `${Math.min(100, (selectedShowcaseFood.protein * 4 / Math.max(1, selectedShowcaseFood.calories)) * 100)}%` }} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span className="text-zinc-600 dark:text-zinc-400">{lang === 'en' ? 'Carbs Share' : lang === 'ru' ? 'Доля углеводов' : 'Uglevod ulushi'}</span>
                        <span className="text-amber-600 dark:text-amber-400 font-bold">{selectedShowcaseFood.carbs}g ({Math.round((selectedShowcaseFood.carbs * 4 / Math.max(1, selectedShowcaseFood.calories)) * 100)}%)</span>
                      </div>
                      <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${Math.min(100, (selectedShowcaseFood.carbs * 4 / Math.max(1, selectedShowcaseFood.calories)) * 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ingredients List */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center gap-1.5">
                    <Utensils className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{lang === 'en' ? 'Ingredients & Composition' : lang === 'ru' ? 'Ингредиенты и Состав' : 'Masalliqlar va Tarkibi'}</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {(selectedShowcaseFood.ingredients[lang] || selectedShowcaseFood.ingredients.uz).map((ing, idx) => (
                      <li key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 text-zinc-800 dark:text-zinc-200 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Health Benefits */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{lang === 'en' ? 'Health Benefits & Effects' : lang === 'ru' ? 'Польза для Организма' : 'Sog\'liq va Organizmga Foydasi'}</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2">
                    {(selectedShowcaseFood.benefits[lang] || selectedShowcaseFood.benefits.uz).map((ben, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/80 text-xs text-zinc-800 dark:text-zinc-200 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Best time info banner */}
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-emerald-500/5 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5 font-medium">
                  <Clock className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{selectedShowcaseFood.bestTime[lang] || selectedShowcaseFood.bestTime.uz}</span>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="p-4 bg-zinc-50 dark:bg-zinc-900/90 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const foodToAdd: LoggedFoodItem = {
                      id: Date.now().toString(),
                      name: selectedShowcaseFood.name[lang] || selectedShowcaseFood.name.uz,
                      grams: parseInt(selectedShowcaseFood.weight) || 200,
                      calories: selectedShowcaseFood.calories,
                      mealType: 'lunch',
                      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    };
                    setLoggedFoods((prev) => [foodToAdd, ...prev]);
                    setSelectedShowcaseFood(null);
                  }}
                  className="flex-1 py-3.5 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer min-h-[44px]"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Add to Daily Tracker' : lang === 'ru' ? 'Добавить в Дневник' : 'Kunlik ro\'yxatga qo\'shish'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedShowcaseFood(null)}
                  className="px-5 py-3.5 rounded-2xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-bold text-xs sm:text-sm transition-colors cursor-pointer min-h-[44px]"
                >
                  {lang === 'en' ? 'Close' : lang === 'ru' ? 'Закрыть' : 'Yopish'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Custom Product Modal Overlay */}
      <AnimatePresence>
        {isAddShowcaseOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddShowcaseOpen(false)}
              className="fixed inset-0 bg-black/75 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl p-6 z-10 space-y-5"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <PlusCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {lang === 'en' ? 'Add Custom Food' : lang === 'ru' ? 'Добавить блюдо' : 'Yangi Mahsulot Qo\'shish'}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {lang === 'en' ? 'Add a new healthy dish to your list' : lang === 'ru' ? 'Добавить новое блюдо в список полезных продуктов' : 'Sog\'lom ovqatlar ro\'yxatiga yangi taom kiritish'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAddShowcaseOpen(false)}
                  className="p-1.5 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddCustomShowcaseFood} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                    {lang === 'en' ? 'Dish / Food Name *' : lang === 'ru' ? 'Название блюда *' : 'Taom / Mahsulot nomi *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'en' ? 'e.g., Boiled Chicken, Steamed Fish...' : lang === 'ru' ? 'Например: Вареная курица, Рыба...' : 'Masalan: Moshxo\'rda, Qaynatilgan tovuq...'}
                    value={scFoodName}
                    onChange={(e) => setScFoodName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Calories (kcal) *' : lang === 'ru' ? 'Калории (ккал) *' : 'Kaloriya (kcal) *'}
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="280"
                      value={scFoodCalories}
                      onChange={(e) => setScFoodCalories(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                      {lang === 'en' ? 'Weight (Grams)' : lang === 'ru' ? 'Вес (Грамм)' : 'Og\'irligi (Gramm)'}
                    </label>
                    <input
                      type="text"
                      placeholder="200 gramm"
                      value={scFoodWeight}
                      onChange={(e) => setScFoodWeight(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      {lang === 'en' ? 'Protein (g)' : lang === 'ru' ? 'Белки (г)' : 'Oqsil (g)'}
                    </label>
                    <input
                      type="number"
                      value={scFoodProtein}
                      onChange={(e) => setScFoodProtein(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none text-center"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      {lang === 'en' ? 'Carbs (g)' : lang === 'ru' ? 'Углеводы (г)' : 'Uglevod (g)'}
                    </label>
                    <input
                      type="number"
                      value={scFoodCarbs}
                      onChange={(e) => setScFoodCarbs(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none text-center"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      {lang === 'en' ? 'Fats (g)' : lang === 'ru' ? 'Жиры (г)' : 'Yog\' (g)'}
                    </label>
                    <input
                      type="number"
                      value={scFoodFat}
                      onChange={(e) => setScFoodFat(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none text-center"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                    {lang === 'en' ? 'Image URL (optional)' : lang === 'ru' ? 'URL изображения (опционально)' : 'Rasm URL manzili (ixtiyoriy)'}
                  </label>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={scFoodImg}
                    onChange={(e) => setScFoodImg(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                    {lang === 'en' ? 'Description or Ingredients' : lang === 'ru' ? 'Описание или Ингредиенты' : 'Tavsif yoki Masalliqlar'}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={lang === 'en' ? 'e.g., Chicken breast, vegetables, and olive oil...' : lang === 'ru' ? 'Например: Куриная грудка, овощи и оливковое масло...' : 'Masalan: Tovuq go\'shti, sabzavotlar va zaytun moyi...'}
                    value={scFoodDesc}
                    onChange={(e) => setScFoodDesc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-extrabold text-xs shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Add to List' : lang === 'ru' ? 'Добавить в список' : 'Ro\'yxatga Qo\'shish'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAddShowcaseOpen(false)}
                    className="px-4 py-3 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 font-bold text-xs transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Cancel' : lang === 'ru' ? 'Отмена' : 'Bekor qilish'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
