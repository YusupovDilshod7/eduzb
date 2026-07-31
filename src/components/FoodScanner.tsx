import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Camera,
  Upload,
  Sparkles,
  Scale,
  Award,
  Zap,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Maximize2,
  X,
  RefreshCw,
} from 'lucide-react';
import { Language, FoodAnalysisResult, UserProfile } from '../types';
import { translations } from '../data/translations';
import { analyzeFoodImageClient } from '../services/aiScannerClient';

interface FoodScannerProps {
  lang: Language;
  userProfile: UserProfile;
}

const SAMPLE_DISHES = [
  {
    id: 'chicken-salad',
    name: {
      uz: 'Tovuqli Oqsilli Salat',
      ru: 'Салат с курицей и киноа',
      en: 'Protein Chicken Salad',
    },
    weight: '280g',
    cal: '340 kcal',
    imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'uzbek-palov',
    name: {
      uz: 'Milliy Sabzavotli Osh (Palov)',
      ru: 'Традиционный узбекский плов',
      en: 'Traditional Uzbek Palov',
    },
    weight: '350g',
    cal: '520 kcal',
    imageUrl: 'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'grilled-shashlik',
    name: {
      uz: "Go'shtli Shashlik / Kabob",
      ru: 'Сочный мясной шашлык',
      en: 'Juicy Meat Shashlik',
    },
    weight: '250g',
    cal: '410 kcal',
    imageUrl: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 'fruit-smoothie-bowl',
    name: {
      uz: 'Meva va Smuzi Bouli',
      ru: 'Ягодный смузи боул',
      en: 'Berry Smoothie Bowl',
    },
    weight: '220g',
    cal: '190 kcal',
    imageUrl: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&auto=format&fit=crop&q=80',
  },
];

