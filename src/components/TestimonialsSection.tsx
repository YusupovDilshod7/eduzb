import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, PlusCircle, ArrowRight, Check, X, Camera, Upload, Trash2, User } from 'lucide-react';
import { Language, Testimonial } from '../types';
import { translations } from '../data/translations';

interface TestimonialsSectionProps {
  lang: Language;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang }) => {
  const t = translations[lang];

  // Load user submitted reviews from localStorage, default to empty array
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem('eda_user_testimonials');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (err) {
      console.error('Error loading user testimonials:', err);
    }
    return [];
  });

  const [showForm, setShowForm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeAvatarModal, setActiveAvatarModal] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [startWeight, setStartWeight] = useState('68');
  const [endWeight, setEndWeight] = useState('60');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);
  const [customAvatar, setCustomAvatar] = useState<string | null>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleDeleteTestimonial = (id: string) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    try {
      localStorage.setItem('eda_user_testimonials', JSON.stringify(updated));
    } catch (err) {
      console.error('Error deleting testimonial:', err);
    }
    const msg = lang === 'en' ? 'Review deleted' : lang === 'ru' ? 'Отзыв удален' : "Fikr o'chirildi";
    setToastMessage(msg);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert(lang === 'en' ? 'Image size must be under 5MB' : lang === 'ru' ? 'Размер фото не должен превышать 5МБ' : "Rasm hajmi 5MB dan oshmasligi kerak");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Auto hide toast after 5s
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newT: Testimonial = {
      id: `t-${Date.now()}`,
      name: name.trim(),
      avatar: customAvatar || '',
      startWeight: parseFloat(startWeight) || 68,
      endWeight: parseFloat(endWeight) || 60,
      comment: comment.trim(),
      rating,
      date: new Date().toISOString().split('T')[0],
    };

    const updated = [newT, ...testimonials];
    setTestimonials(updated);

    try {
      localStorage.setItem('eda_user_testimonials', JSON.stringify(updated));
    } catch (err) {
      console.error('Error saving user testimonial:', err);
    }

    setSubmitted(true);

    // Show top notification toast
    const msg = lang === 'en' ? 'Thank you for your feedback!' : lang === 'ru' ? 'Спасибо за ваш отзыв!' : 'Fikringiz uchun rahmat!';
    setToastMessage(msg);

    setTimeout(() => {
      setShowForm(false);
      setSubmitted(false);
      setName('');
      setComment('');
      setCustomAvatar(null);
    }, 1200);
  };

  return (
    <section id="reviews" className="py-12 md:py-20 relative overflow-hidden">
      {/* Top Floating Notification Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] px-6 py-4 rounded-2xl bg-emerald-500 text-zinc-950 font-black text-sm sm:text-base flex items-center gap-3 shadow-2xl shadow-emerald-500/50 border border-emerald-300 backdrop-blur-xl"
          >
            <div className="w-8 h-8 rounded-full bg-zinc-950 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-5 h-5 stroke-[3]" />
            </div>
            <span>{toastMessage}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="ml-2 p-1 hover:bg-emerald-600/30 rounded-lg text-zinc-950 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20"
            >
              <MessageSquare className="w-3.5 h-3.5 animate-pulse" />
              <span>{lang === 'en' ? 'Real User Experiences' : lang === 'ru' ? 'Реальные отзывы пользователей' : 'Haqiqiy Foydalanuvchi Tajribalari'}</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
              {t.reviewsTitle}
            </h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              {t.reviewsSubtitle}
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.06, shadow: '0 10px 25px -5px rgba(16, 185, 129, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(!showForm)}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/20 self-start md:self-auto transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t.addReviewBtn}</span>
          </motion.button>
        </motion.div>

        {/* Modal / Inline Add Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.96 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="mb-10 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-emerald-500/30 shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <h3 className="text-base font-bold text-zinc-900 dark:text-white mb-4">
                {t.addReviewBtn}
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-8 text-center text-emerald-600 dark:text-emerald-400 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5 text-emerald-500 animate-bounce" />
                  <span>{lang === 'en' ? 'Thank you for your review!' : lang === 'ru' ? 'Спасибо за ваш отзыв!' : 'Fikringiz uchun rahmat!'}</span>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-500 mb-1">
                        {t.yourName}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={lang === 'en' ? 'Your Name' : lang === 'ru' ? 'Ваше имя' : 'Ismingiz'}
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-500 mb-1">
                        {t.startWLabel}
                      </label>
                      <input
                        type="number"
                        value={startWeight}
                        onChange={(e) => setStartWeight(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-500 mb-1">
                        {t.endWLabel}
                      </label>
                      <input
                        type="number"
                        value={endWeight}
                        onChange={(e) => setEndWeight(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm font-bold text-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1">
                      {t.yourComment}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder={lang === 'en' ? 'Write your comment here...' : lang === 'ru' ? 'Напишите ваш отзыв здесь...' : 'Fikringizni shu yerga yozing...'}
                      className="w-full px-3.5 py-2 rounded-xl bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  {/* Photo Upload (Optional) */}
                  <div className="p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/80 space-y-2">
                    <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      📸 {lang === 'en' ? 'Profile / Result Photo (Optional)' : lang === 'ru' ? 'Ваше фото / Результат (Необязательно)' : 'Rasmingiz yoki Natija rasmi (Ixtiyoriy)'}
                    </label>
                    <input
                      type="file"
                      ref={avatarInputRef}
                      onChange={handleAvatarUpload}
                      accept="image/*"
                      className="hidden"
                    />

                    {customAvatar ? (
                      <div className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                        <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500 shrink-0 shadow-md">
                          <img src={customAvatar} alt="Uploaded avatar" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                            {lang === 'en' ? 'Photo attached ✨' : lang === 'ru' ? 'Фото прикреплено ✨' : 'Rasm biriktirildi ✨'}
                          </span>
                          <span className="text-[10px] text-zinc-500">
                            {lang === 'en' ? 'Click trash icon if you want to remove it' : lang === 'ru' ? 'Нажмите на корзину, чтобы удалить' : 'O\'chirish uchun savatcha tugmasini bosing'}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setCustomAvatar(null)}
                          className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors cursor-pointer"
                          title="Rasmni o'chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <button
                          type="button"
                          onClick={() => avatarInputRef.current?.click()}
                          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-extrabold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md hover:scale-[1.02] active:scale-95"
                        >
                          <Upload className="w-4 h-4" />
                          <span>{lang === 'en' ? 'Upload Photo' : lang === 'ru' ? 'Загрузить фото' : 'Rasm Yuklash'}</span>
                        </button>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">
                          {lang === 'en' ? 'Photo is optional. If not uploaded, no default photo will be assigned.' : lang === 'ru' ? 'Фото необязательно. Если не загрузить, случайное фото не ставится.' : 'Rasm yuklanmasa, avto-rasm qo\'yilmaydi (ismingiz bosh harfi chiqadi).'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <span className="text-xs font-semibold text-zinc-500 mr-2">
                        {t.ratingLabel}:
                      </span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <motion.button
                          type="button"
                          key={star}
                          whileHover={{ scale: 1.3 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setRating(star)}
                          className="p-1 text-amber-400"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              star <= rating ? 'fill-amber-400' : 'text-zinc-300'
                            }`}
                          />
                        </motion.button>
                      ))}
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      type="submit"
                      className="px-6 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shadow-md"
                    >
                      {t.submitReviewBtn}
                    </motion.button>
                  </div>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonials List or Empty State */}
        {testimonials.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12 px-6 rounded-3xl bg-white/50 dark:bg-zinc-900/40 border border-dashed border-zinc-300 dark:border-zinc-800 backdrop-blur-lg"
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <MessageSquare className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
              {lang === 'en' ? 'No reviews yet' : lang === 'ru' ? 'Отзывов пока нет' : 'Hali hech kim fikr bildirmadi'}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-6">
              {lang === 'en'
                ? 'Be the first user to share your experience and results with EDA AI!'
                : lang === 'ru'
                ? 'Будьте первым, кто поделится своим мнением и результатами с EDA AI!'
                : 'Birinchi bo‘lib EDA AI haqida o‘z fikringiz va erishgan natijangizni qoldiring!'}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(true)}
              className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t.addReviewBtn}</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {testimonials.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 30, scale: 0.95 },
                    visible: { opacity: 1, y: 0, scale: 1 },
                  }}
                  whileHover={{
                    y: -8,
                    scale: 1.02,
                    boxShadow: '0 20px 35px -10px rgba(16, 185, 129, 0.12)',
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                  className="p-6 rounded-3xl bg-white/80 dark:bg-zinc-900/90 border border-zinc-200/90 dark:border-zinc-800/90 shadow-lg flex flex-col justify-between group transition-colors duration-300 hover:border-emerald-500/50 dark:hover:border-emerald-500/50 backdrop-blur-xl"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {item.avatar ? (
                          <motion.div
                            whileHover={{ scale: 1.15, rotate: 5 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                            onClick={() => setActiveAvatarModal(item.avatar)}
                            className="relative shrink-0 cursor-pointer group/avatar"
                            title="Rasmni kattalashtirish"
                          >
                            <img
                              src={item.avatar}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              crossOrigin="anonymous"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                              className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500 shadow-md group-hover/avatar:ring-4 group-hover/avatar:ring-emerald-500/30 transition-all"
                            />
                            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-zinc-950 font-black" />
                            </span>
                          </motion.div>
                        ) : (
                          <div className="relative shrink-0 w-12 h-12 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center font-black text-emerald-600 dark:text-emerald-400 text-sm shadow-sm select-none">
                            {item.name ? item.name.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                            <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white dark:border-zinc-900 flex items-center justify-center">
                              <Check className="w-2.5 h-2.5 text-zinc-950 font-black" />
                            </span>
                          </div>
                        )}
                        <div>
                          <h4 className="font-bold text-sm text-zinc-900 dark:text-white group-hover:text-emerald-500 transition-colors">
                            {item.name}
                          </h4>
                          <p className="text-[10px] text-zinc-400">{item.date}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center text-amber-400 gap-0.5">
                          {[...Array(item.rating)].map((_, i) => (
                            <motion.div
                              key={i}
                              whileHover={{ scale: 1.3 }}
                              transition={{ type: 'spring', stiffness: 500 }}
                            >
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            </motion.div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteTestimonial(item.id)}
                          className="p-1.5 text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
                          title={lang === 'en' ? 'Delete review' : lang === 'ru' ? 'Удалить отзыв' : "Fikrni o'chirish"}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Weight Loss Transformation Badge */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-3 border border-emerald-500/20 shadow-inner"
                    >
                      <span>{item.startWeight} kg</span>
                      <ArrowRight className="w-3.5 h-3.5 text-emerald-500 group-hover:translate-x-1 transition-transform" />
                      <span className="text-emerald-500 font-extrabold">{item.endWeight} kg</span>
                    </motion.div>

                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed italic">
                      "{item.comment}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Avatar / Review Image Fullscreen Modal */}
      <AnimatePresence>
        {activeAvatarModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveAvatarModal(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 350, damping: 25 }}
              className="relative z-10 max-w-lg w-full bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden p-6 text-center shadow-2xl flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setActiveAvatarModal(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black transition-all hover:scale-110 active:scale-95 cursor-pointer border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-emerald-500 shadow-2xl my-4">
                <img
                  src={activeAvatarModal}
                  alt="User avatar preview"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-widest block mt-2">
                EDA AI Foydalanuvchi Rasmi
              </span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

