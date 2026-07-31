import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Language, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProfileGoalCalculator } from './components/ProfileGoalCalculator';
import { FoodScanner } from './components/FoodScanner';
import { WhyUsSection } from './components/WhyUsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Footer } from './components/Footer';
import { CursorTrail } from './components/CursorTrail';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('eda_lang');
    return (saved === 'uz' || saved === 'ru' || saved === 'en') ? saved : 'uz';
  });
  // Dark mode by default for high-contrast monochrome sleek presentation
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('eda_theme');
    return saved ? saved === 'dark' : true;
  });

  // Initial user state
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    age: 22,
    heightMeters: 1.70,
    currentWeightKg: 65,
    targetWeightKg: 58,
    activityLevel: 'moderate',
    goalType: 'lose',
    reason: "Men vaznimni kamaytirish va to'g'ri ovqatlanish rejimiga o'tmoqchiman",
  });

  // Apply dark mode class to HTML document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('eda_theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Store language preference
  useEffect(() => {
    localStorage.setItem('eda_lang', lang);
  }, [lang]);

  // Quick Demo Trigger for Stand-Up Presentation
  const handleQuickDemo = () => {
    setUserProfile({
      name: 'Dilnoza A.',
      age: 22,
      heightMeters: 1.7,
      currentWeightKg: 65,
      targetWeightKg: 58,
      activityLevel: 'moderate',
      goalType: 'lose',
      reason: "Men vaznimni kamaytirish va to'g'ri ovqatlanish rejimiga o'tmoqchiman",
    });

    const calcEl = document.getElementById('calculator');
    if (calcEl) {
      calcEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const HomeView = (
    <>
      <Hero lang={lang} onQuickDemo={handleQuickDemo} userProfile={userProfile} />
      <FoodScanner lang={lang} userProfile={userProfile} />
      <ProfileGoalCalculator
        lang={lang}
        userProfile={userProfile}
        setUserProfile={setUserProfile}
      />
      <WhyUsSection lang={lang} />
      <TestimonialsSection lang={lang} />
    </>
  );

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-hidden bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-emerald-500 selection:text-zinc-950 transition-colors duration-200 font-sans bg-grid-pattern">
      {/* Interactive Cursor Light Trail */}
      <CursorTrail />

      {/* Background Ambient Mesh Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/10 dark:bg-emerald-500/15 rounded-full blur-[140px]" />
        <div className="absolute top-[40%] -right-40 w-[500px] h-[500px] bg-teal-500/10 dark:bg-teal-500/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-[20%] -left-40 w-[500px] h-[500px] bg-amber-500/5 dark:bg-emerald-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="relative z-10">
        <Navbar
          lang={lang}
          setLang={setLang}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          onQuickDemo={handleQuickDemo}
        />

        <main className="pt-16">
          <Routes>
            <Route path="/" element={HomeView} />
            <Route path="/scanner" element={<FoodScanner lang={lang} userProfile={userProfile} />} />
            <Route
              path="/calculator"
              element={
                <ProfileGoalCalculator
                  lang={lang}
                  userProfile={userProfile}
                  setUserProfile={setUserProfile}
                />
              }
            />
            <Route path="/why-us" element={<WhyUsSection lang={lang} />} />
            <Route path="/reviews" element={<TestimonialsSection lang={lang} />} />
            <Route path="*" element={HomeView} />
          </Routes>
        </main>

        <Footer lang={lang} />
      </div>
    </div>
  );
}