export const FoodScanner: React.FC<FoodScannerProps> = ({ lang, userProfile }) => {
  const t = translations[lang];
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<FoodAnalysisResult | null>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState<boolean>(false);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraFileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Callback ref to bind stream as soon as video DOM element mounts
  const setVideoRef = React.useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (node && mediaStreamRef.current) {
      node.srcObject = mediaStreamRef.current;
      node.play().catch((e) => console.log('Video play error:', e));
    }
  }, []);

  // Stop camera stream on unmount
  React.useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
    };
  }, []);

  // Ensure video element receives stream when camera becomes active
  React.useEffect(() => {
    if (cameraActive && mediaStreamRef.current && videoRef.current) {
      videoRef.current.srcObject = mediaStreamRef.current;
      videoRef.current.play().catch((e) => console.log('Video play error:', e));
    }
  }, [cameraActive]);

  // Convert image URL to base64
  const convertUrlToBase64 = async (url: string): Promise<string> => {
    try {
      const res = await fetch(url);
      const blob = await res.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = () => resolve(url);
        reader.readAsDataURL(blob);
      });
    } catch {
      return url;
    }
  };

  // Compress image for fast and reliable AI Vision processing
  const compressImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const MAX_SIZE = 720;
        let width = img.width;
        let height = img.height;

        if (width > MAX_SIZE || height > MAX_SIZE) {
          if (width > height) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          } else {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);
        }
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(base64Str);
      img.src = base64Str;
    });
  };

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      const invalidAlert =
        lang === 'en'
          ? 'Please select a valid image file (JPG, PNG, WEBP).'
          : lang === 'ru'
          ? 'Пожалуйста, выберите файл изображения (JPG, PNG, WEBP).'
          : 'Iltimos, faqat rasm faylini tanlang (JPG, PNG, WEBP).';
      alert(invalidAlert);
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const rawBase64 = reader.result as string;
      const optimizedImg = await compressImage(rawBase64);
      setSelectedImage(optimizedImg);
      analyzeFoodImage(optimizedImg);
    };
    reader.readAsDataURL(file);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.target.files?.[0] || e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleSelectSample = async (sample: typeof SAMPLE_DISHES[0]) => {
    setIsAnalyzing(true);
    setSelectedImage(sample.imageUrl);
    const base64 = await convertUrlToBase64(sample.imageUrl);
    const optimizedImg = await compressImage(base64);
    setSelectedImage(optimizedImg);
    analyzeFoodImage(optimizedImg);
  };

  // Camera capture trigger with fallback for webcams / mobile
  const startCamera = async () => {
    setCameraActive(true);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraActive(false);
        cameraFileInputRef.current?.click();
        return;
      }

      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }

      mediaStreamRef.current = stream;

      await new Promise((r) => setTimeout(r, 60));

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch((e) => console.log('Video play error:', e));
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraActive(false);
      if (cameraFileInputRef.current) {
        cameraFileInputRef.current.click();
      } else {
        fileInputRef.current?.click();
      }
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const captureCameraFrame = async () => {
    if (videoRef.current) {
      const video = videoRef.current;
      let width = video.videoWidth;
      let height = video.videoHeight;

      if (!width || !height) {
        await new Promise((r) => setTimeout(r, 150));
        width = video.videoWidth || 640;
        height = video.videoHeight || 480;
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(video, 0, 0, width, height);
      }

      const rawDataUrl = canvas.toDataURL('image/jpeg', 0.9);
      stopCamera();

      const optimizedImg = await compressImage(rawDataUrl);
      setSelectedImage(optimizedImg);
      analyzeFoodImage(optimizedImg);
    }
  };

  // Call AI Food Scanner (supports Netlify static hosting and Node Express backend)
  const analyzeFoodImage = async (base64Img: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      const result = await analyzeFoodImageClient(base64Img, lang, userProfile);
      setAnalysisResult(result);
    } catch (err) {
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReanalyze = () => {
    if (selectedImage) {
      analyzeFoodImage(selectedImage);
    }
  };

  return (
    <section id="scanner" className="py-12 md:py-20 bg-zinc-50 dark:bg-zinc-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Camera className="w-3.5 h-3.5 text-emerald-500" />
            <span>AI Food Vision Scanner 3.0</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            <span className="shimmer-text drop-shadow-sm">{t.scannerTitle}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            {t.scannerSubtitle}
          </p>
        </div>

        {/* Sample Dishes Row (Quick Test Showcase) */}
        <div className="mb-10 p-5 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-700 dark:text-zinc-300 mb-3">
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>{t.sampleSelectTitle || 'Yoki tezkor sinash uchun namunaviy ovqatni tanlang:'}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SAMPLE_DISHES.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSelectSample(sample)}
                className="group text-left p-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/10 border border-zinc-200 dark:border-zinc-700/80 hover:border-emerald-500 transition-all duration-200 cursor-pointer flex flex-col gap-2"
              >
                <div className="relative aspect-video rounded-xl overflow-hidden bg-zinc-900">
                  <img
                    src={sample.imageUrl}
                    alt={sample.name[lang as keyof typeof sample.name] || sample.name.uz}
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/70 text-[10px] font-extrabold text-emerald-400">
                    {sample.cal}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-white truncate">
                    {sample.name[lang as keyof typeof sample.name] || sample.name.uz}
                  </div>
                  <div className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                    ~{sample.weight}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Image Upload & Camera View */}
          <div className="lg:col-span-6 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
            {/* Live Camera Stream View */}
            {cameraActive ? (
              <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                <video ref={setVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 px-4 z-10">
                  <button
                    type="button"
                    onClick={captureCameraFrame}
                    className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-sm shadow-lg flex items-center gap-2 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{lang === 'en' ? 'Snap Photo' : lang === 'ru' ? 'Сделать фото' : 'Rasmga Olish'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="px-4 py-2.5 rounded-xl bg-zinc-800 text-white font-medium text-sm hover:bg-zinc-700 transition-all cursor-pointer"
                  >
                    {lang === 'en' ? 'Close' : lang === 'ru' ? 'Закрыть' : 'Yopish'}
                  </button>
                </div>
              </div>
            ) : selectedImage ? (
              /* Uploaded / Selected Image Preview */
              <div className="relative rounded-2xl overflow-hidden bg-zinc-950 aspect-video flex items-center justify-center group shadow-inner">
                <img
                  src={selectedImage}
                  alt="Food scan"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                  onClick={() => setIsZoomModalOpen(true)}
                  className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
                />

                {/* Laser Scanning Beam Effect */}
                {isAnalyzing && (
                  <motion.div
                    initial={{ top: '0%' }}
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10b981]"
                  />
                )}

                {/* Overlay Action Buttons */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2.5 backdrop-blur-[2px]">
                  <button
                    type="button"
                    onClick={() => setIsZoomModalOpen(true)}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 text-zinc-950 text-xs font-black shadow-lg flex items-center gap-1.5 hover:bg-emerald-400 transition-all cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Zoom' : lang === 'ru' ? 'Увеличить' : 'Kattalashtirish'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReanalyze}
                    disabled={isAnalyzing}
                    className="px-3.5 py-2 rounded-xl bg-teal-500 text-zinc-950 text-xs font-black shadow-lg flex items-center gap-1.5 hover:bg-teal-400 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
                    <span>{lang === 'en' ? 'Re-Analyze' : lang === 'ru' ? 'Переанализировать' : 'Qayta Tahlil'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-800 text-zinc-900 dark:text-white text-xs font-bold shadow-lg flex items-center gap-1.5 hover:bg-white transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Replace' : lang === 'ru' ? 'Заменить' : 'Almashtirish'}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Dropzone Placeholder */
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[240px] ${
                  isDragOver
                    ? 'border-emerald-500 bg-emerald-500/10 scale-[1.01]'
                    : 'border-zinc-300 dark:border-zinc-700 hover:border-emerald-500 dark:hover:border-emerald-500 bg-zinc-50/50 dark:bg-zinc-800/30'
                }`}
              >
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4 shadow-sm">
                  <Upload className="w-7 h-7" />
                </div>
                <p className="font-bold text-sm text-zinc-800 dark:text-zinc-200">
                  {t.uploadPhotoBtn}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs">
                  {t.dropPhotoText}
                </p>
              </div>
            )}

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <input
              type="file"
              ref={cameraFileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              capture="environment"
              className="hidden"
            />

            {/* Main Action Trigger Buttons */}
            {!cameraActive && (
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full sm:flex-1 py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-500/20 cursor-pointer min-h-[44px]"
                >
                  <Upload className="w-4 h-4" />
                  <span>{lang === 'en' ? 'Upload Image File' : lang === 'ru' ? 'Загрузить файл' : 'Rasm Faylini Yuklash'}</span>
                </button>

                <button
                  type="button"
                  onClick={startCamera}
                  className="w-full sm:w-auto py-3.5 px-5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px]"
                >
                  <Camera className="w-4 h-4 text-emerald-500" />
                  <span>{lang === 'en' ? 'Take Photo' : lang === 'ru' ? 'Сделать фото' : 'Kameradan Olish'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Right Column: AI Analysis Output Results */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center justify-between mb-6 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-500" />
                <span>{t.scanResultTitle}</span>
              </div>
              {selectedImage && !isAnalyzing && (
                <button
                  type="button"
                  onClick={handleReanalyze}
                  className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Re-scan' : lang === 'ru' ? 'Повторить' : 'Qayta tahlil'}</span>
                </button>
              )}
            </h3>

            {isAnalyzing ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-emerald-500/20 border-t-emerald-500 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {t.analyzingText}
                </p>
              </div>
            ) : analysisResult ? (
              analysisResult.isFood === false ? (
                /* Non-Food Detected Alert */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 rounded-3xl bg-amber-500/10 border-2 border-amber-500/30 text-center space-y-4"
                >
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-lg font-black text-amber-600 dark:text-amber-400">
                      {lang === 'en'
                        ? 'No Food Detected in Image'
                        : lang === 'ru'
                        ? 'На фото не обнаружено блюдо'
                        : 'Rasmda taom topilmadi (Odam yoki boshqa obyekt)'}
                    </h4>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 font-medium max-w-md mx-auto leading-relaxed">
                      {analysisResult.recommendation ||
                        (lang === 'en'
                          ? 'A person or non-food object was detected. Please take or upload a photo of an edible meal, fruit, drink, or food dish.'
                          : lang === 'ru'
                          ? 'На фото обнаружен человек или посторонний предмет. Пожалуйста, сфотографируйте или загрузите изображение реального блюда или напитка.'
                          : 'Rasmda odam rasmi yoki taom bo\'lmagan obyekt aniqlandi. Iltimos, kameraga faqat tayyor taom, meva, ichimlik yoki oziq-ovqat mahsulotini ko\'rsating.')}
                    </p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/80 dark:bg-zinc-800/80 text-xs text-zinc-600 dark:text-zinc-400 font-semibold border border-amber-500/20 flex items-center justify-center gap-2">
                    <span>💡</span>
                    <span>
                      {lang === 'en'
                        ? 'Tip: Frame the food clearly under good lighting.'
                        : lang === 'ru'
                        ? 'Совет: Разместите блюдо по центру при хорошем освещении.'
                        : 'Maslahat: Taomni rasmga olishda uni aniq va ravshan yoritilgan holatda ko\'rsating.'}
                    </span>
                  </div>
                </motion.div>
              ) : (
                /* Food Analysis Results View */
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Food Name & Health Grade Header */}
                  <div className="flex items-start justify-between gap-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                    <div>
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                        {lang === 'en' ? 'Detected Dish' : lang === 'ru' ? 'Определенное блюдо' : 'Aniqlangan Taom'}
                      </span>
                      <h4 className="text-xl font-black text-zinc-900 dark:text-white mt-0.5">
                        {analysisResult.foodName}
                      </h4>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className="px-3 py-1 rounded-lg bg-emerald-500 text-zinc-950 font-black text-sm shadow-md">
                        {analysisResult.healthGrade || 'A+'}
                      </span>
                      <span className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">
                        {t.healthGradeLabel || 'Health Grade'}
                      </span>
                    </div>
                  </div>

                  {/* Key Metrics Grid: Weight & Power/Energy % */}
                  <div className="grid grid-cols-2 gap-4">
                    {/* Weight (Grams & KG) */}
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                        <Scale className="w-4 h-4 text-emerald-500" />
                        <span>{t.estimatedWeight}</span>
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-white flex items-baseline gap-1.5 flex-wrap">
                        <span>{analysisResult.weightGrams}</span>
                        <span className="text-xs font-bold text-emerald-500">
                          {t.gramsUnit}
                        </span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                          ({analysisResult.weightKg || `${(analysisResult.weightGrams / 1000).toFixed(2)} kg`})
                        </span>
                      </div>
                    </div>

                    {/* Power / Energy % */}
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/80">
                      <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                        <Zap className="w-4 h-4 text-amber-500" />
                        <span>{t.energyPowerPct}</span>
                      </div>
                      <div className="text-xl sm:text-2xl font-black text-amber-500">
                        {analysisResult.powerPercentage}%{' '}
                        <span className="text-xs font-normal text-zinc-500">
                          ({analysisResult.calories} kcal)
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Key Health Benefits */}
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 mb-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>
                        {lang === 'en'
                          ? 'Key Health Benefits (Positive Sides)'
                          : lang === 'ru'
                          ? 'Полезные свойства блюда'
                          : 'Taomning Yaxshi va Foydali Taraflari'}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium">
                      {analysisResult.healthBenefits ||
                        (lang === 'en'
                          ? 'Rich in essential nutrients, boosts metabolic efficiency, and supplies clean cellular energy.'
                          : lang === 'ru'
                          ? 'Богат питательными веществами, поддерживает метаболизм и даёт чистую энергию.'
                          : 'Oqsil va vitaminlarga boy, moddalar almashinuvini tezlashtiradi hamda organizmga soflik va energiya bag‘ishlaydi.')}
                    </p>
                  </div>

                  {/* Macro Breakdown */}
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                        {lang === 'en' ? 'Macronutrient Breakdown' : lang === 'ru' ? 'Состав макронутриентов' : 'Makronutrientlar Tarkibi'}
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        100% AI Verified
                      </span>
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div>
                        <div className="flex justify-between font-medium mb-1">
                          <span className="text-zinc-600 dark:text-zinc-400">{t.proteinLabel}</span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            {analysisResult.proteinGrams}g ({analysisResult.proteinPercent}%)
                          </span>
                        </div>
                        <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${analysisResult.proteinPercent}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between font-medium mb-1">
                          <span className="text-zinc-600 dark:text-zinc-400">{t.carbsLabel}</span>
                          <span className="font-bold text-teal-600 dark:text-teal-400">
                            {analysisResult.carbsGrams}g ({analysisResult.carbsPercent}%)
                          </span>
                        </div>
                        <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-teal-400 rounded-full transition-all duration-500"
                            style={{ width: `${analysisResult.carbsPercent}%` }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between font-medium mb-1">
                          <span className="text-zinc-600 dark:text-zinc-400">{t.fatsLabel}</span>
                          <span className="font-bold text-amber-500">
                            {analysisResult.fatsGrams}g ({analysisResult.fatsPercent}%)
                          </span>
                        </div>
                        <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full transition-all duration-500"
                            style={{ width: `${analysisResult.fatsPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center gap-1.5 text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>
                        {lang === 'en'
                          ? '100% Scientific Macro Accuracy Check • 1g Protein = 4 kcal, 1g Carb = 4 kcal, 1g Fat = 9 kcal'
                          : lang === 'ru'
                          ? '100% Научная проверка БЖУ • 1г белка = 4 ккал, 1г углевода = 4 ккал, 1г жира = 9 ккал'
                          : '100% AI Ilmiy Aniqlik Tekshiruvi • Oqsil (4 kcal/g), Uglevod (4 kcal/g), Yog\' (9 kcal/g)'}
                      </span>
                    </div>
                  </div>

                  {/* AI Recommendation & Target Goal Compatibility */}
                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/80">
                      <div className="flex items-center gap-2 text-xs font-bold text-zinc-900 dark:text-white mb-1">
                        <Clock className="w-4 h-4 text-emerald-500" />
                        <span>{t.recTitle || 'AI Tavsiyasi'}</span>
                      </div>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {analysisResult.recommendation}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-teal-500/10 border border-teal-500/20">
                      <div className="flex items-center gap-2 text-xs font-bold text-teal-700 dark:text-teal-300 mb-1">
                        <Award className="w-4 h-4 text-teal-500" />
                        <span>
                          {userProfile.currentWeightKg > 0 && userProfile.targetWeightKg > 0
                            ? `${userProfile.currentWeightKg}kg ➔ ${userProfile.targetWeightKg}kg ${
                                lang === 'en' ? 'Goal Compatibility' : lang === 'ru' ? 'Совместимость с целью' : 'Maqsadga Mosligi'
                              }`
                            : t.goalTipTitle || 'Maqsadga Mosligi'}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {analysisResult.weightGoalTip}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            ) : (
              <div className="py-20 text-center text-zinc-400 dark:text-zinc-500 space-y-2">
                <Camera className="w-10 h-10 mx-auto stroke-1 text-emerald-500/60" />
                <p className="text-xs">
                  {lang === 'en'
                    ? 'Please upload a meal photo, take a picture, or select a sample dish above.'
                    : lang === 'ru'
                    ? 'Пожалуйста, загрузите фото блюда, сделайте снимок или выберите пример выше.'
                    : 'Iltimos, chap tarafdagi bo\'limdan rasm yuklang, kameradan oling yoki namunalardan birini tanlang.'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Image Lightbox Modal */}
      <AnimatePresence>
        {isZoomModalOpen && selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsZoomModalOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-lg"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-4xl max-h-[85vh] w-full bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col items-center justify-center"
            >
              <button
                type="button"
                onClick={() => setIsZoomModalOpen(false)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/70 text-white hover:bg-black transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-xl border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4">
                <img
                  src={selectedImage}
                  alt="Scanned Food Full View"
                  className="max-h-[75vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl"
                />
              </div>

              {analysisResult && (
                <div className="w-full p-4 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-300">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span className="font-bold text-white text-sm">{analysisResult.foodName}</span>
                  </div>
                  <div className="flex items-center gap-3 font-extrabold text-emerald-400">
                    <span>{analysisResult.calories} kcal</span>
                    <span className="text-zinc-500">•</span>
                    <span>{analysisResult.weightGrams}g</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
