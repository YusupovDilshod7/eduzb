import { GoogleGenAI } from '@google/genai';
import { Language, UserProfile } from '../types';

export async function sendChatMessageClient(
  messages: { role: string; content: string }[],
  lang: Language = 'uz',
  userProfile: UserProfile
): Promise<string> {
  const currentW = userProfile.currentWeightKg || 0;
  const targetW = userProfile.targetWeightKg || 0;
  const hasWeightGoal = currentW > 0 && targetW > 0;

  // STEP 1: Try server backend /api/chat
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, lang, userProfile }),
    });

    const contentType = res.headers.get('content-type');
    if (res.ok && contentType && contentType.includes('application/json')) {
      const data = await res.json();
      if (data && data.reply) {
        return data.reply;
      }
    }
  } catch (err) {
    console.warn('Backend /api/chat not reachable, falling back to client AI mode:', err);
  }

  // STEP 2: Try client-side Gemini if API key is present
  const clientApiKey = (import.meta as any).env?.VITE_GEMINI_API_KEY || (process.env as any).GEMINI_API_KEY;
  if (clientApiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: clientApiKey });
      const systemPrompt = `Siz "EDA" - Aqlli Taom va Ovqatlanish Rejimi bo'yicha ekspert AI assistentisiz.
Foydalanuvchiga to'g'ri ovqatlanish, kaloriyalar, grammlar, oqsillar, yog'lar va vazn boshqaruvi bo'yicha do'stona va ilmiy maslahatlar bering.
${
  hasWeightGoal
    ? `Foydalanuvchi ma'lumotlari: Bo'yi: ${userProfile.heightMeters || '1.70'} m, Joriy vazn: ${currentW} kg, Maqsad: ${targetW} kg.`
    : `MUHIM SHART: Foydalanuvchi hali o'z vazni (kg) va maqsaddagi kg sini kiritmagan. Vazn (kg) raqamlarini o'zingizdan oylab yozmang!`
}
Javobingizni ${lang === 'en' ? 'Ingliz' : lang === 'ru' ? 'Rus' : 'O\'zbek'} tilida bering.`;

      const conversationHistory = messages
        .map((m) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
        .join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `${systemPrompt}\n\nSuhbat tarixi:\n${conversationHistory}\n\nAssistant:`,
      });

      if (response.text) return response.text;
    } catch (geminiErr) {
      console.warn('Client-side Gemini chat error:', geminiErr);
    }
  }

  // STEP 3: Fallback smart response when offline/no-key on Netlify
  const lastUserMsg = messages[messages.length - 1]?.content.toLowerCase() || '';

  if (lastUserMsg.includes('salom') || lastUserMsg.includes('hello') || lastUserMsg.includes('привет')) {
    return lang === 'en'
      ? `Hello! I am EDA - your AI Nutritionist. Ask me about calories, high-protein meals, or reaching your goal of ${hasWeightGoal ? `${currentW}kg -> ${targetW}kg` : 'healthy weight'}!`
      : lang === 'ru'
      ? `Здравствуйте! Я EDA - ваш AI Нутрициолог. Спросите меня о калориях, белках или достижении вашей цели ${hasWeightGoal ? `с ${currentW} кг до ${targetW} кг` : 'здорового веса'}!`
      : `Salom! Men EDA - sizning aqlli AI Nutritsiologingizman. Menga taomlar kaloriyasi, oqsil, taomnoma yoki ${hasWeightGoal ? `${currentW} kg dan ${targetW} kg ga erishish` : 'sog\'lom vazn'} bo'yicha savolingizni bering!`;
  }

  if (lastUserMsg.includes('ozish') || lastUserMsg.includes('lose') || lastUserMsg.includes('похудеть')) {
    return lang === 'en'
      ? `For effective fat loss (${currentW}kg -> ${targetW}kg): Drink 2.5L water daily, consume 1.8g protein per kg, eat fresh greens with steamed chicken/fish, and avoid refined sugars!`
      : lang === 'ru'
      ? `Для снижения веса (${currentW} кг -> ${targetW} кг): Пейте 2.5 л воды в день, употребляйте 1.8 г белка на кг веса, ешьте больше зелени с отварной курицей/рыбой!`
      : `Effektiv ozish uchun (${currentW} kg dan ${targetW} kg ga): Kuniga 2.5 litr toza suv iching, har kg vazningiz uchun 1.8 gramm oqsil iste'mol qiling va kechki ovqatga yengil sabzavotli salat hamda bug'da pishgan tovuq/baliq yeng!`;
  }

  if (lastUserMsg.includes('massa') || lastUserMsg.includes('gain') || lastUserMsg.includes('набор')) {
    return lang === 'en'
      ? `For healthy weight gain (${currentW}kg -> ${targetW}kg): Increase calorie intake by 300-500 kcal, consume eggs, beef shashlik, nuts, oats, and avocado!`
      : lang === 'ru'
      ? `Для набора массы (${currentW} кг -> ${targetW} кг): Увеличьте калораж на 300-500 ккал, ешьте яйца, говядину/шашлык, орехи и овсянку!`
      : `Sog'lom massa yig'ish uchun (${currentW} kg dan ${targetW} kg ga): Kunlik kaloriya me'yorini 300-500 kcal ga oshiring, oqsilli kabob (shashlik), tovuq ko'kragi, pishloq, tuxum va yong'oqlarni iste'mol qiling!`;
  }

  return lang === 'en'
    ? `Great question! For balanced nutrition ${hasWeightGoal ? `reaching ${targetW}kg from ${currentW}kg` : 'daily'}, prioritize whole foods, high protein (30-40%), complex carbs, and adequate hydration.`
    : lang === 'ru'
    ? `Отличный вопрос! Для здорового питания ${hasWeightGoal ? `при цели с ${currentW} кг до ${targetW} кг` : 'ежедневно'} выбирайте натуральные продукты, белок (30-40%) и сложные углеводы.`
    : `Ajoyib savol! Balansli va to'g'ri taomlanish ${hasWeightGoal ? `${currentW} kg dan ${targetW} kg ga erishish` : 'uchun'} kuniga kamida 2-2.5 litr suv ichish, oqsilga (30-40%) boy taomlar va sabzavotlar iste'mol qilish tavsiya etiladi.`;
}
